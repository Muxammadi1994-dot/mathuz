import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { ROLES } from '@/lib/auth/roles';
import { listUsers } from '@/lib/services/admin';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input, Select } from '@/components/ui/input';
import { Table, Td, Th } from '@/components/ui/table';
import { setRoleAction } from '../actions';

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
  const users = await listUsers(q);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('adminq.users')}</h1>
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
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}
