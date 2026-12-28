"use client";

import { useEffect, useRef } from "react";

import { startSmoke } from "./fluid/smoke";

// The smoke does not start for reduced motion, or on phones.
const OFF_QUERIES = [
  "(prefers-reduced-motion: reduce)",
  "(pointer: coarse) and (max-width: 639px)",
  "(pointer: coarse) and (max-height: 500px)", // a phone held sideways
];

export function FluidCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  // Runs again each time the route is shown: hidden routes have their effects cleaned up.
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const queries = OFF_QUERIES.map((query) => window.matchMedia(query));
    let stop: (() => void) | undefined;

    const update = () => {
      if (queries.some((query) => query.matches)) {
        stop?.();
        stop = undefined;
      } else {
        stop ??= startSmoke(canvas);
      }
    };

    update();
    queries.forEach((query) => query.addEventListener("change", update));
    return () => {
      queries.forEach((query) => query.removeEventListener("change", update));
      stop?.();
    };
  }, []);

  return (
    <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-1 h-full w-full" />
  );
}
