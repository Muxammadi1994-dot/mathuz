import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
type P = [number, number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const round = (x: number) => Math.round(x * 100) / 100;
const on = (c: P, rad: number, deg: number): P => [
  round(c[0] + rad * Math.cos((deg * Math.PI) / 180)),
  round(c[1] + rad * Math.sin((deg * Math.PI) / 180)),
];
/** a circle with its centre O marked */
const circ = (c: P, rad: number): A[] => [
  { type: 'circle', center: c, r: rad },
  { type: 'circle', center: c, r: 0.12 },
  { type: 'point', at: [c[0] - 0.6, c[1] - 0.7], label: 'O' },
];
/** a radius of the circle drawn at angle deg */
const radius = (c: P, rad: number, deg: number, color = RED): A => ({
  type: 'line',
  from: c,
  to: on(c, rad, deg),
  color,
});
/** a diameter of the circle drawn at angle deg */
const diameter = (c: P, rad: number, deg: number, color = BLUE): A => ({
  type: 'line',
  from: on(c, rad, deg + 180),
  to: on(c, rad, deg),
  color,
});
const rect = (x1: number, y1: number, x2: number, y2: number): A => ({
  type: 'polygon',
  points: [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ],
});

/** Grade 4. Concept lesson: the circle and the disc, radius and diameter — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s3',
  conceptId: 'g4-circle',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Circles: Radius and Diameter',
    objectives: [
      'Explain that a circle is a line made of points that are all the same distance from the centre',
      'Tell the difference between a circle and a disc',
      'Point to and draw a radius and a diameter, and find them with d = r × 2, r = d ÷ 2',
      'Draw a circle with a given radius using a pair of compasses',
      'Decide whether a point is inside the disc, on the circle or outside by comparing with the radius',
    ],
    prerequisites: ['Line segments and their length', 'Multiplication and division'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: line segments and shapes',
        goal: 'Review the length of a line segment and the shapes we know',
        keyPoints: ['A line segment has two ends', 'Triangles and squares — shapes with corners'],
        exampleIdeas: ['Which shape has no corners?'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why are wheels round?',
        goal: 'Make the children curious about the special property of a circle',
        keyPoints: ['The axle of a wheel is always at the same height', 'A square wheel — bumpy'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'A peg and a rope',
        goal: 'Discover that points at the same distance from a centre make a circle',
        keyPoints: [
          'The length of the rope doesn’t change',
          'All the points are the same distance from the peg',
        ],
        exampleIdeas: ['A 3 m rope — always 3 m'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Circle, disc, radius, diameter',
        goal: 'The four ideas and d = r × 2',
        keyPoints: [
          'A circle is a line; a disc is the circle and its inside',
          'A radius goes from the centre to the circle',
          'A diameter goes through the centre, d = r × 2',
        ],
        exampleIdeas: ['r = 4 cm → d = 8 cm'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Drawing with compasses and r = d ÷ 2',
        goal: 'Draw a circle with compasses; find the radius from the diameter',
        keyPoints: [
          'The gap between the legs is the radius',
          'The point on the centre',
          'r = d ÷ 2',
        ],
        exampleIdeas: ['d = 14 cm → r = 7 cm'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'A wheel → a diameter → circles in a row → a circle inside a square → where is the point?',
        keyPoints: [
          'd = 60 cm',
          'r = 9 dm',
          '3 circles, r = 2 cm',
          'a 10 cm square',
          'r = 6 cm, 4 cm',
        ],
        exampleIdeas: ['30 cm', '18 dm', '12 cm', '5 cm', 'inside'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mixing up a circle and a disc, writing d = r ÷ 2, calling a segment that misses the centre a diameter',
        keyPoints: ['A circle is only the line', 'd = r × 2', 'A diameter goes through the centre'],
        exampleIdeas: ['Choose the correct statement'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: ['All the radii are equal', 'd = r × 2, r = d ÷ 2'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A line segment has two ends, and we measure its length with a ruler. Triangles, squares and rectangles are made of line segments, and they have corners. Today we'll meet a “round” shape with no corners.`,
      steps: [
        {
          say: r`Hello, my friend! First let's remember the shapes we know. Triangles, squares, rectangles — they're all made of line segments, and they all have corners. We measure the length of a line segment with a ruler.`,
          board: [
            { type: 'write', text: 'Shapes made of line segments', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-3, -3],
                [-5, 0.5],
              ],
            },
            rect(-1.5, -3, 1.5, 0),
            rect(3, -3, 7.5, -0.5),
          ],
        },
        {
          say: r`But there are other shapes around us too: a plate, a clock, a coin, a wheel. None of them has a single corner — they're round. Today we're going to meet exactly this kind of shape.`,
          board: [
            { type: 'write', text: 'A shape with no corners — round', color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'circle', center: [0, -2.5], r: 2.5 },
          ],
        },
        {
          say: r`Come on, think: which of these shapes doesn't have a single corner?`,
          board: [{ type: 'write', text: 'Which shape has no corners?', color: RED }],
          check: {
            question: 'Which shape has no corners?',
            choices: ['a circle', 'a square', 'a triangle', 'a rectangle'],
            answerIndex: 0,
            explanation: r`The edge of a circle is a curved line, so it has no corners. A square and a rectangle have $4$ corners each, and a triangle has $3$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Why are wheels made round? When a round wheel turns, its axle always stays at the same height above the ground — the cart doesn't bump up and down. With a square wheel, the axle goes up and down. The reason is a special property of the circle.`,
      steps: [
        {
          say: r`Here's a question: why are car wheels round? What would happen if we made a square wheel? When a square wheel turns, its axle goes up and down — the car would jump along. But the axle of a round wheel always stays at the same height.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Why are wheels round?', color: RED },
            { type: 'line', from: [-8, -4], to: [8, -4] },
            ...circ([-4, -1.5], 2.5),
            rect(1.5, -4, 6.5, 1),
            { type: 'circle', center: [4, -1.5], r: 0.12 },
          ],
        },
        {
          say: r`The reason is that every point on a round shape is the same distance from the point in the middle. In a square, the corners are further away and the middles of the sides are closer. Today we'll find out this secret.`,
          board: [
            {
              type: 'write',
              text: 'All the points are the same distance from the centre',
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`In a field, a goat is tied to a peg with a $3$ m rope. If it walks round with the rope pulled tight, it is always $3$ m from the peg and leaves a round track on the ground. This line is a \textbf{circle}, and the peg is its \textbf{centre}.`,
      steps: [
        {
          say: r`In a field, a goat is tied to a peg with a three-metre rope. The goat pulls the rope tight and walks round and round. The rope doesn't stretch and doesn't get shorter. So the goat is always the same distance from the peg — three metres. Its track draws a round line on the ground!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A peg and a 3 m rope', color: BLUE },
            ...circ([0, -2], 4),
            radius([0, -2], 4, 30),
            radius([0, -2], 4, 150),
            radius([0, -2], 4, 260),
            { type: 'point', at: [1.6, -0.4], label: '3 m' },
          ],
        },
        {
          say: r`This round line is a circle. The point where the peg stands is the centre of the circle. Every point on the circle is the same distance from the centre. We can draw one like this on paper too: with a piece of string and a pencil, or with a special tool — a pair of compasses.`,
          board: [
            {
              type: 'write',
              text: 'A circle — points the same distance from the centre',
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you. The goat pulls the rope tight and walks round. How far is it from the peg while it does this?`,
          board: [{ type: 'write', text: 'A 3 m rope: how far from the peg?', color: RED }],
          check: {
            question: 'How far is the goat from the peg?',
            choices: [
              'always $3$ m',
              'always $6$ m',
              'sometimes $3$ m, sometimes $6$ m',
              'always $9$ m',
            ],
            answerIndex: 0,
            explanation: r`The rope is tight and its length doesn't change — the goat is always $3$ m from the peg. $6$ m is the distance from one side of the circle to the other.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
A \textbf{circle} is a line made of all the points on a flat surface that are the same distance from one point (the \textbf{centre}). A \textbf{disc} is the circle together with the part inside it.
\end{definition}
\begin{definition}
A \textbf{radius} ($r$) is a line segment joining the centre to any point on the circle. A \textbf{diameter} ($d$) is a line segment that joins two points on the circle and \emph{goes through the centre}.
\end{definition}
\begin{rule}
All the radii of a circle are equal. A diameter is made of two radii: $\ d = r \times 2$.
\end{rule}`,
      steps: [
        {
          say: r`Now let's say it exactly. A circle is a line made of points that are all the same distance from the centre. A disc is the circle and everything inside it. A hoop is like a circle, and a coin is like a disc. The circle is the edge, and the disc is the whole “pie”.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A circle — a line (a hoop)', color: BLUE },
            { type: 'write', text: 'A disc — the circle and its inside (a coin)', color: GREEN },
            { type: 'circle', center: [-4, -2.5], r: 2.5 },
            ...range(0, 5).map((k): A => ({ type: 'circle', center: [4, -2.5], r: 0.5 * (k + 1) })),
          ],
        },
        {
          say: r`A line segment joining the centre to any point on the circle is a radius. We write it with the letter r. The goat's rope is a radius! All the radii of a circle are equal. A line segment that joins two points on the circle and goes through the centre is a diameter. We write it with the letter d.`,
          board: [
            { type: 'write', text: r`Radius $r$ — from the centre to the circle`, color: RED },
            { type: 'write', text: r`Diameter $d$ — through the centre`, color: BLUE },
            ...circ([0, -3], 3.5),
            radius([0, -3], 3.5, 60),
            diameter([0, -3], 3.5, 180),
            { type: 'point', at: [1.3, -1.8], label: 'r' },
            { type: 'point', at: [-2.2, -3.8], label: 'd' },
          ],
        },
        {
          say: r`Look at the picture: a diameter is made of two radii — one radius up to the centre, and another one after the centre. So a diameter is twice as long as a radius: d equals r times two.`,
          board: [
            { type: 'formula', latex: r`d = r \times 2` },
            { type: 'box', color: RED },
            ...circ([0, -3.5], 3),
            radius([0, -3.5], 3, 0, RED),
            radius([0, -3.5], 3, 180, GREEN),
            { type: 'point', at: [1.2, -3.2], label: 'r' },
            { type: 'point', at: [-1.8, -3.2], label: 'r' },
          ],
        },
        {
          say: r`Let's check. The radius of a circle is four centimetres. How many centimetres is its diameter?`,
          board: [{ type: 'write', text: r`$r = 4$ cm, $\ d = \ ?$`, color: RED }],
          check: {
            question: 'The diameter is:',
            choices: ['$8$ cm', '$2$ cm', '$16$ cm', '$4$ cm'],
            answerIndex: 0,
            explanation: r`$d = r \times 2 = 4 \times 2 = 8$ cm. ($2 = 4 \div 2$ — the opposite operation; $16 = 4 \times 4$; $4$ cm is the radius itself.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Drawing a circle with a pair of compasses.}
\begin{enumerate}
\item Open the legs of the compasses so that the gap equals the radius on a ruler.
\item Put the leg with the point on the centre.
\item Keeping the point still, turn the pencil leg once all the way round.
\end{enumerate}
\textbf{Finding the radius from the diameter:} $\ r = d \div 2$. For example, $d = 14$ cm $\Rightarrow r = 14 \div 2 = 7$ cm.`,
      steps: [
        {
          say: r`Let's draw a circle with a pair of compasses. There are three steps. We open the legs of the compasses so that the gap is the same as the radius on a ruler. We put the leg with the point on the centre. Keeping the point still, we turn the pencil leg once all the way round. Done!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: '1) the gap = r 2) the point on the centre 3) turn',
              color: BLUE,
            },
            ...circ([0, -3], 3.5),
            { type: 'line', from: [0, -3], to: [1.5, 1.5], color: GRAY },
            { type: 'line', from: [1.5, 1.5], to: [3.5, -3], color: GRAY },
            { type: 'point', at: [3.7, -3.6], label: 'pencil' },
          ],
        },
        {
          say: r`There's an opposite problem too. If we know the diameter, what is the radius? A diameter is two radii, so the radius is half of the diameter: r equals d divided by two. For example, if the diameter is fourteen centimetres, the radius is seven centimetres.`,
          board: [
            { type: 'formula', latex: r`r = d \div 2` },
            { type: 'box', color: GREEN },
            {
              type: 'write',
              text: r`$d = 14$ cm $\Rightarrow r = 14 \div 2 = 7$ cm`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Now you. The diameter of a plate is twenty centimetres. How many centimetres is its radius?`,
          board: [{ type: 'write', text: r`$d = 20$ cm, $\ r = \ ?$`, color: RED }],
          check: {
            question: 'The radius is:',
            choices: ['$10$ cm', '$40$ cm', '$20$ cm', '$18$ cm'],
            answerIndex: 0,
            explanation: r`$r = d \div 2 = 20 \div 2 = 10$ cm. ($40 = 20 \times 2$ — the opposite operation; $20$ cm is the diameter; $18 = 20 - 2$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The diameter of a bicycle wheel is $60$ cm. Find its radius.
\end{example}
\begin{solution}
$r = 60 \div 2 = 30$ cm.
\end{solution}
\begin{example}
The radius of a circle is $9$ dm. Find its diameter.
\end{example}
\begin{solution}
$d = 9 \times 2 = 18$ dm.
\end{solution}
\begin{example}
Three identical circles stand in a row, touching each other. The radius of each one is $2$ cm. How long is the row?
\end{example}
\begin{solution}
The diameter of each circle is $4$ cm; $\ 4 \times 3 = 12$ cm.
\end{solution}
\begin{example}
A circle is drawn inside a square with sides of $10$ cm so that it touches the sides. Find the radius of the circle.
\end{example}
\begin{solution}
The diameter equals the side of the square: $d = 10$ cm, $\ r = 5$ cm.
\end{solution}
\begin{example}
The radius of a disc is $6$ cm. Where is a point that is $4$ cm from the centre?
\end{example}
\begin{solution}
$4 < 6$ — the point is inside the disc.
\end{solution}`,
      steps: [
        {
          say: r`Let's do some examples. The first one: the diameter of a bicycle wheel is sixty centimetres. What is its radius? The radius is half of the diameter: sixty divided by two is thirty centimetres. That's the distance from the axle of the wheel to the tyre.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $d = 60$ cm, $\ r = 60 \div 2 = 30$ cm`, color: GREEN },
            ...circ([0, -2.5], 3.5),
            diameter([0, -2.5], 3.5, 0),
            radius([0, -2.5], 3.5, 90),
          ],
        },
        {
          say: r`The second one: the radius of a circle is nine decimetres. What is its diameter?`,
          board: [{ type: 'write', text: r`2) $r = 9$ dm, $\ d = \ ?$`, color: BLUE }],
          check: {
            question: 'The diameter is:',
            choices: ['$18$ dm', '$81$ dm', '$11$ dm', '$27$ dm'],
            answerIndex: 0,
            explanation: r`$d = 9 \times 2 = 18$ dm. ($81 = 9 \times 9$; $\ 11 = 9 + 2$; $\ 27 = 9 \times 3$.)`,
          },
        },
        {
          say: r`The third one: three identical circles stand in a row, touching each other. The radius of each one is two centimetres. How long is the whole row? Look at the picture: how many diameters fit into the row?`,
          board: [
            { type: 'write', text: r`3) $3$ circles, $r = 2$ cm`, color: BLUE },
            ...circ([-4, -2], 2),
            ...circ([0, -2], 2),
            ...circ([4, -2], 2),
            { type: 'line', from: [-6, -4.5], to: [6, -4.5], color: RED },
          ],
          check: {
            question: 'The length of the row is:',
            choices: ['$12$ cm', '$6$ cm', '$8$ cm', '$24$ cm'],
            answerIndex: 0,
            explanation: r`The diameter of each circle is $2 \times 2 = 4$ cm, and there are three diameters: $4 \times 3 = 12$ cm. ($6 = 2 \times 3$ — radii were used; $8$ — only two circles; $24$ — the diameter was doubled again.)`,
          },
        },
        {
          say: r`The fourth one: a circle is drawn inside a square with sides of ten centimetres, and it touches all four sides of the square. What is the radius of the circle?`,
          board: [
            {
              type: 'write',
              text: r`4) the side of the square is $10$ cm, $\ r = \ ?$`,
              color: BLUE,
            },
            rect(-3.5, -5.5, 3.5, 1.5),
            ...circ([0, -2], 3.5),
            diameter([0, -2], 3.5, 0),
          ],
          check: {
            question: 'The radius of the circle is:',
            choices: ['$5$ cm', '$10$ cm', '$20$ cm', '$40$ cm'],
            answerIndex: 0,
            explanation: r`The diameter equals the side of the square: $d = 10$ cm, $\ r = 10 \div 2 = 5$ cm. ($10$ cm is the diameter; $20 = 10 \times 2$; $40$ is the perimeter of the square.)`,
          },
        },
        {
          say: r`The fifth one: the radius of a disc is six centimetres. Where is a point that is four centimetres from the centre? Compare the distance with the radius.`,
          board: [
            {
              type: 'write',
              text: r`5) $r = 6$ cm; the point is $4$ cm from the centre`,
              color: BLUE,
            },
            ...circ([0, -2.5], 3.6),
            { type: 'line', from: [0, -2.5], to: [2.4, -2.5], color: GREEN },
            { type: 'circle', center: [2.4, -2.5], r: 0.15 },
          ],
          check: {
            question: 'Where is the point?',
            choices: ['inside the disc', 'on the circle', 'outside the disc', 'at the centre'],
            answerIndex: 0,
            explanation: r`$4 < 6$: the point is closer to the centre than the circle is — it's inside the disc. The points on the circle are exactly $6$ cm from the centre, and the points outside are more than $6$ cm away.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Mixing up a circle and a disc. A circle is only the line (a hoop); a disc is the circle and its inside (a coin).
\end{remark}
\begin{remark}[Mistake 2]
Thinking the diameter is half of the radius: “$r = 6$ cm, $d = 3$ cm” is \emph{wrong}. The diameter is bigger: $d = r \times 2 = 12$ cm.
\end{remark}
\begin{remark}[Mistake 3]
Calling a line segment that doesn't go through the centre a diameter. A diameter always goes through the centre; it is the longest line segment joining two points on the circle.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first is mixing up a circle and a disc. A circle is only the edge line, like a hoop. A disc includes the inside, like a coin. The second is thinking the diameter is smaller than the radius. A diameter is two radii, so it's always twice as long as the radius.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A circle — a hoop, a disc — a coin', color: BLUE },
            {
              type: 'write',
              text: r`$r = 6$, $d = 3$ ✗ $\quad d = 6 \times 2 = 12$ ✓`,
              color: RED,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is calling a line segment that doesn't go through the centre a diameter. Look: the red segment joins two points on the circle, but it doesn't go through the centre — it isn't a diameter, and it's shorter than a diameter. The blue segment goes through the centre — that's a diameter.`,
          board: [
            { type: 'write', text: 'A diameter always goes through the centre', color: GREEN },
            { type: 'underline', color: GREEN },
            ...circ([0, -2.5], 3.5),
            { type: 'line', from: on([0, -2.5], 3.5, 110), to: on([0, -2.5], 3.5, 20), color: RED },
            diameter([0, -2.5], 3.5, 160),
          ],
        },
        {
          say: r`You be the judge. Only one of these four statements is correct. Which one? Remember the definitions.`,
          board: [{ type: 'write', text: 'Which statement is correct?', color: RED }],
          check: {
            question: 'Which statement is correct?',
            choices: [
              'A circle is the line and its inside',
              r`If $r = 5$ cm, then $d = 10$ cm`,
              r`If $d = 12$ cm, then $r = 24$ cm`,
              'Any line segment joining two points on a circle is a diameter',
            ],
            answerIndex: 1,
            explanation: r`$d = 5 \times 2 = 10$ cm ✓. The others: the line and its inside is a disc; if $d = 12$ cm, then $r = 6$ cm; a diameter must go through the centre.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A circle is a line of points that are all the same distance from the centre; a disc is the circle and its inside.
\item A radius goes from the centre to the circle; all the radii are equal.
\item A diameter goes through the centre: $d = r \times 2$, $\ r = d \div 2$.
\item A point: distance to the centre $< r$ — inside, $= r$ — on the circle, $> r$ — outside.
\end{itemize}
\textbf{Coming next:} solid shapes — the cube, the cuboid, the pyramid; in Grade 6 — the circumference of a circle and the area of a disc.`,
      steps: [
        {
          say: r`Let's sum up. A circle is a line of points that are all the same distance from the centre, and a disc is the circle and its inside. A radius goes from the centre to the circle, and all the radii are equal. A diameter goes through the centre and equals two radii. To find the diameter, we multiply the radius by two; to find the radius, we divide the diameter by two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'A circle — a line, a disc — with its inside' },
            { type: 'formula', latex: r`d = r \times 2, \qquad r = d \div 2` },
            { type: 'box', color: RED },
            { type: 'write', text: 'All the radii are equal', color: GREEN },
          ],
        },
        {
          say: r`At home, try drawing a big circle with a piece of string and a pencil: hold one end of the string down with your finger and tie a pencil to the other end. The string is the radius! In the next lesson we'll get to know solid shapes like the cube and the pyramid. Well done, you worked brilliantly!`,
          board: [{ type: 'write', text: 'At home: draw a circle with string', color: GRAY }],
        },
      ],
    },
  ],
};
