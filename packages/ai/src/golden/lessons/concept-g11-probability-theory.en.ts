import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 11. Concept lesson: operations on events, the addition and multiplication rules — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s4',
  conceptId: 'g11-probability-theory',
  locale: 'en',
  grade: 11,
  plan: {
    title: 'Operations on Events: Complement, Addition and Multiplication',
    objectives: [
      'Explain the complement of an event, the sum and the product of events',
      'Prove the formulas P(Ā) = 1 − P(A) and P(A + B) = P(A) + P(B) − P(AB)',
      'Use P(AB) = P(A) · P(B) for independent events',
      'Solve "at least one" problems through the complementary event',
      'Multiply probabilities correctly when drawing without replacement',
    ],
    prerequisites: [
      'The classical definition of probability',
      'Combinatorics: the multiplication principle',
      'Operations with fractions',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the classical definition',
        goal: 'Review P(A) = m/n and equally likely outcomes',
        keyPoints: [
          'P(A) = m/n, 0 ≤ P(A) ≤ 1',
          'A die: P(even) = 3/6',
          'Two coins: HH, HT, TH, TT',
        ],
        exampleIdeas: ['P(both coins show heads) = 1/4'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "De Méré's bet",
        goal: 'Show that when outcomes are hard to count, we need rules',
        keyPoints: ['A die 4 times: at least one 6 — is the bet favorable?', '6⁴ = 1296 outcomes'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Looking at events in a picture',
        goal: 'See the sum, the product and the complement of events on a Venn diagram',
        keyPoints: [
          'A = {2, 4, 6}, B = {4, 5, 6}',
          'A + B = {2, 4, 5, 6}: 4/6, but 3/6 + 3/6 = 1',
          '{4, 6} are counted twice',
          'Ā = {1, 3, 5}',
        ],
        exampleIdeas: ['P("not 6") = 5/6'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The addition and multiplication rules',
        goal: 'Definitions; proving the three formulas by counting outcomes',
        keyPoints: [
          'P(Ā) = 1 − P(A)',
          'P(A + B) = P(A) + P(B) − P(AB)',
          'Mutually exclusive: P(A + B) = P(A) + P(B)',
          'Independent: P(AB) = P(A) · P(B) — a 6 × 6 table',
        ],
        exampleIdeas: ['Even on the 1st die, 6 on the 2nd: 1/12'],
      },
      {
        id: 'method',
        kind: 'method',
        title: '"At least one" and choosing a method',
        goal: 'P(at least one) = 1 − q₁q₂…qₙ; which rule to choose',
        keyPoints: [
          'Name the events',
          'Mutually exclusive? Independent?',
          '"At least one" → the complement',
          'De Méré: 1 − (5/6)⁴ ≈ 0.518',
        ],
        exampleIdeas: ['0.8 and 0.7 → 0.94'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Complement → addition → "exactly one" → de Méré → drawing without replacement',
        keyPoints: [
          '100 tickets, 5 winning',
          'Even or greater than 3',
          'Ali 0.9, Vali 0.8: exactly one',
          '4 rolls',
          '5 red, 3 blue: at least one blue',
        ],
        exampleIdeas: ['0.95', '2/3', '0.26', '671/1296', '9/14'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Adding events that can occur together, "at least one" by addition, not reducing the denominator without replacement',
        keyPoints: [
          '3/6 + 3/6 = 1 ✗',
          '4 · 1/6 = 2/3 ✗ (7 times — 7/6 > 1!)',
          '5/8 · 5/8 ✗ → 5/8 · 4/7',
        ],
        exampleIdeas: ['2 rolls: at least one 6 — 11/36'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the rules together',
        keyPoints: [
          'P(Ā) = 1 − P(A).',
          'P(A + B) = P(A) + P(B) − P(AB).',
          'Independent: P(AB) = P(A)P(B); "at least one" = 1 − "none".',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`If $m$ of the $n$ equally likely outcomes of an experiment are favorable to an event $A$, then $P(A) = \frac{m}{n}$. Always $0 \le P(A) \le 1$: the probability of an impossible event is $0$, and of a certain event, $1$.

For example, for a die roll, "an even number comes up": $m = 3$ ($2, 4, 6$), $n = 6$, $P = \frac{1}{2}$. When two coins are tossed, the outcomes are HH, HT, TH, TT ($n = 4$).`,
      steps: [
        {
          say: r`Hello! Today we'll study the basic rules for computing probabilities. First, let's recall the classical definition: if m of the n equally likely outcomes are favorable to an event, its probability is m divided by n. An even number on a die: two, four, six — three out of six, one half. A probability is always between zero and one.`,
          board: [
            { type: 'write', text: 'The classical definition', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}, \qquad 0 \le P(A) \le 1` },
            { type: 'box', color: BLUE },
            { type: 'write', text: r`A die, "even": $\frac{3}{6} = \frac{1}{2}$` },
          ],
        },
        {
          say: r`If we toss two coins, there are four outcomes: heads-heads, heads-tails, tails-heads, tails-tails. Careful: heads-tails and tails-heads are different outcomes, because the coins are different. Otherwise the outcomes would no longer be equally likely.`,
          board: [
            { type: 'write', text: r`Two coins: HH, HT, TH, TT → $n = 4$` },
            { type: 'write', text: 'HT ≠ TH — the coins are different!', color: RED },
          ],
        },
        {
          say: r`Let's check. When two coins are tossed, what is the probability that both show heads?`,
          board: [{ type: 'write', text: r`$P(\text{HH}) = \ ?$`, color: RED }],
          check: {
            question: r`The probability that both coins show heads when two coins are tossed:`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{1}{3}$`, r`$\frac{1}{4}$`, r`$\frac{2}{3}$`],
            answerIndex: 2,
            explanation: r`Of the four equally likely outcomes, one works — HH: $P = \frac{1}{4}$. ($\frac{1}{3}$ is a mistake: HT and TH were counted as one outcome.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
In the 17th century, the French nobleman de Méré made this bet: a die is rolled $4$ times; if a $6$ comes up at least once, he wins. Is this bet favorable to him, that is, is the probability of winning greater than $\frac{1}{2}$?
\end{example}
The number of outcomes is $6^4 = 1296$ — listing them one by one would take too long. "At least once" means one, two, three or four times: lots of cases. We need general rules for working with events.`,
      steps: [
        {
          say: r`Now a historical problem. In the seventeenth century, the French nobleman de Méré made this bet: a die is rolled four times, and if a six comes up at least once, he wins. Is this bet favorable? That is, is the probability of winning greater than one half?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "De Méré's bet", color: BLUE },
            { type: 'write', text: r`A die $4$ times: at least one "$6$"`, color: BLUE },
            { type: 'write', text: r`$P > \frac{1}{2}$ ?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Counting directly is hard: there are six to the fourth power outcomes — one thousand two hundred ninety-six. At least once means one, two, three or four times — lots of cases. We need rules for combining events and computing their probabilities. Today we'll find them, and at the end we'll answer de Méré's question.`,
          board: [
            { type: 'write', text: r`$n = 6^4 = 1296$ — listing takes long`, color: GRAY },
            {
              type: 'write',
              text: r`"At least one" = $1$, $2$, $3$ or $4$ times`,
              color: GRAY,
            },
            { type: 'write', text: 'We need rules for computing with events', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`A die is rolled. $A$ — "an even number comes up" $= \{2, 4, 6\}$, $B$ — "a number greater than $3$ comes up" $= \{4, 5, 6\}$.
\begin{itemize}
\item "$A$ or $B$" $= \{2, 4, 5, 6\}$: $P = \frac{4}{6}$. But $P(A) + P(B) = \frac{3}{6} + \frac{3}{6} = 1$ — too much! $4$ and $6$ are counted twice.
\item "$A$ and $B$" $= \{4, 6\}$: $P = \frac{2}{6}$. The correct count: $\frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6}$.
\item "not $A$" $= \{1, 3, 5\}$: $P = \frac{3}{6} = 1 - P(A)$.
\end{itemize}`,
      steps: [
        {
          say: r`Let's draw the die on a diagram. The rectangle is all the outcomes, from one to six. The left circle is event A, an even number: two, four, six. The right circle is event B, a number greater than three: four, five, six. Four and six are in both circles — they're in the overlap. One and three aren't in either circle.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -5],
                [7, -5],
                [7, 3],
                [-7, 3],
              ],
            },
            { type: 'circle', center: [-1.5, -1], r: 3 },
            { type: 'circle', center: [1.5, -1], r: 3 },
            { type: 'point', at: [-4.5, 2.2], label: 'A' },
            { type: 'point', at: [4.5, 2.2], label: 'B' },
            { type: 'point', at: [-3, -1], label: '2' },
            { type: 'point', at: [0, -0.2], label: '4' },
            { type: 'point', at: [0, -1.8], label: '6' },
            { type: 'point', at: [3, -1], label: '5' },
            { type: 'point', at: [-6, -4], label: '1' },
            { type: 'point', at: [6, -4], label: '3' },
            { type: 'write', text: r`$A$ — even, $\ B$ — "$> 3$"`, color: BLUE },
          ],
        },
        {
          say: r`Now the event "A or B" — the union of the two circles: two, four, five, six — four out of six. If we just add the probabilities: three sixths plus three sixths gives one — that's wrong! The reason is visible in the picture: four and six are counted twice. If we subtract the probability of the overlap once — two sixths — we get the correct answer. And "not A" is everything outside the circle: one, three, five — one minus P of A.`,
          board: [
            { type: 'write', text: r`"$A$ or $B$": $\{2, 4, 5, 6\}$, $\ P = \frac{4}{6}$` },
            {
              type: 'write',
              text: r`$\frac{3}{6} + \frac{3}{6} = 1$ ✗ — $\{4, 6\}$ twice`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6}$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: r`"not $A$": $\{1, 3, 5\}$, $\ P = 1 - \frac{3}{6}$` },
          ],
        },
        {
          say: r`Now on your own. What is the probability of the event "a six does not come up" when a die is rolled? Think in terms of the complementary event.`,
          board: [{ type: 'write', text: r`$P$("not $6$") $= \ ?$`, color: RED }],
          check: {
            question: r`The probability that a $6$ does not come up when a die is rolled:`,
            choices: [r`$\frac{1}{6}$`, r`$\frac{5}{6}$`, r`$\frac{1}{5}$`, '$1$'],
            answerIndex: 1,
            explanation: r`$P(\bar{A}) = 1 - P(A) = 1 - \frac{1}{6} = \frac{5}{6}$ — the outcomes $1, 2, 3, 4, 5$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
\begin{itemize}
\item $\bar{A}$ is the \textbf{complement} of $A$ (the complementary event): "$A$ did not happen".
\item $A + B$ is the \textbf{sum} of events: "$A$ or $B$ happened (or both)".
\item $AB$ is the \textbf{product} of events: "both $A$ and $B$ happened".
\item $A$ and $B$ are \textbf{mutually exclusive} if $AB$ is an impossible event.
\item $A$ and $B$ are \textbf{independent} if one happening does not affect the probability of the other; then $P(AB) = P(A) \cdot P(B)$.
\end{itemize}
\end{definition}
\begin{theorem}
\[ P(\bar{A}) = 1 - P(A), \qquad P(A + B) = P(A) + P(B) - P(AB). \]
For mutually exclusive events, $P(A + B) = P(A) + P(B)$.
\end{theorem}
\begin{proof}
If $m$ outcomes are favorable to $A$, then the other $n - m$ are favorable to $\bar{A}$: $P(\bar{A}) = \frac{n - m}{n} = 1 - \frac{m}{n}$. Let's count the outcomes favorable to $A + B$: in the sum $m_A + m_B$, the outcomes favorable to $AB$ ($m_{AB}$ of them) are counted twice, so $m_{A+B} = m_A + m_B - m_{AB}$; divide by $n$.
\end{proof}
\textbf{Multiplication (independent experiments).} Two dice are rolled: $6 \cdot 6 = 36$ outcomes. The events "even on the first" ($3$ values) and "$6$ on the second" ($1$ value) together have $3 \cdot 1 = 3$ favorable outcomes: $P = \frac{3}{36} = \frac{3}{6} \cdot \frac{1}{6} = \frac{1}{12}$.`,
      steps: [
        {
          say: r`Now the precise definitions. The complement of A is A with a bar on top: "A did not happen". The sum A plus B is "A or B" — both can happen too. The product A B is "both A and B". If A and B can't happen together, they're mutually exclusive. If one doesn't affect the other, they're independent.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\bar{A}$ — "not $A$"`, color: BLUE },
            {
              type: 'write',
              text: r`$A + B$ — "$A$ or $B$"; $\ AB$ — "$A$ and $B$"`,
              color: BLUE,
            },
            { type: 'write', text: r`Mutually exclusive: $AB$ is impossible` },
            { type: 'write', text: 'Independent: one does not affect the other' },
          ],
        },
        {
          say: r`The theorems. The probability of the complement is one minus P of A: if m outcomes are favorable to A, then the remaining n minus m are favorable to "not A". The probability of a sum is the sum of the probabilities minus the probability of the product, because the outcomes in the overlap are counted twice. If the events are mutually exclusive, the overlap is empty — we just add.`,
          board: [
            { type: 'formula', latex: r`P(\bar{A}) = 1 - P(A)` },
            { type: 'formula', latex: r`P(A + B) = P(A) + P(B) - P(AB)` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`Proof: $m_{A+B} = m_A + m_B - m_{AB}$, $\ m_{\bar{A}} = n - m$`,
            },
          ],
        },
        {
          say: r`The multiplication rule. We roll two dice: thirty-six outcomes — thirty-six cells of a table. Let the first die show an even number and the second a six. The favorable cells: in the sixth row, in the even columns — three of them. The probability is three thirty-sixths. Look: that's three sixths times one sixth! The dice don't affect each other — the probabilities of independent events multiply.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-6, -6], to: [-6, 6], color: GRAY },
            { type: 'line', from: [-4, -6], to: [-4, 6], color: GRAY },
            { type: 'line', from: [-2, -6], to: [-2, 6], color: GRAY },
            { type: 'line', from: [0, -6], to: [0, 6], color: GRAY },
            { type: 'line', from: [2, -6], to: [2, 6], color: GRAY },
            { type: 'line', from: [4, -6], to: [4, 6], color: GRAY },
            { type: 'line', from: [6, -6], to: [6, 6], color: GRAY },
            { type: 'line', from: [-6, -6], to: [6, -6], color: GRAY },
            { type: 'line', from: [-6, -4], to: [6, -4], color: GRAY },
            { type: 'line', from: [-6, -2], to: [6, -2], color: GRAY },
            { type: 'line', from: [-6, 0], to: [6, 0], color: GRAY },
            { type: 'line', from: [-6, 2], to: [6, 2], color: GRAY },
            { type: 'line', from: [-6, 4], to: [6, 4], color: GRAY },
            { type: 'line', from: [-6, 6], to: [6, 6], color: GRAY },
            { type: 'point', at: [-5, -6.7], label: '1' },
            { type: 'point', at: [-3, -6.7], label: '2' },
            { type: 'point', at: [-1, -6.7], label: '3' },
            { type: 'point', at: [1, -6.7], label: '4' },
            { type: 'point', at: [3, -6.7], label: '5' },
            { type: 'point', at: [5, -6.7], label: '6' },
            { type: 'point', at: [-6.7, -5], label: '1' },
            { type: 'point', at: [-6.7, -3], label: '2' },
            { type: 'point', at: [-6.7, -1], label: '3' },
            { type: 'point', at: [-6.7, 1], label: '4' },
            { type: 'point', at: [-6.7, 3], label: '5' },
            { type: 'point', at: [-6.7, 5], label: '6' },
            { type: 'point', at: [-3, 5], label: '✓' },
            { type: 'point', at: [1, 5], label: '✓' },
            { type: 'point', at: [5, 5], label: '✓' },
            {
              type: 'formula',
              latex: r`P(AB) = \frac{3 \cdot 1}{6 \cdot 6} = \frac{3}{6} \cdot \frac{1}{6} = P(A) \cdot P(B)`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. The event marked in the table is: an even number on the first die and a six on the second. What is its probability?`,
          board: [
            {
              type: 'write',
              text: r`$P(\text{even on the 1st, } 6 \text{ on the 2nd}) = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`The probability that, when two dice are rolled, the first shows an even number and the second shows $6$:`,
            choices: [r`$\frac{1}{12}$`, r`$\frac{2}{3}$`, r`$\frac{1}{36}$`, r`$\frac{7}{12}$`],
            answerIndex: 0,
            explanation: r`Independent events: $\frac{1}{2} \cdot \frac{1}{6} = \frac{1}{12}$ ($3$ cells out of $36$). ($\frac{2}{3} = \frac{1}{2} + \frac{1}{6}$ adds instead of using "and"; $\frac{7}{12} = \frac{1}{2} + \frac{1}{6} - \frac{1}{12}$ is the probability of "or".)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[choosing a method]
\begin{enumerate}
\item Name the events and express the event you need in terms of them ("and" — product, "or" — sum, "not" — complement).
\item For "and": are the events independent? If so, multiply.
\item For "or": are the events mutually exclusive? If so, add; otherwise subtract $P(AB)$.
\item "At least one" — through the complement: $P = 1 - P(\text{none}) = 1 - q_1q_2 \cdots q_n$, $\ q_i = 1 - p_i$.
\end{enumerate}
\end{rule}
\textbf{De Méré's bet.} The probability of not rolling a $6$ in one roll is $\frac{5}{6}$, and the rolls are independent: the probability of "no $6$ in four rolls" is $\left(\frac{5}{6}\right)^4 = \frac{625}{1296}$. $\ P(\text{at least one } 6) = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 0.518 > \frac{1}{2}$ — the bet is favorable.`,
      steps: [
        {
          say: r`Now the order of steps. First: name the events and express the one you need in terms of them: "and" — product, "or" — sum, "not" — complement. Second: if it's "and", check whether the events are independent. Third: if it's "or", can they happen together? Fourth — the most powerful technique: whenever you see the words "at least one", compute the complement, "none".`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '"and" → product (independent: P·P)', color: BLUE },
            { type: 'write', text: '"or" → sum (− P(AB))', color: BLUE },
            { type: 'write', text: '"at least one" → 1 − "none"', color: RED },
            { type: 'formula', latex: r`P(\text{at least one}) = 1 - q_1 q_2 \cdots q_n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's answer de Méré's question. The probability of not rolling a six in one roll is five sixths. The rolls are independent, so the probability of no six in any of the four rolls is five sixths to the fourth power, six hundred twenty-five out of one thousand two hundred ninety-six. At least one six is one minus that number: about zero point five one eight. More than half — in the long run, de Méré won!`,
          board: [
            {
              type: 'formula',
              latex: r`P(\text{no } 6) = \Big(\frac{5}{6}\Big)^4 = \frac{625}{1296}`,
            },
            {
              type: 'formula',
              latex: r`P(\text{at least one } 6) = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 0.518`,
            },
            { type: 'write', text: r`$0.518 > 0.5$ — the bet is favorable`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you. Two shooters fire at a target independently: the first hits with probability zero point eight, the second with probability zero point seven. What is the probability that at least one bullet hits the target?`,
          board: [
            {
              type: 'write',
              text: r`$p_1 = 0.8$, $\ p_2 = 0.7$: $\ P(\text{at least one}) = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$p_1 = 0.8$, $p_2 = 0.7$ (independent). The probability of at least one hit:`,
            choices: [r`$1.5$`, r`$0.56$`, r`$0.94$`, r`$0.06$`],
            answerIndex: 2,
            explanation: r`$1 - 0.2 \cdot 0.3 = 1 - 0.06 = 0.94$. ($1.5$ comes from adding — a probability is never greater than $1$; $0.56$ is both hitting; $0.06$ is both missing.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
A lottery has $100$ tickets, $5$ of which are winning. One ticket is bought. What is the probability of not winning?
\end{example}
\begin{solution}
$P(\bar{A}) = 1 - \frac{5}{100} = 0.95$.
\end{solution}
\begin{example}
A die is rolled. What is the probability of getting "an even number or a number greater than $3$"?
\end{example}
\begin{solution}
$P(A + B) = \frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6} = \frac{2}{3}$.
\end{solution}
\begin{example}
Ali passes an exam with probability $0.9$, and Vali with probability $0.8$ (independently). What is the probability that exactly one of them passes?
\end{example}
\begin{solution}
"Ali passed, Vali failed" or "Ali failed, Vali passed" — mutually exclusive events: $0.9 \cdot 0.2 + 0.1 \cdot 0.8 = 0.18 + 0.08 = 0.26$.
\end{solution}
\begin{example}
De Méré's bet: a die is rolled $4$ times, at least one $6$.
\end{example}
\begin{solution}
$1 - \left(\frac{5}{6}\right)^4 = \frac{671}{1296} \approx 0.518$.
\end{solution}
\begin{example}[exam level]
A box contains $5$ red and $3$ blue balls. $2$ balls are drawn without replacement. What is the probability that at least one of them is blue?
\end{example}
\begin{solution}
The complementary event is "both red": $\frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$ (after a red ball is drawn, $4$ of the remaining $7$ balls are red). $\ P = 1 - \frac{5}{14} = \frac{9}{14}$.
\end{solution}`,
      steps: [
        {
          say: r`A ladder of examples. The first: out of one hundred tickets, five are winning. Not winning is the complement of winning: one minus five hundredths, zero point nine five. The second is the die from the middle of the lesson: even or greater than three. The events can happen together — four and six belong to both. So we subtract the overlap: four sixths, that is, two thirds.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $P(\bar{A}) = 1 - \frac{5}{100} = 0.95$`, color: BLUE },
            {
              type: 'write',
              text: r`2) $P(A + B) = \frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{2}{3}$`,
              color: BLUE,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third: Ali passes an exam with probability zero point nine, Vali with zero point eight, and they don't depend on each other. Exactly one passing means two cases: Ali passed and Vali failed, or Ali failed and Vali passed. In each case we multiply; the cases can't happen together, so we add.`,
          board: [
            {
              type: 'write',
              text: r`3) $P_{\text{A}} = 0.9$, $\ P_{\text{V}} = 0.8$ — exactly one`,
              color: BLUE,
            },
            { type: 'formula', latex: r`P = 0.9 \cdot 0.2 + 0.1 \cdot 0.8` },
          ],
          check: {
            question: r`The probability that exactly one of them passes the exam:`,
            choices: [r`$0.72$`, r`$0.98$`, r`$0.26$`, r`$1.7$`],
            answerIndex: 2,
            explanation: r`$0.18 + 0.08 = 0.26$. ($0.72$ is both passing, and $0.98 = 1 - 0.1 \cdot 0.2$ is at least one passing.)`,
          },
        },
        {
          say: r`The fourth is de Méré's bet; now we know the answer: one minus five sixths to the fourth power, zero point five one eight. An interesting fact: people who tried to find the probability of "at least one" by adding added one sixth four times and thought they got two thirds — that's a mistake, and we'll look at it shortly.`,
          board: [
            {
              type: 'write',
              text: r`4) $1 - \left(\frac{5}{6}\right)^4 = \frac{671}{1296} \approx 0.518$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`"$4 \cdot \frac{1}{6} = \frac{2}{3}$" — a mistake!`,
              color: RED,
            },
          ],
        },
        {
          say: r`And an exam-level problem. A box has five red and three blue balls. We draw two without replacement. What is the probability that at least one is blue? "At least one" — so the complement: both red. The first is red with probability five eighths. Careful: the ball isn't put back, so for the second draw there are seven balls left, four of them red.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $5$ red, $3$ blue, $2$ without replacement`,
              color: BLUE,
            },
            { type: 'formula', latex: r`P(\text{both red}) = \frac{5}{8} \cdot \frac{4}{7}` },
          ],
          check: {
            question: r`The probability that at least one ball is blue:`,
            choices: [r`$\frac{5}{14}$`, r`$\frac{39}{64}$`, r`$\frac{3}{28}$`, r`$\frac{9}{14}$`],
            answerIndex: 3,
            explanation: r`$\frac{5}{8} \cdot \frac{4}{7} = \frac{5}{14}$, $\ P = 1 - \frac{5}{14} = \frac{9}{14}$. ($\frac{39}{64} = 1 - \left(\frac{5}{8}\right)^2$ is computed as if the ball were put back; $\frac{3}{28} = \frac{3}{8} \cdot \frac{2}{7}$ is both blue.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Simply adding the probabilities of events that can occur together: "$P(\text{even or} > 3) = \frac{3}{6} + \frac{3}{6} = 1$" is \emph{wrong}; you need to subtract $P(AB)$.
\end{remark}
\begin{remark}[mistake 2]
Finding the probability of "at least one" by adding: "$4 \cdot \frac{1}{6} = \frac{2}{3}$" is \emph{wrong}. With $7$ rolls it would give $\frac{7}{6} > 1$! Correct: $1 - \left(\frac{5}{6}\right)^n$.
\end{remark}
\begin{remark}[mistake 3]
Not reducing the denominator when drawing without replacement: "$\frac{5}{8} \cdot \frac{5}{8}$" is \emph{wrong}; after the first ball, $7$ balls remain, $4$ of them red: $\frac{5}{8} \cdot \frac{4}{7}$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is simply adding the probabilities of events that can occur together. "Even or greater than three" would come out as one, a certain event — but if a one comes up, neither happens! The second mistake is finding "at least one" by adding. Four rolls give two thirds, seven rolls give seven sixths — greater than one! That's absurd, so the method is wrong.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{3}{6} + \frac{3}{6} = 1$ ✗ (they can occur together!)`,
              color: RED,
            },
            { type: 'write', text: r`$7 \cdot \frac{1}{6} = \frac{7}{6} > 1$ ✗`, color: RED },
            { type: 'underline', color: RED },
            {
              type: 'write',
              text: r`"At least one" $= 1 - \left(\frac{5}{6}\right)^n$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is not reducing the denominator when drawing without replacement. After the first red ball is drawn, there are seven balls left in the box, four of them red. The second factor is four sevenths, not five eighths. The events are not independent: the first result affects the second.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{5}{8} \cdot \frac{5}{8}$ ✗ $\quad$ $\frac{5}{8} \cdot \frac{4}{7}$ ✓`,
              color: BLUE,
            },
            { type: 'write', text: 'Without replacement — not independent!', color: RED },
          ],
        },
        {
          say: r`Let's check. A die is rolled twice. What is the probability that a six comes up at least once?`,
          board: [
            {
              type: 'write',
              text: r`$2$ rolls: $\ P(\text{at least one } 6) = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`The probability that a $6$ comes up at least once in two rolls of a die:`,
            choices: [r`$\frac{1}{3}$`, r`$\frac{11}{36}$`, r`$\frac{1}{36}$`, r`$\frac{25}{36}$`],
            answerIndex: 1,
            explanation: r`$1 - \left(\frac{5}{6}\right)^2 = 1 - \frac{25}{36} = \frac{11}{36}$. ($\frac{1}{3} = \frac{1}{6} + \frac{1}{6}$ counts the outcome "$66$" twice; $\frac{25}{36}$ is no sixes at all.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $P(\bar{A}) = 1 - P(A)$.
\item $P(A + B) = P(A) + P(B) - P(AB)$; for mutually exclusive events, $P(A + B) = P(A) + P(B)$.
\item Independent events: $P(AB) = P(A) \cdot P(B)$; when drawing without replacement, the second probability changes.
\item "At least one" $= 1 - $ "none" $= 1 - q_1q_2 \cdots q_n$.
\end{itemize}
\textbf{Next topics:} the Bernoulli formula, the law of total probability, random variables.`,
      steps: [
        {
          say: r`Let's sum up. The probability of the complement is one minus P of A. For "or", we add the probabilities and subtract the overlap; if the events are mutually exclusive, we just add. For "and" with independent events, we multiply. "At least one" — always through the complement: one minus "none".`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`P(\bar{A}) = 1 - P(A), \qquad P(A + B) = P(A) + P(B) - P(AB)`,
            },
            { type: 'formula', latex: r`P(AB) = P(A) \cdot P(B) \ \ (\text{independent})` },
            { type: 'box', color: RED },
            { type: 'write', text: '"At least one" = 1 − "none"', color: GREEN },
          ],
        },
        {
          say: r`Probability theory began with questions just like de Méré's — Pascal and Fermat solved them in their letters. Today it's the foundation of insurance, medicine and artificial intelligence. In a problem, first find the words "and", "or", "at least" — they'll tell you which rule to choose. Good luck!`,
          board: [
            { type: 'write', text: 'Next: the Bernoulli formula, total probability' },
            { type: 'write', text: '"and", "or", "at least" — choose the rule', color: GREEN },
          ],
        },
      ],
    },
  ],
};
