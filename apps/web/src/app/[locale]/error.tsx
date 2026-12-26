'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { reportClientError } from '@/lib/client-errors';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('common');
  useEffect(() => reportClientError(error), [error]);
  return (
    <div className="py-16 text-center" role="alert">
      <p className="mb-4 text-lg">{t('errorTitle')}</p>
      <Button onClick={reset}>{t('retry')}</Button>
    </div>
  );
}
