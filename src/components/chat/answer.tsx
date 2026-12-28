import { AiAnswer } from "@/components/chat/ai-answer";
import { TypedText } from "@/components/chat/typed-text";
import { ContactSection } from "@/components/sections/contact-section";
import { EducationList } from "@/components/sections/education-list";
import { EducationSection } from "@/components/sections/education-section";
import { MeSection } from "@/components/sections/me-section";
import { ProjectList } from "@/components/sections/project-list";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import type { ChatRequest } from "@/lib/answers";
import type { Reply } from "@/lib/chat-client";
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

/** What follows the preset text of a topic. */
function TopicList({ topic }: { topic?: TopicId }) {
  if (topic === "projects") return <ProjectList />;
  if (topic === "education") return <EducationList />;
  return null;
}

type AnswerProps = {
  request: ChatRequest;
  /** Used for typed questions, which have no preset answer. */
  reply: Reply;
  onRetry: () => void;
};

export function Answer({ request, reply, onRetry }: AnswerProps) {
  const { topic, question, answer } = request;

  if (!topic && question) {
    const card = reply.card && <Section topic={reply.card} />;
    return <AiAnswer reply={reply} card={card} list={<TopicList topic={reply.card} />} onRetry={onRetry} />;
  }

  return (
    <div className="flex flex-col gap-6">
      {topic && <Section topic={topic} />}
      <TypedText text={answer}>
        <TopicList topic={topic} />
      </TypedText>
    </div>
  );
}
