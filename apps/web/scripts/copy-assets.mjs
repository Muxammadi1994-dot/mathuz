// Copies browser assets into public/ so they work offline and without a CDN:
// MathLive fonts (formula editor) and Excalidraw's hand-drawn fonts (the teacher's board).
import { cpSync, existsSync, mkdirSync, readdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';

const nm = (p) => realpathSync(join(process.cwd(), 'node_modules', p));

const mathlive = nm('mathlive');
mkdirSync(join(process.cwd(), 'public', 'mathlive'), { recursive: true });
if (existsSync(join(mathlive, 'fonts')))
  cpSync(join(mathlive, 'fonts'), join(process.cwd(), 'public', 'mathlive', 'fonts'), {
    recursive: true,
  });

const exFonts = join(nm('@excalidraw/excalidraw'), 'dist', 'prod', 'fonts');
const exDest = join(process.cwd(), 'public', 'excalidraw-assets', 'fonts');
mkdirSync(exDest, { recursive: true });
// Xiaolai (CJK, 13 MB) is not needed for Uzbek/Russian/English
for (const f of readdirSync(exFonts).filter((f) => f !== 'Xiaolai'))
  cpSync(join(exFonts, f), join(exDest, f), { recursive: true });
console.log('mathlive + excalidraw assets copied');
