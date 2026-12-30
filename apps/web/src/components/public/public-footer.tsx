import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { SupportContacts } from '@/components/plans/payment-details';
import { offerPublished } from '@/lib/legal';
import { voiceProvider } from '@/lib/voice/provider';

/** Links between the open pages (landing, programmes, pricing, FAQ, legal) — also how search engines find them. */
export async function PublicFooter() {
  const t = await getTranslations('public');
  const tl = await getTranslations('legal');
  const links = [
    { href: '/catalog', label: t('nav.catalog') },
    { href: '/samples', label: t('nav.samples') },
    { href: '/ustozlar/attestatsiya', label: t('nav.attestation') },
    { href: '/ustozlar/sat', label: t('nav.sat') },
    { href: '/pricing', label: t('nav.pricing') },
    { href: '/faq', label: t('nav.faq') },
    { href: '/privacy', label: tl('privacy') },
    { href: '/terms', label: tl('terms') },
    ...((await offerPublished())
      ? [
          { href: '/offer', label: tl('offer') },
          { href: '/refund', label: tl('refund') },
        ]
      : []),
  ];
  return (
    <footer
      className="flex flex-wrap justify-center gap-4 border-t border-border pt-4 text-sm text-muted-foreground"
      data-testid="public-footer"
    >
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className="hover:text-primary"
          data-testid={l.href === '/privacy' ? 'footer-privacy' : undefined}
        >
          {l.label}
        </Link>
      ))}
      <SupportContacts />
      {/* the licence of the Uzbek voice (CC BY 4.0) asks for this credit */}
      {voiceProvider('uz') === 'local' && (
        <a href="https://gapi.uz" rel="noopener" className="hover:text-primary">
          {t('voiceCredit')}
        </a>
      )}
    </footer>
  );
}

/** Canonical address and its uz/ru/en versions for an open page. */
export function publicAlternates(locale: string, path: string) {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      uz: `/uz${path}`,
      ru: `/ru${path}`,
      en: `/en${path}`,
      'x-default': `/uz${path}`,
    },
  };
}

/** Title, description, addresses and link preview (Telegram, search) of an open page with its own picture. */
export function publicMetadata(opts: {
  locale: string;
  path: string;
  title: string;
  description: string;
  image: string;
}): Metadata {
  const { locale, path, title, description } = opts;
  const image = `/og/${opts.image}-${locale}.png`;
  return {
    title,
    description,
    alternates: publicAlternates(locale, path),
    openGraph: {
      title,
      description,
      url: `/${locale}${path}`,
      siteName: 'OnlineMath',
      locale,
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

/** Closing call to action of an open page. */
export async function PublicCta() {
  const t = await getTranslations('landing');
  return (
    <section className="rounded-3xl bg-gradient-to-br from-primary to-primary/70 p-8 text-center text-primary-foreground sm:p-10">
      <h2 className="text-2xl font-bold">{t('ctaTitle')}</h2>
      <p className="mx-auto mt-2 max-w-xl opacity-90">{t('ctaText')}</p>
      <Link
        href="/register"
        className="mt-5 inline-flex h-11 items-center rounded-lg border border-white bg-white px-6 font-medium text-primary hover:bg-white/90"
      >
        {t('start')}
      </Link>
    </section>
  );
}
