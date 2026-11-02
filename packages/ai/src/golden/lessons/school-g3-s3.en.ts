import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 3. Fractions (parts of a whole), area of a rectangle, units of measurement — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s3',
  locale: 'en',
  grade: 3,
  plan: {
    title: 'Fractions and area',
    objectives: [
      'Splits a whole into equal parts and writes a part as a fraction',
      'Finds a fraction of a number and compares unit fractions',
      'Calculates the area of a rectangle and a square, and tells area apart from perimeter',
      'Converts units of length, mass and capacity',
      'Solves everyday problems about cakes, rooms and gardens using fractions and area',
    ],
    prerequisites: [
      'Times tables and division',
      'Measuring length in centimetres and metres',
      'Rectangles and their perimeter',
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: sharing equally and perimeter',
        goal: 'Refresh equal sharing and the perimeter of a rectangle',
        keyPoints: [
          'If 12 sweets are shared equally between 3 children, each gets 12 ÷ 3 = 4',
          'Perimeter is the sum of the lengths of all the sides',
        ],
        exampleIdeas: ['12 ÷ 3 = 4', 'P = 5 + 3 + 5 + 3 = 16 cm'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need it?',
        goal: 'Two everyday questions: a piece of cake and tiles for a floor',
        keyPoints: [
          'If a cake is shared equally between 4 people, how much does each get?',
          'How many square tiles fit on the floor of a room?',
        ],
        exampleIdeas: ['a quarter of the cake', 'the number of tiles'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Seeing fractions in pictures',
        goal: 'The student sees what a fraction is and that a bigger denominator means a smaller piece',
        keyPoints: [
          'If a cake is cut into 4 equal pieces, one piece is 1/4',
          'Comparing 1/3 and 1/8 in a picture',
        ],
        exampleIdeas: ['1/4', '1/3 > 1/8'],
      },
      {
        id: 'fraction',
        kind: 'define',
        title: 'Fractions and a fraction of a number',
        goal: 'The ideas of numerator and denominator, and finding a fraction of a number by dividing',
        keyPoints: [
          'The denominator is how many equal parts the whole is split into; the numerator is how many parts are taken',
          '1/n of a number: divide the number by n',
        ],
        exampleIdeas: ['1/3 of 12 = 4', '1/4 of 20 = 5'],
      },
      {
        id: 'area',
        kind: 'define',
        title: 'Area of a rectangle',
        goal: 'Understand area as the number of unit squares and arrive at the formula A = a × b',
        keyPoints: [
          'Area is measured in unit squares: 1 cm²',
          '5 cm by 3 cm: 3 rows of 5 = 15 cm²',
          'A = a × b; for a square A = a × a',
          'If the area and one side are known: b = A ÷ a',
        ],
        exampleIdeas: ['5 × 3 = 15 cm²', '4 × 4 = 16 cm²'],
      },
      {
        id: 'units',
        kind: 'method',
        title: 'Units of measurement',
        goal: 'How to convert units of length, mass and capacity',
        keyPoints: [
          '1 cm = 10 mm, 1 dm = 10 cm, 1 m = 100 cm, 1 km = 1000 m',
          '1 kg = 1000 g, 1 l = 1000 ml',
          'From a larger unit to a smaller one — multiply',
          'Write mixed units as a single unit',
        ],
        exampleIdeas: ['3 kg = 3000 g', '2 m 35 cm = 235 cm'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to hard',
        goal: 'A staircase: fraction of a number → area and perimeter → units → area and fractions together',
        keyPoints: [
          'A fraction of a number',
          'The area and perimeter of one rectangle',
          'Finding the side of a square from its area',
          'The area of a fraction of a garden',
        ],
        exampleIdeas: [
          '1/4 of 20 = 5',
          '6 cm by 4 cm: A = 24 cm², P = 20 cm',
          'A = 36 cm² → a = 6 cm',
          '1/4 of an 8 m × 5 m garden = 10 m²',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and find the correct answer',
        keyPoints: [
          'Thinking that 1/8 is bigger than 1/3',
          'Mixing up area and perimeter',
          'Thinking that 1 m = 10 cm',
        ],
        exampleIdeas: ['1/8 > 1/3 ✗', '4 cm by 3 cm: A = 14 ✗', '1 m 20 cm = 30 cm ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the main ideas together',
        keyPoints: [
          'When a whole is split into equal parts, each part is a fraction; to find a unit fraction of a number we divide it by the denominator.',
          'The area of a rectangle equals its length times its width: A = a × b, and it is measured in square units.',
          'Before adding or comparing quantities, we change them into the same unit: 1 m = 100 cm, 1 kg = 1000 g.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Sharing equally.} If $12$ sweets are shared equally between $3$ children, each child gets $12 \div 3 = 4$.
\begin{definition}
The sum of the lengths of all the sides of a shape is called its \textbf{perimeter}.
\end{definition}
\begin{example}
The perimeter of a rectangle with sides $5$ cm and $3$ cm is $P = 5 + 3 + 5 + 3 = 16$ cm.
\end{example}`,
      steps: [
        {
          say: r`Hello, my friend! Today we're going to learn two interesting things: fractions and area. First, let's remember: if twelve sweets are shared equally between three children, how many does each child get? That's right, four each — twelve divided by three is four.`,
          board: [
            { type: 'write', text: 'Sharing equally', color: BLUE },
            { type: 'write', text: r`12 sweets, 3 children: $12 \div 3 = 4$`, color: GREEN },
          ],
        },
        {
          say: r`Let's also remember: the perimeter is the sum of all the sides of a shape. Look, this rectangle is five centimetres long and three centimetres wide. We go round and add the sides: five, three, five, three — sixteen centimetres.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -6],
                [5, -6],
                [5, 0],
                [-5, 0],
              ],
            },
            { type: 'write', text: 'Length 5 cm, width 3 cm', color: BLUE },
            { type: 'write', text: r`$P = 5 + 3 + 5 + 3 = 16$ cm` },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[cake]
Mum cut a cake into $4$ equal pieces for $4$ people. What part of the cake did each person get? The answer to this question is a \textbf{fraction}.
\end{example}
\begin{example}[tiles]
The floor of a room is being covered with square tiles of side $1$ m. How many tiles are needed? To find out, we need the \textbf{area} of the floor — the perimeter does not answer this question.
\end{example}`,
      steps: [
        {
          say: r`Now a question from real life. Your mum cut a cake into equal pieces for four people. What part of the cake did each person get? This piece is called a quarter of the cake. Today we'll learn how to write it down.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) A cake for 4 people: how much each?', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [6, -3],
                [6, -1],
                [-6, -1],
              ],
            },
          ],
        },
        {
          say: r`Second question. The floor of a room is covered with square tiles. How many tiles do we need? The perimeter won't help us here — we need to know the area of the floor. Today we'll also find out what area is.`,
          board: [
            { type: 'write', text: '2) How many square tiles for the floor?', color: BLUE },
            { type: 'write', text: 'We need fractions and area!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`If we cut a cake into $4$ \textbf{equal} pieces, one piece is \emph{one quarter} of the cake and is written $\frac{1}{4}$.

Now take two identical cakes. Cut one into $3$ equal pieces and the other into $8$ equal pieces. The picture shows that a $\frac{1}{3}$ piece is bigger than a $\frac{1}{8}$ piece:
\[ \frac{1}{3} > \frac{1}{8}. \]
The more pieces the whole is cut into, the \textbf{smaller} each piece is.`,
      steps: [
        {
          say: r`Let's draw a cake and cut it into four equal pieces. The one piece marked in red is a quarter of the cake. We write it like this: four under the line, one on top.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A cake cut into 4 equal pieces', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [6, -3],
                [6, -1],
                [-6, -1],
              ],
            },
            { type: 'line', from: [-3, -3], to: [-3, -1] },
            { type: 'line', from: [0, -3], to: [0, -1] },
            { type: 'line', from: [3, -3], to: [3, -1] },
            { type: 'line', from: [-6, -3.3], to: [-3, -3.3], color: RED },
            { type: 'write', text: r`One piece: $\frac{1}{4}$`, color: GREEN },
          ],
        },
        {
          say: r`Now two identical cakes. I cut the top one into three pieces and the bottom one into eight pieces. Which piece is bigger: one third or one eighth? Look, the eight pieces are much smaller!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [6, -2],
                [6, 0],
                [-6, 0],
              ],
            },
            { type: 'line', from: [-2, -2], to: [-2, 0] },
            { type: 'line', from: [2, -2], to: [2, 0] },
            { type: 'line', from: [-6, -2.3], to: [-2, -2.3], color: RED },
            {
              type: 'polygon',
              points: [
                [-6, -6],
                [6, -6],
                [6, -4],
                [-6, -4],
              ],
            },
            { type: 'line', from: [-4.5, -6], to: [-4.5, -4] },
            { type: 'line', from: [-3, -6], to: [-3, -4] },
            { type: 'line', from: [-1.5, -6], to: [-1.5, -4] },
            { type: 'line', from: [0, -6], to: [0, -4] },
            { type: 'line', from: [1.5, -6], to: [1.5, -4] },
            { type: 'line', from: [3, -6], to: [3, -4] },
            { type: 'line', from: [4.5, -6], to: [4.5, -4] },
            { type: 'line', from: [-6, -6.3], to: [-4.5, -6.3], color: RED },
            { type: 'write', text: r`$\frac{1}{3} > \frac{1}{8}$`, color: GREEN },
          ],
        },
        {
          say: r`So the more pieces the whole is cut into, the smaller the pieces are. Now you tell me: which is bigger, half of a cake or one fifth of it? Picture it in your head.`,
          board: [
            { type: 'write', text: 'More pieces — smaller pieces', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Which fraction is bigger: $\frac{1}{2}$ or $\frac{1}{5}$?`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{1}{5}$`, 'They are equal'],
            answerIndex: 0,
            explanation: r`If we cut a cake into $2$ pieces, the pieces are bigger than when we cut it into $5$: $\frac{1}{2} > \frac{1}{5}$.`,
          },
        },
      ],
    },
    /* 4. fraction (define) */
    {
      materialLatex: r`\begin{definition}
When a whole is split into equal parts, each part is called a \textbf{fraction} of the whole. In $\frac{1}{4}$, the number below the line is the \textbf{denominator} (how many equal parts the whole is split into), and the number above the line is the \textbf{numerator} (how many parts are taken).
\end{definition}
For example, $\frac{3}{4}$ means three of four equal parts are taken.
\begin{rule}
To find a unit fraction of a number, divide the number by the denominator:
\[ \frac{1}{3} \text{ of } 12 = 12 \div 3 = 4. \]
\end{rule}`,
      steps: [
        {
          say: r`Now some new words. The number under the line is the denominator: it tells us how many equal parts we split the whole into. The number above the line is the numerator: it tells us how many parts we took. For example, three quarters — three out of four parts.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\frac{3}{4}` },
            { type: 'write', text: '3 — numerator: parts taken', color: BLUE },
            { type: 'write', text: '4 — denominator: number of equal parts', color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now a fraction of a number. What is one third of twelve sweets? We split the sweets into three equal piles — there are four in each pile. So to find a fraction of a number, we divide the number by the denominator!`,
          board: [
            { type: 'write', text: r`$\frac{1}{3}$ of 12:` },
            { type: 'write', text: r`$12 \div 3 = 4$`, color: GREEN },
            { type: 'write', text: 'Divide by the denominator', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. There are fifteen apples in a basket. How many apples is one fifth of them? Don't forget to divide by the denominator!`,
          board: [{ type: 'write', text: r`$\frac{1}{5}$ of 15 $= \ ?$`, color: RED }],
          check: {
            question: r`What is $\frac{1}{5}$ of $15$?`,
            choices: ['$3$', '$5$', '$10$', '$75$'],
            answerIndex: 0,
            explanation: r`Divide the number by the denominator: $15 \div 5 = 3$.`,
          },
        },
      ],
    },
    /* 5. area (define) */
    {
      materialLatex: r`\begin{definition}
The \textbf{area} of a shape is the amount of flat surface it covers. Area is measured in square units: a square with side $1$ cm has an area of $1$ square centimetre ($1\ \text{cm}^2$).
\end{definition}
A rectangle $5$ cm long and $3$ cm wide holds $3$ rows of $5$ unit squares: $5\times 3 = 15$ squares. So its area is $15\ \text{cm}^2$.
\begin{rule}
The area of a rectangle equals its length times its width:
\[ A = a\times b. \]
For a square, $A = a\times a$. If the area and one side are known, the other side is $b = A \div a$.
\end{rule}`,
      steps: [
        {
          say: r`Now area. Let's take a little square with sides of one centimetre — this is a unit square. Its area is one square centimetre. Measuring area means counting how many of these squares fit inside a shape.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Unit square', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-1, -3],
                [1, -3],
                [1, -1],
                [-1, -1],
              ],
            },
            { type: 'write', text: r`Side 1 cm, area $1\ \text{cm}^2$` },
          ],
        },
        {
          say: r`Now I'll split a rectangle five centimetres long and three centimetres wide into unit squares. There are five squares in each row, and there are three rows. We don't have to count them one by one: five times three — fifteen!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -6],
                [5, -6],
                [5, 0],
                [-5, 0],
              ],
            },
            { type: 'line', from: [-3, -6], to: [-3, 0] },
            { type: 'line', from: [-1, -6], to: [-1, 0] },
            { type: 'line', from: [1, -6], to: [1, 0] },
            { type: 'line', from: [3, -6], to: [3, 0] },
            { type: 'line', from: [-5, -4], to: [5, -4] },
            { type: 'line', from: [-5, -2], to: [5, -2] },
            { type: 'write', text: r`3 rows of 5: $5\times 3 = 15$` },
            { type: 'write', text: r`$A = 15\ \text{cm}^2$`, color: GREEN },
          ],
        },
        {
          say: r`So the area of a rectangle is length times width. In a square all the sides are equal, so we multiply the side by itself. If we know the area and one side, we find the other side by dividing.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Area formula', color: BLUE },
            { type: 'formula', latex: r`A = a\times b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Square: $A = a\times a$` },
            { type: 'write', text: r`Side: $b = A \div a$` },
          ],
        },
        {
          say: r`Come on, work it out. A square has sides of four centimetres. What is its area? Give the answer in square centimetres.`,
          board: [{ type: 'write', text: r`Square, $a = 4$ cm. $A = \ ?$`, color: RED }],
          check: {
            question: r`What is the area of a square with sides of $4$ cm?`,
            choices: [r`$16\ \text{cm}^2$`, r`$8\ \text{cm}^2$`, r`$16$ cm`, r`$12\ \text{cm}^2$`],
            answerIndex: 0,
            explanation: r`$A = a\times a = 4\times 4 = 16\ \text{cm}^2$. $16$ cm is the perimeter, not the area.`,
          },
        },
      ],
    },
    /* 6. units (method) */
    {
      materialLatex: r`\begin{rule}[units of measurement]
\begin{itemize}
\item Length: $1\ \text{cm} = 10\ \text{mm}$, $1\ \text{dm} = 10\ \text{cm}$, $1\ \text{m} = 100\ \text{cm}$, $1\ \text{km} = 1000\ \text{m}$.
\item Mass: $1\ \text{kg} = 1000\ \text{g}$.
\item Capacity: $1\ \text{l} = 1000\ \text{ml}$.
\end{itemize}
\end{rule}
To change a larger unit into a smaller one, we \textbf{multiply}: $3\ \text{kg} = 3\times 1000 = 3000\ \text{g}$.

Mixed units are written as a single unit: $2\ \text{m}\ 35\ \text{cm} = 200 + 35 = 235\ \text{cm}$.

Before adding or comparing quantities, we change them into \textbf{the same unit}.`,
      steps: [
        {
          say: r`Now units of measurement. There are a hundred centimetres in a metre and a thousand metres in a kilometre. A kilogram has a thousand grams, and a litre has a thousand millilitres. Copy this table into your exercise book!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Units', color: BLUE },
            { type: 'write', text: '1 cm = 10 mm, 1 dm = 10 cm' },
            { type: 'write', text: '1 m = 100 cm, 1 km = 1000 m' },
            { type: 'write', text: '1 kg = 1000 g, 1 l = 1000 ml' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`When we change a larger unit into a smaller one, we multiply. Three kilograms — three times a thousand, three thousand grams. What about two metres thirty-five centimetres? Two metres is two hundred centimetres, plus thirty-five — two hundred and thirty-five centimetres.`,
          board: [
            { type: 'write', text: r`$3$ kg $= 3\times 1000 = 3000$ g`, color: GREEN },
            { type: 'write', text: r`$2$ m $35$ cm $= 200 + 35 = 235$ cm`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you do it. How many centimetres are there in five metres? Remember how many centimetres are in one metre.`,
          board: [{ type: 'write', text: r`$5$ m $= \ ?$ cm`, color: RED }],
          check: {
            question: r`How many centimetres are there in $5$ m?`,
            choices: ['$500$ cm', '$50$ cm', '$5000$ cm', '$105$ cm'],
            answerIndex: 0,
            explanation: r`$1$ m $= 100$ cm, so $5$ m $= 5\times 100 = 500$ cm.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Find $\frac{1}{4}$ of $20$.
\end{example}
\begin{solution}
$20 \div 4 = 5$.
\end{solution}
\begin{example}
A rectangle is $6$ cm long and $4$ cm wide. Find its area and its perimeter.
\end{example}
\begin{solution}
$A = 6\times 4 = 24\ \text{cm}^2$. $\ P = 6 + 4 + 6 + 4 = 20$ cm.
\end{solution}
\begin{example}
The area of a square is $36\ \text{cm}^2$. How long is its side?
\end{example}
\begin{solution}
Which number multiplied by itself gives $36$? $6\times 6 = 36$, so the side is $6$ cm.
\end{solution}
\begin{example}[garden]
A garden is $8$ m long and $5$ m wide. Flowers were planted on $\frac{1}{4}$ of the garden. What area do the flowers cover?
\end{example}
\begin{solution}
Area of the garden: $8\times 5 = 40\ \text{m}^2$. One quarter of it: $40 \div 4 = 10\ \text{m}^2$.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples — from easy to hard. The first one: one quarter of twenty. We divide by the denominator: twenty divided by four is five. Easy, isn't it?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\frac{1}{4}$ of 20`, color: BLUE },
            { type: 'write', text: r`$20 \div 4 = 5$`, color: GREEN },
          ],
        },
        {
          say: r`The second one: six centimetres long, four centimetres wide. The area is six times four, twenty-four square centimetres. The perimeter is six, four, six, four — twenty centimetres altogether. See, these are two different things!`,
          board: [
            { type: 'write', text: '2) 6 cm by 4 cm', color: BLUE },
            { type: 'write', text: r`Area: $A = 6\times 4 = 24\ \text{cm}^2$`, color: GREEN },
            { type: 'write', text: r`Perimeter: $P = 6 + 4 + 6 + 4 = 20$ cm` },
          ],
        },
        {
          say: r`The third one: the area of a square is thirty-six square centimetres. What about its side? Which number multiplied by itself gives thirty-six? Let's remember the table: six times six is thirty-six. So the side is six centimetres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) Square, $A = 36\ \text{cm}^2$. $a = \ ?$`, color: BLUE },
            { type: 'write', text: r`$6\times 6 = 36$` },
            { type: 'write', text: r`$a = 6$ cm`, color: GREEN },
          ],
          check: {
            question: r`The area of a rectangle is $24\ \text{cm}^2$ and its length is $8$ cm. How wide is it?`,
            choices: ['$3$ cm', '$16$ cm', '$4$ cm', '$32$ cm'],
            answerIndex: 0,
            explanation: r`$b = A \div a = 24 \div 8 = 3$ cm. Check: $8\times 3 = 24$.`,
          },
        },
        {
          say: r`The fourth one is the garden problem. A garden is eight metres long and five metres wide. Flowers were planted on a quarter of it. First we find the area of the whole garden: eight times five — forty square metres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Garden 8 m by 5 m, flowers on $\frac{1}{4}$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -6],
                [4, -6],
                [4, -1],
                [-4, -1],
              ],
            },
            { type: 'line', from: [-2, -6], to: [-2, -1], color: RED },
            { type: 'write', text: r`Garden: $8\times 5 = 40\ \text{m}^2$` },
          ],
        },
        {
          say: r`Now we find a quarter of forty square metres: forty divided by four is ten. The flowers cover ten square metres. There you go — fractions and area together in one problem!`,
          board: [
            { type: 'write', text: r`Flowers: $40 \div 4 = 10\ \text{m}^2$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`A room is $6$ m long and $3$ m wide. A carpet covers $\frac{1}{2}$ of the floor. What is the area of the carpet?`,
            choices: [r`$9\ \text{m}^2$`, r`$18\ \text{m}^2$`, r`$9$ m`, r`$4\ \text{m}^2$`],
            answerIndex: 0,
            explanation: r`Floor: $6\times 3 = 18\ \text{m}^2$. Half of it: $18 \div 2 = 9\ \text{m}^2$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
$\frac{1}{8} > \frac{1}{3}$ because $8 > 3$ — \emph{wrong}. The more pieces there are, the smaller they are: $\frac{1}{8} < \frac{1}{3}$.
\end{remark}
\begin{remark}[mistake 2]
Mixing up area and perimeter. For a $4$ cm by $3$ cm rectangle, $A = 4 + 3 + 4 + 3 = 14$ is \emph{wrong} — that is the perimeter. Area: $A = 4\times 3 = 12\ \text{cm}^2$.
\end{remark}
\begin{remark}[mistake 3]
Thinking that $1\ \text{m} = 10\ \text{cm}$. Correct: $1\ \text{m} = 100\ \text{cm}$. So $1\ \text{m}\ 20\ \text{cm} = 120\ \text{cm}$, not $30$ cm.
\end{remark}`,
      steps: [
        {
          say: r`Now let's look at some common mistakes. The first one: thinking that because eight is bigger than three, one eighth is bigger too. No! If we cut a cake into eight, the pieces are small. One eighth is smaller than one third.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{1}{8} > \frac{1}{3}$ ✗`, color: RED },
            { type: 'write', text: r`$\frac{1}{8} < \frac{1}{3}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: adding up the sides instead of finding the area. For a four by three centimetre rectangle, fourteen is the perimeter! The area is four times three, twelve square centimetres.`,
          board: [
            { type: 'write', text: r`$A = 4 + 3 + 4 + 3 = 14$ ✗`, color: RED },
            { type: 'write', text: r`$A = 4\times 3 = 12\ \text{cm}^2$ ✓`, color: GREEN },
            { type: 'write', text: 'Area — multiply, perimeter — add' },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake: thinking that one metre is ten centimetres. There are a hundred centimetres in a metre! So one metre twenty centimetres is a hundred and twenty centimetres. Come on, try one yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1$ m $20$ cm $= 30$ cm ✗`, color: RED },
            { type: 'write', text: r`$1$ m $20$ cm $= 100 + 20 = 120$ cm ✓`, color: GREEN },
          ],
          check: {
            question: r`How many grams are there in $2$ kg $500$ g?`,
            choices: ['$2500$ g', '$700$ g', '$2050$ g', '$25$ g'],
            answerIndex: 0,
            explanation: r`$2$ kg $= 2000$ g, $\ 2000 + 500 = 2500$ g.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item A fraction is an equal part of a whole. The denominator is how many parts, the numerator is how many are taken. A unit fraction of a number: divide the number by the denominator.
\item The bigger the denominator, the smaller the piece: $\frac{1}{8} < \frac{1}{3}$.
\item Area of a rectangle: $A = a\times b$, in square units ($\text{cm}^2$, $\text{m}^2$).
\item $1\ \text{m} = 100\ \text{cm}$, $1\ \text{kg} = 1000\ \text{g}$, $1\ \text{l} = 1000\ \text{ml}$; first change to the same unit.
\end{itemize}
\textbf{Coming up next:} finding several parts of a number, fractions, larger numbers.`,
      steps: [
        {
          say: r`Let's sum up. A fraction is an equal part of a whole, and to find a unit fraction of a number we divide it by the denominator. The area of a rectangle is length times width. And we always change quantities into the same unit.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$\frac{1}{3}$ of 12 $= 12 \div 3 = 4$` },
            { type: 'formula', latex: r`A = a\times b` },
            { type: 'write', text: '1 m = 100 cm, 1 kg = 1000 g', color: RED },
          ],
        },
        {
          say: r`Today we cut a cake, counted squares and planted flowers in a garden. At home, measure the length and width of your room in steps and roughly work out its area. Well done, you did a brilliant job!`,
          board: [
            { type: 'write', text: 'Homework: find the area of your room', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
