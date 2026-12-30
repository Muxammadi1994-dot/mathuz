import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { publicOrigin } from '@/lib/origin';

export const dynamic = 'force-dynamic';

/** Kirish talab qiladigan bo'limlar — qidiruvga kerak emas (ochiq sahifalar: bosh sahifa, maxfiylik, shartlar, kirish). */
const PRIVATE = [
  'admin',
  'attestatsiya',
  'board',
  'courses',
  'dashboard',
  'diagnostic',
  'exam',
  'guide',
  'homework',
  'join',
  'learn',
  'live',
  'map',
  'mock',
  'parent',
  'path',
  'pending',
  'photo',
  'plans',
  'practice',
  'profile',
  'programs',
  'proofs',
  'sat',
  'schedule',
  'skill',
  'stage',
  'teacher',
  'onboarding',
  'forbidden',
  'reset',
];

export default async function robots(): Promise<MetadataRoute.Robots> {
  const origin = await publicOrigin();
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', ...routing.locales.flatMap((l) => PRIVATE.map((p) => `/${l}/${p}`))],
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
  };
}
