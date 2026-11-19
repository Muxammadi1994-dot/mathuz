import { NextResponse, type NextRequest } from 'next/server';
import { getTranslations } from 'next-intl/server';
import { getCurrentUser } from '@/lib/auth/session';
import { db } from '@/lib/db';
import { formatDate } from '@/lib/dates';
import { isPeriod, periodOf } from '@/lib/payroll';
import { STAFF_ROLES, teacherStatement } from '@/lib/services/staff';

export const runtime = 'nodejs';

/** A cell for CSV: quoted, quotes doubled, and a leading = + - @ neutralised (no formulas in Excel). */
function cell(v: unknown): string {
  let s = v === null || v === undefined ? '' : String(v);
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

/** Admin: every teacher's lessons of a month as CSV (for the accountant / a spreadsheet). */
export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin')
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  const q = req.nextUrl.searchParams;
  const period = isPeriod(q.get('period') ?? '') ? q.get('period')! : periodOf(new Date());
  const locale = ['uz', 'ru', 'en'].includes(q.get('locale') ?? '') ? q.get('locale')! : 'uz';
  const t = await getTranslations({ locale, namespace: 'staffAdmin' });
  const tp = await getTranslations({ locale, namespace: 'plans' });
  const staff = await db.profile.findMany({
    where: { role: { in: [...STAFF_ROLES] } },
    include: { user: { select: { email: true, username: true } } },
    orderBy: { displayName: 'asc' },
  });
  const lines = [
    [
      t('colName'),
      t('login'),
      t('colWhen'),
      t('colType'),
      t('colWhat'),
      t('colStudents'),
      t('colLive'),
      t('colState'),
      t('colFlags'),
      t('colPay'),
      t('paid'),
    ],
  ];
  for (const p of staff) {
    const st = await teacherStatement(p.userId, period);
    for (const r of st.rows) {
      const minutes = r.room?.endedAt
        ? Math.round((r.room.endedAt.getTime() - r.room.startedAt.getTime()) / 60_000)
        : null;
      lines.push([
        p.displayName,
        p.user.email ?? p.user.username ?? '',
        formatDate(r.startsAt, locale, 'dateTime'),
        tp(`modes.${r.mode}` as never),
        r.groupName ?? r.topic ?? '',
        `${r.booked} / ${r.attended}`,
        !r.room ? t('noLive') : minutes === null ? t('notEnded') : t('minutes', { n: minutes }),
        t(`states.${r.state}`),
        r.flags.map((f) => t(`flags.${f}`)).join('; '),
        String(r.pay),
        r.paid ? t('paidMark') : '',
      ]);
    }
  }
  const body = '﻿' + lines.map((l) => l.map(cell).join(',')).join('\r\n') + '\r\n';
  return new NextResponse(body, {
    headers: {
      'content-type': 'text/csv; charset=utf-8',
      'content-disposition': `attachment; filename="onlinemath-teachers-${period}.csv"`,
      'cache-control': 'no-store',
    },
  });
}
