# 01 — Landing dashboard

## Goal
The first screen at `/`, static and pixel-close to the reference, plus the base tokens, fonts and content file everything else uses.

## Reference images
`assets/dashboard.png` (1918×876, ÷1.125 = CSS px). Memoji: `public/images/memoji-wavy.png`. Logo: `public/images/logo.png` (black lotus with tilak).

## Layout (CSS px at 1706×778, estimated)
White page, one horizontally centered column, `min-h-dvh`, no scroll. On taller screens center the column vertically.

| # | Element | Position | Size and style |
|---|---|---|---|
| 1 | Resume button | fixed, left 24, top 36 | height 45, auto width, px 16, pill, 1px `border`, white. 24px `foreground` square (radius 6) with white `FileText` 14px · "Resume" 14/500 · `ChevronRight` 16. Gap 12 |
| 2 | Logo tile | centered, top 25 | 56×56, white, radius 16, logo shadow. `profile.logo` centered, ~40px wide |
| 3 | Greeting | center y ≈ 100 | "Hey, I'm {name} 👋", 24/600, `text` |
| 4 | Title `<h1>` | box y 120–192 | `profile.title`, 72/700, line-height 1, `foreground` |
| 5 | Memoji | y 240–504 | height 264, width auto (~221) |
| 6 | Ask box | y 540–602 | 512×62 pill, 1px `border`, white 30% + backdrop blur. Padding-left 24. Placeholder "Ask me anything…" 16 `placeholder`. Send: 40px circle, `accent` 70%, white `ArrowRight` 20, inset 9 from right |
| 7 | Quick buttons | y 618–700 | row of 5, max width 672, each ~124×82, gap 12, radius 16, 1px `border`, white 30% + blur. Icon 18px (topic color) above label 14/500 `text-button`, gap 4 |
| 8 | Watermark | bottom, glyph tops at y ≈ 622 | first name or `[NAME]`, ~256/700, centered, cropped by the bottom edge, gradient neutral-500 10% → 0% downwards. Behind everything, `pointer-events: none`, never causes horizontal scroll. Scale the size with the name length so it fits ~1190px |

Stacking: watermark (z 0) < smoke canvas from feature 02 (z 1) < content (z 10).

## Behavior and states
- Ask box is a `<form>`. Enter or send → `router.push('/chat?q=' + encodeURIComponent(trimmed))`. Empty or whitespace does nothing. `maxLength` 300.
- Quick button → `/chat?topic=me|projects|skills|education|contact`.
- Until feature 03, `/chat` is a stub: the received topic or question and a "Back" link.
- Resume: `<a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">`.
- Hover: buttons get `surface` background; send goes to 100% accent. Press: scale 0.97. Focus-visible ring on all.

## Animations
None here except the 150ms hover/press color transition. Entrance, wave and smoke are feature 02.

## Base tokens and fonts (part of this feature)
- `globals.css`: `@theme` colors from `ui-context.md`, system font stack; remove dark mode, Geist and Arial.
- `layout.tsx`: remove Geist; `metadata` title "{name} — {title}" and description from the data file.
- Delete the scaffold's unused SVGs in `public/`.

## Components and files
- `src/types/portfolio.ts`, `src/data/portfolio.ts` already exist (filled from the resume and GitHub)
- `src/lib/topics.ts` (id, label, icon, color for the 5 topics), `src/lib/cn.ts`
- `src/components/ui/resume-button.tsx`, `ui/quick-buttons.tsx` (`variant: "tile"`; "compact" comes in 03)
- `src/components/landing/logo.tsx`, `greeting.tsx`, `ask-box.tsx`, `watermark.tsx`
- `src/app/page.tsx`, `layout.tsx`, `globals.css`, `chat/page.tsx` (stub)
- Library: `lucide-react` (confirm first)

## Data needed
Name, title, memoji, logo, resume URL, short intro (for metadata). All present.

## Responsive
Basic only (full pass in 09): below 640, title 40px, memoji 180px, buttons wrap 3 + 2, ask box full width with 16px margins, Resume button shrinks to icon + label without overlapping the logo. Scrolling is allowed on short screens.

## Out of scope
Smoke, entrance animations, chat behavior, info button, drawer.

## Acceptance checklist
- [ ] The black lotus logo is sharp, with no checkerboard around it.
- [ ] At 1706×778 (or full screen on your laptop) it looks like `dashboard.png`, with your memoji and text, no scrollbar.
- [ ] Top-left says "Resume" and opens `/resume.pdf` in a new tab.
- [ ] No "Powered by", "Build your AI portfolio" or reference branding.
- [ ] Each of the 5 buttons opens `/chat` with the right topic.
- [ ] Typing a question and pressing Enter, or clicking the arrow, opens `/chat` with that question.
- [ ] An empty or space-only question does nothing.
- [ ] Tab reaches every control with a visible ring; Enter activates it.
- [ ] Changing the name in `src/data/portfolio.ts` updates greeting, watermark and tab title.
- [ ] At 375px wide there is no horizontal scroll and nothing overlaps.
- [ ] `npm run lint` and `npm run build` pass.
