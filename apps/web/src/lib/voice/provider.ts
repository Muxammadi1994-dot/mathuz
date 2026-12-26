import 'server-only';
import { env } from '../env';
import { azureConfigured } from './azure-speech';
import { elevenConfigured } from './elevenlabs-tts';
import { geminiConfigured } from './gemini-tts';
import type { VoiceProviderId } from './types';

const localSpeaks = (locale: string) =>
  env()
    .LOCAL_TTS_LANGS.split(',')
    .map((l) => l.trim())
    .includes(locale);

/**
 * Effective voice provider. Local (own GPU service) and Azure are used only when configured; otherwise the
 * browser's Web Speech API.
 * TTS_PROVIDER=mock simulates speech with timers (tests, headless browsers).
 * With a locale: a local voice that does not speak it (LOCAL_TTS_LANGS) gives way to Azure or the browser.
 */
export function voiceProvider(locale?: string): VoiceProviderId {
  const p = env().TTS_PROVIDER;
  if (p === 'mock') return 'mock';
  if (p === 'local' && env().LOCAL_TTS_URL) {
    if (!locale || localSpeaks(locale)) return 'local';
    return azureConfigured() ? 'azure' : 'web';
  }
  if (p === 'azure' && azureConfigured()) return 'azure';
  if (p === 'gemini' && geminiConfigured()) return 'gemini';
  if (p === 'elevenlabs' && elevenConfigured()) return 'elevenlabs';
  return 'web';
}

/**
 * Who turns a spoken question into text. Separate from the reading voice: our own voice service only speaks, so with
 * TTS_PROVIDER=local questions are still recognized by Azure when its key is set.
 */
export function sttProvider(): VoiceProviderId {
  const p = env().TTS_PROVIDER;
  if (p === 'mock') return 'mock';
  return (p === 'azure' || p === 'local') && azureConfigured() ? 'azure' : 'web';
}
