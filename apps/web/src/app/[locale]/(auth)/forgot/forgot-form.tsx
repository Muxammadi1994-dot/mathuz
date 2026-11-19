'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { forgotAction, type ForgotState } from '../actions';

export function ForgotForm() {
  const t = useTranslations('auth');
  const [state, action, pending] = useActionState<ForgotState, FormData>(forgotAction, {});
  if (state.sent)
    return (
      <p role="status" className="rounded-lg bg-success/10 p-3 text-sm" data-testid="forgot-sent">
        {t('forgotSent')}
      </p>
    );
  return (
    <form action={action} className="space-y-4">
      <div>
        <Label htmlFor="login">{t('loginField')}</Label>
        <Input id="login" name="login" autoComplete="username" required />
      </div>
      {state.error && (
        <p role="alert" className="text-sm text-danger">
          {t(state.error as 'invalid')}
        </p>
      )}
      <Button type="submit" className="w-full" disabled={pending} data-testid="forgot-send">
        {t('forgotSend')}
      </Button>
    </form>
  );
}
