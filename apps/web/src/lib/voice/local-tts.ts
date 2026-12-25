import 'server-only';
import { env } from '../env';
import type { SpeechLocale } from './math-speech';

/** Calls the self-hosted TTS service (services/tts): MP3, or WAV from an older service without MP3 support. */
export async function localSynthesize(
  text: string,
  locale: SpeechLocale,
): Promise<[Buffer, 'mp3' | 'wav']> {
  const e = env();
  const res = await fetch(`${e.LOCAL_TTS_URL}/synthesize`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(e.LOCAL_TTS_TOKEN ? { authorization: `Bearer ${e.LOCAL_TTS_TOKEN}` } : {}),
    },
    body: JSON.stringify({
      text,
      language: locale,
      voice: e.LOCAL_TTS_VOICE || undefined,
      format: 'mp3',
    }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!res.ok) throw new Error(`local TTS failed: ${res.status}`);
  const mp3 = res.headers.get('content-type')?.includes('mpeg');
  return [Buffer.from(await res.arrayBuffer()), mp3 ? 'mp3' : 'wav'];
}
