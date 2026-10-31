import { NextResponse } from 'next/server';
import { readLocalClip } from '@/lib/voice/audio-cache';

/** Serves locally cached audio clips (AUDIO_STORAGE=local). Clips are content-addressed and immutable. */
export async function GET(_req: Request, { params }: { params: Promise<{ key: string }> }) {
  const buf = await readLocalClip((await params).key);
  if (!buf) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  return new NextResponse(new Uint8Array(buf), {
    headers: {
      'content-type': 'audio/mpeg',
      'cache-control': 'public, max-age=31536000, immutable',
    },
  });
}
