import 'server-only';
import type { Job, Prisma } from '@prisma/client';
import { db } from '../db';
import { recordError } from '../errors';

/** Postgres-backed job queue (SPEC-3 §5). Safe with several workers: rows are claimed with FOR UPDATE SKIP LOCKED. */
export type Handler = (payload: Record<string, unknown>, job: Job) => Promise<unknown>;

const handlers = new Map<string, Handler>();
/** Total runs of one job (failures + runs lost to a crashed worker) before it fails for good. */
export const MAX_ATTEMPTS = 3;
/** A running job refreshes `heartbeat_at` this often… */
export const JOB_HEARTBEAT_MS = 60_000;
/** …and counts as abandoned (its worker died) when the heartbeat is older than this. */
export const JOB_STALE_MS = 10 * 60_000;
/** The worker process writes this app_settings row every WORKER_HEARTBEAT_MS (read by /api/health). */
export const WORKER_HEARTBEAT_KEY = 'worker_heartbeat';
export const WORKER_HEARTBEAT_MS = 30_000;

export function registerHandler(type: string, h: Handler) {
  handlers.set(type, h);
}

/** Prisma's unique-constraint violation (here: the partial unique index on active jobs' dedupe_key). */
export const isUniqueViolation = (e: unknown) =>
  typeof e === 'object' && e !== null && (e as { code?: string }).code === 'P2002';

export interface EnqueueOptions {
  createdBy?: string;
  runAt?: Date;
  /**
   * At most one queued / running job per key (partial unique index jobs_dedupe_key_active_key). When an active job
   * with this key exists, nothing is enqueued and that job is returned with `deduped: true`.
   */
  dedupeKey?: string;
}

export async function enqueue(
  type: string,
  payload: Record<string, unknown>,
  opts: EnqueueOptions = {},
): Promise<Job & { deduped?: boolean }> {
  const data = {
    type,
    payload: payload as Prisma.InputJsonValue,
    createdBy: opts.createdBy,
    runAt: opts.runAt,
    dedupeKey: opts.dedupeKey,
  };
  if (!opts.dedupeKey) return db.job.create({ data });
  // INSERT … ON CONFLICT DO NOTHING semantics; the active job may finish between the insert and the lookup, so try twice
  for (let attempt = 0; ; attempt++) {
    try {
      return await db.job.create({ data });
    } catch (e) {
      if (!isUniqueViolation(e)) throw e;
      const active = await db.job.findFirst({
        where: { dedupeKey: opts.dedupeKey, status: { in: ['queued', 'running'] } },
      });
      if (active) return { ...active, deduped: true };
      if (attempt >= 1) throw e;
    }
  }
}

/** Atomically claims the next due job. */
export async function claimNext(): Promise<Job | null> {
  const rows = await db.$queryRaw<Job[]>`
    UPDATE jobs SET status = 'running', started_at = now(), heartbeat_at = now(), attempts = attempts + 1
    WHERE id = (
      SELECT id FROM jobs WHERE status = 'queued' AND run_at <= now()
      ORDER BY created_at FOR UPDATE SKIP LOCKED LIMIT 1
    )
    RETURNING id, type, payload, status, attempts, run_at AS "runAt", result, error,
              created_by AS "createdBy", created_at AS "createdAt", started_at AS "startedAt", ended_at AS "endedAt",
              heartbeat_at AS "heartbeatAt", dedupe_key AS "dedupeKey"`;
  return rows[0] ?? null;
}

/** Claims a specific queued job (used to start a job right away; the worker picks it up otherwise). */
export async function claimById(id: string): Promise<Job | null> {
  const rows = await db.$queryRaw<Job[]>`
    UPDATE jobs SET status = 'running', started_at = now(), heartbeat_at = now(), attempts = attempts + 1
    WHERE id = (SELECT id FROM jobs WHERE id = ${id} AND status = 'queued' FOR UPDATE SKIP LOCKED)
    RETURNING id, type, payload, status, attempts, run_at AS "runAt", result, error,
              created_by AS "createdBy", created_at AS "createdAt", started_at AS "startedAt", ended_at AS "endedAt",
              heartbeat_at AS "heartbeatAt", dedupe_key AS "dedupeKey"`;
  return rows[0] ?? null;
}

