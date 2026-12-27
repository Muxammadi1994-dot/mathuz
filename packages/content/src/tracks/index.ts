import { buildPast } from '../attestation/past';
import { buildUnits, toTrackTree, type GeneratedQuestion } from '../gen/build';
import { L } from '../gen/text';
import { localizeL } from '../gen/locale';
import type { SkillDef } from '../gen/types';
import type { Skill, Track, TrackSlug, Unit } from '../schema';
import { satUnits } from '../sat';
import { grade6Unit } from './grade6';
import { OUTLINE_LINKS, OUTLINES, outline } from './outlines';
import { SCHOOL, SCHOOL_TRACKS, sectionTopicId } from '../base/school';
import { schoolSkills } from '../school';
import { programSkills } from '../programs';
import type { WorkedExample } from '../schema';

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

export interface ConceptInfo {
  area: string;
  gradeFrom: number;
  gradeTo: number;
}

export interface Curriculum {
  tracks: Track[];
  questions: GeneratedQuestion[];
  /** Knowledge-base metadata for skeleton concepts. */
  concepts: Record<string, ConceptInfo>;
  /** Prerequisite edges [from, to]. */
  edges: [string, string][];
  /** Base concepts reused by a program topic (home is elsewhere). */
  shared: { topicId: string; skillId: string; order: number }[];
  /** Content of program-own concepts (seeded with the programs, after their concepts exist). */
  programContent: {
    skills: Record<string, { theory: Track['title']; examples: WorkedExample[] }>;
    questions: GeneratedQuestion[];
  };
}

const GRADE_TITLE = (g: number) => L(`${g}-sinf`, `${g} класс`, `Grade ${g}`);

/** School tracks from the knowledge-base skeleton; grade-6 content skills keep their full content. */
function schoolUnits(
  grades: number[],
  contentSkills: Map<string, Skill>,
  out: Pick<Curriculum, 'concepts' | 'edges' | 'shared'>,
): Unit[] {
  return grades.map((g) => ({
    id: `school-g${g}`,
    title: GRADE_TITLE(g),
    topics: SCHOOL[g]!.map((sec, i) => {
      const topicId = sectionTopicId(g, i);
      const skills: Skill[] = [];
      sec.concepts.forEach(([rawId, uz, ru, en, area, pre], order) => {
        const same = rawId.startsWith('same:');
        const id = same ? rawId.slice(5) : rawId;
        for (const p of pre ?? []) out.edges.push([p, id]);
        if (same) {
          const own = contentSkills.get(id);
          if (own)
            skills.push(own); // content concept homed in the school program
          else out.shared.push({ topicId, skillId: id, order });
          return;
        }
        out.concepts[id] = { area, gradeFrom: g, gradeTo: g };
        const authored = contentSkills.get(id);
        skills.push(
          authored
            ? { ...authored, title: L(uz, ru, en) }
            : { id, title: L(uz, ru, en), examples: [] },
        );
      });
      return { id: topicId, title: L(...sec.title), skills };
    }),
  }));
}

/** Builds the full curriculum: school skeleton (1–11) + SAT content + other programs. */
export function buildCurriculum(): Curriculum {
  const sat = buildUnits(satUnits);
  const g6 = buildUnits([grade6Unit]);
  const g6Tree = toTrackTree({ slug: 'middle', ...META.middle }, [grade6Unit], g6.examples);
  const schoolUnit = {
    id: 'school-content',
    title: L('Maktab', 'Школа', 'School'),
    topics: [{ id: 'school-content', title: L('Maktab', 'Школа', 'School'), skills: schoolSkills }],
  };
  const school = buildUnits([schoolUnit]);
  const schoolTree = toTrackTree({ slug: 'middle', ...META.middle }, [schoolUnit], school.examples);
  const contentSkills = new Map(
    [...g6Tree.units, ...schoolTree.units]
      .flatMap((u) => u.topics.flatMap((t) => t.skills))
      .map((s) => [s.id, s]),
  );
  const extra: Pick<Curriculum, 'concepts' | 'edges' | 'shared'> = {
    concepts: {},
    edges: [],
    shared: [],
  };
  const tracks = TRACK_ORDER.map((slug): Track => {
    const base = { slug, ...META[slug] };
    if (slug === 'sat') return toTrackTree(base, satUnits, sat.examples);
    if (slug === 'primary' || slug === 'middle' || slug === 'high')
      return { ...base, units: schoolUnits(SCHOOL_TRACKS[slug], contentSkills, extra) };
    // outline topics reuse base concepts (with content) where a link is defined
    const units = outline(slug, OUTLINES[slug]).map((u) => ({
      ...u,
      topics: u.topics.map((tp) => {
        const links = OUTLINE_LINKS[tp.id];
        if (!links) return tp;
        links.forEach((skillId, order) => extra.shared.push({ topicId: tp.id, skillId, order }));
        return { ...tp, skills: [] };
      }),
    }));
    return { ...base, units };
  });
  const programUnit = {
    id: 'program-content',
    title: L('Dasturlar', 'Программы', 'Programs'),
    topics: [
      {
        id: 'program-content',
        title: L('Dasturlar', 'Программы', 'Programs'),
        skills: programSkills,
      },
    ],
  };
  const prog = buildUnits([programUnit]);
  const programContent: Curriculum['programContent'] = {
    skills: Object.fromEntries(
      programSkills.map((s) => [
        s.id,
        { theory: localizeL(s.theory), examples: prog.examples[s.id] ?? [] },
      ]),
    ),
    questions: [...prog.questions, ...buildPast()],
  };
  return {
    tracks,
    questions: [...sat.questions, ...g6.questions, ...school.questions],
    ...extra,
    programContent,
  };
}

export type { SkillDef };
