import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Digital SAT. Nonlinear functions: quadratic and exponential functions and their graphs — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-adv-nonlinear-func-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Nonlinear Functions: Quadratic and Exponential (Digital SAT)',
    objectives: [
      'Read the vertex, zeros and $y$-intercept from the vertex, factored and standard forms of a quadratic',
      'Find the vertex with $x = -\\frac{b}{2a}$ and the maximum or minimum value of a quadratic function',
      'Recognize exponential functions $f(t) = P \\cdot r^t$, tell growth from decay and interpret $P$ and $r$',
      'Build exponential models from percent change, doubling time and half-life',
      'Avoid SAT traps: the sign of $h$ in vertex form, adding percents, misreading the growth factor',
    ],
    prerequisites: [
      'Function notation $f(x)$',
      'Solving quadratic equations by factoring',
      'Exponents and powers',
      'Percentages',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: evaluating a function',
        goal: 'Refresh substituting a number into a nonlinear function, with correct order of operations',
        keyPoints: [
          '$f(k)$: replace every $x$ by $k$',
          'Exponent before multiplication; $(-2)^2 = 4$',
        ],
        exampleIdeas: ['$f(x) = 2x^2 - 3$, $f(-2) = 5$', '$f(x) = -x^2 + 4$, $f(3) = -5$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Where is the best value?',
        goal: 'A profit model shows that a quadratic has a highest point, and the SAT asks for it',
        keyPoints: ['Profit $P(x) = -(x - 3)^2 + 7$', 'The vertex gives the maximum'],
        exampleIdeas: ['maximum profit $7$ at $x = 3$'],
      },
      {
        id: 'forms',
        kind: 'define',
        title: 'Three forms of a quadratic function',
        goal: 'Define standard, vertex and factored forms and what each one shows at a glance',
        keyPoints: [
          'Standard $ax^2 + bx + c$: $y$-intercept $c$',
          'Vertex $a(x - h)^2 + k$: vertex $(h, k)$',
          'Factored $a(x - r)(x - s)$: zeros $r$, $s$',
          '$a > 0$ opens up, $a < 0$ opens down',
        ],
        exampleIdeas: ['$(x - 1)^2 - 4 = x^2 - 2x - 3 = (x + 1)(x - 3)$'],
      },
      {
        id: 'vertex',
        kind: 'theorem',
        title: 'The vertex and the maximum or minimum',
        goal: 'Find the vertex from standard form and use symmetry',
        keyPoints: [
          'Vertex at $x = -\\frac{b}{2a}$',
          'The vertex lies halfway between the zeros',
          'Minimum if $a > 0$, maximum if $a < 0$',
        ],
        exampleIdeas: ['$x^2 - 6x + 5$: vertex $(3, -4)$', '$-x^2 + 4x + 1$: maximum $5$'],
      },
      {
        id: 'exponential',
        kind: 'define',
        title: 'Exponential functions: growth and decay',
        goal: 'Define $f(t) = P \\cdot r^t$ and contrast it with linear functions',
        keyPoints: [
          '$P$ is the initial value, $r$ the growth factor',
          '$r > 1$ growth, $0 < r < 1$ decay',
          'Linear adds the same amount; exponential multiplies by the same factor',
        ],
        exampleIdeas: ['$2^x$ versus $0.5^x$', '$500(0.8)^t$ loses $20\\%$ per year'],
      },
      {
        id: 'models',
        kind: 'method',
        title: 'Building exponential models',
        goal: 'Write models from percent change, doubling time and half-life',
        keyPoints: [
          'Percent change: $r = 1 \\pm \\frac{p}{100}$',
          'Doubling every $d$ units: $P \\cdot 2^{t/d}$',
        ],
        exampleIdeas: [
          '$2000(1.05)^t$',
          '$20000(0.85)^t$',
          '300 bacteria doubling every 3 hours: 4800 after 12 hours',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: vertex form → standard form → factored form → half-life → finding $a$',
        keyPoints: [
          'Minimum from vertex form',
          'Minimum from standard form',
          'Vertex from the zeros',
          'Half-life model',
          'Determine $a$ from the vertex and a point',
        ],
        exampleIdeas: [
          '$2(x + 3)^2 - 7$: minimum $-7$',
          '$2x^2 - 12x + 11$: minimum $-7$',
          '$(x - 2)(x + 6)$: vertex $(-2, -16)$',
          '640 mg, half-life 5 h: 40 mg after 20 h',
          'vertex $(2, -3)$ through $(4, 5)$: $f(0) = 5$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the classic errors with vertex form and with exponential models',
        keyPoints: [
          '$(x + 3)^2$ means $h = -3$',
          'Successive percent changes multiply, they do not add',
          '$r = 0.85$ means a $15\\%$ decrease',
        ],
        exampleIdeas: ['$1.1^3 = 1.331$', '$1.1^2 = 1.21$'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main facts about quadratic and exponential functions',
        keyPoints: [
          'Each form of a quadratic shows something at a glance: standard form the $y$-intercept, vertex form $a(x - h)^2 + k$ the vertex $(h, k)$, factored form the zeros.',
          'The vertex is at $x = -\\frac{b}{2a}$, halfway between the zeros, and gives the minimum when $a > 0$ and the maximum when $a < 0$.',
          'An exponential function $P \\cdot r^t$ multiplies by $r$ each step, with $r = 1 \\pm \\frac{p}{100}$ for a percent change, so successive changes multiply rather than add.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`To evaluate $f(k)$, replace \emph{every} $x$ in the formula by $k$, in parentheses, and follow the order of operations: powers first, then multiplication, then addition.
\begin{example}
If $f(x) = 2x^2 - 3$, then $f(-2) = 2 \cdot (-2)^2 - 3 = 2 \cdot 4 - 3 = 5$.
\end{example}
\begin{remark}
$(-2)^2 = 4$, but $-2^2 = -4$. Writing the parentheses prevents this sign error.
\end{remark}`,
      steps: [
        {
          say: r`Welcome! Nonlinear functions — quadratics and exponentials — are a big part of the Advanced Math domain of the SAT. Warm-up: if $f(x) = 2x^2 - 3$, what is $f(-2)$? Replace $x$ by $-2$ in parentheses: two times four minus three is 5.`,
          board: [
            { type: 'write', text: r`$f(x) = 2x^2 - 3$`, color: BLUE },
            { type: 'write', text: r`$f(-2) = 2 \cdot (-2)^2 - 3$` },
            { type: 'write', text: r`$= 2 \cdot 4 - 3 = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Why the parentheses? Because $(-2)^2$ is plus 4, while $-2^2$ means minus four. Many points are lost on exactly this sign. Exponent first, then multiply, then add.`,
          board: [
            { type: 'write', text: r`$(-2)^2 = 4$, but $-2^2 = -4$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Your turn. Here the minus sign stands in front of $x^2$ — so it is NOT squared. Compute $f(3)$.`,
          board: [{ type: 'write', text: r`$f(x) = -x^2 + 4$, $f(3) = \ ?$`, color: RED }],
          check: {
            question: r`If $f(x) = -x^2 + 4$, what is $f(3)$?`,
            choices: [r`$-5$`, r`$13$`, r`$-2$`, r`$1$`],
            answerIndex: 0,
            explanation: r`$f(3) = -(3^2) + 4 = -9 + 4 = -5$. The answer $13$ comes from squaring $-3$ instead of taking the opposite of $9$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A store's daily profit, in hundreds of dollars, is $P(x) = -(x - 3)^2 + 7$, where $x$ is the price of an item in dollars. What price gives the greatest profit, and what is that profit?
\end{example}
\begin{solution}
$(x - 3)^2 \ge 0$, so $P(x) \le 7$, with equality only at $x = 3$. The maximum profit is $7$ hundred dollars, at a price of $3$ dollars. The point $(3, 7)$ is the \textbf{vertex} of the parabola.
\end{solution}`,
      steps: [
        {
          say: r`Why do we care about quadratics? Look at this profit model: $P(x) = -(x - 3)^2 + 7$. Price too low — little money per item; price too high — nobody buys. Somewhere in between is the best price. The SAT asks exactly this: where is the maximum?`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '-(x - 3)^2 + 7', color: BLUE },
            { type: 'point', at: [3, 7], label: 'vertex (3, 7)' },
          ],
        },
        {
          say: r`The square $(x - 3)^2$ is never negative, so we always subtract something from 7 — except at $x = 3$, where we subtract zero. So the maximum profit is 7 at the price 3. The top of the parabola is called the vertex.`,
          board: [
            { type: 'write', text: r`$(x - 3)^2 \ge 0 \Rightarrow P(x) \le 7$` },
            { type: 'write', text: r`max $P = 7$ at $x = 3$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. forms */
    {
      materialLatex: r`A \textbf{quadratic function} can be written in three equivalent forms.
\begin{definition}
\begin{itemize}
\item \textbf{Standard form} $f(x) = ax^2 + bx + c$: the $y$-intercept is $(0, c)$.
\item \textbf{Vertex form} $f(x) = a(x - h)^2 + k$: the vertex is $(h, k)$.
\item \textbf{Factored form} $f(x) = a(x - r)(x - s)$: the zeros ($x$-intercepts) are $r$ and $s$.
\end{itemize}
If $a > 0$ the parabola opens upward and the vertex is the minimum; if $a < 0$ it opens downward and the vertex is the maximum.
\end{definition}
\begin{example}
$f(x) = (x - 1)^2 - 4 = x^2 - 2x - 3 = (x + 1)(x - 3)$: vertex $(1, -4)$, $y$-intercept $-3$, zeros $-1$ and $3$.
\end{example}
\begin{remark}
SAT questions often ask "which equivalent form displays the minimum value (or the zeros) as a constant or coefficient". Match the feature to the form.
\end{remark}`,
      steps: [
        {
          say: r`One parabola, three ways to write it. Standard form shows the $y$-intercept $c$. Vertex form $a(x - h)^2 + k$ shows the vertex $(h, k)$. Factored form shows the zeros. And the sign of $a$ says whether the parabola opens up or down.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`standard $ax^2 + bx + c$ → $y$-intercept $c$` },
            { type: 'write', text: r`vertex $a(x - h)^2 + k$ → vertex $(h, k)$` },
            { type: 'write', text: r`factored $a(x - r)(x - s)$ → zeros $r, s$` },
            { type: 'write', text: r`$a > 0$ opens up (min), $a < 0$ down (max)`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Look at one function in all three forms: $(x - 1)^2 - 4$, $x^2 - 2x - 3$ and $(x + 1)(x - 3)$. On the graph: the vertex $(1, -4)$, the $y$-intercept $-3$, and the zeros $-1$ and $3$. Each form hands you one of these for free.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x - 3', color: BLUE },
            { type: 'point', at: [1, -4], label: 'vertex (1, -4)' },
            { type: 'point', at: [0, -3], label: 'c = -3' },
            { type: 'point', at: [-1, 0], label: '-1' },
            { type: 'point', at: [3, 0], label: '3' },
          ],
        },
        {
          say: r`Now a real SAT question type. You do not need to expand anything — just ask yourself which form shows the minimum value as a number in the formula.`,
          board: [
            { type: 'write', text: r`$g(x) = x^2 + 4x - 5$: show the minimum?`, color: BLUE },
          ],
          check: {
            question: r`Which equivalent form of $g(x) = x^2 + 4x - 5$ displays the minimum value of $g$ as a constant?`,
            choices: [
              r`$(x + 2)^2 - 9$`,
              r`$(x + 5)(x - 1)$`,
              r`$x(x + 4) - 5$`,
              r`$(x - 2)^2 - 9$`,
            ],
            answerIndex: 0,
            explanation: r`$(x + 2)^2 - 9 = x^2 + 4x + 4 - 9 = x^2 + 4x - 5$ ✓. In vertex form the minimum is $k = -9$. The factored form shows the zeros instead, and $(x - 2)^2 - 9$ is not equivalent.`,
          },
        },
      ],
    },
    /* 4. vertex */
    {
      materialLatex: r`\begin{theorem}[vertex of a parabola]
The vertex of $f(x) = ax^2 + bx + c$ has $x$-coordinate
\[ x = -\frac{b}{2a}. \]
Its $y$-coordinate is $f\!\left(-\frac{b}{2a}\right)$, the minimum value of $f$ if $a > 0$ and the maximum value if $a < 0$.
\end{theorem}
\begin{proof}
Complete the square: $ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}$. The square is smallest (zero) at $x = -\frac{b}{2a}$.
\end{proof}
\begin{property}[symmetry]
A parabola is symmetric about the vertical line through its vertex. Hence the vertex lies halfway between the two zeros: $x = \frac{r + s}{2}$.
\end{property}
\begin{example}
$f(x) = x^2 - 6x + 5$: $x = \frac{6}{2} = 3$, $f(3) = 9 - 18 + 5 = -4$. The zeros are $1$ and $5$, and indeed $\frac{1 + 5}{2} = 3$.
\end{example}`,
      steps: [
        {
          say: r`What if the function is in standard form? Then use the vertex formula: $x = -\frac{b}{2a}$. It comes from completing the square. Plug that $x$ back into the function to get the minimum or maximum value.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Vertex of $ax^2 + bx + c$', color: BLUE },
            { type: 'formula', latex: r`x_v = -\frac{b}{2a}, \qquad y_v = f(x_v)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: $f(x) = x^2 - 6x + 5$. Here $x_v = \frac{6}{2} = 3$, and $f(3) = 9 - 18 + 5 = -4$. Since $a = 1$ is positive, the parabola opens up and $-4$ is the minimum value.`,
          board: [
            { type: 'write', text: r`$f(x) = x^2 - 6x + 5$` },
            { type: 'write', text: r`$x_v = -\frac{-6}{2 \cdot 1} = 3$` },
            { type: 'write', text: r`$f(3) = 9 - 18 + 5 = -4$ (minimum)`, color: GREEN },
          ],
        },
        {
          say: r`Here is a second route, using symmetry. The parabola is a mirror image about the vertical line through the vertex. The zeros of $x^2 - 6x + 5$ are 1 and 5, and the vertex sits exactly halfway: at 3. Same answer, and often faster.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 6*x + 5', color: BLUE },
            { type: 'line', from: [3, -5], to: [3, 6], color: RED },
            { type: 'point', at: [1, 0], label: '1' },
            { type: 'point', at: [5, 0], label: '5' },
            { type: 'point', at: [3, -4], label: '(3, -4)' },
            { type: 'write', text: r`$x_v = \frac{1 + 5}{2} = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Now you. This parabola opens downward because $a = -1$, so the vertex gives a maximum. Find it. In Desmos you could also graph the function and click the top point to confirm.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$g(x) = -x^2 + 4x + 1$: maximum?`, color: BLUE },
          ],
          check: {
            question: r`What is the maximum value of $g(x) = -x^2 + 4x + 1$?`,
            choices: [r`$5$`, r`$2$`, r`$1$`, r`$13$`],
            answerIndex: 0,
            explanation: r`$x_v = -\frac{4}{2 \cdot (-1)} = 2$ and $g(2) = -4 + 8 + 1 = 5$. The choice $2$ is the $x$-coordinate of the vertex, not the maximum value.`,
          },
        },
      ],
    },
    /* 5. exponential */
    {
      materialLatex: r`\begin{definition}
An \textbf{exponential function} has the form
\[ f(t) = P \cdot r^t, \qquad P > 0,\ r > 0,\ r \ne 1. \]
$P = f(0)$ is the \textbf{initial value} and $r$ is the \textbf{growth factor}: each time $t$ increases by $1$, the value is multiplied by $r$.
\end{definition}
\begin{itemize}
\item $r > 1$: \textbf{exponential growth} (by $(r - 1) \cdot 100\%$ per step);
\item $0 < r < 1$: \textbf{exponential decay} (by $(1 - r) \cdot 100\%$ per step).
\end{itemize}
\begin{remark}[linear versus exponential]
A linear function \emph{adds} the same amount each step: $2, 4, 6, 8, \dots$ An exponential function \emph{multiplies} by the same factor: $2, 4, 8, 16, \dots$ Eventually exponential growth overtakes any linear growth.
\end{remark}
\begin{example}
$V(t) = 500(0.8)^t$ starts at $500$ and decreases by $20\%$ each year.
\end{example}`,
      steps: [
        {
          say: r`Now the second family: exponential functions, $f(t) = P \cdot r^t$. $P$ is the starting value — plug in $t = 0$ and you get $P$. And $r$ is the growth factor: every step, the value is multiplied by $r$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Exponential function', color: BLUE },
            { type: 'formula', latex: r`f(t) = P \cdot r^t` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$P = f(0)$ initial value, $r$ = growth factor` },
            { type: 'write', text: r`$r > 1$ growth, $0 < r < 1$ decay` },
          ],
        },
        {
          say: r`See the difference on the graph. In blue, $2^x$ doubles at every step — 1, 2, 4, 8 — and shoots up. In red, $0.5^x$ halves at every step and creeps toward zero. Both start at the point $(0, 1)$, because anything to the power zero is 1. Compare with linear: linear adds, exponential multiplies.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2^x', color: BLUE },
            { type: 'plot', expr: '0.5^x', color: RED },
            { type: 'point', at: [0, 1], label: '(0, 1)' },
            { type: 'point', at: [2, 4], label: '(2, 4)' },
            { type: 'write', text: 'linear: + same amount; exponential: × same factor' },
          ],
        },
        {
          say: r`Quick interpretation question, very typical on the SAT. Look at the factor $0.8$. Is it growth or decay, and by how much per year?`,
          board: [{ type: 'write', text: r`$V(t) = 500(0.8)^t$, $t$ in years`, color: BLUE }],
          check: {
            question: r`The value of a machine is modeled by $V(t) = 500(0.8)^t$, where $t$ is in years. Which statement is true?`,
            choices: [
              r`The value decreases by $20\%$ each year`,
              r`The value decreases by $80\%$ each year`,
              r`The value decreases by $0.8$ each year`,
              r`The value increases by $80\%$ each year`,
            ],
            answerIndex: 0,
            explanation: r`Multiplying by $0.8$ keeps $80\%$ of the value, so $20\%$ is lost each year. A decrease by a fixed amount like $0.8$ would be linear, not exponential.`,
          },
        },
      ],
    },
    /* 6. models */
    {
      materialLatex: r`\begin{rule}[building exponential models]
\begin{itemize}
\item Growth by $p\%$ per period: $f(t) = P\left(1 + \frac{p}{100}\right)^t$.
\item Decay by $p\%$ per period: $f(t) = P\left(1 - \frac{p}{100}\right)^t$.
\item Doubling every $d$ time units: $f(t) = P \cdot 2^{t/d}$; halving (half-life $d$): $f(t) = P \cdot \left(\frac{1}{2}\right)^{t/d}$.
\end{itemize}
\end{rule}
\begin{example}
A town of $2000$ people grows $5\%$ per year: $P(t) = 2000(1.05)^t$. A car worth $20000$ dollars loses $15\%$ of its value per year: $V(t) = 20000(0.85)^t$.
\end{example}
\begin{example}
$300$ bacteria double every $3$ hours. After $12$ hours there are $\frac{12}{3} = 4$ doublings: $300 \cdot 2^4 = 4800$.
\end{example}`,
      steps: [
        {
          say: r`How do we build a model? For a percent change, convert it to a multiplier. Growth by 5 percent: multiply by 1.05 each year. Loss of 15 percent: keep 85 percent, so multiply by 0.85. So a town of 2000 growing 5 percent a year is $2000(1.05)^t$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`growth $p\%$: $r = 1 + \frac{p}{100}$; decay: $r = 1 - \frac{p}{100}$`,
              color: BLUE,
            },
            { type: 'write', text: r`town: $2000(1.05)^t$` },
            { type: 'write', text: r`car: $20000(0.85)^t$` },
          ],
        },
        {
          say: r`Doubling-time problems: 300 bacteria double every 3 hours. How many after 12 hours? First count the doublings: 12 divided by 3 is 4. Then multiply by 2 four times: $300 \cdot 2^4 = 4800$. In general the exponent is $\frac{t}{d}$.`,
          board: [
            { type: 'write', text: r`doubling every $d$: $P \cdot 2^{t/d}$`, color: BLUE },
            { type: 'write', text: r`$12 \div 3 = 4$ doublings` },
            { type: 'write', text: r`$300 \cdot 2^4 = 300 \cdot 16 = 4800$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Your turn. Same idea, but tripling. First count how many times the population triples, then multiply.`,
          board: [{ type: 'write', text: '200 cells, triple every 4 h; after 8 h?', color: BLUE }],
          check: {
            question: r`A colony of $200$ cells triples every $4$ hours. How many cells are there after $8$ hours?`,
            choices: [r`$1800$`, r`$600$`, r`$5400$`, r`$1600$`],
            answerIndex: 0,
            explanation: r`$8 \div 4 = 2$ triplings, so $200 \cdot 3^2 = 200 \cdot 9 = 1800$. The choice $600$ counts only one tripling.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
What is the minimum value of $f(x) = 2(x + 3)^2 - 7$?
\end{example}
\begin{solution}
Vertex form with $h = -3$, $k = -7$ and $a = 2 > 0$. The minimum value is $-7$, at $x = -3$.
\end{solution}
\begin{example}
What is the minimum value of $f(x) = 2x^2 - 12x + 11$?
\end{example}
\begin{solution}
$x_v = -\frac{-12}{2 \cdot 2} = 3$, $f(3) = 18 - 36 + 11 = -7$.
\end{solution}
\begin{example}
Find the vertex of $f(x) = (x - 2)(x + 6)$.
\end{example}
\begin{solution}
The zeros are $2$ and $-6$, so $x_v = \frac{2 + (-6)}{2} = -2$ and $f(-2) = (-4)(4) = -16$. The vertex is $(-2, -16)$.
\end{solution}
\begin{example}[half-life]
A $640$ mg dose of a medicine has a half-life of $5$ hours. How much remains after $20$ hours?
\end{example}
\begin{solution}
$\frac{20}{5} = 4$ halvings: $640 \cdot \left(\frac{1}{2}\right)^4 = \frac{640}{16} = 40$ mg.
\end{solution}
\begin{example}[SAT hard]
A parabola has vertex $(2, -3)$ and passes through $(4, 5)$. If $f$ is its function, find $f(0)$.
\end{example}
\begin{solution}
$f(x) = a(x - 2)^2 - 3$. From $f(4) = 5$: $4a - 3 = 5$, so $a = 2$. Then $f(0) = 2 \cdot 4 - 3 = 5$. (By symmetry about $x = 2$ we could also see $f(0) = f(4) = 5$ immediately.)
\end{solution}`,
      steps: [
        {
          say: r`Example ladder. First: the minimum of $f(x) = 2(x + 3)^2 - 7$. It is already in vertex form, $a = 2$ is positive, so the minimum is simply $k = -7$, reached at $x = -3$ — note the sign flip! Five seconds.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $f(x) = 2(x + 3)^2 - 7$`, color: BLUE },
            { type: 'write', text: r`$h = -3$, $k = -7$, $a = 2 > 0$` },
            { type: 'write', text: r`minimum $-7$ at $x = -3$`, color: GREEN },
          ],
        },
        {
          say: r`Second: the same question in standard form, $f(x) = 2x^2 - 12x + 11$. Vertex formula: $x_v = \frac{12}{4} = 3$. Then $f(3) = 18 - 36 + 11 = -7$. The minimum value is $-7$.`,
          board: [
            { type: 'write', text: r`2) $f(x) = 2x^2 - 12x + 11$`, color: BLUE },
            { type: 'write', text: r`$x_v = -\frac{-12}{2 \cdot 2} = 3$` },
            { type: 'write', text: r`$f(3) = 18 - 36 + 11 = -7$`, color: GREEN },
          ],
        },
        {
          say: r`Third: factored form, $f(x) = (x - 2)(x + 6)$. The zeros are 2 and $-6$; the vertex is halfway, at $x = -2$. Plug in: $(-4)(4) = -16$. So the vertex is $(-2, -16)$ — no expanding needed.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $f(x) = (x - 2)(x + 6)$`, color: BLUE },
            { type: 'write', text: r`zeros $2$, $-6$; $x_v = \frac{2 + (-6)}{2} = -2$` },
            { type: 'write', text: r`$f(-2) = (-4)(4) = -16$` },
            { type: 'write', text: r`vertex $(-2, -16)$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Fourth, an exponential: 640 milligrams of a medicine, half-life 5 hours. After 20 hours? Count halvings: 20 divided by 5 is 4. Halve four times: 320, 160, 80, 40. So 40 milligrams remain.`,
          board: [
            { type: 'write', text: r`4) $640$ mg, half-life $5$ h, after $20$ h?`, color: BLUE },
            { type: 'write', text: r`$20 \div 5 = 4$ halvings` },
            {
              type: 'write',
              text: r`$640 \cdot \left(\frac{1}{2}\right)^4 = \frac{640}{16} = 40$ mg`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`SAT-hard: a parabola with vertex $(2, -3)$ passes through $(4, 5)$; find $f(0)$. Start with vertex form, $a(x - 2)^2 - 3$. The point gives $4a - 3 = 5$, so $a = 2$, and $f(0) = 8 - 3 = 5$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) vertex $(2, -3)$, through $(4, 5)$; $f(0) = ?$`,
              color: BLUE,
            },
            { type: 'write', text: r`$f(x) = a(x - 2)^2 - 3$` },
            { type: 'write', text: r`$f(4) = 4a - 3 = 5 \Rightarrow a = 2$` },
            { type: 'write', text: r`$f(0) = 2 \cdot 4 - 3 = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Did you notice a shortcut? The points with $x = 0$ and $x = 4$ are both two units from the axis $x = 2$, so by symmetry they have the same height. Use the same idea on this one.`,
          board: [
            { type: 'write', text: r`symmetry: $f(2 - d) = f(2 + d)$`, color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`A parabola has vertex $(1, 4)$ and passes through $(3, 0)$. At what other point does it cross the $x$-axis?`,
            choices: [r`$(-1, 0)$`, r`$(-3, 0)$`, r`$(1, 0)$`, r`$(5, 0)$`],
            answerIndex: 0,
            explanation: r`The axis of symmetry is $x = 1$. The zero $x = 3$ is $2$ units to the right, so the other zero is $2$ units to the left: $x = -1$. Check: $f(x) = -(x - 1)^2 + 4$ gives $f(-1) = -4 + 4 = 0$ ✓.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: the sign of $h$]
In $f(x) = 2(x + 3)^2 - 7$ the vertex is $(-3, -7)$, not $(3, -7)$: $(x + 3) = (x - (-3))$.
\end{remark}
\begin{remark}[mistake 2: adding percents]
A $10\%$ increase per year for $3$ years is not $30\%$: $1.1^3 = 1.331$, a $33.1\%$ increase.
\end{remark}
\begin{remark}[mistake 3: reading the factor]
In $20000(0.85)^t$ the value \emph{decreases} by $15\%$ per year; $85\%$ is what remains.
\end{remark}
\begin{remark}[mistake 4: linear or exponential?]
"Increases by $6$ each year" is linear ($+6$). "Increases by $6\%$ each year" is exponential ($\times 1.06$).
\end{remark}`,
      steps: [
        {
          say: r`The traps. Trap one: the sign in vertex form. In $2(x + 3)^2 - 7$, the vertex is at $x = -3$, because $x + 3$ is $x$ minus negative 3. The SAT always puts $(3, -7)$ among the choices.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2(x + 3)^2 - 7$: vertex $(3, -7)$ ✗`, color: RED },
            { type: 'write', text: r`$(x + 3) = (x - (-3))$: vertex $(-3, -7)$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Trap two: adding percents. Growth of 10 percent a year for three years is not 30 percent — we multiply: $1.1^3 = 1.331$, so 33.1 percent. Trap three: in $0.85^t$, the loss is 15 percent, not 85. And trap four: "by 6" is linear, "by 6 percent" is exponential.`,
          board: [
            { type: 'write', text: r`$10\%$ for 3 years: $30\%$ ✗`, color: RED },
            { type: 'write', text: r`$1.1^3 = 1.331$: $33.1\%$ ✓`, color: GREEN },
            { type: 'write', text: r`$0.85^t$: loses $15\%$, keeps $85\%$` },
            {
              type: 'write',
              text: r`"+6 each year" linear; "+6% each year" exponential`,
              color: RED,
            },
          ],
        },
        {
          say: r`Check yourself on trap two. An investment grows by 10 percent each year. By what percent has it grown in total after two years?`,
          board: [{ type: 'write', text: r`$+10\%$ per year, 2 years: total?`, color: BLUE }],
          check: {
            question: r`An investment grows by $10\%$ each year. By what percent has it grown after $2$ years?`,
            choices: [r`$21\%$`, r`$20\%$`, r`$11\%$`, r`$100\%$`],
            answerIndex: 0,
            explanation: r`$1.1^2 = 1.21$, so the total growth is $21\%$. In the second year the $10\%$ is taken of a larger amount, which adds the extra $1\%$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Standard form $ax^2 + bx + c$ shows the $y$-intercept; vertex form $a(x - h)^2 + k$ shows the vertex $(h, k)$; factored form $a(x - r)(x - s)$ shows the zeros.
\item Vertex: $x = -\frac{b}{2a}$, or halfway between the zeros; minimum if $a > 0$, maximum if $a < 0$.
\item Exponential $f(t) = P \cdot r^t$: $P$ initial value, $r$ growth factor; $r = 1 \pm \frac{p}{100}$ for a $p\%$ change.
\item Doubling time $d$: $P \cdot 2^{t/d}$; half-life $d$: $P \cdot \left(\frac{1}{2}\right)^{t/d}$.
\item Successive percent changes multiply.
\end{itemize}
\textbf{Next topics:} percentages and ratios in the Problem Solving and Data Analysis domain, where the same multipliers appear again.`,
      steps: [
        {
          say: r`Let us sum up. A quadratic has three useful forms: standard shows the $y$-intercept, vertex form shows the vertex, factored shows the zeros. The vertex is at minus $b$ over $2a$, or halfway between the zeros, and it gives the min or the max.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$a(x - h)^2 + k$ → vertex $(h, k)$` },
            { type: 'write', text: r`$x_v = -\frac{b}{2a}$ = midpoint of the zeros` },
            { type: 'write', text: r`$a > 0$ min, $a < 0$ max` },
          ],
        },
        {
          say: r`Exponential functions multiply by the same factor every step: $P \cdot r^t$, with $r = 1$ plus or minus the percent. Count doublings or halvings with $t$ over $d$. Next we dive deeper into percentages and ratios. Excellent work today!`,
          board: [
            { type: 'formula', latex: r`f(t) = P \cdot r^t, \quad r = 1 \pm \frac{p}{100}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`doubling: $P \cdot 2^{t/d}$` },
          ],
        },
      ],
    },
  ],
};
