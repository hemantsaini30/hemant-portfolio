# 09 — Responsive and polish

## Goal
The whole site works well on phone and tablet, is accessible, fast, and handles loading and errors.

## Reference images
**No reference image yet** for mobile or tablet. Ask the owner for phone screenshots before starting; otherwise follow the proposals in `ui-context.md`.

## Layout
Check 360, 375, 768, 1024, 1440, 1706 and 1920 wide, plus a short landscape phone (667×375). Per-feature rules are in each spec's "Responsive" section.

## Behavior and states
- Safe-area insets; `dvh`; the on-screen keyboard must not hide the input.
- Touch targets ≥ 44px; hover effects only under `(hover: hover)`.
- Smoke off on phones; lighter resolution on tablets.
- `loading`, `error` and `not-found` pages in the site's style.
- Images: correct `sizes`, priority only for the landing memoji.
- Metadata: title, description, favicon (from the logo), Open Graph image from own assets.

## Animations
Audit all for reduced motion; no layout shift.

## Components and files
`app/error.tsx`, `loading.tsx`, `not-found.tsx`, `icon.tsx`, `opengraph-image.tsx`; edits across components.

## Data needed
Real content and images if available by now.

## Responsive
This is the feature.

## Out of scope
New features, offline/PWA, dark mode.

## Acceptance checklist
- [ ] No horizontal scroll or overlap at any listed width.
- [ ] On a real phone: ask a question with the keyboard open; input stays visible.
- [ ] Keyboard only: every feature works, focus always visible.
- [ ] Reduced motion: no slides, typing effect or smoke.
- [ ] Lighthouse (production build) ≥ 90 for Accessibility, Best Practices and SEO; ≥ 85 Performance on mobile.
- [ ] A wrong URL shows your 404 page with a way home.
