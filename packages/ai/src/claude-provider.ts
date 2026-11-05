import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import type { AiConfig, ModelTier } from './config';
import type {
  AiContentPart,
  AiMessage,
  AiProvider,
  AiResult,
  AiUsage,
  StreamEvent,
  StreamRequest,
  StructuredRequest,
} from './types';

type BetaParams = Anthropic.Beta.MessageCreateParamsNonStreaming;
type BetaMessageParam = Anthropic.Beta.BetaMessageParam;

export class AiRefusalError extends Error {
  constructor(public category: string | null | undefined) {
    super(`model declined the request (${category ?? 'unknown'})`);
  }
}

function toApiMessages(messages: AiMessage[]): BetaMessageParam[] {
  const part = (p: AiContentPart): Anthropic.Beta.BetaContentBlockParam => {
    if (p.type === 'text') return { type: 'text', text: p.text };
    if (p.type === 'document')
      return {
        type: 'document',
        source: { type: 'base64', media_type: p.mediaType, data: p.dataBase64 },
      };
    return {
      type: 'image',
      source: { type: 'base64', media_type: p.mediaType, data: p.dataBase64 },
    };
  };
  return messages.map((m) => ({
    role: m.role,
    content: typeof m.content === 'string' ? m.content : m.content.map(part),
  }));
}

/** System prompt as a cacheable block (prompt caching: stable prefix first). */
const cachedSystem = (system: string): Anthropic.Beta.BetaTextBlockParam[] => [
  { type: 'text', text: system, cache_control: { type: 'ephemeral' } },
];

/** Keywords Zod emits that JSON-schema structured outputs may not accept; Zod re-validates them after parsing. */
const UNSUPPORTED = new Set([
  'minLength',
  'maxLength',
  'minimum',
  'maximum',
  'exclusiveMinimum',
  'exclusiveMaximum',
  'minItems',
  'maxItems',
  'pattern',
  'format',
  'default',
  '$schema',
]);
export function sanitizeSchema(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(sanitizeSchema);
  if (!node || typeof node !== 'object') return node;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(node)) {
    if (UNSUPPORTED.has(k)) continue;
    // tuples (e.g. a point [x, y]) are not accepted: "items" must be one schema → use the common item schema
    if (k === 'items' && Array.isArray(v)) {
      const items = v.map(sanitizeSchema);
      const same = items.every((x) => JSON.stringify(x) === JSON.stringify(items[0]));
      out.items = same ? (items[0] ?? {}) : { anyOf: items };
      continue;
    }
    if (k === 'additionalItems') continue;
    // zod 4 emits discriminated unions as "oneOf"; the branches are disjoint, so "anyOf" (which the API accepts) is equivalent
    if (k === 'oneOf') {
      out.anyOf = sanitizeSchema(v);
      continue;
    }
    out[k] = sanitizeSchema(v);
  }
  return out;
}

/**
 * The JSON schema sent to Claude for a structured request: draft-07, everything inlined (no `$ref`), describing
 * the parsed output shape (objects get `additionalProperties: false`), then stripped of unsupported keywords.
 */
export function toClaudeSchema(schema: z.ZodType): Record<string, unknown> {
  return sanitizeSchema(
    z.toJSONSchema(schema, { target: 'draft-07', io: 'output', reused: 'inline', cycles: 'throw' }),
  ) as Record<string, unknown>;
}

function usageFrom(
  feature: string,
  model: string,
  u: Anthropic.Beta.BetaUsage | undefined,
): AiUsage {
  return {
    feature,
    model,
    inputTokens: u?.input_tokens ?? 0,
    outputTokens: u?.output_tokens ?? 0,
    cacheReadTokens: u?.cache_read_input_tokens ?? 0,
    cacheWriteTokens: u?.cache_creation_input_tokens ?? 0,
    mock: false,
  };
}

