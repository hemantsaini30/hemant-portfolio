import {
  BriefcaseBusiness,
  GraduationCap,
  Laugh,
  Layers,
  UserRoundSearch,
  type LucideIcon,
} from "lucide-react";

import type { TopicId } from "@/types/portfolio";

export type Topic = {
  id: TopicId;
  label: string;
  icon: LucideIcon;
  colorClass: string;
};

export const TOPICS: readonly Topic[] = [
  { id: "me", label: "Me", icon: Laugh, colorClass: "text-icon-me" },
  { id: "projects", label: "Projects", icon: BriefcaseBusiness, colorClass: "text-icon-projects" },
  { id: "skills", label: "Skills", icon: Layers, colorClass: "text-icon-skills" },
  { id: "education", label: "Education", icon: GraduationCap, colorClass: "text-icon-education" },
  { id: "contact", label: "Contact", icon: UserRoundSearch, colorClass: "text-icon-contact" },
];

export function findTopic(value: unknown): Topic | undefined {
  return TOPICS.find((topic) => topic.id === value);
}
