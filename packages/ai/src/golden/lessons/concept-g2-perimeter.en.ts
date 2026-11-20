import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const rect = (x1: number, y1: number, x2: number, y2: number): A => ({
  type: 'polygon',
  points: [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ],
});
/** A rectangle w × h (in cm, 1 cm = s grid units) centred at the origin, with its side lengths written around it. */
const box = (w: number, h: number, unit: string, s = 1.4): A[] => {
  const x = (w * s) / 2;
  const y = (h * s) / 2;
  return [
    rect(-x, -y, x, y),
    { type: 'point', at: [-0.6, -y - 1.6], label: `${w} ${unit}` },
    { type: 'point', at: [-0.6, y + 0.2], label: `${w} ${unit}` },
    { type: 'point', at: [-x - 2.2, -0.4], label: `${h} ${unit}` },
    { type: 'point', at: [x + 0.3, -0.4], label: `${h} ${unit}` },
  ];
};

/** Grade 2. Concept lesson: perimeter — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s3',
  conceptId: 'g2-perimeter',
  locale: 'en',
  grade: 2,
  plan: {
    title: 'Perimeter',
    objectives: [
      'Explain that the perimeter is the sum of the lengths of all the sides of a shape',
      'Find the perimeter of a triangle, a rectangle and a square',
      'Work out the perimeter of a rectangle as (a + b) × 2 and of a square as a × 4',
      'When the sides are given in different units, change them to the same unit first',
      'Find a missing side from the perimeter',
    ],
    prerequisites: [
      'Measuring the length of a line segment: cm, dm, m',
      '1 dm = 10 cm',
      'Multiplying by 2 and by 4',
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: the length of a broken line',
        goal: 'Review adding the lengths of several segments',
        keyPoints: [
          'The length of a broken line is the sum of the lengths of its parts',
          '2 + 3 + 4 = 9 cm',
        ],
        exampleIdeas: ['5 cm, 1 cm, 3 cm'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A fence for the garden',
        goal: 'Show why we need to know the length around a shape',
        keyPoints: [
          'A garden 6 m by 4 m: how much netting do we need?',
          'Ribbon for a picture frame',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'An ant walks around the edge of a shape',
        goal: 'The path all the way round is the sum of the sides; equal sides come in pairs',
        keyPoints: ['5 + 3 + 5 + 3 = 16', '(5 + 3) × 2 = 16', '4 + 4 + 4 + 4 = 4 × 4'],
        exampleIdeas: ['Triangle: 3, 4, 5 cm'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition and formulas',
        goal: 'The definition of perimeter; short formulas for a rectangle and a square, and why they work',
        keyPoints: [
          'P is the sum of all the sides',
          'Rectangle: P = (a + b) × 2 — opposite sides are equal',
          'Square: P = a × 4',
          'All sides in the same unit',
        ],
        exampleIdeas: ['7 cm and 2 cm → 18 cm'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Shapes on squared paper and the reverse problem',
        goal: 'Find the perimeter on squared paper and find a side from the perimeter',
        keyPoints: [
          'We count the sides, not the squares',
          'Square: 20 ÷ 4 = 5',
          'Rectangle: (16 − 5 − 5) ÷ 2 = 3',
        ],
        exampleIdeas: ['Square with perimeter 12 cm → side 3 cm'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Garden → frame → different units → comparing two shapes → missing side',
        keyPoints: [
          '6 m and 4 m',
          'Square 8 cm',
          '1 dm and 4 cm',
          'Square 5 cm and 6 × 4 cm',
          'P = 18 cm, a = 6 cm',
        ],
        exampleIdeas: ['20 m', '32 cm', '28 cm', 'equal', '3 cm'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Stopping after two sides, multiplying, mixing up units',
        keyPoints: ['5 + 3 = 8 ✗', '5 × 3 = 15 ✗', '1 dm and 4 cm: (1 + 4) × 2 ✗'],
        exampleIdeas: ['9 cm and 1 cm'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the formulas together',
        keyPoints: ['P is the sum of the sides', '(a + b) × 2 and a × 4', 'The same unit'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{The length of a broken line} is the sum of the lengths of all its parts. For example, if its parts are $2$ cm, $3$ cm and $4$ cm, its length is $2 + 3 + 4 = 9$ cm.`,
      steps: [
        {
          say: r`Hello, my friend! On the board there's a broken line — it looks like a mountain path. It's made of three parts. We measured them with a ruler: the first part is two centimetres, the second is three centimetres, and the third is four centimetres.`,
          board: [
            { type: 'write', text: 'A broken line', color: BLUE },
            { type: 'line', from: [-7, -4], to: [-7, -1] },
            { type: 'line', from: [-7, -1], to: [-2.5, -1] },
            { type: 'line', from: [-2.5, -1], to: [-2.5, 5] },
            { type: 'point', at: [-8.3, -3.2], label: '2 cm' },
            { type: 'point', at: [-5.5, -2.8], label: '3 cm' },
            { type: 'point', at: [-2.2, 1.5], label: '4 cm' },
          ],
        },
        {
          say: r`If an ant walks along this path, how far does it go? We add up all the parts: two plus three plus four is nine centimetres. The length of a broken line is the sum of the lengths of its parts.`,
          board: [
            { type: 'write', text: r`$2 + 3 + 4 = 9$ cm`, color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'Length = the sum of the parts' },
          ],
        },
        {
          say: r`Now you work it out. A broken line has parts of five centimetres, one centimetre and three centimetres. How long is it?`,
          board: [{ type: 'write', text: r`Parts: $5$ cm, $1$ cm, $3$ cm`, color: RED }],
          check: {
            question: 'How long is the broken line?',
            choices: ['$9$ cm', '$8$ cm', '$15$ cm', '$513$ cm'],
            answerIndex: 0,
            explanation: r`$5 + 1 + 3 = 9$ cm. ($8 = 5 + 3$ — one part was left out; $15 = 5 \times 3$ — the numbers were multiplied; $513$ — the digits were written side by side.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Grandad's garden is a rectangle: it is $6$ m long and $4$ m wide. We need to put netting all the way around the garden. How many metres of netting do we need?
\end{example}
To answer this, we need to know how long the way \emph{around} the garden is — its perimeter.`,
      steps: [
        {
          say: r`My grandad has a garden. It's a rectangle: six metres long and four metres wide. Chickens keep getting into the garden and pecking at the young plants! Grandad wants to put netting all the way around it. How many metres of netting should he ask for at the shop?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Garden: $6$ m by $4$ m`, color: BLUE },
            ...box(6, 4, 'm', 1.4),
            ...range(0, 3).map((i): A => ({ type: 'circle', center: [-2.5 + 2.5 * i, 0], r: 0.8 })),
          ],
        },
        {
          say: r`The netting doesn't go inside the garden — it goes along the edge, all the way around. So we need to know how long the way around the garden is. The length around a shape is called the perimeter. Today we'll learn how to find it. Ribbon for a picture frame, a border around a room — it's all the same question.`,
          board: [
            { type: 'write', text: 'How far around? — the perimeter', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`An ant started at one corner of a rectangle, walked along its edge and came back to the same corner. The sides are $5$ cm, $3$ cm, $5$ cm, $3$ cm. The ant's path:
\[ 5 + 3 + 5 + 3 = 16 \text{ cm}. \]
Opposite sides are equal, so $5 + 3$ comes twice: $(5 + 3) \times 2 = 8 \times 2 = 16$. In a square all four sides are equal: $4 + 4 + 4 + 4 = 4 \times 4 = 16$.`,
      steps: [
        {
          say: r`Let's watch an ant. It starts at the bottom left corner of a rectangle. It walks five centimetres along the bottom side, three along the right side, five more along the top side, three more along the left side — and it's back where it started. Five, three, five, three — sixteen centimetres altogether.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5 + 3 + 5 + 3 = 16$ cm`, color: GREEN },
            ...box(5, 3, 'cm', 1.4),
            { type: 'point', at: [-3.5, -2.1], label: 'start' },
          ],
        },
        {
          say: r`Did you notice something? In a rectangle, opposite sides are equal: five and five, three and three. So we take five plus three twice: eight times two is sixteen. And in a square, all four sides are equal: for a square with four-centimetre sides, four times four is sixteen.`,
          board: [
            { type: 'write', text: r`$(5 + 3) \times 2 = 8 \times 2 = 16$`, color: BLUE },
            { type: 'write', text: r`Square: $4 + 4 + 4 + 4 = 4 \times 4 = 16$`, color: BLUE },
            ...box(4, 4, 'cm', 1.4),
          ],
        },
        {
          say: r`Now let's walk around a triangle. Its sides are three, four and five centimetres. How far does the ant walk?`,
          board: [
            { type: 'write', text: r`Triangle: $3$, $4$, $5$ cm`, color: RED },
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [-3, 5],
              ],
            },
            { type: 'point', at: [-0.6, -4.6], label: '3 cm' },
            { type: 'point', at: [-5.2, 0.4], label: '4 cm' },
            { type: 'point', at: [0.4, 1.2], label: '5 cm' },
          ],
          check: {
            question:
              'The sides of a triangle are $3$, $4$, $5$ cm. How many centimetres does the ant walk?',
            choices: ['$12$ cm', '$7$ cm', '$60$ cm', '$9$ cm'],
            answerIndex: 0,
            explanation: r`We add all the sides: $3 + 4 + 5 = 12$ cm. ($7 = 3 + 4$ and $9 = 4 + 5$ — one side was left out; $60 = 3 \times 4 \times 5$ — the sides were multiplied.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
The \textbf{perimeter} of a polygon is the sum of the lengths of all its sides. The perimeter is written with the letter $P$.
\end{definition}
\begin{rule}
\begin{itemize}
\item A rectangle (with sides $a$ and $b$): $\ P = (a + b) \times 2$.
\item A square (with side $a$): $\ P = a \times 4$.
\end{itemize}
\end{rule}
\textbf{Why?} The opposite sides of a rectangle are equal, so $a + b + a + b = (a + b) \times 2$. In a square all four sides are equal: $a + a + a + a = a \times 4$.

\textbf{Important:} all the sides must be in the same unit (all in cm or all in m). The perimeter comes out in that unit too.`,
      steps: [
        {
          say: r`Now an exact definition. The perimeter of a shape is the sum of the lengths of all its sides. We write it with a capital letter P. The difference from a broken line: with a perimeter, the path is closed — we come back to where we started.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Perimeter — the sum of all the sides', color: BLUE },
            { type: 'box', color: RED },
            { type: 'write', text: r`We write it as $P$` },
          ],
        },
        {
          say: r`There's a short formula for a rectangle. Let's call its length a and its width b. Opposite sides are equal, so a plus b comes twice: P equals a plus b, in brackets, times two. We work out the brackets first!`,
          board: [
            { type: 'formula', latex: r`P = (a + b) \times 2` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Because $a + b + a + b$` },
            rect(-3.5, -2, 3.5, 2),
            { type: 'point', at: [-0.4, -3.6], label: 'a' },
            { type: 'point', at: [-0.4, 2.2], label: 'a' },
            { type: 'point', at: [-4.6, -0.4], label: 'b' },
            { type: 'point', at: [3.8, -0.4], label: 'b' },
          ],
        },
        {
          say: r`In a square, all four sides are equal. If the side is a, then P equals a times four. One more important rule: all the sides must be in the same unit — all in centimetres or all in metres. The answer is written in that unit too.`,
          board: [
            { type: 'formula', latex: r`P = a \times 4` },
            { type: 'box', color: RED },
            { type: 'write', text: 'All sides in the same unit!', color: GREEN },
            rect(-2.5, -2.5, 2.5, 2.5),
            { type: 'point', at: [-0.4, -4.1], label: 'a' },
            { type: 'point', at: [-3.6, -0.4], label: 'a' },
          ],
        },
        {
          say: r`Let's check. A rectangle is seven centimetres long and two centimetres wide. What's its perimeter? Put the numbers into the formula: add inside the brackets first.`,
          board: [{ type: 'write', text: r`$a = 7$ cm, $\ b = 2$ cm, $\ P = \ ?$`, color: RED }],
          check: {
            question: 'A rectangle is $7$ cm by $2$ cm. Its perimeter is:',
            choices: ['$18$ cm', '$9$ cm', '$14$ cm', '$11$ cm'],
            answerIndex: 0,
            explanation: r`$P = (7 + 2) \times 2 = 9 \times 2 = 18$ cm. ($9$ — only two sides; $14 = 7 \times 2$ — the numbers were multiplied; $11 = 7 + 2 + 2$ — one side was forgotten.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{On squared paper}, to find the perimeter we count the sides of the squares along the edge of the shape (not the squares inside!). The sides of the shape in the picture are $4, 2, 2, 1, 2, 3$ squares long, $\ P = 14$.

\textbf{The reverse problem.} If we know the perimeter, we can find a side:
\begin{itemize}
\item a square, $P = 20$ cm: $\ a = 20 \div 4 = 5$ cm;
\item a rectangle, $P = 16$ cm, $a = 5$ cm: the two long sides are $5 + 5 = 10$, the two short sides are $16 - 10 = 6$, one of them is $6 \div 2 = 3$ cm.
\end{itemize}`,
      steps: [
        {
          say: r`How do we find the perimeter of a shape drawn on squared paper? Let each square have sides of one centimetre. We go around the edge of the shape and count the sides: four along the bottom, two up the right, then two to the left, one up, two more to the left, and three down. Fourteen centimetres altogether. Careful: we count the edge, not the squares inside!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4 + 2 + 2 + 1 + 2 + 3 = 14$ cm`, color: GREEN },
            { type: 'write', text: 'Count the edge, not the inside!', color: RED },
            {
              type: 'polygon',
              points: [
                [-3, -2.25],
                [3, -2.25],
                [3, 0.75],
                [0, 0.75],
                [0, 2.25],
                [-3, 2.25],
              ],
            },
            ...[-1.5, 0, 1.5].map(
              (x): A => ({
                type: 'line',
                from: [x, -2.25],
                to: [x, x < 0 ? 2.25 : 0.75],
                color: GRAY,
              }),
            ),
            { type: 'line', from: [-3, -0.75], to: [3, -0.75], color: GRAY },
            { type: 'line', from: [-3, 0.75], to: [0, 0.75], color: GRAY },
            { type: 'point', at: [-0.4, -3.8], label: '4' },
            { type: 'point', at: [3.3, -1.2], label: '2' },
            { type: 'point', at: [1.2, 0.95], label: '2' },
            { type: 'point', at: [0.3, 1.1], label: '1' },
            { type: 'point', at: [-1.8, 2.45], label: '2' },
            { type: 'point', at: [-4, -0.4], label: '3' },
          ],
        },
        {
          say: r`Now the reverse problem. A square has a perimeter of twenty centimetres. How long is its side? Four equal sides make twenty: twenty divided by four is five. For a rectangle: its perimeter is sixteen and its length is five. The two long sides make ten. The six that's left is the two short sides, so one of them is three centimetres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Square: $P = 20$ → $a = 20 \div 4 = 5$ cm`, color: BLUE },
            { type: 'write', text: r`Rectangle: $P = 16$, $\ a = 5$` },
            { type: 'write', text: r`$16 - 5 - 5 = 6$, $\quad 6 \div 2 = 3$ cm`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Can you find it? A square has a perimeter of twelve centimetres. How many centimetres long is one side?`,
          board: [{ type: 'write', text: r`Square: $P = 12$ cm, $\ a = \ ?$`, color: RED }],
          check: {
            question: 'A square has a perimeter of $12$ cm. Its side is:',
            choices: ['$3$ cm', '$4$ cm', '$6$ cm', '$48$ cm'],
            answerIndex: 0,
            explanation: r`A square has $4$ equal sides: $12 \div 4 = 3$ cm. Check: $3 \times 4 = 12$. ($6 = 12 \div 2$ — as if it had two sides; $48 = 12 \times 4$; with $4$ cm sides, $P = 16$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Grandad's garden: $6$ m by $4$ m. How many metres of netting are needed?
\end{example}
\begin{solution}
$P = (6 + 4) \times 2 = 20$ m.
\end{solution}
\begin{example}
A square picture has sides of $8$ cm. How many centimetres of ribbon are needed to stick all the way around it?
\end{example}
\begin{solution}
$P = 8 \times 4 = 32$ cm.
\end{solution}
\begin{example}
A rectangle is $1$ dm long and $4$ cm wide. Find its perimeter.
\end{example}
\begin{solution}
$1$ dm $= 10$ cm. $\ P = (10 + 4) \times 2 = 28$ cm.
\end{solution}
\begin{example}
A square has sides of $5$ cm. A rectangle has sides of $6$ cm and $4$ cm. Which shape has the bigger perimeter?
\end{example}
\begin{solution}
Square: $5 \times 4 = 20$ cm. Rectangle: $(6 + 4) \times 2 = 20$ cm. The perimeters are equal.
\end{solution}
\begin{example}
A rectangle has a perimeter of $18$ cm and a length of $6$ cm. Find its width.
\end{example}
\begin{solution}
$18 - 6 - 6 = 6$ cm — that's two widths; one width is $6 \div 2 = 3$ cm. Check: $(6 + 3) \times 2 = 18$.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples. The first one is Grandad's garden. It's six metres long and four metres wide. Six plus four is ten, times two is twenty. Grandad needs to ask for twenty metres of netting at the shop. Problem solved!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $P = (6 + 4) \times 2 = 10 \times 2 = 20$ m`,
              color: GREEN,
            },
            ...box(6, 4, 'm', 1.4),
          ],
        },
        {
          say: r`The second one: a square picture has sides of eight centimetres. We're going to stick ribbon all the way around it. How many centimetres of ribbon do we need?`,
          board: [{ type: 'write', text: r`2) Square, $a = 8$ cm, ribbon $= \ ?$`, color: BLUE }],
          check: {
            question: 'How many centimetres of ribbon do we need?',
            choices: ['$32$ cm', '$16$ cm', '$64$ cm', '$12$ cm'],
            answerIndex: 0,
            explanation: r`$P = 8 \times 4 = 32$ cm. ($16 = 8 \times 2$ — only two sides; $64 = 8 \times 8$ — that's something else, not the perimeter; $12 = 8 + 4$.)`,
          },
        },
        {
          say: r`The third one — be careful! A rectangle is one decimetre long and four centimetres wide. The units are different. First change one decimetre into centimetres.`,
          board: [{ type: 'write', text: r`3) $a = 1$ dm, $\ b = 4$ cm`, color: BLUE }],
          check: {
            question: 'What is the perimeter?',
            choices: ['$28$ cm', '$10$ cm', '$14$ cm', '$40$ cm'],
            answerIndex: 0,
            explanation: r`$1$ dm $= 10$ cm: $\ P = (10 + 4) \times 2 = 28$ cm. ($10 = (1 + 4) \times 2$ — the units were mixed up; $14 = 10 + 4$ — not multiplied by two; $40 = 10 \times 4$.)`,
          },
        },
        {
          say: r`The fourth one is an argument. Malika drew a square with five-centimetre sides, and Sardor drew a rectangle six centimetres by four centimetres. Both of them say: “Mine is longer all the way round!” Who is right? Work out both perimeters.`,
          board: [
            {
              type: 'write',
              text: r`4) Square $5$ cm and rectangle $6 \times 4$ cm`,
              color: BLUE,
            },
            rect(-7.5, -2.5, -2.5, 2.5),
            rect(0, -2, 6, 2),
            { type: 'point', at: [-5.4, -4.1], label: '5' },
            { type: 'point', at: [2.6, -3.6], label: '6' },
            { type: 'point', at: [6.3, -0.4], label: '4' },
          ],
          check: {
            question: 'Which shape has the bigger perimeter?',
            choices: [
              'The square',
              'The rectangle',
              'The perimeters are equal',
              'We can’t compare them',
            ],
            answerIndex: 2,
            explanation: r`Square: $5 \times 4 = 20$ cm; rectangle: $(6 + 4) \times 2 = 20$ cm. The shapes are different, but the perimeters are equal — neither of them is right.`,
          },
        },
        {
          say: r`And the hardest one. A rectangle has a perimeter of eighteen centimetres and a length of six centimetres. How wide is it? Remember the reverse problem: first take away the two long sides.`,
          board: [
            { type: 'write', text: r`5) $P = 18$ cm, $\ a = 6$ cm, $\ b = \ ?$`, color: BLUE },
            { type: 'write', text: r`$18 - 6 - 6 = \ ?$` },
          ],
          check: {
            question: 'The width of the rectangle is:',
            choices: ['$3$ cm', '$12$ cm', '$6$ cm', '$9$ cm'],
            answerIndex: 0,
            explanation: r`$18 - 6 - 6 = 6$ cm — that's two widths, so one is $6 \div 2 = 3$ cm. Check: $(6 + 3) \times 2 = 18$ ✓. ($12 = 18 - 6$; $6$ — not divided by two; $9 = 18 \div 2$ — that's $a + b$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Adding only two sides: for a $5$ cm by $3$ cm rectangle, “$P = 5 + 3 = 8$” is \emph{wrong}. There are four sides: $P = 16$ cm.
\end{remark}
\begin{remark}[Mistake 2]
Multiplying the sides: “$P = 5 \times 3 = 15$” is \emph{wrong}. The perimeter is a sum — the length all the way round.
\end{remark}
\begin{remark}[Mistake 3]
Mixing up units: for $1$ dm and $4$ cm, “$(1 + 4) \times 2 = 10$” is \emph{wrong}. First $1$ dm $= 10$ cm: $P = 28$ cm.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first: adding just two sides and stopping. For a rectangle five centimetres by three centimetres, saying “eight” is wrong: the ant has only walked half the way! The second: multiplying the sides: five times three is fifteen. The perimeter is a sum — the path all the way round!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$P = 5 + 3 = 8$ ✗ (only half)`, color: RED },
            { type: 'write', text: r`$P = 5 \times 3 = 15$ ✗`, color: RED },
            { type: 'write', text: r`Correct: $(5 + 3) \times 2 = 16$ cm`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The third mistake: mixing up units. We can't add one decimetre and four centimetres as “one plus four”: one decimetre is ten centimetres! First we change everything to the same unit, then we add.`,
          board: [
            { type: 'write', text: r`$(1 + 4) \times 2 = 10$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$1$ dm $= 10$ cm: $\ (10 + 4) \times 2 = 28$ cm ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`You be the judge. A rectangle has sides of nine centimetres and one centimetre. Four children worked out the perimeter in different ways. Which one is correct?`,
          board: [
            { type: 'write', text: r`$9$ cm and $1$ cm — which one is correct?`, color: RED },
          ],
          check: {
            question: 'Which calculation is correct?',
            choices: [
              r`$9 + 1 = 10$ cm`,
              r`$9 \times 1 = 9$ cm`,
              r`$(9 + 1) \times 2 = 20$ cm`,
              r`$9 + 1 + 1 = 11$ cm`,
            ],
            answerIndex: 2,
            explanation: r`Four sides: $9 + 1 + 9 + 1 = (9 + 1) \times 2 = 20$ cm ✓. The first one uses two sides, the second one is a product, and the fourth one uses three sides.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item The perimeter is the sum of the lengths of all the sides of a shape.
\item Rectangle: $P = (a + b) \times 2$; square: $P = a \times 4$.
\item First change all the sides to the same unit.
\item We can find a side from the perimeter: for a square, $a = P \div 4$.
\end{itemize}
\textbf{Next topic:} the \emph{area} of a rectangle — how much space there is inside a shape. Don't mix it up with the perimeter!`,
      steps: [
        {
          say: r`Let's sum up. The perimeter is the sum of the lengths of all the sides of a shape — the length all the way round. For a rectangle, it's a plus b, times two. For a square, it's a times four. Before working it out, we check the units.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'Perimeter — the sum of the sides' },
            { type: 'formula', latex: r`P = (a + b) \times 2, \qquad P = a \times 4` },
            { type: 'box', color: RED },
            { type: 'write', text: 'The same unit!', color: GREEN },
          ],
        },
        {
          say: r`At home, measure the sides of something — a book, a table, a rug — and work out its perimeter. Next year we'll learn about the space inside a shape — its area. You worked really well today — well done!`,
          board: [{ type: 'write', text: 'Next: area', color: GRAY }],
        },
      ],
    },
  ],
};
