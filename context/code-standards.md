# Code standards

## TypeScript
- `strict` stays on. No `any`, no `@ts-ignore`, no non-null `!` without a comment saying why.
- Type all props. Shared content types live in `src/types/`.
- Validate anything from outside (URL params, request bodies, model output) before use.
- Import with `@/…`.

## Naming and files
- Files: `kebab-case.tsx`. Components: `PascalCase`. Hooks: `useThing` in `use-thing.ts`. Constants: `UPPER_SNAKE_CASE`.
- One main component per file, named export (default export only where Next requires it).
- Keep files under ~200 lines; split before that.
- No personal text in components. It comes from `src/data/portfolio.ts`.

## Server and client components
- Server by default. Add `"use client"` only for state, effects, events or browser APIs, on the smallest component that needs it.
- Secrets and the Gemini SDK are used only in server code. Those modules start with `import "server-only"`.

## Tailwind
- Tokens in `@theme` in `globals.css`; use token classes, not raw hex in components.
- Use the default scale; arbitrary values only when a measured value has no close step.
- Mobile-first: base = phone, then `sm:`, `lg:`.
- Merge conditional classes with a tiny local `cn()` helper.
- Custom CSS only for keyframes and things utilities cannot do.

## Accessibility
- Real `<button>`, `<a>`, `<form>`, `<dialog>`; one `<h1>` per page.
- Everything works by keyboard; visible focus ring; icon-only buttons have `aria-label`.
- Images have meaningful `alt`; decorative canvas and watermark are `aria-hidden`.
- Answer area is `aria-live="polite"` and announces the full answer, not each typed character.
- Respect `prefers-reduced-motion`. Text contrast ≥ 4.5:1.

## Images
`next/image` with explicit sizes. Only images the site shows go in `public/`. Never reference `assets/` from code.

## Errors
- Every fetch handles loading, failure and abort. Show a short friendly message, never a stack trace or raw API error.
- Missing optional content hides its element. A missing image shows a neutral placeholder.
- Log server errors without the API key or the visitor's full question.

## Secrets and git
- Keys only in `.env.local` (ignored by `.env*`). Never `NEXT_PUBLIC_` for a secret. Never print or paste a key.
- `assets/` is git-ignored: it holds another person's photos and email address.
- Before each commit, check `git status` and the diff for secrets.

## Done means
`npm run lint` and `npm run build` pass with no new warnings, and no console errors in the browser.
