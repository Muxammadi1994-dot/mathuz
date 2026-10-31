import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { getRoomForUser } from '@/lib/services/live';
import { livekitConfigured, livekitToken } from '@/lib/live/livekit';

/** LiveKit access token for the room's video/audio (404 when LiveKit is not configured). */
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (!livekitConfigured())
    return NextResponse.json({ error: 'livekit_not_configured' }, { status: 404 });
  const access = await getRoomForUser(user.id, (await params).id);
  if (!access || access.room.endedAt)
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  return NextResponse.json(
    await livekitToken(`mathuz-${access.room.id}`, user.id, user.displayName, access.isHost),
  );
}
