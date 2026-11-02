import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** Clock face: centre (0, −2), radius 5. Angle measured clockwise from 12, in degrees. */
const at = (deg: number, len: number): P => [
  round(len * Math.sin((deg * Math.PI) / 180)),
  round(-2 + len * Math.cos((deg * Math.PI) / 180)),
];
/** Clock face (12 marks, the numbers 12, 3, 6, 9) and hands showing the time h:m. */
const clock = (h: number, m: number) => [
  { type: 'circle' as const, center: [0, -2] as P, r: 5 },
  ...Array.from({ length: 12 }, (_, i) => ({
    type: 'line' as const,
    from: at(i * 30, 4.4),
    to: at(i * 30, 5),
  })),
  { type: 'point' as const, at: at(0, 5), label: '12' },
  { type: 'point' as const, at: at(90, 5), label: '3' },
  { type: 'point' as const, at: at(180, 5), label: '6' },
  { type: 'point' as const, at: at(270, 5), label: '9' },
  { type: 'line' as const, from: [0, -2] as P, to: at((h % 12) * 30 + m / 2, 2.6), color: BLUE },
  { type: 'line' as const, from: [0, -2] as P, to: at(m * 6, 4), color: RED },
];

/** Grade 2. Measures: time and perimeter — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s3',
  locale: 'en',
  grade: 2,
  plan: {
    title: 'Measures: time and perimeter',
    objectives: [
      'Tell the time from the clock hands: 8:15, 9:30',
      'Know the units of time: 1 hour = 60 minutes, 1 day = 24 hours, 1 week = 7 days',
      'Find how long something lasted: end time − start time',
      'Find the perimeter of a polygon by adding its sides',
      'Work out the perimeter of a rectangle and a square the short way',
    ],
    prerequisites: [
      'Adding and subtracting within 100',
      'Multiplying by 5 and counting in fives',
      'Units of length: cm, dm, m',
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Let's remember: measuring and units",
        goal: 'Recall units of length and counting in fives',
        keyPoints: [
          'We measure length in cm, dm and m: 1 dm = 10 cm',
          '5, 10, 15, ..., 60 — counting in fives',
        ],
        exampleIdeas: ['1 dm = 10 cm', '1 m = 10 dm'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Two questions',
        goal: 'Ask two real-life questions about time and perimeter',
        keyPoints: [
          'A cartoon started at 9:00 and finished at 9:45. How many minutes did it last?',
          'A garden is 7 m by 3 m. How many metres of wire do we need to go round it?',
        ],
        exampleIdeas: ['9:00 → 9:45', 'Garden 7 m × 3 m'],
      },
      {
        id: 'clock',
        kind: 'discover',
        title: "Let's read the clock hands",
        goal: 'Let the student discover how to read the time on a clock face',
        keyPoints: [
          'The short hand shows the hour, the long hand shows the minutes',
          'When the long hand moves from one number to the next — 5 minutes',
          'When the long hand goes all the way round — 60 minutes, that is 1 hour',
        ],
        exampleIdeas: ['9:00', '9:30', '8:15'],
      },
      {
        id: 'time-units',
        kind: 'define',
        title: 'Units of time and duration',
        goal: 'State the units of time and the rule for finding a duration',
        keyPoints: [
          '1 hour = 60 minutes, 1 day = 24 hours, 1 week = 7 days',
          'Half an hour = 30 minutes, a quarter of an hour = 15 minutes',
          'Duration = end time − start time',
        ],
        exampleIdeas: ['From 9:00 to 9:45 — 45 minutes', '2 hours = 120 minutes'],
      },
      {
        id: 'perimeter',
        kind: 'define',
        title: 'Perimeter',
        goal: 'Understand perimeter as "the path around a shape" and find its formulas',
        keyPoints: [
          'Perimeter is the sum of the lengths of all the sides',
          'Triangle: 3 + 4 + 5 = 12 cm',
          'Rectangle: P = (a + b) × 2',
          'Square: P = a × 4',
        ],
        exampleIdeas: ['3 + 4 + 5 = 12', '(6 + 2) × 2 = 16', '4 × 4 = 16'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'A staircase: duration → duration across the hour → rectangle → square → inverse problem',
        keyPoints: [
          'How long the cartoon lasted',
          'A bike ride: the hour changes',
          'Wire around the garden',
          'Perimeter of a square',
          'Finding the side of a square from its perimeter',
        ],
        exampleIdeas: [
          '9:00 → 9:45 = 45 min',
          '10:40 → 11:20 = 40 min',
          '(7 + 3) × 2 = 20 m',
          '5 × 4 = 20 cm',
          'P = 12 cm → a = 12 ÷ 4 = 3 cm',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Correct frequent mistakes with time and perimeter',
        keyPoints: [
          'Thinking 1 hour is 100 minutes',
          'Adding only two sides of a rectangle',
          'Reading the long hand on 4 as "4 minutes"',
        ],
        exampleIdeas: [
          '2 hours = 120 minutes',
          '(6 + 2) × 2 = 16 cm',
          'long hand on 4 — 20 minutes',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: [
          'On a clock the short hand shows the hour, the long hand shows the minutes, and 1 hour equals 60 minutes.',
          'To find how long something lasted, we subtract the start time from the end time.',
          'Perimeter is the sum of all the sides of a shape: for a rectangle P = (a + b) × 2, for a square P = a × 4.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A \textbf{measure} is something we can measure: length, time, mass. Each measure has its own \textbf{units}.

Units of length: centimetre (cm), decimetre (dm), metre (m):
\[ 1 \text{ dm} = 10 \text{ cm}, \qquad 1 \text{ m} = 10 \text{ dm}. \]
Counting in fives: $5,\ 10,\ 15,\ 20,\ 25,\ 30,\ 35,\ 40,\ 45,\ 50,\ 55,\ 60$ — today it will help us read the clock.`,
      steps: [
        {
          say: r`Hello, my friend! Today we will learn about two measures: time, and the length of the path around a shape. First, let's remember: we measure length in centimetres, decimetres and metres. Look at the ruler — ten centimetres make one decimetre.`,
          board: [
            { type: 'write', text: 'Length: cm, dm, m', color: BLUE },
            { type: 'line', from: [-5, -2], to: [5, -2] },
            ...Array.from({ length: 11 }, (_, i) => ({
              type: 'line' as const,
              from: [-5 + i, -2] as P,
              to: [-5 + i, i % 5 === 0 ? -1 : -1.5] as P,
            })),
            { type: 'line', from: [-5, -3], to: [5, -3], color: RED },
            { type: 'write', text: r`$10$ cm $= 1$ dm`, color: RED },
          ],
        },
        {
          say: r`Let's also remember counting in fives: five, ten, fifteen... up to sixty. Today this will be really useful for reading the clock. Now a question: how many centimetres are there in one decimetre?`,
          board: [
            { type: 'write', text: r`$5,\ 10,\ 15,\ 20,\ \dots,\ 55,\ 60$` },
            { type: 'write', text: r`$1$ dm $= \ ?$ cm`, color: RED },
          ],
          check: {
            question: r`How many centimetres are there in $1$ dm?`,
            choices: [r`$10$ cm`, r`$100$ cm`, r`$1$ cm`, r`$5$ cm`],
            answerIndex: 0,
            explanation: r`$10$ centimetres on the ruler make one decimetre: $1$ dm $= 10$ cm.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[cartoon]
A cartoon started at $9{:}00$ and finished at $9{:}45$. How many minutes did it last?
\end{example}
\begin{example}[garden]
A garden is $7$ m long and $3$ m wide. How many metres of wire do we need to go all the way round it?
\end{example}
To answer the first question we need to know about hours and minutes; for the second — about \textbf{perimeter}. Today we will learn both.`,
      steps: [
        {
          say: r`Let's start with two questions. The first one: a cartoon started at nine o'clock and finished at nine forty-five. How long did it last? Look, the clock shows nine o'clock.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Cartoon: from $9{:}00$ to $9{:}45$`, color: BLUE },
            { type: 'write', text: 'How many minutes did it last?' },
            ...clock(9, 0),
          ],
        },
        {
          say: r`The second question: a garden is seven metres long and three metres wide. We need to put wire all the way round it. How many metres of wire should we buy? We will answer both questions by the end of the lesson.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Garden: $7$ m long, $3$ m wide', color: BLUE },
            { type: 'write', text: 'How many metres of wire to go round?' },
            {
              type: 'polygon',
              points: [
                [-7, -6],
                [7, -6],
                [7, 0],
                [-7, 0],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
          ],
        },
      ],
    },
    /* 3. clock (discover) */
    {
      materialLatex: r`A clock face has $12$ numbers and two hands.
\begin{itemize}
\item The \textbf{short hand} shows the hour.
\item The \textbf{long hand} shows the minutes. When it moves from one number to the next, $5$ minutes pass.
\end{itemize}
Long hand on $1$ — $5$ minutes, on $2$ — $10$ minutes, on $3$ — $15$ minutes, on $6$ — $30$ minutes. When the long hand goes all the way round once, $60$ minutes pass — that is $1$ hour.
\begin{example}
The short hand is between $9$ and $10$, the long hand is on $6$: the time is $9{:}30$ — "thirty minutes past nine", that is half past nine.
\end{example}`,
      steps: [
        {
          say: r`Look carefully at the clock. There are two hands: the short blue hand shows the hour, the long red hand shows the minutes. Right now the short hand is on nine and the long hand is on twelve. So it is exactly nine o'clock.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Short hand — hours', color: BLUE },
            { type: 'write', text: 'Long hand — minutes', color: RED },
            { type: 'write', text: r`The time is $9{:}00$` },
            ...clock(9, 0),
          ],
        },
        {
          say: r`Now let's move the long hand. When it moves from one number to the next — five minutes. Let's count in fives: five, ten, fifteen, twenty, twenty-five, thirty! The long hand is on six — thirty minutes. It's half past nine.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`One number $= 5$ minutes`, color: RED },
            { type: 'write', text: r`$5,\ 10,\ 15,\ 20,\ 25,\ 30$` },
            { type: 'write', text: r`The time is $9{:}30$ — half past nine`, color: GREEN },
            { type: 'write', text: r`All the way round: $60$ minutes $= 1$ hour` },
            { type: 'underline', color: RED },
            ...clock(9, 30),
          ],
        },
        {
          say: r`Now you read it. The short hand is just past eight, and the long hand is on three. Long hand on three — how many minutes is that? Count three times in fives.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'What time does the clock show?', color: RED },
            ...clock(8, 15),
          ],
          check: {
            question: 'What time does the clock show?',
            choices: [r`$8{:}15$`, r`$3{:}40$`, r`$8{:}03$`, r`$3{:}08$`],
            answerIndex: 0,
            explanation: r`The short hand is past $8$ — the hour is $8$. The long hand is on $3$: $5,\ 10,\ 15$ — $15$ minutes. The time is $8{:}15$.`,
          },
        },
      ],
    },
    /* 4. time units (define) */
    {
      materialLatex: r`\begin{definition}[units of time]
\[ 1 \text{ hour} = 60 \text{ minutes}, \qquad 1 \text{ day} = 24 \text{ hours}, \qquad 1 \text{ week} = 7 \text{ days}. \]
Half an hour is $30$ minutes, a quarter of an hour is $15$ minutes.
\end{definition}
\begin{rule}[duration]
To find how long something lasted, we \textbf{subtract the start time from the end time}.
\end{rule}
\begin{example}
A lesson started at $9{:}00$ and finished at $9{:}45$. It lasted $45 - 0 = 45$ minutes.
\end{example}
\begin{example}
$2$ hours $= 60 + 60 = 120$ minutes.
\end{example}`,
      steps: [
        {
          say: r`Now let's write down the units of time. There are sixty minutes in one hour — the long hand goes all the way round once. There are twenty-four hours in one day and seven days in one week. Learn these by heart!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Units of time', color: BLUE },
            { type: 'formula', latex: r`1 \text{ hour} = 60 \text{ minutes}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$1$ day $= 24$ hours` },
            { type: 'write', text: r`$1$ week $= 7$ days` },
          ],
        },
        {
          say: r`How do we find how long something lasted? We subtract the start time from the end time. The cartoon started at nine and finished at nine forty-five — so it lasted forty-five minutes. We've answered the first question!`,
          board: [
            { type: 'write', text: 'Duration = end − start', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$9{:}00 \to 9{:}45$: $45$ minutes`, color: GREEN },
          ],
        },
        {
          say: r`Remember: when the long hand is on six, that's half an hour; when it's on three, that's a quarter of an hour. Come on, tell me: how many minutes are there in half an hour? Picture the clock face in your mind.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`A quarter of an hour $= 15$ minutes` },
            { type: 'write', text: r`Half an hour $= \ ?$ minutes`, color: RED },
            ...clock(12, 30),
          ],
          check: {
            question: 'How many minutes are there in half an hour?',
            choices: [r`$30$ minutes`, r`$50$ minutes`, r`$60$ minutes`, r`$12$ minutes`],
            answerIndex: 0,
            explanation: r`One hour is $60$ minutes, and half of it is $30$ minutes: the long hand goes from $12$ to $6$.`,
          },
        },
      ],
    },
    /* 5. perimeter (define) */
    {
      materialLatex: r`\begin{definition}
The \textbf{perimeter} of a polygon is the sum of the lengths of all its sides. Perimeter is written with the letter $P$ and is measured in units of length (cm, dm, m).
\end{definition}
\begin{example}[triangle]
A triangle has sides $3$ cm, $4$ cm and $5$ cm. If an ant walks once all the way round it, it walks $P = 3 + 4 + 5 = 12$ cm.
\end{example}
\begin{rule}[rectangle and square]
In a rectangle the opposite sides are equal, so
\[ P = a + b + a + b = (a + b) \times 2. \]
For example, if the sides are $6$ cm and $2$ cm, $P = (6 + 2) \times 2 = 16$ cm. All the sides of a square are equal: $P = a \times 4$.
\end{rule}`,
      steps: [
        {
          say: r`Now the second measure. A little ant walked all the way round a triangle: first three centimetres, then four, then five. How far did it walk? Three plus four plus five — twelve centimetres. This path is called the perimeter.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Perimeter — the path around a shape', color: BLUE },
            { type: 'write', text: r`$AC = 3$ cm, $AB = 4$ cm, $BC = 5$ cm` },
            {
              type: 'polygon',
              points: [
                [-4, -6],
                [2, -6],
                [-4, -1.5],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'write', text: r`$P = 3 + 4 + 5 = 12$ cm`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's take a rectangle: six centimetres long and two centimetres wide. Look, the opposite sides are equal — two sixes and two twos. So we take six plus two and multiply by two: sixteen centimetres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$AB = CD = 6$ cm, $BC = DA = 2$ cm`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -6],
                [6, -6],
                [6, -2],
                [-6, -2],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'write', text: r`$P = 6 + 2 + 6 + 2 = 16$ cm` },
            { type: 'formula', latex: r`P = (a + b) \times 2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`In a square all four sides are equal. So it is enough to multiply the side by four. Come on, try it: a square has a side of four centimetres. What is its perimeter?`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`P_{\text{square}} = a \times 4` },
            { type: 'box', color: RED },
            {
              type: 'polygon',
              points: [
                [-3, -7],
                [3, -7],
                [3, -1],
                [-3, -1],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'write', text: r`$a = 4$ cm, $\ P = \ ?$`, color: RED },
          ],
          check: {
            question: r`A square has a side of $4$ cm. What is its perimeter?`,
            choices: [r`$16$ cm`, r`$8$ cm`, r`$4$ cm`, r`$12$ cm`],
            answerIndex: 0,
            explanation: r`A square has $4$ equal sides: $P = 4 \times 4 = 16$ cm.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}[cartoon]
A cartoon lasted from $9{:}00$ to $9{:}45$. How many minutes is that?
\end{example}
\begin{solution}
The hour did not change; the minutes: $45 - 0 = 45$ minutes.
\end{solution}
\begin{example}[bike ride]
Sardor went for a bike ride at $10{:}40$ and came back at $11{:}20$. How many minutes did the ride last?
\end{example}
\begin{solution}
From $10{:}40$ to $11{:}00$ — $20$ minutes, from $11{:}00$ to $11{:}20$ — another $20$ minutes. Altogether $20 + 20 = 40$ minutes.
\end{solution}
\begin{example}[garden]
A garden is $7$ m long and $3$ m wide. How many metres of wire are needed to go round it?
\end{example}
\begin{solution}
$P = (7 + 3) \times 2 = 10 \times 2 = 20$ m.
\end{solution}
\begin{example}
A square has a side of $5$ cm. Find its perimeter.
\end{example}
\begin{solution}
$P = 5 \times 4 = 20$ cm. Interesting: the perimeter of this square is the same number as that of the rectangle with sides $7$ and $3$!
\end{solution}
\begin{example}[puzzle]
The perimeter of a square is $12$ cm. How many centimetres long is its side?
\end{example}
\begin{solution}
Four equal sides together make $12$ cm: $12 \div 4 = 3$ cm. Check: $3 \times 4 = 12$.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples. The first one is the cartoon problem. The hour stayed at nine, only the minutes changed: from zero to forty-five. Forty-five minus zero — forty-five minutes.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $9{:}00 \to 9{:}45$`, color: BLUE },
            { type: 'write', text: r`$45 - 0 = 45$ minutes`, color: GREEN },
            ...clock(9, 45),
          ],
        },
        {
          say: r`The second one is harder. Sardor left at twenty to eleven and came back at twenty past eleven. The hour changed! Let's split it into two parts: twenty minutes up to eleven o'clock, then another twenty minutes. Forty minutes altogether.`,
          board: [
            { type: 'write', text: r`2) $10{:}40 \to 11{:}20$`, color: BLUE },
            { type: 'write', text: r`$10{:}40 \to 11{:}00$: $20$ minutes` },
            { type: 'write', text: r`$11{:}00 \to 11{:}20$: $20$ minutes` },
            { type: 'write', text: r`$20 + 20 = 40$ minutes`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Football practice started at $4{:}10$ and finished at $4{:}40$. How many minutes did it last?`,
            choices: [r`$30$ minutes`, r`$40$ minutes`, r`$50$ minutes`, r`$10$ minutes`],
            answerIndex: 0,
            explanation: r`The hour did not change: $40 - 10 = 30$ minutes.`,
          },
        },
        {
          say: r`The third one is the garden from the start of the lesson. Seven metres long, three metres wide. Seven plus three is ten, ten times two is twenty — we need twenty metres of wire. We've answered the second question too!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) Garden: $a = 7$ m, $b = 3$ m`, color: BLUE },
            { type: 'write', text: r`$P = (7 + 3) \times 2$` },
            { type: 'write', text: r`$P = 10 \times 2 = 20$ m`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`A rectangle has sides $5$ cm and $3$ cm. What is its perimeter?`,
            choices: [r`$16$ cm`, r`$8$ cm`, r`$15$ cm`, r`$11$ cm`],
            answerIndex: 0,
            explanation: r`$P = (5 + 3) \times 2 = 8 \times 2 = 16$ cm. $8$ is the mistake of adding only two sides.`,
          },
        },
        {
          say: r`The fourth one: a square has a side of five centimetres. Five times four is twenty centimetres. Look, how interesting: the shapes are different, but the perimeter is the same number as the garden's — twenty!`,
          board: [
            { type: 'write', text: r`4) Square: $a = 5$ cm`, color: BLUE },
            { type: 'write', text: r`$P = 5 \times 4 = 20$ cm`, color: GREEN },
            {
              type: 'polygon',
              points: [
                [-3, -7],
                [3, -7],
                [3, -1],
                [-3, -1],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
          ],
        },
        {
          say: r`And a puzzle: the perimeter of a square is twelve centimetres. How long is its side? Four equal sides together make twelve, so we divide twelve by four — three centimetres. Let's check: three times four is twelve!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) Square: $P = 12$ cm, $a = \ ?$`, color: BLUE },
            { type: 'write', text: r`$a = 12 \div 4 = 3$ cm`, color: GREEN },
            { type: 'write', text: r`Check: $3 \times 4 = 12$ ✓` },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Thinking there are $100$ minutes in an hour is \emph{wrong}. $1$ hour $= 60$ minutes, so $2$ hours $= 60 + 60 = 120$ minutes.
\end{remark}
\begin{remark}[Mistake 2]
Adding only two sides of a rectangle: if the sides are $6$ cm and $2$ cm, $P = 6 + 2 = 8$ cm is \emph{wrong}. We count all four sides: $P = (6 + 2) \times 2 = 16$ cm.
\end{remark}
\begin{remark}[Mistake 3]
Reading the long hand on $4$ as "$4$ minutes" is \emph{wrong}. Each number is $5$ minutes: $5 \times 4 = 20$ minutes.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. Some children think there are a hundred minutes in an hour and write two hours as two hundred minutes. That's wrong! One hour is sixty minutes, two hours are one hundred and twenty minutes.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2$ hours $= 200$ minutes ✗`, color: RED },
            { type: 'write', text: r`$2$ hours $= 60 + 60 = 120$ minutes ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second mistake: adding only two sides of a rectangle — six plus two, eight. But the ant walks round all four sides! The right answer is sixteen centimetres.`,
          board: [
            { type: 'write', text: r`$P = 6 + 2 = 8$ cm ✗`, color: RED },
            { type: 'write', text: r`$P = (6 + 2) \times 2 = 16$ cm ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third mistake: the long hand is on four and a child says "four minutes". No! Each number is five minutes, so five times four is twenty minutes. Now you tell me: what if the long hand is on six?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Long hand on $4$: $4$ minutes ✗`, color: RED },
            { type: 'write', text: r`Long hand on $4$: $5 \times 4 = 20$ minutes ✓`, color: GREEN },
            ...clock(7, 20),
          ],
          check: {
            question: r`The long hand is on $6$. How many minutes have passed since the start of the hour?`,
            choices: [r`$30$ minutes`, r`$6$ minutes`, r`$60$ minutes`, r`$12$ minutes`],
            answerIndex: 0,
            explanation: r`Each number is $5$ minutes: $5 \times 6 = 30$ minutes, that is half an hour.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Short hand — hours, long hand — minutes; one number $= 5$ minutes.
\item $1$ hour $= 60$ minutes, $1$ day $= 24$ hours, $1$ week $= 7$ days.
\item Duration $=$ end time $-$ start time.
\item Perimeter is the sum of all the sides: for a rectangle $P = (a + b) \times 2$, for a square $P = a \times 4$.
\end{itemize}
\textbf{Next topic:} numbers to $1000$ — with bigger numbers we can work with longer lengths and times too.`,
      steps: [
        {
          say: r`Let's sum up. On a clock the short hand shows the hour, the long hand shows the minutes, and one hour is sixty minutes. To find a duration, we subtract the start time from the end time.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$1$ hour $= 60$ minutes; one number $= 5$ minutes` },
            { type: 'write', text: 'Duration = end − start', color: RED },
          ],
        },
        {
          say: r`And perimeter is the sum of all the sides of a shape. For a rectangle we add two neighbouring sides and multiply by two; for a square, we multiply the side by four. At home, try reading the time on the clock in your room. Well done!`,
          board: [
            { type: 'formula', latex: r`P = (a + b) \times 2` },
            { type: 'formula', latex: r`P_{\text{square}} = a \times 4` },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
