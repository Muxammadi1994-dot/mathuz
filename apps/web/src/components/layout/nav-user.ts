import 'server-only';
import { cache } from 'react';
import { openErrorCount } from '@/lib/errors';
import { adminAlerts } from '@/lib/services/admin-alerts';
import { navGroupsForRole, type NavGroup } from './nav-items';

/** The role's menu; for an administrator with the number of payments and teachers waiting. */
export const navGroupsFor = cache(async (role: string): Promise<NavGroup[]> => {
  const groups = navGroupsForRole(role);
  if (role !== 'admin') return groups;
  const [{ total }, errors] = await Promise.all([adminAlerts(), openErrorCount()]);
  const badges: Record<string, number> = { '/admin/users': total, '/admin/errors': errors };
  return groups.map((g) => ({
    ...g,
    items: g.items.map((i) => (i.href in badges ? { ...i, badge: badges[i.href] } : i)),
  }));
});
