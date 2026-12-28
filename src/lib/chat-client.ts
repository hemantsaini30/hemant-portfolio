import { findTopic } from "@/lib/topics";
import type { ChatEvent } from "@/types/chat";
import type { TopicId } from "@/types/portfolio";

export type Reply = {
  status: "waiting" | "streaming" | "done" | "error" | "limited";
  text: string;
  card?: TopicId;
  /** The card came after the text had started, so it goes below it. */
  cardLate?: boolean;
  /** With `limited`: seconds until the visitor may type again. */
  retryAfter?: number;
};

export const WAITING: Reply = { status: "waiting", text: "" };

function parseEvent(line: string): ChatEvent {
  const event = JSON.parse(line) as ChatEvent;
  if (event.type === "text" && typeof event.text === "string") return event;
  if (event.type === "card" && findTopic(event.topic)) return event;
  if (event.type === "done") return event;
  return { type: "error" };
}

async function readLines(body: ReadableStream<Uint8Array>, onLine: (line: string) => void) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return;
    const lines = (buffer + decoder.decode(value, { stream: true })).split("\n");
    buffer = lines.pop() ?? "";
    lines.filter(Boolean).forEach(onLine);
  }
}

/** Asks `/api/chat`, reporting the reply as it grows. Resolves with the final one. */
export async function requestReply(
  question: string,
  signal: AbortSignal,
  onUpdate: (reply: Reply) => void,
): Promise<Reply> {
  let reply = WAITING;
  const update = (change: Partial<Reply>) => {
    reply = { ...reply, ...change };
    onUpdate(reply);
  };

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
      signal,
    });

    if (response.status === 429) {
      const seconds = Number(response.headers.get("Retry-After"));
      update({ status: "limited", retryAfter: seconds > 0 ? seconds : 60 });
      return reply;
    }
    if (!response.ok || !response.body) throw new Error("Request failed");

    let finished = false;
    await readLines(response.body, (line) => {
      const event = parseEvent(line);
      if (event.type === "text") update({ status: "streaming", text: reply.text + event.text });
      else if (event.type === "card") update({ status: "streaming", card: event.topic, cardLate: reply.text !== "" });
      else if (event.type === "done") finished = true;
      else throw new Error("Answer failed");
    });
    if (!finished || (!reply.text && !reply.card)) throw new Error("Answer incomplete");
    update({ status: "done" });
  } catch {
    // an abort for leaving the question is not an error; a timeout is
    if (!signal.aborted || signal.reason === "timeout") update({ status: "error" });
  }
  return reply;
}
