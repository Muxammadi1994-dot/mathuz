import { describe, expect, it } from 'vitest';
import { zodToJsonSchema } from 'zod-to-json-schema';
import type { ZodTypeAny } from 'zod';
import * as ai from '../src';
import { sanitizeSchema } from '../src/claude-provider';

/** Every structured-output schema sent to the Claude API must use features the API accepts. */
const schemas = Object.entries(ai).filter(
  ([name, v]) => name.endsWith('Schema') && v && typeof v === 'object' && 'safeParse' in v,
) as [string, ZodTypeAny][];

function problems(node: unknown, path = '$'): string[] {
  if (Array.isArray(node)) return node.flatMap((x, i) => problems(x, `${path}[${i}]`));
  if (!node || typeof node !== 'object') return [];
  const o = node as Record<string, unknown>;
  const out: string[] = [];
  if (Array.isArray(o.items)) out.push(`${path}: tuple "items"`);
  for (const k of [
    'prefixItems',
    'additionalItems',
    'minItems',
    'maxItems',
    'minimum',
    'maximum',
    'pattern',
  ])
    if (k in o) out.push(`${path}: unsupported "${k}"`);
  for (const [k, v] of Object.entries(o)) out.push(...problems(v, `${path}.${k}`));
  return out;
}

describe('structured-output schemas', () => {
  it('finds the schemas', () => expect(schemas.length).toBeGreaterThanOrEqual(10));
  for (const [name, schema] of schemas)
    it(`${name} is accepted by the API`, () => {
      const json = sanitizeSchema(
        zodToJsonSchema(schema, { target: 'jsonSchema7', $refStrategy: 'none' }),
      );
      expect(problems(json)).toEqual([]);
    });
  it('a point stays a two-number array for the model and for validation', () => {
    expect(ai.boardActionSchema.safeParse({ type: 'line', from: [0, 1], to: [2, 3] }).success).toBe(
      true,
    );
    expect(ai.boardActionSchema.safeParse({ type: 'line', from: [0], to: [2, 3] }).success).toBe(
      false,
    );
  });
});
