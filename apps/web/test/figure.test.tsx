import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { figureSchema, type Figure as Data } from '@mathuz/content/figure';
import { Figure } from '@/components/math/figure';
import { QuestionStem } from '@/components/math/question-stem';

const alt = { uz: 'uz', ru: 'ru', en: 'en' };
export const SAMPLE: Data = {
  alt,
  items: [
    { t: 'poly', p: [[0, 0], [6, 0], [2, 4]], shade: true }, // prettier-ignore
    { t: 'seg', a: [2, 0], b: [2, 4], dash: true },
    { t: 'right', v: [2, 0], a: [6, 0], b: [2, 4] },
    { t: 'angle', v: [0, 0], a: [6, 0], b: [2, 4], s: '60°' },
    { t: 'angle', v: [6, 0], a: [0, 0], b: [2, 4], n: 2, s: '45°' },
    { t: 'tick', a: [0, 0], b: [2, 4], n: 2 },
    { t: 'circle', c: [2, 1.2], r: 1.2 },
    { t: 'text', at: [0, 0], s: 'A', pos: 'sw' },
    { t: 'text', at: [6, 0], s: 'B', pos: 'se' },
    { t: 'text', at: [2, 4], s: 'C', pos: 'n' },
    { t: 'dot', at: [4, 2], open: true },
  ],
};
const AXES: Data = {
  alt,
  items: [
    { t: 'axes', x: [-3, 4], y: [-2, 5], grid: 1, num: 1 },
    { t: 'curve', p: Array.from({ length: 41 }, (_, i) => [-2 + i / 10, (-2 + i / 10) ** 2]) },
    { t: 'arc', c: [1, 3], rx: 2, ry: 0.5, from: 0, to: 180, dash: true },
    { t: 'arc', c: [1, 3], rx: 2, ry: 0.5, from: 180, to: 360 },
  ],
};

describe('question figures', () => {
  it('draw every kind of item without broken numbers', () => {
    for (const f of [SAMPLE, AXES]) {
      expect(figureSchema.safeParse(f).success).toBe(true);
      const html = renderToStaticMarkup(<Figure figure={f} locale="ru" />);
      expect(html).not.toMatch(/NaN|Infinity|undefined/);
      expect(html).toContain('aria-label="ru"');
    }
  });
  it('keep a circle inside the picture and round', () => {
    const html = renderToStaticMarkup(
      <Figure figure={{ alt, items: [{ t: 'circle', c: [0, 0], r: 5 }] }} locale="uz" />,
    );
    const [, w, h] = /viewBox="0 0 (\d+) (\d+)"/.exec(html)!;
    expect(w).toBe(h);
  });
  it('a stem shows its text and, only when there is one, the figure', () => {
    expect(renderToStaticMarkup(<QuestionStem text="a" locale="uz" />)).not.toContain('<svg');
    expect(renderToStaticMarkup(<QuestionStem text="a" figure={SAMPLE} locale="uz" />)).toContain(
      '<svg',
    );
  });
});
