/**
 * Dates the same on the server and in every browser. Uzbek is written by hand: browsers' Uzbek calendar
 * data is incomplete ("M11 27, Fri"), and a server/browser difference breaks hydration.
 */
const UZ_MONTHS = [
  'yanvar',
  'fevral',
  'mart',
  'aprel',
  'may',
  'iyun',
  'iyul',
  'avgust',
  'sentabr',
  'oktabr',
  'noyabr',
  'dekabr',
];
const UZ_DAYS = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Juma', 'Shan'];

/** Default time zone of the school (the server runs in UTC). */
export const SCHOOL_TZ = 'Asia/Tashkent';

type Kind = 'date' | 'dateTime' | 'weekdayTime';

function parts(d: Date, timeZone: string) {
  const p = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(d);
  const get = (t: string) => p.find((x) => x.type === t)?.value ?? '';
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return {
    y: Number(get('year')),
    m: Number(get('month')) - 1,
    d: Number(get('day')),
    wd,
    hm: `${get('hour')}:${get('minute')}`,
  };
}

/**
 * date — "27-noyabr, 2026" / "27 нояб. 2026 г." / "27 Nov 2026"
 * dateTime — "27-noyabr, 2026, 09:10"
 * weekdayTime — "Juma, 27-noyabr, 09:10" (lessons and bookings)
 */
export function formatDate(
  value: Date | string,
  locale: string,
  kind: Kind = 'date',
  timeZone = SCHOOL_TZ,
): string {
  const d = typeof value === 'string' ? new Date(value) : value;
  if (Number.isNaN(d.getTime())) return '';
  if (locale === 'uz') {
    const p = parts(d, timeZone);
    const day = `${p.d}-${UZ_MONTHS[p.m]}`;
    if (kind === 'weekdayTime') return `${UZ_DAYS[p.wd]}, ${day}, ${p.hm}`;
    return kind === 'dateTime' ? `${day}, ${p.y}, ${p.hm}` : `${day}, ${p.y}`;
  }
  const opts: Intl.DateTimeFormatOptions =
    kind === 'weekdayTime'
      ? { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }
      : kind === 'dateTime'
        ? { dateStyle: 'medium', timeStyle: 'short' }
        : { dateStyle: 'medium' };
  return new Intl.DateTimeFormat(locale, { ...opts, timeZone }).format(d);
}
