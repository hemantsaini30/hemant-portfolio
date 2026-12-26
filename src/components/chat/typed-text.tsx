"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const MS_PER_CHARACTER = 15;

/** Types `text` out, then shows `children`; screen readers get all of the text at once. */
export function TypedText({ text, children }: { text: string; children?: ReactNode }) {
  const [count, setCount] = useState(0);
  // survives the effect re-running when Next hides and shows the route
  const typed = useRef(0);
  const done = count >= text.length;

  useEffect(() => {
    if (done) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = typed.current;
    let start: number | undefined;
    let frame = requestAnimationFrame(function tick(now) {
      if (typed.current >= text.length) return;
      start ??= now;
      const elapsed = Math.floor((now - start) / MS_PER_CHARACTER);
      typed.current = reduced ? text.length : Math.min(text.length, from + elapsed);
      setCount(typed.current);
      if (typed.current < text.length) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [text, done]);

  function finish() {
    typed.current = text.length;
    setCount(text.length);
  }

  return (
    <div>
      <p onClick={finish} className="leading-[1.65] break-words whitespace-pre-line">
        <span className="sr-only">{text}</span>
        <span aria-hidden>{text.slice(0, count)}</span>
      </p>
      {!done && (
        <button type="button" onClick={finish} className="sr-only rounded-md text-sm text-link focus-visible:not-sr-only">
          Show full answer
        </button>
      )}
      {done && children}
    </div>
  );
}
