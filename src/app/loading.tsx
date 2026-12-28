import { TypingDots } from "@/components/chat/typing-dots";

export default function Loading() {
  return (
    <main className="flex min-h-dvh items-center justify-center">
      <TypingDots label="Loading" />
    </main>
  );
}
