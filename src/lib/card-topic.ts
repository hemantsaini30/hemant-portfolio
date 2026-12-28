import type { TopicId } from "@/types/portfolio";

// The model does not call show_card reliably, so plain requests for a section are matched here.
const PATTERNS: Record<TopicId, RegExp> = {
  me: /\bwho (are you|is (he|hemant))\b|\babout (yourself|him|hemant)\b/i,
  projects: /\bprojects?\b/i,
  skills: /\bskills?\b|\btech(nology)? stack\b/i,
  education: /\beducation\b|\bstud(y|ied|ying|ies)\b|\bcollege\b|\buniversity\b|\bschool\b|\bc?gpa\b|\bgrades\b/i,
  contact: /\bcontact\b|\breach (you|him|hemant)\b|\be-?mail\b/i,
};

/** The section the question plainly asks about. With none or several, the model decides. */
export function cardFor(question: string): TopicId | undefined {
  const matches = (Object.keys(PATTERNS) as TopicId[]).filter((topic) => PATTERNS[topic].test(question));
  return matches.length === 1 ? matches[0] : undefined;
}
