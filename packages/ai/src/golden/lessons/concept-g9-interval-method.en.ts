import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 9. Concept lesson: solving inequalities with the interval method (sign chart) — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s1',
  conceptId: 'g9-interval-method',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'The Interval Method',
    objectives: [
      'Explain how the sign of a product or quotient depends on the signs of the factors',
      'Justify why the interval method works',
      'Solve polynomial and rational inequalities with the interval method',
      'Handle roots of even multiplicity and zeros of the denominator correctly',
      'Write the answer correctly as a union of intervals',
    ],
    prerequisites: [
      'Linear inequalities, intervals on the number line',
      'Factoring a quadratic trinomial',
      'Sign rules for a product',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the sign of a product',
        goal: 'Review the sign of a product and the sign of the binomial x − a',
        keyPoints: [
          'An odd number of negative factors — the product is negative',
          'x − a > 0 ⇔ x > a',
        ],
        exampleIdeas: ['The sign of (x − 5)(x + 2) at x = 0'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Checking cases takes too long',
        goal: 'Show that an inequality with three factors has 8 sign combinations',
        keyPoints: ['(x − 1)(x + 3)(x − 4) > 0', '2³ = 8 cases'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'The sign does not change between zeros',
        goal: 'Take one number from each interval and notice that the signs alternate',
        keyPoints: ['(x + 2)(x − 1)(x − 3)', 'x = −3, 0, 2, 4: − + − +'],
        exampleIdeas: ['(x + 1)(x − 2) on (−1, 2)'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Why the method works',
        goal: 'Justify that the sign changes only at zeros; roots of even multiplicity and fractions',
        keyPoints: [
          'x − a changes sign only at a',
          'On the rightmost interval the sign is "+"',
          'At a root of even multiplicity the sign stays the same',
          'Zeros of the denominator are open points',
        ],
        exampleIdeas: ['(x − 2)²(x + 1)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The algorithm',
        goal: 'The 5 steps of the interval method',
        keyPoints: [
          'Move everything to the left, 0 on the right',
          'Factor, with a positive coefficient of x',
          'Mark the zeros on the number line (closed/open)',
          '"+" on the right, then alternate',
          'The answer',
        ],
        exampleIdeas: ['(x − 1)(x + 3)(x − 4) > 0'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Product → quadratic trinomial → negative coefficient → fraction → even multiplicity + denominator',
        keyPoints: [
          '(x − 1)(x + 3)(x − 4) > 0',
          'x² − x − 6 ≤ 0',
          '(2 − x)(x + 5) ≥ 0',
          '(x + 1)/(x − 2) ≥ 0',
          '(x − 3)²(x + 1)/(x − 5) ≥ 0',
        ],
        exampleIdeas: [
          '(−3, 1) ∪ (4, +∞)',
          '[−2, 3]',
          '[−5, 2]',
          '(−∞, −1] ∪ (2, +∞)',
          '(−∞, −1] ∪ {3} ∪ (5, +∞)',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mistakes with a negative coefficient, a zero of the denominator and multiplying by the denominator',
        keyPoints: [
          'Putting "+" on the right without rewriting (2 − x)',
          'Including a zero of the denominator in the answer',
          'Multiplying the inequality by a denominator of unknown sign',
        ],
        exampleIdeas: ['(3 − x)/(x + 1) > 0 → (−1, 3)'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the method together',
        keyPoints: [
          'The sign can change only at zeros.',
          'Factor, put "+" on the right, alternate.',
          'At a root of even multiplicity the sign stays the same; a zero of the denominator is always open.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The sign of a product: if the number of negative factors is \emph{even}, the product is positive; if it is \emph{odd}, the product is negative. The same holds for a quotient.

The binomial $x - a$ is positive for $x > a$, negative for $x < a$ and equal to zero at $x = a$. So it changes sign at only one point — $x = a$.
\begin{example}
At $x = 0$: $(x - 5)(x + 2) = (-5) \cdot 2 = -10 < 0$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we'll learn one of the most powerful ways to solve inequalities — the interval method, also called a sign chart. First, let's recall the sign of a product: if the number of negative factors is even, the product is positive; if it's odd, the product is negative.`,
          board: [
            { type: 'write', text: 'The sign of a product', color: BLUE },
            { type: 'write', text: r`$(-) \cdot (-) = (+)$, $\ (-) \cdot (+) = (-)$` },
            { type: 'write', text: r`$(-)(-)(-) = (-)$ — an odd number of minuses`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now take the binomial x minus a. If x is greater than a, it's positive; if x is less, it's negative; and at a it equals zero. So this binomial changes sign at only one point — the point a. Remember this fact: the whole method is built on it.`,
          board: [
            { type: 'write', text: r`$x - a > 0 \iff x > a$` },
            { type: 'write', text: r`$x - a < 0 \iff x < a$` },
            { type: 'write', text: r`The sign changes only at $x = a$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. What is the sign of x minus five times x plus two when x equals zero?`,
          board: [{ type: 'write', text: r`$(x - 5)(x + 2)$, $\ x = 0$`, color: RED }],
          check: {
            question: r`The sign of $(x - 5)(x + 2)$ at $x = 0$:`,
            choices: ['positive', 'negative', 'zero', 'cannot be determined'],
            answerIndex: 1,
            explanation: r`$(0 - 5)(0 + 2) = -10 < 0$: one negative factor.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Solve the inequality $(x - 1)(x + 3)(x - 4) > 0$.
\end{example}
If we check cases, the product is positive when the number of negative factors is even: all positive or any two negative — that's $4$ systems, each with $3$ inequalities. As the number of factors grows, the number of cases grows fast: with $3$ factors there are $2^3 = 8$ sign combinations. We need a faster way.`,
      steps: [
        {
          say: r`Now a problem. The product of x minus one, x plus three and x minus four is greater than zero. If we check cases: all factors positive, or any two negative — that's four systems, each with three inequalities. It takes very long, and it's easy to make a mistake.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(x - 1)(x + 3)(x - 4) > 0$`, color: BLUE },
            { type: 'write', text: r`$(+)(+)(+)$, $\ (+)(-)(-)$, $\ (-)(+)(-)$, $\ (-)(-)(+)$` },
            { type: 'write', text: r`$4$ systems $\times$ $3$ inequalities ?!`, color: RED },
          ],
        },
        {
          say: r`And with four factors there are already sixteen sign combinations. We need a faster and more reliable way. The key idea is this: each factor changes sign at only one point. Let's use that.`,
          board: [
            { type: 'write', text: r`$3$ factors: $2^3 = 8$ combinations` },
            { type: 'write', text: 'We need a faster way!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`The zeros of the function $f(x) = (x + 2)(x - 1)(x - 3)$ — the numbers $-2$, $1$, $3$ — divide the number line into four intervals. Let's take one number from each interval and find the sign:
\begin{center}
\begin{tabular}{ccc}
interval & test number & $f$ \\
$(-\infty, -2)$ & $-3$ & $(-1)(-4)(-6) = -24$ \\
$(-2, 1)$ & $0$ & $2 \cdot (-1)(-3) = 6$ \\
$(1, 3)$ & $2$ & $4 \cdot 1 \cdot (-1) = -4$ \\
$(3, +\infty)$ & $4$ & $6 \cdot 3 \cdot 1 = 18$
\end{tabular}
\end{center}
The signs alternate: $-$, $+$, $-$, $+$. On the rightmost interval the sign is "$+$".`,
      steps: [
        {
          say: r`Let's do an experiment ourselves. The product of x plus two, x minus one and x minus three. Its zeros are minus two, one and three. They divide the number line into four intervals. Let's take a number from each interval and compute the product.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$f = (x + 2)(x - 1)(x - 3)$, zeros: $-2$, $1$, $3$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = -3$: $\ (-1)(-4)(-6) = -24$` },
            { type: 'write', text: r`$x = 0$: $\ 2 \cdot (-1)(-3) = 6$` },
            { type: 'write', text: r`$x = 2$: $\ 4 \cdot 1 \cdot (-1) = -4$` },
            { type: 'write', text: r`$x = 4$: $\ 6 \cdot 3 \cdot 1 = 18$` },
          ],
        },
        {
          say: r`Look at the signs: minus, plus, minus, plus — they alternate, and on the right it's plus. You can see it clearly on the graph: at each zero the curve crosses the axis and goes to the other side. And between two zeros the graph doesn't cross the axis — the sign doesn't change.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: '(x + 2)*(x - 1)*(x - 3)/2', color: BLUE },
            { type: 'point', at: [-2, 0], label: '−2' },
            { type: 'point', at: [1, 0], label: '1' },
            { type: 'point', at: [3, 0], label: '3' },
            { type: 'write', text: r`$- \quad + \quad - \quad +$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now on your own: x plus one times x minus two. What is the sign of this expression on the interval from minus one to two? Take a convenient number from the interval — for example, zero.`,
          board: [{ type: 'write', text: r`$(x + 1)(x - 2)$ — on $(-1, 2)$?`, color: RED }],
          check: {
            question: r`The sign of $(x + 1)(x - 2)$ on the interval $(-1, 2)$:`,
            choices: ['positive', 'negative', 'changes inside the interval', 'zero'],
            answerIndex: 1,
            explanation: r`$x = 0$: $1 \cdot (-2) = -2 < 0$. There are no zeros inside the interval, so the sign is the same on the whole interval.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[the basis of the interval method]
Let $f(x) = (x - x_1)(x - x_2)\cdots(x - x_n)$, where $x_1 > x_2 > \dots > x_n$. Then on each interval $(x_{k+1}, x_k)$ the sign of $f$ is constant; on the rightmost interval $(x_1, +\infty)$ we have $f > 0$, and the sign changes when passing through each zero.
\end{theorem}
\begin{proof}
Each factor $x - x_k$ changes sign only at the point $x_k$. Between two neighboring zeros no factor changes sign — so the sign of the product doesn't change either. For $x > x_1$ all the factors are positive — $f > 0$. When passing through the point $x_k$, exactly one factor changes sign — and so does the product.
\end{proof}
\begin{remark}
1) If a factor is raised to an even power ($(x - a)^2$, $(x - a)^4$ …), then the sign does \emph{not change} when passing through $a$: $(x - a)^2 \ge 0$.

2) The sign of a fraction $\frac{P(x)}{Q(x)}$ is the same as the sign of the product $P(x) \cdot Q(x)$, but the zeros of the denominator are not in the domain — they are always "open" points (not included in the answer).
\end{remark}`,
      steps: [
        {
          say: r`Now let's justify why this happens. Each factor changes sign only at its own zero. Between two neighboring zeros no factor changes sign — so the sign of the product doesn't change either. On the rightmost interval all the factors are positive, so there it's plus.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Why does it work?', color: BLUE },
            { type: 'write', text: r`$x - x_k$ changes sign only at $x_k$` },
            { type: 'write', text: 'The sign does not change between zeros' },
            { type: 'write', text: r`$x > x_1$: all factors $> 0$ → "$+$"`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`When passing through a zero, only one factor changes sign, so the product changes sign too. But what if a factor is squared? x minus two, squared, is never negative — it doesn't change sign. So at a root of even multiplicity the sign stays the same.`,
          board: [
            { type: 'write', text: r`$(x - a)^2 \ge 0$ — the sign does not change`, color: RED },
            { type: 'axes' },
            { type: 'plot', expr: '(x - 2)^2*(x + 1)/3', color: BLUE },
            { type: 'point', at: [-1, 0], label: '−1' },
            { type: 'point', at: [2, 0], label: '2' },
          ],
        },
        {
          say: r`Fractions work the same way: the sign of a quotient is the same as the sign of the product. But the zeros of the denominator make the expression undefined — they are never in the answer. On the number line we mark them as open points, even if the inequality is non-strict.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\frac{P(x)}{Q(x)} \ \text{and}\ P(x) \cdot Q(x) \ \text{— same signs}`,
            },
            { type: 'write', text: r`Points where $Q(x) = 0$ are always open (○)`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. x minus two, squared, times x plus one. When passing through which point does this expression not change sign?`,
          board: [{ type: 'write', text: r`$(x - 2)^2(x + 1)$`, color: RED }],
          check: {
            question: r`When passing through which point does $(x - 2)^2(x + 1)$ not change sign?`,
            choices: [r`$x = -1$`, r`$x = 2$`, r`$x = -2$`, r`it changes at both zeros`],
            answerIndex: 1,
            explanation: r`$(x - 2)^2$ is an even power; it is positive on both sides of $x = 2$. At the point $x = -1$ the sign does change.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[the interval method]
\begin{enumerate}
\item Move all the terms to the left side: $0$ must remain on the right.
\item Factor the left side; in each factor the coefficient of $x$ must be positive ($2 - x = -(x - 2)$: factor out the minus and reverse the inequality sign).
\item Mark the zeros of the numerator and the denominator on the number line: for a strict inequality all points are open; for a non-strict one the zeros of the numerator are closed (filled), and the zeros of the denominator are always open.
\item Put "$+$" on the rightmost interval and alternate the signs from right to left (at a zero of even multiplicity the sign stays the same).
\item Choose the intervals with the required sign and write the answer.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Now the algorithm — five steps. First: move everything to the left, so zero remains on the right. Second: factor, and in each factor the coefficient of x must be positive. Third: mark the zeros on the number line — as closed or open points.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $0$ on the right`, color: BLUE },
            { type: 'write', text: r`2) Factors, "$+$" in front of $x$`, color: BLUE },
            { type: 'write', text: '3) Zeros: closed (●) or open (○)', color: BLUE },
            { type: 'write', text: r`4) "$+$" on the right, then alternate`, color: BLUE },
            { type: 'write', text: '5) Answer — a union of intervals', color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's go back to the inequality from the beginning of the lesson. The zeros are minus three, one and four. The inequality is strict — all the points are open. Plus on the right, then minus, plus, minus. We need greater than zero — we take the intervals with a plus. Which intervals are they?`,
          board: [
            { type: 'write', text: r`$(x - 1)(x + 3)(x - 4) > 0$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: '(x - 1)*(x + 3)*(x - 4)/6', color: BLUE },
            { type: 'point', at: [-3, 0], label: '−3' },
            { type: 'point', at: [1, 0], label: '1' },
            { type: 'point', at: [4, 0], label: '4' },
            { type: 'write', text: r`$- \quad + \quad - \quad +$`, color: RED },
          ],
          check: {
            question: r`The solution of the inequality $(x - 1)(x + 3)(x - 4) > 0$:`,
            choices: [
              r`$(-3, 1) \cup (4, +\infty)$`,
              r`$(-\infty, -3) \cup (1, 4)$`,
              r`$(-3, 4)$`,
              r`$[-3, 1] \cup [4, +\infty)$`,
            ],
            answerIndex: 0,
            explanation: r`From right to left: $(4, +\infty)$ — "$+$", $(1, 4)$ — "$-$", $(-3, 1)$ — "$+$", $(-\infty, -3)$ — "$-$". The inequality is strict — the endpoints are not included.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$x^2 - x - 6 \le 0$.
\end{example}
\begin{solution}
$x^2 - x - 6 = (x - 3)(x + 2)$. Zeros $-2$, $3$ (closed). Signs: $+$, $-$, $+$. Answer: $[-2, 3]$.
\end{solution}
\begin{example}
$(2 - x)(x + 5) \ge 0$.
\end{example}
\begin{solution}
$2 - x = -(x - 2)$: $\ -(x - 2)(x + 5) \ge 0 \iff (x - 2)(x + 5) \le 0$. Zeros $-5$, $2$. Answer: $[-5, 2]$.
\end{solution}
\begin{example}
$\frac{x + 1}{x - 2} \ge 0$.
\end{example}
\begin{solution}
The zero of the numerator is $-1$ (closed), the zero of the denominator is $2$ (open). Signs: $+$, $-$, $+$. Answer: $(-\infty, -1] \cup (2, +\infty)$.
\end{solution}
\begin{example}[exam level]
$\frac{(x - 3)^2(x + 1)}{x - 5} \ge 0$.
\end{example}
\begin{solution}
Zeros: $-1$ (closed), $3$ (closed, even multiplicity), $5$ (open). From right to left: $(5, +\infty)$ — $+$; $(3, 5)$ — $-$; passing through $3$ the sign stays the same: $(-1, 3)$ — $-$; $(-\infty, -1)$ — $+$. At $x = 3$ the expression equals $0$ — that's a solution too! Answer: $(-\infty, -1] \cup \{3\} \cup (5, +\infty)$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: x squared minus x minus six is less than or equal to zero. First we factor: x minus three times x plus two. The zeros are minus two and three; the inequality is non-strict, so the points are closed. Signs: plus, minus, plus. We need minus: from minus two to three, including the endpoints.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x^2 - x - 6 \le 0$`, color: BLUE },
            { type: 'write', text: r`$(x - 3)(x + 2) \le 0$, zeros: $-2$, $3$ (●)` },
            { type: 'write', text: r`$+ \quad - \quad +$` },
            { type: 'write', text: r`$x \in [-2, 3]$`, color: GREEN },
          ],
        },
        {
          say: r`The second: two minus x times x plus five is greater than or equal to zero. Careful: in the first factor the coefficient of x is negative! Write it as minus, x minus two, and multiply both sides by minus one — the inequality sign reverses. Now it's the usual case: from minus five to two.`,
          board: [
            { type: 'write', text: r`2) $(2 - x)(x + 5) \ge 0$`, color: BLUE },
            { type: 'write', text: r`$-(x - 2)(x + 5) \ge 0 \ | \cdot (-1)$` },
            { type: 'write', text: r`$(x - 2)(x + 5) \le 0$` },
            { type: 'write', text: r`$x \in [-5, 2]$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third is a fraction: x plus one over x minus two is greater than or equal to zero. The zero of the numerator, minus one, is a closed point. The zero of the denominator, two, is always open, because we can't divide by zero. Signs: plus, minus, plus. Write the answer yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\frac{x + 1}{x - 2} \ge 0$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: '(x + 1)/(x - 2)', color: BLUE },
            { type: 'point', at: [-1, 0], label: '−1 (●)' },
            { type: 'point', at: [2, 0], label: '2 (○)' },
            { type: 'write', text: r`$+ \quad - \quad +$` },
          ],
          check: {
            question: r`The solution of the inequality $\frac{x + 1}{x - 2} \ge 0$:`,
            choices: [
              r`$(-\infty, -1] \cup [2, +\infty)$`,
              r`$[-1, 2)$`,
              r`$(-\infty, -1] \cup (2, +\infty)$`,
              r`$(-\infty, -1) \cup (2, +\infty)$`,
            ],
            answerIndex: 2,
            explanation: r`The intervals with the sign "$+$"; $-1$ is included (the expression equals $0$), $2$ is not (the denominator equals $0$).`,
          },
        },
        {
          say: r`And an exam-level problem. x minus three, squared, times x plus one, over x minus five — greater than or equal to zero. The zeros: minus one and three are closed, five is open. Three is a root of even multiplicity, so the sign stays the same there. From right to left: plus, then minus, passing through three — minus again, and after minus one — plus.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`4)\ \frac{(x - 3)^2(x + 1)}{x - 5} \ge 0` },
            { type: 'write', text: r`Zeros: $-1$ (●), $\ 3$ (●, even), $\ 5$ (○)` },
            {
              type: 'write',
              text: r`$(-\infty, -1)$: $+$, $\ (-1, 3)$: $-$, $\ (3, 5)$: $-$, $\ (5, +\infty)$: $+$`,
            },
          ],
        },
        {
          say: r`Now put the answer together. Take the intervals with a plus and don't forget the closed points. Careful: at the point three the expression equals zero — with a non-strict inequality that's a solution too, even though the sign around it is minus!`,
          board: [{ type: 'write', text: r`Answer: $\ ?$`, color: RED }],
          check: {
            question: r`The solution of the inequality $\frac{(x - 3)^2(x + 1)}{x - 5} \ge 0$:`,
            choices: [
              r`$(-\infty, -1] \cup (5, +\infty)$`,
              r`$(-\infty, -1] \cup \{3\} \cup (5, +\infty)$`,
              r`$(-\infty, -1] \cup [3, 5)$`,
              r`$[-1, 5)$`,
            ],
            answerIndex: 1,
            explanation: r`The intervals with "$+$" are $(-\infty, -1]$ and $(5, +\infty)$, plus $x = 3$ (the expression equals $0$) — an isolated point. Losing it is the most common mistake.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Putting "$+$" on the right without rewriting a factor with a negative coefficient of $x$. In $(2 - x)(x + 5)$, for $x > 2$ the factor $2 - x < 0$ — the product is negative! First write $2 - x = -(x - 2)$.
\end{remark}
\begin{remark}[mistake 2]
Filling in a zero of the denominator in a non-strict inequality: for $\frac{x + 1}{x - 2} \ge 0$ the answer "$[2, +\infty)$" is \emph{wrong}: at $x = 2$ the fraction is undefined.
\end{remark}
\begin{remark}[mistake 3]
Multiplying the inequality by the denominator: $\frac{x + 1}{x - 2} \ge 0 \Rightarrow x + 1 \ge 0$ is \emph{wrong}. The sign of $x - 2$ is unknown: multiplying by a negative number reverses the inequality sign. Don't drop the denominator — in the interval method it takes part as an ordinary factor.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is not rewriting a factor in which x has a minus in front. Then the sign on the rightmost interval is actually minus, and the whole answer comes out reversed. The second is filling in a zero of the denominator. We can't divide by zero — zeros of the denominator are always open.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(2 - x)(\ldots)$: "$+$" on the right ✗`, color: RED },
            {
              type: 'write',
              text: r`$2 - x = -(x - 2)$, reverse the inequality sign ✓`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\frac{x + 1}{x - 2} \ge 0$: $\ [2, +\infty)$ ✗ $\quad (2, +\infty)$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is multiplying the inequality by the denominator and dropping it. The sign of the denominator is unknown: if it's negative, the inequality sign should have been reversed. So we don't drop the denominator — in the interval method it takes part as an ordinary factor; only its zeros are open.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{x + 1}{x - 2} \ge 0 \Rightarrow x + 1 \ge 0$ ✗`,
              color: RED,
            },
            { type: 'write', text: "Don't drop the denominator!", color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Three minus x over x plus one is greater than zero. There are two traps here: the minus in the numerator and the denominator. Solve carefully.`,
          board: [{ type: 'write', text: r`$\frac{3 - x}{x + 1} > 0$`, color: RED }],
          check: {
            question: r`The solution of the inequality $\frac{3 - x}{x + 1} > 0$:`,
            choices: [
              r`$(-\infty, -1) \cup (3, +\infty)$`,
              r`$(-1, 3)$`,
              r`$(-1, 3]$`,
              r`$(-\infty, 3)$`,
            ],
            answerIndex: 1,
            explanation: r`$\frac{3 - x}{x + 1} > 0 \iff \frac{x - 3}{x + 1} < 0$. Signs $+$, $-$, $+$: the interval with a minus is $(-1, 3)$. Check: at $x = 0$, $\frac{3}{1} > 0$ ✓.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A product (quotient) can change sign only at the zeros of its factors.
\item The algorithm: $0$ on the right $\to$ factor (with "$+$" in front of $x$) $\to$ zeros on the number line $\to$ "$+$" on the right, alternate $\to$ answer.
\item At a zero of even multiplicity the sign stays the same; with a non-strict inequality it may turn out to be an isolated solution.
\item Zeros of the denominator are always open.
\end{itemize}
\textbf{Next:} quadratic, exponential, logarithmic and trigonometric inequalities — in the end, they all come down to the interval method.`,
      steps: [
        {
          say: r`Let's sum up. An expression can change sign only at its zeros — that's the whole secret of the method. Factor, make the coefficients of x positive, mark the zeros, put a plus on the right and alternate. At a zero of even multiplicity the sign stays the same, and zeros of the denominator are always open.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'The sign changes only at zeros' },
            { type: 'write', text: r`"$+$" on the right, then alternate`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(x - a)^2$ — the sign stays; a zero of the denominator — ○` },
          ],
        },
        {
          say: r`The interval method isn't just today's topic: exponential, logarithmic and trigonometric inequalities come down to it in the end too. Such inequalities appear on the National Certificate exam every year, and they often ask for "the number of integer solutions". In the exercises, always mark whether a point is closed or open. Good luck!`,
          board: [
            { type: 'write', text: 'Next: exponential and logarithmic inequalities' },
            { type: 'write', text: 'Always: ● or ○ ?', color: GREEN },
          ],
        },
      ],
    },
  ],
};
