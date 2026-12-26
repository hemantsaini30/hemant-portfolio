import Image from "next/image";

import { AskBox } from "@/components/landing/ask-box";
import { Greeting } from "@/components/landing/greeting";
import { Logo } from "@/components/landing/logo";
import { Watermark } from "@/components/landing/watermark";
import { QuickButtons } from "@/components/ui/quick-buttons";
import { ResumeButton } from "@/components/ui/resume-button";
import { portfolio } from "@/data/portfolio";

export default function HomePage() {
  const { profile } = portfolio;
  const firstName = profile.name.split(" ")[0] ?? profile.name;

  return (
    <main className="relative flex min-h-dvh flex-col items-center overflow-hidden px-4 pt-[max(25px,calc((100dvh-728px)/2))] pb-4">
      <ResumeButton href={profile.resumeUrl} className="fixed top-[30px] left-4 z-20 sm:top-9 sm:left-6" />

      <div className="relative z-10 flex w-full flex-col items-center">
        <Logo src={profile.logo} name={profile.name} />
        <Greeting name={profile.name} title={profile.title} />
        <Image
          src={profile.memoji}
          alt={`Memoji of ${profile.name}`}
          width={760}
          height={909}
          sizes="221px"
          preload
          // shrinks on short windows so the page does not need to scroll
          className="mt-8 h-[180px] w-auto sm:mt-12 sm:h-[clamp(160px,calc(100dvh-456px),264px)]"
        />
        <div className="mt-9 flex w-full flex-col items-center gap-4">
          <AskBox />
          <QuickButtons />
        </div>
      </div>

      <Watermark text={firstName} />
    </main>
  );
}
