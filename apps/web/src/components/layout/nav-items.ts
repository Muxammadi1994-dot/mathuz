export interface NavItem {
  href: string;
  /** message id under `nav` */
  key: string;
  /** lucide icon name (see nav-icons.tsx) */
  icon: string;
  /** shown in the phone's bottom bar */
  primary?: boolean;
  /** things waiting there (shown as a small number) */
  badge?: number;
}

export interface NavGroup {
  /** message id under `navGroup` (empty = no heading) */
  key: string;
  items: NavItem[];
}

/** Navigation per role, grouped as on a school timetable: learn / practise / lessons / account. */
export function navGroupsForRole(role: string): NavGroup[] {
  switch (role) {
    case 'parent':
      return [
        { key: '', items: [{ href: '/parent', key: 'children', icon: 'users', primary: true }] },
        {
          key: 'account',
          items: [
            { href: '/plans', key: 'plans', icon: 'card', primary: true },
            { href: '/guide', key: 'guide', icon: 'help' },
            { href: '/profile', key: 'profile', icon: 'user', primary: true },
          ],
        },
      ];
    case 'teacher':
    case 'center_admin':
      return [
        {
          key: 'teach',
          items: [
            { href: '/teacher', key: 'groups', icon: 'users', primary: true },
            { href: '/teacher/schedule', key: 'schedule', icon: 'calendar', primary: true },
            { href: '/board', key: 'board', icon: 'pen', primary: true },
            // the lessons themselves: preview a board lesson before teaching the topic or giving it as homework
            { href: '/map', key: 'map', icon: 'map' },
            { href: '/teacher/earnings', key: 'earnings', icon: 'wallet' },
          ],
        },
        {
          // the teacher as a learner: their own attestation and SAT certificate
          key: 'growth',
          items: [
            { href: '/attestatsiya', key: 'attestation', icon: 'award' },
            { href: '/sat', key: 'sat', icon: 'globe' },
            { href: '/mock', key: 'mock', icon: 'timer' },
            { href: '/plans', key: 'plans', icon: 'card' },
          ],
        },
        {
          key: 'account',
          items: [
            { href: '/guide', key: 'guide', icon: 'help' },
            { href: '/profile', key: 'profile', icon: 'user', primary: true },
          ],
        },
      ];
    case 'admin':
      return [
        {
          key: 'content',
          items: [
            { href: '/admin', key: 'content', icon: 'file', primary: true },
            { href: '/admin/kb', key: 'kb', icon: 'network' },
            { href: '/admin/lessons', key: 'lessons', icon: 'presentation', primary: true },
            { href: '/admin/courses', key: 'courses', icon: 'library' },
            { href: '/admin/books', key: 'books', icon: 'book' },
          ],
        },
        {
          key: 'preview',
          items: [
            { href: '/map', key: 'map', icon: 'map' },
            { href: '/programs', key: 'programs', icon: 'target' },
            { href: '/courses', key: 'studentCourses', icon: 'library' },
          ],
        },
        {
          key: 'system',
          items: [
            { href: '/admin/jobs', key: 'jobs', icon: 'list' },
            { href: '/admin/analytics', key: 'analytics', icon: 'chart', primary: true },
            { href: '/admin/usage', key: 'usage', icon: 'wallet' },
            { href: '/admin/products', key: 'products', icon: 'tags' },
            { href: '/admin/payments', key: 'payments', icon: 'wallet' },
            { href: '/admin/errors', key: 'errors', icon: 'alert' },
            { href: '/admin/legal', key: 'legal', icon: 'file' },
            { href: '/admin/promo', key: 'promo', icon: 'tags' },
            { href: '/admin/users', key: 'users', icon: 'userCog', primary: true },
            { href: '/admin/teachers', key: 'teachers', icon: 'users' },
            { href: '/guide', key: 'guide', icon: 'help' },
            { href: '/profile', key: 'profile', icon: 'user' },
          ],
        },
      ];
    default:
      return [
        {
          key: 'learn',
          items: [
            { href: '/dashboard', key: 'dashboard', icon: 'home', primary: true },
            { href: '/path', key: 'path', icon: 'route', primary: true },
            { href: '/map', key: 'map', icon: 'map', primary: true },
            { href: '/courses', key: 'courses', icon: 'library' },
            { href: '/programs', key: 'programs', icon: 'target' },
          ],
        },
        {
          key: 'practice',
          items: [
            { href: '/diagnostic', key: 'diagnostic', icon: 'stethoscope' },
            { href: '/homework', key: 'homework', icon: 'clipboard' },
            { href: '/mock', key: 'mock', icon: 'timer' },
            { href: '/sat', key: 'sat', icon: 'globe' },
            { href: '/proofs', key: 'proofs', icon: 'scroll' },
            { href: '/board', key: 'board', icon: 'pen' },
          ],
        },
        {
          key: 'lessons',
          items: [
            { href: '/schedule', key: 'schedule', icon: 'calendar', primary: true },
            { href: '/plans', key: 'plans', icon: 'card' },
          ],
        },
        {
          key: 'account',
          items: [
            { href: '/guide', key: 'guide', icon: 'help' },
            { href: '/profile', key: 'profile', icon: 'user' },
          ],
        },
      ];
  }
}

/** Flat list (kept for callers that only need the links). */
export function navForRole(role: string): NavItem[] {
  return navGroupsForRole(role).flatMap((g) => g.items);
}
