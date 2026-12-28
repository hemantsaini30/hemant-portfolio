import type { ReactNode } from "react";

import { TypedText } from "@/components/chat/typed-text";
import { portfolio } from "@/data/portfolio";
import type { Reply } from "@/lib/chat-client";

type AiAnswerProps = {
  reply: Reply;
  card: ReactNode;
  /** The card topic's list, which its preset text introduces. */
  list: ReactNode;
  onRetry: () => void;
};

/** A model answer: card, then text as it arrives. Problems are shown as plain text. */
export function AiAnswer({ reply, card, list, onRetry }: AiAnswerProps) {
  const { status, cardLate } = reply;

  if (status === "limited") {
    return <p className="leading-[1.65]">You have reached the message limit for now. The buttons below still work.</p>;
  }

  // a card asked for without text is introduced like the topic's button: preset text, then list
  const preset = status === "done" && !reply.text && reply.card ? portfolio.answers[reply.card].text : "";
  const text = preset || reply.text;

  return (
    <div className="flex flex-col gap-6">
      {!cardLate && card}
      {text && (
        <TypedText text={text} rich={!preset} streaming={status === "streaming"}>
          {preset ? list : cardLate && <div className="mt-6">{card}</div>}
        </TypedText>
      )}
      {status === "error" && (
        <div className="flex flex-wrap items-center gap-3">
          <p>Something went wrong, try again.</p>
          <button
            type="button"
            onClick={onRetry}
            className="relative hit-area h-9 cursor-pointer rounded-full border border-border px-4 text-sm font-medium transition hover:bg-surface motion-safe:active:scale-[0.97]"
          >
            Retry
          </button>
        </div>
      )}
    </div>
  );
}
