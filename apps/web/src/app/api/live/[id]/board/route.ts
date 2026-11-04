import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth/session';
import { getRoomForUser, pollLiveScene, pushLiveScene } from '@/lib/services/live';

export const dynamic = 'force-dynamic';

/** Shared live board: GET ?rev=n returns the scene when it changed, otherwise only metadata. */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const access = await getRoomForUser(user.id, (await params).id);
  if (!access) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  const since = Number(req.nextUrl.searchParams.get('rev') ?? -1);
  // the revision is compared against the room row (already loaded) — the scene JSON is read only when it changed
  const { rev, scene } = await pollLiveScene(access.room, Number.isFinite(since) ? since : -1);
  const meta = {
    rev,
    canDraw: access.isHost || access.room.studentsCanDraw,
    ended: !!access.room.endedAt,
  };
  // Unchanged scene: send only the (cheap) permission/state metadata.
  if (!scene) return NextResponse.json({ ...meta, unchanged: true });
  return NextResponse.json({ ...meta, elements: scene.elements, files: scene.files });
}

const bodySchema = z.object({
  elements: z
    .array(
      z.object({ id: z.string(), version: z.number(), versionNonce: z.number() }).passthrough(),
    )
    .max(5000),
  files: z.record(z.string(), z.unknown()).default({}),
});

/** Pushes local changes; only the host (or students when allowed) may draw. */
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const access = await getRoomForUser(user.id, (await params).id);
  if (!access) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  if (access.room.endedAt || !(access.isHost || access.room.studentsCanDraw))
    return NextResponse.json({ error: 'read_only' }, { status: 403 });
  const parsed = bodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  for (let attempt = 0; ; attempt++) {
    try {
      const rev = await pushLiveScene(
        access.room.id,
        parsed.data.elements as never,
        parsed.data.files,
      );
      return NextResponse.json({ rev });
    } catch (e) {
      // serialization conflicts under concurrent writers → retry
      if (
        attempt >= 4 ||
        !(e instanceof Error) ||
        !/serializ|deadlock|P2034/i.test(`${e.message} ${(e as { code?: string }).code ?? ''}`)
      )
        throw e;
    }
  }
}
