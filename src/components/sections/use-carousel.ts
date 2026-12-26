import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";

const DRAG_THRESHOLD = 5;
const SETTLE_MS = 500;

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

/** A scroll-snap row with arrow steps and mouse dragging; touch and trackpads scroll natively. */
export function useCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const dragged = useRef(false);
  const settling = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false, fits: false });

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const next = { atStart: track.scrollLeft <= 1, atEnd: track.scrollLeft >= max - 1, fits: max <= 1 };
    setEdges((now) =>
      now.atStart === next.atStart && now.atEnd === next.atEnd && now.fits === next.fits ? now : next,
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [measure]);

  /** Moves one card back (-1) or forward (1). */
  function step(direction: -1 | 1) {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !(card instanceof HTMLElement)) return;
    const distance = card.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({ left: direction * distance, behavior: scrollBehavior() });
  }

  function onPointerDown(event: PointerEvent<HTMLUListElement>) {
    dragged.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    clearTimeout(settling.current);
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
  }

  function onPointerMove(event: PointerEvent<HTMLUListElement>) {
    if (!drag.current) return;
    // the button was released outside the row before the drag started
    if (event.buttons === 0) {
      drag.current = null;
      return;
    }
    const distance = event.clientX - drag.current.x;
    if (!dragged.current) {
      if (Math.abs(distance) < DRAG_THRESHOLD) return;
      dragged.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      // snapping would fight the pointer
      event.currentTarget.style.scrollSnapType = "none";
    }
    event.currentTarget.scrollLeft = drag.current.left - distance;
  }

  /** Glides to the nearest card, then turns snapping back on. */
  function release(event: PointerEvent<HTMLUListElement>) {
    if (!drag.current) return;
    drag.current = null;
    if (!dragged.current) return;
    const track = event.currentTarget;
    const cards = Array.from(track.children) as HTMLElement[];
    const max = track.scrollWidth - track.clientWidth;
    const stops = [...cards.map((card) => Math.min(card.offsetLeft - cards[0].offsetLeft, max)), max];
    const distanceTo = (stop: number) => Math.abs(stop - track.scrollLeft);
    const nearest = stops.reduce((best, stop) => (distanceTo(stop) < distanceTo(best) ? stop : best));
    track.scrollTo({ left: nearest, behavior: scrollBehavior() });
    settling.current = setTimeout(() => (track.style.scrollSnapType = ""), SETTLE_MS);
  }

  // the click that ends a mouse drag must not open a card
  function onClickCapture(event: MouseEvent) {
    if (!dragged.current || event.detail === 0) return;
    event.preventDefault();
    event.stopPropagation();
  }

  const trackProps = {
    onScroll: measure,
    onPointerDown,
    onPointerMove,
    onPointerUp: release,
    onPointerCancel: release,
    onClickCapture,
  };

  return { trackRef, trackProps, step, ...edges };
}
