import { useEffect, useLayoutEffect, useState } from "react";

const THINKING_MS = 800;

/** False while "thinking" about the question identified by `key`, then true. */
export function useExchange(key: string, skipThinking: boolean): boolean {
  const [exchange, setExchange] = useState({ key, ready: false });
  // a new question starts over; adjusted during render so the old answer never flashes
  if (exchange.key !== key) setExchange({ key, ready: false });
  const ready = skipThinking || (exchange.key === key && exchange.ready);

  useEffect(() => {
    if (ready) return;
    const timer = setTimeout(() => setExchange({ key, ready: true }), THINKING_MS);
    return () => clearTimeout(timer);
  }, [key, ready]);

  // Next keeps the chat alive when the visitor leaves: replay it when they return
  useLayoutEffect(() => () => setExchange((current) => ({ ...current, ready: false })), []);

  return ready;
}
