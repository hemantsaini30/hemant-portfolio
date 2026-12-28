"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type MouseEvent } from "react";

import { ChatInput } from "@/components/chat/chat-input";
import { MessageArea } from "@/components/chat/message-area";
import { QuickBar } from "@/components/chat/quick-bar";
import { useExchange } from "@/components/chat/use-exchange";
import { chatHref, resolveRequest } from "@/lib/answers";
import { findTopic } from "@/lib/topics";
import type { TopicId } from "@/types/portfolio";

export function ChatView() {
  const router = useRouter();
  const params = useSearchParams();
  const [replay, setReplay] = useState(0);

  const topicParam = params.get("topic");
  const qParam = params.get("q");
  const request = resolveRequest(topicParam, qParam);
  const href = chatHref({ topic: findTopic(topicParam)?.id, q: qParam?.trim() });
  const exchangeKey = `${replay}:${href}`;
  const ready = useExchange(exchangeKey, request.question === "");

  // asking the current question again leaves the URL alone and restarts the answer
  function ask(next: string) {
    if (next === href) setReplay((count) => count + 1);
    else router.push(next);
  }

  function selectTopic(topic: TopicId, event: MouseEvent<HTMLAnchorElement>) {
    if (chatHref({ topic }) !== href) return;
    event.preventDefault();
    setReplay((count) => count + 1);
  }

  return (
    <>
      <MessageArea request={request} ready={ready} exchangeKey={exchangeKey} />
      <div className="flex shrink-0 flex-col gap-2 pb-[max(1rem,env(safe-area-inset-bottom))] sm:pb-[max(1.5rem,env(safe-area-inset-bottom))] short:gap-1 short:pb-2">
        <QuickBar current={request.topic} onSelect={selectTopic} onAsk={ask} />
        <div className="px-4">
          <ChatInput loading={!ready} onAsk={ask} />
        </div>
      </div>
    </>
  );
}
