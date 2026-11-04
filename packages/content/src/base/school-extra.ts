/**
 * Extension of the school skeleton towards the full national curriculum (grades 1–11).
 * `into` adds concepts to an existing section (its index in SCHOOL[grade]); `title` appends a NEW section
 * (appended, so existing topic ids school-g<g>-s<i> never change).
 */
import type { Concept } from './school';

export interface Extension {
  into?: number;
  title?: [string, string, string];
  concepts: Concept[];
}

export const SCHOOL_EXTENSIONS: Record<number, Extension[]> = {
  1: [
    {
      into: 3,
      concepts: [
        ['g1-money', "Pul: so'm", 'Деньги: сум', 'Money: sum', 'arithmetic', ['g1-add-10']],
      ],
    },
    {
      title: ['Matnli masalalar', 'Текстовые задачи', 'Word problems'],
      concepts: [
        [
          'g1-word-problems',
          'Bir amalli matnli masalalar',
          'Задачи в одно действие',
          'One-step word problems',
          'arithmetic',
          ['g1-add-sub-20'],
        ],
        [
          'g1-patterns',
          'Qonuniyatlar va ketma-ketliklar',
          'Закономерности и последовательности',
          'Patterns and sequences',
          'arithmetic',
          ['g1-numbers-20'],
        ],
      ],
    },
  ],
  2: [
    {
      into: 1,
      concepts: [
        [
          'g2-order-brackets',
          'Qavsli ifodalar va amallar tartibi',
          'Выражения со скобками и порядок действий',
          'Brackets and the order of operations',
          'arithmetic',
          ['g2-add-sub-100'],
        ],
      ],
    },
    {
      into: 2,
      concepts: [
        [
          'g2-length-units',
          'Uzunlik birliklari: sm, dm, m',
          'Единицы длины: см, дм, м',
          'Units of length: cm, dm, m',
          'geometry',
          ['g1-length'],
        ],
        [
          'g2-right-angle',
          "To'g'ri burchak va ko'pburchaklar",
          'Прямой угол и многоугольники',
          'Right angles and polygons',
          'geometry',
          ['g1-shapes'],
        ],
      ],
    },
    {
      title: ['Masalalar va tenglamalar', 'Задачи и уравнения', 'Problems and equations'],
      concepts: [
        [
          'g2-word-problems',
          'Ikki amalli masalalar',
          'Задачи в два действия',
          'Two-step word problems',
          'arithmetic',
          ['g2-add-sub-100', 'g2-mult-meaning'],
        ],
        [
          'g2-unknown-number',
          "Noma'lum sonni topish",
          'Нахождение неизвестного числа',
          'Finding the unknown number',
          'algebra',
          ['g2-add-sub-100'],
        ],
      ],
    },
  ],
  3: [
    {
      into: 0,
      concepts: [
        [
          'g3-mental-calc',
          "Og'zaki hisoblash usullari",
          'Приёмы устных вычислений',
          'Mental calculation strategies',
          'arithmetic',
          ['g3-column-add-sub'],
        ],
      ],
    },
    {
      title: [
        "Yozma ko'paytirish va bo'lish",
        'Письменное умножение и деление',
        'Written multiplication and division',
      ],
      concepts: [
        [
          'g3-mult-2digit',
          "Ikki xonali sonni bir xonali songa ko'paytirish",
          'Умножение двузначного числа на однозначное',
          'Multiplying a two-digit number by a one-digit number',
          'arithmetic',
          ['g3-times-table'],
        ],
        [
          'g3-div-2digit',
          "Ikki xonali sonni bir xonali songa bo'lish",
          'Деление двузначного числа на однозначное',
          'Dividing a two-digit number by a one-digit number',
          'arithmetic',
          ['g3-division-remainder', 'g3-mult-2digit'],
        ],
      ],
    },
    {
      title: ["Masalalar va ma'lumotlar", 'Задачи и данные', 'Problems and data'],
      concepts: [
        [
          'g3-price-problems',
          'Narx, miqdor, qiymat masalalari',
          'Задачи на цену, количество, стоимость',
          'Price, quantity and cost problems',
          'arithmetic',
          ['g3-times-table'],
        ],
        [
          'g3-tables-charts',
          'Jadval va diagrammalar',
          'Таблицы и диаграммы',
          'Tables and bar charts',
          'statistics',
          ['g3-numbers-1000'],
        ],
      ],
    },
  ],
  4: [
    {
      into: 2,
      concepts: [
        [
          'g4-triangles',
          'Uchburchak turlari',
          'Виды треугольников',
          'Types of triangles',
          'geometry',
          ['g4-angles'],
        ],
        [
          'g4-circle',
          'Aylana va doira, radius va diametr',
          'Окружность и круг, радиус и диаметр',
          'Circles: radius and diameter',
          'geometry',
          ['g1-shapes'],
        ],
        [
          'g4-solids',
          'Kub, parallelepiped, piramida',
          'Куб, параллелепипед, пирамида',
          'Cubes, boxes and pyramids',
          'geometry',
          ['g4-angles'],
        ],
      ],
    },
    {
      title: ['Kasrlar', 'Дроби', 'Fractions'],
      concepts: [
        [
          'g4-fractions-compare',
          "Kasrlarni taqqoslash, bir xil maxrajli kasrlarni qo'shish",
          'Сравнение дробей, сложение дробей с одинаковыми знаменателями',
          'Comparing fractions, adding like fractions',
          'arithmetic',
          ['g4-fraction-of'],
        ],
        [
          'g4-whole-from-part',
          "Bo'lagiga ko'ra butunni topish",
          'Нахождение целого по его части',
          'Finding the whole from a part',
          'arithmetic',
          ['g4-fraction-of'],
        ],
      ],
    },
    {
      title: ["Kattaliklar va ma'lumotlar", 'Величины и данные', 'Measures and data'],
      concepts: [
        [
          'g4-unit-conversion',
          'Vaqt, massa va uzunlik birliklarini almashtirish',
          'Перевод единиц времени, массы и длины',
          'Converting units of time, mass and length',
          'arithmetic',
          ['g3-units'],
        ],
        [
          'g4-data-mean',
          "Diagrammalar va o'rta qiymat",
          'Диаграммы и среднее значение',
          'Charts and the average',
          'statistics',
          ['g4-long-mult-div'],
        ],
      ],
    },
  ],
  5: [
    {
      into: 4,
      concepts: [
        [
          'g5-triangle-types',
          'Uchburchak va uning turlari',
          'Треугольник и его виды',
          'Triangles and their types',
          'geometry',
          ['g5-angles-measure'],
        ],
        [
          'g5-surface-box',
          "To'g'ri burchakli parallelepiped sirti",
          'Площадь поверхности прямоугольного параллелепипеда',
          'Surface area of a box',
          'geometry',
          ['g5-volume-box'],
        ],
      ],
    },
    {
      title: ['Tenglamalar va masalalar', 'Уравнения и задачи', 'Equations and problems'],
      concepts: [
        ['g5-equations', 'Tenglamalar', 'Уравнения', 'Equations', 'algebra', ['g5-order-ops']],
        [
          'g5-motion-problems',
          'Harakatga doir masalalar',
          'Задачи на движение',
          'Motion problems',
          'arithmetic',
          ['g5-natural-ops', 'g4-speed'],
        ],
      ],
    },
    {
      title: ["Ma'lumotlar bilan ishlash", 'Работа с данными', 'Working with data'],
      concepts: [
        [
          'g5-charts',
          'Ustunli va doiraviy diagrammalar',
          'Столбчатые и круговые диаграммы',
          'Bar and pie charts',
          'statistics',
          ['g5-decimals'],
        ],
        [
          'g5-mean',
          "O'rta arifmetik",
          'Среднее арифметическое',
          'The arithmetic mean',
          'statistics',
          ['g5-decimal-ops'],
        ],
      ],
    },
  ],
  6: [
    {
      into: 3,
      concepts: [
        [
          'g6-symmetry',
          "O'q va markaziy simmetriya",
          'Осевая и центральная симметрия',
          'Line and point symmetry',
          'geometry',
          ['g6-coord-plane'],
        ],
        [
          'g6-perp-parallel',
          "Perpendikulyar va parallel to'g'ri chiziqlar",
          'Перпендикулярные и параллельные прямые',
          'Perpendicular and parallel lines',
          'geometry',
          ['g5-angles-measure'],
        ],
      ],
    },
    {
      title: ['Ifodalar va tenglamalar', 'Выражения и уравнения', 'Expressions and equations'],
      concepts: [
        [
          'g6-expressions',
          'Harfli ifodalarni soddalashtirish, qavslarni ochish',
          'Упрощение буквенных выражений, раскрытие скобок',
          'Simplifying expressions and expanding brackets',
          'algebra',
          ['g6-rational-ops'],
        ],
        [
          'g6-equation-problems',
          'Tenglama tuzib masala yechish',
          'Решение задач с помощью уравнений',
          'Solving problems with equations',
          'algebra',
          ['g6-equations', 'g6-expressions'],
        ],
      ],
    },
    {
      title: ['Ehtimollik boshlanishi', 'Начала вероятности', 'Introduction to probability'],
      concepts: [
        [
          'g6-probability-intro',
          'Tasodifiy hodisalar va ehtimollik',
          'Случайные события и вероятность',
          'Random events and probability',
          'probability',
          ['g6-ratio'],
        ],
      ],
    },
  ],
  7: [
    {
      into: 4,
      concepts: [
        [
          'g7-frequency',
          'Chastotalar jadvali va diagrammalar',
          'Таблицы частот и диаграммы',
          'Frequency tables and charts',
          'statistics',
          ['sat-psda-one-var'],
        ],
      ],
    },
    {
      into: 3,
      concepts: [
        [
          'g7-isosceles',
          'Teng yonli uchburchak xossalari',
          'Свойства равнобедренного треугольника',
          'Properties of isosceles triangles',
          'geometry',
          ['g7-triangle-congruence'],
        ],
        [
          'g7-constructions',
          'Aylana. Yasashga doir masalalar',
          'Окружность. Задачи на построение',
          'Circles and constructions',
          'geometry',
          ['g7-geom-basics'],
        ],
      ],
    },
    {
      title: ['Funksiyalar', 'Функции', 'Functions'],
      concepts: [
        [
          'g7-function-concept',
          'Funksiya tushunchasi va grafigi',
          'Понятие функции и её график',
          'The idea of a function and its graph',
          'functions',
          ['g6-coord-plane'],
        ],
        [
          'g7-direct-variation',
          'y = kx funksiya va uning grafigi',
          'Функция y = kx и её график',
          'The function y = kx and its graph',
          'functions',
          ['g7-function-concept', 'g6-proportionality'],
        ],
      ],
    },
    {
      title: ['Daraja va uning xossalari', 'Степень и её свойства', 'Powers and their properties'],
      concepts: [
        [
          'g7-power-props',
          "Natural ko'rsatkichli daraja xossalari",
          'Свойства степени с натуральным показателем',
          'Laws of exponents',
          'algebra',
          ['g5-powers'],
        ],
      ],
    },
    {
      into: 3,
      concepts: [
        [
          'g7-triangle-ineq',
          'Uchburchak tengsizligi',
          'Неравенство треугольника',
          'The triangle inequality',
          'geometry',
          ['g7-triangle-angle-sum', 'g7-isosceles'],
        ],
      ],
    },
  ],
  8: [
    {
      into: 0,
      concepts: [
        [
          'g8-root-props',
          'Kvadrat ildiz xossalari, irratsional ifodalar',
          'Свойства квадратного корня, иррациональные выражения',
          'Properties of square roots',
          'algebra',
          ['g8-square-roots'],
        ],
      ],
    },
    {
      into: 1,
      concepts: [
        [
          'g8-reducible-eq',
          'Kasr-ratsional va bikvadrat tenglamalar',
          'Дробно-рациональные и биквадратные уравнения',
          'Rational and biquadratic equations',
          'algebra',
          ['g8-rational-expr', 'g8-vieta'],
        ],
      ],
    },
    {
      into: 3,
      concepts: [
        [
          'g8-thales',
          "Fales teoremasi va uchburchakning o'rta chizig'i",
          'Теорема Фалеса и средняя линия треугольника',
          "Thales' theorem and the midline",
          'geometry',
          ['g8-similarity'],
        ],
      ],
    },
    {
      title: ['Tengsizliklar', 'Неравенства', 'Inequalities'],
      concepts: [
        [
          'g8-numeric-ineq',
          'Sonli tengsizliklar va ularning xossalari',
          'Числовые неравенства и их свойства',
          'Numerical inequalities and their properties',
          'algebra',
          ['sat-alg-inequalities'],
        ],
        [
          'g8-ineq-systems',
          'Chiziqli tengsizliklar sistemasi',
          'Системы линейных неравенств',
          'Systems of linear inequalities',
          'algebra',
          ['g8-numeric-ineq'],
        ],
      ],
    },
    {
      title: ['Aylana', 'Окружность', 'Circles'],
      concepts: [
        [
          'g8-circle-angles',
          'Markaziy va ichki chizilgan burchaklar',
          'Центральные и вписанные углы',
          'Central and inscribed angles',
          'geometry',
          ['g6-circle-intro', 'g7-triangle-angle-sum'],
        ],
        [
          'g8-inscribed-circles',
          'Ichki va tashqi chizilgan aylanalar',
          'Вписанные и описанные окружности',
          'Inscribed and circumscribed circles',
          'geometry',
          ['g8-circle-angles'],
        ],
      ],
    },
    {
      into: 0,
      concepts: [
        [
          'g8-inverse-variation',
          'y = k/x funksiya va giperbola',
          'Функция y = k/x и гипербола',
          'The function y = k/x and the hyperbola',
          'functions',
          ['g7-direct-variation', 'g8-rational-expr'],
        ],
      ],
    },
    {
      into: 4,
      concepts: [
        [
          'g8-modulus',
          'Modul qatnashgan tenglama va tengsizliklar',
          'Уравнения и неравенства с модулем',
          'Equations and inequalities with absolute value',
          'algebra',
          ['g6-absolute', 'g8-ineq-systems', 'sat-alg-linear-func'],
        ],
      ],
    },
  ],
  9: [
    {
      into: 0,
      concepts: [
        [
          'g9-function-props',
          'Funksiya xossalari: juft-toqlik, monotonlik',
          'Свойства функций: чётность, монотонность',
          'Properties of functions: parity and monotonicity',
          'functions',
          ['sat-adv-nonlinear-func'],
        ],
        [
          'g9-interval-method',
          'Intervallar usuli',
          'Метод интервалов',
          'The interval method',
          'algebra',
          ['g9-quadratic-ineq'],
        ],
      ],
    },
    {
      title: ['Koordinatalar usuli', 'Метод координат', 'Coordinate geometry'],
      concepts: [
        [
          'g9-line-equation',
          "To'g'ri chiziq tenglamasi",
          'Уравнение прямой',
          'The equation of a line',
          'geometry',
          ['sat-alg-linear-func', 'g9-vectors'],
        ],
        [
          'g9-circle-equation',
          'Aylana tenglamasi',
          'Уравнение окружности',
          'The equation of a circle',
          'geometry',
          ['g8-pythagoras', 'g6-coord-plane'],
        ],
      ],
    },
    {
      title: ['Doira va harakatlar', 'Круг и движения', 'Circles and transformations'],
      concepts: [
        [
          'g9-circle-measure',
          'Aylana uzunligi, doira va sektor yuzi',
          'Длина окружности, площадь круга и сектора',
          'Circumference, area of a disc and a sector',
          'geometry',
          ['g6-circle-intro', 'g9-regular-polygons'],
        ],
        [
          'g9-transformations',
          "Harakatlar: simmetriya, burish, parallel ko'chirish",
          'Движения: симметрия, поворот, параллельный перенос',
          'Transformations: reflection, rotation, translation',
          'geometry',
          ['g6-symmetry'],
        ],
      ],
    },
    {
      title: [
        "Ko'phadlar va parametrli tenglamalar",
        'Многочлены и уравнения с параметром',
        'Polynomials and equations with a parameter',
      ],
      concepts: [
        [
          'g9-polynomials',
          "Ko'phadlarni bo'lish, Bezu teoremasi, yuqori darajali tenglamalar",
          'Деление многочленов, теорема Безу, уравнения высших степеней',
          "Polynomial division, Bézout's theorem and higher-degree equations",
          'algebra',
          ['g7-factoring', 'g8-reducible-eq'],
        ],
        [
          'g9-parameters',
          'Parametrli tenglamalar',
          'Уравнения с параметром',
          'Equations with a parameter',
          'algebra',
          ['g8-vieta', 'sat-alg-linear-eq-1', 'g9-quadratic-ineq'],
        ],
      ],
    },
  ],
  10: [
    {
      into: 0,
      concepts: [
        [
          'g10-inverse-trig',
          'Teskari trigonometrik funksiyalar',
          'Обратные тригонометрические функции',
          'Inverse trigonometric functions',
          'trigonometry',
          ['g10-trig-functions'],
        ],
      ],
    },
    {
      into: 1,
      concepts: [
        [
          'g10-irrational-eq',
          'Irratsional tenglamalar',
          'Иррациональные уравнения',
          'Radical equations',
          'algebra',
          ['g10-powers-roots'],
        ],
        [
          'g10-exp-ineq',
          "Ko'rsatkichli tengsizliklar",
          'Показательные неравенства',
          'Exponential inequalities',
          'algebra',
          ['g10-exponential'],
        ],
      ],
    },
    {
      into: 2,
      concepts: [
        [
          'g10-dihedral',
          'Ikki yoqli burchak va masofalar',
          'Двугранный угол и расстояния',
          'Dihedral angles and distances',
          'geometry',
          ['g10-space-perpendicular'],
        ],
      ],
    },
    {
      into: 3,
      concepts: [
        [
          'g10-correlation',
          "Korrelyatsiya va bog'liqlik",
          'Корреляция и зависимость',
          'Correlation and association',
          'statistics',
          ['sat-psda-two-var'],
        ],
      ],
    },
    {
      title: [
        'Fazoda koordinatalar va vektorlar',
        'Координаты и векторы в пространстве',
        'Coordinates and vectors in space',
      ],
      concepts: [
        [
          'g10-space-vectors',
          'Fazoda koordinatalar va vektorlar',
          'Координаты и векторы в пространстве',
          'Coordinates and vectors in space',
          'geometry',
          ['g9-vectors', 'g10-space-perpendicular'],
        ],
      ],
    },
    {
      into: 0,
      concepts: [
        [
          'g10-trig-graphs',
          'Trigonometrik funksiyalar grafiklari va xossalari',
          'Графики и свойства тригонометрических функций',
          'Graphs and properties of trigonometric functions',
          'trigonometry',
          ['g10-trig-functions', 'g9-function-props', 'g9-transformations'],
        ],
        [
          'g10-trig-ineq',
          'Eng sodda trigonometrik tengsizliklar',
          'Простейшие тригонометрические неравенства',
          'Basic trigonometric inequalities',
          'trigonometry',
          ['g10-trig-equations', 'g10-trig-graphs', 'g10-inverse-trig'],
        ],
      ],
    },
    {
      into: 1,
      concepts: [
        [
          'g10-irrational-ineq',
          'Irratsional tengsizliklar va murakkabroq irratsional tenglamalar',
          'Иррациональные неравенства и более сложные иррациональные уравнения',
          'Radical inequalities and harder radical equations',
          'algebra',
          ['g10-irrational-eq', 'g9-interval-method'],
        ],
      ],
    },
    {
      title: [
        'Funksiya limiti va uzluksizligi',
        'Предел и непрерывность функции',
        'Limits and continuity',
      ],
      concepts: [
        [
          'g10-limits',
          'Funksiya limiti va uzluksizligi',
          'Предел функции и непрерывность',
          'The limit of a function and continuity',
          'calculus',
          ['g8-rational-expr', 'g9-function-props', 'g10-powers-roots'],
        ],
      ],
    },
  ],
  11: [
    {
      into: 0,
      concepts: [
        [
          'g11-function-study',
          'Funksiyani tekshirish va grafigini yasash',
          'Исследование функции и построение графика',
          'Analysing and sketching functions',
          'calculus',
          ['g11-derivative-apps'],
        ],
      ],
    },
    {
      into: 1,
      concepts: [
        [
          'g11-integral-area',
          'Integral yordamida yuza va hajm hisoblash',
          'Вычисление площадей и объёмов с помощью интеграла',
          'Areas and volumes with integrals',
          'calculus',
          ['g11-integral'],
        ],
      ],
    },
    {
      into: 3,
      concepts: [
        [
          'g11-binomial',
          'Nyuton binomi va kombinatorika',
          'Бином Ньютона и комбинаторика',
          'The binomial theorem',
          'probability',
          ['g9-combinatorics'],
        ],
        [
          'g11-dispersion',
          'Dispersiya va standart chetlanish',
          'Дисперсия и стандартное отклонение',
          'Variance and standard deviation',
          'statistics',
          ['g11-probability-theory'],
        ],
      ],
    },
    {
      title: ['Moliyaviy matematika', 'Финансовая математика', 'Financial mathematics'],
      concepts: [
        [
          'g11-finance',
          'Murakkab foizlar, kredit va omonat',
          'Сложные проценты, кредиты и вклады',
          'Compound interest, loans and deposits',
          'arithmetic',
          ['g9-geom-prog'],
        ],
      ],
    },
    {
      into: 2,
      concepts: [
        [
          'g11-sections',
          "Ko'pyoqlarning tekislik bilan kesimlari",
          'Сечения многогранников плоскостью',
          'Plane sections of polyhedra',
          'geometry',
          ['g11-polyhedra', 'g10-space-parallel'],
        ],
        [
          'g11-frustum',
          'Kesik piramida va kesik konus',
          'Усечённая пирамида и усечённый конус',
          'Frustums of a pyramid and a cone',
          'geometry',
          ['g11-volumes', 'g11-sections'],
        ],
        [
          'g11-spheres',
          'Jismlarga ichki va tashqi chizilgan sharlar',
          'Вписанные и описанные шары',
          'Spheres inscribed in and circumscribed about solids',
          'geometry',
          ['g11-volumes', 'g8-inscribed-circles'],
        ],
      ],
    },
  ],
};

