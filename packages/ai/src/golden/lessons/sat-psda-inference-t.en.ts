import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];

/**
 * An interval estimate drawn on a horizontal scale (1 grid unit = 1 percentage point, x = value - c):
 * the segment from lo to hi at height y, with the estimate and both ends labelled.
 */
const interval = (c: number, est: number, m: number, y: number, color: string) => [
  { type: 'line' as const, from: [est - m - c, y] as P, to: [est + m - c, y] as P, color },
  { type: 'point' as const, at: [est - m - c, y] as P, label: `${est - m}%` },
  { type: 'point' as const, at: [est - c, y] as P, label: `${est}%` },
  { type: 'point' as const, at: [est + m - c, y] as P, label: `${est + m}%` },
];

/** Digital SAT. Inference from sample statistics: estimates, margin of error, sample size — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-psda-inference-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Inference from Samples and Margin of Error (Digital SAT)',
    objectives: [
      'Distinguish a population from a sample and a parameter from a statistic',
      'Estimate a population count or total from a random sample: estimate $=$ sample proportion $\\times$ population size',
      'Interpret a margin of error as an interval of plausible values for a population parameter',
      'Explain how the sample size affects the margin of error, and compare two estimates using their intervals',
      'Avoid SAT traps: intervals about individuals, "certainly", bias that a big sample cannot fix',
    ],
    prerequisites: ['Percentages', 'Ratios and proportions', 'Mean of a data set'],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: a percent of a number',
        goal: 'Refresh scaling a fraction or percent up to a large whole',
        keyPoints: ['$p\\%$ of $N$ is $\\frac{p}{100} \\cdot N$'],
        exampleIdeas: ['$30\\%$ of $2000 = 600$', '$\\frac{1}{4}$ of $1200 = 300$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How can 1000 people speak for a million?',
        goal: 'A poll shows why we sample and why the answer is an estimate with an error',
        keyPoints: [
          'Asking everyone is too expensive',
          'A random sample is a small copy of the population',
        ],
        exampleIdeas: ['$1000$ voters out of $2$ million'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Population, sample and estimates',
        goal: 'Define the key terms and estimate a population count from a random sample',
        keyPoints: [
          'Population and parameter; sample and statistic',
          'Random sampling makes the sample representative',
          'Estimate $=$ sample proportion $\\times$ population size',
        ],
        exampleIdeas: ['$20$ of $80$ sampled students play chess; $1200$ students: $300$'],
      },
      {
        id: 'margin',
        kind: 'theorem',
        title: 'Margin of error',
        goal: 'Turn an estimate with a margin of error into an interval of plausible values',
        keyPoints: [
          'Estimate $\\pm$ margin of error gives an interval',
          'Values inside are plausible for the population',
          'Plausible does not mean certain',
        ],
        exampleIdeas: ['$52\\% \\pm 3\\%$: from $49\\%$ to $55\\%$', '$46\\% \\pm 4\\%$'],
      },
      {
        id: 'size',
        kind: 'method',
        title: 'What changes the margin of error',
        goal: 'See that larger random samples give smaller margins of error, and that size does not fix bias',
        keyPoints: [
          'Larger sample: smaller margin of error',
          'More variable data: larger margin of error',
          'A biased sample stays biased however large it is',
        ],
        exampleIdeas: ['$n = 400$ versus $n = 1600$'],
      },
      {
        id: 'compare',
        kind: 'method',
        title: 'Comparing two estimates',
        goal: 'Decide whether two estimates show a real difference by checking whether their intervals overlap',
        keyPoints: [
          'Overlapping intervals: no convincing difference',
          'Separate intervals: evidence of a difference',
        ],
        exampleIdeas: ['$48\\% \\pm 3\\%$ versus $44\\% \\pm 3\\%$'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: estimate a count → interval of counts → a sample mean → the effect of sample size',
        keyPoints: [
          'Count estimate from a sample proportion',
          'Margin of error turned into a range of counts',
          'An interval for a population mean',
          'Changing the sample size',
        ],
        exampleIdeas: [
          '$45$ of $150$ residents, $6000$ in town: $1800$',
          '$62\\% \\pm 4\\%$ of $5000$: $2900$ to $3300$',
          'apples: mean $150$ g $\\pm 6$ g',
          '$n = 400 \\to 1600$: margin about halves',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the classic inference errors and how to avoid them',
        keyPoints: [
          'The interval is about the population parameter, not individuals',
          'Plausible, not certain',
          'A larger biased sample is still biased',
          'Results apply only to the sampled population',
        ],
        exampleIdeas: ['"every apple weighs $144$ to $156$ g" ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the inference toolkit',
        keyPoints: [
          'A statistic from a random sample estimates the corresponding population parameter, so a population count is estimated by the sample proportion times the population size.',
          'An estimate plus or minus its margin of error gives an interval of plausible values for the population parameter, not a guarantee and not a statement about individuals.',
          'Larger random samples give smaller margins of error, overlapping intervals do not show a convincing difference, and no sample size can fix a biased sampling method.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{rule}
\[ p\% \text{ of } N = \frac{p}{100} \cdot N, \qquad \frac{a}{b} \text{ of } N = \frac{a}{b} \cdot N. \]
\end{rule}
\begin{example}
$30\%$ of $2000$ is $0.3 \cdot 2000 = 600$; $\frac{1}{4}$ of $1200$ is $300$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Today's topic sounds advanced — statistical inference — but the arithmetic is the percent arithmetic you already know. Warm-up: $30\%$ of 2000 is $0.3 \cdot 2000 = 600$. And a quarter of 1200 is 300. Inference is exactly this: take a fraction measured in a small group and apply it to a big one.`,
          board: [
            { type: 'write', text: 'Inference from samples', color: BLUE },
            { type: 'write', text: r`$30\%$ of $2000 = 0.3 \cdot 2000 = 600$` },
            { type: 'write', text: r`$\frac{1}{4}$ of $1200 = 300$` },
          ],
        },
        {
          say: r`One more to get the reflex going. Convert the fraction first, then scale.`,
          board: [{ type: 'write', text: r`$\frac{18}{60}$ of $5000 = \ ?$`, color: BLUE }],
          check: {
            question: r`What is $\frac{18}{60}$ of $5000$?`,
            choices: [r`$1500$`, r`$300$`, r`$3000$`, r`$15000$`],
            answerIndex: 0,
            explanation: r`$\frac{18}{60} = 0.3$, and $0.3 \cdot 5000 = 1500$. The other choices misplace the decimal point or use the wrong whole: $300$ is $0.3 \cdot 1000$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A city has about $2$ million voters. A polling company asks a \emph{random} sample of $1000$ of them about a new law, and $52\%$ say they support it. The company reports: "$52\%$ support, with a margin of error of $3$ percentage points."
\end{example}
\begin{remark}
Asking every voter would be slow and expensive. A random sample works because every voter had the same chance to be chosen, so the sample tends to look like the whole population. But a different sample would give a slightly different percent, so the result is an \emph{estimate} with a margin of error.
\end{remark}`,
      steps: [
        {
          say: r`A city has 2 million voters. A polling company asks just 1000 of them — chosen at random — and $52\%$ support a new law. How can 1000 people speak for 2 million? Because a random sample is like a small copy of the population: every voter had the same chance to be picked.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`population: $2\,000\,000$ voters`, color: BLUE },
            { type: 'write', text: r`random sample: $1000$; $52\%$ support` },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'circle', center: [2, -1], r: 1.5 },
            { type: 'point', at: [-3, 3], label: 'population' },
            { type: 'point', at: [1.5, -1], label: 'sample' },
          ],
        },
        {
          say: r`But another random 1000 would give a slightly different percent — maybe $51\%$, maybe $54\%$. So the poll does not say "exactly $52\%$". It says "$52\%$, plus or minus 3 points". Understanding that plus-or-minus is the heart of today's lesson.`,
          board: [
            { type: 'write', text: r`another sample: $51\%$? $54\%$?` },
            { type: 'write', text: r`report: $52\% \pm 3\%$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
\begin{itemize}
\item The \textbf{population} is the whole group we want to know about; a number describing it (such as the true percent) is a \textbf{parameter}.
\item A \textbf{sample} is the part of the population actually observed; a number computed from it (such as the sample percent) is a \textbf{statistic}.
\item In a \textbf{random sample} every member of the population has the same chance of being selected. Then the sample statistic is a reasonable estimate of the population parameter.
\end{itemize}
\end{definition}
\begin{rule}[estimating a count]
\[ \text{estimate} = \text{sample proportion} \times \text{population size}. \]
\end{rule}
\begin{example}
A random sample of $80$ of the $1200$ students at a school was surveyed, and $20$ said they play chess. The sample proportion is $\frac{20}{80} = \frac{1}{4}$, so about $\frac{1}{4} \cdot 1200 = 300$ students at the school play chess.
\end{example}`,
      steps: [
        {
          say: r`The vocabulary. The population is everyone we care about; its true value — say, the true percent of supporters — is called a parameter. The sample is the group we actually asked; its value is a statistic. With random sampling, the statistic is a fair estimate of the parameter.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'population → parameter (unknown)', color: BLUE },
            { type: 'write', text: 'sample → statistic (computed)', color: BLUE },
            { type: 'write', text: 'random sample: statistic estimates parameter', color: GREEN },
          ],
        },
        {
          say: r`The most common SAT inference question: estimate a count. The rule: sample proportion times population size. 80 of the 1200 students at a school were chosen at random; 20 of them play chess. The proportion is $\frac{20}{80}$, one quarter, so about 300 students at the school play chess.`,
          board: [
            {
              type: 'formula',
              latex: r`\text{estimate} = \text{sample proportion} \times \text{population}`,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\frac{20}{80} = \frac{1}{4}$; $\frac{1}{4} \cdot 1200 = 300$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Your turn. Notice that the question gives three numbers; decide which two make the proportion.`,
          board: [{ type: 'write', text: r`$45$ of $150$ sampled; town of $6000$`, color: BLUE }],
          check: {
            question: r`A random sample of $150$ of the $6000$ residents of a town was surveyed, and $45$ said they ride a bicycle to work. Based on the sample, about how many residents of the town ride a bicycle to work?`,
            choices: [r`$1800$`, r`$45$`, r`$4200$`, r`$2000$`],
            answerIndex: 0,
            explanation: r`The sample proportion is $\frac{45}{150} = 0.3$, and $0.3 \cdot 6000 = 1800$. The choice $4200$ is the estimate for residents who do NOT ride a bicycle.`,
          },
        },
      ],
    },
    /* 4. margin of error */
    {
      materialLatex: r`\begin{definition}
If a sample estimate is $\hat p$ with a \textbf{margin of error} $m$, then the interval
\[ \hat p - m \ \text{ to } \ \hat p + m \]
contains the \textbf{plausible values} of the population parameter.
\end{definition}
\begin{example}
$52\% \pm 3\%$: plausible values of the true percent are from $49\%$ to $55\%$. A value such as $50\%$ is plausible; $57\%$ is not.
\end{example}
\begin{remark}
"Plausible" is not "certain": the true value is \emph{likely} to be in the interval, but it is not guaranteed. On the SAT, prefer answer choices with words like "plausible" or "likely".
\end{remark}`,
      steps: [
        {
          say: r`Now the margin of error. An estimate $\hat p$ with a margin of error $m$ gives an interval from $\hat p - m$ to $\hat p + m$. For our poll: $52\%$ plus or minus 3, so from $49\%$ to $55\%$. Every value in that interval is a plausible value of the true percent.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\hat p - m \ \ \text{to} \ \ \hat p + m` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$52\% \pm 3\%$: from $49\%$ to $55\%$`, color: GREEN },
            { type: 'line', from: [-7, -3], to: [7, -3] },
            ...interval(52, 52, 3, -3, GREEN),
          ],
        },
        {
          say: r`Notice something interesting: $49\%$ is inside the interval. So it is plausible that LESS than half of all voters support the law, even though the sample said $52\%$. That is why careful pollsters say "plausible", "likely" — never "certainly" or "exactly".`,
          board: [
            { type: 'write', text: r`$49\%$ is plausible: majority NOT certain`, color: RED },
            { type: 'write', text: 'say "plausible", never "certainly"', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Your turn: build the interval first, then test each choice.`,
          board: [{ type: 'write', text: r`$46\% \pm 4\%$: plausible true value?`, color: BLUE }],
          check: {
            question: r`Based on a random sample, an estimated $46\%$ of residents support a new park, with a margin of error of $4\%$. Which of the following is a plausible value for the true percentage of residents who support the park?`,
            choices: [r`$49\%$`, r`$38\%$`, r`$51\%$`, r`$55\%$`],
            answerIndex: 0,
            explanation: r`The interval is $46 - 4 = 42\%$ to $46 + 4 = 50\%$. Only $49\%$ lies inside it; $38\%$ is below and $51\%$, $55\%$ are above.`,
          },
        },
      ],
    },
    /* 5. sample size */
    {
      materialLatex: r`\begin{theorem}[what affects the margin of error]
For random samples collected in the same way:
\begin{itemize}
\item a \textbf{larger} sample gives a \textbf{smaller} margin of error (a more precise estimate);
\item data with more variability give a larger margin of error.
\end{itemize}
\end{theorem}
\begin{remark}
Roughly, the margin of error is proportional to $\frac{1}{\sqrt{n}}$: making the sample $4$ times as large about halves the margin of error. The SAT asks only for the direction of the change.
\end{remark}
\begin{remark}[bias]
The margin of error measures only the random variation between samples. If the sampling method is biased (for example, only volunteers answer), a larger sample does not make the estimate trustworthy.
\end{remark}`,
      steps: [
        {
          say: r`What makes the margin of error smaller? A bigger random sample: the more people you ask, the less the result jumps from sample to sample. A rule of thumb: four times the sample, about half the margin. And data that vary a lot give a bigger margin.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'larger sample → SMALLER margin of error', color: GREEN },
            { type: 'box', color: GREEN },
            { type: 'write', text: r`$n \times 4$ → margin about $\div 2$` },
            { type: 'write', text: 'more variability → larger margin' },
          ],
        },
        {
          say: r`One warning: the margin of error measures only random luck, not bad methods. If a website poll lets anyone vote, a million votes are still not representative. A bigger biased sample is just a bigger mistake. Now answer the classic SAT question.`,
          board: [
            { type: 'write', text: 'biased method: size does NOT help', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`A researcher surveyed a random sample of $400$ people. If the researcher had used the same method with a random sample of $1600$ people, how would the margin of error most likely change?`,
            choices: [
              'It would be smaller.',
              'It would be larger.',
              'It would stay the same.',
              'It would become zero.',
            ],
            answerIndex: 0,
            explanation: r`A larger random sample estimates the population more precisely, so the margin of error decreases (here roughly by half). It cannot become zero unless the whole population is surveyed.`,
          },
        },
      ],
    },
    /* 6. comparing estimates */
    {
      materialLatex: r`\begin{rule}[comparing two estimates]
Write each estimate as an interval of plausible values.
\begin{itemize}
\item If the intervals \textbf{overlap}, the data do not give convincing evidence of a difference between the two population values.
\item If the intervals do \textbf{not} overlap, there is evidence of a real difference.
\end{itemize}
\end{rule}
\begin{example}
Candidate A: $48\% \pm 3\%$ ($45\%$ to $51\%$); candidate B: $44\% \pm 3\%$ ($41\%$ to $47\%$). The intervals overlap from $45\%$ to $47\%$, so the poll does not show that A is really ahead.
\end{example}`,
      steps: [
        {
          say: r`A typical news headline: "Candidate A leads, $48\%$ to $44\%$", each with a margin of 3 points. Draw both intervals. A: from 45 to 51. B: from 41 to 47. They overlap between 45 and 47 — so it is plausible that, in the whole population, B is actually ahead. The poll does not show a real lead.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`A: $48\% \pm 3\%$; B: $44\% \pm 3\%$`, color: BLUE },
            ...interval(46, 48, 3, 0, BLUE),
            ...interval(46, 44, 3, -3, RED),
            { type: 'write', text: 'intervals overlap → no convincing lead', color: RED },
          ],
        },
        {
          say: r`Now you decide, with the same idea: write both intervals, then look for an overlap.`,
          board: [
            { type: 'write', text: r`town X: $61\% \pm 2\%$; town Y: $55\% \pm 2\%$`, color: BLUE },
          ],
          check: {
            question: r`Random samples estimate that $61\%$ of households in town X and $55\%$ in town Y recycle, each with a margin of error of $2\%$. Which conclusion is best supported?`,
            choices: [
              'The true percent is plausibly higher in town X than in town Y.',
              'The two towns plausibly have the same true percent.',
              'Exactly 6% more households recycle in town X.',
              'No conclusion is possible because the margins of error are equal.',
            ],
            answerIndex: 0,
            explanation: r`Town X: $59\%$ to $63\%$; town Y: $53\%$ to $57\%$. The intervals do not overlap, so there is evidence that town X really has a higher percent. "Exactly" is too strong for an estimate.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
A random sample of $150$ of $6000$ residents: $45$ ride a bicycle. Estimate: $\frac{45}{150} \cdot 6000 = 0.3 \cdot 6000 = 1800$ residents.
\end{example}
\begin{example}
A random sample shows that $62\%$ of the $5000$ households in a city have a pet, with a margin of error of $4\%$. Plausible percents: $58\%$ to $66\%$, so plausible numbers of households: $0.58 \cdot 5000 = 2900$ to $0.66 \cdot 5000 = 3300$.
\end{example}
\begin{example}
A random sample of $50$ apples from an orchard has a mean weight of $150$ grams, with a margin of error of $6$ grams. It is plausible that the mean weight of \emph{all} apples in the orchard is between $144$ and $156$ grams. This says nothing about the weight of an individual apple.
\end{example}
\begin{example}[SAT hard]
Survey A used a random sample of $400$ people and survey B a random sample of $1600$ people from the same population, with the same method. Survey B is expected to have the smaller margin of error, about half of survey A's.
\end{example}`,
      steps: [
        {
          say: r`The example ladder. First, a quick one from before: 45 of 150 sampled residents ride a bicycle, town of 6000. Proportion 0.3, so about 1800 residents. Second, harder: $62\%$ of 5000 households have a pet, margin of error $4\%$. Make the interval of percents first: 58 to 66.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\frac{45}{150} \cdot 6000 = 0.3 \cdot 6000 = 1800$`,
              color: GREEN,
            },
            { type: 'write', text: r`2) $62\% \pm 4\%$ of $5000$ households`, color: BLUE },
            { type: 'write', text: r`percents: $58\%$ to $66\%$` },
          ],
        },
        {
          say: r`Now convert both ends into households: $0.58 \cdot 5000 = 2900$ and $0.66 \cdot 5000 = 3300$. So the plausible number of pet-owning households is from 2900 to 3300. Which choice fits?`,
          board: [
            { type: 'write', text: r`$0.58 \cdot 5000 = 2900$, $0.66 \cdot 5000 = 3300$` },
            { type: 'write', text: r`plausible: $2900$ to $3300$ households`, color: GREEN },
          ],
          check: {
            question: r`A random sample shows that $62\%$ of the $5000$ households in a city have a pet, with a margin of error of $4\%$. Which of the following is a plausible number of households in the city that have a pet?`,
            choices: [r`$3200$`, r`$2800$`, r`$3400$`, r`$3100 \pm 200$ exactly`],
            answerIndex: 0,
            explanation: r`The plausible range is $2900$ to $3300$ households, and only $3200$ lies in it. $2800$ and $3400$ are outside, and an estimate is never "exact".`,
          },
        },
        {
          say: r`Third: a sample statistic can be a mean, too. A random sample of 50 apples has a mean weight of 150 grams, margin of error 6 grams. Plausible values for the mean weight of ALL apples in the orchard: 144 to 156 grams. Careful: the interval is about the population mean, not about each apple.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $50$ apples: mean $150$ g, margin $6$ g`, color: BLUE },
            { type: 'write', text: r`population MEAN: $144$ to $156$ g`, color: GREEN },
            { type: 'write', text: 'not: "every apple weighs 144 to 156 g"', color: RED },
          ],
          check: {
            question: r`A random sample of $50$ apples from an orchard has a mean weight of $150$ grams, with a margin of error of $6$ grams. Which statement is best supported?`,
            choices: [
              'The mean weight of all apples in the orchard is plausibly between 144 and 156 grams.',
              'Every apple in the orchard weighs between 144 and 156 grams.',
              'The mean weight of all apples in the orchard is exactly 150 grams.',
              'Most apples in the orchard weigh more than 156 grams.',
            ],
            answerIndex: 0,
            explanation: r`The margin of error describes the uncertainty of the estimated population MEAN. Individual apples can weigh much more or less, and "exactly" ignores the margin of error.`,
          },
        },
        {
          say: r`SAT-hard, a conceptual one: survey A asks 400 random people, survey B asks 1600 from the same population with the same method. B's sample is four times larger, so B has the smaller margin of error — about half. If both report $40\%$, B's interval is narrower and centered at the same place.`,
          board: [
            { type: 'write', text: r`4) A: $n = 400$; B: $n = 1600$`, color: BLUE },
            { type: 'write', text: r`$n \times 4$: B's margin about half of A's`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: individuals]
An interval for a population mean or proportion says nothing about individual members.
\end{remark}
\begin{remark}[mistake 2: certainty]
The true value is plausibly in the interval, not certainly. Avoid answer choices with "exactly", "certainly", "proves".
\end{remark}
\begin{remark}[mistake 3: big biased samples]
A large sample collected with a biased method (volunteers, a convenient group) gives a precise estimate of the wrong thing.
\end{remark}
\begin{remark}[mistake 4: the wrong population]
Results generalize only to the population that was randomly sampled: a random sample of one school's students says nothing reliable about all students in the country.
\end{remark}`,
      steps: [
        {
          say: r`The traps. One: reading the interval as a statement about individuals. Two: treating it as certain — on the SAT, an answer choice with "exactly" or "proves" is almost always wrong. Three: thinking a huge sample fixes a biased method. Four: generalizing beyond the population that was sampled.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'interval → population, not individuals', color: RED },
            { type: 'write', text: '"exactly", "certainly", "proves" ✗', color: RED },
            { type: 'write', text: 'big biased sample = still biased', color: RED },
            { type: 'write', text: 'only the sampled population', color: RED },
          ],
        },
        {
          say: r`A quick picture of trap four. If the sample came from the students of one school, the result describes that school. To talk about a whole city, you need a random sample from the whole city.`,
          board: [
            { type: 'write', text: 'sample from ONE school → that school only', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Final check, combining the ideas of this lesson. Look at how the sample was collected before you trust the numbers.`,
          board: [
            { type: 'write', text: '5000 website visitors volunteered to vote', color: BLUE },
          ],
          check: {
            question: r`A news website asked its visitors to vote online on a new city law, and $5000$ visitors voted, $70\%$ in favor. Why can this result NOT be used to estimate the percent of all city residents who favor the law?`,
            choices: [
              'The sample was not randomly selected from all city residents.',
              'The sample is too small.',
              'The margin of error is exactly zero.',
              '70% is too large to be a percent of residents.',
            ],
            answerIndex: 0,
            explanation: r`Voters chose themselves (a voluntary response sample), and only website visitors could vote, so the sample may not represent all residents. Its size, $5000$, is not the problem: a large biased sample is still biased.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item A random sample's statistic estimates the population parameter.
\item Estimate of a count $=$ sample proportion $\times$ population size.
\item Estimate $\pm$ margin of error $=$ interval of plausible values for the population parameter.
\item Larger random samples give smaller margins of error; bias is not fixed by size.
\item Overlapping intervals: no convincing difference.
\end{itemize}
\textbf{Next topic:} evaluating statistical claims — when can a study show cause and effect?`,
      steps: [
        {
          say: r`Let us sum up. A random sample gives a statistic that estimates a population parameter; for counts, multiply the sample proportion by the population size. The estimate plus or minus the margin of error is the interval of plausible values.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`estimate $=$ proportion $\times$ population` },
            { type: 'write', text: r`$\hat p \pm m$: plausible values` },
          ],
        },
        {
          say: r`Bigger random samples mean smaller margins; overlapping intervals mean no convincing difference; and no size can rescue a biased sample. Great work — in the next lesson we ask which conclusions a study is allowed to draw.`,
          board: [
            { type: 'write', text: r`larger $n$ → smaller margin`, color: GREEN },
            { type: 'write', text: 'overlap → no convincing difference', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
