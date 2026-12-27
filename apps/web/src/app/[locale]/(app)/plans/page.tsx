import { formatDate } from '@/lib/dates';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { isLearner } from '@/lib/auth/roles';
import {
  activeEntitlements,
  listProducts,
  myPendingPurchases,
  quote,
} from '@/lib/services/subscriptions';
import { PROVIDER_NAMES, manualOffered, onlineProviders, paymentMode } from '@/lib/payments';
import { orderStatus, parseNo, payLinks } from '@/lib/payments/order';
import { paymentContact } from '@/lib/settings';
import { env } from '@/lib/env';
import { AutoRefresh } from '@/components/ui/auto-refresh';
import { buttonVariants } from '@/components/ui/button';
import { db } from '@/lib/db';
import { Link } from '@/i18n/navigation';
import { loc } from '@/lib/utils';
import { listChildren } from '@/lib/services/family';
import { OfferNote } from '@/components/legal/offer-links';
import { PaymentDetails } from '@/components/plans/payment-details';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { pageTitle } from '@/lib/page-title';
import { cancelSubscriptionAction, subscribeAction, withdrawRequestAction } from './actions';

export const generateMetadata = pageTitle('plans.title');

export default async function PlansPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ promoError?: string; promoFor?: string; child?: string; order?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const t = await getTranslations('plans');
  const sp = await searchParams;
  // a parent buys for one of their children; everything below is about that child
  const children = user.role === 'parent' ? await listChildren(user.id) : [];
  const child = children.find((c) => c.id === sp.child) ?? children[0];
  const student = isLearner(user.role)
    ? { id: user.id, login: user.email ?? user.displayName }
    : child
      ? { id: child.id, login: child.username ?? child.email ?? '' }
      : null;
  const buyer = student?.id ?? user.id;
  const [products, mine, pending, showcase, contact, returned] = await Promise.all([
    listProducts(),
    activeEntitlements(buyer),
    myPendingPurchases(buyer),
    db.lesson.findMany({
      where: { showcase: true, locale, level: { startsWith: 'board-' } },
      include: { topic: { select: { title: true } } },
      take: 6,
      orderBy: { createdAt: 'desc' },
    }),
    paymentContact(),
    orderStatus(buyer, parseNo(sp.order)),
  ]);
  const online = onlineProviders().length > 0;
  const manual = manualOffered(contact.card);
  /** the provider's page sends the buyer back here */
  const returnUrl = (orderNo: number) =>
    `${env().NEXT_PUBLIC_APP_URL.replace(/\/$/, '')}/${locale}/plans/order/${orderNo}${user.role === 'parent' ? `/${buyer}` : ''}`;
  const tl = await getTranslations('lessonLevels');
  // the invite discount on a first paid plan, shown on each price
  const quotes = new Map(
    await Promise.all(products.map(async (p) => [p.id, await quote(buyer, p)] as const)),
  );
  const fmt = { format: (d: Date) => formatDate(d, locale) };
  const money = new Intl.NumberFormat(locale);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="text-muted-foreground">{t('subtitle')}</p>
      {user.role === 'parent' && (
        <Card className="space-y-2" data-testid="plans-child">
          {child ? (
            <>
              <p className="text-sm font-medium">{t('forChild')}</p>
              <div className="flex flex-wrap gap-2">
                {children.map((c) => (
                  <Link
                    key={c.id}
                    href={{ pathname: '/plans', query: { child: c.id } }}
                    aria-current={c.id === child.id ? 'true' : undefined}
                    className={`rounded-full border px-3 py-1 text-sm ${c.id === child.id ? 'border-primary bg-accent text-primary' : 'border-border'}`}
                  >
                    {c.profile?.displayName ?? c.username}
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm">
              {t('noChild')}{' '}
              <Link href="/parent" className="text-primary underline underline-offset-2">
                {t('addChild')}
              </Link>
            </p>
          )}
        </Card>
      )}
      {returned && (
        <Card
          role="status"
          className={returned === 'paid' ? 'border-success/50' : 'border-warning/50'}
          data-testid="order-status"
        >
          <p className="font-medium">{t(returned === 'paid' ? 'paid' : 'checking')}</p>
          {returned === 'waiting' && (
            <p className="text-sm text-muted-foreground">{t('checkingHint')}</p>
          )}
          <AutoRefresh active={returned === 'waiting'} ms={5000} />
        </Card>
      )}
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
              {student && (
                <form action={cancelSubscriptionAction.bind(null, m.id, student.id)}>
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
        <Card
          id="pay"
          className="scroll-mt-20 space-y-3 border-warning/50"
          data-testid="pending-subscriptions"
        >
          <CardTitle className="text-base">{t(online ? 'payTitle' : 'pendingTitle')}</CardTitle>
          <ul className="space-y-3 text-sm">
            {pending.map((p) => {
              const amount = p.pricePaid ?? p.product.price;
              return (
                <li key={p.id} className="space-y-2" data-testid={`order-${p.product.slug}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-auto">
                      <b>{loc(p.product.title, locale)}</b> —{' '}
                      {t('toPay', { price: money.format(amount) })}
                      {p.promoCode && (
                        <span className="text-muted-foreground"> ({p.promoCode})</span>
                      )}
                      <span className="block text-xs text-muted-foreground">
                        {t('orderNo', { n: p.orderNo })}
                      </span>
                    </span>
                    {student && (
                      <form action={withdrawRequestAction.bind(null, p.id, student.id)}>
                        <Button type="submit" size="sm" variant="ghost">
                          {t('withdraw')}
                        </Button>
                      </form>
                    )}
                  </div>
                  {student && (
                    <div className="flex flex-wrap gap-2 empty:hidden">
                      {payLinks({ orderNo: p.orderNo, amount }, locale, returnUrl(p.orderNo)).map(
                        (l) => (
                          <a
                            key={l.provider}
                            href={l.href}
                            className={buttonVariants()}
                            data-testid={`pay-${l.provider}`}
                          >
                            {t('payWith', { name: PROVIDER_NAMES[l.provider] })}
                          </a>
                        ),
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          {online && <p className="text-sm text-muted-foreground">{t('payHint')}</p>}
          <OfferNote />
          {manual && (
            <>
              {online && <p className="text-sm font-medium">{t('orTransfer')}</p>}
              <PaymentDetails login={student?.login ?? ''} />
            </>
          )}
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
                {!p.price ? (
                  t('free')
                ) : quotes.get(p.id)!.percent > 0 ? (
                  <>
                    <s className="mr-1 font-normal text-muted-foreground">
                      {money.format(p.price)}
                    </s>
                    {t('perMonth', { price: money.format(quotes.get(p.id)!.price) })}
                    <span className="block text-xs font-normal text-success">
                      {t('inviteDiscount', { n: quotes.get(p.id)!.percent })}
                    </span>
                  </>
                ) : (
                  t('perMonth', { price: money.format(p.price) })
                )}
              </p>
              {p.lessonsPerPeriod > 0 && (
                <p className="text-sm">{t('lessons', { n: p.lessonsPerPeriod })}</p>
              )}
              {student && p.price > 0 && (
                <form action={subscribeAction.bind(null, p.id, student.id)} className="space-y-1.5">
                  <input
                    name="promo"
                    maxLength={32}
                    placeholder={t('promo')}
                    aria-label={t('promo')}
                    className="h-8 w-full rounded-lg border border-border bg-card px-2 text-sm uppercase"
                    data-testid={`promo-${p.slug}`}
                  />
                  {sp.promoError && sp.promoFor === p.slug && (
                    <p role="alert" className="text-xs text-danger" data-testid="promo-error">
                      {t(`promoErrors.${sp.promoError}` as never)}
                    </p>
                  )}
                  <Button
                    type="submit"
                    size="sm"
                    disabled={waiting}
                    data-testid={`subscribe-${p.slug}`}
                  >
                    {waiting
                      ? t(online ? 'waitingPay' : 'waiting')
                      : has
                        ? t('extend')
                        : t('subscribe')}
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
        {paymentMode() === 'instant' ? t('stub') : t(online ? 'onlineNote' : 'manualNote')}
      </p>
    </div>
  );
}
