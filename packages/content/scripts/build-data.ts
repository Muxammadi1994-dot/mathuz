/**
 * Writes the generated curriculum to data/curriculum.json (consumed by the DB seed and verifier tests).
 * Usage: pnpm --filter @mathuz/content build:data
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildCurriculum } from '../src/tracks';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'curriculum.json');
const c = buildCurriculum();
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(c, null, 1) + '\n');
console.log(`tracks=${c.tracks.length} questions=${c.questions.length} -> ${out}`);
