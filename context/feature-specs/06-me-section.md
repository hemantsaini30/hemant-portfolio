# 06 — Me section

## Goal
A profile block inside the chat, followed by the longer "about me" text.

## Reference images
`assets/me.png`, `assets/me2.png` (÷1.2). Layout only; the person in them must never be used.

## Layout (estimated)
Two columns, gap 40, column 720px:
- Left: square photo ~330px, radius 16, soft blue-to-white backdrop behind it.
- Right: name 30/600 · "age • location" 16 muted · 24px · "Hey 👋" + short intro 16, line-height 1.95 · tag pills (surface, 14px, gap 12, wrapping).

Below, 56px down: the preset bio in paragraphs.

## Behavior and states
No photo → memoji on the same backdrop. Missing age or location hides that item and the dot. No interaction.

## Animations
Photo and text fade and rise, 100ms apart; bio types out.

## Components and files
`sections/me-section.tsx`; wire into `chat/answer.tsx`.

## Data needed
Name, age?, location?, short intro, bio, tags, photo? (`public/images/me.jpg`).

## Responsive
< 768: stack, photo centered max 280px, name 24px.

## Out of scope
Timeline, education or experience blocks.

## Acceptance checklist
- [ ] The Me button shows photo left, details right, bio below, as in `me.png`.
- [ ] Only facts from the data file appear.
- [ ] Removing age or location leaves no empty gap or stray dot.
- [ ] Without a photo the memoji shows.
- [ ] Stacks cleanly at 375px.
