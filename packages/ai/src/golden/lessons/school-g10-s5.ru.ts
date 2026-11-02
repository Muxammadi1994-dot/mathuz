import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
/** Изображение точки пространства на доске (кабинетная проекция): Ox — на нас, влево-вниз, с сокращением. */
const pr = (x: number, y: number, z: number): P => [-1 + y - 0.5 * x, -2 + z - 0.5 * x];
const ln = (a: P, b: P, color?: string) => ({ type: 'line' as const, from: a, to: b, color });
const pt = (at: P, label: string) => ({ type: 'point' as const, at, label });

/** Трёхмерная система координат в перспективе. */
const axes3d = (len = 6) => [
  ln(pr(-2, 0, 0), pr(0, 0, 0), GRAY),
  ln(pr(0, -2, 0), pr(0, 0, 0), GRAY),
  ln(pr(0, 0, -2), pr(0, 0, 0), GRAY),
  ln(pr(0, 0, 0), pr(len, 0, 0)),
  ln(pr(0, 0, 0), pr(0, len, 0)),
  ln(pr(0, 0, 0), pr(0, 0, len)),
  pt(pr(len, 0, 0), 'x'),
  pt(pr(0, len, 0), 'y'),
  pt(pr(0, 0, len), 'z'),
  pt(pr(0, 0, 0), 'O'),
];

/** Параллелепипед a×b×c (одна вершина в O) — чтобы показать координаты точки. */
const box = (a: number, b: number, c: number) => {
  const v = (x: number, y: number, z: number) => pr(x * a, y * b, z * c);
  const e: [number, number, number, number, number, number][] = [
    [1, 0, 0, 1, 1, 0],
    [0, 1, 0, 1, 1, 0],
    [1, 0, 0, 1, 0, 1],
    [0, 1, 0, 0, 1, 1],
    [0, 0, 1, 1, 0, 1],
    [0, 0, 1, 0, 1, 1],
    [1, 1, 0, 1, 1, 1],
    [1, 0, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 1],
  ];
  return e.map(([x1, y1, z1, x2, y2, z2]) => ln(v(x1, y1, z1), v(x2, y2, z2), GRAY));
};

/** Куб ABCDA₁B₁C₁D₁ (ребро 1, на чертеже 4 единицы): A — начало координат, AB — Ox, AD — Oy, AA₁ — Oz. */
const C: Record<string, [number, number, number]> = {
  A: [0, 0, 0],
  B: [1, 0, 0],
  C: [1, 1, 0],
  D: [0, 1, 0],
  A1: [0, 0, 1],
  B1: [1, 0, 1],
  C1: [1, 1, 1],
  D1: [0, 1, 1],
};
const cv = (k: string): P => {
  const [x, y, z] = C[k]!;
  return pr(4 * x, 4 * y, 4 * z);
};
const ce = (a: string, b: string, color?: string) => ln(cv(a), cv(b), color);
const NAMES: Record<string, string> = {
  A: 'A',
  B: 'B',
  C: 'C',
  D: 'D',
  A1: 'A₁',
  B1: 'B₁',
  C1: 'C₁',
  D1: 'D₁',
};
/** Рёбра у вершины A (на осях) — сзади, серые. */
const cube = () => [
  ln(cv('B'), pr(6, 0, 0), GRAY),
  ln(cv('D'), pr(0, 6, 0), GRAY),
  ln(cv('A1'), pr(0, 0, 6), GRAY),
  pt(pr(6, 0, 0), 'x'),
  pt(pr(0, 6, 0), 'y'),
  pt(pr(0, 0, 6), 'z'),
  ...[
    ['B', 'C'],
    ['C', 'D'],
    ['B', 'B1'],
    ['C', 'C1'],
    ['D', 'D1'],
    ['A1', 'B1'],
    ['B1', 'C1'],
    ['C1', 'D1'],
    ['D1', 'A1'],
  ].map(([a, b]) => ce(a!, b!)),
  ...[
    ['A', 'B'],
    ['A', 'D'],
    ['A', 'A1'],
  ].map(([a, b]) => ce(a!, b!, GRAY)),
  ...Object.keys(C).map((k) => pt(cv(k), NAMES[k]!)),
];

