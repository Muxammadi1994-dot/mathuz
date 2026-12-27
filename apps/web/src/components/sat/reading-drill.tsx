'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { MathText } from '@/components/math/math-text';
import { StemWithTerms } from './stem-with-terms';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { TermLite } from '@/lib/sat-help';
import { cn } from '@/lib/utils';

export interface ReadingItem {
  id: string;
  stem: string;
  terms: TermLite[];
  options: { text: string; right: boolean }[];
  why: string;
}

/** "What does the question ask for?": words become tappable only after the first answer. */
export function ReadingDrill({ items }: { items: ReadingItem[] }) {
  const t = useTranslations('sat.read');
  const router = useRouter();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const q = items[i];
  if (!q)
    return (
      <Card className="space-y-3" data-testid="read-finish">
        <p className="text-lg font-semibold">{t('finish', { n: score, total: items.length })}</p>
        <Button onClick={() => router.push(`/sat/reading?s=${Date.now()}`)}>{t('again')}</Button>
      </Card>
    );
  const solved = picked.some((k) => q.options[k]!.right);
  const pick = (k: number) => {
    if (solved || picked.includes(k)) return;
    if (q.options[k]!.right && picked.length === 0) setScore((s) => s + 1);
    setPicked([...picked, k]);
  };
  return (
    <Card className="space-y-4" data-testid="read-card">
      <p className="text-sm text-muted-foreground tabular-nums">
        {t('count', { n: i + 1, total: items.length })}
      </p>
      <StemWithTerms
        key={q.id}
        text={q.stem}
        terms={picked.length > 0 ? q.terms : []}
        className="text-base sm:text-lg"
      />
      <div className="grid gap-2">
        {q.options.map((o, k) => (
          <button
            key={k}
            type="button"
            onClick={() => pick(k)}
            disabled={solved || picked.includes(k)}
            data-testid={`read-option-${k}`}
            data-right={solved ? o.right : undefined}
            className={cn(
              'cursor-pointer rounded-lg border border-border px-3 py-2 text-left disabled:cursor-default',
              !picked.includes(k) && !solved && 'hover:bg-muted',
              picked.includes(k) &&
                (o.right ? 'border-success bg-success/10' : 'border-danger bg-danger/10'),
            )}
          >
            <MathText text={o.text} />
          </button>
        ))}
      </div>
      <div aria-live="polite" className="space-y-2">
        {picked.length > 0 && (
          <p className={cn('font-medium', solved ? 'text-success' : 'text-danger')}>
            {solved ? t('right') : t('wrong')}
          </p>
        )}
        {solved && <MathText as="p" text={q.why} className="rounded-lg bg-accent p-3 text-sm" />}
      </div>
      {solved && (
        <Button
          onClick={() => {
            setPicked([]);
            setI(i + 1);
          }}
          data-testid="read-next"
        >
          {t('next')}
        </Button>
      )}
    </Card>
  );
}
