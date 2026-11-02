import type { SpeechLocale } from './math-speech';

export type VoiceProviderId = 'local' | 'azure' | 'gemini' | 'elevenlabs' | 'web' | 'mock';

/** Voices synthesized on the server and played from the audio cache. */
export const SERVER_VOICES = ['azure', 'local', 'gemini', 'elevenlabs'] as const;
export type ServerVoice = (typeof SERVER_VOICES)[number];

export interface SpeakOptions {
  locale: SpeechLocale;
  rate: number;
  onEnd: () => void;
  onError?: (e: unknown) => void;
}

export interface SpeechHandle {
  pause(): void;
  resume(): void;
  stop(): void;
  setRate(rate: number): void;
}

/** Text-to-speech provider (SPEC 5.5). `text` is already converted to speakable words. */
export interface TtsProvider {
  readonly id: VoiceProviderId;
  speak(text: string, opts: SpeakOptions): SpeechHandle;
  /** Prepares the clip of an upcoming text so it starts without a pause (server voices). */
  prefetch?(text: string, locale: SpeechLocale): void;
}

export interface ListenOptions {
  locale: SpeechLocale;
  onResult: (text: string) => void;
  onError?: (e: unknown) => void;
  onEnd?: () => void;
}

/** Speech-to-text provider (SPEC 5.5). Returns a function that stops listening. */
export interface SttProvider {
  readonly id: VoiceProviderId;
  available(): boolean;
  listen(opts: ListenOptions): () => void;
}

export const BCP47: Record<SpeechLocale, string> = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en-US' };

/** Azure neural voices per language. */
export const AZURE_VOICES: Record<SpeechLocale, string> = {
  uz: 'uz-UZ-MadinaNeural',
  ru: 'ru-RU-SvetlanaNeural',
  en: 'en-US-JennyNeural',
};
