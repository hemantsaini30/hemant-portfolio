/** A small dark label; not clickable. */
export function Pill({ label }: { label: string }) {
  return (
    <span className="flex h-7.25 items-center rounded-lg bg-body px-3 text-xs font-medium text-white">{label}</span>
  );
}
