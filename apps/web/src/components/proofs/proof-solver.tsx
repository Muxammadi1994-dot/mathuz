'use client';

import { useRef, useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Camera, CheckCircle2, CircleDashed, Lightbulb, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MathText } from '@/components/math/math-text';
import { shrink } from '@/components/photo/photo-check';
import { proofHintAction, submitProofAction } from '@/app/[locale]/(app)/proofs/actions';
import type { ProofResult } from '@/lib/services/proofs';

/** Write the proof (math in $…$, live preview) or photograph it; the AI grades every rubric criterion. */
export function ProofSolver({
  taskId,
  rubric,
}: {
  taskId: string;
  rubric: { criterion: string; points: number }[];
}) {
  const t = useTranslations('proofs');
  const [text, setText] = useState('');
  const [hints, setHints] = useState<string[]>([]);
  const [res, setRes] = useState<ProofResult | null>(null);
  const [pending, start] = useTransition();
  const file = useRef<HTMLInputElement>(null);

  const send = (input: Parameters<typeof submitProofAction>[1]) =>
    start(async () => setRes(await submitProofAction(taskId, input)));

  return (
    <div className="space-y-3">
      <Card className="space-y-2">
        <label htmlFor="proof-text" className="text-sm font-medium">
          {t('yourProof')}
        </label>
        <textarea
          id="proof-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          placeholder={t('placeholder')}
          className="w-full rounded-md border border-border bg-card p-2 font-mono text-sm"
          data-testid="proof-text"
        />
        {text.includes('$') && (
          <div className="rounded-md bg-muted/50 p-2 text-sm" aria-label={t('preview')}>
            <MathText as="div" text={text} className="whitespace-pre-line" />
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => send({ text })}
            disabled={pending || text.trim().length < 10}
            data-testid="proof-submit"
          >
            {pending ? t('grading') : t('submit')}
          </Button>
          <input
            ref={file}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = '';
              if (f)
                start(async () => {
                  const img = await shrink(f);
                  setRes(
                    await submitProofAction(taskId, { imageBase64: img.data, mediaType: img.type }),
                  );
                });
            }}
            data-testid="proof-photo-input"
          />
          <Button variant="outline" onClick={() => file.current?.click()} disabled={pending}>
            <Camera className="h-4 w-4" aria-hidden /> {t('photo')}
          </Button>
          <Button
            variant="ghost"
            disabled={pending || hints.length >= 2}
            onClick={() =>
              start(async () => {
                const h = await proofHintAction(taskId, hints.length);
                if (h) setHints((x) => [...x, h]);
              })
            }
            data-testid="proof-hint"
          >
            <Lightbulb className="h-4 w-4" aria-hidden /> {t('hint', { n: hints.length + 1 })}
          </Button>
        </div>
        {hints.length > 0 && (
          <ol className="list-decimal space-y-1 pl-5 text-sm" data-testid="proof-hints">
            {hints.map((h, i) => (
              <MathText key={i} as="li" text={h} />
            ))}
          </ol>
        )}
      </Card>

      {res && !res.ok && (
        <p className="text-sm text-danger" role="alert">
          {t(`error.${res.error}`)}
        </p>
      )}
      {res?.ok && (
        <Card className="space-y-3" data-testid="proof-review">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              tone={res.score >= res.maxPoints ? 'success' : res.score > 0 ? 'warning' : 'danger'}
              data-testid="proof-score"
            >
              {t('score', { score: res.score, max: res.maxPoints })}
            </Badge>
            {!res.review.readable && <span className="text-sm text-danger">{t('unreadable')}</span>}
          </div>
          <ul className="space-y-1 text-sm">
            {rubric.map((r, i) => {
              const c = res.review.criteria.find((x) => x.index === i);
              const got = Math.min(r.points, c?.awarded ?? 0);
              const Icon = got >= r.points ? CheckCircle2 : got > 0 ? CircleDashed : XCircle;
              return (
                <li key={i} className="flex gap-2" data-testid="proof-criterion">
                  <Icon
                    className={`mt-0.5 h-4 w-4 shrink-0 ${got >= r.points ? 'text-success' : got > 0 ? 'text-warning' : 'text-danger'}`}
                    aria-hidden
                  />
                  <span className="flex-1">
                    <MathText text={r.criterion} />{' '}
                    <span className="tabular-nums text-muted-foreground">
                      ({got}/{r.points})
                    </span>
                    {c?.comment && (
                      <span className="block text-xs text-muted-foreground">
                        <MathText text={c.comment} />
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
          {res.review.firstGap && (
            <p className="rounded-md bg-danger/10 p-2 text-sm">
              {t('firstGap')}: <MathText text={res.review.firstGap} />
            </p>
          )}
          <MathText
            as="p"
            text={res.review.feedback}
            className="text-sm"
            data-testid="proof-feedback"
          />
          <details className="text-sm">
            <summary className="cursor-pointer text-primary" data-testid="proof-model-toggle">
              {t('modelProof')}
            </summary>
            <ol className="mt-1 list-decimal space-y-1 pl-5">
              {res.modelProof.map((s, i) => (
                <MathText key={i} as="li" text={s} />
              ))}
            </ol>
          </details>
        </Card>
      )}
    </div>
  );
}
