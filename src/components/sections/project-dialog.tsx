"use client";

import { ChevronRight, Link as LinkIcon } from "lucide-react";
import Image from "next/image";

import { DetailDialog } from "@/components/sections/detail-dialog";
import type { Project } from "@/types/portfolio";

type ProjectDialogProps = { project: Project; onClose: () => void };

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const { label, name, year, description, highlights, tech, links, images } = project;

  return (
    <DetailDialog label={label} title={name} onClose={onClose}>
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
                  className="flex h-11 items-center justify-between rounded-[10px] bg-surface-popup pr-4 pl-3 text-xs transition hover:bg-surface"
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
          {images.map((image, index) => (
            <Image
              key={image.src}
              {...image}
              alt={image.alt}
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(min-width: 768px) 688px, 100vw"
              className="h-auto w-full rounded-lg border border-border"
            />
          ))}
        </div>
      )}
    </DetailDialog>
  );
}
