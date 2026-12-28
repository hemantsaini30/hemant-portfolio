# UI context (design system)

## How to read the numbers
- **Colors** were sampled from screenshot pixels. Token mapping (which Tailwind color) is inferred.
- **Sizes are estimated.** They are CSS px: screenshot px ÷ **1.125** for `dashboard.png`, ÷ **1.2** for chat screenshots (two different zoom levels). Font sizes were fitted by measuring text widths in Segoe UI.
- **Every timing, shadow, hover and focus style is estimated** (no video or hover screenshots).
- The thin dark line at the very top of some screenshots is browser chrome, not design.

### Comparing with screenshots
| View | Window size | Device scale factor |
|---|---|---|
| Landing | 1706 × 778 | 1.125 |
| Chat | 1598 × 730 | 1.2 |

```
chrome --headless=new --window-size=1706,778 --force-device-scale-factor=1.125 --screenshot=out.png http://localhost:3000
```
Chrome is at `C:/Program Files/Google/Chrome/Application/chrome.exe`. Write screenshots to the scratchpad. If the headless viewport differs from the window size, adjust until the output matches the reference dimensions.

## Colors
| Token | Hex | Use |
|---|---|---|
| background | `#ffffff` | page |
| foreground | `#09090b` | titles (zinc-950) |
| text | `#18181b` | body, headings, dark pills, "Start Chatting" (zinc-900) |
| text-muted | `#6b6b74` | meta, social links (zinc-500 is `#71717b`; darkened for 4.5:1) |
| text-subtle | `#6a7282` | "Hide quick questions" (gray-500) |
| text-button | `#364153` | quick-button labels (gray-700) |
| placeholder | `#6b6b6b` | input placeholder (sampled `#737373`; darkened for 4.5:1) |
| surface | `#f4f4f5` | contact card, photo frame, tags (zinc-100) |
| surface-popup | `#f5f5f7` | project popup panels |
| surface-row | `#f7f8f9` | drawer question rows |
| input-chat | `#ececf0` | chat input bar |
| border | `#e4e4e7` | buttons, inputs (zinc-200) |
| accent | `#0171e3` | send button: 70% opacity on landing, 50% on empty chat input, 100% on hover (estimated) |
| bubble | `#0071eb` | user question bubble (sampled `#007aff`; darkened for 4.5:1) |
| link | `#1567e0` | email and inline links (sampled `#2b7fff`; darkened for 4.5:1) |
| icon-me | `#329696` | |
| icon-projects | `#3e9858` | |
| icon-skills | `#856ed9` | |
| icon-education | `#b95f9d` | |
| icon-contact | `#c19433` | |
| overlay-drawer | black 60% + blur | |
| overlay-project | black 80% | |
| overlay-welcome | black 50% | |

Light theme only. Remove the scaffold's dark-mode media query.

## Fonts
System stack, no web font: `ui-sans-serif, system-ui, "Segoe UI", sans-serif` plus emoji fonts. The reference renders as Segoe UI on Windows (estimated). Remove Geist. Weights: 400, 500, 600, 700.

## Type scale (estimated)
| Role | Size / weight |
|---|---|
| Watermark | ~256px / 700 |
| Hero title | 72px / 700, line-height 1 |
| Section heading (Skills, Contacts) | 36px / 700 (Skills), 600 (Contacts) |
| Projects and Education headings | 30px / 700 |
| Profile name | 30px / 600 |
| Greeting | 24px / 600 |
| Category heading, email | 18px / 600 |
| Body, chat text, inputs, drawer rows | 16px / 400, line-height ~1.65 (chat text) |
| Buttons | 14px / 500 |
| "Hide quick questions", skill pills | 12px / 400, 500 |

## Spacing, radius, shadows (estimated)
- 4px grid. Gaps: 8 (pills), 12 (quick buttons), 16 (cards, stacked blocks), 40 (photo to bio).
- Chat column: `max-w-3xl` (768) with 16px side padding = 736px; answer content has 8px more = 720px.
- Radius: 8 skill pill · 10 drawer row, popup link row · 16 quick button, logo tile, photo · 24 project card, contact card, photo frame, popup panel · full for inputs, Resume button, tags, bubble, circle buttons.
- Shadow: only the logo tile (`0 8px 24px rgb(0 0 0 / 0.08)`) and popups (`0 24px 64px rgb(0 0 0 / 0.2)`). Everything else is flat with a 1px border.

