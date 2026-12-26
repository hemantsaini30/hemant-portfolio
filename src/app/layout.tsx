import type { Metadata } from "next";

import { portfolio } from "@/data/portfolio";

import "./globals.css";

const { name, title, shortIntro } = portfolio.profile;

export const metadata: Metadata = {
  title: `${name} — ${title}`,
  description: shortIntro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
