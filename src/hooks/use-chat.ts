import { useEffect, useRef, useState } from "react";

import { requestReply, WAITING, type Reply } from "@/lib/chat-client";
import { REQUEST_TIMEOUT_MS } from "@/lib/limits";

/**
 * The AI reply to `question` (empty for preset answers), and whether typed questions
 * are blocked by the message limit. A new `exchangeKey` starts over.
 */
export function useChat(question: string, exchangeKey: string) {
  const [state, setState] = useState<{ key: string; reply: Reply }>({ key: exchangeKey, reply: WAITING });
  const [limitedUntil, setLimitedUntil] = useState(0);
  // asking the same question again, or coming back to it, does not spend another request
  const answered = useRef<{ question: string; reply: Reply } | null>(null);

  if (state.key !== exchangeKey) setState({ key: exchangeKey, reply: WAITING });
  const reply = state.key === exchangeKey ? state.reply : WAITING;

  useEffect(() => {
    if (!question) return;
    const controller = new AbortController();
    const show = (next: Reply) => setState({ key: exchangeKey, reply: next });
    let timeout: ReturnType<typeof setTimeout> | undefined;

    // deferred, so an effect that is cleaned up at once never sends a request
    const start = setTimeout(async () => {
      if (answered.current?.question === question) return show(answered.current.reply);
      timeout = setTimeout(() => controller.abort("timeout"), REQUEST_TIMEOUT_MS);
      const result = await requestReply(question, controller.signal, show);
      clearTimeout(timeout);
      if (result.status === "done") answered.current = { question, reply: result };
      if (result.retryAfter) setLimitedUntil(Date.now() + result.retryAfter * 1000);
    }, 0);

    return () => {
      clearTimeout(start);
      clearTimeout(timeout);
      controller.abort();
    };
  }, [question, exchangeKey]);

  useEffect(() => {
    if (!limitedUntil) return;
    const timer = setTimeout(() => setLimitedUntil(0), Math.max(0, limitedUntil - Date.now()));
    return () => clearTimeout(timer);
  }, [limitedUntil]);

  return { reply, limited: limitedUntil > 0 };
}
