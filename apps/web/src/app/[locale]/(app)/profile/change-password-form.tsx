'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { changePasswordAction } from './actions';

export function ChangePasswordForm() {
  const t = useTranslations('profile');
  const [state, action, pending] = useActionState(changePasswordAction, null);
  return (
    <form action={action} className="grid max-w-sm gap-2" data-testid="change-password">
      <label className="text-sm" htmlFor="pw-current">
        {t('currentPassword')}
      </label>
      <Input
        id="pw-current"
        name="current"
        type="password"
        autoComplete="current-password"
        required
      />
      <label className="text-sm" htmlFor="pw-next">
        {t('newPassword')}
      </label>
      <Input
        id="pw-next"
        name="next"
        type="password"
        autoComplete="new-password"
        minLength={8}
        required
      />
      <Button type="submit" size="sm" disabled={pending} className="justify-self-start">
        {t('changePassword')}
      </Button>
      {state && (
        <p
          className={state.ok ? 'text-sm text-success' : 'text-sm text-danger'}
          role="status"
          data-testid="password-result"
        >
          {state.ok
            ? t('passwordChanged')
            : t(state.error === 'short' ? 'passwordShort' : 'passwordWrong')}
        </p>
      )}
    </form>
  );
}
