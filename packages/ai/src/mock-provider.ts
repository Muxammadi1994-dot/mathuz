import type { AiProvider, AiResult, StreamEvent, StreamRequest, StructuredRequest } from './types';
import { estimateTokens } from './pricing';

/** Returns pre-written responses. Used when MOCK_AI=true or no API key is configured. */
export class MockProvider implements AiProvider {
  readonly isMock = true;
  constructor(private readonly chunkDelayMs = 0) {}

  async structured<T>(req: StructuredRequest<T>): Promise<AiResult<T>> {
    const raw = req.mock();
    const data = req.schema.parse(raw);
    return {
      data,
      usage: {
        feature: req.feature,
        model: `mock-${req.tier}`,
        inputTokens: estimateTokens(req.system) + estimateTokens(JSON.stringify(req.messages)),
        outputTokens: estimateTokens(JSON.stringify(data)),
        cacheReadTokens: 0,
        cacheWriteTokens: 0,
        mock: true,
      },
    };
  }

  async *stream(req: StreamRequest): AsyncIterable<StreamEvent> {
    const text = req.mock();
    const base = {
      feature: req.feature,
      model: `mock-${req.tier}`,
      inputTokens: estimateTokens(req.system),
      outputTokens: 0,
      cacheReadTokens: 0,
      cacheWriteTokens: 0,
      mock: true,
    };
    yield { type: 'usage', usage: base };
    const words = text.split(/(\s+)/);
    for (let i = 0; i < words.length; i += 6) {
      if (this.chunkDelayMs) await new Promise((r) => setTimeout(r, this.chunkDelayMs));
      yield { type: 'text', text: words.slice(i, i + 6).join('') };
    }
    yield {
      type: 'done',
      usage: { ...base, outputTokens: estimateTokens(text) },
    };
  }
}
