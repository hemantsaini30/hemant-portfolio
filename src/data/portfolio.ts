// The only place for personal content. The UI and the AI both read it.
// Sources: resume and github.com/hemantsaini30. Do not add unverified facts.
import type { Portfolio } from "@/types/portfolio";

export const portfolio: Portfolio = {
  profile: {
    name: "Hemant",
    title: "AI Engineer",
    shortIntro:
      "I'm an AI engineer. I build web apps with React, Next.js and Node.js, and lately most of them have AI built in.",
    bio: "I'm an AI engineer studying Mathematics & Computing (B.Tech, 2023–27) at Delhi Technological University. I build web apps with React, Next.js and Node.js, and lately most of them have AI built in.",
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
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Flow", "Liveblocks", "Clerk", "Prisma", "PostgreSQL", "Trigger.dev", "Gemini"],
      images: [],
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
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Gemini", "Browserbase", "Stagehand", "Adzuna API", "PostHog"],
      images: [],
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
      tech: ["React", "Node.js", "Express", "PostgreSQL", "pgvector", "Gemini Embeddings", "Groq", "Zod", "Docker"],
      images: [],
      links: [{ label: "GitHub", url: "https://github.com/hemantsaini30/contract-risk-analyzer" }],
    },
    {
      slug: "muolingo",
      name: "Muolingo",
      label: "Mobile App",
      summary: "A Duolingo-inspired language learning app with a live AI voice teacher.",
      description:
        "Pick a language, open a lesson, hold the button and talk to an AI teacher, with live captions. Six languages and 42 beginner lessons.",
      year: "2026",
      tech: ["Expo", "React Native", "TypeScript", "NativeWind", "Clerk", "Stream", "Gemini Live", "Python", "Zustand"],
      images: [],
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
      tech: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "Razorpay", "Cloudflare R2", "Jest"],
      images: [],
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
      text: "I'm Hemant, an AI engineer studying Mathematics & Computing (B.Tech, 2023–27) at Delhi Technological University.\n\nI build web apps with React, Next.js and Node.js, and lately most of them have AI built in.",
    },
    projects: {
      question: "What projects have you built?",
      text: "My recent ones are Ghost AI, a collaborative system design workspace; JobPilot, an AI job assistant; Contract Risk Analyzer, a RAG system that checks contracts against company policy; Muolingo, a mobile language learning app with a live AI voice teacher; and Instora, a platform for coaching institutes.",
    },
    skills: {
      question: "What are your skills?",
      text: "I mostly work in JavaScript and TypeScript, with React and Next.js on the front end and Node.js with Express on the back end. For data I use MongoDB, PostgreSQL and Prisma, and for AI features RAG with the Gemini and Groq APIs.\n\nI also know Java, Python and C, and have solved 500+ DSA problems.",
    },
    education: {
      question: "Where did you study?",
      text: "I'm doing a B.Tech in Mathematics & Computing at Delhi Technological University (2023–27), with a 7.90 CGPA.\n\nBefore that I scored 92.4% in CBSE Class XII (2022) and 86.6% in CBSE Class X (2020).",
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
    comingSoon: "Free-form questions are coming soon. For now, tap one of the buttons below or pick a suggested question.",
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
      ],
      startLabel: "Start Chatting",
      footer: "Got feedback or an opportunity?",
      contactLabel: "Contact me.",
    },
  },
};
