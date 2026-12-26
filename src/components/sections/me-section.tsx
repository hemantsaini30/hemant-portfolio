import Image from "next/image";

import { Pill } from "@/components/ui/pill";
import { portfolio } from "@/data/portfolio";

export function MeSection() {
  const { name, age, location, shortIntro, tags, photo, memoji } = portfolio.profile;
  const facts = [age, location].filter((fact) => fact !== undefined && fact !== "");

  return (
    // pb-8 plus the answer's own gap leaves 56px above the bio
    <section className="flex flex-col gap-6 pt-4.5 pb-8 md:flex-row md:items-start md:gap-10">
      <div className="relative mx-auto flex aspect-square w-full max-w-70 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-t from-blue-100 to-slate-50 motion-safe:animate-card-in md:mx-0 md:w-82.5 md:max-w-none">
        {photo ? (
          <Image
            src={photo}
            alt={`Photo of ${name}`}
            fill
            sizes="(min-width: 768px) 330px, 280px"
            loading="eager"
            className="object-cover"
          />
        ) : (
          <Image
            src={memoji}
            alt={`Memoji of ${name}`}
            width={760}
            height={897}
            sizes="(min-width: 768px) 224px, 190px"
            loading="eager"
            className="h-4/5 w-auto"
          />
        )}
      </div>

      <div className="min-w-0 flex-1 [animation-delay:100ms] motion-safe:animate-card-in md:pt-1">
        <h2 className="text-2xl font-semibold text-foreground md:text-3xl">{name}</h2>
        {facts.length > 0 && (
          <ul className="mt-1 flex flex-wrap items-center gap-x-4 text-muted">
            {facts.map((fact, index) => (
              <li key={fact} className="flex items-center gap-4">
                {index > 0 && <span aria-hidden className="size-1.5 rounded-full bg-border" />}
                {fact}
              </li>
            ))}
          </ul>
        )}

        <p className="mt-6 leading-[1.95]">
          Hey <span aria-hidden>👋</span>
          <br />
          {shortIntro}
        </p>

        {tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-3">
            {tags.map((tag) => (
              <li key={tag}>
                <Pill label={tag} variant="tag" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
