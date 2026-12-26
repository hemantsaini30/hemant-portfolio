import { BookOpen, Code, Cpu, Database, LayoutTemplate, Sparkles, Wrench, type LucideIcon } from "lucide-react";

import { Pill } from "@/components/ui/pill";
import { portfolio } from "@/data/portfolio";
import type { SkillGroup, SkillIcon } from "@/types/portfolio";

const ICONS: Record<SkillIcon, LucideIcon> = {
  code: Code,
  layout: LayoutTemplate,
  cpu: Cpu,
  database: Database,
  ai: Sparkles,
  tool: Wrench,
  book: BookOpen,
};

const PLACEHOLDER: SkillGroup = { category: "[SKILL CATEGORY]", icon: "tool", items: ["[YOUR SKILL]"] };

const CATEGORY_STAGGER_MS = 80;
const PILL_STAGGER_MS = 20;

export function SkillsSection() {
  const filled = portfolio.skills.filter((group) => group.items.length > 0);
  const groups = filled.length > 0 ? filled : [PLACEHOLDER];

  return (
    <section className="flex flex-col gap-8 pt-6">
      <h2 className="text-[1.75rem]/9 font-bold text-foreground motion-safe:animate-card-in sm:text-4xl">
        Skills &amp; Expertise
      </h2>
      <div className="flex flex-col gap-10">
        {groups.map(({ category, icon, items }, groupIndex) => {
          const Icon = ICONS[icon];
          const delay = groupIndex * CATEGORY_STAGGER_MS;

          return (
            <div key={category} className="flex flex-col gap-3 motion-safe:animate-card-in" style={{ animationDelay: `${delay}ms` }}>
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <Icon aria-hidden className="size-5 shrink-0" />
                {category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((item, itemIndex) => (
                  <li
                    key={item}
                    className="motion-safe:animate-fade-in"
                    style={{ animationDelay: `${delay + itemIndex * PILL_STAGGER_MS}ms` }}
                  >
                    <Pill label={item} />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
