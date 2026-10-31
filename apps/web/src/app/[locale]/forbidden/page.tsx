import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function Forbidden() {
  const t = await getTranslations('common');
  return (
    <div className="py-16 text-center">
      <p className="mb-4 text-lg">{t('forbidden')}</p>
      <Link href="/" className="text-primary underline underline-offset-2">
        {t('home')}
      </Link>
    </div>
  );
}
