# Architecture

## Stack (installed)
| Package | Version |
|---|---|
| next (App Router, Turbopack) | 16.5.3 |
| react / react-dom | 19.3.1 |
| typescript | ^5, `strict` |
| tailwindcss + @tailwindcss/turbopack | 4.3.3 |
| eslint + eslint-config-next | ^10 / 16.5.3 |
| lucide-react | 1.96.0 |
| motion | ^15.0.3 |
| @google/genai | ^3.12.0 (server only) |
| Node (local) | 22.23.5, npm 10.9.9 |

Scripts: `npm run dev`, `npm run build`, `npm run lint`.

No carousel, modal, drawer, UI-kit or fluid-simulation libraries: use CSS scroll-snap, native `<dialog>`, and our own WebGL.

## Next 16.5 specifics
- `AGENTS.md`: read the matching guide in `node_modules/next/dist/docs/` before writing code.
- `next.config.ts` has `cacheComponents` and `partialPrefetching` on:
  - Anything using `useSearchParams` needs a `<Suspense>` boundary.
  - Route handlers cannot export `runtime`, `dynamic` or `revalidate`.
  - Visited routes are hidden with React `<Activity>`, not unmounted: state survives navigation, effects are cleaned up and re-run. Effects (WebGL, timers, fetches) must handle that.
- Tailwind 4 runs through the Turbopack loader. There is no `postcss.config` and no `tailwind.config`; tokens go in `@theme` in `globals.css`.

## Folder structure (target)
```
assets/                  reference screenshots + original memoji (git-ignored, never edit)
context/                 project memory
public/images/           memoji-wavy.png, logo.png, me photo, projects/
public/resume.pdf        owner's resume (copy of the one in assets/)
src/app/                 layout.tsx, page.tsx, globals.css, chat/page.tsx, api/chat/route.ts (10)
src/components/landing/  logo, greeting, watermark, ask box
src/components/chat/     chat view, header, input, bubbles, drawer, welcome dialog
src/components/sections/ me, projects, skills, education, contact
src/components/ui/       shared: resume button, quick buttons, dialog, pill
src/components/effects/  fluid cursor canvas
src/data/portfolio.ts    ALL personal content
src/types/portfolio.ts   content types
src/lib/                 topics, limits, cn, answers, gemini, rate-limit
```

## Routes
| Route | Type | Notes |
|---|---|---|
| `/` | static | landing |
| `/chat?topic=me\|projects\|skills\|education\|contact` | static shell + client | preset answer |
| `/chat?q=<text>` | static shell + client | free question (URL-encoded) |
| `POST /api/chat` | route handler | feature 10 only |

## Component tree
```
RootLayout
├─ /  HomePage (server)
│   ├─ FluidCanvas (02)      ├─ ResumeButton     ├─ Logo
│   ├─ Greeting + title      ├─ Memoji           ├─ AskBox (client)
│   ├─ QuickButtons variant="tile"               └─ Watermark
└─ /chat  ChatPage (server)
    ├─ ChatHeader (client): ResumeButton, avatar link, info button → WelcomeDialog
    └─ <Suspense> → ChatView (client)
    ├─ MessageArea: QuestionBubble, TypingDots, Answer
    │     Answer → MeSection | ProjectsSection (→ ProjectDialog) |
    │              SkillsSection | EducationSection (→ EducationDialog) | ContactSection, then TypedText
    ├─ QuickBar: hide toggle, QuickButtons variant="compact", MoreButton → QuestionsDrawer
    └─ ChatInput
```

## Content
`src/data/portfolio.ts` is the only place for personal content. UI and AI both read it. Filled from the resume and GitHub; `src/types/portfolio.ts` is the exact shape.
```ts
type Portfolio = {
  profile: { name: string; title: string; shortIntro: string; bio: string;
             age?: string; location?: string; tags: string[];
             memoji: string; logo: string; photo?: string; resumeUrl: string };
  education: { degree, institute, years, score }[]; achievements: string[]; activities: string[];
  skills: { category: string; icon: SkillIcon; items: string[] }[];
  projects: { slug: string; name: string; label: string; summary: string;
              description: string; year?: string; highlights: string[]; tech: string[];
              cover?: string; images: { src, width, height, alt }[]; links: { label: string; url: string }[] }[];
  contact: { email: string; handle?: string; socials: { label: string; url: string }[] };
  answers: Record<TopicId, { question: string; text: string }>;  // preset chat
  suggested: { category: string; topic?: TopicId; questions: string[] }[]; // drawer
  chat: { greeting: string; comingSoon: string; welcome: WelcomeCopy }; // chat UI copy
};
```
Optional fields that are empty are hidden, never filled with made-up text.

## Data flow
1. A button or input only navigates: `router.push('/chat?…')`. The URL is the single source of the current question (asking the current one again just replays it). A drawer question adds `q` next to `topic` for the bubble.
2. `ChatView` reads the URL. `topic` → answer from `portfolio.answers` + the matching section. `q` → until feature 10, a fixed "free questions are coming soon" reply; after it, `POST /api/chat`.
3. One question and answer on screen at a time, as in the reference. Nothing is stored.

## Gemini (spec: `feature-specs/10-gemini-integration-and-deploy.md`)
```
use-chat → lib/chat-client → POST /api/chat {question}
  route: validate → key → rate limit → lib/gemini (system prompt from portfolio.ts, 20s limit)
  ← NDJSON lines: {card} {text} {done} {error}; HTTP 400 / 429 (Retry-After) / 502 / 503
```
- Model `gemini-3.5-flash-lite` (`GEMINI_MODEL` overrides), `thinking_level: minimal`, `store: false`.
- Key: `GEMINI_API_KEY`, or `GOOGLE_AI_API_KEY` (the name used in the owner's `.env.local`).
- Only typed questions call the API. The last finished answer is kept, so replaying it costs no request.
