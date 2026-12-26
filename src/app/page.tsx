import Image from "next/image";

import { FluidCanvas } from "@/components/effects/fluid-canvas";
import { AskBox } from "@/components/landing/ask-box";
import { Entrance } from "@/components/landing/entrance";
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
        <Entrance from="above">
          <Logo src={profile.logo} name={profile.name} />
        </Entrance>
        <Entrance from="above" delay={0.1}>
          <Greeting name={profile.name} title={profile.title} />
        </Entrance>
        <Entrance from="above" delay={0.2} className="mt-8 sm:mt-12">
          <Image
            src={profile.memoji}
            alt={`Memoji of ${profile.name}`}
            width={760}
            height={897}
            sizes="221px"
            preload
            // shrinks on short windows so the page does not need to scroll
            className="h-[180px] w-auto sm:h-[clamp(160px,calc(100dvh-456px),264px)]"
          />
        </Entrance>
        <Entrance from="below" delay={0.2} className="mt-9 flex w-full flex-col items-center gap-4">
          <AskBox />
          <QuickButtons />
        </Entrance>
      </div>

      {/* same box as <main>, so the watermark keeps its position while the wrapper fades */}
      <Entrance from="none" duration={1} className="pointer-events-none absolute inset-0">
        <Watermark text={firstName} />
      </Entrance>
      <FluidCanvas />
    </main>
  );
}
