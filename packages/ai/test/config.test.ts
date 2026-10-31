import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { MockProvider, createAiProvider, readAiConfig } from '../src';

describe('readAiConfig', () => {
  it('falls back to mock mode without an API key', () => {
    expect(readAiConfig({}).mock).toBe(true);
    expect(readAiConfig({ MOCK_AI: 'false' }).mock).toBe(true);
  });
  it('uses real mode when key present and MOCK_AI not true', () => {
    const c = readAiConfig({ ANTHROPIC_API_KEY: 'k', MOCK_AI: 'false', AI_MODEL_FAST: 'm-fast' });
    expect(c.mock).toBe(false);
    expect(c.models.fast).toBe('m-fast');
    expect(c.models.tutor).toBe('claude-sonnet-5-5');
  });
  it('creates a mock provider in mock mode', () => {
    expect(createAiProvider(readAiConfig({ MOCK_AI: 'true' })).isMock).toBe(true);
  });
});

describe('MockProvider', () => {
  it('validates structured mock output against schema', async () => {
    const p = new MockProvider();
    const res = await p.structured({
      feature: 't',
      tier: 'fast',
      system: 's',
      messages: [{ role: 'user', content: 'hi' }],
      schema: z.object({ ok: z.boolean() }),
      schemaName: 'r',
      mock: () => ({ ok: true }),
    });
    expect(res.data.ok).toBe(true);
    expect(res.usage.mock).toBe(true);
  });
  it('streams text then done', async () => {
    const p = new MockProvider();
    let text = '';
    let done = false;
    for await (const ev of p.stream({
      feature: 't',
      tier: 'tutor',
      system: 's',
      messages: [],
      mock: () => 'one two three four five six seven eight',
    })) {
      if (ev.type === 'text') text += ev.text;
      else done = true;
    }
    expect(text).toBe('one two three four five six seven eight');
    expect(done).toBe(true);
  });
});
