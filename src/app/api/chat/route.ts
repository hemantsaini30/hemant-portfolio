import { getApiKey, openAnswer } from "@/lib/gemini";
import { MAX_QUESTION_LENGTH, MODEL_TIMEOUT_MS } from "@/lib/limits";
import { takeToken } from "@/lib/rate-limit";
import type { ChatEvent } from "@/types/chat";

export const maxDuration = 30;

function fail(status: number, retryAfter?: number) {
  return Response.json({ retryAfter }, { status, headers: retryAfter ? { "Retry-After": String(retryAfter) } : {} });
}

async function readQuestion(request: Request): Promise<string | undefined> {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return;
  try {
    const body: unknown = await request.json();
    if (typeof body !== "object" || body === null || !("question" in body)) return;
    const question = typeof body.question === "string" ? body.question.trim() : "";
    return question && question.length <= MAX_QUESTION_LENGTH ? question : undefined;
  } catch {
    return;
  }
}

// never log the key or the visitor's question
function logFailure(error: unknown) {
  const { name, status } = (error ?? {}) as { name?: string; status?: number };
  console.error("Chat request failed:", name ?? "unknown error", status ?? "");
}

export async function POST(request: Request) {
  const question = await readQuestion(request);
  if (!question) return fail(400);

  const apiKey = getApiKey();
  if (!apiKey) {
    console.error("Chat request failed: GEMINI_API_KEY is not set");
    return fail(503);
  }

  // Vercel sets this header itself, so visitors cannot fake it there
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const wait = takeToken(ip);
  if (wait) return fail(429, wait);

  const abort = new AbortController();
  const stop = () => abort.abort();
  const timer = setTimeout(stop, MODEL_TIMEOUT_MS);
  request.signal.addEventListener("abort", stop);
  const cleanUp = () => {
    clearTimeout(timer);
    request.signal.removeEventListener("abort", stop);
  };

  let events: AsyncGenerator<ChatEvent>;
  try {
    events = await openAnswer(apiKey, question, abort.signal);
  } catch (error) {
    cleanUp();
    logFailure(error);
    // Gemini's own quota is used up
    return (error as { status?: number }).status === 429 ? fail(429, 60) : fail(502);
  }

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: ChatEvent) => controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      try {
        for await (const event of events) send(event);
        send({ type: "done" });
        controller.close();
      } catch (error) {
        logFailure(error);
        // the visitor may already be gone, which closes the stream
        try {
          send({ type: "error" });
          controller.close();
        } catch {}
      } finally {
        cleanUp();
      }
    },
    cancel: stop,
  });

  return new Response(body, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" },
  });
}
