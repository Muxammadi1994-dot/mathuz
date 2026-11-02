import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 9. Arithmetic and geometric sequences: nth term, sum, infinite geometric series — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s2',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'Arithmetic and geometric sequences',
    objectives: [
      'Tell arithmetic and geometric sequences apart using their definitions',
      r`Derive the $n$th-term formulas $a_n = a_1 + (n-1)d$ and $b_n = b_1q^{n-1}$`,
      'Prove the sum formulas and apply them',
      'Find $d$ or $r$ when two terms are given',
      'Find the sum of an infinite geometric series and convert a recurring decimal to a fraction',
    ],
    prerequisites: [
      'Sequences of numbers',
      'Powers and their properties',
      'Linear functions',
      'Operations with fractions',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: sequences of numbers',
        goal: 'Refresh what a sequence and a term are, and the notation $a_n$',
        keyPoints: [r`$a_1, a_2, \dots, a_n$`, 'Finding the next term from the pattern'],
        exampleIdeas: ['2, 5, 8, 11, … → 14'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'Gauss’s problem and the grains of wheat on a chessboard',
        keyPoints: ['1 + 2 + … + 100 = ?', '1 + 2 + 4 + … + 2⁶³ = ?'],
        exampleIdeas: ['5050', '2⁶⁴ − 1'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Two kinds of pattern',
        goal: 'Tell apart sequences with a constant difference and a constant ratio',
        keyPoints: [
          '3, 7, 11, 15: +4',
          '3, 6, 12, 24: ×2',
          'On a graph: a straight line and a fast-growing curve',
        ],
        exampleIdeas: ['points of a_n = 2n − 3', 'b_n = 0.5·2ⁿ⁻¹'],
      },
      {
        id: 'arith',
        kind: 'define',
        title: 'Arithmetic sequences',
        goal: 'Definition, the $n$th-term formula, the sum formula and its proof',
        keyPoints: [
          '$a_{n+1} = a_n + d$',
          '$a_n = a_1 + (n-1)d$',
          r`$S_n = \frac{a_1 + a_n}{2}\cdot n$ — Gauss’s method`,
        ],
        exampleIdeas: ['a₁=4, d=−3 → a₁₀=−23', '2+4+…+20 = 110'],
      },
      {
        id: 'geom',
        kind: 'theorem',
        title: 'Geometric sequences',
        goal: 'Definition, the $n$th term, proof of the sum formula, infinite geometric series',
        keyPoints: [
          r`$b_{n+1} = b_n q$, $q \ne 0$`,
          '$b_n = b_1 q^{n-1}$',
          r`$S_n = \frac{b_1(q^n - 1)}{q - 1}$`,
          r`$|q| < 1$: $S = \frac{b_1}{1 - q}$`,
        ],
        exampleIdeas: ['b₁=3, q=2 → b₆=96', 'chessboard: 2⁶⁴ − 1'],
      },
      {
        id: 'ex-arith',
        kind: 'example',
        title: 'Examples: arithmetic sequences',
        goal: 'From easy to hard: a term → two terms → counting the terms',
        keyPoints: [
          '$a_{20}$',
          '$S_{10}$ from $a_3$ and $a_8$',
          'Sum of the two-digit multiples of 7',
        ],
        exampleIdeas: ['a₁=5, d=3 → 62', 'a₃=7, a₈=22 → S₁₀=145', '14+21+…+98 = 728'],
      },
      {
        id: 'ex-geom',
        kind: 'example',
        title: 'Examples: geometric sequences',
        goal: 'Two terms → $q$; compound interest; infinite sum and a recurring decimal',
        keyPoints: [r`$S_4$ from $b_2$, $b_5$`, 'A bank deposit', r`$0.\overline{36}$`],
        exampleIdeas: ['b₂=6, b₅=162 → S₄=80', '1 000 000 · 1.2³', '0.363636… = 4/11'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Fix mistakes with $n-1$ in the formulas, the number of terms and the condition $|q| < 1$',
        keyPoints: [
          'Writing $a_n = a_1 + nd$',
          'Forgetting the $+1$ when counting terms',
          r`Using the infinite sum formula when $|q| \ge 1$`,
        ],
        exampleIdeas: ['10, 15, …, 100: 19 terms', '1 + 2 + 4 + … ≠ 1/(1−2)'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Compare the two kinds of sequence and bring it all together',
        keyPoints: [
          r`In an arithmetic sequence each term is the previous one plus $d$: $a_n = a_1 + (n-1)d$, $S_n = \frac{a_1 + a_n}{2}\cdot n$.`,
          r`In a geometric sequence each term is the previous one multiplied by $q$: $b_n = b_1 q^{n-1}$, $S_n = \frac{b_1(q^n - 1)}{q - 1}$.`,
          r`When $|q| < 1$ the infinite geometric series has the sum $S = \frac{b_1}{1 - q}$; this is used for recurring decimals and compound interest problems.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A list of numbers matched to the natural numbers is called a \textbf{sequence}: $a_1, a_2, a_3, \dots, a_n, \dots$ Here $a_1$ is the first term and $a_n$ is the $n$th term ($n$ is the position of the term).
\begin{example}
In the sequence $2, 5, 8, 11, \dots$ each term is $3$ more than the previous one, so $a_5 = 14$.
\end{example}
A sequence can also be given by a formula: for example, if $a_n = n^2$, then $a_1 = 1$, $a_2 = 4$, $a_3 = 9$.`,
      steps: [
        {
          say: r`Hello! Today's lesson is about sequences — more precisely, about their two most famous kinds: arithmetic and geometric sequences. First let's remember: a sequence is a list of numbers written in order, and $a_n$ is its $n$th term.`,
          board: [
            { type: 'write', text: 'Sequences', color: BLUE },
            { type: 'write', text: r`$a_1,\ a_2,\ a_3,\ \dots,\ a_n,\ \dots$` },
            { type: 'write', text: r`$a_n = n^2$: $\ 1,\ 4,\ 9,\ 16,\ \dots$` },
          ],
        },
        {
          say: r`Here's a list: 2, 5, 8, 11. Look — what changes each time? Each number is bigger than the one before by the same amount. Can you find the next term?`,
          board: [{ type: 'write', text: r`$2,\ 5,\ 8,\ 11,\ ?$`, color: RED }],
          check: {
            question: r`What is the fifth term of the sequence $2, 5, 8, 11, \dots$?`,
            choices: ['$14$', '$13$', '$15$', '$22$'],
            answerIndex: 0,
            explanation: r`Each term is $3$ more than the previous one: $11 + 3 = 14$.`,
          },
        },
        {
          say: r`That's right, 14. If we know the pattern, we can find any term. But to find the 100th term we're not going to add 99 times — today we'll derive a formula for it.`,
          board: [
            { type: 'write', text: r`$a_5 = 14$`, color: GREEN },
            { type: 'write', text: r`$a_{100} = ?$ — without adding 99 times!`, color: RED },
          ],
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[Gauss's problem]
The story goes that young Carl Gauss worked out the sum $1 + 2 + 3 + \dots + 100$ set by his teacher in a few seconds. How did he do it?
\end{example}
\begin{example}[the chess legend]
The inventor of chess asked for $1$ grain of wheat for the first square, $2$ for the second, $4$ for the third — twice as many each time. How many grains is that in total for all $64$ squares?
\end{example}
In the first list the same number is \emph{added} each time; in the second, we \emph{multiply} by the same number. These two patterns are arithmetic and geometric sequences.`,
      steps: [
        {
          say: r`Two interesting stories. The first: young Gauss found the sum of the numbers from 1 to 100 in a few seconds. The second: the inventor of chess asked for 1 grain on the first square, 2 on the next, then 4 — twice as many each time.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1 + 2 + 3 + \dots + 100 = ?$`, color: BLUE },
            { type: 'write', text: r`$1 + 2 + 4 + \dots + 2^{63} = ?$`, color: BLUE },
          ],
        },
        {
          say: r`What do you think — which sum is bigger? The second is so huge that the whole world's harvest wouldn't be enough! Today we'll work out both sums with a one-line formula.`,
          board: [
            { type: 'write', text: r`List 1: $+1$ each time; list 2: $\times 2$ each time` },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's compare two sequences:
\begin{itemize}
\item $3, 7, 11, 15, \dots$ — the \textbf{difference} between neighbouring terms is constant: $7 - 3 = 11 - 7 = 4$;
\item $3, 6, 12, 24, \dots$ — the \textbf{ratio} of neighbouring terms is constant: $\frac{6}{3} = \frac{12}{6} = 2$.
\end{itemize}
If we plot the points $(n, a_n)$ on the coordinate plane, the points of the first kind of sequence lie on a straight line (for example, for $a_n = 2n - 3$ on the line $y = 2x - 3$), while the second kind lie on a fast-growing curve (the graph of an exponential function).`,
      steps: [
        {
          say: r`Let's look at two sequences. In the first, work out the difference between neighbouring terms: 7 minus 3 is 4, 11 minus 7 is 4 again. In the second, we divide: 6 divided by 3 is 2, 12 divided by 6 is 2 again.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3,\ 7,\ 11,\ 15$: difference $+4$`, color: BLUE },
            { type: 'write', text: r`$3,\ 6,\ 12,\ 24$: ratio $\times 2$`, color: RED },
          ],
        },
        {
          say: r`Now let's see a sequence like this on a graph. The terms of $a_n = 2n - 3$ are $-1, 1, 3, 5, 7$. If we plot the points, they lie on one straight line! Adding a constant means linear growth.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: '2*x - 3', color: BLUE },
            { type: 'point', at: [1, -1], label: 'a1' },
            { type: 'point', at: [2, 1], label: 'a2' },
            { type: 'point', at: [3, 3], label: 'a3' },
            { type: 'point', at: [4, 5], label: 'a4' },
          ],
        },
        {
          say: r`The points of the second kind of sequence lie on a curve: $0.5,\ 1,\ 2,\ 4,\ 8$ — they grow slowly at first, then faster and faster. Can you tell which kind a sequence is?`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '0.25 * 2^x', color: RED },
            { type: 'point', at: [1, 0.5], label: 'b1' },
            { type: 'point', at: [3, 2], label: 'b3' },
            { type: 'point', at: [4, 4], label: 'b4' },
            { type: 'point', at: [5, 8], label: 'b5' },
          ],
          check: {
            question: r`In which sequence is the ratio of neighbouring terms constant?`,
            choices: [r`$5,\ 15,\ 45,\ 135$`, r`$5,\ 10,\ 15,\ 20$`, r`$1,\ 4,\ 9,\ 16$`],
            answerIndex: 0,
            explanation: r`$\frac{15}{5} = \frac{45}{15} = \frac{135}{45} = 3$. In the second the difference is constant, and in the third neither the difference nor the ratio is constant.`,
          },
        },
      ],
    },
    /* 4. arith */
    {
      materialLatex: r`\begin{definition}
A sequence in which every term from the second onwards is obtained by adding the same number $d$ to the previous term is called an \textbf{arithmetic sequence}: $a_{n+1} = a_n + d$. $d$ is the \textbf{common difference}.
\end{definition}
\begin{theorem}
$a_n = a_1 + (n - 1)d$.
\end{theorem}
\begin{proof}
$a_2 = a_1 + d$, $a_3 = a_1 + 2d$, $a_4 = a_1 + 3d$, \dots: up to the $n$th term, $d$ is added $n - 1$ times.
\end{proof}
\begin{property}
$a_n = \frac{a_{n-1} + a_{n+1}}{2}$ — each term is the mean of its neighbours. For two terms: $a_k - a_m = (k - m)d$.
\end{property}
\begin{theorem}
The sum of the first $n$ terms: $S_n = \frac{a_1 + a_n}{2}\cdot n = \frac{2a_1 + (n-1)d}{2}\cdot n$.
\end{theorem}
\begin{proof}
Write the sum twice — forwards and backwards:
\[ S_n = a_1 + a_2 + \dots + a_n, \qquad S_n = a_n + a_{n-1} + \dots + a_1. \]
Each pair standing one above the other adds up to $a_1 + a_n$ (one term goes up by $d$, the other goes down by $d$). There are $n$ such pairs: $2S_n = (a_1 + a_n)\cdot n$.
\end{proof}
Gauss: $1 + 2 + \dots + 100 = \frac{1 + 100}{2}\cdot 100 = 5050$.`,
      steps: [
        {
          say: r`Now the definition. A sequence where each term is the previous one plus the same number $d$ is called an arithmetic sequence, and $d$ is its common difference. How many times is $d$ added to get to the $n$th term? Look: once for $a_2$, twice for $a_3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Arithmetic sequence: $a_{n+1} = a_n + d$`, color: BLUE },
            { type: 'write', text: r`$a_2 = a_1 + d$, $a_3 = a_1 + 2d$, $a_4 = a_1 + 3d$` },
            { type: 'formula', latex: r`a_n = a_1 + (n - 1)d` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now Gauss's idea. We write the sum twice: forwards and backwards. The numbers standing one above the other always add up to the same thing — $a_1 + a_n$ — because when one goes up, the other goes down by the same amount. There are $n$ such pairs.`,
          board: [
            { type: 'write', text: r`$S = 1 + 2 + \dots + 100$` },
            { type: 'write', text: r`$S = 100 + 99 + \dots + 1$` },
            { type: 'write', text: r`$2S = 101 \cdot 100 \Rightarrow S = 5050$`, color: GREEN },
            { type: 'formula', latex: r`S_n = \frac{a_1 + a_n}{2}\cdot n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's try the formula straight away. The first term is 4 and the common difference is negative — $-3$. Find the tenth term. Careful: how many times do we add $d$?`,
          board: [{ type: 'write', text: r`$a_1 = 4$, $d = -3$, $a_{10} = ?$`, color: BLUE }],
          check: {
            question: r`If $a_1 = 4$ and $d = -3$, what is $a_{10}$?`,
            choices: ['$-23$', '$-26$', '$34$', '$-27$'],
            answerIndex: 0,
            explanation: r`$a_{10} = a_1 + 9d = 4 + 9\cdot(-3) = 4 - 27 = -23$.`,
          },
        },
      ],
    },
    /* 5. geom */
    {
      materialLatex: r`\begin{definition}
A sequence of non-zero terms in which every term from the second onwards is obtained by multiplying the previous term by the same number $q \ne 0$ is called a \textbf{geometric sequence}: $b_{n+1} = b_n q$. $q$ is the \textbf{common ratio}.
\end{definition}
\begin{theorem}
$b_n = b_1 q^{n-1}$; \quad property: $b_n^2 = b_{n-1} b_{n+1}$; \quad for two terms $\frac{b_k}{b_m} = q^{k-m}$.
\end{theorem}
\begin{theorem}
If $q \ne 1$, the sum of the first $n$ terms is $S_n = \frac{b_1(q^n - 1)}{q - 1}$.
\end{theorem}
\begin{proof}
$S_n = b_1 + b_1q + \dots + b_1q^{n-1}$. Multiply both sides by $q$: $qS_n = b_1q + b_1q^2 + \dots + b_1q^n$. Subtracting, all the middle terms cancel: $qS_n - S_n = b_1q^n - b_1$, that is $S_n(q - 1) = b_1(q^n - 1)$.
\end{proof}
\begin{theorem}[infinite geometric series]
If $|q| < 1$, then $q^n$ tends to zero and the sum of all the terms is $S = \frac{b_1}{1 - q}$.
\end{theorem}
Chessboard: $b_1 = 1$, $q = 2$, $n = 64$: $S_{64} = \frac{2^{64} - 1}{2 - 1} = 2^{64} - 1 \approx 1.8\cdot 10^{19}$ grains.`,
      steps: [
        {
          say: r`Now the second kind. A sequence where each term is the previous one multiplied by the same number $q$ is a geometric sequence, and $q$ is the common ratio. Just like before: to reach the $n$th term we multiply by $q$ $n - 1$ times.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Geometric sequence: $b_{n+1} = b_n q$, $q \ne 0$`,
              color: BLUE,
            },
            { type: 'formula', latex: r`b_n = b_1 q^{n-1}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For the sum we use a different trick. We write $S_n$ and multiply it by $q$. Look, the middle terms are the same in both lines! When we subtract, only two are left: $b_1q^n$ and $b_1$.`,
          board: [
            { type: 'write', text: r`$S_n = b_1 + b_1q + \dots + b_1q^{n-1}$` },
            { type: 'write', text: r`$qS_n = b_1q + \dots + b_1q^{n-1} + b_1q^n$` },
            { type: 'write', text: r`$qS_n - S_n = b_1q^n - b_1$` },
            { type: 'formula', latex: r`S_n = \frac{b_1(q^n - 1)}{q - 1}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The answer to the chessboard problem: $b_1 = 1$, $q = 2$, 64 terms — the sum is $2^{64} - 1$, about 18 quintillion grains! And if $|q| < 1$, then $q^n$ gets closer and closer to zero, and the infinite sum is a finite number.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Chessboard: $S_{64} = 2^{64} - 1 \approx 1.8\cdot 10^{19}$`,
              color: GREEN,
            },
            { type: 'formula', latex: r`|q| < 1: \quad S = \frac{b_1}{1 - q}` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$b_1 = 3$, $q = 2$. What is $b_6$?`,
            choices: ['$96$', '$192$', '$36$', '$48$'],
            answerIndex: 0,
            explanation: r`$b_6 = b_1 q^5 = 3\cdot 32 = 96$. The power is $n - 1 = 5$, not $6$.`,
          },
        },
      ],
    },
    /* 6. ex-arith */
    {
      materialLatex: r`\begin{example}
$a_1 = 5$, $d = 3$. Find $a_{20}$.
\end{example}
\begin{solution}
$a_{20} = 5 + 19\cdot 3 = 62$.
\end{solution}
\begin{example}
$a_3 = 7$, $a_8 = 22$. Find $S_{10}$.
\end{example}
\begin{solution}
$a_8 - a_3 = 5d = 15$, $d = 3$; $a_1 = a_3 - 2d = 1$; $a_{10} = 1 + 27 = 28$; $S_{10} = \frac{1 + 28}{2}\cdot 10 = 145$.
\end{solution}
\begin{example}[exam level]
Find the sum of all two-digit multiples of $7$.
\end{example}
\begin{solution}
These numbers are $14, 21, \dots, 98$ — an arithmetic sequence with $d = 7$. Number of terms: $n = \frac{98 - 14}{7} + 1 = 13$. $S = \frac{14 + 98}{2}\cdot 13 = 56\cdot 13 = 728$.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples. The first is simple: $a_1 = 5$, $d = 3$, let's find the twentieth term. By the formula we add $d$ 19 times: 5 plus 57 — that's 62.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $a_{20} = 5 + 19\cdot 3 = 62$`, color: GREEN },
          ],
        },
        {
          say: r`The second: the third term is 7, the eighth is 22. How many times was $d$ added between these two terms? 8 minus 3 — 5 times. So $5d = 15$ and $d = 3$. Then we find $a_1$, $a_{10}$ and the sum.`,
          board: [
            { type: 'write', text: r`2) $a_8 - a_3 = 5d = 22 - 7 = 15$`, color: BLUE },
            { type: 'write', text: r`$d = 3$, $a_1 = a_3 - 2d = 1$` },
            { type: 'write', text: r`$a_{10} = 1 + 9\cdot 3 = 28$` },
            { type: 'write', text: r`$S_{10} = \frac{1 + 28}{2}\cdot 10 = 145$`, color: GREEN },
          ],
        },
        {
          say: r`An exam problem: the sum of all two-digit multiples of 7. The smallest is 14 and the largest is 98. The key part is counting the terms correctly: take the number of steps in between and add one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $14,\ 21,\ \dots,\ 98$, $d = 7$`, color: BLUE },
            { type: 'write', text: r`$n = \frac{98 - 14}{7} + 1 = 13$` },
            {
              type: 'write',
              text: r`$S = \frac{14 + 98}{2}\cdot 13 = 56\cdot 13 = 728$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`What is the sum $2 + 4 + 6 + \dots + 20$?`,
            choices: ['$110$', '$220$', '$100$', '$200$'],
            answerIndex: 0,
            explanation: r`$n = \frac{20 - 2}{2} + 1 = 10$ terms, $S = \frac{2 + 20}{2}\cdot 10 = 110$.`,
          },
        },
      ],
    },
    /* 7. ex-geom */
    {
      materialLatex: r`\begin{example}
$b_2 = 6$, $b_5 = 162$. Find $S_4$.
\end{example}
\begin{solution}
$\frac{b_5}{b_2} = q^3 = 27$, $q = 3$, $b_1 = \frac{6}{3} = 2$. $S_4 = \frac{2(3^4 - 1)}{3 - 1} = 80$. Check: $2 + 6 + 18 + 54 = 80$.
\end{solution}
\begin{example}[compound interest]
$1\,000\,000$ sum is put in a bank at $20\%$ per year (the interest is added every year). How much will be in the account after $3$ years?
\end{example}
\begin{solution}
Each year the amount is multiplied by $1.2$: $1\,000\,000\cdot 1.2^3 = 1\,728\,000$ sum.
\end{solution}
\begin{example}[exam level]
Convert the recurring decimal $0.\overline{36} = 0.363636\dots$ to a fraction.
\end{example}
\begin{solution}
$0.\overline{36} = \frac{36}{100} + \frac{36}{100^2} + \dots$ — $b_1 = \frac{36}{100}$, $q = \frac{1}{100}$. $S = \frac{36/100}{1 - 1/100} = \frac{36}{99} = \frac{4}{11}$.
\end{solution}`,
      steps: [
        {
          say: r`Examples with geometric sequences. $b_2 = 6$, $b_5 = 162$. Here we divide: $b_5$ divided by $b_2$ gives $q$ cubed — 27. So $q = 3$ and $b_1 = 2$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\frac{b_5}{b_2} = q^3 = \frac{162}{6} = 27$`,
              color: BLUE,
            },
            { type: 'write', text: r`$q = 3$, $b_1 = 2$` },
            { type: 'write', text: r`$S_4 = \frac{2(81 - 1)}{3 - 1} = 80$`, color: GREEN },
          ],
        },
        {
          say: r`A real-life example: a million sum is put in a bank at 20 percent per year, and the interest is added every year. Each year the amount is multiplied by 1.2 — that's a geometric sequence with common ratio 1.2.`,
          board: [
            { type: 'write', text: r`2) $1\,000\,000 \cdot 1.2^3$`, color: BLUE },
            {
              type: 'write',
              text: r`$= 1\,000\,000 \cdot 1.728 = 1\,728\,000$ sum`,
              color: GREEN,
            },
          ],
          check: {
            question:
              'A deposit of 500 000 sum earns 10% per year (interest added every year). How much is there after 2 years?',
            choices: [r`$605\,000$`, r`$600\,000$`, r`$550\,000$`, r`$610\,000$`],
            answerIndex: 0,
            explanation: r`$500\,000\cdot 1.1^2 = 500\,000\cdot 1.21 = 605\,000$. In the second year the interest is calculated on the new amount.`,
          },
        },
        {
          say: r`An exam problem: let's turn $0.\overline{36}$ — that's 0.363636 and so on — into a fraction. We write it as an infinite sum: 36 hundredths, then 36 ten-thousandths, and so on. That's an infinite geometric series with $q = \frac{1}{100}$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $0.\overline{36} = \frac{36}{100} + \frac{36}{100^2} + \dots$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`S = \frac{36/100}{1 - 1/100} = \frac{36}{99} = \frac{4}{11}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Work out one more infinite sum yourself. The first term is 9, and each next term is three times smaller. $|q| < 1$, so the formula works.`,
          board: [{ type: 'write', text: r`$9 + 3 + 1 + \frac{1}{3} + \dots = ?$`, color: BLUE }],
          check: {
            question: r`What is the infinite sum $9 + 3 + 1 + \frac{1}{3} + \dots$?`,
            choices: [r`$\frac{27}{2}$`, '$27$', '$12$', r`$\frac{27}{4}$`],
            answerIndex: 0,
            explanation: r`$b_1 = 9$, $q = \frac{1}{3}$: $S = \frac{9}{1 - 1/3} = \frac{9}{2/3} = \frac{27}{2} = 13.5$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Writing $a_n = a_1 + nd$ or $b_n = b_1 q^n$. Correct: $a_n = a_1 + (n-1)d$, $b_n = b_1 q^{n-1}$ — nothing has been added to the first term yet.
\end{remark}
\begin{remark}[Mistake 2]
Forgetting the $+1$ when counting terms. In $10, 15, \dots, 100$ there are $\frac{100 - 10}{5} = 18$ \emph{steps}, but $19$ terms.
\end{remark}
\begin{remark}[Mistake 3]
Using the infinite sum formula when $|q| \ge 1$: for $1 + 2 + 4 + \dots$ it gives $\frac{1}{1 - 2} = -1$ — nonsense; this sum grows without limit.
\end{remark}
\begin{remark}[Mistake 4]
Losing the sign when $q$ is negative: $(-2)^4 = 16$, but $(-2)^5 = -32$.
\end{remark}`,
      steps: [
        {
          say: r`Now for common mistakes. The first: writing $n$ instead of $n - 1$. Nothing has been added to the first term itself yet! For example, if $a_1 = 2$ and $d = 3$, then $a_5 = 14$, not 17.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a_5 = 2 + 5\cdot 3 = 17$ ✗`, color: RED },
            { type: 'write', text: r`$a_5 = 2 + 4\cdot 3 = 14$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Mistake two: using the infinite sum formula when $|q| \ge 1$. For $1 + 2 + 4 + \dots$ the formula gives $-1$ — can a sum of positive numbers be negative? No! This sum grows without limit.`,
          board: [
            { type: 'write', text: r`$1 + 2 + 4 + \dots = \frac{1}{1 - 2} = -1$ ✗`, color: RED },
            { type: 'write', text: r`The formula only works for $|q| < 1$!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Mistake three — counting the terms. Don't mix up the number of steps and the number of terms: there's always one more term. Let's check.`,
          board: [{ type: 'write', text: r`$n = \frac{a_n - a_1}{d} + 1$`, color: BLUE }],
          check: {
            question: r`How many terms are there in the sequence $10, 15, 20, \dots, 100$?`,
            choices: ['$19$', '$18$', '$20$', '$90$'],
            answerIndex: 0,
            explanation: r`$\frac{100 - 10}{5} = 18$ steps, and there is one more term than steps: $18 + 1 = 19$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Arithmetic sequence: $a_{n+1} = a_n + d$, $a_n = a_1 + (n-1)d$, $S_n = \frac{a_1 + a_n}{2}\cdot n$.
\item Geometric sequence: $b_{n+1} = b_n q$, $b_n = b_1 q^{n-1}$, $S_n = \frac{b_1(q^n - 1)}{q - 1}$ ($q \ne 1$).
\item Infinite geometric series ($|q| < 1$): $S = \frac{b_1}{1 - q}$.
\item If two terms are known: $a_k - a_m = (k - m)d$, $\frac{b_k}{b_m} = q^{k-m}$.
\end{itemize}
\textbf{Coming up next:} exponential functions (a geometric sequence is their "discrete" version), compound interest, the limit of a sequence.`,
      steps: [
        {
          say: r`Let's sum up. In an arithmetic sequence we add the same number; in a geometric sequence we multiply by the same number. In both $n$th-term formulas there's $n - 1$, and the sum formulas come from Gauss's trick and the multiply-by-$q$ trick.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$a_n = a_1 + (n-1)d$, $\ S_n = \frac{a_1 + a_n}{2}\cdot n$` },
            { type: 'write', text: r`$b_n = b_1 q^{n-1}$, $\ S_n = \frac{b_1(q^n - 1)}{q - 1}$` },
            { type: 'write', text: r`$|q| < 1$: $S = \frac{b_1}{1 - q}$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`An arithmetic sequence behaves like a linear function, and a geometric one like an exponential function — we saw that on the graphs. Now do the homework problems: first decide which kind of sequence it is. Good luck!`,
          board: [{ type: 'write', text: 'Next: exponential functions, compound interest' }],
        },
      ],
    },
  ],
};
