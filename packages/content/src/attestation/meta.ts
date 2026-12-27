/**
 * Teachers' attestation in mathematics (malaka sinovi): the skills of the official 2026 specification
 * (table 1 and 2) and the exam sessions whose questions are in the archive.
 *
 * Official structure: 50 questions, 120 minutes, 2 points each (max 100): 1–35 mathematics (21 algebra and
 * calculus, 14 geometry), 36–40 professional standard, 41–47 general pedagogy, 48–50 teaching mathematics.
 */
export type T3 = [string, string, string];

export interface AttSkill {
  id: string;
  title: T3;
  area: string;
  grade: number;
  /** question numbers of the specification this skill covers */
  spec: string;
  /** base concepts to repeat first */
  pre: string[];
}

export interface AttSection {
  id: string;
  title: T3;
  skills: AttSkill[];
}

const s = (
  id: string,
  title: T3,
  area: string,
  spec: string,
  pre: string[] = [],
  grade = 11,
): AttSkill => ({ id: `att-${id}`, title, area, grade, spec, pre });

export const ATT_SECTIONS: AttSection[] = [
  {
    id: 'att-algebra',
    title: [
      'Sonlar, algebra va tenglamalar',
      'Числа, алгебра и уравнения',
      'Numbers, algebra and equations',
    ],
    skills: [
      s(
        'numbers',
        [
          "Sonlar, bo'linish, EKUB va EKUK, daraja va ildiz",
          'Числа, делимость, НОД и НОК, степени и корни',
          'Numbers, divisibility, GCD and LCM, powers and roots',
        ],
        'arithmetic',
        '1–3',
        ['g6-rational-ops', 'g8-square-roots'],
      ),
      s(
        'expressions',
        [
          "Algebraik ifodalar, ko'phadlar va Bezu teoremasi",
          'Алгебраические выражения, многочлены и теорема Безу',
          "Algebraic expressions, polynomials and Bézout's theorem",
        ],
        'algebra',
        '4–6',
        ['g9-quadratic-ineq'],
      ),
      s(
        'word-problems',
        [
          'Matnli masalalar: ish, harakat, aralashma, foiz',
          'Текстовые задачи: работа, движение, смеси, проценты',
          'Word problems: work, motion, mixtures, percent',
        ],
        'algebra',
        '7–8',
        ['ms-word-problems'],
      ),
      s(
        'progressions',
        [
          'Arifmetik va geometrik progressiya',
          'Арифметическая и геометрическая прогрессия',
          'Arithmetic and geometric progressions',
        ],
        'algebra',
        '9',
        ['g9-arith-prog', 'g9-geom-prog'],
      ),
      s(
        'equations',
        [
          'Tenglama, tengsizlik va sistemalar',
          'Уравнения, неравенства и системы',
          'Equations, inequalities and systems',
        ],
        'algebra',
        '10–14',
        ['g9-quadratic-ineq', 'ms-exp-log'],
      ),
      s(
        'trigonometry',
        [
          'Trigonometrik ifoda va tenglamalar',
          'Тригонометрические выражения и уравнения',
          'Trigonometric expressions and equations',
        ],
        'trigonometry',
        '10–14',
        ['ms-trigonometry'],
      ),
      s(
        'parameters',
        [
          'Parametr, modul va funksiya grafigi',
          'Параметр, модуль и график функции',
          'Parameters, absolute value and graphs',
        ],
        'functions',
        '10–14',
        ['g9-quadratic-ineq'],
      ),
    ],
  },
  {
    id: 'att-chance',
    title: [
      'Kombinatorika va ehtimollik',
      'Комбинаторика и вероятность',
      'Combinatorics and probability',
    ],
    skills: [
      s(
        'combinatorics',
        ["To'plamlar va kombinatorika", 'Множества и комбинаторика', 'Sets and combinatorics'],
        'combinatorics',
        '15',
      ),
      s(
        'probability',
        [
          "Ehtimollik: to'la ehtimollik, Bayes, Bernulli",
          'Вероятность: полная вероятность, Байес, Бернулли',
          'Probability: total probability, Bayes, Bernoulli',
        ],
        'probability',
        '16',
        ['g11-probability-theory'],
      ),
      s('binomial', ['Nyuton binomi', 'Бином Ньютона', "Newton's binomial"], 'combinatorics', '17'),
    ],
  },
  {
    id: 'att-calculus',
    title: ['Matematik analiz', 'Математический анализ', 'Calculus'],
    skills: [
      s(
        'derivative',
        [
          'Limit, uzluksizlik, hosila va uning tatbiqi',
          'Предел, непрерывность, производная и её применение',
          'Limit, continuity, derivative and its applications',
        ],
        'calculus',
        '18–19',
        ['g11-derivative-apps'],
      ),
      s(
        'integral',
        [
          "Boshlang'ich funksiya, integral, yuza va hajm",
          'Первообразная, интеграл, площадь и объём',
          'Antiderivative, integral, area and volume',
        ],
        'calculus',
        '20–21',
        ['g11-integral'],
      ),
    ],
  },
  {
    id: 'att-geometry',
    title: ['Geometriya', 'Геометрия', 'Geometry'],
    skills: [
      s(
        'triangles',
        ['Burchaklar va uchburchaklar', 'Углы и треугольники', 'Angles and triangles'],
        'geometry',
        '22–25',
        ['ms-planimetry'],
      ),
      s(
        'quadrilaterals',
        [
          "To'rtburchak va ko'pburchaklar, yuzalar",
          'Четырёхугольники и многоугольники, площади',
          'Quadrilaterals and polygons, areas',
        ],
        'geometry',
        '26–27',
        ['g8-areas'],
      ),
      s('circles', ['Aylana va doira', 'Окружность и круг', 'Circles'], 'geometry', '28–29', [
        'ms-planimetry',
      ]),
      s(
        'vectors',
        ['Vektorlar va koordinatalar', 'Векторы и координаты', 'Vectors and coordinates'],
        'geometry',
        '30–31',
      ),
      s(
        'polyhedra',
        [
          'Prizma va piramida, kesimlar',
          'Призма и пирамида, сечения',
          'Prisms and pyramids, cross-sections',
        ],
        'geometry',
        '32–33',
        ['ms-stereometry'],
      ),
      s(
        'round-solids',
        [
          'Silindr, konus, shar va jismlar kombinatsiyasi',
          'Цилиндр, конус, шар и комбинации тел',
          'Cylinder, cone, sphere and combined solids',
        ],
        'geometry',
        '34–35',
        ['ms-stereometry'],
      ),
    ],
  },
  {
    id: 'att-profession',
    title: [
      'Kasb standarti, pedagogika va metodika',
      'Профстандарт, педагогика и методика',
      'Professional standard, pedagogy and methods',
    ],
    skills: [
      s(
        'standards',
        [
          "O'qituvchining kasb standarti",
          'Профессиональный стандарт учителя',
          "The teacher's professional standard",
        ],
        'pedagogy',
        '36–40',
      ),
      s(
        'pedagogy',
        [
          'Umumiy pedagogika va psixologiya',
          'Общая педагогика и психология',
          'General pedagogy and psychology',
        ],
        'pedagogy',
        '41–47',
      ),
      s(
        'methodics',
        [
          "Matematika o'qitish metodikasi",
          'Методика преподавания математики',
          'Methods of teaching mathematics',
        ],
        'pedagogy',
        '48–50',
      ),
    ],
  },
];

export const ATT_SKILLS: AttSkill[] = ATT_SECTIONS.flatMap((x) => x.skills);

/** Exam sessions in the archive, newest first. */
export const ATT_SESSIONS: { id: string; title: T3; date: string }[] = [
  { id: '2026-autumn', title: ['Kuz 2026', 'Осень 2026', 'Autumn 2026'], date: '2026-11-09' },
  { id: '2026-spring', title: ['Bahor 2026', 'Весна 2026', 'Spring 2026'], date: '2026-04-27' },
  { id: '2025-autumn', title: ['Kuz 2025', 'Осень 2025', 'Autumn 2025'], date: '2025-11-10' },
  { id: '2025-spring', title: ['Bahor 2025', 'Весна 2025', 'Spring 2025'], date: '2025-04-22' },
  { id: '2024', title: ['2024-yil', '2024 год', '2024'], date: '2024-04-26' },
];
