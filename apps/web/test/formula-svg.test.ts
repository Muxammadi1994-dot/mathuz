import { describe, expect, it } from 'vitest';
import { texToSvg } from '@/lib/formula-svg';

describe('texToSvg', () => {
  it('produces a standalone svg', () => {
    const svg = texToSvg('\\frac{a}{b} + x^2');
    expect(svg.match(/xmlns=/g)).toHaveLength(1);
    expect(svg).not.toContain('style=');
    expect(svg).toMatch(/width="\d+"/);
    expect(svg).toContain('<path');
  });
  it('rejects invalid tex', () => {
    expect(() => texToSvg('\\frac{')).toThrow();
  });
});
