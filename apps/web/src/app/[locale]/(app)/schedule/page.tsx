import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { studentSchedule } from '@/lib/services/schedule';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LocalTime } from '@/components/ui/local-time';
import { pageTitle } from '@/lib/page-title';
import { bookSlotAction, cancelBookingAction } from './actions';

export const generateMetadata = pageTitle('nav.schedule');

export default async function SchedulePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { locale } = await params;
  const { error } = await searchParams;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  const t = await getTranslations('schedule');
  const tp = await getTranslations('plans');
  const s = await studentSchedule(user.id);
  const now = Date.now();
  const name = (x: { profile: { displayName: string } | null }) => x.profile?.displayName ?? '';
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      {error && (
        <p
          role="alert"
          className="rounded-lg bg-danger/10 p-3 text-danger"
          data-testid="schedule-error"
        >
          {t.has(`errors.${error}`) ? t(`errors.${error}` as never) : error}{' '}
          {(error === 'no_product' || error === 'no_lessons') && (
            <Link href="/plans" className="underline">
              {t('getPlan')}
            </Link>
          )}
        </p>
      )}
      {s.entitlements.some((e) => e.product.lessonsPerPeriod > 0) && (
        <div className="flex flex-wrap gap-2 text-sm">
          {s.entitlements
            .filter((e) => e.product.lessonsPerPeriod > 0)
            .map((e) => (
              <Badge key={e.id} data-testid="lessons-left">
                {tp(`modes.${e.product.mode}` as never)}: {tp('left', { n: e.lessonsLeft })}
              </Badge>
            ))}
        </div>
      )}
      <Card className="space-y-2">
        <CardTitle className="text-base">{t('mine')}</CardTitle>
        {s.myBookings.length + s.groupClasses.length === 0 && (
          <p className="text-sm text-muted-foreground">{t('none')}</p>
        )}
        <ul className="space-y-2" data-testid="my-bookings">
          {[
            ...s.myBookings.map((b) => ({ key: b.id, slot: b.slot, booking: b })),
            ...s.groupClasses.map((g) => ({ key: g.id, slot: g, booking: null })),
          ]
            .sort((a, b) => a.slot.startsAt.getTime() - b.slot.startsAt.getTime())
            .map(({ key, slot, booking }) => {
              const live = slot.room && !slot.room.endedAt;
              return (
                <li key={key} className="flex flex-wrap items-center gap-2 text-sm">
                  <LocalTime iso={slot.startsAt.toISOString()} locale={locale} />
                  <span className="font-medium">
                    {slot.topic ?? tp(`modes.${slot.mode}` as never)}
                  </span>
                  <span className="mr-auto text-muted-foreground">
                    {t('with', { name: name(slot.teacher) })}
                  </span>
                  {booking ? (
                    <Badge
                      tone={
                        booking.status === 'attended'
                          ? 'success'
                          : booking.status === 'missed'
                            ? 'danger'
                            : 'default'
                      }
                    >
                      {t(`status.${booking.status}` as never)}
                    </Badge>
                  ) : (
                    <Badge tone="muted">{tp('modes.group')}</Badge>
                  )}
                  {live && (
                    <Button asChild size="sm">
                      <Link href={`/live/${slot.room!.id}`}>{t('join')}</Link>
                    </Button>
                  )}
                  {booking?.status === 'booked' && slot.startsAt.getTime() > now && (
                    <form action={cancelBookingAction.bind(null, booking.id)}>
                      <Button type="submit" size="sm" variant="ghost" data-testid="booking-cancel">
                        {t('cancel')}
                      </Button>
                    </form>
                  )}
                </li>
              );
            })}
        </ul>
        <p className="text-xs text-muted-foreground">{t('refundNote')}</p>
      </Card>
      <Card className="space-y-2">
        <CardTitle className="text-base">{t('available')}</CardTitle>
        {s.open.length === 0 && <p className="text-sm text-muted-foreground">{t('none')}</p>}
        <ul className="space-y-2" data-testid="open-slots">
          {s.open.map((o) => (
            <li key={o.id} className="flex flex-wrap items-center gap-2 text-sm">
              <LocalTime iso={o.startsAt.toISOString()} locale={locale} />
              <Badge tone="muted">{tp(`modes.${o.mode}` as never)}</Badge>
              <span className="font-medium">{o.topic}</span>
              <span className="mr-auto text-muted-foreground">
                {t('with', { name: name(o.teacher) })}
              </span>
              <span className="text-xs text-muted-foreground">
                {t('seats', { n: o._count.bookings, cap: o.capacity })}
              </span>
              <form action={bookSlotAction.bind(null, o.id)}>
                <Button
                  type="submit"
                  size="sm"
                  variant={o.check.ok ? 'default' : 'outline'}
                  title={o.check.ok ? undefined : t(`errors.${o.check.error}` as never)}
                  data-testid="slot-book"
                >
                  {t('book')}
                </Button>
              </form>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
