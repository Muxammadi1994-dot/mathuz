import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 9. Concept lesson: permutations, arrangements and combinations — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s3',
  conceptId: 'g9-combinatorics',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'Combinatorics: Permutations, Arrangements and Combinations',
    objectives: [
      'Apply the multiplication and addition principles',
      'Find the number of permutations with the formula n! and justify it',
      'Tell selections where order matters from those where it does not (P(n, k) and C(n, k))',
      'Solve problems about forming numbers from digits and "at least one" problems',
    ],
    prerequisites: ['Multiplication and division', 'Systematic listing', 'Powers'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the multiplication principle',
        goal: 'Review tree diagrams and the multiplication principle',
        keyPoints: [
          '3 shirts, 2 pairs of pants → 3 · 2 = 6',
          'A tree diagram',
          'The addition principle: "or" — we add',
        ],
        exampleIdeas: ['5 roads and 3 roads → 15'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Three different questions',
        goal: 'Show that whether order matters changes the answer',
        keyPoints: [
          '5 books on a shelf',
          'A class president and a vice president from 10 students',
          '2 monitors on duty from 10 students',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Lining up three letters',
        goal: 'Write all orders of A, B, C and discover n!',
        keyPoints: ['ABC, ACB, BAC, BCA, CAB, CBA', '3 · 2 · 1 = 6', '4 letters → 24'],
        exampleIdeas: ['4 people in a line → 24'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Three formulas and their proofs',
        goal: 'Derive n!, P(n, k) and C(n, k) = P(n, k)/k! from the multiplication principle',
        keyPoints: [
          'P(n, n) = n!',
          'P(n, k) = n(n − 1)…(n − k + 1) = n!/(n − k)!',
          'C(n, k) = P(n, k)/k!',
          '0! = 1',
        ],
        exampleIdeas: ['C(5, 2) = 10'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Which formula do we choose?',
        goal: 'Two questions: are all the objects used? Does order matter?',
        keyPoints: [
          'All are arranged → n!',
          'Some of them, order matters → P(n, k)',
          'Some of them, order does not matter → C(n, k)',
        ],
        exampleIdeas: ['3 monitors from 10 → 120'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'n! → P(n, k) → C(n, k) → numbers from digits → "at least one"',
        keyPoints: [
          '5 books',
          'President and vice president',
          '8 people shake hands',
          'Three-digit numbers from 0, 1, 2, 3, 4',
          '6 boys, 4 girls, at least 1 girl',
        ],
        exampleIdeas: ['120', '90', '28', '48', '100'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Using P(n, k) where order does not matter, numbers starting with zero, mixing up the principles',
        keyPoints: [
          'Handshakes: 8 · 7 = 56 ✗',
          '5 · 4 · 3 = 60 ✗ (0 in front)',
          '"and" — multiply, "or" — add',
        ],
        exampleIdeas: ['7 points → 35 triangles'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the three formulas together',
        keyPoints: [
          'P(n, n) = n!',
          'P(n, k) = n!/(n − k)! — order matters',
          'C(n, k) = n!/(k!(n − k)!) — order does not matter',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{rule}[the multiplication principle]
If a first choice can be made in $m$ ways and after it a second choice can be made in $n$ ways, then both choices together ("and") can be made in $m \cdot n$ ways.
\end{rule}
\begin{rule}[the addition principle]
The numbers of mutually exclusive options ("or") are added: $m + n$.
\end{rule}
For example, the number of ways to choose an outfit from $3$ shirts and $2$ pairs of pants is $3 \cdot 2 = 6$ — you can see this in a tree diagram.`,
      steps: [
        {
          say: r`Hello! Today we'll study the art of counting — combinatorics. First, let's recall the basic principle. You have three shirts and two pairs of pants. How many different outfits are possible? I'll draw a tree: from each shirt, two branches — one for each pair of pants. There are six ends in total: three times two.`,
          board: [
            { type: 'write', text: 'The multiplication principle', color: BLUE },
            { type: 'point', at: [-6, -1], label: '•' },
            { type: 'line', from: [-6, -1], to: [-2, 2], color: BLUE },
            { type: 'line', from: [-6, -1], to: [-2, -1], color: BLUE },
            { type: 'line', from: [-6, -1], to: [-2, -4], color: BLUE },
            { type: 'point', at: [-2, 2], label: 'S1' },
            { type: 'point', at: [-2, -1], label: 'S2' },
            { type: 'point', at: [-2, -4], label: 'S3' },
            { type: 'line', from: [-2, 2], to: [2, 3], color: GREEN },
            { type: 'line', from: [-2, 2], to: [2, 1.5], color: GREEN },
            { type: 'line', from: [-2, -1], to: [2, 0], color: GREEN },
            { type: 'line', from: [-2, -1], to: [2, -1.5], color: GREEN },
            { type: 'line', from: [-2, -4], to: [2, -3], color: GREEN },
            { type: 'line', from: [-2, -4], to: [2, -4.5], color: GREEN },
            { type: 'write', text: r`$3 \cdot 2 = 6$ outfits`, color: GREEN },
          ],
        },
        {
          say: r`The principle: if the first choice can be made in m ways, and then the second in n ways, then altogether there are m times n ways. Remember: "and" means multiply. "Or" means add: for example, choosing one fruit from three apples or two pears — five ways.`,
          board: [
            { type: 'write', text: r`"and" → $m \cdot n$`, color: BLUE },
            { type: 'write', text: r`"or" → $m + n$`, color: BLUE },
            { type: 'box', color: RED },
            { type: 'write', text: r`$3$ apples or $2$ pears: $3 + 2 = 5$` },
          ],
        },
        {
          say: r`Let's check. There are five roads from city A to city B, and three roads from B to C. In how many different ways can you get from A to C through B?`,
          board: [
            { type: 'write', text: r`$A \to B$: $5$ roads, $\ B \to C$: $3$ roads`, color: RED },
          ],
          check: {
            question: r`How many different routes are there from $A$ to $C$ through $B$?`,
            choices: ['$15$', '$8$', '$125$', '$243$'],
            answerIndex: 0,
            explanation: r`The first part in $5$ ways "and" the second part in $3$ ways: $5 \cdot 3 = 15$. $\ 8$ comes from applying the addition principle by mistake.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Compare three questions:
\begin{enumerate}
\item In how many ways can $5$ different books be arranged on a shelf?
\item In how many ways can a class president and a vice president be chosen from $10$ students?
\item In how many ways can $2$ monitors on duty be chosen from $10$ students?
\end{enumerate}
In the first, all the books are used and order matters. In the second, only some are chosen and order matters (Ali as president and Vali as vice president is different from the other way around). In the third, order does not matter (Ali and Vali on duty is one option). Each one has its own formula.`,
      steps: [
        {
          say: r`Now three questions. The first: in how many ways can five different books be arranged on a shelf? The second: in how many ways can a class president and a vice president be chosen from ten students? The third: in how many ways can two monitors on duty be chosen from ten students? At first glance, the second and third questions are the same.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $5$ books on a shelf — ?`, color: BLUE },
            { type: 'write', text: r`2) president and vice president from $10$ — ?`, color: BLUE },
            { type: 'write', text: r`3) $2$ monitors from $10$ — ?`, color: BLUE },
          ],
        },
        {
          say: r`But there's a difference! Ali as president and Vali as vice president is a different option from Vali as president and Ali as vice president. But for the monitors, Ali and Vali are one option — order doesn't matter. That's why the answers differ by a factor of two. Today we'll find and prove a formula for each situation.`,
          board: [
            { type: 'write', text: r`President Ali, vice Vali $\ne$ the reverse`, color: RED },
            {
              type: 'write',
              text: r`Monitors $\{$Ali, Vali$\}$ — one option`,
              color: GREEN,
            },
            { type: 'write', text: 'Does order matter? — the key question', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's write all the ways to line up the letters $A$, $B$, $C$:
\[ ABC,\ ACB,\ BAC,\ BCA,\ CAB,\ CBA \quad \text{— six of them.} \]
In the first position we put one of the $3$ letters, in the second one of the remaining $2$, in the third the remaining $1$: $3 \cdot 2 \cdot 1 = 6$. For four letters, in the same way: $4 \cdot 3 \cdot 2 \cdot 1 = 24$.`,
      steps: [
        {
          say: r`Let's find the formula ourselves. We line up the letters A, B, C. I'll write them all: A B C, A C B, B A C, B C A, C A B, C B A — six. Now let's compute without listing: in the first position we put one of three letters, in the second one of the remaining two, in the third — the one that's left. By the multiplication principle: three times two times one — six!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$ABC,\ ACB,\ BAC,\ BCA,\ CAB,\ CBA$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [-2, -2],
                [-2, 1],
                [-6, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-1.5, -2],
                [2.5, -2],
                [2.5, 1],
                [-1.5, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3, -2],
                [7, -2],
                [7, 1],
                [3, 1],
              ],
            },
            { type: 'point', at: [-4, -0.5], label: '3' },
            { type: 'point', at: [0.5, -0.5], label: '2' },
            { type: 'point', at: [5, -0.5], label: '1' },
            { type: 'write', text: r`$3 \cdot 2 \cdot 1 = 6$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`What about four letters? Four options for the first position, then three, two, one. Four times three times two times one — twenty-four. A product like this comes up so often that it has a special name: n factorial, written as n with an exclamation mark.`,
          board: [
            { type: 'write', text: r`$4$ letters: $4 \cdot 3 \cdot 2 \cdot 1 = 24$` },
            { type: 'formula', latex: r`n! = 1 \cdot 2 \cdot 3 \cdot \ldots \cdot n` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$3! = 6$, $\ 4! = 24$, $\ 5! = 120$` },
          ],
        },
        {
          say: r`Now on your own. Four friends got in line at a checkout. In how many different orders can they stand?`,
          board: [{ type: 'write', text: r`$4$ people in a line: $\ ?$`, color: RED }],
          check: {
            question: r`In how many different orders can $4$ people stand in a line?`,
            choices: ['$24$', '$16$', '$4$', '$12$'],
            answerIndex: 0,
            explanation: r`$4! = 4 \cdot 3 \cdot 2 \cdot 1 = 24$. $\ 16 = 4^2$ and $12 = 4 \cdot 3$ account for only some of the positions.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[permutations]
The number of ways to line up $n$ different objects is $P(n, n) = n! = 1 \cdot 2 \cdot \ldots \cdot n$.
\end{theorem}
\begin{proof}
Any of the $n$ objects can go in the first position, one of the remaining $n - 1$ in the second, and so on; the last position gets the one that is left. By the multiplication principle, $n(n - 1) \cdot \ldots \cdot 1 = n!$.
\end{proof}
\begin{theorem}[arrangements — order matters]
The number of ways to choose $k$ of $n$ different objects and arrange them in order:
\[ P(n, k) = n(n - 1) \cdot \ldots \cdot (n - k + 1) = \frac{n!}{(n - k)!}. \]
\end{theorem}
\begin{proof}
We fill only $k$ positions: $n$, $n - 1$, …, $n - k + 1$ ways — $k$ factors.
\end{proof}
\begin{theorem}[combinations — order does not matter]
The number of ways to choose $k$ of $n$ different objects (order does not matter):
\[ \binom{n}{k} = \frac{P(n, k)}{k!} = \frac{n!}{k!\,(n - k)!}. \]
\end{theorem}
\begin{proof}
Each group of $k$ objects can be ordered in $k!$ ways, so each group is counted exactly $k!$ times in $P(n, k)$: $P(n, k) = \binom{n}{k} \cdot k!$.
\end{proof}
Convention: $0! = 1$ (then $P(n, n) = \frac{n!}{0!}$ and $\binom{n}{n} = \binom{n}{0} = 1$). The number $\binom{n}{k}$ is read "$n$ choose $k$" and is also written $C(n, k)$.`,
      steps: [
        {
          say: r`Now let's write the three formulas and prove them. The first is permutations: lining up n objects can be done in n factorial ways. We just saw the proof: n options for the first position, n minus one for the next, and so on.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Permutations', color: BLUE },
            { type: 'formula', latex: r`P(n, n) = n! = n(n - 1) \cdot \ldots \cdot 2 \cdot 1` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The second is arrangements: we choose only k of the n objects and place them in order. Now there are k positions: n times n minus one and so on, k factors in total. For example, a president and a vice president from ten students: ten times nine — ninety.`,
          board: [
            { type: 'write', text: 'Arrangements (order matters)', color: BLUE },
            {
              type: 'formula',
              latex: r`P(n, k) = \underbrace{n(n - 1)\ldots(n - k + 1)}_{k \text{ factors}} = \frac{n!}{(n - k)!}`,
            },
            { type: 'write', text: r`$P(10, 2) = 10 \cdot 9 = 90$`, color: GREEN },
          ],
        },
        {
          say: r`The third is combinations — order doesn't matter. The idea is beautiful: in the arrangements, each group was counted several times — k factorial times, because k objects can be ordered in k factorial ways. So the number of groups is P divided by k factorial. Two monitors from ten people: ninety divided by two — forty-five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Combinations (order doesn't matter)", color: BLUE },
            {
              type: 'formula',
              latex: r`\binom{n}{k} = \frac{P(n, k)}{k!} = \frac{n!}{k!\,(n - k)!}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\binom{10}{2} = \frac{90}{2} = 45$`, color: GREEN },
            { type: 'write', text: r`$0! = 1$ — a convention` },
          ],
        },
        {
          say: r`Now you: compute five choose two. First find the number of arrangements, then divide by two factorial.`,
          board: [{ type: 'write', text: r`$\binom{5}{2} = \ ?$`, color: RED }],
          check: {
            question: r`What is $\binom{5}{2}$?`,
            choices: ['$20$', '$10$', '$25$', '$5$'],
            answerIndex: 1,
            explanation: r`$P(5, 2) = 5 \cdot 4 = 20$, $\ \binom{5}{2} = \frac{20}{2!} = 10$. $\ 20$ is the count that takes order into account ($P(5, 2)$).`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[choosing the formula]
Ask two questions:
\begin{enumerate}
\item Are all $n$ objects arranged? Yes — $n!$.
\item Are only $k$ of them chosen? If order (position, role, place in line) matters — $P(n, k)$; if it does not (a group, a set, a team) — $\binom{n}{k}$.
\end{enumerate}
\end{rule}
In harder problems we combine these with the multiplication and addition principles. A way to check: swap two chosen objects — do you get a new option? Yes — order matters.`,
      steps: [
        {
          say: r`Now the method: which formula should you choose? Ask two questions. First: are all the objects arranged? If yes — permutations, n factorial. If no, only some are chosen — second question: does order matter? If there are roles, positions or places in line — it matters, P. If it's just a group or a team — it doesn't, C.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Which formula?', color: BLUE },
            { type: 'write', text: r`All are arranged → $n!$` },
            { type: 'write', text: r`$k$ of them, order matters → $P(n, k)$`, color: RED },
            {
              type: 'write',
              text: r`$k$ of them, order doesn't matter → $\binom{n}{k}$`,
              color: GREEN,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`If in doubt, a simple test: swap two of the chosen people. Did you get a new option? If the president and the vice president swap — yes, a different option, so order matters. If two monitors swap — it's the same pair, so order doesn't matter.`,
          board: [
            { type: 'write', text: 'Test: swap two objects', color: BLUE },
            { type: 'write', text: 'A new option → P, the same one → C' },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now on your own: a group of three monitors on duty is formed from ten students. Choose the formula and compute.`,
          board: [{ type: 'write', text: r`$3$ monitors from $10$: $\ ?$`, color: RED }],
          check: {
            question: r`In how many ways can a group of $3$ monitors be formed from $10$ students?`,
            choices: ['$720$', '$120$', '$30$', '$1000$'],
            answerIndex: 1,
            explanation: r`Order doesn't matter: $\binom{10}{3} = \frac{10 \cdot 9 \cdot 8}{3!} = \frac{720}{6} = 120$. $\ 720 = P(10, 3)$ takes order into account.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
In how many ways can $5$ different books be arranged on a shelf?
\end{example}
\begin{solution}
$5! = 120$.
\end{solution}
\begin{example}
In how many ways can a president and a vice president be chosen from $10$ students?
\end{example}
\begin{solution}
Order matters: $P(10, 2) = 10 \cdot 9 = 90$.
\end{solution}
\begin{example}
$8$ people met, and each shook hands once with every other person. How many handshakes were there in total?
\end{example}
\begin{solution}
Each handshake is a pair of $2$ people, and order does not matter: $\binom{8}{2} = \frac{8 \cdot 7}{2} = 28$.
\end{solution}
\begin{example}
How many three-digit numbers with no repeated digits can be formed from the digits $0, 1, 2, 3, 4$?
\end{example}
\begin{solution}
The first digit cannot be $0$: $4$ ways. The second digit is one of the remaining $4$ (now $0$ is allowed), the third is one of the remaining $3$: $4 \cdot 4 \cdot 3 = 48$.
\end{solution}
\begin{example}[exam level]
A class has $6$ boys and $4$ girls. A group of $3$ people must be formed with at least one girl. In how many ways?
\end{example}
\begin{solution}
The complement: no girls in the group, that is, only boys. All groups: $\binom{10}{3} = 120$; only boys: $\binom{6}{3} = 20$. Answer: $120 - 20 = 100$. Check: $1$ girl: $4 \cdot \binom{6}{2} = 60$; $\ 2$ girls: $\binom{4}{2} \cdot 6 = 36$; $\ 3$ girls: $\binom{4}{3} = 4$; $\ 60 + 36 + 4 = 100$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples, and the questions from the beginning of the lesson. The first: five books — all are arranged, five factorial, one hundred twenty. The second: president and vice president — order matters, ten times nine, ninety. The third question — two monitors — forty-five, half as many, because each pair is counted once.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $5! = 120$`, color: BLUE },
            { type: 'write', text: r`2) $P(10, 2) = 10 \cdot 9 = 90$`, color: BLUE },
            { type: 'write', text: r`monitors: $\binom{10}{2} = 45$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third: eight people each shook hands once with every other person. Each handshake is a pair of two people. Ali shaking hands with Vali and Vali shaking hands with Ali is one handshake. Does order matter? Choose the formula and compute.`,
          board: [{ type: 'write', text: r`3) $8$ people, each pair once: $\ ?$`, color: RED }],
          check: {
            question: r`If $8$ people each shake hands once with each other, how many handshakes are there in total?`,
            choices: ['$56$', '$28$', '$64$', '$16$'],
            answerIndex: 1,
            explanation: r`Order doesn't matter: $\binom{8}{2} = \frac{8 \cdot 7}{2} = 28$. $\ 56 = P(8, 2)$ counts each handshake twice.`,
          },
        },
        {
          say: r`The fourth is forming numbers from digits: three-digit numbers with no repeated digits from zero, one, two, three, four. The trap is zero! It can't go in the first position, otherwise the number becomes two-digit. Four options for the first position. For the second — the remaining four digits, now zero is allowed. For the third — three. Four times four times three — forty-eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $0, 1, 2, 3, 4$: three-digit numbers`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [-2, -2],
                [-2, 1],
                [-6, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-1.5, -2],
                [2.5, -2],
                [2.5, 1],
                [-1.5, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3, -2],
                [7, -2],
                [7, 1],
                [3, 1],
              ],
            },
            { type: 'point', at: [-4, -0.5], label: '4 (not 0)' },
            { type: 'point', at: [0.5, -0.5], label: '4' },
            { type: 'point', at: [5, -0.5], label: '3' },
            { type: 'write', text: r`$4 \cdot 4 \cdot 3 = 48$`, color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. A group of three from six boys and four girls, with at least one girl. To count directly, we'd have to look at three cases: one, two or three girls. There's an easier way — the complement: from all the groups, subtract those with no girls, that is, groups made up only of boys.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $6$ boys, $4$ girls; $3$ people, at least $1$ girl`,
              color: BLUE,
            },
            { type: 'write', text: r`All: $\binom{10}{3} = 120$` },
            {
              type: 'write',
              text: r`Only boys: $\binom{6}{3} = \frac{6 \cdot 5 \cdot 4}{6} = 20$`,
            },
            { type: 'write', text: '"At least one" = all − "none at all"', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Compute the answer. Then, if you like, check it by counting the three cases separately: one girl and two boys, two girls and one boy, three girls.`,
          board: [{ type: 'write', text: r`$120 - 20 = \ ?$`, color: RED }],
          check: {
            question: r`The number of groups of $3$ with at least one girl:`,
            choices: ['$100$', '$120$', '$96$', '$60$'],
            answerIndex: 0,
            explanation: r`$120 - 20 = 100$. Check: $4 \cdot 15 + 6 \cdot 6 + 4 = 60 + 36 + 4 = 100$. $\ 60$ is only the case "exactly one girl".`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Using $P(n, k)$ where order does not matter: if $8$ people shake hands, "$8 \cdot 7 = 56$" is \emph{wrong} — each pair was counted twice. Correct: $\binom{8}{2} = 28$.
\end{remark}
\begin{remark}[mistake 2]
Forgetting that $0$ cannot come first when forming numbers from digits: "$5 \cdot 4 \cdot 3 = 60$" is \emph{wrong}, because $012$ is not a three-digit number. Correct: $4 \cdot 4 \cdot 3 = 48$.
\end{remark}
\begin{remark}[mistake 3]
Mixing up the principles: successive choices ("and") are multiplied, mutually exclusive cases ("or") are added. In an "at least one" problem, it is often easier to subtract the complement.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is using P where order doesn't matter. Writing eight times seven, fifty-six, for the handshakes is a mistake: each handshake was counted twice. The second is also counting "numbers" that start with zero: five times four times three is not sixty, because zero, one, two is not a three-digit number.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Handshakes: $8 \cdot 7 = 56$ ✗ $\quad \binom{8}{2} = 28$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$5 \cdot 4 \cdot 3 = 60$ ✗ $\quad 4 \cdot 4 \cdot 3 = 48$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is mixing up the multiplication and addition principles. If the choices are made one after another — "and", we multiply. If the cases exclude each other — "or", we add. And when you see the words "at least one", think of the complement right away.`,
          board: [
            { type: 'write', text: r`"and" → $\cdot$; "or" → $+$`, color: BLUE },
            { type: 'write', text: '"At least one" → all − none', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's test ourselves. There are seven points in the plane, no three of which lie on one line. How many triangles have their vertices at these points? Does the order of a triangle's vertices matter?`,
          board: [
            { type: 'point', at: [-5, -1], label: '1' },
            { type: 'point', at: [-3, 3], label: '2' },
            { type: 'point', at: [0, 4], label: '3' },
            { type: 'point', at: [3, 3], label: '4' },
            { type: 'point', at: [5, -1], label: '5' },
            { type: 'point', at: [2, -4], label: '6' },
            { type: 'point', at: [-2, -4], label: '7' },
            {
              type: 'polygon',
              points: [
                [-3, 3],
                [5, -1],
                [-2, -4],
              ],
            },
            { type: 'write', text: r`$7$ points: how many triangles?`, color: RED },
          ],
          check: {
            question: r`How many triangles can be formed from $7$ points, no three of which lie on one line?`,
            choices: ['$35$', '$210$', '$21$', '$343$'],
            answerIndex: 0,
            explanation: r`A triangle is a set of $3$ points, and order doesn't matter: $\binom{7}{3} = \frac{7 \cdot 6 \cdot 5}{3!} = \frac{210}{6} = 35$. $\ 210 = P(7, 3)$; $\ 21 = \binom{7}{2}$ is the number of segments.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item The multiplication principle ("and") and the addition principle ("or").
\item Permutations: $P(n, n) = n!$.
\item Arrangements (order matters): $P(n, k) = \frac{n!}{(n - k)!}$.
\item Combinations (order does not matter): $\binom{n}{k} = \frac{n!}{k!\,(n - k)!}$.
\item "At least one" — subtract the complement from the total; when forming numbers from digits, treat $0$ separately.
\end{itemize}
\textbf{Next topics:} the classical definition of probability, the binomial theorem, Pascal's triangle.`,
      steps: [
        {
          say: r`Let's sum up. Everything follows from the multiplication principle. Arranging all the objects — n factorial. Choosing some of them and arranging them in order — P. If order doesn't matter — C, that is, we divide P by k factorial.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`P(n, n) = n!, \qquad P(n, k) = \frac{n!}{(n - k)!}, \qquad \binom{n}{k} = \frac{n!}{k!\,(n - k)!}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: "Order matters → P, doesn't matter → C" },
          ],
        },
        {
          say: r`Combinatorics is the foundation of probability theory: in the next lesson we'll count favorable outcomes with exactly these formulas. In the exercises, ask yourself every time: are all the objects used, and does order matter? If in doubt — swap two objects and see. Good luck!`,
          board: [
            { type: 'write', text: 'Next: probability, the binomial theorem' },
            { type: 'write', text: 'Does order matter? — try swapping!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
