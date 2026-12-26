import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

/** `export const generateMetadata = pageTitle('nav.path')` — the browser tab says which page is open. */
export function pageTitle(key: string, extra: Metadata = {}) {
  return async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    const t = await getTranslations({ locale });
    return { ...extra, title: t(key as never) };
  };
}
