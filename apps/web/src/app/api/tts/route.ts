import { recordError } from '@/lib/errors';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth/session';
import { rateLimit } from '@/lib/rate-limit';
import { getOrCreateClip } from '@/lib/voice/audio-cache';
import { voiceProvider } from '@/lib/voice/provider';
import { SERVER_VOICES, type ServerVoice } from '@/lib/voice/types';

const schema = z.object({ text: z.string().min(1).max(2000), locale: z.enum(['uz', 'ru', 'en']) });

/** New (not yet cached) clips one person may have synthesized per minute / per day — lessons are cached for all. */
const NEW_PER_MINUTE = 40;
const NEW_PER_DAY = 800;

/** Returns a cached server-side TTS clip URL (our own voice service, Azure, …) for speakable text. */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  const provider = voiceProvider(parsed.data?.locale);
  if (!(SERVER_VOICES as readonly string[]).includes(provider))
    return NextResponse.json({ error: 'server_tts_not_configured' }, { status: 400 });
  if (!parsed.success) return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  try {
    const clip = await getOrCreateClip(
      parsed.data.text,
      parsed.data.locale,
      provider as ServerVoice,
      () =>
        user.role === 'admin' ||
        (rateLimit(`tts-min:${user.id}`, NEW_PER_MINUTE, 60_000) &&
          rateLimit(`tts-day:${user.id}`, NEW_PER_DAY, 86_400_000)),
    );
    // over the limit: the browser reads it with its own voice
    if (!clip) return NextResponse.json({ error: 'limit' }, { status: 429 });
    return NextResponse.json(clip);
  } catch (e) {
    // the browser falls back to its own voice; the reason is kept in the server log
    console.error(`[tts] ${provider} failed:`, e instanceof Error ? e.message : e);
    await recordError({ source: 'server', error: e, path: '/api/tts' });
    return NextResponse.json({ error: 'tts_failed' }, { status: 502 });
  }
}
