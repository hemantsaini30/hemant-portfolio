import Image from "next/image";

import type { Project } from "@/types/portfolio";

type ProjectCardProps = {
  project: Pick<Project, "label" | "name" | "cover">;
  /** Without it the card is not clickable (the placeholder). */
  onOpen?: () => void;
  /** For covers that are on screen as soon as the answer appears. */
  eager?: boolean;
};

export function ProjectCard({ project: { label, name, cover }, onOpen, eager }: ProjectCardProps) {
  const Tag = onOpen ? "button" : "div";

  return (
    <Tag
      {...(onOpen && { type: "button" as const, onClick: onOpen, "aria-haspopup": "dialog" as const })}
      className="relative block h-72 w-50 overflow-hidden rounded-3xl bg-linear-to-br from-zinc-700 to-zinc-950 text-left text-white transition enabled:cursor-pointer motion-safe:enabled:hover:scale-[1.02] sm:h-80 sm:w-56"
    >
      {cover && (
        <Image
          src={cover}
          alt=""
          fill
          sizes="(min-width: 640px) 224px, 200px"
          loading={eager ? "eager" : "lazy"}
          draggable={false}
          className="object-cover"
        />
      )}
      <span aria-hidden className="absolute inset-x-0 top-0 h-3/5 bg-linear-to-b from-black/70 to-transparent" />
      <span className="absolute top-8 right-6 left-8 flex flex-col gap-1">
        <span className="font-semibold">{label}</span>
        <span className="text-3xl font-bold">{name}</span>
      </span>
    </Tag>
  );
}
