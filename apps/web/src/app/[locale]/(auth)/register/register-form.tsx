'use client';

import { useActionState, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { PasswordInput } from '@/components/ui/password-input';
import { Input, Label, Select } from '@/components/ui/input';
import { registerAction, type FormState } from '../actions';

const roles = ['student', 'parent', 'teacher', 'center_admin'] as const;

export function RegisterForm({
  refCode = '',
  initialRole,
  next = '',
}: {
  refCode?: string;
  /** preselected role, from the link of an open page */
  initialRole?: string;
  /** section to open after signing up */
  next?: string;
}) {
  const t = useTranslations();
  const [role, setRole] = useState<string>(roles.find((r) => r === initialRole) ?? 'student');
  const [state, action, pending] = useActionState<FormState, FormData>(registerAction, {});
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="ref" value={refCode} />
      <input type="hidden" name="next" value={next} />
      <div>
        <Label htmlFor="role">{t('auth.role')}</Label>
        <Select id="role" name="role" value={role} onChange={(e) => setRole(e.target.value)}>
          {roles.map((r) => (
            <option key={r} value={r}>
              {t(`roles.${r}`)}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <Label htmlFor="displayName">{t('auth.name')}</Label>
        <Input id="displayName" name="displayName" autoComplete="given-name" required />
      </div>
      {role === 'student' && (
        <div>
          <Label htmlFor="birthYear">{t('auth.birthYear')}</Label>
          <Input
            id="birthYear"
            name="birthYear"
            type="number"
            inputMode="numeric"
            min={1950}
            max={2030}
            required
          />
          <p className="mt-1 text-xs text-muted-foreground">{t('auth.under13')}</p>
        </div>
      )}
      <div>
        <Label htmlFor="email">{t('auth.email')}</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div>
        <Label htmlFor="password">{t('auth.password')}</Label>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          minLength={8}
          aria-describedby="password-hint"
          required
        />
        <p id="password-hint" className="mt-1 text-xs text-muted-foreground">
          {t('auth.passwordHint')}
        </p>
      </div>
      <label className="flex items-start gap-2 text-sm">
        <input id="accept" name="accept" type="checkbox" required className="mt-1" />
        <span>
          {t.rich('auth.accept', {
            privacy: (c) => (
              <a href="privacy" className="text-primary underline" target="_blank">
                {c}
              </a>
            ),
            terms: (c) => (
              <a href="terms" className="text-primary underline" target="_blank">
                {c}
              </a>
            ),
          })}
        </span>
      </label>
      {state.error && (
        <p role="alert" className="text-sm text-danger">
          {t(`auth.${state.error}` as 'auth.invalid')}
        </p>
      )}
      <Button type="submit" className="w-full" disabled={pending}>
        {t('auth.register')}
      </Button>
    </form>
  );
}
