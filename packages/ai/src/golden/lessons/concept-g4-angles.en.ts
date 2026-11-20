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
/** the end of a ray from v in direction deg (counter-clockwise from the positive x axis) of length len */
const ray = (v: P, deg: number, len: number): P => [
  round(v[0] + len * Math.cos((deg * Math.PI) / 180)),
  round(v[1] + len * Math.sin((deg * Math.PI) / 180)),
];
/** an angle with vertex v between the rays at d1 and d2 degrees (sides of length len), with its arc marked */
const ang = (v: P, d1: number, d2: number, len = 5, color?: string): A[] => [
  { type: 'line', from: v, to: ray(v, d1, len), ...(color ? { color } : {}) },
  { type: 'line', from: v, to: ray(v, d2, len), ...(color ? { color } : {}) },
  { type: 'angle', vertex: v, a: ray(v, d1, len), b: ray(v, d2, len) },
];
/** a straight angle: a line through v with the vertex marked */
const straight = (v: P, len = 6): A[] => [
  { type: 'line', from: [v[0] - len, v[1]], to: [v[0] + len, v[1]] },
  { type: 'circle', center: v, r: 0.15 },
];
/** a clock face of radius 3 centred at (cx, cy) showing h o'clock (hour hand short, minute hand on 12) */
const clock = (h: number, cx = 0, cy = -2.5): A[] => {
  const c: P = [cx, cy];
  return [
    { type: 'circle', center: c, r: 3 },
    ...range(0, 12).map(
      (k): A => ({
        type: 'line',
        from: ray(c, 90 - 30 * k, 2.7),
        to: ray(c, 90 - 30 * k, 3),
        color: GRAY,
      }),
    ),
    { type: 'line', from: c, to: ray(c, 90, 2.5), color: RED },
    { type: 'line', from: c, to: ray(c, 90 - 30 * h, 1.8), color: BLUE },
    { type: 'angle', vertex: c, a: ray(c, 90 - 30 * h, 1.8), b: ray(c, 90, 2.5) },
  ];
};
/** a protractor: a half disc of radius 6 on the line y = cy with ticks every 30° */
const protractor = (cy = -4): A[] => [
  { type: 'polygon', points: range(0, 19).map((k) => ray([0, cy], 10 * k, 6)) },
  ...range(1, 6).map(
    (k): A => ({
      type: 'line',
      from: ray([0, cy], 30 * k, 5.3),
      to: ray([0, cy], 30 * k, 6),
      color: GRAY,
    }),
  ),
  { type: 'point', at: [5.4, cy + 0.2], label: '0' },
  { type: 'point', at: [-0.4, cy + 6.2], label: '90' },
  { type: 'point', at: [-6.6, cy + 0.2], label: '180' },
];

