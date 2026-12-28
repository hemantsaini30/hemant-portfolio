import { portfolio } from "@/data/portfolio";
import { MAX_QUESTION_LENGTH } from "@/lib/limits";
import { findTopic } from "@/lib/topics";
import type { TopicId } from "@/types/portfolio";

export type ChatRequest = {
  /** The bubble text; empty when nothing was asked. */
  question: string;
  answer: string;
  topic?: TopicId;
};

/** Turns untrusted URL params into what the chat should show. */
export function resolveRequest(topicParam: string | null, qParam: string | null): ChatRequest {
  const topic = findTopic(topicParam)?.id;
  const question = (qParam ?? "").trim().slice(0, MAX_QUESTION_LENGTH);

  if (topic) {
    const preset = portfolio.answers[topic];
    return { topic, question: question || preset.question, answer: preset.text };
  }
  // answered by the model, see use-chat
  if (question) return { question, answer: "" };
  return { question: "", answer: portfolio.chat.greeting };
}

export function chatHref({ topic, q }: { topic?: TopicId; q?: string }): string {
  const params = [topic && `topic=${topic}`, q && `q=${encodeURIComponent(q)}`].filter(Boolean);
  return params.length ? `/chat?${params.join("&")}` : "/chat";
}
