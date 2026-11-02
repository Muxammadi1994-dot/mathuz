import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 6. The coordinate plane, circles and discs — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s4',
  locale: 'en',
  grade: 6,
  plan: {
    title: 'The coordinate plane and circles',
    objectives: [
      'Plot a point on the coordinate plane from its coordinates and read the coordinates of a point',
      'Decide which quadrant or which axis a point lies on',
      r`Tell a circle from a disc and a radius from a diameter, and know that $d = 2r$`,
      r`Calculate the circumference ($C = 2\pi r$) and the area of a circle ($A = \pi r^2$)`,
      'Solve problems about wheels, running tracks and circles on the coordinate plane',
    ],
    prerequisites: [
      'The number line',
      'Negative numbers',
      'Operations with decimals',
      'Area of a square',
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: the number line',
        goal: 'Refresh the number line, negative numbers and the distance between two points',
        keyPoints: [
          'Positive numbers are to the right of 0, negative numbers to the left',
          'The distance between two numbers is the number of units between them',
        ],
        exampleIdeas: ['5 units between −3 and 2', '7 units between −4 and 3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'Questions about giving a position on a plane with two numbers and about the distance a wheel travels',
        keyPoints: [
          'A cinema seat is given by two numbers: the row and the seat',
          'How far does a wheel travel in one full turn?',
        ],
        exampleIdeas: ['row 6, seat 9', 'a wheel with diameter 60 cm'],
      },
      {
        id: 'coord-plane',
        kind: 'define',
        title: 'The coordinate plane',
        goal: 'Introduce the axes, the origin, the coordinates of a point and the quadrants',
        keyPoints: [
          'x-axis — horizontal, y-axis — vertical, O(0, 0) — the origin',
          'A(x, y): x first, then y',
          'Four quadrants: I (+, +), II (−, +), III (−, −), IV (+, −)',
          'On the x-axis y = 0, on the y-axis x = 0',
        ],
        exampleIdeas: ['A(−3, 2)', 'B(2, −3)', 'C(−5, −1) — quadrant III'],
      },
      {
        id: 'discover-circle',
        kind: 'discover',
        title: 'Drawing a circle and discovering π',
        goal: 'Notice that the points of a circle are all the same distance from the centre and that C ÷ d is always the same',
        keyPoints: [
          'Points 5 units from the centre form a circle',
          'Radius r, diameter d = 2r',
          'A glass, a plate, a wheel: C ÷ d ≈ 3.14',
        ],
        exampleIdeas: ['d = 7, C ≈ 22', 'd = 20, C ≈ 62.8', 'd = 60, C ≈ 188.4'],
      },
      {
        id: 'formulas',
        kind: 'define',
        title: 'Circumference and area of a circle',
        goal: 'Definitions of a circle and a disc, the formulas C = 2πr = πd and A = πr²',
        keyPoints: [
          'A circle is a line; a disc is the circle together with its inside',
          'C = 2πr = πd',
          'A = πr²',
        ],
        exampleIdeas: ['wheel with d = 60 cm: C = 188.4 cm', 'r = 10: C = 62.8'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to hard',
        goal: 'A staircase: distance from coordinates → formula → real life → circle on the coordinate plane → reverse problem',
        keyPoints: [
          'The distance between A(−3, 2) and B(5, 2)',
          'r = 5 cm: C and A',
          'A wheel turns 100 times',
          'A circle with centre M(1, 1) through A(4, 1)',
          'The area of a circle from C = 25.12',
        ],
        exampleIdeas: [
          'AB = 8',
          'C = 31.4; A = 78.5',
          '188.4 m',
          'r = 3, area = 28.26',
          'r = 4, area = 50.24',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand the correct way',
        keyPoints: [
          'Swapping the coordinates',
          'Using the diameter instead of the radius',
          'Mixing up units of length and area',
        ],
        exampleIdeas: ['(2, −3) ≠ (−3, 2)', 'd = 10: A ≠ 314', 'cm and cm²'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the key ideas together and link them to the next topics',
        keyPoints: [
          'On the coordinate plane every point is given by two numbers: A(x, y), first the x-coordinate, then the y-coordinate.',
          'A circle is the set of points at the same distance from the centre; its radius is r, its diameter is d = 2r and its circumference is C = 2πr = πd.',
          'The area of a circle A = πr² is measured in square units; this knowledge will be needed for graphs, functions and the volume of a cylinder.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The number line is a straight line with a chosen direction, a starting point $0$ and a unit length. Positive numbers lie to the right of $0$, and negative numbers to the left.
\begin{remark}
The distance between two points on the number line is the number of unit lengths between them. For example, the distance between $-3$ and $2$ is $2 - (-3) = 5$.
\end{remark}
On the number line the position of each point is given by \emph{one} number. Today we will work with points on a plane — they need two numbers.`,
      steps: [
        {
          say: r`Hello! Today we'll learn two interesting things: the "address" of a point on a plane, and the circle. First let's recall something familiar — I'll draw the number line. Look, zero is in the middle, positive numbers are to the right and negative numbers to the left.`,
          board: [
            { type: 'write', text: 'The number line', color: BLUE },
            { type: 'line', from: [-7, 0], to: [7, 0] },
            { type: 'point', at: [-3, 0], label: '-3' },
            { type: 'point', at: [0, 0], label: '0' },
            { type: 'point', at: [2, 0], label: '2' },
          ],
        },
        {
          say: r`How many units are there between minus three and two? Count them on your fingers: from minus three to zero is three steps, and from zero to two is two more steps. Five units altogether.`,
          board: [
            { type: 'write', text: 'From $-3$ to $2$: $3 + 2 = 5$ units' },
            { type: 'write', text: '$2 - (-3) = 5$', color: GREEN },
          ],
        },
        {
          say: r`Now try it yourself. What is the distance between minus four and three on the number line? Don't forget to add the steps up to zero and the steps after zero.`,
          board: [],
          check: {
            question: r`What is the distance between $-4$ and $3$ on the number line?`,
            choices: ['$7$', '$1$', '$-7$'],
            answerIndex: 0,
            explanation: r`From $-4$ to $0$ is $4$ units, from $0$ to $3$ is $3$ units: $4 + 3 = 7$. A distance is never negative.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`A cinema ticket says "Row 6, Seat 9". To find a place in the hall you need \textbf{two} numbers: the row number and the seat number. In the same way, the position of a point on a plane can be given by two numbers.
\begin{example}
A bicycle wheel has a diameter of $60$ cm. How far does the bicycle travel when the wheel makes one full turn?
\end{example}
Measuring the edge of a wheel with a tape is awkward. Today we will learn to solve problems like this with a single formula.`,
      steps: [
        {
          say: r`Have you been to the cinema? Your ticket says "Row 6, Seat 9". See, one number isn't enough to find your place — you need two numbers. A point on a plane is just the same: we give it an address made of two numbers.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Cinema ticket: Row 6, Seat 9', color: BLUE },
            { type: 'write', text: 'Place = two numbers!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The second question. A bicycle wheel has a diameter of 60 centimetres. If the wheel turns once, how far does the bicycle go? What do you think — 60 centimetres, or more? We'll give the exact answer by the end of the lesson.`,
          board: [
            { type: 'circle', center: [0, 0], r: 4 },
            { type: 'line', from: [-4, 0], to: [4, 0], color: RED },
            { type: 'write', text: 'Wheel: $d = 60$ cm' },
            { type: 'write', text: 'Distance in 1 turn $= ?$', color: RED },
          ],
        },
      ],
    },
    /* 3. coordinate plane */
    {
      materialLatex: r`\begin{definition}
Two perpendicular number lines that cross at the origin $O$ form the \textbf{coordinate plane}. The horizontal axis is the \textbf{$x$-axis}, and the vertical axis is the \textbf{$y$-axis}.
\end{definition}
Each point corresponds to two numbers: $A(x, y)$. The first number $x$ is the \emph{$x$-coordinate}, the second number $y$ is the \emph{$y$-coordinate}. The origin is $O(0, 0)$.
\begin{rule}
To plot the point $A(-3, 2)$:
\begin{enumerate}
\item from $O$ go $3$ units left along the $x$-axis ($x = -3$);
\item then go $2$ units up ($y = 2$).
\end{enumerate}
\end{rule}
The axes divide the plane into four quadrants: quadrant I $(+, +)$, quadrant II $(-, +)$, quadrant III $(-, -)$, quadrant IV $(+, -)$.
\begin{remark}
Points on the $x$-axis have $y = 0$, points on the $y$-axis have $x = 0$. Such points do not belong to any quadrant.
\end{remark}`,
      steps: [
        {
          say: r`Now I'll take two number lines and make them cross at right angles at zero. The horizontal one is the x-axis. The vertical one is the y-axis. The point where they cross, O, is called the origin.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The coordinate plane', color: BLUE },
            { type: 'axes' },
            { type: 'write', text: '$x$-axis — horizontal' },
            { type: 'write', text: '$y$-axis — vertical' },
            { type: 'write', text: '$O(0, 0)$ — the origin' },
          ],
        },
        {
          say: r`A point's address is two numbers: first x, then y. Let's plot A at minus three, two: from the origin go 3 units left, then 2 units up. For B at two, minus three, go 2 units right and 3 units down. Look, the order really matters!`,
          board: [
            { type: 'point', at: [-3, 2], label: 'A(-3, 2)' },
            { type: 'point', at: [2, -3], label: 'B(2, -3)' },
            { type: 'write', text: 'First $x$, then $y$: $A(x, y)$', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The axes split the plane into four parts — the quadrants. In the first quadrant both numbers are positive, in the second x is negative, in the third both are negative, and in the fourth y is negative. Points that lie on an axis don't belong to any quadrant.`,
          board: [
            { type: 'write', text: 'I $(+, +)$ · II $(-, +)$' },
            { type: 'write', text: 'III $(-, -)$ · IV $(+, -)$' },
            {
              type: 'write',
              text: 'On the $x$-axis $y = 0$, on the $y$-axis $x = 0$',
              color: BLUE,
            },
          ],
        },
        {
          say: r`Let's check. Which quadrant is the point C at minus five, minus one in? Look at the signs: both x and y are negative.`,
          board: [{ type: 'point', at: [-5, -1], label: 'C(-5, -1)' }],
          check: {
            question: r`Which quadrant does the point $C(-5, -1)$ lie in?`,
            choices: ['I', 'II', 'III', 'IV'],
            answerIndex: 2,
            explanation: r`The signs are $(-, -)$ — that is quadrant III: the point is to the left of and below the origin.`,
          },
        },
      ],
    },
    /* 4. discover circle */
    {
      materialLatex: r`Let's mark points that are $5$ units from the origin: $A(5, 0)$, $B(0, 5)$, $C(-5, 0)$, $D(0, -5)$ and others. When there are lots of such points, they form a closed curve — a \textbf{circle}.

A line segment joining the centre to a point on the circle is a \textbf{radius} ($r$). A line segment that passes through the centre and joins two points on the circle is a \textbf{diameter} ($d$):
\[ d = 2r. \]
Let's measure the circumference $C$ and the diameter $d$ of different round objects:
\begin{itemize}
\item a glass: $d = 7$ cm, $C \approx 22$ cm, $C \div d \approx 3.14$;
\item a plate: $d = 20$ cm, $C \approx 62.8$ cm, $C \div d \approx 3.14$;
\item a wheel: $d = 60$ cm, $C \approx 188.4$ cm, $C \div d \approx 3.14$.
\end{itemize}
The ratio is always the same! This number is written with the letter $\pi$ (\emph{pi}): $\pi \approx 3.14$.`,
      steps: [
        {
          say: r`Now let's draw a circle on the coordinate plane. I'll put the centre at O and mark points 5 units away from it: to the right, at the top, to the left and at the bottom. If there are lots of such points — look, they make a circle!`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [5, 0], label: 'A' },
            { type: 'point', at: [0, 5], label: 'B' },
            { type: 'point', at: [-5, 0], label: 'C' },
            { type: 'point', at: [0, -5], label: 'D' },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'write', text: 'Circle: the same distance from the centre', color: BLUE },
          ],
        },
        {
          say: r`The line segment from the centre to the circle is the radius; we call it r. The segment that goes through the centre and joins two points on the circle is the diameter. A diameter is made of two radii, so d equals 2r.`,
          board: [
            { type: 'line', from: [0, 0], to: [4, -3], color: RED },
            { type: 'line', from: [-3, -4], to: [3, 4], color: BLUE },
            { type: 'write', text: 'Radius $r = 5$ (red)', color: RED },
            { type: 'write', text: 'Diameter $d = 2r = 10$ (blue)', color: BLUE },
          ],
        },
        {
          say: r`Now an experiment. We measure a glass, a plate and a wheel with a piece of string: if the diameter is 7, the circumference is about 22; if the diameter is 20, it's 62.8; if the diameter is 60, it's 188.4. Divide each circumference by its diameter. What do you notice?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Glass: $22 \div 7 \approx 3.14$` },
            { type: 'write', text: r`Plate: $62.8 \div 20 = 3.14$` },
            { type: 'write', text: r`Wheel: $188.4 \div 60 = 3.14$` },
          ],
          check: {
            question: r`For any circle, the ratio of the circumference to the diameter, $C \div d$, is approximately what?`,
            choices: ['$3.14$', '$2$', '$6.28$'],
            answerIndex: 0,
            explanation: r`Every measurement gave $C \div d \approx 3.14$. This number is called $\pi$.`,
          },
        },
      ],
    },
    /* 5. formulas */
    {
      materialLatex: r`\begin{definition}
A \textbf{circle} is the line made of all the points of a plane that are the same distance from a given point $O$ (the centre). A \textbf{disc} is the circle together with the part of the plane inside it.
\end{definition}
\begin{rule}
Circumference:
\[ C = 2\pi r = \pi d, \qquad \pi \approx 3.14. \]
Area of a circle:
\[ A = \pi r^2. \]
\end{rule}
\begin{example}
A bicycle wheel has a diameter of $60$ cm. How far does it travel in one turn?
\end{example}
\begin{solution}
In one turn a wheel travels a distance equal to its circumference: $C = \pi d = 3.14 \cdot 60 = 188.4$ cm.
\end{solution}
\begin{remark}
The circumference is a length (cm, m), while the area of a circle is measured in square units (cm$^2$, m$^2$).
\end{remark}`,
      steps: [
        {
          say: r`Now the exact definitions. A circle is a line, just like a ring. A disc is the circle and everything inside it, just like a coin. A circle has a length — the circumference — and a disc has an area.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Circle — a line (a ring)', color: BLUE },
            { type: 'write', text: 'Disc — the circle and its inside (a coin)', color: BLUE },
            { type: 'circle', center: [0, 0], r: 3 },
            { type: 'point', at: [0, 0], label: 'O' },
          ],
        },
        {
          say: r`What the experiment tells us: the circumference is pi times the diameter, so C equals pi d. Since the diameter is two radii, C equals 2 pi r. And the area of a circle is pi times the radius squared: A equals pi r squared. Let's put these two formulas in boxes.`,
          board: [
            { type: 'formula', latex: r`C = 2\pi r = \pi d` },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`A = \pi r^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's go back to the wheel from the start of the lesson. Its diameter is 60 centimetres, so in one turn it travels 3.14 times 60, which is 188.4 centimetres. That's more than three times the diameter! Now you calculate.`,
          board: [
            { type: 'write', text: r`Wheel: $C = 3.14 \cdot 60 = 188.4$ cm`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Find the circumference of a circle with radius $10$ cm ($\pi \approx 3.14$).`,
            choices: ['$62.8$ cm', '$31.4$ cm', '$314$ cm'],
            answerIndex: 0,
            explanation: r`$C = 2\pi r = 2 \cdot 3.14 \cdot 10 = 62.8$ cm. $31.4$ is $\pi \cdot 10$, the mistake of treating the radius as the diameter.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Find the distance between the points $A(-3, 2)$ and $B(5, 2)$.
\end{example}
\begin{solution}
The $y$-coordinates are equal, so the segment $AB$ is parallel to the $x$-axis. $AB = 5 - (-3) = 8$.
\end{solution}
\begin{example}
Find the circumference and the area of a circle with radius $5$ cm.
\end{example}
\begin{solution}
$C = 2 \cdot 3.14 \cdot 5 = 31.4$ cm, \quad $A = 3.14 \cdot 5^2 = 3.14 \cdot 25 = 78.5$ cm$^2$.
\end{solution}
\begin{example}
A wheel with a diameter of $60$ cm turned $100$ times. How many metres did the bicycle travel?
\end{example}
\begin{solution}
In one turn $188.4$ cm, in $100$ turns $188.4 \cdot 100 = 18{,}840$ cm $= 188.4$ m.
\end{solution}
\begin{example}
A circle with centre $M(1, 1)$ passes through the point $A(4, 1)$. Find its radius, its highest and leftmost points, its circumference and its area.
\end{example}
\begin{solution}
$M$ and $A$ have equal $y$-coordinates: $r = MA = 4 - 1 = 3$. The highest point is $(1, 4)$, the leftmost point is $(-2, 1)$. $C = 2 \cdot 3.14 \cdot 3 = 18.84$, area $= 3.14 \cdot 9 = 28.26$.
\end{solution}
\begin{example}[harder]
The circumference of a circle is $25.12$ cm. Find the area of the circle.
\end{example}
\begin{solution}
$r = C \div (2\pi) = 25.12 \div 6.28 = 4$ cm. $A = 3.14 \cdot 16 = 50.24$ cm$^2$.
\end{solution}`,
      steps: [
        {
          say: r`Let's start the examples with an easy one. We plot A at minus three, two and B at five, two. Look, they're both at the same height — their y-coordinates are equal. So we count the distance just like on the number line: from minus three to five is eight units.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [-3, 2], label: 'A' },
            { type: 'point', at: [5, 2], label: 'B' },
            { type: 'line', from: [-3, 2], to: [5, 2], color: RED },
            { type: 'write', text: '1) $A(-3, 2)$, $B(5, 2)$', color: BLUE },
            { type: 'write', text: '$AB = 5 - (-3) = 8$', color: GREEN },
          ],
        },
        {
          say: r`The second example: the radius is 5 centimetres. Circumference: 2 times 3.14 times 5 — 31.4 centimetres. Area: 3.14 times 5 squared, that is 25 — 78.5 square centimetres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2) $r = 5$ cm', color: BLUE },
            { type: 'write', text: r`$C = 2 \cdot 3.14 \cdot 5 = 31.4$ cm` },
            { type: 'write', text: r`$A = 3.14 \cdot 25 = 78.5$ cm$^2$`, color: GREEN },
          ],
        },
        {
          say: r`The third is from real life: the wheel turned 100 times. One turn is 188.4 centimetres, so 100 turns is 18,840 centimetres. To convert centimetres to metres we divide by 100: 188.4 metres.`,
          board: [
            { type: 'write', text: '3) $d = 60$ cm, turned 100 times', color: BLUE },
            { type: 'write', text: r`$188.4 \cdot 100 = 18{,}840$ cm` },
            { type: 'write', text: '$= 188.4$ m', color: GREEN },
          ],
          check: {
            question: r`A wheel with a diameter of $50$ cm turned $10$ times. How far did it travel?`,
            choices: ['$15.7$ m', '$157$ m', '$1.57$ m', '$31.4$ m'],
            answerIndex: 0,
            explanation: r`One turn is $3.14 \cdot 50 = 157$ cm, $10$ turns are $1570$ cm $= 15.7$ m.`,
          },
        },
        {
          say: r`The fourth example brings two topics together. A circle with centre M at one, one passes through the point A at four, one. M and A are at the same height, so the radius is 4 minus 1, which is 3. Now I'll draw the circle: 3 units from the centre in every direction.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [1, 1], label: 'M' },
            { type: 'point', at: [4, 1], label: 'A' },
            { type: 'line', from: [1, 1], to: [4, 1], color: RED },
            { type: 'circle', center: [1, 1], r: 3 },
            { type: 'write', text: '4) $M(1, 1)$, $A(4, 1)$', color: BLUE },
            { type: 'write', text: '$r = MA = 4 - 1 = 3$' },
          ],
        },
        {
          say: r`The highest point is 3 units above the centre: one, four. The circumference is 2 times 3.14 times 3, which is 18.84, and the area is 3.14 times 9, which is 28.26. Now you tell me: where is the leftmost point of the circle?`,
          board: [
            { type: 'point', at: [1, 4], label: '(1, 4)' },
            { type: 'write', text: r`$C = 2 \cdot 3.14 \cdot 3 = 18.84$` },
            { type: 'write', text: r`Area $= 3.14 \cdot 9 = 28.26$`, color: GREEN },
          ],
          check: {
            question: r`What is the leftmost point of the circle with centre $M(1, 1)$ and radius $3$?`,
            choices: ['$(-2, 1)$', '$(1, -2)$', '$(-3, 1)$'],
            answerIndex: 0,
            explanation: r`$3$ units to the left of the centre: the $x$-coordinate is $1 - 3 = -2$, and the $y$-coordinate stays the same — $(-2, 1)$. $(1, -2)$ is the lowest point.`,
          },
        },
        {
          say: r`The last one is a reverse problem: the circumference is 25.12 centimetres, and we need the area. First we find the radius: divide the circumference by 2 pi, that is by 6.28 — we get 4. Then the area: 3.14 times 16 — 50.24 square centimetres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) $C = 25.12$ cm, $A = ?$', color: BLUE },
            { type: 'write', text: r`$r = 25.12 \div 6.28 = 4$ cm` },
            { type: 'write', text: r`$A = 3.14 \cdot 16 = 50.24$ cm$^2$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Swapping the coordinates. $(2, -3)$ and $(-3, 2)$ are different points: the first is in quadrant IV, the second in quadrant II. Always $x$ first, then $y$.
\end{remark}
\begin{remark}[Mistake 2]
Using the diameter instead of the radius. If $d = 10$, then $A = 3.14 \cdot 10^2 = 314$ is \emph{wrong}. First $r = d \div 2 = 5$, then $A = 3.14 \cdot 25 = 78.5$.
\end{remark}
\begin{remark}[Mistake 3]
Mixing up formulas and units: using $2\pi r$ for the area, or writing an area in cm. Length — cm, area — cm$^2$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first: swapping the coordinates. I'll plot two, minus three and minus three, two — look, they're in completely different places, even in different quadrants! Always x first, then y.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [2, -3], label: '(2, -3)' },
            { type: 'point', at: [-3, 2], label: '(-3, 2)' },
            { type: 'write', text: r`$(2, -3) \ne (-3, 2)$`, color: RED },
          ],
        },
        {
          say: r`The second mistake: when given the diameter, putting it straight into the formula. If the diameter is 10, people write the area as 314 — that's wrong! First halve the diameter to get the radius: 5. Then 3.14 times 25 is 78.5.`,
          board: [
            { type: 'write', text: r`$d = 10$: $A = 3.14 \cdot 100 = 314$ ✗`, color: RED },
            { type: 'write', text: r`$r = 5$: $A = 3.14 \cdot 25 = 78.5$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake: mixing up formulas and units. Length is measured in centimetres, and area in square centimetres. Let's check: what is the area of a circle with a diameter of 8?`,
          board: [
            { type: 'write', text: 'Length: cm · Area: cm$^2$', color: BLUE },
            { type: 'underline', color: BLUE },
          ],
          check: {
            question: r`Find the area of a circle with a diameter of $8$ cm ($\pi \approx 3.14$).`,
            choices: ['$50.24$ cm$^2$', '$200.96$ cm$^2$', '$25.12$ cm'],
            answerIndex: 0,
            explanation: r`$r = 8 \div 2 = 4$, $A = 3.14 \cdot 16 = 50.24$ cm$^2$. $200.96$ is the mistake of squaring the diameter, and $25.12$ is the circumference.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item On the coordinate plane a point is given by two numbers: $A(x, y)$ — first the $x$-coordinate, then the $y$-coordinate.
\item Four quadrants: I $(+, +)$, II $(-, +)$, III $(-, -)$, IV $(+, -)$; on the axes $x = 0$ or $y = 0$.
\item A circle is the set of points at the same distance from the centre; $d = 2r$.
\item $C = 2\pi r = \pi d$, \quad $A = \pi r^2$, \quad $\pi \approx 3.14$.
\end{itemize}
\textbf{Coming next:} graphs of functions are drawn on the coordinate plane, and circles and discs will appear again in the topics of cylinders, cones and spheres.`,
      steps: [
        {
          say: r`Let's sum up. The address of every point on the plane is two numbers: first x, then y. A circle is the set of points at the same distance from the centre, and the diameter equals two radii. The circumference is 2 pi r, and the area is pi r squared.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: '$A(x, y)$: first $x$, then $y$' },
            { type: 'write', text: r`$d = 2r$, $\pi \approx 3.14$` },
            { type: 'formula', latex: r`C = 2\pi r, \qquad A = \pi r^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The coordinate plane will become the "map" we use most often — we'll draw graphs of functions on it. And circles and discs will be needed again for cylinders and spheres. Now do the exercises — I know you can do it!`,
          board: [{ type: 'write', text: 'Next: graphs, cylinders, spheres', color: GREEN }],
        },
      ],
    },
  ],
};
