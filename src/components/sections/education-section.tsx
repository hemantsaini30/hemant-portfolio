"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

import { CardCarousel } from "@/components/sections/card-carousel";
import { EducationCard } from "@/components/sections/education-card";
import { EducationDialog } from "@/components/sections/education-dialog";
import { portfolio } from "@/data/portfolio";
import type { Education } from "@/types/portfolio";

const PLACEHOLDER: Education = { degree: "[YOUR DEGREE]", institute: "[INSTITUTE]", years: "", score: "" };

export function EducationSection() {
  const [selected, setSelected] = useState<Education | null>(null);

  return (
    <section className="flex flex-col gap-10 pt-8">
      <h2 className="text-3xl font-bold text-foreground motion-safe:animate-card-in">My Education</h2>

      {portfolio.education.length > 0 ? (
        <CardCarousel
          items={portfolio.education}
          getKey={(education) => education.degree}
          renderCard={(education) => <EducationCard education={education} onOpen={() => setSelected(education)} />}
          label="Education"
          noun="qualification"
        />
      ) : (
        <EducationCard education={PLACEHOLDER} />
      )}

      {/* in <body>: the chat behind cannot scroll with it, and its live region does not read it out */}
      {selected && createPortal(<EducationDialog education={selected} onClose={() => setSelected(null)} />, document.body)}
    </section>
  );
}
