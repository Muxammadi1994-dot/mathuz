import Anthropic from '@anthropic-ai/sdk';
import { zodToJsonSchema } from 'zod-to-json-schema';
import type { AiConfig } from './config';
import type {
  AiMessage,
  AiProvider,
  AiResult,
  AiUsage,
  StreamEvent,
  StreamRequest,
  StructuredRequest,
} from './types';

type ApiMessage = Anthropic.MessageParam;

function toApiMessages(messages: AiMessage[]): ApiMessage[] {
  return messages.map((m) => ({
    role: m.role,
    content:
      typeof m.content === 'string'
        ? m.content
        : m.content.map((p) =>
            p.type === 'text'
              ? { type: 'text' as const, text: p.text }
              : {
                  type: 'image' as const,
                  source: { type: 'base64' as const, media_type: p.mediaType, data: p.dataBase64 },
                },
          ),
  }));
}

/** System prompt is sent as a cacheable block (prompt caching). */
function cachedSystem(system: string): Anthropic.TextBlockParam[] {
  return [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }];
}

function usageFrom(feature: string, model: string, u: Anthropic.Usage | undefined): AiUsage {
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

export class ClaudeProvider implements AiProvider {
  readonly isMock = false;
  private readonly client: Anthropic;

  constructor(private readonly config: AiConfig) {
    this.client = new Anthropic({ apiKey: config.apiKey });
  }

  async structured<T>(req: StructuredRequest<T>): Promise<AiResult<T>> {
    const model = this.config.models[req.tier];
    const inputSchema = zodToJsonSchema(req.schema, {
      target: 'jsonSchema7',
      $refStrategy: 'none',
    }) as Record<string, unknown>;
    delete inputSchema.$schema;
    // Structured output is enforced via a forced tool call; the result is validated with Zod.
    const res = await this.client.messages.create({
      model,
      max_tokens: req.maxTokens ?? 4096,
      system: cachedSystem(req.system),
      messages: toApiMessages(req.messages),
      tools: [
        {
          name: req.schemaName,
          description: req.schemaDescription ?? `Return the ${req.schemaName} result.`,
          input_schema: inputSchema as Anthropic.Tool.InputSchema,
        },
      ],
      tool_choice: { type: 'tool', name: req.schemaName },
    });
    const block = res.content.find((b) => b.type === 'tool_use');
    if (!block || block.type !== 'tool_use') {
      throw new Error(`AI did not return structured output for ${req.feature}`);
    }
    const data = req.schema.parse(block.input);
    return { data, usage: usageFrom(req.feature, model, res.usage) };
  }

  async *stream(req: StreamRequest): AsyncIterable<StreamEvent> {
    const model = this.config.models[req.tier];
    const stream = this.client.messages.stream({
      model,
      max_tokens: req.maxTokens ?? 2048,
      system: cachedSystem(req.system),
      messages: toApiMessages(req.messages),
    });
    for await (const ev of stream) {
      if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') {
        yield { type: 'text', text: ev.delta.text };
      }
    }
    const final = await stream.finalMessage();
    yield { type: 'done', usage: usageFrom(req.feature, model, final.usage) };
  }
}
