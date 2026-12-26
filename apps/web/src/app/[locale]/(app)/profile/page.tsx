import { inviteUrl, referralCode, referralStats } from '@/lib/services/referral';
import { INVITE_PERCENT, REFERRAL_DAYS } from '@/lib/pricing';
import { CopyButton } from '@/components/ui/copy-button';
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
import { OfferLinks } from '@/components/legal/offer-links';
import { DeleteAccountForm } from './delete-account-form';
import { Button } from '@/components/ui/button';
import { botConfigured } from '@/lib/telegram/api';
import { pageTitle } from '@/lib/page-title';
import { connectTelegramAction, disconnectTelegramAction } from './actions';

export const generateMetadata = pageTitle('nav.profile');

export default async function Profile({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const invite =
    user.role === 'student'
      ? {
          url: inviteUrl(locale, await referralCode(user.id)),
          stats: await referralStats(user.id),
        }
      : null;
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
      {user.role === 'student' && invite && (
        <Card className="space-y-2" data-testid="invite-card">
          <CardTitle className="text-base">{t('profile.inviteTitle')}</CardTitle>
          <p className="text-sm text-muted-foreground">
            {t('profile.inviteText', { percent: INVITE_PERCENT, days: REFERRAL_DAYS })}
          </p>
          <div className="flex items-center gap-2">
            <input
              readOnly
              value={invite.url}
              aria-label={t('profile.inviteTitle')}
              className="h-9 min-w-0 flex-1 rounded-lg border border-border bg-muted px-2 text-sm"
              data-testid="invite-link"
            />
            <CopyButton
              text={invite.url}
              label={t('teacher.copyLink')}
              done={t('teacher.copied')}
            />
          </div>
          <p className="text-xs text-muted-foreground" data-testid="invite-stats">
            {t('profile.inviteStats', {
              invited: invite.stats.invited,
              paid: invite.stats.rewarded,
              days: invite.stats.bonusDays,
            })}
          </p>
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
                  `profile.tgWhat.${user.role === 'admin' ? 'admin' : user.role === 'parent' ? 'parent' : user.role === 'teacher' || user.role === 'center_admin' ? 'teacher' : 'student'}`,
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
                  `profile.tgWhat.${user.role === 'admin' ? 'admin' : user.role === 'parent' ? 'parent' : user.role === 'teacher' || user.role === 'center_admin' ? 'teacher' : 'student'}`,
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
          <OfferLinks before=" · " />
        </p>
        <DeleteAccountForm hasPassword={!!account.passwordHash} />
      </Card>
    </div>
  );
}
