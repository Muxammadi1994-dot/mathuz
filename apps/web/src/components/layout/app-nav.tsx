'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslations } from 'next-intl';
import { ChevronsLeft, ChevronsRight, Menu, MoreHorizontal, Sparkles, X } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { NAV_ICONS } from './nav-icons';
import type { NavGroup, NavItem } from './nav-items';

export const SIDEBAR_COOKIE = 'om_sidebar';
/** Other components (e.g. the lesson's focus button) can collapse the sidebar: window.dispatchEvent(new Event(…)). */
export const SIDEBAR_COLLAPSE_EVENT = 'om:sidebar-collapse';

function isActive(path: string, href: string) {
  return path === href || (href !== '/' && path.startsWith(`${href}/`));
}

function useActiveHref(groups: NavGroup[]) {
  const path = usePathname();
  // the most specific match wins (/teacher/schedule over /teacher)
  const all = groups.flatMap((g) => g.items).filter((i) => isActive(path, i.href));
  return all.sort((a, b) => b.href.length - a.href.length)[0]?.href;
}

function NavBadge({ n, className }: { n: number; className?: string }) {
  return (
    <span
      className={cn(
        'min-w-4 rounded-full bg-danger px-1 text-center text-[10px] font-semibold leading-4 text-white',
        className,
      )}
      data-testid="nav-badge"
    >
      {n > 99 ? '99+' : n}
    </span>
  );
}

function Item({
  item,
  active,
  collapsed,
  onClick,
}: {
  item: NavItem;
  active: boolean;
  collapsed?: boolean;
  onClick?: () => void;
}) {
  const t = useTranslations('nav');
  const Icon = NAV_ICONS[item.icon] ?? Sparkles;
  return (
    <Link
      href={item.href}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      title={collapsed ? t(item.key as never) : undefined}
      className={cn(
        'flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors',
        active
          ? 'bg-primary/10 font-medium text-primary'
          : 'text-foreground/80 hover:bg-muted hover:text-foreground',
        collapsed && 'justify-center px-0',
      )}
    >
      <Icon className="h-5 w-5 shrink-0" aria-hidden />
      {!collapsed && <span className="truncate">{t(item.key as never)}</span>}
      {!!item.badge && !collapsed && <NavBadge n={item.badge} className="ml-auto" />}
    </Link>
  );
}

