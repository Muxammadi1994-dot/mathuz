import { describe, expect, it } from 'vitest';
import { checkAnswer, expressionsEquivalent, parseNumber } from '../src';

describe('parseNumber', () => {
  it('parses fractions, decimals and comma decimals', () => {
    expect(parseNumber('3/4')).toBe(0.75);
    expect(parseNumber('-0,5')).toBe(-0.5);
    expect(parseNumber(' 12 ')).toBe(12);
    expect(parseNumber('.25')).toBe(0.25);
    expect(parseNumber('abc')).toBeUndefined();
    expect(parseNumber('1/0')).toBeUndefined();
  });
});

describe('checkAnswer', () => {
  it('numeric with tolerance', () => {
    expect(checkAnswer({ kind: 'numeric', value: 1 / 3, tolerance: 0.001 }, '0.3333').correct).toBe(
      true,
    );
    expect(checkAnswer({ kind: 'numeric', value: 1 / 3, tolerance: 0.001 }, '1/3').correct).toBe(
      true,
    );
    expect(checkAnswer({ kind: 'numeric', value: 5, tolerance: 1e-6 }, '6').correct).toBe(false);
    expect(checkAnswer({ kind: 'numeric', value: 5, tolerance: 1e-6 }, 'five').invalid).toBe(true);
  });
  it('choice is case-insensitive', () => {
    expect(checkAnswer({ kind: 'choice', value: 'B' }, 'b').correct).toBe(true);
    expect(checkAnswer({ kind: 'choice', value: 'B' }, 'C').correct).toBe(false);
  });
  it('expression equivalence', () => {
    expect(expressionsEquivalent('(x+3)(x+5)', 'x^2 + 8x + 15', ['x'])).toBe(true);
    expect(expressionsEquivalent('x^2+8*x+15', 'x^2 + 8x + 16', ['x'])).toBe(false);
    expect(
      checkAnswer({ kind: 'expression', value: '10x + 10', variables: ['x'] }, '10(x+1)').correct,
    ).toBe(true);
    expect(
      checkAnswer({ kind: 'expression', value: 'x - 9', variables: ['x'] }, '\\frac{2x-18}{2}')
        .correct,
    ).toBe(true);
  });
});
