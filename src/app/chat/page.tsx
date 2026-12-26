import { Suspense } from "react";

import { ChatHeader } from "@/components/chat/chat-header";
import { ChatView } from "@/components/chat/chat-view";
import { portfolio } from "@/data/portfolio";

export default function ChatPage() {
  return (
    <main className="relative flex h-dvh flex-col overflow-hidden">
      <h1 className="sr-only">Chat with {portfolio.profile.name}</h1>
      <ChatHeader />
      {/* ChatView reads the URL, which is only known in the browser */}
      <Suspense fallback={null}>
        <ChatView />
      </Suspense>
    </main>
  );
}
