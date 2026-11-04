import { describe, expect, it } from 'vitest';
import { ClaudeProvider } from '../src/claude-provider';
import { MockProvider, readAiConfig, type StreamEvent } from '../src';

/** Minimal stand-in for the SDK's BetaMessageStream. */
function fakeStream(events: unknown[]) {
  const state = { aborted: false };
  const stream = {
    async *[Symbol.asyncIterator]() {
      for (const e of events) {
        if (state.aborted) return;
        yield e;
      }
    },
    abort() {
      state.aborted = true;
    },
    async finalMessage() {
      return {
        model: 'claude-sonnet-5-5',
        stop_reason: 'end_turn',
        usage: { input_tokens: 120, output_tokens: 9, cache_read_input_tokens: 0 },
      };
    },
  };
  return { stream, state };
}

const EVENTS = [
  {
    type: 'message_start',
    message: {
      model: 'claude-sonnet-5-5',
      usage: { input_tokens: 120, output_tokens: 1, cache_read_input_tokens: 30 },
    },
  },
  { type: 'content_block_delta', delta: { type: 'text_delta', text: 'Hello ' } },
  { type: 'content_block_delta', delta: { type: 'text_delta', text: 'world' } },
  { type: 'message_delta', usage: { output_tokens: 9, input_tokens: null } },
];

function provider(events: unknown[]) {
  const p = new ClaudeProvider(
    readAiConfig({ ANTHROPIC_API_KEY: 'k', MOCK_AI: 'false', AI_MODEL_TUTOR: 'claude-sonnet-5-5' }),
  );
  const f = fakeStream(events);
  (p as unknown as { client: unknown }).client = { beta: { messages: { stream: () => f.stream } } };
  return { p, f };
}

const req = {
  feature: 'lesson.ask',
  tier: 'tutor' as const,
  system: 's',
  messages: [],
  mock: () => '',
};

describe('ClaudeProvider.stream', () => {
  it('reports usage while streaming and the final usage on done', async () => {
    const { p, f } = provider(EVENTS);
    const seen: StreamEvent[] = [];
    for await (const ev of p.stream(req)) seen.push(ev);
    expect(seen.map((e) => e.type)).toEqual(['usage', 'text', 'text', 'usage', 'done']);
    const first = seen[0] as Extract<StreamEvent, { type: 'usage' }>;
    expect(first.usage).toMatchObject({ inputTokens: 120, outputTokens: 1, cacheReadTokens: 30 });
    const delta = seen[3] as Extract<StreamEvent, { type: 'usage' }>;
    expect(delta.usage).toMatchObject({ inputTokens: 120, outputTokens: 9, cacheReadTokens: 30 });
    expect(seen.at(-1)).toMatchObject({ type: 'done', usage: { outputTokens: 9 } });
    expect(f.state.aborted).toBe(false);
  });

  it('aborts the upstream request when the consumer stops early', async () => {
    const { p, f } = provider(EVENTS);
    const seen: StreamEvent[] = [];
    for await (const ev of p.stream(req)) {
      seen.push(ev);
      if (ev.type === 'text') break;
    }
    expect(f.state.aborted).toBe(true);
    // the input tokens are already known from message_start
    expect(seen[0]).toMatchObject({ type: 'usage', usage: { inputTokens: 120 } });
  });
});

describe('MockProvider.stream', () => {
  it('sends a usage event first and done last', async () => {
    const types: string[] = [];
    for await (const ev of new MockProvider().stream({ ...req, mock: () => 'a b c' }))
      types.push(ev.type);
    expect(types[0]).toBe('usage');
    expect(types.at(-1)).toBe('done');
  });
});
