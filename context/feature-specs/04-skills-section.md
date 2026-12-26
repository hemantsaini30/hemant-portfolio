# 04 — Skills section

## Goal
Skills grouped by category inside the chat.

## Reference images
`assets/skills.png` (÷1.2).

## Layout (estimated)
- Heading "Skills & Expertise" 36/700, then 32px.
- Per category: icon 20px + name 18/600; 12px; pills wrapping with 8px gaps; 40px between categories.
- Pill: 29px high, px 12, radius 8, `text` bg, white 12/500.
- Column 720px. Preset text follows below.

## Behavior and states
Not clickable. A category with no items is hidden. No skills at all → the placeholder category.

## Animations
Section fades and rises; categories stagger 80ms, pills 20ms.

## Components and files
`src/components/sections/skills-section.tsx`, `ui/pill.tsx`; wire into `chat/answer.tsx`.

## Data needed
`skills[]` — category, icon key (`code`, `layout`, `cpu`, `database`, `ai`, `tool`, `book`), items. Already filled.

## Responsive
Heading 28px below 640; pills wrap.

## Out of scope
Skill levels, bars, logos, filtering.

## Acceptance checklist
- [ ] The Skills button shows the heading and categories like `skills.png`.
- [ ] Every skill in the data file appears once, in the same order.
- [ ] Pills wrap with no horizontal scroll at 375px.
- [ ] The preset text appears after the section.
