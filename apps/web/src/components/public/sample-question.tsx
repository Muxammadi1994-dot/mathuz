'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { CheckCircle2, XCircle } from 'lucide-react';
import { MathText } from '@/components/math/math-text';
import { QuestionView, type QuestionLike } from '@/components/practice/question-view';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export interface SampleQuestionData {
  q: QuestionLike;
  topic: string;
  /** exam session the question comes from */
  session?: string;
  /** id of the right choice */
  answer: string;
  steps: string[];
}

/** A multiple choice question of an open page: checked in the browser, nothing is saved. */
export function SampleQuestion({
  no,
  sample,
  lead,
}: {
  no: number;
  sample: SampleQuestionData;
  lead?: string;
}) {
  const t = useTranslations('attestation.q');
  const { q, answer, steps } = sample;
  const [value, setValue] = useState('');
  const [checked, setChecked] = useState(false);
  const [open, setOpen] = useState(false);
  const right = value === answer;
  return (
    <Card className="space-y-4" data-testid="sample-question">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <h3 className="text-sm font-semibold">{t('no', { n: no })}</h3>
        <span className="text-muted-foreground">{sample.topic}</span>
        {sample.session && <Badge tone="muted">{sample.session}</Badge>}
      </div>
      {lead && <p className="text-sm text-muted-foreground">{lead}</p>}
      <QuestionView
        q={q}
        value={value}
        disabled={open}
        onChange={(v) => {
          setValue(v);
          setChecked(false);
        }}
      />
      {checked && (
        <p
          role="status"
          className={`flex items-center gap-2 text-sm font-medium ${right ? 'text-success' : 'text-danger'}`}
        >
          {right ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}
          {t(right ? 'right' : 'wrong')}
        </p>
      )}
      {!open && (
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={() => setChecked(true)} disabled={!value || checked}>
            {t('check')}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setOpen(true)}
            data-testid="show-solution"
          >
            {t('solution')}
          </Button>
        </div>
      )}
      {open && (
        <div
          className="space-y-2 border-t border-border pt-3 text-sm"
          data-testid="sample-solution"
        >
          <p className="font-medium">
            {t('answer')}: {answer}
          </p>
          <ol className="list-decimal space-y-1 pl-5">
            {steps.map((s, i) => (
              <MathText key={i} as="li" text={s} />
            ))}
          </ol>
        </div>
      )}
    </Card>
  );
}
