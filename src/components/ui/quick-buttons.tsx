import Link from "next/link";

import { cn } from "@/lib/cn";
import { TOPICS } from "@/lib/topics";

export function QuickButtons() {
  return (
    <nav aria-label="Quick questions" className="w-full max-w-2xl">
      <ul className="flex flex-wrap justify-center gap-3">
        {TOPICS.map(({ id, label, icon: Icon, colorClass }) => (
          <li key={id} className="w-[calc((100%-1.5rem)/3)] sm:w-auto sm:flex-1">
            <Link
              href={`/chat?topic=${id}`}
              className="flex h-[82px] w-full flex-col items-center justify-center gap-1 rounded-2xl border border-border bg-white/30 text-sm font-medium text-button-label backdrop-blur-lg transition hover:bg-surface motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.97]"
            >
              <Icon aria-hidden className={cn("size-[18px]", colorClass)} />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
