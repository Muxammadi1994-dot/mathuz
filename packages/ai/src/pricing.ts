/** USD per million tokens. Defaults follow Anthropic's first-party list prices; override with AI_PRICING_JSON. */
export interface ModelPrice {
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
}

export const DEFAULT_PRICES: Record<string, ModelPrice> = {
  'claude-opus-5-5': { input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5 },
  'claude-sonnet-5-5': { input: 2, output: 10, cacheRead: 0.2, cacheWrite: 2.5 },
  'claude-haiku-5-5': { input: 0.1, output: 0.5, cacheRead: 0.01, cacheWrite: 0.125 },
};

export function priceTable(
  env: Record<string, string | undefined> = process.env,
): Record<string, ModelPrice> {
  if (!env.AI_PRICING_JSON) return DEFAULT_PRICES;
  try {
    return {
      ...DEFAULT_PRICES,
      ...(JSON.parse(env.AI_PRICING_JSON) as Record<string, ModelPrice>),
    };
  } catch {
    return DEFAULT_PRICES;
  }
}

export function costUsd(
  u: {
    model: string;
    inputTokens: number;
    outputTokens: number;
    cacheReadTokens: number;
    cacheWriteTokens: number;
    mock?: boolean;
  },
  table = priceTable(),
): number {
  if (u.mock) return 0;
  const p = table[u.model] ?? Object.entries(table).find(([k]) => u.model.startsWith(k))?.[1];
  if (!p) return 0;
  return (
    (u.inputTokens * p.input +
      u.outputTokens * p.output +
      u.cacheReadTokens * p.cacheRead +
      u.cacheWriteTokens * p.cacheWrite) /
    1e6
  );
}
