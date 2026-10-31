import { ClaudeProvider } from './claude-provider';
import { readAiConfig, type AiConfig } from './config';
import { MockProvider } from './mock-provider';
import type { AiProvider } from './types';

let cached: AiProvider | undefined;

export function createAiProvider(config: AiConfig = readAiConfig()): AiProvider {
  return config.mock ? new MockProvider() : new ClaudeProvider(config);
}

/** Process-wide singleton provider. */
export function getAiProvider(): AiProvider {
  cached ??= createAiProvider();
  return cached;
}

export function setAiProviderForTests(p: AiProvider | undefined) {
  cached = p;
}
