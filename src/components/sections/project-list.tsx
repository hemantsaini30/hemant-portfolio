import { portfolio } from "@/data/portfolio";

/** The numbered list under the projects intro. */
export function ProjectList() {
  if (portfolio.projects.length === 0) return null;

  return (
    <ol className="mt-8 flex list-decimal flex-col gap-8 pl-7 leading-[1.65] motion-safe:animate-card-in">
      {portfolio.projects.map((project) => (
        <li key={project.slug} className="pl-1">
          <strong className="font-bold">{project.name}</strong> – {project.summary}
        </li>
      ))}
    </ol>
  );
}
