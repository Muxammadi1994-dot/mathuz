import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 5. Measuring angles and the volume of a cuboid — golden lesson model. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s5',
  locale: 'en',
  grade: 5,
  plan: {
    title: 'Geometry: measuring angles and the volume of a box',
    objectives: [
      'Can tell the types of angle apart (acute, right, obtuse, straight)',
      'Can measure an angle with a protractor and choose the correct scale',
      'Can add angles and find the angle between the hands of a clock',
      'Can calculate the volume of a cuboid and a cube using V = a·b·c',
      'Can convert between units of volume (cm³, dm³, litres, m³)',
    ],
    prerequisites: [
      'Rays and angles',
      'Area of a rectangle: A = a·b',
      'Units of length: cm, dm, m',
      'Multiplication and division',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: angles and area',
        goal: 'Refresh the angle, its vertex and arms, and the area of a rectangle',
        keyPoints: [
          'Two rays from one point form an angle',
          'Area of a rectangle: A = a·b, in square units',
        ],
        exampleIdeas: ['∠AOB', '5 cm × 4 cm = 20 cm²'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'Two real-life questions: how big is a turn, and how much fits in a container',
        keyPoints: [
          'What is the angle between the clock hands at 3 o’clock?',
          'How many litres of water does an aquarium hold?',
        ],
        exampleIdeas: ['3 o’clock → 90°', 'aquarium 50 × 30 × 40 cm'],
      },
      {
        id: 'angles',
        kind: 'define',
        title: 'Angles in degrees: types',
        goal: 'Describe degree measure and the types of angle precisely',
        keyPoints: [
          'A right angle is 90°, a straight angle is 180°',
          'Acute: less than 90°; obtuse: more than 90° but less than 180°',
        ],
        exampleIdeas: ['40° — acute', '120° — obtuse'],
      },
      {
        id: 'protractor',
        kind: 'method',
        title: 'Measuring with a protractor',
        goal: 'The steps for measuring, the two scales, adding angles and clock angles',
        keyPoints: [
          'Centre on the vertex, zero line along one arm',
          'Read from the scale that starts at zero',
          'If the arms pass 30° and 115°: 115° − 30° = 85°',
          '∠AOB = ∠AOC + ∠COB; on a clock each gap is 30°',
        ],
        exampleIdeas: ['115 − 30 = 85', '4 o’clock → 120°'],
      },
      {
        id: 'discover-volume',
        kind: 'discover',
        title: 'How many cubes fit in the box?',
        goal: 'Count unit cubes layer by layer so students find the volume formula themselves',
        keyPoints: [
          'Volume — how many unit cubes fit inside',
          'One layer: 3 · 2 = 6 cubes',
          '4 layers: 6 · 4 = 24 cubes',
        ],
        exampleIdeas: ['3 × 2 × 4 = 24'],
      },
      {
        id: 'volume',
        kind: 'define',
        title: 'The volume formula and units',
        goal: 'V = a·b·c, volume of a cube, units of volume and how they are linked',
        keyPoints: [
          'V = a · b · c = A_base · c',
          'Cube: V = a³',
          '1 dm³ = 1000 cm³ = 1 litre; 1 m³ = 1000 dm³',
        ],
        exampleIdeas: ['5 · 4 · 3 = 60 cm³', 'cube with edge 3 cm: 27 cm³'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: clock angle → adding angles → box volume → aquarium → pool',
        keyPoints: [
          'A clock angle',
          'A ray inside an angle',
          'Volume and litres',
          'Finding a missing dimension',
          'A pool problem with different units',
        ],
        exampleIdeas: [
          '4 o’clock → 120°',
          '∠AOB = 130°, ∠AOC = 45° → ∠COB = 85°',
          '50 · 30 · 40 = 60 000 cm³ = 60 l',
          'V = 120, a = 6, b = 4 → c = 5',
          '2 m × 1.5 m × 80 cm → 2400 l',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Reading the other scale on the protractor',
          'Adding the dimensions to find volume',
          'Thinking 1 dm³ = 100 cm³',
          'Multiplying lengths in different units',
        ],
        exampleIdeas: ['150° instead of 30°', '5 + 4 + 3 = 12 ✗', '1 dm³ = 1000 cm³'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topics',
        keyPoints: [
          'Angles are measured in degrees: a right angle is 90°, a straight angle is 180°, an acute angle is less than 90° and an obtuse angle is more than 90°.',
          'We put the centre of the protractor on the vertex and read from the scale that starts at zero; if a ray passes inside an angle, the smaller angles add up.',
          'The volume of a cuboid is V = a·b·c and of a cube V = a³; before calculating, all dimensions are put into the same unit, and 1 dm³ = 1 litre.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Two rays starting from one point form an \textbf{angle}. The point is the \textbf{vertex} of the angle, and the rays are its \textbf{arms}. An angle with vertex $O$ and points $A$, $B$ on its arms is written $\angle AOB$ (the vertex goes in the middle).

Reminder: the area of a rectangle with sides $a$ and $b$ is
\[ A = a\cdot b, \]
for example, if the sides are $5$ cm and $4$ cm, then $A = 20\ \text{cm}^2$. Area is measured in \emph{square} units — this will help us understand volume today.`,
      steps: [
        {
          say: r`Hello! Today in geometry we learn two important things: how to measure an angle, and how to work out how much fits in a box. First, let's remember: when two rays start from one point, they form an angle. Look, the vertex is at point O, and the arms are OA and OB.`,
          board: [
            { type: 'write', text: r`The angle $\angle AOB$`, color: BLUE },
            { type: 'line', from: [-4, -4], to: [4, -4] },
            { type: 'line', from: [-4, -4], to: [1, 1] },
            { type: 'angle', vertex: [-4, -4], a: [4, -4], b: [1, 1] },
            { type: 'point', at: [-4, -4], label: 'O' },
            { type: 'point', at: [4, -4], label: 'B' },
            { type: 'point', at: [1, 1], label: 'A' },
          ],
        },
        {
          say: r`Let's remember one more thing: the area of a rectangle is the length times the width. Area is measured in square centimetres. Go on, tell me: what is the area of a rectangle five centimetres long and four centimetres wide?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Area: $A = a\cdot b$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [0, -4],
                [0, 0],
                [-5, 0],
              ],
            },
            { type: 'write', text: r`$a = 5$ cm, $b = 4$ cm. $A = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is the area of a rectangle with sides $5$ cm and $4$ cm?`,
            choices: [
              r`$20\ \text{cm}^2$`,
              r`$9\ \text{cm}^2$`,
              r`$18\ \text{cm}^2$`,
              r`$20\ \text{cm}$`,
            ],
            answerIndex: 0,
            explanation: r`$A = a\cdot b = 5\cdot 4 = 20\ \text{cm}^2$. Area is measured in square units.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[clock]
A clock shows exactly $3{:}00$. What is the angle between the hands? And at $4{:}00$?
\end{example}
\begin{example}[aquarium]
An aquarium is $50$ cm long, $30$ cm wide and $40$ cm high. How many litres of water does it hold?
\end{example}
To answer the first question we need to know how to \textbf{measure angles in degrees}; for the second, how to calculate \textbf{volume}.`,
      steps: [
        {
          say: r`I've drawn a clock on the board showing three o'clock. What is the angle between the hands? Can we give this angle as an exact number, not just by eye? Today we'll find out.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3:00 — what is the angle?', color: BLUE },
            { type: 'circle', center: [0, -3], r: 4 },
            { type: 'line', from: [0, -3], to: [0, 0.5], color: RED },
            { type: 'line', from: [0, -3], to: [2.5, -3], color: RED },
            { type: 'angle', vertex: [0, -3], a: [2.5, -3], b: [0, 0.5] },
            { type: 'point', at: [0, 0.5], label: '12' },
            { type: 'point', at: [4, -3], label: '3' },
          ],
        },
        {
          say: r`Second question. An aquarium is fifty centimetres long, thirty wide and forty high. How many litres of water does it hold — how many buckets of water do we need to bring? To answer that, we'll learn to calculate volume.`,
          board: [
            { type: 'write', text: 'Aquarium: 50 cm × 30 cm × 40 cm' },
            { type: 'write', text: 'How many litres does it hold?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. angles (define) */
    {
      materialLatex: r`Angles are measured in \textbf{degrees}: $1^\circ$ is $\frac{1}{180}$ of a straight angle.
\begin{definition}
\begin{itemize}
\item A \textbf{straight angle} is an angle whose arms form one straight line: $180^\circ$.
\item A \textbf{right angle} is half of a straight angle: $90^\circ$.
\item An \textbf{acute angle} is an angle less than $90^\circ$.
\item An \textbf{obtuse angle} is an angle greater than $90^\circ$ but less than $180^\circ$.
\end{itemize}
\end{definition}
For example, $40^\circ$ is acute, $90^\circ$ is right, $120^\circ$ is obtuse and $180^\circ$ is a straight angle.`,
      steps: [
        {
          say: r`Angles are measured in degrees. If two rays form one straight line, that's a straight angle — one hundred eighty degrees. Half of it is a right angle, ninety degrees. The corner of your exercise book is exactly a right angle!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Straight angle: $180^\circ$`, color: BLUE },
            { type: 'line', from: [-6, 0], to: [6, 0] },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'write', text: r`Right angle: $90^\circ$`, color: BLUE },
            { type: 'line', from: [-2, -6], to: [4, -6] },
            { type: 'line', from: [-2, -6], to: [-2, -2] },
            { type: 'angle', vertex: [-2, -6], a: [4, -6], b: [-2, -2] },
          ],
        },
        {
          say: r`An angle smaller than ninety degrees is acute, sharp like the tip of a pencil. An angle bigger than ninety but smaller than one hundred eighty is obtuse. Look: the angle on the left is acute, the one on the right is obtuse.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Left, acute: $< 90^\circ$` },
            { type: 'write', text: r`Right, obtuse: more than $90^\circ$, less than $180^\circ$` },
            { type: 'line', from: [-7, -4], to: [-2, -4] },
            { type: 'line', from: [-7, -4], to: [-3, -1] },
            { type: 'angle', vertex: [-7, -4], a: [-2, -4], b: [-3, -1] },
            { type: 'line', from: [3, -4], to: [7, -4] },
            { type: 'line', from: [3, -4], to: [0, -1] },
            { type: 'angle', vertex: [3, -4], a: [7, -4], b: [0, -1] },
          ],
        },
        {
          say: r`Now a question for you. What type of angle is one hundred ten degrees? Compare it with ninety and one hundred eighty.`,
          board: [{ type: 'write', text: r`$110^\circ$ — what type of angle?`, color: RED }],
          check: {
            question: r`What type of angle is $110^\circ$?`,
            choices: ['Obtuse', 'Acute', 'Right', 'Straight'],
            answerIndex: 0,
            explanation: r`$90^\circ < 110^\circ < 180^\circ$, so the angle is obtuse.`,
          },
        },
      ],
    },
    /* 4. protractor (method) */
    {
      materialLatex: r`\begin{rule}[measuring with a protractor]
\begin{enumerate}
\item Put the centre of the protractor on the \textbf{vertex} of the angle.
\item Line up the zero line with one arm of the angle.
\item Read the mark where the other arm crosses, \textbf{on the scale that starts at zero}.
\end{enumerate}
\end{rule}
A protractor has two scales (inner and outer). If neither arm lies on the zero line, subtract the readings of the two arms: if the arms pass $30^\circ$ and $115^\circ$, the angle is $115^\circ - 30^\circ = 85^\circ$.
\begin{property}
If a ray $OC$ passes inside $\angle AOB$, then $\angle AOB = \angle AOC + \angle COB$. A ray that splits an angle into two equal halves is called the \textbf{angle bisector}.
\end{property}
\begin{remark}
A clock face is $360^\circ$ with $12$ gaps: each hour gap is $360^\circ \div 12 = 30^\circ$.
\end{remark}`,
      steps: [
        {
          say: r`Now the steps for measuring with a protractor. First: put the centre of the protractor on the vertex. Second: line up the zero line with one arm. Third: read the mark the other arm passes through, using the scale that starts at zero.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Measuring with a protractor', color: BLUE },
            { type: 'write', text: '1) Centre on the vertex' },
            { type: 'write', text: '2) Zero line along one arm' },
            { type: 'write', text: '3) Read from the scale that starts at zero' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Sometimes an arm doesn't lie on zero. Look: one arm passes the thirty-degree mark, the other passes the one-hundred-fifteen-degree mark. Then we subtract: one hundred fifteen minus thirty is eighty-five degrees.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-6, -3], to: [6, -3] },
            { type: 'line', from: [0, -3], to: [5.2, 0], color: BLUE },
            { type: 'line', from: [0, -3], to: [-2.54, 2.44], color: BLUE },
            { type: 'angle', vertex: [0, -3], a: [5.2, 0], b: [-2.54, 2.44] },
            { type: 'point', at: [5.2, 0], label: '30°' },
            { type: 'point', at: [-2.54, 2.44], label: '115°' },
            { type: 'write', text: r`$115^\circ - 30^\circ = 85^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Two more useful rules. If a ray passes inside an angle, the two smaller angles add up to the big one. And a clock has twelve gaps, each thirty degrees. Go on, find the angle between the hands at two o'clock!`,
          board: [
            { type: 'write', text: r`$\angle AOB = \angle AOC + \angle COB$`, color: RED },
            { type: 'write', text: r`Clock: $360^\circ \div 12 = 30^\circ$ per gap` },
            { type: 'underline', color: BLUE },
          ],
          check: {
            question: r`How many degrees is the angle between the hands at $2{:}00$?`,
            choices: [r`$60^\circ$`, r`$30^\circ$`, r`$120^\circ$`, r`$20^\circ$`],
            answerIndex: 0,
            explanation: r`There are $2$ gaps between the hands: $2\cdot 30^\circ = 60^\circ$.`,
          },
        },
      ],
    },
    /* 5. discover volume */
    {
      materialLatex: r`The \textbf{volume} of a shape tells us how many \textbf{unit cubes} (cubes with edge $1$ cm) fit inside it.

Let's fill a box $3$ cm long, $2$ cm wide and $4$ cm high with cubes:
\begin{itemize}
\item the bottom layer holds $3\cdot 2 = 6$ cubes;
\item there are $4$ such layers;
\item $6\cdot 4 = 24$ cubes in total: $V = 3\cdot 2\cdot 4 = 24\ \text{cm}^3$.
\end{itemize}`,
      steps: [
        {
          say: r`Now on to the second part — volume. Volume is how many small cubes fit in a box. The box on the board is three cubes long, two wide and four high. How many cubes do you think fit inside?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'How many cubes fit in the box?', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-3, -6],
                [3, -6],
                [3, 2],
                [-3, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-3, 2],
                [3, 2],
                [5, 4],
                [-1, 4],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3, -6],
                [5, -4],
                [5, 4],
                [3, 2],
              ],
            },
            { type: 'line', from: [-1, -6], to: [-1, 2] },
            { type: 'line', from: [1, -6], to: [1, 2] },
            { type: 'line', from: [-3, -4], to: [3, -4] },
            { type: 'line', from: [-3, -2], to: [3, -2] },
            { type: 'line', from: [-3, 0], to: [3, 0] },
            { type: 'line', from: [-2, 3], to: [4, 3] },
          ],
        },
        {
          say: r`Let's count layer by layer. The bottom layer has three cubes along the length and two along the width — three times two, six cubes. There are four such layers, so six times four — twenty-four cubes in total.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1 layer: $3\cdot 2 = 6$ cubes` },
            { type: 'write', text: r`4 layers: $6\cdot 4 = 24$ cubes` },
            { type: 'write', text: r`$V = 3\cdot 2\cdot 4 = 24\ \text{cm}^3$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Look, we don't actually need to count: we just multiply the three dimensions! The first product is the area of the base, that is the number of cubes in one layer. Multiply it by the height and we get the volume.`,
          board: [
            { type: 'write', text: 'Length × width × height', color: RED },
            { type: 'write', text: r`$= $ base area $\times$ height` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 6. volume (define) */
    {
      materialLatex: r`\begin{rule}[the volume formula]
The volume of a cuboid with length $a$, width $b$ and height $c$ is
\[ V = a\cdot b\cdot c = A\cdot c, \quad A = a\cdot b \ \text{— the base area}. \]
All the edges of a cube are equal: $V = a\cdot a\cdot a = a^3$.
\end{rule}
Volume is measured in \textbf{cubic units}: $\text{cm}^3$, $\text{dm}^3$, $\text{m}^3$.
\begin{property}
\[ 1\ \text{dm}^3 = 10\cdot 10\cdot 10\ \text{cm}^3 = 1000\ \text{cm}^3 = 1\ \text{litre}, \qquad 1\ \text{m}^3 = 1000\ \text{dm}^3. \]
\end{property}
\begin{example}
A $5\times 4\times 3$ cm box has volume $5\cdot 4\cdot 3 = 60\ \text{cm}^3$. A cube with edge $3$ cm has volume $3^3 = 27\ \text{cm}^3$.
\end{example}`,
      steps: [
        {
          say: r`Now let's write the formula. A cuboid is the shape of a box or a brick. Its volume equals length times width times height. In a cube all the edges are equal, so we multiply a by itself three times.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The volume formula', color: BLUE },
            { type: 'formula', latex: r`V = a\cdot b\cdot c` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Cube: $V = a^3$` },
            {
              type: 'write',
              text: r`$5\cdot 4\cdot 3 = 60\ \text{cm}^3$; $\ 3^3 = 27\ \text{cm}^3$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Volume is measured in cubic units. One decimetre is ten centimetres, so one cubic decimetre holds ten times ten times ten — a thousand cubic centimetres. And the best part: one cubic decimetre is exactly one litre!`,
          board: [
            { type: 'write', text: r`$1\ \text{dm}^3 = 10\cdot 10\cdot 10 = 1000\ \text{cm}^3$` },
            { type: 'write', text: r`$1\ \text{dm}^3 = 1$ litre`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$1\ \text{m}^3 = 1000\ \text{dm}^3$` },
          ],
        },
        {
          say: r`Let's check. What is the volume of a cube with an edge of four centimetres? Don't forget to multiply four by itself three times.`,
          board: [{ type: 'write', text: r`Cube, $a = 4$ cm. $V = \ ?$`, color: RED }],
          check: {
            question: r`Find the volume of a cube with edge $4$ cm.`,
            choices: [
              r`$64\ \text{cm}^3$`,
              r`$12\ \text{cm}^3$`,
              r`$16\ \text{cm}^3$`,
              r`$48\ \text{cm}^3$`,
            ],
            answerIndex: 0,
            explanation: r`$V = 4\cdot 4\cdot 4 = 64\ \text{cm}^3$. $12$ comes from adding the edges, $16$ is the area of one face.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[clock]
Find the angle between the clock hands at $4{:}00$.
\end{example}
\begin{solution}
There are $4$ gaps between the hands: $4\cdot 30^\circ = 120^\circ$ — an obtuse angle.
\end{solution}
\begin{example}
$\angle AOB = 130^\circ$, a ray $OC$ passes inside it and $\angle AOC = 45^\circ$. Find $\angle COB$.
\end{example}
\begin{solution}
$\angle AOC + \angle COB = \angle AOB$, so $\angle COB = 130^\circ - 45^\circ = 85^\circ$.
\end{solution}
\begin{example}[aquarium]
An aquarium measures $50$ cm, $30$ cm and $40$ cm. How many litres of water does it hold?
\end{example}
\begin{solution}
$V = 50\cdot 30\cdot 40 = 60\,000\ \text{cm}^3$. $1$ litre $= 1000\ \text{cm}^3$, so $60\,000 \div 1000 = 60$ litres.
\end{solution}
\begin{example}
A box has volume $120\ \text{cm}^3$, length $6$ cm and width $4$ cm. Find its height.
\end{example}
\begin{solution}
Base area $6\cdot 4 = 24\ \text{cm}^2$; $\ c = V \div A = 120 \div 24 = 5$ cm.
\end{solution}
\begin{example}[exam level]
A paddling pool is $2$ m long, $1.5$ m wide and $80$ cm deep. How many litres of water does it hold?
\end{example}
\begin{solution}
Convert everything to decimetres: $2$ m $= 20$ dm, $1.5$ m $= 15$ dm, $80$ cm $= 8$ dm. $V = 20\cdot 15\cdot 8 = 2400\ \text{dm}^3 = 2400$ litres.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples — from easy to harder. The first: the angle between the hands at four o'clock. Four gaps, each thirty degrees — one hundred twenty degrees. That's an obtuse angle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) 4:00', color: BLUE },
            { type: 'circle', center: [0, -3], r: 4 },
            { type: 'line', from: [0, -3], to: [0, 0.5], color: RED },
            { type: 'line', from: [0, -3], to: [2.17, -4.25], color: RED },
            { type: 'angle', vertex: [0, -3], a: [2.17, -4.25], b: [0, 0.5] },
            { type: 'write', text: r`$4\cdot 30^\circ = 120^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`The second: angle AOB is one hundred thirty degrees, a ray OC passes inside it, and AOC is forty-five degrees. The big angle is the sum of the two smaller ones, so to find COB we subtract: eighty-five degrees.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`2) $\angle AOB = 130^\circ$, $\angle AOC = 45^\circ$`,
              color: BLUE,
            },
            { type: 'line', from: [-1, -5], to: [6, -5] },
            { type: 'line', from: [-1, -5], to: [3.95, -0.05] },
            { type: 'line', from: [-1, -5], to: [-5.5, 0.36] },
            { type: 'point', at: [6, -5], label: 'A' },
            { type: 'point', at: [3.95, -0.05], label: 'C' },
            { type: 'point', at: [-5.5, 0.36], label: 'B' },
            { type: 'point', at: [-1, -5], label: 'O' },
            {
              type: 'write',
              text: r`$\angle COB = 130^\circ - 45^\circ = 85^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The third is the aquarium. We multiply the three dimensions: sixty thousand cubic centimetres. There are a thousand cubic centimetres in a litre, so we divide by a thousand — it holds sixty litres of water.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) Aquarium 50 × 30 × 40 cm', color: BLUE },
            { type: 'write', text: r`$V = 50\cdot 30\cdot 40 = 60\,000\ \text{cm}^3$` },
            { type: 'write', text: r`$60\,000 \div 1000 = 60$ litres`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The fourth is a reverse problem. The volume is one hundred twenty, the length six and the width four centimetres. First we find the base area: twenty-four. Dividing the volume by the base area, the height is five centimetres.`,
          board: [
            { type: 'write', text: r`4) $V = 120\ \text{cm}^3$, $a = 6$, $b = 4$`, color: BLUE },
            { type: 'write', text: r`$A = 6\cdot 4 = 24\ \text{cm}^2$` },
            { type: 'write', text: r`$c = 120 \div 24 = 5$ cm`, color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. The pool's dimensions are in different units: metres and centimetres. First we convert everything to decimetres, because a cubic decimetre is a litre. Twenty times fifteen times eight — two thousand four hundred litres!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) Pool: $2$ m, $1.5$ m, $80$ cm`, color: BLUE },
            { type: 'write', text: '20 dm, 15 dm, 8 dm' },
            { type: 'write', text: r`$V = 20\cdot 15\cdot 8 = 2400\ \text{dm}^3$` },
            { type: 'write', text: r`$= 2400$ litres`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`How many litres of water does a container measuring $2$ dm, $5$ dm and $30$ cm hold?`,
            choices: ['$30$ litres', '$300$ litres', '$3$ litres', '$37$ litres'],
            answerIndex: 0,
            explanation: r`$30$ cm $= 3$ dm; $\ V = 2\cdot 5\cdot 3 = 30\ \text{dm}^3 = 30$ litres.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Reading the other scale on the protractor: writing an acute angle as $150^\circ$. Estimate by eye first: if the angle is acute, the answer must be less than $90^\circ$ ($30^\circ$).
\end{remark}
\begin{remark}[Mistake 2]
Adding the dimensions to find the volume: $5 + 4 + 3 = 12$ is \emph{wrong}. Volume is a product: $5\cdot 4\cdot 3 = 60\ \text{cm}^3$.
\end{remark}
\begin{remark}[Mistake 3]
$1\ \text{dm}^3 = 100\ \text{cm}^3$ is \emph{wrong}. Each of the three dimensions is $10$ times bigger: $10\cdot 10\cdot 10 = 1000\ \text{cm}^3$.
\end{remark}
\begin{remark}[Mistake 4]
Mixing units: $2\ \text{m}\cdot 3\ \text{m}\cdot 50\ \text{cm} = 300$ is \emph{wrong}. Use one unit first: $2\cdot 3\cdot 0.5 = 3\ \text{m}^3$.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: reading the wrong scale on the protractor. The angle is clearly acute, but the student writes one hundred fifty degrees. Always estimate by eye first: an acute angle is less than ninety!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-5, -4], to: [3, -4] },
            { type: 'line', from: [-5, -4], to: [1.06, -0.5] },
            { type: 'angle', vertex: [-5, -4], a: [3, -4], b: [1.06, -0.5] },
            { type: 'write', text: r`$150^\circ$ ✗ $\quad 30^\circ$ ✓`, color: RED },
            { type: 'write', text: 'Estimate by eye first: acute or obtuse?' },
          ],
        },
        {
          say: r`The second mistake: adding the dimensions to find the volume. Five plus four plus three is twelve — but that's not the volume! The third mistake: thinking one cubic decimetre is a hundred cubic centimetres. Three dimensions, each ten times bigger — a thousand.`,
          board: [
            { type: 'write', text: r`$V = 5 + 4 + 3 = 12$ ✗`, color: RED },
            { type: 'write', text: r`$V = 5\cdot 4\cdot 3 = 60\ \text{cm}^3$ ✓`, color: GREEN },
            { type: 'write', text: r`$1\ \text{dm}^3 = 100\ \text{cm}^3$ ✗`, color: RED },
            { type: 'write', text: r`$1\ \text{dm}^3 = 1000\ \text{cm}^3$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The fourth mistake: multiplying metres and centimetres together. Always put all the dimensions into the same unit first. Go on, check it yourself!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2$ m $\cdot 3$ m $\cdot 50$ cm $= 300$ ✗`, color: RED },
            { type: 'write', text: 'Use the same unit first!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`A room measures $2$ m, $3$ m and $50$ cm. What is its volume?`,
            choices: [
              r`$3\ \text{m}^3$`,
              r`$300\ \text{m}^3$`,
              r`$55\ \text{m}^3$`,
              r`$30\ \text{m}^3$`,
            ],
            answerIndex: 0,
            explanation: r`$50$ cm $= 0.5$ m; $\ V = 2\cdot 3\cdot 0.5 = 3\ \text{m}^3$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Angles are measured in degrees: right — $90^\circ$, straight — $180^\circ$; acute $< 90^\circ$, obtuse — between $90^\circ$ and $180^\circ$.
\item The protractor's centre goes on the vertex, and we read from the scale that starts at zero; $\angle AOB = \angle AOC + \angle COB$.
\item Volume: $V = a\cdot b\cdot c$, and for a cube $V = a^3$.
\item $1\ \text{dm}^3 = 1000\ \text{cm}^3 = 1$ litre; put all units the same before calculating.
\end{itemize}
\textbf{Coming next:} the angle sum of a triangle, circles, the volume of prisms and cylinders.`,
      steps: [
        {
          say: r`Let's sum up. Angles are measured in degrees: a right angle is ninety, a straight angle one hundred eighty degrees. We put the centre of the protractor on the vertex and read from the scale that starts at zero. And the volume of a box is the product of its three dimensions.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`Right: $90^\circ$, straight: $180^\circ$` },
            { type: 'write', text: r`$\angle AOB = \angle AOC + \angle COB$` },
            { type: 'formula', latex: r`V = a\cdot b\cdot c, \qquad V_{\text{cube}} = a^3` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Today we found the angle between the clock hands and how many litres of water an aquarium holds. Remember: one cubic decimetre is one litre. In the next lessons we'll learn about the angles of a triangle and the volumes of other shapes. Well done!`,
          board: [
            {
              type: 'write',
              text: r`$1\ \text{dm}^3 = 1000\ \text{cm}^3 = 1$ litre`,
              color: GREEN,
            },
            { type: 'write', text: 'Next: angles of a triangle, cylinder volume' },
          ],
        },
      ],
    },
  ],
};
