import type { Education } from "@/types/portfolio";

type EducationCardProps = {
  education: Education;
  /** Without it the card is not clickable (the placeholder). */
  onOpen?: () => void;
};

export function EducationCard({ education: { degree, institute, years, score }, onOpen }: EducationCardProps) {
  const Tag = onOpen ? "button" : "div";

  return (
    <Tag
      {...(onOpen && { type: "button" as const, onClick: onOpen, "aria-haspopup": "dialog" as const })}
      className="flex h-72 w-50 flex-col justify-between gap-4 rounded-3xl bg-linear-to-br from-zinc-700 to-zinc-950 py-8 pr-6 pl-6 text-left text-white transition enabled:cursor-pointer motion-safe:enabled:hover:scale-[1.02] sm:h-80 sm:w-56 sm:pl-8"
    >
      <span className="flex flex-col gap-1">
        <span className="font-semibold">{degree}</span>
        <span className="text-xl font-bold wrap-break-word sm:text-2xl">{institute}</span>
      </span>
      <span className="flex flex-col">
        {years && <span className="text-sm text-white/80">{years}</span>}
        {score && <span className="text-lg font-semibold">{score}</span>}
      </span>
    </Tag>
  );
}
