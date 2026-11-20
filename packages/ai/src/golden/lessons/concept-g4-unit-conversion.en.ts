import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const rect = (x1: number, y1: number, x2: number, y2: number): A => ({
  type: 'polygon',
  points: [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ],
});
/**
 * A «ladder» of units: boxes in a row at height y (from big to small units, left to right) with arrows between
 * them; the factor of each step is written above its arrow.
 */
const ladder = (units: string[], factors: string[], y = -2): A[] => {
  const n = units.length;
  const step = 15 / n;
  const x0 = -7.5;
  return units.flatMap((u, k): A[] => {
    const x = x0 + step * k;
    return [
      rect(x + 0.2, y, x + step - 1.2, y + 1.4),
      { type: 'point', at: [x + 0.5, y + 0.3], label: u },
      ...(k < n - 1
        ? [
            {
              type: 'line',
              from: [x + step - 1.1, y + 0.7],
              to: [x + step + 0.1, y + 0.7],
              color: RED,
            } as A,
            {
              type: 'line',
              from: [x + step - 0.3, y + 1.1],
              to: [x + step + 0.1, y + 0.7],
              color: RED,
            } as A,
            {
              type: 'line',
              from: [x + step - 0.3, y + 0.3],
              to: [x + step + 0.1, y + 0.7],
              color: RED,
            } as A,
            { type: 'point', at: [x + step - 1.3, y + 1.9], label: factors[k]! } as A,
          ]
        : []),
    ];
  });
};
/** a clock face (radius 3) at the origin shifted down, hands pointing to the hour and minute given in degrees */
const clock = (hourDeg: number, minDeg: number, cy = -2.5): A[] => {
  const rad = (d: number) => ((90 - d) * Math.PI) / 180;
  const pt = (d: number, len: number): [number, number] => [
    Math.round(len * Math.cos(rad(d)) * 100) / 100,
    Math.round((cy + len * Math.sin(rad(d))) * 100) / 100,
  ];
  return [
    { type: 'circle', center: [0, cy], r: 3 },
    { type: 'line', from: [0, cy], to: pt(hourDeg, 1.6), color: BLUE },
    { type: 'line', from: [0, cy], to: pt(minDeg, 2.6), color: RED },
    { type: 'point', at: [-0.3, cy + 2.2], label: '12' },
    { type: 'point', at: [2.2, cy - 0.2], label: '3' },
    { type: 'point', at: [-0.2, cy - 2.6], label: '6' },
    { type: 'point', at: [-2.6, cy - 0.2], label: '9' },
  ];
};

