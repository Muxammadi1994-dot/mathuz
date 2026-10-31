import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['teacher', 'center_admin']);
  const t = await getTranslations('dashboard');
  return <h1 className="text-2xl font-bold">{t('hello', { name: user.displayName })}</h1>;
}
