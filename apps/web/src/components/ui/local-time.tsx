'use client';

import { useEffect, useState } from 'react';

/** Formats a time in the viewer's own time zone (the server does not know it). */
export function LocalTime({ iso, locale }: { iso: string; locale: string }) {
  const fmt = (tz?: string) =>
    new Intl.DateTimeFormat(locale, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: tz,
    }).format(new Date(iso));
  const [text, setText] = useState(() => fmt('UTC'));
  useEffect(() => setText(fmt()), [iso, locale]); // eslint-disable-line react-hooks/exhaustive-deps
  return <time dateTime={iso}>{text}</time>;
}

/** Hidden field with the browser's UTC offset so a datetime-local value can be read in the user's zone. */
export function TzOffsetField() {
  const [v, setV] = useState('0');
  useEffect(() => setV(String(new Date().getTimezoneOffset())), []);
  return <input type="hidden" name="tzOffset" value={v} />;
}
