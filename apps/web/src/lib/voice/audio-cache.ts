import 'server-only';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { db } from '../db';
import { env } from '../env';
import { AZURE_SSML_VERSION, azureSynthesize, azureVoice } from './azure-speech';
import { localSynthesize } from './local-tts';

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

/** Synthesizes once per (provider, voice, text) and caches the clip (SPEC 5.5). */
export async function getOrCreateClip(
  text: string,
  locale: SpeechLocale,
  provider: 'azure' | 'local' = 'azure',
): Promise<{ url: string; cached: boolean }> {
  const voice =
    provider === 'azure'
      ? `${azureVoice(locale)}:v${AZURE_SSML_VERSION}:${env().AZURE_TTS_RATE ?? '0'}`
      : `${env().LOCAL_TTS_VOICE || 'default'}:${locale}`;
  const key = clipKey(provider, voice, text);
  const hit = await db.audioClip.findUnique({ where: { key } });
  if (hit) return { url: hit.url, cached: true };
  const [bytes, format]: [Buffer, Format] =
    provider === 'azure'
      ? [await azureSynthesize(text, locale), 'mp3']
      : [await localSynthesize(text, locale), 'wav'];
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
