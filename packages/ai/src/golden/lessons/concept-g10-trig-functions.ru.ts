import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** Единичная окружность рисуется на доске радиусом 4 клетки (1 единица = 4 клетки). */
const U = 4;
const onCircle = (deg: number): P => [
  round(U * Math.cos((deg * Math.PI) / 180)),
  round(U * Math.sin((deg * Math.PI) / 180)),
];
const unitCircle = () => [
  { type: 'axes' as const },
  { type: 'circle' as const, center: [0, 0] as P, r: U },
  { type: 'point' as const, at: [U, 0] as P, label: '1' },
];

/** 10 класс. Урок-понятие: единичная окружность и тригонометрические функции любого угла — золотой урок. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s1',
  conceptId: 'g10-trig-functions',
  locale: 'ru',
  grade: 10,
  plan: {
    title: 'Единичная окружность и значения тригонометрических функций',
    objectives: [
      'Определяет синус, косинус, тангенс и котангенс любого угла с помощью единичной окружности',
      'Выводит основное тригонометрическое тождество sin²α + cos²α = 1 из уравнения окружности',
      'Определяет знаки функций по четвертям',
      'Вычисляет значения тригонометрических функций любого угла (в градусах и радианах), сводя его к острому углу',
      'По значению одной функции и четверти находит значения остальных',
    ],
    prerequisites: [
      'Синус, косинус, тангенс в прямоугольном треугольнике',
      'Значения для углов 30°, 45°, 60°',
      'Радианная мера угла',
      'Координатная плоскость, теорема Пифагора',
    ],
    durationMin: 34,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Вспоминаем: прямоугольный треугольник и радианы',
        goal: 'Повторить определения для острого угла и радианную меру',
        keyPoints: [
          'sin = противолежащий катет / гипотенуза',
          'cos = прилежащий катет / гипотенуза',
          '180° = π',
        ],
        exampleIdeas: ['sin 30° = 1/2', '60° = π/3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Чему равен sin 120°?',
        goal: 'Показать, что в прямоугольном треугольнике нет тупого угла и нужно новое определение',
        keyPoints: [
          'Колесо обозрения: высота кабинки после поворота на 120°',
          'Определения через треугольник недостаточно',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Координаты точки на окружности',
        goal: 'Заметить, что для острого угла координаты точки равны (cos α; sin α), и продолжить эту идею',
        keyPoints: ['Гипотенуза 1: x = cos α, y = sin α', '30° → (√3/2; 1/2)', '90°, 120°, 180°'],
        exampleIdeas: ['cos 180° = −1'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Определение, основное тождество и знаки',
        goal: 'Определение для любого угла, sin²α + cos²α = 1 и знаки по четвертям',
        keyPoints: [
          'Поворот P(1; 0) на угол α: Pα(cos α; sin α)',
          'tg α = sin α / cos α, ctg α = cos α / sin α',
          'sin²α + cos²α = 1 — уравнение окружности',
          '−1 ≤ sin α, cos α ≤ 1',
          'Знаки по четвертям',
        ],
        exampleIdeas: ['cos 200° < 0'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Сведение к острому углу',
        goal: 'Алгоритм: четверть → базовый угол → значение → знак',
        keyPoints: [
          'II четверть: 180° − α',
          'III: α − 180°',
          'IV: 360° − α',
          'Знак ставим по четверти',
        ],
        exampleIdeas: ['sin 150° = 1/2', 'cos 240° = −1/2', 'sin 210° = −1/2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Примеры: от простого до уровня экзамена',
        goal: 'Градусы → радианы → по одному значению остальные → отрицательные и большие углы → выражение',
        keyPoints: [
          'cos 135°, tg 135°',
          'sin(7π/6), cos(5π/3)',
          'sin α = 3/5, II четверть',
          'cos(−60°), sin 390°',
          '2 sin 30° + cos² 45° − tg 60° · ctg 60°',
        ],
        exampleIdeas: ['−√2/2; −1', '−1/2; 1/2', 'cos α = −4/5, tg α = −3/4', '1/2; 1/2', '1/2'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Типичные ошибки',
        goal: 'Ошибки, связанные со знаком, неопределёнными значениями и границами',
        keyPoints: [
          'Забыть знак: cos 120° = 1/2',
          'Писать tg 90° = 0',
          'Пытаться решать sin x = 1,5',
        ],
        exampleIdeas: ['cos 300° = 1/2'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Итоги',
        goal: 'Собрать главные мысли',
        keyPoints: [
          'cos α и sin α — абсцисса и ордината точки Pα на единичной окружности.',
          'sin²α + cos²α = 1; tg α = sin α / cos α.',
          'Любой угол с помощью четверти и базового угла сводится к острому углу.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`В прямоугольном треугольнике для острого угла $\alpha$:
\[ \sin\alpha = \frac{\text{противолежащий катет}}{\text{гипотенуза}}, \quad \cos\alpha = \frac{\text{прилежащий катет}}{\text{гипотенуза}}, \quad \text{tg}\,\alpha = \frac{\sin\alpha}{\cos\alpha}. \]
Основные значения: $\sin 30^\circ = \frac{1}{2}$, $\cos 30^\circ = \frac{\sqrt{3}}{2}$, $\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$, $\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\cos 60^\circ = \frac{1}{2}$.

\textbf{Радиан.} $180^\circ = \pi$ рад, поэтому $\alpha^\circ = \frac{\pi\alpha}{180}$ рад: $30^\circ = \frac{\pi}{6}$, $45^\circ = \frac{\pi}{4}$, $60^\circ = \frac{\pi}{3}$, $90^\circ = \frac{\pi}{2}$.`,
      steps: [
        {
          say: r`Здравствуйте! Сегодня работаем с фундаментом тригонометрии — единичной окружностью. Сначала вспомним 8–9 класс: в прямоугольном треугольнике синус — отношение противолежащего катета к гипотенузе, косинус — отношение прилежащего катета к гипотенузе.`,
          board: [
            { type: 'write', text: 'В прямоугольном треугольнике', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [4, 3],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'angle', vertex: [-4, -3], a: [4, -3], b: [4, 3] },
            {
              type: 'write',
              text: r`$\sin\alpha = \frac{BC}{AB}$, $\ \cos\alpha = \frac{AC}{AB}$`,
            },
          ],
        },
        {
          say: r`Вспомним и основные значения: синус тридцати градусов — одна вторая, косинус шестидесяти градусов — тоже одна вторая, а при сорока пяти градусах оба равны корню из двух, делённому на два. Углы мы измеряем и в радианах: сто восемьдесят градусов — это пи радиан.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin 30^\circ = \frac{1}{2}$, $\ \cos 30^\circ = \frac{\sqrt{3}}{2}$`,
            },
            { type: 'write', text: r`$\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$` },
            {
              type: 'write',
              text: r`$\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\ \cos 60^\circ = \frac{1}{2}$`,
            },
            { type: 'formula', latex: r`180^\circ = \pi \ \text{рад}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Давайте проверим. Сколько радиан в шестидесяти градусах? Вспомните, что сто восемьдесят градусов — это пи.`,
          board: [{ type: 'write', text: r`$60^\circ = \ ?$ рад`, color: RED }],
          check: {
            question: r`Сколько радиан составляет угол $60^\circ$?`,
            choices: [
              r`$\frac{\pi}{6}$`,
              r`$\frac{\pi}{3}$`,
              r`$\frac{\pi}{2}$`,
              r`$\frac{2\pi}{3}$`,
            ],
            answerIndex: 1,
            explanation: r`$60^\circ = \frac{180^\circ}{3} = \frac{\pi}{3}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Радиус колеса обозрения равен $1$ (единице). Кабинка повернулась из крайней правой точки против часовой стрелки на $120^\circ$. На какой высоте относительно центра она находится?
\end{example}
При $30^\circ$ или $60^\circ$ ответ — синус. Но угла в $120^\circ$ в прямоугольном треугольнике быть не может: его острые углы меньше $90^\circ$. Значит, «$\sin 120^\circ$» через треугольник не определить. Нам нужно определение, которое работает для любого угла — тупого, большего $180^\circ$ и даже отрицательного.`,
      steps: [
        {
          say: r`А теперь вопрос. Радиус колеса обозрения — одна единица. Кабинка повернулась из правой точки на сто двадцать градусов. На какой высоте она относительно центра? Будь угол тридцать или шестьдесят градусов, ответом был бы синус. А при ста двадцати градусах?`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(120), color: RED },
            { type: 'point', at: onCircle(120), label: 'кабинка' },
            { type: 'write', text: r`Поворот $120^\circ$, высота $= \ ?$`, color: BLUE },
          ],
        },
        {
          say: r`Проблема в том, что в прямоугольном треугольнике не бывает угла в сто двадцать градусов — острые углы меньше девяноста градусов. Значит, старое определение здесь не работает. Нужно новое определение для любого угла — сегодня мы его и построим.`,
          board: [
            {
              type: 'write',
              text: r`$\sin 120^\circ$ — через треугольник не определяется!`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Окружность с центром в начале координат и радиусом $1$ называется \textbf{единичной окружностью}. Повернём точку $P_0(1; 0)$ вокруг центра на острый угол $\alpha$ и получим точку $P_\alpha(x; y)$. Если опустить из $P_\alpha$ перпендикуляр на ось $Ox$, получится прямоугольный треугольник с гипотенузой $1$:
\[ \cos\alpha = \frac{x}{1} = x, \qquad \sin\alpha = \frac{y}{1} = y. \]
Например, $P_{30^\circ}\left(\frac{\sqrt{3}}{2}; \frac{1}{2}\right)$. Теперь примем эти равенства за определение для \emph{любого} угла: $P_{90^\circ}(0; 1)$, $P_{120^\circ}\left(-\frac{1}{2}; \frac{\sqrt{3}}{2}\right)$, $P_{180^\circ}(-1; 0)$.`,
      steps: [
        {
          say: r`Давайте найдём путь сами. Нарисуем окружность радиуса один — единичную окружность. Повернём точку один; ноль на тридцать градусов. Если из точки опустить перпендикуляр на ось икс, получится треугольник с гипотенузой один. Его катеты — это координаты точки!`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(30), color: RED },
            { type: 'line', from: onCircle(30), to: [onCircle(30)[0], 0], color: BLUE },
            { type: 'point', at: onCircle(30), label: 'P₃₀°' },
            {
              type: 'write',
              text: r`$x = \cos 30^\circ = \frac{\sqrt{3}}{2}$, $\ y = \sin 30^\circ = \frac{1}{2}$`,
            },
          ],
        },
        {
          say: r`Значит, для острого угла косинус — абсцисса точки, синус — её ордината. Теперь продолжим идею: скажем так для любого угла. Девяносто градусов — точка ноль; один: косинус ноль, синус один. Сто двадцать градусов — минус одна вторая и корень из трёх пополам. Ответ на вопрос про колесо обозрения — корень из трёх, делённый на два!`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'point', at: onCircle(90), label: '90°: (0; 1)' },
            { type: 'point', at: onCircle(120), label: '120°' },
            { type: 'line', from: [0, 0], to: onCircle(120), color: RED },
            {
              type: 'write',
              text: r`$P_{120^\circ}\left(-\frac{1}{2}; \frac{\sqrt{3}}{2}\right)$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\sin 120^\circ = \frac{\sqrt{3}}{2}$, $\ \cos 120^\circ = -\frac{1}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Теперь вы: куда попадёт точка один; ноль, если повернуть её на сто восемьдесят градусов? Найдите отсюда косинус ста восьмидесяти градусов.`,
          board: [
            {
              type: 'write',
              text: r`$P_{180^\circ} = \ ?$, $\ \cos 180^\circ = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`Чему равен $\cos 180^\circ$?`,
            choices: ['$0$', '$1$', '$-1$', 'Не определён'],
            answerIndex: 2,
            explanation: r`$P_{180^\circ}(-1; 0)$: абсцисса равна $-1$, значит, $\cos 180^\circ = -1$ (и $\sin 180^\circ = 0$).`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Пусть точка $P_\alpha(x; y)$ получена поворотом точки $P_0(1; 0)$ единичной окружности вокруг центра на угол $\alpha$ (при положительном $\alpha$ — против часовой стрелки, при отрицательном — по часовой стрелке). Тогда
\[ \cos\alpha = x, \qquad \sin\alpha = y, \qquad \text{tg}\,\alpha = \frac{y}{x}\ (x \ne 0), \qquad \text{ctg}\,\alpha = \frac{x}{y}\ (y \ne 0). \]
\end{definition}
\begin{theorem}[основное тригонометрическое тождество]
Для любого $\alpha$ выполняется $\sin^2\alpha + \cos^2\alpha = 1$.
\end{theorem}
\begin{proof}
Точка $P_\alpha(x; y)$ лежит на окружности с центром $O$ и радиусом $1$, поэтому $OP_\alpha^2 = x^2 + y^2 = 1$ (теорема Пифагора). Подставляем $x = \cos\alpha$, $y = \sin\alpha$.
\end{proof}
\begin{property}
$-1 \le \sin\alpha \le 1$, $\ -1 \le \cos\alpha \le 1$. Знаки: в I четверти все функции положительны; во II четверти положителен только $\sin\alpha$; в III четверти положительны только $\text{tg}\,\alpha$ и $\text{ctg}\,\alpha$; в IV четверти положителен только $\cos\alpha$.
\end{property}`,
      steps: [
        {
          say: r`Теперь точное определение. Поворачиваем точку один; ноль на угол альфа: при положительном угле — против часовой стрелки, при отрицательном — по часовой. Абсцисса полученной точки — косинус альфа, ордината — синус альфа. Тангенс — отношение ординаты к абсциссе, котангенс — наоборот.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Определение', color: BLUE },
            { type: 'formula', latex: r`P_\alpha(\cos\alpha;\ \sin\alpha)` },
            { type: 'box', color: RED },
            {
              type: 'formula',
              latex: r`\text{tg}\,\alpha = \frac{\sin\alpha}{\cos\alpha},\qquad \text{ctg}\,\alpha = \frac{\cos\alpha}{\sin\alpha}`,
            },
          ],
        },
        {
          say: r`Из этого определения сразу следует самое важное тождество. Точка лежит на единичной окружности, значит, расстояние до центра равно единице: икс квадрат плюс игрек квадрат равно одному. Подставляем вместо икс косинус, вместо игрек синус. И ещё: координаты лежат от минус единицы до единицы, поэтому синус и косинус — тоже в этом промежутке.`,
          board: [
            { type: 'write', text: r`$x^2 + y^2 = 1$ — уравнение окружности` },
            { type: 'formula', latex: r`\sin^2\alpha + \cos^2\alpha = 1` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$-1 \le \sin\alpha \le 1$, $\ -1 \le \cos\alpha \le 1$` },
          ],
        },
        {
          say: r`Знаки зависят от четверти. В первой четверти обе координаты положительны — всё положительно. Во второй икс отрицателен — положителен только синус. В третьей обе отрицательны — положительны только тангенс и котангенс. В четвёртой положителен только косинус.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'point', at: [2.5, 2.5], label: 'I: все +' },
            { type: 'point', at: [-6, 2.5], label: 'II: sin +' },
            { type: 'point', at: [-6, -2.5], label: 'III: tg, ctg +' },
            { type: 'point', at: [2.5, -2.5], label: 'IV: cos +' },
          ],
        },
        {
          say: r`Проверим. В какой четверти лежит угол в двести градусов? Определите по этому знак косинуса двухсот градусов.`,
          board: [{ type: 'write', text: r`$\cos 200^\circ$: знак?`, color: RED }],
          check: {
            question: r`Каков знак $\cos 200^\circ$?`,
            choices: ['Положительный', 'Отрицательный', 'Равен нулю'],
            answerIndex: 1,
            explanation: r`$180^\circ < 200^\circ < 270^\circ$ — III четверть, абсцисса отрицательна: $\cos 200^\circ < 0$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`Единичная окружность симметрична относительно осей $Ox$ и $Oy$. Поэтому значение функции любого угла равно значению для острого \textbf{базового угла} или противоположно ему.
\begin{rule}[сведение к острому углу]
\begin{enumerate}
\item Определите, в какой четверти лежит угол.
\item Найдите базовый угол: во II четверти $180^\circ - \alpha$, в III четверти $\alpha - 180^\circ$, в IV четверти $360^\circ - \alpha$.
\item Запишите значение для базового угла.
\item Поставьте знак по четверти.
\end{enumerate}
\end{rule}
\begin{example}
$\sin 150^\circ = \sin 30^\circ = \frac{1}{2}$ (II четверть, синус положителен); $\ \cos 150^\circ = -\cos 30^\circ = -\frac{\sqrt{3}}{2}$; $\ \cos 240^\circ = -\cos 60^\circ = -\frac{1}{2}$ (III четверть).
\end{example}`,
      steps: [
        {
          say: r`Как же вычислять функции любого угла? Окружность симметрична относительно осей. Точка, соответствующая ста пятидесяти градусам, — отражение точки тридцати градусов относительно оси игрек: высота та же, абсцисса противоположна. Значит, синус ста пятидесяти градусов — одна вторая, а косинус — минус корень из трёх пополам.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'point', at: onCircle(30), label: '30°' },
            { type: 'point', at: onCircle(150), label: '150°' },
            { type: 'line', from: onCircle(150), to: onCircle(30), color: RED },
            {
              type: 'write',
              text: r`$\sin 150^\circ = \sin 30^\circ = \frac{1}{2}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\cos 150^\circ = -\cos 30^\circ = -\frac{\sqrt{3}}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Общий план — четыре шага: четверть, базовый угол, его значение и знак. Например, косинус двухсот сорока градусов: третья четверть, базовый угол — двести сорок минус сто восемьдесят, шестьдесят. Косинус шестидесяти — одна вторая, в третьей четверти косинус отрицателен: минус одна вторая.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'План сведения', color: BLUE },
            { type: 'write', text: '1) четверть  2) базовый угол  3) значение  4) знак' },
            {
              type: 'write',
              text: r`II: $180^\circ - \alpha$; III: $\alpha - 180^\circ$; IV: $360^\circ - \alpha$`,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\cos 240^\circ$: III, $60^\circ$, $\frac{1}{2}$, минус $\Rightarrow -\frac{1}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Теперь примените план сами: чему равен синус двухсот десяти градусов? Не забудьте про четверть и знак.`,
          board: [{ type: 'write', text: r`$\sin 210^\circ = \ ?$`, color: RED }],
          check: {
            question: r`Чему равен $\sin 210^\circ$?`,
            choices: [
              r`$\frac{1}{2}$`,
              r`$-\frac{1}{2}$`,
              r`$-\frac{\sqrt{3}}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
            ],
            answerIndex: 1,
            explanation: r`III четверть, базовый угол $210^\circ - 180^\circ = 30^\circ$, синус отрицателен: $-\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\cos 135^\circ$ и $\text{tg}\,135^\circ$.
\end{example}
\begin{solution}
II четверть, базовый угол $45^\circ$: $\cos 135^\circ = -\frac{\sqrt{2}}{2}$, $\sin 135^\circ = \frac{\sqrt{2}}{2}$, $\text{tg}\,135^\circ = -1$.
\end{solution}
\begin{example}
$\sin\frac{7\pi}{6}$ и $\cos\frac{5\pi}{3}$.
\end{example}
\begin{solution}
$\frac{7\pi}{6} = 210^\circ$: $\sin 210^\circ = -\frac{1}{2}$. $\ \frac{5\pi}{3} = 300^\circ$ (IV четверть, базовый угол $60^\circ$): $\cos 300^\circ = \frac{1}{2}$.
\end{solution}
\begin{example}
$\sin\alpha = \frac{3}{5}$, $\frac{\pi}{2} < \alpha < \pi$. Найдите $\cos\alpha$, $\text{tg}\,\alpha$, $\text{ctg}\,\alpha$.
\end{example}
\begin{solution}
$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$. Во II четверти $\cos\alpha < 0$: $\cos\alpha = -\frac{4}{5}$. $\ \text{tg}\,\alpha = \frac{3/5}{-4/5} = -\frac{3}{4}$, $\ \text{ctg}\,\alpha = -\frac{4}{3}$.
\end{solution}
\begin{example}
$\cos(-60^\circ)$, $\sin(-30^\circ)$, $\sin 390^\circ$.
\end{example}
\begin{solution}
Точка $P_{-\alpha}$ симметрична точке $P_\alpha$ относительно оси $Ox$: $\cos(-\alpha) = \cos\alpha$, $\sin(-\alpha) = -\sin\alpha$. Значит, $\cos(-60^\circ) = \frac{1}{2}$, $\sin(-30^\circ) = -\frac{1}{2}$. Полный оборот возвращает точку на место: $\sin 390^\circ = \sin(360^\circ + 30^\circ) = \frac{1}{2}$.
\end{solution}
\begin{example}[уровень экзамена]
Вычислите $2\sin 30^\circ + \cos^2 45^\circ - \text{tg}\,60^\circ \cdot \text{ctg}\,60^\circ$.
\end{example}
\begin{solution}
$2 \cdot \frac{1}{2} + \left(\frac{\sqrt{2}}{2}\right)^2 - 1 = 1 + \frac{1}{2} - 1 = \frac{1}{2}$ ($\text{tg}\,\alpha \cdot \text{ctg}\,\alpha = 1$).
\end{solution}`,
      steps: [
        {
          say: r`Теперь лесенка примеров. Первый: косинус и тангенс ста тридцати пяти градусов. Вторая четверть, базовый угол — сорок пять. Косинус отрицателен: минус корень из двух пополам. Синус положителен, поэтому тангенс равен минус единице.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $135^\circ$: II четверть, базовый $45^\circ$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\cos 135^\circ = -\frac{\sqrt{2}}{2}$, $\ \sin 135^\circ = \frac{\sqrt{2}}{2}$`,
            },
            { type: 'write', text: r`$\text{tg}\,135^\circ = -1$`, color: GREEN },
          ],
        },
        {
          say: r`Второй — в радианах. Семь пи на шесть — это сто восемьдесят плюс тридцать, двести десять градусов: синус равен минус одной второй. Пять пи на три — триста градусов, четвёртая четверть: косинус положителен, одна вторая.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{7\pi}{6} = 210^\circ$: $\ \sin\frac{7\pi}{6} = -\frac{1}{2}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\frac{5\pi}{3} = 300^\circ$: $\ \cos\frac{5\pi}{3} = \frac{1}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Третий — по одному значению найти остальные. Синус альфа равен трём пятым, альфа во второй четверти. Из основного тождества косинус квадрат — шестнадцать двадцать пятых. Косинус — плюс или минус четыре пятых. Какой знак берём? Во второй четверти косинус отрицателен! Теперь найдите тангенс сами.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $\sin\alpha = \frac{3}{5}$, $\ \alpha \in$ II четверти`,
              color: BLUE,
            },
            { type: 'write', text: r`$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$` },
            { type: 'write', text: r`II четверть: $\cos\alpha = -\frac{4}{5}$`, color: RED },
          ],
          check: {
            question: r`Чему равен $\text{tg}\,\alpha$ для этого угла $\alpha$?`,
            choices: [r`$\frac{3}{4}$`, r`$-\frac{3}{4}$`, r`$-\frac{4}{3}$`, r`$\frac{4}{3}$`],
            answerIndex: 1,
            explanation: r`$\text{tg}\,\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{3/5}{-4/5} = -\frac{3}{4}$.`,
          },
        },
        {
          say: r`Четвёртый — отрицательные и большие углы. Поворот на минус альфа — это отражение относительно оси икс: абсцисса не меняется, ордината меняет знак. Поэтому косинус — чётная функция, синус — нечётная. А триста девяносто градусов — это полный оборот плюс тридцать, точка попадает туда же, где и при тридцати градусах.`,
          board: [
            {
              type: 'write',
              text: r`4) $\cos(-\alpha) = \cos\alpha$, $\ \sin(-\alpha) = -\sin\alpha$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\cos(-60^\circ) = \frac{1}{2}$, $\ \sin(-30^\circ) = -\frac{1}{2}$`,
            },
            {
              type: 'write',
              text: r`$\sin 390^\circ = \sin(360^\circ + 30^\circ) = \frac{1}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`И пример уровня экзамена: два синуса тридцати градусов плюс косинус квадрат сорока пяти минус тангенс шестидесяти, умноженный на котангенс шестидесяти. Вычислите каждую часть отдельно. Подсказка: произведение тангенса и котангенса всегда равно единице.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`2\sin 30^\circ + \cos^2 45^\circ - \text{tg}\,60^\circ \cdot \text{ctg}\,60^\circ`,
            },
          ],
          check: {
            question: r`Значение выражения:`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{3}{2}$`, r`$1$`, r`$0$`],
            answerIndex: 0,
            explanation: r`$2 \cdot \frac{1}{2} + \frac{2}{4} - 1 = 1 + \frac{1}{2} - 1 = \frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[ошибка 1]
Забыть знак: $\cos 120^\circ = \cos 60^\circ = \frac{1}{2}$ — \emph{неверно}. $120^\circ$ — II четверть, косинус отрицателен: $\cos 120^\circ = -\frac{1}{2}$.
\end{remark}
\begin{remark}[ошибка 2]
Писать $\text{tg}\,90^\circ = 0$ — \emph{неверно}. $P_{90^\circ}(0; 1)$, $\text{tg}\,90^\circ = \frac{1}{0}$ — не определён. Точно так же не определены $\text{ctg}\,0^\circ$ и $\text{ctg}\,180^\circ$.
\end{remark}
\begin{remark}[ошибка 3]
Пытаться решать уравнения $\sin x = 1{,}5$ или $\cos x = -2$. Синус и косинус не выходят за пределы отрезка $[-1; 1]$ — у таких уравнений решений нет.
\end{remark}`,
      steps: [
        {
          say: r`Теперь типичные ошибки. Самая частая — правильно найти базовый угол и забыть про знак. Косинус ста двадцати градусов — не одна вторая, а минус одна вторая, потому что во второй четверти абсцисса отрицательна. Каждый раз спрашивайте себя: в какой части окружности находится точка?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\cos 120^\circ = \frac{1}{2}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\cos 120^\circ = -\frac{1}{2}$ ✓ (II четверть)`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Вторая ошибка: записать тангенс девяноста градусов как ноль. При девяноста градусах точка — ноль; один, косинус равен нулю, а делить на ноль нельзя. Тангенс девяноста градусов не определён. Третья ошибка: пытаться решить уравнение синус икс равно одной целой пяти десятым. Ордината не бывает больше единицы — решений нет.`,
          board: [
            {
              type: 'write',
              text: r`$\text{tg}\,90^\circ = 0$ ✗ $\quad$ не определён ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\sin x = 1{,}5$ — решений нет, так как $|\sin x| \le 1$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Давайте проверим себя. Чему равен косинус трёхсот градусов? Определите четверть и правильно поставьте знак.`,
          board: [{ type: 'write', text: r`$\cos 300^\circ = \ ?$`, color: RED }],
          check: {
            question: r`Чему равен $\cos 300^\circ$?`,
            choices: [
              r`$-\frac{1}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
              r`$-\frac{\sqrt{3}}{2}$`,
              r`$\frac{1}{2}$`,
            ],
            answerIndex: 3,
            explanation: r`IV четверть, базовый угол $360^\circ - 300^\circ = 60^\circ$, косинус положителен: $\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $P_\alpha(\cos\alpha; \sin\alpha)$ — точка единичной окружности; $\text{tg}\,\alpha = \frac{\sin\alpha}{\cos\alpha}$, $\text{ctg}\,\alpha = \frac{\cos\alpha}{\sin\alpha}$.
\item $\sin^2\alpha + \cos^2\alpha = 1$; $\ -1 \le \sin\alpha, \cos\alpha \le 1$.
\item Знаки: I — все $+$, II — $\sin$, III — $\text{tg}, \text{ctg}$, IV — $\cos$.
\item Сведение: четверть $\to$ базовый угол $\to$ значение $\to$ знак.
\item $\cos(-\alpha) = \cos\alpha$, $\sin(-\alpha) = -\sin\alpha$; поворот на $360^\circ$ не меняет значений.
\end{itemize}
\textbf{Следующие темы:} тригонометрические формулы (сложения, двойного угла), графики тригонометрических функций, тригонометрические уравнения — всё это опирается на единичную окружность.`,
      steps: [
        {
          say: r`Подведём итоги. На единичной окружности абсцисса точки — косинус, ордината — синус. Это определение работает для любого угла. Из него следуют основное тождество и знаки. А любой угол сводим к острому через четверть и базовый угол.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Итоги', color: BLUE },
            {
              type: 'formula',
              latex: r`P_\alpha(\cos\alpha;\ \sin\alpha), \quad \sin^2\alpha + \cos^2\alpha = 1`,
            },
            { type: 'write', text: 'Четверть → базовый угол → значение → знак' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`На следующих уроках с помощью этой окружности изучим тригонометрические формулы и уравнения. Нарисуйте в тетради большую единичную окружность и отметьте точки основных углов — это будет ваш лучший помощник. Удачи!`,
          board: [
            { type: 'write', text: 'Дальше: формулы, графики, уравнения' },
            { type: 'formula', latex: r`\sin x = \frac{1}{2} \ \Rightarrow\ x = ?` },
          ],
        },
      ],
    },
  ],
};
