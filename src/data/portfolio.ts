// The only place for personal content. The UI and the AI both read it.
// Sources: resume and github.com/hemantsaini30. Do not add unverified facts.
import type { Portfolio } from "@/types/portfolio";

// shown under the Me card, and read by the AI
const BIO = "I'm Hemant, studying Mathematics & Computing (B.Tech, 2023–27) at Delhi Technological University. Most of what I've built lately has AI in it: a contract risk checker, a job-search agent, a language app with a real-time voice teacher and a system design workspace.\n\nI've solved 500+ DSA problems on LeetCode and GeeksforGeeks, with a peak LeetCode rating of 1710, and I've completed NPTEL Cloud Computing.\n\nOutside code, I've run group tours at YourTripMate, and won first place in a Business Blasters competition with Rs. 8,000 in seed funding.\n\nAsk me about any of it, or open Projects to see the work.";

export const portfolio: Portfolio = {
  profile: {
    name: "Hemant",
    title: "AI Engineer",
    shortIntro:
      "I'm an AI engineer. I build web apps with React, Next.js and Node.js, and lately most of them have AI built in.",
    bio: BIO,
    tags: ["Full-Stack", "AI", "DTU", "DSA"],
    memoji: "/images/memoji-wavy.png",
    logo: "/images/logo.png",
    resumeUrl: "/resume.pdf",
  },
  education: [
    { degree: "B.Tech in Mathematics & Computing", institute: "Delhi Technological University", years: "2023–27", score: "7.90 CGPA" },
    { degree: "CBSE Class XII", institute: "Rajkiya Pratibha Vikas Vidyalaya", years: "2022", score: "92.4%" },
    { degree: "CBSE Class X", institute: "Govt. Co-Ed Sarvodaya Vidyalaya", years: "2020", score: "86.6%" },
  ],
  achievements: [
    "Solved 500+ DSA problems on LeetCode (peak rating 1710) and GeeksforGeeks.",
    "1st place in the Business Blasters Competition, with Rs. 8,000 in seed funding.",
    "Completed NPTEL Cloud Computing (12 weeks, 2025).",
  ],
  activities: ["Ran group tours at YourTripMate (2024), handling vendors, logistics and customers on site."],
  skills: [
    { category: "AI / LLM", icon: "ai", items: ["RAG", "Embeddings", "Vector & Hybrid Search", "LLM Evaluation", "Structured Outputs", "Prompt Engineering", "Browser Agents (Stagehand, Browserbase)", "Voice Agents (Gemini Live)", "Gemini", "Groq"] },
    { category: "Languages", icon: "code", items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"] },
    { category: "Frontend & Mobile", icon: "layout", items: ["Next.js", "React", "React Native (Expo)", "Tailwind CSS"] },
    { category: "Backend", icon: "cpu", items: ["Node.js", "Express.js", "REST APIs", "Socket.IO"] },
    { category: "Databases", icon: "database", items: ["PostgreSQL", "pgvector", "Supabase", "Prisma", "MongoDB"] },
    { category: "Tools", icon: "tool", items: ["Docker", "Git", "Vercel", "Claude Code"] },
    { category: "Core CS", icon: "book", items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"] },
  ],
  projects: [
    {
      slug: "contract-risk-analyzer",
      name: "Contract Risk Analyzer",
      label: "RAG System",
      summary: "Checks contract clauses against company policy and backs findings with verified quotes.",
      description:
        "RAG with an evaluation harness. Splits PDF, DOCX and TXT contracts into clauses, retrieves the top 5 of 49 company policies from pgvector, and has an LLM flag conflicts and suggest rewrites for human review.",
      year: "2026",
      highlights: [
        "98% F1 (100% precision, 96% recall) on a 50-clause held-out set, run once without tuning",
        "90–92% F1 on four development sets; 210 synthetic labelled clauses in total",
        "Compared vector, keyword, hybrid (RRF) and reranked search, then shipped plain vector search",
        "Every quote is checked against its source in code (94–97% citation accuracy)",
        "Zod-validated model output with retries",
      ],
      tech: ["React", "Node.js", "Express", "PostgreSQL", "pgvector", "Gemini Embeddings", "Groq (Llama 3.3 70B)", "Zod", "Docker"],
      cover: "/images/projects/contract-risk-cover.jpg",
      images: [
        { src: "/images/projects/contract-risk-steps.jpg", width: 1376, height: 380, alt: "Diagram of the four steps: split into clauses, retrieve matching policies, flag conflicts, verify quotes" },
      ],
      links: [{ label: "GitHub", url: "https://github.com/hemantsaini30/contract-risk-analyzer" }],
    },
    {
      slug: "job-pilot",
      name: "JobPilot",
      label: "AI Job Assistant",
      summary: "Finds jobs, scores them against your skills and researches each company.",
      description:
        "A job-search and company-research agent. It scores live job listings from 0 to 100 against your profile, and a browser agent researches the company and writes an interview dossier.",
      year: "2026",
      highlights: [
        "Finds a company's official site, confirms it and reads up to four pages in 75 seconds",
        "Lists only pages it actually opened as sources and drops unsupported tech-stack items",
        "Falls back to the job posting when a site cannot be read",
        "Shows matched skills, missing skills and a reason for each score",
        "Treats scraped text as untrusted data to resist prompt injection",
      ],
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Gemini", "Browserbase", "Stagehand", "Adzuna API", "PostHog", "Recharts"],
      cover: "/images/projects/job-pilot-cover.jpg",
      images: [
        { src: "/images/projects/job-pilot-home.jpg", width: 1600, height: 1000, alt: "JobPilot home page" },
        { src: "/images/projects/job-pilot-jobs.png", width: 1600, height: 1111, alt: "JobPilot job list with a match score for each role" },
        { src: "/images/projects/job-pilot-details.png", width: 1600, height: 2186, alt: "JobPilot job details with AI match reasoning and company research" },
      ],
      links: [
        { label: "Website", url: "https://job-pilot-woad-pi.vercel.app" },
        { label: "GitHub", url: "https://github.com/hemantsaini30/job-pilot" },
      ],
    },
    {
      slug: "muolingo",
      name: "Muolingo",
      label: "Mobile App",
      summary: "A language-learning app with a real-time AI voice teacher.",
      description:
        "Pick a language, open a lesson, hold the button and talk to an AI teacher, with live captions. Six languages and 42 beginner lessons.",
      year: "2026",
      highlights: [
        "A Python voice agent joins a live call and teaches speech-to-speech with Gemini Live",
        "Each lesson's goal, vocabulary and phrases become the teacher's instructions",
        "Push to talk: you control turns and can interrupt the teacher mid-sentence",
        "Live captions for both speakers",
        "Spanish, French, Japanese, Korean, German and Chinese at beginner level",
        "Sign-in with email codes, Google, Facebook or Apple through Clerk",
        "Secret keys stay on the server; the app gets short-lived tokens",
      ],
      tech: ["Python", "Gemini Live", "Stream Vision Agents", "asyncio", "React Native (Expo)", "TypeScript", "NativeWind", "Clerk", "Zustand"],
      cover: "/images/projects/muolingo-cover.jpg",
      images: [
        { src: "/images/projects/muolingo-screens.jpg", width: 1376, height: 960, alt: "Muolingo on a phone: welcome screen, AI teacher call and lesson list" },
      ],
      links: [{ label: "GitHub", url: "https://github.com/hemantsaini30/duolingo_clone" }],
    },
    {
      slug: "instora",
      name: "Instora",
      label: "Full-Stack Platform",
      summary: "Coaching institute platform: attendance, fees, tests and a course marketplace.",
      description:
        "A coaching-institute platform, live for JSS Coaching Institute. One role-based web app covers institute operations, fees and a paid course marketplace, with real-time updates.",
      year: "2026",
      highlights: [
        "Separate roles for admins, teachers, students and paid learners",
        "Razorpay payments with signature checks and idempotency guards",
        "AI-generated multiple-choice tests with server-timed exams and leaderboards",
        "Paid lectures served through short-lived signed URLs",
        "Core flows covered by 23 integration tests",
      ],
      tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Socket.IO", "Razorpay", "Cloudflare R2", "Cloudinary", "Groq", "Jest"],
      cover: "/images/projects/instora-cover.jpg",
      images: [
        { src: "/images/projects/instora-home.jpg", width: 1425, height: 516, alt: "Instora public home page for a coaching institute" },
        { src: "/images/projects/instora-enquiry.jpg", width: 1425, height: 560, alt: "Instora form for booking a free demo class" },
      ],
      links: [
        { label: "Website", url: "https://jsscoaching.vercel.app" },
        { label: "GitHub", url: "https://github.com/jssinstitute659-blip/JSSCOACHING" },
      ],
    },
    {
      slug: "ghost-ai",
      name: "Ghost AI",
      label: "AI Collaboration",
      summary: "Describe a system in plain English and refine the architecture diagram together.",
      description:
        "A real-time collaborative system design workspace. An AI agent maps a plain-English description onto a shared canvas, your team refines it with live cursors, and the result can be turned into a Markdown technical spec.",
      year: "2026",
      highlights: [
        "Live cursors, presence avatars and autosave on a shared canvas",
        "Six node shapes, eight colour themes, undo and redo",
        "Starter templates for microservices, CI/CD and event-driven systems",
        "AI work runs in Trigger.dev background tasks, not in request handlers",
        "Invites by email, with project access checked on the server",
      ],
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Flow", "Liveblocks", "Clerk", "Prisma", "PostgreSQL", "Trigger.dev", "Gemini", "Vercel Blob"],
      cover: "/images/projects/ghost-ai-cover.jpg",
      images: [
        { src: "/images/projects/ghost-ai-canvas.png", width: 2160, height: 1350, alt: "Ghost AI canvas with an e-commerce checkout architecture and the AI panel" },
        { src: "/images/projects/ghost-ai-events.png", width: 2160, height: 1350, alt: "Ghost AI canvas with an event-driven system diagram" },
        { src: "/images/projects/ghost-ai-templates.png", width: 2160, height: 1350, alt: "Ghost AI starter templates for microservices, CI/CD and event-driven systems" },
      ],
      links: [
        { label: "Website", url: "https://ghost-ai-blush.vercel.app" },
        { label: "GitHub", url: "https://github.com/hemantsaini30/GhostAi" },
      ],
    },
  ],
  contact: {
    email: "hemantsaini9818@gmail.com",
    socials: [
      { label: "GitHub", url: "https://github.com/hemantsaini30" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/hemant-saini-3182692a8/" },
    ],
  },
  answers: {
    me: {
      question: "Who are you? Tell me about yourself.",
      text: BIO,
    },
    projects: {
      question: "What projects have you built?",
      text: "Here are my recent projects. Open a card above for the details and links:",
    },
    skills: {
      question: "What are your skills?",
      text: "My focus is AI and LLM work: RAG, vector and hybrid search, LLM evaluation, browser agents and voice agents, with Gemini and Groq.\n\nI build full-stack in TypeScript and JavaScript with Next.js, React, Node.js and Express, and use PostgreSQL with pgvector, Supabase, Prisma and MongoDB for data. I also know Python, Java and SQL, and have solved 500+ DSA problems.",
    },
    education: {
      question: "Where did you study?",
      text: "Here is where I've studied, most recent first:",
    },
    contact: {
      question: "How can I reach you?",
      text: "The quickest way is email: hemantsaini9818@gmail.com. You can also find me on GitHub (hemantsaini30) and LinkedIn.",
    },
  },
  // every question here must be answered by its category's preset text above
  suggested: [
    { category: "Me", topic: "me", questions: ["Who are you?", "What are you studying?", "What kind of things do you build?"] },
    { category: "Professional", topic: "skills", questions: ["What are your skills?", "What is your tech stack?", "What have you used for AI features?"] },
    { category: "Projects", topic: "projects", questions: ["What projects have you built?", "Have you built a mobile app?"] },
    { category: "Education", topic: "education", questions: ["Where did you study?", "What are your grades?"] },
    { category: "Contact", topic: "contact", questions: ["How can I reach you?", "Where can I find you online?"] },
  ],
  chat: {
    greeting: "Hi! Ask me something, or tap a button below to see my projects, skills, education or contact details.",
    welcome: {
      title: "Welcome to my AI Portfolio",
      sections: [
        {
          heading: "What is this?",
          lines: [
            { text: "A portfolio you can chat with, so you", strong: "ask for what you want to see." },
            { text: "Recruiter, collaborator or just curious: tap a button or pick a suggested question to start." },
          ],
        },
        {
          heading: "Why a chat?",
          lines: [
            { text: "Every visitor is looking for something different." },
            { text: "A chat takes you there", strong: "without digging through the parts you don't need." },
          ],
        },
        {
          heading: "Good to know",
          lines: [
            { text: "Typed questions are answered by Google's Gemini. On its free tier, Google may use them to improve its products." },
            { text: "AI answers can be wrong, so", strong: "please don't type anything private." },
          ],
        },
      ],
      startLabel: "Start Chatting",
      footer: "Got feedback or an opportunity?",
      contactLabel: "Contact me.",
    },
  },
};
