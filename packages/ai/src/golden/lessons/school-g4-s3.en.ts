import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 4. Angles and shapes: types of angles, degrees, angles of a triangle — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s3',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Angles and shapes',
    objectives: [
      'Point out the vertex and the arms of an angle',
      'Compare an angle with a right angle and decide whether it is acute, right, obtuse or straight',
      'Find the unknown part when a right or straight angle is split into two parts',
      'Find the third angle of a triangle when two angles are given',
      'Recognise angles in everyday objects such as clock hands, doors and scissors',
    ],
    prerequisites: [
      'Point, straight line and ray',
      'Triangle, square, rectangle',
      'Adding and subtracting two-digit numbers',
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: shapes and rays',
        goal: 'Refresh the vertices of shapes and the idea of a ray',
        keyPoints: [
          'A triangle has 3 vertices, a square has 4',
          'A ray starts at a point and goes on forever in one direction',
        ],
        exampleIdeas: ['Drawing a triangle and a square', 'A ray starting from one point'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Which one is open wider?',
        goal: 'Show with a real-life example why we need to compare angles',
        keyPoints: [
          'A door opened a little and a door opened wide',
          'The opening between clock hands',
        ],
        exampleIdeas: ["1 o'clock and 5 o'clock"],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Measuring with the corner of a notebook',
        goal: 'Students discover for themselves how to compare angles with a right angle',
        keyPoints: [
          'The corner of a notebook page is a right angle',
          'Angles smaller than it, equal to it and bigger than it',
        ],
        exampleIdeas: ['Comparing three angles with the corner of a notebook'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Angles and their types',
        goal: 'State precisely what an angle, a degree and the four types of angle are',
        keyPoints: [
          'An angle is two rays starting from one point',
          'A right angle is 90°, a straight angle is 180°',
          'Acute: less than 90°; obtuse: more than 90° but less than 180°',
        ],
        exampleIdeas: ['35° — acute', '120° — obtuse'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Finding parts of an angle',
        goal: 'Subtract the known part from the whole angle; the angle sum of a triangle',
        keyPoints: [
          'A right angle split in two: 90 − part',
          'A straight angle split in two: 180 − part',
          'The angles of a triangle add up to 180°',
        ],
        exampleIdeas: ['90 − 30 = 60', '180 − 50 − 60 = 70'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'A staircase: name the type → part → straight angle → triangle → clock',
        keyPoints: [
          'Naming the type of an angle',
          'A part of a right angle',
          'A part of a straight angle and its type',
          'The third angle of a triangle',
          'The angle between clock hands',
        ],
        exampleIdeas: [
          '150° — obtuse',
          '90 − 25 = 65',
          '180 − 125 = 55',
          '180 − 40 − 90 = 50',
          "3 o'clock → 90°",
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Calling a 90° angle acute',
          'Thinking an angle with longer arms is bigger',
          'Subtracting from 90 for a straight angle',
        ],
        exampleIdeas: ['90° is right, not acute', '180 − 40 = 140, not 50'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the main ideas together',
        keyPoints: [
          'An angle is made of two rays starting from one point, and it is measured in degrees.',
          'A right angle is 90°, a straight angle is 180°; an angle less than 90° is acute, and one more than 90° but less than 180° is obtuse.',
          'We find the unknown part of an angle by subtracting from the whole angle, and the angles of a triangle always add up to 180°.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Things around us look like shapes: a window is a rectangle, a roof is a triangle, a floor tile is a square.
\begin{remark}
A triangle has $3$ vertices and $3$ sides. A square has $4$ vertices and $4$ equal sides.
\end{remark}
\begin{definition}
A part of a straight line that starts at a point and goes on forever in one direction is called a \textbf{ray}. The point where the ray starts is its \textbf{endpoint}.
\end{definition}
At every vertex of a shape, two sides meet. Where they meet, an \emph{angle} is formed — and angles are exactly what we are studying today.`,
      steps: [
        {
          say: r`Hello! Today we are going to learn about something really interesting — angles. First let's remember: I'll draw a triangle and a square on the board. Look, at each vertex two sides meet.`,
          board: [
            { type: 'write', text: "Let's remember shapes", color: BLUE },
            {
              type: 'polygon',
              points: [
                [-7, -4],
                [-1, -4],
                [-4, 2],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [1, -4],
                [6, -4],
                [6, 1],
                [1, 1],
              ],
              labels: ['K', 'L', 'M', 'N'],
            },
          ],
        },
        {
          say: r`Now let's remember the ray. A ray starts at a point and goes on forever in one direction, just like light from a torch. I'll draw a ray from point O; the arrow shows that it keeps going.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ray: it has a start but no end', color: BLUE },
            { type: 'point', at: [-5, 0], label: 'O' },
            { type: 'line', from: [-5, 0], to: [6, 0] },
            { type: 'line', from: [6, 0], to: [5, 0.6] },
            { type: 'line', from: [6, 0], to: [5, -0.6] },
          ],
        },
        {
          say: r`Let's check. How many vertices does a triangle have? An angle hides at every vertex, so counting the vertices is the same as counting the angles.`,
          board: [{ type: 'write', text: 'How many vertices does a triangle have?', color: RED }],
          check: {
            question: 'How many angles does a triangle have?',
            choices: ['$3$', '$4$', '$2$'],
            answerIndex: 0,
            explanation: r`A triangle has $3$ vertices, with one angle at each vertex — $3$ angles in total.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[the door]
Two doors are open: the first is open just a little, the second is wide open. In both cases there is an angle between the door and the wall. Which angle is bigger?
\end{example}
\begin{example}[the clock]
Compare the opening between the clock hands at $1$ o'clock and at $5$ o'clock.
\end{example}
Sometimes you can tell just by looking, but to compare angles precisely we need to \textbf{measure} them.`,
      steps: [
        {
          say: r`Now a real-life question. If you open the classroom door just a little, a narrow angle forms between the door and the wall. If you open it wide, you get a wide angle. Look, I've drawn both on the board.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'How far is the door open?', color: BLUE },
            { type: 'line', from: [-7, -3], to: [-2, -3] },
            { type: 'line', from: [-7, -3], to: [-3, -0.5], color: RED },
            { type: 'angle', vertex: [-7, -3], a: [-2, -3], b: [-3, -0.5] },
            { type: 'line', from: [1, -3], to: [6, -3] },
            { type: 'line', from: [1, -3], to: [0, 2], color: RED },
            { type: 'angle', vertex: [1, -3], a: [6, -3], b: [0, 2] },
          ],
        },
        {
          say: r`It's the same with a clock: at one o'clock the hands are close together, and at five o'clock they are wide apart. But just saying "wider" isn't enough — how much wider? Today we'll learn to say it exactly.`,
          board: [
            { type: 'write', text: 'How do we measure the opening?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Take the corner of a notebook page. This angle is called a \textbf{right angle}. We will use it as a measuring tool: place the corner of the notebook on the vertex and along one arm of the angle.
\begin{itemize}
\item If the second arm stays inside the notebook, the angle is \textbf{smaller} than a right angle.
\item If the second arm lies exactly along the edge of the notebook, the angle is \textbf{equal} to a right angle.
\item If the second arm goes outside the notebook, the angle is \textbf{bigger} than a right angle.
\end{itemize}`,
      steps: [
        {
          say: r`Let's find a measuring tool. Look at the corner of your notebook — it's perfectly "square", just like the corner of a square. We call it a right angle, and we compare other angles with it.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Notebook corner = right angle', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-3, -4],
                [4, -4],
                [4, 3],
                [-3, 3],
              ],
            },
            { type: 'line', from: [-3, -3], to: [-2, -3], color: RED },
            { type: 'line', from: [-2, -3], to: [-2, -4], color: RED },
          ],
        },
        {
          say: r`Now I'll draw three angles, each with one arm along the bottom. The first is narrower than the notebook corner, the second is exactly equal, and the third is open wider. Look, its second arm goes outside the notebook.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-8, -3], to: [-4, -3] },
            { type: 'line', from: [-8, -3], to: [-5, 0] },
            { type: 'angle', vertex: [-8, -3], a: [-4, -3], b: [-5, 0] },
            { type: 'line', from: [-2, -3], to: [2, -3] },
            { type: 'line', from: [-2, -3], to: [-2, 1] },
            { type: 'angle', vertex: [-2, -3], a: [2, -3], b: [-2, 1] },
            { type: 'line', from: [4, -3], to: [8, -3] },
            { type: 'line', from: [4, -3], to: [2, 0.5] },
            { type: 'angle', vertex: [4, -3], a: [8, -3], b: [2, 0.5] },
            { type: 'write', text: 'smaller · equal · bigger' },
          ],
        },
        {
          say: r`What do you think: when scissors are opened just a little, is the angle between the blades smaller or bigger than the notebook corner? Imagine it and choose your answer.`,
          board: [{ type: 'write', text: 'Scissors opened a little...', color: RED }],
          check: {
            question:
              'A pair of scissors is opened a little. How does the angle between the blades compare with the notebook corner?',
            choices: ['Smaller', 'Equal', 'Bigger'],
            answerIndex: 0,
            explanation:
              'The blades are close together, so the second blade stays inside the notebook corner — the angle is smaller than a right angle.',
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
A figure made of two rays starting from one point is called an \textbf{angle}. The common starting point of the rays is the \textbf{vertex} of the angle, and the rays themselves are the \textbf{arms} of the angle.
\end{definition}
Angles are measured in \textbf{degrees}, written with the symbol $^\circ$. A right angle is $90^\circ$.
\begin{rule}[types of angles]
\begin{itemize}
\item An \textbf{acute angle} is less than $90^\circ$ (for example, $35^\circ$).
\item A \textbf{right angle} is exactly $90^\circ$.
\item An \textbf{obtuse angle} is more than $90^\circ$ but less than $180^\circ$ (for example, $120^\circ$).
\item A \textbf{straight angle} is $180^\circ$; its arms form one straight line.
\end{itemize}
\end{rule}
\begin{remark}
A straight angle is made of two right angles: $90^\circ + 90^\circ = 180^\circ$.
\end{remark}`,
      steps: [
        {
          say: r`Now the exact definition. Two rays starting from one point form an angle. The point where the rays start is the vertex of the angle, and the rays themselves are its arms. I'll draw an angle with vertex O on the board.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Angle = vertex + two arms', color: BLUE },
            { type: 'line', from: [-5, -3], to: [5, -3] },
            { type: 'line', from: [-5, -3], to: [2, 3] },
            { type: 'angle', vertex: [-5, -3], a: [5, -3], b: [2, 3] },
            { type: 'point', at: [-5, -3], label: 'O' },
            { type: 'point', at: [5, -3], label: 'A' },
            { type: 'point', at: [2, 3], label: 'B' },
          ],
        },
        {
          say: r`Angles are measured in degrees and written with a tiny circle. A right angle is ninety degrees. A straight angle is one hundred and eighty degrees: its two arms make one straight line, like a book opened flat.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Right angle $= 90^\circ$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`Straight angle $= 180^\circ$`, color: RED },
            { type: 'box', color: RED },
            { type: 'line', from: [-6, -2], to: [6, -2] },
            { type: 'angle', vertex: [0, -2], a: [6, -2], b: [-6, -2] },
            { type: 'point', at: [0, -2], label: 'O' },
          ],
        },
        {
          say: r`Now the other two types. An angle less than ninety degrees is acute, for example thirty-five degrees. An angle more than ninety but less than one hundred and eighty is obtuse, for example one hundred and twenty degrees.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-8, -3], to: [-2, -3] },
            { type: 'line', from: [-8, -3], to: [-3.1, 0.44] },
            { type: 'angle', vertex: [-8, -3], a: [-2, -3], b: [-3.1, 0.44] },
            { type: 'write', text: r`Acute: $35^\circ < 90^\circ$`, color: BLUE },
            { type: 'line', from: [3, -3], to: [8, -3] },
            { type: 'line', from: [3, -3], to: [0.5, 1.33] },
            { type: 'angle', vertex: [3, -3], a: [8, -3], b: [0.5, 1.33] },
            { type: 'write', text: r`Obtuse: $90^\circ < 120^\circ < 180^\circ$`, color: BLUE },
          ],
        },
        {
          say: r`Let's check. What type is an angle of one hundred and forty degrees? Compare it with ninety and one hundred and eighty.`,
          board: [{ type: 'write', text: r`$140^\circ$ — which type?`, color: RED }],
          check: {
            question: r`What type of angle is $140^\circ$?`,
            choices: ['Obtuse', 'Acute', 'Right', 'Straight'],
            answerIndex: 0,
            explanation: r`$140^\circ$ is more than $90^\circ$ but less than $180^\circ$ — so the angle is obtuse.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`If we draw a ray inside an angle, it splits the angle into two parts, and \textbf{the parts add up to the whole angle}.
\begin{rule}
\begin{enumerate}
\item Decide how many degrees the whole angle is: $90^\circ$ for a right angle, $180^\circ$ for a straight angle.
\item Subtract the known part from the whole.
\item Check your answer: the two parts added together must give the whole angle.
\end{enumerate}
\end{rule}
\begin{example}
One part of a right angle is $30^\circ$. The other part: $90^\circ - 30^\circ = 60^\circ$. Check: $30^\circ + 60^\circ = 90^\circ$.
\end{example}
\begin{property}
In any triangle, the three angles add up to $180^\circ$.
\end{property}
For example, if two angles are $50^\circ$ and $60^\circ$, the third is $180^\circ - 50^\circ - 60^\circ = 70^\circ$.`,
      steps: [
        {
          say: r`Now let's split an angle. I draw a ray inside a right angle — it is split into two parts. One part is thirty degrees. What about the other? We subtract thirty from the whole ninety degrees — sixty degrees.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-4, -4], to: [4, -4] },
            { type: 'line', from: [-4, -4], to: [-4, 4] },
            { type: 'line', from: [-4, -4], to: [2.06, -0.5], color: RED },
            { type: 'angle', vertex: [-4, -4], a: [4, -4], b: [2.06, -0.5] },
            { type: 'write', text: r`Whole: $90^\circ$, part: $30^\circ$`, color: BLUE },
            { type: 'write', text: r`$90^\circ - 30^\circ = 60^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`The rule is simple: subtract the known part from the whole angle. For a right angle, subtract from ninety; for a straight angle, from one hundred and eighty. At the end, add to check: thirty plus sixty is ninety — correct!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Rule', color: BLUE },
            { type: 'write', text: r`Right: $90^\circ - $ part` },
            { type: 'write', text: r`Straight: $180^\circ - $ part` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Check: $30^\circ + 60^\circ = 90^\circ$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Here's another secret: if you add up the three angles of any triangle, you always get one hundred and eighty degrees. So if two angles are known, we find the third by subtracting from one hundred and eighty. If they are fifty and sixty, the third is seventy.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Triangle: $\angle A + \angle B + \angle C = 180^\circ$`,
              color: RED,
            },
            { type: 'underline', color: RED },
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [5, -4],
                [-1, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'write', text: r`$180^\circ - 50^\circ - 60^\circ = 70^\circ$`, color: GREEN },
          ],
          check: {
            question: r`A straight angle is split into two parts. One part is $100^\circ$. How many degrees is the other part?`,
            choices: [r`$80^\circ$`, r`$10^\circ$`, r`$100^\circ$`, r`$280^\circ$`],
            answerIndex: 0,
            explanation: r`A straight angle is $180^\circ$: $180^\circ - 100^\circ = 80^\circ$. Check: $100^\circ + 80^\circ = 180^\circ$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
What type of angle is $150^\circ$?
\end{example}
\begin{solution}
$90^\circ < 150^\circ < 180^\circ$, so the angle is \textbf{obtuse}.
\end{solution}
\begin{example}
A right angle is split into two parts. One part is $25^\circ$. Find the other part.
\end{example}
\begin{solution}
$90^\circ - 25^\circ = 65^\circ$.
\end{solution}
\begin{example}
A straight angle is split into two parts. One part is $125^\circ$. Find the other part and name its type.
\end{example}
\begin{solution}
$180^\circ - 125^\circ = 55^\circ$. $55^\circ < 90^\circ$, so it is an acute angle.
\end{solution}
\begin{example}
One angle of a right-angled triangle is $40^\circ$. Find the other angles.
\end{example}
\begin{solution}
One angle is a right angle: $90^\circ$. The third: $180^\circ - 90^\circ - 40^\circ = 50^\circ$.
\end{solution}
\begin{example}[the clock]
What is the angle between the clock hands at $3$ o'clock and at $6$ o'clock?
\end{example}
\begin{solution}
At $3$ o'clock the hands form a right angle: $90^\circ$. At $6$ o'clock they lie on one straight line: a straight angle, $180^\circ$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples — from easy to harder. First: what type of angle is one hundred and fifty degrees? It is more than ninety and less than one hundred and eighty. So it is an obtuse angle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $150^\circ$ — which type?`, color: BLUE },
            { type: 'write', text: r`$90^\circ < 150^\circ < 180^\circ$` },
            { type: 'write', text: 'Obtuse angle', color: GREEN },
          ],
        },
        {
          say: r`Second: a right angle is split, and one part is twenty-five degrees. The whole is ninety. Subtract twenty-five from ninety: sixty-five degrees.`,
          board: [
            { type: 'write', text: r`2) Right angle, part $25^\circ$`, color: BLUE },
            { type: 'write', text: r`$90^\circ - 25^\circ = 65^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Third: one part of a straight angle is one hundred and twenty-five degrees. Find the other part yourself. Then tell me what type of angle it is, too!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-6, -3], to: [6, -3] },
            { type: 'line', from: [0, -3], to: [-2.87, 1.1], color: RED },
            { type: 'angle', vertex: [0, -3], a: [6, -3], b: [-2.87, 1.1] },
            { type: 'write', text: r`3) Straight angle, part $125^\circ$`, color: BLUE },
          ],
          check: {
            question: r`One part of a straight angle is $125^\circ$. What is the other part, and what type of angle is it?`,
            choices: [
              r`$55^\circ$, acute`,
              r`$55^\circ$, obtuse`,
              r`$35^\circ$, acute`,
              r`$65^\circ$, acute`,
            ],
            answerIndex: 0,
            explanation: r`$180^\circ - 125^\circ = 55^\circ$. $55^\circ$ is less than ninety — an acute angle.`,
          },
        },
        {
          say: r`The fourth is harder: one angle of a right-angled triangle is forty degrees. One angle is a right angle, that is, ninety degrees. Subtract ninety and forty from one hundred and eighty — fifty degrees.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [4, -4],
                [-5, 3],
              ],
              labels: ['C', 'A', 'B'],
            },
            { type: 'angle', vertex: [-5, -4], a: [4, -4], b: [-5, 3] },
            {
              type: 'write',
              text: r`4) $\angle C = 90^\circ$, $\angle A = 40^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\angle B = 180^\circ - 90^\circ - 40^\circ$` },
            { type: 'write', text: r`$\angle B = 50^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`And the last one — the clock. At three o'clock one hand points to twelve and the other to three: that's a right angle. At six o'clock the hands lie on one straight line — a straight angle. And what about nine o'clock? Have a think!`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 4 },
            { type: 'line', from: [0, 0], to: [0, 3.5] },
            { type: 'line', from: [0, 0], to: [2.5, 0], color: RED },
            { type: 'angle', vertex: [0, 0], a: [2.5, 0], b: [0, 3.5] },
            {
              type: 'write',
              text: r`5) 3 o'clock: $90^\circ$, 6 o'clock: $180^\circ$`,
              color: GREEN,
            },
          ],
          check: {
            question: "What is the angle between the clock hands at 9 o'clock?",
            choices: [r`Right, $90^\circ$`, r`Straight, $180^\circ$`, r`Acute, $45^\circ$`],
            answerIndex: 0,
            explanation: r`At 9 o'clock one hand points to 12 and the other to 9 — just like at 3 o'clock, only on the left side: $90^\circ$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Calling a $90^\circ$ angle acute. An acute angle is \textbf{less} than $90^\circ$; exactly $90^\circ$ is a \textbf{right} angle.
\end{remark}
\begin{remark}[mistake 2]
Thinking that an angle drawn with long arms is bigger. The size of an angle does not depend on how long its arms are, but on \textbf{how wide they are open}.
\end{remark}
\begin{remark}[mistake 3]
Subtracting from $90^\circ$ when a straight angle is split. For example, if one part is $40^\circ$, the other is $180^\circ - 40^\circ = 140^\circ$, not $50^\circ$.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: calling a ninety-degree angle acute. No! An acute angle is less than ninety. Exactly ninety is a right angle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$90^\circ$ — acute ✗`, color: RED },
            { type: 'write', text: r`$90^\circ$ — right ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: thinking an angle with long arms is bigger. Look: the angle on the left has long arms, but it is only slightly open. The one on the right has short arms, but it is wide open. The bigger one is on the right!`,
          board: [
            { type: 'line', from: [-8, -4], to: [-1, -4] },
            { type: 'line', from: [-8, -4], to: [-1.5, -1.5] },
            { type: 'angle', vertex: [-8, -4], a: [-1, -4], b: [-1.5, -1.5] },
            { type: 'line', from: [3, -4], to: [5, -4] },
            { type: 'line', from: [3, -4], to: [2, -2] },
            { type: 'angle', vertex: [3, -4], a: [5, -4], b: [2, -2] },
            { type: 'write', text: 'What matters is the opening, not the length!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake: subtracting from ninety when finding part of a straight angle. A straight angle is one hundred and eighty degrees, so we subtract from one hundred and eighty. Check it: which line is correct?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Straight angle, part $40^\circ$`, color: BLUE },
            { type: 'write', text: r`$90^\circ - 40^\circ = 50^\circ$ ✗`, color: RED },
          ],
          check: {
            question: r`One part of a straight angle is $40^\circ$. How do we find the other part?`,
            choices: [
              r`$180^\circ - 40^\circ = 140^\circ$`,
              r`$90^\circ - 40^\circ = 50^\circ$`,
              r`$180^\circ + 40^\circ = 220^\circ$`,
            ],
            answerIndex: 0,
            explanation: r`A straight angle is $180^\circ$, so we subtract from $180^\circ$: $140^\circ$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item An angle is two rays (the arms) starting from one point (the vertex).
\item Angles are measured in degrees: a right angle is $90^\circ$, a straight angle is $180^\circ$.
\item An acute angle is less than $90^\circ$; an obtuse angle is more than $90^\circ$ and less than $180^\circ$.
\item Unknown part $=$ whole angle $-$ known part.
\item The angles of a triangle add up to $180^\circ$.
\end{itemize}
\textbf{Coming up next:} measuring and drawing angles with a protractor, types of triangles, perimeter and area.`,
      steps: [
        {
          say: r`Let's sum up. An angle is made of two rays starting from one point, and it is measured in degrees. A right angle is ninety degrees, a straight angle is one hundred and eighty. Smaller ones are acute, the ones in between are obtuse.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`Acute $< 90^\circ$ · Right $= 90^\circ$` },
            { type: 'write', text: r`Obtuse: between $90^\circ$ and $180^\circ$` },
            { type: 'write', text: r`Straight $= 180^\circ$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`We find an unknown part by subtracting from the whole angle, and in a triangle the three angles always add up to one hundred and eighty. In the next lessons we'll learn to measure angles with a protractor. Well done, you worked brilliantly today!`,
          board: [
            { type: 'write', text: 'Part $=$ whole $-$ known part' },
            { type: 'write', text: r`Triangle: $180^\circ$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
