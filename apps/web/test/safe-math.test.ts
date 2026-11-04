import { describe, expect, it } from 'vitest';
import { checkPlot, compilePlot } from '@/lib/safe-math';

describe('restricted plot expressions', () => {
  it('plots ordinary functions in x', () => {
    expect(compilePlot('y = x**2 + 1')(2)).toBe(5);
    expect(compilePlot('sin(pi * x)')(0.5)).toBeCloseTo(1);
    expect(compilePlot('1/x')(0)).toBeUndefined();
    expect(compilePlot('sqrt(x)')(-1)).toBeUndefined();
  });
  it('rejects code that could reach mathjs internals or allocate huge values', () => {
    for (const bad of [
      'import({}, {})',
      'evaluate("1+1")',
      'parse("x")',
      'f(x) = x',
      'a = 1',
      'zeros(1000, 1000)',
      'range(1, 1e9)',
      '[1,2,3]',
      '"x"',
      'x'.repeat(400),
    ])
      expect(() => checkPlot(bad), bad).toThrow();
    expect(() => compilePlot('import({}, {})')).toThrow();
  });
  it('accepts valid AI expressions in the lesson check', () => {
    expect(() => checkPlot('y = 2x + 1')).not.toThrow();
    expect(() => checkPlot('sin(')).toThrow();
  });
});