function Groups({
  groups,
  collapsed,
  onNavigate,
}: {
  groups: NavGroup[];
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const tg = useTranslations('navGroup');
  const active = useActiveHref(groups);
  return (
    <div className="space-y-4">
      {groups.map((g, i) => (
        <div key={g.key || i} className="space-y-1">
          {g.key && !collapsed && (
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {tg(g.key as never)}
            </p>
          )}
          {g.key && collapsed && i > 0 && <hr className="mx-3 border-border" />}
          {g.items.map((it) => (
            <Item
              key={it.href}
              item={it}
              active={active === it.href}
              collapsed={collapsed}
              onClick={onNavigate}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Desktop: a left column that collapses to icons (remembered in a cookie). */
export function Sidebar({
  groups,
  initialCollapsed,
  appName,
}: {
  groups: NavGroup[];
  initialCollapsed: boolean;
  appName: string;
}) {
  const t = useTranslations('common');
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const set = (v: boolean) => {
    setCollapsed(v);
    document.cookie = `${SIDEBAR_COOKIE}=${v ? '1' : '0'}; path=/; max-age=31536000; samesite=lax`;
  };
  useEffect(() => {
    const h = () => set(true);
    window.addEventListener(SIDEBAR_COLLAPSE_EVENT, h);
    return () => window.removeEventListener(SIDEBAR_COLLAPSE_EVENT, h);
  }, []);
  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-dvh shrink-0 flex-col border-r print:hidden border-border bg-card/60 backdrop-blur transition-[width] duration-200 lg:flex',
        collapsed ? 'w-[72px]' : 'w-64',
      )}
      data-testid="sidebar"
      data-collapsed={collapsed}
    >
      <div className={cn('flex h-14 items-center gap-2 px-4', collapsed && 'justify-center px-0')}>
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-primary"
          aria-label={appName}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- a 2 kB static SVG mark */}
          <img src="/icons/mark.svg" alt="" width={32} height={32} className="h-8 w-8" />
          {!collapsed && <span className="text-lg tracking-tight">{appName}</span>}
        </Link>
      </div>
      <nav aria-label="main" className="flex-1 overflow-y-auto px-3 py-2">
        <Groups groups={groups} collapsed={collapsed} />
      </nav>
      <button
        type="button"
        onClick={() => set(!collapsed)}
        className="m-3 flex items-center justify-center gap-2 rounded-xl border border-border py-2 text-xs text-muted-foreground hover:bg-muted"
        aria-label={collapsed ? t('expandMenu') : t('collapseMenu')}
        data-testid="sidebar-toggle"
      >
        {collapsed ? <ChevronsRight className="h-4 w-4" /> : <ChevronsLeft className="h-4 w-4" />}
        {!collapsed && t('collapseMenu')}
      </button>
    </aside>
  );
}

/** Phone/tablet: menu button + slide-in drawer with every section. */
export function MobileMenu({ groups, appName }: { groups: NavGroup[]; appName: string }) {
  const t = useTranslations('common');
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const h = () => setOpen(true);
    window.addEventListener('om:open-menu', h);
    return () => window.removeEventListener('om:open-menu', h);
  }, []);
  return (
    <>
      <button
        type="button"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted lg:hidden"
        onClick={() => setOpen(true)}
        aria-label={t('menu')}
        data-testid="menu-open"
      >
        <Menu className="h-5 w-5" />
      </button>
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t('menu')}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/40"
              aria-label={t('close')}
              onClick={() => setOpen(false)}
            />
            <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-card shadow-xl">
              <div className="flex h-14 items-center justify-between border-b border-border px-4">
                <span className="flex items-center gap-2 font-bold text-primary">
                  {/* eslint-disable-next-line @next/next/no-img-element -- a 2 kB static SVG mark */}
                  <img src="/icons/mark.svg" alt="" width={24} height={24} className="h-6 w-6" />{' '}
                  {appName}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 hover:bg-muted"
                  aria-label={t('close')}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav aria-label="mobile" className="flex-1 overflow-y-auto p-3">
                <Groups groups={groups} onNavigate={() => setOpen(false)} />
              </nav>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

/** Phone: bottom tab bar with the main sections + "More" (opens the drawer). */
export function BottomBar({ groups }: { groups: NavGroup[] }) {
  const t = useTranslations('nav');
  const tc = useTranslations('common');
  const active = useActiveHref(groups);
  const path = usePathname();
  const items = groups
    .flatMap((g) => g.items)
    .filter((i) => i.primary)
    .slice(0, 4);
  // a board lesson needs the whole phone screen (its own controls sit at the bottom)
  if (/\/stage\/|\/courses\/[^/]+\/lesson\//.test(path)) return null;
  return (
    <nav
      aria-label="tabs"
      className="fixed inset-x-0 bottom-0 z-40 border-t print:hidden border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      data-testid="bottom-bar"
    >
      <ul className="mx-auto flex max-w-lg">
        {items.map((it) => {
          const Icon = NAV_ICONS[it.icon] ?? Sparkles;
          const on = active === it.href;
          return (
            <li key={it.href} className="flex-1">
              <Link
                href={it.href}
                aria-current={on ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center gap-0.5 py-2 text-[11px]',
                  on ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                <span className="relative">
                  <Icon className="h-5 w-5" aria-hidden />
                  {!!it.badge && <NavBadge n={it.badge} className="absolute -right-3 -top-1.5" />}
                </span>
                <span className="max-w-full truncate px-1">{t(it.key as never)}</span>
              </Link>
            </li>
          );
        })}
        <li className="flex-1">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('om:open-menu'))}
            className="flex w-full flex-col items-center gap-0.5 py-2 text-[11px] text-muted-foreground"
          >
            <MoreHorizontal className="h-5 w-5" aria-hidden />
            {tc('more')}
          </button>
        </li>
      </ul>
    </nav>
  );
}
