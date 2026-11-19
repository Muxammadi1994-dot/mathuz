import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 9. Concept lesson: the geometric sequence, the n-th term and the sum formulas — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s2',
  conceptId: 'g9-geom-prog',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'Geometric Sequences',
    objectives: [
      'Recognize a geometric sequence by its definition and find its common ratio',
      'Derive and apply the formula for the n-th term',
      'Prove the formula for the sum of the first n terms',
      'Find b₁ and q from two terms, considering both cases when q² = 9',
      'Use the characteristic property bₙ² = bₙ₋₁ · bₙ₊₁',
    ],
    prerequisites: ['Arithmetic sequences', 'Powers and their properties'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: arithmetic sequences',
        goal: 'Review arithmetic sequences and the properties of powers',
        keyPoints: ['aₙ = a₁ + (n − 1)d', 'Each term is the previous one plus d'],
        exampleIdeas: ['a₁ = 3, d = 4 → a₅ = 19'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Wheat on a chessboard',
        goal: 'Pose the question about a sequence that doubles at every step and about its sum',
        keyPoints: ['1, 2, 4, 8, … 64 squares', 'How many grains in total?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "We don't add — we multiply",
        goal: 'Notice that the ratio of neighboring terms is constant',
        keyPoints: [
          '3, 6, 12, 24: × 2',
          '81, 27, 9, 3: × 1/3',
          'Comparison with an arithmetic sequence',
        ],
        exampleIdeas: ['5, 15, 45, ?'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Definition, the n-th term and the sum formulas',
        goal: 'Definition; bₙ = b₁qⁿ⁻¹; proof of Sₙ by the S − qS trick; the characteristic property',
        keyPoints: [
          'bₙ₊₁ = bₙ · q, b₁ ≠ 0, q ≠ 0',
          'bₙ = b₁ · qⁿ⁻¹',
          'Sₙ = b₁(qⁿ − 1)/(q − 1), q ≠ 1',
          'bₙ² = bₙ₋₁ · bₙ₊₁',
        ],
        exampleIdeas: ['b₁ = 2, q = 3 → b₄'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Finding b₁ and q',
        goal: 'Dividing when two terms are given; computing a sum',
        keyPoints: ['bₘ/bₖ = qᵐ⁻ᵏ', 'An even power — two signs', 'The Sₙ formula'],
        exampleIdeas: ['b₁ = 1, q = 2 → S₆'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Chessboard → fractional ratio → characteristic property → number of terms and sum → a problem with two answers',
        keyPoints: [
          'Chessboard: b₆₄ and S₆₄',
          'b₁ = 81, q = 1/3 → b₅',
          '4, x, 9',
          '3 + 6 + 12 + … + 384',
          'b₂ = 6, b₄ = 54 → S₅',
        ],
        exampleIdeas: ['2⁶³; 2⁶⁴ − 1', '1', '±6', 'n = 8, S = 765', '242 or −122'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'The exponent, losing a negative q, a mistake in the sum formula',
        keyPoints: ['Writing bₙ = b₁ · qⁿ', 'q² = 9 → only q = 3', 'Writing qⁿ⁻¹ in Sₙ'],
        exampleIdeas: ['b₁ = 5, q = 2 → b₆ = 160'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the formulas together',
        keyPoints: [
          'bₙ₊₁ = bₙ · q, bₙ = b₁qⁿ⁻¹.',
          'Sₙ = b₁(qⁿ − 1)/(q − 1).',
          'bₙ² = bₙ₋₁ · bₙ₊₁.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`In an \textbf{arithmetic sequence}, each term is obtained by \emph{adding} the same number $d$ to the previous term: $a_n = a_1 + (n - 1)d$, $\ S_n = \frac{a_1 + a_n}{2} \cdot n$.
\begin{example}
$a_1 = 3$, $d = 4$: $3, 7, 11, 15, 19, \ldots$; $\ a_5 = 3 + 4 \cdot 4 = 19$.
\end{example}
We'll also need the properties of powers: $q^m \cdot q^n = q^{m+n}$, $\frac{q^m}{q^n} = q^{m - n}$, $2^{10} = 1024$.`,
      steps: [
        {
          say: r`Hello! Today we'll study the geometric sequence — it hides in percentages, bacteria, loans and even in a legend about chess. First, let's recall the arithmetic sequence: each term is obtained by adding the same number d to the previous term.`,
          board: [
            { type: 'write', text: 'Arithmetic sequence', color: BLUE },
            { type: 'write', text: r`$3,\ 7,\ 11,\ 15,\ \ldots$ — $+4$ each time` },
            { type: 'formula', latex: r`a_n = a_1 + (n - 1)d` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Today we'll also need the properties of powers: when we multiply powers with the same base, we add the exponents; when we divide, we subtract them. Two to the tenth power is one thousand twenty-four — that's worth remembering.`,
          board: [
            { type: 'write', text: r`$q^m \cdot q^n = q^{m+n}$, $\ \frac{q^m}{q^n} = q^{m - n}$` },
            { type: 'write', text: r`$2^5 = 32$, $\ 2^{10} = 1024$, $\ 3^5 = 243$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. In an arithmetic sequence the first term is three and the common difference is four. What is the fifth term?`,
          board: [{ type: 'write', text: r`$a_1 = 3$, $\ d = 4$: $\ a_5 = \ ?$`, color: RED }],
          check: {
            question: r`If $a_1 = 3$, $d = 4$, then $a_5 = \ ?$`,
            choices: ['$23$', '$19$', '$20$', '$15$'],
            answerIndex: 1,
            explanation: r`$a_5 = 3 + (5 - 1) \cdot 4 = 3 + 16 = 19$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`According to legend, the inventor of chess asked the ruler for this reward: put $1$ grain of wheat on the first square of the board, $2$ on the second, $4$ on the third, and on each next square twice as many as on the previous one — for all $64$ squares. The ruler thought the request was modest. How many grains will be on the $64$th square, and how many in total?`,
      steps: [
        {
          say: r`Now a legend. The inventor of chess asked the ruler for a reward: one grain of wheat on the first square, two on the second, four on the third, and on each next square twice as many as on the previous one. The ruler laughed: just a handful of wheat!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1,\ 2,\ 4,\ 8,\ 16,\ \ldots$ — $64$ squares`, color: BLUE },
            {
              type: 'write',
              text: r`How many on the $64$th square? How many in total?`,
              color: RED,
            },
          ],
        },
        {
          say: r`But when the treasurers counted it all, they were horrified: there wasn't that much wheat in the whole world! How can we count it quickly? We don't need to add sixty-four numbers one by one — today we'll find a formula for it.`,
          board: [
            { type: 'write', text: r`$1 + 2 + 4 + \ldots$ — $64$ terms` },
            { type: 'write', text: 'Not one by one — with a formula!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's compare some sequences:
\begin{center}
\begin{tabular}{cc}
sequence & rule \\
$3,\ 6,\ 12,\ 24,\ \ldots$ & $\times 2$ \\
$81,\ 27,\ 9,\ 3,\ \ldots$ & $\times \frac{1}{3}$ \\
$2,\ -6,\ 18,\ -54,\ \ldots$ & $\times (-3)$
\end{tabular}
\end{center}
In each of them, the ratio of neighboring terms is constant: $\frac{6}{3} = \frac{12}{6} = 2$. In an arithmetic sequence the difference was constant; here it's the \emph{quotient}. On a graph, the terms of an arithmetic sequence lie on a line, while the terms of such a sequence grow faster and faster.`,
      steps: [
        {
          say: r`Let's find the pattern. Three, six, twelve, twenty-four — here the number we add is different each time: three, six, twelve. But the ratio is the same: each term is twice the previous one. Eighty-one, twenty-seven, nine, three: each time we divide by three, that is, multiply by one third.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$3,\ 6,\ 12,\ 24$: $\ \frac{6}{3} = \frac{12}{6} = \frac{24}{12} = 2$`,
            },
            { type: 'write', text: r`$81,\ 27,\ 9,\ 3$: $\ \times \frac{1}{3}$` },
            { type: 'write', text: r`$2,\ -6,\ 18,\ -54$: $\ \times (-3)$` },
            { type: 'write', text: 'The ratio of neighboring terms is constant!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`On a graph the difference is easy to see. The terms of an arithmetic sequence — one, three, five, seven — lie on the blue line: the rise is the same at every step. But one, two, four, eight lie on the red curve: at every step the rise is twice the previous one. That's very fast growth.`,
          board: [
            { type: 'axes' },
            { type: 'point', at: [2, 3], label: '' },
            { type: 'point', at: [3, 5], label: '' },
            { type: 'point', at: [4, 7], label: '' },
            { type: 'line', from: [1, 1], to: [4, 7], color: BLUE },
            { type: 'point', at: [1, 1], label: '1' },
            { type: 'point', at: [2, 2], label: '2' },
            { type: 'point', at: [3, 4], label: '4' },
            { type: 'point', at: [4, 8], label: '8' },
            { type: 'plot', expr: '2^(x - 1)', color: RED },
          ],
        },
        {
          say: r`Now on your own: five, fifteen, forty-five... What is the next term?`,
          board: [{ type: 'write', text: r`$5,\ 15,\ 45,\ ?$`, color: RED }],
          check: {
            question: r`The next term of the sequence $5,\ 15,\ 45,\ \ldots$:`,
            choices: ['$75$', '$135$', '$90$', '$60$'],
            answerIndex: 1,
            explanation: r`The ratio is $\frac{15}{5} = 3$: $45 \cdot 3 = 135$. ($75$ is a mistake: someone decided the difference is $30$.)`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
A sequence whose first term is nonzero and in which each next term is obtained by multiplying the previous one by the same number $q \ne 0$ is called a \textbf{geometric sequence} (geometric progression): $b_{n+1} = b_n \cdot q$. The number $q$ is the \textbf{common ratio}, $q = \frac{b_{n+1}}{b_n}$.
\end{definition}
\begin{theorem}[the $n$-th term formula]
$b_n = b_1 \cdot q^{n-1}$.
\end{theorem}
\begin{proof}
$b_2 = b_1q$, $b_3 = b_2q = b_1q^2$, $b_4 = b_1q^3$, … to get to $b_n$, we multiply $b_1$ by $q$ exactly $n - 1$ times.
\end{proof}
\begin{theorem}[the sum formula]
For $q \ne 1$: $S_n = b_1 + b_2 + \ldots + b_n = \frac{b_1(q^n - 1)}{q - 1}$.
\end{theorem}
\begin{proof}
$S_n = b_1 + b_1q + \ldots + b_1q^{n-1}$. Multiply both sides by $q$: $qS_n = b_1q + b_1q^2 + \ldots + b_1q^n$. Subtract — the middle terms cancel: $qS_n - S_n = b_1q^n - b_1$, $\ S_n(q - 1) = b_1(q^n - 1)$.
\end{proof}
\begin{property}[the characteristic property]
$b_n^2 = b_{n-1} \cdot b_{n+1}$, because $b_{n-1} \cdot b_{n+1} = \frac{b_n}{q} \cdot b_nq = b_n^2$. In a sequence with positive terms, each term is the geometric mean of its neighbors: $b_n = \sqrt{b_{n-1}b_{n+1}}$.
\end{property}`,
      steps: [
        {
          say: r`Now the exact definition. A sequence whose first term is nonzero and in which each term is obtained by multiplying the previous one by the same number q is called a geometric sequence. q is the common ratio, and it's also nonzero. It's easy to find: divide any term by the previous one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Geometric sequence', color: BLUE },
            { type: 'write', text: r`$b_{n+1} = b_n \cdot q$, $\ b_1 \ne 0$, $\ q \ne 0$` },
            { type: 'write', text: r`$q = \frac{b_{n+1}}{b_n}$ — common ratio`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The formula for the n-th term. The second term is b one times q, the third is b one times q squared, the fourth is b one times q cubed. Look: the exponent of q is one less than the number of the term. So b n equals b one times q to the power n minus one.`,
          board: [
            {
              type: 'write',
              text: r`$b_2 = b_1q$, $\ b_3 = b_1q^2$, $\ b_4 = b_1q^3$, $\ \ldots$`,
            },
            { type: 'formula', latex: r`b_n = b_1 \cdot q^{n-1}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now the sum — the most beautiful proof. Write S n, and then multiply both sides by q. Write the two lines one under the other: the middle terms are the same! When we subtract, they cancel, and only b one times q to the n and b one are left. Divide by q minus one — and the formula is ready.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`S_n = b_1 + b_1q + \ldots + b_1q^{n-1}` },
            {
              type: 'formula',
              latex: r`qS_n = \phantom{b_1 + {}} b_1q + \ldots + b_1q^{n-1} + b_1q^n`,
            },
            { type: 'formula', latex: r`qS_n - S_n = b_1q^n - b_1` },
            { type: 'formula', latex: r`S_n = \frac{b_1(q^n - 1)}{q - 1},\quad q \ne 1` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`One more property: the square of a middle term equals the product of its neighbors. After all, the left neighbor is b n divided by q, the right one is b n times q, and in the product q cancels. Now let's check: b one is two and q is three. What is the fourth term?`,
          board: [
            { type: 'write', text: r`$b_n^2 = b_{n-1} \cdot b_{n+1}$`, color: GREEN },
            { type: 'write', text: r`$b_1 = 2$, $\ q = 3$: $\ b_4 = \ ?$`, color: RED },
          ],
          check: {
            question: r`If $b_1 = 2$, $q = 3$, then $b_4 = \ ?$`,
            choices: ['$162$', '$54$', '$24$', '$18$'],
            answerIndex: 1,
            explanation: r`$b_4 = 2 \cdot 3^{4-1} = 2 \cdot 27 = 54$. ($162 = 2 \cdot 3^4$ is a mistake: the exponent was taken as $n$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[finding $b_1$ and $q$]
If two terms are given, write them with the $n$-th term formula and \emph{divide} — $b_1$ cancels:
\[ \frac{b_m}{b_k} = q^{m - k}. \]
With an even power ($q^2 = 9$) there are two values: $q = 3$ and $q = -3$ — check both. Then $b_1 = \frac{b_k}{q^{k-1}}$.
\end{rule}
\begin{example}
$b_1 = 1$, $q = 2$: $\ S_6 = \frac{1 \cdot (2^6 - 1)}{2 - 1} = 63$.
\end{example}`,
      steps: [
        {
          say: r`Now the method. Often two terms are given and we need to find b one and q. Write both terms with the formula and divide one by the other — b one cancels, and only a power of q is left. Careful: if the power is even, q can have two different signs.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\frac{b_m}{b_k} = \frac{b_1q^{m-1}}{b_1q^{k-1}} = q^{m - k}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$q^2 = 9 \Rightarrow q = \pm 3$ — both cases!`, color: RED },
          ],
        },
        {
          say: r`And for the sum we need only three things: the first term, the common ratio and the number of terms. For example, one, two, four and so on — six terms. Two to the sixth is sixty-four, minus one is sixty-three, and the denominator is two minus one — one. Now compute it yourself and check.`,
          board: [
            { type: 'write', text: r`For $S_n$ we need $b_1$, $q$, $n$`, color: BLUE },
            { type: 'write', text: r`$1 + 2 + 4 + 8 + 16 + 32 = \ ?$` },
          ],
          check: {
            question: r`If $b_1 = 1$, $q = 2$, then $S_6 = \ ?$`,
            choices: ['$64$', '$63$', '$32$', '$127$'],
            answerIndex: 1,
            explanation: r`$S_6 = \frac{2^6 - 1}{2 - 1} = 63$. Check: $1 + 2 + 4 + 8 + 16 + 32 = 63$ ✓.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The chess legend: $b_1 = 1$, $q = 2$, $n = 64$.
\end{example}
\begin{solution}
$b_{64} = 2^{63}$, $\ S_{64} = \frac{2^{64} - 1}{2 - 1} = 2^{64} - 1 \approx 1.8 \cdot 10^{19}$ grains — more than the entire wheat harvest on Earth over a thousand years.
\end{solution}
\begin{example}
$b_1 = 81$, $q = \frac{1}{3}$. Find $b_5$.
\end{example}
\begin{solution}
$b_5 = 81 \cdot \left(\frac{1}{3}\right)^4 = \frac{81}{81} = 1$.
\end{solution}
\begin{example}
The numbers $4$, $x$, $9$ form a geometric sequence. Find $x$.
\end{example}
\begin{solution}
$x^2 = 4 \cdot 9 = 36$, $x = \pm 6$ ($q = \frac{3}{2}$ or $q = -\frac{3}{2}$).
\end{solution}
\begin{example}
Find the sum $3 + 6 + 12 + \ldots + 384$.
\end{example}
\begin{solution}
$q = 2$; $\ 3 \cdot 2^{n-1} = 384$, $2^{n-1} = 128 = 2^7$, $n = 8$. $\ S_8 = \frac{3(2^8 - 1)}{2 - 1} = 3 \cdot 255 = 765$.
\end{solution}
\begin{example}[exam level]
$b_2 = 6$, $b_4 = 54$. Find $S_5$.
\end{example}
\begin{solution}
$\frac{b_4}{b_2} = q^2 = 9$, $q = \pm 3$. $q = 3$: $b_1 = 2$, $S_5 = \frac{2(3^5 - 1)}{3 - 1} = 242$. $\ q = -3$: $b_1 = -2$, $S_5 = \frac{-2((-3)^5 - 1)}{-3 - 1} = \frac{-2 \cdot (-244)}{-4} = -122$. Answer: $242$ or $-122$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is the chess legend. On the sixty-fourth square there are two to the sixty-third power grains. In total — two to the sixty-fourth minus one: that's about eighteen quintillion! Even if the whole world grew wheat for a thousand years, it wouldn't harvest that much. The ruler was wrong.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $b_{64} = 1 \cdot 2^{63}$`, color: BLUE },
            {
              type: 'write',
              text: r`$S_{64} = \frac{2^{64} - 1}{2 - 1} = 2^{64} - 1 \approx 1.8 \cdot 10^{19}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second has a fractional ratio: eighty-one, with common ratio one third. The fifth term is eighty-one times one third to the fourth power. Three to the fourth is eighty-one, so the fifth term is one. The third: four, x, nine form a geometric sequence. Apply the characteristic property.`,
          board: [
            {
              type: 'write',
              text: r`2) $b_5 = 81 \cdot \left(\frac{1}{3}\right)^4 = \frac{81}{81} = 1$`,
              color: GREEN,
            },
            { type: 'write', text: r`3) $4,\ x,\ 9$: $\ x^2 = 4 \cdot 9$`, color: BLUE },
          ],
          check: {
            question: r`If $4$, $x$, $9$ is a geometric sequence, then $x = \ ?$`,
            choices: [r`$6.5$`, '$6$', r`$\pm 6$`, '$36$'],
            answerIndex: 2,
            explanation: r`$x^2 = 36$, $x = \pm 6$: $4, 6, 9$ ($q = 1.5$) and $4, -6, 9$ ($q = -1.5$). $6.5$ is the arithmetic mean — that's a different kind of sequence.`,
          },
        },
        {
          say: r`The fourth: three plus six plus twelve and so on up to three hundred eighty-four. First let's find the number of terms: three times two to the power n minus one equals three hundred eighty-four. Two to the power n minus one is one hundred twenty-eight, that is, two to the seventh. So n equals eight. Now the sum: three times two hundred fifty-five — seven hundred sixty-five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $3 + 6 + 12 + \ldots + 384$, $\ q = 2$`, color: BLUE },
            { type: 'write', text: r`$3 \cdot 2^{n-1} = 384$, $\ 2^{n-1} = 128 = 2^7$, $\ n = 8$` },
            {
              type: 'write',
              text: r`$S_8 = \frac{3(2^8 - 1)}{2 - 1} = 3 \cdot 255 = 765$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`And an exam-level problem. The second term is six, the fourth is fifty-four, and we need the sum of the first five terms. Divide: q squared equals nine. Here's the trap: q can be three or minus three! For each case, find b one and compute the sum.`,
          board: [
            {
              type: 'write',
              text: r`5) $b_2 = 6$, $\ b_4 = 54$: $\ q^2 = 9$, $\ q = \pm 3$`,
              color: BLUE,
            },
            { type: 'write', text: r`$q = 3$: $\ b_1 = 2$; $\quad q = -3$: $\ b_1 = -2$` },
            { type: 'formula', latex: r`S_5 = \frac{b_1(q^5 - 1)}{q - 1}` },
          ],
          check: {
            question: r`What is $S_5$?`,
            choices: [r`only $242$`, r`$242$ or $-122$`, r`$242$ or $122$`, r`only $-122$`],
            answerIndex: 1,
            explanation: r`$q = 3$: $\frac{2 \cdot 242}{2} = 242$. $\ q = -3$: $\frac{-2 \cdot (-243 - 1)}{-4} = -122$ (the terms: $-2, 6, -18, 54, -162$).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
A mistake in the exponent: "$b_n = b_1 \cdot q^n$" is \emph{wrong}. With $b_1 = 5$, $q = 2$: $b_6 = 5 \cdot 2^5 = 160$, not $5 \cdot 2^6 = 320$.
\end{remark}
\begin{remark}[mistake 2]
Taking only $q = 3$ from $q^2 = 9$ — the second answer is lost. Likewise, $x^2 = 36$ gives $x = \pm 6$.
\end{remark}
\begin{remark}[mistake 3]
Writing $q^{n-1}$ in the sum formula: "$S_n = \frac{b_1(q^{n-1} - 1)}{q - 1}$" is \emph{wrong} — that's $S_{n-1}$. Check: $1 + 2 + 4 = 7 = 2^3 - 1$, not $2^2 - 1 = 3$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is writing the exponent n in the n-th term formula. In the second term q is to the first power, so in the n-th term it's to the power n minus one. The second is taking only three from q squared equals nine. There are sequences with a negative common ratio too: their signs alternate.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$b_n = b_1q^n$ ✗ $\qquad b_n = b_1q^{n-1}$ ✓`, color: RED },
            { type: 'write', text: r`$q^2 = 9$: $\ q = 3$ ✗ $\qquad q = \pm 3$ ✓`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is writing n minus one in the sum formula too. The sum has q to the power n. A simple check: one plus two plus four is seven, which is two cubed minus one. If in doubt, add by hand for a small n and check.`,
          board: [
            { type: 'write', text: r`$S_n$: $\ q^{n-1}$ ✗ $\qquad q^n$ ✓`, color: RED },
            { type: 'write', text: r`$1 + 2 + 4 = 7 = 2^3 - 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. The first term is five and the common ratio is two. What is the sixth term?`,
          board: [{ type: 'write', text: r`$b_1 = 5$, $\ q = 2$: $\ b_6 = \ ?$`, color: RED }],
          check: {
            question: r`If $b_1 = 5$, $q = 2$, then $b_6 = \ ?$`,
            choices: ['$320$', '$160$', '$60$', '$80$'],
            answerIndex: 1,
            explanation: r`$b_6 = 5 \cdot 2^{6-1} = 5 \cdot 32 = 160$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A geometric sequence: $b_{n+1} = b_n \cdot q$, $b_1 \ne 0$, $q \ne 0$.
\item The $n$-th term: $b_n = b_1 q^{n-1}$; $\ \frac{b_m}{b_k} = q^{m-k}$.
\item The sum: $S_n = \frac{b_1(q^n - 1)}{q - 1}$, $q \ne 1$ (proof: $qS_n - S_n$).
\item The characteristic property: $b_n^2 = b_{n-1}b_{n+1}$.
\item With an even power, check both signs of the common ratio.
\end{itemize}
\textbf{Next:} the infinite geometric series $S = \frac{b_1}{1 - q}$ ($|q| < 1$), compound interest $S = S_0(1 + p)^n$.`,
      steps: [
        {
          say: r`Let's sum up. In a geometric sequence, each term is the previous one multiplied by q. The n-th term is b one times q to the power n minus one. We proved the sum formula with the "q S minus S" trick. Don't forget: with an even power, check both signs of the common ratio.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`b_n = b_1 q^{n-1},\qquad S_n = \frac{b_1(q^n - 1)}{q - 1}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$b_n^2 = b_{n-1}b_{n+1}$, $\ q^2 = 9 \Rightarrow q = \pm 3$` },
          ],
        },
        {
          say: r`The geometric sequence is the mathematics behind compound interest on deposits and loans: every year the amount is multiplied by the same number. Next lesson we'll look at infinite geometric series with a ratio less than one in absolute value: it turns out that adding infinitely many terms can give a finite number! Good luck!`,
          board: [
            { type: 'write', text: r`Next: $|q| < 1$: $\ S = \frac{b_1}{1 - q}$` },
            { type: 'write', text: r`Compound interest: $S = S_0(1 + p)^n$`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
