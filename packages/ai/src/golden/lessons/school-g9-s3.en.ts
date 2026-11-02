import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** A ball drawn as a circle with a letter inside (R — red, B — blue). */
const ball = (x: number, y: number, label: string) => [
  { type: 'circle' as const, center: [x, y] as [number, number], r: 0.6 },
  { type: 'point' as const, at: [x, y] as [number, number], label },
];

/** Grade 9. Basic combinatorics and probability (classical, conditional) — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s3',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'Probability and combinatorics',
    objectives: [
      'Explain the product and sum rules using a tree diagram',
      r`Tell apart arrangements $n!$, permutations $^nP_k$ and combinations $^nC_k$`,
      'Calculate classical probability as the ratio of favourable outcomes to all outcomes',
      'Use complementary events and conditional probability',
      'Solve “without replacement” problems in two ways',
    ],
    prerequisites: ['Fractions and simplifying them', 'Percentages', 'Products of natural numbers'],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: a coin and a dice',
        goal: 'Refresh the ideas of a random experiment, an outcome and a fraction of the whole',
        keyPoints: ['Coin: 2 outcomes', 'Dice: 6 outcomes', 'Fraction = part / whole'],
        exampleIdeas: ['rolling an even number: 3/6'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'A PIN code: how many options are there, and what is the probability of guessing it',
        keyPoints: ['Counting the options', 'Calculating the probability'],
        exampleIdeas: ['10 000 codes, 1/10 000'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Tree diagrams',
        goal: 'Notice that when choices are made one after another, the numbers of options multiply',
        keyPoints: ['3 shirts × 2 pairs of trousers = 6', 'Lining up A, B, C: 6 ways'],
        exampleIdeas: ['3 · 2 = 6', '3 · 2 · 1 = 6'],
      },
      {
        id: 'counting',
        kind: 'define',
        title: 'Counting rules and formulas',
        goal: 'Product/sum rule, $n!$, $^nP_k$, $^nC_k$ and how they are connected',
        keyPoints: [
          'The product rule and the sum rule',
          '$n!$ arrangements',
          r`$^nP_k = \frac{n!}{(n-k)!}$ — order matters`,
          r`$^nC_k = \frac{{}^nP_k}{k!}$ — order does not matter`,
        ],
        exampleIdeas: ['5! = 120', '⁶C₂ = 15'],
      },
      {
        id: 'probability',
        kind: 'define',
        title: 'Probability',
        goal: 'Classical definition, properties, complementary event, conditional probability',
        keyPoints: [
          r`$P(A) = \frac{m}{n}$`,
          r`$0 \le P(A) \le 1$`,
          r`$P(\bar A) = 1 - P(A)$`,
          r`$P(A \mid B) = \frac{n(A \cap B)}{n(B)}$`,
        ],
        exampleIdeas: ['PIN code: 1/10 000'],
      },
      {
        id: 'ex-counting',
        kind: 'example',
        title: 'Examples: counting',
        goal: 'Does order matter or not — choosing the right formula',
        keyPoints: ['Handshakes', 'Medals', 'Making numbers from digits'],
        exampleIdeas: ['¹⁰C₂ = 45', '⁸P₃ = 336', '0,1,2,3,4 → 48 three-digit numbers'],
      },
      {
        id: 'ex-probability',
        kind: 'example',
        title: 'Examples: probability',
        goal: 'Two dice, choosing without replacement, conditional probability, “at least one”',
        keyPoints: [
          'Two dice',
          'Balls in a bag',
          'Conditional probability from a table',
          'Complementary event',
        ],
        exampleIdeas: [
          'sum 7: 1/6',
          '5 red, 3 blue → 5/14',
          '12/18 = 2/3',
          '1 − 25/36 = 11/36',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Fix mistakes with double counting, the digit zero and choosing without replacement',
        keyPoints: [
          'Using $P$ when order does not matter',
          '0 cannot be the first digit',
          'Not reducing the denominator when choosing without replacement',
          'The wrong denominator in conditional probability',
        ],
        exampleIdeas: ['45, not 90', 'not 5/8 · 5/8'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the key ideas together',
        keyPoints: [
          r`For choices made one after another, multiply the numbers of options; if order matters use $^nP_k = \frac{n!}{(n-k)!}$, if not use $^nC_k = \frac{n!}{k!(n-k)!}$.`,
          r`Classical probability $P(A) = \frac{m}{n}$ is the number of favourable outcomes divided by the number of all equally likely outcomes; it is between $0$ and $1$.`,
          r`For “at least one” problems use $P(A) = 1 - P(\bar A)$; for conditional probability count only inside group $B$: $P(A \mid B) = \frac{n(A \cap B)}{n(B)}$.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`An experiment whose result cannot be predicted exactly in advance is called a \textbf{random experiment}. Tossing a coin has $2$ outcomes (heads or tails); rolling a dice has $6$: $1, 2, 3, 4, 5, 6$.
\begin{example}
For an even number on a dice, $3$ outcomes are favourable ($2, 4, 6$) out of $6$ in total. The fraction of favourable outcomes is $\frac{3}{6} = \frac{1}{2}$.
\end{example}
This fraction is called the \emph{probability} of the event. To calculate it, we first need to learn to \emph{count} outcomes correctly — and that is what combinatorics teaches us.`,
      steps: [
        {
          say: r`Hello! Today we're meeting one of the most exciting parts of maths — the mathematics of chance. If we toss a coin, there are two possible outcomes. What about rolling a dice? Six outcomes: from 1 to 6.`,
          board: [
            { type: 'write', text: 'Random experiment', color: BLUE },
            { type: 'write', text: 'Coin: heads, tails — 2 outcomes' },
            { type: 'write', text: r`Dice: $1, 2, 3, 4, 5, 6$ — 6 outcomes` },
          ],
        },
        {
          say: r`Which outcomes give an even number on the dice? 2, 4 and 6 — three of them. There are six altogether. So half of the outcomes suit us. Later we'll call this fraction the probability.`,
          board: [
            { type: 'write', text: r`Even: $2, 4, 6$ → $\frac{3}{6} = \frac{1}{2}$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you work it out. How many outcomes give a number greater than 4 on the dice, and what fraction of all the outcomes is that?`,
          board: [],
          check: {
            question: 'What fraction of the outcomes give a number greater than 4 on a dice?',
            choices: [r`$\frac{1}{3}$`, r`$\frac{1}{2}$`, r`$\frac{2}{3}$`, r`$\frac{1}{6}$`],
            answerIndex: 0,
            explanation: r`The favourable outcomes are $5$ and $6$ — two out of six: $\frac{2}{6} = \frac{1}{3}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A bank card PIN code has $4$ digits (digits may repeat). How many different PIN codes are there? What is the probability that a stranger guesses the code in one attempt?
\end{example}
Writing out every code would take far too long. We need \emph{counting rules} and a \emph{probability formula}.`,
      steps: [
        {
          say: r`A real-life question. Your bank card PIN has four digits, and digits can repeat. How many different codes are there? If someone types in one code at random, what's the probability that it's right?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'PIN code: _ _ _ _', color: BLUE },
            { type: 'write', text: 'How many options? Probability of a guess?' },
          ],
        },
        {
          say: r`Writing them all out would take hours. Today we'll learn two things: how to count options quickly — that's combinatorics, and how to measure chance with a number — that's probability.`,
          board: [
            { type: 'write', text: 'Counting → combinatorics', color: RED },
            { type: 'write', text: 'Chance → probability', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\begin{example}
There are $3$ shirts ($S_1, S_2, S_3$) and $2$ pairs of trousers ($T_1, T_2$). How many different outfits can be made?
\end{example}
\begin{solution}
Draw a tree: $2$ branches come out of each shirt. Altogether there are $3\cdot 2 = 6$ branch ends — $6$ outfits.
\end{solution}
\begin{example}
In how many ways can three people $A$, $B$, $C$ stand in a line?
\end{example}
\begin{solution}
The first place can go to any of the $3$ people, the second to one of the remaining $2$, the third to the last $1$: $3\cdot 2\cdot 1 = 6$. They are: $ABC$, $ACB$, $BAC$, $BCA$, $CAB$, $CBA$.
\end{solution}`,
      steps: [
        {
          say: r`Let's start with a small example. There are three shirts and two pairs of trousers. How many outfits can we make? I'll draw a tree: first we choose a shirt — three branches.`,
          board: [
            { type: 'newPage' },
            { type: 'point', at: [-6, 0], label: 'start' },
            { type: 'line', from: [-6, 0], to: [-2, 4] },
            { type: 'line', from: [-6, 0], to: [-2, 0] },
            { type: 'line', from: [-6, 0], to: [-2, -4] },
            { type: 'point', at: [-2, 4], label: 'S1' },
            { type: 'point', at: [-2, 0], label: 'S2' },
            { type: 'point', at: [-2, -4], label: 'S3' },
          ],
        },
        {
          say: r`Now two branches come out of each shirt — the choice of trousers. Count the ends of the branches: 2 for each shirt, so 3 times 2 — six outfits. When choices are made one after another, the numbers of options multiply!`,
          board: [
            { type: 'line', from: [-2, 4], to: [3, 5], color: BLUE },
            { type: 'line', from: [-2, 4], to: [3, 3], color: BLUE },
            { type: 'line', from: [-2, 0], to: [3, 1], color: BLUE },
            { type: 'line', from: [-2, 0], to: [3, -1], color: BLUE },
            { type: 'line', from: [-2, -4], to: [3, -3], color: BLUE },
            { type: 'line', from: [-2, -4], to: [3, -5], color: BLUE },
            { type: 'write', text: r`$3 \cdot 2 = 6$ outfits`, color: GREEN },
          ],
        },
        {
          say: r`Another experiment: let's line up three people, A, B and C. For the first place we pick one of three, for the second one of the remaining two, and the last place gets the one who's left. How many ways is that?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$ABC,\ ACB,\ BAC,\ BCA,\ CAB,\ CBA$` },
            { type: 'write', text: r`$3 \cdot 2 \cdot 1 = ?$`, color: BLUE },
          ],
          check: {
            question: 'In how many ways can four people ($A, B, C, D$) stand in a line?',
            choices: ['$24$', '$16$', '$12$', '$4$'],
            answerIndex: 0,
            explanation: r`$4 \cdot 3 \cdot 2 \cdot 1 = 24$: for each next place there is one candidate fewer.`,
          },
        },
      ],
    },
    /* 4. counting */
    {
      materialLatex: r`\begin{rule}[the product rule]
If a first choice can be made in $m$ ways and after it a second choice in $n$ ways, then both choices together can be made in $m\cdot n$ ways.
\end{rule}
\begin{rule}[the sum rule]
For options that exclude each other: if there are $m$ of the first kind and $n$ of the second kind, there are $m + n$ in total.
\end{rule}
\begin{definition}
$n! = 1\cdot 2\cdot 3 \cdots n$ ("$n$ factorial"), $0! = 1$.
\begin{itemize}
\item \textbf{Arrangements}: the number of ways to put $n$ objects in a row is $n!$.
\item \textbf{Permutations} (order matters): choosing and arranging $k$ out of $n$ gives $^nP_k = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}$.
\item \textbf{Combinations} (order does not matter): choosing $k$ out of $n$ gives $^nC_k = \binom{n}{k} = \frac{n!}{k!\,(n-k)!}$.
\end{itemize}
\end{definition}
\begin{proof}[the formula for $^nC_k$]
Each group of $k$ objects can be put in order in $k!$ ways. So the number of ordered choices is $^nP_k = {}^nC_k\cdot k!$, hence $^nC_k = \frac{{}^nP_k}{k!}$.
\end{proof}
PIN code: $10$ digits for each place, $10\cdot 10\cdot 10\cdot 10 = 10\,000$ codes.`,
      steps: [
        {
          say: r`Now let's state the rules precisely. The product rule: if choices are made one after another, the numbers of options multiply. The sum rule: if the options are "either this or that", they add. PIN code: 10 digits for each place — 10 thousand codes in all.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`"and then" → $m \cdot n$;   "or" → $m + n$`, color: BLUE },
            {
              type: 'write',
              text: r`PIN: $10 \cdot 10 \cdot 10 \cdot 10 = 10\,000$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The number of ways to put $n$ things in a row is $n$ factorial: the product of the numbers from 1 to $n$. For example, 5 books can be arranged on a shelf in $5! = 120$ ways. If we choose only $k$ of the $n$ and arrange them — so order matters — that's a permutation.`,
          board: [
            { type: 'formula', latex: r`n! \text{ arrangements}, \quad 5! = 120` },
            { type: 'formula', latex: r`{}^nP_k = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}` },
          ],
        },
        {
          say: r`And if order doesn't matter? For example, choosing two monitors: "Ali and Vali" and "Vali and Ali" are the same pair. Each group was counted $k!$ times among the permutations, so we divide by $k!$.`,
          board: [
            { type: 'formula', latex: r`{}^nC_k = \frac{{}^nP_k}{k!} = \frac{n!}{k!\,(n-k)!}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. We need to choose 2 monitors from 6 pupils. Does order matter here? No — both of them are simply monitors. Which formula, and what's the answer?`,
          board: [{ type: 'write', text: r`$^6C_2 = \frac{6 \cdot 5}{2!} = ?$`, color: BLUE }],
          check: {
            question: 'In how many ways can 2 monitors be chosen from 6 pupils?',
            choices: ['$15$', '$30$', '$12$', '$36$'],
            answerIndex: 0,
            explanation: r`Order does not matter: $^6C_2 = \frac{6\cdot 5}{2} = 15$. $30$ is $^6P_2$, which counts every pair twice.`,
          },
        },
      ],
    },
    /* 5. probability */
    {
      materialLatex: r`\begin{definition}
Suppose an experiment has $n$ outcomes in total and they are all equally likely. If $m$ outcomes are favourable to event $A$, then the \textbf{probability} of $A$ is
\[ P(A) = \frac{m}{n}. \]
\end{definition}
\begin{property}
$0 \le P(A) \le 1$; a certain event has probability $1$, an impossible event $0$. The \textbf{complementary event} $\bar A$ ("$A$ does not happen"): $P(\bar A) = 1 - P(A)$.
\end{property}
\begin{definition}
The \textbf{conditional probability} $P(A \mid B)$ is the probability of $A$ given that $B$ has happened. With equally likely outcomes we count only inside group $B$:
\[ P(A \mid B) = \frac{n(A \cap B)}{n(B)}. \]
\end{definition}
PIN code: $P = \frac{1}{10\,000} = 0.0001$. The probability that the code is not guessed is $1 - 0.0001 = 0.9999$.`,
      steps: [
        {
          say: r`Now the definition of probability. There are $n$ outcomes in total, all equally likely, and $m$ of them are favourable. Then the probability of the event is $m$ divided by $n$. The probability of guessing a PIN in one attempt is one in ten thousand.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`P(A) = \frac{m}{n} = \frac{\text{favourable}}{\text{all}}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`PIN: $P = \frac{1}{10\,000} = 0.0001$`, color: GREEN },
          ],
        },
        {
          say: r`A probability is always between 0 and 1. The complementary event — "$A$ doesn't happen" — has probability 1 minus $P(A)$. Conditional probability is what we calculate when we're given extra information: we count only inside group $B$.`,
          board: [
            { type: 'write', text: r`$0 \le P(A) \le 1$` },
            { type: 'formula', latex: r`P(\bar A) = 1 - P(A)` },
            { type: 'formula', latex: r`P(A \mid B) = \frac{n(A \cap B)}{n(B)}` },
          ],
        },
        {
          say: r`Let's check straight away. A dice is rolled and we know the number is even. What's the probability that it's 4? Now there aren't 6 outcomes any more — count only among the even ones.`,
          board: [{ type: 'write', text: r`$B$: even $= \{2, 4, 6\}$`, color: BLUE }],
          check: {
            question: 'A dice shows an even number. What is the probability that it is 4?',
            choices: [r`$\frac{1}{3}$`, r`$\frac{1}{6}$`, r`$\frac{1}{2}$`, r`$\frac{2}{3}$`],
            answerIndex: 0,
            explanation: r`Given the condition, the outcomes are only $2, 4, 6$; one is favourable: $P = \frac{1}{3}$.`,
          },
        },
      ],
    },
    /* 6. ex-counting */
    {
      materialLatex: r`\begin{example}
$10$ people each shook hands with each other once. How many handshakes were there altogether?
\end{example}
\begin{solution}
Each handshake is a pair of $2$ people, and order does not matter: $^{10}C_2 = \frac{10\cdot 9}{2} = 45$.
\end{solution}
\begin{example}
In how many ways can gold, silver and bronze medals be awarded among $8$ athletes?
\end{example}
\begin{solution}
Order matters (gold $\ne$ silver): $^8P_3 = 8\cdot 7\cdot 6 = 336$.
\end{solution}
\begin{example}[exam level]
How many three-digit numbers with no repeated digits can be made from the digits $0, 1, 2, 3, 4$?
\end{example}
\begin{solution}
The first digit cannot be $0$: $4$ ways. The second is one of the remaining $4$ digits (now $0$ is allowed), the third one of the remaining $3$: $4\cdot 4\cdot 3 = 48$.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples. The first: 10 people each shook hands with each other once. Each handshake is a pair of people — "Ali with Vali" and "Vali with Ali" are the same. Order doesn't matter, so it's a combination.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Handshakes: order does not matter', color: BLUE },
            { type: 'write', text: r`$^{10}C_2 = \frac{10 \cdot 9}{2} = 45$`, color: GREEN },
          ],
        },
        {
          say: r`The second: gold, silver and bronze among 8 athletes. Here order matters — winning gold is different from winning silver. So it's a permutation: 8 times 7 times 6.`,
          board: [
            { type: 'write', text: '2) Medals: order matters', color: BLUE },
            { type: 'write', text: r`$^8P_3 = 8 \cdot 7 \cdot 6 = 336$`, color: GREEN },
          ],
        },
        {
          say: r`An exam problem: three-digit numbers with no repeated digits from 0, 1, 2, 3, 4. The trap is zero! It can't be the first digit, so only 4 digits can go first. In the next place, though, zero is allowed.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) _ _ _ : first digit $\ne 0$`, color: BLUE },
            { type: 'write', text: r`$4 \cdot 4 \cdot 3 = 48$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: 'In how many ways can a committee of 3 be chosen from 7 pupils?',
            choices: ['$35$', '$210$', '$21$', '$343$'],
            answerIndex: 0,
            explanation: r`Order does not matter in a committee: $^7C_3 = \frac{7\cdot 6\cdot 5}{3\cdot 2\cdot 1} = 35$. $210 = {}^7P_3$ counts each committee $3! = 6$ times.`,
          },
        },
      ],
    },
    /* 7. ex-probability */
    {
      materialLatex: r`\begin{example}
Two dice are rolled. What is the probability that the total is $7$?
\end{example}
\begin{solution}
All outcomes: $6\cdot 6 = 36$. Favourable: $(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$ — $6$ of them. $P = \frac{6}{36} = \frac{1}{6}$.
\end{solution}
\begin{example}
A bag contains $5$ red and $3$ blue balls. $2$ balls are taken out without replacement. What is the probability that both are red?
\end{example}
\begin{solution}
Method 1: $P = \frac{5}{8}\cdot\frac{4}{7} = \frac{20}{56} = \frac{5}{14}$ (for the second ball there are $7$ balls left, $4$ of them red). Method 2: $P = \frac{{}^5C_2}{{}^8C_2} = \frac{10}{28} = \frac{5}{14}$.
\end{solution}
\begin{example}
Of the $30$ pupils in a class, $18$ go to a sports club, and $12$ of those are girls. A pupil is chosen at random from the sports club members. What is the probability that it is a girl?
\end{example}
\begin{solution}
Conditional probability: we count only among the sports club members: $P = \frac{12}{18} = \frac{2}{3}$.
\end{solution}
\begin{example}[exam level]
A dice is rolled $2$ times. What is the probability of getting at least one $6$?
\end{example}
\begin{solution}
Complementary event: no $6$ at all — $5\cdot 5 = 25$ outcomes. $P = 1 - \frac{25}{36} = \frac{11}{36}$.
\end{solution}`,
      steps: [
        {
          say: r`Probability examples. Two dice are rolled — there are 6 times 6, that's 36 pairs of outcomes. Let's write out the pairs that add up to 7: there are six. So the probability is one sixth.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Two dice, total 7', color: BLUE },
            { type: 'write', text: r`$(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$` },
            { type: 'write', text: r`$P = \frac{6}{36} = \frac{1}{6}$`, color: GREEN },
          ],
        },
        {
          say: r`The second: a bag has 5 red and 3 blue balls. We take out two without replacement. The probability that the first is red is five eighths. Careful: for the second ball there are 7 balls left in the bag, and 4 of them are red!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -1.5],
                [6, -1.5],
                [6, 1.5],
                [-7, 1.5],
              ],
            },
            ...ball(-6, 0, 'R'),
            ...ball(-4.5, 0, 'R'),
            ...ball(-3, 0, 'R'),
            ...ball(-1.5, 0, 'R'),
            ...ball(0, 0, 'R'),
            ...ball(2, 0, 'B'),
            ...ball(3.5, 0, 'B'),
            ...ball(5, 0, 'B'),
            {
              type: 'write',
              text: r`2) $P = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`We get the same answer with combinations: choosing 2 of the 8 balls can be done in 28 ways, and choosing two red ones — 2 of the 5 — in 10 ways. Both methods gave the same answer, so we know we've done it right.`,
          board: [
            {
              type: 'write',
              text: r`$P = \frac{{}^5C_2}{{}^8C_2} = \frac{10}{28} = \frac{5}{14}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The third is conditional probability. Of 30 pupils, 18 do sport, and 12 of those are girls. We're choosing from the sports players, so the denominator is 18, not 30. And an exam problem: at least one six in two rolls.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $P(\text{girl} \mid \text{sport}) = \frac{12}{18} = \frac{2}{3}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: '4) “At least one 6” → complement: “no 6 at all”',
              color: BLUE,
            },
            { type: 'write', text: r`$P = 1 - \frac{5 \cdot 5}{36} = 1 - \frac{25}{36} = ?$` },
          ],
          check: {
            question:
              'A dice is rolled 2 times. What is the probability of getting at least one 6?',
            choices: [r`$\frac{11}{36}$`, r`$\frac{1}{3}$`, r`$\frac{25}{36}$`, r`$\frac{1}{36}$`],
            answerIndex: 0,
            explanation: r`The probability of no $6$ at all is $\frac{25}{36}$. So $1 - \frac{25}{36} = \frac{11}{36}$. $\frac{1}{3} = \frac{1}{6} + \frac{1}{6}$ is wrong, because $(6, 6)$ is counted twice.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Using $^nP_k$ when order does not matter: the handshakes of $10$ people are $^{10}C_2 = 45$, not $^{10}P_2 = 90$ — each pair has been counted twice.
\end{remark}
\begin{remark}[Mistake 2]
Forgetting that $0$ cannot be the first digit of a number: from $0, 1, 2, 3, 4$ there are $48$ three-digit numbers, not $5\cdot 4\cdot 3 = 60$.
\end{remark}
\begin{remark}[Mistake 3]
Not reducing the denominator for the second pick without replacement: it is $\frac{5}{8}\cdot\frac{4}{7}$, not $\frac{5}{8}\cdot\frac{5}{8}$.
\end{remark}
\begin{remark}[Mistake 4]
Putting the whole group in the denominator for conditional probability: it is $\frac{12}{18}$, not $\frac{12}{30}$.
\end{remark}`,
      steps: [
        {
          say: r`Now for common mistakes. The first is using permutations when order doesn't matter. People count the handshakes of 10 people as 10 times 9, which is 90. But each handshake has been counted twice — the correct answer is 45.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$^{10}P_2 = 90$ ✗`, color: RED },
            { type: 'write', text: r`$^{10}C_2 = 45$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Mistake two is forgetting about zero. Three-digit numbers from 0, 1, 2, 3, 4 are not 5 times 4 times 3 — 60, because "012" isn't a three-digit number. Mistake three: not reducing the denominator when picking without replacement.`,
          board: [
            {
              type: 'write',
              text: r`$5 \cdot 4 \cdot 3 = 60$ ✗ → $4 \cdot 4 \cdot 3 = 48$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{5}{8}\cdot\frac{5}{8}$ ✗ → $\frac{5}{8}\cdot\frac{4}{7}$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Mistake four is getting the denominator wrong in conditional probability. Whatever the condition says, that's the group we count inside. Let's check.`,
          board: [
            { type: 'write', text: 'Condition → count only inside that group', color: BLUE },
          ],
          check: {
            question:
              'Of 25 pupils, 10 are top students, and 4 of them are boys. A top student is chosen at random. What is the probability that it is a boy?',
            choices: [r`$\frac{2}{5}$`, r`$\frac{4}{25}$`, r`$\frac{2}{3}$`, r`$\frac{1}{4}$`],
            answerIndex: 0,
            explanation: r`We count only among the top students: $\frac{4}{10} = \frac{2}{5}$. $\frac{4}{25}$ uses the whole class and ignores the condition.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Product rule: for choices made one after another, multiply the numbers of options; sum rule: for "or", add.
\item $n!$ arrangements, $^nP_k = \frac{n!}{(n-k)!}$ (order matters), $^nC_k = \frac{n!}{k!(n-k)!}$ (order does not matter).
\item $P(A) = \frac{m}{n}$, $0 \le P(A) \le 1$, $P(\bar A) = 1 - P(A)$.
\item $P(A \mid B) = \frac{n(A \cap B)}{n(B)}$; without replacement, the next denominator is one smaller.
\end{itemize}
\textbf{Coming up next:} the binomial theorem and Pascal's triangle ($^nC_k$ are the binomial coefficients), statistics, probability theory (Grades 10--11).`,
      steps: [
        {
          say: r`Let's sum up. First we count: choices made one after another multiply; if order matters use $P$, if not use $C$. Then probability: favourable outcomes divided by all outcomes. For "at least one", go through the complementary event.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$^nP_k = \frac{n!}{(n-k)!}$ — order matters` },
            { type: 'write', text: r`$^nC_k = \frac{n!}{k!(n-k)!}$ — order does not matter` },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}, \quad P(\bar A) = 1 - P(A)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`In every problem, ask yourself two questions: does order matter, and is the choice made with replacement? Then the formula chooses itself. In later topics $^nC_k$ will appear again in the binomial theorem. Do your homework — good luck!`,
          board: [
            { type: 'write', text: 'Does order matter? With replacement?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
  ],
};
