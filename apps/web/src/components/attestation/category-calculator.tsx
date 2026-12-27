'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Card, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { CATEGORIES, answersNeeded, categoryFor } from '@/lib/attestation-score';

/** Goal category → right answers needed; the slider shows what a number of right answers gives. */
export function CategoryCalculator({ forecast }: { forecast: number }) {
  const t = useTranslations('attestation');
  const [right, setRight] = useState(Math.min(50, Math.round(forecast / 2)));
  const slider = useRef<HTMLInputElement>(null);
  // moved before the page was hydrated (slow connection), or restored by the browser on "back"
  useEffect(() => {
    if (slider.current) setRight(Number(slider.current.value));
  }, []);
  const score = right * 2;
  const now = categoryFor(score);
  const next = CATEGORIES.find((c) => c.min > score);
  return (
    <Card className="space-y-4" data-testid="att-calculator">
      <CardTitle>{t('calc.title')}</CardTitle>
      <label className="block space-y-2 text-sm">
        <span>{t('calc.right', { n: right })}</span>
        <input
          ref={slider}
          type="range"
          min={0}
          max={50}
          value={right}
          onChange={(e) => setRight(Number(e.target.value))}
          className="w-full accent-primary"
          data-testid="att-slider"
        />
      </label>
      <p className="text-lg font-semibold" data-testid="att-category">
        {t('calc.score', { n: score })} · {now ? t(`category.${now}`) : t('category.none')}
      </p>
      <ul className="grid gap-2 sm:grid-cols-3">
        {CATEGORIES.map((c) => (
          <li
            key={c.id}
            className={cn(
              'rounded-lg border p-3 text-sm',
              now === c.id ? 'border-primary bg-accent' : 'border-border',
            )}
          >
            <button
              type="button"
              className="w-full text-left"
              onClick={() => setRight(answersNeeded(c.min))}
            >
              <span className="block font-medium">{t(`category.${c.id}`)}</span>
              <span className="text-muted-foreground">
                {t('calc.need', { score: c.min, n: answersNeeded(c.min) })}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {next && (
        <p className="text-sm text-muted-foreground">
          {t('calc.next', {
            n: answersNeeded(next.min) - right,
            category: t(`category.${next.id}`),
          })}
        </p>
      )}
      <p className="text-xs text-muted-foreground">{t('calc.note')}</p>
    </Card>
  );
}
