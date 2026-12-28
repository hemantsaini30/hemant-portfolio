import type { TopicId } from "@/types/portfolio";

/** One line of the `/api/chat` response stream (newline-delimited JSON). */
export type ChatEvent =
  | { type: "card"; topic: TopicId }
  | { type: "text"; text: string }
  | { type: "done" }
  | { type: "error" };
