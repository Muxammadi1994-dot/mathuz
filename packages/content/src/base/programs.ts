/**
 * Exam/school programs built on the common base (SPEC-3 §2). A program = its own structure (stages → topics) that
 * (a) reuses base concepts selected by grade/area or id, and (b) adds its own program-layer concepts (exam task
 * types, strategies). Exam formats are DEFAULTS that admins can edit (official specs change yearly).
 */
import { ATT_SECTIONS } from '../attestation/meta';

type T3 = [string, string, string];

export interface ProgramTopic {
  id: string;
  title: T3;
  /** base concepts by grade range and (optionally) areas */
  select?: { grades: [number, number]; areas?: string[] };
  /** explicit base concept ids */
  ids?: string[];
  /** program-own concepts: [id, uz, ru, en, area, grade, prerequisites] */
  own?: [string, string, string, string, string, number, string[]][];
}

export interface ProgramStage {
  id: string;
  title: T3;
  topics: ProgramTopic[];
}

export interface ExamTask {
  no: string;
  points: number;
  type: 'mc' | 'numeric' | 'extended';
  /** concept ids (or "grade:a-b" / "area:x" selectors) the task draws from */
  pool: string[];
  difficulty?: number;
  /** matching tasks with the same `set` take the questions of one set (`set:` tag) in order */
  set?: string;
}

export interface ExamPart {
  id: string;
  title: T3;
  tasks: ExamTask[];
}

export type ExamScoring =
  | { kind: 'table'; label: string; table: [number, number][] }
  | { kind: 'grades'; label: string; grades: { min: number; label: string }[] }
  | { kind: 'scaled-levels'; label: string; max: number; levels: { min: number; label: string }[] }
  | { kind: 'linear'; label: string; multiplier: number };

export interface ExamFormat {
  minutes: number;
  parts: ExamPart[];
  scoring: ExamScoring;
  /** shown to students: the format is an approximation of the official one */
  note: T3;
}

export interface ProgramDef {
  slug: string;
  order: number;
  kind: 'exam' | 'school';
  title: T3;
  description: T3;
  startGrade: number;
  endGrade: number;
  stages: ProgramStage[];
  exam?: ExamFormat;
}

const rep = (n: number, f: (i: number) => ExamTask): ExamTask[] =>
  Array.from({ length: n }, (_, i) => f(i));

const NOTE: T3 = [
  'Format rasmiy spetsifikatsiyaga yaqinlashtirilgan; ball taxminiy. Admin har yili yangilaydi.',
  'Формат приближен к официальной спецификации; балл примерный. Администратор обновляет его ежегодно.',
  'The format approximates the official specification; the score is an estimate. Admins update it yearly.',
];

/** One question of the teachers' attestation: every question gives 2 points. */
const attTask = (no: number, pool: string[], difficulty: number): ExamTask => ({
  no: String(no),
  points: 2,
  type: 'mc',
  pool,
  difficulty,
});

/** Questions 1–35 in the order of the official 2026 specification: [skills, difficulty]. */
const ATT_MATH: [string[], number][] = [
  [['att-numbers'], 2],
  [['att-numbers'], 3],
  [['att-numbers'], 3],
  [['att-expressions'], 2],
  [['att-expressions'], 3],
  [['att-expressions'], 4],
  [['att-word-problems'], 3],
  [['att-word-problems'], 4],
  [['att-progressions'], 3],
  [['att-equations'], 3],
  [['att-equations'], 3],
  [['att-trigonometry'], 3],
  [['att-equations', 'att-trigonometry'], 4],
  [['att-parameters'], 4],
  [['att-combinatorics'], 3],
  [['att-probability'], 3],
  [['att-binomial'], 3],
  [['att-derivative'], 2],
  [['att-derivative'], 3],
  [['att-integral'], 3],
  [['att-integral'], 4],
  [['att-triangles'], 2],
  [['att-triangles'], 3],
  [['att-triangles'], 3],
  [['att-triangles'], 4],
  [['att-quadrilaterals'], 3],
  [['att-quadrilaterals'], 3],
  [['att-circles'], 3],
  [['att-circles'], 4],
  [['att-vectors'], 2],
  [['att-vectors'], 3],
  [['att-polyhedra'], 3],
  [['att-polyhedra'], 4],
  [['att-round-solids'], 3],
  [['att-round-solids'], 4],
];

