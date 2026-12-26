"use client";

import { motion, MotionConfig } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

const START_OFFSET = {
  above: -20, // slides down into place
  below: 20, // slides up into place
  none: 0, // fade only
};

// Lives as long as the page, so returning to `/` does not replay the entrance.
let hasPlayed = false;

type EntranceProps = {
  from: keyof typeof START_OFFSET;
  delay?: number; // seconds
  duration?: number; // seconds
  className?: string;
  children: ReactNode;
};

export function Entrance({ from, delay = 0, duration = 0.6, className, children }: EntranceProps) {
  const [skip, setSkip] = useState(() => hasPlayed);

  useEffect(() => {
    hasPlayed = true;
  }, []);

  return (
    // "user" drops the slide when the visitor asks for reduced motion
    <MotionConfig reducedMotion="user">
      <motion.div
        data-entrance
        className={className}
        initial={skip ? false : { opacity: 0, y: START_OFFSET[from] }}
        animate={{ opacity: 1, y: 0 }}
        transition={skip ? { duration: 0 } : { duration, delay, ease: "easeOut" }}
        // A left route is hidden, not unmounted, and motion animates again when it is shown.
        onAnimationComplete={() => setSkip(true)}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
