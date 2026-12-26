import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { ROLES } from '@/lib/auth/roles';
import { listUsers } from '@/lib/services/admin';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input, Select } from '@/components/ui/input';
import { Table, Td, Th } from '@/components/ui/table';
import {
  approveStaffAction,
  confirmPurchaseAction,
  rejectPurchaseAction,
  setRoleAction,
} from '../actions';
import { db } from '@/lib/db';
import { pendingPurchases } from '@/lib/services/subscriptions';
import { loc } from '@/lib/utils';
import { pageTitle } from '@/lib/page-title';
import { ResetLinkButton } from '@/components/account/reset-link-button';

export const generateMetadata = pageTitle('nav.users');

export default async function AdminUsers({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations();
  const q = (await searchParams).q ?? '';
  const [users, pending, staff] = await Promise.all([
    listUsers(q),
    pendingPurchases(),
    db.profile.findMany({
      where: { approved: false },
      include: { user: { select: { email: true, createdAt: true } } },
      take: 100,
    }),
  ]);
  const money = new Intl.NumberFormat(locale);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('adminq.users')}</h1>
      {staff.length > 0 && (
        <Card className="space-y-2 border-warning/50" data-testid="pending-staff">
          <p className="font-semibold">{t('staff.title', { n: staff.length })}</p>
          <p className="text-sm text-muted-foreground">{t('staff.hint')}</p>
          <ul className="divide-y divide-border text-sm">
            {staff.map((p) => (
              <li key={p.userId} className="flex flex-wrap items-center gap-2 py-2">
                <span className="mr-auto">
                  <b>{p.displayName}</b> ({p.user.email}) — {t(`roles.${p.role}`)}
                </span>
                <form action={approveStaffAction.bind(null, p.userId)}>
                  <Button size="sm" type="submit" data-testid="approve-staff">
                    {t('staff.approve')}
                  </Button>
                </form>
              </li>
            ))}
          </ul>
        </Card>
      )}
      {pending.length > 0 && (
        <Card className="space-y-2 border-warning/50" data-testid="pending-purchases">
          <p className="font-semibold">{t('payments.pendingTitle', { n: pending.length })}</p>
          <p className="text-sm text-muted-foreground">{t('payments.pendingHint')}</p>
          <ul className="divide-y divide-border text-sm">
            {pending.map((p) => (
              <li
                key={p.id}
                className="flex flex-wrap items-center gap-2 py-2"
                data-testid="pending-row"
              >
                <span className="mr-auto">
                  <b>{p.user.profile?.displayName}</b> ({p.user.email ?? p.user.username}) —{' '}
                  {loc(p.product.title, locale)}, {money.format(p.pricePaid ?? p.product.price)}{' '}
                  so&apos;m
                  {p.promoCode && <span className="text-muted-foreground"> ({p.promoCode})</span>}
                </span>
                <form action={confirmPurchaseAction.bind(null, p.id)}>
                  <Button size="sm" type="submit" data-testid="confirm-purchase">
                    {t('payments.confirm')}
                  </Button>
                </form>
                <form action={rejectPurchaseAction.bind(null, p.id)}>
                  <Button size="sm" variant="ghost" type="submit">
                    {t('payments.reject')}
                  </Button>
                </form>
              </li>
            ))}
          </ul>
        </Card>
      )}
      <form className="flex max-w-sm gap-2">
        <Input
          name="q"
          defaultValue={q}
          placeholder={t('adminq.search')}
          aria-label={t('adminq.search')}
        />
        <Button type="submit" variant="outline">
          {t('adminq.search')}
        </Button>
      </form>
      <Card>
        <Table>
          <thead>
            <tr>
              <Th>{t('auth.name')}</Th>
              <Th>{t('auth.loginField')}</Th>
              <Th>{t('adminq.plan')}</Th>
              <Th>{t('adminq.role')}</Th>
              <Th>{t('adminq.password')}</Th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <Td>{u.profile?.displayName}</Td>
                <Td className="text-xs">{u.email ?? u.username}</Td>
                <Td>{u.subscription?.tier ?? 'free'}</Td>
                <Td>
                  <form action={setRoleAction} className="flex gap-1">
                    <input type="hidden" name="userId" value={u.id} />
                    <Select
                      name="role"
                      defaultValue={u.profile?.role}
                      className="h-8 w-36"
                      aria-label={t('adminq.role')}
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {t(`roles.${r}`)}
                        </option>
                      ))}
                    </Select>
                    <Button size="sm" variant="ghost" type="submit">
                      {t('adminq.save')}
                    </Button>
                  </form>
                </Td>
                <Td>
                  <ResetLinkButton userId={u.id} />
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}
