import 'server-only';
import { env } from '../env';
import type { SpeechLocale } from './math-speech';

/** Calls the self-hosted TTS service (services/tts) → WAV bytes. */
export async function localSynthesize(text: string, locale: SpeechLocale): Promise<Buffer> {
  const e = env();
  const res = await fetch(`${e.LOCAL_TTS_URL}/synthesize`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(e.LOCAL_TTS_TOKEN ? { authorization: `Bearer ${e.LOCAL_TTS_TOKEN}` } : {}),
    },
    body: JSON.stringify({ text, language: locale, voice: e.LOCAL_TTS_VOICE || undefined }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!res.ok) throw new Error(`local TTS failed: ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}
