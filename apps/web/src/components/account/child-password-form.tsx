'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  setChildPasswordAction,
  type ChildPasswordState,
} from '@/app/[locale]/(app)/parent/actions';

/** "Change password" inside a child's card on the parent page. */
export function ChildPasswordForm({ childId }: { childId: string }) {
  const t = useTranslations('parent');
  const [state, action, pending] = useActionState<ChildPasswordState, FormData>(
    setChildPasswordAction.bind(null, childId),
    {},
  );
  return (
    <details className="text-sm" data-testid="child-password">
      <summary className="cursor-pointer text-primary">{t('changePassword')}</summary>
      <form action={action} className="mt-2 flex flex-wrap items-center gap-2">
        <Input
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={6}
          required
          aria-label={t('newPassword')}
          placeholder={t('newPassword')}
          className="h-8 max-w-48"
        />
        <Button type="submit" size="sm" disabled={pending}>
          {t('save')}
        </Button>
        {state.ok && (
          <span role="status" className="text-success">
            {t('passwordChanged')}
          </span>
        )}
        {state.error && (
          <span role="alert" className="text-danger">
            {t(state.error === 'short' ? 'passwordShort' : 'passwordForbidden')}
          </span>
        )}
      </form>
    </details>
  );
}
