"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { MAX_QUESTION_LENGTH } from "@/lib/limits";

export function AskBox() {
  const router = useRouter();
  const [question, setQuestion] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;
    setQuestion("");
    router.push(`/chat?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    // action and name let the form work before JavaScript has loaded
    <form
      action="/chat"
      onSubmit={handleSubmit}
      className="flex h-[62px] short:h-13 w-full max-w-lg items-center gap-3 rounded-full border border-border bg-white/30 pr-2 pl-6 backdrop-blur-lg transition focus-within:border-accent focus-within:ring-1 focus-within:ring-accent"
    >
      <input
        name="q"
        type="text"
        value={question}
        onChange={(event) => setQuestion(event.target.value)}
        maxLength={MAX_QUESTION_LENGTH}
        autoComplete="off"
        enterKeyHint="send"
        aria-label="Ask me anything"
        placeholder="Ask me anything…"
        className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-placeholder"
      />
      <button
        type="submit"
        aria-label="Send question"
        className="relative hit-area flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-accent/70 text-white transition hover:bg-accent motion-safe:active:scale-[0.97]"
      >
        <ArrowRight aria-hidden className="size-5" />
      </button>
    </form>
  );
}
