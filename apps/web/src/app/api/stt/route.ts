import { recordError } from '@/lib/errors';
import { NextResponse, type NextRequest } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { rateLimit } from '@/lib/rate-limit';
import { azureRecognize } from '@/lib/voice/azure-speech';
import { sttProvider } from '@/lib/voice/provider';

/** Speech-to-text via Azure for browsers without the Web Speech recognition API. Body: raw audio (≤1 MB). */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (
    !rateLimit(`stt-min:${user.id}`, 10, 60_000) ||
    !rateLimit(`stt-day:${user.id}`, 300, 86_400_000)
  )
    return NextResponse.json({ error: 'limit' }, { status: 429 });
  if (sttProvider() !== 'azure')
    return NextResponse.json({ error: 'azure_not_configured' }, { status: 400 });
  const locale = req.nextUrl.searchParams.get('locale');
  if (locale !== 'uz' && locale !== 'ru' && locale !== 'en')
    return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  const buf = Buffer.from(await req.arrayBuffer());
  if (buf.length === 0 || buf.length > 1_000_000)
    return NextResponse.json({ error: 'bad_audio' }, { status: 400 });
  try {
    const text = await azureRecognize(
      buf,
      req.headers.get('content-type') ?? 'audio/ogg; codecs=opus',
      locale,
    );
    return NextResponse.json({ text });
  } catch (e) {
    await recordError({ source: 'server', error: e, path: '/api/stt' });
    return NextResponse.json({ error: 'stt_failed' }, { status: 502 });
  }
}
