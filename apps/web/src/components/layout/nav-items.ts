export interface NavItem {
  href: string;
  key: string;
}

/** Navigation items per role. Keys are message ids under `nav`. */
export function navForRole(role: string): NavItem[] {
  switch (role) {
    case 'parent':
      return [{ href: '/parent', key: 'children' }];
    case 'teacher':
    case 'center_admin':
      return [
        { href: '/teacher', key: 'groups' },
        { href: '/teacher/schedule', key: 'schedule' },
        { href: '/board', key: 'board' },
      ];
    case 'admin':
      return [
        { href: '/admin', key: 'content' },
        { href: '/admin/kb', key: 'kb' },
        { href: '/admin/jobs', key: 'jobs' },
        { href: '/admin/lessons', key: 'lessons' },
        { href: '/admin/courses', key: 'courses' },
        { href: '/admin/books', key: 'books' },
        { href: '/admin/usage', key: 'usage' },
        { href: '/admin/products', key: 'products' },
        { href: '/admin/users', key: 'users' },
      ];
    default:
      return [
        { href: '/dashboard', key: 'dashboard' },
        { href: '/path', key: 'path' },
        { href: '/programs', key: 'programs' },
        { href: '/courses', key: 'courses' },
        { href: '/map', key: 'map' },
        { href: '/diagnostic', key: 'diagnostic' },
        { href: '/homework', key: 'homework' },
        { href: '/mock', key: 'mock' },
        { href: '/schedule', key: 'schedule' },
        { href: '/plans', key: 'plans' },
        { href: '/guide', key: 'guide' },
        { href: '/board', key: 'board' },
        { href: '/profile', key: 'profile' },
      ];
  }
}