function attestationStages(): ProgramStage[] {
  const topic = (id: string): ProgramTopic => {
    const sec = ATT_SECTIONS.find((x) => x.id === id)!;
    return {
      id: `${id}-topic`,
      title: sec.title,
      own: sec.skills.map((k) => [k.id, ...k.title, k.area, k.grade, k.pre]),
    };
  };
  return [
    {
      id: 'att-s1',
      title: ['Algebra va analiz (1–21)', 'Алгебра и анализ (1–21)', 'Algebra and calculus (1–21)'],
      topics: [topic('att-algebra'), topic('att-chance'), topic('att-calculus')],
    },
    {
      id: 'att-s2',
      title: ['Geometriya (22–35)', 'Геометрия (22–35)', 'Geometry (22–35)'],
      topics: [topic('att-geometry')],
    },
    {
      id: 'att-s3',
      title: [
        'Pedagogika va metodika (36–50)',
        'Педагогика и методика (36–50)',
        'Pedagogy and methods (36–50)',
      ],
      topics: [topic('att-profession')],
    },
  ];
}

export const PROGRAMS: ProgramDef[] = [
  {
    slug: 'milliy-sertifikat',
    order: 4,
    kind: 'exam',
    title: [
      'Milliy sertifikat (matematika)',
      'Национальный сертификат (математика)',
      'National Certificate (Mathematics)',
    ],
    description: [
      "5-sinfdan boshlab Milliy sertifikat imtihoniga to'liq tayyorgarlik",
      'Полная подготовка к экзамену на Национальный сертификат с 5 класса',
      'Complete preparation for the Uzbek National Certificate exam, starting from grade 5',
    ],
    startGrade: 5,
    endGrade: 11,
    stages: [
      {
        id: 'ms-s1',
        title: [
          '1-bosqich: 5–6-sinf asoslari',
          'Этап 1: основы 5–6 классов',
          'Stage 1: grades 5–6 foundations',
        ],
        topics: [
          {
            id: 'ms-s1-arith',
            title: ['Sonlar va kasrlar', 'Числа и дроби', 'Numbers and fractions'],
            select: { grades: [5, 6], areas: ['arithmetic'] },
          },
          {
            id: 'ms-s1-algebra',
            title: [
              'Tenglamalar va geometriya asoslari',
              'Уравнения и основы геометрии',
              'Equations and geometry basics',
            ],
            select: { grades: [5, 6], areas: ['algebra', 'geometry'] },
          },
        ],
      },
      {
        id: 'ms-s2',
        title: ['2-bosqich: 7–9-sinf', 'Этап 2: 7–9 классы', 'Stage 2: grades 7–9'],
        topics: [
          {
            id: 'ms-s2-algebra',
            title: ['Algebra', 'Алгебра', 'Algebra'],
            select: { grades: [7, 9], areas: ['algebra', 'functions'] },
            own: [
              [
                'ms-word-problems',
                'Matnli masalalar: harakat, ish, foiz, aralashma',
                'Текстовые задачи: движение, работа, проценты, смеси',
                'Word problems: motion, work, percent, mixtures',
                'algebra',
                8,
                ['g4-speed', 'sat-psda-percent'],
              ],
              [
                'ms-progressions',
                "Progressiyalar: hadlar, yig'indilar, matnli masalalar",
                'Прогрессии: члены, суммы, текстовые задачи',
                'Progressions: terms, sums and word problems',
                'algebra',
                9,
                ['g9-arith-prog', 'g9-geom-prog'],
              ],
            ],
          },
          {
            id: 'ms-s2-geometry',
            title: ['Planimetriya', 'Планиметрия', 'Plane geometry'],
            select: { grades: [7, 9], areas: ['geometry', 'trigonometry'] },
            own: [
              [
                'ms-planimetry',
                "Planimetriya: uchburchak, to'rtburchak, aylana",
                'Планиметрия: треугольники, четырёхугольники, окружность',
                'Plane geometry: triangles, quadrilaterals, circles',
                'geometry',
                9,
                ['g8-pythagoras', 'g8-similarity', 'g8-areas'],
              ],
            ],
          },
          {
            id: 'ms-s2-data',
            title: [
              'Statistika, ehtimollik, kombinatorika',
              'Статистика, вероятность, комбинаторика',
              'Statistics, probability, combinatorics',
            ],
            select: { grades: [7, 9], areas: ['statistics', 'probability', 'combinatorics'] },
          },
        ],
      },
      {
        id: 'ms-s3',
        title: ['3-bosqich: 10–11-sinf', 'Этап 3: 10–11 классы', 'Stage 3: grades 10–11'],
        topics: [
          {
            id: 'ms-s3-analysis',
            title: [
              'Trigonometriya, logarifm, analiz',
              'Тригонометрия, логарифмы, анализ',
              'Trigonometry, logarithms, calculus',
            ],
            select: {
              grades: [10, 11],
              areas: ['trigonometry', 'algebra', 'functions', 'calculus'],
            },
            own: [
              [
                'ms-exp-log',
                "Ko'rsatkichli va logarifmik tenglama va tengsizliklar",
                'Показательные и логарифмические уравнения и неравенства',
                'Exponential and logarithmic equations and inequalities',
                'algebra',
                10,
                ['g10-exponential', 'g10-logarithms'],
              ],
              [
                'ms-trigonometry',
                'Trigonometriya: qiymatlar, ayniyatlar, tenglamalar',
                'Тригонометрия: значения, тождества, уравнения',
                'Trigonometry: values, identities, equations',
                'trigonometry',
                10,
                ['g10-trig-identities', 'g10-trig-equations'],
              ],
              [
                'ms-functions-derivative',
                'Funksiya va hosila: soha, ekstremum, urinma, yuza',
                'Функции и производная: область, экстремум, касательная, площадь',
                'Functions and derivative: domain, extremum, tangent, area',
                'calculus',
                11,
                ['g11-derivative-apps', 'g11-integral'],
              ],
            ],
          },
          {
            id: 'ms-s3-solid',
            title: ['Stereometriya', 'Стереометрия', 'Solid geometry'],
            select: { grades: [10, 11], areas: ['geometry'] },
            own: [
              [
                'ms-stereometry',
                'Stereometriya: prizma, piramida, silindr, konus, shar',
                'Стереометрия: призма, пирамида, цилиндр, конус, шар',
                'Solid geometry: prism, pyramid, cylinder, cone, sphere',
                'geometry',
                11,
                ['g11-volumes', 'g11-polyhedra'],
              ],
            ],
          },
        ],
      },
      {
        id: 'ms-s4',
        title: [
          '4-bosqich: imtihonga tayyorlov',
          'Этап 4: подготовка к экзамену',
          'Stage 4: exam preparation',
        ],
        topics: [
          {
            id: 'ms-s4-format',
            title: [
              'Imtihon formati va strategiyalar',
              'Формат экзамена и стратегии',
              'Exam format and strategies',
            ],
            own: [
              [
                'ms-closed-tasks',
                'Yopiq (test) topshiriqlar strategiyasi',
                'Стратегия закрытых (тестовых) заданий',
                'Strategy for closed (multiple-choice) tasks',
                'logic',
                11,
                [],
              ],
              [
                'ms-open-tasks',
                'Ochiq topshiriqlar: yechimni yozish va javobni tekshirish',
                'Открытые задания: запись решения и проверка ответа',
                'Open tasks: writing the solution and checking the answer',
                'logic',
                11,
                ['ms-closed-tasks'],
              ],
              [
                'ms-open-numeric',
                'Ochiq qism: son javobli topshiriqlar',
                'Открытая часть: задания с числовым ответом',
                'Open part: tasks with a numeric answer',
                'algebra',
                11,
                ['ms-open-tasks'],
              ],
              [
                'ms-open-pairs',
                'Ochiq topshiriqlar a) va b): tenglama, geometriya, matnli masala',
                'Открытые задания а) и б): уравнения, геометрия, текстовые задачи',
                'Open tasks a) and b): equations, geometry, word problems',
                'algebra',
                9,
                ['ms-word-problems', 'ms-progressions', 'ms-planimetry'],
              ],
              [
                'ms-open-pairs-11',
                'Ochiq topshiriqlar a) va b): logarifm, trigonometriya, hosila, stereometriya',
                'Открытые задания а) и б): логарифмы, тригонометрия, производная, стереометрия',
                'Open tasks a) and b): logarithms, trigonometry, derivative, solid geometry',
                'algebra',
                11,
                ['ms-exp-log', 'ms-trigonometry', 'ms-functions-derivative', 'ms-stereometry'],
              ],
              [
                'ms-solid-sets',
                'Moslashtirish (33–35): bitta jism, uch savol, A–F javoblar',
                'Соответствие (33–35): одно тело, три вопроса, ответы A–F',
                'Matching (33–35): one solid, three questions, answers A–F',
                'geometry',
                11,
                ['ms-stereometry'],
              ],
            ],
          },
        ],
      },
    ],
    exam: {
      minutes: 150,
      parts: [
        {
          id: 'p1',
          title: ['Yopiq topshiriqlar', 'Закрытые задания', 'Closed tasks'],
          tasks: rep(32, (i) => ({
            no: String(i + 1),
            points: 1,
            type: 'mc',
            pool: [i < 12 ? 'grade:5-7' : i < 26 ? 'grade:7-9' : 'grade:10-11'],
            difficulty: i < 12 ? 2 : i < 26 ? 3 : 4,
          })),
        },
        {
          id: 'pm',
          title: [
            'Moslashtirish: bitta jism, uch savol (A–F)',
            'Соответствие: одно тело, три вопроса (A–F)',
            'Matching: one solid, three questions (A–F)',
          ],
          tasks: rep(3, (i) => ({
            no: String(33 + i),
            points: 1,
            type: 'mc',
            pool: ['ms-solid-sets'],
            difficulty: 4,
            set: '33-35',
          })),
        },
        {
          id: 'p2',
          title: ['Ochiq topshiriqlar', 'Открытые задания', 'Open tasks'],
          // 10 open tasks, each with parts a) and b) (short numeric answers), one point per part
          tasks: rep(20, (i) => ({
            no: `${36 + Math.floor(i / 2)}${i % 2 ? 'b' : 'a'}`,
            points: 1,
            type: 'numeric',
            pool: [i < 10 ? 'grade:7-9' : 'grade:10-11'],
            difficulty: i % 2 ? 4 : 3,
          })),
        },
      ],
      scoring: {
        kind: 'scaled-levels',
        label: 'ball',
        max: 75,
        levels: [
          { min: 70, label: 'A+' },
          { min: 65, label: 'A' },
          { min: 60, label: 'B+' },
          { min: 55, label: 'B' },
          { min: 50, label: 'C+' },
          { min: 46, label: 'C' },
        ],
      },
      note: NOTE,
    },
  },
  {
    slug: 'abituriyent',
    order: 5,
    kind: 'exam',
    title: [
      'Abituriyent (OTMga kirish testi)',
      'Абитуриент (вступительный тест в вуз)',
      'University entrance test (Uzbekistan)',
    ],
    description: [
      '5-sinfdan universitetga kirishgacha: maktab matematikasi + kirish testi formati',
      'С 5 класса до поступления в вуз: школьная математика + формат вступительного теста',
      'From grade 5 to university admission: school mathematics + the entrance test format',
    ],
    startGrade: 5,
    endGrade: 11,
    stages: [
      {
        id: 'ab-s1',
        title: ['5–6-sinf', '5–6 классы', 'Grades 5–6'],
        topics: [
          {
            id: 'ab-s1-all',
            title: ['Asoslar', 'Основы', 'Foundations'],
            select: { grades: [5, 6] },
          },
        ],
      },
      {
        id: 'ab-s2',
        title: ['7–9-sinf', '7–9 классы', 'Grades 7–9'],
        topics: [
          {
            id: 'ab-s2-all',
            title: ['Algebra va geometriya', 'Алгебра и геометрия', 'Algebra and geometry'],
            select: { grades: [7, 9] },
          },
        ],
      },
      {
        id: 'ab-s3',
        title: ['10–11-sinf', '10–11 классы', 'Grades 10–11'],
        topics: [
          {
            id: 'ab-s3-all',
            title: ['Yuqori sinf matematikasi', 'Старшие классы', 'Upper secondary mathematics'],
            select: { grades: [10, 11] },
          },
        ],
      },
      {
        id: 'ab-s4',
        title: ['Test strategiyasi', 'Стратегия теста', 'Test strategy'],
        topics: [
          {
            id: 'ab-s4-strategy',
            title: [
              'Vaqtni boshqarish va variantlarni chiqarib tashlash',
              'Тайм-менеджмент и исключение вариантов',
              'Time management and eliminating options',
            ],
            own: [
              [
                'ab-test-strategy',
                'Test vaqtini boshqarish va variantlarni chiqarib tashlash',
                'Управление временем и исключение вариантов',
                'Managing test time and eliminating options',
                'logic',
                11,
                [],
              ],
            ],
          },
          {
            id: 'ab-s4-practice',
            title: [
              'Tezkor test mashqlari',
              'Тренировка быстрых тестовых заданий',
              'Fast test practice',
            ],
            own: [
              [
                'ab-fast-mixed',
                'Tezkor aralash topshiriqlar: sonlar, soddalashtirish, tenglamalar',
                'Быстрые смешанные задания: числа, упрощение, уравнения',
                'Fast mixed tasks: numbers, simplification, equations',
                'arithmetic',
                8,
                ['g5-divisibility', 'g6-absolute', 'ab-test-strategy'],
              ],
              [
                'ab-combinatorics',
                'Kombinatorika va ehtimollik asoslari',
                'Основы комбинаторики и вероятности',
                'Combinatorics and probability basics',
                'combinatorics',
                9,
                ['g9-combinatorics', 'g11-probability-theory'],
              ],
            ],
          },
        ],
      },
    ],
    exam: {
      minutes: 60,
      parts: [
        {
          id: 'p1',
          title: [
            'Matematika (1-mutaxassislik fani)',
            'Математика (1-й профильный предмет)',
            'Mathematics (first specialised subject)',
          ],
          tasks: rep(30, (i) => ({
            no: String(i + 1),
            points: 3.1,
            type: 'mc',
            pool: [i < 10 ? 'grade:5-8' : 'grade:8-11'],
            difficulty: i < 10 ? 2 : i < 22 ? 3 : 4,
          })),
        },
      ],
      scoring: { kind: 'linear', label: 'ball', multiplier: 1 },
      note: NOTE,
    },
  },
  {
    slug: 'ege-profil',
    order: 6,
    kind: 'exam',
    title: [
      'EGE — profil matematika (Rossiya)',
      'ЕГЭ — профильная математика',
      'EGE — profile mathematics (Russia)',
    ],
    description: [
      'Rossiya EGE profil darajasiga tayyorgarlik: 1- va 2-qism',
      'Подготовка к профильному ЕГЭ: части 1 и 2',
      'Preparation for the Russian EGE profile level: parts 1 and 2',
    ],
    startGrade: 5,
    endGrade: 11,
    stages: [
      {
        id: 'egp-s1',
        title: ['5–9-sinf takrorlash', 'Повторение 5–9 классов', 'Review of grades 5–9'],
        topics: [
          {
            id: 'egp-s1-review',
            title: ['Asoslar', 'Основы', 'Foundations'],
            select: { grades: [5, 9] },
          },
        ],
      },
      {
        id: 'egp-s2',
        title: ['Algebra va analiz asoslari', 'Алгебра и начала анализа', 'Algebra and calculus'],
        topics: [
          {
            id: 'egp-s2-alg',
            title: ['10–11-sinf algebra', 'Алгебра 10–11', 'Algebra 10–11'],
            select: {
              grades: [10, 11],
              areas: ['algebra', 'functions', 'trigonometry', 'calculus'],
            },
          },
        ],
      },
      {
        id: 'egp-s3',
        title: ['Geometriya va ehtimollik', 'Геометрия и вероятность', 'Geometry and probability'],
        topics: [
          {
            id: 'egp-s3-geo',
            title: [
              'Planimetriya va stereometriya',
              'Планиметрия и стереометрия',
              'Plane and solid geometry',
            ],
            select: { grades: [8, 11], areas: ['geometry', 'probability'] },
          },
        ],
      },
      {
        id: 'egp-s4',
        title: [
          '2-qism: murakkab masalalar',
          'Часть 2: задачи с развёрнутым ответом',
          'Part 2: extended-answer problems',
        ],
        topics: [
          {
            id: 'egp-s4-part2',
            title: ['2-qism topshiriqlari', 'Задания части 2', 'Part 2 task types'],
            own: [
              [
                'ege-economic',
                'Iqtisodiy mazmundagi masala (kredit, omonat)',
                'Экономическая задача (кредиты, вклады)',
                'Financial problems (loans and deposits)',
                'algebra',
                11,
                ['g9-geom-prog', 'sat-psda-percent'],
              ],
              [
                'ege-parameter',
                'Parametrli masalalar',
                'Задачи с параметром',
                'Problems with a parameter',
                'algebra',
                11,
                ['g9-quadratic-ineq', 'sat-adv-nonlinear-func'],
              ],
              [
                'ege-number-theory',
                'Sonlar nazariyasi masalalari',
                'Задачи на теорию чисел',
                'Number theory problems',
                'arithmetic',
                11,
                ['g5-gcd-lcm'],
              ],
              [
                'ege-root-selection',
                'Tenglama ildizlarini oraliqdan tanlash',
                'Отбор корней уравнения на промежутке',
                'Selecting roots of an equation on an interval',
                'trigonometry',
                11,
                ['g10-trig-equations'],
              ],
            ],
          },
        ],
      },
    ],
    exam: {
      minutes: 235,
      parts: [
        {
          id: 'p1',
          title: ['1-qism (qisqa javob)', 'Часть 1 (краткий ответ)', 'Part 1 (short answer)'],
          tasks: [
            { no: '1', points: 1, type: 'numeric', pool: ['area:geometry'] },
            { no: '2', points: 1, type: 'numeric', pool: ['g9-vectors'] },
            { no: '3', points: 1, type: 'numeric', pool: ['g11-volumes', 'g11-polyhedra'] },
            { no: '4', points: 1, type: 'numeric', pool: ['sat-psda-probability'] },
            {
              no: '5',
              points: 1,
              type: 'numeric',
              pool: ['g11-probability-theory', 'sat-psda-probability'],
            },
            { no: '6', points: 1, type: 'numeric', pool: ['area:algebra'] },
            {
              no: '7',
              points: 1,
              type: 'numeric',
              pool: ['g10-logarithms', 'g10-powers-roots', 'g10-trig-identities'],
            },
            { no: '8', points: 1, type: 'numeric', pool: ['g11-derivative'] },
            {
              no: '9',
              points: 1,
              type: 'numeric',
              pool: ['sat-alg-linear-func', 'g10-exponential'],
            },
            {
              no: '10',
              points: 1,
              type: 'numeric',
              pool: ['sat-psda-ratios', 'sat-psda-percent', 'g4-speed'],
            },
            {
              no: '11',
              points: 1,
              type: 'numeric',
              pool: ['sat-adv-nonlinear-func', 'g10-trig-functions'],
            },
            { no: '12', points: 1, type: 'numeric', pool: ['g11-derivative-apps'] },
          ],
        },
        {
          id: 'p2',
          title: [
            '2-qism (yechim bilan)',
            'Часть 2 (развёрнутый ответ)',
            'Part 2 (extended answer)',
          ],
          tasks: [
            {
              no: '13',
              points: 2,
              type: 'extended',
              pool: ['ege-root-selection', 'g10-trig-equations'],
            },
            {
              no: '14',
              points: 3,
              type: 'extended',
              pool: ['g10-space-perpendicular', 'g11-polyhedra'],
            },
            {
              no: '15',
              points: 2,
              type: 'extended',
              pool: ['g10-log-equations', 'g9-quadratic-ineq'],
            },
            { no: '16', points: 2, type: 'extended', pool: ['ege-economic'] },
            { no: '17', points: 3, type: 'extended', pool: ['g8-similarity', 'sat-geo-circles'] },
            { no: '18', points: 4, type: 'extended', pool: ['ege-parameter'] },
            { no: '19', points: 4, type: 'extended', pool: ['ege-number-theory'] },
          ],
        },
      ],
      scoring: {
        kind: 'table',
        label: 'test ball (0–100)',
        table: [
          [0, 0],
          [1, 6],
          [2, 11],
          [3, 17],
          [4, 22],
          [5, 27],
          [6, 34],
          [7, 40],
          [8, 46],
          [9, 52],
          [10, 58],
          [11, 64],
          [12, 70],
          [13, 72],
          [14, 74],
          [15, 76],
          [16, 78],
          [17, 80],
          [18, 82],
          [19, 84],
          [20, 86],
          [21, 88],
          [22, 90],
          [23, 92],
          [24, 94],
          [25, 95],
          [26, 96],
          [27, 97],
          [28, 98],
          [29, 99],
          [30, 100],
          [31, 100],
          [32, 100],
        ],
      },
      note: NOTE,
    },
  },
  {
    slug: 'ege-baza',
    order: 7,
    kind: 'exam',
    title: [
      'EGE — bazaviy matematika (Rossiya)',
      'ЕГЭ — базовая математика',
      'EGE — basic mathematics (Russia)',
    ],
    description: [
      'Bazaviy daraja: amaliy matematika va 5 ballik baho',
      'Базовый уровень: практическая математика и оценка по 5-балльной шкале',
      'Basic level: practical mathematics graded on a 5-point scale',
    ],
    startGrade: 5,
    endGrade: 11,
    stages: [
      {
        id: 'egb-s1',
        title: [
          'Arifmetika va amaliy masalalar',
          'Арифметика и практические задачи',
          'Arithmetic and practical problems',
        ],
        topics: [
          {
            id: 'egb-s1-arith',
            title: ['Hisoblash va foizlar', 'Вычисления и проценты', 'Calculations and percent'],
            select: { grades: [5, 9], areas: ['arithmetic', 'statistics', 'probability'] },
          },
        ],
      },
      {
        id: 'egb-s2',
        title: ['Algebra va geometriya', 'Алгебра и геометрия', 'Algebra and geometry'],
        topics: [
          {
            id: 'egb-s2-alg',
            title: [
              'Tenglamalar, funksiyalar, shakllar',
              'Уравнения, функции, фигуры',
              'Equations, functions, shapes',
            ],
            select: { grades: [7, 11], areas: ['algebra', 'functions', 'geometry'] },
          },
        ],
      },
    ],
    exam: {
      minutes: 180,
      parts: [
        {
          id: 'p1',
          title: ['Barcha topshiriqlar', 'Все задания', 'All tasks'],
          tasks: rep(21, (i) => ({
            no: String(i + 1),
            points: 1,
            type: 'numeric',
            pool: [i < 8 ? 'area:arithmetic' : i < 15 ? 'area:algebra' : 'area:geometry'],
            difficulty: i < 15 ? 2 : 3,
          })),
        },
      ],
      scoring: {
        kind: 'grades',
        label: 'baho',
        grades: [
          { min: 17, label: '5' },
          { min: 12, label: '4' },
          { min: 7, label: '3' },
          { min: 0, label: '2' },
        ],
      },
      note: NOTE,
    },
  },
  {
    slug: 'oge',
    order: 8,
    kind: 'exam',
    title: ['OGE — 9-sinf (Rossiya)', 'ОГЭ — 9 класс', 'OGE — grade 9 (Russia)'],
    description: [
      '9-sinf yakuniy imtihoni: algebra va geometriya',
      'Итоговый экзамен 9 класса: алгебра и геометрия',
      'Grade 9 final exam: algebra and geometry',
    ],
    startGrade: 5,
    endGrade: 9,
    stages: [
      {
        id: 'oge-s1',
        title: ['5–6-sinf asoslari', 'Основы 5–6 классов', 'Grades 5–6 foundations'],
        topics: [
          { id: 'oge-s1-all', title: ['Sonlar', 'Числа', 'Numbers'], select: { grades: [5, 6] } },
        ],
      },
      {
        id: 'oge-s2',
        title: ['Algebra 7–9', 'Алгебра 7–9', 'Algebra 7–9'],
        topics: [
          {
            id: 'oge-s2-alg',
            title: ['Algebra', 'Алгебра', 'Algebra'],
            select: {
              grades: [7, 9],
              areas: ['algebra', 'functions', 'statistics', 'probability', 'combinatorics'],
            },
          },
        ],
      },
      {
        id: 'oge-s3',
        title: ['Geometriya 7–9', 'Геометрия 7–9', 'Geometry 7–9'],
        topics: [
          {
            id: 'oge-s3-geo',
            title: ['Geometriya', 'Геометрия', 'Geometry'],
            select: { grades: [7, 9], areas: ['geometry', 'trigonometry'] },
          },
        ],
      },
      {
        id: 'oge-s4',
        title: ['Amaliy masalalar', 'Практико-ориентированные задачи', 'Practical tasks'],
        topics: [
          {
            id: 'oge-s4-practice',
            title: ['1–5-topshiriqlar', 'Задания 1–5', 'Tasks 1–5'],
            own: [
              [
                'oge-practical',
                'Amaliy mazmundagi masalalar (reja, jadval, tarif)',
                'Практико-ориентированные задачи (план, таблица, тариф)',
                'Real-life context problems (plans, tables, tariffs)',
                'arithmetic',
                9,
                ['sat-psda-percent', 'g6-scale'],
              ],
            ],
          },
        ],
      },
    ],
    exam: {
      minutes: 235,
      parts: [
        {
          id: 'p1',
          title: ['1-qism', 'Часть 1', 'Part 1'],
          tasks: [
            ...rep(5, (i) => ({
              no: String(i + 1),
              points: 1,
              type: 'numeric' as const,
              pool: ['oge-practical', 'sat-psda-percent'],
            })),
            ...rep(14, (i) => ({
              no: String(i + 6),
              points: 1,
              type: 'numeric' as const,
              pool: [i < 9 ? 'area:algebra' : 'area:geometry'],
              difficulty: 2,
            })),
          ],
        },
        {
          id: 'p2',
          title: ['2-qism', 'Часть 2', 'Part 2'],
          tasks: rep(6, (i) => ({
            no: String(20 + i),
            points: 2,
            type: 'extended',
            pool: [i < 3 ? 'area:algebra' : 'area:geometry'],
            difficulty: 4,
          })),
        },
      ],
      scoring: {
        kind: 'grades',
        label: 'baho',
        grades: [
          { min: 22, label: '5' },
          { min: 15, label: '4' },
          { min: 8, label: '3' },
          { min: 0, label: '2' },
        ],
      },
      note: NOTE,
    },
  },
  {
    slug: 'attestatsiya',
    order: 6,
    kind: 'exam',
    title: [
      "O'qituvchilar attestatsiyasi (matematika)",
      'Аттестация учителей (математика)',
      "Teachers' attestation (mathematics)",
    ],
    description: [
      "Matematika o'qituvchilarining malaka sinoviga tayyorgarlik: 50 savol, 120 daqiqa, 100 ball; o'tgan yillar savollari yechimi bilan",
      'Подготовка к квалификационному испытанию учителей математики: 50 вопросов, 120 минут, 100 баллов; вопросы прошлых лет с решениями',
      'Preparation for the qualification test of maths teachers: 50 questions, 120 minutes, 100 points; past questions with solutions',
    ],
    startGrade: 11,
    endGrade: 11,
    stages: attestationStages(),
    exam: {
      minutes: 120,
      parts: [
        {
          id: 'math',
          title: ['Matematika (1–35)', 'Математика (1–35)', 'Mathematics (1–35)'],
          tasks: ATT_MATH.map(([pool, difficulty], i) => attTask(i + 1, pool, difficulty)),
        },
        {
          id: 'standard',
          title: [
            'Kasb standarti (36–40)',
            'Профстандарт (36–40)',
            'Professional standard (36–40)',
          ],
          tasks: rep(5, (i) => attTask(36 + i, ['att-standards'], 2 + (i % 3))),
        },
        {
          id: 'pedagogy',
          title: [
            'Umumiy pedagogika (41–47)',
            'Общая педагогика (41–47)',
            'General pedagogy (41–47)',
          ],
          tasks: rep(7, (i) => attTask(41 + i, ['att-pedagogy'], 2 + (i % 3))),
        },
        {
          id: 'methodics',
          title: ['Metodika (48–50)', 'Методика (48–50)', 'Methods (48–50)'],
          tasks: rep(3, (i) => attTask(48 + i, ['att-methodics'], 2 + i)),
        },
      ],
      scoring: { kind: 'linear', label: 'ball', multiplier: 1 },
      note: [
        'Tuzilishi 2026-yilgi rasmiy spetsifikatsiyaga mos: 50 savol, har biri 2 ball. Toifa ballari /attestatsiya sahifasida.',
        'Структура по официальной спецификации 2026 года: 50 вопросов по 2 балла. Баллы категорий — на странице аттестации.',
        'Built on the official 2026 specification: 50 questions, 2 points each. Category scores are on the attestation page.',
      ],
    },
  },
];

