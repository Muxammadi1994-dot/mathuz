import 'server-only';
import type { Job, Prisma } from '@prisma/client';
import { db } from '../db';

/** Postgres-backed job queue (SPEC-3 §5). Safe with several workers: rows are claimed with FOR UPDATE SKIP LOCKED. */
export type Handler = (payload: Record<string, unknown>, job: Job) => Promise<unknown>;

const handlers = new Map<string, Handler>();
export const MAX_ATTEMPTS = 3;

export function registerHandler(type: string, h: Handler) {
  handlers.set(type, h);
}

export async function enqueue(
  type: string,
  payload: Record<string, unknown>,
  opts: { createdBy?: string; runAt?: Date } = {},
) {
  return db.job.create({
    data: {
      type,
      payload: payload as Prisma.InputJsonValue,
      createdBy: opts.createdBy,
      runAt: opts.runAt,
    },
  });
}

/** Atomically claims the next due job. */
export async function claimNext(): Promise<Job | null> {
  const rows = await db.$queryRaw<Job[]>`
    UPDATE jobs SET status = 'running', started_at = now(), attempts = attempts + 1
    WHERE id = (
      SELECT id FROM jobs WHERE status = 'queued' AND run_at <= now()
      ORDER BY created_at FOR UPDATE SKIP LOCKED LIMIT 1
    )
    RETURNING id, type, payload, status, attempts, run_at AS "runAt", result, error,
              created_by AS "createdBy", created_at AS "createdAt", started_at AS "startedAt", ended_at AS "endedAt"`;
  return rows[0] ?? null;
}

/** Claims a specific queued job (used to start a job right away; the worker picks it up otherwise). */
export async function claimById(id: string): Promise<Job | null> {
  const rows = await db.$queryRaw<Job[]>`
    UPDATE jobs SET status = 'running', started_at = now(), attempts = attempts + 1
    WHERE id = (SELECT id FROM jobs WHERE id = ${id} AND status = 'queued' FOR UPDATE SKIP LOCKED)
    RETURNING id, type, payload, status, attempts, run_at AS "runAt", result, error,
              created_by AS "createdBy", created_at AS "createdAt", started_at AS "startedAt", ended_at AS "endedAt"`;
  return rows[0] ?? null;
}

/** Enqueues a job and starts it in this process without waiting (retries / crashes are handled by the worker). */
export async function enqueueAndStart(
  type: string,
  payload: Record<string, unknown>,
  opts: { createdBy?: string } = {},
) {
  const job = await enqueue(type, payload, opts);
  void claimById(job.id)
    .then((j) => (j ? runJob(j) : null))
    .catch(() => {});
  return job;
}

/** Runs one job; failures are retried with exponential back-off up to MAX_ATTEMPTS. */
export async function runJob(job: Job): Promise<'done' | 'failed' | 'retry'> {
  const h = handlers.get(job.type);
  try {
    if (!h) throw new Error(`no handler for ${job.type}`);
    const result = await h(job.payload as Record<string, unknown>, job);
    await db.job.update({
      where: { id: job.id },
      data: {
        status: 'done',
        result: (result ?? null) as Prisma.InputJsonValue,
        endedAt: new Date(),
        error: null,
      },
    });
    return 'done';
  } catch (e) {
    const error = e instanceof Error ? e.message.slice(0, 1000) : String(e);
    const retry = job.attempts < MAX_ATTEMPTS && !!h;
    await db.job.update({
      where: { id: job.id },
      data: retry
        ? { status: 'queued', error, runAt: new Date(Date.now() + 2 ** job.attempts * 30_000) }
        : { status: 'failed', error, endedAt: new Date() },
    });
    return retry ? 'retry' : 'failed';
  }
}

/** Processes up to `max` due jobs (used by the worker loop and by the admin "process now" button). */
export async function processDue(max = 10): Promise<number> {
  let n = 0;
  for (; n < max; n++) {
    const job = await claimNext();
    if (!job) break;
    await runJob(job);
  }
  return n;
}

export async function retryJob(id: string) {
  await db.job.update({
    where: { id },
    data: { status: 'queued', runAt: new Date(), attempts: 0, error: null },
  });
}

/** Jobs left "running" by a crashed worker are re-queued after `staleMs`. */
export async function requeueStale(staleMs = 30 * 60_000) {
  await db.job.updateMany({
    where: { status: 'running', startedAt: { lt: new Date(Date.now() - staleMs) } },
    data: { status: 'queued' },
  });
}
