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
/** a rectangle cols × rows of unit squares (side s), bottom-left corner at (x, y), with grey grid lines */
const grid = (cols: number, rows: number, x: number, y: number, s = 1): A[] => [
  rect(x, y, x + cols * s, y + rows * s),
  ...range(1, cols).map(
    (c): A => ({ type: 'line', from: [x + c * s, y], to: [x + c * s, y + rows * s], color: GRAY }),
  ),
  ...range(1, rows).map(
    (k): A => ({ type: 'line', from: [x, y + k * s], to: [x + cols * s, y + k * s], color: GRAY }),
  ),
];
/** side labels of a rectangle drawn with grid(): width below, height on the left */
const sides = (cols: number, rows: number, x: number, y: number, s: number, unit: string): A[] => [
  { type: 'point', at: [x + (cols * s) / 2 - 0.6, y - 1.6], label: `${cols} ${unit}` },
  { type: 'point', at: [x - 2.2, y + (rows * s) / 2 - 0.4], label: `${rows} ${unit}` },
];

/** Grade 3. Concept lesson: the area of a rectangle — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s3',
  conceptId: 'g3-area-rect',
  locale: 'en',
  grade: 3,
  plan: {
    title: 'The Area of a Rectangle',
    objectives: [
      'Explain that area is the space a shape covers and that we measure it in squares',
      'Know the units of area: cm², dm², m²',
      'Find the area of a rectangle with S = a × b and of a square with S = a × a',
      'Find the area of a more complicated shape by splitting it into rectangles',
      'Tell area and perimeter apart; find a missing side from the area and the other side',
    ],
    prerequisites: ['Rectangles and squares', 'Perimeter', 'The times table'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: perimeter and rows and columns',
        goal: 'Review perimeter and multiplication as rows and columns',
        keyPoints: ['P = (a + b) × 2', '3 rows of 5: 5 × 3 = 15'],
        exampleIdeas: ['4 cm and 2 cm → P = 12 cm'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Which rug is bigger?',
        goal: 'Show that shapes with the same perimeter can cover different amounts of space',
        keyPoints: ['6 × 2 and 4 × 4 — both have P = 16', 'Which one covers more of the floor?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Covering with squares',
        goal: 'Discover that counting squares turns into multiplying',
        keyPoints: ['6 × 2 = 12 squares, 4 × 4 = 16 squares', 'Rows × squares in each row'],
        exampleIdeas: ['5 × 3 = 15 squares'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition and formula',
        goal: 'Area, units of area and why S = a × b works',
        keyPoints: [
          'Area is the space a shape covers',
          '1 cm² is a square with 1 cm sides',
          'S = a × b, square: S = a × a',
          '1 dm² = 100 cm²',
        ],
        exampleIdeas: ['7 cm × 4 cm = 28 cm²'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'A more complicated shape and the reverse problem',
        goal: 'Split a shape into rectangles; find a side from the area',
        keyPoints: ['L shape: 12 + 4 = 16 or 8 + 8 = 16', 'b = S ÷ a', 'Use the same units'],
        exampleIdeas: ['S = 24 cm², a = 6 cm → b = 4 cm'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'A floor → a tile → different units → comparing area and perimeter → a two-step problem',
        keyPoints: [
          '5 m × 4 m',
          'Square tile 3 dm',
          '1 dm × 3 cm',
          '1 × 9 and 3 × 3',
          'S = 36 m², a = 9 m, fence?',
        ],
        exampleIdeas: ['20 m²', '9 dm²', '30 cm²', 'P: 20 and 12', '26 m'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Adding instead of multiplying, writing the wrong unit, mixing up area and perimeter',
        keyPoints: ['S = 5 + 3 ✗', 'S = 15 cm ✗ (it should be cm²)', 'S = (a + b) × 2 ✗'],
        exampleIdeas: ['Choose the correct way of writing it'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: [
          'S = a × b',
          'Area is in square units',
          'Perimeter — the edge, area — the inside',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The \textbf{perimeter} is the length around a shape: for a rectangle $P = (a + b) \times 2$. A rectangle with sides $5$ cm and $3$ cm: $P = (5 + 3) \times 2 = 16$ cm.

When things are laid out in rows, we count them by multiplying: $3$ rows of $5$ — $5 \times 3 = 15$.`,
      steps: [
        {
          say: r`Hello, my friend! First let's remember what we've learned. The length around a rectangle is its perimeter. If it's five centimetres long and three centimetres wide: five plus three is eight, times two is sixteen centimetres. An ant walking all the way round it walks sixteen centimetres.`,
          board: [
            { type: 'write', text: r`$P = (5 + 3) \times 2 = 16$ cm`, color: BLUE },
            rect(-3.5, -2.1, 3.5, 2.1),
            { type: 'point', at: [-0.6, -3.7], label: '5 cm' },
            { type: 'point', at: [-5.7, -0.4], label: '3 cm' },
          ],
        },
        {
          say: r`Let's remember one more thing: the trees in an orchard are planted in three rows, with five in each row. We don't need to count them one by one — five times three is fifteen trees. Today these two ideas will come together.`,
          board: [
            {
              type: 'write',
              text: r`$3$ rows of $5$: $5 \times 3 = 15$`,
              color: GREEN,
            },
            ...range(0, 15).map(
              (k): A => ({
                type: 'circle',
                center: [-3.2 + 1.6 * (k % 5), 1.6 - 1.6 * Math.floor(k / 5)],
                r: 0.45,
              }),
            ),
          ],
        },
        {
          say: r`Let's remember: a rectangle has sides of four centimetres and two centimetres. What's its perimeter?`,
          board: [{ type: 'write', text: r`$4$ cm and $2$ cm: $\ P = \ ?$`, color: RED }],
          check: {
            question: 'The perimeter of a rectangle with sides $4$ cm and $2$ cm is:',
            choices: ['$12$ cm', '$8$ cm', '$6$ cm', '$10$ cm'],
            answerIndex: 0,
            explanation: r`$P = (4 + 2) \times 2 = 12$ cm. ($8 = 4 \times 2$ — the product; $6 = 4 + 2$ — only two sides; $10 = 4 + 2 + 4$ — one side was forgotten.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
There are two rugs: the first is $6$ m by $2$ m, the second is $4$ m by $4$ m. Both have a perimeter of $16$ m. Which rug covers more of the floor?
\end{example}
The perimeter tells us the length around a shape, but it doesn't tell us how much space there is \emph{inside} it. For that we need something new — \textbf{area}.`,
      steps: [
        {
          say: r`Mum wants to buy a new rug. The shop has two rugs: one is six metres by two metres — long and narrow, and the other is four metres by four metres — a square. Let's work out their perimeters: six plus two is eight, times two is sixteen. Four times four — sixteen too! The perimeters are equal.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$6 \times 2$: $\ P = 16$ m`, color: BLUE },
            { type: 'write', text: r`$4 \times 4$: $\ P = 16$ m`, color: BLUE },
            rect(-7.5, -1, -1.5, 1),
            rect(1, -2, 5, 2),
          ],
        },
        {
          say: r`But do the rugs cover the same amount of floor? You can see they don't. The perimeter only measures the edge, not the space inside. To measure the space inside a shape, we need something new — area. Paint, tiles, grass, rugs — they all need area.`,
          board: [
            { type: 'write', text: 'Same perimeter — same space?', color: RED },
            { type: 'write', text: 'The space inside — area', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's cover the rugs with identical squares (each square has sides of $1$ m):
\begin{itemize}
\item the $6 \times 2$ rug: $2$ rows of $6$ — $6 \times 2 = 12$ squares;
\item the $4 \times 4$ rug: $4$ rows of $4$ — $4 \times 4 = 16$ squares.
\end{itemize}
The second rug covers more of the floor. We don't need to count the squares one by one: we multiply the number of rows by the number of squares in one row.`,
      steps: [
        {
          say: r`Let's cover the rugs with identical squares. Each square has sides of one metre. The first rug has two rows with six in each — twelve squares. The second has four rows with four in each — sixteen. The square rug covers more of the floor!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$6 \times 2 = 12$ squares`, color: BLUE },
            { type: 'write', text: r`$4 \times 4 = 16$ squares`, color: GREEN },
            ...grid(6, 2, -7.5, -1),
            ...grid(4, 4, 1, -2),
          ],
        },
        {
          say: r`Look, we don't need to count the squares one by one. How many squares are in each row — that's the length of the shape. How many rows there are — that's the width. If we multiply the length by the width, we get them all. It's just like counting the desks in a classroom!`,
          board: [
            { type: 'write', text: 'Squares in one row × number of rows', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now you: how many squares are there in this rectangle? Don't count them one by one — multiply!`,
          board: [
            { type: 'write', text: 'How many squares?', color: RED },
            ...grid(5, 3, -3.75, -2.25, 1.5),
          ],
          check: {
            question: 'How many squares are there in the rectangle?',
            choices: ['$15$', '$8$', '$16$', '$53$'],
            answerIndex: 0,
            explanation: r`$3$ rows of $5$: $5 \times 3 = 15$. ($8 = 5 + 3$ — the numbers were added; $16$ is the perimeter $(5 + 3) \times 2$; $53$ — the digits side by side.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
The \textbf{area} of a shape is the amount of space it covers. Area is measured in squares: a square with $1$ cm sides has an area of $1$ \textbf{square centimetre} ($1 \text{ cm}^2$). There are also $1 \text{ dm}^2$ and $\ 1 \text{ m}^2$.
\end{definition}
\begin{rule}
The area of a rectangle equals its length times its width: $\ S = a \times b$. For a square: $\ S = a \times a$.
\end{rule}
\textbf{Why?} An $a \times b$ rectangle has $b$ rows with $a$ squares of $1 \text{ cm}^2$ in each row. That's $a \times b$ squares altogether.

For example, a square with sides of $1$ dm $= 10$ cm holds $10 \times 10 = 100$ square centimetres: $1 \text{ dm}^2 = 100 \text{ cm}^2$.`,
      steps: [
        {
          say: r`Now let's say it exactly. The area of a shape is the amount of space it covers. We measure area in squares. A square with sides of one centimetre is one square centimetre. We write it as cm with a little two next to it. There are bigger units too: the square decimetre and the square metre.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Area — the space a shape covers', color: BLUE },
            { type: 'write', text: r`Unit: $1 \text{ cm}^2$ — a square with $1$ cm sides` },
            { type: 'write', text: r`Also: $\text{dm}^2$, $\ \text{m}^2$` },
            rect(-1, -1, 1, 1),
            { type: 'point', at: [-0.9, -2.6], label: '1 cm' },
            { type: 'point', at: [-0.9, 0], label: '1 cm²' },
          ],
        },
        {
          say: r`Now the formula. A rectangle with length a and width b has b rows with a squares in each row. So its area is a times b. We write it with a capital letter S. In a square the sides are equal: S equals a times a.`,
          board: [
            { type: 'formula', latex: r`S = a \times b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Square: $S = a \times a$`, color: BLUE },
            ...grid(5, 3, -3.75, -2.25, 1.5),
            { type: 'point', at: [-0.4, -3.9], label: 'a' },
            { type: 'point', at: [-5, -0.4], label: 'b' },
          ],
        },
        {
          say: r`Here's something interesting. How many square centimetres fit into a square with sides of one decimetre — that's ten centimetres? Ten rows with ten in each — a hundred! So one square decimetre is a hundred square centimetres. It looks like a small square, but there are a hundred little squares inside it.`,
          board: [
            {
              type: 'write',
              text: r`$1 \text{ dm}^2 = 10 \times 10 = 100 \text{ cm}^2$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
            ...grid(10, 10, -3.5, -3.5, 0.7),
          ],
        },
        {
          say: r`Let's check. A rectangle on a page of an exercise book is seven centimetres long and four centimetres wide. What is its area? Choose the right unit too.`,
          board: [{ type: 'write', text: r`$a = 7$ cm, $\ b = 4$ cm, $\ S = \ ?$`, color: RED }],
          check: {
            question: 'The area of the rectangle is:',
            choices: [r`$28 \text{ cm}^2$`, '$28$ cm', r`$22 \text{ cm}^2$`, r`$11 \text{ cm}^2$`],
            answerIndex: 0,
            explanation: r`$S = 7 \times 4 = 28 \text{ cm}^2$. ($28$ cm — the wrong unit, area is in square units; $22 = (7 + 4) \times 2$ is the perimeter; $11 = 7 + 4$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{A more complicated shape.} We split the shape into rectangles and add their areas. If we cut the shape in the picture across: $6 \times 2 + 2 \times 2 = 12 + 4 = 16 \text{ cm}^2$; if we cut it up and down: $2 \times 4 + 4 \times 2 = 8 + 8 = 16 \text{ cm}^2$. The answer is the same!

\textbf{The reverse problem.} If we know the area and one side: $\ b = S \div a$. For example, $S = 24 \text{ cm}^2$, $a = 6$ cm $\Rightarrow b = 24 \div 6 = 4$ cm.

\textbf{Important:} before multiplying, we change the sides to the same unit.`,
      steps: [
        {
          say: r`Now a harder shape: it looks like the letter L. There's no ready-made formula for a shape like this. But we can split it into two rectangles! If we cut it across: the bottom part is six times two — twelve, and the small top part is two times two — four. Altogether sixteen square centimetres.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$6 \times 2 + 2 \times 2 = 12 + 4 = 16 \text{ cm}^2$`,
              color: GREEN,
            },
            {
              type: 'polygon',
              points: [
                [-3.6, -2.4],
                [3.6, -2.4],
                [3.6, 0],
                [-1.2, 0],
                [-1.2, 2.4],
                [-3.6, 2.4],
              ],
            },
            { type: 'line', from: [-3.6, 0], to: [-1.2, 0], color: RED },
            { type: 'point', at: [-0.6, -4], label: '6 cm' },
            { type: 'point', at: [3.9, -1.6], label: '2 cm' },
            { type: 'point', at: [-3.2, 2.6], label: '2 cm' },
            { type: 'point', at: [-6, -0.4], label: '4 cm' },
          ],
        },
        {
          say: r`We can cut it another way too — up and down. The left part is two times four — eight, and the right part is four times two — eight. Sixteen again! However you cut it, you get the same answer — that's a good check. There's a reverse problem too: if the area is twenty-four and one side is six, the other side is twenty-four divided by six — four centimetres.`,
          board: [
            {
              type: 'write',
              text: r`$2 \times 4 + 4 \times 2 = 8 + 8 = 16 \text{ cm}^2$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: r`Reverse: $b = S \div a$`, color: BLUE },
            { type: 'box', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-3.6, -2.4],
                [3.6, -2.4],
                [3.6, 0],
                [-1.2, 0],
                [-1.2, 2.4],
                [-3.6, 2.4],
              ],
            },
            { type: 'line', from: [-1.2, 0], to: [-1.2, -2.4], color: RED },
          ],
        },
        {
          say: r`Now you. A rectangle has an area of twenty-four square centimetres and a length of six centimetres. How many centimetres wide is it?`,
          board: [
            {
              type: 'write',
              text: r`$S = 24 \text{ cm}^2$, $\ a = 6$ cm, $\ b = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: 'The width of the rectangle is:',
            choices: ['$4$ cm', '$18$ cm', '$144$ cm', '$6$ cm'],
            answerIndex: 0,
            explanation: r`$b = S \div a = 24 \div 6 = 4$ cm; check: $6 \times 4 = 24$. ($18 = 24 - 6$; $144 = 24 \times 6$; with $6$ cm, $S = 36 \text{ cm}^2$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
A room is $5$ m long and $4$ m wide. Find the area of the floor.
\end{example}
\begin{solution}
$S = 5 \times 4 = 20 \text{ m}^2$.
\end{solution}
\begin{example}
A square tile has sides of $3$ dm. Find its area.
\end{example}
\begin{solution}
$S = 3 \times 3 = 9 \text{ dm}^2$.
\end{solution}
\begin{example}
A rectangle is $1$ dm long and $3$ cm wide. Find its area.
\end{example}
\begin{solution}
$1$ dm $= 10$ cm; $\ S = 10 \times 3 = 30 \text{ cm}^2$.
\end{solution}
\begin{example}
Compare the areas and perimeters of a $1 \times 9$ shape and a $3 \times 3$ shape (in cm).
\end{example}
\begin{solution}
The areas are equal: $9 \text{ cm}^2$. The perimeters: $(1 + 9) \times 2 = 20$ cm and $3 \times 4 = 12$ cm.
\end{solution}
\begin{example}
A rectangular garden has an area of $36 \text{ m}^2$ and a length of $9$ m. How many metres of fence are needed to go around the garden?
\end{example}
\begin{solution}
Width: $36 \div 9 = 4$ m. The fence is the perimeter: $(9 + 4) \times 2 = 26$ m.
\end{solution}`,
      steps: [
        {
          say: r`Let's move on to examples. The first one: a room is five metres long and four metres wide. How many square metres of carpet do we need for the floor? Five times four — twenty square metres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $S = 5 \times 4 = 20 \text{ m}^2$`, color: GREEN },
            ...grid(5, 4, -3, -2.4, 1.2),
            ...sides(5, 4, -3, -2.4, 1.2, 'm'),
          ],
        },
        {
          say: r`The second one: a square tile has sides of three decimetres. What is its area? Pay attention to the unit.`,
          board: [{ type: 'write', text: r`2) Square tile, $a = 3$ dm`, color: BLUE }],
          check: {
            question: 'The area of the tile is:',
            choices: [r`$9 \text{ dm}^2$`, r`$12 \text{ dm}^2$`, r`$6 \text{ dm}^2$`, '$9$ dm'],
            answerIndex: 0,
            explanation: r`$S = 3 \times 3 = 9 \text{ dm}^2$. ($12 = 3 \times 4$ is the perimeter; $6 = 3 + 3$; $9$ dm — the wrong unit.)`,
          },
        },
        {
          say: r`The third one — be careful! It's one decimetre long and three centimetres wide. The units are different. First change them to the same unit, then multiply.`,
          board: [{ type: 'write', text: r`3) $a = 1$ dm, $\ b = 3$ cm`, color: BLUE }],
          check: {
            question: 'What is its area?',
            choices: [
              r`$30 \text{ cm}^2$`,
              r`$3 \text{ cm}^2$`,
              r`$13 \text{ cm}^2$`,
              r`$26 \text{ cm}^2$`,
            ],
            answerIndex: 0,
            explanation: r`$1$ dm $= 10$ cm: $S = 10 \times 3 = 30 \text{ cm}^2$. ($3 = 1 \times 3$ — the units were mixed up; $13 = 10 + 3$; $26 = (10 + 3) \times 2$ is the perimeter.)`,
          },
        },
        {
          say: r`The fourth one is an interesting experiment. We make two different shapes from nine squares: in one row, a long strip — one by nine; or in three rows — a square, three by three. Both have an area of nine. What about their perimeters? Which one has the bigger perimeter?`,
          board: [
            {
              type: 'write',
              text: r`4) $1 \times 9$ and $3 \times 3$: $\ S = 9 \text{ cm}^2$`,
              color: BLUE,
            },
            ...grid(9, 1, -7.2, 2, 1.2),
            ...grid(3, 3, -1.8, -4.4, 1.2),
          ],
          check: {
            question: 'Which shape has the bigger perimeter?',
            choices: [
              r`The $1 \times 9$ strip ($20$ cm)`,
              r`The $3 \times 3$ square ($12$ cm)`,
              'Equal, because the areas are equal',
              'Both are 9 cm',
            ],
            answerIndex: 0,
            explanation: r`Strip: $(1 + 9) \times 2 = 20$ cm; square: $3 \times 4 = 12$ cm. Even though the areas are equal, the perimeters are different — area and perimeter are different things.`,
          },
        },
        {
          say: r`And a two-step problem. A garden has an area of thirty-six square metres and a length of nine metres. How many metres of fence are needed to go around it? Careful: a fence goes around the edge, so it's the perimeter. To find it, we first need to know the width.`,
          board: [
            { type: 'write', text: r`5) $S = 36 \text{ m}^2$, $\ a = 9$ m`, color: BLUE },
            { type: 'write', text: r`$b = 36 \div 9 = \ ?$, $\quad P = \ ?$` },
          ],
          check: {
            question: 'How many metres of fence are needed?',
            choices: ['$26$ m', '$13$ m', '$4$ m', '$90$ m'],
            answerIndex: 0,
            explanation: r`The width is $36 \div 9 = 4$ m; the fence is $P = (9 + 4) \times 2 = 26$ m. ($13 = 9 + 4$ — not multiplied by two; $4$ m is the width; $90 = (36 + 9) \times 2$ — the area was used as a side.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Adding the sides: “$S = 5 + 3 = 8$” is \emph{wrong}. Area is the number of squares: $S = 5 \times 3 = 15 \text{ cm}^2$.
\end{remark}
\begin{remark}[Mistake 2]
Writing the wrong unit: “$S = 15$ cm” is \emph{wrong}. A centimetre is a unit of length, but area is in square centimetres: $15 \text{ cm}^2$.
\end{remark}
\begin{remark}[Mistake 3]
Mixing up area and perimeter: working out “$(a + b) \times 2$” for the area. Perimeter is the edge (a fence, a frame, a ribbon), area is the inside (a rug, paint, tiles).
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first: adding the sides: five plus three is eight. But a five by three rectangle has fifteen squares! The second: writing the wrong unit: fifteen centimetres. A centimetre is the length of a line. Area is in squares, so it's fifteen square centimetres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S = 5 + 3 = 8$ ✗`, color: RED },
            { type: 'write', text: r`$S = 15$ cm ✗`, color: RED },
            { type: 'write', text: r`Correct: $S = 5 \times 3 = 15 \text{ cm}^2$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The third mistake: mixing up area and perimeter. How do we tell them apart? Things that go around the edge — a fence, a frame, a ribbon — that's perimeter. Things that cover the inside — a rug, paint, tiles, grass — that's area. When you read a problem, ask yourself: do I need the edge or the inside?`,
          board: [
            { type: 'write', text: 'Edge: fence, frame, ribbon → perimeter', color: BLUE },
            { type: 'write', text: 'Inside: rug, paint, tiles → area', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`You be the judge. A rectangle has sides of six centimetres and two centimetres. Which one is completely correct — both the number and the unit?`,
          board: [
            { type: 'write', text: r`$6$ cm and $2$ cm — which one is correct?`, color: RED },
          ],
          check: {
            question: 'Which one is correct?',
            choices: [
              r`$S = 6 \times 2 = 12 \text{ cm}^2$`,
              r`$S = 6 + 2 = 8 \text{ cm}^2$`,
              r`$S = 6 \times 2 = 12$ cm`,
              r`$S = (6 + 2) \times 2 = 16 \text{ cm}^2$`,
            ],
            answerIndex: 0,
            explanation: r`$S = 6 \times 2 = 12 \text{ cm}^2$ ✓. The second one adds; the third has the wrong unit (cm is for length); the fourth is the perimeter, which is $16$ cm.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Area is the space a shape covers; its units are $\text{cm}^2$, $\text{dm}^2$, $\text{m}^2$; $\ 1 \text{ dm}^2 = 100 \text{ cm}^2$.
\item Rectangle: $S = a \times b$; square: $S = a \times a$.
\item We split a complicated shape into rectangles; the reverse problem: $b = S \div a$.
\item Perimeter is the edge (cm), area is the inside ($\text{cm}^2$).
\end{itemize}
\textbf{Coming next:} multiplying bigger numbers; in grade 5 — the volume of a cuboid ($V = a \times b \times c$), which relies on the same idea.`,
      steps: [
        {
          say: r`Let's sum up. Area is the space a shape covers, and it's measured in square units. For a rectangle, the area is length times width; for a square, side times side. We split a complicated shape into rectangles. Perimeter is the edge, area is the inside.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`S = a \times b, \qquad S_{\text{square}} = a \times a` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Units: $\text{cm}^2$, $\text{dm}^2$, $\text{m}^2$` },
            { type: 'write', text: 'Perimeter — the edge, area — the inside', color: GREEN },
          ],
        },
        {
          say: r`At home, work out the area of your exercise book, your book or your table — measure first, then multiply. Later we'll learn to measure volume in the same way, with little cubes. Well done — you did a wonderful job!`,
          board: [{ type: 'write', text: 'Next: volume — with cubes', color: GRAY }],
        },
      ],
    },
  ],
};
