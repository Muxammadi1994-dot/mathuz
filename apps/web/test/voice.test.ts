import { describe, expect, it } from 'vitest';
import { buildSsml } from '@/lib/voice/azure-speech';
import { clipKey } from '@/lib/voice/audio-cache';
import { pickVoice } from '@/lib/voice/client';

describe('azure ssml', () => {
  it('uses the right neural voice and escapes text', () => {
    const s = buildSsml('a < b & "c"', 'uz');
    expect(s).toContain('uz-UZ-MadinaNeural');
    expect(s).toContain('a &lt; b &amp; &quot;c&quot;');
    expect(buildSsml('x', 'ru')).toContain('xml:lang="ru-RU"');
  });
});

describe('audio cache key', () => {
  it('is stable and content-addressed', () => {
    expect(clipKey('azure', 'v', 'hello')).toBe(clipKey('azure', 'v', 'hello'));
    expect(clipKey('azure', 'v', 'hello')).not.toBe(clipKey('azure', 'v', 'hello!'));
    expect(clipKey('azure', 'v', 'x')).toMatch(/^[a-f0-9]{40}$/);
  });
});

describe('browser voice selection', () => {
  const v = (lang: string) => ({ lang, name: lang }) as SpeechSynthesisVoice;
  it('prefers an Uzbek voice, then Turkish', () => {
    expect(pickVoice([v('en-US'), v('tr-TR')], 'uz')?.lang).toBe('tr-TR');
    expect(pickVoice([v('tr-TR'), v('uz-UZ')], 'uz')?.lang).toBe('uz-UZ');
    expect(pickVoice([v('en-US')], 'ru')).toBeUndefined();
  });
});

describe('Uzbek text for the neural voice', () => {
  it('uses the proper oʻ/gʻ letters and the glottal stop', async () => {
    const { normalizeUzbek } = await import('@/lib/voice/azure-speech');
    expect(normalizeUzbek("O'zbekiston, to'g'ri, g`oya")).toBe('Oʻzbekiston, toʻgʻri, gʻoya');
    expect(normalizeUzbek("ta'lim, ma'lum, san’at")).toBe('taʼlim, maʼlum, sanʼat');
    // quotes around words stay quotes
    expect(normalizeUzbek("'x' deb")).toBe("'x' deb");
  });

  it('puts the normalized text into the SSML of Uzbek only', () => {
    expect(buildSsml("to'g'ri", 'uz')).toContain('toʻgʻri');
    expect(buildSsml("it's", 'en')).toContain('it&apos;s');
  });
});

describe('teacher-like prosody for Azure', () => {
  it('raises questions, warms praise, pauses after attention words and between sentences', async () => {
    const { buildSsml, sentenceSsml } = await import('@/lib/voice/azure-speech');
    expect(sentenceSsml('Nechta yechim bor?', 'uz')).toBe(
      '<prosody pitch="+6%" rate="-4%">Nechta yechim bor?</prosody>',
    );
    expect(sentenceSsml('Ajoyib, toʻgʻri topdingiz.', 'uz')).toContain('pitch="+5%"');
    expect(sentenceSsml('Qarang, bu yerda kvadrat bor.', 'uz')).toBe(
      'Qarang,<break time="300ms"/> bu yerda kvadrat bor.',
    );
    expect(sentenceSsml('Bu «gipotenuza» deyiladi.', 'uz')).toContain(
      '<prosody rate="-12%" pitch="+4%">«gipotenuza»</prosody>',
    );
    const ssml = buildSsml('Birinchi gap. Ikkinchi gap?', 'uz');
    expect(ssml).toContain('Birinchi gap.<break time="380ms"/><prosody pitch="+6%"');
    expect(ssml.startsWith('<speak version="1.0" xmlns=')).toBe(true);
  });

  it('wraps a multilingual voice of another language in <lang>', async () => {
    const { vi } = await import('vitest');
    const { resetEnvCache } = await import('@/lib/env');
    vi.stubEnv('AZURE_VOICE_UZ', 'en-US-AndrewMultilingualNeural');
    resetEnvCache();
    const { buildSsml } = await import('@/lib/voice/azure-speech');
    const ssml = buildSsml('Salom.', 'uz');
    expect(ssml).toContain('<voice name="en-US-AndrewMultilingualNeural"><lang xml:lang="uz-UZ">');
    vi.unstubAllEnvs();
    resetEnvCache();
  });
});
