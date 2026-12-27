'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { saveGoalAction } from '@/app/[locale]/(app)/sat/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const FIELD =
  'h-10 w-full rounded-lg border border-border bg-card px-3 text-sm focus-visible:outline-2 focus-visible:outline-primary';

export function GoalForm({
  dates,
  goal,
}: {
  /** official dates still open, already formatted */
  dates: { on: string; label: string }[];
  goal: { target: number; examOn: string; minutesPerDay: number } | null;
}) {
  const t = useTranslations('sat');
  const known = !goal || dates.some((d) => d.on === goal.examOn);
  const [exam, setExam] = useState(
    goal ? (known ? goal.examOn : 'other') : (dates[0]?.on ?? 'other'),
  );
  return (
    <form action={saveGoalAction} className="grid items-end gap-3 sm:grid-cols-2">
      <label className="space-y-1 text-sm sm:col-span-2">
        <span className="font-medium">{t('goal.exam')}</span>
        <select
          name="examOn"
          value={exam}
          onChange={(e) => setExam(e.target.value)}
          className={FIELD}
          data-testid="sat-exam-date"
        >
          {dates.map((d) => (
            <option key={d.on} value={d.on}>
              {d.label}
            </option>
          ))}
          <option value="other">{t('goal.other')}</option>
        </select>
        {exam === 'other' && (
          <Input
            type="date"
            name="examOther"
            required
            aria-label={t('goal.other')}
            defaultValue={known ? '' : goal?.examOn}
            data-testid="sat-exam-other"
          />
        )}
      </label>
      <label className="space-y-1 text-sm">
        <span className="font-medium">{t('goal.target')}</span>
        <select
          name="target"
          defaultValue={goal?.target ?? 750}
          className={FIELD}
          data-testid="sat-target"
        >
          {[550, 600, 650, 700, 720, 750, 780, 800].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label className="space-y-1 text-sm">
        <span className="font-medium">{t('goal.minutes')}</span>
        <select name="minutesPerDay" defaultValue={goal?.minutesPerDay ?? 60} className={FIELD}>
          {[30, 45, 60, 90, 120, 180].map((x) => (
            <option key={x} value={x}>
              {t('goal.minutesValue', { n: x })}
            </option>
          ))}
        </select>
      </label>
      <Button
        type="submit"
        variant={goal ? 'outline' : 'default'}
        className="sm:col-span-2 sm:justify-self-start"
        data-testid="sat-save-goal"
      >
        {goal ? t('goal.update') : t('goal.save')}
      </Button>
    </form>
  );
}
