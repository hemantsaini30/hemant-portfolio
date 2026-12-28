// The signal given to the Gemini SDK does not reliably reach `fetch` inside Next,
// so the deadline is also enforced here.

/** Rejects as soon as `signal` aborts, whether or not the work behind `promise` listens. */
export function unlessAborted<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    const abort = () => reject(signal.reason);
    if (signal.aborted) abort();
    signal.addEventListener("abort", abort, { once: true });
    promise.then(resolve, reject).finally(() => signal.removeEventListener("abort", abort));
  });
}

/** Passes `source` through until `signal` aborts, then throws. */
export async function* untilAborted<T>(source: AsyncIterable<T>, signal: AbortSignal): AsyncGenerator<T> {
  const iterator = source[Symbol.asyncIterator]();
  try {
    for (;;) {
      const next = await unlessAborted(iterator.next(), signal);
      if (next.done) return;
      yield next.value;
    }
  } finally {
    // not awaited: closing waits for a pending read, which may never finish
    iterator.return?.()?.catch(() => {});
  }
}
