import type { Metadata, Viewport } from "next";

import { portfolio } from "@/data/portfolio";

import "./globals.css";

const { name, title, shortIntro } = portfolio.profile;

// social previews need absolute URLs; Vercel sets this variable to the production domain
const { VERCEL_PROJECT_PRODUCTION_URL } = process.env;
const siteUrl = VERCEL_PROJECT_PRODUCTION_URL ? `https://${VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";
const fullTitle = `${name} — ${title}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: fullTitle,
  description: shortIntro,
  openGraph: { type: "website", title: fullTitle, description: shortIntro, siteName: fullTitle },
  twitter: { card: "summary_large_image" },
};

// "cover" turns the safe-area insets on
export const viewport: Viewport = { viewportFit: "cover", themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
