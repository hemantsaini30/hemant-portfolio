"use client";

import { ChevronDown, ChevronUp, CircleEllipsis } from "lucide-react";
import { useState, type MouseEvent } from "react";

import { QuestionsDrawer } from "@/components/chat/questions-drawer";
import { QuickButtons } from "@/components/ui/quick-buttons";
import type { TopicId } from "@/types/portfolio";

type QuickBarProps = {
  current?: TopicId;
  onSelect: (topic: TopicId, event: MouseEvent<HTMLAnchorElement>) => void;
  onAsk: (href: string) => void;
};

export function QuickBar({ current, onSelect, onAsk }: QuickBarProps) {
  const [hidden, setHidden] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const Chevron = hidden ? ChevronUp : ChevronDown;

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        type="button"
        onClick={() => setHidden(!hidden)}
        aria-expanded={!hidden}
        className="relative hit-area flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs text-subtle transition hover:text-body"
      >
        <Chevron aria-hidden className="size-3.5" />
        {hidden ? "Show" : "Hide"} quick questions
      </button>
      {!hidden && (
        <QuickButtons
          variant="compact"
          current={current}
          onSelect={onSelect}
          trailing={
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="More questions"
              aria-haspopup="dialog"
              className="flex h-[46px] w-[52px] cursor-pointer items-center justify-center rounded-2xl border border-border transition hover:bg-surface motion-safe:active:scale-[0.97]"
            >
              <CircleEllipsis aria-hidden className="size-5" />
            </button>
          }
        />
      )}
      <QuestionsDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onAsk={onAsk} />
    </div>
  );
}
