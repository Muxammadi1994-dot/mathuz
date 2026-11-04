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

describe('restricted mathjs', () => {
  const numeric = (response: string) =>
    checkAnswer({ kind: 'numeric', value: 4, tolerance: 1e-6 }, response);
  const expression = (response: string) =>
    checkAnswer({ kind: 'expression', value: 'x^2', variables: ['x'] }, response);

  it('still evaluates simple expressions', () => {
    expect(numeric('sqrt(16)').correct).toBe(true);
    expect(numeric('2*2').correct).toBe(true);
    expect(numeric('2^2').correct).toBe(true);
    expect(expression('x*x').correct).toBe(true);
    expect(expression('y = x^2').correct).toBe(true);
  });

  it('blocks functions that parse, evaluate or reconfigure', () => {
    for (const r of [
      'import(1)',
      'evaluate(4)',
      'parse(4)',
      'compile(4)',
      'simplify(4)',
      'derivative(x^3, x)',
      'createUnit(4)',
      'resolve(4)',
      'chain(4)',
      'f(x) = 4',
      // would evaluate to 4 on an unrestricted instance
      'sum(ones(4))',
      'sum(range(0, 5)) - 11',
      'sum(identity(4))',
    ]) {
      expect(numeric(r), r).toEqual({ correct: false, invalid: true });
    }
  });

  it('rejects disallowed characters, oversized input and memory bombs quickly', () => {
    const t0 = Date.now();
    for (const r of [
      'import({}, {override: true})',
      '"4"',
      "'4'",
      '[4][1]',
      '1:1e9',
      'zeros(100000, 100000)',
      'ones(1e8)',
      'range(1, 1e9)',
      'matrixFromFunction(1e9, 1)',
      '4' + '+0'.repeat(200),
      'x; 4',
    ]) {
      expect(numeric(r), r).toEqual({ correct: false, invalid: true });
    }
    expect(numeric('9^9^9^9').invalid).toBe(true);
    expect(Date.now() - t0).toBeLessThan(2000);
  });
});
