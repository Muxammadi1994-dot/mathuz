export const ROLES = ['student', 'parent', 'teacher', 'center_admin', 'admin'] as const;
export type AppRole = (typeof ROLES)[number];

/** Roles that a person may choose when self-registering. */
export const SELF_REGISTER_ROLES: AppRole[] = ['student', 'parent', 'teacher', 'center_admin'];

export const MIN_SELF_REGISTER_AGE = 13;

export function ageFromBirthYear(birthYear: number, now = new Date()): number {
  return now.getUTCFullYear() - birthYear;
}

/** Children under 13 must be registered by a parent or teacher (child safety). */
export function canSelfRegister(
  role: AppRole,
  birthYear: number | undefined,
  now = new Date(),
): boolean {
  if (!SELF_REGISTER_ROLES.includes(role)) return false;
  if (role !== 'student') return true;
  if (birthYear === undefined) return false;
  return ageFromBirthYear(birthYear, now) >= MIN_SELF_REGISTER_AGE;
}

export function homePathForRole(role: string): string {
  switch (role) {
    case 'parent':
      return '/parent';
    case 'teacher':
    case 'center_admin':
      return '/teacher';
    case 'admin':
      return '/admin';
    default:
      return '/dashboard';
  }
}

/** Who studies here for themselves: students, and teachers preparing for attestation or SAT. */
export const LEARNER_ROLES: AppRole[] = ['student', 'teacher', 'center_admin'];
export const isLearner = (role: string) => (LEARNER_ROLES as string[]).includes(role);

export const STAFF_ROLES: AppRole[] = ['teacher', 'center_admin', 'admin'];
export const isStaff = (role: string) => (STAFF_ROLES as string[]).includes(role);
