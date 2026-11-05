import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Единичная окружность на доске рисуется радиусом 4 клетки (1 единица = 4 клетки). */
const U = 4;
const on = (deg: number): P => [
  Math.round(U * Math.cos((deg * Math.PI) / 180) * 100) / 100,
  Math.round(U * Math.sin((deg * Math.PI) / 180) * 100) / 100,
];
const unitCircle = () => [
  { type: 'axes' as const },
  { type: 'circle' as const, center: [0, 0] as P, r: U },
];

/** 10 класс. Урок-понятие: простейшие тригонометрические уравнения и уравнения, сводящиеся к ним, — золотой урок. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s1',
  conceptId: 'g10-trig-equations',
  locale: 'ru',
  grade: 10,
  plan: {
    title: 'Тригонометрические уравнения',
    objectives: [
      'Показывает решения уравнений sin x = a, cos x = a, tg x = a на единичной окружности',
      'Знает определения арксинуса, арккосинуса, арктангенса и формулы общего решения',
      'Обосновывает, что при |a| > 1 уравнения sin x = a и cos x = a не имеют решений',
      'С помощью замены и тождества sin²x + cos²x = 1 сводит уравнение к квадратному',
      'Перечисляет корни на заданном промежутке',
    ],
    prerequisites: [
      'Единичная окружность, радианная мера',
      'Значения тригонометрических функций основных углов',
      'Основное тригонометрическое тождество',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Вспоминаем: единичная окружность',
        goal: 'Повторить sin и cos как координаты точки окружности; периодичность',
        keyPoints: ['cos α = x, sin α = y', 'Период 2π: sin(α + 2πn) = sin α'],
        exampleIdeas: ['cos(2π/3) = −1/2'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Когда кабинка колеса обозрения на этой высоте?',
        goal: 'Показать, что у тригонометрического уравнения бесконечно много решений',
        keyPoints: ['sin x = 1/2: π/6, 5π/6, 13π/6 …'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Две точки на окружности',
        goal: 'Заметить, что прямая y = 1/2 пересекает окружность в двух точках и добавляется период',
        keyPoints: ['π/6 и π − π/6', '+ 2πn', 'cos x = 1/2: ±π/3'],
        exampleIdeas: ['Корни cos x = 1/2 на [0; 2π)'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Арксинус, арккосинус, арктангенс и формулы',
        goal: 'Определения и формулы общего решения; частные случаи',
        keyPoints: [
          'arcsin a ∈ [−π/2; π/2], arccos a ∈ [0; π], arctg a ∈ (−π/2; π/2)',
          'sin x = a: x = (−1)ⁿ arcsin a + πn',
          'cos x = a: x = ± arccos a + 2πn',
          'tg x = a: x = arctg a + πn',
          '|a| > 1 — решений нет',
        ],
        exampleIdeas: ['sin x = 2'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Упрощаем более сложные уравнения',
        goal: 'Три типа: аргумент kx, сводящиеся к квадратным, однородные',
        keyPoints: [
          'sin kx = a: сначала находим kx',
          't = sin x, |t| ≤ 1',
          'sin x = cos x → tg x = 1',
        ],
        exampleIdeas: ['tg x = √3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Примеры: от простого до уровня экзамена',
        goal: 'Простейшее → аргумент 2x → квадратное → с тождеством → корни на промежутке',
        keyPoints: [
          '2cos x − 1 = 0',
          'sin 2x = 1',
          '2sin²x − sin x − 1 = 0',
          '2cos²x + 3sin x − 3 = 0',
          '2cos²x − cos x − 1 = 0, [0; 2π]',
        ],
        exampleIdeas: [
          '±π/3 + 2πn',
          'π/4 + πn',
          'π/2 + 2πn; (−1)ⁿ⁺¹π/6 + πn',
          'π/2 + 2πn; (−1)ⁿπ/6 + πn',
          '4 корня',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Типичные ошибки',
        goal: 'Потеря второй серии, неверное деление периода, непроверка |t| ≤ 1',
        keyPoints: [
          'sin x = 1/2 → только π/6 + 2πn',
          'sin 2x = 1 → x = π/4 + 2πn',
          'Искать решения cos x = 1,5',
        ],
        exampleIdeas: ['cos x = −1/2 → ±2π/3 + 2πn'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Итоги',
        goal: 'Собрать формулы воедино',
        keyPoints: [
          'sin x = a: (−1)ⁿ arcsin a + πn; cos x = a: ± arccos a + 2πn; tg x = a: arctg a + πn.',
          'При |a| > 1 уравнения sin x = a, cos x = a не имеют решений.',
          'Сложное уравнение — заменой сводим к простейшему.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Точка единичной окружности, соответствующая углу $\alpha$, имеет координаты $(\cos\alpha;\ \sin\alpha)$; $\ \text{tg}\,\alpha = \frac{\sin\alpha}{\cos\alpha}$. Поэтому $-1 \le \sin\alpha \le 1$, $\ -1 \le \cos\alpha \le 1$.

При повороте на полный оборот точка возвращается на место: $\sin(\alpha + 2\pi n) = \sin\alpha$, $\cos(\alpha + 2\pi n) = \cos\alpha$, $n \in \mathbb{Z}$; период тангенса равен $\pi$.
\begin{example}
$\sin\frac{\pi}{6} = \frac{1}{2}$, $\ \cos\frac{\pi}{3} = \frac{1}{2}$, $\ \cos\frac{2\pi}{3} = -\frac{1}{2}$, $\ \text{tg}\,\frac{\pi}{4} = 1$.
\end{example}`,
      steps: [
        {
          say: r`Здравствуйте! Сегодня решаем тригонометрические уравнения — одну из любимых тем Национального сертификата. Сначала вспомним единичную окружность: абсцисса точки, соответствующей углу, — косинус, ордината — синус. Поэтому оба лежат между минус единицей и единицей.`,
          board: [
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: on(30), color: RED },
            { type: 'line', from: on(30), to: [on(30)[0], 0], color: BLUE },
            { type: 'point', at: on(30), label: '(cos α; sin α)' },
            { type: 'write', text: r`$\cos\alpha = x$, $\ \sin\alpha = y$`, color: BLUE },
            {
              type: 'write',
              text: r`$-1 \le \sin\alpha \le 1$, $\ -1 \le \cos\alpha \le 1$`,
              color: RED,
            },
          ],
        },
        {
          say: r`Ещё один важный факт — периодичность. Если повернуть точку на полный оборот, то есть на два пи, она вернётся на место: синус и косинус не изменятся. А период тангенса — пи. Вспомните и основные значения: синус пи на шесть — одна вторая, косинус пи на три — одна вторая.`,
          board: [
            { type: 'write', text: r`$\sin(\alpha + 2\pi n) = \sin\alpha$, $\ n \in \mathbb{Z}$` },
            { type: 'write', text: r`$\text{tg}(\alpha + \pi n) = \text{tg}\,\alpha$` },
            {
              type: 'write',
              text: r`$\sin\frac{\pi}{6} = \frac{1}{2}$, $\ \cos\frac{\pi}{3} = \frac{1}{2}$, $\ \text{tg}\,\frac{\pi}{4} = 1$`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Давайте проверим. Чему равен косинус двух пи на три? Этот угол во второй четверти — не забудьте про знак.`,
          board: [{ type: 'write', text: r`$\cos\frac{2\pi}{3} = \ ?$`, color: RED }],
          check: {
            question: r`Чему равен $\cos\frac{2\pi}{3}$?`,
            choices: [
              r`$\frac{1}{2}$`,
              r`$-\frac{1}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
              r`$-\frac{\sqrt{3}}{2}$`,
            ],
            answerIndex: 1,
            explanation: r`$\frac{2\pi}{3} = 120^\circ$ — II четверть, косинус отрицателен: $\cos 120^\circ = -\cos 60^\circ = -\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Высота кабинки колеса обозрения относительно центра равна $h = R\sin x$, где $x$ — угол поворота. Когда кабинка окажется на высоте половины радиуса? $\sin x = \frac{1}{2}$. Ответ не один: при $x = \frac{\pi}{6}$ (на подъёме), при $x = \frac{5\pi}{6}$ (на спуске), а затем снова после каждого полного оборота: $\frac{13\pi}{6}$, $\frac{17\pi}{6}$, … Как записать все решения?`,
      steps: [
        {
          say: r`А теперь задача. Колесо обозрения вращается, высота кабинки относительно центра — радиус, умноженный на синус икс. Когда кабинка окажется на высоте половины радиуса? Синус икс равен одной второй. Один ответ известен: пи на шесть, то есть тридцать градусов.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$h = R\sin x$, $\ h = \frac{R}{2}$ → $\ \sin x = \frac{1}{2}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = \frac{\pi}{6}$ — на подъёме` },
          ],
        },
        {
          say: r`Но и на спуске кабинка проходит ту же высоту — при пяти пи на шесть. Потом колесо делает ещё оборот, и всё повторяется: тринадцать пи на шесть, семнадцать пи на шесть и так далее. Решений бесконечно много! Как записать их все?`,
          board: [
            { type: 'write', text: r`$x = \frac{5\pi}{6}$ — на спуске` },
            {
              type: 'write',
              text: r`$\frac{13\pi}{6}$, $\ \frac{17\pi}{6}$, $\ \ldots$ — бесконечно много!`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$\sin x = \frac{1}{2}$ — это точки с ординатой $\frac{1}{2}$. Прямая $y = \frac{1}{2}$ пересекает единичную окружность в двух точках: $x = \frac{\pi}{6}$ и $x = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$. К каждой добавляется любое целое число полных оборотов:
\[ x = \frac{\pi}{6} + 2\pi n, \qquad x = \frac{5\pi}{6} + 2\pi n, \quad n \in \mathbb{Z}. \]
Для $\cos x = \frac{1}{2}$ вертикальная прямая $x = \frac{1}{2}$ пересекает окружность в точках $\frac{\pi}{3}$ и $-\frac{\pi}{3}$: $x = \pm\frac{\pi}{3} + 2\pi n$.`,
      steps: [
        {
          say: r`Поищем ответ на окружности. Синус — это ордината, поэтому проведём прямую игрек равно одной второй. Она пересекает окружность в двух точках: справа — пи на шесть, слева — пи минус пи на шесть, то есть пять пи на шесть. Эти точки симметричны относительно оси игрек.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [-6, 2], to: [6, 2], color: RED },
            { type: 'point', at: on(30), label: 'π/6' },
            { type: 'point', at: on(150), label: '5π/6' },
            { type: 'line', from: [0, 0], to: on(30), color: BLUE },
            { type: 'line', from: [0, 0], to: on(150), color: BLUE },
            {
              type: 'write',
              text: r`$\sin x = \frac{1}{2}$: $\ \frac{\pi}{6}$ и $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$`,
            },
          ],
        },
        {
          say: r`К каждой точке добавляем любое число полных оборотов: два пи эн, где эн — любое целое число. Получились две серии решений. А для косинуса проводим вертикальную прямую икс равно одной второй. Она пересекает окружность в точках пи на три и минус пи на три — они симметричны относительно оси икс.`,
          board: [
            {
              type: 'write',
              text: r`$x = \frac{\pi}{6} + 2\pi n$, $\ x = \frac{5\pi}{6} + 2\pi n$, $\ n \in \mathbb{Z}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
            {
              type: 'write',
              text: r`$\cos x = \frac{1}{2}$: $\ x = \pm\frac{\pi}{3} + 2\pi n$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Теперь сами: найдите корни уравнения косинус икс равно одной второй на промежутке от нуля до двух пи. Как записывается точка минус пи на три на этом промежутке?`,
          board: [
            ...unitCircle(),
            { type: 'line', from: [2, -6], to: [2, 6], color: RED },
            { type: 'point', at: on(60), label: 'π/3' },
            { type: 'point', at: on(-60), label: '?' },
          ],
          check: {
            question: r`Корни уравнения $\cos x = \frac{1}{2}$ на $[0;\ 2\pi)$:`,
            choices: [
              r`$\frac{\pi}{3}$ и $\frac{2\pi}{3}$`,
              r`$\frac{\pi}{3}$ и $\frac{5\pi}{3}$`,
              r`$\frac{\pi}{6}$ и $\frac{5\pi}{6}$`,
              r`только $\frac{\pi}{3}$`,
            ],
            answerIndex: 1,
            explanation: r`$-\frac{\pi}{3} + 2\pi = \frac{5\pi}{3}$. Корни: $\frac{\pi}{3}$ и $\frac{5\pi}{3}$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
Пусть $|a| \le 1$. $\arcsin a$ — число из промежутка $\left[-\frac{\pi}{2};\ \frac{\pi}{2}\right]$, синус которого равен $a$; $\arccos a$ — число из промежутка $[0;\ \pi]$, косинус которого равен $a$. Для любого $a$ $\text{arctg}\,a$ — число из промежутка $\left(-\frac{\pi}{2};\ \frac{\pi}{2}\right)$, тангенс которого равен $a$.
\end{definition}
\begin{theorem}[решения простейших уравнений]
$n \in \mathbb{Z}$:
\begin{itemize}
\item $\sin x = a$, $|a| \le 1$: $\ x = (-1)^n \arcsin a + \pi n$;
\item $\cos x = a$, $|a| \le 1$: $\ x = \pm\arccos a + 2\pi n$;
\item $\text{tg}\,x = a$: $\ x = \text{arctg}\,a + \pi n$.
\end{itemize}
При $|a| > 1$ уравнения $\sin x = a$ и $\cos x = a$ решений не имеют.
\end{theorem}
\begin{proof}[обоснование]
Прямая $y = a$ пересекает окружность в точках $\arcsin a$ и $\pi - \arcsin a$; к ним добавляется $2\pi n$. При чётном $n = 2k$: $(-1)^n \arcsin a + \pi n = \arcsin a + 2\pi k$, при нечётном $n = 2k + 1$: $-\arcsin a + \pi + 2\pi k$ — обе серии в одной формуле. Для $\cos x = a$ прямая $x = a$ пересекает окружность в точках $\pm\arccos a$. Период тангенса — $\pi$, на каждом периоде одно решение.
\end{proof}
Частные случаи: $\sin x = 0 \iff x = \pi n$; $\ \sin x = 1 \iff x = \frac{\pi}{2} + 2\pi n$; $\ \cos x = 0 \iff x = \frac{\pi}{2} + \pi n$; $\ \cos x = 1 \iff x = 2\pi n$.`,
      steps: [
        {
          say: r`Теперь общий случай. Дадим имя первой точке на окружности: арксинус а — число из промежутка от минус пи на два до пи на два, синус которого равен а. Арккосинус а — число от нуля до пи, косинус которого равен а. С арктангенсом так же, только а может быть любым числом.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\arcsin a \in \left[-\frac{\pi}{2};\ \frac{\pi}{2}\right]$, $\ \sin(\arcsin a) = a$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\arccos a \in [0;\ \pi]$, $\ \cos(\arccos a) = a$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\text{arctg}\,a \in \left(-\frac{\pi}{2};\ \frac{\pi}{2}\right)$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\arcsin\frac{1}{2} = \frac{\pi}{6}$, $\ \arccos\left(-\frac{1}{2}\right) = \frac{2\pi}{3}$`,
            },
          ],
        },
        {
          say: r`Теперь формулы. Для синуса объединим две серии в одну формулу: минус один в степени эн, умноженное на арксинус а, плюс пи эн. При чётном эн — первая серия, при нечётном — пи минус арксинус. Для косинуса — плюс-минус арккосинус а плюс два пи эн. Для тангенса — арктангенс а плюс пи эн, потому что его период — пи.`,
          board: [
            { type: 'formula', latex: r`\sin x = a:\quad x = (-1)^n \arcsin a + \pi n` },
            { type: 'formula', latex: r`\cos x = a:\quad x = \pm\arccos a + 2\pi n` },
            { type: 'formula', latex: r`\text{tg}\,x = a:\quad x = \text{arctg}\,a + \pi n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Важное условие: синус и косинус лежат только между минус единицей и единицей. Если а больше единицы или меньше минус единицы, прямая не пересекает окружность — решений нет. И выучите частные случаи: синус равен нулю — пи эн, синус равен единице — пи на два плюс два пи эн, косинус равен нулю — пи на два плюс пи эн.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$|a| > 1$: $\ \sin x = a$, $\cos x = a$ — решений нет`,
              color: RED,
            },
            { type: 'write', text: r`$\sin x = 0 \iff x = \pi n$` },
            { type: 'write', text: r`$\sin x = 1 \iff x = \frac{\pi}{2} + 2\pi n$` },
            { type: 'write', text: r`$\cos x = 0 \iff x = \frac{\pi}{2} + \pi n$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Проверим. Синус икс равен двум. Каковы решения этого уравнения?`,
          board: [{ type: 'write', text: r`$\sin x = 2$`, color: RED }],
          check: {
            question: r`Решение уравнения $\sin x = 2$:`,
            choices: [
              r`$x = (-1)^n \arcsin 2 + \pi n$`,
              r`$x = \frac{\pi}{2} + 2\pi n$`,
              'решений нет',
              r`$x = 2 + 2\pi n$`,
            ],
            answerIndex: 2,
            explanation: r`$|\sin x| \le 1$, а $2 > 1$ — решений нет; $\arcsin 2$ не существует.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[сведение уравнения к простейшему]
\begin{enumerate}
\item \textbf{Аргумент $kx + b$:} сначала находим весь аргумент, затем $x$ — период тоже делится на $k$. $\sin 2x = 1$: $2x = \frac{\pi}{2} + 2\pi n$, $x = \frac{\pi}{4} + \pi n$.
\item \textbf{Сводящиеся к квадратным:} $t = \sin x$ (или $\cos x$), $|t| \le 1$. При необходимости с помощью $\sin^2 x + \cos^2 x = 1$ переходим к одной функции.
\item \textbf{Однородные:} $a\sin x + b\cos x = 0$ делим на $\cos x$ (если $\cos x = 0$, то $\sin x = \pm 1$ — уравнение не выполняется): $a\,\text{tg}\,x + b = 0$.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`На экзамене уравнения обычно не сразу простейшие — их сводят к простейшим. Первый тип: в аргументе стоит два икс или три икс. Сначала находим весь аргумент, потом делим на два — период тоже делится на два.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\sin kx = a$: сначала $kx$, потом $x$`, color: BLUE },
            { type: 'write', text: r`2) $t = \sin x$ или $\cos x$, $\ |t| \le 1$`, color: BLUE },
            { type: 'write', text: r`3) $a\sin x + b\cos x = 0 \ | : \cos x$ → tg`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Второй тип — сводящиеся к квадратным. Обозначим синус икс через тэ, причём тэ обязательно между минус единицей и единицей. Если в уравнении есть и синус, и квадрат косинуса, основным тождеством переходим к одной функции. Третий тип — однородные: например, синус икс равен косинусу икс. Делим на косинус — тангенс икс равен единице.`,
          board: [
            { type: 'write', text: r`$\sin^2 x + \cos^2 x = 1$`, color: RED },
            {
              type: 'write',
              text: r`$\sin x = \cos x \Rightarrow \text{tg}\,x = 1 \Rightarrow x = \frac{\pi}{4} + \pi n$`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Теперь вы: тангенс икс равен корню из трёх. Вспомните основной угол, тангенс которого равен корню из трёх, и не забудьте период тангенса.`,
          board: [{ type: 'write', text: r`$\text{tg}\,x = \sqrt{3}$`, color: RED }],
          check: {
            question: r`Решение уравнения $\text{tg}\,x = \sqrt{3}$:`,
            choices: [
              r`$x = \frac{\pi}{3} + \pi n$`,
              r`$x = \frac{\pi}{3} + 2\pi n$`,
              r`$x = \frac{\pi}{6} + \pi n$`,
              r`$x = \pm\frac{\pi}{3} + 2\pi n$`,
            ],
            answerIndex: 0,
            explanation: r`$\text{arctg}\sqrt{3} = \frac{\pi}{3}$, период тангенса $\pi$: $x = \frac{\pi}{3} + \pi n$, $n \in \mathbb{Z}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$2\cos x - 1 = 0$.
\end{example}
\begin{solution}
$\cos x = \frac{1}{2}$, $x = \pm\frac{\pi}{3} + 2\pi n$, $n \in \mathbb{Z}$.
\end{solution}
\begin{example}
$\sin 2x = 1$.
\end{example}
\begin{solution}
$2x = \frac{\pi}{2} + 2\pi n$, $x = \frac{\pi}{4} + \pi n$.
\end{solution}
\begin{example}
$2\sin^2 x - \sin x - 1 = 0$.
\end{example}
\begin{solution}
$t = \sin x$: $2t^2 - t - 1 = 0$, $t = 1$ или $t = -\frac{1}{2}$. $\sin x = 1$: $x = \frac{\pi}{2} + 2\pi n$; $\ \sin x = -\frac{1}{2}$: $x = (-1)^{n+1}\frac{\pi}{6} + \pi n$.
\end{solution}
\begin{example}
$2\cos^2 x + 3\sin x - 3 = 0$.
\end{example}
\begin{solution}
$2(1 - \sin^2 x) + 3\sin x - 3 = 0$, $\ 2\sin^2 x - 3\sin x + 1 = 0$: $\sin x = 1$ или $\sin x = \frac{1}{2}$. $x = \frac{\pi}{2} + 2\pi n$; $\ x = (-1)^n\frac{\pi}{6} + \pi n$.
\end{solution}
\begin{example}[уровень экзамена]
Найдите число корней уравнения $2\cos^2 x - \cos x - 1 = 0$ на отрезке $[0;\ 2\pi]$.
\end{example}
\begin{solution}
$t = \cos x$: $2t^2 - t - 1 = 0$, $t = 1$ или $t = -\frac{1}{2}$. $\cos x = 1$: $x = 2\pi n$ — на отрезке $0$ и $2\pi$. $\cos x = -\frac{1}{2}$: $x = \pm\frac{2\pi}{3} + 2\pi n$ — на отрезке $\frac{2\pi}{3}$ и $\frac{4\pi}{3}$. Всего $4$ корня.
\end{solution}`,
      steps: [
        {
          say: r`Теперь лесенка примеров. Первый: два косинус икс минус один равно нулю. Косинус икс равен одной второй — по формуле плюс-минус пи на три плюс два пи эн. Второй: синус два икс равен единице. Это частный случай: два икс равно пи на два плюс два пи эн. Делим на два — делится и период: пи на четыре плюс пи эн.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $2\cos x - 1 = 0$, $\ \cos x = \frac{1}{2}$`, color: BLUE },
            {
              type: 'write',
              text: r`$x = \pm\frac{\pi}{3} + 2\pi n$, $\ n \in \mathbb{Z}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`2) $\sin 2x = 1$: $\ 2x = \frac{\pi}{2} + 2\pi n$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = \frac{\pi}{4} + \pi n$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Третий — сводящийся к квадратному: два синус квадрат икс минус синус икс минус один. Тэ равно синусу икс: два тэ квадрат минус тэ минус один. Корни — единица и минус одна вторая, оба между минус единицей и единицей. Синус икс равен единице — частный случай. Для синус икс равно минус одной второй примените формулу сами.`,
          board: [
            {
              type: 'write',
              text: r`3) $2\sin^2 x - \sin x - 1 = 0$, $\ t = \sin x$`,
              color: BLUE,
            },
            { type: 'write', text: r`$2t^2 - t - 1 = 0$: $\ t = 1$, $\ t = -\frac{1}{2}$` },
            { type: 'write', text: r`$\sin x = 1$: $\ x = \frac{\pi}{2} + 2\pi n$`, color: GREEN },
            { type: 'write', text: r`$\sin x = -\frac{1}{2}$: $\ x = \ ?$`, color: RED },
          ],
          check: {
            question: r`Решение уравнения $\sin x = -\frac{1}{2}$:`,
            choices: [
              r`$x = (-1)^n\frac{\pi}{6} + \pi n$`,
              r`$x = (-1)^{n+1}\frac{\pi}{6} + \pi n$`,
              r`$x = \pm\frac{\pi}{6} + 2\pi n$`,
              r`$x = -\frac{\pi}{6} + 2\pi n$`,
            ],
            answerIndex: 1,
            explanation: r`$\arcsin\left(-\frac{1}{2}\right) = -\frac{\pi}{6}$: $x = (-1)^n\left(-\frac{\pi}{6}\right) + \pi n = (-1)^{n+1}\frac{\pi}{6} + \pi n$.`,
          },
        },
        {
          say: r`В четвёртом две разные функции: квадрат косинуса и синус. Заменим квадрат косинуса на единицу минус квадрат синуса. Раскроем скобки и упростим: два синус квадрат минус три синус плюс один равно нулю. Синус икс — единица или одна вторая. Ответ: пи на два плюс два пи эн и минус один в степени эн, умноженное на пи на шесть, плюс пи эн.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $2\cos^2 x + 3\sin x - 3 = 0$`, color: BLUE },
            { type: 'write', text: r`$2(1 - \sin^2 x) + 3\sin x - 3 = 0$` },
            {
              type: 'write',
              text: r`$2\sin^2 x - 3\sin x + 1 = 0$: $\ \sin x = 1$ или $\frac{1}{2}$`,
            },
            {
              type: 'write',
              text: r`$x = \frac{\pi}{2} + 2\pi n$; $\ x = (-1)^n\frac{\pi}{6} + \pi n$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`И задача уровня экзамена: два косинус квадрат икс минус косинус икс минус один равно нулю, число корней на отрезке от нуля до двух пи. Косинус икс — единица или минус одна вторая. Теперь считаем на окружности. Косинус равен единице — правая точка; не забудьте концы отрезка: и ноль, и два пи входят в отрезок. Косинус минус одна вторая — два пи на три и четыре пи на три. Сколько всего?`,
          board: [
            ...unitCircle(),
            { type: 'line', from: [-2, -6], to: [-2, 6], color: RED },
            { type: 'point', at: on(0), label: '0; 2π' },
            { type: 'point', at: on(120), label: '2π/3' },
            { type: 'point', at: on(240), label: '4π/3' },
            {
              type: 'write',
              text: r`5) $2\cos^2 x - \cos x - 1 = 0$, $\ [0;\ 2\pi]$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\cos x = 1$ или $\cos x = -\frac{1}{2}$` },
          ],
          check: {
            question: r`Сколько корней на отрезке $[0;\ 2\pi]$?`,
            choices: ['$2$', '$3$', '$4$', '$5$'],
            answerIndex: 2,
            explanation: r`$\cos x = 1$: $0$ и $2\pi$; $\ \cos x = -\frac{1}{2}$: $\frac{2\pi}{3}$ и $\frac{4\pi}{3}$. Всего $4$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[ошибка 1]
Потеря второй серии: для $\sin x = \frac{1}{2}$ ответ только «$x = \frac{\pi}{6} + 2\pi n$» — \emph{неполный}: $\frac{5\pi}{6} + 2\pi n$ — тоже решения. Формула $(-1)^n\frac{\pi}{6} + \pi n$ содержит обе серии.
\end{remark}
\begin{remark}[ошибка 2]
Забыть разделить период: для $\sin 2x = 1$ ответ «$x = \frac{\pi}{4} + 2\pi n$» — \emph{неверно}, половина решений теряется. Правильно: $x = \frac{\pi}{4} + \pi n$.
\end{remark}
\begin{remark}[ошибка 3]
Не проверять $|t| \le 1$: искать решения уравнений $\cos x = 1{,}5$ или $\sin x = -2$. Такие значения $t$ отбрасываем.
\end{remark}`,
      steps: [
        {
          say: r`Теперь типичные ошибки. Первая — потерять вторую серию. Если синус икс равен одной второй, то решение не только пи на шесть, но и пять пи на шесть — на окружности две точки! Вторая — при переходе от двух икс к иксу не разделить период на два. Тогда теряется половина решений.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin x = \frac{1}{2}$: только $\frac{\pi}{6} + 2\pi n$ ✗`,
              color: RED,
            },
            { type: 'write', text: r`$+\ \frac{5\pi}{6} + 2\pi n$ ✓`, color: GREEN },
            {
              type: 'write',
              text: r`$\sin 2x = 1$: $\ x = \frac{\pi}{4} + 2\pi n$ ✗ $\quad \frac{\pi}{4} + \pi n$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Третья ошибка — после замены не проверить значение тэ. Например, если косинус икс оказался равен полутора, решений это не даёт — косинус не может быть больше единицы. Такой корень сразу отбросьте и записывайте решение только по оставшимся.`,
          board: [
            { type: 'write', text: r`$\cos x = 1{,}5$ → решений нет`, color: RED },
            { type: 'write', text: r`Всегда: $\ |t| \le 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Давайте проверим. Косинус икс равен минус одной второй. Запишите общее решение. Вспомните, чему равен арккосинус минус одной второй.`,
          board: [{ type: 'write', text: r`$\cos x = -\frac{1}{2}$`, color: RED }],
          check: {
            question: r`Решение уравнения $\cos x = -\frac{1}{2}$:`,
            choices: [
              r`$x = \pm\frac{\pi}{3} + 2\pi n$`,
              r`$x = \pm\frac{2\pi}{3} + \pi n$`,
              r`$x = \pm\frac{2\pi}{3} + 2\pi n$`,
              r`$x = \frac{2\pi}{3} + 2\pi n$`,
            ],
            answerIndex: 2,
            explanation: r`$\arccos\left(-\frac{1}{2}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$: $x = \pm\frac{2\pi}{3} + 2\pi n$, $n \in \mathbb{Z}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\sin x = a$ ($|a| \le 1$): $x = (-1)^n \arcsin a + \pi n$.
\item $\cos x = a$ ($|a| \le 1$): $x = \pm\arccos a + 2\pi n$.
\item $\text{tg}\,x = a$: $x = \text{arctg}\,a + \pi n$, $n \in \mathbb{Z}$.
\item Частные случаи: $\sin x = 0$, $\pm 1$; $\cos x = 0$, $\pm 1$.
\item Сложное уравнение: найти аргумент и разделить период; $t = \sin x$, $|t| \le 1$; однородное — делим на $\cos x$.
\end{itemize}
\textbf{Дальше:} уравнения, решаемые разложением на множители и с формулами двойного угла, тригонометрические неравенства.`,
      steps: [
        {
          say: r`Подведём итоги. Любое тригонометрическое уравнение в итоге сводится к простейшему: синус, косинус или тангенс равен а. Достаточно знать три формулы и частные случаи. Для синуса и косинуса модуль а не должен превышать единицу. В ответе обязательно указывайте, что эн — целое число.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Итоги', color: BLUE },
            { type: 'formula', latex: r`\sin x = a:\ (-1)^n \arcsin a + \pi n` },
            { type: 'formula', latex: r`\cos x = a:\ \pm\arccos a + 2\pi n` },
            {
              type: 'formula',
              latex: r`\text{tg}\,x = a:\ \text{arctg}\,a + \pi n,\quad n \in \mathbb{Z}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`На экзамене часто просят найти корни на заданном промежутке — надёжнее всего делать это, рисуя окружность. На следующем уроке изучим уравнения с формулами двойного угла и уравнения, которые решаются разложением на множители. Удачи!`,
          board: [
            { type: 'write', text: 'Корни на промежутке — считаем на окружности', color: GREEN },
            { type: 'write', text: r`Дальше: уравнения с $\sin 2x = 2\sin x\cos x$` },
          ],
        },
      ],
    },
  ],
};
