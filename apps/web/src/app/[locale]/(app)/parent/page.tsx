import { getTranslations, setRequestLocale } from 'next-intl/server';
import { programOptions } from '@/lib/services/curriculum';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { listChildren, weeklyReport } from '@/lib/services/family';
import { activeEntitlements } from '@/lib/services/subscriptions';
import { formatDate } from '@/lib/dates';
import { loc } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { AddChildForm } from '@/components/parent/add-child-form';
import { RenewalNotice } from '@/components/plans/renewal-notice';
import { pageTitle } from '@/lib/page-title';
import { ChildPasswordForm } from '@/components/account/child-password-form';

export const generateMetadata = pageTitle('nav.children');

export default async function ParentHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['parent']);
  const t = await getTranslations();
  const children = await listChildren(user.id);
  const reports = await Promise.all(children.map((c) => weeklyReport(c.id)));
  const plans = await Promise.all(children.map((c) => activeEntitlements(c.id)));
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">{t('parent.title')}</h1>
      <RenewalNotice
        students={children.map((c) => ({ id: c.id, name: c.profile?.displayName }))}
        locale={locale}
      />
      {children.length === 0 && <p className="text-muted-foreground">{t('parent.none')}</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {children.map((c, i) => {
          const r = reports[i]!;
          return (
            <Card key={c.id} className="space-y-2" data-testid="child-card">
              <p className="font-semibold">{c.profile?.displayName}</p>
              <p className="text-sm text-muted-foreground">
                {c.username ?? c.email} · {t('common.streak', { count: r.streak })} ·{' '}
                {t('common.xp', { count: r.xp })}
              </p>
              <p className="text-sm">
                {t('parent.questions')}: {r.questions} · {t('parent.accuracy')}:{' '}
                {Math.round(r.accuracy * 100)}%
              </p>
              <p className="text-sm" data-testid="child-plan">
                {t('nav.plans')}:{' '}
                {plans[i]!.length
                  ? plans[i]!.map(
                      (p) =>
                        `${loc(p.product.title, locale)} (${t('plans.until', { date: formatDate(p.validUntil, locale) })})`,
                    ).join(', ')
                  : t('plans.free')}{' '}
                ·{' '}
                <Link
                  href={{ pathname: '/plans', query: { child: c.id } }}
                  className="text-primary underline underline-offset-2"
                >
                  {t('homework.choosePlan')}
                </Link>
              </p>
              <Link
                href={`/parent/child/${c.id}`}
                className="text-sm text-primary underline underline-offset-2"
              >
                {t('parent.report')} →
              </Link>
              {c.username && <ChildPasswordForm childId={c.id} />}
            </Card>
          );
        })}
      </div>
      <Card className="space-y-3">
        <CardTitle className="text-base">{t('parent.addChild')}</CardTitle>
        <p className="text-sm text-muted-foreground">{t('parent.childNote')}</p>
        <AddChildForm tracks={await programOptions(locale)} />
      </Card>
    </div>
  );
}
