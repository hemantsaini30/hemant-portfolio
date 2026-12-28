import "server-only";

import { RATE_LIMITS } from "@/lib/limits";

// In memory: each server instance counts on its own and forgets on restart, so this is a soft limit.
const hits = new Map<string, number[]>();
const LONGEST_WINDOW = Math.max(...RATE_LIMITS.map((limit) => limit.windowMs));
const MAX_KEYS = 5_000;

/** Records a request from `key`. Returns 0 if allowed, otherwise the seconds to wait. */
export function takeToken(key: string, now = Date.now()): number {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < LONGEST_WINDOW);

  let waitMs = 0;
  for (const { windowMs, max } of RATE_LIMITS) {
    const inWindow = recent.filter((time) => now - time < windowMs);
    if (inWindow.length >= max) waitMs = Math.max(waitMs, inWindow[inWindow.length - max] + windowMs - now);
  }

  // refused requests are not recorded, so asking again does not push the limit further out
  if (!waitMs) recent.push(now);
  // re-inserting keeps the map ordered by last use, so the oldest visitor is dropped first
  hits.delete(key);
  hits.set(key, recent);
  if (hits.size > MAX_KEYS) hits.delete(hits.keys().next().value ?? key);

  return Math.ceil(waitMs / 1000);
}
