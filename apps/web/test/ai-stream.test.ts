import { describe, expect, it, vi } from 'vitest';
import type { AiUsage, StreamEvent } from '@mathuz/ai';
const recordError = vi.hoisted(() => vi.fn(async () => {}));
vi.mock('@/lib/errors', () => ({ recordError }));
import { meteredText, textStream } from '@/lib/ai/stream';

const usage = (outputTokens: number): AiUsage => ({
  feature: 'lesson.ask',
  model: 'claude-sonnet-5-5',
  inputTokens: 500,
  outputTokens,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
  mock: false,
});

/** A provider stream that never ends on its own (until the consumer stops), like a long answer. */
function providerStream(state: { closed: boolean }) {
  return (async function* (): AsyncGenerator<StreamEvent> {
    try {
      yield { type: 'usage', usage: usage(1) };
      for (let i = 0; ; i++) yield { type: 'text', text: 'abcdefgh' }; // ≈ 2 tokens each
    } finally {
      state.closed = true;
    }
  })();
}

describe('meteredText', () => {
  it('records the final usage once when the stream completes', async () => {
    const onUsage = vi.fn(async () => {});
    const events = (async function* (): AsyncGenerator<StreamEvent> {
      yield { type: 'usage', usage: usage(1) };
      yield { type: 'text', text: 'hi' };
      yield { type: 'done', usage: usage(42) };
    })();
    const out: string[] = [];
    for await (const t of meteredText(events, onUsage)) out.push(t);
    expect(out).toEqual(['hi']);
    expect(onUsage).toHaveBeenCalledTimes(1);
    expect(onUsage).toHaveBeenCalledWith(usage(42));
  });

  it('records the running usage (with streamed output) when the consumer stops early', async () => {
    const state = { closed: false };
    const onUsage = vi.fn(async () => {});
    const gen = meteredText(providerStream(state), onUsage);
    for (let i = 0; i < 4; i++) await gen.next();
    await gen.return(undefined);
    expect(state.closed).toBe(true); // the provider stream was closed → upstream request aborted
    expect(onUsage).toHaveBeenCalledTimes(1);
    expect(onUsage).toHaveBeenCalledWith({ ...usage(1), outputTokens: 8 });
  });

  it('records usage when the stream fails and rethrows', async () => {
    const onUsage = vi.fn(async () => {});
    const events = (async function* (): AsyncGenerator<StreamEvent> {
      yield { type: 'usage', usage: usage(3) };
      throw new Error('boom');
    })();
    await expect(async () => {
      for await (const _ of meteredText(events, onUsage));
    }).rejects.toThrow('boom');
    expect(onUsage).toHaveBeenCalledWith(usage(3));
  });
});

describe('textStream', () => {
  it('closes the generator (and records usage) when the client cancels the body', async () => {
    const state = { closed: false };
    const onUsage = vi.fn(async () => {});
    const res = textStream(meteredText(providerStream(state), onUsage));
    const reader = res.body!.getReader();
    await reader.read();
    await reader.read();
    await reader.cancel();
    await vi.waitFor(() => expect(onUsage).toHaveBeenCalledTimes(1));
    expect(state.closed).toBe(true);
  });

  it('closes the generator when the request signal aborts', async () => {
    const state = { closed: false };
    const onUsage = vi.fn(async () => {});
    const ac = new AbortController();
    const res = textStream(meteredText(providerStream(state), onUsage), ac.signal);
    const reader = res.body!.getReader();
    await reader.read();
    ac.abort();
    await vi.waitFor(() => expect(state.closed).toBe(true));
    expect(onUsage).toHaveBeenCalledTimes(1);
  });

  it('reports a failed AI answer, but not a reader who left', async () => {
    recordError.mockClear();
    async function* fails(): AsyncGenerator<string> {
      yield 'a';
      throw new Error('overloaded');
    }
    await expect(textStream(fails()).text()).rejects.toThrow('overloaded');
    expect(recordError).toHaveBeenCalledTimes(1);
    const left = new AbortController();
    left.abort();
    const reader = textStream(fails(), left.signal).body!.getReader();
    void reader.read().catch(() => {});
    await reader.cancel();
    await new Promise((r) => setTimeout(r, 10));
    expect(recordError).toHaveBeenCalledTimes(1);
  });
});
