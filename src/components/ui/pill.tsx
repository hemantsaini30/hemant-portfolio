import { cn } from "@/lib/cn";

const STYLES = {
  /** A small dark label for one skill. */
  skill: "h-7.25 rounded-lg bg-body text-xs font-medium text-white",
  /** A grey label about the owner. */
  tag: "h-7 rounded-full bg-surface text-sm",
};

/** Not clickable. */
export function Pill({ label, variant = "skill" }: { label: string; variant?: keyof typeof STYLES }) {
  return <span className={cn("flex items-center px-3", STYLES[variant])}>{label}</span>;
}
