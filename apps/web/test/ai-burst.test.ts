import { expect, it, vi } from 'vitest';

let ip = '1.1.1.1';
vi.mock('next/headers', () => ({ headers: async () => new Headers({ 'x-forwarded-for': ip }) }));
vi.mock('../src/lib/settings', () => ({ monthlyBudgetUsd: async () => 100 }));
vi.mock('../src/lib/db', () => ({
  db: {
    aiUsage: { aggregate: async () => ({ _sum: { costUsd: 0 } }), count: async () => 0 },
    subscription: {
      findUnique: async () => ({ tier: 'pro', validUntil: new Date(Date.now() + 1e9) }),
    },
    profile: { findUnique: async () => ({ role: 'student' }) },
  },
}));
import { assertWithinLimit } from '../src/lib/ai/usage';

it('live AI: at most 12 a minute per person and 600 an hour per address', async () => {
  for (let i = 0; i < 12; i++) await assertWithinLimit('u1');
  await expect(assertWithinLimit('u1')).rejects.toMatchObject({ reason: 'busy' });
  for (let i = 0; i < 588; i++) await assertWithinLimit(`class-${i}`);
  await expect(assertWithinLimit('one-more')).rejects.toMatchObject({ reason: 'busy' });
  ip = '2.2.2.2';
  await assertWithinLimit('one-more');
});
