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

export type Education = { degree: string; institute: string; years: string; score: string };

export type ProjectImage = { src: string; width: number; height: number; alt: string };

export type Project = {
  slug: string;
  name: string;
  label: string;
  summary: string;
  description: string;
  year?: string;
  highlights: string[];
  tech: string[];
  cover?: string;
  images: ProjectImage[];
  links: Link[];
};

export type PresetAnswer = { question: string; text: string };

/** A drawer category. With a `topic`, its questions get that topic's preset answer. */
export type SuggestedGroup = { category: string; topic?: TopicId; questions: string[] };

export type WelcomeCopy = {
  title: string;
  sections: { heading: string; lines: { text: string; strong?: string }[] }[];
  startLabel: string;
  footer: string;
  contactLabel: string;
};

export type Portfolio = {
  profile: Profile;
  education: Education[];
  achievements: string[];
  activities: string[];
  skills: SkillGroup[];
  projects: Project[];
  contact: { email: string; handle?: string; socials: Link[] };
  answers: Record<TopicId, PresetAnswer>;
  suggested: SuggestedGroup[];
  chat: { greeting: string; comingSoon: string; welcome: WelcomeCopy };
};
