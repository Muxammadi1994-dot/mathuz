import 'server-only';
import { Prisma } from '@prisma/client';
import { db } from '../db';
import { SCHOOL_TZ } from '../dates';

/**
 * The admin's growth numbers, all from data the app already keeps (no tracking scripts):
 * sign-ups → onboarding → first activity → regular use → payment, daily active students, week-2 return,
 * money and Telegram reach. "Activity" = an answered question or a board lesson step.
 */

const DAY = 86_400_000;

/** Activity events of students: answers and board-lesson progress. */
const ACT = Prisma.sql`(
  select a.user_id, a.created_at as at from attempts a
  union all
  select s.user_id, s.updated_at as at from stage_progress s
)`;

const PAID_STATUSES = Prisma.sql`('active', 'cancelled')`;

const n = (v: unknown) => Number(v ?? 0);

export type Funnel = {
  registered: number;
  onboarded: number;
  activated: number;
  engaged: number;
  paid: number;
};

export async function analytics(days: number, now = new Date()) {
  const from = new Date(now.getTime() - days * DAY);
  const tz = SCHOOL_TZ;

  const [funnelRow] = await db.$queryRaw<Record<keyof Funnel, bigint>[]>`
    with c as (
      select u.id, u.created_at, p.onboarded from users u join profiles p on p.user_id = u.id
      where p.role = 'student' and u.created_at >= ${from}
    ), act as ${ACT}
    select
      count(*) as registered,
      count(*) filter (where c.onboarded) as onboarded,
      count(*) filter (where exists (
        select 1 from act where act.user_id = c.id and act.at < c.created_at + interval '7 days'
      )) as activated,
      count(*) filter (where (
        select count(distinct (act.at at time zone 'UTC' at time zone ${tz})::date) from act where act.user_id = c.id
      ) >= 3) as engaged,
      count(*) filter (where exists (
        select 1 from user_products up join products pr on pr.id = up.product_id
        where up.user_id = c.id and up.status in ${PAID_STATUSES} and pr.price > 0
      )) as paid
    from c`;
  const funnel: Funnel = {
    registered: n(funnelRow?.registered),
    onboarded: n(funnelRow?.onboarded),
    activated: n(funnelRow?.activated),
    engaged: n(funnelRow?.engaged),
    paid: n(funnelRow?.paid),
  };

  const byRole = await db.$queryRaw<{ role: string; count: bigint }[]>`
    select p.role::text as role, count(*) as count from users u join profiles p on p.user_id = u.id
    where u.created_at >= ${from} group by p.role order by count desc`;

  // daily active students over the period (at most the last 60 days are drawn)
  const span = Math.min(days, 60);
  const seriesFrom = new Date(now.getTime() - span * DAY);
  const daily = await db.$queryRaw<{ d: Date; users: bigint }[]>`
    with act as ${ACT}
    select (act.at at time zone 'UTC' at time zone ${tz})::date as d, count(distinct act.user_id) as users
    from act join profiles p on p.user_id = act.user_id
    where p.role = 'student' and act.at >= ${seriesFrom}
    group by 1 order by 1`;

  const [active] = await db.$queryRaw<{ dau: bigint; wau: bigint; mau: bigint }[]>`
    with act as ${ACT}
    select
      count(distinct act.user_id) filter (where act.at >= ${new Date(now.getTime() - DAY)}) as dau,
      count(distinct act.user_id) filter (where act.at >= ${new Date(now.getTime() - 7 * DAY)}) as wau,
      count(distinct act.user_id) filter (where act.at >= ${new Date(now.getTime() - 30 * DAY)}) as mau
    from act join profiles p on p.user_id = act.user_id where p.role = 'student'`;

  // week-2 return: students who signed up 14–35 days ago and were active 7–14 days after signing up
  const [ret] = await db.$queryRaw<{ cohort: bigint; returned: bigint }[]>`
    with c as (
      select u.id, u.created_at from users u join profiles p on p.user_id = u.id
      where p.role = 'student' and u.created_at >= ${new Date(now.getTime() - 35 * DAY)}
        and u.created_at < ${new Date(now.getTime() - 14 * DAY)}
    ), act as ${ACT}
    select count(*) as cohort,
      count(*) filter (where exists (
        select 1 from act where act.user_id = c.id
          and act.at >= c.created_at + interval '7 days' and act.at < c.created_at + interval '14 days'
      )) as returned
    from c`;

  const sales = await db.$queryRaw<{ slug: string; title: unknown; count: bigint; sum: bigint }[]>`
    select pr.slug, pr.title, count(*) as count, coalesce(sum(coalesce(up.price_paid, pr.price)), 0) as sum
    from user_products up join products pr on pr.id = up.product_id
    where up.status in ${PAID_STATUSES} and pr.price > 0 and up.created_at >= ${from}
    group by pr.slug, pr.title order by sum desc`;

  const [money] = await db.$queryRaw<{ pending: bigint; active_paid: bigint }[]>`
    select
      (select count(*) from user_products where status = 'pending') as pending,
      (select count(distinct up.user_id) from user_products up join products pr on pr.id = up.product_id
        where up.status = 'active' and up.valid_until > ${now} and pr.price > 0) as active_paid`;

  const telegram = await db.$queryRaw<{ role: string; total: bigint; linked: bigint }[]>`
    select p.role::text as role, count(*) as total,
      count(*) filter (where exists (
        select 1 from telegram_links t where t.user_id = p.user_id and t.chat_id is not null
      )) as linked
    from profiles p where p.role in ('student', 'parent') group by p.role`;

  const [usage] = await db.$queryRaw<
    { answers: bigint; lessons: bigint; mocks: bigint; homework: bigint }[]
  >`
    select
      (select count(*) from attempts where created_at >= ${from}) as answers,
      (select count(*) from stage_progress where updated_at >= ${from}) as lessons,
      (select count(*) from mock_test_results where finished_at >= ${from}) as mocks,
      (select count(*) from assignment_submissions where submitted_at >= ${from}) as homework`;

  return {
    days,
    funnel,
    byRole: byRole.map((r) => ({ role: r.role, count: n(r.count) })),
    daily: fillDays(
      daily.map((r) => ({ d: r.d, users: n(r.users) })),
      span,
      now,
    ),
    active: { dau: n(active?.dau), wau: n(active?.wau), mau: n(active?.mau) },
    retention: { cohort: n(ret?.cohort), returned: n(ret?.returned) },
    sales: sales.map((s) => ({ slug: s.slug, title: s.title, count: n(s.count), sum: n(s.sum) })),
    revenue: sales.reduce((a, s) => a + n(s.sum), 0),
    pending: n(money?.pending),
    activePaid: n(money?.active_paid),
    telegram: telegram.map((t) => ({ role: t.role, total: n(t.total), linked: n(t.linked) })),
    usage: {
      answers: n(usage?.answers),
      lessons: n(usage?.lessons),
      mocks: n(usage?.mocks),
      homework: n(usage?.homework),
    },
  };
}

/** One point per day (Tashkent dates, oldest first), days without activity as 0. */
export function fillDays(rows: { d: Date; users: number }[], span: number, now: Date) {
  const key = (d: Date) => d.toISOString().slice(0, 10);
  const have = new Map(rows.map((r) => [key(r.d), r.users]));
  const today = new Date(now.getTime() + 5 * 3_600_000); // Tashkent date of "now"
  const out: { date: string; users: number }[] = [];
  for (let i = span - 1; i >= 0; i--) {
    const date = key(new Date(today.getTime() - i * DAY));
    out.push({ date, users: have.get(date) ?? 0 });
  }
  return out;
}

export const pct = (part: number, whole: number) =>
  whole > 0 ? Math.round((part / whole) * 100) : 0;
