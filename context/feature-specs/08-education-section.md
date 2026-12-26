# 08 — Education section

## Goal
Education inside the chat, presented like Projects: a horizontal row of cards (college, Class XII, Class X), then text. Replaces the earlier "Fun" section.

## Reference images
No education screenshot exists. Follow `assets/project.png`, `project2.png` (row, arrows, text below) and `project-popup.png` (popup).

## Layout (estimated)
- Heading "My Education" 30/700, 40px, then the card row from spec 05: cards 224×320, radius 24, gap 16, two arrow circles below right.
- Card (no photos, so a dark gradient fill): label `degree` 16/600 and `institute` 24/700 top-left in white; `years` and `score` at the bottom.
- Below: preset text, then a numbered list: **degree** – institute, years, score.
- Popup (same dialog as projects): label degree, title institute, grey panel with years and score.

## Behavior and states
Order: B.Tech, Class XII, Class X. Same scrolling, arrow, popup, keyboard and close behavior as spec 05. Arrows hidden when all three cards fit.

## Animations
Same as spec 05.

## Components and files
`sections/education-section.tsx`, `education-card.tsx`, `education-dialog.tsx`; reuse the carousel and `ui/dialog.tsx` from 05 and 03 (make the carousel generic instead of copying it). Wire into `chat/answer.tsx`.

## Data needed
`education[]`: degree, institute, years, score. Already filled from the resume.

## Responsive
< 640: cards 200×288, swipe; popup full screen.

## Out of scope
Institute logos or photos, coursework lists, certificates.

## Acceptance checklist
- [ ] The Education button shows three cards in a horizontal row: college, 12th, 10th.
- [ ] Degree, institute, years and score match your resume.
- [ ] Cards scroll sideways on a narrow window.
- [ ] A card opens a popup; ×, Esc and a backdrop click close it.
- [ ] Text appears below the cards, as in the other sections.
