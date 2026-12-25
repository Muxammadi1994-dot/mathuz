import 'server-only';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { db } from '../db';
import { env } from '../env';
import { AZURE_SSML_VERSION, azureSynthesize, azureVoice } from './azure-speech';
import { localSynthesize } from './local-tts';
import { elevenSynthesize } from './elevenlabs-tts';
import { GEMINI_STYLE_VERSION, geminiModel, geminiSynthesize, geminiVoice } from './gemini-tts';
import type { ServerVoice } from './types';

import type { SpeechLocale } from './math-speech';

export const LOCAL_AUDIO_DIR = join(process.cwd(), '.data', 'audio-cache');

export function clipKey(provider: string, voice: string, text: string): string {
  return createHash('sha256').update(`${provider}|${voice}|${text}`).digest('hex').slice(0, 40);
}

type Format = 'mp3' | 'wav';
const MIME: Record<Format, string> = { mp3: 'audio/mpeg', wav: 'audio/wav' };

async function store(key: string, bytes: Buffer, format: Format): Promise<string> {
  const e = env();
  if (e.AUDIO_STORAGE === 'supabase' && e.NEXT_PUBLIC_SUPABASE_URL && e.SUPABASE_SERVICE_ROLE_KEY) {
    const sb = createClient(e.NEXT_PUBLIC_SUPABASE_URL, e.SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false },
    });
    const path = `${key}.${format}`;
    const { error } = await sb.storage
      .from('audio')
      .upload(path, bytes, { contentType: MIME[format], upsert: true });
    if (error) throw error;
    return sb.storage.from('audio').getPublicUrl(path).data.publicUrl;
  }
  await mkdir(LOCAL_AUDIO_DIR, { recursive: true });
  await writeFile(join(LOCAL_AUDIO_DIR, `${key}.${format}`), bytes);
  return `/api/audio/${key}`;
}

/** Cache key of a text in the current voice of a provider. */
function keyOf(text: string, locale: SpeechLocale, provider: ServerVoice): string {
  const e = env();
  const voice = {
    azure: () => `${azureVoice(locale)}:v${AZURE_SSML_VERSION}:${e.AZURE_TTS_RATE ?? '0'}`,
    local: () =>
      `${e.LOCAL_TTS_VOICE || 'default'}:${locale}${e.LOCAL_TTS_REVISION ? `:${e.LOCAL_TTS_REVISION}` : ''}`,
    gemini: () => `${geminiModel()}:${geminiVoice()}:s${GEMINI_STYLE_VERSION}:${locale}`,
    elevenlabs: () => `${e.ELEVENLABS_MODEL}:${e.ELEVENLABS_VOICE_ID}:${locale}`,
  }[provider]();
  return clipKey(provider, voice, text);
}

/** The texts that have no clip yet in the provider's current voice (each once). */
export async function missingClips(
  texts: string[],
  locale: SpeechLocale,
  provider: ServerVoice,
): Promise<string[]> {
  const byKey = new Map(texts.map((t) => [keyOf(t, locale, provider), t]));
  if (!byKey.size) return [];
  const have = await db.audioClip.findMany({
    where: { key: { in: [...byKey.keys()] } },
    select: { key: true },
  });
  for (const h of have) byKey.delete(h.key);
  return [...byKey.values()];
}

/** Synthesizes once per (provider, voice, text) and caches the clip (SPEC 5.5). */
export async function getOrCreateClip(
  text: string,
  locale: SpeechLocale,
  provider: ServerVoice = 'azure',
  /** called before a NEW clip is synthesized (paid); returning false refuses it */
  allowNew?: () => Promise<boolean> | boolean,
): Promise<{ url: string; cached: boolean } | null> {
  const key = keyOf(text, locale, provider);
  const hit = await db.audioClip.findUnique({ where: { key } });
  if (hit) return { url: hit.url, cached: true };
  if (allowNew && !(await allowNew())) return null;
  const synth: Record<ServerVoice, () => Promise<[Buffer, Format]>> = {
    azure: async () => [await azureSynthesize(text, locale), 'mp3'],
    local: () => localSynthesize(text, locale),
    gemini: async () => [await geminiSynthesize(text, locale), 'wav'],
    elevenlabs: async () => [await elevenSynthesize(text, locale), 'mp3'],
  };
  const [bytes, format] = await synth[provider]();
  const url = await store(key, bytes, format);
  await db.audioClip.upsert({ where: { key }, update: {}, create: { key, locale, provider, url } });
  return { url, cached: false };
}

/** Reads a locally cached clip (mp3 or wav). */
export async function readLocalClip(key: string): Promise<{ bytes: Buffer; mime: string } | null> {
  if (!/^[a-f0-9]{40}$/.test(key)) return null;
  for (const f of ['mp3', 'wav'] as Format[]) {
    try {
      return { bytes: await readFile(join(LOCAL_AUDIO_DIR, `${key}.${f}`)), mime: MIME[f] };
    } catch {
      // try next format
    }
  }
  return null;
}
