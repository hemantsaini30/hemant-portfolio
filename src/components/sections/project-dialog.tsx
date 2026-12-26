"use client";

import { ChevronRight, Link as LinkIcon, X } from "lucide-react";
import Image from "next/image";

import { Dialog } from "@/components/ui/dialog";
import type { Project } from "@/types/portfolio";

type ProjectDialogProps = { project: Project; onClose: () => void };

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const { label, name, year, description, highlights, tech, links, images } = project;

  return (
    <Dialog
      open
      onClose={onClose}
      label={name}
      className="m-auto h-dvh max-h-none w-full max-w-none flex-col backdrop:bg-black/80 open:flex motion-safe:open:animate-dialog-in sm:h-fit sm:max-h-[90dvh] sm:w-[min(48rem,calc(100%-2rem))] sm:rounded-3xl"
    >
      {/* outside the scrolling box, so it stays in view */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 z-10 flex size-8 cursor-pointer items-center justify-center rounded-full bg-foreground text-white ring-2 ring-white transition hover:bg-black sm:top-5 sm:right-9"
      >
        <X aria-hidden className="size-4" />
      </button>

      <div tabIndex={0} className="min-h-0 overflow-y-auto p-5 sm:p-10">
        <p className="pt-10 text-xs font-semibold sm:pt-4">{label}</p>
        <h2 className="mt-3 text-4xl font-semibold text-foreground">{name}</h2>

        <div className="mt-5 rounded-2xl bg-surface-popup p-6">
          {year && <p className="mb-4 text-xs text-muted">{year}</p>}
          <p className="text-sm leading-[1.6]">{description}</p>
          {highlights.length > 0 && (
            <>
              <h3 className="mt-7 text-xs text-muted uppercase">Highlights</h3>
              <ul className="mt-2 flex list-disc flex-col gap-1 pl-4 text-sm leading-[1.6] marker:text-muted">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
          {tech.length > 0 && (
            <>
              <h3 className="mt-7 text-xs text-muted uppercase">Technologies</h3>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {tech.map((item) => (
                  <li key={item} className="flex h-5 items-center rounded-full bg-border px-2 text-xs">
                    {item}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {links.length > 0 && (
          <div className="mt-8">
            <h3 className="flex items-center gap-1.5 border-b border-border px-4 pb-3 text-xs text-muted">
              Links <LinkIcon aria-hidden className="size-3.5" />
            </h3>
            <ul className="mt-3 flex flex-col gap-2">
              {links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10.5 items-center justify-between rounded-[10px] bg-surface-popup pr-4 pl-3 text-xs transition hover:bg-surface"
                  >
                    <span>
                      {link.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <ChevronRight aria-hidden className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {images.length > 0 && (
          <div className="mt-10 flex flex-col gap-3">
            {images.map((image) => (
              <Image
                key={image.src}
                {...image}
                alt={image.alt}
                sizes="(min-width: 768px) 688px, 100vw"
                className="h-auto w-full rounded-lg border border-border"
              />
            ))}
          </div>
        )}
      </div>
    </Dialog>
  );
}
