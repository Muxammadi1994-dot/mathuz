import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 10. Concept lesson: logarithmic equations and the domain — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s2',
  conceptId: 'g10-log-equations',
  locale: 'en',
  grade: 10,
  plan: {
    title: 'Logarithmic Equations',
    objectives: [
      'Solve the simplest logarithmic equation from the definition',
      'Justify the step log_a f = log_a g ⇔ f = g > 0',
      'Use the laws of logarithms to reduce an equation to a single logarithm',
      'Use substitution and change of base',
      'Always write down the domain and check the roots',
    ],
    prerequisites: [
      'The definition and laws of logarithms',
      'The graph of the logarithmic function',
      'Quadratic equations',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the logarithm and its laws',
        goal: 'Review the definition, the conditions and the main laws',
        keyPoints: [
          'log_a b = c ⇔ a^c = b',
          'a > 0, a ≠ 1, b > 0',
          'log(xy) = log x + log y, log x^k = k log x',
        ],
        exampleIdeas: ['log₂ 32 = 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How many times stronger is the noise?',
        goal: 'Show the need to find an unknown inside a logarithm',
        keyPoints: ['L = 10 log(I/I₀)', '80 dB: log x = 8'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Solving from the definition',
        goal: 'The simplest equations; one intersection on the graph',
        keyPoints: [
          'log₂ x = 2 → x = 4',
          'y = log₂ x and y = 2 — one point',
          'log₂(x + 1) + log₂(x + 3) = 3 → x = 1; −5 ?',
        ],
        exampleIdeas: ['log₃(x − 1) = 2 → x = 10'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Equivalent transformations',
        goal: 'Prove log_a f = log_a g ⇔ f = g > 0 using monotonicity; the laws widen the domain',
        keyPoints: [
          'log_a f = c ⇔ f = a^c',
          'log_a f = log_a g ⇔ f = g > 0',
          'log f + log g = log(fg) — the domain widens',
        ],
        exampleIdeas: ['log₅(2x − 1) = log₅(x + 3) → x = 4'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Methods of solving',
        goal: 'Domain → one logarithm → solve → check; substitution',
        keyPoints: ['The algorithm', 'log₂²x − 3 log₂x + 2 = 0, t = log₂ x', 'Change of base'],
        exampleIdeas: ['log²x − log x − 2 = 0 → 100 and 0.1'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Definition → equal bases → a sum → different bases → an unknown base',
        keyPoints: [
          'log₂(3x − 1) = 3',
          'log₃(x² − 4x) = log₃(2x − 5)',
          'log₂(x + 1) + log₂(x + 3) = 3',
          'log₂ x + log₄ x = 6',
          'log_x(x + 6) = 2',
        ],
        exampleIdeas: ['x = 3', 'x = 5', 'x = 1', 'x = 16', 'x = 3'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Forgetting the domain, the logarithm of a sum, losing a root in log x² = 2 log x',
        keyPoints: [
          'Including x = −5 in the answer',
          'log(f + g) = log f + log g ✗',
          'log₃ x² = 2 → x = ±3',
        ],
        exampleIdeas: ['log₃ x² = 2'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the method together',
        keyPoints: [
          'log_a f = c ⇔ f = a^c.',
          'log_a f = log_a g ⇔ f = g > 0.',
          'The domain first, the check at the end.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
For $a > 0$, $a \ne 1$, $b > 0$, the number $\log_a b$ is the exponent to which $a$ must be raised to get $b$: $\log_a b = c \iff a^c = b$.
\end{definition}
The laws ($x, y > 0$): $\ \log_a(xy) = \log_a x + \log_a y$, $\ \log_a \frac{x}{y} = \log_a x - \log_a y$, $\ \log_a x^k = k\log_a x$, $\ \log_{a^m} x = \frac{1}{m}\log_a x$. The common logarithm: $\log x = \log_{10} x$.`,
      steps: [
        {
          say: r`Hello! Today we'll solve logarithmic equations. First, let's recall the definition: the logarithm of b to base a is the exponent to which a must be raised to get b. Two main conditions: the base is positive and not equal to one, and the number inside the logarithm is positive. Today this condition is the main character.`,
          board: [
            { type: 'write', text: 'The logarithm', color: BLUE },
            { type: 'formula', latex: r`\log_a b = c \iff a^c = b` },
            { type: 'write', text: r`$a > 0$, $\ a \ne 1$, $\ b > 0$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The laws: the log of a product is the sum of the logs, the log of a quotient is the difference, and the log of a power is the exponent times the log. If the base is a power, its exponent comes out in front as a reciprocal: the log to base four is half the log to base two.`,
          board: [
            {
              type: 'formula',
              latex: r`\log_a(xy) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y`,
            },
            {
              type: 'formula',
              latex: r`\log_a x^k = k \log_a x, \qquad \log_{a^m} x = \frac{1}{m}\log_a x`,
            },
          ],
        },
        {
          say: r`Let's check. What is the log of thirty-two to base two?`,
          board: [{ type: 'formula', latex: r`\log_2 32 = \ ?` }],
          check: {
            question: r`What is $\log_2 32$?`,
            choices: ['$16$', '$5$', '$6$', r`$\frac{1}{5}$`],
            answerIndex: 1,
            explanation: r`$2^5 = 32$, so $\log_2 32 = 5$. ($16 = 32 : 2$ — a logarithm is not division.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Sound level in decibels is computed by the formula $L = 10\log\frac{I}{I_0}$ ($I_0$ is the intensity of the quietest audible sound). On a busy street, $L = 80$ dB. How many times greater than $I_0$ is the intensity of the street noise?
\end{example}
Letting $x = \frac{I}{I_0}$, we get $10\log x = 80$, $\ \log x = 8$. The unknown is inside a logarithm — this is a \textbf{logarithmic equation}. By the definition, $x = 10^8$: one hundred million times!`,
      steps: [
        {
          say: r`A real-life problem. Sound level is measured in decibels: ten times the common log of the ratio of I to I zero. On a busy street it's eighty decibels. How many times stronger is the street noise than the quietest audible sound? The unknown number is inside a logarithm.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`L = 10 \log \frac{I}{I_0}` },
            { type: 'write', text: r`$L = 80$ dB: $\ \frac{I}{I_0} = x = \ ?$`, color: RED },
          ],
        },
        {
          say: r`Let's call the unknown x: ten log x equals eighty, that is, log x equals eight. An equation with the unknown inside a logarithm is called logarithmic. By the definition, x is ten to the eighth power — one hundred million times! This is the simplest case. More complicated equations hide a trap — today we'll find it.`,
          board: [
            {
              type: 'formula',
              latex: r`10\log x = 80 \;\Rightarrow\; \log x = 8 \;\Rightarrow\; x = 10^8`,
            },
            { type: 'underline', color: GREEN },
            {
              type: 'write',
              text: 'The unknown inside a logarithm — a logarithmic equation',
              color: BLUE,
            },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`The simplest equations are solved from the definition: $\log_2 x = 2 \iff x = 2^2 = 4$; $\ \log_3(x - 1) = 2 \iff x - 1 = 9$, $x = 10$. On the graph, $y = \log_2 x$ is increasing and takes each value once — it meets the line $y = 2$ at one point $(4, 2)$.

Now something harder: $\log_2(x + 1) + \log_2(x + 3) = 3$. By the product law, $\log_2\big((x + 1)(x + 3)\big) = 3$, $(x + 1)(x + 3) = 8$, $x^2 + 4x - 5 = 0$, $x = 1$ or $x = -5$. But at $x = -5$ we get $\log_2(-4)$, which is undefined! Where did the extraneous root come from?`,
      steps: [
        {
          say: r`Let's start with the simplest equation: the log of x to base two equals two. By the definition, x is two squared, four. Look at the graph: the graph of the logarithm is increasing and meets the line y equals two at one point — four, two. So an equation like this always has exactly one root.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'log(x) / log(2)', color: BLUE },
            { type: 'plot', expr: '2', color: RED },
            { type: 'point', at: [4, 2], label: '(4, 2)' },
            { type: 'write', text: r`$\log_2 x = 2 \iff x = 2^2 = 4$`, color: GREEN },
          ],
        },
        {
          say: r`Now a harder equation: the log to base two of x plus one, plus the log of x plus three, equals three. We turn the sum of logs into the log of a product. The product equals eight — a quadratic equation with roots one and negative five. Let's check negative five: x plus one is negative four, and the logarithm of a negative number doesn't exist! Negative five is an extraneous root. The point is that a product is also positive when both numbers are negative — the law widened the domain.`,
          board: [
            { type: 'formula', latex: r`\log_2(x + 1) + \log_2(x + 3) = 3` },
            { type: 'formula', latex: r`(x + 1)(x + 3) = 8 \;\Rightarrow\; x^2 + 4x - 5 = 0` },
            { type: 'write', text: r`$x = 1$ ✓; $\ x = -5$: $\log_2(-4)$ ✗`, color: RED },
            { type: 'write', text: r`$(-4)(-2) = 8 > 0$ — the domain widened`, color: GRAY },
          ],
        },
        {
          say: r`Now solve one yourself from the definition: the log to base three of x minus one equals two.`,
          board: [{ type: 'formula', latex: r`\log_3(x - 1) = 2` }],
          check: {
            question: r`The root of $\log_3(x - 1) = 2$:`,
            choices: ['$7$', '$10$', '$9$', '$8$'],
            answerIndex: 1,
            explanation: r`$x - 1 = 3^2 = 9$, $\ x = 10$. ($7$: $x - 1 = 3 \cdot 2$ — multiplication instead of a power; $9$: forgot to add one.)`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}
Let $a > 0$, $a \ne 1$. Then
\[ \log_a f(x) = c \iff f(x) = a^c, \qquad \log_a f(x) = \log_a g(x) \iff \begin{cases} f(x) = g(x), \\ f(x) > 0. \end{cases} \]
\end{theorem}
\begin{proof}
The first is the definition itself; $f(x) = a^c > 0$ automatically. The second: the function $y = \log_a t$ is strictly monotonic (increasing for $a > 1$, decreasing for $0 < a < 1$), so it takes each value at only one point: if the logarithms are equal, the arguments are equal. Conversely, if $f = g > 0$, the logarithms exist and are equal. The condition $g > 0$ follows from $f = g$.
\end{proof}
\textbf{A warning.} The equality $\log_a f + \log_a g = \log_a(fg)$ holds only for $f > 0$, $g > 0$, but the right side is also defined for $f < 0$, $g < 0$. This transformation widens the domain and can add an extraneous root. That's why the domain is written from the \emph{original} equation.`,
      steps: [
        {
          say: r`Now the exact rules. The first is the definition itself: if the log of f equals c, then f equals a to the power c. Here f is automatically positive: a power is always positive. The second: if logarithms with the same base are equal, then the expressions are equal too — but only on the condition that they're positive.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\log_a f(x) = c \iff f(x) = a^c` },
            { type: 'formula', latex: r`\log_a f(x) = \log_a g(x) \iff f(x) = g(x) > 0` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Why is the second rule true? The logarithmic function is strictly monotonic: increasing when the base is greater than one, decreasing when it's less. A monotonic function takes each value only once — we saw it on the graph: a horizontal line meets it at one point. So if the logarithms are equal, the arguments are equal. And the positivity of the second expression follows from f equals g.`,
          board: [
            { type: 'write', text: r`$y = \log_a t$ is strictly monotonic`, color: BLUE },
            { type: 'write', text: r`$\log_a f = \log_a g \Rightarrow f = g$` },
            { type: 'write', text: r`$f = g > 0 \Rightarrow$ both logarithms exist and are equal` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`A warning. You may replace a sum of logs with the log of a product only when both expressions are positive. But the right side is also defined when both expressions are negative — the domain widens, and an extraneous root sneaks in. That's why we always write the domain from the original equation.`,
          board: [
            { type: 'formula', latex: r`\log_a f + \log_a g = \log_a(fg) \quad (f > 0,\ g > 0)` },
            { type: 'write', text: 'The domain — from the original equation!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. The log to base five of two x minus one equals the log to base five of x plus three. Find the root and check the positivity condition.`,
          board: [{ type: 'formula', latex: r`\log_5(2x - 1) = \log_5(x + 3)` }],
          check: {
            question: r`The solution of $\log_5(2x - 1) = \log_5(x + 3)$:`,
            choices: [r`$x = -4$`, r`$x = 4$`, r`$x = \frac{2}{3}$`, 'no roots'],
            answerIndex: 1,
            explanation: r`$2x - 1 = x + 3$, $\ x = 4$; $\ x + 3 = 7 > 0$ ✓ (and $2x - 1 = 7 > 0$). Answer: $x = 4$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[the solving algorithm]
\begin{enumerate}
\item Write down the domain: every expression inside a logarithm is positive; if $x$ is in the base, the base is positive and not equal to $1$.
\item Use the laws to bring the equation to the form $\log_a f = c$ or $\log_a f = \log_a g$ (if the bases are different, change to one base).
\item Solve the resulting equation.
\item Check the roots against the domain.
\end{enumerate}
\end{rule}
\textbf{Substitution.} $\log_2^2 x - 3\log_2 x + 2 = 0$: $t = \log_2 x$, $\ t^2 - 3t + 2 = 0$, $\ t = 1$ or $t = 2$; $\ x = 2$ or $x = 4$ (both $x > 0$ ✓). Here $t$ can be any real number — when selecting the roots, there is no condition on $t$, only $x > 0$.`,
      steps: [
        {
          say: r`Now the order of steps. The first step is always the same — the domain: every expression inside a logarithm is positive, and if x is in the base, the base is positive and not equal to one. Second: use the laws to reduce the equation to a single logarithm — a log equals a number, or a log equals a log. Third: solve. Fourth: check the roots against the domain.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: '1) Domain: inside the log > 0, base > 0 and ≠ 1',
              color: RED,
            },
            { type: 'write', text: r`2) Bring to $\log_a f = c$ or $\log_a f = \log_a g$` },
            { type: 'write', text: '3) Solve  4) Check against the domain', color: GREEN },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`In equations with the square of a logarithm, substitution helps. The log of x to base two, squared, minus three times the log, plus two, equals zero. Let t be the log of x: t squared minus three t plus two — t equals one or two. Going back: x is two or four. Careful: t could even have been negative — a logarithm can be any number; it's x that must be positive.`,
          board: [
            { type: 'formula', latex: r`\log_2^2 x - 3\log_2 x + 2 = 0, \qquad t = \log_2 x` },
            {
              type: 'formula',
              latex: r`t^2 - 3t + 2 = 0 \;\Rightarrow\; t = 1, \ t = 2 \;\Rightarrow\; x = 2, \ x = 4`,
            },
            {
              type: 'write',
              text: r`$t$ is any number; the only condition is $x > 0$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Now you: log x squared minus log x minus two equals zero. Find the roots and compute their product.`,
          board: [{ type: 'formula', latex: r`\log^2 x - \log x - 2 = 0` }],
          check: {
            question: r`The product of the roots of $\log^2 x - \log x - 2 = 0$:`,
            choices: ['$-2$', '$100$', '$10$', '$1$'],
            answerIndex: 2,
            explanation: r`$t = \log x$: $t^2 - t - 2 = 0$, $t = 2$ or $t = -1$; $\ x = 100$ or $x = 0.1$. The product is $100 \cdot 0.1 = 10$. ($-2$ is the product of the values of $t$, not of $x$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\log_2(3x - 1) = 3$.
\end{example}
\begin{solution}
$3x - 1 = 2^3 = 8$, $\ x = 3$.
\end{solution}
\begin{example}
$\log_3(x^2 - 4x) = \log_3(2x - 5)$.
\end{example}
\begin{solution}
$x^2 - 4x = 2x - 5$, $\ x^2 - 6x + 5 = 0$, $\ x = 1$ or $x = 5$. The condition $2x - 5 > 0$: at $x = 1$ we get $-3$ ✗; at $x = 5$, $5 > 0$ ✓. Answer: $x = 5$.
\end{solution}
\begin{example}
$\log_2(x + 1) + \log_2(x + 3) = 3$.
\end{example}
\begin{solution}
Domain: $x > -1$. $(x + 1)(x + 3) = 8$, $x = 1$ or $x = -5$; only $x = 1$ is in the domain.
\end{solution}
\begin{example}
$\log_2 x + \log_4 x = 6$.
\end{example}
\begin{solution}
Domain: $x > 0$. $\log_4 x = \log_{2^2} x = \frac{1}{2}\log_2 x$: $\ \frac{3}{2}\log_2 x = 6$, $\log_2 x = 4$, $x = 16$.
\end{solution}
\begin{example}[exam level]
$\log_x(x + 6) = 2$.
\end{example}
\begin{solution}
Domain: $x > 0$, $x \ne 1$ (the base), $x + 6 > 0$. By the definition, $x^2 = x + 6$, $x = 3$ or $x = -2$. The base can't be negative — the answer is $x = 3$ ($\log_3 9 = 2$ ✓).
\end{solution}`,
      steps: [
        {
          say: r`A ladder of examples. The first, from the definition: the log to base two of three x minus one equals three. Three x minus one equals two cubed, eight. x is three. The second: equal bases — we set the expressions inside the logs equal. A quadratic equation with roots one and five. Now the condition: two x minus five must be positive. At one it's negative three — rejected. At five it's five — good. The answer is five.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`1)\ \ \log_2(3x - 1) = 3 \;\Rightarrow\; 3x - 1 = 8 \;\Rightarrow\; x = 3`,
            },
            { type: 'formula', latex: r`2)\ \ x^2 - 4x = 2x - 5 \;\Rightarrow\; x^2 - 6x + 5 = 0` },
            {
              type: 'write',
              text: r`$x = 1$: $\ 2x - 5 = -3$ ✗; $\quad x = 5$: $\ 5 > 0$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The third is the equation from the middle of the lesson, now in the right order. First the domain: x plus one is positive and x plus three is positive, that is, x is greater than negative one. Then we switch to the product and solve the quadratic equation. Which root remains?`,
          board: [
            {
              type: 'formula',
              latex: r`3)\ \ \log_2(x + 1) + \log_2(x + 3) = 3, \qquad \text{domain: } x > -1`,
            },
            { type: 'formula', latex: r`(x + 1)(x + 3) = 8 \;\Rightarrow\; x = 1, \ x = -5` },
          ],
          check: {
            question: r`The solution of $\log_2(x + 1) + \log_2(x + 3) = 3$:`,
            choices: [r`$x = 1$ and $x = -5$`, r`$x = -5$`, r`$x = 1$`, 'no roots'],
            answerIndex: 2,
            explanation: r`Domain: $x > -1$. $x = -5$ is not in the domain. Check $x = 1$: $\log_2 2 + \log_2 4 = 1 + 2 = 3$ ✓.`,
          },
        },
        {
          say: r`The fourth: different bases. The log to base two plus the log to base four equals six. Four is two squared, so the log to base four is half the log to base two. One and a half times the log to base two equals six — the log equals four, and x equals sixteen. Check: four plus two is six.`,
          board: [
            {
              type: 'formula',
              latex: r`4)\ \ \log_2 x + \log_4 x = 6, \qquad \log_4 x = \frac{1}{2}\log_2 x`,
            },
            {
              type: 'formula',
              latex: r`\frac{3}{2}\log_2 x = 6 \;\Rightarrow\; \log_2 x = 4 \;\Rightarrow\; x = 16`,
            },
            {
              type: 'write',
              text: r`Check: $\log_2 16 + \log_4 16 = 4 + 2 = 6$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`And an exam-level equation: the log to base x of x plus six equals two. Here the unknown is in the base too! Write the domain in full: the base is positive and not equal to one, and the expression inside the log is positive. Then solve from the definition.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`5)\ \ \log_x(x + 6) = 2` },
            { type: 'write', text: r`Domain: $x > 0$, $\ x \ne 1$, $\ x + 6 > 0$`, color: RED },
            { type: 'formula', latex: r`x^2 = x + 6 \;\Rightarrow\; x^2 - x - 6 = 0` },
          ],
          check: {
            question: r`The solution of $\log_x(x + 6) = 2$:`,
            choices: [r`$x = 3$ and $x = -2$`, r`$x = -2$`, 'no roots', r`$x = 3$`],
            answerIndex: 3,
            explanation: r`$x^2 - x - 6 = 0$: $x = 3$ or $x = -2$. The base must satisfy $x > 0$, so $x = -2$ is an extraneous root. Check: $\log_3 9 = 2$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Not writing the domain and including an extraneous root in the answer: for $\log_2(x + 1) + \log_2(x + 3) = 3$, the answer "$x = 1$; $x = -5$" is \emph{wrong}.
\end{remark}
\begin{remark}[mistake 2]
Splitting the logarithm of a sum term by term: "$\log_a(f + g) = \log_a f + \log_a g$" is \emph{wrong}. The law is about a product: $\log_a(fg) = \log_a f + \log_a g$.
\end{remark}
\begin{remark}[mistake 3]
Losing a root when taking out an even power: in $\log_3 x^2 = 2$, "$2\log_3 x = 2$, $x = 3$" loses a root. $x^2$ is positive for negative $x$ too; the domain is $x \ne 0$. Correct: $\log_3 x^2 = 2\log_3|x|$, or from the definition $x^2 = 9$, $\ x = \pm 3$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is not writing the domain. Including negative five in the answer to the third example is the most common mistake, and on the exam that option is sure to be among the answers. The second mistake is splitting the log of a sum term by term. The law is about a product! There's no simplifying formula for the log of a sum.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`"$x = 1$; $x = -5$" — no domain ✗`, color: RED },
            { type: 'write', text: r`$\log_a(f + g) = \log_a f + \log_a g$ ✗`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$\log_a(fg) = \log_a f + \log_a g$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake is subtler — losing a root. The log to base three of x squared equals two. Many people bring the two out in front: two times the log of x to base three — and write x equals three. But x squared is positive for negative x too — negative three is also a root! When you take out an even power, write an absolute value.`,
          board: [
            {
              type: 'write',
              text: r`$\log_3 x^2 = 2 \Rightarrow 2\log_3 x = 2 \Rightarrow x = 3$ — a root is lost ✗`,
              color: RED,
            },
            { type: 'formula', latex: r`\log_a x^2 = 2\log_a |x|` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. The log to base three of x squared equals two. Solve from the definition and write all the roots.`,
          board: [{ type: 'formula', latex: r`\log_3 x^2 = 2` }],
          check: {
            question: r`The solution of $\log_3 x^2 = 2$:`,
            choices: [r`$x = 3$`, r`$x = \pm 3$`, r`$x = 9$`, r`$x = \pm 9$`],
            answerIndex: 1,
            explanation: r`Domain: $x \ne 0$. By the definition, $x^2 = 3^2 = 9$, $\ x = \pm 3$; in both cases $x^2 = 9 > 0$ ✓.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\log_a f(x) = c \iff f(x) = a^c$.
\item $\log_a f(x) = \log_a g(x) \iff f(x) = g(x) > 0$ (the logarithmic function is monotonic).
\item The domain is written from the original equation: positive inside the logarithm, the base positive and not equal to $1$.
\item Methods: reducing to a single logarithm, the substitution $t = \log_a x$, changing to one base.
\item At the end, check the roots against the domain.
\end{itemize}
\textbf{Next topics:} logarithmic inequalities: for $a > 1$ the inequality sign stays the same, for $0 < a < 1$ it flips — and the domain is required there too.`,
      steps: [
        {
          say: r`Let's sum up. The simplest logarithmic equation is solved from the definition. If logarithms with the same base are equal, the expressions are equal and positive — because the logarithmic function is monotonic. We simplify a complicated equation with the laws and with substitution. Most importantly: write the domain at the start, check the roots at the end.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`\log_a f = c \iff f = a^c, \qquad \log_a f = \log_a g \iff f = g > 0`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'The domain at the start, the check at the end!', color: GREEN },
          ],
        },
        {
          say: r`Next lesson we'll solve logarithmic inequalities: there, if the base is greater than one, the inequality sign stays the same, and if it's less than one, it flips. And the domain will be the first step there too. Good luck!`,
          board: [
            { type: 'write', text: r`Next: inequalities, $a > 1$ and $0 < a < 1$` },
            { type: 'write', text: 'The domain is always the first step', color: GREEN },
          ],
        },
      ],
    },
  ],
};
