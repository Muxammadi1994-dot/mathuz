import 'server-only';
import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { getCurrentUser, type CurrentUser } from './session';
import { isLearner, type AppRole } from './roles';

/** Ensures a signed-in user (optionally with one of the given roles); redirects otherwise. */
export async function requireUser(roles?: AppRole[]): Promise<CurrentUser> {
  const user = await getCurrentUser();
  const locale = await getLocale();
  if (!user) redirect(`/${locale}/login`);
  if (roles && !roles.includes(user.role) && user.role !== 'admin')
    redirect(`/${locale}/forbidden`);
  // a teacher/centre account works with children only after an admin approved it
  if (roles && !user.approved && (user.role === 'teacher' || user.role === 'center_admin'))
    redirect(`/${locale}/pending`);
  return user;
}

/**
 * A person studying for themselves: a student, or a teacher preparing for their own exam (attestation, SAT).
 * Unlike requireUser(['teacher']) a new teacher needs no approval here: approval is about access to children.
 */
export async function requireLearner(): Promise<CurrentUser> {
  const user = await requireUser();
  if (!isLearner(user.role) && user.role !== 'admin') redirect(`/${await getLocale()}/forbidden`);
  return user;
}
