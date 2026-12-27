'use client';

import { useState, useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { setMockErrorAction } from '@/app/[locale]/(app)/mock/actions';
import { MathText } from '@/components/math/math-text';
import { QuestionStem } from '@/components/math/question-stem';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import { SAT_ERROR_TYPES, type SatErrorType } from '@/lib/sat-review';
import type { ReviewItem } from '@/lib/services/mock';
import { cn } from '@/lib/utils';
import { StemWithTerms } from './stem-with-terms';

/** All questions of a finished SAT mock: translation, solution, time, and why each lost question was lost. */
export function MockReview({ resultId, items }: { resultId: string; items: ReviewItem[] }) {
  const t = useTranslations('sat.rev');
  const tp = useTranslations('practice');
  const locale = useLocale();
  const [all, setAll] = useState(false);
  const [errors, setErrors] = useState<Record<string, SatErrorType>>(() =>
    Object.fromEntries(items.flatMap((x) => (x.error ? [[x.id, x.error]] : []))),
  );
  const [, start] = useTransition();
  const wrong = items.filter((x) => !x.correct);
  const count = (e: SatErrorType) => wrong.filter((x) => errors[x.id] === e).length;
  const choose = (id: string, e: SatErrorType) => {
    const before = errors[id]!;
    setErrors((m) => ({ ...m, [id]: e }));
    start(async () => {
      try {
        await setMockErrorAction(resultId, id, e);
      } catch {
        setErrors((m) => ({ ...m, [id]: before }));
      }
    });
  };
  const choiceText = (x: ReviewItem, id: string) => {
    const c = x.choices?.find((o) => o.id === id);
    return c ? `${c.id}) ${c.text}` : id;
  };

  return (
    <>
      {wrong.length > 0 && (
        <Card className="space-y-3" data-testid="sat-error-types">
          <CardTitle className="text-base">{t('types')}</CardTitle>
          <ul className="space-y-3">
            {[...SAT_ERROR_TYPES]
              .sort((a, b) => count(b) - count(a))
              .filter((e) => count(e) > 0)
              .map((e) => (
                <li key={e} className="grid grid-cols-[2rem_1fr] gap-x-2 text-sm">
                  <span className="text-lg font-bold tabular-nums">{count(e)}</span>
                  <span>
                    <span className="font-medium">{t(e)}</span>
                    <span className="block text-muted-foreground">{t(`${e}Tip`)}</span>
                  </span>
                </li>
              ))}
          </ul>
        </Card>
      )}
      <section className="space-y-3" data-testid="sat-review">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">{t('title')}</h2>
          <Button variant="outline" size="sm" onClick={() => setAll(!all)}>
            {all ? t('onlyWrong') : t('showAll')}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{t('desc')}</p>
        {(all ? items : wrong).map((x) => (
          <details
            key={x.id}
            className="rounded-xl border border-border bg-card p-3"
            data-testid="sat-review-item"
          >
            <summary className="flex cursor-pointer flex-wrap items-center gap-2 text-sm">
              <Badge tone={x.correct ? 'success' : 'danger'}>{x.correct ? '✓' : '✗'}</Badge>
              <span className="font-medium">{t('item', { m: x.module, n: x.no })}</span>
              <span className="text-muted-foreground">{x.skill}</span>
              {x.ms > 0 && (
                <span className="ml-auto text-muted-foreground tabular-nums">
                  {t('sec', { s: Math.round(x.ms / 1000) })}
                </span>
              )}
            </summary>
            <div className="mt-3 space-y-3">
              {x.help ? (
                <StemWithTerms text={x.stem} terms={x.help.terms} figure={x.figure} />
              ) : (
                <QuestionStem text={x.stem} figure={x.figure} locale="en" />
              )}
              {x.choices && (
                <ul lang="en" className="grid gap-1 text-sm">
                  {x.choices.map((c) => (
                    <li key={c.id} className="flex gap-2">
                      <span className="font-semibold">{c.id}</span>
                      <MathText text={c.text} />
                    </li>
                  ))}
                </ul>
              )}
              {x.help && (
                <details className="rounded-lg bg-muted p-3 text-sm">
                  <summary className="cursor-pointer font-medium">{tp('showTranslation')}</summary>
                  <MathText
                    as="div"
                    lang={locale}
                    text={x.help.stem}
                    className="mt-2 whitespace-pre-line"
                  />
                  {Object.entries(x.help.choices).map(([id, text]) => (
                    <p key={id}>
                      <span className="font-semibold">{id}</span> <MathText text={text} />
                    </p>
                  ))}
                </details>
              )}
              <div className="space-y-1 text-sm">
                <MathText
                  as="p"
                  text={t('your', {
                    a: x.response.trim() ? choiceText(x, x.response) : t('blank'),
                  })}
                />
                <MathText
                  as="p"
                  className="font-medium"
                  text={t('right', { a: choiceText(x, x.answer) })}
                />
              </div>
              <ol className="list-decimal space-y-1 pl-5 text-sm">
                {x.steps.map((s, i) => (
                  <MathText key={i} as="li" text={s} />
                ))}
              </ol>
              {!x.correct && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">{t('why')}</p>
                  <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t('why')}>
                    {SAT_ERROR_TYPES.map((e) => (
                      <button
                        key={e}
                        type="button"
                        role="radio"
                        aria-checked={errors[x.id] === e}
                        onClick={() => choose(x.id, e)}
                        data-testid={`why-${e}`}
                        className={cn(
                          'cursor-pointer rounded-full border px-3 py-1 text-sm',
                          errors[x.id] === e
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border hover:bg-muted',
                        )}
                      >
                        {t(e)}
                      </button>
                    ))}
                  </div>
                  <Link
                    href={`/practice/${x.skillId}`}
                    className="inline-block text-sm text-primary underline-offset-4 hover:underline"
                  >
                    {t('practice')} →
                  </Link>
                </div>
              )}
            </div>
          </details>
        ))}
      </section>
    </>
  );
}
