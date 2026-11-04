import { describe, expect, it } from 'vitest';
import { MAX_TEX_LENGTH, sanitizeSvg, texToSvg } from '@/lib/formula-svg';

const ACTIVE = /javascript:|\shref=|xlink:href|\son[a-z]+=|<script|<a[\s>]|foreignObject/i;

/** Renders, or returns '' when MathJax rejects the input (either outcome is safe). */
function render(tex: string): string {
  try {
    return texToSvg(tex);
  } catch {
    return '';
  }
}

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
  it('still renders common formulas', () => {
    for (const tex of [
      '\\sqrt{x^2+1} \\le \\sum_{i=1}^{n} i',
      '\\begin{cases} x+y=1 \\\\ x-y=3 \\end{cases}',
      '\\int_0^1 \\sin(\\pi x)\\,dx = \\frac{2}{\\pi}',
      '\\text{yuza } S = \\pi r^2',
      '\\color{red}{x} + \\vec{v} \\cdot \\overline{AB}',
      '\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}',
      '\\angle ABC = 90^\\circ',
    ]) {
      const svg = texToSvg(tex, '#e6e8ee');
      expect(svg).toContain('<path');
      expect(svg).not.toMatch(ACTIVE);
    }
  });
  it('never emits javascript: links or active attributes', () => {
    for (const tex of [
      '\\href{javascript:alert(1)}{x}',
      '\\href{https://evil.example}{x}',
      '\\mmlToken{mi}[href="javascript:alert(1)"]{x}',
      '\\class{x" onload="alert(1)}{x}',
      '\\style{background:url(javascript:alert(1))}{x}',
      '\\cssId{a}{x}',
      '\\data{onload=alert(1)}{x}',
      '\\text{\\href{javascript:alert(1)}{x}}',
      '\\unicode{x3C}script\\unicode{x3E}',
      '\\newcommand{\\a}{\\href{javascript:alert(1)}{x}}\\a',
    ]) {
      const svg = render(tex);
      expect(svg, tex).not.toMatch(ACTIVE);
    }
  });
  it('ignores a non-hex colour', () => {
    const svg = texToSvg('x', '"><script>alert(1)</script>');
    expect(svg).not.toMatch(ACTIVE);
    expect(svg).toContain('#1e1e1e');
  });
  it('rejects overly long input', () => {
    expect(() => texToSvg('x+'.repeat(MAX_TEX_LENGTH))).toThrow();
  });
  it('sanitizeSvg strips links and handlers', () => {
    const out = sanitizeSvg(
      '<svg onload="alert(1)"><a href="javascript:x" xlink:href=\'javascript:y\'><path d="M0"/></a><script>alert(1)</script></svg>',
    );
    expect(out).toBe('<svg><path d="M0"/></svg>');
  });
});

describe('GET /api/formula', () => {
  it('serves a locked-down svg and validates input', async () => {
    const { NextRequest } = await import('next/server');
    const { GET } = await import('@/app/api/formula/route');
    const req = (q: string, ip = '203.0.113.7') =>
      new NextRequest(`http://localhost/api/formula?${q}`, { headers: { 'x-forwarded-for': ip } });

    const ok = GET(
      req(`tex=${encodeURIComponent('\\href{javascript:alert(1)}{x}')}&color=%23e6e8ee`),
    );
    expect(ok.status).toBe(200);
    expect(ok.headers.get('content-type')).toBe('image/svg+xml');
    expect(ok.headers.get('content-security-policy')).toBe(
      "default-src 'none'; style-src 'unsafe-inline'",
    );
    expect(ok.headers.get('x-content-type-options')).toBe('nosniff');
    expect(await ok.text()).not.toMatch(ACTIVE);

    expect(GET(req(`tex=${'x'.repeat(MAX_TEX_LENGTH + 1)}`)).status).toBe(400);
    expect(GET(req('tex=')).status).toBe(400);

    let last = 200;
    for (let i = 0; i < 130; i++) last = GET(req('tex=x', '198.51.100.9')).status;
    expect(last).toBe(429);
  });
});
