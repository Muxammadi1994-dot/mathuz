import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 9. Concept lesson: arithmetic sequences — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s2',
  conceptId: 'g9-arith-prog',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'Arithmetic Sequences',
    objectives: [
      'Explain the definition of an arithmetic sequence and its common difference',
      'Derive and apply the formula for the nth term',
      'Know and justify the characteristic property (the middle term)',
      'Prove the formula for the sum of the first n terms using Gauss’s method',
      'Find a₁ and d from two conditions and solve exam problems',
    ],
    prerequisites: [
      'Number sequences, the notation aₙ',
      'Linear equations and systems',
      'The linear function',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: number sequences',
        goal: 'Review the notation aₙ and a sequence given by a formula',
        keyPoints: ['aₙ is the term in position n', 'aₙ = 2n + 1: 3, 5, 7, …'],
        exampleIdeas: ['aₙ = 3n − 1, a₄ = 11'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Young Gauss’s problem',
        goal: 'Spark the wish to add the numbers from 1 to 100 quickly',
        keyPoints: ['1 + 2 + … + 100 = ?', 'The idea of adding in pairs'],
        exampleIdeas: ['5050'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'When the step is the same',
        goal: 'Notice that each term differs from the previous one by the same number, and aₙ = a₁ + (n − 1)d',
        keyPoints: ['3, 7, 11, 15, … — step 4', 'a₂ = a₁ + d, a₃ = a₁ + 2d, …'],
        exampleIdeas: ['a₁₀ = 39', '5, 8, 11, …: a₁₀ = 32'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Definition, the nth term, the property and the sum',
        goal: 'Give the definition and prove three formulas',
        keyPoints: [
          'aₙ₊₁ = aₙ + d',
          'aₙ = a₁ + (n − 1)d',
          'aₙ = (aₙ₋₁ + aₙ₊₁)/2',
          'Sₙ = (a₁ + aₙ)n/2 — Gauss’s method',
          'Sₙ = (2a₁ + (n − 1)d)n/2',
        ],
        exampleIdeas: ['2 + 4 + … + 20 = 110'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Finding a₁ and d',
        goal: 'How to set up a system from two conditions',
        keyPoints: ['Write each condition in terms of a₁ and d', 'Subtract and find d'],
        exampleIdeas: ['a₃ = 10, a₇ = 22 → d = 3, a₁ = 4', 'a₁₅ = 46'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'nth term → is it a term? → sum → counting + sum → symmetry',
        keyPoints: [
          'a₁ = −3, d = 4: a₂₀',
          'Is 100 a term of the sequence 4, 7, 10, …?',
          'a₁ = 5, d = 3: S₂₀',
          'The sum of the two-digit multiples of 7',
          'a₂ + a₈ = 24: S₉',
        ],
        exampleIdeas: ['73', 'yes, a₃₃', '670', '728', '108'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mistakes with n − 1, with the number of terms and with decreasing sequences',
        keyPoints: [
          'Writing aₙ = a₁ + nd',
          'Counting one term too few',
          'Taking d > 0 in a decreasing sequence',
        ],
        exampleIdeas: ['20, 17, 14, …: a₈ = −1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the formulas together',
        keyPoints: [
          'aₙ₊₁ = aₙ + d; aₙ = a₁ + (n − 1)d.',
          'Each term is the arithmetic mean of its neighbors.',
          'Sₙ = (a₁ + aₙ)n/2: terms equally far from the ends have equal sums.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Numbers $a_1, a_2, a_3, \ldots$ assigned to the natural numbers are called a \textbf{number sequence}; $a_n$ is its $n$th term. A sequence is often given by a formula for the $n$th term.
\begin{example}
$a_n = 2n + 1$: $a_1 = 3$, $a_2 = 5$, $a_3 = 7$, $a_5 = 2 \cdot 5 + 1 = 11$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we're studying the best-known kind of sequence — the arithmetic sequence. First, let's recall: a number sequence is an ordered list of numbers, and a sub n is its term in position n. For example, a sub n equals two n plus one.`,
          board: [
            { type: 'write', text: 'Number sequence', color: BLUE },
            { type: 'write', text: r`$a_1, a_2, a_3, \ldots, a_n, \ldots$` },
            { type: 'write', text: r`$a_n = 2n + 1$: $\ 3,\ 5,\ 7,\ 9,\ 11, \ldots$` },
          ],
        },
        {
          say: r`If there's a formula, we can find any term right away: substitute its position for n. The fifth term is two times five plus one, eleven. And the hundredth is two hundred one. No need to write out all the terms before it!`,
          board: [
            { type: 'write', text: r`$a_5 = 2 \cdot 5 + 1 = 11$` },
            { type: 'write', text: r`$a_{100} = 2 \cdot 100 + 1 = 201$`, color: GREEN },
          ],
        },
        {
          say: r`Let's check. If a sub n equals three n minus one, what is the fourth term?`,
          board: [{ type: 'write', text: r`$a_n = 3n - 1$: $\ a_4 = \ ?$`, color: RED }],
          check: {
            question: r`What is $a_4$ if $a_n = 3n - 1$?`,
            choices: ['$11$', '$12$', '$9$', '$13$'],
            answerIndex: 0,
            explanation: r`$a_4 = 3 \cdot 4 - 1 = 11$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`The story goes that a teacher, to keep the class busy, told them to add up all the natural numbers from $1$ to $100$. Young Carl Gauss gave the answer within a few minutes:
\[ 1 + 2 + 3 + \ldots + 99 + 100 = 5050. \]
He added the numbers in pairs: $1 + 100 = 101$, $2 + 99 = 101$, $3 + 98 = 101$, … There are $50$ such pairs, so the sum is $50 \cdot 101 = 5050$. This trick works only for sequences in which the difference between neighboring numbers is always the same.`,
      steps: [
        {
          say: r`Now a story from history. A teacher told the class to add up all the numbers from one to a hundred — to keep the students busy for a long time. But young Carl Gauss gave the answer within a few minutes: five thousand fifty. How did he do it?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Gauss’s problem', color: BLUE },
            { type: 'formula', latex: r`1 + 2 + 3 + \ldots + 99 + 100 = \ ?` },
          ],
        },
        {
          say: r`He added the numbers in pairs from the ends: one plus a hundred is a hundred one, two plus ninety-nine is again a hundred one. Every pair has the same sum! There are fifty pairs, so fifty times a hundred one. For which sequences does this idea work? We'll find out today.`,
          board: [
            { type: 'write', text: r`$1 + 100 = 2 + 99 = 3 + 98 = \ldots = 101$` },
            { type: 'write', text: r`$50$ pairs: $\ 50 \cdot 101 = 5050$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`In the sequence $3, 7, 11, 15, 19, \ldots$ each term is $4$ more than the previous one. So:
\begin{align*}
a_2 &= a_1 + 4, \\
a_3 &= a_1 + 2 \cdot 4, \\
a_4 &= a_1 + 3 \cdot 4, \\
a_n &= a_1 + (n - 1) \cdot 4.
\end{align*}
To get to the $n$th term, we take $n - 1$ "steps" from the first term. For example, $a_{10} = 3 + 9 \cdot 4 = 39$.`,
      steps: [
        {
          say: r`Let's find the pattern ourselves. Three, seven, eleven, fifteen… Each term is four more than the previous one. To get to the second term you need one step, to the third — two, to the fourth — three. And how many steps do you need to get to the tenth term?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$3,\ 7,\ 11,\ 15,\ 19, \ldots$ $\quad$ step $+4$`,
              color: BLUE,
            },
            { type: 'write', text: r`$a_2 = 3 + 1 \cdot 4$` },
            { type: 'write', text: r`$a_3 = 3 + 2 \cdot 4$` },
            { type: 'write', text: r`$a_4 = 3 + 3 \cdot 4$` },
          ],
        },
        {
          say: r`Right — nine! To get to the nth term, you need n minus one steps. So a sub n equals the first term plus n minus one steps. The tenth term is three plus nine times four, that is, thirty-nine.`,
          board: [
            { type: 'write', text: r`$a_n = 3 + (n - 1) \cdot 4$`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$a_{10} = 3 + 9 \cdot 4 = 39$`, color: GREEN },
          ],
        },
        {
          say: r`Now try it yourself. Five, eight, eleven… What's the step here? Find the tenth term.`,
          board: [{ type: 'write', text: r`$5,\ 8,\ 11, \ldots$: $\ a_{10} = \ ?$`, color: RED }],
          check: {
            question: r`The tenth term of the sequence $5, 8, 11, \ldots$:`,
            choices: ['$35$', '$32$', '$30$', '$29$'],
            answerIndex: 1,
            explanation: r`The step is $3$: $a_{10} = 5 + 9 \cdot 3 = 32$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
A sequence in which each term, starting from the second, is obtained by adding the same number to the previous term is called an \textbf{arithmetic sequence}: $a_{n+1} = a_n + d$. The number $d$ is called the \textbf{common difference}: $d = a_{n+1} - a_n$.
\end{definition}
\begin{theorem}[the $n$th term formula]
$a_n = a_1 + (n - 1)d$.
\end{theorem}
\begin{proof}
$a_2 = a_1 + d$, $a_3 = a_2 + d = a_1 + 2d$, … Each step adds $d$; from $a_1$ to $a_n$ there are exactly $n - 1$ steps.
\end{proof}
\begin{property}[the characteristic property]
For $n \ge 2$, $a_n = \frac{a_{n-1} + a_{n+1}}{2}$, since $a_{n-1} = a_n - d$, $a_{n+1} = a_n + d$.
\end{property}
\begin{theorem}[the sum]
The sum of the first $n$ terms:
\[ S_n = \frac{a_1 + a_n}{2} \cdot n = \frac{2a_1 + (n - 1)d}{2} \cdot n. \]
\end{theorem}
\begin{proof}
Write the sum twice — forwards and backwards — and add term by term:
\begin{align*}
S_n &= a_1 + a_2 + \ldots + a_n, \\
S_n &= a_n + a_{n-1} + \ldots + a_1, \\
2S_n &= (a_1 + a_n) + (a_2 + a_{n-1}) + \ldots + (a_n + a_1).
\end{align*}
Each bracket equals $a_1 + a_n$: $a_2 + a_{n-1} = (a_1 + d) + (a_n - d) = a_1 + a_n$, and so on. There are $n$ brackets, so $2S_n = (a_1 + a_n)n$.
\end{proof}`,
      steps: [
        {
          say: r`Now the exact definition. A sequence in which each term is obtained by adding the same number to the previous one is called an arithmetic sequence. That number, d, is the common difference. If d is positive, the sequence is increasing; if negative, decreasing.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Arithmetic sequence', color: BLUE },
            { type: 'formula', latex: r`a_{n+1} = a_n + d, \qquad d = a_{n+1} - a_n` },
            { type: 'formula', latex: r`a_n = a_1 + (n - 1)d` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Interestingly, the formula for a sub n is linear in n. So if we plot the terms of the sequence as points, they lie on one straight line. For example, minus three, minus one, one, three, five — the difference is two. This gives one more property: each term is the arithmetic mean of its neighbors.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2*x - 5', color: GRAY },
            { type: 'point', at: [1, -3], label: 'a₁' },
            { type: 'point', at: [2, -1], label: 'a₂' },
            { type: 'point', at: [3, 1], label: 'a₃' },
            { type: 'point', at: [4, 3], label: 'a₄' },
            { type: 'point', at: [5, 5], label: 'a₅' },
            { type: 'write', text: r`$a_n = \frac{a_{n-1} + a_{n+1}}{2}$`, color: RED },
          ],
        },
        {
          say: r`Now let's prove Gauss's idea in general. Write the sum twice: forwards and backwards. Add term by term — each pair gives a one plus a sub n, because when one term goes up by d, the other goes down by d. There are n pairs, so two S sub n equals a one plus a sub n, times n.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S_n = a_1 + a_2 + \ldots + a_n$` },
            { type: 'write', text: r`$S_n = a_n + a_{n-1} + \ldots + a_1$` },
            { type: 'write', text: r`$2S_n = (a_1 + a_n) \cdot n$`, color: BLUE },
            {
              type: 'formula',
              latex: r`S_n = \frac{a_1 + a_n}{2} \cdot n = \frac{2a_1 + (n - 1)d}{2} \cdot n`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. Two, four, six, …, twenty — the sum of the even numbers. There are ten terms. Find the sum using the formula.`,
          board: [{ type: 'write', text: r`$2 + 4 + 6 + \ldots + 20 = \ ?$`, color: RED }],
          check: {
            question: r`What is the sum $2 + 4 + 6 + \ldots + 20$?`,
            choices: ['$220$', '$100$', '$110$', '$120$'],
            answerIndex: 2,
            explanation: r`$n = 10$: $S_{10} = \frac{2 + 20}{2} \cdot 10 = 110$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`A sequence is completely determined by the numbers $a_1$ and $d$. So in many problems:
\begin{rule}
\begin{enumerate}
\item Write each condition in terms of $a_1$ and $d$: $a_k = a_1 + (k - 1)d$.
\item Solve the resulting system (subtracting the equations is often convenient).
\item Find the required quantity using the formulas.
\end{enumerate}
\end{rule}
\begin{example}
$a_3 = 10$, $a_7 = 22$. Find $a_{15}$.
\end{example}
\begin{solution}
$a_1 + 2d = 10$, $a_1 + 6d = 22$. Subtract: $4d = 12$, $d = 3$, $a_1 = 4$. $\ a_{15} = 4 + 14 \cdot 3 = 46$.
\end{solution}`,
      steps: [
        {
          say: r`To know a sequence, two numbers are enough: a one and d. So if a problem gives two conditions, we write each one in terms of a one and d. For example, the third term is ten, and the seventh is twenty-two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a_3 = 10$, $\ a_7 = 22$`, color: BLUE },
            { type: 'write', text: r`$a_1 + 2d = 10$` },
            { type: 'write', text: r`$a_1 + 6d = 22$` },
          ],
        },
        {
          say: r`Subtract the first equation from the second: four d equals twelve, d is three. Then a one is ten minus six, four. It makes sense too: from the third term to the seventh there are four steps, and together they make twelve.`,
          board: [
            { type: 'write', text: r`$4d = 12 \Rightarrow d = 3$`, color: GREEN },
            { type: 'write', text: r`$a_1 = 10 - 2 \cdot 3 = 4$`, color: GREEN },
            { type: 'write', text: r`Shortcut: $a_7 - a_3 = 4d$` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now find the fifteenth term of this sequence. a one is four, d is three.`,
          board: [{ type: 'write', text: r`$a_{15} = 4 + 14 \cdot 3 = \ ?$`, color: RED }],
          check: {
            question: r`What is $a_{15}$ if $a_1 = 4$, $d = 3$?`,
            choices: ['$49$', '$45$', '$46$', '$42$'],
            answerIndex: 2,
            explanation: r`$a_{15} = 4 + (15 - 1) \cdot 3 = 4 + 42 = 46$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$a_1 = -3$, $d = 4$. Find $a_{20}$.
\end{example}
\begin{solution}
$a_{20} = -3 + 19 \cdot 4 = 73$.
\end{solution}
\begin{example}
Is the number $100$ a term of the sequence $4, 7, 10, \ldots$?
\end{example}
\begin{solution}
$4 + 3(n - 1) = 100$, $3(n - 1) = 96$, $n = 33$ — a natural number. Yes, $a_{33} = 100$.
\end{solution}
\begin{example}
$a_1 = 5$, $d = 3$. Find $S_{20}$.
\end{example}
\begin{solution}
$S_{20} = \frac{2 \cdot 5 + 19 \cdot 3}{2} \cdot 20 = 67 \cdot 10 = 670$.
\end{solution}
\begin{example}
Find the sum of all two-digit multiples of $7$.
\end{example}
\begin{solution}
$14, 21, \ldots, 98$: $d = 7$. $98 = 14 + 7(n - 1)$, $n = 13$. $S_{13} = \frac{14 + 98}{2} \cdot 13 = 56 \cdot 13 = 728$.
\end{solution}
\begin{example}[exam level]
In an arithmetic sequence, $a_2 + a_8 = 24$. Find $S_9$.
\end{example}
\begin{solution}
$a_2 + a_8 = (a_1 + d) + (a_9 - d) = a_1 + a_9$. So $S_9 = \frac{a_1 + a_9}{2} \cdot 9 = 12 \cdot 9 = 108$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: a one is minus three, d is four. The twentieth term is minus three plus nineteen times four, that is, seventy-three. The second: is the number one hundred a term of the sequence four, seven, ten? We set up an equation and check whether n comes out as a natural number.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $a_{20} = -3 + 19 \cdot 4 = 73$`, color: GREEN },
            { type: 'write', text: r`2) $4 + 3(n - 1) = 100$`, color: BLUE },
            { type: 'write', text: r`$3(n - 1) = 96$, $\ n = 33$ — natural` },
            { type: 'write', text: r`Yes: $a_{33} = 100$`, color: GREEN },
          ],
        },
        {
          say: r`The third is a sum. a one is five, d is three, the first twenty terms. Without computing a sub n, we use the second formula: two times five plus nineteen times three is sixty-seven; divide by two and multiply by twenty.`,
          board: [
            { type: 'write', text: r`3) $a_1 = 5$, $\ d = 3$, $\ S_{20} = \ ?$`, color: BLUE },
            { type: 'formula', latex: r`S_{20} = \frac{2 \cdot 5 + 19 \cdot 3}{2} \cdot 20` },
          ],
          check: {
            question: r`What is $S_{20}$ if $a_1 = 5$, $d = 3$?`,
            choices: ['$670$', '$1340$', '$620$', '$335$'],
            answerIndex: 0,
            explanation: r`$\frac{10 + 57}{2} \cdot 20 = 67 \cdot 10 = 670$.`,
          },
        },
        {
          say: r`The fourth is the sum of the two-digit multiples of seven. The smallest is fourteen, the largest is ninety-eight. The most important step is counting the terms correctly. We set up an equation: ninety-eight equals fourteen plus seven times n minus one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $14, 21, \ldots, 98$; $\ d = 7$`, color: BLUE },
            { type: 'write', text: r`$98 = 14 + 7(n - 1) \Rightarrow n - 1 = 12$` },
            { type: 'write', text: r`$S = \frac{14 + 98}{2} \cdot n = \ ?$`, color: RED },
          ],
          check: {
            question: r`The sum of the two-digit multiples of $7$:`,
            choices: ['$672$', '$728$', '$784$', '$1456$'],
            answerIndex: 1,
            explanation: r`$n = 13$ (not 12!): $S = 56 \cdot 13 = 728$.`,
          },
        },
        {
          say: r`And an exam-level problem. a two plus a eight equals twenty-four; find S nine. We can't find a one and d separately — there's only one condition! But Gauss's idea helps: a two and a eight are equally far from the ends, so their sum equals a one plus a nine.`,
          board: [
            { type: 'write', text: r`5) $a_2 + a_8 = 24$, $\ S_9 = ?$`, color: BLUE },
            { type: 'write', text: r`$a_2 + a_8 = (a_1 + d) + (a_9 - d) = a_1 + a_9$` },
            {
              type: 'formula',
              latex: r`S_9 = \frac{a_1 + a_9}{2} \cdot 9 = 12 \cdot 9 = 108`,
            },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Writing $a_n = a_1 + nd$ is \emph{wrong}: from $a_1$ to $a_n$ there are exactly $n - 1$ steps. Check: for $n = 1$ the formula must give $a_1$.
\end{remark}
\begin{remark}[mistake 2]
Counting the terms incorrectly: from $14$ to $98$ with step $7$, "$\frac{98 - 14}{7} = 12$ terms" is \emph{wrong}. That's the number of steps; there is one more term: $13$.
\end{remark}
\begin{remark}[mistake 3]
Taking the difference as positive in a decreasing sequence: in $20, 17, 14, \ldots$, $d = 17 - 20 = -3$, not $3$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is writing a sub n equals a one plus n d. A simple check: substitute n equals one — you should get the first term itself. If you get a one plus d, the formula is wrong. The second mistake is confusing the number of terms with the number of steps.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$a_n = a_1 + nd$ ✗ $\quad a_n = a_1 + (n - 1)d$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`Check: $n = 1 \Rightarrow a_1$` },
            {
              type: 'write',
              text: r`$14 \ldots 98$: $12$ steps, but $13$ terms!`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`This mistake happens in real life too: a fence with ten posts has nine gaps. The third mistake is taking d as positive in a decreasing sequence. Twenty, seventeen, fourteen: d is the next term minus the previous one, that is, minus three.`,
          board: [
            { type: 'write', text: r`$20, 17, 14, \ldots$: $\ d = 3$ ✗`, color: RED },
            { type: 'write', text: r`$d = 17 - 20 = -3$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Let's test ourselves. What is the eighth term of the sequence twenty, seventeen, fourteen? Watch the sign of the difference and the n minus one!`,
          board: [{ type: 'write', text: r`$20, 17, 14, \ldots$: $\ a_8 = \ ?$`, color: RED }],
          check: {
            question: r`The term $a_8$ of the sequence $20, 17, 14, \ldots$:`,
            choices: ['$-4$', '$41$', '$-1$', '$2$'],
            answerIndex: 2,
            explanation: r`$d = -3$: $a_8 = 20 + 7 \cdot (-3) = -1$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Definition: $a_{n+1} = a_n + d$, $\ d$ is the common difference.
\item The $n$th term: $a_n = a_1 + (n - 1)d$.
\item Property: $a_n = \frac{a_{n-1} + a_{n+1}}{2}$; terms equally far from the ends have equal sums: $a_k + a_{n+1-k} = a_1 + a_n$.
\item Sum: $S_n = \frac{a_1 + a_n}{2} \cdot n = \frac{2a_1 + (n - 1)d}{2} \cdot n$.
\end{itemize}
\textbf{Next topics:} geometric sequences (each term is obtained by multiplying the previous one by the same number), compound interest, and in grade 11 — the limit of a sequence.`,
      steps: [
        {
          say: r`Let's sum up. In an arithmetic sequence every step is the same — d. The nth term is a one plus n minus one steps. The sum comes from Gauss's idea: the average of the first and last terms times the number of terms.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`a_n = a_1 + (n - 1)d` },
            { type: 'formula', latex: r`S_n = \frac{a_1 + a_n}{2} \cdot n` },
            { type: 'write', text: r`$a_n$ is the arithmetic mean of its neighbors` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Next lesson we'll study geometric sequences — there the step is multiplication rather than addition. In the exercises, always write down a one and d first, and count the terms carefully. Good luck!`,
          board: [
            { type: 'write', text: 'Next: geometric sequences' },
            { type: 'formula', latex: r`b_n = b_1 \cdot q^{n-1}` },
          ],
        },
      ],
    },
  ],
};
