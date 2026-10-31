import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { PlanTier } from '@prisma/client';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { usedToday } from '@/lib/ai/usage';
import { aiLimitFor, PLAN_LIMITS } from '@/lib/plans';
import { PLAN_PRICES_UZS } from '@/lib/payments';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { choosePlanAction } from './actions';

const TIERS: PlanTier[] = ['free', 'plus', 'pro'];

export default async function Profile({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const t = await getTranslations();
  const sub = await db.subscription.findUnique({ where: { userId: user.id } });
  const tier = sub?.tier ?? 'free';
  const limit = aiLimitFor(tier, user.role);
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">{t('profile.title')}</h1>
      <Card className="space-y-1">
        <p className="font-semibold">{user.displayName}</p>
        <p className="text-sm text-muted-foreground">
          {user.email ?? ''} · {t(`roles.${user.role}`)}
        </p>
        <p className="text-sm" data-testid="ai-usage">
          {t('profile.usage', {
            used: await usedToday(user.id),
            limit: Number.isFinite(limit) ? limit : t('profile.unlimited'),
          })}
        </p>
        {user.role === 'student' && (
          <Link href="/onboarding" className="text-sm text-primary underline underline-offset-2">
            {t('profile.settings')}
          </Link>
        )}
      </Card>
      <h2 className="text-lg font-semibold">{t('profile.plan')}</h2>
      <p className="text-xs text-muted-foreground">{t('profile.stubNote')}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {TIERS.map((x) => (
          <Card key={x} className="space-y-2" data-testid={`plan-${x}`}>
            <CardTitle className="text-base capitalize">{x}</CardTitle>
            <p className="text-sm">
              {PLAN_PRICES_UZS[x]
                ? t('profile.perMonth', { price: PLAN_PRICES_UZS[x].toLocaleString('ru-RU') })
                : t('profile.free')}
            </p>
            <p className="text-xs text-muted-foreground">
              AI: {PLAN_LIMITS[x].aiRequestsPerDay}/day ·{' '}
              {t('profile.mocks', { n: PLAN_LIMITS[x].mockTestsPerMonth })}
            </p>
            {x === tier ? (
              <Badge tone="success">{t('profile.current')}</Badge>
            ) : (
              <form action={choosePlanAction}>
                <input type="hidden" name="tier" value={x} />
                <Button size="sm" type="submit" data-testid={`choose-${x}`}>
                  {t('profile.upgrade')}
                </Button>
              </form>
            )}
            {x === tier && sub?.validUntil && (
              <p className="text-xs text-muted-foreground">
                {t('profile.validUntil', { date: sub.validUntil.toISOString().slice(0, 10) })}
              </p>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
