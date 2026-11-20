import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 10. Concept lesson: radical equations and extraneous roots — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s2',
  conceptId: 'g10-irrational-eq',
  locale: 'en',
  grade: 10,
  plan: {
    title: 'Radical Equations',
    objectives: [
      'Explain why squaring produces extraneous roots',
      'Prove and use the equivalence √f(x) = g(x) ⇔ f(x) = g²(x), g(x) ≥ 0',
      'Solve equations with two radicals by isolating a radical',
      'Solve equations with the substitution t = √x ≥ 0',
      'Always check the roots against the condition or by substitution',
    ],
    prerequisites: [
      'The principal square root and its properties',
      'Quadratic equations',
      'Special product formulas',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the principal square root',
        goal: 'Review the meaning and properties of √a',
        keyPoints: ['√a only for a ≥ 0, √a ≥ 0', '(√a)² = a', '√(a²) = |a|'],
        exampleIdeas: ['√((−3)²) = 3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Two roots came out — one is fake',
        goal: 'Show that an extra root appears after squaring',
        keyPoints: ['√(x + 7) = x − 5', 'x = 9 and x = 2', 'At x = 2: 3 = −3 ?!'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Where does an extraneous root come from?',
        goal: 'a = b ⇒ a² = b², but not the other way round; see it on a graph',
        keyPoints: [
          'x = 3 → x² = 9: ±3',
          '√(x + 2) = x and −√(x + 2) = x merge',
          'y = ±√(x + 2) is the parabola x + 2 = y²',
        ],
        exampleIdeas: ['√(x + 2) = x → x = 2'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'An equivalent transformation',
        goal: 'Prove √f = g ⇔ f = g², g ≥ 0',
        keyPoints: [
          '√f = g ⇔ { f = g², g ≥ 0 }',
          'The condition f ≥ 0 holds automatically',
          '√f = √g ⇔ f = g ≥ 0',
        ],
        exampleIdeas: ['√(x − 1) = −2 — no roots'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Methods of solving',
        goal: 'The algorithm; two radicals; substitution',
        keyPoints: ['Isolate → condition → square → solve → check', 'x − 3√x − 4 = 0, t = √x ≥ 0'],
        exampleIdeas: ['x + √x = 6 → x = 4'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Simple → with an extraneous root → two equal radicals → two radicals → squaring twice and an extraneous root',
        keyPoints: [
          '√(2x + 3) = 5',
          '√(x + 7) = x − 5',
          '√(3x + 1) = √(x + 5)',
          '√(x + 5) − √x = 1',
          '√(2x + 1) + √(x − 3) = 4',
        ],
        exampleIdeas: ['x = 11', 'x = 9', 'x = 2', 'x = 4', 'x = 4 (84 is extraneous)'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'No check, adding radicals, squaring a difference incorrectly',
        keyPoints: [
          'Including x = 2 in the answer',
          '√a + √b = √(a + b) ✗',
          '(x − 5)² = x² − 25 ✗',
        ],
        exampleIdeas: ['√(5 − x) = x + 1 → x = 1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the method together',
        keyPoints: [
          '√f = g ⇔ f = g², g ≥ 0.',
          'Squaring produces extraneous roots — a check is required.',
          'Two radicals: isolate one, square twice.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The \textbf{principal square root} $\sqrt{a}$ of a nonnegative number $a$ is the \emph{nonnegative} number whose square is $a$. So:
\begin{itemize}
\item $\sqrt{a}$ is defined only for $a \ge 0$;
\item always $\sqrt{a} \ge 0$;
\item $(\sqrt{a})^2 = a$ ($a \ge 0$), $\ \sqrt{a^2} = |a|$ (for any $a$).
\end{itemize}
For example, $\sqrt{(-3)^2} = \sqrt{9} = 3 = |-3|$, not $-3$.`,
      steps: [
        {
          say: r`Hello! Today we'll solve equations where the unknown is under a square root sign — radical equations. They have a tricky feature, and all of it comes from the definition of the root. Let's recall: the principal square root of a is the nonnegative number whose square is a. Two important conditions: the expression under the root is nonnegative, and the root itself is nonnegative too.`,
          board: [
            { type: 'write', text: 'The principal square root', color: BLUE },
            { type: 'write', text: r`$\sqrt{a}$: $\ a \ge 0$ and $\sqrt{a} \ge 0$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\sqrt{16} = 4$, not $-4$` },
          ],
        },
        {
          say: r`Two formulas. The square of a root is the number under it: if a is nonnegative, the square of the square root of a is a. And the root of a square is an absolute value: the square root of a squared equals the absolute value of a. For example, the square root of negative three squared is the square root of nine, three. Not negative three!`,
          board: [
            { type: 'formula', latex: r`(\sqrt{a})^2 = a \ (a \ge 0), \qquad \sqrt{a^2} = |a|` },
            { type: 'write', text: r`$\sqrt{(-3)^2} = \sqrt{9} = 3 = |-3|$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. If x equals negative five, what is the square root of x squared?`,
          board: [{ type: 'write', text: r`$x = -5$: $\ \sqrt{x^2} = \ ?$`, color: RED }],
          check: {
            question: r`If $x = -5$, what is $\sqrt{x^2}$?`,
            choices: ['$-5$', '$5$', '$25$', 'undefined'],
            answerIndex: 1,
            explanation: r`$\sqrt{x^2} = |x| = |-5| = 5$. Under the root, $x^2 = 25 \ge 0$ — the expression is defined, and its value cannot be negative.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Solve the equation $\sqrt{x + 7} = x - 5$.
\end{example}
To get rid of the root, we square both sides:
\[ x + 7 = x^2 - 10x + 25, \qquad x^2 - 11x + 18 = 0, \qquad x_1 = 9, \ \ x_2 = 2. \]
Let's check. $x = 9$: $\sqrt{16} = 4 = 9 - 5$ ✓. $\ x = 2$: $\sqrt{9} = 3$, but the right side is $2 - 5 = -3$; $\ 3 \ne -3$ — $x = 2$ does not satisfy the equation! Such a number is called an \textbf{extraneous root}. Where did it come from?`,
      steps: [
        {
          say: r`Here's the first equation: the square root of x plus seven equals x minus five. To get rid of the root, we square both sides. On the left, x plus seven; on the right, x minus five squared. We get a quadratic equation: x squared minus eleven x plus eighteen equals zero. By Vieta's formulas, the roots are nine and two.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\sqrt{x + 7} = x - 5` },
            { type: 'formula', latex: r`x + 7 = x^2 - 10x + 25` },
            { type: 'formula', latex: r`x^2 - 11x + 18 = 0 \;\Rightarrow\; x_1 = 9, \ \ x_2 = 2` },
          ],
        },
        {
          say: r`Now let's check both. At nine: the square root of sixteen is four, and the right side is also four — correct. At two: the square root of nine is three, but the right side is negative three! Three does not equal negative three. So two is a fake root; it's called extraneous. We didn't make a single arithmetic mistake — so where did it come from? This question is the heart of today's lesson.`,
          board: [
            { type: 'write', text: r`$x = 9$: $\ \sqrt{16} = 4 = 9 - 5$ ✓`, color: GREEN },
            { type: 'write', text: r`$x = 2$: $\ \sqrt{9} = 3$, $\ 2 - 5 = -3$ ✗`, color: RED },
            { type: 'write', text: 'An extraneous root — where from?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`The simplest example: the equation $x = 3$ has one root. Squaring both sides, we get $x^2 = 9$ — two roots: $3$ and $-3$. That is, $a = b \Rightarrow a^2 = b^2$, but $a^2 = b^2$ only gives $a = b$ \emph{or} $a = -b$.

So when we square $\sqrt{f(x)} = g(x)$, we also pick up the roots of the equation $-\sqrt{f(x)} = g(x)$: both turn into $f(x) = g^2(x)$. On a graph: $y = \sqrt{x + 2}$ and $y = -\sqrt{x + 2}$ together form the parabola $x + 2 = y^2$. The line $y = x$ meets the parabola at two points: $(2, 2)$ on the upper branch (a true root) and $(-1, -1)$ on the lower branch (an extraneous root).`,
      steps: [
        {
          say: r`Let's look at the simplest example. x equals three — one root. Square both sides: x squared equals nine — now there are two roots, three and negative three! Squaring loses information: if a equals b, the squares are equal, but if the squares are equal, then a equals b or a equals negative b. The sign is lost.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x = 3$ → $x^2 = 9$ → $x = \pm 3$`, color: BLUE },
            {
              type: 'formula',
              latex: r`a = b \;\Rightarrow\; a^2 = b^2, \qquad a^2 = b^2 \;\Rightarrow\; a = \pm b`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now on a graph. Take the equation: the square root of x plus two equals x. The blue curve is the graph of the root; it's only on top. The gray one is the negative root, the bottom half. Together they form a sideways parabola — exactly the equation we get after squaring. The red line y equals x meets the parabola in two places: at the point two, two on the blue branch, and at the point negative one, negative one on the gray branch. The second one is an extraneous root!`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'sqrt(x + 2)', color: BLUE },
            { type: 'plot', expr: '-sqrt(x + 2)', color: GRAY },
            { type: 'plot', expr: 'x', color: RED },
            { type: 'point', at: [2, 2], label: '(2, 2) ✓' },
            { type: 'point', at: [-1, -1], label: '(−1, −1) ✗' },
            {
              type: 'write',
              text: r`$\sqrt{x + 2} = x$ → $x + 2 = x^2$: $\ x = 2$ or $x = -1$`,
            },
          ],
        },
        {
          say: r`Now draw the conclusion yourself. What are the roots of the equation: the square root of x plus two equals x? Look at the graph or check each number by substitution.`,
          board: [{ type: 'formula', latex: r`\sqrt{x + 2} = x` }],
          check: {
            question: r`The roots of $\sqrt{x + 2} = x$:`,
            choices: [r`$2$ and $-1$`, r`only $2$`, r`only $-1$`, 'no roots'],
            answerIndex: 1,
            explanation: r`$x = 2$: $\sqrt{4} = 2$ ✓. $\ x = -1$: $\sqrt{1} = 1 \ne -1$ — an extraneous root (it is a root of the equation $-\sqrt{x + 2} = x$).`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}
\[ \sqrt{f(x)} = g(x) \iff \begin{cases} f(x) = g^2(x), \\ g(x) \ge 0. \end{cases} \]
\end{theorem}
\begin{proof}
($\Rightarrow$) If $\sqrt{f(x)} = g(x)$, then $g(x) = \sqrt{f(x)} \ge 0$, and after squaring $f(x) = g^2(x)$.

($\Leftarrow$) If $f(x) = g^2(x)$ and $g(x) \ge 0$, then $f(x) \ge 0$ and $\sqrt{f(x)} = \sqrt{g^2(x)} = |g(x)| = g(x)$.
\end{proof}
Note: we don't need to write the condition $f(x) \ge 0$ separately — it follows from $f(x) = g^2(x)$. For two equal radicals: $\sqrt{f(x)} = \sqrt{g(x)} \iff f(x) = g(x)$, $\ f(x) \ge 0$ (one of the two conditions is enough). A consequence: if the right side is negative, for example $\sqrt{x - 1} = -2$, the equation has no roots.`,
      steps: [
        {
          say: r`Now the exact rule. The equation the square root of f equals g is equivalent to the system: f equals g squared, and g is greater than or equal to zero. The second condition immediately cuts off extraneous roots — they would appear exactly where g is negative.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\sqrt{f(x)} = g(x) \iff \begin{cases} f(x) = g^2(x), \\ g(x) \ge 0 \end{cases}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's prove it. Left to right: a root is nonnegative, so g is nonnegative too; squaring, we get f equals g squared. Right to left: if f equals g squared, then f is nonnegative, and the root of f is the root of g squared, that is, the absolute value of g. Since g is nonnegative, its absolute value is g itself. Proved. Notice: we don't need to write the condition f greater than or equal to zero separately; it holds on its own.`,
          board: [
            { type: 'write', text: r`$(\Rightarrow)$ $\ g = \sqrt{f} \ge 0$, $\ f = g^2$` },
            {
              type: 'write',
              text: r`$(\Leftarrow)$ $\ \sqrt{f} = \sqrt{g^2} = |g| = g$, since $g \ge 0$`,
            },
            { type: 'write', text: r`$f \ge 0$ — automatically ($f = g^2$)`, color: GREEN },
          ],
        },
        {
          say: r`Two equal radicals are simple too: if the root of f equals the root of g, then f equals g, and one of them is nonnegative. An important consequence: a square root can't equal a negative number. For example, the square root of x minus one equals negative two — with no calculation at all, there are no roots.`,
          board: [
            { type: 'formula', latex: r`\sqrt{f(x)} = \sqrt{g(x)} \iff f(x) = g(x) \ge 0` },
            { type: 'write', text: r`$\sqrt{\dots} = -2$ → no roots`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. Someone squared the equation the square root of x minus one equals negative two and found x equals five. Is that right?`,
          board: [{ type: 'formula', latex: r`\sqrt{x - 1} = -2` }],
          check: {
            question: r`The solution of $\sqrt{x - 1} = -2$:`,
            choices: [r`$x = 5$`, r`$x = 3$`, r`$x = -3$`, 'no roots'],
            answerIndex: 3,
            explanation: r`A square root cannot be negative: $g(x) = -2 < 0$, so the condition fails. $x = 5$ is an extraneous root: $\sqrt{4} = 2 \ne -2$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[the solving algorithm]
\begin{enumerate}
\item Isolate the radical on one side: $\sqrt{f(x)} = g(x)$.
\item Write the condition: $g(x) \ge 0$.
\item Square both sides and solve the resulting equation.
\item Check the roots against the condition (or by substituting into the original equation).
\end{enumerate}
\end{rule}
\textbf{Two radicals.} In an equation of the form $\sqrt{A} \pm \sqrt{B} = c$, first isolate one radical and square; then isolate the remaining radical and square again. At the end, a check by substitution is required.

\textbf{Substitution.} If the equation contains $x$ and $\sqrt{x}$, let $t = \sqrt{x} \ge 0$: $x - 3\sqrt{x} - 4 = 0 \Rightarrow t^2 - 3t - 4 = 0$, $\ t = 4$ or $t = -1$. Since $t \ge 0$, $t = 4$, $\ x = 16$.`,
      steps: [
        {
          say: r`Now the order of steps. First: isolate the radical on one side — leave the root by itself. Second: write the condition that the right side is nonnegative. Third: square and solve. Fourth: check the roots against the condition. If the equation has two radicals, we isolate one of them and square twice — in that case, checking by substitution is the most reliable.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Isolate the radical', color: BLUE },
            { type: 'write', text: r`2) Condition: $g(x) \ge 0$`, color: RED },
            { type: 'write', text: '3) Square, solve' },
            { type: 'write', text: '4) Check!', color: GREEN },
            { type: 'box', color: BLUE },
            {
              type: 'write',
              text: r`Two radicals: isolate → square → isolate again → square`,
              color: GRAY,
            },
          ],
        },
        {
          say: r`Another method is substitution. x minus three times the square root of x minus four equals zero. Here we have both x and the square root of x. Let t equal the square root of x — t is nonnegative, and x equals t squared. We get a quadratic equation: t squared minus three t minus four equals zero, t is four or negative one. Negative one is impossible for t. So t equals four, and x equals sixteen.`,
          board: [
            { type: 'formula', latex: r`x - 3\sqrt{x} - 4 = 0, \qquad t = \sqrt{x} \ge 0` },
            {
              type: 'formula',
              latex: r`t^2 - 3t - 4 = 0 \;\Rightarrow\; t = 4 \ \ (t = -1 < 0 \text{ is rejected})`,
            },
            { type: 'write', text: r`$\sqrt{x} = 4$ → $x = 16$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you: x plus the square root of x equals six. Introduce a new variable and don't forget the condition on t.`,
          board: [{ type: 'formula', latex: r`x + \sqrt{x} = 6` }],
          check: {
            question: r`The solution of $x + \sqrt{x} = 6$:`,
            choices: [r`$x = 4$`, r`$x = 9$`, r`$x = 4$ and $x = 9$`, r`$x = 2$`],
            answerIndex: 0,
            explanation: r`$t = \sqrt{x} \ge 0$: $t^2 + t - 6 = 0$, $t = 2$ or $t = -3$ (✗). $\sqrt{x} = 2$, $x = 4$. Check: $4 + 2 = 6$ ✓. ($x = 9$ is a mistake: it comes from squaring $t = -3$; $9 + 3 = 12 \ne 6$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\sqrt{2x + 3} = 5$.
\end{example}
\begin{solution}
The right side is positive. $2x + 3 = 25$, $\ x = 11$.
\end{solution}
\begin{example}
$\sqrt{x + 7} = x - 5$.
\end{example}
\begin{solution}
Condition: $x - 5 \ge 0$, that is, $x \ge 5$. $x^2 - 11x + 18 = 0$, $x = 9$ or $x = 2$; only $x = 9$ satisfies the condition.
\end{solution}
\begin{example}
$\sqrt{3x + 1} = \sqrt{x + 5}$.
\end{example}
\begin{solution}
$3x + 1 = x + 5$, $\ x = 2$; $\ x + 5 = 7 \ge 0$ ✓. Answer: $x = 2$.
\end{solution}
\begin{example}
$\sqrt{x + 5} - \sqrt{x} = 1$.
\end{example}
\begin{solution}
$\sqrt{x + 5} = 1 + \sqrt{x}$. Squaring: $x + 5 = 1 + 2\sqrt{x} + x$, $\ \sqrt{x} = 2$, $\ x = 4$. Check: $3 - 2 = 1$ ✓.
\end{solution}
\begin{example}[exam level]
$\sqrt{2x + 1} + \sqrt{x - 3} = 4$.
\end{example}
\begin{solution}
$\sqrt{2x + 1} = 4 - \sqrt{x - 3}$. Squaring: $2x + 1 = 16 - 8\sqrt{x - 3} + x - 3$, $\ 8\sqrt{x - 3} = 12 - x$ (condition: $x \le 12$). Squaring again: $64(x - 3) = 144 - 24x + x^2$, $\ x^2 - 88x + 336 = 0$, $\ D = 7744 - 1344 = 6400$, $\ x = \frac{88 \pm 80}{2}$: $x = 84$ or $x = 4$. $x = 84 > 12$ is an extraneous root ($\sqrt{169} + \sqrt{81} = 22 \ne 4$). $x = 4$: $\sqrt{9} + \sqrt{1} = 4$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`A ladder of examples. The first is the simplest: the square root of two x plus three equals five. The right side is positive — the condition holds. We square: two x plus three equals twenty-five, x is eleven. Check: the square root of twenty-five is five. Correct.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`1)\ \ \sqrt{2x + 3} = 5 \;\Rightarrow\; 2x + 3 = 25 \;\Rightarrow\; x = 11`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second is the equation from the start of the lesson, now done the right way. First the condition: x minus five is nonnegative, that is, x is at least five. After squaring, we found nine and two. Choose the answer, taking the condition into account.`,
          board: [
            { type: 'formula', latex: r`2)\ \ \sqrt{x + 7} = x - 5, \qquad x - 5 \ge 0` },
            { type: 'write', text: r`$x^2 - 11x + 18 = 0$: $\ x = 9$ or $x = 2$` },
          ],
          check: {
            question: r`The solution of $\sqrt{x + 7} = x - 5$:`,
            choices: [r`$x = 9$ and $x = 2$`, r`$x = 2$`, r`$x = 9$`, 'no roots'],
            answerIndex: 2,
            explanation: r`The condition $x \ge 5$: $x = 9$ works, $x = 2$ doesn't. Check: $\sqrt{16} = 4 = 9 - 5$ ✓.`,
          },
        },
        {
          say: r`The third: two equal radicals. The square root of three x plus one equals the square root of x plus five. We set the expressions under the roots equal: three x plus one equals x plus five, x is two. We check that the expression under the root is nonnegative: seven — good. The fourth: two radicals. The square root of x plus five minus the square root of x equals one. We isolate one radical and square: the x's cancel, the square root of x is two, x is four.`,
          board: [
            {
              type: 'formula',
              latex: r`3)\ \ 3x + 1 = x + 5 \;\Rightarrow\; x = 2, \quad x + 5 = 7 \ge 0 \ \checkmark`,
            },
            { type: 'formula', latex: r`4)\ \ \sqrt{x + 5} = 1 + \sqrt{x}` },
            {
              type: 'formula',
              latex: r`x + 5 = 1 + 2\sqrt{x} + x \;\Rightarrow\; \sqrt{x} = 2 \;\Rightarrow\; x = 4`,
            },
            {
              type: 'write',
              text: r`Check: $\sqrt{9} - \sqrt{4} = 3 - 2 = 1$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`And an exam-level equation: the square root of two x plus one plus the square root of x minus three equals four. We isolate the first radical and square: eight times the square root of x minus three equals twelve minus x. Here a condition appears — x is at most twelve. We square once more and get a quadratic equation.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`5)\ \ \sqrt{2x + 1} + \sqrt{x - 3} = 4` },
            { type: 'formula', latex: r`2x + 1 = 16 - 8\sqrt{x - 3} + x - 3` },
            { type: 'formula', latex: r`8\sqrt{x - 3} = 12 - x, \qquad x \le 12` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`We square a second time: sixty-four times x minus three equals twelve minus x, squared. After simplifying: x squared minus eighty-eight x plus three hundred thirty-six equals zero. The discriminant is six thousand four hundred, and its square root is eighty. x is eighty-four or four. Now apply the condition and the check.`,
          board: [
            { type: 'formula', latex: r`64(x - 3) = 144 - 24x + x^2` },
            {
              type: 'formula',
              latex: r`x^2 - 88x + 336 = 0, \quad D = 6400, \quad x = \frac{88 \pm 80}{2}`,
            },
          ],
          check: {
            question: r`The solution of $\sqrt{2x + 1} + \sqrt{x - 3} = 4$:`,
            choices: [r`$x = 4$ and $x = 84$`, r`$x = 84$`, r`$x = 4$`, 'no roots'],
            answerIndex: 2,
            explanation: r`$x = 84 > 12$ is an extraneous root: $\sqrt{169} + \sqrt{81} = 13 + 9 = 22 \ne 4$. $\ x = 4$: $\sqrt{9} + \sqrt{1} = 3 + 1 = 4$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Writing the answer without a check: for $\sqrt{x + 7} = x - 5$, the answer "$x = 9$; $x = 2$" is \emph{wrong}. Squaring is not an equivalent transformation: you need the condition $g(x) \ge 0$ or a check by substitution.
\end{remark}
\begin{remark}[mistake 2]
"$\sqrt{a} + \sqrt{b} = \sqrt{a + b}$" is \emph{wrong}: $\sqrt{9} + \sqrt{16} = 7$, $\ \sqrt{25} = 5$. In the same way, you can't take the root of $\sqrt{a + b}$ "term by term".
\end{remark}
\begin{remark}[mistake 3]
Squaring a difference incorrectly: "$(x - 5)^2 = x^2 - 25$" is \emph{wrong}; the correct result is $x^2 - 10x + 25$. And in an equation with two radicals, $(1 + \sqrt{x})^2 = 1 + 2\sqrt{x} + x$ — the middle term is needed.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first and most common is writing the answer without a check. Squaring is not an equivalent transformation: it adds extraneous roots. So either we write the condition, or we substitute the roots. The second mistake is adding radicals: the square root of nine plus the square root of sixteen is seven, but the square root of twenty-five is five. Not equal!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`"$x = 9$; $x = 2$" — no check ✗`, color: RED },
            {
              type: 'write',
              text: r`$\sqrt{f} = g$: condition $g \ge 0$ or substitution`,
              color: GREEN,
            },
            { type: 'write', text: r`$\sqrt{9} + \sqrt{16} = 7 \ne \sqrt{25} = 5$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is squaring a difference incorrectly. x minus five squared is not x squared minus twenty-five; there's a negative ten x in the middle. And in the equation with two radicals, when we square one plus the square root of x, the middle term, two times the square root of x, is very important — without it the solution falls apart.`,
          board: [
            { type: 'write', text: r`$(x - 5)^2 = x^2 - 25$ ✗`, color: RED },
            {
              type: 'formula',
              latex: r`(x - 5)^2 = x^2 - 10x + 25, \qquad (1 + \sqrt{x})^2 = 1 + 2\sqrt{x} + x`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. The square root of five minus x equals x plus one. Square it and apply the condition.`,
          board: [{ type: 'formula', latex: r`\sqrt{5 - x} = x + 1` }],
          check: {
            question: r`The solution of $\sqrt{5 - x} = x + 1$:`,
            choices: [r`$x = 1$ and $x = -4$`, r`$x = -4$`, 'no roots', r`$x = 1$`],
            answerIndex: 3,
            explanation: r`$5 - x = x^2 + 2x + 1$, $\ x^2 + 3x - 4 = 0$, $\ x = 1$ or $x = -4$. The condition $x + 1 \ge 0$: only $x = 1$ ($\sqrt{4} = 2$ ✓); at $x = -4$, $\sqrt{9} = 3 \ne -3$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\sqrt{f(x)} = g(x) \iff f(x) = g^2(x)$, $\ g(x) \ge 0$.
\item $\sqrt{f(x)} = \sqrt{g(x)} \iff f(x) = g(x) \ge 0$.
\item Squaring adds extraneous roots ($a^2 = b^2 \Rightarrow a = \pm b$) — a condition or a check is required.
\item Two radicals: isolate and square twice; if there are $x$ and $\sqrt{x}$, use $t = \sqrt{x} \ge 0$.
\end{itemize}
\textbf{Next topics:} radical inequalities, exponential and logarithmic equations (where the domain is checked too).`,
      steps: [
        {
          say: r`Let's sum up. To solve a radical equation, we isolate the radical and square. But squaring loses the sign and adds extraneous roots. So we write the condition that the right side is nonnegative, or check each root by substitution. If there are two radicals, we square twice.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\sqrt{f(x)} = g(x) \iff f(x) = g^2(x),\ \ g(x) \ge 0` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Squaring → extraneous root → check!', color: GREEN },
            { type: 'write', text: r`$x$ and $\sqrt{x}$ → $t = \sqrt{x} \ge 0$` },
          ],
        },
        {
          say: r`This habit — asking whether each transformation is equivalent — will be needed in logarithmic and exponential equations, and in inequalities too. On the National Certificate exam, an extraneous root is the most common trap: it's sure to be among the answer choices. Good luck!`,
          board: [
            {
              type: 'write',
              text: 'Next: radical inequalities, logarithmic equations',
            },
            { type: 'write', text: 'Is each step equivalent?', color: GREEN },
          ],
        },
      ],
    },
  ],
};
