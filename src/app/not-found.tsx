import type { Metadata } from "next";

import { StatusPage } from "@/components/ui/status-page";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <StatusPage title="Page not found" message="There is nothing at this address." />;
}