/** 10 класс. Координаты и векторы в пространстве — золотой урок. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s5',
  locale: 'ru',
  grade: 10,
  plan: {
    title: 'Координаты и векторы в пространстве',
    objectives: [
      'Изображает прямоугольную систему координат в пространстве и определяет координаты точки',
      'Находит координаты вектора, его длину, расстояние между двумя точками и середину отрезка',
      'Находит угол между векторами с помощью скалярного произведения и проверяет перпендикулярность',
      'Находит по уравнению плоскости вектор нормали и расстояние от точки до плоскости',
      'Решает координатным методом задачи на углы и расстояния в кубе',
    ],
    prerequisites: [
      'Векторы и координаты на плоскости (9 класс)',
      'Теорема Пифагора',
      'Перпендикулярность в пространстве, элементы куба',
      'Скалярное произведение (на плоскости)',
    ],
    durationMin: 45,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'С плоскости в пространство',
        goal: 'Вспомнить координатные формулы на плоскости',
        keyPoints: [
          'На плоскости точка задаётся двумя координатами',
          '|AB| = √((x₂−x₁)² + (y₂−y₁)²)',
          'Координаты вектора: конец минус начало',
        ],
        exampleIdeas: ['A(1; 1), B(4; 5) → |AB| = 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Задача, которая решается без хитростей',
        goal: 'Угол между скрещивающимися диагоналями куба — показать, зачем нужны координаты',
        keyPoints: [
          'AB₁ и BC₁ — скрещивающиеся прямые',
          'Синтетическое решение требует хитрости с параллельным переносом',
          'Координатный метод — только вычисления',
        ],
        exampleIdeas: ['Угол между AB₁ и BC₁ в кубе'],
      },
      {
        id: 'system',
        kind: 'define',
        title: 'Система координат в пространстве',
        goal: 'Три оси, координатные плоскости, координаты точки',
        keyPoints: [
          'Ox, Oy, Oz — три взаимно перпендикулярные оси',
          'A(x; y; z): «путь» от точки до координатных плоскостей',
          'В плоскости Oxy z = 0, на оси Oz x = y = 0',
        ],
        exampleIdeas: ['A(2; 4; 3) — вершина параллелепипеда'],
      },
      {
        id: 'formulas',
        kind: 'theorem',
        title: 'Вектор, расстояние, середина отрезка',
        goal: 'Вывести основные координатные формулы в пространстве',
        keyPoints: [
          'Вектор AB = (x₂−x₁; y₂−y₁; z₂−z₁)',
          '|OA|² = x² + y² + z² — Пифагор дважды',
          'Середина отрезка — среднее арифметическое координат',
        ],
        exampleIdeas: ['A(2; 3; 6) → |OA| = 7'],
      },
      {
        id: 'dot',
        kind: 'theorem',
        title: 'Скалярное произведение и угол',
        goal: 'Формула скалярного произведения, косинус угла, условие перпендикулярности',
        keyPoints: [
          'a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b|cos φ',
          'cos φ = a·b / (|a||b|)',
          'a ⊥ b ⇔ a·b = 0',
        ],
        exampleIdeas: ['(1; 2; 3) и (4; −5; 2) — перпендикулярны'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Координатный метод и уравнение плоскости',
        goal: 'Расположить куб в системе координат, вектор нормали, расстояние от точки до плоскости',
        keyPoints: [
          'Систему помещают в удобную вершину',
          'ax + by + cz + d = 0 — вектор нормали (a; b; c)',
          'd = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)',
        ],
        exampleIdeas: ['3x − y + 4z − 5 = 0 → n(3; −1; 4)'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Примеры: от простого к экзаменационному',
        goal: 'Расстояние → перпендикулярность → тупой угол → угол в кубе → расстояние в кубе',
        keyPoints: [
          'Расстояние и середина отрезка',
          'Параметр из условия перпендикулярности',
          'Отрицательный косинус — тупой угол',
          'Угол между скрещивающимися прямыми в кубе',
          'Расстояние от точки до плоскости в кубе',
        ],
        exampleIdeas: [
          'A(1; 2; −1), B(3; −2; 3) → |AB| = 6, M(2; 0; 1)',
          'a(2; m; −1) ⊥ b(3; 1; 4) → m = −2',
          'a(1; 0; 1), b(−1; 1; 0) → 120°',
          'В кубе AB₁ и BC₁ → 60°',
          'В кубе с ребром 2 d(A; (A₁BD)) = 2√3/3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Типичные ошибки',
        goal: 'Разобрать частые ошибки',
        keyPoints: [
          'Находить вектор как «начало минус конец»',
          'Забывать координату z',
          'Брать тупой угол по отрицательному косинусу для угла между прямыми',
        ],
        exampleIdeas: ['cos φ = −1/2: между векторами 120°, между прямыми 60°'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Итоги',
        goal: 'Собрать главные формулы',
        keyPoints: [
          'В пространстве точка задаётся тремя координатами, координаты вектора находятся вычитанием координат начала из координат конца, а длина равна корню из суммы трёх квадратов.',
          'Скалярное произведение равно a₁b₁ + a₂b₂ + a₃b₃: если оно равно нулю, векторы перпендикулярны, иначе угол даёт cos φ = a·b / (|a||b|).',
          'В координатном методе фигуру располагают удобно и сводят стереометрическую задачу к вычислениям: нормаль плоскости ax + by + cz + d = 0 — это (a; b; c), расстояние от точки до плоскости — |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²).',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`В 9 классе мы работали с координатами и векторами на плоскости. Если $A(x_1;y_1)$, $B(x_2;y_2)$, то:
\[\overrightarrow{AB}=(x_2-x_1;\ y_2-y_1),\qquad |AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.\]
\begin{remark}
Координаты вектора всегда находятся вычитанием \textbf{координат начала из координат конца}. А формула расстояния — это сама теорема Пифагора.
\end{remark}
Сегодня мы перенесём те же идеи в пространство — в трёхмерный мир.`,
      steps: [
        {
          say: r`Здравствуйте! Сегодня мы добавим в стереометрию новое, очень мощное оружие — координаты. Сначала вспомним плоскость: точка задаётся двумя числами, а координаты вектора находятся вычитанием начала из конца. Формула расстояния — это теорема Пифагора.`,
          board: [
            { type: 'write', text: 'На плоскости (9 класс):', color: BLUE },
            { type: 'write', text: r`$A(x_1;y_1)$, $B(x_2;y_2)$` },
            { type: 'write', text: r`$\overrightarrow{AB}=(x_2-x_1;\ y_2-y_1)$` },
            { type: 'formula', latex: r`|AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Разомнёмся одним быстрым упражнением. Найдите расстояние между точками $A(1;1)$ и $B(4;5)$. Разности равны 3 и 4 — знакомый треугольник, не правда ли?`,
          board: [
            { type: 'write', text: r`$A(1;1)$, $B(4;5)$: $\overrightarrow{AB}=(3;4)$` },
            { type: 'write', text: r`$|AB|=\sqrt{9+16}=\ ?$`, color: RED },
          ],
          check: {
            question: r`Чему равно расстояние между точками $A(1;1)$ и $B(4;5)$?`,
            choices: ['$5$', '$7$', r`$\sqrt{7}$`, '$25$'],
            answerIndex: 0,
            explanation: r`$\sqrt{3^2+4^2}=\sqrt{25}=5$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
В кубе $ABCDA_1B_1C_1D_1$ найдите угол между диагоналями граней $AB_1$ и $BC_1$.
\end{example}
\begin{remark}
$AB_1$ и $BC_1$ — скрещивающиеся прямые. В синтетическом решении нужно параллельно перенести $BC_1$ в $AD_1$ и увидеть равносторонний треугольник $AB_1D_1$. А координатный метод даёт ответ без всяких хитростей, одними вычислениями — это мы увидим на уроке.
\end{remark}`,
      steps: [
        {
          say: r`А теперь задача. В кубе две диагонали граней: $AB_1$ и $BC_1$. Они скрещиваются — не пересекаются и не лежат в одной плоскости. Чему равен угол между ними? По рисунку угадать трудно, правда?`,
          board: [{ type: 'newPage' }, ...cube(), ce('A', 'B1', RED), ce('B', 'C1', BLUE)],
        },
        {
          say: r`Синтетический путь есть, но он требует хитрости: нужно параллельно перенести $BC_1$ в $AD_1$. Такую хитрость не всегда удаётся найти. Сегодня мы изучим способ, который превращает эту задачу в простое вычисление, — координатный метод.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$AB_1$ и $BC_1$ — скрещивающиеся`, color: BLUE },
            { type: 'write', text: 'Синтетически: хитрость с параллельным переносом' },
            { type: 'write', text: 'Координаты: только вычисления!', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. system (define) */
    {
      materialLatex: r`\begin{definition}
Три взаимно перпендикулярные оси, пересекающиеся в общей точке $O$, — ось $Ox$ (ось абсцисс), $Oy$ (ось ординат) и $Oz$ (ось аппликат) — называются \textbf{прямоугольной системой координат}. $Oxy$, $Oyz$, $Oxz$ — \textbf{координатные плоскости}.
\end{definition}
\begin{definition}
Проведём через точку $A$ плоскости, параллельные плоскостям $Oyz$, $Oxz$, $Oxy$; они пересекут оси в точках, соответствующих числам $x$, $y$, $z$. $(x;y;z)$ — \textbf{координаты} точки $A$: $A(x;y;z)$.
\end{definition}
\begin{property}
\begin{itemize}
\item У точек плоскости $Oxy$ $z=0$, плоскости $Oxz$ — $y=0$, плоскости $Oyz$ — $x=0$.
\item Точки оси $Ox$ имеют вид $(x;0;0)$, оси $Oy$ — $(0;y;0)$, оси $Oz$ — $(0;0;z)$.
\end{itemize}
\end{property}
\begin{remark}
На чертеже оси $Oy$ и $Oz$ рисуют, как обычно, горизонтально и вертикально, а ось $Ox$ — «на нас», наклонно и с сокращением (перспектива).
\end{remark}`,
      steps: [
        {
          say: r`Чтобы задать точку в пространстве, нужны три числа: где вы стоите в комнате, определяют расстояния до двух стен и высота над полом. Поэтому берём три взаимно перпендикулярные оси: $Ox$, $Oy$ и $Oz$. Посмотрите, ось $Ox$ рисуется наклонно, на нас, — это перспектива.`,
          board: [{ type: 'newPage' }, ...axes3d(6)],
        },
        {
          say: r`Теперь построим точку $A(2;4;3)$. Из $O$ проходим 2 вдоль оси $x$, затем 4 параллельно $y$ — пришли в точку $A'$ плоскости $Oxy$. Потом на 3 единицы вверх. По сути $A$ — вершина параллелепипеда с рёбрами 2, 4, 3.`,
          board: [
            { type: 'newPage' },
            ...axes3d(6),
            ...box(2, 4, 3),
            ln(pr(2, 4, 0), pr(2, 4, 3), RED),
            pt(pr(2, 4, 0), "A'"),
            pt(pr(2, 4, 3), 'A(2; 4; 3)'),
            pt(pr(2, 0, 0), '2'),
            pt(pr(0, 4, 0), '4'),
            pt(pr(0, 0, 3), '3'),
          ],
        },
        {
          say: r`Важные свойства: у точек плоскости $Oxy$ аппликата равна нулю, а у точек оси $Oz$ равны нулю и $x$, и $y$. Например, $A'$ — проекция $A$ на $Oxy$ — это $(2;4;0)$. Проверьте себя: какая точка лежит на оси $Oy$?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$Oxy$: $z=0$, $\ Oxz$: $y=0$, $\ Oyz$: $x=0$`, color: BLUE },
            { type: 'write', text: r`$Ox$: $(x;0;0)$, $\ Oy$: $(0;y;0)$, $\ Oz$: $(0;0;z)$` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$A(2;4;3) \to A'(2;4;0)$`, color: GREEN },
          ],
          check: {
            question: r`Какая точка лежит на оси $Oy$?`,
            choices: ['$(0;-3;0)$', '$(-3;0;0)$', '$(0;0;-3)$', '$(3;-3;0)$'],
            answerIndex: 0,
            explanation: r`У точки оси $Oy$ $x=0$ и $z=0$. А $(3;-3;0)$ лежит в плоскости $Oxy$, но не на оси.`,
          },
        },
      ],
    },
    /* 4. formulas (theorem) */
    {
      materialLatex: r`\begin{theorem}
Если $A(x_1;y_1;z_1)$, $B(x_2;y_2;z_2)$, то
\[\overrightarrow{AB}=(x_2-x_1;\ y_2-y_1;\ z_2-z_1),\qquad |AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2},\]
середина отрезка $AB$ — $M\left(\frac{x_1+x_2}{2};\ \frac{y_1+y_2}{2};\ \frac{z_1+z_2}{2}\right)$.
\end{theorem}
\begin{proof}
Сначала найдём $|OA|$, $A(x;y;z)$. $A'(x;y;0)$ — проекция $A$ на $Oxy$. По формуле на плоскости $OA'^2=x^2+y^2$. $AA' \perp (Oxy)$, значит, $AA' \perp OA'$, и $\triangle OA'A$ прямоугольный:
\[OA^2=OA'^2+A'A^2=x^2+y^2+z^2.\]
$|AB|$ — длина вектора $\overrightarrow{AB}$, его координаты — разности, поэтому формула такая же.
\end{proof}
\begin{property}
Векторы складываются и умножаются на число покоординатно: $\vec a+\vec b=(a_1+b_1;a_2+b_2;a_3+b_3)$, $k\vec a=(ka_1;ka_2;ka_3)$; $|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}$.
\end{property}`,
      steps: [
        {
          say: r`Формулы такие же, как на плоскости, только добавляется третья координата. Вектор: из конца вычитаем начало, теперь три разности. Середина отрезка — среднее арифметическое каждой координаты.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$A(x_1;y_1;z_1)$, $B(x_2;y_2;z_2)$`, color: BLUE },
            { type: 'formula', latex: r`\overrightarrow{AB}=(x_2-x_1;\ y_2-y_1;\ z_2-z_1)` },
            {
              type: 'formula',
              latex: r`M\left(\frac{x_1+x_2}{2};\ \frac{y_1+y_2}{2};\ \frac{z_1+z_2}{2}\right)`,
            },
          ],
        },
        {
          say: r`Докажем формулу длины — Пифагор дважды. $A'$ — «тень» точки $A$ на полу. Для $OA'$ на полу работает формула плоскости: $x^2+y^2$. $AA'$ вертикален, значит, перпендикулярен $OA'$, и треугольник $OA'A$ прямоугольный. Снова Пифагор — и добавляется $z^2$.`,
          board: [
            { type: 'newPage' },
            ...axes3d(6),
            ...box(2, 4, 3),
            ln(pr(0, 0, 0), pr(2, 4, 0), BLUE),
            ln(pr(2, 4, 0), pr(2, 4, 3), GREEN),
            ln(pr(0, 0, 0), pr(2, 4, 3), RED),
            { type: 'angle', vertex: pr(2, 4, 0), a: pr(0, 0, 0), b: pr(2, 4, 3) },
            pt(pr(2, 4, 0), "A'"),
            pt(pr(2, 4, 3), 'A'),
          ],
        },
        {
          say: r`Итог: $OA^2 = x^2+y^2+z^2$. Расстояние между двумя точками — длина вектора $\overrightarrow{AB}$, то есть корень из суммы квадратов трёх разностей. Попробуйте: на каком расстоянии от начала координат находится точка $A(2;3;6)$?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$OA'^2=x^2+y^2$ (на плоскости)` },
            { type: 'write', text: r`$OA^2=OA'^2+A'A^2=x^2+y^2+z^2$` },
            {
              type: 'formula',
              latex: r`|AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}`,
            },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Чему равно расстояние от точки $A(2;3;6)$ до начала координат?`,
            choices: ['$7$', '$11$', r`$\sqrt{13}$`, '$49$'],
            answerIndex: 0,
            explanation: r`$|OA|=\sqrt{4+9+36}=\sqrt{49}=7$.`,
          },
        },
      ],
    },
    /* 5. dot product (theorem) */
    {
      materialLatex: r`\begin{definition}
