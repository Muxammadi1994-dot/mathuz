import 'server-only';
import { db } from '../db';
import { manualOffered } from '../payments';
import { paymentContact } from '../settings';

/**
 * What waits for the administrator right now: payments to confirm and teachers to approve. With online payment
 * only, an unpaid order waits for its buyer, not for the administrator.
 */
export async function adminAlerts() {
  const manual = manualOffered((await paymentContact()).card);
  const [payments, staff] = await Promise.all([
    manual ? db.userProduct.count({ where: { status: 'pending' } }) : 0,
    db.profile.count({ where: { approved: false } }),
  ]);
  return { payments, staff, total: payments + staff };
}
