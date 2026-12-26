'use client';

import { useEffect } from 'react';
import { reportClientError } from '@/lib/client-errors';

const TEXT = {
  uz: ['Nimadir xato ketdi', 'Qayta urinish'],
  ru: ['Что-то пошло не так', 'Попробовать снова'],
  en: ['Something went wrong', 'Try again'],
} as const;

/** Last resort: the layout itself failed, so there are no styles or translations to rely on. */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => reportClientError(error), [error]);
  const l = typeof location === 'undefined' ? 'uz' : location.pathname.split('/')[1];
  const lang = l === 'ru' || l === 'en' ? l : 'uz';
  return (
    <html lang={lang}>
      <body
        style={{ fontFamily: 'system-ui, sans-serif', textAlign: 'center', padding: '4rem 1rem' }}
      >
        <p role="alert">{TEXT[lang][0]}</p>
        <button type="button" onClick={reset}>
          {TEXT[lang][1]}
        </button>
      </body>
    </html>
  );
}
