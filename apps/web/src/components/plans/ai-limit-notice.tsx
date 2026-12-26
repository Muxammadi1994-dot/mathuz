'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

/** Explains why an AI feature is not available right now and where to get it (plans page). */
export function AiLimitNotice({ reason, limit }: { reason?: string; limit?: number }) {
  const t = useTranslations('aiLimit');
  const r = ['plan', 'daily', 'monthly', 'budget', 'busy'].includes(reason ?? '')
    ? reason!
    : 'daily';
  return (
    <p className="rounded-lg bg-warning/10 p-3 text-sm" role="status" data-testid="ai-limit">
      {t(r as 'plan', { limit: limit ?? '' })}{' '}
      {r !== 'budget' && r !== 'busy' && (
        <Link href="/plans" className="font-medium text-primary underline underline-offset-2">
          {t('cta')}
        </Link>
      )}
    </p>
  );
}
