import 'server-only';
import { db } from './db';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export interface SingleFlightOptions {
  /** how often a waiting caller looks for the leader's result */
  pollMs?: number;
  /** how long a caller waits for another process's result before giving up */
  waitMs?: number;
  /** longest the leader may hold the lock (Prisma interactive-transaction timeout) */
  holdMs?: number;
}

/**
 * Runs `produce` for a key in at most one process at a time — across all app instances — using a
 * transaction-scoped Postgres advisory lock (works behind a transaction-mode pooler too). The leader re-checks
 * `lookup` under the lock, so a result written meanwhile is reused; other callers do not hold a connection while
 * they wait: they poll `lookup` until the result appears, and take over when the leader failed (lock released).
 */
export async function singleFlight<T>(
  key: string,
  lookup: () => Promise<T | null>,
  produce: () => Promise<T>,
  { pollMs = 1000, waitMs = 5 * 60_000, holdMs = 10 * 60_000 }: SingleFlightOptions = {},
): Promise<T> {
  const deadline = Date.now() + waitMs;
  for (;;) {
    const led = await db.$transaction(
      async (tx) => {
        const [row] = await tx.$queryRaw<{ locked: boolean }[]>`
          SELECT pg_try_advisory_xact_lock(hashtextextended(${key}, 0)) AS locked`;
        if (!row?.locked) return { ok: false as const };
        return { ok: true as const, value: (await lookup()) ?? (await produce()) };
      },
      { timeout: holdMs, maxWait: 10_000 },
    );
    if (led.ok) return led.value;
    await sleep(pollMs);
    const hit = await lookup();
    if (hit) return hit;
    if (Date.now() > deadline) throw new Error(`single-flight: timed out waiting for ${key}`);
  }
}
