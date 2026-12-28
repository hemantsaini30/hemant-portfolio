"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { useCarousel } from "@/components/sections/use-carousel";

const CARD_STAGGER_MS = 80;

type CardCarouselProps<Item> = {
  items: Item[];
  getKey: (item: Item) => string;
  renderCard: (item: Item, index: number) => ReactNode;
  /** Names the row. */
  label: string;
  /** What one card is, for the arrow buttons: "Next project". */
  noun: string;
};

/** A row of cards that scrolls sideways, with arrows when they do not all fit. */
export function CardCarousel<Item>({ items, getKey, renderCard, label, noun }: CardCarouselProps<Item>) {
  const { trackRef, trackProps, step, atStart, atEnd, fits } = useCarousel();
  const arrows = [
    { label: `Previous ${noun}`, Icon: ArrowLeft, direction: -1, disabled: atStart },
    { label: `Next ${noun}`, Icon: ArrowRight, direction: 1, disabled: atEnd },
  ] as const;

  return (
    <div className="flex flex-col gap-10">
      {/* room for the hover scale and focus ring; none past the right edge, or the next card peeks in */}
      <ul
        ref={trackRef}
        {...trackProps}
        aria-label={label}
        className="relative -my-1 -ml-1 flex snap-x snap-mandatory scroll-px-1 gap-4 overflow-x-auto overflow-y-hidden p-1 select-none [scrollbar-width:none]"
      >
        {items.map((item, index) => (
          <li
            key={getKey(item)}
            className="shrink-0 snap-start motion-safe:animate-card-in"
            style={{ animationDelay: `${index * CARD_STAGGER_MS}ms` }}
          >
            {renderCard(item, index)}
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
              className="relative hit-area flex size-10 cursor-pointer items-center justify-center rounded-full bg-surface text-subtle transition hover:bg-border aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-surface"
            >
              <Icon aria-hidden className="size-5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
