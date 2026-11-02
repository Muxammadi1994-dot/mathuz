'use client';

import { useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MathText } from '@/components/math/math-text';
import { QuestionView } from '@/components/practice/question-view';
import type { OpenNote } from '@/lib/services/review';
import { resolveNoteAction, retryNoteAction } from '@/app/[locale]/(app)/homework/actions';

type Result = { correct: boolean; answer: string; steps: string[] } | null;

function MissedNote({ note, onDone }: { note: OpenNote; onDone: () => void }) {
  const t = useTranslations('review');
  const [value, setValue] = useState('');
  const [res, setRes] = useState<Result>(null);
  const [pending, start] = useTransition();
  const q = note.question!;
  return (
    <div className="space-y-2">
      <QuestionView
        q={q}
        value={value}
        onChange={setValue}
        disabled={pending || res?.correct}
        onSubmit={() => value && start(async () => setRes(await retryNoteAction(note.id, value)))}
      />
      {res?.correct ? (
        <p className="flex items-center gap-1 text-sm font-medium text-success" role="status">
          <CheckCircle2 className="h-4 w-4" aria-hidden /> {t('solved')}
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            disabled={!value || pending}
            onClick={() => start(async () => setRes(await retryNoteAction(note.id, value)))}
            data-testid="review-check"
          >
            {t('check')}
          </Button>
          {res && !res.correct && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => start(async () => (await resolveNoteAction(note.id), onDone()))}
              data-testid="review-understood"
            >
              {t('understood')}
            </Button>
          )}
        </div>
      )}
      {res && !res.correct && (
        <div className="rounded-lg bg-muted/60 p-2 text-sm" data-testid="review-solution">
          <p className="font-medium text-danger">{t('wrong')}</p>
          <p>
            {t('answer')} <MathText text={res.answer} />
          </p>
          <ol className="list-decimal pl-5 text-muted-foreground">
            {res.steps.map((s, i) => (
              <MathText key={i} as="li" text={s} />
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

/**
 * "Last time you didn't understand": parts of lessons the student marked with "I don't get it" and homework
 * questions they got wrong. Shown before the next lessons until each one is resolved.
 */
export function ReviewNotes({ notes, compact = false }: { notes: OpenNote[]; compact?: boolean }) {
  const t = useTranslations('review');
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState(!compact);
  const [, start] = useTransition();
  const visible = notes.filter((n) => !hidden.has(n.id));
  if (!visible.length) return null;
  const hide = (id: string) => setHidden((h) => new Set(h).add(id));
  return (
    <Card className="space-y-3 border-warning/40 bg-warning/5" data-testid="review-notes">
      <div className="flex flex-wrap items-center gap-2">
        <RotateCcw className="h-5 w-5 text-warning" aria-hidden />
        <p className="flex-1 font-semibold">{t('title', { n: visible.length })}</p>
        {compact && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setOpen(!open)}
            data-testid="review-toggle"
          >
            {open ? t('hide') : t('show')}
          </Button>
        )}
      </div>
      {open && (
        <>
          <p className="text-sm text-muted-foreground">{t('lead')}</p>
          <ul className="space-y-3">
            {visible.map((n) => (
              <li
                key={n.id}
                className="space-y-2 rounded-lg border border-border bg-card p-3"
                data-testid={`review-${n.kind}`}
              >
                <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden />
                  {n.kind === 'confused' ? t('confused') : t('missed')} · {n.title}
                </p>
                {n.kind === 'missed' && n.question ? (
                  <MissedNote note={n} onDone={() => hide(n.id)} />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {n.href && (
                      <Button asChild size="sm" data-testid="review-rewatch">
                        <Link href={n.href}>{t('rewatch')}</Link>
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        hide(n.id);
                        start(() => resolveNoteAction(n.id));
                      }}
                      data-testid="review-understood"
                    >
                      {t('understood')}
                    </Button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  );
}
