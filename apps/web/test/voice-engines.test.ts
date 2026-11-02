import { afterEach, describe, expect, it, vi } from 'vitest';
import { geminiRequestBody, pcmToWav, TEACHER_STYLE } from '@/lib/voice/gemini-tts';
import { resetEnvCache } from '@/lib/env';

afterEach(() => {
  vi.unstubAllEnvs();
  resetEnvCache();
});

describe('natural voice engines', () => {
  it('packs Gemini PCM into a valid WAV', () => {
    const wav = pcmToWav(Buffer.alloc(480), 24000);
    expect(wav.subarray(0, 4).toString()).toBe('RIFF');
    expect(wav.subarray(8, 12).toString()).toBe('WAVE');
    expect(wav.readUInt32LE(24)).toBe(24000);
    expect(wav.readUInt32LE(40)).toBe(480);
    expect(wav.length).toBe(44 + 480);
  });

  it('asks Gemini to read like a warm teacher, with Uzbek letters normalised', () => {
    const body = geminiRequestBody("Bo'yi to'rt santimetr. Nega?", 'uz');
    const text = body.contents[0]!.parts[0]!.text;
    expect(text.startsWith(TEACHER_STYLE.uz)).toBe(true);
    expect(text).toContain('Boʻyi toʻrt');
    expect(body.generationConfig.responseModalities).toEqual(['AUDIO']);
    expect(TEACHER_STYLE.ru).toContain('учитель');
    expect(TEACHER_STYLE.en).toContain('teacher');
  });

  it('uses a configured engine and falls back to the browser voice otherwise', async () => {
    const { voiceProvider } = await import('@/lib/voice/provider');
    vi.stubEnv('TTS_PROVIDER', 'gemini');
    vi.stubEnv('GEMINI_API_KEY', '');
    resetEnvCache();
    expect(voiceProvider()).toBe('web');
    vi.stubEnv('GEMINI_API_KEY', 'test-key');
    resetEnvCache();
    expect(voiceProvider()).toBe('gemini');
    vi.stubEnv('TTS_PROVIDER', 'elevenlabs');
    vi.stubEnv('ELEVENLABS_API_KEY', 'k');
    vi.stubEnv('ELEVENLABS_VOICE_ID', 'v');
    resetEnvCache();
    expect(voiceProvider()).toBe('elevenlabs');
  });
});
