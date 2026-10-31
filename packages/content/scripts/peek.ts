import { generateSkillQuestions } from '../src/gen/build';
import { allSatSkills } from '../src/sat';
const only = process.argv[2];
for (const s of allSatSkills) {
  if (only && !s.id.includes(only)) continue;
  const qs = generateSkillQuestions(s);
  for (const q of [qs[0], qs[5], qs[10]])
    console.log(
      q!.id,
      '|',
      q!.stem.en,
      '|',
      q!.answer,
      q!.choices?.map((c) => c.text).join(' ; ') ?? '',
    );
}
