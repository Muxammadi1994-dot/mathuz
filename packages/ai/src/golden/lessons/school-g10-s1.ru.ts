import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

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

/** 10 класс. Тригонометрические функции, тождества и простейшие уравнения — золотой урок. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s1',
  locale: 'ru',
  grade: 10,
  plan: {
    title: 'Тригонометрия: единичная окружность, тождества и уравнения',
    objectives: [
      'Переводит градусы в радианы и определяет синус, косинус и тангенс любого угла с помощью единичной окружности',
      'Показывает знаки по четвертям, чётность и периодичность функций на графике',
      'Доказывает и применяет основное тождество, формулы сложения и двойного угла',
      'Решает уравнения sin x = a, cos x = a, tg x = a и уравнения, сводящиеся к квадратным',
    ],
    prerequisites: [
      'Синус, косинус, тангенс в прямоугольном треугольнике',
      'Координатная плоскость, теорема Пифагора',
      'Скалярное произведение векторов',
      'Квадратные уравнения',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Вспоминаем: тригонометрия острого угла',
        goal: 'Освежить определения в прямоугольном треугольнике и табличные значения',
        keyPoints: [
          'sin = противолежащий катет / гипотенуза, cos = прилежащий катет / гипотенуза',
          'sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2',
          'Это определение работает только для 0° < α < 90°',
        ],
        exampleIdeas: ['sin 60° = √3/2'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Вопрос про колесо обозрения',
        goal: 'Показать, что для углов больше 90°, отрицательных углов и повторяющихся процессов нужно новое определение',
        keyPoints: [
          'Кабина колеса обозрения вращается: угол от 0° до 360° и больше',
          'Высота повторяется на каждом полном обороте',
          'Определение через треугольник не имеет смысла для 150° или 400°',
        ],
        exampleIdeas: ['Высота кабины, повёрнутой на 150°'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Радиан и определение на единичной окружности',
        goal: 'Ввести радианную меру и определить sin, cos, tg как координаты точки единичной окружности',
        keyPoints: [
          '180° = π радиан, 1 рад ≈ 57°',
          'P_α — результат поворота точки (1;0) на угол α',
          'cos α = x, sin α = y, tg α = sin α / cos α',
          'Для острого угла совпадает со старым определением',
        ],
        exampleIdeas: ['150° = 5π/6', 'sin(5π/6) = 1/2', 'cos π = −1'],
      },
      {
        id: 'properties',
        kind: 'discover',
        title: 'Знаки, чётность и график синуса',
        goal: 'Прочитать свойства функций по единичной окружности и построить график y = sin x',
        keyPoints: [
          'Знаки по четвертям',
          '−1 ≤ sin x ≤ 1, −1 ≤ cos x ≤ 1',
          'sin(−x) = −sin x, cos(−x) = cos x',
          'Период sin и cos равен 2π, период tg равен π',
        ],
        exampleIdeas: ['cos 200° < 0', 'график sin x: (π/2; 1), (π; 0), (3π/2; −1)'],
      },
      {
        id: 'identities',
        kind: 'theorem',
        title: 'Основные тождества и формулы сложения',
        goal: 'Доказать sin²α + cos²α = 1 и формулу cos(α − β) через скалярное произведение',
        keyPoints: [
          'x² + y² = 1 ⇒ sin²α + cos²α = 1',
          'cos(α − β) = cos α cos β + sin α sin β (через скалярное произведение)',
          'sin(α ± β), cos(α + β)',
          'sin 2α = 2 sin α cos α, cos 2α = cos²α − sin²α',
        ],
        exampleIdeas: ['2 sin 15° cos 15° = 1/2', 'cos 75° = (√6 − √2)/4'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Простейшие тригонометрические уравнения',
        goal: 'Вывести формулы решений уравнений sin x = a, cos x = a, tg x = a по единичной окружности',
        keyPoints: [
          'sin x = a: горизонтальная прямая пересекает окружность в двух точках',
          'x = (−1)ⁿ arcsin a + πn; x = ±arccos a + 2πn; x = arctg a + πn',
          'При |a| > 1 уравнения sin x = a и cos x = a не имеют решений',
          'Частные случаи: sin x = 0, cos x = 0, sin x = 1',
        ],
        exampleIdeas: ['sin x = 1/2', 'cos x = 1/2 → x = ±π/3 + 2πn'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Примеры: от простого к экзаменационному',
        goal: 'Лесенка: знак по четверти → выражение через tg → формула сложения → sin kx = a → уравнение, сводящееся к квадратному',
        keyPoints: [
          'Основное тождество и знак по четверти',
          'Деление дроби на cos α',
          'Точное значение по формуле сложения',
          'Уравнение с аргументом kx',
          'Новая переменная и условие |t| ≤ 1',
        ],
        exampleIdeas: [
          'sin α = 3/5, π/2 < α < π → cos α = −4/5, tg α = −3/4',
          'tg α = 2 → (sin α + cos α)/(sin α − cos α) = 3',
          'cos 75° = (√6 − √2)/4',
          'sin 2x = √3/2 → x = (−1)ⁿ π/6 + πn/2',
          '2cos²x − 3 sin x = 0 → x = (−1)ⁿ π/6 + πn',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Типичные ошибки',
        goal: 'Разобрать ошибки, которые часто встречаются на экзамене, и понять, почему они неверны',
        keyPoints: [
          'Забыть знак по четверти при извлечении корня',
          'Писать sin 2α = 2 sin α',
          'Забыть вторую серию решений sin x = 1/2',
          'Пытаться решить sin x = 2',
        ],
        exampleIdeas: ['sin 60° = √3/2 ≠ 2 sin 30° = 1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Итоги',
        goal: 'Собрать главные идеи и связать их со следующими темами',
        keyPoints: [
          'У точки единичной окружности, полученной поворотом на угол α, абсцисса равна cos α, а ордината — sin α, поэтому синус и косинус определены для любого угла и принимают значения от −1 до 1.',
          'Основное тождество sin²α + cos²α = 1 следует из уравнения окружности, а формулы сложения — из скалярного произведения; знак всегда определяем по четверти.',
          'Уравнение sin x = a при |a| ≤ 1 имеет решения x = (−1)ⁿ arcsin a + πn, а cos x = a — решения x = ±arccos a + 2πn, и нужно записывать обе серии.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`В прямоугольном треугольнике для острого угла $\alpha$
\[ \sin\alpha = \frac{\text{противолежащий катет}}{\text{гипотенуза}}, \qquad \cos\alpha = \frac{\text{прилежащий катет}}{\text{гипотенуза}}, \qquad \operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}. \]
\begin{center}
\begin{tabular}{ccc}
$\alpha$ & $\sin\alpha$ & $\cos\alpha$ \\
$30^\circ$ & $\frac{1}{2}$ & $\frac{\sqrt{3}}{2}$ \\
$45^\circ$ & $\frac{\sqrt{2}}{2}$ & $\frac{\sqrt{2}}{2}$ \\
$60^\circ$ & $\frac{\sqrt{3}}{2}$ & $\frac{1}{2}$
\end{tabular}
\end{center}
\begin{remark}
Это определение имеет смысл только для $0^\circ < \alpha < 90^\circ$: острого угла в $150^\circ$ в треугольнике не бывает.
\end{remark}`,
      steps: [
        {
          say: r`Здравствуйте! Сегодня мы выведем тригонометрию на новый уровень. Сначала вспомним: в прямоугольном треугольнике синус — это отношение противолежащего катета к гипотенузе, косинус — отношение прилежащего катета к гипотенузе. На доске — таблица главных значений.`,
          board: [
            { type: 'write', text: 'Для острого угла', color: BLUE },
            {
              type: 'write',
              text: r`$\sin 30^\circ = \frac{1}{2}$, $\ \cos 30^\circ = \frac{\sqrt{3}}{2}$`,
            },
            { type: 'write', text: r`$\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$` },
            {
              type: 'write',
              text: r`$\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\ \cos 60^\circ = \frac{1}{2}$`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Посмотрите: синус $30^\circ$ равен косинусу $60^\circ$. Это не случайность: $\sin\alpha = \cos(90^\circ - \alpha)$, ведь противолежащий катет одного угла — прилежащий для другого. А теперь быстрый вопрос.`,
          board: [{ type: 'write', text: r`$\sin\alpha = \cos(90^\circ - \alpha)$`, color: GREEN }],
          check: {
            question: r`Чему равно $\cos 30^\circ \cdot \operatorname{tg} 60^\circ$?`,
            choices: [r`$\frac{3}{2}$`, r`$\frac{\sqrt{3}}{2}$`, '$1$', r`$\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`$\frac{\sqrt{3}}{2} \cdot \sqrt{3} = \frac{3}{2}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Радиус колеса обозрения равен $1$ (в сотнях метров), центр — в начале координат. Кабина вращается из точки $(1; 0)$ против часовой стрелки. На какой высоте относительно центра она окажется при повороте на $30^\circ$, $150^\circ$, $390^\circ$?
\end{example}
Для $30^\circ$ ответ $\sin 30^\circ = \frac{1}{2}$. Но прямоугольного треугольника с углом $150^\circ$ или $390^\circ$ не существует. При этом кабина после каждого полного оборота ($360^\circ$) возвращается на то же место — процесс повторяется. Для таких случаев нужно новое, более общее определение синуса.`,
      steps: [
        {
          say: r`Теперь вопрос. Колесо обозрения вращается, кабина повернулась на $30^\circ$ — её высота равна синусу $30^\circ$, то есть половине. А если на $150^\circ$? Или полный оборот и ещё $30^\circ$ — всего $390^\circ$? Таких углов в треугольнике ведь нет!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Колесо обозрения', color: BLUE },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(30), color: BLUE },
            { type: 'point', at: onCircle(30), label: '30°' },
            { type: 'line', from: [0, 0], to: onCircle(150), color: RED },
            { type: 'point', at: onCircle(150), label: '150°' },
          ],
        },
        {
          say: r`Посмотрите: кабина при $150^\circ$ на той же высоте, что и при $30^\circ$, только слева. А при $390^\circ$ она ровно там же, где при $30^\circ$. Значит, если определить синус через окружность, он будет работать для любого угла и повторяться. Сейчас сделаем это точно.`,
          board: [
            { type: 'write', text: r`$h(150^\circ) = h(30^\circ) = \ ?$` },
            {
              type: 'write',
              text: r`$390^\circ = 360^\circ + 30^\circ$ — повторяется`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
Центральный угол, опирающийся на дугу, длина которой равна радиусу, называется углом в \textbf{1 радиан}. Полная окружность — это $2\pi$ радиан, поэтому
\[ 180^\circ = \pi \text{ рад}, \qquad 1^\circ = \frac{\pi}{180} \text{ рад}, \qquad 1 \text{ рад} = \frac{180^\circ}{\pi} \approx 57^\circ. \]
\end{definition}
\begin{definition}
Окружность с центром в начале координат и радиусом $1$ называется \textbf{единичной окружностью}. $P_\alpha$ — точка, полученная поворотом точки $(1; 0)$ вокруг $O$ на угол $\alpha$ ($\alpha > 0$ — против часовой стрелки). Тогда
\[ \cos\alpha = x_{P_\alpha}, \qquad \sin\alpha = y_{P_\alpha}, \qquad \operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha} \ (\cos\alpha \ne 0). \]
\end{definition}
\begin{remark}
Если $0 < \alpha < \frac{\pi}{2}$, опустим из $P_\alpha$ перпендикуляр на $Ox$ и получим прямоугольный треугольник с гипотенузой $1$: новое определение совпадает со старым.
\end{remark}
\begin{example}
$150^\circ = \frac{5\pi}{6}$; $P_{5\pi/6} = \left(-\frac{\sqrt{3}}{2}; \frac{1}{2}\right)$, значит $\sin\frac{5\pi}{6} = \frac{1}{2}$, $\cos\frac{5\pi}{6} = -\frac{\sqrt{3}}{2}$. $P_\pi = (-1; 0)$: $\cos\pi = -1$, $\sin\pi = 0$.
\end{example}`,
      steps: [
        {
          say: r`Сначала научимся измерять угол в новых единицах. Центральный угол, опирающийся на дугу длиной в радиус, — это один радиан. Длина окружности $2\pi R$, поэтому полная окружность — $2\pi$ радиан, а половина — $\pi$. Значит, $180^\circ = \pi$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Радианная мера', color: BLUE },
            { type: 'formula', latex: r`180^\circ = \pi \text{ рад}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$90^\circ = \frac{\pi}{2}$, $\ 60^\circ = \frac{\pi}{3}$, $\ 30^\circ = \frac{\pi}{6}$`,
            },
            { type: 'write', text: r`$1 \text{ рад} = \frac{180^\circ}{\pi} \approx 57^\circ$` },
          ],
          check: {
            question: r`Сколько радиан составляет $150^\circ$?`,
            choices: [
              r`$\frac{5\pi}{6}$`,
              r`$\frac{3\pi}{4}$`,
              r`$\frac{5\pi}{3}$`,
              r`$\frac{2\pi}{3}$`,
            ],
            answerIndex: 0,
            explanation: r`$150^\circ = 150 \cdot \frac{\pi}{180} = \frac{5\pi}{6}$.`,
          },
        },
        {
          say: r`Теперь главное определение. Возьмём единичную окружность — радиус равен единице. Повернём точку $(1; 0)$ на угол $\alpha$ и получим точку $P_\alpha$. Её абсцисса — косинус, ордината — синус. На доске окружность нарисована радиусом 4 клетки: одна единица — четыре клетки.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(30), color: RED },
            { type: 'line', from: onCircle(30), to: [onCircle(30)[0], 0], color: BLUE },
            { type: 'point', at: onCircle(30), label: 'Pα' },
            { type: 'angle', vertex: [0, 0], a: [U, 0], b: onCircle(30) },
            { type: 'formula', latex: r`P_\alpha = (\cos\alpha;\ \sin\alpha)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Для острого угла это и есть старое определение: гипотенуза равна единице, значит, синус — просто длина противолежащего катета. Но теперь подходит любой угол. При $\frac{5\pi}{6}$ точка слева: $x = -\frac{\sqrt{3}}{2}$, $y = \frac{1}{2}$. А при $\pi$ точка $(-1; 0)$.`,
          board: [
            {
              type: 'write',
              text: r`$\sin\frac{5\pi}{6} = \frac{1}{2}$, $\ \cos\frac{5\pi}{6} = -\frac{\sqrt{3}}{2}$`,
            },
            { type: 'write', text: r`$P_\pi = (-1; 0)$: $\ \cos\pi = -1$, $\sin\pi = 0$` },
            {
              type: 'write',
              text: r`$\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$, $\ \cos\alpha \ne 0$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Ответ на вопрос про колесо: при $150^\circ$ высота тоже равна половине, потому что $\sin\frac{5\pi}{6} = \frac{1}{2}$. А при $390^\circ$ точка там же, где при $30^\circ$. Теперь сами: где находится точка $\frac{3\pi}{2}$ и чему равен её синус?`,
          board: [
            {
              type: 'write',
              text: r`$\sin 390^\circ = \sin 30^\circ = \frac{1}{2}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`Чему равен $\sin\frac{3\pi}{2}$?`,
            choices: ['$-1$', '$0$', '$1$', r`$\frac{3}{2}$`],
            answerIndex: 0,
            explanation: r`$\frac{3\pi}{2} = 270^\circ$: $P_{3\pi/2} = (0; -1)$, ордината равна $-1$.`,
          },
        },
      ],
    },
    /* 4. properties (discover) */
    {
      materialLatex: r`\begin{property}
\begin{itemize}
\item Знаки: в I четверти $\sin$, $\cos$, $\operatorname{tg}$ положительны; во II — только $\sin$; в III — только $\operatorname{tg}$; в IV — только $\cos$.
\item $-1 \le \sin x \le 1$, $\ -1 \le \cos x \le 1$ (точка лежит на единичной окружности).
\item $\sin(-x) = -\sin x$ (нечётная), $\cos(-x) = \cos x$ (чётная): точка $P_{-x}$ симметрична точке $P_x$ относительно оси $Ox$.
\item $\sin(x + 2\pi) = \sin x$, $\cos(x + 2\pi) = \cos x$ — период $2\pi$; $\operatorname{tg}(x + \pi) = \operatorname{tg} x$ — период $\pi$.
\end{itemize}
\end{property}
График $y = \sin x$ (синусоида) проходит через точки $(0; 0)$, $\left(\frac{\pi}{2}; 1\right)$, $(\pi; 0)$, $\left(\frac{3\pi}{2}; -1\right)$, $(2\pi; 0)$ и повторяется через каждые $2\pi$; он симметричен относительно начала координат (нечётная функция).`,
      steps: [
        {
          say: r`Прочитаем свойства функций по единичной окружности. В первой четверти и $x$, и $y$ положительны — всё положительно. Во второй $y$ положителен, $x$ отрицателен — положителен только синус. В третьей оба отрицательны, а их частное, тангенс, положительно. В четвёртой — только косинус.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: U },
            { type: 'point', at: [2.5, 2.5], label: 'I: все +' },
            { type: 'point', at: [-6, 2.5], label: 'II: sin +' },
            { type: 'point', at: [-6, -2.5], label: 'III: tg +' },
            { type: 'point', at: [2.5, -2.5], label: 'IV: cos +' },
          ],
          check: {
            question: r`Какой знак у $\cos 200^\circ$?`,
            choices: ['Минус', 'Плюс', 'Равен нулю'],
            answerIndex: 0,
            explanation: r`$180^\circ < 200^\circ < 270^\circ$ — III четверть, там абсцисса отрицательна, значит, $\cos 200^\circ < 0$.`,
          },
        },
        {
          say: r`Ещё два свойства. Точка лежит на окружности, поэтому и синус, и косинус находятся между минус единицей и единицей. Если поменять знак угла, точка отразится относительно оси $Ox$: косинус не изменится — функция чётная, а синус сменит знак — нечётная.`,
          board: [
            { type: 'write', text: r`$-1 \le \sin x \le 1$, $\ -1 \le \cos x \le 1$` },
            { type: 'write', text: r`$\sin(-x) = -\sin x$ — нечётная`, color: BLUE },
            { type: 'write', text: r`$\cos(-x) = \cos x$ — чётная`, color: BLUE },
            {
              type: 'write',
              text: r`Период: $\sin, \cos$ — $2\pi$; $\ \operatorname{tg}$ — $\pi$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Теперь нарисуем синус как функцию: по горизонтальной оси — угол в радианах, по вертикальной — его синус. Посмотрите: при $\frac{\pi}{2}$ максимум, единица, при $\pi$ — ноль, при $\frac{3\pi}{2}$ — минимум, минус единица, при $2\pi$ снова ноль — и волна повторяется. Это синусоида.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = \sin x$ — синусоида`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: 'sin(x)', color: BLUE },
            { type: 'point', at: [1.57, 1], label: 'π/2' },
            { type: 'point', at: [3.14, 0], label: 'π' },
            { type: 'point', at: [4.71, -1], label: '3π/2' },
            { type: 'point', at: [6.28, 0], label: '2π' },
          ],
        },
      ],
    },
    /* 5. identities (theorem) */
    {
      materialLatex: r`\begin{theorem}[основное тригонометрическое тождество]
Для любого $\alpha$ выполняется $\sin^2\alpha + \cos^2\alpha = 1$.
\end{theorem}
\begin{proof}
Точка $P_\alpha(\cos\alpha; \sin\alpha)$ лежит на единичной окружности, а уравнение окружности $x^2 + y^2 = 1$.
\end{proof}
Следствие: $1 + \operatorname{tg}^2\alpha = \frac{1}{\cos^2\alpha}$ (делим тождество на $\cos^2\alpha$).
\begin{theorem}[косинус разности]
$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.
\end{theorem}
\begin{proof}
Векторы $\vec{OP_\alpha} = (\cos\alpha; \sin\alpha)$ и $\vec{OP_\beta} = (\cos\beta; \sin\beta)$ имеют длину $1$, угол между ними $\alpha - \beta$ (в общем случае угол может отличаться от $\alpha - \beta$ на число, кратное $2\pi$, и знаком, но косинус чётен и периодичен). Запишем скалярное произведение двумя способами:
\[ 1 \cdot 1 \cdot \cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta. \]
\end{proof}
\begin{property}
Заменяя $\beta$ на $-\beta$ и используя $\cos\left(\frac{\pi}{2} - x\right) = \sin x$, получаем:
\[ \cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta, \qquad \sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta, \]
\[ \sin 2\alpha = 2\sin\alpha\cos\alpha, \qquad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1. \]
\end{property}`,
      steps: [
        {
          say: r`Теперь теоремы. Первая — основное тождество, и его доказательство занимает одну строчку! Точка $P_\alpha$ лежит на единичной окружности, а уравнение окружности $x^2 + y^2 = 1$. Подставляем вместо $x$ косинус, вместо $y$ синус — и всё.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$P_\alpha(\cos\alpha; \sin\alpha)$: $\ x^2 + y^2 = 1$` },
            { type: 'formula', latex: r`\sin^2\alpha + \cos^2\alpha = 1` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Делим на $\cos^2\alpha$:` },
            { type: 'write', text: r`$1 + \operatorname{tg}^2\alpha = \frac{1}{\cos^2\alpha}$` },
          ],
        },
        {
          say: r`Вторая — красивая: нам помогут векторы из прошлого года. $\vec{OP_\alpha}$ и $\vec{OP_\beta}$ — векторы длины один, угол между ними $\alpha - \beta$. Запишем скалярное произведение по определению и через координаты — формула косинуса разности готова!`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(70), color: BLUE },
            { type: 'line', from: [0, 0], to: onCircle(20), color: GREEN },
            { type: 'point', at: onCircle(70), label: 'Pα' },
            { type: 'point', at: onCircle(20), label: 'Pβ' },
            {
              type: 'write',
              text: r`$\vec{OP_\alpha} \cdot \vec{OP_\beta} = 1 \cdot 1 \cdot \cos(\alpha - \beta)$`,
            },
            {
              type: 'formula',
              latex: r`\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Из неё следуют остальные формулы: подставим $-\beta$ вместо $\beta$ — получим косинус суммы. Положим $\alpha = \beta$ — формулы двойного угла. Например, $2\sin 15^\circ\cos 15^\circ$ — это $\sin 30^\circ$. Ну-ка, посчитайте.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$`,
            },
            {
              type: 'write',
              text: r`$\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$`,
            },
            { type: 'formula', latex: r`\sin 2\alpha = 2\sin\alpha\cos\alpha` },
            { type: 'formula', latex: r`\cos 2\alpha = \cos^2\alpha - \sin^2\alpha` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Чему равно $2\sin 15^\circ \cos 15^\circ$?`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{\sqrt{3}}{2}$`, '$1$', r`$2\sin 15^\circ$`],
            answerIndex: 0,
            explanation: r`$2\sin\alpha\cos\alpha = \sin 2\alpha$, значит, $\sin 30^\circ = \frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[простейшие уравнения, $n \in \mathbb{Z}$]
\begin{itemize}
\item $\sin x = a$, $|a| \le 1$: $\ x = (-1)^n \arcsin a + \pi n$ (то есть $x = \arcsin a + 2\pi n$ или $x = \pi - \arcsin a + 2\pi n$).
\item $\cos x = a$, $|a| \le 1$: $\ x = \pm\arccos a + 2\pi n$.
\item $\operatorname{tg} x = a$: $\ x = \operatorname{arctg} a + \pi n$.
\item Если $|a| > 1$, уравнения $\sin x = a$ и $\cos x = a$ не имеют решений.
\end{itemize}
\end{rule}
Здесь $\arcsin a \in \left[-\frac{\pi}{2}; \frac{\pi}{2}\right]$ — угол, синус которого равен $a$, $\arccos a \in [0; \pi]$ — угол, косинус которого равен $a$.
\begin{remark}
Частные случаи: $\sin x = 0 \iff x = \pi n$; $\ \cos x = 0 \iff x = \frac{\pi}{2} + \pi n$; $\ \sin x = 1 \iff x = \frac{\pi}{2} + 2\pi n$.
\end{remark}
\begin{example}
$\sin x = \frac{1}{2}$: $x = \frac{\pi}{6} + 2\pi n$ или $x = \frac{5\pi}{6} + 2\pi n$, короче $x = (-1)^n \frac{\pi}{6} + \pi n$.
\end{example}`,
      steps: [
        {
          say: r`Теперь уравнения. Решим $\sin x = \frac{1}{2}$ на единичной окружности: ищем точки с ординатой одна вторая. Посмотрите, горизонтальная прямая $y = \frac{1}{2}$ пересекает окружность в двух точках: $\frac{\pi}{6}$ и $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$. И к каждой добавляется $2\pi n$.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [-6, 2], to: [6, 2], color: RED },
            { type: 'point', at: onCircle(30), label: 'π/6' },
            { type: 'point', at: onCircle(150), label: '5π/6' },
            {
              type: 'write',
              text: r`$\sin x = \frac{1}{2}$: $\ x = \frac{\pi}{6} + 2\pi n$, $\ x = \frac{5\pi}{6} + 2\pi n$`,
            },
          ],
        },
        {
          say: r`В общем случае обе серии объединяют в одну формулу: $(-1)^n \arcsin a + \pi n$. Для косинуса вертикальная прямая пересекает окружность в двух точках, симметричных относительно $Ox$, поэтому плюс-минус. Период тангенса $\pi$, значит, хватит одной серии.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n \in \mathbb{Z}$`, color: BLUE },
            { type: 'formula', latex: r`\sin x = a \Rightarrow x = (-1)^n \arcsin a + \pi n` },
            { type: 'formula', latex: r`\cos x = a \Rightarrow x = \pm\arccos a + 2\pi n` },
            {
              type: 'formula',
              latex: r`\operatorname{tg} x = a \Rightarrow x = \operatorname{arctg} a + \pi n`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Важное предупреждение: синус и косинус лежат между минус единицей и единицей, поэтому у $\sin x = 2$ решений нет. Запомните и частные случаи — там формула проще. А теперь решите сами $\cos x = \frac{1}{2}$.`,
          board: [
            { type: 'write', text: r`$|a| > 1$: решений нет!`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$\sin x = 0 \iff x = \pi n$` },
            { type: 'write', text: r`$\cos x = 0 \iff x = \frac{\pi}{2} + \pi n$` },
          ],
          check: {
            question: r`Каковы решения уравнения $\cos x = \frac{1}{2}$?`,
            choices: [
              r`$x = \pm\frac{\pi}{3} + 2\pi n$`,
              r`$x = \frac{\pi}{3} + \pi n$`,
              r`$x = \pm\frac{\pi}{6} + 2\pi n$`,
              r`$x = (-1)^n \frac{\pi}{3} + \pi n$`,
            ],
            answerIndex: 0,
            explanation: r`$\arccos\frac{1}{2} = \frac{\pi}{3}$, для косинуса $x = \pm\arccos a + 2\pi n$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$\sin\alpha = \frac{3}{5}$, $\frac{\pi}{2} < \alpha < \pi$. Найдите $\cos\alpha$ и $\operatorname{tg}\alpha$.
\end{example}
\begin{solution}
$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$. Во II четверти $\cos\alpha < 0$, значит, $\cos\alpha = -\frac{4}{5}$, $\operatorname{tg}\alpha = \frac{3/5}{-4/5} = -\frac{3}{4}$.
\end{solution}
\begin{example}
$\operatorname{tg}\alpha = 2$. Вычислите $\frac{\sin\alpha + \cos\alpha}{\sin\alpha - \cos\alpha}$.
\end{example}
\begin{solution}
Делим числитель и знаменатель на $\cos\alpha \ne 0$: $\frac{\operatorname{tg}\alpha + 1}{\operatorname{tg}\alpha - 1} = \frac{3}{1} = 3$.
\end{solution}
\begin{example}
Вычислите $\cos 75^\circ$.
\end{example}
\begin{solution}
\[ \cos(45^\circ + 30^\circ) = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4}. \]
\end{solution}
\begin{example}
Решите уравнение $\sin 2x = \frac{\sqrt{3}}{2}$.
\end{example}
\begin{solution}
$2x = (-1)^n \frac{\pi}{3} + \pi n$, значит, $x = (-1)^n \frac{\pi}{6} + \frac{\pi n}{2}$, $n \in \mathbb{Z}$.
\end{solution}
\begin{example}[уровень экзамена]
Решите уравнение $2\cos^2 x - 3\sin x = 0$.
\end{example}
\begin{solution}
$\cos^2 x = 1 - \sin^2 x$: $2 - 2\sin^2 x - 3\sin x = 0$, то есть $2\sin^2 x + 3\sin x - 2 = 0$. $t = \sin x$, $|t| \le 1$: $2t^2 + 3t - 2 = 0$, $t = \frac{1}{2}$ или $t = -2$ (не подходит). $\sin x = \frac{1}{2}$, $x = (-1)^n \frac{\pi}{6} + \pi n$. Проверка ($x = \frac{\pi}{6}$): $2 \cdot \frac{3}{4} - 3 \cdot \frac{1}{2} = 0$.

\textbf{Ответ:} $x = (-1)^n \frac{\pi}{6} + \pi n$, $n \in \mathbb{Z}$.
\end{solution}`,
      steps: [
        {
          say: r`Теперь лесенка примеров. Первый: $\sin\alpha = \frac{3}{5}$, угол во второй четверти. Из основного тождества квадрат косинуса равен $\frac{16}{25}$. При извлечении корня знак берём по четверти: во второй четверти косинус отрицателен!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\sin\alpha = \frac{3}{5}$, $\ \frac{\pi}{2} < \alpha < \pi$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$` },
            {
              type: 'write',
              text: r`II четверть: $\cos\alpha < 0 \Rightarrow \cos\alpha = -\frac{4}{5}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\operatorname{tg}\alpha = \frac{3}{5} : \left(-\frac{4}{5}\right) = -\frac{3}{4}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Второй: известен только тангенс, он равен двум. Хитрость — делим числитель и знаменатель на косинус, и везде остаётся тангенс. $\frac{2 + 1}{2 - 1}$ — три. Третий: $75^\circ = 45^\circ + 30^\circ$, формула косинуса суммы.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{\sin\alpha + \cos\alpha}{\sin\alpha - \cos\alpha} = \frac{\operatorname{tg}\alpha + 1}{\operatorname{tg}\alpha - 1} = \frac{3}{1} = 3$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`3) $\cos 75^\circ = \cos 45^\circ \cos 30^\circ - \sin 45^\circ \sin 30^\circ$`,
            },
            {
              type: 'write',
              text: r`$= \frac{\sqrt{6}}{4} - \frac{\sqrt{2}}{4} = \frac{\sqrt{6} - \sqrt{2}}{4}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`Если $\operatorname{tg}\alpha = 3$, чему равно $\frac{2\sin\alpha - \cos\alpha}{\sin\alpha + \cos\alpha}$?`,
            choices: [r`$\frac{5}{4}$`, r`$\frac{5}{2}$`, '$1$', r`$\frac{7}{4}$`],
            answerIndex: 0,
            explanation: r`Делим на $\cos\alpha$: $\frac{2 \cdot 3 - 1}{3 + 1} = \frac{5}{4}$.`,
          },
        },
        {
          say: r`Четвёртый: $\sin 2x = \frac{\sqrt{3}}{2}$. Сначала находим $2x$ целиком: $(-1)^n \frac{\pi}{3} + \pi n$. Потом делим всё на два — обратите внимание, $\pi n$ тоже делится и превращается в $\frac{\pi n}{2}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $\sin 2x = \frac{\sqrt{3}}{2}$`, color: BLUE },
            { type: 'write', text: r`$2x = (-1)^n \frac{\pi}{3} + \pi n$` },
            {
              type: 'write',
              text: r`$x = (-1)^n \frac{\pi}{6} + \frac{\pi n}{2}$, $\ n \in \mathbb{Z}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`И уровень экзамена: $2\cos^2 x - 3\sin x = 0$. Здесь две разные функции — сведём к одной: заменим квадрат косинуса на $1 - \sin^2 x$. В итоге получится квадратное уравнение относительно синуса.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $2\cos^2 x - 3\sin x = 0$`, color: BLUE },
            { type: 'write', text: r`$2(1 - \sin^2 x) - 3\sin x = 0$` },
            { type: 'write', text: r`$2\sin^2 x + 3\sin x - 2 = 0$` },
            { type: 'write', text: r`$t = \sin x$, $\ |t| \le 1$: $\ 2t^2 + 3t - 2 = 0$` },
          ],
        },
        {
          say: r`Дискриминант $9 + 16 = 25$, корни — одна вторая и минус два. Минус два не подходит — синус такого значения не принимает. Значит, $\sin x = \frac{1}{2}$, и в ответе две серии. Проверяем: $2 \cdot \frac{3}{4} - 3 \cdot \frac{1}{2} = 0$ — верно!`,
          board: [
            { type: 'write', text: r`$t_1 = \frac{1}{2}$, $\ t_2 = -2$ — не подходит`, color: RED },
            { type: 'write', text: r`$\sin x = \frac{1}{2}$` },
            {
              type: 'write',
              text: r`Ответ: $x = (-1)^n \frac{\pi}{6} + \pi n$, $\ n \in \mathbb{Z}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Сколько корней уравнения $2\cos^2 x - 3\sin x = 0$ лежит на промежутке $[0; 2\pi)$?`,
            choices: ['$2$', '$1$', '$4$', '$0$'],
            answerIndex: 0,
            explanation: r`$\sin x = \frac{1}{2}$: на промежутке $x = \frac{\pi}{6}$ и $x = \frac{5\pi}{6}$ — два корня.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Ошибка 1]
Не определять знак по четверти при извлечении корня: если $\sin\alpha = \frac{3}{5}$, $\frac{\pi}{2} < \alpha < \pi$, то $\cos\alpha$ равен не $+\frac{4}{5}$, а $-\frac{4}{5}$.
\end{remark}
\begin{remark}[Ошибка 2]
Писать $\sin 2\alpha = 2\sin\alpha$. Например, $\sin 60^\circ = \frac{\sqrt{3}}{2} \approx 0{,}87$, но $2\sin 30^\circ = 1$. Правильно: $\sin 2\alpha = 2\sin\alpha\cos\alpha$.
\end{remark}
\begin{remark}[Ошибка 3]
Для $\sin x = \frac{1}{2}$ записать только серию $x = \frac{\pi}{6} + 2\pi n$ и забыть $x = \frac{5\pi}{6} + 2\pi n$. Горизонтальная прямая пересекает окружность в \emph{двух} точках.
\end{remark}
\begin{remark}[Ошибка 4]
Искать $x$ из $\sin x = 2$ или из корня $t = -2$ вспомогательного уравнения: $|\sin x| \le 1$, такого $x$ нет.
\end{remark}`,
      steps: [
        {
          say: r`Теперь типичные ошибки. Первая — знак. Многие из-под корня всегда пишут положительное число. Но знак решает четверть: во второй четверти косинус отрицателен. Вторая ошибка: писать $\sin 2\alpha$ как $2\sin\alpha$. Проверьте: $\sin 60^\circ$ примерно 0,87, а $2\sin 30^\circ$ равно единице.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`II четверть: $\cos\alpha = +\frac{4}{5}$ ✗ $\ -\frac{4}{5}$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$\sin 2\alpha = 2\sin\alpha$ ✗`, color: RED },
            { type: 'write', text: r`$\sin 60^\circ \approx 0{,}87 \ne 2\sin 30^\circ = 1$` },
            { type: 'write', text: r`$\sin 2\alpha = 2\sin\alpha\cos\alpha$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Третья ошибка — потерять серию. Калькулятор или таблица дают только один угол: $\frac{\pi}{6}$. Но посмотрите на окружность: есть и вторая точка с ординатой одна вторая — $\frac{5\pi}{6}$. Забудете её — потеряете половину ответа.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [-6, 2], to: [6, 2], color: RED },
            { type: 'point', at: onCircle(30), label: 'π/6 ✓' },
            { type: 'point', at: onCircle(150), label: '5π/6 ✓' },
            {
              type: 'write',
              text: r`Только $x = \frac{\pi}{6} + 2\pi n$ — полответа!`,
              color: RED,
            },
          ],
        },
        {
          say: r`Четвёртая: синус не может равняться двум. Если во вспомогательном уравнении получилось $t = -2$, сразу его отбрасываем. Ну-ка, найдите, какое уравнение не имеет решений.`,
          board: [
            { type: 'write', text: r`$|\sin x| \le 1$, $\ |\cos x| \le 1$`, color: GRAY },
            { type: 'write', text: r`$\sin x = 2$ — решений нет`, color: RED },
          ],
          check: {
            question: 'Какое уравнение не имеет решений?',
            choices: [
              r`$\cos x = \frac{\pi}{3}$`,
              r`$\sin x = -\frac{\sqrt{2}}{2}$`,
              r`$\operatorname{tg} x = 5$`,
              r`$\cos x = -1$`,
            ],
            answerIndex: 0,
            explanation: r`$\frac{\pi}{3} \approx 1{,}05 > 1$, а косинус не бывает больше $1$. Тангенс принимает любые значения.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $180^\circ = \pi$; $P_\alpha = (\cos\alpha; \sin\alpha)$ — точка единичной окружности; $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.
\item Знаки — по четвертям; $\sin$ нечётная, $\cos$ чётная; период $2\pi$ (у $\operatorname{tg}$ — $\pi$).
\item $\sin^2\alpha + \cos^2\alpha = 1$; $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$; $\sin 2\alpha = 2\sin\alpha\cos\alpha$.
\item $\sin x = a$: $x = (-1)^n\arcsin a + \pi n$; $\cos x = a$: $x = \pm\arccos a + 2\pi n$; при $|a| > 1$ решений нет.
\end{itemize}
\textbf{Следующие темы:} тригонометрические неравенства, графики $y = \cos x$ и $y = \operatorname{tg} x$, гармонические колебания.`,
      steps: [
        {
          say: r`Подведём итоги. Единичная окружность — сердце тригонометрии: абсцисса точки — косинус, ордината — синус. Из неё напрямую следуют знаки, чётность, периодичность и основное тождество, а формулы сложения — из скалярного произведения.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Итоги', color: BLUE },
            { type: 'formula', latex: r`P_\alpha = (\cos\alpha;\ \sin\alpha)` },
            { type: 'write', text: r`$\sin^2\alpha + \cos^2\alpha = 1$` },
            {
              type: 'write',
              text: r`$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$`,
            },
            { type: 'write', text: r`$\sin x = a$: $(-1)^n\arcsin a + \pi n$` },
          ],
        },
        {
          say: r`В уравнениях три правила: проверьте $|a| \le 1$, запишите обе серии, знак берите по четверти. На следующем уроке будем решать тригонометрические неравенства — и там единичная окружность снова станет нашим главным помощником. Удачи!`,
          board: [
            { type: 'write', text: r`$|a| \le 1$ → две серии → знак по четверти`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Далее: тригонометрические неравенства' },
          ],
        },
      ],
    },
  ],
};
