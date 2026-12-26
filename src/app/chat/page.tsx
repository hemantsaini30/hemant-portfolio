// Temporary page until feature 03 builds the chat view.
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

import { MAX_QUESTION_LENGTH } from "@/lib/limits";
import { findTopic } from "@/lib/topics";

type SearchParams = PageProps<"/chat">["searchParams"];

async function Received({ searchParams }: { searchParams: SearchParams }) {
  const { topic, q } = await searchParams;
  const match = findTopic(topic);
  const question = typeof q === "string" ? q.trim().slice(0, MAX_QUESTION_LENGTH) : "";

  if (match) return <p>Topic: {match.label}</p>;
  if (question) return <p className="break-words">Your question: {question}</p>;
  return <p>No topic or question received.</p>;
}

export default function ChatPage({ searchParams }: PageProps<"/chat">) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-semibold">The chat view is not built yet</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <Received searchParams={searchParams} />
      </Suspense>
      <Link href="/" className="flex items-center gap-2 text-link hover:underline">
        <ArrowLeft aria-hidden className="size-4" />
        Back
      </Link>
    </main>
  );
}
