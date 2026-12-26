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
      <ResumeButton href={resumeUrl} className="absolute top-6 left-3 z-20 sm:top-[34px] sm:left-[25px]" />
      <Link
        href="/"
        aria-label="Back to home"
        className="absolute top-6 left-1/2 z-20 -translate-x-1/2 rounded-lg sm:top-[33px]"
      >
        <Image src={memoji} alt="" width={760} height={897} sizes="41px" loading="eager" className="h-11 w-auto sm:h-12" />
      </Link>
      <button
        type="button"
        onClick={() => setWelcomeOpen(true)}
        aria-label="About this portfolio"
        aria-haspopup="dialog"
        className="absolute top-[26px] right-3 z-20 flex size-10 cursor-pointer items-center justify-center rounded-full transition hover:bg-surface sm:top-7 sm:right-[35px]"
      >
        <Info aria-hidden className="size-6" />
      </button>
      <WelcomeDialog open={welcomeOpen} onClose={() => setWelcomeOpen(false)} />
    </header>
  );
}
