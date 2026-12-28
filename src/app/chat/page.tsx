import type { Viewport } from "next";
import { Suspense } from "react";

import { ChatHeader } from "@/components/chat/chat-header";
import { ChatView } from "@/components/chat/chat-view";
import { portfolio } from "@/data/portfolio";

// where supported (Android), the keyboard shrinks the page, so the input stays above it
export const viewport: Viewport = { viewportFit: "cover", themeColor: "#ffffff", interactiveWidget: "resizes-content" };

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
