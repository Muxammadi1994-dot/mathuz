import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];

/** An arrow-like segment from one labelled box point to another (used for study diagrams). */
const link = (from: P, to: P, label: string, color?: string) => [
  { type: 'line' as const, from, to, color },
  { type: 'point' as const, at: to, label },
];

/** The four kinds of studies: what each design allows us to conclude. */
const GRID = r`\begin{array}{l|c|c} & \text{random assignment} & \text{no random assignment} \\ \hline \text{random sample} & \text{cause; population} & \text{association; population} \\ \hline \text{no random sample} & \text{cause; subjects only} & \text{association; subjects only} \end{array}`;

/** Digital SAT. Evaluating statistical claims: observational studies, experiments, random sampling and random assignment — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-psda-claims-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Evaluating Statistical Claims (Digital SAT)',
    objectives: [
      'Tell an observational study from an experiment and recognize a confounding variable',
      'Use random sampling to decide to which population results can be generalized',
      'Use random assignment to decide whether a cause-and-effect conclusion is allowed',
      'Spot biased samples: voluntary response, convenience and undercoverage',
      'Choose the best-supported conclusion on SAT questions and reject claims that say too much',
    ],
    prerequisites: [
      'Scatterplots and association',
      'Populations, samples and random sampling',
      'Margin of error',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: association and random samples',
        goal: 'Refresh the meaning of an association and of a random sample',
        keyPoints: [
          'Association: two variables tend to change together',
          'Random sample: every member has the same chance to be chosen',
        ],
        exampleIdeas: ['names drawn from a list versus volunteers'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Does breakfast make you smarter?',
        goal: 'A headline based on observational data shows why association is not causation',
        keyPoints: ['A third variable can explain both', 'Headlines often claim too much'],
        exampleIdeas: ['breakfast and grades; sleep and family routines'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Observational studies and experiments',
        goal: 'Define both kinds of study and confounding variables',
        keyPoints: [
          'Observational study: researchers only observe',
          'Experiment: researchers assign treatments',
          'Confounding variable: related to both variables',
        ],
        exampleIdeas: ['survey of sleep and grades', 'randomly assigned study app'],
      },
      {
        id: 'two-randoms',
        kind: 'theorem',
        title: 'The two kinds of randomness',
        goal: 'Connect random sampling with generalization and random assignment with causation',
        keyPoints: [
          'Random sampling → generalize to the sampled population',
          'Random assignment → cause and effect',
          'Four kinds of studies, four kinds of conclusions',
        ],
        exampleIdeas: ['the $2 \\times 2$ table of conclusions'],
      },
      {
        id: 'bias',
        kind: 'method',
        title: 'Recognizing biased samples',
        goal: 'Identify common sources of sampling bias in SAT descriptions',
        keyPoints: [
          'Voluntary response: people choose to answer',
          'Convenience: whoever is easy to reach',
          'Undercoverage: part of the population cannot be chosen',
        ],
        exampleIdeas: ['online poll', 'surveying a gym about exercise habits of a city'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: four studies, four conclusions',
        goal: 'A ladder: generalize an association → reject a causal claim → causal claim for volunteers → full conclusion',
        keyPoints: [
          'Random sample, no assignment',
          'Self-selected groups',
          'Volunteers with random assignment',
          'Random sample with random assignment',
        ],
        exampleIdeas: [
          '$300$ library members: reading and vocabulary',
          'people who chose to meditate',
          '$60$ volunteers randomly assigned to a study app',
          'random sample of $200$ city teachers randomly assigned',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the classic errors in evaluating claims',
        keyPoints: [
          'Causal claim from an observational study',
          'Generalizing from volunteers',
          'Generalizing to a different population',
          'Confusing random sampling with random assignment',
        ],
        exampleIdeas: ['teenagers studied, adults claimed'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the rules for evaluating claims',
        keyPoints: [
          'Results can be generalized only to the population from which the sample was randomly selected, and a biased sample cannot be generalized however large it is.',
          'A cause-and-effect conclusion requires an experiment with random assignment of the treatments, while an observational study shows only an association because of possible confounding variables.',
          'On the SAT the best-supported conclusion is the one that claims exactly what the design allows, neither more nor less.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
Two variables are \textbf{associated} if they tend to change together: for example, larger values of one tend to go with larger (or smaller) values of the other.
\end{definition}
\begin{definition}
A \textbf{random sample} is a sample in which every member of the population has the same chance of being selected.
\end{definition}
\begin{example}
Drawing $50$ student ID numbers at random from the school list gives a random sample of the school's students. Asking the first $50$ students who enter the cafeteria does not.
\end{example}`,
      steps: [
        {
          say: r`Welcome! This is the most "verbal" math topic on the SAT: no formulas, just careful reading. The questions look like this: here is a study — which conclusion is best supported? Two ideas from earlier lessons do all the work. An association means two variables tend to change together. A random sample means everyone had the same chance to be chosen.`,
          board: [
            { type: 'write', text: 'Evaluating statistical claims', color: BLUE },
            { type: 'write', text: 'association: variables change together' },
            { type: 'write', text: 'random sample: equal chance for everyone' },
          ],
        },
        {
          say: r`Quick check on random samples. The question is not whether the sample is big, but whether everyone had the same chance.`,
          board: [{ type: 'write', text: 'Which is a random sample of the school?', color: BLUE }],
          check: {
            question: r`A principal wants a random sample of the $900$ students at a school. Which method gives one?`,
            choices: [
              'Drawing 50 student ID numbers at random from the full school list',
              'Asking the first 50 students who arrive at school',
              'Asking 50 students who volunteer at an assembly',
              'Asking all 50 members of the math club',
            ],
            answerIndex: 0,
            explanation: r`Only a random draw from the full list gives every student the same chance. Early arrivals, volunteers and club members are special groups that may differ from the rest of the school.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A headline reads: "Eating breakfast raises grades!" The study behind it surveyed students and found that those who usually eat breakfast have higher average grades than those who usually do not.
\end{example}
\begin{remark}
The students \emph{chose} whether to eat breakfast. Students who eat breakfast may also sleep more or have more structured family routines, and those factors could raise grades. The data show an association; they do not show that breakfast \emph{causes} higher grades.
\end{remark}`,
      steps: [
        {
          say: r`A real-style headline: "Eating breakfast raises grades!" The study: researchers surveyed students and found that breakfast eaters have higher average grades. Is the headline justified? Think for a moment about who eats breakfast every morning.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`"Eating breakfast raises grades!"`, color: BLUE },
            { type: 'write', text: 'data: breakfast eaters have higher grades' },
          ],
        },
        {
          say: r`Students who eat breakfast may also go to bed earlier, or have parents who keep a steady routine and check homework. Those factors could raise grades on their own. Breakfast and grades are associated, but the word "raises" claims cause and effect, and this study cannot show that.`,
          board: [
            { type: 'point', at: [0, 3], label: 'sleep, routine' },
            ...link([0, 3], [-6, 0], 'breakfast', RED),
            ...link([0, 3], [6, 0], 'grades', RED),
            { type: 'line', from: [-6, 0], to: [6, 0] },
            { type: 'write', text: 'a third factor can explain both', color: RED },
            { type: 'write', text: 'association ≠ causation', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
In an \textbf{observational study} researchers observe and measure variables without influencing them; the subjects decide for themselves (for example, whether to exercise).
In an \textbf{experiment} researchers \emph{assign} a treatment to the subjects (for example, who uses a new study app).
\end{definition}
\begin{definition}
A \textbf{confounding variable} is a variable related both to the explanatory variable and to the response, so that its effect cannot be separated from the effect being studied.
\end{definition}
\begin{example}
Surveying students about their hours of sleep and their grades is an observational study. Randomly choosing half of a group of students to use a study app for a month, and comparing test scores, is an experiment.
\end{example}`,
      steps: [
        {
          say: r`Two kinds of studies. In an observational study, the researchers only watch and measure: the people decide for themselves what they do. In an experiment, the researchers decide: they assign the treatment. The key question is always: who chose the treatment?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'observational study: researchers only observe', color: BLUE },
            { type: 'write', text: 'experiment: researchers ASSIGN treatments', color: BLUE },
            { type: 'write', text: 'Who chose the treatment?', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`In an observational study, the groups may differ in many ways besides the one we study. Such a hidden variable, connected to both the explanatory variable and the response, is called a confounding variable — like sleep in the breakfast story. Now classify a study yourself.`,
          board: [
            { type: 'write', text: 'confounding variable: linked to BOTH' },
            { type: 'write', text: 'breakfast ← sleep → grades', color: GREEN },
          ],
          check: {
            question: r`Researchers recorded how many minutes per day $400$ adults chose to spend walking and measured their blood pressure. Which type of study is this?`,
            choices: [
              'An observational study',
              'An experiment with random assignment',
              'An experiment without random assignment',
              'A census',
            ],
            answerIndex: 0,
            explanation: r`The adults chose how much to walk; the researchers only recorded it. No treatment was assigned, so it is an observational study, and it can show only an association.`,
          },
        },
      ],
    },
    /* 4. two kinds of randomness */
    {
      materialLatex: r`\begin{theorem}[what a study can conclude]
\begin{itemize}
\item \textbf{Random sampling} (subjects randomly selected from a population) allows the results to be \textbf{generalized} to that population, and only to it.
\item \textbf{Random assignment} (subjects randomly assigned to treatments) allows a \textbf{cause-and-effect} conclusion, because the groups differ only by chance and by the treatment.
\end{itemize}
\end{theorem}
\begin{center}
\begin{tabular}{l|c|c}
 & random assignment & no random assignment \\ \hline
random sample & cause; population & association; population \\ \hline
no random sample & cause; subjects only & association; subjects only
\end{tabular}
\end{center}`,
      steps: [
        {
          say: r`The central theorem of this topic: there are two different kinds of randomness, and each one buys a different conclusion. Random SAMPLING — how the people were chosen — lets you generalize to the population they were sampled from. Random ASSIGNMENT — how the treatments were given — lets you conclude cause and effect.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'random SAMPLING → generalize to population', color: BLUE },
            { type: 'box', color: BLUE },
            { type: 'write', text: 'random ASSIGNMENT → cause and effect', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Why does random assignment give causation? Picture volunteers split by a coin flip into a treatment group and a control group. Sleepy people, motivated people, everyone gets spread out evenly by chance. So if the groups end up different, the only systematic difference is the treatment.`,
          board: [
            ...link([-6, 0], [0, 3], 'treatment', GREEN),
            ...link([-6, 0], [0, -3], 'control', GREEN),
            ...link([0, 3], [6, 0], 'compare'),
            ...link([0, -3], [6, 0], 'compare'),
            { type: 'point', at: [-6, 0], label: 'random' },
          ],
        },
        {
          say: r`Put together, four kinds of studies give four kinds of conclusions. Memorize this table — it answers almost every claims question on the SAT. First ask "random sample?" for the population, then "random assignment?" for causation.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: GRID },
            { type: 'write', text: 'Q1: random sample? Q2: random assignment?', color: RED },
          ],
          check: {
            question: r`A study used random assignment but not random sampling. Which conclusion can it support?`,
            choices: [
              'A cause-and-effect conclusion for the subjects in the study only',
              'A cause-and-effect conclusion for the whole population',
              'Only an association, for the whole population',
              'No conclusion of any kind',
            ],
            answerIndex: 0,
            explanation: r`Random assignment allows causation; without random sampling the result applies only to the subjects who took part (or people very much like them).`,
          },
        },
      ],
    },
    /* 5. bias */
    {
      materialLatex: r`\begin{definition}
A sampling method is \textbf{biased} if it systematically favors some members of the population. Common sources:
\begin{itemize}
\item \textbf{voluntary response}: people decide themselves whether to answer (online polls, call-in shows); people with strong opinions answer more;
\item \textbf{convenience}: the researcher asks whoever is easy to reach (friends, one classroom, one store);
\item \textbf{undercoverage}: part of the population has no chance to be selected (a phone survey that misses people without phones).
\end{itemize}
\end{definition}
\begin{example}
To estimate how often adults in a city exercise, a researcher surveys $300$ people at a gym. The sample overrepresents people who exercise, so the estimate is likely too high.
\end{example}`,
      steps: [
        {
          say: r`If the sample is not random, it may be biased: some kinds of people are favored. Three classic sources appear on the SAT. Voluntary response: people choose to answer, and those with strong feelings answer most. Convenience: asking whoever is easy to reach. Undercoverage: part of the population can never be chosen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'voluntary response: people choose to answer', color: RED },
            { type: 'write', text: 'convenience: whoever is easy to reach', color: RED },
            { type: 'write', text: 'undercoverage: some cannot be chosen', color: RED },
          ],
        },
        {
          say: r`A typical example: to estimate how often adults in a city exercise, a researcher surveys 300 people at a gym. What is wrong, and in which direction will the estimate be off?`,
          board: [
            { type: 'write', text: r`survey $300$ people at a gym → city adults?`, color: BLUE },
          ],
          check: {
            question: r`To estimate the average number of hours per week that adults in a city exercise, a researcher surveyed $300$ people at a gym. Which statement is true?`,
            choices: [
              'The estimate is likely too high, because people at a gym exercise more than typical adults.',
              'The estimate is likely too low, because the sample is small.',
              'The estimate is accurate, because 300 people is a large sample.',
              'The estimate is accurate, because the researcher did not choose who goes to the gym.',
            ],
            answerIndex: 0,
            explanation: r`This is a convenience sample that overrepresents people who exercise, so it is biased upward. A larger sample collected the same way would be just as biased.`,
          },
        },
        {
          say: r`One more, and name the type of bias. A radio host asks listeners to call in with their opinion of a new tax, and $80\%$ of the 500 callers oppose it. Who decided to be in this sample?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`radio call-in: $80\%$ of $500$ callers oppose`, color: BLUE },
          ],
          check: {
            question: r`A radio host asked listeners to call in with their opinion of a new tax, and $80\%$ of the $500$ callers opposed it. What is the main problem with using this result to describe all city residents?`,
            choices: [
              'Voluntary response: people with strong opinions are more likely to call.',
              'The sample is too small to estimate anything.',
              'There was no control group.',
              'The margin of error is too small.',
            ],
            answerIndex: 0,
            explanation: r`The callers chose themselves, and people who strongly oppose a tax are the most motivated to call, so the sample is biased. A control group matters for experiments, not for surveys like this one.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}[random sample, observational]
