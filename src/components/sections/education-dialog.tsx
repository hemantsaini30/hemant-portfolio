"use client";

import { DetailDialog } from "@/components/sections/detail-dialog";
import type { Education } from "@/types/portfolio";

type EducationDialogProps = { education: Education; onClose: () => void };

export function EducationDialog({ education, onClose }: EducationDialogProps) {
  const { degree, institute, years, score } = education;

  return (
    <DetailDialog label={degree} title={institute} onClose={onClose}>
      {(years || score) && (
        <div className="mt-5 flex flex-col gap-4 rounded-2xl bg-surface-popup p-6">
          {years && <p className="text-xs text-muted">{years}</p>}
          {score && <p className="text-lg font-semibold">{score}</p>}
        </div>
      )}
    </DetailDialog>
  );
}
