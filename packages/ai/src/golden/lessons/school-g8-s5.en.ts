import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Number line: a horizontal line (board coordinate = the number itself). */
const axis = (y: number) => ({ type: 'line' as const, from: [-7.5, y] as P, to: [7.5, y] as P });
/** Closed (filled) dot — the endpoint is included in the solution. */
const dot = (x: number, y: number, label: string) => ({
  type: 'point' as const,
  at: [x, y] as P,
  label,
});
/** Open (empty) circle — the endpoint is not included in the solution. */
const hole = (x: number, y: number) => ({
  type: 'circle' as const,
  center: [x, y] as P,
  r: 0.3,
});
/** "Shade" the solution interval with a coloured line above the axis. */
const shade = (a: number, b: number, y: number, color: string) => ({
  type: 'line' as const,
  from: [a, y + 0.5] as P,
  to: [b, y + 0.5] as P,
  color,
});

/** Grade 8. Numerical inequalities, their properties and systems of linear inequalities — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s5',
  locale: 'en',
  grade: 8,
  plan: {
    title: 'Numerical inequalities and systems of inequalities',
    objectives: [
      r`Compare two numbers using the sign of their difference: $a > b \iff a - b > 0$`,
      'Justify and apply the properties of numerical inequalities (adding, multiplying, reversing the sign)',
      'Estimate the value of an expression from given bounds',
      'Solve a system of linear inequalities and show the answer on a number line',
      'Find the integer solutions of a system and recognise when a system has no solutions',
    ],
    prerequisites: [
      'The number line and comparing numbers',
      'Linear equations',
      'Solving a linear inequality (Grade 7)',
      'Special product formulas',
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: comparing numbers',
        goal: 'Link comparing on the number line with the sign of the difference',
        keyPoints: [
          'On the number line, the number further right is greater',
          r`$a > b$ if and only if $a - b > 0$`,
          r`Signs: $>$, $<$, $\ge$, $\le$`,
        ],
        exampleIdeas: ['$-3$ and $-7$', r`$\frac{3}{4}$ and $\frac{5}{7}$`],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'In real life, conditions are often inequalities rather than equations',
        keyPoints: [
          "Staying within a budget — a '≤' condition",
          "Needing at least — a '≥' condition",
          'Two conditions together — a system',
        ],
        exampleIdeas: ['20 000 + 5 000x ≤ 60 000 and x ≥ 3'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'What happens if we multiply by a negative number?',
        goal: 'Let students notice for themselves that the sign reverses',
        keyPoints: [
          'Adding keeps the sign',
          'Multiplying by a positive number keeps the sign',
          'Multiplying by a negative number reverses the sign',
        ],
        exampleIdeas: [r`$2 < 5 \Rightarrow -2 > -5$`],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Properties of numerical inequalities',
        goal: 'State the properties precisely and prove them using the difference',
        keyPoints: [
          'Transitivity, adding and multiplying properties',
          'Adding inequalities of the same direction',
          r`Proof of $a^2 + b^2 \ge 2ab$`,
        ],
        exampleIdeas: [r`$(a - b)^2 \ge 0$`],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Solving a system of inequalities',
        goal: 'Algorithm: solve each one → number line → intersection',
        keyPoints: [
          'Solve each inequality separately',
          'Mark the solutions on one number line',
          'The common part (the intersection) is the answer',
        ],
        exampleIdeas: [r`$x > 2$ and $x \le 5$ → $(2, 5]$`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A ladder: estimating → system → double inequality → negative coefficient → exam',
        keyPoints: [
          'Estimating $3x - 1$',
          'The number of integer solutions',
          'A double inequality',
          'Estimating a difference',
        ],
        exampleIdeas: [
          r`$2 \le x \le 5 \Rightarrow 5 \le 3x - 1 \le 14$`,
          '$(2, 5]$ → 3 integer solutions',
          r`$-3 < 2x + 1 \le 7$`,
          r`$-1 \le x - y \le 4$`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they happen',
        keyPoints: [
          'Not reversing the sign when dividing by a negative number',
          'Subtracting inequalities',
          'Taking the union instead of the intersection',
        ],
        exampleIdeas: [r`$-2x < 6 \Rightarrow x > -3$`, '$5 > 2$, $4 > 1$ but $5 - 4 < 2 - 1$'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topics',
        keyPoints: [
          'Two numbers are compared by the sign of their difference: $a > b$ if and only if $a - b > 0$; multiplying by a negative number reverses the inequality sign.',
          'Inequalities of the same direction can be added but not subtracted — to estimate a difference, first find the bounds of $-y$.',
          'The solution of a system of inequalities is the common part (intersection) of the solutions on the number line; next we study quadratic inequalities and the interval method.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Of two numbers on the number line, the one further to the right is greater. For example, $-3 > -7$, because $-3$ is to the right of $-7$ on the number line.
\begin{definition}
If the difference $a - b$ is positive, the number $a$ is called \textbf{greater} than $b$, and we write $a > b$; if $a - b$ is negative, we write $a < b$:
\[ a > b \iff a - b > 0. \]
\end{definition}
$>$ and $<$ are \textbf{strict} inequality signs; $\ge$ (greater than or equal to) and $\le$ (less than or equal to) are \textbf{non-strict}.
\begin{example}
Compare $\frac{3}{4}$ and $\frac{5}{7}$.
\end{example}
\begin{solution}
$\frac{3}{4} - \frac{5}{7} = \frac{21 - 20}{28} = \frac{1}{28} > 0$, so $\frac{3}{4} > \frac{5}{7}$.
\end{solution}`,
      steps: [
        {
          say: r`Hello! Today we're talking about inequalities. First I'll draw a number line. Look: the number further right is always greater, so $-3$ is greater than $-7$.`,
          board: [
            { type: 'write', text: 'Comparing on the number line', color: BLUE },
            axis(0),
            dot(-7, 0, '-7'),
            dot(-3, 0, '-3'),
            dot(0, 0, '0'),
            { type: 'write', text: '$-3 > -7$: $-3$ is further right', color: GREEN },
          ],
        },
        {
          say: r`But comparing fractions by eye on the number line is hard. So mathematicians came up with a precise rule: we calculate the difference. If the difference is positive, the first number is greater. For example, the difference between $\frac{3}{4}$ and $\frac{5}{7}$ is $\frac{1}{28}$ — positive.`,
          board: [
            { type: 'formula', latex: r`a > b \iff a - b > 0` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\frac{3}{4} - \frac{5}{7} = \frac{21 - 20}{28} = \frac{1}{28} > 0$`,
            },
            { type: 'write', text: r`$\frac{3}{4} > \frac{5}{7}$`, color: GREEN },
          ],
          check: {
            question: r`If $a - b = -0.2$, which statement is true?`,
            choices: ['$a < b$', '$a > b$', '$a = b$'],
            answerIndex: 0,
            explanation: r`The difference is negative, so $a$ is less than $b$: $a < b$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A phone plan: the monthly fee is $20\,000$ sum, plus $5\,000$ sum for each gigabyte. You need at least $3$ GB a month, but you cannot spend more than $60\,000$ sum. How many gigabytes can you buy?
\end{example}
There are two conditions here: $20\,000 + 5\,000x \le 60\,000$ and $x \ge 3$. Both must hold \emph{at the same time} — this is called a \textbf{system of inequalities}:
\[ \begin{cases} 20\,000 + 5\,000x \le 60\,000, \\ x \ge 3. \end{cases} \]`,
      steps: [
        {
          say: r`A real-life question. On a phone plan, the monthly fee is 20,000 sum, and each gigabyte costs another 5,000 sum. You need at least 3 gigabytes, but you can't spend more than 60,000 sum. How many gigabytes can you buy?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The phone plan problem', color: BLUE },
            { type: 'write', text: r`$20\,000 + 5\,000x \le 60\,000$ (budget)` },
            { type: 'write', text: r`$x \ge 3$ (at least 3 GB)` },
          ],
        },
        {
          say: r`Look, there's no equation here — there are conditions like "no more than" and "at least". And there are two of them, which must both hold at the same time. Today we'll learn to solve problems like this, and we'll find the answer by the end of the lesson.`,
          board: [
            {
              type: 'formula',
              latex: r`\begin{cases} 20\,000 + 5\,000x \le 60\,000 \\ x \ge 3 \end{cases}`,
            },
            { type: 'write', text: 'Two conditions together — a system', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's try different operations on the true inequality $2 < 5$:
\begin{center}
\begin{tabular}{ccc}
Operation & Result & Sign \\
$+3$ & $5 < 8$ & kept \\
$\cdot\, 2$ & $4 < 10$ & kept \\
$\cdot\, (-1)$ & $-2 > -5$ & reversed \\
$\cdot\, (-3)$ & $-6 > -15$ & reversed
\end{tabular}
\end{center}
On the number line, multiplying by a negative number reflects the points in zero like a mirror, so the number on the left moves to the right, the one on the right moves to the left, and the order is reversed.`,
      steps: [
        {
          say: r`Let's do an experiment ourselves. $2 < 5$ is a true inequality. If we add 3 to both sides, we get $5 < 8$ — the sign is kept. If we multiply both sides by 2, we get $4 < 10$ — kept again.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$2 < 5$', color: BLUE },
            { type: 'write', text: '$+3$: $5 < 8$ ✓' },
            { type: 'write', text: r`$\cdot 2$: $4 < 10$ ✓` },
          ],
        },
        {
          say: r`Now let's multiply both sides by $-1$: we get $-2$ and $-5$. Look at the number line: $-2$ is further right, so $-2 > -5$! The sign has reversed. Multiplying by a negative number flips the points over, like a mirror.`,
          board: [
            axis(-2),
            dot(2, -2, '2'),
            dot(5, -2, '5'),
            dot(-2, -2, '-2'),
            dot(-5, -2, '-5'),
            { type: 'write', text: r`$\cdot(-1)$: $-2 > -5$ — the sign reversed!`, color: RED },
          ],
        },
        {
          say: r`So what do you think the rule is? What do we get if we multiply the inequality $7 > 3$ by $-2$? Think about it and choose your answer.`,
          board: [{ type: 'write', text: r`$7 > 3 \ \Big|\cdot(-2)$`, color: BLUE }],
          check: {
            question: r`Both sides of $7 > 3$ are multiplied by $-2$. What is the result?`,
            choices: ['$-14 < -6$', '$-14 > -6$', '$14 > 6$'],
            answerIndex: 0,
            explanation: r`Multiplying by a negative number reverses the sign: $-14 < -6$ ($-14$ is further left on the number line).`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[properties of numerical inequalities]
\begin{enumerate}
\item If $a > b$ and $b > c$, then $a > c$.
\item If $a > b$, then $a + c > b + c$ for any $c$.
\item If $a > b$ and $c > 0$, then $ac > bc$; if $a > b$ and $c < 0$, then $ac < bc$.
\item If $a > b$ and $c > d$, then $a + c > b + d$ (inequalities of the same direction can be added).
\item If $a > b > 0$ and $c > d > 0$, then $ac > bd$.
\end{enumerate}
\end{theorem}
\begin{proof}
Let's prove property 3: $ac - bc = (a - b)c$. Here $a - b > 0$. If $c > 0$, the product is positive, that is $ac > bc$; if $c < 0$, the product is negative, that is $ac < bc$. The other properties are also proved by checking the sign of the difference.
\end{proof}
\begin{theorem}
For any $a$ and $b$, $a^2 + b^2 \ge 2ab$; equality holds only when $a = b$.
\end{theorem}
\begin{proof}
$a^2 + b^2 - 2ab = (a - b)^2 \ge 0$.
\end{proof}`,
      steps: [
        {
          say: r`Now let's write down what we saw in the experiment as properties. Adding the same number to both sides keeps the sign. Multiplying by a positive number keeps it too. But multiplying by a negative number reverses the sign — let's put a box around that.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Properties', color: BLUE },
            { type: 'write', text: r`$a > b \Rightarrow a + c > b + c$` },
            { type: 'write', text: r`$a > b,\ c > 0 \Rightarrow ac > bc$` },
            { type: 'write', text: r`$a > b,\ c < 0 \Rightarrow ac < bc$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Why is that? Let's prove it. We write the difference $ac - bc$ as $(a - b)c$. $a - b$ is positive. If $c$ is negative, a positive times a negative is negative — so the product is negative. Therefore $ac < bc$. There — the rule is proved.`,
          board: [
            { type: 'write', text: r`$ac - bc = (a - b)\cdot c$` },
            { type: 'write', text: r`$(a - b) > 0,\ c < 0 \Rightarrow (a - b)c < 0$` },
            { type: 'write', text: r`$\Rightarrow ac < bc$`, color: GREEN },
          ],
        },
        {
          say: r`Inequalities of the same direction can be added: from $a > b$ and $c > d$ we get $a + c > b + d$. And one famous inequality: $a^2 + b^2 \ge 2ab$. The proof takes one line — the difference is a perfect square, and a square is never negative.`,
          board: [
            { type: 'write', text: r`$a > b,\ c > d \Rightarrow a + c > b + d$` },
            { type: 'formula', latex: r`a^2 + b^2 - 2ab = (a - b)^2 \ge 0` },
            { type: 'write', text: r`$a^2 + b^2 \ge 2ab$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`If $x > y$, which of the following is definitely true?`,
            choices: [
              '$-3x < -3y$',
              '$-3x > -3y$',
              '$x - 5 < y - 5$',
              r`$\frac{x}{2} < \frac{y}{2}$`,
            ],
            answerIndex: 0,
            explanation: r`Multiplying by $-3 < 0$ reverses the sign: $-3x < -3y$. Subtracting and dividing by a positive number keep the sign.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{definition}
The values of $x$ that satisfy several inequalities \emph{at the same time} are called the \textbf{solution of a system of inequalities}. A system is written with a curly bracket.
\end{definition}
\begin{rule}
\begin{enumerate}
\item Solve each inequality separately.
\item Mark the solutions on \textbf{one} number line: the endpoint of a strict inequality is an open (empty) circle, of a non-strict one a filled dot.
\item The part where all the shadings overlap (the intersection) is the answer.
\end{enumerate}
\end{rule}
\begin{example}
\[ \begin{cases} 2x - 3 > 1 \\ x + 4 \le 9 \end{cases} \;\Rightarrow\; \begin{cases} x > 2 \\ x \le 5 \end{cases} \;\Rightarrow\; x \in (2, 5]. \]
\end{example}
If the intersection is empty (for example, $x > 5$ and $x < 2$), the system \textbf{has no solutions}. A double inequality $a < kx + b \le c$ is also a system: subtract $b$ from every part and divide by $k$.`,
      steps: [
        {
          say: r`Now the main method — a system of inequalities. Example: $2x - 3 > 1$ and $x + 4 \le 9$. First we solve each one separately. The first gives $x > 2$, the second gives $x \le 5$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\begin{cases} 2x - 3 > 1 \\ x + 4 \le 9 \end{cases}` },
            { type: 'write', text: r`$2x > 4 \Rightarrow x > 2$` },
            { type: 'write', text: r`$x \le 9 - 4 \Rightarrow x \le 5$` },
          ],
        },
        {
          say: r`Now we mark both solutions on one number line. $x > 2$ is strict, so there's an open circle at 2 and red shading to the right. $x \le 5$ is non-strict, so 5 is a filled dot, with green shading to the left. Where the two shadings overlap — that's the answer.`,
          board: [
            axis(-3),
            hole(2, -3),
            dot(5, -3, '5'),
            shade(2, 7.5, -3, RED),
            { type: 'line', from: [-7.5, -2], to: [5, -2], color: GREEN },
            { type: 'write', text: '2 — open circle, 5 — filled dot' },
            { type: 'write', text: r`Answer: $x \in (2, 5]$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The answer doesn't include 2, but it does include 5. The integer solutions are 3, 4 and 5 — three in total. If the shadings don't overlap at all, the system has no solutions. Try it yourself.`,
          board: [
            { type: 'write', text: 'Integer solutions: $3, 4, 5$ — 3 of them' },
            { type: 'write', text: '$x > 5$ and $x < 2$ — no solutions', color: RED },
          ],
          check: {
            question: r`What is the solution of the system $\begin{cases} x \ge -1 \\ x < 3 \end{cases}$?`,
            choices: ['$[-1, 3)$', '$(-1, 3]$', r`$(-\infty, 3)$`, 'No solutions'],
            answerIndex: 0,
            explanation: r`The intersection: $-1$ is included (non-strict), $3$ is not (strict), that is $[-1, 3)$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$2 \le x \le 5$. Estimate the expression $3x - 1$.
\end{example}
\begin{solution}
Multiply by $3 > 0$: $6 \le 3x \le 15$; subtract $1$: $5 \le 3x - 1 \le 14$.
\end{solution}
\begin{example}[the phone plan problem]
\[ \begin{cases} 20\,000 + 5\,000x \le 60\,000 \\ x \ge 3 \end{cases} \]
\end{example}
\begin{solution}
$5\,000x \le 40\,000 \Rightarrow x \le 8$. Answer: $3 \le x \le 8$, that is from $3$ to $8$ GB.
\end{solution}
\begin{example}
Find the number of integer solutions of the double inequality $-3 < 2x + 1 \le 7$.
\end{example}
\begin{solution}
Subtract $1$ from every part: $-4 < 2x \le 6$; divide by $2$: $-2 < x \le 3$. The integer solutions are $-1, 0, 1, 2, 3$ — $5$ of them.
\end{solution}
\begin{example}
\[ \begin{cases} 5 - 2x < 1 \\ 3x - 4 \le 2x + 3 \end{cases} \]
\end{example}
\begin{solution}
$-2x < -4 \Rightarrow x > 2$ (we divided by a negative number — the sign reversed); $x \le 7$. Answer: $(2, 7]$, integer solutions $3, 4, 5, 6, 7$.
\end{solution}
\begin{example}[exam level]
$2 \le x \le 5$, $1 \le y \le 3$. Estimate the difference $x - y$.
\end{example}
\begin{solution}
Inequalities cannot be subtracted, so first we multiply by $-1$: $-3 \le -y \le -1$. Now we add: $2 - 3 \le x - y \le 5 - 1$, that is $-1 \le x - y \le 4$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: $x$ is between 2 and 5 — what are the bounds of $3x - 1$? We multiply all three parts by 3 — 3 is positive, so the signs are kept. Then we subtract 1: from 5 to 14.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $2 \le x \le 5$, $3x - 1$ = ?`, color: BLUE },
            { type: 'write', text: r`$6 \le 3x \le 15$` },
            { type: 'write', text: r`$5 \le 3x - 1 \le 14$`, color: GREEN },
          ],
        },
        {
          say: r`Now back to the phone plan problem from the start of the lesson. From the budget condition: $5\,000x \le 40\,000$, so $x \le 8$. The second condition is $x \ge 3$. So you can buy from 3 to 8 gigabytes!`,
          board: [
            { type: 'write', text: '2) The phone plan problem', color: BLUE },
            { type: 'write', text: r`$5\,000x \le 40\,000 \Rightarrow x \le 8$` },
            { type: 'write', text: r`$3 \le x \le 8$ GB`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third is a double inequality: $-3 < 2x + 1 \le 7$. This is a system too, but we solve it in one go: subtract 1 from all three parts, then divide by 2. $x$ is greater than minus 2 and less than or equal to 3.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $-3 < 2x + 1 \le 7$`, color: BLUE },
            { type: 'write', text: r`$-4 < 2x \le 6$` },
            { type: 'write', text: r`$-2 < x \le 3$` },
            axis(-4),
            hole(-2, -4),
            dot(3, -4, '3'),
            shade(-2, 3, -4, GREEN),
          ],
          check: {
            question: r`How many integers are there in $-2 < x \le 3$?`,
            choices: ['$5$', '$6$', '$4$'],
            answerIndex: 0,
            explanation: r`$-2$ is not included, $3$ is: $-1, 0, 1, 2, 3$ — $5$ integers.`,
          },
        },
        {
          say: r`The fourth example has a trap. From $5 - 2x < 1$ we get $-2x < -4$. Now we divide by $-2$ — a negative number, so the sign reverses: $x > 2$. The second inequality gives $x \le 7$. Answer: from 2 to 7, with 7 included.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\begin{cases} 5 - 2x < 1 \\ 3x - 4 \le 2x + 3 \end{cases}`,
            },
            { type: 'write', text: r`$-2x < -4 \ \big|\div(-2) \Rightarrow x > 2$`, color: RED },
            { type: 'write', text: r`$3x - 2x \le 3 + 4 \Rightarrow x \le 7$` },
            { type: 'write', text: r`4) Answer: $(2, 7]$, integers: $3, \dots, 7$`, color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem: $x$ is between 2 and 5, and $y$ is between 1 and 3. What are the bounds of $x - y$? We can't subtract inequalities! First we multiply the bounds of $y$ by $-1$, and the signs reverse. Then we add.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $2 \le x \le 5$, $1 \le y \le 3$`, color: BLUE },
            { type: 'write', text: r`$-3 \le -y \le -1$` },
            { type: 'write', text: r`$2 + (-3) \le x - y \le 5 + (-1)$` },
            { type: 'write', text: r`$-1 \le x - y \le 4$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$1 \le a \le 4$, $2 \le b \le 6$. What is the greatest value of $a - b$?`,
            choices: ['$2$', '$-2$', '$-1$', '$3$'],
            answerIndex: 0,
            explanation: r`$-6 \le -b \le -2$; adding gives $-5 \le a - b \le 2$. The greatest value is $4 - 2 = 2$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Not reversing the sign when dividing by a negative number: $-2x < 6 \Rightarrow x < -3$ is \emph{wrong}. Correct: $x > -3$.
\end{remark}
\begin{remark}[Mistake 2]
Subtracting inequalities. $8 > 1$ and $7 > 0$ are true, but subtracting gives $8 - 7 > 1 - 0$, that is $1 > 1$ — false. To estimate a difference, find the bounds of $-y$ and \textbf{add}.
\end{remark}
\begin{remark}[Mistake 3]
Taking the union instead of the intersection in a system: for $x > 2$ and $x \le 5$ the answer is $(2, 5]$, not "all numbers". A system means "and".
\end{remark}`,
      steps: [
        {
          say: r`Now some frequent mistakes. The first: dividing $-2x < 6$ by $-2$ and writing $x < -3$. The sign wasn't reversed — that's wrong! Check: $x = 0$ satisfies the original inequality, but $0 < -3$ is false.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-2x < 6 \Rightarrow x < -3$ ✗`, color: RED },
            { type: 'write', text: r`$-2x < 6 \Rightarrow x > -3$ ✓`, color: GREEN },
            { type: 'write', text: r`Check: $x = 0$: $0 < 6$ ✓` },
          ],
        },
        {
          say: r`Second mistake: subtracting inequalities. $8 > 1$ and $7 > 0$ — both are true. If we subtract: $8 - 7 = 1$ and $1 - 0 = 1$, so we get $1 > 1$ — that's false! So we only add, and we estimate a difference using $-y$.`,
          board: [
            { type: 'write', text: r`$8 > 1$, $7 > 0$` },
            { type: 'write', text: r`$8 - 7 > 1 - 0$ ?  $1 > 1$ ✗`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Third mistake: taking the union instead of the intersection in a system. A system means "and": $x$ must satisfy both conditions. Let's check: which answer is correct?`,
          board: [{ type: 'write', text: 'System = "and" = intersection', color: RED }],
          check: {
            question: r`What is the solution of the system $\begin{cases} -3x \le 6 \\ x - 1 < 2 \end{cases}$?`,
            choices: ['$[-2, 3)$', r`$(-\infty, -2]$`, '$(-2, 3]$', 'No solutions'],
            answerIndex: 0,
            explanation: r`$-3x \le 6 \Rightarrow x \ge -2$ (the sign reversed), $x < 3$. Intersection: $[-2, 3)$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $a > b \iff a - b > 0$ — the basic way to compare.
\item Adding and multiplying by a positive number keep the sign; multiplying (dividing) by a negative number reverses it.
\item Inequalities of the same direction can be added, but not subtracted.
\item $a^2 + b^2 \ge 2ab$, because $(a - b)^2 \ge 0$.
\item A system: solve each one $\to$ one number line $\to$ intersection. A strict endpoint is an open circle, a non-strict one a filled dot.
\end{itemize}
\textbf{Next topics:} quadratic inequalities and the interval method — there too, the number line and signs are the main tools.`,
      steps: [
        {
          say: r`Let's sum up. Numbers are compared by the sign of their difference. When we multiply or divide by a negative number, the sign reverses — never forget that. Inequalities can be added, but not subtracted.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`a > b \iff a - b > 0` },
            { type: 'write', text: r`$c < 0$: $a > b \Rightarrow ac < bc$`, color: RED },
            { type: 'write', text: 'Adding ✓ · subtracting ✗' },
          ],
        },
        {
          say: r`To solve a system, we solve each inequality separately, mark them on one number line and take the common part. In the next lessons we'll need this method for quadratic inequalities too. Now do the exercises — good luck!`,
          board: [
            { type: 'write', text: 'System: solve → number line → intersection' },
            { type: 'write', text: 'Next: quadratic inequalities, interval method' },
          ],
        },
      ],
    },
  ],
};
