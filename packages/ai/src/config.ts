export type ModelTier = 'tutor' | 'fast' | 'content';

export interface AiConfig {
  mock: boolean;
  apiKey: string | undefined;
  models: Record<ModelTier, string>;
}

const truthy = (v: string | undefined) => v === 'true' || v === '1' || v === 'yes';

/**
 * Reads AI configuration from the environment.
 * MOCK_AI defaults to true when no ANTHROPIC_API_KEY is present so the app always runs.
 */
export function readAiConfig(env: Record<string, string | undefined> = process.env): AiConfig {
  const apiKey = env.ANTHROPIC_API_KEY || undefined;
  const mock = env.MOCK_AI !== undefined ? truthy(env.MOCK_AI) : !apiKey;
  return {
    mock: mock || !apiKey,
    apiKey,
    models: {
      tutor: env.AI_MODEL_TUTOR || 'claude-sonnet-5-5',
      fast: env.AI_MODEL_FAST || 'claude-haiku-5-5',
      content: env.AI_MODEL_CONTENT || 'claude-opus-5-5',
    },
  };
}
