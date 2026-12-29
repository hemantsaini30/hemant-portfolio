# Progress tracker

**Current feature:** 10 — Gemini integration and deploy (deployed; waiting for a phone check)

| # | Feature | Status |
|---|---|---|
| 01 | Landing dashboard | Done |
| 02 | Landing animations | Done |
| 03 | Chat view | Done |
| 04 | Skills section | Done |
| 05 | Projects section | Done |
| 06 | Me section | Done |
| 07 | Contact section | Done |
| 08 | Education section | Done |
| 09 | Responsive and polish | Done |
| 10 | Gemini integration and deploy | Deployed |

## Decisions
| Date | Decision |
|---|---|
| 2026-12-26 | Include the welcome popup and the suggested-questions drawer (both in spec 03) |
| 2026-12-26 | Project card opens a detail popup (`project-popup.png`, `project-popup2.png`) |
| 2026-12-26 | Resume button opens `public/resume.pdf` in a new tab |
| 2026-12-26 | Routes `/` and `/chat?topic=…` / `?q=…` |
| 2026-12-26 | Kept create-next-app defaults `cacheComponents` and `partialPrefetching` |
| 2026-12-26 | `assets/` is git-ignored |
| 2026-12-26 | One question and answer on screen at a time |
| 2026-12-26 | No "Build your AI portfolio" button; Resume takes its place |
| 2026-12-26 | Logo is the owner's black lotus (`public/images/logo.png`) |
| 2026-12-26 | Avatar is the wavy-haired one with tilak, without glasses |
| 2026-12-26 | Smoke is dense and liquid like the live reference, replacing the faint pastel in the first spec |
| 2026-12-26 | Name "Hemant"; title "AI Engineer" (owner's choice, 2026-12-27; replaces "Full-Stack Developer") |
| 2026-12-26 | Projects: Ghost AI, JobPilot, Contract Risk Analyzer, Muolingo, Instora. EaseBuddy (on the resume) is not included |
| 2026-12-26 | Instora links to `Instora_base` / instora-base.vercel.app, as on the GitHub profile |
| 2026-12-26 | Public contacts: email, GitHub, LinkedIn. No phone number on the site |
| 2026-12-26 | Ask the owner one question at a time |
| 2026-12-26 | "Fun" removed; "Education" takes its place: horizontal cards (college, 12th, 10th) with popup and text, like Projects |
| 2026-12-27 | Drawer: every category has a `topic`; the bubble shows the clicked question (`?topic=…&q=…`), the answer is the topic's preset |
| 2026-12-27 | Asking the current question again replays it; returning to `/chat` replays the dots and typing |
| 2026-12-27 | Welcome popup opens only from the info button |
| 2026-12-27 | Drawer categories: Me, Professional, Projects, Education, Contact |
| 2026-12-27 | Answers with a section stay at the heading; only plain text answers auto-scroll |
| 2026-12-27 | Skills: keep the 40px gap between categories (spec), though `skills.png` measures about 32px |
| 2026-12-27 | Project images: screenshots from the GhostAi, job-pilot and duolingo_clone repos; card covers and the Muolingo three-phone image are composed from them. Left out: sign-in, share, profile, dashboard and Muolingo home |
| 2026-12-27 | Instora images come from the live site's public pages (no faculty names or result figures); Contract Risk Analyzer has drawn art and a four-step diagram, since it has no screenshots |
| 2026-12-27 | Me card uses the memoji; age and city hidden |
| 2026-12-27 | `profile.bio` and the Me preset text are one longer bio built from data facts, so the card's short intro is not repeated |
| 2026-12-27 | Me card: keep the 1.95 intro line height (spec), though `me.png` measures about 1.6 |
| 2026-12-27 | Popup has a Highlights list, written from each repo's README; features a README calls sample or unfinished are left out |
| 2026-12-27 | Projects preset text is a short intro; the numbered list appears after it types |
| 2026-12-27 | Contact card: no handle |
| 2026-12-27 | Education preset text is a short intro; the numbered list appears after it types |
| 2026-12-27 | No phone screenshots: small screens follow the proposals in `ui-context.md` and the specs |
| 2026-12-28 | Model is `gemini-3.5-flash-lite` (owner's choice): `gemini-helium` took 10–60s to start and `gemini-3.8-flash` returned "high demand" errors |
| 2026-12-28 | `@google/genai` 3.12.0 installed |
| 2026-12-28 | The model calls `show_card` unreliably, so a question naming exactly one section gets its card from `lib/card-topic.ts`; the model decides otherwise |
| 2026-12-28 | A card is shown above the text; one that arrives after the text started goes below it |
| 2026-12-28 | Model answers only link to addresses in `portfolio.ts` |
| 2026-12-28 | AI answers speak as Hemant, in the first person ("I", "my"), not as an assistant |
| 2026-12-28 | Owner chose to publish the resume PDF as is, with its phone number and older portfolio link |
| 2026-12-28 | Live at https://hemant-portfolio-two.vercel.app (Vercel project `hemant-portfolio`), deployed with the Vercel CLI |
| 2026-12-28 | GitHub repo `hemantsaini30/hemant-portfolio`, private; connected to Vercel, so a push to `main` deploys to production |
| 2026-12-29 | Site content follows the new resume. Ghost AI is not on it but stays, listed last; the other four keep the resume's order |
| 2026-12-29 | Instora links to `jssinstitute659-blip/JSSCOACHING` and jsscoaching.vercel.app (replaces `Instora_base`); JobPilot has a live link |
| 2026-12-29 | Vrikshit volunteering and bicycle reselling removed, as they are no longer on the resume |

## Open questions (ask one at a time)
| # | Question | Default if unanswered | Needed by |
|---|---|---|---|

## Known issues
- Replacing an image in `public/` under the same name can show the old one for 4 hours (Next image cache): use a new name, or delete `.next/dev/cache/images`.
- Entrance items are invisible until JavaScript hydrates (they stay visible when JavaScript is disabled).
- The waving hand waves again on each return to `/` (the entrance itself does not replay).
- `npm run dev` logs a `motion` warning when reduced motion is on; production does not.
- Chrome can warn that preloaded images were unused after many rapid reloads; clean loads are fine.
- Not yet tried on a real phone: the on-screen keyboard (iOS Safari ignores `interactiveWidget`), safe-area insets and touch swiping.
- Contract Risk Analyzer has no real screenshots; its images are drawings (replace them if screenshots become available).
- Ghost AI's README says AI design and spec generation are still being verified end to end; the popup lists them as features.
- On landscape phones the chat answer area is still small (about 230px at 375 tall, header space included).
- No mobile screenshots and no hover or animation references; those designs are proposals.
- Screenshots were taken at two zoom levels (see `ui-context.md`).
- `public/images/memoji-wavy.png` and `logo.png` are processed copies; originals are in `assets/` (the earlier glasses memoji is now only in git history). The logo's inner tilak is transparent, so it needs a light background.
- Ghost AI's live site runs Clerk in development mode (visible on its sign-in page).
- The Gemini SDK's abort signal does not reliably reach `fetch` inside Next; `lib/abortable.ts` enforces the 20s limit (the upstream connection can stay open until the server drops it).
- Flash-Lite answers are sometimes longer than asked, or have small wording slips.
- The browser logs a console error for the 429 and 503 responses (limit reached, key missing); expected.
- Screen readers meet the text twice in a model answer that contains a link.
- The rate limit is per server instance and in memory (soft limit).

## Session log
- **2026-12-26** — Setup only. Reviewed 16 files in `assets/`, scaffolded Next.js 16.5.3, lint and build passed, dev server returned HTTP 200, copied memoji, `git init` (no commits), wrote context files and 10 specs. No features built.
- **2026-12-26** — Added logo and resume to `public/`; filled `src/data/portfolio.ts` from the resume and GitHub. No features built.
- **2026-12-26** — Built feature 01 (`lucide-react` installed). Lint and build passed; checked in headless Chrome at 1706×778, 1536×695, 768, 375 and 360 wide. Not committed.
- **2026-12-26** — Replaced the Fun button and spec with Education (owner deleted the fun screenshots).
- **2026-12-26** — Owner approved feature 01 (with the Education change); committed.
- **2026-12-26** — Built feature 02 (`motion` installed). Lint and build passed; checked in headless Chrome (production and dev): smoke, idle stop, `/chat` round trips, reduced motion, tablet and phone touch, no JavaScript. Not committed.
- **2026-12-26** — Owner feedback on 02: swapped the avatar (checkerboard cut out) and made the smoke denser and more liquid. Not committed.
- **2026-12-27** — Swapped in the owner's new avatar (same file name). Owner approved feature 02; committed.
- **2026-12-27** — Built feature 03 (no new libraries). Lint and build passed; checked in headless Chrome (production and dev) at 1598×730, 768×1024, 375×667, 360×740, a short window and reduced motion. Not committed.
- **2026-12-27** — Owner approved feature 03; committed.
- **2026-12-27** — Built feature 04 (no new libraries). Lint and build passed; checked in headless Chrome (production and dev) at 1598×730, 768×1024, 375×667, 360×740 and reduced motion. Category gap is 40px per the spec; `skills.png` measures about 32px. Not committed.
- **2026-12-27** — Owner approved feature 04 and kept the 40px gap; committed.
- **2026-12-27** — Built feature 05 (no new libraries). Lint and build passed; checked in headless Chrome (production and dev): arrows, mouse drag, popup open and close (button, Esc, backdrop), focus return, keyboard, reduced motion, 768 and 375 wide. Not committed.
- **2026-12-27** — Owner asked for images on the two plain cards and more project detail: added both, plus Highlights in each popup. Owner approved feature 05; committed.
- **2026-12-27** — Built feature 06 (no new libraries). Lint and build passed; checked in headless Chrome (production and dev) at 1598×730, 768, 767, 375, 360 and reduced motion, and with placeholder age and city. Intro line height is 1.95 per the spec; `me.png` measures about 1.6 (owner to choose). Not committed.
- **2026-12-27** — Owner approved feature 06 and kept the 1.95 line height; committed.
- **2026-12-27** — Built feature 07 (no new libraries). Lint and build passed; checked in headless Chrome (production and dev) at 1598×730, 768, 375, 360 and reduced motion, and with a temporary handle, placeholder and empty values. On narrow phones the email breaks before the @. Not committed.
- **2026-12-27** — Owner approved feature 07 and kept the handle empty; committed.
- **2026-12-27** — Built feature 08 (no new libraries). The carousel, popup frame and numbered list are now shared with Projects; the Education preset text is a short intro, so the list does not repeat it. Lint and build passed; checked in headless Chrome (production and dev) at 1598×730, 768, 767, 375, 360 and reduced motion: popups, keyboard, focus return, arrows, mouse drag, and Projects again. The 07 checks had gone to another session's headless Edge on a fixed debugging port; repeated in Chrome, same results. Not committed.
- **2026-12-27** — Owner approved feature 08; committed.
- **2026-12-27** — Built feature 09 (no new libraries): short-screen layout, 44px tap areas, safe areas, darker text colours, smoke off on landscape phones and lighter on tablets, 404/error/loading pages, icon and social image, metadata. Lint and build passed; checked in headless Chrome at 360, 375, 667×375, 768, 1024, 1440, 1706 and 1920, keyboard only, reduced motion, shortened windows and a forced crash. Lighthouse 12 (production, mobile): performance 87–96 landing, 95 chat; accessibility, best practices and SEO 100. Not committed.
- **2026-12-28** — Owner approved feature 09; committed.
- **2026-12-28** — Built feature 10 chat (`@google/genai` installed). Lint and build passed; checked against the real API and in headless Chrome (production and dev): content-only answers, refusals, cards, limit, missing key, 20s timeout against a fake server, leaving mid-answer, reduced motion, 375 wide; the key is in no built file or git history. Not committed. Deploy not started.
- **2026-12-28** — Changed AI answers to the first person. Not tested or built, at the owner's request; the owner is testing by hand.
- **2026-12-28** — Owner approved the chat and asked to deploy to Vercel; committed.
- **2026-12-28** — Deployed to Vercel production from a clean copy of the commit. Home, chat, resume and images load publicly; `/api/chat` returns 503 until the key is added. Not yet tried on a phone.
- **2026-12-28** — Added `GEMINI_API_KEY` to Vercel and redeployed; typed questions work live and answer in the first person. Wrote the README with two screenshots; created the GitHub repo and pushed.
- **2026-12-28** — Connected the GitHub repo to the Vercel project.
- **2026-12-29** — Replaced `public/resume.pdf` with the owner's new resume and synced `portfolio.ts` to it (skills, projects, achievements, bio, links). Lint and build passed; checked Me, Projects and Skills in headless Chrome (production). Owner asked to push.