\textbf{Скалярным произведением} векторов $\vec a$ и $\vec b$ называется $\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\varphi$, где $\varphi$ — угол между ними ($0^\circ\le\varphi\le180^\circ$).
\end{definition}
\begin{theorem}
Если $\vec a(a_1;a_2;a_3)$, $\vec b(b_1;b_2;b_3)$, то
\[\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3,\qquad \cos\varphi=\frac{a_1b_1+a_2b_2+a_3b_3}{\sqrt{a_1^2+a_2^2+a_3^2}\cdot\sqrt{b_1^2+b_2^2+b_3^2}}.\]
\end{theorem}
\begin{proof}
В $\triangle OAB$ $\overrightarrow{OA}=\vec a$, $\overrightarrow{OB}=\vec b$, $\overrightarrow{AB}=\vec b-\vec a$. Теорема косинусов: $|\vec b-\vec a|^2=|\vec a|^2+|\vec b|^2-2|\vec a||\vec b|\cos\varphi$. Записав левую часть в координатах, получаем $\sum(b_i-a_i)^2=\sum a_i^2+\sum b_i^2-2\sum a_ib_i$; сравнивая, находим $|\vec a||\vec b|\cos\varphi=a_1b_1+a_2b_2+a_3b_3$.
\end{proof}
\begin{corollary}
Для ненулевых векторов $\vec a\perp\vec b \iff a_1b_1+a_2b_2+a_3b_3=0$. Знак определяет вид угла: $\vec a\cdot\vec b>0$ — острый, $\vec a\cdot\vec b<0$ — тупой угол.
\end{corollary}`,
      steps: [
        {
          say: r`Теперь главное оружие — скалярное произведение. По определению это произведение длин на косинус угла. А в координатах — совсем просто: сумма произведений соответствующих координат. Доказательство — теорема косинусов и раскрытие скобок, оно полностью записано в материале.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\varphi` },
            { type: 'formula', latex: r`\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Приравняв их, получаем косинус угла. Три важных вывода: если произведение равно нулю — векторы перпендикулярны, если положительно — угол острый, если отрицательно — тупой. Никогда не теряйте знак!`,
          board: [
            {
              type: 'formula',
              latex: r`\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a|\cdot|\vec b|}`,
            },
            { type: 'write', text: r`$\vec a\cdot\vec b=0 \iff \vec a\perp\vec b$`, color: RED },
            { type: 'write', text: r`$\vec a\cdot\vec b>0$ — острый, $\ <0$ — тупой`, color: BLUE },
          ],
        },
        {
          say: r`Проверим: $\vec a(1;2;3)$ и $\vec b(4;-5;2)$. Сложите произведения: $4$, потом $-10$, потом $6$. Как по результату расположены эти векторы?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\vec a(1;2;3)$, $\ \vec b(4;-5;2)$` },
            {
              type: 'write',
              text: r`$\vec a\cdot\vec b=1\cdot4+2\cdot(-5)+3\cdot2=\ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`Каков угол между векторами $\vec a(1;2;3)$ и $\vec b(4;-5;2)$?`,
            choices: [r`$90^\circ$`, 'Острый, но не прямой', 'Тупой', r`$0^\circ$`],
            answerIndex: 0,
            explanation: r`$4-10+6=0$, значит, $\vec a\perp\vec b$.`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[координатный метод]
