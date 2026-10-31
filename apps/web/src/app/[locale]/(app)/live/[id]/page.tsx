import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Circle } from 'lucide-react';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { getRoomForUser } from '@/lib/services/live';
import { livekitConfigured } from '@/lib/live/livekit';
import { loc } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LiveRoomClient } from '@/components/live/live-room';
import { endLiveRoomAction, toggleRecordingAction, toggleStudentsDrawAction } from '../actions';

export default async function LivePage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const access = await getRoomForUser(user.id, id);
  if (!access) notFound();
  const { room, isHost } = access;
  const t = await getTranslations('live');
  if (room.endedAt)
    return (
      <p className="py-10 text-center text-lg" data-testid="live-ended">
        {t('ended')}
      </p>
    );
  const skills = isHost
    ? await db.skill.findMany({
        where: {
          topic: { unit: { track: { slug: room.group.trackSlug ?? 'sat' } } },
          questions: { some: {} },
        },
        orderBy: [{ topic: { unit: { order: 'asc' } } }, { topic: { order: 'asc' } }],
      })
    : [];
  const video = livekitConfigured();
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-xl font-bold" data-testid="live-title">
          {room.title}
        </h1>
        {room.egressId && (
          <span className="flex items-center gap-1 text-sm text-danger">
            <Circle className="h-3 w-3 fill-current" aria-hidden /> {t('recording')}
          </span>
        )}
        {isHost && (
          <>
            <form action={toggleStudentsDrawAction.bind(null, room.id)}>
              <Button size="sm" variant="outline" type="submit" data-testid="toggle-draw">
                {room.studentsCanDraw ? t('studentsDraw') : t('studentsDrawOff')}
              </Button>
            </form>
            {video && (
              <form action={toggleRecordingAction.bind(null, room.id)}>
                <Button size="sm" variant="outline" type="submit">
                  {room.egressId ? t('stopRecord') : t('record')}
                </Button>
              </form>
            )}
            <form action={endLiveRoomAction.bind(null, room.id)}>
              <Button size="sm" variant="danger" type="submit" data-testid="end-live">
                {t('end')}
              </Button>
            </form>
          </>
        )}
      </div>
      <LiveRoomClient
        roomId={room.id}
        locale={locale}
        isHost={isHost}
        videoEnabled={video}
        skills={skills.map((s) => ({ id: s.id, title: loc(s.title, locale) }))}
      />
    </div>
  );
}
