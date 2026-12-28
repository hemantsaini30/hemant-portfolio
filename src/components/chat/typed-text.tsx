"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { hasLink, RichText, toPlainText } from "@/components/chat/rich-text";

const MS_PER_CHARACTER = 15;

type TypedTextProps = {
  text: string;
  /** More text is still on its way. */
  streaming?: boolean;
  /** Format bold, lists and links (model answers). */
  rich?: boolean;
  children?: ReactNode;
};

/** Types `text` out, then shows `children`; screen readers get all of the text at once. */
export function TypedText({ text, streaming = false, rich = false, children }: TypedTextProps) {
  const [count, setCount] = useState(0);
  // survives the effect re-running when text arrives or Next hides and shows the route
  const typed = useRef(0);
  const caughtUp = count >= text.length;
  const done = caughtUp && !streaming;

  useEffect(() => {
    if (caughtUp) return;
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
  }, [text, caughtUp]);

  function finish() {
    typed.current = text.length;
    setCount(text.length);
  }

  const shown = text.slice(0, count);
  // nothing is announced until the whole answer is here
  const spoken = streaming ? "" : text;

  // links have to be reachable, so a finished answer that has some is not hidden
  const readable = rich && done && hasLink(text);

  return (
    <div>
      <div onClick={finish} className="leading-[1.65] break-words">
        {rich ? (
          <>
            <p className="sr-only">{toPlainText(spoken)}</p>
            <div aria-hidden={!readable} aria-live="off" inert={!done} className="flex flex-col gap-3">
              <RichText text={shown} />
            </div>
          </>
        ) : (
          <p className="whitespace-pre-line">
            <span className="sr-only">{spoken}</span>
            <span aria-hidden>{shown}</span>
          </p>
        )}
      </div>
      {!caughtUp && (
        <button type="button" onClick={finish} className="sr-only rounded-md text-sm text-link focus-visible:not-sr-only">
          Show full answer
        </button>
      )}
      {done && children}
    </div>
  );
}
