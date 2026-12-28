export const MAX_QUESTION_LENGTH = 300;

/** Typed questions allowed per visitor. */
export const RATE_LIMITS = [
  { windowMs: 60_000, max: 5 },
  { windowMs: 86_400_000, max: 30 },
];

/** How long the server waits for Gemini, and the browser for the server. */
export const MODEL_TIMEOUT_MS = 20_000;
export const REQUEST_TIMEOUT_MS = 30_000;
