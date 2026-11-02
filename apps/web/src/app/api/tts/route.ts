import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth/session';
import { getOrCreateClip } from '@/lib/voice/audio-cache';
import { voiceProvider } from '@/lib/voice/provider';
import { SERVER_VOICES, type ServerVoice } from '@/lib/voice/types';

const schema = z.object({ text: z.string().min(1).max(3000), locale: z.enum(['uz', 'ru', 'en']) });

/** Returns a cached server-side TTS clip URL (Azure or the local GPU service) for speakable text. */
export async function POST(req: NextRequest) {
  if (!(await getCurrentUser()))
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  const provider = voiceProvider();
  if (!(SERVER_VOICES as readonly string[]).includes(provider))
    return NextResponse.json({ error: 'server_tts_not_configured' }, { status: 400 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  try {
    return NextResponse.json(
      await getOrCreateClip(parsed.data.text, parsed.data.locale, provider as ServerVoice),
    );
  } catch (e) {
    // the browser falls back to its own voice; the reason is kept in the server log
    console.error(`[tts] ${provider} failed:`, e instanceof Error ? e.message : e);
    return NextResponse.json({ error: 'tts_failed' }, { status: 502 });
  }
}
