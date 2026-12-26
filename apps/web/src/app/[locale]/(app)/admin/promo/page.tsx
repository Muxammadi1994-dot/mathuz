import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { formatDate } from '@/lib/dates';
import { INVITE_PERCENT, REFERRAL_DAYS } from '@/lib/pricing';
import { listProducts } from '@/lib/services/subscriptions';
import { loc } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, Td, Th } from '@/components/ui/table';
import { pageTitle } from '@/lib/page-title';
import { createPromoAction, togglePromoAction } from './actions';

export const generateMetadata = pageTitle('nav.promo');

/** Admin → Promo codes: discounts for campaigns and partner centres, and how the invite programme works. */
export default async function AdminPromo({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('promo');
  const { error } = await searchParams;
  const [codes, products, invited, rewarded, inviteSales] = await Promise.all([
    db.promoCode.findMany({ orderBy: { createdAt: 'desc' } }),
    listProducts(),
    db.profile.count({ where: { referredById: { not: null } } }),
    db.referralReward.count(),
    db.userProduct.count({
      where: { promoCode: 'INVITE', status: { in: ['active', 'cancelled'] } },
    }),
  ]);
  const paid = products.filter((p) => p.price > 0);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="max-w-3xl text-sm text-muted-foreground">{t('intro')}</p>
      {error && (
        <p role="alert" className="rounded-lg bg-danger/10 p-3 text-sm text-danger">
          {t(`errors.${error}` as never)}
        </p>
      )}
      <Card className="space-y-3">
        <CardTitle className="text-base">{t('new')}</CardTitle>
        <form action={createPromoAction} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <label className="space-y-1 text-sm">
            <span>{t('code')}</span>
            <Input
              name="code"
              required
              maxLength={32}
              className="uppercase"
              data-testid="promo-code"
            />
          </label>
          <label className="space-y-1 text-sm">
            <span>{t('percent')}</span>
            <Input
              name="percent"
              type="number"
              min={1}
              max={100}
              required
              data-testid="promo-percent"
            />
          </label>
          <label className="space-y-1 text-sm">
            <span>{t('maxUses')}</span>
            <Input name="maxUses" type="number" min={1} />
          </label>
          <label className="space-y-1 text-sm">
            <span>{t('validUntil')}</span>
            <Input name="validUntil" type="date" />
          </label>
          <label className="space-y-1 text-sm sm:col-span-2">
            <span>{t('note')}</span>
            <Input name="note" maxLength={200} />
          </label>
          <fieldset className="space-y-1 text-sm sm:col-span-2 lg:col-span-3">
            <legend>{t('products')}</legend>
            <div className="flex flex-wrap gap-3">
              {paid.map((p) => (
                <label key={p.id} className="flex items-center gap-1">
                  <input type="checkbox" name="products" value={p.slug} /> {loc(p.title, locale)}
                </label>
              ))}
            </div>
          </fieldset>
          <Button type="submit" className="self-end" data-testid="promo-create">
            {t('create')}
          </Button>
        </form>
      </Card>
      <Card className="overflow-x-auto">
        {codes.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t('none')}</p>
        ) : (
          <Table data-testid="promo-list">
            <thead>
              <tr>
                <Th>{t('code')}</Th>
                <Th>{t('percent')}</Th>
                <Th>{t('used')}</Th>
                <Th>{t('validUntil')}</Th>
                <Th>{t('products')}</Th>
                <Th>{t('note')}</Th>
                <Th />
              </tr>
            </thead>
            <tbody>
              {codes.map((c) => (
                <tr key={c.id}>
                  <Td className="font-mono font-semibold">{c.code}</Td>
                  <Td className="tabular-nums">−{c.percent}%</Td>
                  <Td className="tabular-nums">
                    {c.uses}
                    {c.maxUses !== null && ` / ${c.maxUses}`}
                  </Td>
                  <Td className="text-xs">
                    {c.validUntil ? formatDate(c.validUntil, locale) : '—'}
                  </Td>
                  <Td className="text-xs">
                    {c.products.length
                      ? c.products
                          .map((slug) =>
                            loc(products.find((p) => p.slug === slug)?.title ?? slug, locale),
                          )
                          .join(', ')
                      : t('allPlans')}
                  </Td>
                  <Td className="text-xs">{c.note}</Td>
                  <Td>
                    <form action={togglePromoAction.bind(null, c.id)}>
                      <Button size="sm" variant="ghost" type="submit">
                        <Badge tone={c.active ? 'success' : 'muted'}>
                          {c.active ? t('on') : t('off')}
                        </Badge>
                      </Button>
                    </form>
                  </Td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
      <Card className="space-y-2" data-testid="invite-stats">
        <CardTitle className="text-base">{t('inviteTitle')}</CardTitle>
        <p className="text-sm text-muted-foreground">
          {t('inviteRules', { percent: INVITE_PERCENT, days: REFERRAL_DAYS })}
        </p>
        <div className="flex flex-wrap gap-2 text-sm">
          <Badge>{t('invited', { n: invited })}</Badge>
          <Badge tone="success">{t('inviteSales', { n: inviteSales })}</Badge>
          <Badge tone="default">{t('rewarded', { n: rewarded })}</Badge>
        </div>
      </Card>
    </div>
  );
}
