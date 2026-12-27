type NumberedListProps = { entries: { title: string; detail: string }[] };

/** The list that follows a section's typed intro. */
export function NumberedList({ entries }: NumberedListProps) {
  if (entries.length === 0) return null;

  return (
    <ol className="mt-8 flex list-decimal flex-col gap-8 pl-7 leading-[1.65] motion-safe:animate-card-in">
      {entries.map(({ title, detail }) => (
        <li key={title} className="pl-1">
          <strong className="font-bold">{title}</strong> – {detail}
        </li>
      ))}
    </ol>
  );
}
