"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

import { ProjectCard } from "@/components/sections/project-card";
import { ProjectCarousel } from "@/components/sections/project-carousel";
import { ProjectDialog } from "@/components/sections/project-dialog";
import { portfolio } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

const PLACEHOLDER = { label: "[PROJECT TYPE]", name: "[PROJECT NAME]" };

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section className="flex flex-col gap-10 pt-8">
      <h2 className="text-3xl font-bold text-foreground motion-safe:animate-card-in">My Projects</h2>

      {portfolio.projects.length > 0 ? (
        <ProjectCarousel projects={portfolio.projects} onOpen={setSelected} />
      ) : (
        <ProjectCard project={PLACEHOLDER} />
      )}

      {/* in <body>: the chat behind cannot scroll with it, and its live region does not read it out */}
      {selected && createPortal(<ProjectDialog project={selected} onClose={() => setSelected(null)} />, document.body)}
    </section>
  );
}
