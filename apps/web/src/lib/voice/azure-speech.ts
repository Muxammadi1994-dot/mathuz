import 'server-only';
import { env } from '../env';
import { AZURE_VOICES, BCP47 } from './types';
import type { SpeechLocale } from './math-speech';

export function azureConfigured(): boolean {
  const e = env();
  return !!(e.AZURE_SPEECH_KEY && e.AZURE_SPEECH_REGION);
}

const escapeXml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

/** Voice for a language (env override, e.g. AZURE_VOICE_UZ=uz-UZ-SardorNeural). */
export function azureVoice(locale: SpeechLocale): string {
  const e = env();
  const o = { uz: e.AZURE_VOICE_UZ, ru: e.AZURE_VOICE_RU, en: e.AZURE_VOICE_EN }[locale];
  return o && /^[a-z]{2}-[A-Z]{2}-[A-Za-z]+Neural$/.test(o) ? o : AZURE_VOICES[locale];
}

/**
 * Uzbek Latin spelling the Uzbek voices are trained on: oʻ/gʻ use U+02BB, the glottal stop (taʼlim) U+02BC.
 * Texts usually carry ASCII/curly apostrophes, which make the voice clip or mispronounce the letter.
 */
export function normalizeUzbek(text: string): string {
  return text
    .replace(/([OoGg])['`‘’ʼ´]/g, '$1\u02BB')
    .replace(/([A-Za-zʻ])['`’ʼ´](?=[A-Za-z])/g, '$1\u02BC');
}

export function buildSsml(text: string, locale: SpeechLocale): string {
  const t = locale === 'uz' ? normalizeUzbek(text) : text;
  const rate = env().AZURE_TTS_RATE;
  const body = rate ? `<prosody rate="${rate}">${escapeXml(t)}</prosody>` : escapeXml(t);
  return `<speak version="1.0" xml:lang="${BCP47[locale]}"><voice name="${azureVoice(locale)}">${body}</voice></speak>`;
}

/** Changes whenever what we send to Azure changes (part of the audio cache key). */
export const AZURE_SSML_VERSION = 2;

/** Azure Speech REST TTS → MP3 bytes. Speed is applied client-side (playbackRate) so one clip serves all speeds. */
export async function azureSynthesize(text: string, locale: SpeechLocale): Promise<Buffer> {
  const e = env();
  const res = await fetch(
    `https://${e.AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`,
    {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': e.AZURE_SPEECH_KEY!,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'onlinemath',
      },
      body: buildSsml(text, locale),
      signal: AbortSignal.timeout(20000),
    },
  );
  if (!res.ok) throw new Error(`Azure TTS failed: ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

/** Azure Speech REST short-audio recognition (≤60s, WAV/OGG-Opus). */
export async function azureRecognize(
  audio: Buffer,
  contentType: string,
  locale: SpeechLocale,
): Promise<string> {
  const e = env();
  const url = `https://${e.AZURE_SPEECH_REGION}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=${BCP47[locale]}&format=simple`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': e.AZURE_SPEECH_KEY!,
      'Content-Type': contentType,
      Accept: 'application/json',
    },
    body: new Uint8Array(audio),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`Azure STT failed: ${res.status}`);
  const j = (await res.json()) as { RecognitionStatus: string; DisplayText?: string };
  return j.RecognitionStatus === 'Success' ? (j.DisplayText ?? '') : '';
}