/**
 * Enqueues a job and starts it in this process without waiting (retries / crashes are handled by the worker).
 * With a `dedupeKey` that already has an active job, that job is returned and nothing new is started.
 */
export async function enqueueAndStart(
  type: string,
  payload: Record<string, unknown>,
  opts: Omit<EnqueueOptions, 'runAt'> = {},
) {
  const job = await enqueue(type, payload, opts);
  if (job.deduped) return job;
  void claimById(job.id)
    .then((j) => (j ? runJob(j) : null))
    .catch(() => {});
  return job;
}

/** Runs one job; failures are retried with exponential back-off up to MAX_ATTEMPTS. */
export async function runJob(job: Job): Promise<'done' | 'failed' | 'retry'> {
  const h = handlers.get(job.type);
  // lease: while this process is alive the job is not "stale", however long it runs
  const beat = setInterval(() => {
    db.job
      .updateMany({ where: { id: job.id, status: 'running' }, data: { heartbeatAt: new Date() } })
      .catch(() => {});
  }, JOB_HEARTBEAT_MS);
  beat.unref?.();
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
    if (!retry) await recordError({ source: 'worker', error: e, path: `job:${job.type}` });
    return retry ? 'retry' : 'failed';
  } finally {
    clearInterval(beat);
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

/** Re-queues a job. Returns false when an equivalent job (same dedupe key) is already queued or running. */
export async function retryJob(id: string) {
  try {
    await db.job.update({
      where: { id },
      data: { status: 'queued', runAt: new Date(), attempts: 0, error: null },
    });
    return true;
  } catch (e) {
    if (isUniqueViolation(e)) return false;
    throw e;
  }
}

/**
 * Jobs left "running" by a crashed / restarted worker (no heartbeat for `staleMs`) are re-queued — or failed for good
 * once they used up MAX_ATTEMPTS, so a job that kills its worker (e.g. out of memory) cannot loop forever.
 * Jobs from before heartbeats existed fall back to `started_at`.
 */
export async function requeueStale(staleMs = JOB_STALE_MS) {
  const cutoff = new Date(Date.now() - staleMs);
  const stale: Prisma.JobWhereInput = {
    status: 'running',
    OR: [{ heartbeatAt: { lt: cutoff } }, { heartbeatAt: null, startedAt: { lt: cutoff } }],
  };
  const failed = await db.job.updateMany({
    where: { ...stale, attempts: { gte: MAX_ATTEMPTS } },
    data: {
      status: 'failed',
      error: 'the worker stopped while running this job too many times',
      endedAt: new Date(),
    },
  });
  const requeued = await db.job.updateMany({
    where: stale,
    data: { status: 'queued', runAt: new Date() },
  });
  return { failed: failed.count, requeued: requeued.count };
}

/** Deletes finished (done) jobs older than `days`; failed jobs stay visible in the admin panel. */
export async function cleanupDoneJobs(days = 30) {
  const { count } = await db.job.deleteMany({
    where: { status: 'done', endedAt: { lt: new Date(Date.now() - days * 86_400_000) } },
  });
  return count;
}

/** Marks this worker process as alive (app_settings row, read by /api/health). */
export async function writeWorkerHeartbeat(info: Record<string, unknown> = {}) {
  const value = { at: new Date().toISOString(), ...info } as Prisma.InputJsonValue;
  await db.appSetting.upsert({
    where: { key: WORKER_HEARTBEAT_KEY },
    update: { value },
    create: { key: WORKER_HEARTBEAT_KEY, value },
  });
}