\begin{enumerate}
\item Располагаем фигуру удобно: начало координат — в вершине прямого угла фигуры, оси — вдоль перпендикулярных рёбер.
\item Записываем координаты нужных точек.
\item Угол вычисляем через скалярное произведение, расстояние — по формуле длины или расстояния до плоскости.
\end{enumerate}
\end{rule}
\begin{theorem}
$ax+by+cz+d=0$ ($a^2+b^2+c^2\ne0$) — уравнение плоскости; $\vec n(a;b;c)$ — перпендикулярный ей вектор (\textbf{вектор нормали}). Расстояние от точки $M(x_0;y_0;z_0)$ до этой плоскости
\[\rho=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}.\]
\end{theorem}
\begin{remark}
Угол между прямыми бывает от $0^\circ$ до $90^\circ$, поэтому при вычислении через направляющие векторы берут $\cos\varphi=\frac{|\vec a\cdot\vec b|}{|\vec a||\vec b|}$.
\end{remark}`,
      steps: [
        {
          say: r`Теперь план координатного метода. Расположим куб так, чтобы вершина $A$ была в начале координат, а рёбра $AB$, $AD$, $AA_1$ лежали на осях. Если ребро равно 1, координаты всех вершин состоят только из нулей и единиц.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            { type: 'write', text: r`$A(0;0;0)$, $B(1;0;0)$, $D(0;1;0)$, $A_1(0;0;1)$` },
          ],
        },
        {
          say: r`Запишем план: расположение, координаты, вычисление. И ещё одна формула: $ax+by+cz+d=0$ — уравнение плоскости, коэффициенты при $x$, $y$, $z$ дают вектор нормали. Расстояние от точки до плоскости — подставляем точку в уравнение и делим модуль на длину нормали.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) удобное расположение', color: BLUE },
            { type: 'write', text: '2) координаты точек' },
            { type: 'write', text: '3) скалярное произведение / формула расстояния' },
            { type: 'write', text: r`$ax+by+cz+d=0 \Rightarrow \vec n(a;b;c)$`, color: RED },
            {
              type: 'formula',
              latex: r`\rho=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Запомните: угол между прямыми никогда не больше $90^\circ$, поэтому там косинус берём по модулю. Маленький вопрос: какой вектор является вектором нормали плоскости $3x-y+4z-5=0$?`,
          board: [
            {
              type: 'write',
              text: r`Прямые: $\cos\varphi=\frac{|\vec a\cdot\vec b|}{|\vec a||\vec b|}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Какой вектор — вектор нормали плоскости $3x-y+4z-5=0$?`,
            choices: ['$(3;-1;4)$', '$(3;1;4)$', '$(3;-1;-5)$', '$(-1;4;-5)$'],
            answerIndex: 0,
            explanation: r`Вектор нормали — коэффициенты при $x$, $y$, $z$: $(3;-1;4)$. Свободный член $-5$ в нормаль не входит.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$A(1;2;-1)$, $B(3;-2;3)$. Найдите $|AB|$ и середину отрезка $AB$.
\end{example}
\begin{solution}
$\overrightarrow{AB}=(2;-4;4)$, $|AB|=\sqrt{4+16+16}=6$. Середина $M\left(\frac{1+3}{2};\frac{2-2}{2};\frac{-1+3}{2}\right)=M(2;0;1)$.
\end{solution}
\begin{example}
При каком значении $m$ векторы $\vec a(2;m;-1)$ и $\vec b(3;1;4)$ перпендикулярны?
\end{example}
\begin{solution}
$\vec a\cdot\vec b=6+m-4=m+2=0$, $m=-2$.
\end{solution}
\begin{example}
Найдите угол между $\vec a(1;0;1)$ и $\vec b(-1;1;0)$.
\end{example}
\begin{solution}
$\vec a\cdot\vec b=-1$, $|\vec a|=|\vec b|=\sqrt2$, $\cos\varphi=\frac{-1}{2}$, $\varphi=120^\circ$.
\end{solution}
\begin{example}
В кубе $ABCDA_1B_1C_1D_1$ найдите угол между прямыми $AB_1$ и $BC_1$.
\end{example}
\begin{solution}
Ребро $1$, $A(0;0;0)$, $B(1;0;0)$, $D(0;1;0)$, $A_1(0;0;1)$. Тогда $B_1(1;0;1)$, $C_1(1;1;1)$. $\overrightarrow{AB_1}=(1;0;1)$, $\overrightarrow{BC_1}=(0;1;1)$, скалярное произведение $1$, длины $\sqrt2$: $\cos\varphi=\frac{1}{2}$, $\varphi=60^\circ$.
\end{solution}
\begin{example}[уровень экзамена]
В кубе с ребром $2$ найдите расстояние от вершины $A$ до плоскости $A_1BD$.
\end{example}
\begin{solution}
$A(0;0;0)$, $B(2;0;0)$, $D(0;2;0)$, $A_1(0;0;2)$. Все три точки лежат в плоскости $x+y+z-2=0$ (проверьте). $\rho=\frac{|0+0+0-2|}{\sqrt{1+1+1}}=\frac{2}{\sqrt3}=\frac{2\sqrt3}{3}$.

\textbf{Ответ:} $\frac{2\sqrt3}{3}$.
\end{solution}`,
      steps: [
        {
          say: r`Первый пример — разминка. $A(1;2;-1)$, $B(3;-2;3)$. Вектор: из конца вычитаем начало — $2$, $-4$, $4$. Длина: сумма квадратов 36, корень — 6. Середина — среднее арифметическое координат: $(2;0;1)$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $A(1;2;-1)$, $B(3;-2;3)$`, color: BLUE },
            { type: 'write', text: r`$\overrightarrow{AB}=(3-1;\ -2-2;\ 3+1)=(2;-4;4)$` },
            { type: 'write', text: r`$|AB|=\sqrt{4+16+16}=\sqrt{36}=6$`, color: GREEN },
            {
              type: 'write',
              text: r`$M\left(\frac{1+3}{2};\frac{2-2}{2};\frac{-1+3}{2}\right)=M(2;0;1)$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Второй: каким должно быть $m$, чтобы $\vec a(2;m;-1)$ и $\vec b(3;1;4)$ были перпендикулярны? Перпендикулярны — значит, скалярное произведение равно нулю. $6+m-4=0$, отсюда $m=-2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $\vec a(2;m;-1)\perp\vec b(3;1;4)$`, color: BLUE },
            { type: 'write', text: r`$2\cdot3+m\cdot1+(-1)\cdot4=0$` },
            { type: 'write', text: r`$m+2=0$` },
            { type: 'write', text: r`$m=-2$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Третий: $\vec a(1;0;1)$, $\vec b(-1;1;0)$. Скалярное произведение равно минус единице — отрицательное! Длины — корень из двух. Косинус равен минус одной второй, значит, угол тупой: $120^\circ$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\vec a(1;0;1)$, $\ \vec b(-1;1;0)$`, color: BLUE },
            { type: 'write', text: r`$\vec a\cdot\vec b=-1+0+0=-1$` },
            { type: 'write', text: r`$|\vec a|=|\vec b|=\sqrt2$` },
            { type: 'write', text: r`$\cos\varphi=\frac{-1}{\sqrt2\cdot\sqrt2}=-\frac12$` },
            { type: 'write', text: r`$\varphi=120^\circ$`, color: GREEN },
          ],
          check: {
            question: r`Чему равен угол между векторами $\vec a(1;1;0)$ и $\vec b(0;1;1)$?`,
            choices: [r`$60^\circ$`, r`$45^\circ$`, r`$120^\circ$`, r`$90^\circ$`],
            answerIndex: 0,
            explanation: r`$\vec a\cdot\vec b=1$, $|\vec a|=|\vec b|=\sqrt2$, $\cos\varphi=\frac12$, $\varphi=60^\circ$.`,
          },
        },
        {
          say: r`Теперь задача про куб из начала урока. Ребро 1, $A$ — начало координат. Записываем вершины: $B_1(1;0;1)$, $C_1(1;1;1)$. Векторы: $\overrightarrow{AB_1}=(1;0;1)$ и $\overrightarrow{BC_1}=(0;1;1)$. Никаких хитростей не нужно!`,
          board: [
            { type: 'newPage' },
            ...cube(),
            ce('A', 'B1', RED),
            ce('B', 'C1', BLUE),
            {
              type: 'write',
              text: r`$\overrightarrow{AB_1}=(1;0;1)$, $\ \overrightarrow{BC_1}=(0;1;1)$`,
            },
          ],
        },
        {
          say: r`Считаем: скалярное произведение 1, обе длины — корень из двух. Косинус равен одной второй, угол $60^\circ$. Видите, задача про скрещивающиеся прямые решилась в три строчки.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $\overrightarrow{AB_1}\cdot\overrightarrow{BC_1}=0+0+1=1$`,
              color: BLUE,
            },
            { type: 'write', text: r`$|\overrightarrow{AB_1}|=|\overrightarrow{BC_1}|=\sqrt2$` },
            { type: 'write', text: r`$\cos\varphi=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12$` },
            { type: 'write', text: r`Ответ: $\varphi=60^\circ$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Уровень экзамена: в кубе с ребром 2 найти расстояние от $A$ до плоскости $A_1BD$. Вершины: $B(2;0;0)$, $D(0;2;0)$, $A_1(0;0;2)$. У каждой сумма координат равна 2 — значит, уравнение плоскости $x+y+z-2=0$.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            ce('A1', 'B', RED),
            ce('B', 'D', RED),
            ce('D', 'A1', RED),
            { type: 'write', text: r`$B(2;0;0)$, $D(0;2;0)$, $A_1(0;0;2)$` },
            { type: 'write', text: r`$(A_1BD)$: $x+y+z-2=0$`, color: BLUE },
          ],
        },
        {
          say: r`Подставляем в формулу: для $A(0;0;0)$ под модулем $-2$, то есть 2. Длина нормали $(1;1;1)$ — корень из трёх. Ответ: $\frac{2\sqrt3}{3}$. А теперь посчитайте сами по общей формуле.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $\rho=\frac{|0+0+0-2|}{\sqrt{1+1+1}}=\frac{2}{\sqrt3}$`,
              color: BLUE,
            },
            { type: 'write', text: r`Ответ: $\rho=\frac{2\sqrt3}{3}$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Чему равно расстояние от точки $M(1;-2;3)$ до плоскости $2x-y+2z+1=0$?`,
            choices: [r`$\frac{11}{3}$`, r`$\frac{7}{3}$`, '$11$', r`$\frac{11}{9}$`],
            answerIndex: 0,
            explanation: r`$|2\cdot1-(-2)+2\cdot3+1|=|2+2+6+1|=11$, $\sqrt{4+1+4}=3$, $\rho=\frac{11}{3}$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Ошибка 1]
Находить $\overrightarrow{AB}$ как «начало минус конец»: для $A(1;2;-1)$, $B(3;-2;3)$ получается $(-2;4;-4)$ — это $\overrightarrow{BA}$, противоположный вектор. Длина не меняется, но меняются знак скалярного произведения и угол.
\end{remark}
\begin{remark}[Ошибка 2]
Забывать координату $z$: $|AB|=\sqrt{4+16}$ ✗, правильно $\sqrt{4+16+16}=6$.
\end{remark}
\begin{remark}[Ошибка 3]
Угол между векторами — от $0^\circ$ до $180^\circ$, а угол между прямыми — от $0^\circ$ до $90^\circ$. Если получилось $\cos\varphi=-\frac12$, угол между векторами $120^\circ$, а угол между прямыми $60^\circ$.
\end{remark}`,
      steps: [
        {
          say: r`Типичные ошибки. Первая — вычитать наоборот: из начала конец. Получится противоположный вектор; длина та же, но в задаче на угол знак испортится. Вторая — по привычке с плоскости забыть $z$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\overrightarrow{AB}=A-B=(-2;4;-4)$ ✗`, color: RED },
            { type: 'write', text: r`$\overrightarrow{AB}=B-A=(2;-4;4)$ ✓`, color: GREEN },
            {
              type: 'write',
              text: r`$|AB|=\sqrt{4+16}$ ✗ $\quad \sqrt{4+16+16}=6$ ✓`,
              color: RED,
            },
          ],
        },
        {
          say: r`Третья ошибка — самая коварная. Угол между векторами может быть до $180^\circ$, а угол между прямыми не больше $90^\circ$. Если косинус получился отрицательным, а спрашивают про прямые, — берём модуль. Ну-ка, попробуйте.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\cos\varphi=-\frac12$:`, color: BLUE },
            { type: 'write', text: r`между векторами $120^\circ$` },
            { type: 'write', text: r`между прямыми $60^\circ$`, color: GREEN },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Направляющие векторы прямых — $\vec a(1;0;1)$ и $\vec b(-1;1;0)$. Чему равен угол между прямыми?`,
            choices: [r`$60^\circ$`, r`$120^\circ$`, r`$30^\circ$`, r`$90^\circ$`],
            answerIndex: 0,
            explanation: r`$\cos\varphi=\frac{|-1|}{\sqrt2\cdot\sqrt2}=\frac12$, $\varphi=60^\circ$. $120^\circ$ — угол между векторами.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $A(x;y;z)$; $\overrightarrow{AB}=(x_2-x_1;y_2-y_1;z_2-z_1)$; $|AB|=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2}$; середина — среднее арифметическое.
