import type { ZodType } from 'zod';
import type { ModelTier } from './config';

export type Locale = 'uz' | 'ru' | 'en';

export type AiContentPart =
  | { type: 'text'; text: string }
  | { type: 'image'; mediaType: 'image/png' | 'image/jpeg' | 'image/webp'; dataBase64: string }
  | { type: 'document'; mediaType: 'application/pdf'; dataBase64: string };

export interface AiMessage {
  role: 'user' | 'assistant';
  content: string | AiContentPart[];
}

export interface AiUsage {
  feature: string;
  model: string;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  mock: boolean;
}

export interface AiResult<T> {
  data: T;
  usage: AiUsage;
}

export interface StructuredRequest<T> {
  feature: string;
  tier: ModelTier;
  system: string;
  messages: AiMessage[];
  schema: ZodType<T>;
  schemaName: string;
  schemaDescription?: string;
  maxTokens?: number;
  /** overrides the tier's default reasoning effort (lesson writing needs more thought than chat) */
  effort?: 'low' | 'medium' | 'high';
  /** Deterministic fallback used when MOCK_AI=true. */
  mock: () => T;
}

export interface StreamRequest {
  feature: string;
  tier: ModelTier;
  system: string;
  messages: AiMessage[];
  maxTokens?: number;
  mock: () => string;
}

/**
 * `usage` = the running token count so far (sent as soon as the provider reports it, e.g. when the request
 * starts), so a consumer that stops early can still bill what was spent; `done` carries the final count.
 */
export type StreamEvent =
  | { type: 'text'; text: string }
  | { type: 'usage'; usage: AiUsage }
  | { type: 'done'; usage: AiUsage };

export interface AiProvider {
  readonly isMock: boolean;
  structured<T>(req: StructuredRequest<T>): Promise<AiResult<T>>;
  stream(req: StreamRequest): AsyncIterable<StreamEvent>;
}