## Icons
Lucide, stroke 2. Me `Laugh` · Projects `BriefcaseBusiness` · Skills `Layers` · Education `GraduationCap` · Contact `UserRoundSearch` · send `ArrowRight` (landing), `ArrowUp` (chat) · `ChevronRight`, `ChevronDown`, `LayoutTemplate`, `Database`, `Wrench`, `BookOpen`, `Info`, `CircleEllipsis`, `X`, `ArrowLeft`, `Sparkles`, `Link`, `Code`, `Cpu`, `PenTool`.

## Components and states
"Hover / focus / active" values are estimated. Every interactive element gets a 2px accent focus-visible ring with 2px offset.

| Component | Default | Other states |
|---|---|---|
| ResumeButton | pill 45px high, white, border, 24px dark square icon + "Resume" + chevron | hover: surface bg |
| Quick button, tile (landing) | 124×82, radius 16, border, white 30% + blur, icon over label | hover: surface bg, lift 2px; active: scale 0.97 |
| Quick button, compact (chat) | 46px high, icon beside label, radius 16 | current topic: `#f6f6f7` bg; disabled: 50% opacity |
| More button | 52×46, `CircleEllipsis` | same as compact |
| Landing input | 512×62 pill, border, white + blur, 40px accent circle | focus: darker border; empty submit does nothing |
| Chat input | 736×58 pill, `#ececf0` | empty: send at 50%; loading: send disabled; limit reached: placeholder shows message, input disabled |
| Question bubble | `bubble` bg, white 16px, pill, 40px high, centered | — |
| Typing dots | three 5px dark dots, left-aligned | pulse in sequence |
| Skill pill | 29px high, `text` bg, white 12px, radius 8 | none (not clickable) |
| Tag pill | 28px high, surface bg, 14px | none |
| Project card | 224×320, radius 24, cover image, label + name top-left in white | hover: scale 1.02 |
| Carousel arrows | 40px circles, surface | at start/end: disabled, faded |
| Drawer row | 56px, surface-row, chevron right | featured row: black bg, white text, `Sparkles`; hover: surface |
| Close button | 24–40px dark circle, white X | hover: black |

## Page layouts
- **Landing:** one centered column, fills the viewport, no scroll on desktop. Exact measurements in spec 01.
- **Chat:** full height. Fixed header (Resume left, memoji center, info right) → scrolling answer area with a white fade at the top → bottom block (hide toggle, quick buttons, input). Details in spec 03.

## Animations (estimated)
| What | Timing |
|---|---|
| Landing entrance, top items | fade + 20px slide down, 600ms, ease-out, 100ms stagger |
| Landing entrance, input and buttons | fade + 20px slide up, 600ms, 200ms delay |
| Watermark | fade 1000ms |
| Button hover / press | 150ms |
| Waving hand | rotate ±15°, 1.5s, twice |
| Question bubble in | fade + rise 10px, 200ms |
| Typing dots | 1.2s loop, 150ms offset |
| Typing effect | ~15ms per character, click to skip |
| Card / section in | fade + rise 16px, 300ms |
| Dialog | fade + scale 0.96→1, 200ms |
| Drawer | slide up 300ms |
| Header fade when answer appears | 200ms |

`prefers-reduced-motion`: no slides, scaling, typing effect or smoke.

## Responsive (no mobile screenshots exist; all proposed)
| Width | Behavior |
|---|---|
| < 640 | title 40px, memoji 180px high, quick buttons 3 per row (landing) or horizontal scroll (chat), single column, popups full screen |
| 640–1023 | title 56px, 5 buttons in one row, profile stacks |
| ≥ 1024 | reference layout |
| height ≤ 500 (`short:` variant) | landscape phones and keyboard-shortened windows: smaller header, logo, memoji, titles, tiles and inputs; drawer 90dvh |

Small controls keep their visual size and get a 44px tap area with the `hit-area` utility. Safe-area insets need `viewportFit: "cover"` (set in the layout).
