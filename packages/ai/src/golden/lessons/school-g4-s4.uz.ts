import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const rd = (v: number) => Math.round(v * 100) / 100;
/** Tasma (lenta): chap chekka x0, kengligi w, pastki chekka y, n ta teng bo'lakka bo'lingan. */
const strip = (n: number, y: number, x0 = -6, w = 12, h = 1.2) => [
  {
    type: 'polygon' as const,
    points: [
      [x0, y],
      [x0 + w, y],
      [x0 + w, y + h],
      [x0, y + h],
    ] as P[],
  },
  ...Array.from({ length: n - 1 }, (_, i) => ({
    type: 'line' as const,
    from: [rd(x0 + ((i + 1) * w) / n), y] as P,
    to: [rd(x0 + ((i + 1) * w) / n), y + h] as P,
  })),
];
/** Tasmaning dastlabki k ta bo'lagi ostiga rangli chiziq (olingan bo'laklar). */
const take = (k: number, n: number, y: number, color = RED, x0 = -6, w = 12) => ({
  type: 'line' as const,
  from: [x0, y - 0.3] as P,
  to: [rd(x0 + (k * w) / n), y - 0.3] as P,
  color,
});
/** Pirog (doira) n ta teng bo'lakka kesilgan. */
const pie = (n: number, cx: number, cy: number, rad: number) => [
  { type: 'circle' as const, center: [cx, cy] as P, r: rad },
  ...Array.from({ length: n }, (_, k) => {
    const a = Math.PI / 2 - (2 * Math.PI * k) / n;
    return {
      type: 'line' as const,
      from: [cx, cy] as P,
      to: [rd(cx + rad * Math.cos(a)), rd(cy + rad * Math.sin(a))] as P,
    };
  }),
];

