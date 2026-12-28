import { useLayoutEffect, useRef } from "react";

/**
 * With `follow`, keeps a growing answer in view while the visitor stays at the bottom.
 * Without it, the answer stays at its start.
 */
export function useFollowScroll(resetKey: string, follow: boolean) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const atBottom = useRef(true);

  // a layout effect stops following before the observer sees a card that just arrived
  useLayoutEffect(() => {
    const box = scrollRef.current;
    const content = contentRef.current;
    // without the typing effect the answer arrives whole: leave it at its start
    if (!follow || !box || !content || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new ResizeObserver(() => {
      if (atBottom.current) box.scrollTop = box.scrollHeight;
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, [follow]);

  useLayoutEffect(() => {
    atBottom.current = true;
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [resetKey]);

  function onScroll() {
    const box = scrollRef.current;
    if (box) atBottom.current = box.scrollHeight - box.scrollTop - box.clientHeight < 8;
  }

  return { scrollRef, contentRef, onScroll };
}
