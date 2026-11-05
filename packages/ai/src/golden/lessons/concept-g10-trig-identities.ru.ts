import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 10 класс. Урок-понятие: формулы сложения и формулы двойного угла — золотой урок. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s1',
  conceptId: 'g10-trig-identities',
  locale: 'ru',
  grade: 10,
  plan: {
    title: 'Формулы сложения и двойного угла',
    objectives: [
      'Доказывает формулу cos(α − β) с помощью единичной окружности и скалярного произведения',
      'Выводит из неё формулы cos(α + β), sin(α ± β), tg(α + β)',
      'Записывает и применяет формулы двойного угла',
      'Находит значения для углов, которых нет в таблице (15°, 75°, 105°)',
      'Читает формулы справа налево и упрощает выражения',
    ],
    prerequisites: [
      'Единичная окружность, определение sin и cos',
      'sin²α + cos²α = 1',
      'Скалярное произведение векторов',
      'Значения для основных углов',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Вспоминаем: единичная окружность и основные значения',
        goal: 'Повторить координаты точки (cos α; sin α), основное тождество и табличные значения',
        keyPoints: [
          'P(cos α; sin α)',
          'sin²α + cos²α = 1',
          'sin 30° = 1/2, cos 30° = √3/2, sin 45° = √2/2',
        ],
        exampleIdeas: ['sin²17° + cos²17° = 1'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Чему равен sin 75°?',
        goal: 'Показать, что «складывать синусы» неверно',
        keyPoints: ['75° = 45° + 30°', 'sin 45° + sin 30° ≈ 1,21 > 1 — невозможно'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Проверяем закономерность',
        goal: 'Заметить на числах cos(α − β) = cos α cos β + sin α sin β',
        keyPoints: [
          'cos(60° − 30°) = √3/2',
          'cos 60° cos 30° + sin 60° sin 30° = √3/2',
          'cos(90° − 30°) = 1/2',
        ],
        exampleIdeas: ['cos(90° − 60°) = √3/2'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Формулы и их доказательство',
        goal: 'Доказать cos(α − β) через скалярное произведение, остальные вывести из неё',
        keyPoints: [
          'OA · OB = cos α cos β + sin α sin β = cos(α − β)',
          'cos(α + β): β → −β',
          'sin(α ± β): sin x = cos(90° − x)',
          'tg(α + β)',
          'Двойной угол: β = α',
        ],
        exampleIdeas: ['sin 2α = 2 sin α cos α'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Применение формул',
        goal: 'Разложение угла, чтение формулы справа налево, sin 2α с учётом четверти',
        keyPoints: [
          '15° = 45° − 30°',
          '2 sin 15° cos 15° = sin 30°',
          'sin α = 3/5, I четверть → sin 2α = 24/25',
        ],
        exampleIdeas: ['cos 2α = 7/25'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Примеры: от простого до уровня экзамена',
        goal: 'sin 75° → cos 105° → чтение справа налево → sin 2α во II четверти → tg(α + β)',
        keyPoints: [
          'sin 75°',
          'cos 105°',
          'sin 50° cos 20° − cos 50° sin 20°',
          'cos α = −3/5, II четверть',
          'tg α = 2, tg β = 3, α, β — острые',
        ],
        exampleIdeas: ['(√6 + √2)/4', '(√2 − √6)/4', '1/2', '−24/25', '135°'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Типичные ошибки',
        goal: 'Почленное «раскрытие», путаница со знаком, sin 2α = 2 sin α',
        keyPoints: ['sin(α + β) = sin α + sin β ✗', 'В cos(α + β) — минус', 'sin 2α ≠ 2 sin α'],
        exampleIdeas: ['sin α = 1/3 → cos 2α = 7/9'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Итоги',
        goal: 'Собрать формулы воедино',
        keyPoints: [
          'sin(α ± β) = sin α cos β ± cos α sin β.',
          'cos(α ± β) = cos α cos β ∓ sin α sin β.',
          'sin 2α = 2 sin α cos α, cos 2α = cos²α − sin²α.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Точка единичной окружности, полученная поворотом на угол $\alpha$ от оси $Ox$, имеет координаты $P(\cos\alpha; \sin\alpha)$. Так как точка лежит на окружности, $\sin^2\alpha + \cos^2\alpha = 1$. Основные значения:
\begin{center}
\begin{tabular}{c|ccccc}
$\alpha$ & $0^\circ$ & $30^\circ$ & $45^\circ$ & $60^\circ$ & $90^\circ$ \\ \hline
$\sin\alpha$ & $0$ & $\frac{1}{2}$ & $\frac{\sqrt{2}}{2}$ & $\frac{\sqrt{3}}{2}$ & $1$ \\
$\cos\alpha$ & $1$ & $\frac{\sqrt{3}}{2}$ & $\frac{\sqrt{2}}{2}$ & $\frac{1}{2}$ & $0$
\end{tabular}
\end{center}
Кроме того, $\cos(-\alpha) = \cos\alpha$, $\ \sin(-\alpha) = -\sin\alpha$, $\ \sin(90^\circ - \alpha) = \cos\alpha$, $\ \cos(90^\circ - \alpha) = \sin\alpha$.`,
      steps: [
        {
          say: r`Здравствуйте! Сегодня изучим самые мощные формулы тригонометрии — формулы сложения. Сначала вспомним единичную окружность. Координаты точки, полученной поворотом на угол альфа от оси икс, — косинус альфа и синус альфа. Так как точка лежит на окружности радиуса один, синус квадрат плюс косинус квадрат равен единице.`,
          board: [
            { type: 'write', text: 'Единичная окружность', color: BLUE },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'line', from: [0, 0], to: [3, 4], color: RED },
            { type: 'point', at: [3, 4], label: 'P(cos α; sin α)' },
            { type: 'angle', vertex: [0, 0], a: [5, 0], b: [3, 4] },
            { type: 'formula', latex: r`\sin^2\alpha + \cos^2\alpha = 1` },
          ],
        },
        {
          say: r`Понадобится таблица основных значений: синус тридцати градусов — одна вторая, косинус — корень из трёх пополам; при сорока пяти градусах оба равны корню из двух пополам; при шестидесяти — наоборот по сравнению с тридцатью. Ещё: косинус минус альфа — это косинус альфа, а синус меняет знак. Синус девяноста минус альфа — косинус альфа.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin 30^\circ = \cos 60^\circ = \frac{1}{2}$, $\ \sin 60^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2}$`,
            },
            { type: 'write', text: r`$\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$` },
            {
              type: 'write',
              text: r`$\cos(-\alpha) = \cos\alpha$, $\ \sin(-\alpha) = -\sin\alpha$`,
            },
            {
              type: 'write',
              text: r`$\sin(90^\circ - \alpha) = \cos\alpha$, $\ \cos(90^\circ - \alpha) = \sin\alpha$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Давайте проверим. Чему равна сумма квадрата синуса семнадцати градусов и квадрата косинуса семнадцати градусов? Ничего не вычисляйте.`,
          board: [{ type: 'formula', latex: r`\sin^2 17^\circ + \cos^2 17^\circ = \ ?` }],
          check: {
            question: r`Чему равно $\sin^2 17^\circ + \cos^2 17^\circ$?`,
            choices: ['$1$', '$0$', r`$\sin 34^\circ$`, '$2$'],
            answerIndex: 0,
            explanation: r`Основное тождество верно для любого угла: $\sin^2\alpha + \cos^2\alpha = 1$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Найдите $\sin 75^\circ$ без калькулятора.
\end{example}
$75^\circ = 45^\circ + 30^\circ$ — оба угла есть в таблице. Но «$\sin 75^\circ = \sin 45^\circ + \sin 30^\circ = \frac{\sqrt{2}}{2} + \frac{1}{2} \approx 1{,}21$» невозможно: синус не бывает больше $1$! Значит, синус суммы не равен сумме синусов — как же он вычисляется?`,
      steps: [
        {
          say: r`Вот вопрос: найдите синус семидесяти пяти градусов без калькулятора. В таблице его нет. Но семьдесят пять — это сорок пять плюс тридцать, и оба угла в таблице есть. Первая мысль: сложить синусы — корень из двух пополам плюс одна вторая. Если посчитать, получится примерно одна целая двадцать одна сотая.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin 75^\circ = \ ?$ $\quad 75^\circ = 45^\circ + 30^\circ$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`«$\sin 45^\circ + \sin 30^\circ$» $= \frac{\sqrt{2}}{2} + \frac{1}{2} \approx 1{,}21$`,
              color: RED,
            },
          ],
        },
        {
          say: r`Но стоп: синус не может быть больше единицы — это ордината точки на единичной окружности! Значит, синус суммы не равен сумме синусов. Как же тогда его вычислять? Сегодня найдём и докажем эту формулу.`,
          board: [
            { type: 'write', text: r`$1{,}21 > 1$ — невозможно!`, color: RED },
            { type: 'underline', color: RED },
            {
              type: 'write',
              text: r`$\sin(\alpha + \beta) \ne \sin\alpha + \sin\beta$`,
              color: RED,
            },
            { type: 'write', text: 'Нужна правильная формула', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Проверим косинус разности на табличных углах:
\begin{itemize}
\item $\cos(60^\circ - 30^\circ) = \cos 30^\circ = \frac{\sqrt{3}}{2}$; $\ \cos 60^\circ\cos 30^\circ + \sin 60^\circ\sin 30^\circ = \frac{1}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2} \cdot \frac{1}{2} = \frac{\sqrt{3}}{2}$.
\item $\cos(90^\circ - 30^\circ) = \cos 60^\circ = \frac{1}{2}$; $\ \cos 90^\circ\cos 30^\circ + \sin 90^\circ\sin 30^\circ = 0 + \frac{1}{2} = \frac{1}{2}$.
\item $\cos(60^\circ - 60^\circ) = 1$; $\ \cos^2 60^\circ + \sin^2 60^\circ = 1$.
\end{itemize}
Гипотеза: $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.`,
      steps: [
        {
          say: r`Давайте поищем закономерность на числах. Косинус шестидесяти минус тридцати — это косинус тридцати градусов, корень из трёх пополам. Теперь вычислим такое выражение: косинус шестидесяти на косинус тридцати плюс синус шестидесяти на синус тридцати. Одна вторая на корень из трёх пополам — дважды, в сумме корень из трёх пополам. Совпало!`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\cos(60^\circ - 30^\circ) = \cos 30^\circ = \frac{\sqrt{3}}{2}`,
            },
            {
              type: 'formula',
              latex: r`\cos 60^\circ\cos 30^\circ + \sin 60^\circ\sin 30^\circ = \frac{\sqrt{3}}{4} + \frac{\sqrt{3}}{4} = \frac{\sqrt{3}}{2}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ещё две проверки. Косинус девяноста минус тридцати — косинус шестидесяти, одна вторая. Наше выражение: косинус девяноста — ноль, синус девяноста — единица, умножить на синус тридцати — одна вторая. Опять совпадает! Шестьдесят минус шестьдесят — ноль, косинус равен единице; а выражение — косинус квадрат плюс синус квадрат — по основному тождеству тоже единица. Гипотеза: косинус разности равен произведению косинусов плюс произведение синусов.`,
          board: [
            {
              type: 'write',
              text: r`$\cos(90^\circ - 30^\circ) = \frac{1}{2}$; $\ 0 \cdot \frac{\sqrt{3}}{2} + 1 \cdot \frac{1}{2} = \frac{1}{2}$ ✓`,
            },
            {
              type: 'write',
              text: r`$\cos 0^\circ = 1$; $\ \cos^2 60^\circ + \sin^2 60^\circ = 1$ ✓`,
            },
            {
              type: 'formula',
              latex: r`\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta \ \ ?`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Теперь примените гипотезу сами: вычислите по этой формуле косинус девяноста минус шестидесяти.`,
          board: [
            {
              type: 'formula',
              latex: r`\cos 90^\circ\cos 60^\circ + \sin 90^\circ\sin 60^\circ = \ ?`,
            },
          ],
          check: {
            question: r`Чему по формуле равен $\cos(90^\circ - 60^\circ)$?`,
            choices: [
              r`$\frac{1}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
              '$0$',
              r`$\frac{1 + \sqrt{3}}{2}$`,
            ],
            answerIndex: 1,
            explanation: r`$0 \cdot \frac{1}{2} + 1 \cdot \frac{\sqrt{3}}{2} = \frac{\sqrt{3}}{2}$ — и действительно, $\cos 30^\circ = \frac{\sqrt{3}}{2}$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}
Для любых $\alpha$, $\beta$ верно $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.
\end{theorem}
\begin{proof}
Возьмём на единичной окружности точки $A(\cos\alpha; \sin\alpha)$ и $B(\cos\beta; \sin\beta)$. Векторы $\vec{OA}$ и $\vec{OB}$ имеют длину $1$, угол между ними равен $\alpha - \beta$ (или дополняет его до $360^\circ$ — косинус тот же). Запишем скалярное произведение двумя способами:
\[ \vec{OA} \cdot \vec{OB} = \cos\alpha\cos\beta + \sin\alpha\sin\beta, \qquad \vec{OA} \cdot \vec{OB} = |\vec{OA}| \cdot |\vec{OB}| \cdot \cos(\alpha - \beta) = \cos(\alpha - \beta). \]
\end{proof}
\textbf{Остальные формулы.} Заменив $\beta$ на $-\beta$: $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$. Из $\sin x = \cos(90^\circ - x)$:
\[ \sin(\alpha + \beta) = \cos\big((90^\circ - \alpha) - \beta\big) = \sin\alpha\cos\beta + \cos\alpha\sin\beta, \qquad \sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta. \]
Разделив синус суммы на косинус суммы, а затем числитель и знаменатель на $\cos\alpha\cos\beta$: $\operatorname{tg}(\alpha + \beta) = \dfrac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}$.

\textbf{Двойной угол} ($\beta = \alpha$): $\ \sin 2\alpha = 2\sin\alpha\cos\alpha$, $\ \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1$.`,
      steps: [
        {
          say: r`Докажем гипотезу — с помощью скалярного произведения из девятого класса. На единичной окружности две точки: А — при угле альфа, Бэ — при угле бета. Координаты векторов О А и О Бэ — косинусы и синусы. Скалярное произведение через координаты: косинус альфа косинус бета плюс синус альфа синус бета. С другой стороны — произведение длин на косинус угла между векторами. Длины равны единице, угол — альфа минус бета. Доказательство готово!`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'line', from: [0, 0], to: [1.71, 4.7], color: RED },
            { type: 'line', from: [0, 0], to: [4.7, 1.71], color: BLUE },
            { type: 'point', at: [1.71, 4.7], label: 'A(cos α; sin α)' },
            { type: 'point', at: [4.7, 1.71], label: 'B(cos β; sin β)' },
            { type: 'angle', vertex: [0, 0], a: [4.7, 1.71], b: [1.71, 4.7] },
            {
              type: 'formula',
              latex: r`\vec{OA} \cdot \vec{OB} = \cos\alpha\cos\beta + \sin\alpha\sin\beta = 1 \cdot 1 \cdot \cos(\alpha - \beta)`,
            },
          ],
        },
        {
          say: r`Остальные формулы следуют отсюда. Заменим бета на минус бета: косинус не меняется, синус меняет знак — в косинусе суммы появляется минус. Для синуса: синус икс — это косинус девяноста минус икс. Так получаем синус суммы: синус альфа косинус бета плюс косинус альфа синус бета.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta`,
            },
            {
              type: 'formula',
              latex: r`\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Для тангенса делим синус суммы на косинус суммы, а потом числитель и знаменатель — на косинус альфа косинус бета. И самый частый случай — бета равно альфа. Двойной угол: синус двух альфа — два синуса альфа на косинус альфа; косинус двух альфа — косинус квадрат минус синус квадрат. С помощью основного тождества его можно записать ещё в двух видах.`,
          board: [
            {
              type: 'formula',
              latex: r`\operatorname{tg}(\alpha + \beta) = \frac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}`,
            },
            { type: 'write', text: r`$\beta = \alpha$:`, color: BLUE },
            {
              type: 'formula',
              latex: r`\sin 2\alpha = 2\sin\alpha\cos\alpha, \quad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Давайте проверим. Если в формуле синуса суммы подставить альфа вместо бета, чему будет равен синус двух альфа?`,
          board: [{ type: 'formula', latex: r`\sin(\alpha + \alpha) = \ ?` }],
          check: {
            question: r`Выражение, равное $\sin 2\alpha$:`,
            choices: [
              r`$2\sin\alpha$`,
              r`$\sin^2\alpha + \cos^2\alpha$`,
              r`$2\sin\alpha\cos\alpha$`,
              r`$\cos^2\alpha - \sin^2\alpha$`,
            ],
            answerIndex: 2,
            explanation: r`$\sin(\alpha + \alpha) = \sin\alpha\cos\alpha + \cos\alpha\sin\alpha = 2\sin\alpha\cos\alpha$. ($\cos^2\alpha - \sin^2\alpha = \cos 2\alpha$, $\ \sin^2\alpha + \cos^2\alpha = 1$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[способы применения]
\begin{enumerate}
\item Угол, которого нет в таблице, запишите как сумму или разность табличных углов: $15^\circ = 45^\circ - 30^\circ$, $75^\circ = 45^\circ + 30^\circ$, $105^\circ = 60^\circ + 45^\circ$.
\item Читайте формулу справа налево: $2\sin 15^\circ\cos 15^\circ = \sin 30^\circ = \frac{1}{2}$, $\ \cos^2 15^\circ - \sin^2 15^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2}$.
\item Для $\sin 2\alpha$ или $\cos 2\alpha$ сначала найдите $\sin\alpha$ и $\cos\alpha$; знак определите по четверти.
\end{enumerate}
\end{rule}
Например: $\sin\alpha = \frac{3}{5}$, $\alpha$ — в I четверти. $\cos\alpha = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$; $\ \sin 2\alpha = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}$, $\ \cos 2\alpha = \frac{16}{25} - \frac{9}{25} = \frac{7}{25}$.`,
      steps: [
        {
          say: r`Теперь посмотрим, как работать с формулами. Первый приём — разложить угол на табличные: пятнадцать — это сорок пять минус тридцать, семьдесят пять — сорок пять плюс тридцать, сто пять — шестьдесят плюс сорок пять. Второй приём — читать формулу справа налево: два синуса пятнадцати на косинус пятнадцати — это синус тридцати градусов, одна вторая. Никаких корней!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $15^\circ = 45^\circ - 30^\circ$, $\ 75^\circ = 45^\circ + 30^\circ$, $\ 105^\circ = 60^\circ + 45^\circ$`,
            },
            { type: 'write', text: '2) Чтение справа налево:', color: BLUE },
            {
              type: 'formula',
              latex: r`2\sin 15^\circ\cos 15^\circ = \sin 30^\circ = \frac{1}{2}`,
            },
            {
              type: 'formula',
              latex: r`\cos^2 15^\circ - \sin^2 15^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2}`,
            },
          ],
        },
        {
          say: r`Третий приём — двойной угол по данному синусу. Синус альфа равен трём пятым, альфа в первой четверти. Сначала находим косинус: корень из единицы минус девяти двадцать пятых — четыре пятых, в первой четверти он положителен. Синус двух альфа — два на три пятых на четыре пятых, двадцать четыре двадцать пятых.`,
          board: [
            { type: 'write', text: r`3) $\sin\alpha = \frac{3}{5}$, I четверть`, color: BLUE },
            {
              type: 'formula',
              latex: r`\cos\alpha = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}, \qquad \sin 2\alpha = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Теперь вы: для того же альфа найдите косинус двух альфа. Воспользуйтесь формулой косинус квадрат минус синус квадрат.`,
          board: [{ type: 'formula', latex: r`\cos 2\alpha = \cos^2\alpha - \sin^2\alpha = \ ?` }],
          check: {
            question: r`Если $\sin\alpha = \frac{3}{5}$, $\cos\alpha = \frac{4}{5}$, то $\cos 2\alpha$:`,
            choices: [r`$\frac{1}{5}$`, r`$\frac{7}{25}$`, r`$-\frac{7}{25}$`, r`$\frac{8}{5}$`],
            answerIndex: 1,
            explanation: r`$\cos 2\alpha = \frac{16}{25} - \frac{9}{25} = \frac{7}{25}$. ($\frac{1}{5} = \frac{4}{5} - \frac{3}{5}$ — забыты квадраты, $\frac{8}{5} = 2\cos\alpha$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Найдите $\sin 75^\circ$.
\end{example}
\begin{solution}
$\sin(45^\circ + 30^\circ) = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} + \sqrt{2}}{4} \approx 0{,}966$.
\end{solution}
\begin{example}
Найдите $\cos 105^\circ$.
\end{example}
\begin{solution}
$\cos(60^\circ + 45^\circ) = \frac{1}{2} \cdot \frac{\sqrt{2}}{2} - \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{2} - \sqrt{6}}{4} \approx -0{,}259$ (II четверть — отрицательный ✓).
\end{solution}
\begin{example}
Вычислите $\sin 50^\circ\cos 20^\circ - \cos 50^\circ\sin 20^\circ$.
\end{example}
\begin{solution}
Это $\sin(50^\circ - 20^\circ) = \sin 30^\circ = \frac{1}{2}$.
\end{solution}
\begin{example}
$\cos\alpha = -\frac{3}{5}$, $90^\circ < \alpha < 180^\circ$. Найдите $\sin 2\alpha$.
\end{example}
\begin{solution}
Во II четверти $\sin\alpha > 0$: $\sin\alpha = \frac{4}{5}$. $\ \sin 2\alpha = 2 \cdot \frac{4}{5} \cdot \left(-\frac{3}{5}\right) = -\frac{24}{25}$.
\end{solution}
\begin{example}[уровень экзамена]
$\alpha$ и $\beta$ — острые углы, $\operatorname{tg}\alpha = 2$, $\operatorname{tg}\beta = 3$. Найдите $\alpha + \beta$.
\end{example}
\begin{solution}
$\operatorname{tg}(\alpha + \beta) = \frac{2 + 3}{1 - 2 \cdot 3} = \frac{5}{-5} = -1$. $\ 0^\circ < \alpha + \beta < 180^\circ$ и тангенс равен $-1$ — значит, $\alpha + \beta = 135^\circ$.
\end{solution}`,
      steps: [
        {
          say: r`Лесенка примеров. Первый — вопрос из начала урока: синус семидесяти пяти градусов. Сорок пять плюс тридцать: синус сорока пяти на косинус тридцати плюс косинус сорока пяти на синус тридцати. Результат — корень из шести плюс корень из двух, делённое на четыре. Примерно ноль целых девятьсот шестьдесят шесть тысячных — меньше единицы, всё в порядке!`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`1)\ \ \sin 75^\circ = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} + \sqrt{2}}{4} \approx 0{,}966`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Второй: косинус ста пяти градусов. Шестьдесят плюс сорок пять — косинус суммы, значит, посередине минус! Вычислите и проверьте знак: сто пять градусов — во второй четверти, какой там знак у косинуса?`,
          board: [
            {
              type: 'formula',
              latex: r`2)\ \ \cos 105^\circ = \cos 60^\circ\cos 45^\circ - \sin 60^\circ\sin 45^\circ`,
            },
          ],
          check: {
            question: r`Чему равен $\cos 105^\circ$?`,
            choices: [
              r`$\frac{\sqrt{6} + \sqrt{2}}{4}$`,
              r`$\frac{\sqrt{6} - \sqrt{2}}{4}$`,
              r`$\frac{\sqrt{2} - \sqrt{6}}{4}$`,
              r`$-\frac{\sqrt{6} + \sqrt{2}}{4}$`,
            ],
            answerIndex: 2,
            explanation: r`$\frac{1}{2} \cdot \frac{\sqrt{2}}{2} - \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{2} - \sqrt{6}}{4} \approx -0{,}259$; во II четверти косинус отрицателен ✓. ($\frac{\sqrt{6} - \sqrt{2}}{4} = \cos 75^\circ$ — положителен, знак противоположный; $\frac{\sqrt{6} + \sqrt{2}}{4}$ — в формуле плюс вместо минуса.)`,
          },
        },
        {
          say: r`Третий — чтение формулы справа налево. Синус пятидесяти на косинус двадцати минус косинус пятидесяти на синус двадцати — это ровно синус разности: пятьдесят минус двадцать, синус тридцати градусов, одна вторая. Четвёртый: косинус альфа равен минус трём пятым, альфа во второй четверти. Синус там положителен — четыре пятых. Синус двух альфа — два на четыре пятых на минус три пятых, минус двадцать четыре двадцать пятых.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`3)\ \ \sin 50^\circ\cos 20^\circ - \cos 50^\circ\sin 20^\circ = \sin 30^\circ = \frac{1}{2}`,
            },
            {
              type: 'write',
              text: r`4) $\cos\alpha = -\frac{3}{5}$, II четверть → $\sin\alpha = \frac{4}{5}$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\sin 2\alpha = 2 \cdot \frac{4}{5} \cdot \left(-\frac{3}{5}\right) = -\frac{24}{25}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`И задача уровня экзамена. Альфа и бета — острые углы, тангенс альфа равен двум, тангенс бета — трём. Найдите альфа плюс бета. Формула тангенса суммы: в числителе сумма тангенсов, в знаменателе единица минус их произведение. Затем выберите угол — в каком промежутке лежит сумма двух острых углов?`,
          board: [
            {
              type: 'write',
              text: r`5) $\operatorname{tg}\alpha = 2$, $\ \operatorname{tg}\beta = 3$, $\ \alpha, \beta$ — острые`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\operatorname{tg}(\alpha + \beta) = \frac{2 + 3}{1 - 2 \cdot 3}`,
            },
          ],
          check: {
            question: r`Чему равно $\alpha + \beta$?`,
            choices: [r`$45^\circ$`, r`$135^\circ$`, r`$-45^\circ$`, r`$75^\circ$`],
            answerIndex: 1,
            explanation: r`$\operatorname{tg}(\alpha + \beta) = \frac{5}{-5} = -1$. Сумма двух острых углов лежит между $0^\circ$ и $180^\circ$; угол с тангенсом $-1$ там — $135^\circ$. (У $45^\circ$ тангенс $+1$; $-45^\circ$ — сумма положительных углов не может быть отрицательной.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[ошибка 1]
Почленное «раскрытие»: «$\sin(\alpha + \beta) = \sin\alpha + \sin\beta$», «$\cos 2\alpha = 2\cos\alpha$» — \emph{неверно}. Проверка: $\sin(30^\circ + 60^\circ) = 1$, но $\frac{1}{2} + \frac{\sqrt{3}}{2} \approx 1{,}37$.
\end{remark}
\begin{remark}[ошибка 2]
Путать знак в формуле косинуса: в косинусе суммы — \emph{минус}, в косинусе разности — \emph{плюс}: $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$. А в синусе знак сохраняется.
\end{remark}
\begin{remark}[ошибка 3]
«$\sin 2\alpha = 2\sin\alpha$» — \emph{неверно}: $\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\ 2\sin 30^\circ = 1$. Правильно $2\sin\alpha\cos\alpha$. Кроме того, в $\cos 2\alpha = 1 - 2\sin^2\alpha$ выражение $2\sin^2\alpha \ne (2\sin\alpha)^2$.
\end{remark}`,
      steps: [
        {
          say: r`Теперь типичные ошибки. Первая — почленное «раскрытие». Синус — это не множитель, его нельзя «внести» в скобку. Проверка: синус тридцати плюс шестидесяти — синус девяноста градусов, единица. А сумма синусов — одна целая тридцать семь сотых. Вторая ошибка — перепутать знак в косинусе: в косинусе суммы минус, в косинусе разности плюс — наоборот! А в синусе знак сохраняется.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin(\alpha + \beta) = \sin\alpha + \sin\beta$ ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\sin 90^\circ = 1$, $\ \sin 30^\circ + \sin 60^\circ \approx 1{,}37$`,
              color: RED,
            },
            { type: 'underline', color: RED },
            {
              type: 'write',
              text: r`$\cos(\alpha + \beta)$ — минус, $\ \cos(\alpha - \beta)$ — плюс`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Третья ошибка — записать синус двух альфа как два синуса альфа. Синус шестидесяти градусов — корень из трёх пополам, а два синуса тридцати — единица. Не равны! В формуле косинуса двух альфа тоже будьте внимательны: два синус квадрат — это два, умноженное на квадрат синуса, а не квадрат удвоенного синуса.`,
          board: [
            {
              type: 'write',
              text: r`$\sin 2\alpha = 2\sin\alpha$ ✗: $\ \sin 60^\circ = \frac{\sqrt{3}}{2} \ne 2\sin 30^\circ = 1$`,
              color: RED,
            },
            { type: 'write', text: r`$2\sin^2\alpha \ne (2\sin\alpha)^2$`, color: RED },
            {
              type: 'formula',
              latex: r`\sin 2\alpha = 2\sin\alpha\cos\alpha, \qquad \cos 2\alpha = 1 - 2\sin^2\alpha`,
            },
          ],
        },
        {
          say: r`Давайте проверим. Синус альфа равен одной трети. Найдите косинус двух альфа — выберите подходящую формулу и будьте внимательны с квадратом.`,
          board: [
            {
              type: 'write',
              text: r`$\sin\alpha = \frac{1}{3}$: $\ \cos 2\alpha = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`Если $\sin\alpha = \frac{1}{3}$, то $\cos 2\alpha$:`,
            choices: [r`$\frac{2}{3}$`, r`$\frac{5}{9}$`, r`$\frac{7}{9}$`, r`$-\frac{7}{9}$`],
            answerIndex: 2,
            explanation: r`$\cos 2\alpha = 1 - 2\sin^2\alpha = 1 - 2 \cdot \frac{1}{9} = \frac{7}{9}$. ($\frac{2}{3} = 1 - \frac{1}{3}$ — забыты квадрат и множитель $2$; $\frac{5}{9} = 1 - \left(\frac{2}{3}\right)^2$ — ошибка $(2\sin\alpha)^2$.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$ (доказательство — скалярное произведение).
\item $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$.
\item $\operatorname{tg}(\alpha + \beta) = \frac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}$.
\item $\sin 2\alpha = 2\sin\alpha\cos\alpha$, $\ \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1$.
\item Формулы читаем в обе стороны: раскрываем и сворачиваем.
\end{itemize}
\textbf{Следующие темы:} формулы понижения степени, преобразование суммы в произведение, тригонометрические уравнения.`,
      steps: [
        {
          say: r`Подведём итоги. Главная формула — косинус разности, мы доказали её через скалярное произведение. Остальные следуют из неё: косинус суммы — с минусом, в формулах синуса знак сохраняется. При бета, равном альфа, — формулы двойного угла. Читайте их и слева направо, и справа налево.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Итоги', color: BLUE },
            {
              type: 'formula',
              latex: r`\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta`,
            },
            {
              type: 'formula',
              latex: r`\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta`,
            },
            {
              type: 'formula',
              latex: r`\sin 2\alpha = 2\sin\alpha\cos\alpha, \qquad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Эти формулы — главный инструмент для тригонометрических уравнений и упрощения выражений. В Национальном сертификате почти каждый год есть пример, где формулу нужно прочитать справа налево: увидели в выражении «половинку» формулы — сверните её. Удачи!`,
          board: [
            { type: 'write', text: 'Дальше: понижение степени, уравнения' },
            { type: 'write', text: 'Читайте формулу в обе стороны!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
