import { TypedText } from "@/components/chat/typed-text";
import type { ChatRequest } from "@/lib/answers";
import { findTopic } from "@/lib/topics";

export function Answer({ request }: { request: ChatRequest }) {
  const topic = findTopic(request.topic);

  return (
    <div className="flex flex-col gap-6">
      {/* title-only placeholder: features 04–08 replace it with each section */}
      {topic && <h2 className="text-3xl font-bold text-foreground motion-safe:animate-card-in">{topic.label}</h2>}
      <TypedText text={request.answer} />
    </div>
  );
}
