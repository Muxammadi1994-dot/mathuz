'use client';

import { useActionState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input, Label, Select } from '@/components/ui/input';
import { addChildAction, type AddChildState } from '@/app/[locale]/(app)/parent/actions';

export function AddChildForm({ tracks }: { tracks: { slug: string; label: string }[] }) {
  const t = useTranslations('parent');
  const [state, action, pending] = useActionState<AddChildState, FormData>(addChildAction, {});
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-2">
      <div>
        <Label htmlFor="c-name">{t('name')}</Label>
        <Input id="c-name" name="displayName" required />
      </div>
      <div>
        <Label htmlFor="c-user">{t('username')}</Label>
        <Input
          id="c-user"
          name="username"
          required
          pattern="[a-zA-Z0-9_.]{3,30}"
          autoComplete="off"
        />
      </div>
      <div>
        <Label htmlFor="c-pass">{t('password')}</Label>
        <Input
          id="c-pass"
          name="password"
          type="password"
          minLength={6}
          required
          autoComplete="new-password"
        />
      </div>
      <div>
        <Label htmlFor="c-by">{t('birthYear')}</Label>
        <Input id="c-by" name="birthYear" type="number" min={2000} max={2030} required />
      </div>
      <div>
        <Label htmlFor="c-grade">{t('grade')}</Label>
        <Input id="c-grade" name="grade" type="number" min={1} max={11} />
      </div>
      <div>
        <Label htmlFor="c-track">{t('track')}</Label>
        <Select id="c-track" name="trackSlug" defaultValue="primary">
          {tracks.map((x) => (
            <option key={x.slug} value={x.slug}>
              {x.label}
            </option>
          ))}
        </Select>
      </div>
      {state.error && (
        <p role="alert" className="text-sm text-danger sm:col-span-2">
          {t(state.error === 'exists' ? 'exists' : 'invalid')}
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={pending} data-testid="add-child">
          {t('add')}
        </Button>
      </div>
    </form>
  );
}
