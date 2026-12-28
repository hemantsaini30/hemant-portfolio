"use client";

import { Answer } from "@/components/chat/answer";
import { QuestionBubble } from "@/components/chat/question-bubble";
import { TypingDots } from "@/components/chat/typing-dots";
import { useFollowScroll } from "@/components/chat/use-follow-scroll";
import type { ChatRequest } from "@/lib/answers";
import type { Reply } from "@/lib/chat-client";

type MessageAreaProps = {
  request: ChatRequest;
  reply: Reply;
  ready: boolean;
  onRetry: () => void;
  /** Changes with every new question. */
  exchangeKey: string;
};

export function MessageArea({ request, reply, ready, onRetry, exchangeKey }: MessageAreaProps) {
  // a section card is read from its heading down, so only plain text answers are followed
  const { scrollRef, contentRef, onScroll } = useFollowScroll(exchangeKey, !request.topic && !reply.card);

  return (
    <div className="relative min-h-0 flex-1">
      <div
        ref={scrollRef}
        onScroll={onScroll}
        tabIndex={0}
        role="region"
        aria-label="Conversation"
        // both gutters keep the column centred; 14px + the thin scrollbar gives 720px of content
        className="mx-auto h-full max-w-3xl overflow-y-auto px-4 pt-[106px] pb-4 short:pt-16 [scrollbar-gutter:stable_both-edges] [scrollbar-width:thin] sm:px-3.5"
      >
        <div ref={contentRef}>
          {!ready && (
            <div key={exchangeKey} className="flex flex-col gap-11">
              <QuestionBubble question={request.question} />
              <TypingDots />
            </div>
          )}
          <div aria-live="polite">{ready && <Answer key={exchangeKey} request={request} reply={reply} onRetry={onRetry} />}</div>
        </div>
      </div>
      {/* content slides under the header */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 short:h-16 bg-linear-to-b from-white from-40% to-white/0" />
    </div>
  );
}
