import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 6. Multiplying and dividing fractions and mixed numbers — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s1',
  locale: 'en',
  grade: 6,
  plan: {
    title: 'Operations with fractions: multiplication and division',
    objectives: [
      'Multiply a fraction by a fraction and by a whole number',
      'Find the reciprocal of a number and divide a fraction by a fraction',
      'Convert mixed numbers to improper fractions, then multiply and divide them',
      'Simplify before multiplying to make the calculation easier',
      'Solve real-life problems about ribbon, chocolate and pizza using fractions',
    ],
    prerequisites: [
      'Fractions: numerator and denominator',
      'Simplifying fractions',
      'Mixed numbers and improper fractions',
      'Times tables',
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: fractions and mixed numbers',
        goal: 'Refresh numerator, denominator, simplifying and mixed number ↔ improper fraction',
        keyPoints: [
          'A fraction shows how many equal parts of a whole are taken',
          'Mixed number to improper fraction: whole × denominator + numerator',
          'Improper fraction to mixed number: divide the numerator by the denominator with a remainder',
        ],
        exampleIdeas: ['2 3/5 = 13/5', '17/4 = 4 1/4', '6/8 = 3/4'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'Two real-life questions that adding and subtracting cannot answer',
        keyPoints: [
          'Half of 3/4 of a chocolate bar — how much of the whole bar is that?',
          'Bows of 1/2 m from 2 1/2 m of ribbon — how many can we make?',
        ],
        exampleIdeas: ['1/2 · 3/4', '2 1/2 ÷ 1/2'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Finding the rule from a picture',
        goal: 'Students notice the multiplication rule themselves using an area model (a rectangle)',
        keyPoints: [
          'A third of half a pizza is 1/6',
          'Split a square into 4 columns and 2 rows: 1/2 · 3/4 = 3/8',
          'Multiply the numerators and multiply the denominators',
        ],
        exampleIdeas: ['1/2 · 1/3 = 1/6', '1/2 · 3/4 = 3/8', '2/3 · 4/5 = 8/15'],
      },
      {
        id: 'rule',
        kind: 'define',
        title: 'Rules for multiplying and dividing',
        goal: 'State the multiplication rule, the idea of a reciprocal and the division rule precisely',
        keyPoints: [
          'a/b · c/d = (a·c)/(b·d)',
          'Numbers whose product is 1 are reciprocals: 3/4 and 4/3',
          'Dividing = multiplying by the reciprocal: a/b ÷ c/d = a/b · d/c',
          'When multiplying a fraction by a whole number, only the numerator is multiplied',
        ],
        exampleIdeas: ['3 · 2/5 = 6/5', '2 ÷ 1/2 = 4', '5/2 ÷ 1/2 = 5'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Step-by-step method and simplifying',
        goal: 'A 4-step method for working with mixed numbers; simplifying before multiplying',
        keyPoints: [
          'Convert mixed numbers to improper fractions',
          'Replace division with multiplication by the reciprocal',
          'Simplify before multiplying',
          'Multiply and write the answer as a mixed number',
        ],
        exampleIdeas: ['4/9 · 3/8 = 1/6', '1 1/2 ÷ 3/4 = 2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: simple multiplication → division → mixed numbers → word problem → expression',
        keyPoints: [
          'Simplify, then multiply',
          'A ribbon problem (division)',
          'Multiplying and dividing mixed numbers',
          'A two-step ribbon problem',
          'An exam-level expression',
        ],
        exampleIdeas: [
          '2/3 · 9/10 = 3/5',
          '3/4 ÷ 3/8 = 2',
          '2 1/2 · 1 1/5 = 3',
          '3 1/3 ÷ 1 1/9 = 3',
          '4 1/2 m, 2/3 used, the rest cut into 3/8 m pieces → 4',
          '(1 3/4 · 2 2/7 − 1/2) ÷ 1 1/6 = 3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Multiplying only the whole part of a mixed number',
          "Multiplying mixed numbers 'part by part'",
          'Flipping the first fraction when dividing',
          'Writing 2 3/5 as 23/5',
        ],
        exampleIdeas: ['2 1/3 · 3 = 7', '2 1/2 · 3 1/3 = 8 1/3', '3/4 ÷ 2/5 = 1 7/8'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the key rules together and link them to the next topics',
        keyPoints: [
          'To multiply fractions, multiply numerator by numerator and denominator by denominator, simplifying first whenever possible.',
          'Dividing by a fraction means multiplying by its reciprocal: a/b ÷ c/d = a/b · d/c.',
          'Before multiplying or dividing mixed numbers, always convert them to improper fractions, and write the answer as a mixed number again.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A \textbf{fraction} shows how many equal parts of a whole are taken. In the fraction $\frac{3}{4}$, $4$ is the \textbf{denominator} (how many equal parts the whole is split into) and $3$ is the \textbf{numerator} (how many parts are taken).
\begin{definition}
A number made of a whole part and a proper fraction is called a \textbf{mixed number}: $2\frac{3}{5} = 2 + \frac{3}{5}$.
\end{definition}
\begin{rule}
To convert a mixed number to an improper fraction, multiply the whole part by the denominator and add the numerator; the denominator stays the same:
\[ 2\frac{3}{5} = \frac{2\cdot 5 + 3}{5} = \frac{13}{5}. \]
The other way: divide the numerator by the denominator with a remainder. $17 = 4\cdot 4 + 1$, so $\frac{17}{4} = 4\frac{1}{4}$.
\end{rule}
Reminder: if we divide the numerator and the denominator by the same number, the fraction does not change (simplifying): $\frac{6}{8} = \frac{3}{4}$.`,
      steps: [
        {
          say: r`Hello! Today we will learn two new operations with fractions: multiplication and division. First, let's recall: the bottom number of a fraction is the denominator — it tells us how many equal parts we split the whole into. The top number is the numerator — it tells us how many parts we take.`,
          board: [
            { type: 'write', text: 'What is a fraction?', color: BLUE },
            { type: 'write', text: r`$\frac{3}{4}$: 3 out of 4 equal parts` },
            { type: 'line', from: [-4, -1], to: [4, -1] },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [4, -1],
                [-4, -1],
              ],
            },
            { type: 'line', from: [-2, -3], to: [-2, -1] },
            { type: 'line', from: [0, -3], to: [0, -1] },
            { type: 'line', from: [2, -3], to: [2, -1] },
            { type: 'line', from: [-4, -3], to: [2, -3], color: RED },
          ],
        },
        {
          say: r`Now mixed numbers. Two and three fifths means two wholes and another three fifths. To turn it into an improper fraction, multiply the whole part by the denominator and add the numerator: two times five is ten, plus three is thirteen. The denominator stays the same.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Mixed number → improper fraction', color: BLUE },
            { type: 'formula', latex: r`2\frac{3}{5} = \frac{2\cdot 5 + 3}{5} = \frac{13}{5}` },
            {
              type: 'write',
              text: r`Reverse: $\frac{17}{4} = 4\frac{1}{4}$, since $17 = 4\cdot 4 + 1$`,
            },
            { type: 'write', text: r`Simplifying: $\frac{6}{8} = \frac{3}{4}$` },
          ],
        },
        {
          say: r`Let's check. Which improper fraction is equal to three and a quarter? Don't forget to multiply the whole part by the denominator!`,
          board: [{ type: 'write', text: r`$3\frac{1}{4} = \ ?$`, color: RED }],
          check: {
            question: r`Write $3\frac{1}{4}$ as an improper fraction.`,
            choices: [r`$\frac{13}{4}$`, r`$\frac{31}{4}$`, r`$\frac{7}{4}$`, r`$\frac{4}{4}$`],
            answerIndex: 0,
            explanation: r`$3\cdot 4 + 1 = 13$, and the denominator stays the same: $3\frac{1}{4} = \frac{13}{4}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[chocolate]
$\frac{3}{4}$ of a chocolate bar is left. You gave half of what was left to your friend. What part of the \emph{whole} bar did your friend get?
\end{example}
\begin{example}[ribbon]
There is a ribbon $2\frac{1}{2}$ m long. One bow needs $\frac{1}{2}$ m of ribbon. How many bows can we make?
\end{example}
Adding and subtracting cannot answer these questions. The first asks for \textbf{a fraction of a fraction} (multiplication), the second asks \textbf{how many fractions fit into a fraction} (division).`,
      steps: [
        {
          say: r`Now a real-life question. You had a bar of chocolate, and three quarters of it is left. You gave half of what was left to your friend. What part of the whole bar did your friend get? Have a think!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The chocolate problem', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [4, -4],
                [4, 0],
                [-4, 0],
              ],
            },
            { type: 'line', from: [-2, -4], to: [-2, 0] },
            { type: 'line', from: [0, -4], to: [0, 0] },
            { type: 'line', from: [2, -4], to: [2, 0] },
            { type: 'write', text: r`Left: $\frac{3}{4}$, given away: half of it. How much?` },
          ],
        },
        {
          say: r`The second question. There are two and a half metres of ribbon, and one bow takes half a metre. How many bows can we make? These questions need multiplication and division of fractions — and that's what we'll learn today.`,
          board: [
            { type: 'write', text: r`Ribbon $2\frac{1}{2}$ m, bow $\frac{1}{2}$ m. How many?` },
            { type: 'line', from: [-5, -6], to: [5, -6], color: RED },
            { type: 'write', text: 'We need to multiply and divide fractions!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Pizza.} If we take half a pizza and share it equally among three people, each gets $\frac{1}{6}$ of the whole pizza: $\frac{1}{2}\cdot\frac{1}{3} = \frac{1}{6}$.

\textbf{Area model.} Split a square with side $1$ into $4$ columns along its length and $2$ rows along its width — we get $2\cdot 4 = 8$ equal small squares. $\frac{3}{4}$ of it is $3$ columns. Half of that is the $3$ small squares in $1$ row, that is $\frac{3}{8}$:
\[ \frac{1}{2}\cdot\frac{3}{4} = \frac{1\cdot 3}{2\cdot 4} = \frac{3}{8}. \]
In the same way, in a rectangle with $3$ rows and $5$ columns, $\frac{2}{3}\cdot\frac{4}{5}$ is where $2$ rows and $4$ columns overlap, that is $8$ of the $15$ small squares: $\frac{8}{15}$.

Every time: \textbf{the numerators are multiplied} (how many squares are taken) and \textbf{the denominators are multiplied} (how many squares in total).`,
      steps: [
        {
          say: r`Let's discover the rule ourselves. Three friends shared half a pizza equally. I'll draw the pizza and split one half into three. Look: six of these slices fit into the whole pizza, so each friend gets one sixth.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Pizza: a third of a half', color: BLUE },
            { type: 'circle', center: [0, -2], r: 4 },
            { type: 'line', from: [-4, -2], to: [4, -2], color: RED },
            { type: 'line', from: [0, -2], to: [-2, 1.46] },
            { type: 'line', from: [0, -2], to: [2, 1.46] },
            { type: 'write', text: r`$\frac{1}{2}\cdot\frac{1}{3} = \frac{1}{6}$`, color: GREEN },
          ],
        },
        {
          say: r`Now back to the chocolate problem. I'll draw a square and split it into four columns — three columns are three quarters. Now I'll draw a horizontal line through the middle — that's half. How many small squares are inside the red frame, and how many are there altogether?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [4, -4],
                [4, 4],
                [-4, 4],
              ],
            },
            { type: 'line', from: [-2, -4], to: [-2, 4] },
            { type: 'line', from: [0, -4], to: [0, 4] },
            { type: 'line', from: [2, -4], to: [2, 4] },
            { type: 'line', from: [-4, 0], to: [4, 0] },
            { type: 'line', from: [-4, 0], to: [2, 0], color: RED },
            { type: 'line', from: [2, 0], to: [2, 4], color: RED },
            { type: 'line', from: [2, 4], to: [-4, 4], color: RED },
            { type: 'line', from: [-4, 4], to: [-4, 0], color: RED },
          ],
        },
        {
          say: r`There are three small squares inside the frame and eight altogether. So your friend got three eighths of the whole bar. Look: three is one times three, and eight is two times four. The numerators were multiplied, and so were the denominators!`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{2}\cdot\frac{3}{4} = \frac{1\cdot 3}{2\cdot 4} = \frac{3}{8}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: '3 squares taken, 8 squares in total' },
          ],
        },
        {
          say: r`One more check: two thirds of three fifths. Try to guess the rule: multiply the numerators, multiply the denominators, then simplify.`,
          board: [{ type: 'write', text: r`$\frac{3}{5}\cdot\frac{2}{3} = \ ?$`, color: RED }],
          check: {
            question: r`What is $\frac{3}{5}\cdot\frac{2}{3}$?`,
            choices: [r`$\frac{2}{5}$`, r`$\frac{5}{8}$`, r`$\frac{5}{15}$`, r`$\frac{9}{10}$`],
            answerIndex: 0,
            explanation: r`$\frac{3\cdot 2}{5\cdot 3} = \frac{6}{15} = \frac{2}{5}$ (we divided the numerator and the denominator by $3$).`,
          },
        },
      ],
    },
    /* 4. rule (define) */
    {
      materialLatex: r`\begin{rule}[multiplying fractions]
To multiply two fractions, multiply numerator by numerator and denominator by denominator:
\[ \frac{a}{b}\cdot\frac{c}{d} = \frac{a\cdot c}{b\cdot d}. \]
When multiplying a fraction by a whole number, only the numerator is multiplied: $3\cdot\frac{2}{5} = \frac{6}{5} = 1\frac{1}{5}$.
\end{rule}
\begin{definition}
Two numbers whose product is $1$ are called \textbf{reciprocals}. The reciprocal of $\frac{a}{b}$ is $\frac{b}{a}$: for example $\frac{3}{4}\cdot\frac{4}{3} = 1$, $5\cdot\frac{1}{5} = 1$.
\end{definition}
\begin{rule}[dividing by a fraction]
Dividing by a fraction means multiplying by its reciprocal:
\[ \frac{a}{b} \div \frac{c}{d} = \frac{a}{b}\cdot\frac{d}{c}. \]
\end{rule}
Why is that? How many half pizzas are there in $2$ pizzas? $4$: $2 \div \frac{1}{2} = 2\cdot 2 = 4$. The ribbon problem: $2\frac{1}{2} \div \frac{1}{2} = \frac{5}{2}\cdot\frac{2}{1} = 5$ bows.`,
      steps: [
        {
          say: r`Now let's write the rule precisely. To multiply two fractions, multiply numerator by numerator and denominator by denominator. Let's put it in a box — this is the first key rule of the lesson.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Multiplication rule', color: BLUE },
            { type: 'formula', latex: r`\frac{a}{b}\cdot\frac{c}{d} = \frac{a\cdot c}{b\cdot d}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`Whole number: $3\cdot\frac{2}{5} = \frac{6}{5} = 1\frac{1}{5}$`,
            },
          ],
        },
        {
          say: r`For division we need one new word: reciprocal. Numbers whose product is one are reciprocals of each other. If we flip a fraction upside down, we get its reciprocal: the reciprocal of three quarters is four thirds.`,
          board: [
            { type: 'write', text: 'Reciprocals: the product is 1', color: BLUE },
            {
              type: 'write',
              text: r`$\frac{3}{4}\cdot\frac{4}{3} = 1$, $\quad 5\cdot\frac{1}{5} = 1$`,
            },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Now division. How many half pizzas are there in two pizzas? Four! Look, instead of dividing by a half we multiplied by two. So dividing by a fraction means multiplying by its reciprocal. The ribbon problem is solved too: five bows.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Division rule', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a}{b} \div \frac{c}{d} = \frac{a}{b}\cdot\frac{d}{c}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$2 \div \frac{1}{2} = 2\cdot 2 = 4$ half pizzas` },
            {
              type: 'write',
              text: r`$2\frac{1}{2} \div \frac{1}{2} = \frac{5}{2}\cdot\frac{2}{1} = 5$ bows`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Let's check. What is the reciprocal of one and two fifths? First turn the mixed number into an improper fraction, then flip it.`,
          board: [{ type: 'write', text: r`Reciprocal of $1\frac{2}{5} = \ ?$`, color: RED }],
          check: {
            question: r`Find the reciprocal of $1\frac{2}{5}$.`,
            choices: [r`$\frac{5}{7}$`, r`$\frac{7}{5}$`, r`$1\frac{5}{2}$`, r`$\frac{5}{2}$`],
            answerIndex: 0,
            explanation: r`$1\frac{2}{5} = \frac{7}{5}$, its reciprocal is $\frac{5}{7}$. Check: $\frac{7}{5}\cdot\frac{5}{7} = 1$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[step-by-step method]
\begin{enumerate}
\item Convert mixed numbers to \textbf{improper fractions}.
\item If it is a division, \textbf{flip} the second fraction and multiply instead.
\item \textbf{Simplify before} multiplying: you may divide any numerator and any denominator by the same number.
\item Multiply, and if the answer is an improper fraction, write it as a mixed number.
\end{enumerate}
\end{rule}
\begin{example}
$\frac{4}{9}\cdot\frac{3}{8} = \frac{4\cdot 3}{9\cdot 8}$. Divide $4$ and $8$ by $4$, and $3$ and $9$ by $3$: $\frac{1\cdot 1}{3\cdot 2} = \frac{1}{6}$.
\end{example}
\begin{example}
$1\frac{1}{2} \div \frac{3}{4} = \frac{3}{2} \div \frac{3}{4} = \frac{3}{2}\cdot\frac{4}{3} = \frac{3\cdot 4}{2\cdot 3} = 2$.
\end{example}`,
      steps: [
        {
          say: r`Now let's write the method in four steps. One: convert mixed numbers to improper fractions. Two: replace division with multiplication by the reciprocal. Three: simplify first. Four: multiply and write the answer neatly.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Step-by-step method', color: BLUE },
            { type: 'write', text: '1) Mixed number → improper fraction' },
            { type: 'write', text: '2) Division → multiply by the reciprocal' },
            { type: 'write', text: '3) Simplify first' },
            { type: 'write', text: '4) Multiply, write as a mixed number' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Why simplify? Look: we multiply four ninths by three eighths. Divide four and eight by four, and three and nine by three. No big numbers, and we get one sixth straight away!`,
          board: [
            {
              type: 'write',
              text: r`$\frac{4}{9}\cdot\frac{3}{8} = \frac{4\cdot 3}{9\cdot 8} = \frac{1\cdot 1}{3\cdot 2} = \frac{1}{6}$`,
            },
            { type: 'underline', color: GREEN },
            {
              type: 'write',
              text: r`$1\frac{1}{2} \div \frac{3}{4} = \frac{3}{2}\cdot\frac{4}{3} = 2$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`Simplify first, then calculate $\frac{5}{6}\cdot\frac{3}{10}$.`,
            choices: [r`$\frac{1}{4}$`, r`$\frac{8}{16}$`, r`$\frac{15}{16}$`, r`$\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`Divide $5$ and $10$ by $5$, and $3$ and $6$ by $3$: $\frac{1\cdot 1}{2\cdot 2} = \frac{1}{4}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Calculate: $\frac{2}{3}\cdot\frac{9}{10}$.
\end{example}
\begin{solution}
$\frac{2\cdot 9}{3\cdot 10}$: divide $2$ and $10$ by $2$, and $9$ and $3$ by $3$: $\frac{1\cdot 3}{1\cdot 5} = \frac{3}{5}$.
\end{solution}
\begin{example}[ribbon]
A $\frac{3}{4}$ m ribbon was cut into pieces of $\frac{3}{8}$ m. How many pieces were there?
\end{example}
\begin{solution}
$\frac{3}{4} \div \frac{3}{8} = \frac{3}{4}\cdot\frac{8}{3} = \frac{3\cdot 8}{4\cdot 3} = 2$ pieces.
\end{solution}
\begin{example}
Calculate: $2\frac{1}{2}\cdot 1\frac{1}{5}$ and $3\frac{1}{3} \div 1\frac{1}{9}$.
\end{example}
\begin{solution}
$2\frac{1}{2}\cdot 1\frac{1}{5} = \frac{5}{2}\cdot\frac{6}{5} = \frac{5\cdot 6}{2\cdot 5} = 3$.
$3\frac{1}{3} \div 1\frac{1}{9} = \frac{10}{3} \div \frac{10}{9} = \frac{10}{3}\cdot\frac{9}{10} = 3$.
\end{solution}
\begin{example}[two-step problem]
$\frac{2}{3}$ of a $4\frac{1}{2}$ m ribbon was used to wrap a present. Bows of $\frac{3}{8}$ m were made from the rest. How many bows were made?
\end{example}
\begin{solution}
Used: $\frac{9}{2}\cdot\frac{2}{3} = 3$ m. Left: $4\frac{1}{2} - 3 = 1\frac{1}{2} = \frac{3}{2}$ m. Bows: $\frac{3}{2} \div \frac{3}{8} = \frac{3}{2}\cdot\frac{8}{3} = 4$.
\end{solution}
\begin{example}[exam level]
Calculate: $\left(1\frac{3}{4}\cdot 2\frac{2}{7} - \frac{1}{2}\right) \div 1\frac{1}{6}$.
\end{example}
\begin{solution}
$1\frac{3}{4}\cdot 2\frac{2}{7} = \frac{7}{4}\cdot\frac{16}{7} = 4$. $4 - \frac{1}{2} = \frac{7}{2}$. $\frac{7}{2} \div \frac{7}{6} = \frac{7}{2}\cdot\frac{6}{7} = 3$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples, from easy to hard. The first: multiply two thirds by nine tenths. Divide two and ten by two, and nine and three by three. The answer is three fifths.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\frac{2}{3}\cdot\frac{9}{10}$`, color: BLUE },
            { type: 'write', text: r`$= \frac{2\cdot 9}{3\cdot 10} = \frac{1\cdot 3}{1\cdot 5}$` },
            { type: 'write', text: r`$= \frac{3}{5}$`, color: GREEN },
          ],
        },
        {
          say: r`The second is a ribbon. We cut three quarters of a metre of ribbon into pieces of three eighths of a metre. This is division: flip the second fraction and multiply. The threes cancel, and eight divided by four is two. Two pieces!`,
          board: [
            { type: 'write', text: r`2) $\frac{3}{4} \div \frac{3}{8}$`, color: BLUE },
            {
              type: 'write',
              text: r`$= \frac{3}{4}\cdot\frac{8}{3} = \frac{3\cdot 8}{4\cdot 3} = 2$ pieces`,
              color: GREEN,
            },
            { type: 'line', from: [-6, -6], to: [6, -6] },
            { type: 'line', from: [0, -7], to: [0, -5], color: RED },
          ],
        },
        {
          say: r`The third is mixed numbers. We turn two and a half into five halves, and one and one fifth into six fifths. The fives cancel, and six divided by two is three. Now you have a go!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $2\frac{1}{2}\cdot 1\frac{1}{5}$`, color: BLUE },
            {
              type: 'write',
              text: r`$= \frac{5}{2}\cdot\frac{6}{5} = \frac{5\cdot 6}{2\cdot 5} = 3$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$3\frac{1}{3} \div 1\frac{1}{9} = \frac{10}{3}\cdot\frac{9}{10} = 3$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`What is $1\frac{1}{3}\cdot 1\frac{1}{2}$?`,
            choices: ['$2$', r`$1\frac{1}{6}$`, r`$2\frac{1}{6}$`, r`$1\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`$\frac{4}{3}\cdot\frac{3}{2} = \frac{12}{6} = 2$. $1\frac{1}{6}$ is the mistake of multiplying the whole parts and the fraction parts separately.`,
          },
        },
        {
          say: r`The fourth is a two-step problem. Two thirds of four and a half metres of ribbon were used to wrap a present. First we find the part used: nine halves times two thirds is three metres. What's left is one and a half metres.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) Ribbon $4\frac{1}{2}$ m; $\frac{2}{3}$ of it used`,
              color: BLUE,
            },
            { type: 'write', text: r`Used: $\frac{9}{2}\cdot\frac{2}{3} = \frac{18}{6} = 3$ m` },
            { type: 'write', text: r`Left: $4\frac{1}{2} - 3 = 1\frac{1}{2} = \frac{3}{2}$ m` },
          ],
        },
        {
          say: r`From the remaining one and a half metres we make bows of three eighths of a metre. We divide: flip the second fraction and multiply. The threes cancel, and eight divided by two is four. We get four bows!`,
          board: [
            {
              type: 'write',
              text: r`Bows: $\frac{3}{2} \div \frac{3}{8} = \frac{3}{2}\cdot\frac{8}{3} = 4$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level expression. First the multiplication inside the brackets: seven quarters times sixteen sevenths — the sevens cancel, and we get four. Four minus a half is seven halves. Divide that by seven sixths — and we get three.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\left(1\frac{3}{4}\cdot 2\frac{2}{7} - \frac{1}{2}\right) \div 1\frac{1}{6}`,
            },
            {
              type: 'write',
              text: r`$1\frac{3}{4}\cdot 2\frac{2}{7} = \frac{7}{4}\cdot\frac{16}{7} = 4$`,
            },
            { type: 'write', text: r`$4 - \frac{1}{2} = \frac{7}{2}$` },
            {
              type: 'write',
              text: r`$\frac{7}{2} \div \frac{7}{6} = \frac{7}{2}\cdot\frac{6}{7} = 3$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`What is $2\frac{1}{4} \div 1\frac{1}{2}$?`,
            choices: [r`$1\frac{1}{2}$`, r`$3\frac{3}{8}$`, r`$\frac{2}{3}$`, r`$2\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`$\frac{9}{4} \div \frac{3}{2} = \frac{9}{4}\cdot\frac{2}{3} = \frac{18}{12} = \frac{3}{2} = 1\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Multiplying only the whole part of a mixed number: $2\frac{1}{3}\cdot 3 = 6\frac{1}{3}$ is \emph{wrong}. The fraction part must be multiplied too: $\frac{7}{3}\cdot 3 = 7$.
\end{remark}
\begin{remark}[Mistake 2]
Multiplying mixed numbers "part by part": $2\frac{1}{2}\cdot 3\frac{1}{3} = 6\frac{1}{6}$ is \emph{wrong}. Correct: $\frac{5}{2}\cdot\frac{10}{3} = \frac{50}{6} = \frac{25}{3} = 8\frac{1}{3}$.
\end{remark}
\begin{remark}[Mistake 3]
Flipping the first fraction when dividing: $\frac{3}{4} \div \frac{2}{5} = \frac{4}{3}\cdot\frac{2}{5}$ is \emph{wrong}. Only the \textbf{divisor} (the second fraction) is flipped: $\frac{3}{4}\cdot\frac{5}{2} = \frac{15}{8} = 1\frac{7}{8}$.
\end{remark}
\begin{remark}[Mistake 4]
Writing $2\frac{3}{5}$ as $\frac{23}{5}$. The whole part is multiplied by the denominator: $\frac{2\cdot 5 + 3}{5} = \frac{13}{5}$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first: when multiplying two and one third by three, people multiply only the two and get six and one third. That's wrong! The one third gets multiplied by three as well. The right way: turn it into an improper fraction, and the answer is seven.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2\frac{1}{3}\cdot 3 = 6\frac{1}{3}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$2\frac{1}{3}\cdot 3 = \frac{7}{3}\cdot 3 = 7$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The second mistake: multiplying mixed numbers piece by piece — whole by whole, fraction by fraction. Two and a half times three and a third is not six and one sixth! The correct answer is eight and one third.`,
          board: [
            {
              type: 'write',
              text: r`$2\frac{1}{2}\cdot 3\frac{1}{3} = 6\frac{1}{6}$ ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{5}{2}\cdot\frac{10}{3} = \frac{50}{6} = \frac{25}{3} = 8\frac{1}{3}$ ✓`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third mistake: flipping the first fraction when dividing. Remember: only the divisor, that is the second fraction, gets flipped! Now find the right answer yourself.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{3}{4} \div \frac{2}{5} = \frac{4}{3}\cdot\frac{2}{5}$ ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{3}{4} \div \frac{2}{5} = \frac{3}{4}\cdot\frac{5}{2} = \frac{15}{8} = 1\frac{7}{8}$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: 'Only the second fraction is flipped!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`What is $\frac{4}{5} \div \frac{2}{3}$?`,
            choices: [r`$1\frac{1}{5}$`, r`$\frac{8}{15}$`, r`$\frac{5}{6}$`, r`$\frac{6}{8}$`],
            answerIndex: 0,
            explanation: r`$\frac{4}{5}\cdot\frac{3}{2} = \frac{12}{10} = \frac{6}{5} = 1\frac{1}{5}$. $\frac{5}{6}$ is the mistake of flipping the first fraction.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Multiplication: $\frac{a}{b}\cdot\frac{c}{d} = \frac{a\cdot c}{b\cdot d}$; simplify before multiplying.
\item Reciprocals: their product is $1$; the reciprocal of $\frac{a}{b}$ is $\frac{b}{a}$.
\item Division: $\frac{a}{b} \div \frac{c}{d} = \frac{a}{b}\cdot\frac{d}{c}$ — only the second fraction is flipped.
\item Mixed numbers are converted to improper fractions first.
\end{itemize}
\textbf{Coming next:} ratio and proportion, percentages and finding a fraction of a number — all of these rely on multiplying and dividing fractions.`,
      steps: [
        {
          say: r`Let's sum up. To multiply fractions, multiply numerator by numerator and denominator by denominator, simplifying first if you can. To divide, flip the second fraction and multiply. And always turn mixed numbers into improper fractions first.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\frac{a}{b}\cdot\frac{c}{d} = \frac{a\cdot c}{b\cdot d}` },
            {
              type: 'formula',
              latex: r`\frac{a}{b} \div \frac{c}{d} = \frac{a}{b}\cdot\frac{d}{c}`,
            },
            { type: 'write', text: 'Mixed number → improper fraction first', color: RED },
          ],
        },
        {
          say: r`Today we solved chocolate, pizza and ribbon problems using fractions. This knowledge is the foundation for the next topics — ratio, proportion and percentages. Now go and do your homework — good luck!`,
          board: [
            { type: 'write', text: 'Next: ratio, proportion, percentages' },
            {
              type: 'write',
              text: r`$\frac{1}{2}\cdot\frac{3}{4} = \frac{3}{8}$ — chocolate`,
              color: GREEN,
            },
          ],
        },
      ],
    },
  ],
};