/** 4-sinf. Kasrlarni taqqoslash, bir xil maxrajli kasrlarni qo'shish va ayirish, bo'lagiga ko'ra butunni topish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s4',
  locale: 'uz',
  grade: 4,
  plan: {
    title: "Kasrlar: taqqoslash, qo'shish va butunni topish",
    objectives: [
      "Maxrajlari bir xil kasrlarni suratlari bo'yicha taqqoslay oladi",
      "Suratlari bir xil kasrlarni maxrajlari bo'yicha taqqoslay oladi",
      r`Bir xil maxrajli kasrlarni qo'sha va ayira oladi, butunni $\frac{n}{n}$ ko'rinishida yoza oladi`,
      "Sonning bir yoki bir nechta ulushi ma'lum bo'lsa, butun sonni topa oladi",
      'Kasrlarga doir hayotiy masalalarni chizma (tasma) yordamida yecha oladi',
    ],
    prerequisites: [
      'Ulush va kasr: surat va maxraj',
      "Sonning ulushini topish (sonni maxrajga bo'lish)",
      "Ko'paytirish va bo'lish jadvali",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: kasr nima?',
        goal: "Surat va maxraj ma'nosini tasma yordamida yangilash",
        keyPoints: [
          "Maxraj — butun nechta teng bo'lakka bo'lingan",
          "Surat — nechta bo'lak olingan",
          "Tasmada 5 bo'lakdan 3 tasi: 3/5",
        ],
        exampleIdeas: ['3/5 tasmada', '3/8 — savol'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "Pirog va sinf haqidagi savollar bilan qiziqish uyg'otish",
        keyPoints: [
          "Ali pirogning 3/8 qismini, Vali 2/8 qismini yedi: kim ko'p yedi, birga qancha?",
          "Sinfning 1/3 qismi 9 o'quvchi — sinfda nechta o'quvchi?",
        ],
        exampleIdeas: ['3/8 va 2/8', '1/3 qismi 9'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Tasmalarda solishtiramiz',
        goal: "Kasrlarni taqqoslash qoidalarini o'quvchi o'zi payqashi",
        keyPoints: [
          "Bir xil tasma, bir xil bo'laklar: 5/8 va 3/8",
          "Har xil bo'laklar: 1/5 va 1/7 — beshdan bir bo'lak katta",
          'Demak 2/5 > 2/7',
        ],
        exampleIdeas: ['5/8 > 3/8', '1/5 > 1/7'],
      },
      {
        id: 'compare',
        kind: 'define',
        title: 'Kasrlarni taqqoslash qoidalari',
        goal: 'Ikki qoidani aniq ifodalash va mashq qilish',
        keyPoints: [
          "Maxrajlari teng bo'lsa — surati kattasi katta",
          "Suratlari teng bo'lsa — maxraji kichigi katta",
          'Surati maxrajiga teng kasr butun 1 ga teng',
        ],
        exampleIdeas: ['4/9 < 7/9', '3/4 > 3/10', '6/6 = 1'],
      },
      {
        id: 'add',
        kind: 'method',
        title: "Bir xil maxrajli kasrlarni qo'shish va ayirish",
        goal: "Suratlar qo'shiladi, maxraj o'zgarmaydi",
        keyPoints: [
          '3/8 + 2/8 = 5/8 (pirog)',
          '7/9 − 4/9 = 3/9',
          'Butun 1 = 8/8: pirogdan qancha qoldi?',
        ],
        exampleIdeas: ['3/8 + 2/8', '1 − 5/8 = 3/8', '4/11 + 5/11'],
      },
      {
        id: 'whole',
        kind: 'method',
        title: "Bo'lagiga ko'ra butunni topish",
        goal: "Bitta bo'lakni topib, butunni ko'paytirish orqali topish",
        keyPoints: [
          "1/4 qismi 9 bo'lsa, butun 9·4 = 36",
          "m/k qismi a bo'lsa: avval a : m, keyin · k",
          'Kitobning 3/5 qismi 60 bet → 100 bet',
        ],
        exampleIdeas: ['1/4 → 9', '3/5 → 60 bet', "1/3 qismi 9 o'quvchi"],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: taqqoslash → qo'shish → butunni topish → aralash masala",
        keyPoints: [
          'Kasrlarni tartiblash',
          'Pirogdan qancha qoldi',
          "Yo'lning 2/7 qismi 14 km",
          "Pulning 1/4 qismi sarflandi, 6000 so'm qoldi",
          'Kitob: ikki kunda 2/9 va 4/9, 30 bet qoldi',
        ],
        exampleIdeas: ['1/10<3/10<7/10<9/10', '4/12', '49 km', "8000 so'm", '90 bet'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, tuzatish",
        keyPoints: [
          "Maxrajlarni ham qo'shib yuborish",
          "Maxraji katta kasrni katta deb o'ylash",
          "Butunni topishda ko'paytirish o'rniga bo'lish",
        ],
        exampleIdeas: ['2/9 + 5/9 ≠ 7/18', '2/7 > 2/5 (xato)', '9 : 4 (xato)'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Uch qoidani jamlash',
        keyPoints: [
          'Maxrajlari teng kasrlardan surati kattasi katta, suratlari teng kasrlardan esa maxraji kichigi katta.',
          "Bir xil maxrajli kasrlarni qo'shish va ayirishda suratlar qo'shiladi yoki ayiriladi, maxraj esa o'zgarmaydi.",
          "Sonning bir necha ulushi ma'lum bo'lsa, avval bitta ulushni topamiz, keyin uni maxrajga ko'paytirib butunni topamiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Butunni bir nechta \textbf{teng} bo'lakka bo'lib, ulardan bir nechtasini olsak, \textbf{kasr} hosil bo'ladi.
\begin{definition}
$\frac{a}{b}$ kasrda $b$ — \textbf{maxraj}: butun nechta teng bo'lakka bo'lingani; $a$ — \textbf{surat}: nechta bo'lak olingani.
\end{definition}
\begin{example}
Tasma $5$ ta teng bo'lakka bo'lindi va $3$ tasi bo'yaldi. Tasmaning $\frac{3}{5}$ qismi bo'yalgan: maxraj $5$, surat $3$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun biz kasrlar bilan do'stlashamiz. Doskaga qarang: bu tasma beshta teng bo'lakka bo'lingan. Men uchta bo'lakni qizil chiziq bilan belgiladim. Demak, tasmaning beshdan uch qismi olindi.`,
          board: [
            { type: 'write', text: 'Kasr nima?', color: BLUE },
            ...strip(5, 0),
            take(3, 5, 0),
            { type: 'write', text: r`Tasmaning $\frac{3}{5}$ qismi` },
          ],
        },
        {
          say: r`Pastdagi son — maxraj, u butun nechta teng bo'lakka bo'linganini aytadi. Yuqoridagi son — surat, u nechta bo'lak olinganini aytadi. Endi siz ayting: butun sakkizta bo'lakka bo'lindi, uchtasi olindi. Bu qaysi kasr?`,
          board: [
            { type: 'write', text: r`$5$ — maxraj (nechta bo'lak)`, color: BLUE },
            { type: 'write', text: r`$3$ — surat (nechtasi olindi)`, color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Butun $8$ ta teng bo'lakka bo'lindi, $3$ tasi olindi. Bu qaysi kasr?`,
            choices: [r`$\frac{3}{8}$`, r`$\frac{8}{3}$`, r`$\frac{5}{8}$`, r`$\frac{3}{5}$`],
            answerIndex: 0,
            explanation: r`Maxraj — bo'laklar soni $8$, surat — olingan bo'laklar $3$: $\frac{3}{8}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[pirog]
Pirog $8$ ta teng bo'lakka kesildi. Ali $3$ bo'lak, ya'ni pirogning $\frac{3}{8}$ qismini, Vali esa $\frac{2}{8}$ qismini yedi. Kim ko'proq yedi? Ikkalasi birga pirogning qancha qismini yedi? Qancha qism qoldi?
\end{example}
\begin{example}[sinf]
Sinf o'quvchilarining $\frac{1}{3}$ qismi — $9$ nafar qiz. Sinfda jami nechta o'quvchi bor?
\end{example}
Bu savollarga javob berish uchun bugun kasrlarni \textbf{taqqoslash}, \textbf{qo'shish} va bo'lagiga ko'ra \textbf{butunni topishni} o'rganamiz.`,
      steps: [
        {
          say: r`Mana mazali pirog, onam uni sakkizta teng bo'lakka kesdi. Ali uch bo'lak yedi, Vali ikki bo'lak yedi. Kim ko'proq yedi? Ikkalasi birga pirogning qancha qismini yedi? Qancha qoldi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Pirog 8 bo'lakka kesildi", color: BLUE },
            ...pie(8, 0, -2, 3.5),
            { type: 'write', text: r`Ali: $\frac{3}{8}$, Vali: $\frac{2}{8}$. Kim ko'p?` },
          ],
        },
        {
          say: r`Yana bir savol. Sinfdagi o'quvchilarning uchdan bir qismi to'qqizta qiz. Sinfda jami nechta o'quvchi bor? Bu savollarning hammasiga bugun javob topamiz. Diqqat bilan kuzatib boring!`,
          board: [
            { type: 'write', text: r`Sinfning $\frac{1}{3}$ qismi — 9 nafar. Jami?`, color: BLUE },
            { type: 'write', text: "Taqqoslash, qo'shish, butunni topish", color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Ikki bir xil tasmani $8$ ta teng bo'lakka bo'lamiz. Birinchisida $5$ ta, ikkinchisida $3$ ta bo'lak olamiz. Bo'laklar bir xil, demak ko'p bo'lak olingan kasr katta:
\[ \frac{5}{8} > \frac{3}{8}. \]
Endi bir tasmani $5$ ga, ikkinchisini $7$ ga bo'lamiz. Beshdan bir bo'lak yettidan bir bo'lakdan \textbf{kattaroq}, chunki butun kamroq bo'lakka bo'lingan:
\[ \frac{1}{5} > \frac{1}{7}, \qquad \frac{2}{5} > \frac{2}{7}. \]`,
      steps: [
        {
          say: r`Keling, tasmalarda solishtiramiz. Ikkala tasma bir xil, ikkalasi ham sakkizta bo'lakka bo'lingan. Yuqorida beshta bo'lak, pastda uchta bo'lak olindi. Qarang, qizil chiziq uzunroq — sakkizdan besh katta!`,
          board: [
            { type: 'newPage' },
            ...strip(8, 2),
            take(5, 8, 2),
            ...strip(8, -2),
            take(3, 8, -2, BLUE),
            { type: 'write', text: r`$\frac{5}{8} > \frac{3}{8}$`, color: GREEN },
          ],
        },
        {
          say: r`Endi qiziqroq holat. Yuqoridagi tasma beshta bo'lakka, pastdagisi yettita bo'lakka bo'lingan. Har biridan bittadan bo'lak olamiz. Qaysi bo'lak katta? Qarang: bo'laklar qancha ko'p bo'lsa, har biri shuncha kichik bo'ladi!`,
          board: [
            { type: 'newPage' },
            ...strip(5, 2),
            take(1, 5, 2),
            ...strip(7, -2),
            take(1, 7, -2, BLUE),
            { type: 'write', text: r`$\frac{1}{5}$ va $\frac{1}{7}$: qaysi katta?` },
          ],
        },
        {
          say: r`Tasavvur qiling: bir xil tort besh kishiga yoki yetti kishiga teng bo'linyapti. Qaysi holda sizga kattaroq bo'lak tegadi? O'ylab, javobni tanlang.`,
          board: [],
          check: {
            question: r`Qaysi kasr katta: $\frac{1}{5}$ yoki $\frac{1}{7}$?`,
            choices: [r`$\frac{1}{5}$`, r`$\frac{1}{7}$`, 'Ular teng'],
            answerIndex: 0,
            explanation: r`Butun $5$ ta bo'lakka bo'linsa, har bir bo'lak $7$ ta bo'lakka bo'lingandagidan katta: $\frac{1}{5} > \frac{1}{7}$.`,
          },
        },
      ],
    },
    /* 4. compare (define) */
    {
      materialLatex: r`\begin{rule}[maxrajlari bir xil]
Maxrajlari bir xil kasrlardan surati katta bo'lgani katta:
\[ \frac{5}{8} > \frac{3}{8}, \qquad \frac{4}{9} < \frac{7}{9}. \]
\end{rule}
\begin{rule}[suratlari bir xil]
Suratlari bir xil kasrlardan maxraji kichik bo'lgani katta:
\[ \frac{2}{5} > \frac{2}{7}, \qquad \frac{3}{4} > \frac{3}{10}. \]
\end{rule}
\begin{remark}
Surati maxrajiga teng kasr butunga teng: $\frac{6}{6} = \frac{9}{9} = 1$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ikki qoidani yozamiz. Birinchisi: maxrajlar bir xil bo'lsa, bo'laklar bir xil — qaysi kasrda bo'lak ko'p, o'sha katta. Ya'ni surati kattasi katta.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1-qoida: maxrajlar teng', color: BLUE },
            { type: 'write', text: r`Surati katta — kasr katta: $\frac{5}{8} > \frac{3}{8}$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ikkinchisi: suratlar bir xil bo'lsa, bo'laklar soni bir xil, lekin bo'laklarning kattaligi har xil. Maxraji kichik kasrda bo'laklar katta. Shuning uchun beshdan ikki yettidan ikkidan katta.`,
          board: [
            { type: 'write', text: '2-qoida: suratlar teng', color: BLUE },
            { type: 'write', text: r`Maxraji kichik — kasr katta: $\frac{2}{5} > \frac{2}{7}$` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Butun: $\frac{6}{6} = \frac{9}{9} = 1$`, color: GREEN },
          ],
        },
        {
          say: r`Qani, qoidalarni sinaymiz. Quyidagi yozuvlardan qaysi biri to'g'ri? Avval maxrajlarga, keyin suratlarga qarang.`,
          board: [],
          check: {
            question: "Qaysi yozuv to'g'ri?",
            choices: [
              r`$\frac{3}{4} > \frac{3}{10}$`,
              r`$\frac{4}{9} > \frac{7}{9}$`,
              r`$\frac{2}{7} > \frac{2}{5}$`,
              r`$\frac{5}{5} < \frac{4}{5}$`,
            ],
            answerIndex: 0,
            explanation: r`Suratlar teng, maxraji kichigi katta: $\frac{3}{4} > \frac{3}{10}$. Qolganlarida belgi teskari.`,
          },
        },
      ],
    },
    /* 5. add (method) */
    {
      materialLatex: r`\begin{rule}
Bir xil maxrajli kasrlarni qo'shishda (ayirishda) suratlar qo'shiladi (ayiriladi), maxraj o'zgarmaydi:
\[ \frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}, \qquad \frac{a}{n} - \frac{b}{n} = \frac{a - b}{n}. \]
\end{rule}
\begin{example}
Pirog masalasi: Ali va Vali birga $\frac{3}{8} + \frac{2}{8} = \frac{5}{8}$ qismini yedi. Butun pirog $1 = \frac{8}{8}$, demak qolgani:
\[ \frac{8}{8} - \frac{5}{8} = \frac{3}{8}. \]
\end{example}
\begin{example}
$\frac{7}{9} - \frac{4}{9} = \frac{3}{9}$.
\end{example}`,
      steps: [
        {
          say: r`Pirogga qaytamiz. Ali uch bo'lak, Vali ikki bo'lak yedi — birga beshta bo'lak. Bo'laklar o'sha-o'sha sakkizdan bir bo'laklar, ular o'zgarmadi! Shuning uchun suratlarni qo'shamiz, maxraj sakkizligicha qoladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{3}{8} + \frac{2}{8} = \frac{3 + 2}{8} = \frac{5}{8}$` },
            { type: 'write', text: "Suratlar qo'shiladi, maxraj o'zgarmaydi", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Pirogdan qancha qoldi? Butun pirog sakkizta bo'lak, ya'ni sakkizdan sakkiz. Undan beshtasi yeyildi: sakkizdan sakkiz minus sakkizdan besh — sakkizdan uch qoldi. Ayirish ham xuddi shunday: suratlarni ayiramiz.`,
          board: [
            { type: 'write', text: r`Butun pirog: $1 = \frac{8}{8}$`, color: BLUE },
            {
              type: 'write',
              text: r`$\frac{8}{8} - \frac{5}{8} = \frac{3}{8}$ qoldi`,
              color: GREEN,
            },
            { type: 'write', text: r`$\frac{7}{9} - \frac{4}{9} = \frac{3}{9}$` },
          ],
        },
        {
          say: r`Endi siz hisoblang. O'n birdan to'rtga o'n birdan beshni qo'shing. Maxrajni nima qilish kerakligini unutmang!`,
          board: [{ type: 'write', text: r`$\frac{4}{11} + \frac{5}{11} = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{4}{11} + \frac{5}{11}$ nechaga teng?`,
            choices: [r`$\frac{9}{11}$`, r`$\frac{9}{22}$`, r`$\frac{20}{11}$`, r`$\frac{1}{11}$`],
            answerIndex: 0,
            explanation: r`Suratlarni qo'shamiz: $4 + 5 = 9$, maxraj $11$ qoladi: $\frac{9}{11}$.`,
          },
        },
      ],
    },
    /* 6. whole (method) */
    {
      materialLatex: r`\begin{rule}[butunni topish]
Agar sonning $\frac{1}{k}$ qismi $a$ ga teng bo'lsa, butun son $a\cdot k$ ga teng, chunki butun $k$ ta shunday teng bo'lakdan iborat.

Agar sonning $\frac{m}{k}$ qismi $a$ ga teng bo'lsa, avval bitta bo'lakni topamiz: $a : m$, keyin butunni: $(a : m)\cdot k$.
\end{rule}
\begin{example}
Sonning $\frac{1}{4}$ qismi $9$ ga teng. Son $9\cdot 4 = 36$.
\end{example}
\begin{example}
Kitobning $\frac{3}{5}$ qismi $60$ bet. Bitta bo'lak $60 : 3 = 20$ bet, butun kitob $20\cdot 5 = 100$ bet.
\end{example}`,
      steps: [
        {
          say: r`Endi teskari masala. Sonning to'rtdan bir qismi to'qqizga teng. Tasmani chizamiz: to'rtta teng bo'lak, bittasida to'qqiz. Har bir bo'lak bir xil, demak hammasida to'qqizdan! Butun son: to'qqiz karra to'rt — o'ttiz olti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Sonning $\frac{1}{4}$ qismi $= 9$`, color: BLUE },
            ...strip(4, 1),
            { type: 'point', at: [-4.5, 1.6], label: '9' },
            { type: 'point', at: [-1.5, 1.6], label: '9' },
            { type: 'point', at: [1.5, 1.6], label: '9' },
            { type: 'point', at: [4.5, 1.6], label: '9' },
            { type: 'write', text: r`Butun: $9\cdot 4 = 36$`, color: GREEN },
          ],
        },
        {
          say: r`Bir nechta bo'lak berilsa-chi? Kitobning beshdan uch qismi oltmish bet. Uch bo'lak oltmish bo'lsa, bitta bo'lak oltmish bo'lingan uch — yigirma bet. Butun kitob beshta bo'lak: yigirma karra besh — yuz bet.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Kitobning $\frac{3}{5}$ qismi $= 60$ bet`, color: BLUE },
            ...strip(5, 1),
            take(3, 5, 1),
            { type: 'write', text: r`Bitta bo'lak: $60 : 3 = 20$ bet` },
            { type: 'write', text: r`Butun: $20\cdot 5 = 100$ bet`, color: GREEN },
            { type: 'write', text: "Suratga bo'lamiz, maxrajga ko'paytiramiz", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi darsning boshidagi savol. Sinfning uchdan bir qismi to'qqizta qiz. Sinfda nechta o'quvchi bor? Tasmani ko'z oldingizga keltiring va hisoblang.`,
          board: [
            {
              type: 'write',
              text: r`Sinfning $\frac{1}{3}$ qismi $= 9$. Jami $= \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`Sinfning $\frac{1}{3}$ qismi $9$ o'quvchi. Sinfda nechta o'quvchi bor?`,
            choices: ['$27$', '$3$', '$12$', '$6$'],
            answerIndex: 0,
            explanation: r`Butun $3$ ta teng bo'lakdan iborat, har biri $9$: $9\cdot 3 = 27$ o'quvchi.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Kasrlarni o'sish tartibida yozing: $\frac{3}{10}$, $\frac{7}{10}$, $\frac{1}{10}$, $\frac{9}{10}$.
\end{example}
\begin{solution}
Maxrajlar bir xil, suratlarni solishtiramiz: $\frac{1}{10} < \frac{3}{10} < \frac{7}{10} < \frac{9}{10}$.
\end{solution}
\begin{example}
Pirog $12$ ta teng bo'lakka kesildi. Ali $3$ bo'lak, Vali $5$ bo'lak yedi. Pirogning qancha qismi qoldi?
\end{example}
\begin{solution}
Yeyildi: $\frac{3}{12} + \frac{5}{12} = \frac{8}{12}$. Qoldi: $\frac{12}{12} - \frac{8}{12} = \frac{4}{12}$.
\end{solution}
\begin{example}
Sayyoh yo'lning $\frac{2}{7}$ qismini o'tdi, bu $14$ km. Butun yo'l necha km?
\end{example}
\begin{solution}
Bitta bo'lak: $14 : 2 = 7$ km. Butun yo'l: $7\cdot 7 = 49$ km.
\end{solution}
\begin{example}
Nodira pulining $\frac{1}{4}$ qismini sarfladi va unda $6000$ so'm qoldi. Avval unda qancha pul bor edi?
\end{example}
\begin{solution}
Pul $4$ bo'lak, $1$ tasi sarflandi, $3$ tasi qoldi. Bitta bo'lak: $6000 : 3 = 2000$ so'm. Butun: $2000\cdot 4 = 8000$ so'm.
\end{solution}
\begin{example}[qiyinroq]
Lola birinchi kuni kitobning $\frac{2}{9}$ qismini, ikkinchi kuni $\frac{4}{9}$ qismini o'qidi. O'qilmagan $30$ bet qoldi. Kitob necha betli?
\end{example}
\begin{solution}
O'qildi: $\frac{2}{9} + \frac{4}{9} = \frac{6}{9}$. Qoldi: $\frac{9}{9} - \frac{6}{9} = \frac{3}{9}$ — bu $30$ bet. Bitta bo'lak: $30 : 3 = 10$ bet, butun kitob: $10\cdot 9 = 90$ bet.

Tekshirish: $20 + 40 + 30 = 90$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi oson: to'rtta kasrni kichigidan kattasiga qarab yozamiz. Maxrajlar bir xil — o'n, demak faqat suratlarga qaraymiz: bir, uch, yetti, to'qqiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\frac{3}{10}, \frac{7}{10}, \frac{1}{10}, \frac{9}{10}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{1}{10} < \frac{3}{10} < \frac{7}{10} < \frac{9}{10}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchisi: pirog o'n ikki bo'lakka kesildi, Ali uchta, Vali beshta bo'lak yedi. Birga o'n ikkidan sakkiz. Butun pirog o'n ikkidan o'n ikki, demak o'n ikkidan to'rt qoldi.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{3}{12} + \frac{5}{12} = \frac{8}{12}$ yeyildi`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{12}{12} - \frac{8}{12} = \frac{4}{12}$ qoldi`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Uchinchisi: sayyoh yo'lning yettidan ikki qismini o'tdi — o'n to'rt kilometr. Ikki bo'lak o'n to'rt bo'lsa, bitta bo'lak yetti kilometr. Butun yo'l yettita bo'lak: yetti karra yetti — qirq to'qqiz kilometr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) Yo'lning $\frac{2}{7}$ qismi $= 14$ km`, color: BLUE },
            ...strip(7, 0),
            take(2, 7, 0),
            { type: 'write', text: r`$14 : 2 = 7$ km, $\ 7\cdot 7 = 49$ km`, color: GREEN },
          ],
          check: {
            question: r`Sonning $\frac{3}{4}$ qismi $24$ ga teng. Sonni toping.`,
            choices: ['$32$', '$18$', '$8$', '$96$'],
            answerIndex: 0,
            explanation: r`Bitta bo'lak: $24 : 3 = 8$. Butun: $8\cdot 4 = 32$.`,
          },
        },
        {
          say: r`To'rtinchisi qiyinroq. Nodira pulining to'rtdan birini sarfladi, olti ming so'm qoldi. Diqqat: olti ming — bitta bo'lak emas! To'rt bo'lakdan bittasi ketdi, uchtasi qoldi. Bitta bo'lak ikki ming, butun pul sakkiz ming so'm.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Sarflandi $\frac{1}{4}$, qoldi $6000$ so'm`, color: BLUE },
            ...strip(4, 0),
            take(1, 4, 0, RED),
            { type: 'line', from: [-3, -0.6], to: [6, -0.6], color: GREEN },
            { type: 'write', text: r`Qoldi 3 bo'lak: $6000 : 3 = 2000$` },
            { type: 'write', text: r`Butun: $2000\cdot 4 = 8000$ so'm`, color: GREEN },
          ],
        },
        {
          say: r`Va eng qiyini. Lola birinchi kuni kitobning to'qqizdan ikkisini, ikkinchi kuni to'qqizdan to'rtini o'qidi, o'ttiz bet qoldi. Avval qo'shamiz: to'qqizdan olti o'qildi, demak to'qqizdan uch qoldi — bu o'ttiz bet. Bitta bo'lak o'n bet, butun kitob to'qson bet!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $\frac{2}{9}$ va $\frac{4}{9}$ o'qildi, 30 bet qoldi`,
              color: BLUE,
            },
            { type: 'write', text: r`O'qildi: $\frac{2}{9} + \frac{4}{9} = \frac{6}{9}$` },
            { type: 'write', text: r`Qoldi: $\frac{9}{9} - \frac{6}{9} = \frac{3}{9}$ — 30 bet` },
            { type: 'write', text: r`$30 : 3 = 10$, $\ 10\cdot 9 = 90$ bet`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Kitobning $\frac{5}{8}$ qismi o'qildi, $15$ bet qoldi. Kitob necha betli?`,
            choices: ['$40$', '$24$', '$120$', '$5$'],
            answerIndex: 0,
            explanation: r`Qoldi $\frac{8}{8} - \frac{5}{8} = \frac{3}{8}$ — bu $15$ bet. Bitta bo'lak $15 : 3 = 5$, kitob $5\cdot 8 = 40$ bet.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Maxrajlarni ham qo'shish: $\frac{2}{9} + \frac{5}{9} = \frac{7}{18}$ — \emph{noto'g'ri}. Bo'laklar to'qqizdan bir bo'lib qoladi, faqat ularning soni o'zgaradi: $\frac{2}{9} + \frac{5}{9} = \frac{7}{9}$.
\end{remark}
\begin{remark}[2-xato]
Maxraji katta kasrni katta deb o'ylash: $\frac{2}{7} > \frac{2}{5}$ — \emph{noto'g'ri}. Bo'laklar ko'p bo'lsa, har biri kichik: $\frac{2}{7} < \frac{2}{5}$.
\end{remark}
\begin{remark}[3-xato]
Butunni topishda bo'lish: «sonning $\frac{1}{4}$ qismi $9$» bo'lsa, $9 : 4$ emas, $9\cdot 4 = 36$. Butun bo'lakdan \textbf{katta} bo'lishi kerak.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: maxrajlarni ham qo'shib yuborish. To'qqizdan ikki qo'shuv to'qqizdan besh — o'n sakkizdan yetti deb yozishadi. Lekin o'ylang: pirogni qo'shganda bo'laklar kichrayib qolmaydi-ku!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{2}{9} + \frac{5}{9} = \frac{7}{18}$ ✗`, color: RED },
            { type: 'write', text: r`$\frac{2}{9} + \frac{5}{9} = \frac{7}{9}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: maxraji katta kasrni katta deb o'ylash. Yettidan ikki beshdan ikkidan katta emas, kichik! Uchinchi xato: butunni topishda bo'lib yuborish. To'rtdan bir qismi to'qqiz bo'lsa, butun to'qqizdan katta bo'lishi kerak — ko'paytiramiz.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{2}{7} > \frac{2}{5}$ ✗ $\quad \frac{2}{7} < \frac{2}{5}$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{1}{4}$ qismi 9: $9 : 4$ ✗, $\ 9\cdot 4 = 36$ ✓` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi o'zingizni tekshiring. Quyidagi yig'indini to'g'ri hisoblang va xatoga tushmang.`,
          board: [{ type: 'write', text: r`$\frac{2}{7} + \frac{3}{7} = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{2}{7} + \frac{3}{7}$ nechaga teng?`,
            choices: [r`$\frac{5}{7}$`, r`$\frac{5}{14}$`, r`$\frac{6}{7}$`, r`$\frac{5}{49}$`],
            answerIndex: 0,
            explanation: r`Suratlar qo'shiladi, maxraj o'zgarmaydi: $\frac{2 + 3}{7} = \frac{5}{7}$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Maxrajlari teng kasrlardan surati kattasi katta: $\frac{5}{8} > \frac{3}{8}$.
\item Suratlari teng kasrlardan maxraji kichigi katta: $\frac{2}{5} > \frac{2}{7}$.
\item Bir xil maxrajli kasrlar: $\frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}$, $\ \frac{a}{n} - \frac{b}{n} = \frac{a - b}{n}$; butun $1 = \frac{n}{n}$.
\item Sonning $\frac{m}{k}$ qismi $a$ bo'lsa, son $= (a : m)\cdot k$.
\end{itemize}
\textbf{Keyingi mavzular:} maxrajlari har xil kasrlarni taqqoslash va qo'shish, aralash sonlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Maxrajlar teng bo'lsa — surati kattasi katta, suratlar teng bo'lsa — maxraji kichigi katta. Bir xil maxrajli kasrlarni qo'shganda suratlarni qo'shamiz, maxraj o'zgarmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'write',
              text: r`$\frac{5}{8} > \frac{3}{8}$, $\quad \frac{2}{5} > \frac{2}{7}$`,
            },
            { type: 'formula', latex: r`\frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}` },
          ],
        },
        {
          say: r`Bo'lagiga ko'ra butunni topish uchun avval bitta bo'lakni topamiz, keyin uni maxrajga ko'paytiramiz. Keyingi darslarda maxrajlari har xil kasrlarni ham o'rganamiz. Endi uy vazifasini bajaring — omad!`,
          board: [
            { type: 'formula', latex: r`\text{son} = (a : m)\cdot k` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
