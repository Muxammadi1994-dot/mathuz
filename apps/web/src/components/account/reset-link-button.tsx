'use client';

import { useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { CopyButton } from '@/components/ui/copy-button';
import { adminResetLinkAction } from '@/app/[locale]/(app)/admin/actions';

/** Admin → Users: makes a one-time reset link for this user and shows it to copy and send. */
export function ResetLinkButton({ userId }: { userId: string }) {
  const t = useTranslations('adminq');
  const [link, setLink] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [pending, start] = useTransition();
  if (link)
    return (
      <div className="flex max-w-xs items-center gap-1">
        <input
          readOnly
          value={link}
          aria-label={t('resetLink')}
          className="h-8 min-w-0 flex-1 rounded border border-border bg-muted px-1 text-xs"
          data-testid="reset-link"
          onFocus={(e) => e.currentTarget.select()}
        />
        <CopyButton text={link} label={t('copy')} done={t('copied')} />
      </div>
    );
  return (
    <Button
      type="button"
      size="sm"
      variant="ghost"
      disabled={pending}
      data-testid="make-reset-link"
      onClick={() =>
        start(async () => {
          const r = await adminResetLinkAction(userId);
          if (r.link) setLink(r.link);
          else setError(true);
        })
      }
    >
      {error ? t('resetLinkNone') : t('resetLink')}
    </Button>
  );
}
