'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { deleteAccountAction } from './actions';

export function DeleteAccountForm({ hasPassword }: { hasPassword: boolean }) {
  const t = useTranslations('profile');
  const [state, action, pending] = useActionState(deleteAccountAction, null);
  return (
    <details>
      <summary className="cursor-pointer text-sm text-danger" data-testid="delete-account-open">
        {t('deleteTitle')}
      </summary>
      <form action={action} className="mt-2 grid max-w-sm gap-2" data-testid="delete-account">
        <p className="text-sm text-muted-foreground">{t('deleteHint')}</p>
        {hasPassword && (
          <Input name="password" type="password" placeholder={t('currentPassword')} required />
        )}
        <Input
          name="confirm"
          placeholder={t('deleteConfirmPlaceholder')}
          required
          autoComplete="off"
        />
        <Button
          type="submit"
          variant="outline"
          size="sm"
          disabled={pending}
          className="justify-self-start"
        >
          {t('deleteButton')}
        </Button>
        {state?.error && (
          <p className="text-sm text-danger" role="alert">
            {t(state.error === 'wrong' ? 'passwordWrong' : 'deleteConfirmWrong')}
          </p>
        )}
      </form>
    </details>
  );
}
