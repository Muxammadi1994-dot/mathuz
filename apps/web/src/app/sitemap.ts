import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { publicOrigin } from '@/lib/origin';
import { offerPublished } from '@/lib/legal';
import { sampleTracks } from '@/lib/services/samples';

export const dynamic = 'force-dynamic';

/** Ochiq sahifalar: har biri uch tilda, til versiyalari bir-biriga bog'langan (hreflang). */
const PAGES = [
  '',
  '/catalog',
  '/samples',
  '/pricing',
  '/faq',
  '/ustozlar/attestatsiya',
  '/ustozlar/sat',
  '/privacy',
  '/terms',
];

const LEGAL = new Set(['/privacy', '/terms', '/offer', '/refund']);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await publicOrigin();
  const pages = [
    ...PAGES,
    ...((await offerPublished()) ? ['/offer', '/refund'] : []),
    ...(await sampleTracks()).map((t) => `/samples/${t.slug}`),
  ];
  return pages.flatMap((p) =>
    routing.locales.map((l) => ({
      url: `${origin}/${l}${p}`,
      changeFrequency: 'weekly' as const,
      priority: !p ? 1 : LEGAL.has(p) ? 0.3 : 0.8,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((x) => [x, `${origin}/${x}${p}`])),
      },
    })),
  );
}
