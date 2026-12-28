// The only place for personal content. The UI and the AI both read it.
// Sources: resume and github.com/hemantsaini30. Do not add unverified facts.
import type { Portfolio } from "@/types/portfolio";

// shown under the Me card, and read by the AI
const BIO = "I'm Hemant, studying Mathematics & Computing (B.Tech, 2023–27) at Delhi Technological University. Most of what I've built lately has AI in it: a system design workspace, a job-hunting assistant, a contract risk checker and a language app with a voice teacher.\n\nI've solved 500+ DSA problems on LeetCode and GeeksforGeeks, with a peak LeetCode rating of 1710, and I hold an NPTEL certificate in Cloud Computing.\n\nOutside code, I've worked as a tour guide and trip coordinator at YourTripMate, volunteered with the Vrikshit Foundation, refurbished and resold used bicycles as a small business, and won first place in a Business Blasters competition with Rs. 8,000 in seed funding.\n\nAsk me about any of it, or open Projects to see the work.";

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
    "Solved 500+ DSA problems across LeetCode and GeeksforGeeks; peak LeetCode rating 1710.",
    "1st place in the Business Blasters Competition, with Rs. 8,000 seed funding.",
    "NPTEL certification in Cloud Computing (12-week course, Jul–Oct 2025).",
  ],
  activities: [
    "Tour guide and trip coordinator at YourTripMate (2024): travel logistics, vendors and group tours.",
    "Volunteered with the Vrikshit Foundation: wall painting, cleanliness campaigns and food distribution.",
    "Refurbished and resold used bicycles as a small business.",
  ],
  skills: [
    { category: "Languages", icon: "code", items: ["Java", "JavaScript", "TypeScript", "Python", "C"] },
    { category: "Frontend & Mobile", icon: "layout", items: ["React.js", "Next.js", "Tailwind CSS", "HTML", "CSS", "React Native", "Expo"] },
    { category: "Backend", icon: "cpu", items: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "JWT", "Zod", "node-cron", "Jest"] },
    { category: "Databases", icon: "database", items: ["MongoDB", "PostgreSQL (pgvector)", "SQL", "Prisma", "Supabase"] },
    { category: "AI", icon: "ai", items: ["RAG", "Gemini API", "Groq API"] },
    { category: "Tools & Services", icon: "tool", items: ["Git", "GitHub", "Docker", "Postman", "Vercel", "Railway", "Cloudflare R2", "Razorpay"] },
    { category: "Core CS", icon: "book", items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "System Design"] },
  ],
  projects: [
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
    {
      slug: "job-pilot",
      name: "JobPilot",
      label: "AI Job Assistant",
      summary: "Finds jobs, scores them against your skills and researches each company.",
      description:
        "Fill in your profile once. JobPilot finds jobs, scores each one from 0 to 100 against your skills with a reason, and researches the company so you can prepare before you apply.",
      year: "2026",
      highlights: [
        "Reads a PDF resume and fills in the profile for you to review",
        "Generates a one-page resume PDF from the saved profile",
        "Pulls jobs from the Adzuna API and shows matched and missing skills",
        "Reads a company's website and prepares talking points and interview prep",
        "Dashboard with stats, recent activity and charts",
      ],
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Gemini", "Browserbase", "Stagehand", "Adzuna API", "PostHog", "Recharts"],
      cover: "/images/projects/job-pilot-cover.jpg",
      images: [
        { src: "/images/projects/job-pilot-home.jpg", width: 1600, height: 1000, alt: "JobPilot home page" },
        { src: "/images/projects/job-pilot-jobs.png", width: 1600, height: 1111, alt: "JobPilot job list with a match score for each role" },
        { src: "/images/projects/job-pilot-details.png", width: 1600, height: 2186, alt: "JobPilot job details with AI match reasoning and company research" },
      ],
      links: [{ label: "GitHub", url: "https://github.com/hemantsaini30/job-pilot" }],
    },
    {
      slug: "contract-risk-analyzer",
      name: "Contract Risk Analyzer",
      label: "RAG System",
      summary: "Checks contract clauses against company policy and backs findings with verified quotes.",
      description:
        "Splits PDF, DOCX and TXT contracts into clauses, retrieves the matching policies with pgvector and flags conflicts by severity with suggested rewrites. Every quote is checked against its source. On synthetic data it reached 98% F1 on a 50-clause held-out set.",
      year: "2026",
      highlights: [
        "NDA and supplier contracts are checked only against their own policies",
        "49 policy rules stored as vectors in PostgreSQL with pgvector",
        "Severity comes from the company policy, not from the model",
        "Reviewers accept, edit or reject each finding and export an HTML report",
        "Evaluated on 210 labelled synthetic clauses; not yet measured on real contracts",
      ],
      tech: ["React", "Node.js", "Express", "PostgreSQL", "pgvector", "Gemini Embeddings", "Groq", "Zod", "Docker"],
      cover: "/images/projects/contract-risk-cover.jpg",
      images: [
        { src: "/images/projects/contract-risk-steps.jpg", width: 1376, height: 380, alt: "Diagram of the four steps: split into clauses, retrieve matching policies, flag conflicts, verify quotes" },
      ],
      links: [{ label: "GitHub", url: "https://github.com/hemantsaini30/contract-risk-analyzer" }],
    },
    {
      slug: "muolingo",
      name: "Muolingo",
      label: "Mobile App",
      summary: "A Duolingo-inspired mobile app for learning languages, with a live AI voice teacher.",
      description:
        "Pick a language, open a lesson, hold the button and talk to an AI teacher, with live captions. Six languages and 42 beginner lessons.",
      year: "2026",
      highlights: [
        "Real-time audio lessons powered by Gemini Live and Stream Vision Agents",
        "Push to talk: the teacher listens only while you hold the button",
        "Spanish, French, Japanese, Korean, German and Chinese at beginner level",
        "Sign-in with email codes, Google, Facebook or Apple through Clerk",
        "Secret keys stay on the server; the app gets short-lived tokens",
      ],
      tech: ["Expo", "React Native", "TypeScript", "NativeWind", "Clerk", "Stream", "Gemini Live", "Python", "Zustand"],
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
        "Replaces paper registers and fee receipts with one role-based web app for admins, teachers, students and paid learners, with Razorpay payments, protected video lectures on Cloudflare R2 and real-time updates.",
      year: "2026",
      highlights: [
        "Separate roles for admins, teachers, students and paid learners",
        "Attendance, monthly fee generation and verified Razorpay payments",
        "AI-generated multiple-choice tests with server-timed exams and leaderboards",
        "Course videos kept private and served through short-lived signed links",
        "23 integration tests covering sign-in, access control and purchases",
      ],
      tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Socket.IO", "Razorpay", "Cloudflare R2", "Cloudinary", "Groq", "Jest"],
      cover: "/images/projects/instora-cover.jpg",
      images: [
        { src: "/images/projects/instora-home.jpg", width: 1425, height: 516, alt: "Instora public home page for a coaching institute" },
        { src: "/images/projects/instora-enquiry.jpg", width: 1425, height: 560, alt: "Instora form for booking a free demo class" },
      ],
      links: [
        { label: "Website", url: "https://instora-base.vercel.app" },
        { label: "GitHub", url: "https://github.com/hemantsaini30/Instora_base" },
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
      text: "I mostly work in JavaScript and TypeScript, with React and Next.js on the front end and Node.js with Express on the back end. For data I use MongoDB, PostgreSQL and Prisma, and for AI features RAG with the Gemini and Groq APIs.\n\nI also know Java, Python and C, and have solved 500+ DSA problems.",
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
