import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { portfolio } from "@/data/portfolio";

type StatusPageProps = {
  title: string;
  message: string;
  /** A button shown before the way home. */
  action?: ReactNode;
};

export const STATUS_BUTTON =
  "flex h-11 cursor-pointer items-center justify-center rounded-full px-5 text-sm font-semibold transition motion-safe:active:scale-[0.97]";

/** The layout of the 404 and error pages. */
export function StatusPage({ title, message, action }: StatusPageProps) {
  const { memoji } = portfolio.profile;

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <Image src={memoji} alt="" width={760} height={897} sizes="119px" className="h-35 w-auto short:h-20" />
      <h1 className="text-3xl font-bold text-foreground">{title}</h1>
      <p className="text-muted">{message}</p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        {action}
        <Link href="/" className={`${STATUS_BUTTON} bg-body text-white hover:bg-black`}>
          Back to home
        </Link>
      </div>
    </main>
  );
}
