import { describe, expect, it } from 'vitest';
import { renderMathToHtml } from '@/components/math/math-text';

describe('renderMathToHtml', () => {
  it('renders inline math and escapes text', () => {
    const html = renderMathToHtml('Solve $x^2=4$ <b>now</b>');
    expect(html).toContain('katex');
    expect(html).toContain('&lt;b&gt;now&lt;/b&gt;');
    expect(html).not.toContain('<b>now');
  });
  it('leaves plain text untouched', () => {
    expect(renderMathToHtml('hello')).toBe('hello');
  });
});