/** Converts a raw (primary) score into the program's reported result. */
export function scoreExam(
  format: ExamFormat,
  raw: number,
): { value: number | string; label: string } {
  const max = format.parts.flatMap((p) => p.tasks).reduce((s, t) => s + t.points, 0);
  const sc = format.scoring;
  switch (sc.kind) {
    case 'table': {
      const r = Math.max(0, Math.round(raw));
      const row = [...sc.table].reverse().find(([p]) => r >= p);
      return { value: row?.[1] ?? 0, label: sc.label };
    }
    case 'grades':
      return {
        value: sc.grades.find((g) => raw >= g.min)?.label ?? sc.grades.at(-1)!.label,
        label: sc.label,
      };
    case 'scaled-levels': {
      const scaled = Math.round((raw / max) * sc.max * 10) / 10;
      const level = sc.levels.find((l) => scaled >= l.min)?.label;
      return { value: level ? `${scaled} (${level})` : String(scaled), label: sc.label };
    }
    case 'linear':
      return { value: Math.round(raw * sc.multiplier * 10) / 10, label: sc.label };
  }
}

export function examMaxPoints(format: ExamFormat): number {
  return (
    Math.round(format.parts.flatMap((p) => p.tasks).reduce((s, t) => s + t.points, 0) * 10) / 10
  );
}
