# Project overview

## What we are building
A personal AI portfolio with a chat-style interface. Visitors click a quick button or type a question and get an answer about the owner, with rich cards (projects, skills, etc.) inside the chat. Layout and feel follow https://www.aaabadcode.com/ (screenshots in `assets/`).

## Audience
Recruiters and hiring managers first; also collaborators, friends and curious visitors. They should find name, title, projects, skills, resume and contact links within a few seconds, with or without the AI.

## Pages and sections
| Route | Contents |
|---|---|
| `/` | Landing: Resume button, logo, greeting, title, memoji, ask box, quick buttons (Me, Projects, Skills, Education, Contact), faded name watermark, smoke effect |
| `/chat` | Chat view: small memoji header, info button, answer area, quick buttons, input bar |

Sections shown inside `/chat`: Me, Projects (with detail popup), Skills, Education (with detail popup), Contact.
Overlays: welcome popup (info button), suggested-questions drawer (⋯ button), project detail popup.

## User flows
1. Landing → click a quick button → `/chat?topic=…` → question bubble → typing dots → section card + typed text.
2. Landing → type a question → `/chat?q=…` → same, with a text answer (preset until feature 10, Gemini after).
3. Chat → another button, drawer question or typed question → the answer area is replaced.
4. Chat → memoji header → back to landing.
5. Projects → card → detail popup → external links.
6. Any page → Resume → PDF in a new tab.

## In scope
The 10 features in `feature-specs/`: UI first (01–09), then Gemini and Vercel deploy (10).

## Out of scope
Accounts, database, CMS or admin panel, blog, analytics, contact form, saved chat history, dark mode, multiple languages.

## Never copy from the reference
Its memoji, logo, brand names ("Fastfolio", "Toukoum"), photos, written text or source code. No "Build your AI portfolio" button (use "Resume"), no "Powered by".

## Content rules
Never invent facts about the owner. Missing values are bracketed placeholders such as `[YOUR NAME]`.
