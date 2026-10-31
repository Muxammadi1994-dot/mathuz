import { L } from '../gen/text';
import type { Localized, TrackSlug, Unit } from '../schema';

type Outline = [Localized, Localized[]][];

/** Builds a titles-only unit tree (one skill per topic). Content is filled in later phases. */
export function outline(slug: string, units: Outline): Unit[] {
  return units.map(([title, topics], ui) => ({
    id: `${slug}-u${ui + 1}`,
    title,
    topics: topics.map((t, ti) => ({
      id: `${slug}-u${ui + 1}-t${ti + 1}`,
      title: t,
      skills: [{ id: `${slug}-u${ui + 1}-t${ti + 1}-s1`, title: t, examples: [] }],
    })),
  }));
}

export const OUTLINES: Record<Exclude<TrackSlug, 'sat'>, Outline> = {
  primary: [
    [
      L('Sonlar va hisoblash', 'Числа и счёт', 'Numbers and counting'),
      [
        L('1000 gacha sonlar', 'Числа до 1000', 'Numbers to 1000'),
        L("Qo'shish va ayirish", 'Сложение и вычитание', 'Addition and subtraction'),
        L("Ko'paytirish jadvali", 'Таблица умножения', 'Multiplication table'),
        L("Bo'lish", 'Деление', 'Division'),
      ],
    ],
    [
      L('Kattaliklar', 'Величины', 'Measurement'),
      [
        L('Uzunlik va massa', 'Длина и масса', 'Length and mass'),
        L('Vaqt va soat', 'Время и часы', 'Time and clocks'),
        L('Pul', 'Деньги', 'Money'),
      ],
    ],
    [
      L('Geometriya asoslari', 'Основы геометрии', 'Geometry basics'),
      [L('Shakllar', 'Фигуры', 'Shapes'), L('Perimetr', 'Периметр', 'Perimeter')],
    ],
    [
      L('Matnli masalalar', 'Текстовые задачи', 'Word problems'),
      [
        L('Bir amalli masalalar', 'Задачи в одно действие', 'One-step problems'),
        L('Ikki amalli masalalar', 'Задачи в два действия', 'Two-step problems'),
      ],
    ],
  ],
  middle: [
    [
      L('5-sinf: Natural sonlar', '5 класс: Натуральные числа', 'Grade 5: Natural numbers'),
      [
        L("Bo'linish belgilari", 'Признаки делимости', 'Divisibility rules'),
        L('EKUB va EKUK', 'НОД и НОК', 'GCD and LCM'),
        L("O'nli kasrlar", 'Десятичные дроби', 'Decimals'),
      ],
    ],
    [
      L('7-sinf: Algebra boshlanishi', '7 класс: Начала алгебры', 'Grade 7: Intro to algebra'),
      [
        L('Algebraik ifodalar', 'Алгебраические выражения', 'Algebraic expressions'),
        L('Chiziqli tenglamalar', 'Линейные уравнения', 'Linear equations'),
        L("Birhadlar va ko'phadlar", 'Одночлены и многочлены', 'Monomials and polynomials'),
      ],
    ],
    [
      L('8-sinf', '8 класс', 'Grade 8'),
      [
        L('Kvadrat ildizlar', 'Квадратные корни', 'Square roots'),
        L('Kvadrat tenglamalar', 'Квадратные уравнения', 'Quadratic equations'),
        L("To'rtburchaklar", 'Четырёхугольники', 'Quadrilaterals'),
      ],
    ],
    [
      L('9-sinf', '9 класс', 'Grade 9'),
      [
        L('Tengsizliklar sistemasi', 'Системы неравенств', 'Systems of inequalities'),
        L('Progressiyalar', 'Прогрессии', 'Sequences'),
        L("O'xshashlik", 'Подобие', 'Similarity'),
      ],
    ],
  ],
  high: [
    [
      L('Algebra va analiz', 'Алгебра и начала анализа', 'Algebra and calculus basics'),
      [
        L('Trigonometrik funksiyalar', 'Тригонометрические функции', 'Trigonometric functions'),
        L(
          "Ko'rsatkichli va logarifmik funksiyalar",
          'Показательная и логарифмическая функции',
          'Exponential and logarithmic functions',
        ),
        L('Hosila', 'Производная', 'Derivatives'),
        L(
          "Boshlang'ich funksiya va integral",
          'Первообразная и интеграл',
          'Antiderivatives and integrals',
        ),
      ],
    ],
    [
      L('Stereometriya', 'Стереометрия', 'Solid geometry'),
      [
        L("Ko'pyoqlar", 'Многогранники', 'Polyhedra'),
        L('Aylanma jismlar', 'Тела вращения', 'Solids of revolution'),
      ],
    ],
    [
      L('Ehtimollik va statistika', 'Вероятность и статистика', 'Probability and statistics'),
      [
        L('Kombinatorika', 'Комбинаторика', 'Combinatorics'),
        L('Ehtimollik', 'Вероятность', 'Probability'),
      ],
    ],
  ],
  'uz-entrance': [
    [
      L('Arifmetika', 'Арифметика', 'Arithmetic'),
      [
        L('Foiz va proporsiya', 'Проценты и пропорции', 'Percent and proportion'),
        L('Sonlar nazariyasi', 'Теория чисел', 'Number theory'),
      ],
    ],
    [
      L('Algebra', 'Алгебра', 'Algebra'),
      [
        L('Tenglamalar va tengsizliklar', 'Уравнения и неравенства', 'Equations and inequalities'),
        L('Funksiyalar va grafiklar', 'Функции и графики', 'Functions and graphs'),
        L('Logarifmlar', 'Логарифмы', 'Logarithms'),
        L('Trigonometriya', 'Тригонометрия', 'Trigonometry'),
      ],
    ],
    [
      L('Geometriya', 'Геометрия', 'Geometry'),
      [
        L('Planimetriya', 'Планиметрия', 'Plane geometry'),
        L('Stereometriya', 'Стереометрия', 'Solid geometry'),
        L('Vektorlar', 'Векторы', 'Vectors'),
      ],
    ],
  ],
  gre: [
    [
      L('Arifmetika', 'Арифметика', 'Arithmetic'),
      [
        L('Butun sonlar xossalari', 'Свойства целых чисел', 'Integer properties'),
        L('Daraja va ildizlar', 'Степени и корни', 'Exponents and roots'),
        L('Foiz va nisbat', 'Проценты и отношения', 'Percents and ratios'),
      ],
    ],
    [
      L('Algebra', 'Алгебра', 'Algebra'),
      [
        L('Tenglamalar', 'Уравнения', 'Equations'),
        L('Koordinata geometriyasi', 'Координатная геометрия', 'Coordinate geometry'),
      ],
    ],
    [
      L('Geometriya', 'Геометрия', 'Geometry'),
      [
        L('Uchburchaklar va aylanalar', 'Треугольники и окружности', 'Triangles and circles'),
        L("Ko'pburchaklar va jismlar", 'Многоугольники и тела', 'Polygons and solids'),
      ],
    ],
    [
      L("Ma'lumotlar tahlili", 'Анализ данных', 'Data analysis'),
      [
        L('Statistika', 'Статистика', 'Statistics'),
        L('Taqsimotlar', 'Распределения', 'Distributions'),
        L('Quantitative Comparison', 'Quantitative Comparison', 'Quantitative Comparison'),
      ],
    ],
  ],
  gmat: [
    [
      L('Problem Solving', 'Problem Solving', 'Problem Solving'),
      [
        L('Arifmetika', 'Арифметика', 'Arithmetic'),
        L('Algebra', 'Алгебра', 'Algebra'),
        L('Matnli masalalar', 'Текстовые задачи', 'Word problems'),
      ],
    ],
    [
      L(
        'Data Insights (miqdoriy qism)',
        'Data Insights (количественная часть)',
        'Data Insights (quant)',
      ),
      [
        L('Data Sufficiency', 'Data Sufficiency', 'Data Sufficiency'),
        L('Jadval va grafiklar', 'Таблицы и графики', 'Tables and graphs'),
      ],
    ],
  ],
};
