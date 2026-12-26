import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { cookies, headers } from 'next/headers';
import { Header } from '@/components/layout/header';
import { BottomBar, SIDEBAR_COOKIE, Sidebar } from '@/components/layout/app-nav';
import { navGroupsFor } from '@/components/layout/nav-user';
import { getCurrentUser } from '@/lib/auth/session';
import { themeInitScript } from '@/components/layout/theme-toggle';
import { readAiConfig } from '@mathuz/ai';
import { clientErrorScript } from '@/lib/client-errors';
import { publicOrigin } from '@/lib/origin';
import '../globals.css';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'common' });
  return {
    // qidiruv tizimlari va ulashish uchun to'liq manzillar (canonical, hreflang, og) shu manzildan quriladi
    metadataBase: new URL(await publicOrigin()),
    title: { default: t('appName'), template: `%s · ${t('appName')}` },
    description: t('tagline'),
    openGraph: {
      siteName: t('appName'),
      title: t('appName'),
      description: t('tagline'),
      locale,
      type: 'website',
      images: [{ url: `/og/${locale}.png`, width: 1200, height: 630, alt: t('tagline') }],
    },
    twitter: { card: 'summary_large_image', images: [`/og/${locale}.png`] },
    appleWebApp: { capable: true, title: t('appName'), statusBarStyle: 'default' },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f8fb' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1218' },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations('common');
  const mock = readAiConfig().mock;
  const user = await getCurrentUser();
  const groups = user ? await navGroupsFor(user.role) : [];
  const collapsed = (await cookies()).get(SIDEBAR_COOKIE)?.value === '1';
  // the middleware's per-request CSP nonce: inline scripts without it are blocked
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        {/* first, so it also sees errors of the scripts after it (→ /admin/errors) */}
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: clientErrorScript }} />
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Excalidraw reads its font location when its module loads: self-hosted fonts, never the esm.sh CDN */}
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: "window.EXCALIDRAW_ASSET_PATH=location.origin+'/excalidraw-assets/';",
          }}
        />
      </head>
      <body className="min-h-dvh">
        <NextIntlClientProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-card focus:p-2"
          >
            {t('skipToContent')}
          </a>
          <div className="flex min-h-dvh">
            {user && (
              <Sidebar groups={groups} initialCollapsed={collapsed} appName={t('appName')} />
            )}
            <div className="flex min-w-0 flex-1 flex-col">
              <Header />
              {mock && (
                <div
                  className="bg-accent px-4 py-1 text-center text-xs text-primary print:hidden"
                  data-testid="mock-banner"
                >
                  {t('mockMode')}
                </div>
              )}
              <main
                id="main"
                className={`mx-auto w-full max-w-7xl flex-1 px-4 py-6 ${user ? 'pb-24 lg:pb-8' : ''}`}
              >
                {children}
              </main>
            </div>
          </div>
          {user && <BottomBar groups={groups} />}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
