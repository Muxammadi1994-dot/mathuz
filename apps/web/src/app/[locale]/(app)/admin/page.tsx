import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReviewStatus } from '@prisma/client';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { reviewQueue } from '@/lib/services/admin';
import { displayAnswer } from '@/lib/services/practice';
import { loc, locList } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AdminAlerts } from '@/components/admin/admin-alerts';
import { MathText } from '@/components/math/math-text';
import { QuestionStem } from '@/components/math/question-stem';
import { pageTitle } from '@/lib/page-title';
import { approveAllVerifiedAction, bulkReviewAction, reviewAction } from './actions';

const STATUSES: ReviewStatus[] = ['auto_verified', 'draft', 'approved', 'rejected'];

export const generateMetadata = pageTitle('nav.content');

export default async function AdminQueue({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('adminq');
  const sp = await searchParams;
  const status = (STATUSES as string[]).includes(sp.status ?? '')
    ? (sp.status as ReviewStatus)
    : 'auto_verified';
  const page = Math.max(0, Number(sp.page ?? 0) || 0);
  const { items, total, counts } = await reviewQueue(status, 20, page * 20);
  return (
    <div className="space-y-4">
      <AdminAlerts />
      <h1 className="text-2xl font-bold">{t('queue')}</h1>
      <nav className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <Link
            key={s}
            href={{ pathname: '/admin', query: { status: s } }}
            className={`rounded-full border px-3 py-1 text-sm ${s === status ? 'border-primary bg-accent text-primary' : 'border-border'}`}
          >
            {t(s)} ({counts[s] ?? 0})
          </Link>
        ))}
      </nav>
      {items.length > 0 && status !== 'approved' && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border p-2 text-sm">
          <form action={bulkReviewAction}>
            <input type="hidden" name="ids" value={items.map((q) => q.id).join(',')} />
            <input type="hidden" name="status" value="approved" />
            <Button size="sm" variant="success" type="submit" data-testid="approve-page">
              {t('approvePage', { n: items.length })}
            </Button>
          </form>
          {status === 'auto_verified' && (
            <form action={approveAllVerifiedAction}>
              <Button size="sm" variant="outline" type="submit" data-testid="approve-all-verified">
                {t('approveAllVerified', { n: counts.auto_verified ?? 0 })}
              </Button>
            </form>
          )}
          <span className="text-xs text-muted-foreground">{t('bulkHint')}</span>
        </div>
      )}
      {items.length === 0 && <p className="text-muted-foreground">{t('empty')}</p>}
      {items.map((q) => (
        <Card key={q.id} className="space-y-2" data-testid="queue-item">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Badge tone="muted">{q.id}</Badge>
            <Badge>{loc(q.skill.title, locale)}</Badge>
            <Badge tone="muted">D{q.difficulty}</Badge>
            {q.tags.includes('ai') && <Badge tone="warning">AI</Badge>}
          </div>
          <QuestionStem text={loc(q.stem, locale)} figure={q.figure} locale={locale} />
          {Array.isArray(q.choices) && (
            <ul className="text-sm">
              {(q.choices as { id: string; text: unknown }[]).map((c) => (
                <li key={c.id}>
                  {c.id}) <MathText text={loc(c.text, locale)} />
                </li>
              ))}
            </ul>
          )}
          <p className="text-sm">
            <span className="font-medium">{t('answer')}: </span>
            <MathText text={displayAnswer(q, locale)} />
          </p>
          <details className="text-sm text-muted-foreground">
            <summary>{t('solution')}</summary>
            <ol className="list-decimal pl-5">
              {locList(q.solutionSteps, locale).map((s, i) => (
                <MathText key={i} as="li" text={s} />
              ))}
            </ol>
          </details>
          <div className="flex gap-2">
            {(['approved', 'rejected'] as const).map((s) => (
              <form key={s} action={reviewAction}>
                <input type="hidden" name="id" value={q.id} />
                <input type="hidden" name="status" value={s} />
                <Button
                  size="sm"
                  variant={s === 'approved' ? 'success' : 'outline'}
                  type="submit"
                  disabled={q.reviewStatus === s}
                  data-testid={s === 'approved' ? 'approve' : 'reject'}
                >
                  {s === 'approved' ? t('approve') : t('reject')}
                </Button>
              </form>
            ))}
          </div>
        </Card>
      ))}
      <div className="flex gap-2">
        {page > 0 && (
          <Link href={{ pathname: '/admin', query: { status, page: page - 1 } }}>←</Link>
        )}
        {(page + 1) * 20 < total && (
          <Link href={{ pathname: '/admin', query: { status, page: page + 1 } }}>→</Link>
        )}
      </div>
    </div>
  );
}