/** Grade 4. Concept lesson: kinds of angles and measuring angles — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s3',
  conceptId: 'g4-angles',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Kinds of Angles',
    objectives: [
      'Point to an angle, its vertex and its sides',
      'Know that angles are measured in degrees: a right angle is 90°, a straight angle is 180°',
      'Tell apart and draw acute, right, obtuse and straight angles',
      'Measure an angle with a protractor',
      'When one part of an angle is known, find the other part by subtracting',
    ],
    prerequisites: ['Rays and line segments', 'Rectangles and squares', 'Telling the time'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: what an angle is',
        goal: 'An angle, its vertex and sides; a right angle is the corner of an exercise book',
        keyPoints: ['Two rays from one point', 'A rectangle has 4 right angles'],
        exampleIdeas: ['How many right angles does a square have?'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'The hands of a clock',
        goal: 'Show that angles come in different sizes and that we need to name and measure them',
        keyPoints: ['The angle between the hands at 1, 3, 5 and 6 o’clock'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Comparing with a tester',
        goal: 'Discover how to sort angles into three kinds with a right-angle tester',
        keyPoints: [
          'Smaller than the tester — acute',
          'The same as the tester — right',
          'Bigger than the tester — obtuse',
        ],
        exampleIdeas: ['At 2 o’clock — acute'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Degrees and kinds of angles',
        goal: 'How we measure angles and the four kinds',
        keyPoints: [
          'Right — 90°',
          'Acute — less than 90°',
          'Obtuse — more than 90° and less than 180°',
          'Straight — 180°',
        ],
        exampleIdeas: ['120° — obtuse'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The protractor and parts of an angle',
        goal: 'Measure with a protractor; find a part when an angle is split by a ray',
        keyPoints: [
          'The centre on the vertex, 0 on one side',
          '90° − 35° = 55°',
          '180° − 130° = 50°',
        ],
        exampleIdeas: ['One part of a right angle is 35°'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: '4 o’clock → 9 o’clock → choosing the acute angle → part of a straight angle → 5 o’clock',
        keyPoints: ['4:00 — 120°', '9:00', '89°, 90°, 91°, 180°', '180° − 130°', '5:00'],
        exampleIdeas: ['obtuse', 'right', '89°', '50°, acute', '150°'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Judging an angle by the length of its sides, reading the wrong scale on a protractor, calling 180° obtuse',
        keyPoints: ['A long side doesn’t mean a big angle', '40° and 140°', '180° is straight'],
        exampleIdeas: ['Choose the correct statement'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: ['Acute < 90° = right < obtuse < 180° = straight'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Two rays coming out of one point make an \textbf{angle}. The point is the \textbf{vertex} of the angle, and the rays are its \textbf{sides}. The corner of a page in an exercise book is a \textbf{right angle}; all four angles of a rectangle and of a square are right angles.`,
      steps: [
        {
          say: r`Hello, my friend! First let's remember what an angle is. If two rays come out of one point, they make an angle. The point is the vertex of the angle, and the rays are its sides. When you open a pair of scissors, the blades make an angle too.`,
          board: [
            { type: 'write', text: 'An angle: a vertex and two sides', color: BLUE },
            ...ang([-3, -3], 0, 50, 6),
            { type: 'point', at: [-3.6, -4], label: 'vertex' },
            { type: 'point', at: [2.2, -2.8], label: 'side' },
            { type: 'point', at: [0.5, 2], label: 'side' },
          ],
        },
        {
          say: r`The most famous angle is the right angle. The corner of a page in your exercise book, the corner of a door, the corner of a room — they're all right angles. All four angles of a rectangle are right angles too.`,
          board: [
            { type: 'write', text: 'A right angle — the corner of an exercise book', color: GREEN },
            { type: 'underline', color: GREEN },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [4, -4],
                [4, 0],
                [-4, 0],
              ],
            },
            { type: 'angle', vertex: [-4, -4], a: [-2, -4], b: [-4, -2] },
            { type: 'angle', vertex: [4, -4], a: [4, -2], b: [2, -4] },
            { type: 'angle', vertex: [4, 0], a: [2, 0], b: [4, -2] },
            { type: 'angle', vertex: [-4, 0], a: [-4, -2], b: [-2, 0] },
          ],
        },
        {
          say: r`Come on, let's remember: how many right angles does a square have?`,
          board: [{ type: 'write', text: 'How many right angles does a square have?', color: RED }],
          check: {
            question: 'How many right angles does a square have?',
            choices: ['$4$', '$2$', '$1$', '$0$'],
            answerIndex: 0,
            explanation: r`A square is a special kind of rectangle: all four of its angles are right angles.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`The hands of a clock make different angles: at $1$ o'clock — a “narrow” angle, at $3$ o'clock — a right angle, at $5$ o'clock — a “wide” angle, and at $6$ o'clock the hands lie on one straight line. Let's learn to \textbf{name} and \textbf{measure} angles.`,
      steps: [
        {
          say: r`Look at a clock. At one o'clock, the angle between the hands is narrow. At three o'clock it's just like the corner of an exercise book — a right angle. At five o'clock it's wide. And at six o'clock the hands turn into one straight line! Angles come in different sizes.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1, 3, 5 o’clock — different angles', color: BLUE },
            ...clock(1, -4.5, -3),
            ...clock(5, 3, -3),
          ],
        },
        {
          say: r`How do we name them? How big is each one? Angles have their own names and their own unit of measurement. Today we're going to learn them.`,
          board: [
            { type: 'write', text: 'Naming and measuring angles', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`We fold a piece of paper twice to make a \textbf{right-angle tester}. We put the tester on an angle (vertex on vertex, one side along one side):
\begin{itemize}
\item the angle is smaller than the tester — an \textbf{acute angle};
\item the angle is the same as the tester — a \textbf{right angle};
\item the angle is bigger than the tester — an \textbf{obtuse angle}.
\end{itemize}`,
      steps: [
        {
          say: r`Let's do an experiment. If we fold a piece of paper twice, we get a right-angle tester. Now let's put it on some angles. The first angle fits inside the tester — it's smaller than the tester. An angle like this is called an acute angle — sharp, like a sharp knife.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Smaller than the tester — acute', color: GREEN },
            ...ang([-7, -3], 0, 90, 3.5, GRAY),
            ...ang([-7, -3], 0, 40, 4.5, GREEN),
            ...ang([3, -3], 0, 90, 3.5, GRAY),
            ...ang([3, -3], 0, 130, 4.5, RED),
          ],
        },
        {
          say: r`The second angle sticks out past the tester — it's bigger than the tester. An angle like this is called an obtuse angle. If an angle matches the tester exactly, it's a right angle. So there are three kinds of angles: acute, right and obtuse.`,
          board: [
            { type: 'write', text: 'Bigger than the tester — obtuse', color: RED },
            { type: 'write', text: 'The same as the tester — right', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Now you. At two o'clock, what kind of angle is there between the hands of the clock? Compare it with the right angle at three o'clock.`,
          board: [
            { type: 'write', text: 'At 2 o’clock — what kind of angle?', color: RED },
            ...clock(2),
          ],
          check: {
            question: 'At 2 o’clock, the angle between the hands is:',
            choices: ['acute', 'right', 'obtuse', 'straight'],
            answerIndex: 0,
            explanation: r`At $3$ o'clock the angle is a right angle; at $2$ o'clock it is smaller — acute. An obtuse angle appears at $4$ and $5$ o'clock, and a straight angle at $6$ o'clock.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Angles are measured in \textbf{degrees}: $1^\circ$ (one degree). A right angle is $90^\circ$, and a \textbf{straight} angle (its sides lie on one straight line) is $180^\circ$.
\begin{itemize}
\item An \textbf{acute angle} is less than $90^\circ$;
\item a \textbf{right angle} is $90^\circ$;
\item an \textbf{obtuse angle} is more than $90^\circ$ but less than $180^\circ$;
\item a \textbf{straight angle} is $180^\circ$.
\end{itemize}
\end{definition}
A straight angle is made of two right angles: $90^\circ + 90^\circ = 180^\circ$.`,
      steps: [
        {
          say: r`Now an exact measurement. Angles are measured in degrees. We write a degree with a tiny circle. A right angle is ninety degrees. If the hands lie on one straight line, the angle is called a straight angle — it's one hundred and eighty degrees, that is, two right angles.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`A right angle $= 90^\circ$`, color: BLUE },
            {
              type: 'write',
              text: r`A straight angle $= 180^\circ = 90^\circ + 90^\circ$`,
              color: BLUE,
            },
            ...straight([0, -3]),
            { type: 'line', from: [0, -3], to: [0, 1], color: GRAY },
          ],
        },
        {
          say: r`Now the four kinds. An acute angle is less than ninety degrees. A right angle is exactly ninety degrees. An obtuse angle is more than ninety but less than one hundred and eighty. A straight angle is one hundred and eighty degrees.`,
          board: [
            { type: 'write', text: r`Acute: $< 90^\circ$`, color: GREEN },
            { type: 'write', text: r`Right: $= 90^\circ$`, color: BLUE },
            {
              type: 'write',
              text: r`Obtuse: more than $90^\circ$, less than $180^\circ$`,
              color: RED,
            },
            { type: 'write', text: r`Straight: $= 180^\circ$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's see them in one picture. Four rays come out of one vertex: thirty degrees — acute, ninety — right, one hundred and fifty — obtuse, and one hundred and eighty — straight. As the angle gets bigger, its name changes.`,
          board: [
            ...straight([0, -4], 7),
            { type: 'line', from: [0, -4], to: ray([0, -4], 30, 6), color: GREEN },
            { type: 'line', from: [0, -4], to: ray([0, -4], 90, 6), color: BLUE },
            { type: 'line', from: [0, -4], to: ray([0, -4], 150, 6), color: RED },
            { type: 'point', at: ray([0, -4], 30, 6.4), label: '30°' },
            { type: 'point', at: ray([0, -4], 90, 6.4), label: '90°' },
            { type: 'point', at: ray([0, -4], 150, 6.8), label: '150°' },
          ],
        },
        {
          say: r`Let's check. What kind of angle is an angle of one hundred and twenty degrees?`,
          board: [{ type: 'write', text: r`$120^\circ$ — what kind of angle?`, color: RED }],
          check: {
            question: r`An angle of $120^\circ$ is:`,
            choices: ['obtuse', 'acute', 'right', 'straight'],
            answerIndex: 0,
            explanation: r`$90^\circ < 120^\circ < 180^\circ$ — an obtuse angle. An acute angle is less than $90^\circ$, a right angle is $90^\circ$, and a straight angle is $180^\circ$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Measuring with a protractor.}
\begin{enumerate}
\item Put the centre of the protractor on the vertex of the angle.
\item Line up the zero line along one side of the angle.
\item Read the mark where the other side crosses the scale — \emph{on the scale that starts from zero}.
\end{enumerate}
\textbf{Parts of an angle.} If a ray is drawn inside a right angle and one part is $35^\circ$, the other is $90^\circ - 35^\circ = 55^\circ$. If a ray splits a straight angle in two: $180^\circ - 130^\circ = 50^\circ$.`,
      steps: [
        {
          say: r`Let's measure an angle with a protractor. There are three steps. We put the centre of the protractor on the vertex of the angle. We line up the zero line along one side. The number the other side points to is the size of the angle. Just make sure you count on the scale that starts from zero!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: '1) the centre on the vertex 2) 0 on a side 3) read it',
              color: BLUE,
            },
            ...protractor(-4),
            { type: 'line', from: [0, -4], to: ray([0, -4], 60, 7), color: RED },
            { type: 'point', at: ray([0, -4], 60, 7.3), label: '60°' },
          ],
        },
        {
          say: r`Now parts of an angle. We drew a ray inside a right angle. If one part is thirty-five degrees, the other is ninety minus thirty-five — fifty-five degrees. It's the same with a straight angle: if one part is one hundred and thirty, the other is one hundred and eighty minus one hundred and thirty — fifty degrees.`,
          board: [
            { type: 'write', text: r`$90^\circ - 35^\circ = 55^\circ$`, color: GREEN },
            { type: 'write', text: r`$180^\circ - 130^\circ = 50^\circ$`, color: GREEN },
            { type: 'box', color: GREEN },
            ...ang([-7, -4], 0, 90, 4),
            { type: 'line', from: [-7, -4], to: ray([-7, -4], 35, 4.5), color: RED },
            ...straight([3.5, -4], 4),
            { type: 'line', from: [3.5, -4], to: ray([3.5, -4], 50, 4), color: RED },
          ],
        },
        {
          say: r`Now you. A ray was drawn inside a right angle. One of the angles it makes is thirty-five degrees. How many degrees is the other one?`,
          board: [{ type: 'write', text: r`Inside $90^\circ$: $35^\circ$ and $\ ?$`, color: RED }],
          check: {
            question: 'The other angle is:',
            choices: [r`$55^\circ$`, r`$145^\circ$`, r`$65^\circ$`, r`$35^\circ$`],
            answerIndex: 0,
            explanation: r`$90^\circ - 35^\circ = 55^\circ$; check: $35^\circ + 55^\circ = 90^\circ$ ✓. ($145^\circ = 180^\circ - 35^\circ$ — mixed up with a straight angle; $65^\circ$ — a mistake in the subtraction.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`A clock face is split into $12$ equal parts; at $3$ o'clock the angle is $90^\circ$, so each part is $90^\circ \div 3 = 30^\circ$.
\begin{example}
Find the angle between the hands at $4$ o'clock.
\end{example}
\begin{solution}
$4 \times 30^\circ = 120^\circ$ — an obtuse angle.
\end{solution}
\begin{example}
What kind of angle do the hands make at $9$ o'clock?
\end{example}
\begin{solution}
$3$ parts: $90^\circ$ — a right angle.
\end{solution}
\begin{example}
Which of $89^\circ$, $90^\circ$, $91^\circ$, $180^\circ$ is acute?
\end{example}
\begin{solution}
Only $89^\circ < 90^\circ$.
\end{solution}
\begin{example}
A straight angle was split in two by a ray; one part is $130^\circ$. Find the other part and say what kind of angle it is.
\end{example}
\begin{solution}
$180^\circ - 130^\circ = 50^\circ$ — acute.
\end{solution}
\begin{example}
Find the angle between the hands at $5$ o'clock.
\end{example}
\begin{solution}
$5 \times 30^\circ = 150^\circ$ — obtuse.
\end{solution}`,
      steps: [
        {
          say: r`Let's do some examples. A clock face has twelve equal parts. At three o'clock the angle is ninety degrees, so one part is ninety divided by three — thirty degrees. At four o'clock there are four parts between the hands: four times thirty is one hundred and twenty degrees. That's an obtuse angle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`One part: $90^\circ \div 3 = 30^\circ$`, color: BLUE },
            {
              type: 'write',
              text: r`1) 4 o'clock: $4 \times 30^\circ = 120^\circ$ — obtuse`,
              color: GREEN,
            },
            ...clock(4, 0, -3.5),
          ],
        },
        {
          say: r`The second one: what kind of angle do the hands make at nine o'clock? Count how many parts there are from nine to twelve.`,
          board: [
            { type: 'write', text: '2) 9 o’clock — what kind of angle?', color: BLUE },
            ...clock(9),
          ],
          check: {
            question: 'At 9 o’clock, the angle between the hands is:',
            choices: ['right', 'acute', 'obtuse', 'straight'],
            answerIndex: 0,
            explanation: r`From $9$ to $12$ there are $3$ parts: $3 \times 30^\circ = 90^\circ$ — a right angle.`,
          },
        },
        {
          say: r`The third one: here are angles of eighty-nine, ninety, ninety-one and one hundred and eighty degrees. Which one is acute?`,
          board: [
            {
              type: 'write',
              text: r`3) $89^\circ$, $90^\circ$, $91^\circ$, $180^\circ$ — acute?`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Which angle is acute?',
            choices: [r`$89^\circ$`, r`$90^\circ$`, r`$91^\circ$`, r`$180^\circ$`],
            answerIndex: 0,
            explanation: r`Acute means less than $90^\circ$: only $89^\circ$. $90^\circ$ is right, $91^\circ$ is obtuse (even one degree matters!), and $180^\circ$ is straight.`,
          },
        },
        {
          say: r`The fourth one: a straight angle was split into two angles by a ray. One of them is one hundred and thirty degrees. How many degrees is the other one, and what kind of angle is it?`,
          board: [
            { type: 'write', text: r`4) $180^\circ$: $\ 130^\circ$ and $\ ?$`, color: BLUE },
            ...straight([0, -3], 6),
            { type: 'line', from: [0, -3], to: ray([0, -3], 50, 5), color: RED },
            { type: 'point', at: [-3, -2.4], label: '130°' },
            { type: 'point', at: [2.2, -2.4], label: '?' },
          ],
          check: {
            question: 'The other angle is:',
            choices: [
              r`$50^\circ$, acute`,
              r`$50^\circ$, obtuse`,
              r`$130^\circ$, obtuse`,
              r`$310^\circ$, straight`,
            ],
            answerIndex: 0,
            explanation: r`$180^\circ - 130^\circ = 50^\circ$; $\ 50^\circ < 90^\circ$ — acute. ($310^\circ = 180^\circ + 130^\circ$ — the angles were added; the second angle is not equal to the first one.)`,
          },
        },
        {
          say: r`The fifth one: how many degrees is the angle between the hands at five o'clock? Remember that one part is thirty degrees.`,
          board: [
            { type: 'write', text: '5) 5 o’clock — how many degrees?', color: BLUE },
            ...clock(5),
          ],
          check: {
            question: 'At 5 o’clock, the angle between the hands is:',
            choices: [r`$150^\circ$`, r`$50^\circ$`, r`$5^\circ$`, r`$120^\circ$`],
            answerIndex: 0,
            explanation: r`$5 \times 30^\circ = 150^\circ$ — an obtuse angle. ($50^\circ$ — as if one part were $10^\circ$; $5^\circ$ — that's the number on the clock; $120^\circ$ is the angle at $4$ o'clock.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Judging an angle by the length of its sides. The size of an angle doesn't depend on how long its sides are — only on how wide the sides are “opened”.
\end{remark}
\begin{remark}[Mistake 2]
Reading the wrong scale on a protractor: reading a $40^\circ$ angle as $140^\circ$. First look and decide: is the angle acute or obtuse?
\end{remark}
\begin{remark}[Mistake 3]
Calling $180^\circ$ an obtuse angle. An obtuse angle is \emph{less} than $180^\circ$; $180^\circ$ is a straight angle.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first is thinking that an angle with long sides is big. Look: the angle on the left has short sides, but it's obtuse. The angle on the right has long sides, but it's acute. An angle depends not on how long its sides are, but on how wide it's opened.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Long sides ≠ a big angle', color: RED },
            { type: 'underline', color: RED },
            ...ang([-5, -3], 0, 120, 2),
            ...ang([0, -4], 0, 30, 7),
          ],
        },
        {
          say: r`The second mistake is reading the wrong scale on a protractor: people read a forty-degree angle as one hundred and forty. First just look and decide: is the angle acute or obtuse? The third mistake is calling one hundred and eighty degrees obtuse. It's a straight angle!`,
          board: [
            {
              type: 'write',
              text: r`An acute angle $\ne 140^\circ$ — check the scale`,
              color: RED,
            },
            { type: 'write', text: r`$180^\circ$ — straight, not obtuse`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`You be the judge. Only one of these four statements is correct. Which one? Remember the definitions.`,
          board: [{ type: 'write', text: 'Which statement is correct?', color: RED }],
          check: {
            question: 'Which statement is correct?',
            choices: [
              r`$100^\circ$ is an acute angle`,
              r`$180^\circ$ is an obtuse angle`,
              r`$95^\circ$ is an acute angle`,
              r`$90^\circ$ is a right angle`,
            ],
            answerIndex: 3,
            explanation: r`$90^\circ$ is a right angle ✓. $100^\circ$ and $95^\circ$ are more than $90^\circ$, so they are obtuse; $180^\circ$ is a straight angle.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Angles are measured in degrees; a right angle is $90^\circ$, a straight angle is $180^\circ$.
\item Acute $< 90^\circ$; $\ 90^\circ <$ obtuse $< 180^\circ$.
\item A protractor: the centre on the vertex, zero on one side, read on the scale that starts from zero.
\item Parts of an angle: $90^\circ - 35^\circ = 55^\circ$, $\ 180^\circ - 130^\circ = 50^\circ$.
\end{itemize}
\textbf{Coming next:} kinds of triangles — by their angles.`,
      steps: [
        {
          say: r`Let's sum up. Angles are measured in degrees. A right angle is ninety degrees, and a straight angle is one hundred and eighty. Smaller than ninety is acute, and between ninety and one hundred and eighty is obtuse. On a protractor, we read the scale that starts from zero.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'write',
              text: r`Acute $< 90^\circ$ = right $<$ obtuse $< 180^\circ$ = straight`,
              color: RED,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Protractor: the centre, 0, read' },
            { type: 'write', text: r`$90^\circ - 35^\circ = 55^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`At home, find angles around you: the corner of a book, an open door, a pair of scissors. Name each one as acute, right or obtuse. In the next lesson we'll sort triangles by their angles. Well done, you worked brilliantly!`,
          board: [{ type: 'write', text: 'Next: kinds of triangles', color: GRAY }],
        },
      ],
    },
  ],
};
