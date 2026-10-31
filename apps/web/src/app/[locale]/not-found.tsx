import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function NotFound() {
  const t = await getTranslations('common');
  return (
    <div className="py-16 text-center">
      <p className="mb-2 text-5xl font-bold text-primary">404</p>
      <p className="mb-4 text-lg">{t('notFound')}</p>
      <Link href="/" className="text-primary underline underline-offset-2">
        {t('home')}
      </Link>
    </div>
  );
}
