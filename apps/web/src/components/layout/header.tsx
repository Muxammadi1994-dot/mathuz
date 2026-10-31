import { getTranslations } from 'next-intl/server';
import { Flame, LogOut, Sparkles } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getCurrentUser } from '@/lib/auth/session';
import { logoutAction } from '@/app/[locale]/(auth)/actions';
import { Button } from '@/components/ui/button';
import { LocaleSwitcher } from './locale-switcher';
import { ThemeToggle } from './theme-toggle';
import { navForRole } from './nav-items';

export async function Header() {
  const user = await getCurrentUser();
  const t = await getTranslations();
  const items = user ? navForRole(user.role) : [];
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
        <Link href="/" className="flex items-center gap-1.5 font-bold text-primary">
          <Sparkles className="h-5 w-5" aria-hidden />
          {t('common.appName')}
        </Link>
        <nav aria-label="main" className="hidden gap-1 md:flex">
          {items.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="rounded-lg px-3 py-1.5 text-sm hover:bg-muted"
            >
              {t(`nav.${i.key}`)}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {user?.role === 'student' && (
            <span
              className="hidden items-center gap-1 text-sm text-warning sm:flex"
              title={t('common.streak', { count: user.streak })}
            >
              <Flame className="h-4 w-4" aria-hidden /> {user.streak}
            </span>
          )}
          <LocaleSwitcher />
          <ThemeToggle />
          {user ? (
            <form action={logoutAction}>
              <Button
                variant="ghost"
                size="icon"
                type="submit"
                aria-label={t('common.logout')}
                title={t('common.logout')}
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </form>
          ) : (
            <Button asChild size="sm">
              <Link href="/login">{t('landing.login')}</Link>
            </Button>
          )}
        </div>
      </div>
      {items.length > 0 && (
        <nav
          aria-label="mobile"
          className="flex gap-1 overflow-x-auto border-t border-border px-2 py-1 md:hidden"
        >
          {items.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="shrink-0 rounded-lg px-3 py-1.5 text-sm hover:bg-muted"
            >
              {t(`nav.${i.key}`)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
