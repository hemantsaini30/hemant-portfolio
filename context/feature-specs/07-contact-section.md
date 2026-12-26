# 07 — Contact section

## Goal
A contact card with email and social links, plus a short line.

## Reference images
`assets/contacts.png` (÷1.2).

## Layout (estimated)
- Card: 720px, `surface`, radius 24, padding 48 top/bottom and 64 sides.
- Row 1: "Contacts" 36/600; handle right-aligned 16.
- Row 2 (40px down): email 18/600 `link` + `ChevronRight`.
- Row 3 (24px down): social names as plain 14px muted text links, gap 32, wrapping.
- 24px below the card: preset text.

## Behavior and states
Email is `mailto:`. Socials open in a new tab. Hover: underline on email, darker text on socials. Empty entries are hidden; a placeholder value renders as plain text, not a broken link.

## Animations
Card fades and rises.

## Components and files
`sections/contact-section.tsx`; wire into `chat/answer.tsx`.

## Data needed
Email, handle?, GitHub, LinkedIn (more if the owner wants). Only what the owner approves for public display.

## Responsive
< 640: padding 24, handle under the heading, long email wraps.

## Out of scope
Contact form, email sending, copy button.

## Acceptance checklist
- [ ] The Contact button shows the card like `contacts.png`.
- [ ] Email opens your mail app with the right address.
- [ ] Each social link opens the right profile in a new tab.
- [ ] Nothing is shown that you did not put in the data file.
- [ ] No overflow at 375px.
