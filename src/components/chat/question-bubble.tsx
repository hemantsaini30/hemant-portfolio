export function QuestionBubble({ question }: { question: string }) {
  return (
    <div className="flex justify-center">
      <p className="min-h-10 max-w-full rounded-[20px] bg-bubble px-5 py-2 break-words text-white motion-safe:animate-bubble-in">
        {question}
      </p>
    </div>
  );
}
