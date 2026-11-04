import { describe, expect, it } from 'vitest';
import { mapLimit } from '@/lib/concurrency';
import { verifyResponses } from '@/lib/verifier';
import { localizeGenerated } from '@/lib/services/ai-questions';

describe('bounded-concurrency grading', () => {
  it('mapLimit keeps the order and never exceeds the limit', async () => {
    let inFlight = 0;
    let peak = 0;
    const out = await mapLimit([5, 1, 4, 2, 3, 0, 6, 7], 3, async (n) => {
      inFlight++;
      peak = Math.max(peak, inFlight);
      await new Promise((r) => setTimeout(r, n));
      inFlight--;
      return n * 10;
    });
    expect(out).toEqual([50, 10, 40, 20, 30, 0, 60, 70]);
    expect(peak).toBe(3);
  });

  it('verifyResponses grades in input order; empty answers are wrong', async () => {
    const res = await verifyResponses([
      { check: { kind: 'numeric', value: 2.5, tolerance: 1e-6 }, response: '2,5' },
      { check: { kind: 'numeric', value: 3, tolerance: 1e-6 }, response: '' },
      { check: { kind: 'choice', value: 'B' }, response: 'B' },
      { check: { kind: 'choice', value: 'B' }, response: 'C' },
    ]);
    expect(res).toEqual([true, false, true, false]);
  });
});

describe('AI-written questions use the bank notation', () => {
  it('localizes uz / ru texts and choices, keeps English and the answer', () => {
    const l = localizeGenerated({
      type: 'multiple_choice',
      difficulty: 2,
      stem: {
        uz: 'Hisoblang $\\tan x = 0.5$',
        ru: 'Найдите $\\gcd(12, 18)$',
        en: 'Find $\\tan x = 0.5$',
      },
      choices: [
        { id: 'A', text: '$1.5$' },
        { id: 'B', text: '$3$' },
      ],
      answer: 'A',
      verify: '1.5',
      solutionSteps: { uz: ['$2.5 + 1$'], ru: ['$2.5$'], en: ['$2.5$'] },
      hints: [
        { uz: 'gcd', ru: 'gcd', en: 'gcd' },
        { uz: 'a', ru: 'a', en: 'a' },
        { uz: 'b', ru: 'b', en: 'b' },
      ],
    });
    expect(l.stem).toEqual({
      uz: 'Hisoblang $\\operatorname{tg} x = 0{,}5$',
      ru: 'Найдите $\\text{НОД}(12; 18)$',
      en: 'Find $\\tan x = 0.5$',
    });
    expect(l.choices).toEqual([
      { id: 'A', text: { uz: '$1{,}5$', ru: '$1{,}5$', en: '$1.5$' } },
      { id: 'B', text: '$3$' },
    ]);
    expect(l.solutionSteps).toEqual({ uz: ['$2{,}5 + 1$'], ru: ['$2{,}5$'], en: ['$2.5$'] });
    expect(l.hints[0]).toEqual({ uz: 'EKUB', ru: 'НОД', en: 'gcd' });
  });
});
