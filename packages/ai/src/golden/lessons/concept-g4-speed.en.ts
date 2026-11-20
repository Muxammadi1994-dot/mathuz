import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
/** a road: a line at height y from x = -6 with n equal hourly jumps of length step, each tick labelled */
const road = (n: number, step: number, labels: string[], y = -2): A[] => [
  { type: 'line', from: [-7, y], to: [7, y] },
  ...range(0, n + 1).map(
    (k): A => ({ type: 'line', from: [-6 + k * step, y - 0.4], to: [-6 + k * step, y + 0.4] }),
  ),
  ...range(0, n).flatMap((k): A[] => [
    {
      type: 'line',
      from: [-6 + k * step, y + 0.6],
      to: [-6 + (k + 0.5) * step, y + 1.6],
      color: GREEN,
    },
    {
      type: 'line',
      from: [-6 + (k + 0.5) * step, y + 1.6],
      to: [-6 + (k + 1) * step, y + 0.6],
      color: GREEN,
    },
  ]),
  ...labels.map((t, k): A => ({ type: 'point', at: [-6.4 + k * step, y - 1.4], label: t })),
];
/** two travellers moving towards each other on a segment from -6 to 6 */
const meet = (left: string, right: string, dist: string): A[] => [
  { type: 'line', from: [-6, -2], to: [6, -2] },
  { type: 'circle', center: [-6, -2], r: 0.3 },
  { type: 'circle', center: [6, -2], r: 0.3 },
  { type: 'line', from: [-5.5, -1], to: [-3, -1], color: BLUE },
  { type: 'line', from: [-3.6, -0.6], to: [-3, -1], color: BLUE },
  { type: 'line', from: [-3.6, -1.4], to: [-3, -1], color: BLUE },
  { type: 'line', from: [5.5, -1], to: [3, -1], color: RED },
  { type: 'line', from: [3.6, -0.6], to: [3, -1], color: RED },
  { type: 'line', from: [3.6, -1.4], to: [3, -1], color: RED },
  { type: 'point', at: [-6.5, 0], label: left },
  { type: 'point', at: [2.5, 0], label: right },
  { type: 'point', at: [-1, -3.4], label: dist },
];

