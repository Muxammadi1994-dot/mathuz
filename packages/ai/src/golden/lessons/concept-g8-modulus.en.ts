import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 8. Concept lesson: absolute value equations and inequalities — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s5',
  conceptId: 'g8-modulus',
  locale: 'en',
  grade: 8,
  plan: {
    title: 'Absolute Value Equations and Inequalities',
    objectives: [
      'Interpret |x − a| as a distance on the number line',
      'Solve the equations |f(x)| = c and |f(x)| = |g(x)|',
      'Check the condition in |f(x)| = g(x) and discard extraneous solutions',
      'Solve the inequalities |f(x)| < c and |f(x)| > c',
      'Solve an equation with several absolute values by splitting into intervals',
    ],
    prerequisites: ['Absolute value', 'Linear equations and inequalities', 'Intervals'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: what is absolute value?',
        goal: 'Review the definition of absolute value and how to compute it',
        keyPoints: ['|x| = x (x ≥ 0), |x| = −x (x < 0)', '|−7| = 7, |3 − 8| = 5'],
        exampleIdeas: ['|2 − 9| + |−3| = 10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'An allowed error',
        goal: 'Show that absolute value expresses a "deviation"',
        keyPoints: ['The water must be 20°, with an error of ±3°', '|t − 20| ≤ 3'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Absolute value is distance',
        goal: 'See |x − a| as the distance between x and a, and solve an equation on the number line',
        keyPoints: [
          '|x − 3| = 5: the points 5 units away from 3',
          'x = 8 or x = −2',
          '|x + 1| = |x − (−1)|',
        ],
        exampleIdeas: ['|x + 1| = 4 → 3, −5'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The main types and why they work',
        goal: 'Derive the four main types of equations and inequalities from the definition of absolute value',
        keyPoints: [
          '|f| = c: c < 0 — no solutions, c = 0 — f = 0, c > 0 — f = ±c',
          '|f| = |g| ⇔ f = ±g',
          '|f| < c ⇔ −c < f < c',
          '|f| > c ⇔ f < −c or f > c',
        ],
        exampleIdeas: ['|x| < 3 → (−3, 3)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: '|f(x)| = g(x): the condition first',
        goal: 'Impose the condition g(x) ≥ 0, solve both cases and check',
        keyPoints: ['g(x) ≥ 0', 'f = g or f = −g', 'Check each solution against the condition'],
        exampleIdeas: ['|x + 3| = 2x → x = 3', '|x − 4| = 2x + 1 → x = 1'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: '|f| = c → |f| ≤ c → |f| > c → |f| = |g| → an equation with two absolute values',
        keyPoints: [
          '|3x − 6| = 9',
          '|2x − 1| ≤ 5',
          '|x + 2| > 3',
          '|x − 1| = |2x + 4|',
          '|x − 1| + |x − 5| = 6',
        ],
        exampleIdeas: [
          '5 and −1',
          '[−2, 3], 6 integers',
          'x < −5 or x > 1',
          '−5 and −1',
          '0 and 6',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'An absolute value equal to a negative number, writing |x| > c as an interval, not checking',
        keyPoints: [
          '|x − 3| = −2 — no solutions',
          '|x| > 3 ≠ −3 < x < 3',
          'Extraneous solutions in |f| = g',
        ],
        exampleIdeas: ['|x − 2| ≥ 4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull absolute value equations and inequalities together',
        keyPoints: [
          '|x − a| is the distance between x and a.',
          '|f| < c — one interval, |f| > c — two rays.',
          'For |f| = g(x), first the condition g(x) ≥ 0.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
The absolute value of a number:
\[ |x| = \begin{cases} x, & x \ge 0, \\ -x, & x < 0. \end{cases} \]
\end{definition}
Its geometric meaning: $|x|$ is the distance from the point $x$ to $0$ on the number line. An absolute value is never negative: $|7| = 7$, $\ |-7| = 7$, $\ |3 - 8| = |-5| = 5$.`,
      steps: [
        {
          say: r`Hello! Today we'll learn to solve equations and inequalities with absolute values. First, let's recall the definition. The absolute value of a positive number or zero is the number itself. The absolute value of a negative number is its opposite. That's why an absolute value is never negative.`,
          board: [
            { type: 'write', text: 'Definition of absolute value', color: BLUE },
            {
              type: 'formula',
              latex: r`|x| = \begin{cases} x, & x \ge 0, \\ -x, & x < 0 \end{cases}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The geometric meaning of absolute value is distance: the distance from the number to zero on the number line. Negative seven and seven are both seven units away from zero. For the absolute value of three minus eight, we first compute inside: negative five, and its absolute value is five.`,
          board: [
            { type: 'line', from: [-7.5, -2], to: [7.5, -2] },
            { type: 'point', at: [-7, -2], label: '−7' },
            { type: 'point', at: [0, -2], label: '0' },
            { type: 'point', at: [7, -2], label: '7' },
            { type: 'write', text: r`$|-7| = |7| = 7$` },
            { type: 'write', text: r`$|3 - 8| = |-5| = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Let's check. What is the absolute value of two minus nine plus the absolute value of negative three? Compute each absolute value separately.`,
          board: [{ type: 'write', text: r`$|2 - 9| + |-3| = \ ?$`, color: RED }],
          check: {
            question: r`What is $|2 - 9| + |-3|$?`,
            choices: ['$10$', '$-4$', '$4$', '$-10$'],
            answerIndex: 0,
            explanation: r`$|2 - 9| = |-7| = 7$, $\ |-3| = 3$; $\ 7 + 3 = 10$. $\ -4$ comes from computing $-7 + 3$ without taking the absolute values.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
In a laboratory, the water temperature must be $20^\circ$, with a deviation of up to $3^\circ$ allowed. Which temperatures are acceptable?
\end{example}
The deviation of the temperature $t$ from $20^\circ$ is $|t - 20|$. The condition: $|t - 20| \le 3$. On the number line, these are the points no more than $3$ units away from $20$: $17 \le t \le 23$. Words like "deviation", "error" and "difference" are written in mathematics using absolute value.`,
      steps: [
        {
          say: r`Now a real-life problem. In a laboratory, the water temperature must be twenty degrees, with an error of up to three degrees allowed. Which temperatures are acceptable? How much the temperature differs from twenty is the absolute value of t minus twenty. The condition: it must not exceed three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Required: $20^\circ$, error $\le 3^\circ$`, color: BLUE },
            { type: 'formula', latex: r`|t - 20| \le 3` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's look on the number line: three units to the left of twenty is seventeen, three units to the right is twenty-three. The acceptable temperatures are between seventeen and twenty-three. Absolute value translates the words "deviation", "difference" and "error" into the language of mathematics. Today we'll learn to solve such equations and inequalities quickly.`,
          board: [
            { type: 'line', from: [-7.5, -2], to: [7.5, -2] },
            { type: 'line', from: [-4, -2], to: [4, -2], color: GREEN },
            { type: 'point', at: [-4, -2], label: '17' },
            { type: 'point', at: [0, -2], label: '20' },
            { type: 'point', at: [4, -2], label: '23' },
            { type: 'write', text: r`$17 \le t \le 23$`, color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$|x - a|$ is the distance between the points $x$ and $a$ on the number line. For example, the equation $|x - 3| = 5$ means "find the points $5$ units away from $3$": $x = 3 + 5 = 8$ or $x = 3 - 5 = -2$.

We read $|x + 1|$ as $|x - (-1)|$: it's the distance from $x$ to $-1$. $|x + 1| = 4$: $\ x = -1 + 4 = 3$ or $x = -1 - 4 = -5$.`,
      steps: [
        {
          say: r`Let's find the key ourselves. The absolute value of x minus a is the distance between the points x and a on the number line. The equation absolute value of x minus three equals five is really the question: which points are five units away from three? Five to the right of three is eight, five to the left is negative two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$|x - a|$ — the distance from $x$ to $a$`, color: BLUE },
            { type: 'line', from: [-7.5, 0], to: [7.5, 0] },
            { type: 'line', from: [-5, 0], to: [0, 0], color: RED },
            { type: 'line', from: [0, 0], to: [5, 0], color: RED },
            { type: 'point', at: [-5, 0], label: '−2' },
            { type: 'point', at: [0, 0], label: '3' },
            { type: 'point', at: [5, 0], label: '8' },
            { type: 'write', text: r`$|x - 3| = 5$: $\ x = 8$ or $x = -2$`, color: GREEN },
          ],
        },
        {
          say: r`What if there's a plus inside the absolute value? We read x plus one as x minus negative one. So the absolute value of x plus one is the distance from x to negative one. That's why such equations have two answers: one to the right of the given point and one to the left.`,
          board: [
            { type: 'formula', latex: r`|x + 1| = |x - (-1)|` },
            { type: 'write', text: r`— the distance from $x$ to $-1$` },
            { type: 'write', text: 'Two answers: to the right and to the left', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now on your own. The absolute value of x plus one equals four. Find the points four units away from negative one.`,
          board: [{ type: 'write', text: r`$|x + 1| = 4$`, color: RED }],
          check: {
            question: r`The solutions of $|x + 1| = 4$:`,
            choices: [r`$3$ and $-5$`, r`$5$ and $-3$`, '$3$', r`$4$ and $-4$`],
            answerIndex: 0,
            explanation: r`$-1 + 4 = 3$, $\ -1 - 4 = -5$. Check: $|3 + 1| = 4$, $\ |-5 + 1| = 4$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[the main types]
$c$ is a number; $f$, $g$ are expressions.
\begin{enumerate}
\item $|f| = c$: if $c < 0$, there are no solutions; if $c = 0$, then $f = 0$; if $c > 0$, then $f = c$ or $f = -c$.
\item $|f| = |g| \iff f = g$ or $f = -g$.
\item $|f| < c \iff -c < f < c$ \ ($c > 0$).
\item $|f| > c \iff f < -c$ or $f > c$ \ ($c > 0$).
\end{enumerate}
\end{theorem}
\begin{proof}
1) An absolute value is never negative, so for $c < 0$ the equality is impossible. For $c \ge 0$, by the definition of absolute value, $|f| = f$ or $|f| = -f$, so $f = c$ or $-f = c$.

2) Two nonnegative numbers are equal $\iff$ their squares are equal: $f^2 = g^2 \iff (f - g)(f + g) = 0$.

3) $|f| < c$ means that on the number line the distance from $f$ to $0$ is less than $c$, that is, the number $f$ lies between $-c$ and $c$.

4) This is the opposite of case 3: the distance is greater than $c$ — the number $f$ lies to the left of $-c$ or to the right of $c$.
\end{proof}`,
      steps: [
        {
          say: r`Now let's organize the main types. The first type: the absolute value of f equals c. If c is negative — no solutions, because an absolute value is never negative. If c is zero — f equals zero. If c is positive — f is plus c or minus c. This follows directly from the definition.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $|f| = c$`, color: BLUE },
            { type: 'write', text: r`$c < 0$: no solutions; $\ c = 0$: $f = 0$` },
            { type: 'write', text: r`$c > 0$: $\ f = c$ or $f = -c$`, color: GREEN },
            { type: 'write', text: r`2) $|f| = |g| \iff f = g$ or $f = -g$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The second type: two absolute values are equal. If two nonnegative numbers are equal, their squares are equal too. f squared minus g squared is f minus g times f plus g, which equals zero. So f equals g or f equals negative g.`,
          board: [
            { type: 'formula', latex: r`|f| = |g| \iff f^2 = g^2 \iff (f - g)(f + g) = 0` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now inequalities — here distance helps a lot. The absolute value of f is less than c: the distance from zero is less than c, so f is between negative c and c — one interval. The absolute value of f is greater than c: the distance is large, so f is to the left of negative c or to the right of c — two rays.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $|f| < c \iff -c < f < c$`, color: BLUE },
            { type: 'line', from: [-7.5, 2], to: [7.5, 2] },
            { type: 'line', from: [-4, 2], to: [4, 2], color: GREEN },
            { type: 'point', at: [-4, 2], label: '−c' },
            { type: 'point', at: [4, 2], label: 'c' },
            { type: 'write', text: r`4) $|f| > c \iff f < -c$ or $f > c$`, color: BLUE },
            { type: 'line', from: [-7.5, -3], to: [7.5, -3] },
            { type: 'line', from: [-7.5, -3], to: [-4, -3], color: RED },
            { type: 'line', from: [4, -3], to: [7.5, -3], color: RED },
            { type: 'point', at: [-4, -3], label: '−c' },
            { type: 'point', at: [4, -3], label: 'c' },
          ],
        },
        {
          say: r`Now you: what is the solution of the inequality absolute value of x is less than three? Picture the points whose distance from zero is less than three.`,
          board: [{ type: 'write', text: r`$|x| < 3$`, color: RED }],
          check: {
            question: r`The solution of the inequality $|x| < 3$:`,
            choices: [
              r`$(-3, 3)$`,
              r`$(-\infty, 3)$`,
              r`$(-\infty, -3) \cup (3, +\infty)$`,
              r`$[0, 3)$`,
            ],
            answerIndex: 0,
            explanation: r`The distance from zero is less than $3$: $-3 < x < 3$. $\ (-\infty, 3)$ is wrong — for example, at $x = -5$, $|x| = 5 > 3$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[the equation $|f(x)| = g(x)$]
\begin{enumerate}
\item The condition: $g(x) \ge 0$ (an absolute value is never negative).
\item Solve both cases: $f(x) = g(x)$ or $f(x) = -g(x)$.
\item Check each solution against the condition $g(x) \ge 0$; if it fails, the solution is extraneous — discard it.
\end{enumerate}
\end{rule}
For example, $|x + 3| = 2x$. The condition: $2x \ge 0$. $\ x + 3 = 2x \Rightarrow x = 3$ ($2x = 6 \ge 0$ ✓). $\ x + 3 = -2x \Rightarrow x = -1$ ($2x = -2 < 0$ — extraneous). Answer: $x = 3$. Check: $|3 + 3| = 6 = 2 \cdot 3$; $\ |-1 + 3| = 2 \ne -2$.`,
      steps: [
        {
          say: r`Now the trickiest type: on the right side of the absolute value there's an expression, not a number. For example, the absolute value of x plus three equals two x. Step one is the condition: two x must not be negative, because it equals an absolute value. Then we solve both cases and check each solution against the condition.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$|f(x)| = g(x)$`, color: BLUE },
            { type: 'write', text: r`1) condition: $g(x) \ge 0$`, color: RED },
            { type: 'write', text: r`2) $f = g$ or $f = -g$` },
            { type: 'write', text: '3) check the solutions against the condition' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`x plus three equals two x — x is three; two x is six, positive, so the solution is valid. x plus three equals negative two x — three x is negative three, x is negative one. Check the condition: two x is negative two, negative! This is an extraneous solution. Indeed, the absolute value of negative one plus three is two, not negative two. The answer is only three.`,
          board: [
            { type: 'write', text: r`$|x + 3| = 2x$, $\ 2x \ge 0$`, color: BLUE },
            { type: 'write', text: r`$x + 3 = 2x \Rightarrow x = 3$ ✓ $(6 \ge 0)$`, color: GREEN },
            { type: 'write', text: r`$x + 3 = -2x \Rightarrow x = -1$ ✗ $(-2 < 0)$`, color: RED },
            { type: 'write', text: r`Answer: $x = 3$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now on your own: the absolute value of x minus four equals two x plus one. First write the condition, then solve both cases and check.`,
          board: [{ type: 'write', text: r`$|x - 4| = 2x + 1$`, color: RED }],
          check: {
            question: r`The solution of $|x - 4| = 2x + 1$:`,
            choices: ['$x = 1$', '$x = -5$', r`$x = 1$ and $x = -5$`, 'No solutions'],
            answerIndex: 0,
            explanation: r`$x - 4 = 2x + 1 \Rightarrow x = -5$, but $2x + 1 = -9 < 0$ — extraneous. $x - 4 = -2x - 1 \Rightarrow x = 1$, $\ 2x + 1 = 3 \ge 0$ ✓. Check: $|1 - 4| = 3$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Solve $|3x - 6| = 9$.
\end{example}
\begin{solution}
$3x - 6 = 9 \Rightarrow x = 5$; $\ 3x - 6 = -9 \Rightarrow x = -1$.
\end{solution}
\begin{example}
Solve $|2x - 1| \le 5$. How many integer solutions does it have?
\end{example}
\begin{solution}
$-5 \le 2x - 1 \le 5 \iff -4 \le 2x \le 6 \iff -2 \le x \le 3$. The integer solutions: $-2, -1, 0, 1, 2, 3$ — six of them.
\end{solution}
\begin{example}
Solve $|x + 2| > 3$.
\end{example}
\begin{solution}
$x + 2 < -3$ or $x + 2 > 3$: $\ x < -5$ or $x > 1$. Answer: $(-\infty, -5) \cup (1, +\infty)$.
\end{solution}
\begin{example}
Solve $|x - 1| = |2x + 4|$.
\end{example}
\begin{solution}
$x - 1 = 2x + 4 \Rightarrow x = -5$; $\ x - 1 = -(2x + 4) \Rightarrow 3x = -3 \Rightarrow x = -1$. Check: $|-6| = |-6|$, $\ |-2| = |2|$.
\end{solution}
\begin{example}[exam level]
Solve $|x - 1| + |x - 5| = 6$.
\end{example}
\begin{solution}
The expressions inside the absolute values become zero at $x = 1$ and $x = 5$ — we split the number line into three intervals.

$x < 1$: $(1 - x) + (5 - x) = 6 \Rightarrow 6 - 2x = 6 \Rightarrow x = 0$ ✓.

$1 \le x \le 5$: $(x - 1) + (5 - x) = 4 \ne 6$ — no solutions.

$x > 5$: $(x - 1) + (x - 5) = 6 \Rightarrow 2x = 12 \Rightarrow x = 6$ ✓.

Answer: $x = 0$, $x = 6$. Geometric meaning: the points whose distances to $1$ and to $5$ add up to $6$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: the absolute value of three x minus six is nine. The right side is a positive number — two cases: three x minus six equals nine or negative nine. The first gives x equals five, the second gives x equals negative one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $|3x - 6| = 9$`, color: BLUE },
            { type: 'write', text: r`$3x - 6 = 9 \Rightarrow x = 5$` },
            { type: 'write', text: r`$3x - 6 = -9 \Rightarrow x = -1$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second is an inequality: the absolute value of two x minus one is no more than five. The absolute value is small — so one interval: two x minus one is between negative five and five. Add one to every part, then divide by two: x is between negative two and three. How many integers are in this interval?`,
          board: [
            { type: 'write', text: r`2) $-5 \le 2x - 1 \le 5$`, color: BLUE },
            { type: 'write', text: r`$-4 \le 2x \le 6 \iff -2 \le x \le 3$` },
            { type: 'line', from: [-7.5, -4], to: [7.5, -4] },
            { type: 'line', from: [-4, -4], to: [6, -4], color: GREEN },
            { type: 'point', at: [-4, -4], label: '−2' },
            { type: 'point', at: [6, -4], label: '3' },
          ],
          check: {
            question: r`How many integer solutions does the inequality $|2x - 1| \le 5$ have?`,
            choices: ['$6$', '$5$', '$4$', '$7$'],
            answerIndex: 0,
            explanation: r`$-2 \le x \le 3$: $\ -2, -1, 0, 1, 2, 3$ — six of them. The endpoints are included because the inequality is not strict.`,
          },
        },
        {
          say: r`The third: the absolute value of x plus two is greater than three. The absolute value is large — two rays: x plus two is less than negative three or greater than three. x is less than negative five or greater than one. The fourth: two absolute values are equal: x minus one equals two x plus four, or its opposite. The solutions are negative five and negative one.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $|x + 2| > 3$: $\ x + 2 < -3$ or $x + 2 > 3$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x < -5$ or $x > 1$`, color: GREEN },
            { type: 'write', text: r`4) $|x - 1| = |2x + 4|$`, color: BLUE },
            { type: 'write', text: r`$x - 1 = 2x + 4 \Rightarrow x = -5$` },
            { type: 'write', text: r`$x - 1 = -2x - 4 \Rightarrow x = -1$`, color: GREEN },
          ],
        },
        {
          say: r`And an exam-level equation: the absolute value of x minus one plus the absolute value of x minus five equals six. The expressions inside become zero at one and five — we split the number line into three parts. On the middle interval the sum is always four — that's the distance between one and five, not six. On the outer intervals, remove the absolute value bars and solve the equation.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $|x - 1| + |x - 5| = 6$`, color: BLUE },
            { type: 'line', from: [-7.5, 0], to: [7.5, 0] },
            { type: 'point', at: [-2, 0], label: '1' },
            { type: 'point', at: [2, 0], label: '5' },
            { type: 'write', text: r`$x < 1$: $\ 6 - 2x = 6$` },
            { type: 'write', text: r`$1 \le x \le 5$: $\ 4 \ne 6$` },
            { type: 'write', text: r`$x > 5$: $\ 2x - 6 = 6$` },
          ],
          check: {
            question: r`The solutions of $|x - 1| + |x - 5| = 6$:`,
            choices: [r`$0$ and $6$`, r`$1$ and $5$`, r`$-1$ and $7$`, 'No solutions'],
            answerIndex: 0,
            explanation: r`$x < 1$: $x = 0$; $\ x > 5$: $x = 6$. Check: $|0 - 1| + |0 - 5| = 1 + 5 = 6$, $\ |6 - 1| + |6 - 5| = 5 + 1 = 6$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Solving $|x - 3| = -2$ as "$x - 3 = \pm 2$". An absolute value cannot equal a negative number — there are \emph{no solutions}.
\end{remark}
\begin{remark}[mistake 2]
Writing $|x| > 3$ as "$-3 < x < 3$". That's the solution of $|x| < 3$! $|x| > 3 \iff x < -3$ or $x > 3$. Check with one number: at $x = 0$, $|0| = 0 > 3$ is false, so $0$ is not a solution.
\end{remark}
\begin{remark}[mistake 3]
Not checking the condition $g(x) \ge 0$ in $|f(x)| = g(x)$. In $|x + 3| = 2x$, $x = -1$ is extraneous: $|2| \ne -2$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is setting an absolute value equal to a negative number. The absolute value of x minus three equals negative two — don't try to solve it, there are no solutions: an absolute value is never negative. The second is mixing up the less-than and greater-than signs. If the absolute value of x is greater than three, the answer is two rays, not an interval. Try zero: zero is not greater than three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$|x - 3| = -2$ → no solutions!`, color: RED },
            { type: 'write', text: r`$|x| > 3$: $\ -3 < x < 3$ ✗`, color: RED },
            { type: 'write', text: r`$|x| > 3$: $\ x < -3$ or $x > 3$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is not checking the condition when the right side is an expression. We saw it today: in the equation absolute value of x plus three equals two x, negative one is an extraneous solution. If you write it in the answer, an absolute value ends up equal to a negative number. Always substitute and check!`,
          board: [
            { type: 'write', text: r`$|x + 3| = 2x$: $\ x = -1$ → $|2| = -2$ ✗`, color: RED },
            { type: 'write', text: r`$|f| = g$: first $g \ge 0$!`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's test ourselves. The absolute value of x minus two is greater than or equal to four. Is the answer one interval or two rays? Choose the correct option.`,
          board: [{ type: 'write', text: r`$|x - 2| \ge 4$`, color: RED }],
          check: {
            question: r`The solution of the inequality $|x - 2| \ge 4$:`,
            choices: [
              r`$-2 \le x \le 6$`,
              r`$x \le -2$ or $x \ge 6$`,
              r`$x \ge 6$`,
              r`$x \le -4$ or $x \ge 4$`,
            ],
            answerIndex: 1,
            explanation: r`$x - 2 \le -4$ or $x - 2 \ge 4$: $\ x \le -2$ or $x \ge 6$. $\ -2 \le x \le 6$ is the solution of $|x - 2| \le 4$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $|x - a|$ is the distance between $x$ and $a$ on the number line.
\item $|f| = c$: $c < 0$ — no solutions, $c \ge 0$ — $f = \pm c$. $\ |f| = |g| \iff f = \pm g$.
\item $|f| < c \iff -c < f < c$ (an interval); $\ |f| > c \iff f < -c$ or $f > c$ (two rays).
\item $|f| = g(x)$: first $g(x) \ge 0$, then $f = \pm g$, then check the solutions.
\item Several absolute values — split into intervals at the zeros of the expressions inside.
\end{itemize}
\textbf{Next topics:} quadratic inequalities, the interval method, graphs of functions with absolute values.`,
      steps: [
        {
          say: r`Let's sum up. The absolute value of x minus a is the distance between x and a. If an absolute value equals a number — two cases. If the absolute value is less than a number — one interval; if it's greater — two rays. If the right side is an expression — first the condition, then the check.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`|f| < c \iff -c < f < c` },
            { type: 'formula', latex: r`|f| > c \iff f < -c \ \text{or} \ f > c` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$|f| = g$: first $g \ge 0$` },
          ],
        },
        {
          say: r`Absolute value problems come up very often on the National Certificate exam and on university entrance tests. In every problem, think first: is this a question about distance? Often one sketch of the number line shows the whole solution. Good luck!`,
          board: [
            { type: 'write', text: 'Next: quadratic inequalities, the interval method' },
            {
              type: 'write',
              text: 'Absolute value is distance: draw the number line!',
              color: GREEN,
            },
          ],
        },
      ],
    },
  ],
};
