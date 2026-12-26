import 'server-only';
import { cache } from 'react';
import { adminAlerts } from '@/lib/services/admin-alerts';
import { navGroupsForRole, type NavGroup } from './nav-items';

/** The role's menu; for an administrator with the number of payments and teachers waiting. */
export const navGroupsFor = cache(async (role: string): Promise<NavGroup[]> => {
  const groups = navGroupsForRole(role);
  if (role !== 'admin') return groups;
  const { total } = await adminAlerts();
  return groups.map((g) => ({
    ...g,
    items: g.items.map((i) => (i.href === '/admin/users' ? { ...i, badge: total } : i)),
  }));
});
