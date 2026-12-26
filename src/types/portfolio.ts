export type TopicId = "me" | "projects" | "skills" | "education" | "contact";

export type SkillIcon = "code" | "layout" | "cpu" | "database" | "ai" | "tool" | "book";

export type Link = { label: string; url: string };

export type Profile = {
  name: string;
  title: string;
  shortIntro: string;
  bio: string;
  age?: string;
  location?: string;
  tags: string[];
  memoji: string;
  logo: string;
  photo?: string;
  resumeUrl: string;
};

export type SkillGroup = { category: string; icon: SkillIcon; items: string[] };

export type Project = {
  slug: string;
  name: string;
  label: string;
  summary: string;
  description: string;
  year?: string;
  tech: string[];
  cover?: string;
  images: string[];
  links: Link[];
};

export type Portfolio = {
  profile: Profile;
  education: { degree: string; institute: string; years: string; score: string }[];
  achievements: string[];
  activities: string[];
  skills: SkillGroup[];
  projects: Project[];
  contact: { email: string; handle?: string; socials: Link[] };
};
