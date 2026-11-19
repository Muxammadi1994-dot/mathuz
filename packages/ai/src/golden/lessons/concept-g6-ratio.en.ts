import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 6. Concept lesson: ratio and proportion, the main property of a proportion — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s2',
  conceptId: 'g6-ratio',
  locale: 'en',
  grade: 6,
  plan: {
    title: 'Ratio and Proportion',
    objectives: [
      'Write the ratio of two numbers and simplify it',
      'Justify the main property of a proportion and find an unknown term',
      'Divide a number in a given ratio',
      'Solve problems about recipes, paint mixtures, angles and so on using proportions',
    ],
    prerequisites: [
      'Simplifying fractions (GCD)',
      'Multiplying and dividing fractions',
      'Decimals',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: division and simplifying fractions',
        goal: 'Review writing a quotient as a fraction and simplifying by the GCD',
        keyPoints: ['12 ÷ 4 = 12/4 = 3', '18/24 = 3/4 (GCD = 6)'],
        exampleIdeas: ['15/35 = 3/7'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Scaling up a recipe',
        goal: 'Show the need to change quantities by the same factor',
        keyPoints: [
          'Plov for 4 people — 500 g of rice',
          'How much for 6 people?',
          'The idea "+2 people → +200 g" is wrong',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'What does a ratio show?',
        goal: 'Discover the meaning of a ratio and equal ratios using the boys and girls in a class',
        keyPoints: [
          '12 boys, 18 girls: 12 : 18 = 2 : 3',
          'For every 2 boys there are 3 girls',
          '2 : 3 = 4 : 6 = 6 : 9',
          '2 · 6 = 3 · 4',
        ],
        exampleIdeas: ['12 : 18 → 2 : 3'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'A proportion and its main property',
        goal: 'Definitions, proof of the main property, finding an unknown term',
        keyPoints: [
          'a : b = a/b',
          'a : b = c : d is a proportion',
          'Extremes and means',
          'ad = bc',
        ],
        exampleIdeas: ['3 : x = 9 : 12 → x = 4'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Two main methods',
        goal: 'Finding an unknown term and dividing a number in a ratio (the one-part method)',
        keyPoints: [
          'x : 8 = 5 : 4 → x = 10',
          '60 in the ratio 2 : 3: 1 part = 12',
          'The bar model',
        ],
        exampleIdeas: ['42 in the ratio 3 : 4 → 18 and 24'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Recipe → proportion with decimals → paint → angles → a problem about a difference',
        keyPoints: [
          '4 people — 500 g, 6 people — ?',
          '1.2 : x = 3 : 2.5',
          'Blue : yellow = 2 : 3, 4 l of blue',
          'The angles of a triangle are in the ratio 2 : 3 : 4',
          'Ratio 5 : 7, difference 18 — the sum?',
        ],
        exampleIdeas: ['750 g', 'x = 1', '6 l, 10 l in total', '40°, 60°, 80°', '108'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Swapping the order, different units, multiplying the wrong terms',
        keyPoints: ['boys : girls ≠ girls : boys', '50 cm : 2 m ≠ 25', 'In x : 8 = 5 : 4, x ≠ 2.5'],
        exampleIdeas: ['30 cm : 1.5 m = 1 : 5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull ratio and proportion together',
        keyPoints: [
          'A ratio is the quotient of two numbers, a : b = a/b.',
          'In a proportion, the product of the extremes equals the product of the means.',
          'Dividing a number in the ratio m : n: one part = number ÷ (m + n).',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A division can be written as a fraction: $12 \div 4 = \frac{12}{4} = 3$, $\ 3 \div 4 = \frac{3}{4} = 0.75$.

To simplify a fraction, we divide the numerator and the denominator by a common factor; if we divide by the greatest common divisor (GCD), the fraction is fully simplified in one step: GCD$(18,\ 24) = 6$, so $\frac{18}{24} = \frac{18 \div 6}{24 \div 6} = \frac{3}{4}$.`,
      steps: [
        {
          say: r`Hello! Today we'll study an idea that is used all the time in everyday life — ratio and proportion. First, let's recall what we know: a division can be written as a fraction. Twelve divided by four is twelve fourths, that is, three. Three divided by four is three fourths, zero point seven five.`,
          board: [
            { type: 'write', text: 'Division is a fraction', color: BLUE },
            {
              type: 'formula',
              latex: r`12 \div 4 = \frac{12}{4} = 3, \qquad 3 \div 4 = \frac{3}{4} = 0.75`,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's also recall simplifying fractions. Eighteen twenty-fourths: the GCD of eighteen and twenty-four is six. If we divide the numerator and the denominator by six, we're left with three fourths. This fraction can't be simplified any further.`,
          board: [
            { type: 'write', text: r`GCD$(18,\ 24) = 6$` },
            {
              type: 'formula',
              latex: r`\frac{18}{24} = \frac{18 \div 6}{24 \div 6} = \frac{3}{4}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Simplify fifteen thirty-fifths. What is the greatest number that divides both fifteen and thirty-five?`,
          board: [{ type: 'write', text: r`$\frac{15}{35} = \ ?$`, color: RED }],
          check: {
            question: r`Simplify the fraction $\frac{15}{35}$:`,
            choices: [r`$\frac{3}{7}$`, r`$\frac{5}{7}$`, r`$\frac{1}{2}$`, r`$\frac{3}{5}$`],
            answerIndex: 0,
            explanation: r`GCD$(15,\ 35) = 5$: $\ \frac{15 \div 5}{35 \div 5} = \frac{3}{7}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A cook uses $500$ g of rice for plov for $4$ people. If there are $6$ guests, how much rice is needed?
\end{example}
Sometimes people think: "$2$ more people — let's add $200$ g". But the amount of rice per person must stay the same. However many times the number of people increases, the rice must increase by the same factor. To compare quantities like this, we need the idea of a \textbf{ratio}.`,
      steps: [
        {
          say: r`Now a real-life problem. A cook uses five hundred grams of rice for plov for four people. Today there are six guests. How much rice is needed? Some people think: two more people — let's add two hundred grams. Is that right?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A plov recipe', color: BLUE },
            { type: 'write', text: r`$4$ people — $500$ g of rice` },
            { type: 'write', text: r`$6$ people — $\ ?$ g`, color: RED },
          ],
        },
        {
          say: r`What matters is that each person's share stays the same. If four people get five hundred grams, one person gets one hundred twenty-five grams. However many times the number of people increases, the rice must increase by the same factor. Comparing quantities this way is a ratio. That's what we'll study today.`,
          board: [
            { type: 'write', text: r`$1$ person: $500 \div 4 = 125$ g` },
            { type: 'write', text: 'Same number of times!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`A class has $12$ boys and $18$ girls. The ratio of the number of boys to the number of girls is:
\[ 12 : 18 = \frac{12}{18} = \frac{2}{3}, \quad \text{that is, } 12 : 18 = 2 : 3. \]
This means: if we split the class into $6$ identical groups, each group has $2$ boys and $3$ girls — "for every $2$ boys there are $3$ girls".

Equal ratios: $2 : 3 = 4 : 6 = 6 : 9$. Notice: $2 \cdot 6 = 3 \cdot 4 = 12$, $\ 2 \cdot 9 = 3 \cdot 6 = 18$ — the cross products are equal.`,
      steps: [
        {
          say: r`Let's see for ourselves what a ratio shows. A class has twelve boys and eighteen girls. We split them into six identical groups. Each group gets two boys and three girls. I'll draw one group on the board: two blue squares are the boys, three red ones are the girls.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$12$ boys, $\ 18$ girls → $6$ groups`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, 0],
                [-4, 0],
                [-4, 2],
                [-6, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-3.5, 0],
                [-1.5, 0],
                [-1.5, 2],
                [-3.5, 2],
              ],
            },
            { type: 'line', from: [-6, -0.5], to: [-1.5, -0.5], color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, 0],
                [2, 0],
                [2, 2],
                [0, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [2.5, 0],
                [4.5, 0],
                [4.5, 2],
                [2.5, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [5, 0],
                [7, 0],
                [7, 2],
                [5, 2],
              ],
            },
            { type: 'line', from: [0, -0.5], to: [7, -0.5], color: RED },
            { type: 'write', text: r`Each group: $2$ boys, $\ 3$ girls` },
          ],
        },
        {
          say: r`So the ratio of twelve to eighteen equals the ratio of two to three. We simplified it like a fraction! Now let's write some equal ratios: two to three, four to six, six to nine. Notice something interesting: two times six is twelve, and three times four is also twelve. The cross products came out equal.`,
          board: [
            { type: 'formula', latex: r`12 : 18 = \frac{12}{18} = \frac{2}{3}` },
            { type: 'write', text: r`$2 : 3 = 4 : 6 = 6 : 9$` },
            { type: 'write', text: r`$2 \cdot 6 = 3 \cdot 4 = 12$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now on your own. The soccer club has fifteen members, and the chess club has twenty-five. Write the ratio of the number of soccer players to the number of chess players in simplest form.`,
          board: [{ type: 'write', text: r`$15 : 25 = \ ?$`, color: RED }],
          check: {
            question: r`Simplify the ratio $15 : 25$:`,
            choices: [r`$5 : 3$`, r`$3 : 5$`, r`$1 : 10$`, r`$3 : 4$`],
            answerIndex: 1,
            explanation: r`Divide both terms by $5$: $15 : 25 = 3 : 5$. $\ 5 : 3$ is the reverse order — that's the ratio of chess players to soccer players.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
The quotient of two numbers is called their \textbf{ratio}: $a : b = \frac{a}{b}$ ($b \ne 0$). An equality of two ratios is called a \textbf{proportion}:
\[ a : b = c : d \quad \text{or} \quad \frac{a}{b} = \frac{c}{d}. \]
$a$ and $d$ are the \textbf{extremes}, and $b$ and $c$ are the \textbf{means}.
\end{definition}
\begin{theorem}[the main property of a proportion]
In a true proportion, the product of the extremes equals the product of the means: $ad = bc$.
\end{theorem}
\begin{proof}
Multiply both sides of $\frac{a}{b} = \frac{c}{d}$ by $bd$: $\frac{a}{b} \cdot bd = \frac{c}{d} \cdot bd$, that is, $ad = cb$.
\end{proof}
The converse is also true: if $ad = bc$ (with nonzero numbers), then $a : b = c : d$. This gives the rule for finding an unknown term: an extreme equals the product of the means divided by the other extreme; a mean equals the product of the extremes divided by the other mean. For example, $3 : x = 9 : 12$ gives $9x = 36$, $x = 4$.`,
      steps: [
        {
          say: r`Now the precise definitions. The quotient of two numbers is called their ratio. The ratio of a to b is the fraction a over b. And an equality of two ratios is called a proportion: the ratio of a to b equals the ratio of c to d.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ratio and proportion', color: BLUE },
            { type: 'formula', latex: r`a : b = \frac{a}{b} \quad (b \ne 0)` },
            { type: 'formula', latex: r`a : b = c : d` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`In a proportion, a and d stand at the ends — they are the extremes. b and c are in the middle — they are the means. The pattern we discovered is now a theorem: the product of the extremes equals the product of the means.`,
          board: [
            { type: 'write', text: r`$a,\ d$ — the extremes`, color: BLUE },
            { type: 'write', text: r`$b,\ c$ — the means`, color: GREEN },
            { type: 'formula', latex: r`a \cdot d = b \cdot c` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The proof is very short. Write the proportion as an equality of fractions. Multiply both sides by b times d. On the left, b cancels, leaving a d. On the right, d cancels, leaving c b. Proved! This gives the rule for finding an unknown term: for example, if three to x equals nine to twelve, then nine x equals thirty-six.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{a}{b} \cdot bd = \frac{c}{d} \cdot bd \ \Rightarrow \ ad = cb`,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$3 : x = 9 : 12$ → $9x = 3 \cdot 12$` },
          ],
        },
        {
          say: r`Find x on your own. If nine x equals thirty-six, what is x? Check your answer by substituting it into the proportion.`,
          board: [{ type: 'write', text: r`$3 : x = 9 : 12$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`In the proportion $3 : x = 9 : 12$, what is $x$?`,
            choices: ['$4$', '$36$', r`$2.25$`, '$8$'],
            answerIndex: 0,
            explanation: r`$9x = 3 \cdot 12 = 36$, $\ x = 4$. Check: $3 : 4 = 0.75$ and $9 : 12 = 0.75$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[finding an unknown term]
If $x : 8 = 5 : 4$, then by the main property $4x = 8 \cdot 5$, $\ x = \frac{40}{4} = 10$.
\end{rule}
\begin{rule}[dividing a number in the ratio $m : n$]
The number is divided into $m + n$ equal parts: one part $= \frac{\text{number}}{m + n}$; the pieces are $m$ parts and $n$ parts.
\end{rule}
For example, let's divide $60$ in the ratio $2 : 3$: $2 + 3 = 5$ parts, one part is $60 \div 5 = 12$, the pieces are $2 \cdot 12 = 24$ and $3 \cdot 12 = 36$. Check: $24 + 36 = 60$, $\ 24 : 36 = 2 : 3$.`,
      steps: [
        {
          say: r`Now the two main methods. The first is finding an unknown term. The ratio of x to eight equals the ratio of five to four. The product of the extremes is four x, the product of the means is forty. x equals ten.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) An unknown term', color: BLUE },
            { type: 'formula', latex: r`x : 8 = 5 : 4 \ \Rightarrow \ 4x = 40, \ \ x = 10` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second method is dividing a number in a ratio. Let's divide sixty in the ratio two to three. Two parts and three parts — five parts in total. I divide the bar into five equal pieces. One part is sixty divided by five, twelve. The pieces are twenty-four and thirty-six.`,
          board: [
            { type: 'write', text: r`2) $60$ in the ratio $2 : 3$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [5, -2],
                [5, 0],
                [-5, 0],
              ],
            },
            { type: 'line', from: [-3, -2], to: [-3, 0] },
            { type: 'line', from: [-1, -2], to: [-1, 0], color: RED },
            { type: 'line', from: [1, -2], to: [1, 0] },
            { type: 'line', from: [3, -2], to: [3, 0] },
            { type: 'point', at: [-3, -3], label: '24' },
            { type: 'point', at: [2, -3], label: '36' },
            { type: 'write', text: r`One part: $60 \div (2 + 3) = 12$` },
            { type: 'write', text: r`$2 \cdot 12 = 24$, $\ 3 \cdot 12 = 36$`, color: GREEN },
          ],
        },
        {
          say: r`Now you: divide forty-two in the ratio three to four. First find how many parts there are in total, then one part.`,
          board: [{ type: 'write', text: r`$42$ in the ratio $3 : 4$`, color: RED }],
          check: {
            question: r`Divide $42$ in the ratio $3 : 4$:`,
            choices: [r`$18$ and $24$`, r`$21$ and $21$`, r`$14$ and $28$`, r`$12$ and $30$`],
            answerIndex: 0,
            explanation: r`$3 + 4 = 7$ parts, one part is $42 \div 7 = 6$: $\ 3 \cdot 6 = 18$, $\ 4 \cdot 6 = 24$. Check: $18 + 24 = 42$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Plov for $4$ people needs $500$ g of rice. How much is needed for $6$ people?
\end{example}
\begin{solution}
The number of people and the rice change by the same factor: $4 : 6 = 500 : x$, $\ 4x = 3000$, $\ x = 750$ g.
\end{solution}
\begin{example}
Find $x$ from the proportion $1.2 : x = 3 : 2.5$.
\end{example}
\begin{solution}
$3x = 1.2 \cdot 2.5 = 3$, $\ x = 1$.
\end{solution}
\begin{example}
To get green paint, blue and yellow paint are mixed in the ratio $2 : 3$. How much yellow paint is needed for $4$ l of blue? How much green paint do we get in total?
\end{example}
\begin{solution}
$2 : 3 = 4 : x$, $\ 2x = 12$, $\ x = 6$ l of yellow. In total $4 + 6 = 10$ l.
\end{solution}
\begin{example}
The angles of a triangle are in the ratio $2 : 3 : 4$. Find the angles.
\end{example}
\begin{solution}
$2 + 3 + 4 = 9$ parts, and the angles add up to $180^\circ$: one part is $20^\circ$. The angles are $40^\circ$, $60^\circ$, $80^\circ$.
\end{solution}
\begin{example}[exam level]
The ratio of two numbers is $5 : 7$, and their difference is $18$. Find the sum of the numbers.
\end{example}
\begin{solution}
The numbers are $5k$ and $7k$: $7k - 5k = 2k = 18$, $\ k = 9$. The numbers are $45$ and $63$, and their sum is $108$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is the plov from the beginning of the lesson. The number of people and the rice change by the same factor, so the ratio of four to six equals the ratio of five hundred to x. Four x is three thousand, x is seven hundred fifty grams. We added not two hundred, but two hundred fifty grams!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $4 : 6 = 500 : x$`, color: BLUE },
            { type: 'write', text: r`$4x = 6 \cdot 500 = 3000$, $\ x = 750$ g`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second is a proportion with decimals. The ratio of one point two to x equals the ratio of three to two point five. The rule is the same: the product of the extremes equals the product of the means. Find x.`,
          board: [{ type: 'write', text: r`2) $1.2 : x = 3 : 2.5$`, color: RED }],
          check: {
            question: r`If $1.2 : x = 3 : 2.5$, what is $x$?`,
            choices: ['$1$', r`$6.25$`, r`$0.9$`, r`$1.44$`],
            answerIndex: 0,
            explanation: r`The means: $3 \cdot x$; the extremes: $1.2 \cdot 2.5 = 3$. $\ 3x = 3$, $\ x = 1$.`,
          },
        },
        {
          say: r`The third is paint. Blue and yellow are mixed in the ratio two to three, and there are four liters of blue paint. Two to three equals four to x: x is six liters of yellow. Ten liters of green paint in total. The fourth: the angles of a triangle are in the ratio two to three to four. That's nine parts in total, the angles add up to one hundred eighty degrees, so one part is twenty degrees.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $2 : 3 = 4 : x$, $\ x = 6$ l; $10$ l in total`,
              color: BLUE,
            },
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [5, -5],
                [-1.5, 1],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'write',
              text: r`4) $2 : 3 : 4$, $\ 9$ parts, $\ 180^\circ \div 9 = 20^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`$40^\circ$, $\ 60^\circ$, $\ 80^\circ$`, color: GREEN },
            { type: 'write', text: r`Check: $40 + 60 + 80 = 180$` },
          ],
        },
        {
          say: r`And an exam-level problem. The ratio of two numbers is five to seven, and their difference is eighteen. Let's call the numbers five k and seven k — then their ratio is definitely five to seven. The difference is two k, so two k equals eighteen.`,
          board: [
            { type: 'write', text: r`5) $a : b = 5 : 7$, $\ b - a = 18$`, color: BLUE },
            { type: 'write', text: r`$a = 5k$, $\ b = 7k$` },
            { type: 'write', text: r`$7k - 5k = 2k = 18$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now find k, then both numbers and their sum. Careful: the question asks not for the numbers themselves, but for their sum.`,
          board: [{ type: 'write', text: r`$k = \ ?$, $\ a + b = \ ?$`, color: RED }],
          check: {
            question: r`The sum of two numbers whose ratio is $5 : 7$ and whose difference is $18$:`,
            choices: ['$108$', '$12$', '$63$', '$216$'],
            answerIndex: 0,
            explanation: r`$k = 9$: the numbers are $45$ and $63$; $\ 45 + 63 = 108$. Or in one step: $12k = 12 \cdot 9 = 108$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Swapping the order of a ratio. "The ratio of the number of boys to the number of girls" is $12 : 18 = 2 : 3$; $\ 3 : 2$ is the ratio of girls to boys — a different number.
\end{remark}
\begin{remark}[mistake 2]
Comparing quantities in different units: "$50$ cm $: 2$ m $= 25$" is \emph{wrong}. First convert to the same unit: $50$ cm $: 200$ cm $= 1 : 4$.
\end{remark}
\begin{remark}[mistake 3]
Multiplying the wrong terms of a proportion: from $x : 8 = 5 : 4$, "$x = \frac{5 \cdot 4}{8} = 2.5$" is \emph{wrong}. The extremes are $x$ and $4$, the means are $8$ and $5$: $4x = 40$, $\ x = 10$. Always check the answer by substituting it into the proportion: $10 : 8 = 1.25 = 5 : 4$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is swapping the order. The ratio of boys to girls is two to three, but the ratio of girls to boys is three to two — that's a different number! Write the ratio in the order given in the question. The second mistake is different units. The ratio of fifty centimeters to two meters is not twenty-five: first we convert two meters to two hundred centimeters, and the ratio is one to four.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`boys : girls $= 2 : 3$; girls : boys $= 3 : 2$`, color: BLUE },
            { type: 'write', text: r`$50$ cm $: 2$ m $= 25$ ✗`, color: RED },
            { type: 'write', text: r`$50$ cm $: 200$ cm $= 1 : 4$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is multiplying the wrong terms. If the ratio of x to eight equals the ratio of five to four, some people divide five times four by eight and say two point five. No! x and four are the extremes — they are multiplied as a pair. The correct answer is ten. Always check the answer by substituting it into the proportion.`,
          board: [
            { type: 'write', text: r`$x : 8 = 5 : 4$: $\ x = \frac{5 \cdot 4}{8}$ ✗`, color: RED },
            { type: 'write', text: r`$4x = 8 \cdot 5$, $\ x = 10$ ✓`, color: GREEN },
            {
              type: 'write',
              text: 'Check: substitute the answer into the proportion',
              color: BLUE,
            },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Let's test ourselves. Find the ratio of thirty centimeters to one point five meters. Be careful with the units!`,
          board: [{ type: 'write', text: r`$30$ cm $: 1.5$ m $= \ ?$`, color: RED }],
          check: {
            question: r`The ratio of $30$ cm to $1.5$ m:`,
            choices: [r`$20 : 1$`, r`$1 : 5$`, r`$2 : 1$`, r`$1 : 50$`],
            answerIndex: 1,
            explanation: r`$1.5$ m $= 150$ cm: $\ 30 : 150 = 1 : 5$. $\ 20 : 1$ is what you get by computing $30 : 1.5$ without converting the units.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A ratio is the quotient of two numbers: $a : b = \frac{a}{b}$; it can be simplified like a fraction.
\item A proportion: $a : b = c : d$; the main property: $ad = bc$.
\item An unknown term: $x : b = c : d \Rightarrow x = \frac{bc}{d}$.
\item Dividing a number in the ratio $m : n$: one part $= \frac{\text{number}}{m + n}$.
\item The quantities must be in the same unit, and the ratio must be written in the order given in the question.
\end{itemize}
\textbf{Next topics:} direct and inverse proportionality, scale, percentages.`,
      steps: [
        {
          say: r`Let's sum up. A ratio is the quotient of two numbers, and we simplify it like a fraction. A proportion is an equality of two ratios, and in it the product of the extremes equals the product of the means. To divide a number in a ratio, we first find one part.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`a : b = c : d \ \Leftrightarrow \ ad = bc` },
            { type: 'box', color: RED },
            { type: 'write', text: r`In the ratio $m : n$: one part $=$ number $\div (m + n)$` },
          ],
        },
        {
          say: r`Ratios are everywhere: in recipes, on maps, in mixing paint, in sports results. In the next lesson we'll study direct and inverse proportionality. In the exercises, don't forget two things: the units must be the same, and check the answer by substituting it into the proportion. Good luck!`,
          board: [
            { type: 'write', text: 'Next: direct and inverse proportionality' },
            { type: 'write', text: 'Same units? Did you check?', color: GREEN },
          ],
        },
      ],
    },
  ],
};
