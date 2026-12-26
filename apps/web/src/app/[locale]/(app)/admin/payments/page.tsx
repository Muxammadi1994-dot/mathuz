import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { env } from '@/lib/env';
import { formatDate } from '@/lib/dates';
import { loc } from '@/lib/utils';
import { pageTitle } from '@/lib/page-title';
import { PROVIDER_NAMES, onlineProviders, type OnlineProvider } from '@/lib/payments';
import { CANCELLED, CREATED, PAID } from '@/lib/payments/order';
import { Badge } from '@/components/ui/badge';
import { ConfirmButton } from '@/components/ui/confirm-button';
import { Card } from '@/components/ui/card';
import { CopyButton } from '@/components/ui/copy-button';
import { markRefundedAction } from './actions';

export const generateMetadata = pageTitle('adminPayments.title');

export default async function PaymentsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const [t, tp] = await Promise.all([
    getTranslations('adminPayments'),
    getTranslations('payDetails'),
  ]);
  // the calendar month in Tashkent (UTC+5)
  const now = new Date(Date.now() + 5 * 3_600_000);
  const month = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1) - 5 * 3_600_000);
  const [rows, sums] = await Promise.all([
    db.payment.findMany({
      orderBy: { createdAt: 'desc' },
      take: 200,
      include: {
        product: { select: { title: true } },
        user: {
          select: { email: true, username: true, profile: { select: { displayName: true } } },
        },
      },
    }),
    db.payment.groupBy({
      by: ['provider'],
      where: { state: PAID, performedAt: { gte: month } },
      _sum: { amount: true },
    }),
  ]);
  const on = onlineProviders();
  const money = new Intl.NumberFormat(locale);
  const base = env().NEXT_PUBLIC_APP_URL.replace(/\/$/, '');
  const status = (s: number) =>
    t(s === PAID ? 's2' : s === CREATED ? 's1' : s === CANCELLED ? 'c1' : 'c2');
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <div className="grid gap-3 sm:grid-cols-2">
        {(['payme', 'click'] as const).map((p) => (
          <Card key={p} className="space-y-2" data-testid={`provider-${p}`}>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="mr-auto font-semibold">{PROVIDER_NAMES[p]}</h2>
              {p === 'payme' && on.includes(p) && env().PAYME_TEST === 'true' && (
                <Badge tone="warning">{t('test')}</Badge>
              )}
              <Badge tone={on.includes(p) ? 'success' : 'muted'}>
                {t(on.includes(p) ? 'on' : 'off')}
              </Badge>
            </div>
            <p className="text-sm">
              {t('month')}:{' '}
              <b>{money.format(sums.find((s) => s.provider === p)?._sum.amount ?? 0)}</b> UZS
            </p>
            <p className="text-xs text-muted-foreground">
              {t('endpoint', { name: PROVIDER_NAMES[p] })}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <code className="min-w-0 break-all text-xs">{`${base}/api/payments/${p}`}</code>
              <CopyButton
                text={`${base}/api/payments/${p}`}
                label={tp('copy')}
                done={tp('copied')}
              />
            </div>
            {!on.includes(p) && <p className="text-xs text-muted-foreground">{t('offHint')}</p>}
          </Card>
        ))}
      </div>
      {rows.length === 0 ? (
        <Card className="text-sm text-muted-foreground">{t('none')}</Card>
      ) : (
        <Card className="overflow-x-auto p-0">
          <table className="w-full min-w-[720px] text-sm" data-testid="payments-table">
            <thead className="text-left text-muted-foreground">
              <tr>
                {(['when', 'who', 'plan', 'amount', 'provider', 'status'] as const).map((k) => (
                  <th key={k} className="px-3 py-2 font-medium">
                    {t(k)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((p) => (
                <tr key={p.id}>
                  <td className="px-3 py-2">
                    {formatDate(p.performedAt ?? p.createdAt, locale, 'dateTime')}
                  </td>
                  <td className="px-3 py-2">
                    {p.user ? (
                      <>
                        {p.user.profile?.displayName}
                        <span className="block text-xs text-muted-foreground">
                          {p.user.email ?? p.user.username}
                        </span>
                      </>
                    ) : (
                      t('deleted')
                    )}
                  </td>
                  <td className="px-3 py-2">{loc(p.product.title, locale)}</td>
                  <td className="px-3 py-2 tabular-nums">{money.format(p.amount)}</td>
                  <td className="px-3 py-2">
                    {PROVIDER_NAMES[p.provider as OnlineProvider]}
                    <span className="block text-xs text-muted-foreground">
                      №{p.orderNo} · {p.externalId}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <Badge tone={p.state === PAID ? 'success' : 'muted'}>{status(p.state)}</Badge>
                    {p.state === PAID && p.provider === 'click' && (
                      <form action={markRefundedAction.bind(null, p.id)} className="mt-1">
                        <ConfirmButton
                          question={t('refundAsk')}
                          size="sm"
                          variant="ghost"
                          data-testid="refund"
                        >
                          {t('refund')}
                        </ConfirmButton>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
      <p className="text-sm text-muted-foreground">{t('refundHint')}</p>
    </div>
  );
}
