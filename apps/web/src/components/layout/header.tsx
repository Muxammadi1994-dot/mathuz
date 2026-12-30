import { getTranslations } from 'next-intl/server';
import { Flame, LogOut } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { getCurrentUser } from '@/lib/auth/session';
import { logoutAction } from '@/app/[locale]/(auth)/actions';
import { Button } from '@/components/ui/button';
import { LocaleSwitcher } from './locale-switcher';
import { ThemeToggle } from './theme-toggle';
import { MobileMenu } from './app-nav';
import { navGroupsFor } from './nav-user';

/**
 * Top bar. Signed in: menu button (phones), language, theme, streak, log out — the sections live in the sidebar.
 * Guests: logo + language + theme + log in.
 */
export async function Header() {
  const user = await getCurrentUser();
  const t = await getTranslations();
  const appName = t('common.appName');
  return (
    <header className="sticky top-0 z-30 border-b print:hidden border-border bg-background/85 backdrop-blur">
      <div className="flex h-14 items-center gap-2 px-4">
        {user && <MobileMenu groups={await navGroupsFor(user.role)} appName={appName} />}
        <Link
          href="/"
          className={`flex items-center gap-1.5 font-bold text-primary ${user ? 'lg:hidden' : ''}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- a 2 kB static SVG mark */}
          <img src="/icons/mark.svg" alt="" width={24} height={24} className="h-6 w-6" />
          {appName}
        </Link>
        {!user && (
          <nav
            aria-label={t('public.nav.catalog')}
            className="ml-4 hidden items-center gap-4 text-sm text-muted-foreground md:flex"
          >
            <Link href="/catalog" className="hover:text-primary">
              {t('public.nav.catalog')}
            </Link>
            <Link href="/#ustozlar" className="hover:text-primary">
              {t('public.nav.teachers')}
            </Link>
            <Link href="/samples" className="hover:text-primary">
              {t('public.nav.samples')}
            </Link>
            <Link href="/pricing" className="hover:text-primary">
              {t('public.nav.pricing')}
            </Link>
            <Link href="/faq" className="hover:text-primary">
              {t('public.nav.faq')}
            </Link>
          </nav>
        )}
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          {user?.role === 'student' && (
            <span
              className="hidden items-center gap-1 rounded-full bg-warning/10 px-2 py-1 text-sm font-medium text-warning sm:flex"
              title={t('common.streak', { count: user.streak })}
              data-testid="streak-badge"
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
    </header>
  );
}