A random sample of $300$ members of a city library found that members who read more books per month tend to have larger vocabularies. Conclusion: there is an association between reading and vocabulary among \emph{members of this library}; no causal claim.
\end{example}
\begin{example}[observational, self-selected]
In a study of $150$ people, those who chose to meditate daily reported lower stress than those who did not. Conclusion: an association only; meditation was not assigned, so other differences between the groups could explain the result.
\end{example}
\begin{example}[volunteers, random assignment]
$60$ volunteers were randomly assigned to two groups: one used a new study app for a month, the other did not. The app group scored significantly higher. Conclusion: the app caused higher scores \emph{for these volunteers}; the result cannot be generalized to a larger population.
\end{example}
\begin{example}[random sample and random assignment]
A random sample of $200$ teachers in a city was selected, and each was randomly assigned to one of two training programs. Program A teachers reported significantly higher satisfaction. Conclusion: program A causes higher satisfaction for teachers in that city.
\end{example}`,
      steps: [
        {
          say: r`Four studies, one per cell of the table. First: a random sample of 300 members of a city library; members who read more tend to have larger vocabularies. Random sample — yes, so we can generalize, but only to members of this library. Random assignment — no, so only an association.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) random sample of $300$ library members`, color: BLUE },
            { type: 'write', text: 'random sample ✓ → library members only' },
            { type: 'write', text: 'random assignment ✗ → association only', color: GREEN },
          ],
          check: {
            question: r`A study used a random sample of $300$ members of a city library and found an association between the number of books read per month and vocabulary size. To which group can the results be generalized?`,
            choices: [
              'Members of that city library',
              'All residents of the city',
              'All people in the country',
              'Only the 300 people in the sample',
            ],
            answerIndex: 0,
            explanation: r`Results generalize to the population that was randomly sampled: members of that library. Other residents were never in the sampling frame, so they cannot be included.`,
          },
        },
        {
          say: r`Second: 150 people; those who chose to meditate daily reported lower stress. Who chose the treatment? The people themselves — observational. Calm people may be more likely to choose meditation in the first place. So: an association, no cause.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2) people CHOSE to meditate', color: BLUE },
            { type: 'write', text: 'observational → association only', color: GREEN },
            { type: 'write', text: 'calm people may choose to meditate', color: RED },
          ],
        },
        {
          say: r`How could researchers turn study two into one that CAN show causation? Take the participants and assign meditation by a coin flip: half meditate daily for a month, half do not. Then calm and stressed people end up in both groups by chance, and a difference in stress can be blamed on meditation.`,
          board: [
            { type: 'write', text: 'fix: assign meditation by coin flip', color: GREEN },
            { type: 'write', text: 'groups alike by chance → cause can be shown', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Third: 60 volunteers randomly assigned — half use a study app for a month, half do not; the app group scores significantly higher. Random assignment, yes: the app caused higher scores. Random sample, no: volunteers. So the causal conclusion holds only for these volunteers.`,
          board: [
            { type: 'write', text: r`3) $60$ volunteers, randomly assigned`, color: BLUE },
            { type: 'write', text: 'cause ✓, but for these volunteers only', color: GREEN },
          ],
          check: {
            question: r`$60$ volunteers were randomly assigned to two groups: one used a study app for a month and the other did not. The app group had significantly higher test scores. The volunteers were not randomly selected. Which conclusion is best supported?`,
            choices: [
              'Using the app caused higher scores for these volunteers, but the result cannot be generalized to a larger population.',
              'Using the app causes higher scores for all students.',
              'There is only an association; no causal claim is possible.',
              'No conclusion of any kind can be drawn.',
            ],
            answerIndex: 0,
            explanation: r`Random assignment allows a causal conclusion for the participants; without random sampling it cannot be extended to all students.`,
          },
        },
        {
          say: r`SAT-hard, the strongest design: a random sample of 200 teachers in a city, each randomly assigned to training program A or B; program A teachers report significantly higher satisfaction. Both randomizations: so program A causes higher satisfaction, and this extends to all teachers in that city — but not to teachers in other cities.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) random sample of $200$ city teachers`, color: BLUE },
            { type: 'write', text: 'and random assignment to A or B', color: BLUE },
            { type: 'write', text: 'cause ✓ for all teachers in that city', color: GREEN },
            { type: 'box', color: GREEN },
            { type: 'write', text: 'other cities ✗', color: RED },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: causation from observation]
Words like "causes", "leads to", "improves", "raises" require random assignment.
\end{remark}
\begin{remark}[mistake 2: volunteers]
Volunteers, online respondents and convenience samples cannot be generalized to a population, however many there are.
\end{remark}
\begin{remark}[mistake 3: the wrong population]
A random sample of teenagers says nothing reliable about adults; a sample from one city says nothing reliable about the whole country.
\end{remark}
\begin{remark}[mistake 4: mixing the two randomnesses]
Random sampling decides \emph{who is in the study}; random assignment decides \emph{who gets which treatment}. A study can have one, both or neither.
\end{remark}`,
      steps: [
        {
          say: r`The traps. One: cause-and-effect words — causes, leads to, improves — from an observational study. Two: generalizing from volunteers or a convenience sample, however big. Three: generalizing to a different population: teens were studied, adults are claimed. Four: mixing up the two randomnesses.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '"causes" without random assignment ✗', color: RED },
            { type: 'write', text: 'volunteers → population ✗', color: RED },
            { type: 'write', text: 'teens studied, adults claimed ✗', color: RED },
            { type: 'write', text: 'sampling: WHO; assignment: WHICH treatment', color: GREEN },
          ],
        },
        {
          say: r`An SAT reading tip: the correct answer usually sounds modest. Look for "is associated with", "for the people in the study", "plausibly". Answers with "all", "proves" or "causes" need both kinds of randomness to back them up.`,
          board: [
            { type: 'write', text: 'correct answers sound modest', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Final check. Ask the two questions in order: random sample? random assignment?`,
          board: [{ type: 'write', text: 'random sample of teens; no assignment', color: BLUE }],
          check: {
            question: r`A random sample of $1000$ teenagers in a country found that those who spend more time on social media tend to sleep fewer hours. Which conclusion is best supported?`,
            choices: [
              'Among teenagers in that country, more social media time is associated with less sleep.',
              'Social media use causes teenagers in that country to sleep less.',
              'Among all people in that country, more social media time is associated with less sleep.',
              'Social media use causes less sleep for the 1000 teenagers only.',
            ],
            answerIndex: 0,
            explanation: r`The random sample allows generalizing to teenagers in that country (not to all people), and without random assignment only an association can be claimed — even for the $1000$ participants.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Observational study: researchers observe; experiment: researchers assign treatments.
\item Random sampling $\Rightarrow$ generalize to the sampled population only.
\item Random assignment $\Rightarrow$ cause-and-effect conclusion.
\item Biased samples (voluntary response, convenience, undercoverage) cannot be generalized.
\item The best-supported claim says exactly what the design allows.
\end{itemize}
\textbf{Well done:} this completes the Problem-Solving and Data Analysis domain of the Digital SAT.`,
      steps: [
        {
          say: r`Let us sum up. Who chose the treatment tells you the type of study: observational or experiment. Random sampling lets you generalize, but only to the population that was sampled. Random assignment lets you claim cause and effect.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`random sampling $\Rightarrow$ generalize` },
            { type: 'write', text: r`random assignment $\Rightarrow$ causation` },
          ],
        },
        {
          say: r`Biased samples, like volunteers or convenience groups, cannot be generalized however large they are. And on test day, pick the claim that says exactly what the design allows — no more, no less. Congratulations: that completes the data analysis domain!`,
          board: [
            { type: 'formula', latex: GRID },
            { type: 'write', text: 'claim exactly what the design allows', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
