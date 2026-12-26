import { beforeEach, describe, expect, it, vi } from 'vitest';

const upsert = vi.fn();
vi.mock('../src/lib/db', () => ({ db: { errorEvent: { upsert: (a: unknown) => upsert(a) } } }));
import { cleanPath, cleanStack, fingerprint, isNoise } from '../src/lib/error-text';
import { recordError } from '../src/lib/errors';
import { POST } from '../src/app/api/errors/route';

beforeEach(() => {
  upsert.mockReset();
});

describe('error tracking', () => {
  it('keeps no personal data: no query, ids, contacts', () => {
    expect(cleanPath('/uz/reset/9f8e7d6c5b4a39281706f5e4d3c2b1a0?x=1#y')).toBe('/uz/reset/…');
    expect(cleanPath('/uz/exam/run/cmy4vrg7p000o7dimer5xynr2')).toBe('/uz/exam/run/…');
    expect(cleanStack('Error: a@b.uz\n at f (https://x.uz/a.js?token=1:2:3)')).not.toMatch(
      /a@b|token/,
    );
  });
  it('the same fault with other numbers and ids is one row; another page or React error is not', () => {
    const f = (m: string, p = '/uz/map') => fingerprint('client', m, p);
    expect(f('Row 12 of "abc" failed')).toBe(f('Row 7 of "x" failed', '/ru/map'));
    expect(f('boom')).not.toBe(f('boom', '/uz/path'));
    expect(f('Minified React error #418; visit')).not.toBe(f('Minified React error #425; visit'));
  });
  it('ignores lost connections and extensions in browsers, but not a dead database on the server', () => {
    expect(isNoise('client', 'TypeError: Failed to fetch')).toBe(true);
    expect(isNoise('client', 'x is undefined', 'at chrome-extension://abc/a.js')).toBe(true);
    expect(isNoise('client', 'Cannot read properties of undefined')).toBe(false);
    expect(isNoise('server', 'connect ECONNREFUSED 127.0.0.1:5432')).toBe(false);
    expect(isNoise('server', 'NEXT_REDIRECT')).toBe(true);
  });
  it('never throws, even when the database is down', async () => {
    upsert.mockRejectedValue(new Error('db down'));
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    await expect(recordError({ source: 'server', error: new Error('x') })).resolves.toBeUndefined();
    expect(log).toHaveBeenCalled();
    log.mockRestore();
  });
});

describe('POST /api/errors', () => {
  const send = (body: string, origin = 'https://onlinemath.uz') =>
    POST(
      new Request('https://onlinemath.uz/api/errors', {
        method: 'POST',
        body,
        headers: { origin, host: 'onlinemath.uz', 'x-forwarded-for': '5.5.5.5' },
      }) as never,
    );
  it('stores an error from our own pages only', async () => {
    const ok = JSON.stringify({ message: 'boom', stack: 's', path: '/uz' });
    expect((await send(ok)).status).toBe(204);
    expect(upsert).toHaveBeenCalledTimes(1);
    await send(ok, 'https://evil.example');
    await send('not json');
    await send(JSON.stringify({ message: 'x'.repeat(9000) }));
    expect(upsert).toHaveBeenCalledTimes(1);
  });
  it('one address cannot flood it', async () => {
    for (let i = 0; i < 60; i++) await send(JSON.stringify({ message: `m${i}` }));
    expect(upsert.mock.calls.length).toBeLessThanOrEqual(30);
  });
});
