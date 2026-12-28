"use client";

import { ArrowUp } from "lucide-react";
import { useState, type FormEvent } from "react";

import { chatHref } from "@/lib/answers";
import { cn } from "@/lib/cn";
import { MAX_QUESTION_LENGTH } from "@/lib/limits";

type ChatInputProps = {
  loading: boolean;
  /** The message limit is reached: typing is off until it resets. */
  limited: boolean;
  onAsk: (href: string) => void;
};

export function ChatInput({ loading, limited, onAsk }: ChatInputProps) {
  const [question, setQuestion] = useState("");
  const trimmed = question.trim();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!trimmed || loading || limited) return;
    setQuestion("");
    onAsk(chatHref({ q: trimmed }));
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex h-[58px] short:h-12 w-full max-w-[46rem] items-center gap-3 rounded-full bg-input-chat pr-2 pl-6 transition focus-within:ring-2 focus-within:ring-accent"
      >
        <input
          type="text"
          value={limited ? "" : question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={MAX_QUESTION_LENGTH}
          autoComplete="off"
          enterKeyHint="send"
          disabled={limited}
          aria-label="Ask me anything"
          aria-describedby={question.length >= MAX_QUESTION_LENGTH ? "question-limit" : undefined}
          placeholder={limited ? "Message limit reached — the buttons still work" : "Ask me anything"}
          className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-placeholder"
        />
        <button
          type="submit"
          disabled={loading || limited}
          aria-label="Send question"
          className={cn(
            "relative hit-area flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition hover:bg-accent disabled:cursor-default disabled:bg-accent/50 motion-safe:active:scale-[0.97]",
            trimmed ? "bg-accent/70" : "bg-accent/50",
          )}
        >
          <ArrowUp aria-hidden className="size-5" />
        </button>
      </form>
      {question.length >= MAX_QUESTION_LENGTH && (
        <p id="question-limit" role="status" className="mt-1 text-center text-xs text-muted">
          Questions can be up to {MAX_QUESTION_LENGTH} characters.
        </p>
      )}
    </>
  );
}
