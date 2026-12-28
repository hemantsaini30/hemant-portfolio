import "server-only";

import { GoogleGenAI, type Interactions } from "@google/genai";

import { unlessAborted, untilAborted } from "@/lib/abortable";
import { cardFor } from "@/lib/card-topic";
import { buildSystemPrompt } from "@/lib/system-prompt";
import { findTopic, TOPICS } from "@/lib/topics";
import type { ChatEvent } from "@/types/chat";
import type { TopicId } from "@/types/portfolio";

const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const MAX_OUTPUT_TOKENS = 500;
/** Text is held this long so a card asked for after it can still be shown first. */
const CARD_WAIT_MS = 1_500;

const SHOW_CARD = {
  type: "function" as const,
  name: "show_card",
  description: "Show a card with the portfolio's details next to your answer.",
  parameters: {
    type: "object",
    properties: { topic: { type: "string", enum: TOPICS.map((topic) => topic.id) } },
    required: ["topic"],
  },
};

export function getApiKey(): string | undefined {
  return process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY;
}

/** Starts an answer. Rejects if Gemini refuses the request (bad key, quota, outage). */
export async function openAnswer(apiKey: string, question: string, signal: AbortSignal) {
  const ai = new GoogleGenAI({ apiKey });
  const request = ai.interactions.create(
    {
      model: MODEL,
      system_instruction: buildSystemPrompt(),
      input: question,
      tools: [SHOW_CARD],
      generation_config: { thinking_level: "minimal", max_output_tokens: MAX_OUTPUT_TOKENS },
      store: false,
      stream: true,
    },
    // a retry would spend the free quota twice
    { signal, maxRetries: 0 },
  );
  const stream = await unlessAborted(request, signal);
  return toChatEvents(untilAborted(stream, signal), cardFor(question));
}

/** The card the model asked for, or undefined if the arguments are not usable. */
function readCard(json: string) {
  try {
    const args: unknown = JSON.parse(json);
    return typeof args === "object" && args !== null && "topic" in args ? findTopic(args.topic)?.id : undefined;
  } catch {
    return undefined;
  }
}

async function* toChatEvents(
  stream: AsyncIterable<Interactions.InteractionSSEEvent>,
  /** A card already known from the question; it is sent first and the model's choice ignored. */
  asked?: TopicId,
): AsyncGenerator<ChatEvent> {
  const calls = new Map<number, string>();
  let held = "";
  let holdUntil: number | undefined;
  let carded = asked !== undefined;
  if (asked) yield { type: "card", topic: asked };

  for await (const event of stream) {
    if (event.event_type === "error") throw new Error("Gemini stream error");

    if (event.event_type === "step.start" && event.step.type === "function_call") {
      if (event.step.name === SHOW_CARD.name) calls.set(event.index, "");
    } else if (event.event_type === "step.delta" && event.delta.type === "arguments_delta") {
      const soFar = calls.get(event.index);
      if (soFar !== undefined) calls.set(event.index, soFar + (event.delta.arguments ?? ""));
    } else if (event.event_type === "step.stop") {
      const topic = carded ? undefined : readCard(calls.get(event.index) ?? "");
      if (topic) {
        carded = true;
        yield { type: "card", topic };
      }
    } else if (event.event_type === "step.delta" && event.delta.type === "text") {
      held += event.delta.text;
      holdUntil ??= Date.now() + CARD_WAIT_MS;
    }

    if (held && (carded || Date.now() >= (holdUntil ?? 0))) {
      yield { type: "text", text: held };
      held = "";
    }
  }

  if (held) yield { type: "text", text: held };
}
