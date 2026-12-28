import { ChevronRight, FileText } from "lucide-react";

import { cn } from "@/lib/cn";

type ResumeButtonProps = {
  href: string;
  className?: string;
};

export function ResumeButton({ href, className }: ResumeButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "flex h-[45px] items-center gap-2 rounded-full border border-border bg-white px-3 text-sm font-medium text-body transition hover:bg-surface motion-safe:active:scale-[0.97] sm:gap-3 sm:px-4",
        className,
      )}
    >
      <span className="flex size-6 items-center justify-center rounded-md bg-foreground text-white">
        <FileText aria-hidden className="size-3.5" />
      </span>
      Resume
      <ChevronRight aria-hidden className="size-4 max-sm:hidden" />
      <span className="sr-only">(PDF, opens in a new tab)</span>
    </a>
  );
}
