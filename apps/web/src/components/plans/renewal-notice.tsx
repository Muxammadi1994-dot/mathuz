import { getTranslations } from 'next-intl/server';
import { subscribeAction } from '@/app/[locale]/(app)/plans/actions';
import { Link } from '@/i18n/navigation';
import { formatDate } from '@/lib/dates';
import { endingPlans } from '@/lib/services/renewals';
import { loc } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';

/**
 * "Your plan ends on …" with one button: it orders the same plan again and opens the payment buttons (/plans#pay).
 * Shown to the student and to their parents; nothing while no paid plan is about to end.
 */
export async function RenewalNotice({
  students,
  locale,
}: {
  students: { id: string; name?: string | null }[];
  locale: string;
}) {
  const plans = await endingPlans(students.map((s) => s.id));
  if (!plans.length) return null;
  const t = await getTranslations('renewal');
  return plans.map((p) => {
    const name = students.find((s) => s.id === p.userId)?.name;
    const args = {
      plan: loc(p.product.title, locale),
      date: formatDate(p.validUntil, locale),
      name: name ?? '',
    };
    const query = name ? { child: p.userId } : {};
    return (
      <div
        key={p.id}
        role="status"
        className="flex flex-wrap items-center gap-3 rounded-2xl border border-warning/50 bg-warning/10 p-4"
        data-testid="renewal-notice"
      >
        <div className="min-w-48 flex-1">
          <p className="font-medium">
            {t(p.ended ? (name ? 'endedChild' : 'ended') : name ? 'soonChild' : 'soon', args)}
          </p>
          <p className="text-sm text-muted-foreground">{t(p.ended ? 'endedHint' : 'hint')}</p>
        </div>
        {p.ordered ? (
          <Link
            href={{ pathname: '/plans', query, hash: 'pay' }}
            className={buttonVariants({ size: 'sm' })}
            data-testid="renew-pay"
          >
            {t('pay')}
          </Link>
        ) : p.renewable ? (
          <form action={subscribeAction.bind(null, p.productId, p.userId)}>
            <Button type="submit" size="sm" data-testid="renew">
              {t('extend')}
            </Button>
          </form>
        ) : (
          <Link href={{ pathname: '/plans', query }} className={buttonVariants({ size: 'sm' })}>
            {t('choose')}
          </Link>
        )}
      </div>
    );
  });
}
