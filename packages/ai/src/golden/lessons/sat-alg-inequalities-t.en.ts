import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Digital SAT. Linear inequalities — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-alg-inequalities-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Linear Inequalities (Digital SAT)',
    objectives: [
      'Solve linear inequalities in one variable, flipping the sign exactly when multiplying or dividing by a negative',
      'Solve compound inequalities and count the integers in a solution set',
      'Translate "at most", "at least", "more than", "fewer than" into symbols and solve word problems',
      'Test points for inequalities in two variables and read the solution region, also with Desmos',
      'Avoid typical SAT traps with strict inequalities and integer answers',
    ],
    prerequisites: [
      'Linear equations in one variable',
      'The number line and comparing negative numbers',
      'Graphs of lines $y = mx + b$',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: inequality symbols and the number line',
        goal: 'Refresh the four symbols and how a solution set looks on a number line',
        keyPoints: [
          r`$<$, $>$ strict; $\le$, $\ge$ include the boundary`,
          'Open circle: boundary excluded; closed dot: included',
          'An inequality usually has infinitely many solutions',
        ],
        exampleIdeas: ['$x > 3$', r`$x \le -2$`],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A gym budget',
        goal: 'A budget question asks for a range of values, not a single value',
        keyPoints: [r`"At most" leads to $\le$`, 'The answer is a range, then a whole number'],
        exampleIdeas: ['30 dollars fee + 12 dollars per session, at most 100 dollars'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Linear inequality and its solution set',
        goal: 'Define a linear inequality and its solution set; translate words into symbols',
        keyPoints: [
          'Solution set = all values that make it true',
          r`at most $\le$, at least $\ge$, more than $>$, fewer than $<$`,
        ],
        exampleIdeas: [r`at least 18: $n \ge 18$`, r`no more than 40: $t \le 40$`],
      },
      {
        id: 'flip',
        kind: 'theorem',
        title: 'The flip rule',
        goal: 'Learn which operations keep the sign and which reverse it, and why',
        keyPoints: [
          'Adding or subtracting any number keeps the sign',
          'Multiplying or dividing by a positive number keeps the sign',
          'Multiplying or dividing by a negative number reverses it',
        ],
        exampleIdeas: [
          '$2 < 5$ but $-2 > -5$',
          r`$-2x > 6 \to x < -3$`,
          r`$7 - 3x \ge 19 \to x \le -4$`,
        ],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Multi-step and compound inequalities',
        goal: 'Solve with the equation routine, avoid dividing by negatives, and handle double inequalities',
        keyPoints: [
          'Same routine as for equations',
          'Collect $x$ on the side with the larger coefficient',
          'Compound: do the same operation to all three parts',
        ],
        exampleIdeas: [r`$3(x - 2) < 5x + 4 \to x > -5$`, r`$-3 \le 2x + 1 < 9 \to -2 \le x < 4$`],
      },
      {
        id: 'two-var',
        kind: 'method',
        title: 'Inequalities in two variables',
        goal: 'Interpret $y < mx + b$ as a half-plane and test points against a system',
        keyPoints: [
          r`Boundary line: dashed for $<$, $>$; solid for $\le$, $\ge$`,
          'Test a point: plug in both coordinates',
          'Desmos shades the regions; the overlap is the solution of a system',
        ],
        exampleIdeas: ['$y < 2x + 1$: $(0, 0)$ works', '$y < 2x + 1$, $y > -x$: $(2, 1)$'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: greatest integer → budget → average → capacity → parameter',
        keyPoints: [
          'Greatest integer with a strict inequality',
          'Budget with "at most"',
          'Average with "at least"',
          'Capacity problem',
          'Find a coefficient from the solution set',
        ],
        exampleIdeas: [
          '$4x - 5 < 19$: greatest integer $5$',
          r`$30 + 12n \le 100 \to n = 5$`,
          r`scores 82, 90, 75; average at least 85 → $x \ge 93$`,
          r`$5s + 48 \le 300 \to s = 50$`,
          r`$ax + 3 > 2x - 5$ has solution $x > -4 \to a = 4$`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the most common errors and how to avoid them',
        keyPoints: [
          'Flipping when subtracting a negative number (wrong)',
          'Forgetting to flip when dividing by a negative',
          'Including the boundary of a strict inequality in an integer answer',
        ],
        exampleIdeas: [
          r`$x - 5 > -3 \to x > 2$`,
          r`$-\frac{x}{3} \le 2 \to x \ge -6$`,
          '$x < 6$: greatest integer $5$',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main ideas and connect them to the next SAT topics',
        keyPoints: [
          'A linear inequality is solved like an equation, except that multiplying or dividing both sides by a negative number reverses the sign.',
          r`In word problems "at most" means $\le$ and "at least" means $\ge$, and when the answer must be a whole number you round in the direction the inequality allows.`,
          'A linear inequality in two variables describes a half-plane, and a point solves a system of inequalities only when it satisfies every inequality.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The four inequality symbols are $<$ (less than), $>$ (greater than), $\le$ (less than or equal to) and $\ge$ (greater than or equal to). The first two are \textbf{strict}: the boundary value is not included.
\begin{remark}
On a number line, a solution set such as $x > 3$ is a ray. An \emph{open circle} at $3$ shows that $3$ is excluded; a \emph{closed dot}, used for $\le$ and $\ge$, shows that the boundary is included.
\end{remark}`,
      steps: [
        {
          say: r`Welcome! Linear inequalities appear on every Digital SAT, often hidden inside word problems about budgets and limits. First the symbols: less than, greater than, and their "or equal to" versions. The strict ones, $<$ and $>$, do not include the boundary.`,
          board: [
            { type: 'write', text: 'Symbols', color: BLUE },
            { type: 'write', text: r`$<$, $>$: strict (boundary excluded)` },
            { type: 'write', text: r`$\le$, $\ge$: boundary included` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`An inequality has many solutions — a whole ray on the number line. Look at $x \le -2$: a closed dot at $-2$, because $-2$ itself is included, and everything to the left of it.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-7, 0], to: [7, 0] },
            { type: 'line', from: [-7, 0], to: [-2, 0], color: RED },
            { type: 'point', at: [-2, 0], label: '-2' },
            { type: 'point', at: [0, 0], label: '0' },
            { type: 'write', text: r`$x \le -2$: closed dot, shade left`, color: RED },
          ],
        },
        {
          say: r`Quick check. On the number line, "less" means further to the left. Which number satisfies $x \le -2$?`,
          board: [{ type: 'write', text: r`$x \le -2$: which number?` }],
          check: {
            question: r`Which number satisfies $x \le -2$?`,
            choices: [r`$-1$`, r`$0$`, r`$-5$`, r`$2$`],
            answerIndex: 2,
            explanation: r`$-5$ lies to the left of $-2$ on the number line, so $-5 \le -2$ is true. $-1$ is greater than $-2$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A gym charges a $30$-dollar membership fee plus $12$ dollars per session. Kamila can spend at most $100$ dollars this month. What is the greatest number of sessions she can attend?
\end{example}
With $n$ sessions the cost is $30 + 12n$, and "at most $100$" means
\[ 30 + 12n \le 100. \]
The answer is not one value of $n$ but a \emph{range} of values; then we pick the greatest whole number in it.`,
      steps: [
        {
          say: r`A typical SAT situation: a gym charges a 30-dollar fee plus 12 dollars per session, and Kamila can spend at most 100 dollars. How many sessions can she attend? Notice — she does not have to spend exactly 100.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Gym: 30 dollars + 12 dollars per session', color: BLUE },
            { type: 'write', text: 'spend AT MOST 100 dollars' },
          ],
        },
        {
          say: r`The cost is $30 + 12n$, and "at most 100" means less than or equal to 100. So we get an inequality, not an equation. Its solution is a whole range of values, and the question then asks for the greatest whole number in that range.`,
          board: [
            { type: 'write', text: r`$30 + 12n \le 100$`, color: RED },
            { type: 'write', text: 'answer = a range → greatest integer' },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
A \textbf{linear inequality in one variable} is an inequality that can be written as $ax + b < c$ (or with $>$, $\le$, $\ge$), where $a \ne 0$. Its \textbf{solution set} is the set of all values of $x$ that make it true.
\end{definition}
\begin{remark}[translating words]
\begin{itemize}
\item at most, no more than, maximum: $\le$
\item at least, no less than, minimum: $\ge$
\item more than, exceeds: $>$
\item fewer than, less than, below: $<$
\end{itemize}
\end{remark}`,
      steps: [
        {
          say: r`Definition: a linear inequality looks like a linear equation, but with an inequality sign. Its solution set is every value that makes it true — usually infinitely many.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Linear inequality', color: BLUE },
            { type: 'formula', latex: r`ax + b < c \quad (\text{or } >, \le, \ge)` },
            { type: 'write', text: 'solution set = ALL values that work' },
          ],
        },
        {
          say: r`On the SAT the sign is hidden in words. "At most" and "no more than" mean less than or equal. "At least" and "no less than" mean greater than or equal. "More than" and "fewer than" are strict.`,
          board: [
            { type: 'write', text: r`at most / no more than: $\le$` },
            { type: 'write', text: r`at least / no less than: $\ge$` },
            { type: 'write', text: r`more than: $>$; fewer than: $<$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Try a translation. A club needs at least 18 members to be registered. If $n$ is the number of members, which inequality describes the requirement?`,
          board: [{ type: 'write', text: 'at least 18 members' }],
          check: {
            question: r`A club needs at least $18$ members. Which inequality describes the number of members $n$?`,
            choices: [r`$n > 18$`, r`$n \ge 18$`, r`$n \le 18$`, r`$n < 18$`],
            answerIndex: 1,
            explanation: r`"At least $18$" means $18$ or more, so $n \ge 18$. The value $18$ itself is allowed, so the inequality is not strict.`,
          },
        },
      ],
    },
    /* 4. flip rule */
    {
      materialLatex: r`\begin{theorem}[operations on inequalities]
\begin{itemize}
\item Adding or subtracting the same number on both sides keeps the direction.
\item Multiplying or dividing both sides by the same \emph{positive} number keeps the direction.
\item Multiplying or dividing both sides by the same \emph{negative} number \textbf{reverses} the direction.
\end{itemize}
\end{theorem}
\begin{proof}[Why]
Multiplying by $-1$ reflects the number line about $0$, so the order of points reverses: $2 < 5$, but $-2 > -5$.
\end{proof}
\begin{example}
$-2x > 6$. Divide by $-2$ and flip: $x < -3$. Check with $x = -4$: $8 > 6$ ✓.
\end{example}`,
      steps: [
        {
          say: r`Here is the one rule that separates inequalities from equations. Adding, subtracting, multiplying or dividing by a positive number — nothing changes. But multiply or divide by a negative number, and the sign must flip.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Flip rule', color: BLUE },
            { type: 'write', text: '+, − any number: sign stays' },
            { type: 'write', text: '×, ÷ positive: sign stays' },
            { type: 'write', text: '×, ÷ NEGATIVE: sign FLIPS', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Why? Take $2 < 5$, true. Multiply both by $-1$: $-2$ and $-5$. On the number line $-2$ is to the right of $-5$, so now $-2 > -5$. Negation mirrors the number line, and the order reverses.`,
          board: [
            { type: 'write', text: r`$2 < 5$` },
            { type: 'write', text: r`$\cdot(-1)$: $-2 > -5$`, color: RED },
          ],
        },
        {
          say: r`Example: $-2x > 6$. Divide by $-2$ and flip: $x < -3$. Always check with a number from your answer: $x = -4$ gives $8 > 6$, true. And $x = 0$, outside the answer, gives $0 > 6$, false — good.`,
          board: [
            { type: 'write', text: r`$-2x > 6 \quad | \div (-2)$, flip` },
            { type: 'write', text: r`$x < -3$`, color: GREEN },
            { type: 'write', text: r`check $x = -4$: $8 > 6$ ✓` },
          ],
        },
        {
          say: r`Your turn. Move the 7 first, then divide by the negative coefficient — and remember what happens to the sign.`,
          board: [{ type: 'write', text: r`$7 - 3x \ge 19$` }],
          check: {
            question: r`Which is the solution of $7 - 3x \ge 19$?`,
            choices: [r`$x \ge -4$`, r`$x \le 4$`, r`$x \le -4$`, r`$x < -4$`],
            answerIndex: 2,
            explanation: r`$-3x \ge 12$. Dividing by $-3$ flips the sign: $x \le -4$. The sign stays non-strict, so $x < -4$ is wrong too.`,
          },
        },
      ],
    },
    /* 5. multi-step and compound */
    {
      materialLatex: r`\begin{example}
Solve $3(x - 2) < 5x + 4$.
\end{example}
\begin{solution}
$3x - 6 < 5x + 4$. Collect $x$ on the right, where its coefficient is larger, so no division by a negative is needed:
\[ -6 - 4 < 5x - 3x, \qquad -10 < 2x, \qquad x > -5. \]
\end{solution}
\begin{rule}[compound inequality]
In $p \le ax + b < q$, apply each operation to all three parts.
\end{rule}
\begin{example}
$-3 \le 2x + 1 < 9$. Subtract $1$: $-4 \le 2x < 8$. Divide by $2$: $-2 \le x < 4$. The integers in this set are $-2, -1, 0, 1, 2, 3$: six of them.
\end{example}`,
      steps: [
        {
          say: r`Multi-step inequalities use the same routine as equations. In $3(x - 2) < 5x + 4$, distribute: $3x - 6 < 5x + 4$. Pro tip: move $x$ to the side with the larger coefficient. Then $-10 < 2x$, so $x > -5$ — no negative division, no chance to forget the flip.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3(x - 2) < 5x + 4$`, color: BLUE },
            { type: 'write', text: r`$3x - 6 < 5x + 4$` },
            { type: 'write', text: r`$-10 < 2x$` },
            { type: 'write', text: r`$x > -5$`, color: GREEN },
          ],
        },
        {
          say: r`Compound inequalities have three parts: $-3 \le 2x + 1 < 9$. Whatever you do, do it to all three parts. Subtract 1: $-4 \le 2x < 8$. Divide by 2: $-2 \le x < 4$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-3 \le 2x + 1 < 9 \quad | -1$`, color: BLUE },
            { type: 'write', text: r`$-4 \le 2x < 8 \quad | \div 2$` },
            { type: 'write', text: r`$-2 \le x < 4$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The SAT often asks how many integers satisfy such an inequality. Watch the endpoints: one is included, the other is not.`,
          board: [{ type: 'write', text: r`$-2 \le x < 4$: how many integers?` }],
          check: {
            question: r`How many integers $x$ satisfy $-3 \le 2x + 1 < 9$?`,
            choices: [r`$5$`, r`$6$`, r`$7$`, r`$4$`],
            answerIndex: 1,
            explanation: r`$-2 \le x < 4$: the integers are $-2, -1, 0, 1, 2, 3$, which is $6$. $-2$ is included, $4$ is not.`,
          },
        },
      ],
    },
    /* 6. two variables */
    {
      materialLatex: r`\begin{definition}
A \textbf{linear inequality in two variables}, such as $y < 2x + 1$, is satisfied by all points on one side of the boundary line $y = 2x + 1$ — a \textbf{half-plane}. The boundary is drawn dashed for $<$, $>$ and solid for $\le$, $\ge$.
\end{definition}
\begin{rule}[test point]
To decide whether a point satisfies the inequality, substitute both coordinates. For example, $(0, 0)$ satisfies $y < 2x + 1$ because $0 < 1$.
\end{rule}
\begin{remark}
A point is a solution of a \emph{system} of inequalities only if it satisfies \emph{every} inequality. In Desmos, type the inequalities as given: each is shaded, and the overlap is the solution region.
\end{remark}`,
      steps: [
        {
          say: r`The SAT also has inequalities in two variables, like $y < 2x + 1$. Its solutions are all points below the line $y = 2x + 1$ — a half-plane. The line is dashed for a strict sign, solid for "or equal".`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2*x + 1', color: BLUE },
            { type: 'plot', expr: '-x', color: RED },
            { type: 'write', text: r`blue: $y = 2x + 1$; red: $y = -x$` },
          ],
        },
        {
          say: r`To test a point, substitute both coordinates. Is $(0, 0)$ a solution of $y < 2x + 1$? Zero is less than one — yes. For a system, the point must pass every inequality. Which point satisfies both $y < 2x + 1$ and $y > -x$?`,
          board: [
            { type: 'write', text: r`$y < 2x + 1$ and $y > -x$`, color: BLUE },
            { type: 'write', text: 'test each point in BOTH', color: RED },
          ],
          check: {
            question: r`Which point satisfies both $y < 2x + 1$ and $y > -x$?`,
            choices: [r`$(0, 3)$`, r`$(-2, 0)$`, r`$(1, -3)$`, r`$(2, 1)$`],
            answerIndex: 3,
            explanation: r`$(2, 1)$: $1 < 5$ ✓ and $1 > -2$ ✓. $(0, 3)$ fails the first ($3 < 1$ is false), $(-2, 0)$ fails the first, $(1, -3)$ fails the second ($-3 > -1$ is false).`,
          },
        },
        {
          say: r`Desmos does the shading for you: type both inequalities exactly as written, and the overlapping region is the solution set. Then just check which answer choice lies in the overlap — or plug the choices in algebraically.`,
          board: [
            { type: 'write', text: 'Desmos: type inequalities as given', color: BLUE },
            { type: 'write', text: 'solution of a system = overlap', color: GREEN },
          ],
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
What is the greatest integer $x$ with $4x - 5 < 19$?
\end{example}
\begin{solution}
$4x < 24$, $x < 6$. The inequality is strict, so the greatest integer is $5$.
\end{solution}
\begin{example}[gym]
$30 + 12n \le 100$.
\end{example}
\begin{solution}
$12n \le 70$, $n \le \frac{70}{12} \approx 5.83$. Sessions are whole numbers, so at most $5$ sessions.
\end{solution}
\begin{example}[average]
A student scored $82$, $90$ and $75$ on three tests. What score $x$ on the fourth test makes the average at least $85$?
\end{example}
\begin{solution}
$\frac{82 + 90 + 75 + x}{4} \ge 85$, so $247 + x \ge 340$ and $x \ge 93$.
\end{solution}
\begin{example}[capacity]
An elevator carries at most $300$ kg. It already holds $4$ boxes of $12$ kg. How many $5$-kg boxes can be added?
\end{example}
\begin{solution}
$5s + 48 \le 300$, $5s \le 252$, $s \le 50.4$. At most $50$ boxes.
\end{solution}
\begin{example}[SAT hard]
The solution set of $ax + 3 > 2x - 5$ is $x > -4$. Find $a$.
\end{example}
\begin{solution}
$(a - 2)x > -8$. The sign did not flip, so $a - 2 > 0$, and $x > \frac{-8}{a - 2} = -4$ gives $a - 2 = 2$, $a = 4$. Check: $4x + 3 > 2x - 5$ gives $2x > -8$, $x > -4$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Example ladder. First: the greatest integer with $4x - 5 < 19$. Add 5: $4x < 24$, so $x < 6$. Six itself is not allowed — strict sign — so the answer is 5. On the SAT, 6 will be among the choices as a trap.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $4x - 5 < 19$, greatest integer?`, color: BLUE },
            { type: 'write', text: r`$4x < 24 \Rightarrow x < 6$` },
            { type: 'write', text: r`greatest integer: $5$ (not $6$!)`, color: GREEN },
          ],
        },
        {
          say: r`Back to the gym: $30 + 12n \le 100$. Subtract 30: $12n \le 70$, so $n$ is at most about 5.83. Sessions come in whole numbers, and we must stay under the limit, so we round down: at most 5 sessions.`,
          board: [
            { type: 'write', text: r`2) $30 + 12n \le 100$`, color: BLUE },
            { type: 'formula', latex: r`12n \le 70 \Rightarrow n \le \frac{70}{12} \approx 5.83` },
            { type: 'write', text: r`$n = 5$ sessions`, color: GREEN },
          ],
        },
        {
          say: r`Now an average with "at least". Scores 82, 90 and 75; the average of four tests must be at least 85. Write the average, multiply by 4 — a positive number, no flip — and solve.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`3)\ \frac{82 + 90 + 75 + x}{4} \ge 85` },
          ],
          check: {
            question: r`Scores $82$, $90$, $75$. What is the least fourth score that makes the average at least $85$?`,
            choices: [r`$93$`, r`$85$`, r`$88$`, r`$92$`],
            answerIndex: 0,
            explanation: r`$247 + x \ge 340$, so $x \ge 93$. Check: $\frac{340}{4} = 85$ ✓.`,
          },
        },
        {
          say: r`A capacity problem: an elevator holds at most 300 kilograms and already carries four 12-kilogram boxes. How many 5-kilogram boxes can be added? $5s + 48 \le 300$, so $5s \le 252$ and $s \le 50.4$. Round down: 50 boxes.`,
          board: [
            { type: 'write', text: r`4) $5s + 4 \cdot 12 \le 300$`, color: BLUE },
            { type: 'write', text: r`$5s \le 252 \Rightarrow s \le 50.4$` },
            { type: 'write', text: r`at most $50$ boxes`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`SAT-hard: the solution set of $ax + 3 > 2x - 5$ is $x > -4$. Collect the $x$-terms: $(a - 2)x > -8$. The sign did not flip, so $a - 2$ is positive, and dividing must give $-4$. What is $a$?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $ax + 3 > 2x - 5$ ⇔ $x > -4$`, color: BLUE },
            { type: 'write', text: r`$(a - 2)x > -8$` },
          ],
          check: {
            question: r`The solution set of $ax + 3 > 2x - 5$ is $x > -4$. What is $a$?`,
            choices: [r`$6$`, r`$0$`, r`$4$`, r`$-2$`],
            answerIndex: 2,
            explanation: r`We need $\frac{-8}{a - 2} = -4$ with $a - 2 > 0$, so $a - 2 = 2$ and $a = 4$. Check: $2x > -8$, $x > -4$ ✓. With $a = 0$ the sign would flip: $x < 4$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: flipping for subtraction]
$x - 5 > -3$: add $5$, $x > 2$. There is no flip: a negative \emph{number} on a side does not matter, only multiplying or dividing by a negative does.
\end{remark}
\begin{remark}[mistake 2: forgetting the flip]
$-\frac{x}{3} \le 2$: multiply by $-3$ and flip: $x \ge -6$. Writing $x \le -6$ is the most common error on the topic.
\end{remark}
\begin{remark}[mistake 3: the boundary of a strict inequality]
If $x < 6$ and $x$ is an integer, the greatest value is $5$. If $n \le 5.83$ and $n$ counts objects, $n = 5$: round in the direction the inequality allows, not to the nearest integer.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps. Trap one is flipping too often. In $x - 5 > -3$ we add 5 and get $x > 2$ — no flip, even though there are negative numbers around. Only multiplying or dividing by a negative flips the sign.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x - 5 > -3$` },
            { type: 'write', text: r`$x < 2$ ✗ (no reason to flip)`, color: RED },
            { type: 'write', text: r`$x > 2$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Trap two is the opposite — forgetting to flip. Solve this one: to isolate $x$ you multiply by negative three.`,
          board: [{ type: 'formula', latex: r`-\frac{x}{3} \le 2` }],
          check: {
            question: r`Which is the solution of $-\frac{x}{3} \le 2$?`,
            choices: [r`$x \le -6$`, r`$x \ge -6$`, r`$x \ge 6$`, r`$x \le 6$`],
            answerIndex: 1,
            explanation: r`Multiply by $-3$ and flip: $x \ge -6$. Check with $x = 0$: $0 \le 2$ ✓, and $0 \ge -6$ ✓.`,
          },
        },
        {
          say: r`Trap three is rounding. For whole-number answers you do not round to the nearest integer — you round in the direction the inequality allows. $n \le 5.83$ gives 5, not 6. And $x < 6$ gives greatest integer 5, because 6 itself is excluded.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n \le 5.83$ → $n = 5$ (not 6)`, color: RED },
            { type: 'write', text: r`$x < 6$ → greatest integer $5$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Solve an inequality like an equation; multiplying or dividing by a negative number reverses the sign.
\item Keep $x$ on the side with the larger coefficient to avoid negative division.
\item Compound inequality: apply each operation to all three parts.
\item at most: $\le$; at least: $\ge$; more than: $>$; fewer than: $<$. Round whole-number answers in the allowed direction.
\item Two variables: a half-plane; a point solves a system only if it satisfies every inequality.
\end{itemize}
\textbf{Next topics:} systems of linear inequalities and linear models in context, which combine today's ideas with linear functions.`,
      steps: [
        {
          say: r`Let us sum up. Solve inequalities like equations, but flip the sign when you multiply or divide by a negative — and only then. For compound inequalities, treat all three parts the same way.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: '×, ÷ by negative → flip (only then)' },
            { type: 'write', text: 'compound: same step on all 3 parts' },
          ],
        },
        {
          say: r`Translate the words carefully — at most is less than or equal, at least is greater than or equal — and round whole-number answers in the direction the inequality allows. In two variables, a solution must satisfy every inequality. Good luck on your practice set!`,
          board: [
            { type: 'write', text: r`at most $\le$, at least $\ge$` },
            { type: 'write', text: 'round in the allowed direction', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
