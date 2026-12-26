type GreetingProps = {
  name: string;
  title: string;
};

export function Greeting({ name, title }: GreetingProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <p className="mt-[3px] text-2xl font-semibold">
        Hey, I&apos;m {name}{" "}
        <span aria-hidden className="inline-block origin-[70%_70%] motion-safe:animate-wave">
          👋
        </span>
      </p>
      <h1 className="mt-1 text-[clamp(2.125rem,10vw,2.5rem)] leading-none font-bold text-foreground sm:text-[56px] lg:relative lg:-top-1 lg:text-7xl lg:leading-none">
        {/* keeps hyphenated words such as "Full-Stack" on one line */}
        {title.split(" ").map((word, index) => (
          <span key={`${word}-${index}`}>
            {index > 0 && " "}
            <span className="whitespace-nowrap">{word}</span>
          </span>
        ))}
      </h1>
    </header>
  );
}
