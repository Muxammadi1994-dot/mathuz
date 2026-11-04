import { formatDate } from '@/lib/dates';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { activeEntitlements, listProducts, myPendingPurchases } from '@/lib/services/subscriptions';
import { paymentMode } from '@/lib/payments';
import { db } from '@/lib/db';
import { Link } from '@/i18n/navigation';
import { loc } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cancelSubscriptionAction, subscribeAction } from './actions';

export default async function PlansPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const t = await getTranslations('plans');
  const [products, mine, pending, showcase] = await Promise.all([
    listProducts(),
    activeEntitlements(user.id),
    myPendingPurchases(user.id),
    db.lesson.findMany({
      where: { showcase: true, locale, level: { startsWith: 'board-' } },
      include: { topic: { select: { title: true } } },
      take: 6,
      orderBy: { createdAt: 'desc' },
    }),
  ]);
  const tl = await getTranslations('lessonLevels');
  const fmt = { format: (d: Date) => formatDate(d, locale) };
  const money = new Intl.NumberFormat(locale);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="text-muted-foreground">{t('subtitle')}</p>
      {mine.length > 0 && (
        <Card className="space-y-2" data-testid="my-subscriptions">
          <CardTitle className="text-base">{t('active')}</CardTitle>
          {mine.map((m) => (
            <div key={m.id} className="flex flex-wrap items-center gap-2 text-sm">
              <span className="mr-auto font-medium">{loc(m.product.title, locale)}</span>
              <span className="text-muted-foreground">
                {t('until', { date: fmt.format(m.validUntil) })}
              </span>
              {m.product.lessonsPerPeriod > 0 && <Badge>{t('left', { n: m.lessonsLeft })}</Badge>}
              {user.role === 'student' && (
                <form action={cancelSubscriptionAction.bind(null, m.id)}>
                  <Button type="submit" size="sm" variant="ghost">
                    {t('cancel')}
                  </Button>
                </form>
              )}
            </div>
          ))}
        </Card>
      )}
      {pending.length > 0 && (
        <Card className="space-y-1 border-warning/50" data-testid="pending-subscriptions">
          <CardTitle className="text-base">{t('pendingTitle')}</CardTitle>
          <p className="text-sm text-muted-foreground">{t('pendingHint')}</p>
          <ul className="text-sm">
            {pending.map((p) => (
              <li key={p.id}>• {loc(p.product.title, locale)}</li>
            ))}
          </ul>
        </Card>
      )}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => {
          const has = mine.some((m) => m.productId === p.id);
          const waiting = pending.some((m) => m.productId === p.id);
          return (
            <Card key={p.id} className="flex flex-col gap-2" data-testid={`product-${p.slug}`}>
              <Badge tone="muted" className="self-start">
                {t(`modes.${p.mode}` as never)}
              </Badge>
              <p className="text-lg font-semibold">{loc(p.title, locale)}</p>
              <p className="flex-1 text-sm text-muted-foreground">{loc(p.description, locale)}</p>
              <p className="font-bold">
                {p.price ? t('perMonth', { price: money.format(p.price) }) : t('free')}
              </p>
              {p.lessonsPerPeriod > 0 && (
                <p className="text-sm">{t('lessons', { n: p.lessonsPerPeriod })}</p>
              )}
              {user.role === 'student' && p.price > 0 && (
                <form action={subscribeAction.bind(null, p.id)}>
                  <Button
                    type="submit"
                    size="sm"
                    disabled={waiting}
                    data-testid={`subscribe-${p.slug}`}
                  >
                    {waiting ? t('waiting') : has ? t('extend') : t('subscribe')}
                  </Button>
                </form>
              )}
            </Card>
          );
        })}
      </div>
      <section className="space-y-3" data-testid="lesson-levels">
        <h2 className="text-lg font-semibold">{tl('title')}</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {(['basic', 'full', 'deep'] as const).map((lv) => (
            <Card key={lv} className="space-y-1">
              <p className="font-semibold">{tl(`${lv}.name`)}</p>
              <p className="text-xs text-primary">{tl(`${lv}.plan`)}</p>
              <p className="text-sm text-muted-foreground">{tl(`${lv}.text`)}</p>
            </Card>
          ))}
        </div>
        {showcase.length > 0 && (
          <div className="space-y-1" data-testid="showcase-list">
            <p className="text-sm font-medium">{tl('showcase')}</p>
            <div className="flex flex-wrap gap-2">
              {showcase.map((l) => (
                <Link
                  key={l.id}
                  href={`/stage/topic/${l.topicId}`}
                  className="rounded-full border border-primary/40 bg-primary/5 px-3 py-1 text-sm text-primary hover:bg-primary/10"
                >
                  {loc(l.topic.title, locale)} ·{' '}
                  {tl(l.level.startsWith('board-deep') ? 'deep.name' : 'full.name')}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
      <p className="text-xs text-muted-foreground">
        {paymentMode() === 'manual' ? t('manualNote') : t('stub')}
      </p>
    </div>
  );
}
