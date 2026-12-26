"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { ProjectCard } from "@/components/sections/project-card";
import { useCarousel } from "@/components/sections/use-carousel";
import type { Project } from "@/types/portfolio";

const CARD_STAGGER_MS = 80;
/** Cards on screen before any scrolling on a wide screen. */
const VISIBLE_CARDS = 3;

type ProjectCarouselProps = { projects: Project[]; onOpen: (project: Project) => void };

export function ProjectCarousel({ projects, onOpen }: ProjectCarouselProps) {
  const { trackRef, trackProps, step, atStart, atEnd, fits } = useCarousel();
  const arrows = [
    { label: "Previous project", Icon: ArrowLeft, direction: -1, disabled: atStart },
    { label: "Next project", Icon: ArrowRight, direction: 1, disabled: atEnd },
  ] as const;

  return (
    <div className="flex flex-col gap-10">
      {/* room for the hover scale and focus ring; none past the right edge, or the next card peeks in */}
      <ul
        ref={trackRef}
        {...trackProps}
        aria-label="Projects"
        className="relative -my-1 -ml-1 flex snap-x snap-mandatory scroll-px-1 gap-4 overflow-x-auto overflow-y-hidden p-1 select-none [scrollbar-width:none]"
      >
        {projects.map((project, index) => (
          <li
            key={project.slug}
            className="shrink-0 snap-start motion-safe:animate-card-in"
            style={{ animationDelay: `${index * CARD_STAGGER_MS}ms` }}
          >
            <ProjectCard project={project} onOpen={() => onOpen(project)} eager={index < VISIBLE_CARDS} />
          </li>
        ))}
      </ul>

      {!fits && (
        <div className="flex justify-end gap-2">
          {arrows.map(({ label, Icon, direction, disabled }) => (
            // aria-disabled, not disabled: keyboard focus stays on the arrow at the end of the row
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-disabled={disabled}
              onClick={() => !disabled && step(direction)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-surface text-subtle transition hover:bg-border aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-surface"
            >
              <Icon aria-hidden className="size-5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
