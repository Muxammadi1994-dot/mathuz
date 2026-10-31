'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Input, Label, Select } from '@/components/ui/input';

export function BookUpload({ defaultLocale }: { defaultLocale: string }) {
  const t = useTranslations('books');
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <form
      className="grid gap-3 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError(null);
        const res = await fetch('/api/admin/books', {
          method: 'POST',
          body: new FormData(e.currentTarget),
        });
        setBusy(false);
        if (!res.ok)
          return setError(
            ((await res.json().catch(() => ({}))) as { error?: string }).error ??
              String(res.status),
          );
        router.push(`/admin/books/${((await res.json()) as { id: string }).id}`);
      }}
    >
      <div className="sm:col-span-2">
        <Label htmlFor="b-file">{t('file')}</Label>
        <Input
          id="b-file"
          name="file"
          type="file"
          accept="application/pdf"
          required
          data-testid="book-file"
        />
      </div>
      <div>
        <Label htmlFor="b-title">{t('titleField')}</Label>
        <Input id="b-title" name="title" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label htmlFor="b-grade">{t('grade')}</Label>
          <Input id="b-grade" name="grade" type="number" min={1} max={11} />
        </div>
        <div>
          <Label htmlFor="b-locale">{t('language')}</Label>
          <Select id="b-locale" name="locale" defaultValue={defaultLocale}>
            <option value="uz">O‘zbek</option>
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </Select>
        </div>
      </div>
      {error && (
        <p className="text-sm text-danger sm:col-span-2" role="alert">
          {t('error', { error })}
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={busy} data-testid="book-upload">
          {busy ? t('uploading') : t('upload')}
        </Button>
      </div>
    </form>
  );
}
