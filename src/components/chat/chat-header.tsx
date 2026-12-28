"use client";

import { Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { WelcomeDialog } from "@/components/chat/welcome-dialog";
import { ResumeButton } from "@/components/ui/resume-button";
import { portfolio } from "@/data/portfolio";

export function ChatHeader() {
  const { memoji, resumeUrl } = portfolio.profile;
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  return (
    <header>
      <ResumeButton
        href={resumeUrl}
        className="absolute top-[max(1.5rem,env(safe-area-inset-top))] left-3 z-20 sm:top-[34px] sm:left-[25px] short:top-2"
      />
      <Link
        href="/"
        aria-label="Back to home"
        className="hit-area absolute top-6 left-1/2 z-20 -translate-x-1/2 rounded-lg sm:top-[33px] short:top-2"
      >
        <Image src={memoji} alt="" width={760} height={897} sizes="41px" loading="eager" className="h-11 w-auto sm:h-12 short:h-10" />
      </Link>
      <button
        type="button"
        onClick={() => setWelcomeOpen(true)}
        aria-label="About this portfolio"
        aria-haspopup="dialog"
        className="hit-area absolute top-[26px] right-3 z-20 flex size-10 cursor-pointer items-center justify-center rounded-full transition hover:bg-surface sm:top-7 sm:right-[35px] short:top-2.5"
      >
        <Info aria-hidden className="size-6" />
      </button>
      <WelcomeDialog open={welcomeOpen} onClose={() => setWelcomeOpen(false)} />
    </header>
  );
}
