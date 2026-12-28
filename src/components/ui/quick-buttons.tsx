import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

import { chatHref } from "@/lib/answers";
import { cn } from "@/lib/cn";
import { TOPICS } from "@/lib/topics";
import type { TopicId } from "@/types/portfolio";

type QuickButtonsProps = {
  /** `tile` on the landing page, `compact` in the chat. */
  variant?: "tile" | "compact";
  current?: TopicId;
  onSelect?: (topic: TopicId, event: MouseEvent<HTMLAnchorElement>) => void;
  /** An extra button at the end of the row. */
  trailing?: ReactNode;
};

const STYLES = {
  tile: {
    nav: "w-full max-w-2xl",
    list: "flex flex-wrap justify-center gap-3",
    item: "w-[calc((100%-1.5rem)/3)] sm:w-auto sm:flex-1",
    link: "h-[82px] short:h-14 w-full flex-col gap-1 bg-white/30 backdrop-blur-lg motion-safe:hover:-translate-y-0.5",
    icon: "size-[18px]",
  },
  compact: {
    // scrolls sideways on phones; the padding keeps focus rings from being clipped
    nav: "w-full overflow-x-auto py-1 [scrollbar-width:none]",
    list: "mx-auto flex w-max gap-3 px-4",
    item: "shrink-0",
    link: "h-[46px] min-w-[100px] gap-3 bg-white px-4",
    icon: "size-4",
  },
};

export function QuickButtons({ variant = "tile", current, onSelect, trailing }: QuickButtonsProps) {
  const style = STYLES[variant];

  return (
    <nav aria-label="Quick questions" className={style.nav}>
      <ul className={style.list}>
        {TOPICS.map(({ id, label, icon: Icon, colorClass }) => (
          <li key={id} className={style.item}>
            <Link
              href={chatHref({ topic: id })}
              onClick={onSelect && ((event) => onSelect(id, event))}
              aria-current={current === id ? "true" : undefined}
              className={cn(
                "flex items-center justify-center rounded-2xl border border-border text-sm font-medium text-button-label transition hover:bg-surface motion-safe:active:scale-[0.97]",
                style.link,
                current === id && "bg-surface/60",
              )}
            >
              <Icon aria-hidden className={cn(style.icon, colorClass)} />
              {label}
            </Link>
          </li>
        ))}
        {trailing && <li className={style.item}>{trailing}</li>}
      </ul>
    </nav>
  );
}
