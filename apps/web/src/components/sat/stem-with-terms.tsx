'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { Figure as FigureData } from '@mathuz/content/figure';
import { Figure } from '@/components/math/figure';
import { renderMathToHtml } from '@/components/math/math-text';
import type { TermLite } from '@/lib/sat-help';
import { cn } from '@/lib/utils';

/** An English SAT stem: words of the lexicon are tappable and show their meaning under the text. */
export function StemWithTerms({
  text,
  terms,
  figure,
  className,
}: {
  text: string;
  terms: TermLite[];
  figure?: FigureData;
  className?: string;
}) {
  const t = useTranslations('sat');
  const [open, setOpen] = useState<number | null>(null);
  const parts = useMemo(() => {
    const out: { key: number; html?: string; term?: number; word?: string }[] = [];
    let at = 0;
    terms.forEach((h, i) => {
      if (h.start > at) out.push({ key: at, html: renderMathToHtml(text.slice(at, h.start)) });
      out.push({ key: h.start, term: i, word: text.slice(h.start, h.end) });
      at = h.end;
    });
    if (at < text.length) out.push({ key: at, html: renderMathToHtml(text.slice(at)) });
    return out;
  }, [text, terms]);
  const current = open === null ? null : terms[open];
  return (
    <>
      <div
        lang="en"
        className={cn('leading-relaxed whitespace-pre-line', className)}
        data-testid="question-stem"
      >
        {parts.map((p) =>
          p.html !== undefined ? (
            <span key={p.key} dangerouslySetInnerHTML={{ __html: p.html }} />
          ) : (
            <button
              key={p.key}
              type="button"
              aria-expanded={open === p.term}
              data-testid="sat-term"
              onClick={() => setOpen(open === p.term ? null : p.term!)}
              className={cn(
                'inline cursor-pointer rounded-sm text-left underline decoration-primary decoration-dotted decoration-2 underline-offset-4',
                open === p.term && 'bg-accent text-primary',
              )}
            >
              {p.word}
            </button>
          ),
        )}
      </div>
      <div aria-live="polite">
        {current && (
          <p className="rounded-lg bg-accent px-3 py-2 text-sm" data-testid="sat-term-card">
            <span lang="en" className="font-semibold">
              {current.en}
            </span>{' '}
            — <span className="font-semibold">{current.tr}</span>
            <span
              className="block text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: renderMathToHtml(current.note) }}
            />
          </p>
        )}
        {!current && terms.length > 0 && (
          <p className="text-xs text-muted-foreground">{t('tapTerm')}</p>
        )}
      </div>
      {figure != null && <Figure figure={figure} locale="en" />}
    </>
  );
}
