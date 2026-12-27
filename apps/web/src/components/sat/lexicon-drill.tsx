'use client';

import { useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import { reviewCardAction } from '@/app/[locale]/(app)/sat/actions';
import { MathText } from '@/components/math/math-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { LexCard, LexGrade } from '@/lib/services/sat';

/** Flashcards: recall the meaning, look, grade yourself. "Did not know" comes back in the same session. */
export function LexiconDrill({ cards }: { cards: LexCard[] }) {
  const t = useTranslations('sat.lex');
  const router = useRouter();
  const [queue, setQueue] = useState(cards);
  const [shown, setShown] = useState(false);
  const [seen, setSeen] = useState(0);
  const [failed, setFailed] = useState(false);
  const [pending, start] = useTransition();
  const card = queue[0];

  if (!card)
    return (
      <Card className="space-y-3" data-testid="lex-done">
        <p className="text-lg font-semibold">{t('done')}</p>
        <p className="text-sm text-muted-foreground">{t('doneDesc', { n: seen })}</p>
        <Button asChild>
          <Link href={`/sat/lexicon?more=${Date.now()}`} data-testid="lex-more">
            {t('more')}
          </Link>
        </Button>
      </Card>
    );

  const grade = (g: LexGrade) =>
    start(async () => {
      setFailed(false);
      try {
        await reviewCardAction(card.id, g);
      } catch {
        setFailed(true);
        return;
      }
      setShown(false);
      if (g !== 'again') setSeen((n) => n + 1);
      // a forgotten word returns after a few others
      setQueue(([c, ...rest]) => {
        if (g !== 'again') return rest;
        const at = Math.min(4, rest.length);
        return [...rest.slice(0, at), { ...c!, fresh: false }, ...rest.slice(at)];
      });
      if (g !== 'again' && queue.length === 1) router.refresh();
    });

  return (
    <Card className="space-y-4" data-testid="lex-card">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span className="flex gap-2">
          {card.fresh && <Badge>{t('fresh')}</Badge>}
          {card.kind === 'phrase' && <Badge tone="muted">{t('phrase')}</Badge>}
        </span>
        <span className="tabular-nums">{t('left', { n: queue.length })}</span>
      </div>
      <MathText
        as="p"
        lang="en"
        text={card.en}
        className="text-2xl font-bold sm:text-3xl"
        data-testid="lex-en"
      />
      <p className="text-sm">
        <span className="text-muted-foreground">{t('example')}: </span>
        <MathText lang="en" text={card.example} />
      </p>
      {shown ? (
        <>
          <div className="space-y-1 rounded-lg bg-accent p-3" data-testid="lex-meaning">
            <MathText as="p" text={card.tr} className="text-lg font-semibold" />
            <MathText as="p" text={card.note} className="text-sm" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Button
              variant="outline"
              disabled={pending}
              onClick={() => grade('again')}
              data-testid="lex-again"
            >
              {t('again')}
            </Button>
            <Button variant="outline" disabled={pending} onClick={() => grade('hard')}>
              {t('hard')}
            </Button>
            <Button disabled={pending} onClick={() => grade('good')} data-testid="lex-good">
              {t('good')}
            </Button>
          </div>
        </>
      ) : (
        <Button className="w-full" onClick={() => setShown(true)} data-testid="lex-show">
          {t('show')}
        </Button>
      )}
      {failed && (
        <p role="alert" className="text-sm text-danger">
          {t('error')}
        </p>
      )}
    </Card>
  );
}
