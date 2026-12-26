import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { adminAlerts } from '@/lib/services/admin-alerts';
import { paymentContact } from '@/lib/settings';
import { manualOffered, paymentMode } from '@/lib/payments';
import { Card } from '@/components/ui/card';

/** Top of the admin's home page: what needs a person today. Empty when nothing waits. */
export async function AdminAlerts() {
  const [t, a, c] = await Promise.all([
    getTranslations('adminAlerts'),
    adminAlerts(),
    paymentContact(),
  ]);
  const noCard = paymentMode() === 'manual' && manualOffered(c.card) && !c.card;
  const rows = [
    a.payments > 0 && { href: '/admin/users', text: t('payments', { n: a.payments }) },
    a.staff > 0 && { href: '/admin/users', text: t('staff', { n: a.staff }) },
    noCard && { href: '/admin/products', text: t('noCard') },
  ].filter((x): x is { href: string; text: string } => !!x);
  if (!rows.length) return null;
  return (
    <Card className="space-y-1 border-warning/50" data-testid="admin-alerts">
      {rows.map((r) => (
        <Link
          key={r.text}
          href={r.href}
          className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-sm font-medium hover:bg-muted"
        >
          <span>{r.text}</span>
          <span className="shrink-0 text-primary">{t('open')} →</span>
        </Link>
      ))}
    </Card>
  );
}
