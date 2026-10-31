'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('common');
  return (
    <div className="py-16 text-center" role="alert">
      <p className="mb-4 text-lg">{t('errorTitle')}</p>
      <Button onClick={reset}>{t('retry')}</Button>
    </div>
  );
}