/**
 * Problem-solving methods strand (methodology review: teach the methods explicitly, not only topics).
 * One new section per grade, appended after all other sections so existing topic ids stay stable.
 * Exam time strategy lives in programs (ms-s4-format), not here.
 */
const PS_TITLE: [string, string, string] = [
  'Masala yechish usullari',
  'Методы решения задач',
  'Problem-solving methods',
];
export const PROBLEM_SOLVING: Record<number, Concept[]> = {
  4: [
    [
      'g4-segment-models',
      'Kesmalar modeli bilan masala yechish',
      'Решение задач с помощью схем отрезками',
      'Solving problems with segment (bar) models',
      'arithmetic',
      ['g2-word-problems', 'g4-long-mult-div'],
    ],
  ],
  5: [
    [
      'g5-polya-steps',
      "Masala yechishning to'rt bosqichi va qisqa yozuv",
      'Четыре шага решения задачи и краткая запись',
      "Pólya's four steps and the short condition",
      'logic',
      ['g4-segment-models', 'g5-natural-ops'],
    ],
    [
      'g5-table-method',
      'Jadval yordamida masala yechish: harakat, ish, narx',
      'Решение задач с помощью таблицы: движение, работа, цена',
      'Solving problems with a table: motion, work and price',
      'arithmetic',
      ['g5-polya-steps', 'g5-motion-problems', 'g3-price-problems'],
    ],
    [
      'g5-working-backwards',
      'Masalani oxiridan boshlab yechish',
      'Решение задач с конца',
      'Working backwards',
      'logic',
      ['g5-polya-steps', 'g5-order-ops'],
    ],
    [
      'g5-guess-check',
      'Tanlash, tekshirish, tuzatish va tartibli sanab chiqish',
      'Подбор, проверка, уточнение и перебор',
      'Guess, check, improve and systematic listing',
      'logic',
      ['g5-polya-steps', 'g5-natural-ops'],
    ],
  ],
  6: [
    [
      'g6-fraction-models',
      "Bo'laklar va kasrlarga doir masalalar: kesmalar modeli",
      'Задачи на части и дроби: схемы отрезками',
      'Parts and fractions with segment models',
      'arithmetic',
      ['g4-segment-models', 'g6-frac-mul', 'g6-ratio'],
    ],
    [
      'g6-parity',
      'Juft-toqlik va invariantlar',
      'Чётность и инварианты',
      'Parity and invariants',
      'logic',
      ['g5-divisibility', 'g5-guess-check'],
    ],
  ],
  7: [
    [
      'g7-word-equations',
      'Matnli masalalarni tenglama tuzib yechish',
      'Решение текстовых задач с помощью уравнений',
      'Solving word problems with equations',
      'algebra',
      ['g5-table-method', 'sat-alg-linear-eq-1'],
    ],
    [
      'g7-casework',
      'Tartibli sanab chiqish va hollarga ajratish',
      'Систематический перебор и разбор случаев',
      'Systematic listing and casework',
      'combinatorics',
      ['g5-guess-check'],
    ],
    [
      'g7-pigeonhole',
      'Dirixle prinsipi',
      'Принцип Дирихле',
      'The pigeonhole principle',
      'combinatorics',
      ['g6-parity', 'g7-casework'],
    ],
  ],
  8: [
    [
      'g8-extremal-coloring',
      "Ekstremal prinsip va bo'yash usuli",
      'Принцип крайнего и метод раскраски',
      'The extremal principle and colouring arguments',
      'logic',
      ['g7-pigeonhole', 'g6-parity'],
    ],
  ],
  9: [
    [
      'g9-estimation-bounds',
      'Baholash va misol: eng katta va eng kichik qiymatlar',
      'Оценка плюс пример: наибольшее и наименьшее',
      'Estimation and bounds: estimate plus example',
      'logic',
      ['g8-extremal-coloring', 'g8-numeric-ineq', 'g8-square-roots'],
    ],
  ],
};
for (const [g, concepts] of Object.entries(PROBLEM_SOLVING))
  SCHOOL_EXTENSIONS[Number(g)]!.push({ title: PS_TITLE, concepts });
