import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { db, synth } = vi.hoisted(() => ({
  db: {
    lesson: { findMany: vi.fn() },
    conceptLesson: { findMany: vi.fn() },
    courseLessonContent: { findMany: vi.fn() },
    audioClip: { findMany: vi.fn(), findUnique: vi.fn(), upsert: vi.fn() },
    job: { create: vi.fn(), findFirst: vi.fn() },
  },
  synth: vi.fn(),
}));
vi.mock('@/lib/db', () => ({ db }));
vi.mock('@/lib/voice/local-tts', () => ({ localSynthesize: synth }));
vi.mock('node:fs/promises', () => ({
  mkdir: vi.fn(),
  writeFile: vi.fn(),
  readFile: vi.fn(),
}));

import { resetEnvCache } from '@/lib/env';
import { lessonSpeech, runVoiceJob, startVoiceJob } from '@/lib/services/lesson-voice';
import { sttProvider, voiceProvider } from '@/lib/voice/provider';

const lesson = (...say: string[]) => ({ contentJson: { steps: say.map((s) => ({ say: s })) } });
const clips = new Set<string>();

beforeEach(() => {
  vi.clearAllMocks();
  clips.clear();
  vi.stubEnv('TTS_PROVIDER', 'local');
  vi.stubEnv('LOCAL_TTS_URL', 'http://tts:8002');
  vi.stubEnv('LOCAL_TTS_LANGS', 'uz');
  vi.stubEnv('AZURE_SPEECH_KEY', '');
  vi.stubEnv('AZURE_SPEECH_REGION', '');
  resetEnvCache();
  db.lesson.findMany.mockResolvedValue([lesson('$x^2$ ni toping.', 'Barakalla!')]);
  db.conceptLesson.findMany.mockResolvedValue([lesson('Barakalla!', '3 ta olma')]);
  db.courseLessonContent.findMany.mockResolvedValue([{ contentJson: null }]);
  db.audioClip.findMany.mockImplementation(async ({ where }) =>
    (where.key.in as string[]).filter((k) => clips.has(k)).map((key) => ({ key })),
  );
  db.audioClip.findUnique.mockImplementation(async ({ where }) =>
    clips.has(where.key) ? { url: '/x' } : null,
  );
  db.audioClip.upsert.mockImplementation(async ({ where }) => void clips.add(where.key));
  db.job.create.mockImplementation(async ({ data }) => ({ id: 'j', ...data }));
  synth.mockResolvedValue([Buffer.from('mp3'), 'mp3']);
});
afterEach(() => {
  vi.unstubAllEnvs();
  resetEnvCache();
});

describe('voice per language', () => {
  it('uses the local voice only for the languages it speaks', () => {
    expect(voiceProvider('uz')).toBe('local');
    expect(voiceProvider('ru')).toBe('web');
    vi.stubEnv('AZURE_SPEECH_KEY', 'k');
    vi.stubEnv('AZURE_SPEECH_REGION', 'r');
    resetEnvCache();
    expect(voiceProvider('ru')).toBe('azure');
    expect(voiceProvider('uz')).toBe('local');
  });
});

describe('spoken questions', () => {
  it('are recognized by Azure even when our own voice reads the lessons', () => {
    expect(sttProvider()).toBe('web');
    vi.stubEnv('AZURE_SPEECH_KEY', 'k');
    vi.stubEnv('AZURE_SPEECH_REGION', 'r');
    resetEnvCache();
    expect(sttProvider()).toBe('azure');
    vi.stubEnv('TTS_PROVIDER', 'web');
    resetEnvCache();
    expect(sttProvider()).toBe('web');
  });
});

describe('lessons spoken in advance', () => {
  it('uses the same text as the player and survives odd lesson JSON', () => {
    expect(lessonSpeech(lesson('$x^2$ ni toping.').contentJson, 'uz')).toEqual([
      'iks kvadratni toping.',
    ]);
    for (const x of [null, {}, { steps: 'x' }, { steps: [null, { say: 5 }, { say: ' ' }] }])
      expect(lessonSpeech(x, 'uz')).toEqual([]);
  });

  it('speaks every text once and nothing on the second run', async () => {
    expect(await runVoiceJob('uz')).toEqual({ made: 3, failed: 0, continues: false });
    expect(synth.mock.calls.map((c) => c[0])).toEqual([
      'iks kvadratni toping.',
      'Barakalla!',
      'uchta olma',
    ]);
    expect(await runVoiceJob('uz')).toEqual({ made: 0, failed: 0, continues: false });
    expect(synth).toHaveBeenCalledTimes(3);
  });

  it('stops after its time slice and asks for the next one', async () => {
    expect(await runVoiceJob('uz', -1)).toEqual({ made: 0, failed: 0, continues: true });
  });

  it('skips one bad text but fails when the service is down', async () => {
    synth.mockRejectedValueOnce(new Error('422'));
    expect(await runVoiceJob('uz')).toEqual({ made: 2, failed: 1, continues: false });
    clips.clear();
    synth.mockRejectedValue(new Error('down'));
    await expect(runVoiceJob('uz')).rejects.toThrow('down');
  });

  it('never runs in bulk for a language without the local voice', async () => {
    expect(await runVoiceJob('ru')).toHaveProperty('skipped');
    expect(await startVoiceJob('ru')).toBeNull();
    expect(synth).not.toHaveBeenCalled();
    expect(db.job.create).not.toHaveBeenCalled();
  });

  it('the next slice does not collide with the running one', async () => {
    const keys = () => db.job.create.mock.calls.map((c) => c[0].data.dedupeKey);
    await startVoiceJob('uz');
    await startVoiceJob('uz', undefined, 'voice.pregenerate:uz');
    await startVoiceJob('uz', undefined, 'voice.pregenerate:uz:next');
    expect(keys()).toEqual([
      'voice.pregenerate:uz',
      'voice.pregenerate:uz:next',
      'voice.pregenerate:uz',
    ]);
  });
});
