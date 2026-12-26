export function TypingDots() {
  return (
    <div role="status" className="flex gap-1">
      <span className="sr-only">Writing an answer</span>
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          aria-hidden
          style={{ animationDelay: `${delay}ms` }}
          className="size-[5px] rounded-full bg-body motion-safe:animate-dot"
        />
      ))}
    </div>
  );
}
