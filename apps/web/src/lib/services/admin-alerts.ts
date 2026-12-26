import 'server-only';
import { db } from '../db';

/** What waits for the administrator right now: payments to confirm and teachers to approve. */
export async function adminAlerts() {
  const [payments, staff] = await Promise.all([
    db.userProduct.count({ where: { status: 'pending' } }),
    db.profile.count({ where: { approved: false } }),
  ]);
  return { payments, staff, total: payments + staff };
}
