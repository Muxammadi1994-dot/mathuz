import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];

/** A row of n marbles (small circles) starting at x0, with a name written at the left end. */
const marbles = (name: string, n: number, y: number) => [
  { type: 'point' as const, at: [-7, y] as P, label: name },
  ...Array.from({ length: n }, (_, i) => ({
    type: 'circle' as const,
    center: [-2.5 + 1.2 * i, y + 0.5] as P,
    r: 0.45,
  })),
];

/** One branch of a tree diagram: a segment and a labelled end point. */
const branch = (from: P, to: P, label: string, color?: string) => [
  { type: 'line' as const, from, to, color },
  { type: 'point' as const, at: to, label },
];

/** The two-way table used throughout the lesson (grade versus playing a sport). */
const TABLE = r`\begin{array}{l|cc|c} & \text{sport} & \text{no sport} & \text{total} \\ \hline \text{grade 9} & 30 & 50 & 80 \\ \text{grade 10} & 60 & 60 & 120 \\ \hline \text{total} & 90 & 110 & 200 \end{array}`;

/** Digital SAT. Probability, two-way tables, conditional probability, draws without replacement — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-psda-probability-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Probability and Conditional Probability (Digital SAT)',
    objectives: [
      'Compute a probability as favorable outcomes over total outcomes, and use the complement',
      'Read "and", "or" and "given" probabilities from a two-way table',
      'Compute a conditional probability $P(A \\mid B)$ by restricting to the group $B$',
      'Multiply probabilities for successive draws with and without replacement',
      'Avoid SAT traps: the wrong denominator, a reversed condition, double counting in "or"',
    ],
    prerequisites: ['Fractions and percentages', 'Ratios', 'Reading tables'],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: a fraction of a group',
        goal: 'Refresh "part of a whole" as a fraction, decimal and percent',
        keyPoints: ['Fraction of a group $= \\frac{\\text{part}}{\\text{whole}}$'],
        exampleIdeas: ['$12$ of $30$ students: $\\frac{2}{5} = 40\\%$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Same numbers, different questions',
        goal: 'Two similar-sounding questions about one survey have different answers',
        keyPoints: [
          'The denominator decides the answer',
          '"of the students who..." changes the whole',
        ],
        exampleIdeas: ['$\\frac{60}{200}$ versus $\\frac{60}{120}$ versus $\\frac{60}{90}$'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Probability of an event',
        goal: 'Define probability for equally likely outcomes and the complement rule',
        keyPoints: [
          '$P(A) = \\frac{\\text{favorable}}{\\text{total}}$',
          '$0 \\le P(A) \\le 1$',
          '$P(\\text{not } A) = 1 - P(A)$',
        ],
        exampleIdeas: ['$4$ red, $5$ blue, $3$ green marbles'],
      },
      {
        id: 'tables',
        kind: 'method',
        title: 'Two-way tables',
        goal: 'Read single, "and" and "or" probabilities from a two-way table',
        keyPoints: [
          'Cells are "and" counts; totals are single categories',
          '"Or": add the cells, never count one twice',
        ],
        exampleIdeas: [
          '$P(\\text{sport}) = \\frac{90}{200}$',
          '$P(\\text{grade 10 and sport}) = \\frac{60}{200}$',
          '$P(\\text{grade 10 or sport}) = \\frac{150}{200}$',
        ],
      },
      {
        id: 'conditional',
        kind: 'theorem',
        title: 'Conditional probability',
        goal: 'Compute $P(A \\mid B)$ by using only the row or column of $B$',
        keyPoints: [
          '$P(A \\mid B) = \\frac{n(A \\text{ and } B)}{n(B)}$',
          'Signal words: given, of those, among, if',
          '$P(A \\mid B) \\ne P(B \\mid A)$ in general',
        ],
        exampleIdeas: [
          '$P(\\text{sport} \\mid \\text{grade 10}) = \\frac{60}{120}$',
          '$P(\\text{grade 10} \\mid \\text{sport}) = \\frac{60}{90}$',
        ],
      },
      {
        id: 'successive',
        kind: 'method',
        title: 'Successive draws',
        goal: 'Multiply probabilities along a tree, adjusting the counts without replacement',
        keyPoints: [
          'With replacement: the counts stay the same',
          'Without replacement: the total drops by one',
          'Multiply along the branches',
        ],
        exampleIdeas: ['$5$ red, $3$ white: $\\frac{5}{8} \\cdot \\frac{4}{7} = \\frac{5}{14}$'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: simple probability → "or" from a table → building a table from percents → two draws',
        keyPoints: [
          'One draw from a bag',
          '"Or" from a two-way table',
          'Conditional probability from percentages',
          'Two draws without replacement',
        ],
        exampleIdeas: [
          '$6$ red, $4$ blue, $10$ green: $\\frac{1}{5}$',
          'grade 9 or no sport: $\\frac{140}{200}$',
          '$240$ adults, $160$ children; juice $25\\%$, $50\\%$: $\\frac{4}{7}$',
          '$4$ red, $6$ blue, both blue: $\\frac{1}{3}$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the classic probability errors and how to avoid them',
        keyPoints: [
          'Dividing by the grand total in a "given" question',
          'Reversing the condition',
          'Double counting in "or"',
          'Forgetting that the total drops without replacement',
        ],
        exampleIdeas: [
          '$\\frac{60}{200}$ instead of $\\frac{60}{120}$',
          '$\\frac{5}{8} \\cdot \\frac{5}{8}$ instead of $\\frac{5}{8} \\cdot \\frac{4}{7}$',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the probability toolkit',
        keyPoints: [
          'For equally likely outcomes the probability of an event is the number of favorable outcomes divided by the total number of outcomes, and the probability that it does not happen is one minus that.',
          'In a two-way table the cells give "and" counts, an "or" count adds the cells without counting any twice, and a conditional probability "given $B$" divides by the total of the group $B$ only.',
          'For successive draws the probabilities are multiplied, and without replacement both the count of the chosen kind and the total drop by one after each draw.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{rule}
The fraction of a group that has a property is
\[ \frac{\text{number with the property}}{\text{number in the group}}. \]
It can be written as a fraction, a decimal or a percent.
\end{rule}
\begin{example}
$12$ of $30$ students walk to school: $\frac{12}{30} = \frac{2}{5} = 0.4 = 40\%$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Probability on the SAT is really about one skill: choosing the right part and the right whole. You already know it from fractions. If 12 of 30 students walk to school, the walkers are $\frac{12}{30}$, which is $\frac{2}{5}$, or $40\%$ of the class.`,
          board: [
            { type: 'write', text: 'Probability = choosing part and whole', color: BLUE },
            { type: 'formula', latex: r`\frac{\text{part}}{\text{whole}}` },
            { type: 'write', text: r`$\frac{12}{30} = \frac{2}{5} = 0.4 = 40\%$` },
          ],
        },
        {
          say: r`A quick warm-up. In a club of 40 members, 15 are seniors. What fraction of the club are NOT seniors? Find the part first.`,
          board: [{ type: 'write', text: r`$40$ members, $15$ seniors: not seniors?` }],
          check: {
            question: r`A club has $40$ members, and $15$ of them are seniors. What fraction of the members are not seniors?`,
            choices: [r`$\frac{5}{8}$`, r`$\frac{3}{8}$`, r`$\frac{3}{5}$`, r`$\frac{5}{3}$`],
            answerIndex: 0,
            explanation: r`$40 - 15 = 25$ members are not seniors, and $\frac{25}{40} = \frac{5}{8}$. The choice $\frac{3}{8}$ is the fraction of seniors, and $\frac{3}{5} = \frac{15}{25}$ uses the wrong whole.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A school surveyed $200$ students in grades $9$ and $10$ about playing a sport:
\begin{center}
\begin{tabular}{l|cc|c}
 & sport & no sport & total \\ \hline
grade 9 & 30 & 50 & 80 \\
grade 10 & 60 & 60 & 120 \\ \hline
total & 90 & 110 & 200
\end{tabular}
\end{center}
\begin{itemize}
\item The fraction of all students who are in grade $10$ and play a sport is $\frac{60}{200} = 30\%$.
\item The fraction of grade $10$ students who play a sport is $\frac{60}{120} = 50\%$.
\item The fraction of sport players who are in grade $10$ is $\frac{60}{90} \approx 67\%$.
\end{itemize}
\end{example}`,
      steps: [
        {
          say: r`Here is a survey of 200 students: grade 9 or 10, and whether they play a sport. This kind of table is called a two-way table, and the SAT shows one in almost every test.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Survey of 200 students', color: BLUE },
            { type: 'formula', latex: TABLE },
          ],
        },
        {
          say: r`Now three questions that sound almost the same. What fraction of ALL students are tenth graders who play a sport? $\frac{60}{200}$, $30\%$. What fraction of TENTH GRADERS play a sport? $\frac{60}{120}$, $50\%$. What fraction of SPORT PLAYERS are tenth graders? $\frac{60}{90}$, about $67\%$. Same 60 on top — three different wholes.`,
          board: [
            { type: 'write', text: r`of all students: $\frac{60}{200} = 30\%$` },
            { type: 'write', text: r`of grade 10: $\frac{60}{120} = 50\%$` },
            { type: 'write', text: r`of sport players: $\frac{60}{90} \approx 67\%$` },
            { type: 'write', text: 'the WHOLE decides the answer', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
If all outcomes are equally likely, the \textbf{probability} of an event $A$ is
\[ P(A) = \frac{\text{number of favorable outcomes}}{\text{total number of outcomes}}. \]
Always $0 \le P(A) \le 1$: $P = 0$ means impossible, $P = 1$ means certain.
\end{definition}
\begin{rule}[complement]
\[ P(\text{not } A) = 1 - P(A). \]
\end{rule}
\begin{example}
A bag has $4$ red, $5$ blue and $3$ green marbles. One marble is chosen at random. $P(\text{red}) = \frac{4}{12} = \frac{1}{3}$ and $P(\text{not green}) = 1 - \frac{3}{12} = \frac{3}{4}$.
\end{example}`,
      steps: [
        {
          say: r`Now the definition. When all outcomes are equally likely, the probability of an event is the number of favorable outcomes over the total number of outcomes. It is always between 0 and 1. A bag with 4 red, 5 blue and 3 green marbles: 12 in total, so the probability of red is $\frac{4}{12}$, which is $\frac{1}{3}$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`P(A) = \frac{\text{favorable}}{\text{total}}` },
            { type: 'box', color: RED },
            ...marbles('red', 4, 3),
            ...marbles('blue', 5, 1),
            ...marbles('green', 3, -1),
            { type: 'write', text: r`$P(\text{red}) = \frac{4}{12} = \frac{1}{3}$`, color: GREEN },
          ],
        },
        {
          say: r`Often it is faster to count what you do NOT want. The probability of an event not happening is one minus its probability. Use it: what is the probability that the marble is not green?`,
          board: [
            { type: 'formula', latex: r`P(\text{not } A) = 1 - P(A)` },
            { type: 'write', text: r`$P(\text{not green}) = \ ?$`, color: BLUE },
          ],
          check: {
            question: r`A bag has $4$ red, $5$ blue and $3$ green marbles. One marble is chosen at random. What is the probability that it is NOT green?`,
            choices: [r`$\frac{3}{4}$`, r`$\frac{1}{4}$`, r`$\frac{3}{9}$`, r`$\frac{9}{3}$`],
            answerIndex: 0,
            explanation: r`$P(\text{green}) = \frac{3}{12} = \frac{1}{4}$, so $P(\text{not green}) = 1 - \frac{1}{4} = \frac{3}{4}$; directly, $\frac{4 + 5}{12} = \frac{9}{12}$. The choice $\frac{3}{9}$ compares green with non-green instead of with the total.`,
          },
        },
      ],
    },
    /* 4. two-way tables */
    {
      materialLatex: r`\begin{rule}[reading a two-way table]
\begin{itemize}
\item A row or column \textbf{total} counts one category: $P(\text{sport}) = \frac{90}{200}$.
\item An inner \textbf{cell} counts "and": $P(\text{grade 10 and sport}) = \frac{60}{200}$.
\item For "or", add the cells that belong to at least one of the categories, each cell once:
\[ P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B). \]
\end{itemize}
\end{rule}
\begin{example}
Grade 10 or sport: the cells $60 + 60 + 30 = 150$, so the probability is $\frac{150}{200} = \frac{3}{4}$. With the formula: $\frac{120 + 90 - 60}{200} = \frac{150}{200}$.
\end{example}`,
      steps: [
        {
          say: r`How to read a two-way table. A total counts one category: sport players are 90 of 200. An inner cell counts two categories at once — an "and": tenth graders who play a sport, 60 of 200.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: TABLE },
            { type: 'write', text: r`total: $P(\text{sport}) = \frac{90}{200} = 0.45$` },
            { type: 'write', text: r`cell: $P(\text{grade 10 and sport}) = \frac{60}{200} = 0.3$` },
          ],
        },
        {
          say: r`"Or" means at least one. Grade 10 or sport: the whole grade 10 row, 120, plus the grade 9 sport players, 30. That is 150. If you add the row total 120 and the column total 90, the 60 tenth graders who play are counted twice — subtract them once.`,
          board: [
            { type: 'write', text: r`grade 10 or sport: $120 + 30 = 150$` },
            {
              type: 'formula',
              latex: r`P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)`,
            },
            {
              type: 'write',
              text: r`$\frac{120 + 90 - 60}{200} = \frac{150}{200} = \frac{3}{4}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`Using the table, a student is chosen at random from all $200$. What is the probability that the student is in grade $9$ or does not play a sport?`,
            choices: [r`$\frac{7}{10}$`, r`$\frac{19}{20}$`, r`$\frac{1}{4}$`, r`$\frac{2}{5}$`],
            answerIndex: 0,
            explanation: r`Grade 9: $80$; no sport but not grade 9: $60$. Total $80 + 60 = 140$, and $\frac{140}{200} = \frac{7}{10}$. The choice $\frac{19}{20} = \frac{80 + 110}{200}$ counts the $50$ students in both categories twice.`,
          },
        },
      ],
    },
    /* 5. conditional */
    {
      materialLatex: r`\begin{definition}
The \textbf{conditional probability} of $A$ given $B$ is the probability of $A$ when we know that $B$ happened:
\[ P(A \mid B) = \frac{n(A \text{ and } B)}{n(B)}. \]
In a two-way table, use only the row or column of $B$.
\end{definition}
\begin{example}
$P(\text{sport} \mid \text{grade 10}) = \frac{60}{120} = \frac{1}{2}$, while $P(\text{grade 10} \mid \text{sport}) = \frac{60}{90} = \frac{2}{3}$.
\end{example}
\begin{remark}
Words that signal a condition: "given that", "of those who", "among", "if the person chosen is". The group after these words is the denominator.
\end{remark}`,
      steps: [
        {
          say: r`The main idea of the lesson. A conditional probability "A given B" means: we already know the person is in group B, so we choose ONLY from group B. The denominator is the size of group B; the numerator is the part of B that also has A.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`P(A \mid B) = \frac{n(A \text{ and } B)}{n(B)}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: 'given / of those / among → that group is the whole',
              color: BLUE,
            },
          ],
        },
        {
          say: r`From our table: given a tenth grader, the probability of playing a sport is $\frac{60}{120}$, one half — use only the grade 10 row. Reverse it: given a sport player, the probability of being in grade 10 is $\frac{60}{90}$, two thirds — use only the sport column. Swap the condition, and the answer changes.`,
          board: [
            { type: 'formula', latex: TABLE },
            {
              type: 'write',
              text: r`$P(\text{sport} \mid \text{gr. 10}) = \frac{60}{120} = \frac{1}{2}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$P(\text{gr. 10} \mid \text{sport}) = \frac{60}{90} = \frac{2}{3}$`,
              color: GREEN,
            },
            { type: 'write', text: r`$P(A \mid B) \ne P(B \mid A)$`, color: RED },
          ],
        },
        {
          say: r`Your turn. Find the group after the word "given" — that is your whole.`,
          board: [
            { type: 'write', text: r`$P(\text{grade 9} \mid \text{no sport}) = \ ?$`, color: BLUE },
          ],
          check: {
            question: r`Using the table, a student who does not play a sport is chosen at random. What is the probability that the student is in grade $9$?`,
            choices: [r`$\frac{5}{11}$`, r`$\frac{5}{8}$`, r`$\frac{1}{4}$`, r`$\frac{11}{20}$`],
            answerIndex: 0,
            explanation: r`Only the "no sport" column counts: $110$ students, of whom $50$ are in grade $9$, so $\frac{50}{110} = \frac{5}{11}$. The choice $\frac{5}{8} = \frac{50}{80}$ reverses the condition, and $\frac{1}{4} = \frac{50}{200}$ uses the grand total.`,
          },
        },
      ],
    },
    /* 6. successive draws */
    {
      materialLatex: r`\begin{rule}[successive draws]
The probability that two things both happen, one after the other, is the product of the probabilities, the second one computed after the first has happened.
\begin{itemize}
\item \textbf{With replacement} the counts do not change.
\item \textbf{Without replacement} the total, and the count of the kind already drawn, drop by one.
\end{itemize}
\end{rule}
\begin{example}
A box has $5$ red and $3$ white pencils. Two are drawn at random without replacement.
\[ P(\text{both red}) = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}. \]
With replacement it would be $\frac{5}{8} \cdot \frac{5}{8} = \frac{25}{64}$.
\end{example}`,
      steps: [
        {
          say: r`Two draws in a row. A box has 5 red and 3 white pencils; we take two without putting the first back. A tree diagram shows it: the first red has probability $\frac{5}{8}$. Then only 4 red pencils remain out of 7, so the second red has probability $\frac{4}{7}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5$ red, $3$ white; two draws, no replacement`, color: BLUE },
            ...branch([-7, 0], [-2, 3], 'R 5/8', RED),
            ...branch([-7, 0], [-2, -3], 'W 3/8'),
            ...branch([-2, 3], [4, 5], 'R 4/7', RED),
            ...branch([-2, 3], [4, 1], 'W 3/7'),
          ],
        },
        {
          say: r`Multiply along the branches: $\frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56}$, which simplifies to $\frac{5}{14}$. With replacement, the second draw would again be $\frac{5}{8}$ and the answer $\frac{25}{64}$ — the SAT puts that in the choices as a trap.`,
          board: [
            {
              type: 'write',
              text: r`$P(\text{RR}) = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
            {
              type: 'write',
              text: r`with replacement: $\frac{5}{8} \cdot \frac{5}{8} = \frac{25}{64}$`,
              color: RED,
            },
          ],
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
A bag has $6$ red, $4$ blue and $10$ green marbles. $P(\text{blue}) = \frac{4}{20} = \frac{1}{5}$.
\end{example}
\begin{example}
In the survey table, $P(\text{grade 10 and no sport}) = \frac{60}{200} = \frac{3}{10}$.
\end{example}
\begin{example}[SAT hard]
A survey of $400$ people included $240$ adults and $160$ children. Of the adults, $25\%$ prefer juice; of the children, $50\%$ prefer juice. A person who prefers juice is chosen at random. Build the table: $0.25 \cdot 240 = 60$ adults and $0.5 \cdot 160 = 80$ children prefer juice, $140$ in total. So
\[ P(\text{child} \mid \text{juice}) = \frac{80}{140} = \frac{4}{7}. \]
\end{example}
\begin{example}
A bag has $4$ red and $6$ blue marbles. Two are drawn without replacement:
$P(\text{both blue}) = \frac{6}{10} \cdot \frac{5}{9} = \frac{30}{90} = \frac{1}{3}$.
\end{example}`,
      steps: [
        {
          say: r`The example ladder. First: 6 red, 4 blue and 10 green marbles. The total is 20, so the probability of blue is $\frac{4}{20}$, one fifth. Second: from the survey table, the probability that a random student is in grade 10 AND plays no sport is one cell over the grand total: $\frac{60}{200}$, three tenths.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $6$ red, $4$ blue, $10$ green`, color: BLUE },
            { type: 'write', text: r`$P(\text{blue}) = \frac{4}{20} = \frac{1}{5}$`, color: GREEN },
            { type: 'write', text: r`2) $P(\text{grade 10 and no sport})$`, color: BLUE },
            { type: 'write', text: r`one cell: $\frac{60}{200} = \frac{3}{10}$`, color: GREEN },
          ],
        },
        {
          say: r`Third, SAT-hard: no table is given — you build it. 400 people: 240 adults and 160 children. A quarter of the adults and half of the children prefer juice. So 60 adults and 80 children prefer juice, 140 in all.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $240$ adults, $160$ children`, color: BLUE },
            { type: 'write', text: r`juice: $25\%$ of adults, $50\%$ of children` },
            { type: 'write', text: r`adults: $0.25 \cdot 240 = 60$` },
            { type: 'write', text: r`children: $0.5 \cdot 160 = 80$` },
            { type: 'write', text: r`juice total: $140$`, color: GREEN },
          ],
        },
        {
          say: r`Now the question: a person who prefers juice is chosen at random. What is the probability that it is a child? The phrase "a person who prefers juice" is the condition — so what is the denominator?`,
          board: [
            { type: 'write', text: r`$P(\text{child} \mid \text{juice}) = \ ?$`, color: RED },
          ],
          check: {
            question: r`In the survey of $240$ adults and $160$ children, $25\%$ of the adults and $50\%$ of the children prefer juice. A person who prefers juice is chosen at random. What is the probability that the person is a child?`,
            choices: [r`$\frac{4}{7}$`, r`$\frac{1}{2}$`, r`$\frac{1}{5}$`, r`$\frac{2}{3}$`],
            answerIndex: 0,
            explanation: r`Only juice lovers count: $60 + 80 = 140$, of whom $80$ are children, so $\frac{80}{140} = \frac{4}{7}$. The choice $\frac{1}{2}$ is $P(\text{juice} \mid \text{child})$ — the reversed condition — and $\frac{1}{5} = \frac{80}{400}$ uses the grand total.`,
          },
        },
        {
          say: r`Fourth: 4 red and 6 blue marbles, two drawn without replacement. What is the probability that both are blue? First draw, then adjust both counts for the second draw, then multiply.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $4$ red, $6$ blue; two draws, no replacement`,
              color: BLUE,
            },
            { type: 'write', text: r`$P(\text{BB}) = \frac{6}{10} \cdot \frac{?}{?}$` },
          ],
          check: {
            question: r`A bag has $4$ red and $6$ blue marbles. Two marbles are drawn at random without replacement. What is the probability that both are blue?`,
            choices: [r`$\frac{1}{3}$`, r`$\frac{9}{25}$`, r`$\frac{3}{5}$`, r`$\frac{2}{15}$`],
            answerIndex: 0,
            explanation: r`$\frac{6}{10} \cdot \frac{5}{9} = \frac{30}{90} = \frac{1}{3}$. The choice $\frac{9}{25} = \frac{6}{10} \cdot \frac{6}{10}$ forgets that one blue marble is gone; $\frac{2}{15}$ is the probability that both are red.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: wrong denominator]
In a "given" question, divide by the total of the given group, not by the grand total: $P(\text{sport} \mid \text{grade 10}) = \frac{60}{120}$, not $\frac{60}{200}$.
\end{remark}
\begin{remark}[mistake 2: reversed condition]
$P(\text{grade 10} \mid \text{sport}) = \frac{60}{90}$ is a different number from $P(\text{sport} \mid \text{grade 10}) = \frac{60}{120}$.
\end{remark}
\begin{remark}[mistake 3: double counting]
For "or", subtract the overlap: $P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)$.
\end{remark}
\begin{remark}[mistake 4: replacement]
Without replacement, the second fraction has a smaller total: $\frac{5}{8} \cdot \frac{4}{7}$, not $\frac{5}{8} \cdot \frac{5}{8}$.
\end{remark}`,
      steps: [
        {
          say: r`The four traps of probability. One: the grand total in a "given" question — wrong whole. Two: the reversed condition — $\frac{60}{90}$ and $\frac{60}{120}$ answer different questions. Three: double counting in "or". Four: forgetting that without replacement the total drops.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`given grade 10: $\frac{60}{200}$ ✗ → $\frac{60}{120}$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$P(A \mid B)$ and $P(B \mid A)$ differ`, color: RED },
            { type: 'write', text: r`"or": subtract the overlap`, color: RED },
            {
              type: 'write',
              text: r`no replacement: $\frac{5}{8} \cdot \frac{4}{7}$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`A strategy that kills all four traps: before computing, say aloud "out of WHOM?" The answer to that question is your denominator. Then circle the cell or cells for the numerator.`,
          board: [
            { type: 'write', text: '"out of WHOM?" → denominator', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Final check, in typical SAT wording. Read carefully which group the person is chosen from.`,
          board: [{ type: 'formula', latex: TABLE }],
          check: {
            question: r`Using the table, if a student who plays a sport is chosen at random, what is the probability that the student is in grade $9$?`,
            choices: [r`$\frac{1}{3}$`, r`$\frac{3}{8}$`, r`$\frac{3}{20}$`, r`$\frac{9}{20}$`],
            answerIndex: 0,
            explanation: r`"Who plays a sport" is the condition: $90$ students, $30$ of them in grade $9$, so $\frac{30}{90} = \frac{1}{3}$. The choice $\frac{3}{8} = \frac{30}{80}$ reverses the condition, and $\frac{3}{20} = \frac{30}{200}$ uses the grand total.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $P(A) = \frac{\text{favorable}}{\text{total}}$; $P(\text{not } A) = 1 - P(A)$.
\item Two-way table: cells are "and"; for "or" add cells without double counting.
\item $P(A \mid B) = \frac{n(A \text{ and } B)}{n(B)}$: the given group is the whole.
\item Successive draws: multiply; without replacement the counts drop by one.
\end{itemize}
\textbf{Next topic:} inference from samples, where a sample proportion estimates a population proportion.`,
      steps: [
        {
          say: r`Let us sum up. Probability is favorable over total, and the complement is one minus the probability. In a two-way table, a cell is an "and"; for an "or", add cells without counting any twice.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'write',
              text: r`$P = \frac{\text{favorable}}{\text{total}}$, $P(\text{not } A) = 1 - P(A)$`,
            },
            { type: 'write', text: 'cell = "and"; "or" without double counting' },
          ],
        },
        {
          say: r`For "given", the given group becomes the whole: ask "out of whom?". For two draws, multiply, and without replacement reduce the counts. Well done — next we use sample proportions to estimate whole populations.`,
          board: [
            { type: 'formula', latex: r`P(A \mid B) = \frac{n(A \text{ and } B)}{n(B)}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`no replacement: $\frac{5}{8} \cdot \frac{4}{7}$`,
              color: GREEN,
            },
          ],
        },
      ],
    },
  ],
};
