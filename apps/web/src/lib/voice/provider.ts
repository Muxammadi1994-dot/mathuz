import 'server-only';
import { env } from '../env';
import { azureConfigured } from './azure-speech';
import type { VoiceProviderId } from './types';

/**
 * Effective voice provider. Local (own GPU service) and Azure are used only when configured; otherwise the
 * browser's Web Speech API.
 * TTS_PROVIDER=mock simulates speech with timers (tests, headless browsers).
 */
export function voiceProvider(): VoiceProviderId {
  const p = env().TTS_PROVIDER;
  if (p === 'mock') return 'mock';
  if (p === 'local' && env().LOCAL_TTS_URL) return 'local';
  if (p === 'azure' && azureConfigured()) return 'azure';
  return 'web';
}
