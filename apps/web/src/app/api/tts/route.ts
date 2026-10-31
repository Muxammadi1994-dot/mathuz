import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth/session';
import { getOrCreateClip } from '@/lib/voice/audio-cache';
import { voiceProvider } from '@/lib/voice/provider';

const schema = z.object({ text: z.string().min(1).max(3000), locale: z.enum(['uz', 'ru', 'en']) });

/** Returns a cached Azure TTS clip URL for speakable text. */
export async function POST(req: NextRequest) {
  if (!(await getCurrentUser()))
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (voiceProvider() !== 'azure')
    return NextResponse.json({ error: 'azure_not_configured' }, { status: 400 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  try {
    return NextResponse.json(await getOrCreateClip(parsed.data.text, parsed.data.locale));
  } catch {
    return NextResponse.json({ error: 'tts_failed' }, { status: 502 });
  }
}
