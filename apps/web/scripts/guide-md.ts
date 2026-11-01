/**
 * Writes docs/qollanma.md (Uzbek) from the in-app role guides so both stay in sync.
 *   pnpm --filter web exec tsx scripts/guide-md.ts
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { GUIDE_ROLES, ROLE_GUIDES } from '../src/content/guide-roles';

const NAMES = {
  student: "O'quvchi",
  teacher: "O'qituvchi",
  center: "O'quv markazi",
  parent: 'Ota-ona',
  admin: 'Administrator',
} as const;
const out: string[] = [
  "# OnlineMath — har bir rol uchun qo'llanma",
  '',
  "> Bu fayl ilova ichidagi «Qo'llanma» sahifasidan avtomatik yig'iladi (`apps/web/src/content/guide-roles.ts`).",
  "> Ilovada qo'llanma uch tilda: o'zbek, rus, ingliz. Menyu → «Qo'llanma» → yuqoridan rolni tanlang.",
  '',
  ...GUIDE_ROLES.map((r) => `- [${NAMES[r]}](#${r})`),
  '',
];
for (const r of GUIDE_ROLES) {
  const g = ROLE_GUIDES[r];
  out.push(`<a id="${r}"></a>`, '', `## ${NAMES[r]}: ${g.title.uz}`, '', g.lead.uz, '');
  out.push(`**${g.week.title.uz}**`, '', ...g.week.items.uz.map((x, i) => `${i + 1}. ${x}`), '');
  g.sections.forEach((s, i) => {
    out.push(`### ${i + 1}. ${s.title.uz}`, '', s.what.uz, '', '**Qanday qilinadi:**', '');
    out.push(...s.steps.uz.map((x, j) => `${j + 1}. ${x}`), '');
    if (s.tip) out.push(`> 💡 ${s.tip.uz}`, '');
    out.push(`Sahifa: \`${s.href}\``, '');
  });
}
writeFileSync(resolve(import.meta.dirname, '../../../docs/qollanma.md'), out.join('\n'));
console.log('docs/qollanma.md written');