\item $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$; $\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$; $\vec a\perp\vec b\iff\vec a\cdot\vec b=0$.
\item $ax+by+cz+d=0$: $\vec n(a;b;c)$, $\rho=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$.
\item Координатный метод: удобное расположение $\to$ координаты $\to$ вычисления.
\end{itemize}
\textbf{Следующие темы:} угол между прямой и плоскостью, двугранный угол, многогранники.`,
      steps: [
        {
          say: r`Подведём итоги. В пространстве точка задаётся тремя числами, формулы — как на плоскости, только добавляется третья координата. Скалярное произведение даёт угол и перпендикулярность, а уравнение плоскости — вектор нормали и расстояние.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Итоги', color: BLUE },
            {
              type: 'write',
              text: r`$\overrightarrow{AB}$ = конец $-$ начало; $\ |AB|=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2}$`,
            },
            { type: 'write', text: r`$\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$` },
            { type: 'write', text: r`$\vec a\cdot\vec b=0 \iff \vec a\perp\vec b$`, color: RED },
            { type: 'write', text: r`$\rho=\frac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Главное — сам метод: расположите фигуру удобно, запишите координаты и считайте. Многие задачи по стереометрии в национальном сертификате именно так решаются быстро. На следующих уроках этим же методом найдём и угол между прямой и плоскостью. Удачи!`,
          board: [
            { type: 'write', text: 'расположение → координаты → вычисления', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