/** Grade 4. Concept lesson: speed, time, distance — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s2',
  conceptId: 'g4-speed',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Speed, Time and Distance',
    objectives: [
      'Explain that speed is the distance travelled in one unit of time',
      'Read and write units of speed: km/h, m/min',
      'Solve problems with the formulas S = v × t, v = S ÷ t, t = S ÷ v',
      'Find the closing speed (v₁ + v₂) when two things move towards each other',
      'Make the units the same before calculating',
    ],
    prerequisites: ['How multiplication and division are linked', 'km, m; hours, minutes'],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: how multiplication and division are linked',
        goal: 'Review multiplication and division in “the same for each” problems',
        keyPoints: ['8 pages a day, 5 days → 40 pages', '40 ÷ 5 = 8, 40 ÷ 8 = 5'],
        exampleIdeas: ['40 pages in 5 days → 8 pages a day'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Who is faster?',
        goal: 'Show that when the distances and the times are different, we need to compare speeds',
        keyPoints: ['A cyclist: 30 km in 2 hours', 'A walker: 12 km in 3 hours'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'The same distance every hour',
        goal: 'Discover with jumps that distance = speed × time',
        keyPoints: ['60 km every hour: 60, 120, 180', 'S = 60 × 3'],
        exampleIdeas: ['A walker at 4 km/h for 3 hours → 12 km'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Speed: the definition and three formulas',
        goal: 'What speed is, its units and the link between S, v and t',
        keyPoints: [
          'Speed is the distance travelled in one unit of time',
          'S = v × t',
          'v = S ÷ t, t = S ÷ v',
        ],
        exampleIdeas: ['240 km in 4 hours → 60 km/h'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Moving towards each other',
        goal: 'When moving towards each other, the closing speed is v₁ + v₂',
        keyPoints: [
          '90 km, 20 and 25 km/h',
          'The closing speed is 45 km/h',
          't = 90 ÷ 45 = 2 hours',
        ],
        exampleIdeas: ['18 km, 4 and 5 km/h → 2 hours'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Distance → speed → time → changing units → meeting',
        keyPoints: [
          '80 km/h, 5 hours',
          '1,800 km in 2 hours',
          '45 km, 15 km/h',
          '5 km/h, 2 hours → m',
          '360 km, 70 and 50 km/h',
        ],
        exampleIdeas: ['400 km', '900 km/h', '3 hours', '10,000 m', '3 hours'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mixing up the formulas, mixing up the units, subtracting the speeds when meeting',
        keyPoints: ['v = S × t ✗', 'km/h and minutes mixed ✗', 'v₁ − v₂ ✗'],
        exampleIdeas: ['Choose the correct formula'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: ['S = v × t', 'v = S ÷ t, t = S ÷ v', 'Meeting: v₁ + v₂'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`If we read $8$ pages of a book every day, in $5$ days we read $8 \times 5 = 40$ pages. The opposite problems are solved by division: $40 \div 5 = 8$ (how many pages a day), $\ 40 \div 8 = 5$ (in how many days).`,
      steps: [
        {
          say: r`Hello, my friend! First let's remember a problem we know. If we read eight pages of a book every day, how many pages do we read in five days? Eight times five is forty pages. There are three amounts here: the pages each day, the number of days and the total number of pages.`,
          board: [
            {
              type: 'write',
              text: r`$8$ pages a day, $5$ days: $8 \times 5 = 40$ pages`,
              color: BLUE,
            },
            ...road(5, 2.4, ['0', '8', '16', '24', '32', '40']),
          ],
        },
        {
          say: r`There are opposite questions too. If forty pages are read in five days, how many pages is that a day? Forty divided by five is eight. If we read eight pages a day, how many days do we need for forty pages? Forty divided by eight is five days. Today we'll see that the same idea works on the road too.`,
          board: [
            { type: 'write', text: r`$40 \div 5 = 8$ — how many pages a day`, color: GREEN },
            { type: 'write', text: r`$40 \div 8 = 5$ — in how many days`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Come on, work this one out yourself: a carpenter made forty-eight chairs in six days, the same number each day. How many chairs did he make a day?`,
          board: [{ type: 'write', text: r`$48$ chairs in $6$ days, a day $= \ ?$`, color: RED }],
          check: {
            question: 'How many chairs did the carpenter make a day?',
            choices: ['$8$', '$54$', '$42$', '$288$'],
            answerIndex: 0,
            explanation: r`$48 \div 6 = 8$ chairs. ($54 = 48 + 6$; $\ 42 = 48 - 6$; $\ 288 = 48 \times 6$.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A cyclist travelled $30$ km in $2$ hours, and a walker travelled $12$ km in $3$ hours. Who moved faster?
\end{example}
The distances are different and the times are different too — we can't compare them straight away. Let's find how far each one went \emph{in one hour}: $30 \div 2 = 15$ km and $12 \div 3 = 4$ km. The cyclist is faster. The distance travelled in one hour is the \textbf{speed}.`,
      steps: [
        {
          say: r`Here's a question. A cyclist travelled thirty kilometres in two hours, and a walker travelled twelve kilometres in three hours. Who is faster? The distances are different, and the times are different too. How can we compare them?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Cyclist: $30$ km, $2$ hours`, color: BLUE },
            { type: 'write', text: r`Walker: $12$ km, $3$ hours`, color: BLUE },
            { type: 'write', text: 'Who is faster?', color: RED },
          ],
        },
        {
          say: r`The idea is simple: let's find how far each one went in one hour. The cyclist: thirty divided by two — fifteen kilometres an hour. The walker: twelve divided by three — four kilometres an hour. The cyclist is faster! The distance travelled in one hour is the speed. Today we're going to get to know it.`,
          board: [
            { type: 'write', text: r`$30 \div 2 = 15$ km every hour`, color: GREEN },
            { type: 'write', text: r`$12 \div 3 = 4$ km every hour`, color: GREEN },
            { type: 'write', text: 'The distance in one hour is the speed', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`A car travels $60$ km every hour. In $1$ hour — $60$ km, in $2$ hours — $120$ km, in $3$ hours — $180$ km. The same jump every hour: distance $= 60 \times$ (the number of hours).`,
      steps: [
        {
          say: r`A car travels sixty kilometres every hour. After one hour — sixty, after two hours — one hundred and twenty, after three hours — one hundred and eighty kilometres. The same jump every hour! So in three hours it travels sixty times three kilometres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$60$ km every hour`, color: BLUE },
            { type: 'write', text: r`In $3$ hours: $60 \times 3 = 180$ km`, color: GREEN },
            ...road(3, 4, ['0', '60', '120', '180']),
          ],
        },
        {
          say: r`Did you see? To find the distance, we multiply the distance travelled in one hour by the number of hours. It's exactly like the book problem: pages a day become kilometres an hour, days become hours, and all the pages become the whole distance.`,
          board: [
            { type: 'write', text: 'distance = (distance in one hour) × (hours)', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now you. A walker travels four kilometres every hour. How far does he travel in three hours?`,
          board: [{ type: 'write', text: r`$4$ km every hour, $3$ hours: $\ ?$`, color: RED }],
          check: {
            question: 'How far does the walker travel in 3 hours?',
            choices: ['$12$ km', '$7$ km', '$34$ km', '$1$ km'],
            answerIndex: 0,
            explanation: r`$4 \times 3 = 12$ km. ($7 = 4 + 3$ — the numbers were added; $34$ — the digits were put side by side; $1 = 4 - 3$.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
\textbf{Speed} is the distance travelled in one unit of time (one hour, one minute). Units of speed: km/h (“kilometres per hour”), m/min, m/s.
\end{definition}
We write $S$ for the distance, $v$ for the speed and $t$ for the time.
\begin{rule}
\[S = v \times t, \qquad v = S \div t, \qquad t = S \div v.\]
\end{rule}
For example, a bus that travels $240$ km in $4$ hours has a speed of $v = 240 \div 4 = 60$ km/h.`,
      steps: [
        {
          say: r`Now let's say it exactly. Speed is the distance travelled in one unit of time — that is, in one hour or one minute. We read it as “kilometres per hour” or “metres per minute”. We write the distance with a capital S, the speed with the letter v and the time with the letter t.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: 'Speed is the distance travelled in one hour (minute)',
              color: BLUE,
            },
            { type: 'write', text: 'km/h, m/min' },
            { type: 'write', text: r`$S$ — distance, $\ v$ — speed, $\ t$ — time` },
          ],
        },
        {
          say: r`The main formula: distance equals speed times time. Two more come from it, just like in the book problem. To find the speed, we divide the distance by the time. To find the time, we divide the distance by the speed. A triangle helps: S at the top, v and t at the bottom.`,
          board: [
            { type: 'formula', latex: r`S = v \times t` },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`v = S \div t, \qquad t = S \div v` },
            {
              type: 'polygon',
              points: [
                [0, 0.5],
                [-3, -4],
                [3, -4],
              ],
            },
            { type: 'line', from: [-1.5, -1.75], to: [1.5, -1.75] },
            { type: 'line', from: [0, -1.75], to: [0, -4] },
            { type: 'point', at: [-0.3, -1.2], label: 'S' },
            { type: 'point', at: [-1.4, -3.2], label: 'v' },
            { type: 'point', at: [0.9, -3.2], label: 't' },
          ],
        },
        {
          say: r`An example. A bus travelled two hundred and forty kilometres in four hours. What was its speed? Speed is distance divided by time: two hundred and forty divided by four — sixty kilometres per hour. Let's check: sixty times four is two hundred and forty.`,
          board: [
            { type: 'write', text: r`$v = 240 \div 4 = 60$ km/h`, color: GREEN },
            { type: 'write', text: r`Check: $60 \times 4 = 240$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Let's check. A car travelled three hundred kilometres in five hours. What was its speed?`,
          board: [
            { type: 'write', text: r`$S = 300$ km, $\ t = 5$ hours, $\ v = \ ?$`, color: RED },
          ],
          check: {
            question: 'The speed of the car is:',
            choices: ['$60$ km/h', r`$1{,}500$ km/h`, '$305$ km/h', '$295$ km/h'],
            answerIndex: 0,
            explanation: r`$v = S \div t = 300 \div 5 = 60$ km/h. ($1{,}500 = 300 \times 5$ — the numbers were multiplied; $305$ and $295$ — they were added and subtracted.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Moving towards each other.} When two people walk towards each other, the distance between them gets shorter every hour by the sum of their two speeds — this is the \textbf{closing speed}: $\ v_1 + v_2$.

For example, the distance between $A$ and $B$ is $90$ km. Two cyclists set off towards each other at the same time, at $20$ km/h and $25$ km/h. The closing speed is $20 + 25 = 45$ km/h, and the time until they meet is $90 \div 45 = 2$ hours.`,
      steps: [
        {
          say: r`Now a more interesting problem. Two villages are ninety kilometres apart. Two cyclists set off towards each other at the same time: the first at twenty kilometres per hour, the second at twenty-five kilometres per hour. When will they meet?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$90$ km; $\ 20$ km/h and $25$ km/h`, color: BLUE },
            ...meet('20 km/h', '25 km/h', '90 km'),
          ],
        },
        {
          say: r`In one hour, the first one travels twenty kilometres and the second one twenty-five. In one hour, the distance between them gets shorter by twenty plus twenty-five — forty-five kilometres. That's the closing speed. Ninety divided by forty-five is two hours. They'll meet after two hours!`,
          board: [
            { type: 'write', text: r`Closing speed: $20 + 25 = 45$ km/h`, color: GREEN },
            { type: 'write', text: r`$t = 90 \div 45 = 2$ hours`, color: GREEN },
            { type: 'box', color: GREEN },
            { type: 'write', text: r`Check: $20 \times 2 + 25 \times 2 = 40 + 50 = 90$ ✓` },
          ],
        },
        {
          say: r`Now you. Two walkers are eighteen kilometres apart. They set off towards each other at the same time: one at four kilometres per hour, the other at five kilometres per hour. After how many hours will they meet?`,
          board: [{ type: 'write', text: r`$18$ km; $\ 4$ and $5$ km/h; $\ t = \ ?$`, color: RED }],
          check: {
            question: 'After how many hours will they meet?',
            choices: ['$2$ hours', '$18$ hours', '$9$ hours', '$162$ hours'],
            answerIndex: 0,
            explanation: r`The closing speed is $4 + 5 = 9$ km/h, $\ t = 18 \div 9 = 2$ hours. ($18 = 18 \div (5 - 4)$ — the speeds were subtracted; $9$ is the speed, not the time; $162 = 18 \times 9$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
A train travelled at $80$ km/h for $5$ hours. How far did it travel?
\end{example}
\begin{solution}
$S = 80 \times 5 = 400$ km.
\end{solution}
\begin{example}
A plane flew $1{,}800$ km in $2$ hours. Find its speed.
\end{example}
\begin{solution}
$v = 1{,}800 \div 2 = 900$ km/h.
\end{solution}
\begin{example}
How many hours does it take a cyclist going at $15$ km/h to travel $45$ km?
\end{example}
\begin{solution}
$t = 45 \div 15 = 3$ hours.
\end{solution}
\begin{example}
A walker walked at $5$ km/h for $2$ hours. How many metres did he walk?
\end{example}
\begin{solution}
$S = 5 \times 2 = 10$ km $= 10{,}000$ m.
\end{solution}
\begin{example}
Two cars set off towards each other at the same time from two cities $360$ km apart: at $70$ km/h and $50$ km/h. After how many hours will they meet?
\end{example}
\begin{solution}
$70 + 50 = 120$ km/h; $\ 360 \div 120 = 3$ hours.
\end{solution}`,
      steps: [
        {
          say: r`Let's do some examples. The first one: a train travelled at eighty kilometres per hour for five hours. How far did it go? Distance is speed times time: eighty times five is four hundred kilometres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $S = 80 \times 5 = 400$ km`, color: GREEN },
            ...road(5, 2.4, ['0', '80', '160', '240', '320', '400']),
          ],
        },
        {
          say: r`The second one: a plane flew one thousand, eight hundred kilometres in two hours. What was its speed? Think about which formula to use.`,
          board: [
            {
              type: 'write',
              text: r`2) $S = 1{,}800$ km, $\ t = 2$ hours, $\ v = \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'The speed of the plane is:',
            choices: ['$900$ km/h', r`$3{,}600$ km/h`, r`$1{,}802$ km/h`, r`$1{,}798$ km/h`],
            answerIndex: 0,
            explanation: r`$v = S \div t = 1{,}800 \div 2 = 900$ km/h. ($3{,}600 = 1{,}800 \times 2$ — the numbers were multiplied; in the other two, $2$ was added or subtracted.)`,
          },
        },
        {
          say: r`The third one: how many hours does it take a cyclist going at fifteen kilometres per hour to travel forty-five kilometres?`,
          board: [
            {
              type: 'write',
              text: r`3) $S = 45$ km, $\ v = 15$ km/h, $\ t = \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'How many hours?',
            choices: ['$3$ hours', '$30$ hours', '$60$ hours', '$675$ hours'],
            answerIndex: 0,
            explanation: r`$t = S \div v = 45 \div 15 = 3$ hours; check: $15 \times 3 = 45$ ✓. ($30 = 45 - 15$; $\ 60 = 45 + 15$; $\ 675 = 45 \times 15$.)`,
          },
        },
        {
          say: r`The fourth one — watch the unit! A walker walked at five kilometres per hour for two hours. How many metres did he walk? Remember that there are a thousand metres in one kilometre.`,
          board: [
            {
              type: 'write',
              text: r`4) $v = 5$ km/h, $\ t = 2$ hours, $\ S = \ ?$ m`,
              color: BLUE,
            },
          ],
          check: {
            question: 'How many metres did the walker walk?',
            choices: [r`$10{,}000$ m`, '$10$ m', r`$1{,}000$ m`, '$100$ m'],
            answerIndex: 0,
            explanation: r`$S = 5 \times 2 = 10$ km $= 10 \times 1{,}000 = 10{,}000$ m. ($10$ m — the unit wasn't changed; $1{,}000$ m is only $1$ km; $100$ m — as if $1$ km $= 10$ m.)`,
          },
        },
        {
          say: r`The fifth one is about meeting. Two cities are three hundred and sixty kilometres apart. Two cars set off from them towards each other at the same time: at seventy and fifty kilometres per hour. After how many hours will they meet?`,
          board: [
            { type: 'write', text: r`5) $360$ km; $\ 70$ and $50$ km/h`, color: BLUE },
            ...meet('70 km/h', '50 km/h', '360 km'),
          ],
          check: {
            question: 'After how many hours will they meet?',
            choices: ['$3$ hours', '$18$ hours', '$120$ hours', r`$43{,}200$ hours`],
            answerIndex: 0,
            explanation: r`$70 + 50 = 120$ km/h, $\ 360 \div 120 = 3$ hours. Check: $70 \times 3 + 50 \times 3 = 210 + 150 = 360$ ✓. ($18 = 360 \div 20$ — the speeds were subtracted; $120$ is the speed; $43{,}200 = 360 \times 120$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Mixing up the formulas: “$v = S \times t$” is \emph{wrong}. To find the speed, we \emph{divide} the distance by the time: $v = S \div t$. Check: if we multiply the answer by the time, we should get the distance.
\end{remark}
\begin{remark}[Mistake 2]
Mixing up the units: the speed is in km/h and the time is in minutes — first we change them to the same unit. For example, $60$ km/h and $120$ minutes $= 2$ hours: $\ 60 \times 2 = 120$ km.
\end{remark}
\begin{remark}[Mistake 3]
Subtracting the speeds when moving towards each other. When two things move towards each other, the distance gets shorter because of both speeds: $v_1 + v_2$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first is mixing up the formulas: multiplying the distance by the time to find the speed. Checking helps: speed times time should give the distance. The second is mixing up the units: if the speed is per hour but the time is in minutes, first we change the minutes into hours.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$v = S \times t$ ✗ $\quad v = S \div t$ ✓`, color: RED },
            { type: 'write', text: r`$60$ km/h, $120$ min $= 2$ hours` },
            { type: 'write', text: r`$S = 60 \times 2 = 120$ km ✓`, color: GREEN },
            { type: 'write', text: r`$60 \times 120 = 7{,}200$ km ✗`, color: RED },
          ],
        },
        {
          say: r`The third mistake is subtracting the speeds when two things move towards each other. Both of them are moving, and both of them are making the distance shorter. So we add the speeds. Remember the picture: two arrows pointing at each other.`,
          board: [
            { type: 'write', text: r`Towards each other: $v_1 + v_2$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
            ...meet('v₁', 'v₂', 'S'),
          ],
        },
        {
          say: r`You be the judge. Four pupils wrote down the formulas. Only one is correct. Which one? Remember the book problem: all the pages divided by the pages a day gives the number of days.`,
          board: [{ type: 'write', text: 'Which formula is correct?', color: RED }],
          check: {
            question: 'Which formula is correct?',
            choices: [r`$S = v \div t$`, r`$t = S \div v$`, r`$v = S \times t$`, r`$t = v \div S$`],
            answerIndex: 1,
            explanation: r`$t = S \div v$ ✓ (for example, $45 \div 15 = 3$ hours). The correct ones are: $S = v \times t$, $\ v = S \div t$. The last one is the wrong way round: $15 \div 45$ doesn't even divide exactly.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Speed is the distance travelled in one unit of time (km/h, m/min).
\item $S = v \times t$, $\ v = S \div t$, $\ t = S \div v$.
\item Moving towards each other: the closing speed is $v_1 + v_2$.
\item Before calculating, make the units the same.
\end{itemize}
\textbf{Coming next:} moving in the same direction, moving with a river current; in Grade 5 — speeds with decimals.`,
      steps: [
        {
          say: r`Let's sum up. Speed is the distance travelled in one hour or one minute. Distance is speed times time; speed is distance divided by time; time is distance divided by speed. When two things move towards each other, we add the speeds. And always look at the units.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`S = v \times t, \quad v = S \div t, \quad t = S \div v`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`Meeting: $v_1 + v_2$`, color: GREEN },
            { type: 'write', text: 'Make the units the same!' },
          ],
        },
        {
          say: r`Try an experiment at home: time how many minutes it takes you to walk from school to your house, and ask your parents how far it is. Work out your speed! In the next lesson we'll get to know equations. Well done, you worked brilliantly!`,
          board: [{ type: 'write', text: 'At home: find your own speed', color: GRAY }],
        },
      ],
    },
  ],
};
