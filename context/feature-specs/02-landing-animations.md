# 02 — Landing animations

## Goal
Colorful fluid smoke that follows the cursor, entrance animations, hover effects.

## Reference images
`assets/dashboard.png` shows only faint pastel smoke trails. The smoke was tuned against screenshots of the live reference site; entrance and hover values are still estimated.

## Layout
Full-viewport `<canvas>`, fixed, behind the content and above the watermark, `pointer-events: none`, `aria-hidden`. Landing only.

## Behavior and states
- Own WebGL fluid simulation (stable fluids: splat, advection, curl/vorticity, pressure solve, display), written from scratch. No fluid library.
- Pointer position is read from `window`, so smoke follows even over buttons. Touch drag also splats.
- Dense, liquid look on white, matched to the live reference site (owner, 2026-12-26): bright hues up to 0.75 alpha, lit like a surface for glossy edges. The hue changes per stroke and along it; trails fade in about 3–4s.
- Settings live in `effects/fluid/config.ts`: dye resolution 1024, simulation 128, velocity dissipation 2.0, density dissipation 1.0, curl 3, splat radius 0.22%, pressure iterations 20.
- No WebGL or missing float textures → render nothing; page works as before.
- Loop pauses when the tab is hidden and when idle for 6s; effect cleanup frees GL resources (the route is hidden, not unmounted — see `architecture-context.md`).
- Reduced motion or `(pointer: coarse)` with width < 640 → do not start.
- Cap device pixel ratio at 2.

## Animations
Entrance, hover and wave timings from the table in `ui-context.md`. Entrance plays once per page load, not on every return to `/`. Watermark fades in.

## Components and files
- `src/components/effects/fluid-canvas.tsx`, `effects/fluid/` (`shaders.ts`, `simulation.ts`, `gl.ts`)
- `src/components/landing/entrance.tsx` (motion wrapper); edits to greeting, quick buttons
- Library: `motion` (confirm first)

## Data needed
None.

## Responsive
Tablet: on. Phone: off (revisited in 09).

## Out of scope
Smoke on `/chat`; settings UI; sound.

## Acceptance checklist
- [ ] Moving the mouse leaves soft colored smoke that fades away.
- [ ] Text and buttons stay readable and clickable.
- [ ] Items appear in order on first load, without layout jumps.
- [ ] Buttons lift on hover and shrink slightly on press; the hand waves.
- [ ] Going to `/chat` and back leaves one working canvas, no console errors.
- [ ] With "reduce motion" on in Windows: no smoke, no slides.
- [ ] Mouse movement stays smooth; CPU/GPU settles when the mouse is still.
