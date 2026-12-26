import { TypedText } from "@/components/chat/typed-text";
import { MeSection } from "@/components/sections/me-section";
import { ProjectList } from "@/components/sections/project-list";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import type { ChatRequest } from "@/lib/answers";
import { findTopic, type Topic } from "@/lib/topics";

function Section({ topic }: { topic: Topic }) {
  switch (topic.id) {
    case "me":
      return <MeSection />;
    case "projects":
      return <ProjectsSection />;
    case "skills":
      return <SkillsSection />;
    default:
      // title-only placeholder: features 07–08 replace it with each section
      return <h2 className="text-3xl font-bold text-foreground motion-safe:animate-card-in">{topic.label}</h2>;
  }
}

export function Answer({ request }: { request: ChatRequest }) {
  const topic = findTopic(request.topic);

  return (
    <div className="flex flex-col gap-6">
      {topic && <Section topic={topic} />}
      <TypedText text={request.answer}>{topic?.id === "projects" && <ProjectList />}</TypedText>
    </div>
  );
}
