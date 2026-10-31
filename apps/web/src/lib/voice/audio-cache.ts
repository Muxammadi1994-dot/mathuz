import 'server-only';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { db } from '../db';
import { env } from '../env';
import { azureSynthesize } from './azure-speech';
import { AZURE_VOICES } from './types';
import type { SpeechLocale } from './math-speech';

export const LOCAL_AUDIO_DIR = join(process.cwd(), '.data', 'audio-cache');

export function clipKey(provider: string, voice: string, text: string): string {
  return createHash('sha256').update(`${provider}|${voice}|${text}`).digest('hex').slice(0, 40);
}

async function store(key: string, mp3: Buffer): Promise<string> {
  const e = env();
  if (e.AUDIO_STORAGE === 'supabase' && e.NEXT_PUBLIC_SUPABASE_URL && e.SUPABASE_SERVICE_ROLE_KEY) {
    const sb = createClient(e.NEXT_PUBLIC_SUPABASE_URL, e.SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false },
    });
    const path = `${key}.mp3`;
    const { error } = await sb.storage
      .from('audio')
      .upload(path, mp3, { contentType: 'audio/mpeg', upsert: true });
    if (error) throw error;
    return sb.storage.from('audio').getPublicUrl(path).data.publicUrl;
  }
  await mkdir(LOCAL_AUDIO_DIR, { recursive: true });
  await writeFile(join(LOCAL_AUDIO_DIR, `${key}.mp3`), mp3);
  return `/api/audio/${key}`;
}

/** Returns a URL for the spoken clip, synthesizing and caching it on first use (SPEC 5.5). */
export async function getOrCreateClip(
  text: string,
  locale: SpeechLocale,
): Promise<{ url: string; cached: boolean }> {
  const voice = AZURE_VOICES[locale];
  const key = clipKey('azure', voice, text);
  const hit = await db.audioClip.findUnique({ where: { key } });
  if (hit) return { url: hit.url, cached: true };
  const url = await store(key, await azureSynthesize(text, locale));
  await db.audioClip.upsert({
    where: { key },
    update: {},
    create: { key, locale, provider: 'azure', url },
  });
  return { url, cached: false };
}

export async function readLocalClip(key: string): Promise<Buffer | null> {
  if (!/^[a-f0-9]{40}$/.test(key)) return null;
  try {
    return await readFile(join(LOCAL_AUDIO_DIR, `${key}.mp3`));
  } catch {
    return null;
  }
}
