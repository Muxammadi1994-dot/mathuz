import { buildUnits, toTrackTree, type GeneratedQuestion } from '../gen/build';
import { L } from '../gen/text';
import type { Track, TrackSlug } from '../schema';
import { satUnits } from '../sat';
import { grade6Unit } from './grade6';
import { OUTLINES, outline } from './outlines';

const META: Record<TrackSlug, { title: Track['title']; description: Track['description'] }> = {
  primary: {
    title: L("Boshlang'ich sinflar (1–4)", 'Начальная школа (1–4)', 'Primary school (1–4)'),
    description: L(
      'Sonlar, hisoblash va geometriya asoslari',
      'Числа, счёт и основы геометрии',
      'Numbers, arithmetic and basic geometry',
    ),
  },
  middle: {
    title: L("O'rta sinflar (5–9)", 'Средняя школа (5–9)', 'Middle school (5–9)'),
    description: L(
      'Kasrlar, algebra va geometriya',
      'Дроби, алгебра и геометрия',
      'Fractions, algebra and geometry',
    ),
  },
  high: {
    title: L('Yuqori sinflar (10–11)', 'Старшая школа (10–11)', 'High school (10–11)'),
    description: L(
      'Analiz asoslari, stereometriya, ehtimollik',
      'Начала анализа, стереометрия, вероятность',
      'Calculus basics, solid geometry, probability',
    ),
  },
  'uz-entrance': {
    title: L(
      'Abituriyent / Milliy sertifikat',
      'Абитуриент / Национальный сертификат',
      'University entrance / National certificate',
    ),
    description: L(
      "Oliy ta'limga kirish imtihonlari",
      'Вступительные экзамены в вузы',
      'University entrance exams',
    ),
  },
  sat: {
    title: L('SAT Math', 'SAT Math', 'SAT Math'),
    description: L(
      "Digital SAT matematika bo'limiga to'liq tayyorgarlik",
      'Полная подготовка к математике Digital SAT',
      'Complete preparation for Digital SAT Math',
    ),
  },
  gre: {
    title: L('GRE Quantitative', 'GRE Quantitative', 'GRE Quantitative'),
    description: L(
      "GRE miqdoriy fikrlash bo'limi",
      'Количественный раздел GRE',
      'GRE Quantitative Reasoning',
    ),
  },
  gmat: {
    title: L('GMAT Quantitative', 'GMAT Quantitative', 'GMAT Quantitative'),
    description: L(
      "GMAT Focus miqdoriy bo'limi",
      'Количественный раздел GMAT Focus',
      'GMAT Focus Quantitative',
    ),
  },
};

export const TRACK_ORDER: TrackSlug[] = [
  'primary',
  'middle',
  'high',
  'uz-entrance',
  'sat',
  'gre',
  'gmat',
];

export interface Curriculum {
  tracks: Track[];
  questions: GeneratedQuestion[];
}

/** Builds the full curriculum: SAT + grade-6 unit with generated content, other tracks as outlines. */
export function buildCurriculum(): Curriculum {
  const sat = buildUnits(satUnits);
  const g6 = buildUnits([grade6Unit]);
  const tracks = TRACK_ORDER.map((slug): Track => {
    const base = { slug, ...META[slug] };
    if (slug === 'sat') return toTrackTree(base, satUnits, sat.examples);
    if (slug === 'middle') {
      const [first, ...rest] = outline('middle', OUTLINES.middle);
      const g6Tree = toTrackTree(base, [grade6Unit], g6.examples).units;
      return { ...base, units: [first!, ...g6Tree, ...rest] };
    }
    return { ...base, units: outline(slug, OUTLINES[slug]) };
  });
  return { tracks, questions: [...sat.questions, ...g6.questions] };
}
