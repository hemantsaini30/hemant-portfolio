"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";

import { Dialog } from "@/components/ui/dialog";

type DetailDialogProps = {
  /** The small line above the title. */
  label: string;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

/** The popup a project or education card opens: full screen on phones. */
export function DetailDialog({ label, title, onClose, children }: DetailDialogProps) {
  return (
    <Dialog
      open
      onClose={onClose}
      label={title}
      className="m-auto h-dvh max-h-none w-full max-w-none flex-col backdrop:bg-black/80 open:flex motion-safe:open:animate-dialog-in sm:h-fit sm:max-h-[90dvh] sm:w-[min(48rem,calc(100%-2rem))] sm:rounded-3xl"
    >
      {/* outside the scrolling box, so it stays in view */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="hit-area absolute top-[max(1rem,env(safe-area-inset-top))] right-4 z-10 flex size-8 cursor-pointer items-center justify-center rounded-full bg-foreground text-white ring-2 ring-white transition hover:bg-black sm:top-5 sm:right-9"
      >
        <X aria-hidden className="size-4" />
      </button>

      <div tabIndex={0} className="min-h-0 overflow-y-auto p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-10">
        <p className="pt-10 text-xs font-semibold sm:pt-4">{label}</p>
        <h2 className="mt-3 text-4xl font-semibold text-foreground">{title}</h2>
        {children}
      </div>
    </Dialog>
  );
}
