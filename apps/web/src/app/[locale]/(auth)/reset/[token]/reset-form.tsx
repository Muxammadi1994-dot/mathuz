'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { resetAction, type FormState } from '../../actions';

export function ResetForm({ token }: { token: string }) {
  const t = useTranslations('auth');
  const [state, action, pending] = useActionState<FormState, FormData>(
    resetAction.bind(null, token),
    {},
  );
  return (
    <form action={action} className="space-y-4">
      <div>
        <Label htmlFor="password">{t('newPassword')}</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </div>
      <div>
        <Label htmlFor="confirm">{t('confirmPassword')}</Label>
        <Input
          id="confirm"
          name="confirm"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </div>
      {state.error && (
        <p role="alert" className="text-sm text-danger">
          {t(state.error as 'invalid')}
        </p>
      )}
      <Button type="submit" className="w-full" disabled={pending} data-testid="reset-save">
        {t('resetSave')}
      </Button>
    </form>
  );
}
