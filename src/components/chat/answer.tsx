import { TypedText } from "@/components/chat/typed-text";
import { ContactSection } from "@/components/sections/contact-section";
import { EducationList } from "@/components/sections/education-list";
import { EducationSection } from "@/components/sections/education-section";
import { MeSection } from "@/components/sections/me-section";
import { ProjectList } from "@/components/sections/project-list";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import type { ChatRequest } from "@/lib/answers";
import type { TopicId } from "@/types/portfolio";

function Section({ topic }: { topic: TopicId }) {
  switch (topic) {
    case "me":
      return <MeSection />;
    case "projects":
      return <ProjectsSection />;
    case "skills":
      return <SkillsSection />;
    case "education":
      return <EducationSection />;
    case "contact":
      return <ContactSection />;
  }
}

export function Answer({ request }: { request: ChatRequest }) {
  const { topic, answer } = request;

  return (
    <div className="flex flex-col gap-6">
      {topic && <Section topic={topic} />}
      <TypedText text={answer}>
        {topic === "projects" && <ProjectList />}
        {topic === "education" && <EducationList />}
      </TypedText>
    </div>
  );
}