/** `message_delta` usage is cumulative; fields it leaves null keep the value from `message_start`. */
export function mergeDeltaUsage(
  u: AiUsage,
  d: Partial<Record<keyof Anthropic.Beta.BetaMessageDeltaUsage, unknown>> | undefined,
): AiUsage {
  const n = (v: unknown, prev: number) => (typeof v === 'number' ? v : prev);
  return {
    ...u,
    inputTokens: n(d?.input_tokens, u.inputTokens),
    outputTokens: n(d?.output_tokens, u.outputTokens),
    cacheReadTokens: n(d?.cache_read_input_tokens, u.cacheReadTokens),
    cacheWriteTokens: n(d?.cache_creation_input_tokens, u.cacheWriteTokens),
  };
}

/** Effort per tier: chat-like tutoring stays light and fast; offline content generation thinks harder. */
const EFFORT: Record<ModelTier, 'low' | 'medium' | 'high'> = {
  fast: 'low',
  tutor: 'low',
  content: 'high',
};

/** Server-side refusal fallback is supported for Opus / Sonnet / Fable on the Claude API (not Haiku). */
const supportsFallback = (model: string) => /opus|sonnet|fable/.test(model);

export class ClaudeProvider implements AiProvider {
  readonly isMock = false;
  private readonly client: Anthropic;

  constructor(private readonly config: AiConfig) {
    this.client = new Anthropic({ apiKey: config.apiKey });
  }

  private base(tier: ModelTier, system: string, messages: AiMessage[], maxTokens: number) {
    const model = this.config.models[tier];
    const fallback = supportsFallback(model);
    return {
      model,
      params: {
        model,
        max_tokens: maxTokens,
        system: cachedSystem(system),
        messages: toApiMessages(messages),
        ...(fallback
          ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const }
          : {}),
      },
    };
  }

  async structured<T>(req: StructuredRequest<T>): Promise<AiResult<T>> {
    const { model, params } = this.base(req.tier, req.system, req.messages, req.maxTokens ?? 16000);
    const schema = toClaudeSchema(req.schema);
    // streamed: long, high-effort answers (lesson plans) must not hit the non-streaming request time limit
    const res = await this.client.beta.messages
      .stream({
        ...params,
        output_config: {
          effort: req.effort ?? EFFORT[req.tier],
          format: { type: 'json_schema', schema },
        },
      } as BetaParams)
      .finalMessage();
    if (res.stop_reason === 'refusal') throw new AiRefusalError(res.stop_details?.category);
    if (res.stop_reason === 'max_tokens')
      throw new Error(
        `${req.feature}: the answer did not fit into ${req.maxTokens ?? 16000} tokens`,
      );
    const text = res.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('');
    const data = req.schema.parse(JSON.parse(text));
    return { data, usage: usageFrom(req.feature, res.model ?? model, res.usage) };
  }

  /**
   * Streams text. Usage is reported as it becomes known (`message_start` / `message_delta` → `usage` events), so a
   * consumer that stops early (client disconnected) can still record the tokens. Stopping the iteration (`break`,
   * `return()`) aborts the upstream request, so no further output tokens are generated.
   */
  async *stream(req: StreamRequest): AsyncIterable<StreamEvent> {
    const { model, params } = this.base(req.tier, req.system, req.messages, req.maxTokens ?? 4096);
    const stream = this.client.beta.messages.stream({
      ...params,
      output_config: { effort: EFFORT[req.tier] },
    } as BetaParams);
    let completed = false;
    let usage = usageFrom(req.feature, model, undefined);
    try {
      for await (const ev of stream) {
        if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta')
          yield { type: 'text', text: ev.delta.text };
        else if (ev.type === 'message_start') {
          usage = usageFrom(req.feature, ev.message.model ?? model, ev.message.usage);
          yield { type: 'usage', usage };
        } else if (ev.type === 'message_delta') {
          usage = mergeDeltaUsage(usage, ev.usage);
          yield { type: 'usage', usage };
        }
      }
      const final = await stream.finalMessage();
      completed = true;
      if (final.stop_reason === 'refusal') throw new AiRefusalError(final.stop_details?.category);
      yield { type: 'done', usage: usageFrom(req.feature, final.model ?? model, final.usage) };
    } finally {
      // the consumer stopped early (or the stream failed): stop paying for tokens nobody reads
      if (!completed) stream.abort();
    }
  }
}
