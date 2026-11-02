import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 6. Ratio, proportion, direct and inverse proportion, scale — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s2',
  locale: 'en',
  grade: 6,
  plan: {
    title: 'Ratio and proportion',
    objectives: [
      'Write the ratio of two numbers, simplify it and share a number in a given ratio',
      'Find an unknown term using the key property of a proportion (ad = bc)',
      'Tell direct and inverse proportion apart and solve problems about them',
      'Use a scale to find distances on a map and in real life',
    ],
    prerequisites: [
      'Simplifying fractions',
      'Multiplying and dividing fractions',
      'Units of length: cm, m, km',
      'Decimals',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: division and fractions',
        goal: 'Refresh writing a division as a fraction and simplifying fractions',
        keyPoints: ['a ÷ b = a/b', 'Simplifying a fraction: 12/18 = 2/3'],
        exampleIdeas: ['6 ÷ 4 = 6/4 = 3/2', '12/18 = 2/3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'A recipe and a map — the need to change quantities in proportion',
        keyPoints: [
          '600 g of rice for plov for 3 people — how much for 5?',
          '3.2 cm on a map — how many km in real life?',
        ],
        exampleIdeas: ['600 ÷ 3 · 5 = 1000 g', '1 : 250,000'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'The taste of a fruit drink',
        goal: 'Students notice themselves that multiplying both quantities by the same number keeps the ratio the same',
        keyPoints: [
          '2 glasses of water : 1 glass of juice',
          '4 : 2, 6 : 3 — the taste does not change',
          'A ratio can be simplified like a fraction',
        ],
        exampleIdeas: ['2 : 1 = 4 : 2 = 6 : 3', '8 glasses of water → 4 glasses of juice'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Ratio and proportion',
        goal: 'Ratio, proportion, its key property and the rule for sharing a number in a ratio',
        keyPoints: [
          'a : b = a/b — how many times bigger a is than b (or what part of b it is)',
          'Proportion: a : b = c : d',
          'Key property: ad = bc',
          'Sharing a number in the ratio a : b: one part = number ÷ (a + b)',
        ],
        exampleIdeas: ['2 : 3 = 6 : 9, 2·9 = 3·6', '3 : x = 9 : 12 → x = 4'],
      },
      {
        id: 'proportionality',
        kind: 'theorem',
        title: 'Direct and inverse proportion',
        goal: 'Tell the two kinds of relationship apart and learn how to solve each',
        keyPoints: [
          'Direct: when one grows some number of times, the other grows the same number of times; y/x stays constant',
          'Inverse: when one grows some number of times, the other shrinks the same number of times; x·y stays constant',
          '“More — more” → direct, “more — less” → inverse',
        ],
        exampleIdeas: [
          '3 kg of apples cost 24,000 sum → 5 kg cost 40,000 sum',
          '6 workers take 10 days → 4 workers take 15 days',
        ],
      },
      {
        id: 'scale',
        kind: 'method',
        title: 'Scale',
        goal: 'The idea of scale, finding real and map distances, converting units',
        keyPoints: [
          '1 : n — 1 cm on the map is n cm in real life',
          'Real = map · n; map = real ÷ n',
          '1 km = 100,000 cm',
        ],
        exampleIdeas: ['1 : 100,000 → 1 cm = 1 km', '3.2 · 250,000 cm = 8 km'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: proportion → sharing in a ratio → inverse proportion → scale → area',
        keyPoints: [
          'The unknown term of a proportion',
          'Sharing a number in a ratio',
          'Speed and time — an inverse relationship',
          'A distance on a map',
          'The area of a field on a map — the scale gets squared',
        ],
        exampleIdeas: [
          'x : 12 = 5 : 4 → x = 15',
          '360 in the ratio 4 : 5 → 160 and 200',
          '60 km/h · 4 h; 80 km/h → 3 h',
          '1 : 250,000, 3.2 cm → 8 km',
          '1 : 50,000, 4 cm × 3 cm → 3 km²',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Solving an inverse relationship as a direct proportion',
          'Forgetting to convert cm to km when using a scale',
          'Multiplying an area by n instead of n²',
        ],
        exampleIdeas: ['6 workers 10 days → 4 workers 6 2/3 days ✗', '3 · 100,000 = 300,000 km ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the key ideas together and link them to the next topics',
        keyPoints: [
          'The ratio a : b is the fraction a/b, and in a proportion the product of the outer terms equals the product of the inner terms: ad = bc.',
          'In direct proportion the quantities grow by the same factor and their ratio stays constant; in inverse proportion their product stays constant.',
          'With a scale of 1 : n, the real distance is the map distance multiplied by n, and the units must always be converted correctly.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A division can always be written as a fraction:
\[ a \div b = \frac{a}{b}, \qquad 6 \div 4 = \frac{6}{4} = \frac{3}{2}. \]
\begin{rule}
If we divide the numerator and the denominator of a fraction by a common factor, the fraction is simplified, but its value does not change: $\frac{12}{18} = \frac{12 \div 6}{18 \div 6} = \frac{2}{3}$.
\end{rule}
Today's topic — \textbf{ratio} — is built on exactly these two ideas.`,
      steps: [
        {
          say: r`Hello! Today we will learn one of the topics used most often in everyday life — ratio and proportion. First let's recall: a division can be written as a fraction. Six divided by four is six over four, and if we simplify, three over two.`,
          board: [
            { type: 'write', text: 'Division = fraction', color: BLUE },
            { type: 'formula', latex: r`a \div b = \frac{a}{b}` },
            { type: 'write', text: r`$6 \div 4 = \frac{6}{4} = \frac{3}{2}$` },
          ],
        },
        {
          say: r`Let's also recall simplifying: if we divide the numerator and the denominator by the same number, the fraction doesn't change. Go on, simplify twelve eighteenths. Find the greatest common factor!`,
          board: [{ type: 'write', text: r`$\frac{12}{18} = \ ?$`, color: RED }],
          check: {
            question: r`Simplify the fraction $\frac{12}{18}$.`,
            choices: [r`$\frac{2}{3}$`, r`$\frac{3}{2}$`, r`$\frac{4}{6}$`, r`$\frac{6}{8}$`],
            answerIndex: 0,
            explanation: r`Divide $12$ and $18$ by $6$: $\frac{12}{18} = \frac{2}{3}$. $\frac{4}{6}$ is equal too, but it is not fully simplified yet.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[plov]
Mum puts $600$ g of rice into plov for $3$ people. With our guests there are now $5$ of us. How much rice is needed?
\end{example}
\begin{example}[map]
On a map the distance between two towns is $3.2$ cm. Under the map it says “$1 : 250{,}000$”. What is the real distance between the towns in kilometres?
\end{example}
In both questions the quantities change \textbf{in proportion}. Problems like these are solved using ratio and proportion.`,
      steps: [
        {
          say: r`A real-life question. Your mum puts six hundred grams of rice into plov for three people. Today guests came, and now there are five of you. How much rice do you need? Too much and the plov turns into porridge, too little and there won't be enough!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The plov problem', color: BLUE },
            { type: 'write', text: '3 people — 600 g of rice' },
            { type: 'write', text: '5 people — ? g', color: RED },
          ],
        },
        {
          say: r`The second question. On a map, two towns are three point two centimetres apart, and underneath it says one to two hundred and fifty thousand. How many kilometres apart are the towns in real life? Today we'll answer both questions.`,
          board: [
            { type: 'point', at: [-5, -4], label: 'A' },
            { type: 'point', at: [3, -2], label: 'B' },
            { type: 'line', from: [-5, -4], to: [3, -2], color: RED },
            { type: 'write', text: r`On the map $3.2$ cm, scale $1 : 250{,}000$` },
            { type: 'write', text: 'How many km in real life?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's make a fruit drink: $2$ glasses of water to $1$ glass of fruit juice. For more people, we multiply both quantities by the same number:
\begin{itemize}
\item $4$ glasses of water and $2$ glasses of juice — the same taste;
\item $6$ glasses of water and $3$ glasses of juice — the same taste;
\item $3$ glasses of water and $2$ glasses of juice — a \emph{different} taste (sweeter).
\end{itemize}
The taste is decided not by the quantities themselves but by their \textbf{ratio}: $\frac{2}{1} = \frac{4}{2} = \frac{6}{3} = 2$ — there is $2$ times as much water as juice.`,
      steps: [
        {
          say: r`Let's discover the pattern ourselves. If we add one glass of juice to two glasses of water, we get a tasty drink. If we need more, we add two glasses of juice to four glasses of water. Does the taste change? No, because we doubled both of them.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Water : juice', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -6],
                [-4, -6],
                [-4, -2],
                [-6, -2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-3, -6],
                [-1, -6],
                [-1, -2],
                [-3, -2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [2, -6],
                [4, -6],
                [4, -2],
                [2, -2],
              ],
            },
            { type: 'line', from: [-6, -4], to: [-4, -4], color: BLUE },
            { type: 'line', from: [-3, -4], to: [-1, -4], color: BLUE },
            { type: 'line', from: [2, -4], to: [4, -4], color: RED },
            { type: 'write', text: '2 glasses of water : 1 glass of juice' },
          ],
        },
        {
          say: r`Look at the table: two and one, four and two, six and three. Every time there is twice as much water as juice. Whether we divide two by one or four by two, we get two. This quotient is called a ratio.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2 : 1 = 4 : 2 = 6 : 3$`, color: GREEN },
            { type: 'write', text: r`$\frac{2}{1} = \frac{4}{2} = \frac{6}{3} = 2$` },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$3 : 2$ — a different taste!`, color: RED },
          ],
        },
        {
          say: r`So a ratio can be simplified and scaled up just like a fraction. Now you tell me: how many glasses of juice should we add to eight glasses of water so the taste stays the same?`,
          board: [{ type: 'write', text: r`$2 : 1 = 8 : \ ?$`, color: RED }],
          check: {
            question: r`The ratio of water to juice is $2 : 1$. How many glasses of juice are needed for $8$ glasses of water?`,
            choices: ['$4$', '$16$', '$7$', '$6$'],
            answerIndex: 0,
            explanation: r`The water was multiplied by $4$ ($2\cdot 4 = 8$), so the juice is multiplied by $4$ too: $1\cdot 4 = 4$ glasses.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
The quotient of two numbers is called their \textbf{ratio}: $a : b = \frac{a}{b}$. It shows how many times bigger $a$ is than $b$, or what part of $b$ it makes up.
\end{definition}
\begin{definition}
An equality of two ratios is called a \textbf{proportion}: $a : b = c : d$. Here $a$ and $d$ are the \textbf{outer terms} (extremes), and $b$ and $c$ are the \textbf{inner terms} (means).
\end{definition}
\begin{property}[key property of a proportion]
In a proportion the product of the outer terms equals the product of the inner terms:
\[ \frac{a}{b} = \frac{c}{d} \ \Longrightarrow\ a\cdot d = b\cdot c. \]
\end{property}
For example, $2 : 3 = 6 : 9$, because $2\cdot 9 = 3\cdot 6 = 18$. Finding an unknown term: $3 : x = 9 : 12 \Rightarrow 9x = 36 \Rightarrow x = 4$.
\begin{rule}[sharing a number in a ratio]
To share a number in the ratio $a : b$, divide it into $(a + b)$ equal parts, then multiply one part by $a$ and by $b$.
\end{rule}`,
      steps: [
        {
          say: r`Now the exact definitions. The quotient of two numbers is a ratio: the ratio of a to b, written as the fraction a over b. When two ratios are equal, we get a proportion. Look: a and d are on the outside — they are the outer terms; b and c are in the middle — the inner terms.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Ratio: $a : b = \frac{a}{b}$`, color: BLUE },
            { type: 'write', text: r`Proportion: $a : b = c : d$`, color: BLUE },
            { type: 'write', text: r`$a, d$ — outer terms; $b, c$ — inner terms` },
          ],
        },
        {
          say: r`The most important property of a proportion: the product of the outer terms equals the product of the inner terms. Let's check: two thirds equals six ninths; two times nine is eighteen, and three times six is also eighteen! With this property we can find any unknown term.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{a}{b} = \frac{c}{d} \ \Longrightarrow\ a\cdot d = b\cdot c`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$2 : 3 = 6 : 9$: $\ 2\cdot 9 = 3\cdot 6 = 18$`, color: GREEN },
          ],
        },
        {
          say: r`One more rule: sharing a number in a given ratio. For example, if the ratio is two to three, there are five parts in total: we divide the number by five to find one part. Now you find the unknown term in a proportion.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Ratio $a : b$: one part $=$ number $\div (a + b)$`,
              color: BLUE,
            },
            { type: 'underline', color: BLUE },
            { type: 'write', text: r`$3 : x = 9 : 12$, $\ x = \ ?$`, color: RED },
          ],
          check: {
            question: r`Find $x$ in the proportion $3 : x = 9 : 12$.`,
            choices: ['$4$', '$36$', '$6$', r`$\frac{9}{4}$`],
            answerIndex: 0,
            explanation: r`Key property: $9\cdot x = 3\cdot 12 = 36$, so $x = 36 \div 9 = 4$.`,
          },
        },
      ],
    },
    /* 5. proportionality */
    {
      materialLatex: r`\begin{definition}
Two quantities are \textbf{directly proportional} if, when one of them is multiplied by some number, the other is multiplied by the same number. Their ratio is then constant: $\frac{y}{x} = k$, that is $y = kx$.
\end{definition}
\begin{definition}
Two quantities are \textbf{inversely proportional} if, when one of them is multiplied by some number, the other is divided by the same number. Their product is then constant: $x\cdot y = k$.
\end{definition}
\begin{example}[direct]
$3$ kg of apples cost $24{,}000$ sum. How much do $5$ kg cost? One kg: $24{,}000 \div 3 = 8000$; $\ 5$ kg: $8000\cdot 5 = 40{,}000$ sum.
\end{example}
\begin{example}[inverse]
$6$ workers do a job in $10$ days. How many days will $4$ workers take? Amount of work: $6\cdot 10 = 60$ “worker-days”; $\ 60 \div 4 = 15$ days.
\end{example}
\begin{remark}
First decide the type of relationship: if it is “more — more”, it is direct proportion; if it is “more — less”, it is inverse proportion.
\end{remark}`,
      steps: [
        {
          say: r`Now two kinds of relationship. The more apples, the more money we pay: if three kilos cost twenty-four thousand, five kilos cost forty thousand sum. This is direct proportion: the quantities grow by the same factor, and their ratio stays the same. Our plov problem is the same: two hundred grams of rice per person, so a thousand grams for five people.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Direct: “more — more”', color: BLUE },
            { type: 'write', text: r`3 kg — $24{,}000$; 1 kg — $8000$; 5 kg — $40{,}000$` },
            { type: 'write', text: r`Plov: $600 \div 3\cdot 5 = 1000$ g`, color: GREEN },
            { type: 'write', text: r`$\frac{y}{x} = k$ — constant`, color: RED },
          ],
        },
        {
          say: r`Now a different situation. The more workers there are, the faster the job is finished. If six workers take ten days, the whole job is sixty worker-days. Divide by four workers — fifteen days. This is inverse proportion: the product stays the same.`,
          board: [
            { type: 'write', text: 'Inverse: “more — less”', color: BLUE },
            { type: 'write', text: r`$6\cdot 10 = 60$ worker-days` },
            { type: 'write', text: r`$60 \div 4 = 15$ days`, color: GREEN },
            { type: 'write', text: r`$x\cdot y = k$ — constant`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. Four pumps fill a pool in nine hours. How many hours will six pumps take? Think first: if there are more pumps, does the time go up or down?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4 pumps — 9 hours; 6 pumps — ? hours', color: RED },
          ],
          check: {
            question: r`$4$ pumps fill a pool in $9$ hours. How many hours will $6$ pumps take?`,
            choices: ['$6$ hours', r`$13.5$ hours`, '$9$ hours', '$4$ hours'],
            answerIndex: 0,
            explanation: r`Inverse proportion: $4\cdot 9 = 36$, $\ 36 \div 6 = 6$ hours. $13.5$ is the mistake of solving it as a direct proportion.`,
          },
        },
      ],
    },
    /* 6. scale */
    {
      materialLatex: r`\begin{definition}
The ratio of a length on a map or drawing to the real length is called the \textbf{scale}. A scale of $1 : n$ means that $1$ cm on the map is $n$ cm in real life.
\end{definition}
\begin{rule}
\[ \text{real distance} = \text{map distance}\cdot n, \qquad \text{map distance} = \text{real distance} \div n. \]
\end{rule}
Units: $1$ m $= 100$ cm, $\ 1$ km $= 1000$ m $= 100{,}000$ cm. For example, at a scale of $1 : 100{,}000$, $1$ cm $= 100{,}000$ cm $= 1$ km.
\begin{example}
The scale is $1 : 250{,}000$, and the map shows $3.2$ cm. Real distance: $3.2\cdot 250{,}000 = 800{,}000$ cm $= 8$ km.
\end{example}`,
      steps: [
        {
          say: r`Now scale — a ratio on a map. A scale of one to n means that one centimetre on the map is n centimetres in real life. For example, at a scale of one to one hundred thousand, one centimetre is a hundred thousand centimetres, which is exactly one kilometre.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Scale $1 : n$: 1 cm on map $=$ $n$ cm in real life`,
              color: BLUE,
            },
            { type: 'write', text: r`$1$ km $= 100{,}000$ cm`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$1 : 100{,}000$: $\ 1$ cm $\to 1$ km` },
          ],
        },
        {
          say: r`Now let's solve the towns problem. We multiply the map distance by n: three point two times two hundred and fifty thousand is eight hundred thousand centimetres. We divide by a hundred thousand to convert to kilometres — eight kilometres.`,
          board: [
            { type: 'write', text: r`Real $=$ map $\cdot\ n$`, color: BLUE },
            { type: 'box', color: RED },
            { type: 'write', text: r`$3.2\cdot 250{,}000 = 800{,}000$ cm` },
            { type: 'write', text: r`$800{,}000$ cm $= 8$ km`, color: GREEN },
          ],
        },
        {
          say: r`Now you have a go. The scale is one to two hundred thousand, and the map shows five centimetres. What is the real distance in kilometres? Don't forget to convert centimetres to kilometres!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1 : 200{,}000$, map $5$ cm. How many km?`, color: RED },
          ],
          check: {
            question: r`The scale is $1 : 200{,}000$. A distance of $5$ cm on the map is how many km in real life?`,
            choices: ['$10$ km', '$1$ km', '$100$ km', '$40$ km'],
            answerIndex: 0,
            explanation: r`$5\cdot 200{,}000 = 1{,}000{,}000$ cm $= 10$ km (because $1$ km $= 100{,}000$ cm).`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Find $x$ in the proportion $x : 12 = 5 : 4$.
\end{example}
\begin{solution}
$4x = 12\cdot 5 = 60$, $\ x = 15$. Check: $15 : 12 = \frac{5}{4}$.
\end{solution}
\begin{example}
Share $360$ in the ratio $4 : 5$.
\end{example}
\begin{solution}
In total $4 + 5 = 9$ parts; one part is $360 \div 9 = 40$. The shares: $4\cdot 40 = 160$ and $5\cdot 40 = 200$.
\end{solution}
\begin{example}[speed and time]
A car covered a route in $4$ hours at $60$ km/h. How many hours would it take at $80$ km/h?
\end{example}
\begin{solution}
If the speed goes up, the time goes down — inverse proportion. Distance: $60\cdot 4 = 240$ km; $\ 240 \div 80 = 3$ hours.
\end{solution}
\begin{example}[exam level]
On a map with a scale of $1 : 50{,}000$, a rectangular field measures $4$ cm $\times\ 3$ cm. What is the real area of the field in km$^2$?
\end{example}
\begin{solution}
Real sides: $4\cdot 50{,}000 = 200{,}000$ cm $= 2$ km, $\ 3\cdot 50{,}000 = 150{,}000$ cm $= 1.5$ km. Area: $2\cdot 1.5 = 3$ km$^2$. Careful: the area on the map is $12$ cm$^2$, and the real area is $50{,}000^2$ times bigger — for areas, the scale gets squared.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first: x is to twelve as five is to four. By the key property, four x equals twelve times five, sixty. So x is fifteen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x : 12 = 5 : 4$`, color: BLUE },
            { type: 'write', text: r`$4x = 12\cdot 5 = 60$` },
            { type: 'write', text: r`$x = 60 \div 4 = 15$`, color: GREEN },
          ],
        },
        {
          say: r`The second: we share three hundred and sixty in the ratio four to five. There are nine parts in total, and one part is forty. Four parts make one hundred and sixty, five parts make two hundred. Let's check: they add up to three hundred and sixty — correct!`,
          board: [
            { type: 'write', text: r`2) $360$ in the ratio $4 : 5$`, color: BLUE },
            { type: 'write', text: r`$4 + 5 = 9$ parts; $\ 360 \div 9 = 40$` },
            { type: 'write', text: r`$4\cdot 40 = 160$, $\ 5\cdot 40 = 200$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third: speed and time. If the speed goes up, the time goes down — so it's inverse proportion. First we find the distance: sixty times four, two hundred and forty kilometres. Divide it by eighty — three hours.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $60$ km/h — $4$ h; $80$ km/h — ?`, color: BLUE },
            { type: 'write', text: 'Speed goes up → time goes down: inverse' },
            { type: 'write', text: r`$60\cdot 4 = 240$ km; $\ 240 \div 80 = 3$ h`, color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem: the area of a field on a map. We convert each side to its real size separately: four centimetres is two kilometres, three centimetres is one and a half kilometres. The area is three square kilometres. See, you can't just multiply the area by the scale once!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $1 : 50{,}000$, field $4$ cm $\times\ 3$ cm`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -7],
                [4, -7],
                [4, -1],
                [-4, -1],
              ],
            },
            { type: 'write', text: r`$4\cdot 50{,}000 = 200{,}000$ cm $= 2$ km` },
            { type: 'write', text: r`$3\cdot 50{,}000 = 150{,}000$ cm $= 1.5$ km` },
            { type: 'write', text: r`$A = 2\cdot 1.5 = 3$ km$^2$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now you: on a map two villages are four centimetres apart, and in real life they are twenty kilometres apart. What is the scale of the map? First convert kilometres to centimetres.`,
          board: [{ type: 'write', text: r`Map $4$ cm, real $20$ km. $1 : n$?`, color: RED }],
          check: {
            question: r`On the map $4$ cm, in real life $20$ km. Find the scale.`,
            choices: [r`$1 : 500{,}000$`, r`$1 : 5000$`, r`$1 : 80$`, r`$1 : 50{,}000$`],
            answerIndex: 0,
            explanation: r`$20$ km $= 2{,}000{,}000$ cm; $\ n = 2{,}000{,}000 \div 4 = 500{,}000$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Solving an inverse relationship as a direct proportion: “$6$ workers — $10$ days, $4$ workers — $\frac{10\cdot 4}{6} = 6\frac{2}{3}$ days” is \emph{wrong}: with fewer workers the job takes longer! Correct: $6\cdot 10 \div 4 = 15$ days.
\end{remark}
\begin{remark}[Mistake 2]
Forgetting to convert units: $1 : 100{,}000$, $3$ cm $\to$ “$300{,}000$ km” is \emph{wrong}. $300{,}000$ is in centimetres: $300{,}000$ cm $= 3$ km.
\end{remark}
\begin{remark}[Mistake 3]
Multiplying an area by the scale only once. Each dimension is enlarged $n$ times, so the area is enlarged $n^2$ times.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The most dangerous one: solving an inverse relationship as a direct proportion. If six workers take ten days, people say four workers will take a bit over six days. But can fewer workers finish faster? No! The correct answer is fifteen days.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$4$ workers: $\frac{10\cdot 4}{6} = 6\frac{2}{3}$ days ✗`,
              color: RED,
            },
            { type: 'write', text: r`$6\cdot 10 \div 4 = 15$ days ✓`, color: GREEN },
            { type: 'write', text: 'Ask first: more — more, or more — less?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The second mistake: forgetting the units when using a scale. People multiply three centimetres by a hundred thousand and write three hundred thousand kilometres — that's almost the distance from the Earth to the Moon! Actually it's centimetres, that is three kilometres. The third mistake: multiplying an area by the scale only once.`,
          board: [
            { type: 'write', text: r`$3\cdot 100{,}000 = 300{,}000$ km ✗`, color: RED },
            { type: 'write', text: r`$300{,}000$ cm $= 3$ km ✓`, color: GREEN },
            { type: 'write', text: r`Area: $n^2$ times bigger, not $n$`, color: RED },
          ],
        },
        {
          say: r`Now test yourself. Three lorries carry a load in eight hours. How many hours will four lorries take? Decide the type of relationship first!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3 lorries — 8 hours; 4 lorries — ?', color: RED },
          ],
          check: {
            question: r`$3$ lorries carry a load in $8$ hours. How many hours will $4$ lorries take?`,
            choices: ['$6$ hours', r`$10\frac{2}{3}$ hours`, '$32$ hours', '$7$ hours'],
            answerIndex: 0,
            explanation: r`More lorries means less time — inverse: $3\cdot 8 = 24$, $\ 24 \div 4 = 6$ hours.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ratio: $a : b = \frac{a}{b}$; proportion: $a : b = c : d$, key property $ad = bc$.
\item Sharing a number in the ratio $a : b$: one part $=$ number $\div (a + b)$.
\item Direct proportion: $\frac{y}{x}$ is constant; inverse proportion: $x\cdot y$ is constant.
\item Scale $1 : n$: real $=$ map $\cdot\ n$; $1$ km $= 100{,}000$ cm; areas $n^2$ times.
\end{itemize}
\textbf{Coming next:} percentage problems, the linear function $y = kx$, similar figures.`,
      steps: [
        {
          say: r`Let's sum up. A ratio is a quotient; a proportion is an equality of two ratios, and in it the product of the outer terms equals the product of the inner terms. In direct proportion the ratio stays constant, in inverse proportion the product does. And with a scale we multiply the map distance by n.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`a : b = c : d \ \Longrightarrow\ ad = bc` },
            { type: 'write', text: r`Direct: $\frac{y}{x} = k$; inverse: $x\cdot y = k$` },
            { type: 'write', text: r`Scale $1 : n$: real $=$ map $\cdot\ n$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Today we solved problems about a plov recipe, a fruit drink, workers and a map. Remember: in every problem, first decide the type of relationship. In the next lessons you'll need this for percentages and the linear function. Well done!`,
          board: [
            { type: 'write', text: r`Plov: $1000$ g of rice for $5$ people`, color: GREEN },
            { type: 'write', text: r`Map: $8$ km`, color: GREEN },
            { type: 'write', text: 'Next: percentages, $y = kx$, similarity' },
          ],
        },
      ],
    },
  ],
};
