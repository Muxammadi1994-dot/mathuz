import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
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
 * A strip from -6 to 6 (bottom at y, height 1.2) cut into n equal parts; parts from `from` to `to` (0-based,
 * `to` exclusive) are crossed with `color`; an optional label is written on the right.
 */
const strip = (y: number, n: number, from = 0, to = 0, color = GREEN, label?: string): A[] => {
  const w = 12 / n;
  return [
    rect(-6, y, 6, y + 1.2),
    ...range(1, n).map(
      (k): A => ({ type: 'line', from: [-6 + w * k, y], to: [-6 + w * k, y + 1.2] }),
    ),
    ...range(from, to).flatMap((k): A[] => [
      {
        type: 'line',
        from: [-6 + w * k + 0.1, y + 0.1],
        to: [-6 + w * (k + 1) - 0.1, y + 1.1],
        color,
      },
      {
        type: 'line',
        from: [-6 + w * k + 0.1, y + 1.1],
        to: [-6 + w * (k + 1) - 0.1, y + 0.1],
        color,
      },
    ]),
    ...(label ? [{ type: 'point', at: [6.3, y + 0.4], label } as A] : []),
  ];
};

/** 4-sinf. Tushuncha darsi: kasrlarni taqqoslash, bir xil maxrajli kasrlarni qo'shish va ayirish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s4',
  conceptId: 'g4-fractions-compare',
  locale: 'uz',
  grade: 4,
  plan: {
    title: 'Kasrlarni taqqoslash, qo‘shish va ayirish',
    objectives: [
      'Maxrajlari bir xil kasrlarni taqqoslaydi: surati katta kasr katta',
      'Suratlari bir xil kasrlarni taqqoslaydi: maxraji kichik kasr katta',
      'Maxrajlari bir xil kasrlarni qo‘shadi va ayiradi, maxraj o‘zgarmasligini tushuntira oladi',
      'Butunni n/n ko‘rinishida yozib, 1 dan kasrni ayira oladi',
    ],
    prerequisites: ['Kasr: surat va maxraj', 'Ulushlarni rasmda ko‘rsatish'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: kasr nimani bildiradi',
        goal: 'Surat va maxraj ma’nosini yangilash',
        keyPoints: ['3/8: 8 teng bo‘lakdan 3 tasi', 'Maxraj — bo‘laklar soni, surat — olingani'],
        exampleIdeas: ['8 bo‘lakdan 3 tasi yeyildi → 3/8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Kim ko‘proq pitsa yedi?',
        goal: 'Kasrlarni taqqoslash va qo‘shish kerakligini ko‘rsatish',
        keyPoints: ['Ali 3/8, Vali 5/8', 'Birgalikda qancha?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Tasmalarda solishtiramiz',
        goal: 'Ikki holatni tasmalarda kashf qilish: bir xil maxraj va bir xil surat',
        keyPoints: ['3/8 < 5/8 — bo‘laklar bir xil', '1/3 > 1/5 — beshga bo‘lsak bo‘laklar mayda'],
        exampleIdeas: ['2/7 va 5/7'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Taqqoslash va qo‘shish qoidalari',
        goal: 'Uch qoida: bir xil maxraj, bir xil surat, qo‘shish/ayirish',
        keyPoints: ['a/n < b/n, agar a < b', 'm/a > m/b, agar a < b', 'a/n ± b/n = (a ± b)/n'],
        exampleIdeas: ['3/4 va 3/7'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Qo‘shish, ayirish va butundan ayirish',
        goal: 'Suratlarni qo‘shamiz/ayiramiz, maxraj o‘zgarmaydi; 1 = n/n',
        keyPoints: ['2/9 + 5/9 = 7/9', '7/10 − 3/10 = 4/10', '1 − 3/8 = 8/8 − 3/8 = 5/8'],
        exampleIdeas: ['4/11 + 5/11 = 9/11'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Tartiblash → bir xil surat → qo‘shish → butundan ayirish → ikki bosqichli masala',
        keyPoints: [
          '3/10, 7/10, 1/10',
          '1/2, 1/6, 1/4',
          '5/12 + 4/12',
          '1 − 2/7',
          '3/10 + 4/10, qolgani',
        ],
        exampleIdeas: ['1/10 < 3/10 < 7/10', '1/2', '9/12', '5/7', '3/10'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Maxrajlarni qo‘shish, «katta maxraj — katta kasr» xatosi',
        keyPoints: ['2/9 + 5/9 = 7/18 ✗', '1/3 < 1/5 ✗'],
        exampleIdeas: ['To‘g‘ri yozuvni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          'Bir xil maxraj — suratni solishtir',
          'Bir xil surat — kichik maxraj katta',
          'Maxraj o‘zgarmaydi',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`$\frac{3}{8}$ kasrida \textbf{maxraj} $8$ — butun nechta teng bo'lakka bo'linganini, \textbf{surat} $3$ — nechta bo'lak olinganini bildiradi. Butun — barcha bo'laklar: $\frac{8}{8} = 1$.`,
      steps: [
        {
          say: r`Salom, do'stim! Avval kasrni eslaylik. Shokoladni sakkizta teng bo'lakka bo'ldik va uchtasini yedik. Bu — sakkizdan uch. Pastda — maxraj, sakkiz: hammasi nechta bo'lak. Tepada — surat, uch: nechtasi olindi. Sakkizta bo'lakning hammasi — sakkizdan sakkiz, ya'ni butun shokolad.`,
          board: [
            { type: 'write', text: r`$\frac{3}{8}$: $\ 8$ ta bo'lakdan $3$ tasi`, color: BLUE },
            { type: 'write', text: r`$\frac{8}{8} = 1$ — butun`, color: GREEN },
            ...strip(-2, 8, 0, 3, GREEN, '3/8'),
          ],
        },
        {
          say: r`Muhim narsa: bo'laklar teng bo'lishi shart. Va yana: bitta butunni ko'p bo'lakka bo'lsak, har bir bo'lak kichrayadi. Pitsani ikkiga bo'lsak — katta bo'laklar, sakkizga bo'lsak — kichkina bo'laklar.`,
          board: [
            { type: 'write', text: "Ko'p bo'lak — bo'laklar mayda", color: BLUE },
            { type: 'underline', color: BLUE },
            ...strip(0, 2),
            ...strip(-2.5, 8),
          ],
        },
        {
          say: r`Qani, eslaylik: shokolad sakkizta teng bo'lakka bo'lingan, uchtasi yeyildi. Shokoladning qanday qismi yeyildi?`,
          board: [{ type: 'write', text: '8 bo‘lakdan 3 tasi yeyildi — qancha?', color: RED }],
          check: {
            question: 'Shokoladning qanday qismi yeyildi?',
            choices: [r`$\frac{3}{8}$`, r`$\frac{8}{3}$`, r`$\frac{5}{8}$`, r`$\frac{3}{5}$`],
            answerIndex: 0,
            explanation: r`$8$ ta bo'lakdan $3$ tasi — $\frac{3}{8}$. ($\frac{8}{3}$ — surat va maxraj almashgan; $\frac{5}{8}$ — bu qolgan qism; $\frac{3}{5}$ — maxrajga qolgan bo'laklar yozilgan.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Ali pitsaning $\frac{3}{8}$ qismini, Vali esa $\frac{5}{8}$ qismini yedi. Kim ko'proq yedi? Ular birgalikda pitsaning qancha qismini yeyishdi?
\end{example}
Bu savollarga javob berish uchun kasrlarni \textbf{taqqoslash} va \textbf{qo'shish}ni o'rganamiz.`,
      steps: [
        {
          say: r`Ali va Vali bitta pitsani bo'lishdi. Pitsa sakkiz bo'lakka kesilgan edi. Ali sakkizdan uch qismini yedi, Vali — sakkizdan besh qismini. Kim ko'proq yedi? Ikkalasi birgalikda qancha yeyishdi? Pitsadan biror narsa qoldimi?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Ali: $\frac{3}{8}$, $\quad$ Vali: $\frac{5}{8}$`,
              color: BLUE,
            },
            { type: 'write', text: r`Kim ko'p? Birgalikda?`, color: RED },
            ...strip(-2, 8, 0, 3, BLUE),
            ...strip(-2, 8, 3, 8, RED),
          ],
        },
        {
          say: r`Rasmda ko'k bo'laklar — Alining, qizillari — Valining. Bugun bunday savollarga rasmsiz ham tez javob berishni o'rganamiz: kasrlarni taqqoslash, qo'shish va ayirishni.`,
          board: [
            { type: 'write', text: 'Taqqoslash, qo‘shish, ayirish', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Maxrajlar bir xil.} $\frac{3}{8}$ va $\frac{5}{8}$ da bo'laklar bir xil kattalikda, $5$ ta bo'lak $3$ tadan ko'p: $\frac{3}{8} < \frac{5}{8}$.

\textbf{Suratlar bir xil.} $\frac{1}{3}$ va $\frac{1}{5}$ da bittadan bo'lak olingan. Butunni $5$ ga bo'lsak, bo'laklar kichikroq: $\frac{1}{3} > \frac{1}{5}$.`,
      steps: [
        {
          say: r`Avval sakkizdan uch va sakkizdan beshni solishtiramiz. Ikkala tasma ham sakkiz bo'lakka bo'lingan — bo'laklar bir xil kattalikda. Beshta bo'lak uchtadan ko'p. Demak, sakkizdan besh katta. Vali ko'proq yedi!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{3}{8} < \frac{5}{8}$ — bo'laklar bir xil`,
              color: GREEN,
            },
            ...strip(0.5, 8, 0, 3, GREEN, '3/8'),
            ...strip(-2, 8, 0, 5, GREEN, '5/8'),
          ],
        },
        {
          say: r`Endi boshqa holat: uchdan bir va beshdan bir. Ikkalasida bittadan bo'lak. Lekin birinchi tasma uchga bo'lingan — bo'laklar katta. Ikkinchisi beshga — bo'laklar mayda. Demak, uchdan bir beshdan birdan katta! Maxraj katta bo'lsa, bo'lak kichik bo'ladi.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{3} > \frac{1}{5}$ — bo'laklar har xil`,
              color: BLUE,
            },
            { type: 'box', color: BLUE },
            ...strip(0.5, 3, 0, 1, BLUE, '1/3'),
            ...strip(-2, 5, 0, 1, BLUE, '1/5'),
          ],
        },
        {
          say: r`Endi siz. Yettidan ikki va yettidan beshni solishtiring. Qaysi belgi to'g'ri?`,
          board: [{ type: 'write', text: r`$\frac{2}{7} \ ? \ \frac{5}{7}$`, color: RED }],
          check: {
            question: 'Qaysi yozuv to‘g‘ri?',
            choices: [
              r`$\frac{2}{7} < \frac{5}{7}$`,
              r`$\frac{2}{7} > \frac{5}{7}$`,
              r`$\frac{2}{7} = \frac{5}{7}$`,
              'Taqqoslab bo‘lmaydi',
            ],
            answerIndex: 0,
            explanation: r`Maxrajlar bir xil — bo'laklar bir xil; $2 < 5$, demak $\frac{2}{7} < \frac{5}{7}$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item \textbf{Maxrajlari bir xil} ikki kasrdan surati katta bo'lgani katta: $\frac{5}{8} > \frac{3}{8}$.
\item \textbf{Suratlari bir xil} ikki kasrdan maxraji kichik bo'lgani katta: $\frac{1}{3} > \frac{1}{5}$, $\ \frac{3}{4} > \frac{3}{7}$.
\item Maxrajlari bir xil kasrlarni qo'shishda (ayirishda) suratlar qo'shiladi (ayiriladi), maxraj o'zgarmaydi:
\[\frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}, \qquad \frac{a}{n} - \frac{b}{n} = \frac{a - b}{n}.\]
\end{enumerate}
\end{rule}
\textbf{Nega maxraj o'zgarmaydi?} Maxraj — bo'lakning \emph{kattaligi}. $3$ ta sakkizdan bir va $5$ ta sakkizdan bir — jami $8$ ta sakkizdan bir: bo'lakning kattaligi o'zgarmadi, faqat soni o'zgardi.`,
      steps: [
        {
          say: r`Endi qoidalarni aytamiz. Birinchi: maxrajlari bir xil bo'lsa, surati katta kasr katta. Ikkinchi: suratlari bir xil bo'lsa, maxraji kichik kasr katta — chunki bo'laklar yirikroq. Masalan, to'rtdan uch yettidan uchdan katta.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) Maxraj bir xil: $\frac{5}{8} > \frac{3}{8}$ (surat katta)`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`2) Surat bir xil: $\frac{3}{4} > \frac{3}{7}$ (maxraj kichik)`,
              color: BLUE,
            },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Uchinchi qoida — qo'shish. Sakkizdan uch qo'shuv sakkizdan besh. Suratlarni qo'shamiz: uch qo'shuv besh — sakkiz. Maxraj o'zgarmaydi — sakkiz. Javob: sakkizdan sakkiz, ya'ni butun pitsa! Ali va Vali hammasini yeyishibdi.`,
          board: [
            { type: 'formula', latex: r`\frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\frac{3}{8} + \frac{5}{8} = \frac{8}{8} = 1$`, color: GREEN },
          ],
        },
        {
          say: r`Nega maxraj o'zgarmaydi? Maxraj — bu bo'lakning «nomi», uning kattaligi. Uchta sakkizdan bir va beshta sakkizdan bir — jami sakkizta sakkizdan bir. Xuddi uchta olma va beshta olma — sakkizta olma. Olmalar olmaligicha qoladi!`,
          board: [
            { type: 'write', text: r`$3$ olma $+ \ 5$ olma $= 8$ olma` },
            {
              type: 'write',
              text: r`$3$ ta $\frac{1}{8}$ $+ \ 5$ ta $\frac{1}{8}$ $= 8$ ta $\frac{1}{8}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. To'rtdan uch va yettidan uch. Suratlar bir xil. Qaysi biri katta?`,
          board: [{ type: 'write', text: r`$\frac{3}{4} \ ? \ \frac{3}{7}$`, color: RED }],
          check: {
            question: 'Qaysi yozuv to‘g‘ri?',
            choices: [
              r`$\frac{3}{4} > \frac{3}{7}$`,
              r`$\frac{3}{4} < \frac{3}{7}$`,
              r`$\frac{3}{4} = \frac{3}{7}$`,
              'Taqqoslab bo‘lmaydi',
            ],
            answerIndex: 0,
            explanation: r`Suratlar bir xil ($3$ ta bo'lak), choraklar yettidan birlardan yirik: $\frac{3}{4} > \frac{3}{7}$. «$7 > 4$, demak $\frac{3}{7}$ katta» — xato.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{itemize}
\item $\frac{2}{9} + \frac{5}{9} = \frac{2 + 5}{9} = \frac{7}{9}$;
\item $\frac{7}{10} - \frac{3}{10} = \frac{7 - 3}{10} = \frac{4}{10}$;
\item $1 - \frac{3}{8}$: butunni $\frac{8}{8}$ deb yozamiz: $\ \frac{8}{8} - \frac{3}{8} = \frac{5}{8}$.
\end{itemize}`,
      steps: [
        {
          say: r`Endi mashq qilamiz. To'qqizdan ikki qo'shuv to'qqizdan besh: suratlar ikki qo'shuv besh — yetti, maxraj to'qqiz. Javob: to'qqizdan yetti. O'ndan yetti ayiruv o'ndan uch: yetti ayiruv uch — to'rt. Javob: o'ndan to'rt.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{2}{9} + \frac{5}{9} = \frac{2 + 5}{9} = \frac{7}{9}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\frac{7}{10} - \frac{3}{10} = \frac{7 - 3}{10} = \frac{4}{10}$`,
              color: GREEN,
            },
            ...strip(-3, 10, 0, 4, GREEN),
            ...strip(-3, 10, 4, 7, RED),
          ],
        },
        {
          say: r`Butundan kasrni ayirish-chi? Masalan, bir ayiruv sakkizdan uch. Butunni sakkizdan sakkiz deb yozamiz — butun pitsa sakkiz bo'lak. Sakkizdan sakkiz ayiruv sakkizdan uch — sakkizdan besh.`,
          board: [
            { type: 'write', text: r`$1 = \frac{8}{8}$`, color: BLUE },
            {
              type: 'write',
              text: r`$1 - \frac{3}{8} = \frac{8}{8} - \frac{3}{8} = \frac{5}{8}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
            ...strip(-3, 8, 0, 3, RED),
          ],
        },
        {
          say: r`Endi siz. O'n birdan to'rt qo'shuv o'n birdan besh qancha bo'ladi?`,
          board: [{ type: 'write', text: r`$\frac{4}{11} + \frac{5}{11} = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{4}{11} + \frac{5}{11} = \ ?$`,
            choices: [r`$\frac{9}{11}$`, r`$\frac{9}{22}$`, r`$\frac{20}{11}$`, r`$\frac{1}{11}$`],
            answerIndex: 0,
            explanation: r`Suratlar qo'shiladi, maxraj o'zgarmaydi: $\frac{4 + 5}{11} = \frac{9}{11}$. ($\frac{9}{22}$ — maxrajlar ham qo'shilgan; $\frac{20}{11}$ — suratlar ko'paytirilgan; $\frac{1}{11}$ — ayirilgan.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
O'sish tartibida yozing: $\frac{3}{10}$, $\ \frac{7}{10}$, $\ \frac{1}{10}$.
\end{example}
\begin{solution}
Maxrajlar bir xil: $\frac{1}{10} < \frac{3}{10} < \frac{7}{10}$.
\end{solution}
\begin{example}
Eng katta kasrni toping: $\frac{1}{2}$, $\ \frac{1}{6}$, $\ \frac{1}{4}$.
\end{example}
\begin{solution}
Suratlar bir xil, maxraji eng kichigi eng katta: $\frac{1}{2}$.
\end{solution}
\begin{example}
$\frac{5}{12} + \frac{4}{12}$ ni hisoblang.
\end{example}
\begin{solution}
$\frac{5 + 4}{12} = \frac{9}{12}$.
\end{solution}
\begin{example}
Arqonning $\frac{2}{7}$ qismi kesib olindi. Arqonning qancha qismi qoldi?
\end{example}
\begin{solution}
$1 - \frac{2}{7} = \frac{7}{7} - \frac{2}{7} = \frac{5}{7}$.
\end{solution}
\begin{example}
Sayyohlar birinchi kuni yo'lning $\frac{3}{10}$ qismini, ikkinchi kuni $\frac{4}{10}$ qismini bosib o'tishdi. Yo'lning qancha qismi qoldi?
\end{example}
\begin{solution}
$\frac{3}{10} + \frac{4}{10} = \frac{7}{10}$; $\ \frac{10}{10} - \frac{7}{10} = \frac{3}{10}$.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi: o'ndan uch, o'ndan yetti va o'ndan birni o'sish tartibida yozamiz. Maxrajlar bir xil, shuning uchun faqat suratlarga qaraymiz: bir, uch, yetti. Javob: o'ndan bir, o'ndan uch, o'ndan yetti.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\frac{1}{10} < \frac{3}{10} < \frac{7}{10}$`,
              color: GREEN,
            },
            ...strip(1, 10, 0, 1, GREEN, '1/10'),
            ...strip(-1, 10, 0, 3, GREEN, '3/10'),
            ...strip(-3, 10, 0, 7, GREEN, '7/10'),
          ],
        },
        {
          say: r`Ikkinchisi: ikkidan bir, oltidan bir va to'rtdan bir. Qaysi biri eng katta? Suratlar bir xil — maxrajlarga qarang.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{1}{2}$, $\ \frac{1}{6}$, $\ \frac{1}{4}$ — eng kattasi?`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Eng katta kasr:',
            choices: [r`$\frac{1}{2}$`, r`$\frac{1}{6}$`, r`$\frac{1}{4}$`, 'Hammasi teng'],
            answerIndex: 0,
            explanation: r`Suratlar bir xil; maxraj qancha kichik bo'lsa, bo'lak shuncha yirik. Yarim — eng katta: $\frac{1}{2} > \frac{1}{4} > \frac{1}{6}$.`,
          },
        },
        {
          say: r`Uchinchisi: o'n ikkidan besh qo'shuv o'n ikkidan to'rt. Hisoblang.`,
          board: [{ type: 'write', text: r`3) $\frac{5}{12} + \frac{4}{12} = \ ?$`, color: BLUE }],
          check: {
            question: r`$\frac{5}{12} + \frac{4}{12} = \ ?$`,
            choices: [r`$\frac{9}{12}$`, r`$\frac{9}{24}$`, r`$\frac{20}{12}$`, r`$\frac{1}{12}$`],
            answerIndex: 0,
            explanation: r`$\frac{5 + 4}{12} = \frac{9}{12}$. ($\frac{9}{24}$ — maxrajlar qo'shilgan; $\frac{20}{12}$ — suratlar ko'paytirilgan; $\frac{1}{12}$ — ayirilgan.)`,
          },
        },
        {
          say: r`To'rtinchisi: arqonning yettidan ikki qismi kesib olindi. Arqonning qancha qismi qoldi? Butun arqonni yettidan yetti deb yozing.`,
          board: [
            { type: 'write', text: r`4) $1 - \frac{2}{7} = \ ?$`, color: BLUE },
            ...strip(-2, 7, 0, 2, RED),
          ],
          check: {
            question: 'Arqonning qancha qismi qoldi?',
            choices: [r`$\frac{5}{7}$`, r`$\frac{2}{7}$`, r`$\frac{5}{14}$`, r`$\frac{7}{5}$`],
            answerIndex: 0,
            explanation: r`$1 = \frac{7}{7}$; $\ \frac{7}{7} - \frac{2}{7} = \frac{5}{7}$. ($\frac{2}{7}$ — bu kesilgan qism; $\frac{5}{14}$ — maxrajlar qo'shilgan; $\frac{7}{5}$ — surat va maxraj almashgan, u butundan ham katta.)`,
          },
        },
        {
          say: r`Beshinchisi — ikki bosqichli masala. Sayyohlar birinchi kuni yo'lning o'ndan uch qismini, ikkinchi kuni o'ndan to'rt qismini bosib o'tishdi. Yo'lning qancha qismi qoldi?`,
          board: [
            {
              type: 'write',
              text: r`5) $\frac{3}{10}$ va $\frac{4}{10}$ o'tildi, qoldi $= \ ?$`,
              color: BLUE,
            },
            ...strip(-2, 10, 0, 3, BLUE),
            ...strip(-2, 10, 3, 7, GREEN),
          ],
          check: {
            question: 'Yo‘lning qancha qismi qoldi?',
            choices: [r`$\frac{3}{10}$`, r`$\frac{7}{10}$`, r`$\frac{7}{20}$`, r`$\frac{1}{10}$`],
            answerIndex: 0,
            explanation: r`O'tildi: $\frac{3}{10} + \frac{4}{10} = \frac{7}{10}$; qoldi: $\frac{10}{10} - \frac{7}{10} = \frac{3}{10}$. ($\frac{7}{10}$ — o'tilgan qism; $\frac{7}{20}$ — maxrajlar qo'shilgan; $\frac{1}{10} = \frac{4}{10} - \frac{3}{10}$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Maxrajlarni ham qo'shish: $\frac{2}{9} + \frac{5}{9} = \frac{7}{18}$ — \emph{noto'g'ri}. Tekshiruv: $\frac{7}{18}$ — yarimdan kam, $\frac{5}{9}$ esa yarimdan ko'p; qo'shganda yig'indi kamayib qolmaydi-ku! To'g'risi: $\frac{7}{9}$.
\end{remark}
\begin{remark}[2-xato]
«Maxraj katta — kasr katta» deb o'ylash: $\frac{1}{3} < \frac{1}{5}$ — \emph{noto'g'ri}. Ko'p bo'lakka bo'lsak, bo'laklar mayda: $\frac{1}{3} > \frac{1}{5}$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — maxrajlarni ham qo'shib yuborish: to'qqizdan ikki qo'shuv to'qqizdan besh — o'n sakkizdan yetti, deyishadi. Lekin maxraj — bo'lakning nomi. Uchta olma qo'shuv beshta olma — sakkizta olma: olma olmaligicha qoladi, nomi o'zgarmaydi! To'g'risi: to'qqizdan yetti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{2}{9} + \frac{5}{9} = \frac{7}{18}$ ✗`, color: RED },
            { type: 'write', text: r`$\frac{2}{9} + \frac{5}{9} = \frac{7}{9}$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — maxraj katta bo'lsa, kasr ham katta, deb o'ylash. Uchdan bir beshdan birdan kichik, deyishadi, chunki uch beshdan kichik. Yo'q! Pitsani beshga bo'lsak, bo'laklar mayda. Uchdan bir katta. Shubha bo'lsa — tasma chizing.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{3} < \frac{1}{5}$ ✗ $\quad \frac{1}{3} > \frac{1}{5}$ ✓`,
              color: RED,
            },
            ...strip(0, 3, 0, 1, BLUE, '1/3'),
            ...strip(-2.5, 5, 0, 1, BLUE, '1/5'),
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'rtta yozuvdan faqat bittasi to'g'ri. Qaysi biri? Har birini qoidalar bilan tekshiring.`,
          board: [{ type: 'write', text: 'Qaysi yozuv to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi yozuv to‘g‘ri?',
            choices: [
              r`$\frac{2}{9} + \frac{5}{9} = \frac{7}{18}$`,
              r`$\frac{1}{3} < \frac{1}{5}$`,
              r`$\frac{7}{10} - \frac{3}{10} = \frac{4}{10}$`,
              r`$\frac{4}{8} > \frac{5}{8}$`,
            ],
            answerIndex: 2,
            explanation: r`$\frac{7 - 3}{10} = \frac{4}{10}$ ✓. Qolganlari: $\frac{2}{9} + \frac{5}{9} = \frac{7}{9}$ (maxraj qo'shilmaydi); $\frac{1}{3} > \frac{1}{5}$; $\frac{4}{8} < \frac{5}{8}$ (maxraj bir xil, $4 < 5$).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Maxrajlar bir xil — surati katta kasr katta.
\item Suratlar bir xil — maxraji kichik kasr katta.
\item $\frac{a}{n} \pm \frac{b}{n} = \frac{a \pm b}{n}$: maxraj o'zgarmaydi.
\item Butun: $1 = \frac{n}{n}$.
\end{itemize}
\textbf{Keyingi mavzular:} bo'lagiga ko'ra butunni topish; 5-sinfda — maxrajlari har xil kasrlarni qo'shish.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Maxrajlar bir xil bo'lsa — suratlarni solishtiramiz. Suratlar bir xil bo'lsa — maxraji kichik kasr katta. Qo'shish va ayirishda suratlarni qo'shamiz yoki ayiramiz, maxraj o'zgarmaydi. Butunni esa maxrajdek suratli kasr qilib yozamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'Maxraj bir xil → surat katta — kasr katta' },
            { type: 'write', text: 'Surat bir xil → maxraj kichik — kasr katta' },
            { type: 'formula', latex: r`\frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$1 = \frac{n}{n}$`, color: GREEN },
          ],
        },
        {
          say: r`Uyda olma yoki nonni teng bo'laklarga bo'lib, oilangiz bilan «kim qancha yedi?» o'yinini o'ynang. Keyingi darsda bo'lagiga ko'ra butunni topishni o'rganamiz. Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: 'Keyingi: qismiga ko‘ra butun', color: GRAY }],
        },
      ],
    },
  ],
};
