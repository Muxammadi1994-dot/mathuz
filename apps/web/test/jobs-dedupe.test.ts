import { beforeEach, describe, expect, it, vi } from 'vitest';

const { db } = vi.hoisted(() => ({
  db: {
    job: { create: vi.fn(), findFirst: vi.fn(), update: vi.fn() },
    $queryRaw: vi.fn(),
    $transaction: vi.fn(),
  },
}));
vi.mock('@/lib/db', () => ({ db }));

import { enqueue, enqueueAndStart, retryJob } from '@/lib/jobs/queue';
import { singleFlight } from '@/lib/single-flight';

const uniqueViolation = () =>
  Object.assign(new Error('Unique constraint failed'), { code: 'P2002' });
const job = (id: string, status = 'queued') => ({ id, type: 'lesson.write', status, attempts: 0 });

beforeEach(() => vi.clearAllMocks());

describe('job dedupe key', () => {
  it('creates the job when no active job has the key', async () => {
    db.job.create.mockResolvedValueOnce(job('j1'));
    const j = await enqueue('lesson.write', { a: 1 }, { dedupeKey: 'k' });
    expect(j.id).toBe('j1');
    expect(j.deduped).toBeUndefined();
    expect(db.job.create.mock.calls[0]![0].data.dedupeKey).toBe('k');
  });

  it('returns the active job instead of a second one (unique violation = ON CONFLICT DO NOTHING)', async () => {
    db.job.create.mockRejectedValueOnce(uniqueViolation());
    db.job.findFirst.mockResolvedValueOnce(job('active', 'running'));
    const j = await enqueue('lesson.write', {}, { dedupeKey: 'k' });
    expect(j).toMatchObject({ id: 'active', deduped: true });
    expect(db.job.findFirst.mock.calls[0]![0].where).toEqual({
      dedupeKey: 'k',
      status: { in: ['queued', 'running'] },
    });
  });

  it('retries the insert when the conflicting job finished in between', async () => {
    db.job.create.mockRejectedValueOnce(uniqueViolation()).mockResolvedValueOnce(job('j2'));
    db.job.findFirst.mockResolvedValueOnce(null);
    expect((await enqueue('lesson.write', {}, { dedupeKey: 'k' })).id).toBe('j2');
  });

  it('does not start a deduplicated job again', async () => {
    db.job.create.mockRejectedValueOnce(uniqueViolation());
    db.job.findFirst.mockResolvedValueOnce(job('active', 'running'));
    await enqueueAndStart('lesson.write', {}, { dedupeKey: 'k' });
    expect(db.$queryRaw).not.toHaveBeenCalled(); // no claimById
  });

  it('other errors and keyless jobs are unchanged', async () => {
    db.job.create.mockRejectedValueOnce(new Error('db down'));
    await expect(enqueue('t', {}, { dedupeKey: 'k' })).rejects.toThrow('db down');
    db.job.create.mockRejectedValueOnce(uniqueViolation());
    await expect(enqueue('t', {})).rejects.toThrow('Unique');
  });

  it('retrying a failed job is skipped when an equivalent one is active', async () => {
    db.job.update.mockRejectedValueOnce(uniqueViolation());
    expect(await retryJob('x')).toBe(false);
    db.job.update.mockResolvedValueOnce(job('x'));
    expect(await retryJob('x')).toBe(true);
  });
});

describe('singleFlight (advisory lock)', () => {
  it('produces once for concurrent callers; the others wait for the stored result', async () => {
    let held = false;
    let stored: string | null = null;
    db.$transaction.mockImplementation(async (fn: (tx: unknown) => Promise<unknown>) => {
      let mine = false;
      const tx = {
        $queryRaw: async () => {
          mine = !held;
          held = true;
          return [{ locked: mine }];
        },
      };
      try {
        return await fn(tx);
      } finally {
        if (mine) held = false;
      }
    });
    const produce = vi.fn(async () => {
      await new Promise((r) => setTimeout(r, 30));
      stored = 'lesson';
      return 'fresh';
    });
    const lookup = async () => stored;
    const results = await Promise.all(
      [1, 2, 3].map(() => singleFlight('k', lookup, produce, { pollMs: 5 })),
    );
    expect(produce).toHaveBeenCalledTimes(1);
    expect(results.sort()).toEqual(['fresh', 'lesson', 'lesson']);
  });

  it('takes over when the leader failed', async () => {
    let calls = 0;
    db.$transaction.mockImplementation(async (fn: (tx: unknown) => Promise<unknown>) =>
      fn({ $queryRaw: async () => [{ locked: calls++ > 0 }] }),
    );
    const v = await singleFlight(
      'k',
      async () => null,
      async () => 'mine',
      { pollMs: 1 },
    );
    expect(v).toBe('mine');
  });
});
