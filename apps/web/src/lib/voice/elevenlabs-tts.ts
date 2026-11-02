import 'server-only';
import { env } from '../env';
import { normalizeUzbek } from './azure-speech';
import type { SpeechLocale } from './math-speech';

/** ElevenLabs (Eleven v3): very natural, expressive voices; Uzbek is among its languages. Output MP3. */
export function elevenConfigured(): boolean {
  const e = env();
  return !!(e.ELEVENLABS_API_KEY && e.ELEVENLABS_VOICE_ID);
}

export async function elevenSynthesize(text: string, locale: SpeechLocale): Promise<Buffer> {
  const e = env();
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(e.ELEVENLABS_VOICE_ID!)}?output_format=mp3_44100_128`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'xi-api-key': e.ELEVENLABS_API_KEY! },
      body: JSON.stringify({
        text: locale === 'uz' ? normalizeUzbek(text) : text,
        model_id: e.ELEVENLABS_MODEL,
        // Eleven v3 detects the language from the text and rejects language_code "uz"
      }),
      signal: AbortSignal.timeout(60000),
    },
  );
  if (!res.ok)
    throw new Error(`ElevenLabs TTS failed: ${res.status} ${(await res.text()).slice(0, 200)}`);
  return Buffer.from(await res.arrayBuffer());
}