/** Grade 4. Concept lesson: converting units of time, mass and length — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s5',
  conceptId: 'g4-unit-conversion',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Converting Units of Time, Mass and Length',
    objectives: [
      'Know how the units of length (km, m, dm, cm, mm), mass (t, quintal, kg, g) and time (day, hour, min, second) are linked',
      'Multiply when converting from a bigger unit to a smaller one, divide when converting from a smaller unit to a bigger one',
      'Convert an amount written with two units into one unit and back: 4 m 25 cm = 425 cm',
      'Add, subtract and compare amounts with two units; remember that 1 hour = 60 min',
    ],
    prerequisites: ['1 m = 100 cm, 1 kg = 1,000 g', 'Big numbers', 'Multiplication and division'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: the units we know',
        goal: 'Review how the main units are linked',
        keyPoints: ['1 m = 100 cm', '1 kg = 1,000 g', '1 hour = 60 min'],
        exampleIdeas: ['1 km = 1,000 m'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Who played for longer?',
        goal: 'Show that we need to convert amounts in different units before comparing them',
        keyPoints: ['Bobur: 2 hours 15 min', 'Sardor: 140 min'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'The staircase of units',
        goal: 'Build staircases of units of length, mass and time; choose to multiply or divide',
        keyPoints: [
          'km →×1,000→ m →×10→ dm →×10→ cm →×10→ mm',
          't →×10→ quintal →×100→ kg →×1,000→ g',
          'day →×24→ hour →×60→ min →×60→ second',
        ],
        exampleIdeas: ['3 t = 3,000 kg'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The rule: amounts with two units',
        goal: 'Convert an amount written with two units into one unit and back',
        keyPoints: [
          '4 m 25 cm = 425 cm',
          '2 hours 15 min = 135 min',
          '3,250 m = 3 km 250 m',
          '200 min = 3 hours 20 min',
        ],
        exampleIdeas: ['5 kg 40 g = 5,040 g'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Adding and subtracting',
        goal: 'Calculate with two-unit amounts: change to one unit, or exchange units',
        keyPoints: [
          '3 m 75 cm + 2 m 50 cm = 6 m 25 cm',
          '5 hours 10 min − 2 hours 40 min = 2 hours 30 min',
        ],
        exampleIdeas: ['1 hour 20 min + 50 min = 2 hours 10 min'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Comparing → km and m → t and kg → minutes in a day → a rope problem',
        keyPoints: [
          '2 hours 15 min and 140 min',
          '7 km 80 m',
          '4,500 kg',
          '1 day = ? min',
          '5 m − 1 m 35 cm',
        ],
        exampleIdeas: ['135 < 140', '7,080 m', '4 t 500 kg', '1,440 min', '3 m 65 cm'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Thinking 1 hour = 100 min, leaving out zeros, comparing without units',
        keyPoints: ['1 hour 70 min ✗', '3 km 5 m = 35 m ✗', '1,500 g > 2 kg ✗'],
        exampleIdeas: ['Choose the correct statement'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: ['Bigger → smaller: multiply', 'Smaller → bigger: divide', 'For time: 60, 24'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Units we know: $1 \text{ m} = 100 \text{ cm}$, $\ 1 \text{ dm} = 10 \text{ cm}$, $\ 1 \text{ km} = 1{,}000 \text{ m}$, $\ 1 \text{ kg} = 1{,}000 \text{ g}$, $\ 1$ hour $= 60$ min.`,
      steps: [
        {
          say: r`Hello, my friend! First let's remember the units we know. One metre has a hundred centimetres, and one decimetre has ten centimetres. One kilogram has a thousand grams. One hour has sixty minutes — that's how long it takes the minute hand to go all the way round.`,
          board: [
            {
              type: 'write',
              text: r`$1 \text{ m} = 100 \text{ cm}$, $\ 1 \text{ dm} = 10 \text{ cm}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$1 \text{ kg} = 1{,}000 \text{ g}$`, color: BLUE },
            { type: 'write', text: r`$1$ hour $= 60$ min`, color: BLUE },
            ...clock(0, 0),
          ],
        },
        {
          say: r`Remember: for length and mass we usually convert with ten, a hundred or a thousand. Time is different — there we use sixty and twenty-four. Today we'll learn not to mix up these two worlds.`,
          board: [
            { type: 'write', text: 'Length, mass: 10, 100, 1,000', color: GREEN },
            { type: 'write', text: 'Time: 60, 24', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Come on, let's remember: how many metres are there in one kilometre?`,
          board: [{ type: 'write', text: r`$1 \text{ km} = \ ? \text{ m}$`, color: RED }],
          check: {
            question: 'How many metres are there in one kilometre?',
            choices: [r`$1{,}000$`, '$100$', '$10$', r`$10{,}000$`],
            answerIndex: 0,
            explanation: r`“Kilo” means a thousand: $1 \text{ km} = 1{,}000 \text{ m}$, just like $1 \text{ kg} = 1{,}000 \text{ g}$. ($100$ is the number of centimetres in a metre.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Bobur sat at the computer for $2$ hours $15$ minutes, and Sardor for $140$ minutes. Who sat there for longer?
\end{example}
The amounts are written in different units — we can't compare the numbers straight away. First we change them to \textbf{the same unit}.`,
      steps: [
        {
          say: r`Two friends had an argument. Bobur sat at the computer for two hours and fifteen minutes, and Sardor for one hundred and forty minutes. Sardor said: “One hundred and forty is much more than two, so I sat there longer!” Bobur said: “No, mine has hours in it!” Who is right?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Bobur: $2$ hours $15$ min`, color: BLUE },
            { type: 'write', text: r`Sardor: $140$ min`, color: BLUE },
            { type: 'write', text: 'Who was longer?', color: RED },
          ],
        },
        {
          say: r`Hours and minutes are different units. It's like comparing apples with boxes. First we have to change both into the same unit. Let's learn how to do this — and then we'll settle the argument.`,
          board: [
            { type: 'write', text: 'The same unit first!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{The staircase of units.}
\begin{itemize}
\item Length: $1 \text{ km} = 1{,}000 \text{ m}$, $\ 1 \text{ m} = 10 \text{ dm}$, $\ 1 \text{ dm} = 10 \text{ cm}$, $\ 1 \text{ cm} = 10 \text{ mm}$.
\item Mass: $1 \text{ t} = 10$ quintals $= 1{,}000 \text{ kg}$, $\ 1$ quintal $= 100 \text{ kg}$, $\ 1 \text{ kg} = 1{,}000 \text{ g}$.
\item Time: $1$ day $= 24$ hours, $\ 1$ hour $= 60$ min, $\ 1$ min $= 60$ seconds; $1$ week $= 7$ days, $1$ year $= 12$ months.
\end{itemize}
When we go down the staircase (from a bigger unit to a smaller one), we \textbf{multiply}; when we go up, we \textbf{divide}.`,
      steps: [
        {
          say: r`Let's line up the units like a staircase. Length: a kilometre is a thousand metres, a metre is ten decimetres, a decimetre is ten centimetres, a centimetre is ten millimetres. Mass: a tonne is a thousand kilograms, a quintal is a hundred kilograms, a kilogram is a thousand grams.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The staircase for length and mass', color: BLUE },
            ...ladder(['km', 'm', 'dm', 'cm', 'mm'], ['×1,000', '×10', '×10', '×10'], 0.5),
            ...ladder(['t', 'quintal', 'kg', 'g'], ['×10', '×100', '×1,000'], -3.5),
          ],
        },
        {
          say: r`The staircase for time: a day is twenty-four hours, an hour is sixty minutes, a minute is sixty seconds. There's just one rule: when we go down the staircase — from a bigger unit to a smaller one — we multiply, because we need more of the small units. When we go up, we divide.`,
          board: [
            { type: 'write', text: 'The staircase for time', color: BLUE },
            ...ladder(['day', 'h', 'min', 's'], ['×24', '×60', '×60'], 0.5),
            {
              type: 'write',
              text: 'Bigger → smaller: multiply; smaller → bigger: divide',
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now you. Three tonnes of cotton were loaded onto a lorry. How many kilograms is that?`,
          board: [{ type: 'write', text: r`$3 \text{ t} = \ ? \text{ kg}$`, color: RED }],
          check: {
            question: r`How many kilograms are $3 \text{ t}$?`,
            choices: [r`$3{,}000$`, '$300$', '$30$', r`$30{,}000$`],
            answerIndex: 0,
            explanation: r`$1 \text{ t} = 1{,}000 \text{ kg}$, so $3 \times 1{,}000 = 3{,}000 \text{ kg}$. ($300$ — a tonne was mixed up with a quintal: $3$ quintals $= 300$ kg; $30$ is the number of quintals.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}
To change an amount written with two units into the smaller unit, we change the bigger unit into the smaller one and add:
\[4 \text{ m } 25 \text{ cm} = 400 + 25 = 425 \text{ cm}, \qquad 2 \text{ hours } 15 \text{ min} = 120 + 15 = 135 \text{ min}.\]
The other way round, we divide with a remainder:
\[3{,}250 \text{ m} = 3 \text{ km } 250 \text{ m}, \qquad 200 \text{ min} = 3 \text{ hours } 20 \text{ min} \ (200 \div 60 = 3, \text{ remainder } 20).\]
\end{rule}`,
      steps: [
        {
          say: r`Now the rule. Let's write four metres twenty-five centimetres in centimetres. Four metres is four hundred centimetres, plus twenty-five makes four hundred and twenty-five centimetres. It's the same with time: two hours is one hundred and twenty minutes, plus fifteen makes one hundred and thirty-five minutes.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$4 \text{ m } 25 \text{ cm} = 400 + 25 = 425 \text{ cm}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$2$ hours $15$ min $= 120 + 15 = 135$ min`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`We need the other way round too. Three thousand, two hundred and fifty metres — how many kilometres and metres is that? Every thousand metres is one kilometre: three kilometres and two hundred and fifty metres. What about two hundred minutes? We divide two hundred by sixty with a remainder: three, remainder twenty. Three hours twenty minutes.`,
          board: [
            {
              type: 'write',
              text: r`$3{,}250 \text{ m} = 3 \text{ km } 250 \text{ m}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$200 \div 60 = 3$ (remainder $20$)`, color: BLUE },
            { type: 'write', text: r`$200$ min $= 3$ hours $20$ min`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Be careful: with time, when we change hours into minutes we multiply by sixty, not by a hundred! Two hours is one hundred and twenty minutes, not two hundred minutes. Think of a clock face: the minute hand goes round once — sixty minutes.`,
          board: [
            { type: 'write', text: r`$2$ hours $= 2 \times 60 = 120$ min ✓`, color: GREEN },
            { type: 'write', text: r`$2$ hours $= 200$ min ✗`, color: RED },
            ...clock(60, 0, -3.5),
          ],
        },
        {
          say: r`Let's check. Write five kilograms forty grams in grams. Don't forget the zero!`,
          board: [
            { type: 'write', text: r`$5 \text{ kg } 40 \text{ g} = \ ? \text{ g}$`, color: RED },
          ],
          check: {
            question: r`How many grams are $5 \text{ kg } 40 \text{ g}$?`,
            choices: [r`$5{,}040$`, '$540$', r`$5{,}400$`, r`$50{,}040$`],
            answerIndex: 0,
            explanation: r`$5 \text{ kg} = 5{,}000 \text{ g}$, $\ 5{,}000 + 40 = 5{,}040 \text{ g}$. ($540$ — the digits were put side by side; $5{,}400$ — $400$ instead of $40$; $50{,}040$ — as if $1 \text{ kg} = 10{,}000 \text{ g}$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Adding.} $3 \text{ m } 75 \text{ cm} + 2 \text{ m } 50 \text{ cm}$:
\begin{itemize}
\item each unit on its own: $5 \text{ m } 125 \text{ cm} = 6 \text{ m } 25 \text{ cm}$ ($100$ cm $= 1$ m was exchanged);
\item or in centimetres: $375 + 250 = 625 \text{ cm} = 6 \text{ m } 25 \text{ cm}$.
\end{itemize}
\textbf{Subtracting.} $5$ hours $10$ min $- \ 2$ hours $40$ min: $\ 10 < 40$, so we change $1$ hour into $60$ minutes: $4$ hours $70$ min $- \ 2$ hours $40$ min $= 2$ hours $30$ min. Or in minutes: $310 - 160 = 150$ min $= 2$ hours $30$ min.`,
      steps: [
        {
          say: r`Now let's add: three metres seventy-five centimetres plus two metres fifty centimetres. The metres on their own, the centimetres on their own: five metres one hundred and twenty-five centimetres. But a hundred centimetres is one metre! So it's six metres twenty-five centimetres.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$3 \text{ m } 75 \text{ cm} + 2 \text{ m } 50 \text{ cm}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$= 5 \text{ m } 125 \text{ cm} = 6 \text{ m } 25 \text{ cm}$`,
              color: GREEN,
            },
            { type: 'write', text: r`Check: $375 + 250 = 625 \text{ cm}$ ✓` },
          ],
        },
        {
          say: r`Now let's subtract: five hours ten minutes minus two hours forty minutes. We can't take forty minutes away from ten minutes. We take one hour and change it into sixty minutes: four hours seventy minutes. Now it's easy: four minus two is two hours, and seventy minus forty is thirty minutes.`,
          board: [
            { type: 'write', text: r`$5$ hours $10$ min $- \ 2$ hours $40$ min`, color: BLUE },
            { type: 'write', text: r`$= 4$ hours $70$ min $- \ 2$ hours $40$ min` },
            { type: 'write', text: r`$= 2$ hours $30$ min`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now you. What is one hour twenty minutes plus fifty minutes? Remember what to do when the minutes go over sixty.`,
          board: [{ type: 'write', text: r`$1$ hour $20$ min $+ \ 50$ min $= \ ?$`, color: RED }],
          check: {
            question: r`$1$ hour $20$ min $+ \ 50$ min $= \ ?$`,
            choices: [
              r`$2$ hours $10$ min`,
              r`$1$ hour $10$ min`,
              r`$2$ hours $70$ min`,
              r`$3$ hours $10$ min`,
            ],
            answerIndex: 0,
            explanation: r`$20 + 50 = 70$ min $= 1$ hour $10$ min; altogether $2$ hours $10$ min. ($1$ hour $10$ min — the exchanged hour wasn't added; $2$ hours $70$ min — the hour was counted, but the minutes weren't changed; $3$ hours $10$ min — one hour too many.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Bobur sat for $2$ hours $15$ min, and Sardor for $140$ min. Who sat for longer?
\end{example}
\begin{solution}
$2$ hours $15$ min $= 135$ min $< 140$ min — Sardor sat for longer.
\end{solution}
\begin{example}
Write $7 \text{ km } 80 \text{ m}$ in metres.
\end{example}
\begin{solution}
$7{,}000 + 80 = 7{,}080 \text{ m}$.
\end{solution}
\begin{example}
Write $4{,}500 \text{ kg}$ in tonnes and kilograms.
\end{example}
\begin{solution}
$4{,}500 \text{ kg} = 4 \text{ t } 500 \text{ kg}$.
\end{solution}
\begin{example}
How many minutes are there in one day?
\end{example}
\begin{solution}
$24 \times 60 = 1{,}440$ min.
\end{solution}
\begin{example}
A rope was $5$ m long. $1 \text{ m } 35 \text{ cm}$ was cut off it. How much is left?
\end{example}
\begin{solution}
$500 - 135 = 365 \text{ cm} = 3 \text{ m } 65 \text{ cm}$.
\end{solution}`,
      steps: [
        {
          say: r`Let's do some examples. The first one — let's settle the argument. Two hours fifteen minutes is one hundred and twenty plus fifteen — one hundred and thirty-five minutes. Sardor sat for one hundred and forty minutes. One hundred and thirty-five is less than one hundred and forty — Sardor sat there five minutes longer!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $2$ hours $15$ min $= 135$ min`, color: BLUE },
            { type: 'write', text: r`$135 < 140$ — Sardor sat for longer`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second one: write seven kilometres eighty metres in metres. Careful: eighty metres is a two-digit number, but the metres need three places.`,
          board: [
            {
              type: 'write',
              text: r`2) $7 \text{ km } 80 \text{ m} = \ ? \text{ m}$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`How many metres are $7 \text{ km } 80 \text{ m}$?`,
            choices: [r`$7{,}080$`, '$780$', r`$7{,}800$`, r`$70{,}080$`],
            answerIndex: 0,
            explanation: r`$7{,}000 + 80 = 7{,}080$ m. ($780$ — the digits were put side by side and a zero got lost; $7{,}800$ — $800$ instead of $80$; $70{,}080$ — as if $1 \text{ km} = 10{,}000 \text{ m}$.)`,
          },
        },
        {
          say: r`The third one: a warehouse has four thousand, five hundred kilograms of flour. Write this in tonnes and kilograms.`,
          board: [
            {
              type: 'write',
              text: r`3) $4{,}500 \text{ kg} = \ ? \text{ t} \ ? \text{ kg}$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`$4{,}500 \text{ kg}$ is:`,
            choices: [
              r`$4 \text{ t } 500 \text{ kg}$`,
              r`$45 \text{ t}$`,
              r`$450 \text{ t}$`,
              r`$4 \text{ t } 50 \text{ kg}$`,
            ],
            answerIndex: 0,
            explanation: r`Every $1{,}000 \text{ kg}$ is $1 \text{ t}$: $4{,}500 = 4 \times 1{,}000 + 500$. ($45$ and $450$ — as if a tonne were a hundred or ten kilograms; $4 \text{ t } 50 \text{ kg} = 4{,}050 \text{ kg}$.)`,
          },
        },
        {
          say: r`The fourth one: how many minutes are there in one day? We go two steps down the staircase: day — hours — minutes.`,
          board: [{ type: 'write', text: r`4) $1$ day $= 24$ hours $= \ ?$ min`, color: BLUE }],
          check: {
            question: 'How many minutes are there in one day?',
            choices: [r`$1{,}440$`, '$240$', '$84$', r`$2{,}400$`],
            answerIndex: 0,
            explanation: r`$24 \times 60 = 1{,}440$ min. ($240 = 24 \times 10$; $\ 84 = 24 + 60$; $\ 2{,}400 = 24 \times 100$ — as if an hour had $100$ min.)`,
          },
        },
        {
          say: r`The fifth one: a rope was five metres long. One metre thirty-five centimetres was cut off it. How much is left? It's easiest to change everything into centimetres.`,
          board: [
            {
              type: 'write',
              text: r`5) $5 \text{ m} - 1 \text{ m } 35 \text{ cm} = \ ?$`,
              color: BLUE,
            },
            { type: 'line', from: [-6, -3], to: [6, -3] },
            { type: 'line', from: [2.76, -3.4], to: [2.76, -2.6], color: RED },
            { type: 'point', at: [-2, -2.4], label: '?' },
            { type: 'point', at: [3, -2.4], label: '1 m 35 cm' },
          ],
          check: {
            question: 'How much is left?',
            choices: [
              r`$3 \text{ m } 65 \text{ cm}$`,
              r`$4 \text{ m } 65 \text{ cm}$`,
              r`$3 \text{ m } 35 \text{ cm}$`,
              r`$4 \text{ m } 35 \text{ cm}$`,
            ],
            answerIndex: 0,
            explanation: r`$500 - 135 = 365 \text{ cm} = 3 \text{ m } 65 \text{ cm}$; check: $365 + 135 = 500$ ✓. ($4 \text{ m } 65 \text{ cm}$ — the metre exchanged for centimetres wasn't taken away; in the other two, the centimetres were subtracted wrongly.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Working with time as if it were an ordinary number: thinking $1$ hour $= 100$ min and stopping at “$1$ hour $20$ min $+ \ 50$ min $= 1$ hour $70$ min”. $70$ min $= 1$ hour $10$ min, so the answer is $2$ hours $10$ min.
\end{remark}
\begin{remark}[Mistake 2]
Leaving out zeros: $3 \text{ km } 5 \text{ m} = 35 \text{ m}$ or $305 \text{ m}$ is \emph{wrong}. Correct: $3{,}000 + 5 = 3{,}005 \text{ m}$.
\end{remark}
\begin{remark}[Mistake 3]
Comparing numbers in different units: “$1{,}500 \text{ g} > 2 \text{ kg}$, because $1{,}500 > 2$” is \emph{wrong}: $2 \text{ kg} = 2{,}000 \text{ g} > 1{,}500 \text{ g}$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first is working with time as if it were an ordinary number. People leave seventy minutes in the minutes place. But an hour only has sixty minutes! Seventy minutes is one hour ten minutes. The second is losing zeros: three kilometres five metres isn't thirty-five metres, it's three thousand and five metres.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$1$ hour $70$ min ✗ $\quad 2$ hours $10$ min ✓`,
              color: RED,
            },
            { type: 'write', text: r`$3 \text{ km } 5 \text{ m} = 35 \text{ m}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$3 \text{ km } 5 \text{ m} = 3{,}005 \text{ m}$ ✓`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is comparing without looking at the units: people say one thousand, five hundred grams is more than two kilograms, because one thousand five hundred is bigger than two. No! Two kilograms is two thousand grams. Always change to the same unit first.`,
          board: [
            { type: 'write', text: r`$1{,}500 \text{ g} > 2 \text{ kg}$ ✗`, color: RED },
            { type: 'write', text: r`$1{,}500 \text{ g} < 2{,}000 \text{ g}$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`You be the judge. Only one of these four statements is correct. Which one? Check each one with the staircase.`,
          board: [{ type: 'write', text: 'Which statement is correct?', color: RED }],
          check: {
            question: 'Which statement is correct?',
            choices: [
              r`$3 \text{ km } 5 \text{ m} = 305 \text{ m}$`,
              r`$2 \text{ kg} = 200 \text{ g}$`,
              r`$1{,}500 \text{ g} > 2 \text{ kg}$`,
              r`$150$ min $= 2$ hours $30$ min`,
            ],
            answerIndex: 3,
            explanation: r`$150 \div 60 = 2$ (remainder $30$): $2$ hours $30$ min ✓. The others: $3 \text{ km } 5 \text{ m} = 3{,}005 \text{ m}$; $\ 2 \text{ kg} = 2{,}000 \text{ g}$; $\ 1{,}500 \text{ g} < 2{,}000 \text{ g}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Length: $1 \text{ km} = 1{,}000 \text{ m}$, $\ 1 \text{ m} = 10 \text{ dm} = 100 \text{ cm}$, $\ 1 \text{ cm} = 10 \text{ mm}$.
\item Mass: $1 \text{ t} = 10$ quintals $= 1{,}000 \text{ kg}$, $\ 1 \text{ kg} = 1{,}000 \text{ g}$.
\item Time: $1$ day $= 24$ hours, $\ 1$ hour $= 60$ min, $\ 1$ min $= 60$ seconds.
\item From a bigger unit to a smaller one — multiply; from a smaller unit to a bigger one — divide (the remainder is in the smaller unit).
\item Before comparing and calculating — the same unit.
\end{itemize}
\textbf{Coming next:} speed, time and distance; in Grade 5 — units with decimals.`,
      steps: [
        {
          say: r`Let's sum up. For length and mass we convert with ten, a hundred or a thousand; for time — with sixty and twenty-four. Going down the staircase, we multiply; going up, we divide. The remainder stays in the smaller unit. And before comparing — always the same unit.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'write',
              text: r`$1 \text{ km} = 1{,}000 \text{ m}$, $\ 1 \text{ t} = 1{,}000 \text{ kg}$`,
            },
            { type: 'write', text: r`$1$ day $= 24$ hours, $\ 1$ hour $= 60$ min` },
            {
              type: 'write',
              text: 'Bigger → smaller: multiply; smaller → bigger: divide',
              color: RED,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'The same unit first!', color: GREEN },
          ],
        },
        {
          say: r`At home, keep a note for one day of how long everything takes: sleep, school, play. Then change it all into minutes and add it up — do you get the one thousand, four hundred and forty minutes in a day? Well done, you worked brilliantly!`,
          board: [{ type: 'write', text: r`At home: your day $= 1{,}440$ min?`, color: GRAY }],
        },
      ],
    },
  ],
};
