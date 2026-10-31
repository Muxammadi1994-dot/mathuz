import { describe, expect, it } from 'vitest';
import { latexToSpeech, toSpeech } from '@/lib/voice/math-speech';

describe('formula reading', () => {
  it('reads x^2 per SPEC in all languages', () => {
    expect(latexToSpeech('x^2', 'uz')).toBe('iks kvadrat');
    expect(latexToSpeech('x^2', 'ru')).toBe('икс в квадрате');
    expect(latexToSpeech('x^2', 'en')).toBe('x squared');
  });
  it('reads cubes and general powers', () => {
    expect(latexToSpeech('y^3', 'ru')).toBe('игрек в кубе');
    expect(latexToSpeech('2^{10}', 'en')).toBe('2 to the power of 10');
    expect(latexToSpeech('x^n', 'uz')).toBe('iks ning en-darajasi');
  });
  it('reads equations with operators', () => {
    expect(latexToSpeech('3x + 5 = 20', 'en')).toBe('3 x plus 5 equals 20');
    expect(latexToSpeech('2x - 1 \\le 7', 'ru')).toBe('2 икс минус 1 меньше или равно 7');
    expect(latexToSpeech('a \\ne b', 'uz')).toBe('a teng emas be');
  });
  it('reads fractions idiomatically', () => {
    expect(latexToSpeech('\\frac{3}{4}', 'uz')).toBe('4 dan 3');
    expect(latexToSpeech('\\frac{3}{4}', 'ru')).toBe('3 делить на 4');
    expect(latexToSpeech('\\frac{x+1}{2}', 'en')).toBe('x plus 1 over 2');
  });
  it('reads roots, pi, degrees and percents', () => {
    expect(latexToSpeech('\\sqrt{16}', 'en')).toBe('the square root of 16');
    expect(latexToSpeech('\\sqrt{x}', 'ru')).toBe('корень из икс');
    expect(latexToSpeech('2\\pi r', 'en')).toBe('2 pi r');
    expect(latexToSpeech('30^\\circ', 'uz')).toBe('30 gradus');
    expect(latexToSpeech('25\\%', 'ru')).toBe('25 процентов');
  });
  it('uses the locale decimal separator', () => {
    expect(latexToSpeech('1.5', 'ru')).toBe('1,5');
    expect(latexToSpeech('1.5', 'en')).toBe('1.5');
  });
  it('mixes prose and formulas, and skips tables', () => {
    expect(toSpeech("Agar $x^2 = 9$ bo'lsa, $x$ ni toping.", 'uz')).toBe(
      "Agar iks kvadrat teng 9 bo'lsa, iks ni toping.",
    );
    expect(toSpeech('Data: $\\begin{array}{c|c} 1 & 2 \\end{array}$', 'en')).toBe('Data: table');
  });
  it('never throws on odd input', () => {
    for (const s of ['$', '$$', '\\frac{', 'x^', '\\unknown{a}', '{{{'])
      expect(() => toSpeech(s, 'en')).not.toThrow();
  });
});
