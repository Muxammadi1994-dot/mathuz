'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { loginAction, type FormState } from '../actions';

export function LoginForm() {
  const t = useTranslations('auth');
  const [state, action, pending] = useActionState<FormState, FormData>(loginAction, {});
  return (
    <form action={action} className="space-y-4">
      <div>
        <Label htmlFor="login">{t('loginField')}</Label>
        <Input id="login" name="login" autoComplete="username" required />
      </div>
      <div>
        <Label htmlFor="password">{t('password')}</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </div>
      {state.error && (
        <p role="alert" className="text-sm text-danger">
          {t(state.error as 'invalid')}
        </p>
      )}
      <Button type="submit" className="w-full" disabled={pending}>
        {t('login')}
      </Button>
    </form>
  );
}
