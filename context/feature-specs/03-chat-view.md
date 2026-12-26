# 03 — Chat view

## Goal
`/chat`: header, answer area, quick buttons, input, typing effect, welcome popup and questions drawer. Preset answers only.

## Reference images
`after-sending-screen.png`, `after-sending-screen2.png` (bubble, dots, disabled state), `me2.png` (text answer), `after-clicking-3dots.png` (drawer), `!!.png` (welcome popup). All in `assets/`; chat views ÷1.2.

## Layout (CSS px at 1598×730, estimated)
- **Header:** Resume button left 25 / top 34. Small memoji centered, top 33, height ~48, links to `/`. `Info` 24px button, center 55 from the right, 48 from the top.
- **Answer area:** centered column 720px, from y ≈ 106 to ≈ 525, scrolls on its own, thin scrollbar at the column's right edge. White fade over the top ~100px so content slides under the memoji.
- **Question bubble:** centered at the top of the area. **Typing dots:** left edge of the column, ~56px below.
- **Bottom block:** "⌄ Hide quick questions" 12px (center y 548) · quick buttons y 566–612 (compact, gap 12, plus ⋯) · input 736×58 at y 623–681. 16–24px bottom margin (no "Powered by").

## Behavior and states
| State | Shows |
|---|---|
| Thinking | bubble + dots, current topic button highlighted, send disabled, ~800ms |
| Answering | bubble goes; section (if topic) then text types out. Buttons stay enabled; a new choice cancels and restarts |
| Done | full answer, scrollable |
| Unknown or missing params | short greeting inviting a question |
| Free question (`q`) | fixed reply: free questions arrive soon; use the buttons |

- One question and answer at a time.
- Clicking the text skips the typing. Auto-scroll follows only if the visitor is already at the bottom.
- "Hide quick questions" collapses the row and becomes "⌃ Show quick questions".
- Sections for 04–08 are temporary title-only placeholders here.
- The disabled look in `after-sending-screen2.png` and the "message limit" text are feature 10.

**Drawer (⋯):** bottom sheet ~60% height, handle, content max 448px, scrolls. Category heading (icon + 20/600) with divider, then question rows; the first row overall is black with `Sparkles`. Choosing one closes the drawer and asks it (preset if the category has a `topic`, else `q`). Closes on backdrop, Esc, drag down.

**Welcome popup (info):** centered dialog ~1000px max, radius 24. "Welcome to my AI Portfolio" 36/700, black close circle, surface panel with two short headed paragraphs (what this is, why), "Start Chatting" dark pill, small line with a "Contact me" link (→ contact topic). Own wording, stored in the data file's UI copy. Opens from the info button only.

## Animations
Bubble, dots, typing, drawer, dialog per `ui-context.md`.

## Components and files
`src/app/chat/page.tsx` · `src/components/chat/`: `chat-view`, `chat-header`, `message-area`, `question-bubble`, `typing-dots`, `typed-text`, `answer`, `quick-bar`, `chat-input`, `questions-drawer`, `welcome-dialog` · `ui/dialog.tsx` (native `<dialog>`) · `lib/answers.ts` · `quick-buttons` compact variant.

## Data needed
`answers`, `suggested` and welcome copy (added to the data file and its types in this feature), memoji. Write neutral preset questions; do not copy the reference's wording.

## Responsive
< 640: header items shrink; quick buttons scroll sideways; input sticks to the bottom using `dvh` and safe-area inset; popup is full screen; drawer 80% height.

## Out of scope
Real AI, history, section designs (04–08).

## Acceptance checklist
- [ ] Each landing button shows its question bubble, dots, then a typed answer.
- [ ] A typed question shows the "coming soon" reply.
- [ ] Switching topics mid-typing never mixes two answers.
- [ ] Clicking the text finishes it instantly.
- [ ] Hide/show quick questions works.
- [ ] ⋯ opens the drawer; a question asks it; Esc, backdrop and drag close it.
- [ ] Info opens the popup; Start Chatting and × close it; focus returns to the info button.
- [ ] The memoji goes home; browser Back and reload behave sensibly.
- [ ] The page itself never scrolls; only the answer area does.
