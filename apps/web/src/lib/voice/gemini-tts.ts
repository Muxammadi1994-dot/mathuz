import 'server-only';
import { env } from '../env';
import { normalizeUzbek } from './azure-speech';
import type { SpeechLocale } from './math-speech';

/**
 * Google Gemini TTS: a natural, expressive voice that follows a spoken-style instruction ("read like a warm
 * teacher"). Uzbek is supported by the current Gemini TTS models. Output is 24 kHz 16-bit PCM → WAV.
 */
export function geminiConfigured(): boolean {
  return !!env().GEMINI_API_KEY;
}

/** How the teacher should sound; part of the audio cache key (change it → clips are re-synthesized). */
export const TEACHER_STYLE: Record<SpeechLocale, string> = {
  uz: "Quyidagi matnni o'zbek tilida, tajribali va mehribon matematika o'qituvchisi doska oldida o'quvchiga tushuntirayotgandek o'qing: tabiiy suhbat ohangida, shoshilmasdan, gaplar orasida qisqa pauza bilan; muhim atama va sonlarga urg'u bering, savollarni savol ohangida, maqtovni iliq ovozda ayting. Ko'rsatmaning o'zini o'qimang.",
  ru: 'Прочитайте текст по-русски как опытный, доброжелательный учитель математики, объясняющий ученику у доски: живой разговорной интонацией, не торопясь, с паузами между фразами; выделяйте голосом ключевые термины и числа, вопросы — с вопросительной интонацией, похвалу — тепло. Саму инструкцию не читайте.',
  en: 'Read the text like an experienced, warm maths teacher explaining at the board to one student: natural conversational tone, unhurried, short pauses between sentences; stress key terms and numbers, ask questions with a questioning intonation, praise warmly. Do not read this instruction aloud.',
};
export const GEMINI_STYLE_VERSION = 1;

export function geminiModel(): string {
  return env().GEMINI_TTS_MODEL;
}
export function geminiVoice(): string {
  return env().GEMINI_TTS_VOICE;
}

/** Wraps raw little-endian 16-bit mono PCM in a WAV header. */
export function pcmToWav(pcm: Buffer, sampleRate: number): Buffer {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0);
  h.writeUInt32LE(36 + pcm.length, 4);
  h.write('WAVE', 8);
  h.write('fmt ', 12);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20); // PCM
  h.writeUInt16LE(1, 22); // mono
  h.writeUInt32LE(sampleRate, 24);
  h.writeUInt32LE(sampleRate * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write('data', 36);
  h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

export function geminiRequestBody(text: string, locale: SpeechLocale) {
  const t = locale === 'uz' ? normalizeUzbek(text) : text;
  return {
    contents: [{ parts: [{ text: `${TEACHER_STYLE[locale]}\n\n${t}` }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: geminiVoice() } } },
    },
  };
}

export async function geminiSynthesize(text: string, locale: SpeechLocale): Promise<Buffer> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(geminiModel())}:generateContent`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': env().GEMINI_API_KEY! },
      body: JSON.stringify(geminiRequestBody(text, locale)),
      signal: AbortSignal.timeout(60000),
    },
  );
  if (!res.ok)
    throw new Error(`Gemini TTS failed: ${res.status} ${(await res.text()).slice(0, 200)}`);
  const j = (await res.json()) as {
    candidates?: {
      content?: { parts?: { inlineData?: { data?: string; mimeType?: string } }[] };
    }[];
  };
  const part = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
  if (!part?.data) throw new Error('Gemini TTS returned no audio');
  const rate = Number(/rate=(\d+)/.exec(part.mimeType ?? '')?.[1] ?? 24000);
  return pcmToWav(Buffer.from(part.data, 'base64'), rate);
}
