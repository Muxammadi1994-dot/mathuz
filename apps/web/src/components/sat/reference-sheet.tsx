'use client';

import { useTranslations } from 'next-intl';
import { MathText } from '@/components/math/math-text';

/** The formulas a test-taker always has at hand; short, in English, as on the test screen. */
const ROWS: [string, string][] = [
  ['Circle', '$A = \\pi r^2$, $C = 2\\pi r$'],
  ['Rectangle', '$A = \\ell w$'],
  ['Triangle', '$A = \\frac{1}{2}bh$'],
  ['Right triangle', '$c^2 = a^2 + b^2$'],
  ['30°-60°-90° triangle', 'sides $x$, $x\\sqrt{3}$, $2x$'],
  ['45°-45°-90° triangle', 'sides $s$, $s$, $s\\sqrt{2}$'],
  ['Rectangular prism', '$V = \\ell w h$'],
  ['Cylinder', '$V = \\pi r^2 h$'],
  ['Sphere', '$V = \\frac{4}{3}\\pi r^3$'],
  ['Cone', '$V = \\frac{1}{3}\\pi r^2 h$'],
  ['Pyramid', '$V = \\frac{1}{3}\\ell w h$'],
  ['Angles', 'circle: $360^\\circ = 2\\pi$ radians; triangle: $180^\\circ$'],
];

export function ReferenceSheet() {
  const t = useTranslations('sat');
  return (
    <details className="rounded-xl border border-border bg-card p-3" data-testid="reference-sheet">
      <summary className="cursor-pointer text-sm font-medium">{t('reference')}</summary>
      <dl lang="en" className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
        {ROWS.map(([name, f]) => (
          <div key={name} className="flex flex-wrap items-baseline justify-between gap-x-3">
            <dt className="text-muted-foreground">{name}</dt>
            <dd>
              <MathText text={f} />
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
