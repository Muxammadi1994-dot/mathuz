import { formatDate } from '@/lib/dates';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { usedToday } from '@/lib/ai/usage';
import { aiLimitFor, effectiveTier } from '@/lib/plans';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChangePasswordForm } from './change-password-form';
import { DeleteAccountForm } from './delete-account-form';
import { Button } from '@/components/ui/button';
import { botConfigured } from '@/lib/telegram/api';
import { connectTelegramAction, disconnectTelegramAction } from './actions';

export default async function Profile({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const t = await getTranslations();
  const [sub, account, tg] = await Promise.all([
    db.subscription.findUnique({ where: { userId: user.id } }),
    db.user.findUniqueOrThrow({ where: { id: user.id }, select: { passwordHash: true } }),
    db.telegramLink.findUnique({ where: { userId: user.id } }),
  ]);
  const tier = effectiveTier(sub);
  const limit = aiLimitFor(tier, user.role);
  const fmt = { format: (d: Date) => formatDate(d, locale) };
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">{t('profile.title')}</h1>
      <Card className="space-y-1">
        <p className="font-semibold">{user.displayName}</p>
        <p className="text-sm text-muted-foreground">
          {user.email ?? ''} · {t(`roles.${user.role}`)}
        </p>
        {user.role === 'student' && (
          <Link href="/onboarding" className="text-sm text-primary underline underline-offset-2">
            {t('profile.settings')}
          </Link>
        )}
      </Card>
      {user.role === 'student' && (
        <Card className="space-y-2" data-testid="profile-plan">
          <CardTitle className="text-base">{t('profile.plan')}</CardTitle>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <Badge tone={tier === 'free' ? 'muted' : 'success'}>{t(`profile.tiers.${tier}`)}</Badge>
            {tier !== 'free' && sub?.validUntil && (
              <span className="text-muted-foreground">
                {t('profile.validUntil', { date: fmt.format(sub.validUntil) })}
              </span>
            )}
          </div>
          {Number.isFinite(limit) && limit > 0 && (
            <p className="text-sm" data-testid="ai-usage">
              {t('profile.usage', { used: await usedToday(user.id), limit })}
            </p>
          )}
          <Link href="/plans" className="text-sm text-primary underline underline-offset-2">
            {t('profile.allPlans')} →
          </Link>
        </Card>
      )}
      {botConfigured() && (
        <Card className="space-y-2" data-testid="telegram-card">
          <CardTitle className="text-base">Telegram</CardTitle>
          {tg?.chatId ? (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <Badge tone="success">{t('profile.tgLinked')}</Badge>
              <span className="text-muted-foreground">
                {t(
                  `profile.tgWhat.${user.role === 'parent' ? 'parent' : user.role === 'teacher' || user.role === 'center_admin' ? 'teacher' : 'student'}`,
                )}
              </span>
              <form action={disconnectTelegramAction}>
                <Button size="sm" variant="ghost" type="submit">
                  {t('profile.tgOff')}
                </Button>
              </form>
            </div>
          ) : (
            <form action={connectTelegramAction} className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {t(
                  `profile.tgWhat.${user.role === 'parent' ? 'parent' : user.role === 'teacher' || user.role === 'center_admin' ? 'teacher' : 'student'}`,
                )}
              </p>
              <Button size="sm" type="submit" data-testid="telegram-connect">
                {t('profile.tgConnect')}
              </Button>
            </form>
          )}
        </Card>
      )}
      {account.passwordHash && (
        <Card className="space-y-2">
          <CardTitle className="text-base">{t('profile.passwordTitle')}</CardTitle>
          <ChangePasswordForm />
        </Card>
      )}
      <Card className="space-y-2">
        <p className="text-sm">
          <Link href="/privacy" className="text-primary underline underline-offset-2">
            {t('legal.privacy')}
          </Link>{' '}
          ·{' '}
          <Link href="/terms" className="text-primary underline underline-offset-2">
            {t('legal.terms')}
          </Link>
        </p>
        <DeleteAccountForm hasPassword={!!account.passwordHash} />
      </Card>
    </div>
  );
}
