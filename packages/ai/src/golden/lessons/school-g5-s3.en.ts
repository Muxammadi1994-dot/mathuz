import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type Pt = [number, number];
/** A strip at height y, divided into n equal parts (x from −6 to 6). */
const strip = (y: number, n: number) => [
  {
    type: 'polygon' as const,
    points: [[-6, y] as Pt, [6, y] as Pt, [6, y + 1] as Pt, [-6, y + 1] as Pt],
  },
  ...Array.from({ length: n - 1 }, (_, i) => ({
    type: 'line' as const,
    from: [-6 + (12 * (i + 1)) / n, y] as Pt,
    to: [-6 + (12 * (i + 1)) / n, y + 1] as Pt,
  })),
];

/** Grade 5. Fractions: simplifying, comparing, adding and subtracting — golden lesson model. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s3',
  locale: 'en',
  grade: 5,
  plan: {
    title: 'Fractions: simplifying, comparing, adding and subtracting',
    objectives: [
      'Can explain the basic property of a fraction',
      'Can simplify a fraction to its simplest form using the GCF',
      'Can compare fractions by writing them with a common denominator (LCM)',
      'Can add and subtract fractions with different denominators',
      'Can solve real-life problems with fractions (pizza, books, ribbons)',
    ],
    prerequisites: [
      'Fractions: numerator and denominator',
      'GCF and LCM',
      'Finding a fraction of a number',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: fractions, GCF and LCM',
        goal: 'Refresh the ideas of numerator, denominator, GCF and LCM',
        keyPoints: [
          'Denominator — how many equal parts the whole is split into; numerator — how many parts are taken',
          'GCF(24, 36) = 12, LCM(4, 6) = 12',
        ],
        exampleIdeas: ['3/8 — 3 of the 8 parts of a strip'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Who ate more?',
        goal: 'Show the need to compare and add fractions with different denominators',
        keyPoints: ['Ali ate 3/4, Vali ate 5/7 — who ate more?', 'What is a half plus a third?'],
        exampleIdeas: ['3/4 and 5/7', '1/2 + 1/3'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Equivalent fractions',
        goal: 'See that the same amount can be written as different fractions',
        keyPoints: [
          '1/2 = 2/4 = 4/8 on strips',
          'Numerator and denominator multiplied by the same number',
        ],
        exampleIdeas: ['1/2 = 5/10'],
      },
      {
        id: 'reduce',
        kind: 'define',
        title: 'The basic property and simplifying',
        goal: 'The basic property of a fraction, simplifying with the GCF, changing to a new denominator',
        keyPoints: [
          'a/b = (a·k)/(b·k)',
          'Simplifying — dividing the numerator and denominator by a common factor',
          'Dividing by the GCF gives the simplest form in one step',
          'Changing to a new denominator: 3/4 = 15/20',
        ],
        exampleIdeas: ['24/36 = 2/3', '24/36 = 12/18 = 6/9 = 2/3'],
      },
      {
        id: 'compare',
        kind: 'method',
        title: 'Comparing fractions',
        goal: 'Three cases: equal denominators, equal numerators, both different',
        keyPoints: [
          'Equal denominators — the larger numerator gives the larger fraction',
          'Equal numerators — the smaller denominator gives the larger fraction',
          'Both different — common denominator (LCM)',
        ],
        exampleIdeas: ['5/9 > 4/9', '3/5 > 3/8', '3/4 > 5/7 (21/28 > 20/28)'],
      },
      {
        id: 'add',
        kind: 'method',
        title: 'Adding and subtracting',
        goal: 'The method for adding and subtracting fractions with different denominators',
        keyPoints: [
          'Common denominator — the LCM of the denominators',
          'Multipliers for each fraction',
          'Add/subtract the numerators, the denominator stays the same',
          'Simplify the answer',
        ],
        exampleIdeas: ['1/2 + 1/3 = 5/6', '5/6 − 1/4 = 7/12'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: simplifying → comparing → adding → three fractions → word problem',
        keyPoints: [
          'Simplifying',
          'Comparing',
          'Adding and simplifying',
          'An expression with three fractions',
          'The book problem',
        ],
        exampleIdeas: [
          '18/24 = 3/4',
          '5/8 > 7/12',
          '3/10 + 7/15 = 23/30',
          '5/6 + 3/10 − 2/15 = 1',
          '2/5 and 1/3 read → 4/15 left, 40 of 150 pages',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Adding numerators to numerators and denominators to denominators',
          'Thinking 1/5 > 1/3',
          'Subtracting the same number from the numerator and denominator',
        ],
        exampleIdeas: ['1/2 + 1/3 ≠ 2/5', '1/5 < 1/3', '5/7 ≠ 3/5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main rules together and link them to the next topics',
        keyPoints: [
          'Multiplying or dividing the numerator and denominator by the same non-zero number does not change a fraction; dividing by the GCF simplifies it in one step.',
          'With equal denominators the fraction with the larger numerator is larger; otherwise we write the fractions over the LCM of the denominators and compare.',
          'To add or subtract fractions with different denominators, first write them with a common denominator, then add or subtract the numerators and simplify the answer.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`In the fraction $\frac{3}{8}$, $8$ is the \textbf{denominator}: it shows how many equal parts the whole is divided into; $3$ is the \textbf{numerator}: it shows how many parts are taken.
\begin{remark}
A fraction whose numerator is smaller than its denominator is a \textbf{proper fraction} ($\frac{3}{8} < 1$); a fraction whose numerator is greater than or equal to its denominator is an \textbf{improper fraction} ($\frac{9}{8} > 1$).
\end{remark}
We need two more ideas today: $\text{GCF}(24, 36) = 12$ — the largest number that divides both; $\text{LCM}(4, 6) = 12$ — the smallest number divisible by both.`,
      steps: [
        {
          say: r`Hello! Today we learn three important tools for working with fractions. First, let's remember: if we split a strip into eight equal parts and take three, that's three eighths. The bottom number is the denominator, the top one is the numerator.`,
          board: [
            { type: 'write', text: r`$\frac{3}{8}$: $3$ of $8$ equal parts`, color: BLUE },
            ...strip(-3, 8),
            { type: 'line', from: [-6, -2], to: [-1.5, -2], color: RED },
            { type: 'write', text: '$3$ — numerator, $8$ — denominator' },
          ],
        },
        {
          say: r`We'll need two old friends as well: the GCF and the LCM. The GCF of twenty-four and thirty-six is twelve. The LCM of four and six is also twelve. Today the GCF simplifies fractions, and the LCM gives us a common denominator.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\text{GCF}(24, 36) = 12$`, color: BLUE },
            { type: 'write', text: r`$\text{LCM}(4, 6) = 12$`, color: BLUE },
          ],
        },
        {
          say: r`Let's check. What is the LCM of eight and twelve? Write out the multiples of eight: eight, sixteen, twenty-four...`,
          board: [{ type: 'write', text: r`$\text{LCM}(8, 12) = \ ?$`, color: RED }],
          check: {
            question: r`Find $\text{LCM}(8, 12)$.`,
            choices: ['$24$', '$96$', '$4$', '$48$'],
            answerIndex: 0,
            explanation: r`Multiples of $8$: $8, 16, 24, \dots$; $24$ is the first one divisible by $12$. $96 = 8 \cdot 12$ is a common multiple, but not the lowest.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[pizza]
Ali ate $\frac{3}{4}$ of one pizza, and Vali ate $\frac{5}{7}$ of another identical pizza. Who ate more?
\end{example}
\begin{example}[cake]
Mum gave $\frac{1}{2}$ of a cake to the guests and $\frac{1}{3}$ to the neighbours. What fraction of the cake did she give away?
\end{example}
The denominators are different, so the pieces are different sizes. To compare and add such fractions, we first have to turn them into \textbf{pieces of the same size}.`,
      steps: [
        {
          say: r`Now a real-life question. Ali ate three quarters of a pizza, and Vali ate five sevenths of an identical pizza. Who ate more? The pieces are different sizes — quarters and sevenths. It's hard to tell just by looking!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Ali: $\frac{3}{4}$, Vali: $\frac{5}{7}$. Who ate more?`,
              color: BLUE,
            },
            { type: 'circle', center: [-4, -2], r: 3 },
            { type: 'line', from: [-7, -2], to: [-1, -2] },
            { type: 'line', from: [-4, -5], to: [-4, 1] },
            { type: 'circle', center: [4, -2], r: 3 },
          ],
        },
        {
          say: r`Second question: half a cake went to the guests and a third to the neighbours. How much was given away altogether? We can't add a half and a third directly. Today we'll learn how to do it.`,
          board: [
            { type: 'write', text: r`$\frac{1}{2} + \frac{1}{3} = \ ?$`, color: RED },
            { type: 'write', text: 'First make the pieces the same size!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Take three identical strips. Divide the first into $2$ equal parts, the second into $4$, and the third into $8$. $1$ part of the first, $2$ parts of the second and $4$ parts of the third are exactly the same length:
\[ \frac{1}{2} = \frac{2}{4} = \frac{4}{8}. \]
Notice: to get $\frac{2}{4}$ we multiplied the numerator and denominator of $\frac{1}{2}$ by $2$, and for $\frac{4}{8}$ by $4$. The pieces got smaller, but there are that many times more of them — the amount did not change.`,
      steps: [
        {
          say: r`Let's find the pattern ourselves. I'll draw three identical strips. I'll split the first into two, the second into four and the third into eight parts. On each one I'll mark half in red.`,
          board: [
            { type: 'newPage' },
            ...strip(3, 2),
            { type: 'line', from: [-6, 4], to: [0, 4], color: RED },
            ...strip(0, 4),
            { type: 'line', from: [-6, 1], to: [0, 1], color: RED },
            ...strip(-3, 8),
            { type: 'line', from: [-6, -2], to: [0, -2], color: RED },
          ],
        },
        {
          say: r`Look, the red parts are the same length! One half, two quarters, four eighths — the same amount. The numerator and denominator were multiplied by two and by four, but the fraction didn't change. The pieces got smaller, but there are more of them.`,
          board: [
            { type: 'formula', latex: r`\frac{1}{2} = \frac{2}{4} = \frac{4}{8}` },
            {
              type: 'write',
              text: r`$\frac{1 \cdot 2}{2 \cdot 2} = \frac{2}{4}$, $\ \frac{1 \cdot 4}{2 \cdot 4} = \frac{4}{8}$`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now it's your turn. One half equals how many tenths? The numerator must be multiplied by the same number as the denominator.`,
          board: [{ type: 'write', text: r`$\frac{1}{2} = \frac{?}{10}$`, color: RED }],
          check: {
            question: r`$\frac{1}{2} = \frac{?}{10}$. Which number replaces the question mark?`,
            choices: ['$5$', '$1$', '$9$', '$2$'],
            answerIndex: 0,
            explanation: r`The denominator was multiplied by $5$ ($2 \cdot 5 = 10$), so the numerator is too: $1 \cdot 5 = 5$. So $\frac{1}{2} = \frac{5}{10}$.`,
          },
        },
      ],
    },
    /* 4. reduce */
    {
      materialLatex: r`\begin{property}[the basic property of a fraction]
If we multiply or divide the numerator and denominator of a fraction by the same non-zero number, the value of the fraction does not change:
\[ \frac{a}{b} = \frac{a \cdot k}{b \cdot k}. \]
\end{property}
\begin{definition}
Dividing the numerator and denominator by a common factor is called \textbf{simplifying} (cancelling) the fraction. If the numerator and denominator are coprime, the fraction is in its \textbf{simplest form}.
\end{definition}
\begin{example}
$\frac{24}{36}$: $\text{GCF}(24, 36) = 12$, so $\frac{24}{36} = \frac{24 \div 12}{36 \div 12} = \frac{2}{3}$.

You can also do it step by step: $\frac{24}{36} = \frac{12}{18} = \frac{6}{9} = \frac{2}{3}$.
\end{example}
\begin{remark}
The same property lets us \textbf{change a fraction to a new denominator}: $\frac{3}{4} = \frac{3 \cdot 5}{4 \cdot 5} = \frac{15}{20}$. Here $5$ is the multiplier.
\end{remark}`,
      steps: [
        {
          say: r`Now let's write what we found as a rule. If we multiply or divide the numerator and denominator by the same number, the fraction doesn't change. This is the basic property of a fraction — the foundation of today's lesson.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The basic property of a fraction', color: BLUE },
            { type: 'formula', latex: r`\frac{a}{b} = \frac{a \cdot k}{b \cdot k}, \quad k \ne 0` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`When we divide, it's called simplifying. Twenty-four thirty-sixths can be simplified step by step: by two, by two again, by three. But the GCF is twelve, and dividing by it gives two thirds in one step!`,
          board: [
            { type: 'write', text: r`$\frac{24}{36} = \frac{12}{18} = \frac{6}{9} = \frac{2}{3}$` },
            {
              type: 'write',
              text: r`With the GCF: $\frac{24 \div 12}{36 \div 12} = \frac{2}{3}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`When we multiply, we change the fraction to a new denominator. To write three quarters with denominator twenty, we multiply the numerator and denominator by five: fifteen twentieths. Now try simplifying!`,
          board: [
            {
              type: 'write',
              text: r`$\frac{3}{4} = \frac{3 \cdot 5}{4 \cdot 5} = \frac{15}{20}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\frac{30}{45} = \ ?$`, color: RED },
          ],
          check: {
            question: r`Write $\frac{30}{45}$ in its simplest form.`,
            choices: [r`$\frac{2}{3}$`, r`$\frac{6}{9}$`, r`$\frac{3}{5}$`, r`$\frac{10}{15}$`],
            answerIndex: 0,
            explanation: r`$\text{GCF}(30, 45) = 15$: $\frac{30 \div 15}{45 \div 15} = \frac{2}{3}$. $\frac{6}{9}$ and $\frac{10}{15}$ are equal too, but they can still be simplified.`,
          },
        },
      ],
    },
    /* 5. compare */
    {
      materialLatex: r`\begin{rule}[comparing fractions]
\begin{enumerate}
\item \textbf{Same denominators:} the fraction with the larger numerator is larger: $\frac{5}{9} > \frac{4}{9}$.
\item \textbf{Same numerators:} the fraction with the smaller denominator is larger: $\frac{3}{5} > \frac{3}{8}$ — the whole is split into fewer parts, so each part is bigger.
\item \textbf{Both different:} write the fractions with a common denominator (the LCM of the denominators) and use case 1.
\end{enumerate}
\end{rule}
\begin{example}
$\frac{3}{4}$ and $\frac{5}{7}$: $\text{LCM}(4, 7) = 28$. $\frac{3}{4} = \frac{21}{28}$, $\frac{5}{7} = \frac{20}{28}$. $\frac{21}{28} > \frac{20}{28}$, so $\frac{3}{4} > \frac{5}{7}$ — Ali ate more.
\end{example}`,
      steps: [
        {
          say: r`Now comparing. There are three cases. If the denominators are the same, the pieces are the same, so more pieces means bigger: five ninths is bigger. If the numerators are the same, the smaller denominator wins, because a fifth of a pizza is bigger than an eighth.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Comparing', color: BLUE },
            { type: 'write', text: r`1) $\frac{5}{9} > \frac{4}{9}$ — same denominators` },
            { type: 'write', text: r`2) $\frac{3}{5} > \frac{3}{8}$ — same numerators` },
            { type: 'write', text: '3) different → common denominator (LCM)', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now Ali and Vali. The LCM of four and seven is twenty-eight. We multiply three quarters by seven and five sevenths by four: twenty-one twenty-eighths and twenty twenty-eighths. Twenty-one is bigger — Ali ate more!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\text{LCM}(4, 7) = 28$` },
            {
              type: 'write',
              text: r`$\frac{3}{4} = \frac{21}{28}$, $\ \frac{5}{7} = \frac{20}{28}$`,
            },
            {
              type: 'write',
              text: r`$\frac{21}{28} > \frac{20}{28} \Rightarrow \frac{3}{4} > \frac{5}{7}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. These three fractions have the same numerator. Which one is the largest? Which denominator gives the biggest pieces?`,
          board: [
            {
              type: 'write',
              text: r`$\frac{3}{7}$, $\frac{3}{5}$, $\frac{3}{10}$ — largest?`,
              color: RED,
            },
          ],
          check: {
            question: r`Which of the fractions $\frac{3}{7}$, $\frac{3}{5}$, $\frac{3}{10}$ is the largest?`,
            choices: [r`$\frac{3}{5}$`, r`$\frac{3}{10}$`, r`$\frac{3}{7}$`],
            answerIndex: 0,
            explanation: r`With equal numerators, the fraction with the smaller denominator is larger: $5$ is the smallest denominator, so $\frac{3}{5}$ is the largest.`,
          },
        },
      ],
    },
    /* 6. add */
    {
      materialLatex: r`To add fractions with the same denominator, add the numerators and keep the denominator: $\frac{2}{7} + \frac{3}{7} = \frac{5}{7}$.
\begin{rule}[fractions with different denominators]
\begin{enumerate}
\item Find the LCM of the denominators — this is the common denominator.
\item Find the multiplier for each fraction: common denominator $\div$ the fraction's denominator.
\item Write the fractions with the common denominator.
\item Add (subtract) the numerators; keep the denominator.
\item Simplify the answer.
\end{enumerate}
\end{rule}
\begin{example}
$\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$ — $\frac{5}{6}$ of the cake was given away.
\end{example}
\begin{example}
$\frac{5}{6} - \frac{1}{4}$: $\text{LCM}(6, 4) = 12$. $\frac{10}{12} - \frac{3}{12} = \frac{7}{12}$.
\end{example}`,
      steps: [
        {
          say: r`Now adding. If the denominators are the same, it's easy: two sevenths plus three sevenths is five sevenths. The pieces are the same, we just count them. If the denominators are different, we first make the pieces the same size.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{2}{7} + \frac{3}{7} = \frac{5}{7}$`, color: BLUE },
            { type: 'write', text: 'How to add', color: BLUE },
            { type: 'write', text: '1) common denominator = LCM' },
            { type: 'write', text: '2) multipliers for each fraction' },
            { type: 'write', text: '3) add the numerators, keep the denominator' },
            { type: 'write', text: '4) simplify the answer' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The cake problem: a half plus a third. The LCM of two and three is six. A half is three sixths, a third is two sixths. Add them: five sixths. Subtracting works the same way: five sixths minus a quarter — the common denominator is twelve, and the answer is seven twelfths.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$\frac{5}{6} - \frac{1}{4} = \frac{10}{12} - \frac{3}{12}$` },
            { type: 'write', text: r`$= \frac{7}{12}$`, color: GREEN },
          ],
        },
        {
          say: r`Now you try. Two thirds minus one quarter. What is the LCM of three and four? Write each fraction with that denominator.`,
          board: [{ type: 'write', text: r`$\frac{2}{3} - \frac{1}{4} = \ ?$`, color: RED }],
          check: {
            question: r`Work out $\frac{2}{3} - \frac{1}{4}$.`,
            choices: [r`$\frac{5}{12}$`, r`$\frac{11}{12}$`, r`$\frac{1}{12}$`, r`$\frac{3}{7}$`],
            answerIndex: 0,
            explanation: r`$\text{LCM}(3, 4) = 12$: $\frac{8}{12} - \frac{3}{12} = \frac{5}{12}$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Simplify $\frac{18}{24}$.
\end{example}
\begin{solution}
$\text{GCF}(18, 24) = 6$: $\frac{18 \div 6}{24 \div 6} = \frac{3}{4}$.
\end{solution}
\begin{example}
Compare $\frac{5}{8}$ and $\frac{7}{12}$.
\end{example}
\begin{solution}
$\text{LCM}(8, 12) = 24$. $\frac{5}{8} = \frac{15}{24}$, $\frac{7}{12} = \frac{14}{24}$. So $\frac{5}{8} > \frac{7}{12}$.
\end{solution}
\begin{example}
Work out $\frac{3}{10} + \frac{7}{15}$.
\end{example}
\begin{solution}
$\text{LCM}(10, 15) = 30$: $\frac{9}{30} + \frac{14}{30} = \frac{23}{30}$ (already in simplest form).
\end{solution}
\begin{example}
Work out $\frac{5}{6} + \frac{3}{10} - \frac{2}{15}$.
\end{example}
\begin{solution}
$\text{LCM}(6, 10, 15) = 30$: $\frac{25}{30} + \frac{9}{30} - \frac{4}{30} = \frac{30}{30} = 1$.
\end{solution}
\begin{example}[book]
On the first day $\frac{2}{5}$ of a book was read, and on the second day $\frac{1}{3}$. What fraction of the book is left? If the book has $150$ pages, how many pages are left?
\end{example}
\begin{solution}
Read: $\frac{2}{5} + \frac{1}{3} = \frac{6}{15} + \frac{5}{15} = \frac{11}{15}$. Left: $1 - \frac{11}{15} = \frac{15}{15} - \frac{11}{15} = \frac{4}{15}$. Pages: $150 \div 15 \cdot 4 = 40$ pages.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first: let's simplify eighteen twenty-fourths. The GCF is six. Divide the numerator and denominator by six: three quarters.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\frac{18}{24}$: $\text{GCF}(18, 24) = 6$`, color: BLUE },
            { type: 'write', text: r`$\frac{18 \div 6}{24 \div 6} = \frac{3}{4}$`, color: GREEN },
          ],
        },
        {
          say: r`The second: let's compare five eighths and seven twelfths. The LCM is twenty-four. That gives fifteen twenty-fourths and fourteen twenty-fourths. So five eighths is bigger. Now compare one yourself!`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{5}{8}$ and $\frac{7}{12}$: LCM $= 24$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{15}{24} > \frac{14}{24} \Rightarrow \frac{5}{8} > \frac{7}{12}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`Compare $\frac{7}{9}$ and $\frac{5}{6}$.`,
            choices: [
              r`$\frac{7}{9} < \frac{5}{6}$`,
              r`$\frac{7}{9} > \frac{5}{6}$`,
              r`$\frac{7}{9} = \frac{5}{6}$`,
            ],
            answerIndex: 0,
            explanation: r`$\text{LCM}(9, 6) = 18$: $\frac{7}{9} = \frac{14}{18}$, $\frac{5}{6} = \frac{15}{18}$, and $14 < 15$.`,
          },
        },
        {
          say: r`The third: three tenths plus seven fifteenths. The LCM of ten and fifteen is thirty. The multipliers are three and two. Nine thirtieths plus fourteen thirtieths is twenty-three thirtieths. It can't be simplified.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\frac{3}{10} + \frac{7}{15}$`, color: BLUE },
            { type: 'write', text: r`$= \frac{9}{30} + \frac{14}{30}$` },
            { type: 'write', text: r`$= \frac{23}{30}$`, color: GREEN },
          ],
        },
        {
          say: r`The fourth has three fractions. The LCM of six, ten and fifteen is thirty. Five sixths is twenty-five thirtieths, three tenths is nine thirtieths, two fifteenths is four thirtieths. Twenty-five plus nine minus four is thirty. The answer is exactly one!`,
          board: [
            { type: 'write', text: r`4) $\frac{5}{6} + \frac{3}{10} - \frac{2}{15}$`, color: BLUE },
            { type: 'write', text: r`$= \frac{25}{30} + \frac{9}{30} - \frac{4}{30}$` },
            { type: 'write', text: r`$= \frac{30}{30} = 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. Two fifths and then one third of a book were read. That's eleven fifteenths read, so four fifteenths are left. If the book has one hundred fifty pages, how many pages are left? Find one part first!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $\frac{2}{5} + \frac{1}{3} = \frac{6}{15} + \frac{5}{15} = \frac{11}{15}$`,
              color: BLUE,
            },
            { type: 'write', text: r`Left: $1 - \frac{11}{15} = \frac{4}{15}$` },
            { type: 'write', text: r`$\frac{4}{15}$ of $150$ pages $= \ ?$`, color: RED },
          ],
          check: {
            question: r`How many pages is $\frac{4}{15}$ of a $150$-page book?`,
            choices: ['$40$', '$10$', '$60$', '$110$'],
            answerIndex: 0,
            explanation: r`$150 \div 15 = 10$ pages is one part, so $10 \cdot 4 = 40$ pages are left.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Adding numerators to numerators and denominators to denominators: $\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ is \emph{wrong}. $\frac{2}{5}$ is even smaller than $\frac{1}{2}$! Correct: $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.
\end{remark}
\begin{remark}[Mistake 2]
Thinking $\frac{1}{5} > \frac{1}{3}$ because $5 > 3$. In fact, the bigger the denominator, the smaller the piece: $\frac{1}{5} < \frac{1}{3}$.
\end{remark}
\begin{remark}[Mistake 3]
Subtracting the same number from the numerator and denominator: $\frac{5}{7} = \frac{5 - 2}{7 - 2} = \frac{3}{5}$ is \emph{wrong}. The basic property works only for \textbf{multiplying and dividing}: $\frac{5}{7} = \frac{25}{35}$, $\frac{3}{5} = \frac{21}{35}$ — they are not equal.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The most famous one: writing a half plus a third as two fifths — adding the numerators and the denominators. But look: two fifths is even smaller than a half! Adding can't make it smaller.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ ✗`, color: RED },
            { type: 'write', text: r`$\frac{2}{5} < \frac{1}{2}$ — impossible!` },
            {
              type: 'write',
              text: r`$\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The second mistake: thinking a fifth is bigger than a third because five is bigger. If you cut a pizza into five, the pieces are smaller than when you cut it into three. The third mistake: subtracting the same number from the numerator and denominator — the basic property only works for multiplying and dividing!`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{5} > \frac{1}{3}$ ✗ $\quad \frac{1}{5} < \frac{1}{3}$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{5}{7} = \frac{5 - 2}{7 - 2} = \frac{3}{5}$ ✗`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{25}{35} \ne \frac{21}{35}$` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check: which line has no mistake? Compare each one with the basic property and the rule for adding.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Which one is correct?', color: RED },
          ],
          check: {
            question: 'Which equation is correct?',
            choices: [
              r`$\frac{1}{4} + \frac{1}{6} = \frac{5}{12}$`,
              r`$\frac{1}{4} + \frac{1}{6} = \frac{2}{10}$`,
              r`$\frac{6}{8} = \frac{6 - 1}{8 - 1} = \frac{5}{7}$`,
            ],
            answerIndex: 0,
            explanation: r`$\text{LCM}(4, 6) = 12$: $\frac{3}{12} + \frac{2}{12} = \frac{5}{12}$. In the other two, the numerators and denominators were wrongly added or subtracted.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item The basic property: $\frac{a}{b} = \frac{a \cdot k}{b \cdot k}$; to simplify, divide by the GCF.
\item Comparing: same denominators — the larger numerator wins; same numerators — the smaller denominator wins; otherwise use a common denominator.
\item Adding and subtracting: common denominator (LCM) → add or subtract the numerators → simplify.
\end{itemize}
\textbf{Coming next:} operations with mixed numbers, multiplying and dividing fractions, decimals.`,
      steps: [
        {
          say: r`Let's sum up. The basic property of a fraction: multiplying or dividing the numerator and denominator by the same number doesn't change the fraction. With it we simplify by dividing by the GCF, and use the LCM to find a common denominator.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\frac{a}{b} = \frac{a \cdot k}{b \cdot k}` },
            { type: 'write', text: 'Simplify — GCF, common denominator — LCM' },
          ],
        },
        {
          say: r`To compare, add or subtract, we first make the pieces the same size, then work only with the numerators. Don't forget to simplify the answer! Next lesson we'll learn to multiply and divide fractions. Well done!`,
          board: [
            { type: 'write', text: r`$\frac{a}{n} \pm \frac{b}{n} = \frac{a \pm b}{n}$` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Next: multiplying and dividing', color: GREEN },
          ],
        },
      ],
    },
  ],
};
