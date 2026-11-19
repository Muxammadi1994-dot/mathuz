import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 10. Concept lesson: the exponential function and exponential equations — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s2',
  conceptId: 'g10-exponential',
  locale: 'en',
  grade: 10,
  plan: {
    title: 'The Exponential Function and Exponential Equations',
    objectives: [
      'Know the properties of y = aˣ (domain, range, monotonicity) and sketch its graph',
      'Justify with monotonicity that aᶠ⁽ˣ⁾ = aᵍ⁽ˣ⁾ ⇔ f(x) = g(x)',
      'Solve equations by rewriting both sides with the same base',
      'Use factoring out a common factor and the substitution t = aˣ',
      'Reject extraneous roots using the condition t = aˣ > 0',
    ],
    prerequisites: [
      'Properties of powers, negative and fractional exponents',
      'Quadratic equations',
      'Monotonicity of a function',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: properties of powers',
        goal: 'Review the main properties of powers and writing a number as a power',
        keyPoints: ['aᵐ · aⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ', 'a⁻ⁿ = 1/aⁿ, a⁰ = 1, √a = a^½'],
        exampleIdeas: ['1/27 = 3^?'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'When will there be 1024 bacteria?',
        goal: 'Show the need for an equation with the unknown in the exponent',
        keyPoints: ['The number doubles every 20 minutes', '2ⁿ = 1024'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'The graph of y = 2ˣ',
        goal: 'Use a table and a graph to notice that the function increases and takes each value once',
        keyPoints: [
          'x: −2 … 3 → 1/4 … 8',
          'The graph is always above the x-axis',
          '(1/2)ˣ decreases',
        ],
        exampleIdeas: ['2ˣ = 1/8'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Properties and the main theorem',
        goal: 'Properties of the exponential function; proof of the theorem on equal powers',
        keyPoints: [
          'a > 0, a ≠ 1; domain ℝ, range (0, +∞)',
          'a > 1 — increasing, 0 < a < 1 — decreasing',
          'aᶠ = aᵍ ⇔ f = g (from monotonicity)',
          'aˣ = −9 — no solutions',
        ],
        exampleIdeas: ['3ˣ = −9'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Three main methods',
        goal: 'Same base, factoring out a common factor, substitution',
        keyPoints: ['Same base', '2ˣ⁺¹ + 2ˣ = 12 → 3 · 2ˣ = 12', 't = 2ˣ > 0: 4ˣ − 3 · 2ˣ − 4 = 0'],
        exampleIdeas: ['2ˣ⁺² − 2ˣ = 24'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Bacteria → same base → fractional base → quadratic exponent → common factor → substitution',
        keyPoints: [
          '2ⁿ = 1024',
          '3²ˣ⁻¹ = 27',
          '(1/4)ˣ = 8',
          '5^(x² − 3x) = 1/25',
          '3ˣ⁺¹ + 3ˣ = 36',
          '9ˣ − 4 · 3ˣ + 3 = 0',
        ],
        exampleIdeas: ['n = 10, 200 minutes', 'x = 2', 'x = −1.5', 'x = 1; 2', 'x = 2', 'x = 0; 1'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Breaking the properties of powers and keeping a negative t',
        keyPoints: ['Writing 3 · 2ˣ = 6ˣ', 'Writing 2ˣ⁺¹ = 2ˣ + 2', 'Trying to find x from t = −1'],
        exampleIdeas: ['4ˣ + 2ˣ − 6 = 0 → x = 1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the methods together',
        keyPoints: [
          'aˣ > 0; it increases for a > 1 and decreases for 0 < a < 1.',
          'aᶠ = aᵍ ⇔ f = g.',
          'Methods: same base, factoring out a common factor, t = aˣ > 0.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Properties of powers ($a > 0$):
\[ a^m \cdot a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}, \qquad a^0 = 1, \qquad a^{-n} = \frac{1}{a^n}, \qquad a^{\frac{1}{2}} = \sqrt{a}. \]
\begin{example}
$8 = 2^3$, $\ \frac{1}{4} = 2^{-2}$, $\ \sqrt{2} = 2^{\frac{1}{2}}$, $\ 27 = 3^3$, $\ \frac{1}{27} = 3^{-3}$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we'll learn to solve equations where the unknown is in the exponent. For that we need to know the properties of powers very well. Let's recall: when we multiply powers with the same base, we add the exponents; when we raise a power to a power, we multiply them.`,
          board: [
            { type: 'write', text: 'Properties of powers', color: BLUE },
            {
              type: 'formula',
              latex: r`a^m \cdot a^n = a^{m+n},\qquad \frac{a^m}{a^n} = a^{m-n},\qquad (a^m)^n = a^{mn}`,
            },
            {
              type: 'formula',
              latex: r`a^0 = 1,\qquad a^{-n} = \frac{1}{a^n},\qquad a^{\frac{1}{2}} = \sqrt{a}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Today's key skill is writing a number as a power. Eight is two cubed. One quarter is two to the minus second power. The square root of two is two to the one half. Seeing such forms quickly solves half of the equations.`,
          board: [
            {
              type: 'write',
              text: r`$8 = 2^3$, $\ \frac{1}{4} = 2^{-2}$, $\ \sqrt{2} = 2^{\frac{1}{2}}$`,
            },
            { type: 'write', text: r`$27 = 3^3$, $\ \frac{1}{9} = 3^{-2}$, $\ 25 = 5^2$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Write one twenty-seventh as a power of three. What is the exponent?`,
          board: [{ type: 'write', text: r`$\frac{1}{27} = 3^{\,?}$`, color: RED }],
          check: {
            question: r`If $\frac{1}{27} = 3^n$, then $n = \ ?$`,
            choices: ['$3$', '$-3$', r`$\frac{1}{3}$`, '$-9$'],
            answerIndex: 1,
            explanation: r`$27 = 3^3$, $\ \frac{1}{27} = \frac{1}{3^3} = 3^{-3}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A bacterium divides every $20$ minutes, so their number doubles. How long will it take for one bacterium to become $1024$ bacteria?
\end{example}
After $n$ divisions the number of bacteria is $2^n$: $\ 2^n = 1024$. In this equation the unknown is \emph{in the exponent} — such an equation is called an \textbf{exponential equation}. How do we solve it, and is the solution unique?`,
      steps: [
        {
          say: r`Now a real-life problem. A bacterium divides every twenty minutes, so their number doubles. Let's start with one bacterium: after twenty minutes there are two, after forty — four, after an hour — eight. When will there be one thousand twenty-four?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1 \to 2 \to 4 \to 8 \to \ldots$`, color: BLUE },
            { type: 'write', text: r`After $n$ divisions: $2^n$` },
            { type: 'write', text: r`$2^n = 1024$, $\ n = \ ?$`, color: RED },
          ],
        },
        {
          say: r`In this equation the unknown is in the exponent — such an equation is called exponential. We could find the answer by multiplying by two again and again. But what if the exponent is x squared or two x minus one? Is the solution unique? To answer that, let's first study the exponential function.`,
          board: [
            { type: 'write', text: r`The unknown is in the exponent: $\ 2^x = 1024$` },
            {
              type: 'write',
              text: r`$3^{2x - 1} = 27$, $\ 5^{x^2 - 3x} = \frac{1}{25}$ — ?`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`A table of values of the function $y = 2^x$:
\begin{center}
\begin{tabular}{ccc}
$x$ & $-2$, $-1$, $0$ & $1$, $2$, $3$ \\
$2^x$ & $\frac{1}{4}$, $\frac{1}{2}$, $1$ & $2$, $4$, $8$
\end{tabular}
\end{center}
As $x$ grows, $2^x$ grows too; all the values are positive; the graph passes through the point $(0, 1)$ and on the left gets arbitrarily close to the $x$-axis but never crosses it. Since the function is increasing, it takes each positive value only \emph{once}: the only solution of $2^x = 8$ is $x = 3$. And the function $y = \left(\frac{1}{2}\right)^x$ is decreasing.`,
      steps: [
        {
          say: r`Let's graph the function y equals two to the x. The table: at minus two it's one quarter, at minus one — one half, at zero — one, at one — two, at two — four, at three — eight. As x grows, the value grows fast. All the values are positive — the graph is always above the x-axis.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2^x', color: BLUE },
            { type: 'point', at: [0, 1], label: '(0, 1)' },
            { type: 'point', at: [2, 4], label: '(2, 4)' },
            { type: 'point', at: [3, 8], label: '(3, 8)' },
            { type: 'write', text: r`$x$: $\ -2,\ -1,\ 0,\ 1,\ 2,\ 3$` },
            { type: 'write', text: r`$2^x$: $\ \frac{1}{4},\ \frac{1}{2},\ 1,\ 2,\ 4,\ 8$` },
          ],
        },
        {
          say: r`Look at the graph: the function is increasing, so a horizontal line crosses it only once. That means the equation two to the x equals eight has a single solution — three. If the base is one half, the graph is reflected as in a mirror — the function decreases, but it still takes each value only once.`,
          board: [
            { type: 'plot', expr: '0.5^x', color: RED },
            { type: 'write', text: r`$2^x = 8 \iff x = 3$ — the only one`, color: GREEN },
            { type: 'write', text: r`$\left(\frac{1}{2}\right)^x$ — decreasing`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now on your own: two to the x equals one eighth. Write one eighth as a power of two.`,
          board: [{ type: 'write', text: r`$2^x = \frac{1}{8}$`, color: RED }],
          check: {
            question: r`The solution of the equation $2^x = \frac{1}{8}$:`,
            choices: ['$x = 3$', '$x = -3$', r`$x = \frac{1}{3}$`, 'no solutions'],
            answerIndex: 1,
            explanation: r`$\frac{1}{8} = 2^{-3}$, so $x = -3$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
The function $y = a^x$ ($a > 0$, $a \ne 1$) is called an \textbf{exponential function}.
\end{definition}
\begin{property}
1) The domain is $\mathbb{R}$, the range is $(0, +\infty)$: always $a^x > 0$. 2) For $a > 1$ the function is increasing, for $0 < a < 1$ it is decreasing. 3) The graph passes through the point $(0, 1)$.
\end{property}
\begin{theorem}[on equal powers]
If $a > 0$, $a \ne 1$, then $\ a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$.
\end{theorem}
\begin{proof}
If $f(x) = g(x)$, the powers are equal — that's obvious. Conversely, suppose $f(x) \ne g(x)$, say $f(x) < g(x)$. For $a > 1$ the function is increasing, so $a^{f(x)} < a^{g(x)}$; for $0 < a < 1$ it is decreasing, so $a^{f(x)} > a^{g(x)}$. In both cases the powers are not equal — a contradiction.
\end{proof}
Since $a^x > 0$, the equation $a^x = b$ has no solutions for $b \le 0$: for example, $3^x = -9$.`,
      steps: [
        {
          say: r`Now the exact definition and the properties. y equals a to the x, where a is positive and not equal to one. x can be any number, and the value is always positive. If a is greater than one, the function increases; if a is between zero and one, it decreases.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = a^x$, $\ a > 0$, $\ a \ne 1$`, color: BLUE },
            { type: 'write', text: r`domain $\mathbb{R}$, range $(0, +\infty)$: $\ a^x > 0$` },
            { type: 'write', text: r`$a > 1$ — increasing, $\ 0 < a < 1$ — decreasing` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`This gives the main theorem: if two powers with the same base are equal, then the exponents are equal. The proof: if the exponents are different, say f is less than g, then because the function is monotonic, the powers come out different too. So equal powers come only from equal exponents.`,
          board: [
            { type: 'formula', latex: r`a^{f(x)} = a^{g(x)} \iff f(x) = g(x)` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`Proof: $f < g \Rightarrow a^f < a^g$ ($a > 1$) or $a^f > a^g$ ($a < 1$)`,
            },
          ],
        },
        {
          say: r`One more important conclusion: a to the x is always positive. So an equation where a power equals a negative number or zero has no solutions. Later this fact will help us reject extraneous roots after a substitution.`,
          board: [
            { type: 'write', text: r`$a^x = b$, $\ b \le 0$ — no solutions`, color: RED },
            { type: 'write', text: r`$2^x = -4$, $\ 5^x = 0$ — no solutions` },
          ],
        },
        {
          say: r`Let's check. Three to the x equals minus nine. What is the solution of this equation?`,
          board: [{ type: 'write', text: r`$3^x = -9$`, color: RED }],
          check: {
            question: r`The solution of the equation $3^x = -9$:`,
            choices: ['$x = 2$', '$x = -2$', 'no solutions', r`$x = \frac{1}{2}$`],
            answerIndex: 2,
            explanation: r`$3^x > 0$ for every $x$, but $-9 < 0$ — no solutions.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[methods for solving exponential equations]
\begin{enumerate}
\item \textbf{Rewrite with the same base:} $a^{f(x)} = a^{g(x)} \Rightarrow f(x) = g(x)$.
\item \textbf{Factor out a common factor:} $2^{x+1} + 2^x = 12$: $\ 2^x(2 + 1) = 12$, $2^x = 4$, $x = 2$.
\item \textbf{Substitution} $t = a^x$, $t > 0$: in the equation $4^x - 3 \cdot 2^x - 4 = 0$ we have $4^x = (2^x)^2 = t^2$: $\ t^2 - 3t - 4 = 0$, $t = 4$ or $t = -1$. Since $t > 0$, only $2^x = 4$ remains, $x = 2$.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Now the three main methods. The first: rewrite both sides with the same base and set the exponents equal. The second: factor out a common factor. Two to the x plus one is two times two to the x. Factor out two to the x — what's left in the brackets is two plus one, that is, three.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) Same base: $\ a^{f} = a^{g} \Rightarrow f = g$`,
              color: BLUE,
            },
            { type: 'write', text: r`2) $2^{x+1} + 2^x = 12$`, color: BLUE },
            { type: 'write', text: r`$2^x(2 + 1) = 12$, $\ 2^x = 4$, $\ x = 2$`, color: GREEN },
          ],
        },
        {
          say: r`The third is substitution. Four to the x minus three times two to the x minus four equals zero. Four to the x is the square of two to the x. Let t equal two to the x, and t must be positive. A quadratic equation: t squared minus three t minus four. The roots are four and minus one. We reject minus one!`,
          board: [
            {
              type: 'write',
              text: r`3) $4^x - 3 \cdot 2^x - 4 = 0$, $\ t = 2^x > 0$`,
              color: BLUE,
            },
            { type: 'write', text: r`$t^2 - 3t - 4 = 0$: $\ t = 4$, $\ t = -1$ ✗` },
            { type: 'write', text: r`$2^x = 4$, $\ x = 2$`, color: GREEN },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Your turn: two to the x plus two, minus two to the x, equals twenty-four. Factor out two to the x — what's left in the brackets?`,
          board: [{ type: 'write', text: r`$2^{x+2} - 2^x = 24$`, color: RED }],
          check: {
            question: r`The solution of the equation $2^{x+2} - 2^x = 24$:`,
            choices: ['$x = 3$', '$x = 2$', r`$x = \log_2 24$`, '$x = 4$'],
            answerIndex: 0,
            explanation: r`$2^x(4 - 1) = 24$, $\ 2^x = 8$, $\ x = 3$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The problem from the beginning of the lesson: $2^n = 1024$.
\end{example}
\begin{solution}
$1024 = 2^{10}$, $n = 10$ divisions, that is, $10 \cdot 20 = 200$ minutes ($3$ hours $20$ minutes).
\end{solution}
\begin{example}
$3^{2x - 1} = 27$ and $\left(\frac{1}{4}\right)^x = 8$.
\end{example}
\begin{solution}
$3^{2x-1} = 3^3$: $2x - 1 = 3$, $x = 2$. $\ \left(\frac{1}{4}\right)^x = 2^{-2x}$, $8 = 2^3$: $-2x = 3$, $x = -1.5$.
\end{solution}
\begin{example}
$5^{x^2 - 3x} = \frac{1}{25}$.
\end{example}
\begin{solution}
$\frac{1}{25} = 5^{-2}$: $x^2 - 3x = -2$, $x^2 - 3x + 2 = 0$, $x_1 = 1$, $x_2 = 2$.
\end{solution}
\begin{example}
$3^{x+1} + 3^x = 36$.
\end{example}
\begin{solution}
$3^x(3 + 1) = 36$, $3^x = 9$, $x = 2$.
\end{solution}
\begin{example}[exam level]
Find the sum of the roots of the equation $9^x - 4 \cdot 3^x + 3 = 0$.
\end{example}
\begin{solution}
$t = 3^x > 0$, $9^x = t^2$: $t^2 - 4t + 3 = 0$, $t = 1$ or $t = 3$ (both positive). $3^x = 1 \Rightarrow x = 0$; $3^x = 3 \Rightarrow x = 1$. The sum is $1$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is the bacteria. One thousand twenty-four is two to the tenth power. So we need ten divisions of twenty minutes each: two hundred minutes, that is, three hours twenty minutes. The second: three to the power two x minus one equals twenty-seven. Twenty-seven is three cubed; set the exponents equal: x equals two.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $2^n = 1024 = 2^{10}$, $\ n = 10$ → $200$ minutes`,
              color: GREEN,
            },
            { type: 'write', text: r`2) $3^{2x - 1} = 27 = 3^3$`, color: BLUE },
            { type: 'write', text: r`$2x - 1 = 3$, $\ x = 2$`, color: GREEN },
          ],
        },
        {
          say: r`The third: one quarter to the x equals eight. The bases are different, but both can be written as powers of two. One quarter is two to the minus second power, so the left side is two to the minus two x. Eight is two cubed. Find x.`,
          board: [
            { type: 'write', text: r`3) $\left(\frac{1}{4}\right)^x = 8$`, color: BLUE },
            { type: 'write', text: r`$2^{-2x} = 2^3$` },
          ],
          check: {
            question: r`The solution of the equation $\left(\frac{1}{4}\right)^x = 8$:`,
            choices: ['$x = 2$', r`$x = -1.5$`, r`$x = 1.5$`, '$x = -2$'],
            answerIndex: 1,
            explanation: r`$-2x = 3$, $\ x = -\frac{3}{2} = -1.5$.`,
          },
        },
        {
          say: r`The fourth: five to the power x squared minus three x equals one twenty-fifth. One twenty-fifth is five to the minus second power. Set the exponents equal and we get a quadratic equation: x squared minus three x plus two equals zero. The roots are one and two. The fifth: three to the x plus one, plus three to the x, equals thirty-six. Factor out: four times three to the x, so x equals two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $5^{x^2 - 3x} = 5^{-2}$`, color: BLUE },
            { type: 'write', text: r`$x^2 - 3x + 2 = 0$: $\ x_1 = 1$, $\ x_2 = 2$`, color: GREEN },
            { type: 'write', text: r`5) $3^{x+1} + 3^x = 36$`, color: BLUE },
            { type: 'write', text: r`$3^x(3 + 1) = 36$, $\ 3^x = 9$, $\ x = 2$`, color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. Nine to the x minus four times three to the x plus three equals zero. Nine to the x is the square of three to the x. Let t equal three to the x, with t positive. Solve the quadratic equation, check both values of t and find the sum of the roots.`,
          board: [
            {
              type: 'write',
              text: r`6) $9^x - 4 \cdot 3^x + 3 = 0$, $\ t = 3^x > 0$`,
              color: BLUE,
            },
            { type: 'write', text: r`$t^2 - 4t + 3 = 0$` },
          ],
          check: {
            question: r`The sum of the roots of the equation:`,
            choices: ['$4$', '$1$', '$3$', '$0$'],
            answerIndex: 1,
            explanation: r`$t = 1$ or $t = 3$. $3^x = 1 \Rightarrow x = 0$, $3^x = 3 \Rightarrow x = 1$. The sum is $0 + 1 = 1$ ($4$ is the sum of the values of $t$, not of $x$).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Multiplying the bases: "$3 \cdot 2^x = 6^x$" is \emph{wrong}. Check: at $x = 2$, $3 \cdot 4 = 12$, but $6^2 = 36$. Only the number $2$ is raised to the power.
\end{remark}
\begin{remark}[mistake 2]
"$2^{x+1} = 2^x + 2$" is \emph{wrong}: $2^{x+1} = 2^x \cdot 2$. Adding exponents corresponds to \emph{multiplying} powers.
\end{remark}
\begin{remark}[mistake 3]
Keeping a negative $t$ after a substitution: looking for "$x$" from $t = 2^x = -1$ — there are no solutions, because $2^x > 0$. Reject such a $t$ right away.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is writing three times two to the x as six to the x. Only the two is raised to the power, not the three! Check at x equals two: twelve and thirty-six — not equal. The second is writing two to the x plus one as two to the x plus two. When exponents are added, the powers are multiplied.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$3 \cdot 2^x = 6^x$ ✗ $\quad (x = 2$: $12 \ne 36)$`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$2^{x+1} = 2^x + 2$ ✗ $\quad 2^{x+1} = 2 \cdot 2^x$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is keeping a negative t after the substitution. Two to the x can't equal minus one, because a power is always positive. We reject such a root right away. So whenever you write a substitution, always write the condition next to it: t is greater than zero.`,
          board: [
            { type: 'write', text: r`$t = 2^x = -1$ → no solutions`, color: RED },
            { type: 'write', text: r`Always: $\ t = a^x > 0$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Four to the x plus two to the x minus six equals zero. Make the substitution, solve the quadratic equation and reject the extra root.`,
          board: [{ type: 'write', text: r`$4^x + 2^x - 6 = 0$`, color: RED }],
          check: {
            question: r`The solution of the equation $4^x + 2^x - 6 = 0$:`,
            choices: [r`$x = 1$ and $x = \log_2 3$`, '$x = 1$', '$x = 2$', 'no solutions'],
            answerIndex: 1,
            explanation: r`$t = 2^x > 0$: $t^2 + t - 6 = 0$, $t = 2$ or $t = -3$ (rejected). $2^x = 2$, $x = 1$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $y = a^x$ ($a > 0$, $a \ne 1$): $a^x > 0$; increasing for $a > 1$, decreasing for $0 < a < 1$; the graph passes through $(0, 1)$.
\item $a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$.
\item Methods: rewriting with the same base; factoring out a common factor; the substitution $t = a^x > 0$.
\item $a^x = b$, $b \le 0$ — no solutions.
\end{itemize}
\textbf{Next:} logarithms (for equations like $2^x = 1000$: $x = \log_2 1000$), exponential inequalities (for $a > 1$ the inequality sign is kept, for $0 < a < 1$ it is reversed).`,
      steps: [
        {
          say: r`Let's sum up. The exponential function is always positive and monotonic, so if powers with the same base are equal, the exponents are equal. Three methods: rewriting with the same base, factoring out a common factor and substitution. With a substitution, don't forget the condition: t is greater than zero.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`a^{f(x)} = a^{g(x)} \iff f(x) = g(x)` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Same base · common factor · substitution' },
            { type: 'write', text: r`$t = a^x > 0$`, color: RED },
          ],
        },
        {
          say: r`But what if two to the x equals one thousand? One thousand can't be written as a whole-number power of two — for such equations, next lesson we'll study the logarithm. Exponential equations appear on the National Certificate exam almost every year. In the exercises, look at the bases first: what number are they powers of? Good luck!`,
          board: [
            { type: 'write', text: r`Next: $2^x = 1000 \Rightarrow x = \log_2 1000$` },
            { type: 'write', text: 'First: which base do we rewrite with?', color: GREEN },
          ],
        },
      ],
    },
  ],
};
