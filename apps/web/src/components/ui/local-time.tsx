'use client';

import { useEffect, useState } from 'react';
import { formatDate, SCHOOL_TZ } from '@/lib/dates';

/**
 * A lesson/booking time. The first render uses the school's time zone (same text on the server and in the
 * browser); after mounting it switches to the viewer's own zone if that differs.
 */
export function LocalTime({ iso, locale }: { iso: string; locale: string }) {
  const [text, setText] = useState(() => formatDate(iso, locale, 'weekdayTime', SCHOOL_TZ));
  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && tz !== SCHOOL_TZ) setText(formatDate(iso, locale, 'weekdayTime', tz));
  }, [iso, locale]);
  return <time dateTime={iso}>{text}</time>;
}

/** Hidden field with the browser's UTC offset so a datetime-local value can be read in the user's zone. */
export function TzOffsetField() {
  const [v, setV] = useState('0');
  useEffect(() => setV(String(new Date().getTimezoneOffset())), []);
  return <input type="hidden" name="tzOffset" value={v} />;
}
