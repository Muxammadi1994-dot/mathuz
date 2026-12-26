import 'server-only';
import { db } from '../db';
import { env } from '../env';
import { SCHOOL_TZ, formatDate } from '../dates';
import { loc } from '../utils';
import { PROVIDER_NAMES, manualOffered, type OnlineProvider } from '../payments';
import { PAID } from '../payments/order';
import { paymentContact } from '../settings';
import { markAnnounced, unannouncedErrors } from '../errors';
import { DAY_MS, endingPlans } from '../services/renewals';
import { weeklyReport } from '../services/family';
import { sendMessage, TelegramError } from './api';

type L = 'uz' | 'ru' | 'en';
const lang = (l?: string | null): L => (l === 'ru' || l === 'en' ? l : 'uz');

/** Hour, weekday (0 = Sunday) and date in Tashkent. */
export function schoolClock(now: Date) {
  const p = new Intl.DateTimeFormat('en-GB', {
    timeZone: SCHOOL_TZ,
    hour: '2-digit',
    hourCycle: 'h23',
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const get = (t: string) => p.find((x) => x.type === t)?.value ?? '';
  return {
    hour: Number(get('hour')),
    weekday: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
    date: `${get('year')}-${get('month')}-${get('day')}`,
  };
}

const url = (locale: string, path: string) =>
  `${env().NEXT_PUBLIC_APP_URL.replace(/\/$/, '')}/${locale}${path}`;

const TXT = {
  remind: {
    uz: (n: string, streak: number) =>
      `${n}, bugun hali shug'ullanmadingiz. 15 daqiqa ham yetadi — bugungi reja tayyor.${streak > 1 ? ` Ketma-ket ${streak} kun — uzib qo'ymang!` : ''}`,
    ru: (n: string, streak: number) =>
      `${n}, сегодня вы ещё не занимались. Хватит и 15 минут — план на сегодня готов.${streak > 1 ? ` Уже ${streak} дней подряд — не прерывайте!` : ''}`,
    en: (n: string, streak: number) =>
      `${n}, you have not practised today yet. 15 minutes is enough — today's plan is ready.${streak > 1 ? ` ${streak} days in a row — keep it going!` : ''}`,
  },
  remindBtn: { uz: 'Bugungi reja', ru: 'План на сегодня', en: "Today's plan" },
  homework: {
    uz: (t: string, due: string) => `Yangi uy vazifasi: «${t}»${due ? `, muddati ${due}` : ''}.`,
    ru: (t: string, due: string) => `Новое домашнее задание: «${t}»${due ? `, срок ${due}` : ''}.`,
    en: (t: string, due: string) => `New homework: “${t}”${due ? `, due ${due}` : ''}.`,
  },
  homeworkBtn: { uz: 'Ochish', ru: 'Открыть', en: 'Open' },
  week: {
    uz: (c: string, q: number, acc: number, days: number) =>
      q
        ? `${c} bu hafta: ${days} kun shug'ullandi, ${q} ta masala yechdi, to'g'ri javoblar ${acc}%.`
        : `${c} bu hafta shug'ullanmadi. Kuniga 20 daqiqa vaqt ajratishni birga kelishib oling.`,
    ru: (c: string, q: number, acc: number, days: number) =>
      q
        ? `${c} на этой неделе: занимался(ась) ${days} дн., решил(а) ${q} задач, верных ответов ${acc}%.`
        : `${c} на этой неделе не занимался(ась). Договоритесь о 20 минутах в день.`,
    en: (c: string, q: number, acc: number, days: number) =>
      q
        ? `${c} this week: practised on ${days} days, solved ${q} problems, ${acc}% correct.`
        : `${c} did not practise this week. Agree on 20 minutes a day together.`,
  },
  weekBtn: { uz: "To'liq hisobot", ru: 'Полный отчёт', en: 'Full report' },
  month: {
    uz: (c: string, q: number, acc: number, days: number) =>
      q
        ? `${c} — oylik natija: 30 kunda ${days} kun shug'ullandi, ${q} ta masala yechdi, to'g'ri javoblar ${acc}%.`
        : `${c} o'tgan oyda shug'ullanmadi. Yangi oyni birga, kuniga 15 daqiqadan boshlang.`,
    ru: (c: string, q: number, acc: number, days: number) =>
      q
        ? `${c} — итоги месяца: за 30 дней занимался(ась) ${days} дн., решил(а) ${q} задач, верных ответов ${acc}%.`
        : `${c} в прошлом месяце не занимался(ась). Начните новый месяц вместе — по 15 минут в день.`,
    en: (c: string, q: number, acc: number, days: number) =>
      q
        ? `${c} — the month in short: practised on ${days} of 30 days, solved ${q} problems, ${acc}% correct.`
        : `${c} did not practise last month. Start the new month together — 15 minutes a day.`,
  },
  soon: {
    uz: (when: string, what: string) =>
      `Bir soatdan kam qoldi: ${when} — jonli dars${what ? ` «${what}»` : ''}. Darsni platformada boshlang.`,
    ru: (when: string, what: string) =>
      `Меньше чем через час: ${when} — живой урок${what ? ` «${what}»` : ''}. Начните урок на платформе.`,
    en: (when: string, what: string) =>
      `In less than an hour: ${when} — live lesson${what ? ` “${what}”` : ''}. Start it on the platform.`,
  },
  soonStudent: {
    uz: (when: string, what: string) =>
      `Eslatma: ${when} da jonli darsingiz bor${what ? ` («${what}»)` : ''}. Vaqtida kiring!`,
    ru: (when: string, what: string) =>
      `Напоминание: в ${when} у вас живой урок${what ? ` («${what}»)` : ''}. Не опаздывайте!`,
    en: (when: string, what: string) =>
      `Reminder: you have a live lesson at ${when}${what ? ` (“${what}”)` : ''}. Be on time!`,
  },
  planRequest: {
    uz: (n: string, plan: string, price: string) =>
      `Yangi obuna so'rovi: ${n} — «${plan}», ${price} so'm. To'lovni tekshirib, tasdiqlang.`,
    ru: (n: string, plan: string, price: string) =>
      `Новая заявка на подписку: ${n} — «${plan}», ${price} сум. Проверьте оплату и подтвердите.`,
    en: (n: string, plan: string, price: string) =>
      `New plan request: ${n} — “${plan}”, ${price} UZS. Check the payment and confirm.`,
  },
  paidOnline: {
    uz: (n: string, plan: string, price: string, by: string) =>
      `To'lov keldi (${by}): ${n} — «${plan}», ${price} so'm. Obuna yoqildi.`,
    ru: (n: string, plan: string, price: string, by: string) =>
      `Поступила оплата (${by}): ${n} — «${plan}», ${price} сум. Подписка включена.`,
    en: (n: string, plan: string, price: string, by: string) =>
      `Payment received (${by}): ${n} — “${plan}”, ${price} UZS. The plan is on.`,
  },
  staffRequest: {
    uz: (n: string) => `Yangi ustoz tasdiqlashni kutmoqda: ${n}.`,
    ru: (n: string) => `Новый учитель ждёт подтверждения: ${n}.`,
    en: (n: string) => `A new teacher is waiting for approval: ${n}.`,
  },
  planSoon: {
    uz: (plan: string, date: string, child: string) =>
      `${child ? `${child}: ` : ''}«${plan}» obunasi ${date} da tugaydi. Hozir uzaytirsangiz, yangi 30 kun qolgan kunlarga qo'shiladi.`,
    ru: (plan: string, date: string, child: string) =>
      `${child ? `${child}: подписка` : 'Подписка'} «${plan}» заканчивается ${date}. Если продлить сейчас, новые 30 дней прибавятся к оставшимся.`,
    en: (plan: string, date: string, child: string) =>
      `${child ? `${child}: the` : 'The'} “${plan}” plan ends on ${date}. If you extend now, the new 30 days are added to the days left.`,
  },
  planEnded: {
    uz: (plan: string, _date: string, child: string) =>
      `${child ? `${child}: ` : ''}«${plan}» obunasi tugadi. Natijalar va o'quv yo'li saqlangan — uzaytirsangiz, kelgan joydan davom etadi.`,
    ru: (plan: string, _date: string, child: string) =>
      `${child ? `${child}: подписка` : 'Подписка'} «${plan}» закончилась. Результаты и учебный путь сохранены — после продления можно продолжить с того же места.`,
    en: (plan: string, _date: string, child: string) =>
      `${child ? `${child}: the` : 'The'} “${plan}” plan has ended. Results and the study path are kept — extend it and carry on from the same place.`,
  },
  siteErrors: {
    uz: (n: number) => `⚠️ Saytda yangi xatolar: ${n}`,
    ru: (n: number) => `⚠️ Новые ошибки на сайте: ${n}`,
    en: (n: number) => `⚠️ New errors on the site: ${n}`,
  },
  planBtn: { uz: 'Uzaytirish', ru: 'Продлить', en: 'Extend' },
  adminBtn: { uz: 'Ochish', ru: 'Открыть', en: 'Open' },
  scheduleBtn: { uz: 'Jadval', ru: 'Расписание', en: 'Schedule' },
  unmarked: {
    uz: (when: string, what: string) =>
      `${when} dagi dars${what ? ` («${what}»)` : ''} uchun davomat belgilanmagan. Davomatsiz dars hisobingizga kirmaydi.`,
    ru: (when: string, what: string) =>
      `Для урока ${when}${what ? ` («${what}»)` : ''} не отмечена посещаемость. Урок без отметки не засчитывается.`,
    en: (when: string, what: string) =>
      `Attendance is not marked for the lesson on ${when}${what ? ` (“${what}”)` : ''}. A lesson without attendance is not counted.`,
  },
};

/**
 * Sends a message once per key: the key is written first (a second worker or a rerun skips it); if sending
 * fails for a temporary reason the key is removed so the next round retries. A blocked bot unlinks the chat.
 */
async function once(key: string, chatId: string, send: () => Promise<unknown>) {
  try {
    await db.notificationLog.create({ data: { key } });
  } catch {
    return false; // already sent
  }
  try {
    await send();
    return true;
  } catch (e) {
    if (e instanceof TelegramError && (e.code === 403 || e.code === 400)) {
      await db.telegramLink.deleteMany({ where: { chatId } }); // the user blocked the bot / chat is gone
    } else {
      await db.notificationLog.delete({ where: { key } }).catch(() => {});
    }
    console.error(`[notify] ${key}:`, e instanceof Error ? e.message : e);
    return false;
  }
}

async function linkedUsers(roles: string[]) {
  const links = await db.telegramLink.findMany({ where: { chatId: { not: null } } });
  const profiles = await db.profile.findMany({
    where: { userId: { in: links.map((l) => l.userId) }, role: { in: roles as never[] } },
  });
  const chat = new Map(links.map((l) => [l.userId, l.chatId!]));
  return profiles.map((p) => ({ ...p, chatId: chat.get(p.userId)! }));
}

/** 17:00–18:00 in Tashkent: students who have not practised today get one reminder. */
async function dailyReminders(now: Date) {
  const c = schoolClock(now);
  if (c.hour !== 17) return 0;
  let n = 0;
  for (const p of await linkedUsers(['student'])) {
    const today = p.lastActiveOn && p.lastActiveOn.toISOString().slice(0, 10) === c.date;
    if (today || !p.onboarded) continue;
    const l = lang(p.locale);
    if (
      await once(`remind:${c.date}:${p.userId}`, p.chatId, () =>
        sendMessage(p.chatId, TXT.remind[l](p.displayName, p.streak), {
          text: TXT.remindBtn[l],
          url: url(l, '/dashboard'),
        }),
      )
    )
      n++;
  }
  return n;
}

/** Group homework given in the last day: each linked student of the group is told once. */
async function newHomework(now: Date) {
  const since = new Date(now.getTime() - 86_400_000);
  const list = await db.assignment.findMany({
    where: { kind: 'group', createdAt: { gte: since }, groupId: { not: null } },
    select: { id: true, title: true, dueAt: true, groupId: true },
  });
  if (!list.length) return 0;
  const linked = new Map((await linkedUsers(['student'])).map((p) => [p.userId, p]));
  let n = 0;
  for (const a of list) {
    const members = await db.groupMember.findMany({
      where: { groupId: a.groupId!, role: 'student' },
      select: { userId: true },
    });
    for (const m of members) {
      const p = linked.get(m.userId);
      if (!p) continue;
      const l = lang(p.locale);
      const due = a.dueAt ? a.dueAt.toISOString().slice(0, 10) : '';
      if (
        await once(`hw:${a.id}:${p.userId}`, p.chatId, () =>
          sendMessage(p.chatId, TXT.homework[l](a.title, due), {
            text: TXT.homeworkBtn[l],
            url: url(l, `/homework/${a.id}`),
          }),
        )
      )
        n++;
    }
  }
  return n;
}

/** Sunday 18:00–19:00 in Tashkent: every linked parent gets a short weekly summary per child. */
async function weeklyParents(now: Date) {
  const c = schoolClock(now);
  if (c.weekday !== 0 || c.hour !== 18) return 0;
  let n = 0;
  for (const p of await linkedUsers(['parent'])) {
    const kids = await db.parentChild.findMany({
      where: { parentId: p.userId },
      select: { childId: true },
    });
    const l = lang(p.locale);
    for (const k of kids) {
      const r = await weeklyReport(k.childId, now);
      if (
        await once(`week:${c.date}:${p.userId}:${k.childId}`, p.chatId, () =>
          sendMessage(
            p.chatId,
            TXT.week[l](r.name, r.questions, Math.round(r.accuracy * 100), r.activeDays),
            { text: TXT.weekBtn[l], url: url(l, `/parent/child/${k.childId}`) },
          ),
        )
      )
        n++;
    }
  }
  return n;
}

/** Lessons starting within the hour: the teacher and every student expected there get one reminder. */
async function lessonsSoon(now: Date) {
  const slots = await db.teacherSlot.findMany({
    where: {
      status: { not: 'cancelled' },
      startsAt: { gt: now, lte: new Date(now.getTime() + 60 * 60_000) },
    },
    include: {
      bookings: { where: { status: { not: 'cancelled' } }, select: { studentId: true } },
      group: {
        select: { name: true, members: { where: { role: 'student' }, select: { userId: true } } },
      },
    },
  });
  if (!slots.length) return 0;
  const linked = new Map(
    (await linkedUsers(['teacher', 'center_admin', 'student'])).map((p) => [p.userId, p]),
  );
  let n = 0;
  for (const s of slots) {
    const what = s.topic ?? s.group?.name ?? '';
    const t = linked.get(s.teacherId);
    if (t) {
      const l = lang(t.locale);
      if (
        await once(`soon:${s.id}`, t.chatId, () =>
          sendMessage(t.chatId, TXT.soon[l](formatDate(s.startsAt, l, 'weekdayTime'), what), {
            text: TXT.scheduleBtn[l],
            url: url(l, '/teacher/schedule'),
          }),
        )
      )
        n++;
    }
    const students = new Set([
      ...s.bookings.map((b) => b.studentId),
      ...(s.group?.members.map((m) => m.userId) ?? []),
    ]);
    for (const id of students) {
      const p = linked.get(id);
      if (!p) continue;
      const l = lang(p.locale);
      if (
        await once(`soon:${s.id}:${id}`, p.chatId, () =>
          sendMessage(
            p.chatId,
            TXT.soonStudent[l](formatDate(s.startsAt, l, 'weekdayTime'), what),
            {
              text: TXT.scheduleBtn[l],
              url: url(l, '/schedule'),
            },
          ),
        )
      )
        n++;
    }
  }
  return n;
}

/**
 * Lessons that ended 1–26 hours ago with no attendance saved: the teacher is reminded once (a lesson counts for
 * pay only with attendance). Not at night.
 */
async function unmarkedAttendance(now: Date) {
  const c = schoolClock(now);
  if (c.hour < 8 || c.hour >= 22) return 0;
  const slots = await db.teacherSlot.findMany({
    where: {
      status: { not: 'cancelled' },
      endsAt: {
        lte: new Date(now.getTime() - 60 * 60_000),
        gt: new Date(now.getTime() - 26 * 3_600_000),
      },
      bookings: { none: { status: { in: ['attended', 'missed'] } } },
    },
    include: { group: { select: { name: true } } },
  });
  if (!slots.length) return 0;
  const linked = new Map(
    (await linkedUsers(['teacher', 'center_admin'])).map((p) => [p.userId, p]),
  );
  let n = 0;
  for (const s of slots) {
    const t = linked.get(s.teacherId);
    if (!t) continue;
    const l = lang(t.locale);
    if (
      await once(`unmarked:${s.id}`, t.chatId, () =>
        sendMessage(
          t.chatId,
          TXT.unmarked[l](formatDate(s.startsAt, l, 'weekdayTime'), s.topic ?? s.group?.name ?? ''),
          { text: TXT.scheduleBtn[l], url: url(l, '/teacher/schedule') },
        ),
      )
    )
      n++;
  }
  return n;
}

/** The 1st of each month, 18:00–19:00 in Tashkent: every linked parent gets the last 30 days per child. */
async function monthlyParents(now: Date) {
  const c = schoolClock(now);
  if (!c.date.endsWith('-01') || c.hour !== 18) return 0;
  let n = 0;
  for (const p of await linkedUsers(['parent'])) {
    const kids = await db.parentChild.findMany({
      where: { parentId: p.userId },
      select: { childId: true },
    });
    const l = lang(p.locale);
    for (const k of kids) {
      const r = await weeklyReport(k.childId, now, 30);
      if (
        await once(`month:${c.date}:${p.userId}:${k.childId}`, p.chatId, () =>
          sendMessage(
            p.chatId,
            TXT.month[l](r.name, r.questions, Math.round(r.accuracy * 100), r.activeDays),
            { text: TXT.weekBtn[l], url: url(l, `/parent/child/${k.childId}?span=month`) },
          ),
        )
      )
        n++;
    }
  }
  return n;
}

/** Administrators with a linked chat hear once about every plan request, online payment and waiting teacher. */
async function adminRequests(now: Date) {
  const since = new Date(now.getTime() - 3 * 86_400_000);
  const manual = manualOffered((await paymentContact()).card);
  const [requests, paid, staff] = await Promise.all([
    db.userProduct.findMany({
      // with online payment only, an unpaid order needs nothing from the administrator
      where: { status: 'pending', createdAt: { gte: since }, ...(manual ? {} : { id: '' }) },
      include: {
        product: { select: { title: true, price: true } },
        user: { select: { profile: { select: { displayName: true } } } },
      },
    }),
    db.payment.findMany({
      where: { state: PAID, performedAt: { gte: since } },
      include: {
        product: { select: { title: true } },
        user: { select: { profile: { select: { displayName: true } } } },
      },
    }),
    db.profile.findMany({
      where: { approved: false, user: { createdAt: { gte: since } } },
      select: { userId: true, displayName: true },
    }),
  ]);
  if (!requests.length && !paid.length && !staff.length) return 0;
  let n = 0;
  for (const p of await linkedUsers(['admin'])) {
    const l = lang(p.locale);
    const button = { text: TXT.adminBtn[l], url: url(l, '/admin/users') };
    const send = (key: string, text: string) =>
      once(`${key}:${p.userId}`, p.chatId, () => sendMessage(p.chatId, text, button));
    for (const r of requests) {
      const price = (r.pricePaid ?? r.product.price).toLocaleString('ru-RU');
      const text = TXT.planRequest[l](
        r.user.profile?.displayName ?? '',
        loc(r.product.title, l),
        price,
      );
      if (await send(`plan:${r.id}`, text)) n++;
    }
    for (const x of paid) {
      const text = TXT.paidOnline[l](
        x.user?.profile?.displayName ?? '',
        loc(x.product.title, l),
        x.amount.toLocaleString('ru-RU'),
        PROVIDER_NAMES[x.provider as OnlineProvider],
      );
      if (await send(`paid:${x.id}`, text)) n++;
    }
    for (const s of staff)
      if (await send(`staff:${s.userId}`, TXT.staffRequest[l](s.displayName))) n++;
  }
  return n;
}

/** Serious new faults of the site (lib/errors.ts), at most one message an hour. */
async function siteErrors(now: Date) {
  const rows = await unannouncedErrors(now);
  if (!rows.length) return 0;
  const hour = now.toISOString().slice(0, 13);
  let n = 0;
  for (const p of await linkedUsers(['admin'])) {
    const l = lang(p.locale);
    const list = rows
      .slice(0, 5)
      .map((e) => `• ${e.message.slice(0, 160)}${e.path ? ` (${e.path})` : ''} ×${e.count}`)
      .join('\n');
    const text = `${TXT.siteErrors[l](rows.length)}\n${list}`;
    if (
      await once(`errors:${hour}:${p.userId}`, p.chatId, () =>
        sendMessage(p.chatId, text, { text: TXT.adminBtn[l], url: url(l, '/admin/errors') }),
      )
    )
      n++;
  }
  if (n)
    await markAnnounced(
      rows.map((e) => e.id),
      now,
    );
  return n;
}

/**
 * Paid plans that end soon (3 days and 1 day before) or have just ended: the student and their parents are told
 * once per stage, in the daytime. The keys carry the end date, so an extended plan starts afresh.
 */
async function planEnding(now: Date) {
  const c = schoolClock(now);
  if (c.hour < 10 || c.hour >= 20) return 0;
  const linked = new Map((await linkedUsers(['student', 'parent'])).map((p) => [p.userId, p]));
  if (!linked.size) return 0;
  const parentIds = [...linked.values()].filter((p) => p.role === 'parent').map((p) => p.userId);
  const kids = parentIds.length
    ? await db.parentChild.findMany({ where: { parentId: { in: parentIds } } })
    : [];
  const students = [...linked.values()].filter((p) => p.role === 'student').map((p) => p.userId);
  const plans = await endingPlans([...new Set([...students, ...kids.map((k) => k.childId)])], now);
  if (!plans.length) return 0;
  const names = new Map(
    (
      await db.profile.findMany({
        where: { userId: { in: plans.map((p) => p.userId) } },
        select: { userId: true, displayName: true },
      })
    ).map((p) => [p.userId, p.displayName]),
  );
  let n = 0;
  for (const x of plans) {
    const left = x.validUntil.getTime() - now.getTime();
    // an old end date (the bot was off, or the chat was linked later) is not news any more
    if (x.ended && left < -2 * DAY_MS) continue;
    const stage = x.ended ? 'end' : left <= DAY_MS ? '1' : '3';
    const to = [x.userId, ...kids.filter((k) => k.childId === x.userId).map((k) => k.parentId)];
    for (const id of to) {
      const p = linked.get(id);
      if (!p) continue;
      const l = lang(p.locale);
      const child = p.role === 'parent' ? (names.get(x.userId) ?? '') : '';
      const text = TXT[x.ended ? 'planEnded' : 'planSoon'][l](
        loc(x.product.title, l),
        formatDate(x.validUntil, l),
        child,
      );
      if (
        await once(`planend:${x.id}:${x.validUntil.toISOString()}:${stage}:${id}`, p.chatId, () =>
          sendMessage(p.chatId, text, {
            text: TXT.planBtn[l],
            url: url(l, `/plans${child ? `?child=${x.userId}` : ''}`),
          }),
        )
      )
        n++;
    }
  }
  return n;
}

/** One round of Telegram notifications (the worker runs it every few minutes). */
export async function runNotifications(now = new Date()) {
  return {
    reminders: await dailyReminders(now),
    homework: await newHomework(now),
    weekly: await weeklyParents(now),
    monthly: await monthlyParents(now),
    lessonsSoon: await lessonsSoon(now),
    unmarked: await unmarkedAttendance(now),
    errors: await siteErrors(now),
    planEnding: await planEnding(now),
    admin: await adminRequests(now),
  };
}
