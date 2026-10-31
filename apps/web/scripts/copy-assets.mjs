// Copies MathLive fonts into public/ so the formula editor works offline and without a CDN.
import { cpSync, existsSync, mkdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';

const root = realpathSync(join(process.cwd(), 'node_modules', 'mathlive'));
const dest = join(process.cwd(), 'public', 'mathlive');
mkdirSync(dest, { recursive: true });
for (const d of ['fonts']) {
  if (existsSync(join(root, d))) cpSync(join(root, d), join(dest, d), { recursive: true });
}
console.log('mathlive assets copied');
