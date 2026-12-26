// Connects pointer input to the simulation and runs the frame loop only while there is smoke.
import * as config from "./config";
import { createSimulation, type Splat } from "./simulation";

const MAX_STEP = 1 / 30; // seconds; keeps the simulation stable after a slow frame

/** A random bright hue; alpha keeps it light on white. */
function randomColor(): Splat["color"] {
  const hue = Math.random() * 360;
  const channel = (offset: number) => {
    const k = (offset + hue / 30) % 12;
    return 0.6 - 0.4 * Math.max(-1, Math.min(k - 3, 9 - k, 1)); // HSL, s 100%, l 60%
  };
  return [channel(0), channel(8), channel(4)];
}

/** Starts the effect on a canvas and returns the function that stops it. */
export function startSmoke(canvas: HTMLCanvasElement): () => void {
  const simulation = createSimulation(canvas);
  if (!simulation) return () => {};

  const listeners = new AbortController();
  const queue: Splat[] = [];
  let frame = 0;
  let previousFrame = 0;
  let lastInput = 0;
  let last: { x: number; y: number } | null = null;
  let color = randomColor();
  let colorSince = 0;

  function tick(now: number) {
    frame = 0;
    if (!simulation) return;
    if (now - lastInput > config.IDLE_MS) {
      simulation.clear();
      return;
    }
    const dt = Math.max(0, Math.min((now - previousFrame) / 1000, MAX_STEP));
    previousFrame = now;
    queue.splice(0).forEach(simulation.splat);
    simulation.step(dt);
    simulation.render();
    frame = requestAnimationFrame(tick);
  }

  function wake() {
    if (frame || document.hidden) return;
    previousFrame = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function toUv(clientX: number, clientY: number) {
    return { x: clientX / canvas.clientWidth, y: 1 - clientY / canvas.clientHeight };
  }

  /** Adds splats along the path from the last position, so fast strokes have no gaps. */
  function move(clientX: number, clientY: number) {
    const now = performance.now();
    const point = toUv(clientX, clientY);
    if (now - lastInput > config.STROKE_GAP_MS || now - colorSince > config.COLOR_CHANGE_MS) {
      color = randomColor();
      colorSince = now;
    }
    lastInput = now;

    if (last) {
      const aspect = canvas.clientWidth / canvas.clientHeight;
      const dx = (point.x - last.x) * aspect;
      const dy = point.y - last.y;
      const distance = Math.hypot(dx, dy);
      const spacing = Math.sqrt(config.SPLAT_RADIUS) / 2;
      const count = Math.min(Math.ceil(distance / spacing), config.MAX_SPLATS_PER_MOVE);
      for (let i = 1; i <= count; i++) {
        queue.push({
          x: last.x + ((point.x - last.x) * i) / count,
          y: last.y + ((point.y - last.y) * i) / count,
          velocityX: (dx / count) * config.SPLAT_FORCE,
          velocityY: (dy / count) * config.SPLAT_FORCE,
          color,
          density: config.SPLAT_DENSITY * Math.min(1, distance / count / spacing),
        });
      }
    }
    last = point;
    wake();
  }

  function lift() {
    last = null;
  }

  const { signal } = listeners;
  const passive = { signal, passive: true };

  // Listening on window lets the smoke follow the pointer over buttons too.
  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "touch") move(event.clientX, event.clientY);
    },
    passive,
  );
  // Touch uses touch events: pointer events are cancelled when the browser starts a scroll.
  window.addEventListener(
    "touchstart",
    ({ touches: [touch] }) => {
      if (touch) last = toUv(touch.clientX, touch.clientY);
    },
    passive,
  );
  window.addEventListener(
    "touchmove",
    ({ touches: [touch] }) => {
      if (touch) move(touch.clientX, touch.clientY);
    },
    passive,
  );
  window.addEventListener("touchend", lift, passive);
  window.addEventListener("touchcancel", lift, passive);
  document.documentElement.addEventListener("pointerleave", lift, passive);
  window.addEventListener("resize", simulation.resize, passive);
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) pause();
      else if (performance.now() - lastInput < config.IDLE_MS) wake();
    },
    { signal },
  );

  return () => {
    listeners.abort();
    pause();
    simulation.dispose();
  };
}
