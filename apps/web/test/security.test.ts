import { afterEach, describe, expect, it, vi } from 'vitest';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { effectiveTier } from '../src/lib/plans';

const ENV = { ...process.env };
afterEach(() => {
  process.env = { ...ENV };
  vi.resetModules();
});

describe('plans and payments', () => {
  it('an expired paid tier counts as free', () => {
    const now = new Date('2026-11-04T10:00:00Z');
    expect(effectiveTier(null, now)).toBe('free');
    expect(effectiveTier({ tier: 'pro', validUntil: new Date('2026-11-05') }, now)).toBe('pro');
    expect(effectiveTier({ tier: 'pro', validUntil: new Date('2026-11-01') }, now)).toBe('free');
    expect(effectiveTier({ tier: 'plus', validUntil: null }, now)).toBe('plus');
  });

  it('the instant payment stub never runs in production unless explicitly allowed', async () => {
    Object.assign(process.env, { NODE_ENV: 'production', PAYMENT_PROVIDER: 'stub' });
    delete process.env.ALLOW_STUB_PAYMENTS;
    let m = await import('../src/lib/payments');
    (await import('../src/lib/env')).resetEnvCache();
    expect(m.paymentMode()).toBe('manual');
    process.env.ALLOW_STUB_PAYMENTS = 'true';
    vi.resetModules();
    m = await import('../src/lib/payments');
    expect(m.paymentMode()).toBe('instant');
    Object.assign(process.env, { NODE_ENV: 'test' });
    delete process.env.ALLOW_STUB_PAYMENTS;
    vi.resetModules();
    m = await import('../src/lib/payments');
    expect(m.paymentMode()).toBe('instant');
  });
});

describe('session secret', () => {
  const file = join(process.cwd(), '.data', 'auth-secret');
  it('production never signs with a missing or default secret', async () => {
    const had = existsSync(file) ? readFileSync(file, 'utf8') : null;
    try {
      rmSync(file, { force: true });
      Object.assign(process.env, { NODE_ENV: 'production' });
      delete process.env.AUTH_SECRET;
      const { authSecret, DEFAULT_SECRET } = await import('../src/lib/auth/secret');
      const s = authSecret();
      expect(s).not.toBe(DEFAULT_SECRET);
      expect(s.length).toBeGreaterThanOrEqual(32);
      expect(readFileSync(file, 'utf8')).toBe(s);
    } finally {
      rmSync(file, { force: true });
      if (had) writeFileSync(file, had);
    }
  });

  it('a strong configured secret is used as is', async () => {
    Object.assign(process.env, { NODE_ENV: 'production', AUTH_SECRET: 'x'.repeat(40) });
    const { authSecret } = await import('../src/lib/auth/secret');
    expect(authSecret()).toBe('x'.repeat(40));
  });
});
