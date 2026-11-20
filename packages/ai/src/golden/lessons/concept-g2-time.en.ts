import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
type P = [number, number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const round = (v: number) => Math.round(v * 100) / 100;
/** the point at angle a (degrees, counter-clockwise from the x-axis) and distance d from (cx, cy) */
const polar = (a: number, d: number, cx: number, cy: number): P => [
  round(cx + d * Math.cos((a * Math.PI) / 180)),
  round(cy + d * Math.sin((a * Math.PI) / 180)),
];
/** A clock face showing h:m — short blue hour hand, long red minute hand. */
const clock = (h: number, m: number, cx = 0, cy = 0, R = 4.5): A[] => [
  { type: 'circle', center: [cx, cy], r: R },
  ...range(1, 13).map(
    (n): A => ({ type: 'point', at: polar(90 - 30 * n, 0.78 * R, cx, cy), label: String(n) }),
  ),
  { type: 'line', from: [cx, cy], to: polar(90 - 6 * m, 0.85 * R, cx, cy), color: RED },
  {
    type: 'line',
    from: [cx, cy],
    to: polar(90 - 30 * ((h % 12) + m / 60), 0.5 * R, cx, cy),
    color: BLUE,
  },
];
/** a time line: marks at the given x positions with labels, and roofs between neighbours */
const timeline = (marks: [number, string][], spans: [number, number, string, string][]): A[] => [
  { type: 'line', from: [-7.5, -2], to: [7.5, -2] },
  ...marks.map(([x, l]): A => ({ type: 'point', at: [x, -2], label: l })),
  ...spans.flatMap(([a, b, l, c]): A[] => [
    { type: 'line', from: [a, -1.4], to: [(a + b) / 2, 0.4], color: c },
    { type: 'line', from: [(a + b) / 2, 0.4], to: [b, -1.4], color: c },
    { type: 'point', at: [(a + b) / 2 - 0.6, 1.2], label: l },
  ]),
];

/** Grade 2. Concept lesson: time and the clock — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s3',
  conceptId: 'g2-time',
  locale: 'en',
  grade: 2,
  plan: {
    title: 'Time and the Clock',
    objectives: [
      'Tell the clock hands apart: the short hand shows hours, the long hand shows minutes',
      'Read and write the time on a clock to the nearest 5 minutes: 7:15, 4:30',
      'Know and explain that 1 hour = 60 minutes',
      'Work out how much time has passed between two times',
      'Change hours and minutes: 1 h 15 min = 75 min',
    ],
    prerequisites: ['Counting in fives: 5, 10, 15, …, 60', 'Adding and subtracting within 100'],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: the clock face',
        goal: 'Review the clock face, the two hands and o’clock times',
        keyPoints: ['12 numbers, two hands', 'Long hand on 12 — “o’clock”'],
        exampleIdeas: ['3:00', '7:00', '9:00'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'So we’re not late for the club',
        goal: 'Show that knowing only o’clock times is not enough',
        keyPoints: ['The club starts at 4:30', 'The bus leaves at 7:15'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'How does the long hand move?',
        goal: 'Discover that the long hand takes 5 minutes for each number and that the short hand moves slowly',
        keyPoints: [
          '5, 10, 15, …, 60',
          'On 6 — 30 minutes (half past)',
          'At 4:30 the short hand is between 4 and 5',
        ],
        exampleIdeas: ['Long hand on 3 — 15 minutes'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The rule: how to read a clock',
        goal: '1 hour = 60 minutes and the rule for reading the time',
        keyPoints: [
          '1 hour = 60 minutes, because 12 · 5 = 60',
          'Short hand — the hour that has passed, long hand — minutes (number · 5)',
          'Written as 7:15',
          '1 day = 24 hours',
        ],
        exampleIdeas: ['7:15', '2:45', '10:20'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'How much time has passed?',
        goal: 'Work out the time between two times by going through whole hours',
        keyPoints: ['First to the next o’clock, then whole hours', '10:30 → 12:00 = 1 h 30 min'],
        exampleIdeas: ['4:10 → 4:40'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Reading → end of a lesson → a train journey → changing units → a bus timetable',
        keyPoints: ['6:30', '8:00 + 45 minutes', '9:20 → 11:50', '1 h 15 min', 'Every 20 minutes'],
        exampleIdeas: ['8:45', '2 h 30 min', '75 minutes', '4 buses'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mixing up the hands, not multiplying by 5, rounding the short hand up to the next number',
        keyPoints: [
          'Reading the long hand as the hour',
          'Long hand on 4 — “4 minutes” ✗',
          'Reading 2:45 as 3:45 ✗',
          '1 hour = 100 minutes ✗',
        ],
        exampleIdeas: ['Where is the short hand at 5:50?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: [
          'Short hand — hours, long hand — minutes',
          '1 hour = 60 minutes',
          'Each number — 5 minutes',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A clock face has the numbers from $1$ to $12$. A clock has two hands: the \textbf{short hand} shows the hour, and the \textbf{long hand} shows the minutes. When the long hand is on $12$, it's “o'clock”: for example, if the short hand is on $3$, it's three o'clock, $3{:}00$.`,
      steps: [
        {
          say: r`Hello, my friend! Today we're going to make friends with the clock. Look at the board: this is a clock face. The numbers from one to twelve go round in a circle. There are two hands: the short blue hand shows the hour, and the long red hand shows the minutes.`,
          board: [
            { type: 'write', text: 'Short hand — hours', color: BLUE },
            { type: 'write', text: 'Long hand — minutes', color: RED },
            ...clock(3, 0),
          ],
        },
        {
          say: r`When the long hand is on twelve, it's something o'clock. On the left clock, the short hand is on three — it's three o'clock. On the right one, the short hand is on seven — it's seven o'clock. We write this as three, two dots, zero zero.`,
          board: [
            { type: 'write', text: r`$3{:}00$ and $7{:}00$`, color: GREEN },
            { type: 'write', text: 'Long hand on 12 — o’clock' },
            ...clock(3, 0, -4, 0, 3.3),
            ...clock(7, 0, 4, 0, 3.3),
          ],
        },
        {
          say: r`So tell me: what time does this clock show? Find the short hand first, then the long hand.`,
          board: [{ type: 'write', text: 'What time is it?', color: RED }, ...clock(9, 0)],
          check: {
            question: 'What time does the clock show?',
            choices: [r`$9{:}00$`, r`$12{:}45$`, r`$3{:}00$`, r`$12{:}09$`],
            answerIndex: 0,
            explanation: r`The short hand is on $9$, the long hand is on $12$ — it's nine o'clock, $9{:}00$. ($12{:}45$ — the hands got mixed up; $3{:}00$ — the clock was read upside down; $12{:}09$ — the hands got mixed up and the minutes are wrong too.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Bobur goes to a chess club. The club starts at $4{:}30$. How can he tell from the clock when it's time to leave?
\end{example}
In everyday life the time is often not exactly o'clock: the bus leaves at $7{:}15$, school starts at $8{:}30$. To read these times, we'll learn to read the long hand.`,
      steps: [
        {
          say: r`Bobur goes to a chess club. The coach said: “Practice starts at half past four.” Bobur looked at the clock — the long hand isn't on twelve, it's somewhere else. What time is it now? Will he be late?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Club: at $4{:}30$`, color: BLUE },
            { type: 'write', text: 'The long hand isn’t on 12 — what time is it?' },
            ...clock(4, 10),
          ],
        },
        {
          say: r`In real life, the time is often not exactly o'clock: the bus leaves at a quarter past seven, school starts at half past eight. So today we'll learn to read the long hand and to work out how much time has passed.`,
          board: [
            { type: 'write', text: r`Bus: $7{:}15$, school: $8{:}30$` },
            { type: 'write', text: 'Let’s learn to read the long hand!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`The long hand goes all the way round in one hour. It takes $5$ minutes to move from one number to the next. That's why we count the minutes in fives:
\[ 1 \to 5, \quad 2 \to 10, \quad 3 \to 15, \quad 6 \to 30, \quad 9 \to 45, \quad 12 \to 60. \]
When the long hand is on $6$, half an hour has passed. By then the short hand has moved too and stands between two numbers: at $4{:}30$ it is between $4$ and $5$.`,
      steps: [
        {
          say: r`Let's watch the long hand. It takes five minutes to get from twelve to the number one. If it gets to two — ten minutes, to three — fifteen. Let's count in fives: five, ten, fifteen, twenty, twenty-five, thirty… and when it's back at twelve — sixty minutes. That's one hour!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Each number — 5 minutes', color: RED },
            { type: 'write', text: r`$5, 10, 15, 20, \dots, 60$` },
            { type: 'circle', center: [0, 0], r: 4 },
            ...range(1, 13).map(
              (n): A => ({ type: 'point', at: polar(90 - 30 * n, 3.1, 0, 0), label: String(n) }),
            ),
            ...range(1, 13).map(
              (n): A => ({
                type: 'point',
                at: polar(90 - 30 * n, 5.5, 0, 0),
                label: String(5 * n),
              }),
            ),
          ],
        },
        {
          say: r`Now back to Bobur's clock. At half past four, the long hand is on six — counting in fives, that's thirty minutes. That's half an hour. Look at the short hand: it has moved slowly too, and now it's halfway between four and five. Thirty minutes have passed since four o'clock — it's half past four.`,
          board: [
            { type: 'write', text: r`$4{:}30$ — half past four`, color: GREEN },
            { type: 'write', text: 'Long hand on 6 — 30 minutes' },
            { type: 'write', text: 'Short hand between 4 and 5', color: BLUE },
            ...clock(4, 30),
          ],
        },
        {
          say: r`Now you count: the long hand is on three. How many minutes have passed since twelve?`,
          board: [
            { type: 'write', text: 'Long hand on 3 — how many minutes?', color: RED },
            ...clock(7, 15),
          ],
          check: {
            question: 'The long hand is on $3$. How many minutes have passed?',
            choices: ['$3$', '$15$', '$30$', '$20$'],
            answerIndex: 1,
            explanation: r`We count in fives: $5, 10, 15$ — three numbers, $15$ minutes ($3 \cdot 5 = 15$). $3$ is just the number, not the minutes; for $30$ the hand would be on $6$; for $20$ it would be on $4$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}
$1$ hour $= 60$ minutes. $\quad 1$ day $= 24$ hours.
\end{rule}
\textbf{Why $60$?} The clock face is divided into $12$ equal parts, and the long hand passes each part in $5$ minutes: $12 \cdot 5 = 60$.
\begin{rule}[Reading the time]
\begin{enumerate}
\item Look at the short hand: the number it is on, or the number \emph{just before} it, is the hour that has passed.
\item Look at the long hand: multiply the number it is on by $5$ — that's the minutes that have passed.
\item Write it: hour, two dots, minutes. For example, $7{:}15$ — “a quarter past seven”.
\end{enumerate}
\end{rule}
At $2{:}45$ the short hand is very close to $3$, but it isn't there yet — so the hour is still $2$. We can also say “a quarter to three”.`,
      steps: [
        {
          say: r`Now let's say the rule. There are sixty minutes in one hour. Why sixty? The clock face has twelve parts, and the long hand passes each one in five minutes: twelve times five is sixty. One day is twenty-four hours: the short hand goes round once in the daytime and once more at night.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1$ hour $= 60$ minutes`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`Because $12 \cdot 5 = 60$` },
            { type: 'write', text: r`$1$ day $= 24$ hours` },
          ],
        },
        {
          say: r`Here's the rule for reading the time. One: look at the short hand — the number it's on, or the number just before it, is the hour. Two: look at the long hand — multiply the number it's on by five, and that's the minutes. Three: write it down: hour, two dots, minutes. On this clock, the short hand is between seven and eight — so it's seven. The long hand is on three — fifteen. It's a quarter past seven.`,
          board: [
            { type: 'write', text: '1) Short hand → hour (the number passed)', color: BLUE },
            { type: 'write', text: '2) Long hand → number · 5 minutes', color: RED },
            { type: 'write', text: r`3) $7{:}15$`, color: GREEN },
            ...clock(7, 15),
          ],
        },
        {
          say: r`Now a harder one. On this clock, the short hand is very close to three, but it hasn't reached it yet. So it's still two o'clock! The long hand is on nine — nine times five, forty-five minutes. It's two forty-five. We can also say “a quarter to three”.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2{:}45$`, color: GREEN },
            { type: 'write', text: 'The short hand hasn’t reached 3 — still 2', color: BLUE },
            { type: 'write', text: '“A quarter to three”' },
            ...clock(2, 45),
          ],
        },
        {
          say: r`Let's check. What time does this clock show? Do all three steps of the rule.`,
          board: [{ type: 'write', text: 'What time is it?', color: RED }, ...clock(10, 20)],
          check: {
            question: 'What time does the clock show?',
            choices: [r`$10{:}20$`, r`$4{:}50$`, r`$10{:}04$`, r`$11{:}20$`],
            answerIndex: 0,
            explanation: r`The short hand is between $10$ and $11$ — the hour is $10$; the long hand is on $4$ — $4 \cdot 5 = 20$ minutes: $10{:}20$. ($4{:}50$ — the hands got mixed up; $10{:}04$ — not multiplied by $5$; $11{:}20$ — the short hand was rounded up to the next number.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[How much time has passed?]
From the start time, we first count up to the nearest o'clock, then count the whole hours, and at the end add the minutes that are left.
\end{rule}
\begin{example}
A trip started at $10{:}30$ and finished at $12{:}00$. How long did it last?
\end{example}
\begin{solution}
$10{:}30 \to 11{:}00$ — $30$ minutes; $\ 11{:}00 \to 12{:}00$ — $1$ hour. Altogether $1$ hour $30$ minutes.
\end{solution}
If both times are within the same hour, we just subtract the minutes: $4{:}10 \to 4{:}40$ — $40 - 10 = 30$ minutes.`,
      steps: [
        {
          say: r`Now an important question: how much time has passed? Here's the method: from the start time, we count up to the nearest o'clock, then we count the whole hours, and at the end we add the minutes that are left. It's like going along a road from stop to stop.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'How much time has passed?', color: BLUE },
            { type: 'write', text: '1) Up to the next o’clock' },
            { type: 'write', text: '2) Whole hours' },
            { type: 'write', text: '3) The minutes left' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`An example: a trip to the zoo started at half past ten and finished at twelve o'clock. From half past ten to eleven — thirty minutes. From eleven to twelve — one hour. Altogether one hour and thirty minutes.`,
          board: [
            { type: 'write', text: r`$10{:}30 \to 12{:}00$`, color: BLUE },
            { type: 'write', text: r`$30$ min $+ \ 1$ h $= 1$ h $30$ min`, color: GREEN },
            ...timeline(
              [
                [-6, '10:30'],
                [-1.5, '11:00'],
                [6, '12:00'],
              ],
              [
                [-6, -1.5, '30 min', RED],
                [-1.5, 6, '1 h', BLUE],
              ],
            ),
          ],
        },
        {
          say: r`Now you. A cartoon started at ten past four and finished at twenty to five — that's four forty. Both times are within the same hour. How many minutes did the cartoon last?`,
          board: [{ type: 'write', text: r`$4{:}10 \to 4{:}40$ — how many minutes?`, color: RED }],
          check: {
            question: 'How many minutes did the cartoon last?',
            choices: ['$30$', '$40$', '$50$', '$10$'],
            answerIndex: 0,
            explanation: r`The hour is the same ($4$), so we subtract the minutes: $40 - 10 = 30$ minutes. ($50 = 40 + 10$ — the numbers were added; $40$ and $10$ are the minutes of the end and start times.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
When Dilshod woke up, the clock hands looked like the picture: the short hand between $6$ and $7$, the long hand on $6$. What time did Dilshod wake up?
\end{example}
\begin{solution}
$6{:}30$ — half past six.
\end{solution}
\begin{example}
A lesson starts at $8{:}00$ and lasts $45$ minutes. When does the lesson end?
\end{example}
\begin{solution}
$8{:}00 + 45$ minutes $= 8{:}45$.
\end{solution}
\begin{example}
A train left at $9{:}20$ and arrived at $11{:}50$. How long was the journey?
\end{example}
\begin{solution}
$9{:}20 \to 11{:}20$ — $2$ hours; $\ 11{:}20 \to 11{:}50$ — $30$ minutes. Altogether $2$ hours $30$ minutes.
\end{solution}
\begin{example}
How many minutes are there in $1$ hour $15$ minutes?
\end{example}
\begin{solution}
$60 + 15 = 75$ minutes.
\end{solution}
\begin{example}
A bus leaves the stop every $20$ minutes. The first one left at $7{:}00$. How many buses leave from $7{:}00$ to $8{:}00$ (counting $8{:}00$ too)?
\end{example}
\begin{solution}
$7{:}00$, $7{:}20$, $7{:}40$, $8{:}00$ — $4$ buses.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples. The first one: when Dilshod woke up, the clock looked like this. The short hand is between six and seven — so it's six. The long hand is on six — thirty minutes. Dilshod woke up at half past six. That's nice and early — well done, Dilshod!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $6{:}30$ — half past six`, color: GREEN },
            ...clock(6, 30),
          ],
        },
        {
          say: r`The second one: a lesson starts at eight o'clock and lasts forty-five minutes. When does it end? If the long hand moves forty-five minutes from twelve, which number does it reach?`,
          board: [{ type: 'write', text: r`2) $8{:}00$ + $45$ minutes $= \ ?$`, color: BLUE }],
          check: {
            question: 'What time does the lesson end?',
            choices: [r`$8{:}45$`, r`$9{:}45$`, r`$8{:}04$`, r`$12{:}45$`],
            answerIndex: 0,
            explanation: r`The hour doesn't change, because $45 < 60$: $8{:}45$. ($9{:}45$ — an extra hour was added; $8{:}04$ — that's not $45$ minutes; $12{:}45$ — $8 + 4$ was added.)`,
          },
        },
        {
          say: r`The third one: a train left at twenty past nine and arrived at ten to twelve — that's eleven fifty. From nine twenty to eleven twenty is two hours. And from eleven twenty to eleven fifty — how many minutes? Find the total.`,
          board: [
            { type: 'write', text: r`3) $9{:}20 \to 11{:}50$`, color: BLUE },
            ...timeline(
              [
                [-6, '9:20'],
                [3, '11:20'],
                [6.5, '11:50'],
              ],
              [
                [-6, 3, '2 h', BLUE],
                [3, 6.5, '?', RED],
              ],
            ),
          ],
          check: {
            question: 'How long was the train journey?',
            choices: ['2 h 30 min', '1 h 30 min', '2 h 70 min', '3 h 30 min'],
            answerIndex: 0,
            explanation: r`$9{:}20 \to 11{:}20$ — $2$ hours, $\ 11{:}20 \to 11{:}50$ — $50 - 20 = 30$ minutes. ($70 = 50 + 20$ — the minutes were added; $1$ and $3$ hours — the hours were counted wrongly.)`,
          },
        },
        {
          say: r`The fourth one: one hour and fifteen minutes — how many minutes is that? Remember how many minutes there are in one hour.`,
          board: [{ type: 'write', text: r`4) $1$ h $15$ min $= \ ?$ min`, color: BLUE }],
          check: {
            question: r`How many minutes is $1$ hour $15$ minutes?`,
            choices: ['$75$', '$115$', '$65$', '$16$'],
            answerIndex: 0,
            explanation: r`$1$ hour $= 60$ minutes: $60 + 15 = 75$. ($115$ — an hour was taken as $100$ minutes; $65 = 50 + 15$; $16 = 1 + 15$ — the hour was not changed into minutes.)`,
          },
        },
        {
          say: r`And a fun problem. A bus leaves the stop every twenty minutes. The first one left at seven o'clock. How many buses leave from seven to eight, counting the eight o'clock bus too? Write them all down one after another.`,
          board: [
            { type: 'write', text: r`5) Every $20$ minutes, the first at $7{:}00$`, color: BLUE },
            { type: 'write', text: r`$7{:}00, \ 7{:}20, \ \dots$` },
          ],
          check: {
            question: r`How many buses leave from $7{:}00$ to $8{:}00$ (counting both)?`,
            choices: ['$4$', '$3$', '$20$', '$60$'],
            answerIndex: 0,
            explanation: r`$7{:}00$, $7{:}20$, $7{:}40$, $8{:}00$ — $4$ buses. ($3$ is the number of gaps — one bus was left out; $20$ and $60$ are minutes, not the number of buses.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Mixing up the hands: reading the long hand as the hour. The long hand shows minutes, the short hand shows hours!
\end{remark}
\begin{remark}[Mistake 2]
Not multiplying the number under the long hand by $5$: hand on $4$ — “$4$ minutes” is \emph{wrong}, it's $4 \cdot 5 = 20$ minutes.
\end{remark}
\begin{remark}[Mistake 3]
Rounding the short hand up to the next number: at $2{:}45$ the short hand is close to $3$, but the hour is still $2$. “$3{:}45$” is \emph{wrong}.
\end{remark}
\begin{remark}[Mistake 4]
“$1$ hour $= 100$ minutes” is \emph{wrong}. $1$ hour $= 60$ minutes.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first: mixing up the hands — reading the long hand as the hour. Remember: the long hand is minutes, the short hand is hours. The second: when the long hand is on four, saying “four minutes”. No! Each number is five minutes: four times five is twenty minutes. One more: thinking an hour is a hundred minutes. One hour is sixty minutes!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Reading the long hand as the hour ✗', color: RED },
            { type: 'write', text: 'Long hand on 4 — “4 minutes” ✗', color: RED },
            { type: 'write', text: r`Correct: $4 \cdot 5 = 20$ minutes`, color: GREEN },
            { type: 'write', text: r`$1$ hour $= 100$ minutes ✗ $\quad 1$ hour $= 60$ minutes ✓` },
          ],
        },
        {
          say: r`The third mistake is the trickiest. Look at this clock: the short hand is very close to three. Lots of people say “three forty-five”. But the short hand hasn't reached three yet! So the hour is still two, and the time is two forty-five. If the short hand is between two numbers, we always take the smaller one.`,
          board: [
            { type: 'write', text: r`$3{:}45$ ✗ $\quad 2{:}45$ ✓`, color: RED },
            { type: 'write', text: 'Between two numbers — take the smaller', color: GREEN },
            { type: 'box', color: GREEN },
            ...clock(2, 45),
          ],
        },
        {
          say: r`Think about this one: when the clock shows five fifty, where is the short hand? Fifty minutes is most of an hour.`,
          board: [{ type: 'write', text: r`$5{:}50$ — where is the short hand?`, color: RED }],
          check: {
            question: r`Where is the short hand at $5{:}50$?`,
            choices: [
              'Between 5 and 6, close to 6',
              'Between 5 and 6, close to 5',
              'Exactly on 6',
              'On 10',
            ],
            answerIndex: 0,
            explanation: r`$50$ minutes is most of the hour, so the short hand has moved well away from $5$ and is close to $6$, but it isn't there yet (there are still $10$ minutes to go). The long hand is the one on $10$ ($10 \cdot 5 = 50$).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item The short hand shows hours, the long hand shows minutes.
\item $1$ hour $= 60$ minutes: the clock face has $12$ parts, $5$ minutes each.
\item If the short hand is between two numbers, take the smaller one.
\item We work out how much time has passed by going through whole hours.
\end{itemize}
\textbf{Coming next:} changing units of time, mass and length; problems about movement (speed, time, distance).`,
      steps: [
        {
          say: r`Let's sum up. The short hand shows the hour, and the long hand shows the minutes. One hour is sixty minutes, and each number is five minutes. If the short hand is between two numbers, we take the smaller one. We work out how much time has passed by going through whole hours.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'Short hand — hours, long hand — minutes' },
            { type: 'write', text: r`$1$ hour $= 60$ minutes, each number — $5$ minutes` },
            { type: 'write', text: 'Between two numbers — the smaller', color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`From today, look at the clock at home often and say the time out loud — in a week you'll be an expert. In the next lessons we'll use time in problems about speed and distance. Well done!`,
          board: [
            { type: 'write', text: 'Next: units of time and movement problems', color: GRAY },
          ],
        },
      ],
    },
  ],
};
