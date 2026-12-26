# 05 — Projects section

## Goal
Horizontally scrolling project cards, a detail popup, and a short list below.

## Reference images
`assets/project.png`, `assets/project2.png` (÷1.2), `assets/project-popup.png`, `assets/project-popup2.png` (zoom unknown).

## Layout (estimated)
**Row:** "My Projects" 30/700, 40px, cards 224×320, radius 24, gap 16, clipped at the column edge. Card: cover image fills it (dark gradient fallback); label 16/600 and name 30/700 in white, 32px from the top-left; top gradient for contrast. Below, right-aligned: two 40px arrow circles.

**Text:** preset intro, then a numbered list: **name** – summary.

**Popup:** dialog max 768px, max height 90dvh, scrolls inside, radius 24, white, overlay black 80%, padding 40. Dark close circle stays top-right while scrolling.
1. Label 12/600, name 36/600.
2. `surface-popup` panel (radius 16, padding 24): year 12 muted, description, "TECHNOLOGIES" 12 muted, small grey tags.
3. "Links" + `Link` icon, divider, one full-width row per link (radius 10, chevron).
4. Images stacked full width, radius 8.

## Behavior and states
- CSS scroll-snap; drag, trackpad, shift-wheel and arrows (one card per click). Arrows disabled at the ends and hidden if all cards fit.
- Card is a button. Popup closes on ×, Esc, backdrop; focus returns to the card; page behind does not scroll.
- Links open in a new tab. Empty year, links or images are hidden. No projects → one placeholder card.

## Animations
Cards rise in with 80ms stagger; hover scale 1.02; popup fade + scale.

## Components and files
`sections/projects-section.tsx`, `project-carousel.tsx`, `project-card.tsx`, `project-dialog.tsx`.

## Data needed
`projects[]`: name, label, one-line summary, description, year, tech, links, cover, images. Images go in `public/images/projects/`. Text and links are filled; screenshots can come from `docs/screenshots/` in the GhostAi and duolingo_clone repos and `docs/readme/screenshots/` in job-pilot (view each before adding).

## Responsive
< 640: cards 200×288, swipe; popup full screen with 20px padding.

## Out of scope
Project pages with their own URL, filtering, GitHub API data, video.

## Acceptance checklist
- [ ] The Projects button shows heading, card row, arrows and numbered list.
- [ ] Arrows and swipe scroll; arrows disable at each end.
- [ ] A card opens a popup with that project's details.
- [ ] ×, Esc and a backdrop click close it.
- [ ] Links open in a new tab.
- [ ] Keyboard only: reach a card, open, move inside, close.
