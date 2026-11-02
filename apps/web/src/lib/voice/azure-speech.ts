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
  // e.g. uz-UZ-SardorNeural, or a multilingual voice such as en-US-AndrewMultilingualNeural
  return o && /^[a-z]{2}-[A-Z]{2}-[A-Za-z]+(:[A-Za-z]+)?Neural$/.test(o) ? o : AZURE_VOICES[locale];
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

/** Words that open praise or encouragement: spoken warmer and a little livelier. */
const PRAISE: Record<SpeechLocale, RegExp> = {
  uz: /^(ajoyib|barakalla|zo'r|zoʻr|to'g'ri|toʻgʻri|juda yaxshi|offarin|qoyil|yaxshi)\b/i,
  ru: /^(отлично|молодец|молодцы|верно|правильно|прекрасно|замечательно|хорошо)/i,
  en: /^(great|well done|excellent|correct|exactly|good job|nice|perfect)\b/i,
};
/** Attention words a teacher pauses after ("Qarang, …"). */
const ATTENTION: Record<SpeechLocale, RegExp> = {
  uz: /^(qarang|diqqat|demak|eslang|e'tibor bering|eʼtibor bering|endi|xo'sh|xoʻsh)\b,?/i,
  ru: /^(посмотрите|смотрите|внимание|итак|значит|запомните|теперь|обратите внимание)\b,?/i,
  en: /^(look|now|so|remember|notice|careful)\b,?/i,
};

/**
 * One sentence of teacher speech as SSML: questions rise and slow down a little, praise is warmer,
 * «quoted terms» are stressed (slower, slightly higher), and the teacher pauses after "Qarang," and at ":" / "—".
 */
export function sentenceSsml(sentence: string, locale: SpeechLocale): string {
  const s = sentence.trim();
  if (!s) return '';
  let body = escapeXml(s)
    .replace(/«([^»]{1,60})»/g, '<prosody rate="-12%" pitch="+4%">«$1»</prosody>')
    .replace(/:\s/g, ':<break time="250ms"/> ')
    .replace(/\s[—–]\s/g, ' —<break time="200ms"/> ');
  const att = ATTENTION[locale].exec(s);
  if (att) {
    const head = escapeXml(att[0]);
    if (body.startsWith(head)) body = `${head}<break time="300ms"/>${body.slice(head.length)}`;
  }
  if (/\?\s*$/.test(s)) return `<prosody pitch="+6%" rate="-4%">${body}</prosody>`;
  if (PRAISE[locale].test(s) || /!\s*$/.test(s))
    return `<prosody pitch="+5%" rate="+3%">${body}</prosody>`;
  return body;
}

/** Splits speech into sentences (keeps the end punctuation). */
export function splitSentences(text: string): string[] {
  return (
    text
      .match(/[^.!?…]+(?:[.!?…]+|$)/g)
      ?.map((x) => x.trim())
      .filter(Boolean) ?? [text]
  );
}

export function buildSsml(text: string, locale: SpeechLocale): string {
  const t = locale === 'uz' ? normalizeUzbek(text) : text;
  const voice = azureVoice(locale);
  const rate = env().AZURE_TTS_RATE;
  const sentences = splitSentences(t).map((x) => sentenceSsml(x, locale));
  // a natural pause between sentences, like a teacher letting the idea land
  const inner = sentences.join('<break time="380ms"/>');
  let body = rate ? `<prosody rate="${rate}">${inner}</prosody>` : inner;
  // a multilingual voice of another language must be told which language it is speaking
  if (!voice.startsWith(BCP47[locale])) body = `<lang xml:lang="${BCP47[locale]}">${body}</lang>`;
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${BCP47[locale]}"><voice name="${voice}">${body}</voice></speak>`;
}

/** Changes whenever what we send to Azure changes (part of the audio cache key). */
export const AZURE_SSML_VERSION = 3;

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
