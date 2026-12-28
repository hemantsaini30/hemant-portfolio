import { X } from "lucide-react";
import Link from "next/link";

import { Dialog } from "@/components/ui/dialog";
import { portfolio } from "@/data/portfolio";
import { chatHref } from "@/lib/answers";

type WelcomeDialogProps = { open: boolean; onClose: () => void };

export function WelcomeDialog({ open, onClose }: WelcomeDialogProps) {
  const { title, sections, startLabel, footer, contactLabel } = portfolio.chat.welcome;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      label={title}
      className="m-auto h-dvh max-h-none w-full max-w-none flex-col backdrop:bg-black/50 open:flex motion-safe:open:animate-dialog-in sm:h-fit sm:max-h-[calc(100dvh-2rem)] sm:w-[min(62.5rem,calc(100%-2rem))] sm:rounded-3xl"
    >
      <div className="min-h-0 overflow-y-auto p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-12">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="relative hit-area flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-foreground text-white transition hover:bg-black"
          >
            <X aria-hidden className="size-4" />
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-8 rounded-2xl bg-surface p-6 sm:mt-12 sm:p-8">
          {sections.map((section) => (
            <section key={section.heading}>
              <h3 className="text-xl font-semibold">{section.heading}</h3>
              <div className="mt-3 leading-relaxed">
                {section.lines.map((line) => (
                  <p key={line.text}>
                    {line.text} {line.strong && <strong>{line.strong}</strong>}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-6 text-center">
          <button
            type="button"
            onClick={onClose}
            className="h-11 cursor-pointer rounded-full bg-body px-5 text-sm font-semibold text-white transition hover:bg-black motion-safe:active:scale-[0.97]"
          >
            {startLabel}
          </button>
          <p className="text-sm text-muted">
            {footer}{" "}
            <Link href={chatHref({ topic: "contact" })} onClick={onClose} className="relative hit-area inline-block text-link hover:underline">
              {contactLabel}
            </Link>
          </p>
        </div>
      </div>
    </Dialog>
  );
}
