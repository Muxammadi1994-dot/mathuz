import { getTranslations } from 'next-intl/server';
import type { BookProblem } from '@prisma/client';
import { MathText } from '@/components/math/math-text';
import { Badge } from '@/components/ui/badge';
import { PhotoCheck } from '@/components/photo/photo-check';

const LETTERS = 'ABCDEFGH';

/**
 * A book's exercises with their full worked solutions. The solution is folded so a student can try first
 * ("try it yourself, then open the solution"); the answer is shown inside the solution.
 */
export async function BookSolutions({
  problems,
  showCheck = false,
}: {
  problems: BookProblem[];
  /** admin: show the SymPy check result */
  showCheck?: boolean;
}) {
  const t = await getTranslations('bookSolutions');
  if (!problems.length) return <p className="text-sm text-muted-foreground">{t('none')}</p>;
  return (
    <ol className="space-y-3" data-testid="book-problems">
      {problems.map((p) => (
        <li
          key={p.id}
          className="rounded-lg border border-border bg-card p-3"
          data-testid="book-problem"
        >
          <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">№ {p.label}</span>
            <span>{t('page', { n: p.pageNo })}</span>
            {showCheck && p.verified === true && <Badge tone="success">{t('checked')}</Badge>}
            {showCheck && p.verified === false && <Badge tone="danger">{t('mismatch')}</Badge>}
          </div>
          <MathText as="div" text={p.statement} className="whitespace-pre-line" />
          {p.choices.length > 0 && (
            <ul className="mt-1 grid gap-1 text-sm sm:grid-cols-2">
              {p.choices.map((c, i) => (
                <li key={i}>
                  <span className="font-semibold">{LETTERS[i]})</span> <MathText text={c} />
                </li>
              ))}
            </ul>
          )}
          <div className="mt-2">
            <PhotoCheck problem={{ kind: 'book', id: p.id }} />
          </div>
          <details className="mt-2" data-testid="book-solution">
            <summary className="cursor-pointer text-sm font-medium text-primary">
              {t('showSolution')}
            </summary>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
              {p.steps.map((s, i) => (
                <MathText key={i} as="li" text={s} />
              ))}
            </ol>
            <p className="mt-2 text-sm">
              <span className="font-semibold text-success">{t('answer')}:</span>{' '}
              <MathText text={p.answer} />
            </p>
          </details>
        </li>
      ))}
    </ol>
  );
}
