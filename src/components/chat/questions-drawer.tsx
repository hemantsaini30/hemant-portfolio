"use client";

import { ChevronRight, Sparkles } from "lucide-react";
import { useRef, type PointerEvent } from "react";

import { Dialog } from "@/components/ui/dialog";
import { portfolio } from "@/data/portfolio";
import { chatHref } from "@/lib/answers";
import { cn } from "@/lib/cn";
import { findTopic } from "@/lib/topics";
import type { SuggestedGroup } from "@/types/portfolio";

const DRAG_TO_CLOSE = 100;

type QuestionsDrawerProps = {
  open: boolean;
  onClose: () => void;
  onAsk: (href: string) => void;
};

function hrefFor(group: SuggestedGroup, question: string): string {
  if (!group.topic) return chatHref({ q: question });
  // the preset question needs no `q`, so it matches the quick button's URL
  const preset = portfolio.answers[group.topic].question;
  return chatHref({ topic: group.topic, q: question === preset ? undefined : question });
}

export function QuestionsDrawer({ open, onClose, onAsk }: QuestionsDrawerProps) {
  const dragFrom = useRef<number | null>(null);
  const dragged = useRef(0);

  function drag(event: PointerEvent<HTMLButtonElement>) {
    if (dragFrom.current === null) return;
    dragged.current = Math.max(0, event.clientY - dragFrom.current);
    const dialog = event.currentTarget.closest("dialog");
    if (dialog) dialog.style.translate = `0 ${dragged.current}px`;
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    if (dragFrom.current === null) return;
    dragFrom.current = null;
    const dialog = event.currentTarget.closest("dialog");
    if (dialog) dialog.style.translate = "";
    if (dragged.current > DRAG_TO_CLOSE) onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      label="Suggested questions"
      className="m-0 mt-auto h-[80dvh] max-h-none w-full max-w-none flex-col rounded-t-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm open:flex motion-safe:open:animate-drawer-in sm:h-[60dvh] short:h-[90dvh]"
    >
      <button
        type="button"
        aria-label="Close suggested questions"
        onPointerDown={(event) => {
          dragFrom.current = event.clientY;
          dragged.current = 0;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={release}
        // a short drag that snaps back must not count as a click
        onClick={(event) => {
          if (event.detail === 0 || dragged.current < 5) onClose();
        }}
        className="flex h-12 w-full shrink-0 cursor-grab touch-none justify-center pt-4 -outline-offset-2 active:cursor-grabbing"
      >
        <span className="h-1.5 w-12 rounded-full bg-border" />
      </button>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-2 pb-[max(2rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-md flex-col gap-10">
          {portfolio.suggested.map((group, groupIndex) => {
            const Icon = findTopic(group.topic)?.icon ?? Sparkles;
            return (
              <section key={group.category}>
                <h2 className="flex items-center gap-3 border-b border-border pb-4 text-xl font-semibold">
                  <Icon aria-hidden className="size-5" />
                  {group.category}
                </h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {group.questions.map((question, index) => {
                    const featured = groupIndex === 0 && index === 0;
                    return (
                      <li key={question}>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onAsk(hrefFor(group, question));
                          }}
                          className={cn(
                            "flex min-h-14 w-full cursor-pointer items-center gap-2 rounded-[10px] px-6 py-3 text-left transition",
                            featured ? "bg-black font-semibold text-white hover:bg-body" : "bg-surface-row hover:bg-surface",
                          )}
                        >
                          {featured && <Sparkles aria-hidden className="size-4 shrink-0" />}
                          <span className="flex-1">{question}</span>
                          <ChevronRight aria-hidden className="size-5 shrink-0" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </Dialog>
  );
}
