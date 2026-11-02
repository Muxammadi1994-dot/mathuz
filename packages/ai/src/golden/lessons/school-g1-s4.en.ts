import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** x-coordinate of the mark k (cm) on the drawn ruler. */
const rx = (k: number) => -6 + 1.5 * k;
/** A ruler 0..8 cm whose top edge is at height y. */
const ruler = (y: number) => [
  {
    type: 'polygon' as const,
    points: [
      [-6.8, y - 2],
      [6.8, y - 2],
      [6.8, y],
      [-6.8, y],
    ] as P[],
  },
  ...Array.from({ length: 9 }, (_, k) => ({
    type: 'line' as const,
    from: [rx(k), y] as P,
    to: [rx(k), y - 0.7] as P,
  })),
  ...Array.from({ length: 9 }, (_, k) => ({
    type: 'point' as const,
    at: [rx(k), y - 1.3] as P,
    label: String(k),
  })),
];

/** Grade 1. Shapes and measuring length — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g1-s4',
  locale: 'en',
  grade: 1,
  plan: {
    title: 'Shapes and Measuring',
    objectives: [
      'Recognises a circle, a triangle, a square and a rectangle',
      'Counts the sides and corners of a shape correctly',
      'Measures the length of a line segment in centimetres with a ruler',
      'Solves problems by adding and subtracting lengths',
    ],
    prerequisites: [
      'Counting to 10',
      'Addition and subtraction within 10',
      'Comparing: greater, less',
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Shapes All Around Us',
        goal: 'Remind the child of shapes they know through everyday objects',
        keyPoints: [
          'A coin and a clock look like circles',
          'A page of an exercise book is a rectangle',
          'Triangle, square',
        ],
        exampleIdeas: ['a coin is a circle', 'an exercise book is a rectangle'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A Little House and Two Pencils',
        goal: 'Show why we need to know shapes and to measure length',
        keyPoints: [
          'A little house is built from shapes',
          'Which pencil is longer? We cannot tell for sure by looking, so we need to measure',
        ],
        exampleIdeas: ['square + triangle = house', 'two pencils'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Let's Count Sides and Corners",
        goal: 'The student notices that a shape has the same number of sides and corners',
        keyPoints: [
          'Triangle: 3 sides, 3 corners',
          'Square and rectangle: 4 of each',
          'Circle: no sides and no corners',
          'Pentagon: 5 of each',
        ],
        exampleIdeas: ['triangle 3', 'square 4', 'pentagon 5'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Shapes and the Centimetre',
        goal: 'Name the shapes clearly, give the property of a square and introduce the centimetre as a unit of length',
        keyPoints: [
          'A side is a straight part of the edge; a corner is where two sides meet',
          'All the sides of a square are equal',
          'The unit of length is the centimetre (cm)',
          'Each gap on a ruler is 1 cm',
        ],
        exampleIdeas: ['square: 4 equal sides', '1 cm'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Measuring with a Ruler',
        goal: 'Teach the exact steps for measuring',
        keyPoints: [
          'Put the 0 mark of the ruler at one end of the segment',
          'The ruler must lie along the segment',
          'The number at the other end tells us how many centimetres',
          'Write "cm" in the answer',
        ],
        exampleIdeas: ['a 6 cm segment'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: From Easy to Harder',
        goal: 'Step by step: counting shapes → number of corners → measuring → adding/subtracting lengths → riddle',
        keyPoints: [
          'Four-sided shapes in a picture of a house',
          'The corners of two triangles',
          'Measuring a segment',
          'Joining two segments',
          'Which ribbon is longer, and by how much',
          'How many triangles are hiding in the picture',
        ],
        exampleIdeas: [
          '3 four-sided shapes',
          '3 + 3 = 6',
          '4 cm',
          '5 + 3 = 8 cm',
          '9 − 4 = 5 cm',
          '3 triangles',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Be Careful: Common Mistakes',
        goal: 'Look at mistakes in measuring and counting, and fix them',
        keyPoints: [
          'Starting the ruler at 1 instead of 0: the answer comes out 1 cm too long',
          'Counting the same corner twice',
          'Thinking a tilted square is not a square',
        ],
        exampleIdeas: ['from 1 to 7 is 6 cm, not 7 cm', 'a square standing on its corner'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring together what we learned in the lesson',
        keyPoints: [
          'A triangle has 3 sides and 3 corners, a square and a rectangle have 4 of each, and a circle has none.',
          'We measure length with a ruler: put the 0 mark at one end of the segment and read the number at the other end.',
          'The unit of length is the centimetre, and we can add and subtract lengths just like numbers.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Look around you: things look like \textbf{shapes}.
\begin{itemize}
\item A coin, a clock, a plate: a \textbf{circle}.
\item A page of an exercise book, a door: a \textbf{rectangle}.
\item A square on a chessboard: a \textbf{square}.
\item A triangular road sign: a \textbf{triangle}.
\end{itemize}`,
      steps: [
        {
          say: r`Hello, my friend! Today we are going on a trip to the world of shapes. Look at the board: a circle, a square and a triangle. Are there things around you that look like them? For example, a clock looks like a circle!`,
          board: [
            { type: 'write', text: 'The world of shapes', color: BLUE },
            { type: 'circle', center: [-5, -1], r: 1.8 },
            {
              type: 'polygon',
              points: [
                [-2, -2.8],
                [1.5, -2.8],
                [1.5, 0.7],
                [-2, 0.7],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3, -2.8],
                [7, -2.8],
                [5, 0.8],
              ],
            },
            { type: 'write', text: 'circle, square, triangle' },
          ],
        },
        {
          say: r`What shape is a page of your exercise book? It's a rectangle: it looks like a stretched square. Now here's a question: which shape does a coin in your pocket look like?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A page of a book is a rectangle', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-3, -4],
                [3, -4],
                [3, 4],
                [-3, 4],
              ],
            },
          ],
          check: {
            question: 'Which shape does a coin look like?',
            choices: ['A circle', 'A square', 'A triangle'],
            answerIndex: 0,
            explanation: 'A coin is round and has no corners, so it looks like a circle.',
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[a little house]
We build a house from shapes: the wall is a \textbf{square}, the roof is a \textbf{triangle}, the door is a \textbf{rectangle}, and the sun is a \textbf{circle}.
\end{example}
\begin{example}[two pencils]
There are two pencils on the table, and they are not lined up. Which one is longer? It is hard to tell for sure just by looking. To find out, we need to \textbf{measure}.
\end{example}`,
      steps: [
        {
          say: r`Look, I've made a little house out of shapes! The wall is a square, the roof is a triangle, the door is a rectangle, and the sun is a circle. If we know our shapes, we can build any picture.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-3, -5],
                [3, -5],
                [3, 1],
                [-3, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-4, 1],
                [4, 1],
                [0, 5],
              ],
            },
            {
              type: 'polygon',
              points: [
                [0.8, -5],
                [2.2, -5],
                [2.2, -1.5],
                [0.8, -1.5],
              ],
            },
            { type: 'circle', center: [6, 5], r: 1.2 },
            { type: 'write', text: 'House: square, triangle, circle', color: BLUE },
          ],
        },
        {
          say: r`Now look at these two pencils. They are not lined up, so which one is longer? What do you think? Our eyes can trick us, so today we will also learn to measure length with a ruler.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Which pencil is longer?', color: BLUE },
            { type: 'line', from: [-6, 2], to: [0, 2], color: BLUE },
            { type: 'line', from: [-1, -1], to: [6.5, -1], color: RED },
            { type: 'write', text: 'Eyes can trick us, so we measure!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`The straight lines around the edge of a shape are its \textbf{sides}. The places where the sides meet are its \textbf{corners} (vertices).

\textbf{Let's count:}
\begin{itemize}
\item a triangle has $3$ sides and $3$ corners;
\item a square has $4$ sides and $4$ corners;
\item a pentagon has $5$ sides and $5$ corners;
\item a circle has no sides and no corners.
\end{itemize}
In every polygon the number of sides is the same as the number of corners!`,
      steps: [
        {
          say: r`Let's look at a triangle. I've numbered its corners: one, two, three. Now let's count its sides: one, two, three. Three corners and three sides. That's why it's called a "tri-angle": "tri" means three!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [0, 4],
              ],
              labels: ['1', '2', '3'],
            },
            { type: 'write', text: 'Triangle: 3 sides, 3 corners', color: GREEN },
          ],
        },
        {
          say: r`Now a square. Let's count its corners: one, two, three, four. It has four sides too. And look at the circle: it has no corners at all, it's smooth and round.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-1, -3],
                [-1, 3],
                [-7, 3],
              ],
              labels: ['1', '2', '3', '4'],
            },
            { type: 'circle', center: [4, 0], r: 3 },
            { type: 'write', text: 'Square: 4 of each. Circle: no corners', color: GREEN },
          ],
        },
        {
          say: r`This shape is a pentagon. Now you count: how many corners does it have? Start at one corner, go all the way round, and don't count any corner twice.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [0, 4],
                [3.8, 1.2],
                [2.4, -3.2],
                [-2.4, -3.2],
                [-3.8, 1.2],
              ],
            },
            { type: 'write', text: 'How many corners?', color: RED },
          ],
          check: {
            question: 'How many corners does a pentagon have?',
            choices: ['5', '4', '6'],
            answerIndex: 0,
            explanation:
              'We count all the way round: $1, 2, 3, 4, 5$. The name tells us too: "penta" means five.',
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
A \textbf{triangle} is a shape with $3$ sides and $3$ corners. A \textbf{quadrilateral} is a shape with $4$ sides and $4$ corners.
\end{definition}
\begin{property}
All $4$ sides of a \textbf{square} are equal. The opposite sides of a \textbf{rectangle} are equal. A \textbf{circle} has no sides and no corners.
\end{property}
\begin{definition}
A unit of length is the \textbf{centimetre}, written \textbf{cm} for short. The distance between two neighbouring numbers on a ruler is $1$ cm.
\end{definition}`,
      steps: [
        {
          say: r`Now let's say the names of the shapes clearly. A shape with three sides is a triangle, and a shape with four sides is a quadrilateral. A square is a special quadrilateral: all its sides are the same length.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3 sides: triangle', color: BLUE },
            { type: 'write', text: '4 sides: quadrilateral', color: BLUE },
            { type: 'write', text: 'Square: all sides are equal', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`To measure length we need a unit. It's the centimetre, and we write it as "cm" for short. Look at the ruler: the gap between two neighbouring numbers is one centimetre. That's about as wide as your fingernail!`,
          board: [
            { type: 'write', text: 'Unit of length: centimetre (cm)', color: BLUE },
            { type: 'underline', color: BLUE },
            ...ruler(-3),
            { type: 'line', from: [rx(0), -2.5], to: [rx(1), -2.5], color: RED },
          ],
        },
        {
          say: r`Let's check whether you know your shapes well. How many corners does a circle have? Think, and then answer.`,
          board: [{ type: 'write', text: 'How many corners does a circle have?', color: RED }],
          check: {
            question: 'How many corners does a circle have?',
            choices: ['0', '1', '4'],
            answerIndex: 0,
            explanation: 'A circle is round, so it has no sides and no corners: $0$.',
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[how to measure]
\begin{enumerate}
\item Put the \textbf{$0$} mark of the ruler at one end of the segment.
\item The ruler must lie along the segment, right next to it.
\item The number at the other end of the segment tells us how many centimetres long it is.
\item Write "cm" in the answer.
\end{enumerate}
\end{rule}
\begin{example}
One end of the segment is at $0$, and the other end is at $6$. The segment is $6$ cm long.
\end{example}`,
      steps: [
        {
          say: r`Now let's learn how to measure with a ruler. There are four steps. The most important one is the first: put the zero mark of the ruler at the start of the segment!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'How to measure', color: BLUE },
            { type: 'write', text: '1) Put 0 at the start of the segment' },
            { type: 'write', text: '2) The ruler lies along the segment' },
            { type: 'write', text: '3) Read the number at the other end' },
            { type: 'write', text: '4) Write "cm" in the answer' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Look: the start of the red segment is at zero on the ruler. Which number is at its end? Six! So the segment is six centimetres long.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [rx(0), 1], to: [rx(6), 1], color: RED },
            ...ruler(0),
            { type: 'write', text: 'Segment: 6 cm', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you measure. The blue segment starts at zero. Which number is at its end? Point to it with your finger, and then answer.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [rx(0), 1], to: [rx(7), 1], color: BLUE },
            ...ruler(0),
          ],
          check: {
            question: 'The blue segment starts at 0 and ends at 7. How long is it?',
            choices: ['7 cm', '6 cm', '8 cm'],
            answerIndex: 0,
            explanation: 'If it starts at $0$, the number at the end is the length: $7$ cm.',
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}[a little house]
The picture of a house has a wall (a square), a window (a square) and a door (a rectangle). How many four-sided shapes are in the picture?
\end{example}
\begin{solution}
The wall, the window and the door: $3$ four-sided shapes.
\end{solution}
\begin{example}
How many corners do $2$ triangles have altogether?
\end{example}
\begin{solution}
Each one has $3$: $3+3=6$ corners.
\end{solution}
\begin{example}
One end of a segment is at the $0$ mark of the ruler, and the other is at the $4$ mark. How long is the segment?
\end{example}
\begin{solution}
$4$ cm.
\end{solution}
\begin{example}
We put a $5$ cm segment and a $3$ cm segment end to end. How long is the whole line?
\end{example}
\begin{solution}
$5+3=8$ cm.
\end{solution}
\begin{example}[ribbons]
The red ribbon is $9$ cm long, and the blue ribbon is $4$ cm long. How much longer is the red ribbon than the blue one?
\end{example}
\begin{solution}
It is $9-4=5$ cm longer.
\end{solution}
\begin{example}[hidden triangles]
A line is drawn from the top corner of a triangle down to its bottom side. How many triangles are in the picture?
\end{example}
\begin{solution}
$2$ small triangles (on the left and on the right) and $1$ big triangle (the whole shape). $3$ altogether.
\end{solution}`,
      steps: [
        {
          say: r`Now for some examples, from easy to harder. Number one: how many four-sided shapes are there in the house? The wall is one, the window is two, the door is three. Three four-sided shapes!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-3, -5],
                [3, -5],
                [3, 1],
                [-3, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-4, 1],
                [4, 1],
                [0, 5],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-2, -1.5],
                [-0.5, -1.5],
                [-0.5, 0],
                [-2, 0],
              ],
            },
            {
              type: 'polygon',
              points: [
                [0.8, -5],
                [2.2, -5],
                [2.2, -1.5],
                [0.8, -1.5],
              ],
            },
            {
              type: 'write',
              text: '1) 4-sided shapes: wall, window, door: 3',
              color: GREEN,
            },
          ],
        },
        {
          say: r`Number two: how many corners do two triangles have altogether? Each one has three. Three plus three equals six corners. Look, shapes and sums have become friends!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -2],
                [-2, -2],
                [-4.5, 2.5],
              ],
            },
            {
              type: 'polygon',
              points: [
                [2, -2],
                [7, -2],
                [4.5, 2.5],
              ],
            },
            { type: 'write', text: '2) $3 + 3 = 6$ corners', color: GREEN },
          ],
          check: {
            question: 'How many corners do 2 squares have altogether?',
            choices: ['8', '6', '4'],
            answerIndex: 0,
            explanation: r`Each square has $4$ corners: $4+4=8$.`,
          },
        },
        {
          say: r`Number three is measuring. The segment starts at zero and ends at four. So it is four centimetres long. Don't forget to write "cm" in the answer!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [rx(0), 1], to: [rx(4), 1], color: RED },
            ...ruler(0),
            { type: 'write', text: '3) Segment: 4 cm', color: GREEN },
          ],
        },
        {
          say: r`Number four: we put a five-centimetre blue segment and a three-centimetre red segment end to end. How long is the whole line? Five plus three equals eight centimetres. Look, on the ruler it reaches eight too!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [rx(0), 1], to: [rx(5), 1], color: BLUE },
            { type: 'line', from: [rx(5), 1], to: [rx(8), 1], color: RED },
            ...ruler(0),
            { type: 'write', text: '4) $5 + 3 = 8$ cm', color: GREEN },
          ],
        },
        {
          say: r`Number five: the red ribbon is nine centimetres, and the blue ribbon is four centimetres. How much longer is the red one? We find the extra part by subtracting: nine minus four equals five centimetres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) Red: 9 cm, blue: 4 cm', color: BLUE },
            { type: 'line', from: [-6.75, 0], to: [6.75, 0], color: RED },
            { type: 'line', from: [-6.75, -2], to: [-0.75, -2], color: BLUE },
            { type: 'write', text: '$9 - 4 = 5$ cm longer', color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question:
              'One ribbon is 8 cm long and the other is 6 cm. How much longer is the first one?',
            choices: ['2 cm', '14 cm', '3 cm'],
            answerIndex: 0,
            explanation: r`We find the difference: $8-6=2$ cm.`,
          },
        },
        {
          say: r`And the last one is a riddle! I drew a line from the top of a triangle down to the bottom. How many triangles can you see? Lots of people say two. But the whole big shape is a triangle too! Two small ones and one big one: three altogether.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [0, 4],
              ],
            },
            { type: 'line', from: [0, 4], to: [0, -4], color: RED },
            { type: 'write', text: '6) 2 small + 1 big = 3', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Starting the ruler at $1$ instead of $0$. If a segment goes from $1$ to $7$, saying it is "$7$ cm" is \emph{wrong}: the answer comes out $1$ cm \textbf{too long}. The right answer: $7-1=6$ cm. Better still, always measure from $0$.
\end{remark}
\begin{remark}[Mistake 2]
Counting the same corner twice. Start at one corner, go all the way round, and stop when you get back to where you started.
\end{remark}
\begin{remark}[Mistake 3]
Thinking that a square standing on its corner is "not a square". Turning a shape does not change it: it still has $4$ equal sides, so it is a square.
\end{remark}`,
      steps: [
        {
          say: r`Now let's look at where we need to be careful. Mistake one: starting the ruler at one instead of zero. The segment goes from one to seven, and some children say "seven centimetres". But count the gaps: there are only six! The answer came out one too many.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [rx(1), 1], to: [rx(7), 1], color: RED },
            ...ruler(0),
            { type: 'write', text: '"7 cm" ✗   $7 - 1 = 6$ cm ✓', color: GREEN },
            { type: 'write', text: 'Always measure from 0!', color: RED },
          ],
        },
        {
          say: r`Mistake two: counting the same corner twice. We go all the way round, get back to where we started, and say "five" again by accident. The rule: when you get back to the corner you started from, stop!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [3, 3],
                [-3, 3],
              ],
              labels: ['1', '2', '3', '4'],
            },
            { type: 'write', text: '1, 2, 3, 4, "5" ✗ → 4 ✓', color: GREEN },
          ],
        },
        {
          say: r`Mistake three: if we stand a square on its corner, some children think it isn't a square any more. But turning a shape doesn't change it! It still has four sides, and they are all equal. It's the same square.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [0, 4],
                [4, 0],
                [0, -4],
                [-4, 0],
              ],
            },
            { type: 'write', text: 'Turned round, it is still a square ✓', color: GREEN },
          ],
          check: {
            question:
              'A segment starts at the 1 mark on the ruler and ends at the 6 mark. How long is it?',
            choices: ['5 cm', '6 cm', '7 cm'],
            answerIndex: 0,
            explanation: r`Count the gaps: $6-1=5$ cm. Saying $6$ cm is the mistake of starting the ruler at $1$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A triangle has $3$ sides and corners; a square and a rectangle have $4$ of each; a circle has none.
\item All the sides of a square are equal.
\item A unit of length is the centimetre (cm). When we measure, we put the $0$ mark of the ruler at the start of the segment.
\item We can add and subtract lengths: $5$ cm $+$ $3$ cm $= 8$ cm.
\end{itemize}
\textbf{Next lessons:} numbers to $100$, decimetres and metres.`,
      steps: [
        {
          say: r`Let's sum up. A triangle has three sides and corners, a square and a rectangle have four of each, and a circle has none. We measure length with a ruler, and we always start from zero.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'Triangle: 3, square: 4, circle: 0' },
            { type: 'write', text: 'Measure from 0, the unit is cm', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: '$5 + 3 = 8$ cm, $9 - 4 = 5$ cm', color: GREEN },
          ],
        },
        {
          say: r`Do you remember the two pencils? Now you can measure them with a ruler and say for sure which one is longer. At home, look for shapes around you and try measuring your pencil. Well done, you worked brilliantly today!`,
          board: [
            { type: 'write', text: 'Homework: find shapes at home' },
            { type: 'write', text: 'Measure your pencil with a ruler', color: GREEN },
          ],
        },
      ],
    },
  ],
};
