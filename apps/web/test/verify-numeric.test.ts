import { afterEach, describe, expect, it, vi } from 'vitest';

describe('lesson math facts', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetModules();
    delete process.env.VERIFIER_URL;
  });

  it('turns SymPy mismatches into repair notes and ignores what cannot be checked', async () => {
    process.env.VERIFIER_URL = 'http://verifier.test';
    const fetchMock = vi.fn(async (_url: string, init: { body: string }) => {
      const { verify, expected } = JSON.parse(init.body) as { verify: string; expected: string };
      if (verify === 'bad(') return new Response('no', { status: 422 });
      // the "verifier": 3*4 = 12
      return Response.json({ match: verify === '3*4' && expected === '12' });
    });
    vi.stubGlobal('fetch', fetchMock);
    const { rejectedFacts } = await import('../src/lib/verify-numeric');
    const notes = await rejectedFacts([
      { what: 'Example 1 answer', value: '12', verify: '3*4' },
      { what: 'Example 2 answer', value: '13', verify: '3*4' },
      { what: 'unparsable', value: '1', verify: 'bad(' },
      { what: 'no number', value: '', verify: '3*4' },
    ]);
    expect(notes).toHaveLength(1);
    expect(notes[0]).toContain('Example 2 answer');
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it('without a verifier nothing is rejected', async () => {
    const { rejectedFacts } = await import('../src/lib/verify-numeric');
    expect(await rejectedFacts([{ what: 'x', value: '1', verify: '2' }])).toEqual([]);
  });
});
