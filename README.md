# Hemant — AI Portfolio

A portfolio you can talk to. Instead of scrolling through pages, visitors tap a button or type a question and get the answer in a chat, with project, skill and education cards inside it. Typed questions are answered by Google's Gemini, in the first person, using only the portfolio's own content.

**Live:** https://hemant-portfolio-two.vercel.app

![Landing page](docs/landing.png)

![Projects shown inside the chat](docs/chat-projects.png)

## Features

- **Chat-style portfolio:** Me, Projects, Skills, Education and Contact as cards inside the conversation, with detail popups.
- **Ask anything:** streamed AI answers, with the matching card shown when a question is about a section.
- **Works without the AI:** the quick buttons and suggested questions use written answers and never call the API.
- **Liquid cursor smoke** on the landing page, written directly in WebGL.
- **Accessible and responsive:** keyboard support, screen reader announcements, reduced-motion support and layouts from phones to desktops.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript (strict)
- Tailwind CSS 4
- [Motion](https://motion.dev) for entrance animations, [Lucide](https://lucide.dev) icons
- [`@google/genai`](https://www.npmjs.com/package/@google/genai) with `gemini-3.5-flash-lite`
- Deployed on [Vercel](https://vercel.com)

## How a typed question is answered

```
Browser ── POST /api/chat { question } ──► Route handler
                                             ├─ validate (300 characters at most)
                                             ├─ rate limit (5 per minute, 30 per day)
                                             └─ Gemini, with a system prompt built from the content file
Browser ◄── streamed lines: card, text, done or error
```

Safeguards:

- The API key is read only on the server.
- Answers are limited to the facts in the content file; anything else gets "I haven't shared that here".
- Model text is never rendered as HTML, and it can only link to addresses already in the content.
- Requests time out after 20 seconds.
- The rate limit is kept in memory, so it is a soft limit that resets when the server restarts.

## Run it locally

Needs Node.js 22 or later.

```bash
npm install
cp .env.example .env.local   # then add your key
npm run dev
```

Open http://localhost:3000.

| Variable | Required | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | for typed questions | Key from [Google AI Studio](https://aistudio.google.com/apikey) |
| `GEMINI_MODEL` | no | Use a different Gemini model |

Without a key the site still runs; only typed questions show an error.

> On Gemini's free tier, Google may use questions and answers to improve its products. The site tells visitors not to type anything private.

Other commands: `npm run lint`, `npm run build`.

## Project layout

```
src/
  app/          pages and the /api/chat route
  components/   chat, landing, sections, effects and shared UI
  data/         portfolio.ts — all personal content
  hooks/        client hooks
  lib/          Gemini, system prompt, rate limit and helpers
  types/        content and chat types
public/         images and resume
context/        project notes and feature specs
```

## Changing the content

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts). The pages and the AI both read it, so there is nothing to keep in sync. Images go in `public/images/`, and the resume is `public/resume.pdf`.

## Deploying

Import the repository into Vercel, add `GEMINI_API_KEY` under Settings → Environment Variables, and deploy. A new or changed variable takes effect on the next deployment.

## Credits

The layout and feel were inspired by [aaabadcode.com](https://www.aaabadcode.com/). No code, images or text were taken from that site.
