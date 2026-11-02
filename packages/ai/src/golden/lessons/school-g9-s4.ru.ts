import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** Вектор: отрезок и две чёрточки на конце (стрелка). */
const arrow = (from: P, to: P, color?: string) => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const h = 0.6;
  const side = (s: number): P => [
    round(to[0] - h * (ux * Math.cos(0.45) - s * uy * Math.sin(0.45))),
    round(to[1] - h * (uy * Math.cos(0.45) + s * ux * Math.sin(0.45))),
  ];
  return [
    { type: 'line' as const, from, to, color },
    { type: 'line' as const, from: side(1), to, color },
    { type: 'line' as const, from: side(-1), to, color },
  ];
};
/** Вершины правильного n-угольника, вписанного в окружность радиуса 4. */
const ngon = (n: number, R = 4): P[] =>
  Array.from({ length: n }, (_, i) => [
    round(R * Math.cos((2 * Math.PI * i) / n)),
    round(R * Math.sin((2 * Math.PI * i) / n)),
  ]);

/** 9 класс. Векторы, теоремы синусов и косинусов, правильные многоугольники — золотой урок. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s4',
  locale: 'ru',
  grade: 9,
  plan: {
    title: 'Векторы и решение треугольников',
    objectives: [
      'Находит координаты и длину вектора, складывает векторы и умножает вектор на число',
      'Находит угол между векторами с помощью скалярного произведения',
      'Доказывает теорему косинусов через векторы и применяет её при решении треугольников',
      'Использует теорему синусов и формулу S = ½ab·sin C',
      'Вычисляет углы, сторону и площадь правильного многоугольника',
    ],
    prerequisites: [
      'Синус и косинус в прямоугольном треугольнике',
      'Теорема Пифагора',
      'Расстояние между двумя точками на координатной плоскости',
      'Сумма внутренних углов многоугольника',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Вспоминаем: синус, косинус и расстояние',
        goal: 'Повторить нужные на уроке значения тригонометрических функций и формулу расстояния',
        keyPoints: [
          'В прямоугольном треугольнике sin = противолежащий катет / гипотенуза, cos = прилежащий катет / гипотенуза',
          'sin 30° = 1/2, sin 60° = √3/2, cos 60° = 1/2, cos 120° = −1/2',
          'Формула расстояния между двумя точками',
        ],
        exampleIdeas: ['A(1;2), B(4;6) → AB = 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Когда Пифагор не работает',
        goal: 'Показать, что нужно находить сторону в непрямоугольном треугольнике',
        keyPoints: [
          'Две дороги: 3 км и 5 км, угол между ними 120°',
          'Треугольник не прямоугольный — теорема Пифагора не подходит',
          'Нужен новый инструмент: векторы и теорема косинусов',
        ],
        exampleIdeas: ['a = 3, b = 5, C = 120° → c = ?'],
      },
      {
        id: 'vectors',
        kind: 'define',
        title: 'Вектор и действия с ним',
        goal: 'Ввести вектор, его координаты, длину, сумму и скалярное произведение',
        keyPoints: [
          'Вектор — направленный отрезок; AB = (x₂ − x₁; y₂ − y₁): конец минус начало',
          '|a| = √(a₁² + a₂²)',
          'Сумма (правило треугольника) и умножение на число — по координатам',
          'Скалярное произведение: a·b = |a||b|cos φ = a₁b₁ + a₂b₂; a ⊥ b ⇔ a·b = 0',
        ],
        exampleIdeas: ['AB = (3;4), |AB| = 5', 'a = (3;1), b = (1;3), a + b = (4;4)', 'a·b = 6'],
      },
      {
        id: 'laws',
        kind: 'theorem',
        title: 'Теоремы косинусов и синусов',
        goal: 'Доказать теорему косинусов через векторы, дать теорему синусов и формулу площади',
        keyPoints: [
          'AB = CB − CA; возводим в квадрат: c² = a² + b² − 2ab cos C',
          'При C = 90° получается теорема Пифагора',
          'a/sin A = b/sin B = c/sin C = 2R',
          'S = ½ ab sin C',
        ],
        exampleIdeas: ['a = 3, b = 5, C = 120° → c = 7'],
      },
      {
        id: 'polygons',
        kind: 'discover',
        title: 'Правильные многоугольники',
        goal: 'Найти связь между углами, стороной и радиусами правильного многоугольника',
        keyPoints: [
          'Внутренний угол 180°(n − 2)/n, внешний угол 360°/n',
          'Из центрального треугольника: a = 2R sin(180°/n)',
          'У шестиугольника a = R, площадь S = (3√3/2)a²',
          'Число диагоналей n(n − 3)/2',
        ],
        exampleIdeas: ['Внутренний угол 150° → n = 12', 'шестиугольник, a = 6 → S = 54√3'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Алгоритм решения треугольника',
        goal: 'Выбрать нужную теорему в зависимости от данных',
        keyPoints: [
          'Две стороны и угол между ними → теорема косинусов',
          'Три стороны → угол из теоремы косинусов',
          'Сторона и два угла → теорема синусов',
          'Если cos C < 0, угол C тупой',
        ],
        exampleIdeas: ['5, 7, 8 → угол против 7 равен 60°'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Примеры: от простого до уровня экзамена',
        goal: 'Лесенка: длина вектора → угол между векторами → три стороны → теорема синусов → |a + b|',
        keyPoints: [
          'Угол между векторами через скалярное произведение',
          'Угол и площадь по трём сторонам',
          'Нахождение стороны по теореме синусов',
          'Экзамен: |a + b| по формуле вида теоремы косинусов',
        ],
        exampleIdeas: [
          'a = (1;2), b = (3;1) → φ = 45°',
          '5, 7, 8 → 60°, S = 10√3',
          'A = 45°, B = 60°, a = 6√2 → b = 6√3',
          '|a| = 3, |b| = 5, φ = 120° → |a + b| = √19',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Типичные ошибки',
        goal: 'Разобрать частые ошибки и закрепить правильный путь',
        keyPoints: [
          'Забытый минус у cos 120°',
          'Запись |a + b| = |a| + |b|',
          'Координаты вектора как «начало минус конец»',
          'Число диагоналей не делят на 2',
        ],
        exampleIdeas: ['3, 5, 120°: c² не 19, а 49', 'у шестиугольника 9 диагоналей, а не 18'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Итоги',
        goal: 'Собрать главные формулы и связать их со следующими темами',
        keyPoints: [
          'Координаты вектора находят как «конец минус начало», действия выполняют по координатам, а скалярное произведение равно a₁b₁ + a₂b₂ = |a||b|cos φ.',
          'Теорема косинусов c² = a² + b² − 2ab cos C и теорема синусов a/sin A = 2R позволяют решить любой треугольник.',
          'Внутренний угол правильного n-угольника равен 180°(n − 2)/n, а сторону находят из центрального треугольника: a = 2R sin(180°/n).',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`В прямоугольном треугольнике \textbf{синус} острого угла — отношение противолежащего катета к гипотенузе, \textbf{косинус} — отношение прилежащего катета к гипотенузе.
\begin{property}
\[ \sin 30^\circ = \frac{1}{2}, \quad \sin 45^\circ = \frac{\sqrt{2}}{2}, \quad \sin 60^\circ = \frac{\sqrt{3}}{2}, \quad \cos 60^\circ = \frac{1}{2}. \]
Для тупых углов: $\sin(180^\circ - \alpha) = \sin\alpha$, $\cos(180^\circ - \alpha) = -\cos\alpha$; например, $\cos 120^\circ = -\frac{1}{2}$, $\sin 120^\circ = \frac{\sqrt{3}}{2}$.
\end{property}
Расстояние между точками $A(x_1; y_1)$ и $B(x_2; y_2)$:
\[ AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}. \]
\begin{example}
$A(1; 2)$, $B(4; 6)$: $AB = \sqrt{3^2 + 4^2} = 5$.
\end{example}`,
      steps: [
        {
          say: r`Здравствуйте! Сегодня мы работаем с двумя сильными инструментами геометрии — векторами и теоремами для решения треугольников. Сначала вспомним синус и косинус: в прямоугольном треугольнике синус — отношение противолежащего катета к гипотенузе, косинус — прилежащего катета к гипотенузе.`,
          board: [
            { type: 'write', text: 'Вспоминаем', color: BLUE },
            {
              type: 'write',
              text: r`$\sin 30^\circ = \frac{1}{2}$, $\ \sin 60^\circ = \frac{\sqrt{3}}{2}$`,
            },
            {
              type: 'write',
              text: r`$\cos 60^\circ = \frac{1}{2}$, $\ \cos 120^\circ = -\frac{1}{2}$`,
            },
            { type: 'write', text: r`$\sin(180^\circ - \alpha) = \sin\alpha$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Обратите внимание: косинус $120^\circ$ отрицателен — сегодня это будет очень важно. Теперь вспомним формулу расстояния. Каково расстояние между точками $A(1; 2)$ и $B(4; 6)$? Возводим разности координат в квадрат и складываем.`,
          board: [
            { type: 'write', text: r`$AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$` },
            { type: 'write', text: r`$A(1; 2)$, $\ B(4; 6)$, $\ AB = \ ?$`, color: BLUE },
          ],
          check: {
            question: r`Чему равно расстояние между точками $A(1; 2)$ и $B(4; 6)$?`,
            choices: ['$5$', '$7$', r`$\sqrt{7}$`, '$25$'],
            answerIndex: 0,
            explanation: r`$AB = \sqrt{(4-1)^2 + (6-2)^2} = \sqrt{9 + 16} = 5$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
От перекрёстка отходят две прямые дороги под углом $120^\circ$. Каково расстояние по прямой между точками, пройденными на $3$ км по первой дороге и на $5$ км по второй?
\end{example}
Известны две стороны треугольника $a = 3$, $b = 5$ и угол между ними $C = 120^\circ$. Треугольник не прямоугольный, поэтому теорема Пифагора напрямую не подходит. Нам нужна формула, которая работает в любом треугольнике.`,
      steps: [
        {
          say: r`Теперь задача из жизни. От перекрёстка расходятся две дороги под углом $120^\circ$. По одной дороге мы прошли 3 километра, по другой — 5. Каково расстояние между этими точками по прямой? Посмотрите, на доске получился треугольник.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Задача о перекрёстке', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-1, -3],
                [2, -3],
                [-3.5, 1.33],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'angle', vertex: [-1, -3], a: [2, -3], b: [-3.5, 1.33] },
            { type: 'write', text: r`$CB = a = 3$, $\ CA = b = 5$, $\ \angle C = 120^\circ$` },
          ],
        },
        {
          say: r`Как вы думаете, поможет теорема Пифагора? Нет, ведь в треугольнике нет прямого угла. Нам нужна формула, которая работает в любом треугольнике. Чтобы её найти, сначала изучим новый инструмент — векторы.`,
          board: [
            { type: 'write', text: r`$AB = c = \ ?$`, color: RED },
            { type: 'write', text: r`$\angle C \ne 90^\circ$ — Пифагор не подходит`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. vectors (define) */
    {
      materialLatex: r`\begin{definition}
\textbf{Вектор} — направленный отрезок. Вектор с началом $A$ и концом $B$ обозначают $\vec{AB}$. Если $A(x_1; y_1)$, $B(x_2; y_2)$, то
\[ \vec{AB} = (x_2 - x_1;\ y_2 - y_1), \qquad |\vec{AB}| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}. \]
\end{definition}
\begin{rule}
Если $\vec a = (a_1; a_2)$, $\vec b = (b_1; b_2)$, действия выполняются по координатам:
\[ \vec a + \vec b = (a_1 + b_1;\ a_2 + b_2), \qquad k\vec a = (ka_1;\ ka_2). \]
Геометрический смысл — \emph{правило треугольника}: начало $\vec b$ помещают в конец $\vec a$, сумма идёт из начала $\vec a$ в конец $\vec b$.
\end{rule}
\begin{definition}
\textbf{Скалярное произведение} $\vec a$ и $\vec b$: $\vec a \cdot \vec b = |\vec a|\,|\vec b| \cos\varphi$, где $\varphi$ — угол между векторами. В координатах: $\vec a \cdot \vec b = a_1 b_1 + a_2 b_2$.
\end{definition}
\begin{property}
$\vec a \cdot \vec a = |\vec a|^2$; $\ \vec a \perp \vec b \iff \vec a \cdot \vec b = 0$; $\ \cos\varphi = \frac{\vec a \cdot \vec b}{|\vec a|\,|\vec b|}$.
\end{property}`,
      steps: [
        {
          say: r`Вектор — это направленный отрезок: у него есть начало и конец. В физике так задают силу или скорость: важна не только величина, но и направление. Смотрите, я провёл стрелку из $A(1; 2)$ в $B(4; 6)$ — это вектор $\vec{AB}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Вектор — направленный отрезок', color: BLUE },
            { type: 'axes' },
            ...arrow([1, 2], [4, 6], RED),
            { type: 'point', at: [1, 2], label: 'A' },
            { type: 'point', at: [4, 6], label: 'B' },
          ],
        },
        {
          say: r`Координаты вектора: из координат конца вычитаем координаты начала. $\vec{AB} = (4 - 1;\ 6 - 2) = (3; 4)$. Длина — как расстояние: $\sqrt{9 + 16} = 5$. Запомните правило: конец минус начало!`,
          board: [
            { type: 'formula', latex: r`\vec{AB} = (x_2 - x_1;\ y_2 - y_1)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\vec{AB} = (4 - 1;\ 6 - 2) = (3; 4)$` },
            { type: 'write', text: r`$|\vec{AB}| = \sqrt{3^2 + 4^2} = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Сложение векторов — правило треугольника: начало второго вектора ставим в конец первого. Если $\vec a = (3; 1)$, $\vec b = (1; 3)$, сумма по координатам: $(4; 4)$. Зелёная стрелка на доске — это и есть сумма.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            ...arrow([0, 0], [3, 1], BLUE),
            ...arrow([3, 1], [4, 4], RED),
            ...arrow([0, 0], [4, 4], GREEN),
            { type: 'write', text: r`$\vec a + \vec b = (a_1 + b_1;\ a_2 + b_2)$` },
            { type: 'write', text: r`$(3; 1) + (1; 3) = (4; 4)$`, color: GREEN },
            { type: 'write', text: r`$k\vec a = (ka_1;\ ka_2)$` },
          ],
        },
        {
          say: r`Самое важное действие — скалярное произведение. Это число: произведение длин на косинус угла между векторами. А в координатах всё просто: сумма произведений соответствующих координат. Если скалярное произведение равно нулю, векторы перпендикулярны.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Скалярное произведение', color: BLUE },
            {
              type: 'formula',
              latex: r`\vec a \cdot \vec b = |\vec a|\,|\vec b| \cos\varphi = a_1 b_1 + a_2 b_2`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\vec a \perp \vec b \iff \vec a \cdot \vec b = 0$` },
            { type: 'write', text: r`$\vec a \cdot \vec a = |\vec a|^2$` },
          ],
          check: {
            question: r`Какое утверждение верно для векторов $\vec a = (2; -3)$ и $\vec b = (6; 4)$?`,
            choices: [
              r`$\vec a \cdot \vec b = 0$, векторы перпендикулярны`,
              r`$\vec a \cdot \vec b = 24$`,
              r`$\vec a \cdot \vec b = (12; -12)$`,
            ],
            answerIndex: 0,
            explanation: r`$2 \cdot 6 + (-3) \cdot 4 = 12 - 12 = 0$, значит, $\vec a \perp \vec b$. Скалярное произведение — не вектор, а число.`,
          },
        },
      ],
    },
    /* 4. laws (theorem) */
    {
      materialLatex: r`\begin{theorem}[теорема косинусов]
Если в треугольнике $ABC$ $BC = a$, $CA = b$, $AB = c$, то
\[ c^2 = a^2 + b^2 - 2ab\cos C. \]
\end{theorem}
\begin{proof}
Обозначим $\vec{CA} = \vec b$, $\vec{CB} = \vec a$. Тогда $\vec{AB} = \vec{CB} - \vec{CA} = \vec a - \vec b$. Возведём в скалярный квадрат:
\[ c^2 = |\vec a - \vec b|^2 = \vec a \cdot \vec a - 2\,\vec a \cdot \vec b + \vec b \cdot \vec b = a^2 - 2ab\cos C + b^2. \]
\end{proof}
\begin{remark}
При $C = 90^\circ$ имеем $\cos C = 0$, и теорема превращается в теорему Пифагора. Из теоремы можно найти и угол: $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$. Если $\cos C < 0$, то $C$ — тупой угол.
\end{remark}
\begin{theorem}[теорема синусов]
Стороны треугольника пропорциональны синусам противолежащих углов:
\[ \frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R, \]
где $R$ — радиус описанной окружности.
\end{theorem}
\begin{property}
Площадь треугольника: $S = \frac{1}{2} ab \sin C$.
\end{property}
\begin{example}
Задача о перекрёстке: $c^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) = 49$, $c = 7$ км.
\end{example}`,
      steps: [
        {
          say: r`Теперь с помощью векторов докажем главную теорему. Из вершины $C$ проведём два вектора: $\vec{CB} = \vec a$ и $\vec{CA} = \vec b$. Посмотрите: вектор $\vec{AB}$ — это их разность: $\vec a - \vec b$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Доказательство', color: BLUE },
            ...arrow([-1, -3], [2, -3], BLUE),
            ...arrow([-1, -3], [-3.5, 1.33], BLUE),
            ...arrow([-3.5, 1.33], [2, -3], RED),
            { type: 'point', at: [-1, -3], label: 'C' },
            { type: 'point', at: [2, -3], label: 'B' },
            { type: 'point', at: [-3.5, 1.33], label: 'A' },
            { type: 'write', text: r`$\vec{AB} = \vec{CB} - \vec{CA} = \vec a - \vec b$` },
          ],
        },
        {
          say: r`Теперь возведём равенство в скалярный квадрат — раскрываем скобки, как в алгебре. Скалярный квадрат вектора равен квадрату его длины, а $\vec a \cdot \vec b$ равно $ab\cos C$. В итоге получается теорема косинусов!`,
          board: [
            { type: 'write', text: r`$c^2 = |\vec a - \vec b|^2$` },
            {
              type: 'write',
              text: r`$= \vec a \cdot \vec a - 2\,\vec a \cdot \vec b + \vec b \cdot \vec b$`,
            },
            { type: 'formula', latex: r`c^2 = a^2 + b^2 - 2ab\cos C` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Посмотрите: если угол прямой, косинус равен нулю — и это теорема Пифагора! Значит, теорема косинусов — обобщение теоремы Пифагора. Теперь решим задачу о перекрёстке: косинус $120^\circ$ равен минус половине, поэтому минус превращается в плюс.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$C = 90^\circ$: $\ c^2 = a^2 + b^2$ — Пифагор!` },
            {
              type: 'write',
              text: r`$c^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right)$`,
              color: BLUE,
            },
            { type: 'write', text: r`$c^2 = 34 + 15 = 49$` },
            { type: 'write', text: r`$c = 7$ км`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`В треугольнике $a = 5$, $b = 8$, $C = 60^\circ$. Чему равно $c$?`,
            choices: ['$7$', r`$\sqrt{129}$`, r`$\sqrt{89}$`, '$13$'],
            answerIndex: 0,
            explanation: r`$c^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2} = 89 - 40 = 49$, $c = 7$.`,
          },
        },
        {
          say: r`Вторая теорема — теорема синусов: если каждую сторону разделить на синус противолежащего угла, получится одно и то же число, равное диаметру описанной окружности. И ещё одна полезная формула — площадь: половина произведения двух сторон на синус угла между ними.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Теорема синусов', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Площадь:', color: BLUE },
            { type: 'formula', latex: r`S = \frac{1}{2} ab \sin C` },
          ],
        },
      ],
    },
    /* 5. polygons (discover) */
    {
      materialLatex: r`\begin{definition}
Выпуклый многоугольник, у которого все стороны и все углы равны, называется \textbf{правильным многоугольником}.
\end{definition}
\begin{property}
В правильном $n$-угольнике:
\begin{itemize}
\item внутренний угол $\frac{180^\circ(n - 2)}{n}$, внешний угол $\frac{360^\circ}{n}$ (сумма внешних углов всегда $360^\circ$);
\item число диагоналей $\frac{n(n - 3)}{2}$;
\item около него можно описать окружность и в него можно вписать окружность, их центры совпадают.
\end{itemize}
\end{property}
\begin{theorem}
Для стороны $a$ правильного $n$-угольника и радиуса $R$ описанной окружности $a = 2R\sin\frac{180^\circ}{n}$.
\end{theorem}
\begin{proof}
Соединим центр $O$ с двумя соседними вершинами: получится равнобедренный треугольник с боковыми сторонами $R$ и углом при вершине $\frac{360^\circ}{n}$. Высота, опущенная из $O$ на сторону, делит её пополам: $\frac{a}{2} = R\sin\frac{180^\circ}{n}$.
\end{proof}
Частные случаи: в равностороннем треугольнике $a = R\sqrt{3}$, в квадрате $a = R\sqrt{2}$, в правильном шестиугольнике $a = R$ ($\sin 30^\circ = \frac{1}{2}$). Шестиугольник состоит из шести равносторонних треугольников, поэтому $S = 6 \cdot \frac{\sqrt{3}}{4} a^2 = \frac{3\sqrt{3}}{2} a^2$.`,
      steps: [
        {
          say: r`Теперь откроем, как наши теоремы работают в правильных многоугольниках. В правильном многоугольнике все стороны и все углы равны. Сумма внутренних углов $180^\circ(n - 2)$, значит, один угол — это $n$-я часть этого числа. А сумма внешних углов всегда $360^\circ$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Правильный $n$-угольник', color: BLUE },
            {
              type: 'formula',
              latex: r`\alpha_{\text{внутр}} = \frac{180^\circ(n - 2)}{n}, \qquad \alpha_{\text{внеш}} = \frac{360^\circ}{n}`,
            },
            { type: 'write', text: r`Диагонали: $\frac{n(n - 3)}{2}$` },
          ],
          check: {
            question: r`Внутренний угол правильного многоугольника равен $150^\circ$. Сколько у него сторон?`,
            choices: ['$12$', '$10$', '$15$', '$6$'],
            answerIndex: 0,
            explanation: r`Внешний угол $180^\circ - 150^\circ = 30^\circ$, $n = \frac{360^\circ}{30^\circ} = 12$.`,
          },
        },
        {
          say: r`Впишем правильный шестиугольник в окружность. Если соединить центр с двумя соседними вершинами, получится равнобедренный треугольник: боковые стороны $R$, угол при вершине $\frac{360^\circ}{n}$. Из его половины следует $\frac{a}{2} = R\sin\frac{180^\circ}{n}$.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 4 },
            { type: 'polygon', points: ngon(6), labels: ['A', 'B', 'C', 'D', 'E', 'F'] },
            { type: 'line', from: [0, 0], to: [4, 0], color: RED },
            { type: 'line', from: [0, 0], to: ngon(6)[1]!, color: RED },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'write', text: r`$a = 2R\sin\frac{180^\circ}{n}$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Для шестиугольника $n = 6$: $\sin 30^\circ = \frac{1}{2}$, значит, $a = R$! То есть шестиугольник состоит из шести равносторонних треугольников. Отсюда формула площади: шесть раз по $\frac{\sqrt{3}}{4}a^2$ — это $\frac{3\sqrt{3}}{2}a^2$.`,
          board: [
            { type: 'write', text: r`$n = 6$: $\ a = 2R \cdot \frac{1}{2} = R$`, color: GREEN },
            {
              type: 'formula',
              latex: r`S_6 = 6 \cdot \frac{\sqrt{3}}{4} a^2 = \frac{3\sqrt{3}}{2} a^2`,
            },
            { type: 'write', text: r`$n = 3$: $a = R\sqrt{3}$; $\ n = 4$: $a = R\sqrt{2}$` },
          ],
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[решение треугольника]
\begin{enumerate}
\item Даны две стороны и угол между ними — третью сторону находим по \textbf{теореме косинусов}.
\item Даны три стороны — угол находим из формулы $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$.
\item Даны сторона и два угла — третий угол находим вычитанием из $180^\circ$, стороны — по \textbf{теореме синусов}.
\item Сторона всегда идёт в паре с \emph{противолежащим} углом.
\end{enumerate}
\end{rule}
\begin{remark}
Наибольший угол треугольника лежит против наибольшей стороны. Если $a^2 + b^2 < c^2$, то $C$ — тупой угол, если $a^2 + b^2 = c^2$ — прямой, если $a^2 + b^2 > c^2$ — острый.
\end{remark}`,
      steps: [
        {
          say: r`Теперь наведём порядок: какую теорему когда применять. Две стороны и угол между ними — теорема косинусов. Даны три стороны — снова теорема косинусов, только выражаем из неё косинус. Сторона и два угла — теорема синусов.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Решение треугольника', color: BLUE },
            { type: 'write', text: '1) 2 стороны + угол между ними → косинусов' },
            { type: 'write', text: '2) 3 стороны → косинусов (для угла)' },
            { type: 'formula', latex: r`\cos C = \frac{a^2 + b^2 - c^2}{2ab}` },
            { type: 'write', text: '3) сторона + 2 угла → синусов' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Один полезный вывод: знак косинуса говорит о виде угла. Если $a^2 + b^2 < c^2$, косинус отрицателен и угол тупой. Проверьте: какой треугольник со сторонами 4, 5 и 7?`,
          board: [
            { type: 'write', text: r`$a^2 + b^2 < c^2 \Rightarrow C$ — тупой`, color: RED },
            { type: 'write', text: r`$a^2 + b^2 = c^2 \Rightarrow C = 90^\circ$` },
            { type: 'write', text: r`$a^2 + b^2 > c^2 \Rightarrow C$ — острый` },
          ],
          check: {
            question: 'Какой треугольник со сторонами $4$, $5$ и $7$?',
            choices: ['Тупоугольный', 'Прямоугольный', 'Остроугольный'],
            answerIndex: 0,
            explanation: r`$4^2 + 5^2 = 41 < 49 = 7^2$, значит, косинус наибольшего угла отрицателен — угол тупой.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Найдите угол между векторами $\vec a = (1; 2)$ и $\vec b = (3; 1)$.
\end{example}
\begin{solution}
$\vec a \cdot \vec b = 1 \cdot 3 + 2 \cdot 1 = 5$, $|\vec a| = \sqrt{5}$, $|\vec b| = \sqrt{10}$.
\[ \cos\varphi = \frac{5}{\sqrt{5}\cdot\sqrt{10}} = \frac{5}{\sqrt{50}} = \frac{5}{5\sqrt{2}} = \frac{\sqrt{2}}{2}, \qquad \varphi = 45^\circ. \]
\end{solution}
\begin{example}
Стороны треугольника $5$, $7$, $8$. Найдите угол, лежащий против стороны $7$, и площадь треугольника.
\end{example}
\begin{solution}
$\cos\beta = \frac{5^2 + 8^2 - 7^2}{2 \cdot 5 \cdot 8} = \frac{40}{80} = \frac{1}{2}$, $\beta = 60^\circ$. $S = \frac{1}{2} \cdot 5 \cdot 8 \cdot \sin 60^\circ = 20 \cdot \frac{\sqrt{3}}{2} = 10\sqrt{3}$.
\end{solution}
\begin{example}
В треугольнике $ABC$ $\angle A = 45^\circ$, $\angle B = 60^\circ$, $BC = a = 6\sqrt{2}$. Найдите сторону $AC = b$ и $R$.
\end{example}
\begin{solution}
\[ b = \frac{a\sin B}{\sin A} = \frac{6\sqrt{2} \cdot \frac{\sqrt{3}}{2}}{\frac{\sqrt{2}}{2}} = 6\sqrt{3}, \qquad 2R = \frac{a}{\sin A} = \frac{6\sqrt{2}}{\frac{\sqrt{2}}{2}} = 12, \ R = 6. \]
\end{solution}
\begin{example}[уровень экзамена]
$|\vec a| = 3$, $|\vec b| = 5$, угол между ними $120^\circ$. Найдите $|\vec a + \vec b|$.
\end{example}
\begin{solution}
\[ |\vec a + \vec b|^2 = |\vec a|^2 + 2\,\vec a \cdot \vec b + |\vec b|^2 = 9 + 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) + 25 = 19, \qquad |\vec a + \vec b| = \sqrt{19}. \]
\end{solution}
\begin{example}[уровень экзамена]
Сторона правильного шестиугольника равна $6$. Найдите его площадь и наибольшую диагональ.
\end{example}
\begin{solution}
$S = \frac{3\sqrt{3}}{2} \cdot 36 = 54\sqrt{3}$. Наибольшая диагональ проходит через центр и равна $2R = 2a = 12$.
\end{solution}`,
      steps: [
        {
          say: r`Теперь лесенка примеров. Первый: угол между $\vec a = (1; 2)$ и $\vec b = (3; 1)$. Скалярное произведение по координатам — пять. Длины — корень из пяти и корень из десяти. Косинус — их отношение.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\vec a = (1; 2)$, $\vec b = (3; 1)$, $\ \varphi = \ ?$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\vec a \cdot \vec b = 1 \cdot 3 + 2 \cdot 1 = 5$` },
            { type: 'write', text: r`$|\vec a| = \sqrt{5}$, $\ |\vec b| = \sqrt{10}$` },
            { type: 'write', text: r`$\cos\varphi = \frac{5}{\sqrt{50}} = \frac{\sqrt{2}}{2}$` },
            { type: 'write', text: r`$\varphi = 45^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Второй пример: стороны 5, 7 и 8. Найдём угол против семи — выражаем косинус. В числителе $25 + 64 - 49 = 40$, в знаменателе 80. Косинус равен половине, значит, угол $60^\circ$. Площадь найдём по двум сторонам и синусу.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $a = 5$, $c = 8$, $b = 7$, $\ \beta = \ ?$`, color: BLUE },
            {
              type: 'write',
              text: r`$\cos\beta = \frac{25 + 64 - 49}{2 \cdot 5 \cdot 8} = \frac{40}{80} = \frac{1}{2}$`,
            },
            { type: 'write', text: r`$\beta = 60^\circ$`, color: GREEN },
            {
              type: 'write',
              text: r`$S = \frac{1}{2} \cdot 5 \cdot 8 \cdot \frac{\sqrt{3}}{2} = 10\sqrt{3}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Третий — теорема синусов. $\angle A = 45^\circ$, $\angle B = 60^\circ$, $a = 6\sqrt{2}$. Сторона $b$ лежит против угла $B$, а $a$ — против $A$; правильно подбираем пары. Из пропорции получаем $b = 6\sqrt{3}$.`,
          board: [
            {
              type: 'write',
              text: r`3) $\frac{b}{\sin 60^\circ} = \frac{6\sqrt{2}}{\sin 45^\circ}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$b = \frac{6\sqrt{2} \cdot \frac{\sqrt{3}}{2}}{\frac{\sqrt{2}}{2}} = 6\sqrt{3}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`Чему равен радиус $R$ описанной окружности этого треугольника?`,
            choices: ['$6$', '$12$', r`$6\sqrt{2}$`, '$3$'],
            answerIndex: 0,
            explanation: r`$2R = \frac{a}{\sin A} = \frac{6\sqrt{2}}{\frac{\sqrt{2}}{2}} = 12$, значит, $R = 6$.`,
          },
        },
        {
          say: r`Теперь уровень экзамена: $|\vec a| = 3$, $|\vec b| = 5$, угол между ними $120^\circ$. Чтобы найти длину суммы, возведём её в квадрат. Скалярное произведение $3 \cdot 5 \cdot \left(-\frac{1}{2}\right)$, то есть минус 7,5. В итоге — корень из девятнадцати.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $|\vec a| = 3$, $|\vec b| = 5$, $\varphi = 120^\circ$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$|\vec a + \vec b|^2 = |\vec a|^2 + 2\,\vec a \cdot \vec b + |\vec b|^2$`,
            },
            {
              type: 'write',
              text: r`$= 9 + 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) + 25 = 19$`,
            },
            { type: 'write', text: r`$|\vec a + \vec b| = \sqrt{19}$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Последний пример: правильный шестиугольник со стороной 6. Подставим в формулу площади: $\frac{3\sqrt{3}}{2} \cdot 36 = 54\sqrt{3}$. Наибольшая диагональ проходит через центр, она равна двум радиусам, то есть двум сторонам — 12.`,
          board: [
            { type: 'write', text: r`5) Шестиугольник, $a = 6$`, color: BLUE },
            {
              type: 'write',
              text: r`$S = \frac{3\sqrt{3}}{2} \cdot 36 = 54\sqrt{3}$`,
              color: GREEN,
            },
            { type: 'write', text: r`$d_{\max} = 2R = 2a = 12$`, color: GREEN },
          ],
          check: {
            question: r`$|\vec a| = 2$, $|\vec b| = 3$, угол между ними $60^\circ$. Чему равно $|\vec a - \vec b|$?`,
            choices: [r`$\sqrt{7}$`, r`$\sqrt{19}$`, '$1$', r`$\sqrt{13}$`],
            answerIndex: 0,
            explanation: r`$|\vec a - \vec b|^2 = 4 - 2 \cdot 2 \cdot 3 \cdot \frac{1}{2} + 9 = 7$, значит, $\sqrt{7}$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Ошибка 1]
Забыть знак $\cos 120^\circ$. При $a = 3$, $b = 5$, $C = 120^\circ$ запись $c^2 = 9 + 25 - 15 = 19$ неверна: $-2ab\cos C = -30 \cdot \left(-\frac{1}{2}\right) = +15$, значит, $c^2 = 49$.
\end{remark}
\begin{remark}[Ошибка 2]
Писать $|\vec a + \vec b| = |\vec a| + |\vec b|$. Это верно только для сонаправленных векторов; в общем случае $|\vec a + \vec b| \le |\vec a| + |\vec b|$ (неравенство треугольника).
\end{remark}
\begin{remark}[Ошибка 3]
Находить координаты вектора как «начало минус конец»: при $A(1; 2)$, $B(4; 6)$ имеем $\vec{AB} = (3; 4)$, а $(-3; -4)$ — это $\vec{BA}$.
\end{remark}
\begin{remark}[Ошибка 4]
Считать число диагоналей равным $n(n - 3)$: каждая диагональ посчитана дважды, поэтому нужно делить на $2$. У шестиугольника $\frac{6 \cdot 3}{2} = 9$ диагоналей.
\end{remark}`,
      steps: [
        {
          say: r`Теперь самые частые ошибки. Первая — знак. Косинус $120^\circ$ отрицателен, поэтому минус в формуле превращается в плюс. Кто-то пишет $c^2 = 9 + 25 - 15 = 19$ — это неверно, правильно 49. Проверьте и по смыслу: сторона против тупого угла должна быть самой длинной.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$c^2 = 9 + 25 - 15 = 19$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$-2ab\cos 120^\circ = -30 \cdot \left(-\frac{1}{2}\right) = +15$`,
            },
            { type: 'write', text: r`$c^2 = 9 + 25 + 15 = 49$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Вторая ошибка: считать длину суммы суммой длин. Тогда в прошлом примере вышло бы 8, а на самом деле корень из девятнадцати, примерно 4,4. Третья — вычитать координаты наоборот: конец минус начало, а не наоборот.`,
          board: [
            { type: 'write', text: r`$|\vec a + \vec b| = |\vec a| + |\vec b|$ ✗`, color: RED },
            { type: 'write', text: r`$|\vec a + \vec b| \le |\vec a| + |\vec b|$ ✓`, color: GREEN },
            { type: 'write', text: r`$\vec{AB}$: конец $-$ начало, $\ \vec{BA} = -\vec{AB}$` },
          ],
        },
        {
          say: r`Четвёртая ошибка — в многоугольниках: забыть разделить число диагоналей на два. Из каждой вершины выходит $n - 3$ диагонали, но каждая диагональ посчитана в двух вершинах. Ну-ка, проверьте: сколько диагоналей у шестиугольника?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n(n - 3)$ ✗ $\quad \frac{n(n - 3)}{2}$ ✓`, color: RED },
            { type: 'polygon', points: ngon(6), labels: ['A', 'B', 'C', 'D', 'E', 'F'] },
            { type: 'line', from: ngon(6)[0]!, to: ngon(6)[2]!, color: BLUE },
            { type: 'line', from: ngon(6)[0]!, to: ngon(6)[3]!, color: BLUE },
            { type: 'line', from: ngon(6)[0]!, to: ngon(6)[4]!, color: BLUE },
          ],
          check: {
            question: 'Сколько диагоналей у правильного шестиугольника?',
            choices: ['$9$', '$18$', '$6$', '$12$'],
            answerIndex: 0,
            explanation: r`$\frac{6 \cdot (6 - 3)}{2} = \frac{18}{2} = 9$: из каждой вершины по $3$, но каждая посчитана дважды.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\vec{AB} = (x_2 - x_1;\ y_2 - y_1)$; действия — по координатам; $\vec a \cdot \vec b = a_1 b_1 + a_2 b_2 = |\vec a|\,|\vec b|\cos\varphi$.
\item Теорема косинусов: $c^2 = a^2 + b^2 - 2ab\cos C$; теорема синусов: $\frac{a}{\sin A} = 2R$; площадь $S = \frac{1}{2} ab\sin C$.
\item Правильный $n$-угольник: внутренний угол $\frac{180^\circ(n - 2)}{n}$, $a = 2R\sin\frac{180^\circ}{n}$, у шестиугольника $a = R$.
\end{itemize}
\textbf{Дальше:} тригонометрические функции (синус и косинус любого угла), векторы в пространстве.`,
      steps: [
        {
          say: r`Подведём итоги. Координаты вектора — «конец минус начало», действия — по координатам. Скалярное произведение помогает находить углы, и из него следует теорема косинусов. А теорема синусов связывает стороны с противолежащими углами.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Итоги', color: BLUE },
            {
              type: 'write',
              text: r`$\vec a \cdot \vec b = a_1 b_1 + a_2 b_2 = |\vec a|\,|\vec b|\cos\varphi$`,
            },
            { type: 'write', text: r`$c^2 = a^2 + b^2 - 2ab\cos C$` },
            { type: 'write', text: r`$\frac{a}{\sin A} = 2R$, $\ S = \frac{1}{2}ab\sin C$` },
            { type: 'write', text: r`$a_n = 2R\sin\frac{180^\circ}{n}$`, color: GRAY },
          ],
        },
        {
          say: r`Теперь вы умеете «решать» любой треугольник: выбирайте теорему по тому, что дано, и следите за знаками. В следующем классе углы станут даже больше $180^\circ$ — мы изучим тригонометрические функции. Удачи с домашним заданием!`,
          board: [
            { type: 'write', text: 'Данные → теорема → знак!', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Дальше: тригонометрические функции' },
          ],
        },
      ],
    },
  ],
};
