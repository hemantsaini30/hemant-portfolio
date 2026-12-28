"use client";

import { STATUS_BUTTON, StatusPage } from "@/components/ui/status-page";

// the error itself is never shown: visitors get a plain message
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <StatusPage
      title="Something went wrong"
      message="This page could not be shown. Please try again."
      action={
        <button type="button" onClick={() => retry()} className={`${STATUS_BUTTON} border border-border hover:bg-surface`}>
          Try again
        </button>
      }
    />
  );
}
