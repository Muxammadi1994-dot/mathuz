import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Likopcha (katta doira) va uning ichidagi n ta olma (kichik doirachalar, 2×2 joylashuvda). */
const plate = (cx: number, cy: number, n: number) => [
  { type: 'circle' as const, center: [cx, cy] as P, r: 1.8 },
  ...(
    [
      [-0.6, 0.6],
      [0.6, 0.6],
      [-0.6, -0.6],
      [0.6, -0.6],
      [0, 0],
    ] as P[]
  )
    .slice(0, n)
    .map(([dx, dy]) => ({ type: 'circle' as const, center: [cx + dx, cy + dy] as P, r: 0.4 })),
];
/** rows × cols nuqtalar jadvali (qatorlar va ustunlar). */
const grid = (rows: number, cols: number, x0: number, y0: number) =>
  Array.from({ length: rows * cols }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + (i % cols) * 1.5, y0 - Math.floor(i / cols) * 1.5] as P,
    r: 0.45,
  }));

/** 2-sinf. Ko'paytirish va bo'lishning ma'nosi, 2 va 5 ga ko'paytirish jadvali — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g2-s2',
  locale: 'uz',
  grade: 2,
  plan: {
    title: "Ko'paytirish va bo'lish",
    objectives: [
      "Bir xil qo'shiluvchilar yig'indisini ko'paytirish bilan yoza oladi: 4 + 4 + 4 = 4 · 3",
      "Ko'paytuvchi va ko'paytma so'zlarini to'g'ri ishlata oladi",
      "Bo'lishni teng taqsimlash sifatida tushunadi va ko'paytirish orqali tekshira oladi",
      "2 va 5 ga ko'paytirish jadvalini biladi, 3 va 4 ga ko'paytirishni qo'shish orqali topa oladi",
      "Teng guruhlar haqidagi masalalarni ko'paytirish va bo'lish bilan yecha oladi",
    ],
    prerequisites: ["100 ichida qo'shish va ayirish", 'Ikkitalab va beshtalab sanash'],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: ikkitalab va beshtalab sanash',
        goal: "Bir xil sonlarni qo'shish va sakrab sanashni eslash",
        keyPoints: [
          '2, 4, 6, 8, 10 — ikkitalab sanash',
          '5, 10, 15, 20 — beshtalab sanash',
          "2 + 2 + 2 = 6 — bir xil qo'shiluvchilar",
        ],
        exampleIdeas: ['2 + 2 + 2 = 6', '5 + 5 + 5 = 15'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Uzun qo'shishni qisqartiramiz",
        goal: "Ko'p marta bir xil sonni qo'shish uzun ekanini ko'rib, qisqa yozuvga ehtiyoj tug'dirish",
        keyPoints: [
          '9 ta likopchada 2 tadan olma: 2 + 2 + ... + 2 — juda uzun',
          'Qisqaroq yozish mumkinmi?',
        ],
        exampleIdeas: ["2 ni 9 marta qo'shish"],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Teng guruhlarni sanaymiz',
        goal: "Likopchalar va nuqtalar jadvali orqali «n tadan k marta» g'oyasini topish",
        keyPoints: [
          '3 ta likopchada 4 tadan olma: 4 + 4 + 4 = 12',
          '3 qator, har qatorda 4 tadan nuqta — yana 12',
          "4 ta likopchada 3 tadan ham 12: o'rin almashtirsa bo'ladi",
        ],
        exampleIdeas: ['4 + 4 + 4 = 12', '3 + 3 + 3 + 3 = 12', '2 + 2 + 2 + 2 + 2 = 10'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ko'paytirish va bo'lish nima?",
        goal: "Ko'paytirish va bo'lishni, ko'paytuvchi va ko'paytma so'zlarini aniq aytish",
        keyPoints: [
          '4 · 3 = 4 + 4 + 4 = 12: «4 ni 3 marta olamiz»',
          "4 va 3 — ko'paytuvchilar, 12 — ko'paytma",
          "Bo'lish — teng taqsimlash: 12 : 3 = 4",
          "Bo'lish ko'paytirishga teskari: 4 · 3 = 12, demak 12 : 3 = 4",
        ],
        exampleIdeas: ['4 · 3 = 12', '12 : 3 = 4', '3 + 3 + 3 + 3 + 3 = 3 · 5'],
      },
      {
        id: 'tables',
        kind: 'method',
        title: "2 va 5 ga ko'paytirish jadvali",
        goal: "2 va 5 ga ko'paytirish jadvalini qonuniyatlari bilan o'rganish",
        keyPoints: [
          "2 ga ko'paytirish — ikkilantirish: 2 · 7 = 7 + 7 = 14",
          "5 ga ko'paytmalar 0 yoki 5 bilan tugaydi",
          "Har keyingi ko'paytma oldingisidan bitta ko'paytuvchiga katta: 3 · 4 = 12, 3 · 5 = 15",
          "Ko'paytuvchilar o'rnini almashtirsa bo'ladi: 4 · 8 = 8 · 4",
          "Bo'lish — jadvalni teskari o'qish",
        ],
        exampleIdeas: ['2 · 7 = 14', '5 · 6 = 30', '5 · 7 = 35', '3 · 5 = 15'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: ko'paytirish masalasi → bo'lish masalasi → o'rin almashtirish → ikki bosqichli masala",
        keyPoints: [
          'Qutilardagi qalamlar',
          "Konfetlarni teng bo'lish",
          "O'rin almashtirish bilan tez hisoblash",
          "Bog'dagi daraxtlar — ikki bosqichli masala",
        ],
        exampleIdeas: [
          '2 · 5 = 10 ta qalam',
          '15 : 5 = 3 ta konfet',
          '2 · 9 = 9 · 2 = 18',
          '5 · 4 + 3 · 2 = 26',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'paytirishni qo'shish bilan, bo'lishni ayirish bilan adashtirmaslik",
        keyPoints: [
          "4 · 3 = 7 — ko'paytirish o'rniga qo'shish",
          '4 + 4 + 4 ni 4 · 4 deb yozish',
          "12 : 3 = 9 — bo'lish o'rniga ayirish",
        ],
        exampleIdeas: ['4 · 3 = 12', '4 + 4 + 4 = 4 · 3', '12 : 3 = 4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy g'oyalarni jamlash",
        keyPoints: [
          "Ko'paytirish — bir xil qo'shiluvchilarni qisqa yozish: 4 + 4 + 4 = 4 · 3 = 12.",
          "Bo'lish — teng taqsimlash, u ko'paytirishga teskari amal: 4 · 3 = 12 bo'lgani uchun 12 : 3 = 4.",
          "2 ga ko'paytirish — sonni ikkilantirish, 5 ga ko'paytmalar 0 yoki 5 bilan tugaydi, ko'paytuvchilar o'rnini almashtirsa ko'paytma o'zgarmaydi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Ikkitalab sanash:} $2,\ 4,\ 6,\ 8,\ 10,\ 12,\ 14,\ 16,\ 18,\ 20$.

\textbf{Beshtalab sanash:} $5,\ 10,\ 15,\ 20,\ 25,\ 30,\ 35,\ 40,\ 45,\ 50$.

Bir xil sonlarni qo'shish ham shunday sanashdir: $2 + 2 + 2 = 6$, $5 + 5 + 5 = 15$.`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun yangi amalni — ko'paytirishni o'rganamiz. Avval qo'l isitamiz: ikkitalab sanaymiz — ikki, to'rt, olti, sakkiz, o'n. Endi beshtalab — besh, o'n, o'n besh, yigirma.`,
          board: [
            { type: 'write', text: 'Ikkitalab:', color: BLUE },
            { type: 'write', text: r`$2,\ 4,\ 6,\ 8,\ 10,\ 12,\ 14$` },
            { type: 'write', text: 'Beshtalab:', color: BLUE },
            { type: 'write', text: r`$5,\ 10,\ 15,\ 20,\ 25,\ 30$` },
          ],
        },
        {
          say: r`Qarang, ikki qo'shuv ikki qo'shuv ikki — olti. Bu ikkitalab uch qadam sanash bilan bir xil. Siz qanday o'ylaysiz, besh qo'shuv besh qo'shuv besh nechaga teng?`,
          board: [
            { type: 'write', text: r`$2 + 2 + 2 = 6$`, color: GREEN },
            { type: 'write', text: r`$5 + 5 + 5 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$5 + 5 + 5$ nechaga teng?`,
            choices: ['$15$', '$10$', '$555$', '$20$'],
            answerIndex: 0,
            explanation: r`Beshtalab uch qadam sanaymiz: $5,\ 10,\ 15$. Demak $5 + 5 + 5 = 15$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[olmalar]
Dasturxonda $9$ ta likopcha bor, har birida $2$ tadan olma. Jami nechta olma?
\[ 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 = 18. \]
\end{example}
Yozuv juda uzun bo'ldi, va nechta ikkini yozganimizni sanab adashib ketish oson. Bir xil sonlarni ko'p marta qo'shishni \textbf{qisqa yozish} kerak — buning uchun ko'paytirish o'ylab topilgan.`,
      steps: [
        {
          say: r`Endi bir masala. Bayramda dasturxonga to'qqizta likopcha qo'yildi, har birida ikkitadan olma. Jami nechta olma? Ikkini to'qqiz marta qo'shishimiz kerak — qarang, qanday uzun yozuv chiqdi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '9 ta likopcha, har birida 2 tadan olma', color: BLUE },
            { type: 'write', text: r`$2+2+2+2+2+2+2+2+2 = 18$` },
            ...[4.5, 0, -4.5].flatMap((y) => [-5, 0, 5].flatMap((x) => plate(x, y, 2))),
          ],
        },
        {
          say: r`Agar likopchalar yuzta bo'lsa-chi? Ikkini yuz marta yozamizmi? Albatta yo'q! Matematiklar buning uchun qisqa yozuv o'ylab topishgan. U ko'paytirish deyiladi — bugun shuni o'rganamiz.`,
          board: [
            { type: 'write', text: 'Juda uzun! Qisqaroq yozish kerak', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\begin{example}
$3$ ta likopchaning har birida $4$ tadan olma bor. Jami: $4 + 4 + 4 = 12$ ta olma. Biz $4$ ni $3$ marta oldik.
\end{example}
\begin{example}
Nuqtalarni $3$ ta qatorga, har qatorga $4$ tadan teramiz. Qatorlab sanasak: $4 + 4 + 4 = 12$. Ustunlab sanasak: $4$ ta ustun, har birida $3$ tadan: $3 + 3 + 3 + 3 = 12$. Natija bir xil!
\end{example}`,
      steps: [
        {
          say: r`Keling, kichikroq misoldan boshlaymiz. Uchta likopcha chizaman, har biriga to'rttadan olma. Sanaymiz: to'rt, sakkiz, o'n ikki. Biz to'rtni uch marta oldik!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3 ta likopcha, har birida 4 tadan', color: BLUE },
            ...plate(-5, -3, 4),
            ...plate(0, -3, 4),
            ...plate(5, -3, 4),
            { type: 'write', text: r`$4 + 4 + 4 = 12$`, color: GREEN },
            { type: 'write', text: r`$4$ ni $3$ marta oldik` },
          ],
        },
        {
          say: r`Endi o'n ikkita nuqtani qatorlarga teraman: uchta qator, har birida to'rttadan. Qatorlab sanasak — to'rt qo'shuv to'rt qo'shuv to'rt. Ustunlab sanasak — to'rtta ustun, har birida uchtadan. Ikkala holda ham o'n ikki!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Qatorlab: $4 + 4 + 4 = 12$` },
            { type: 'write', text: r`Ustunlab: $3 + 3 + 3 + 3 = 12$` },
            { type: 'write', text: 'Natija bir xil!', color: RED },
            { type: 'underline', color: RED },
            ...grid(3, 4, -2.25, 1),
          ],
        },
        {
          say: r`Endi sizning navbatingiz. Ikki qo'shuv ikki qo'shuv ikki qo'shuv ikki qo'shuv ikki — bu ikkini necha marta olish? Va natija nechaga teng? Ikkitalab sanashni eslang!`,
          board: [{ type: 'write', text: r`$2 + 2 + 2 + 2 + 2 = \ ?$`, color: RED }],
          check: {
            question: r`$2 + 2 + 2 + 2 + 2$ nechaga teng?`,
            choices: ['$10$', '$7$', '$12$', '$22$'],
            answerIndex: 0,
            explanation: r`Ikkini $5$ marta oldik: $2,\ 4,\ 6,\ 8,\ 10$. Javob $10$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Bir xil qo'shiluvchilar yig'indisini qisqa yozish \textbf{ko'paytirish} deyiladi:
\[ 4 + 4 + 4 = 4 \cdot 3 = 12. \]
O'qiladi: «to'rtni uchga ko'paytirsak, o'n ikki» — ya'ni $4$ ni $3$ marta olamiz. $4$ va $3$ — \textbf{ko'paytuvchilar}, $12$ — \textbf{ko'paytma}.
\end{definition}
\begin{definition}
Teng taqsimlash \textbf{bo'lish} deyiladi. $12$ ta konfetni $3$ bolaga teng bo'lsak, har biriga $4$ tadan tegadi:
\[ 12 : 3 = 4. \]
\end{definition}
\begin{rule}
Bo'lish ko'paytirishga teskari amal: $4 \cdot 3 = 12$ bo'lgani uchun $12 : 3 = 4$ va $12 : 4 = 3$.
\end{rule}`,
      steps: [
        {
          say: r`Endi yangi belgini yozamiz — ko'paytirish nuqtasi. To'rt qo'shuv to'rt qo'shuv to'rtni qisqa qilib "to'rt karra uch" deb yozamiz. Bu to'rtni uch marta olamiz degani. To'rt va uch — ko'paytuvchilar, o'n ikki — ko'paytma.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ko'paytirish", color: BLUE },
            { type: 'formula', latex: r`4 + 4 + 4 = 4 \cdot 3 = 12` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$4$ va $3$ — ko'paytuvchilar` },
            { type: 'write', text: r`$12$ — ko'paytma` },
          ],
        },
        {
          say: r`Endi bo'lish. O'n ikkita konfetni uchta bolaga teng bo'lamiz: har biriga bittadan beramiz, yana bittadan... Har biriga to'rttadan tegdi. Qarang: to'rt karra uch — o'n ikki, shuning uchun o'n ikkini uchga bo'lsak — to'rt.`,
          board: [
            { type: 'write', text: "Bo'lish — teng taqsimlash", color: BLUE },
            { type: 'formula', latex: r`12 : 3 = 4` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Chunki $4 \cdot 3 = 12$`, color: GREEN },
            ...plate(-5, -5, 4),
            ...plate(0, -5, 4),
            ...plate(5, -5, 4),
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Uch qo'shuv uch qo'shuv uch qo'shuv uch qo'shuv uch — buni ko'paytirish bilan qanday yozamiz? Avval qaysi son qo'shilyapti, keyin necha marta — shuni sanang.`,
          board: [{ type: 'write', text: r`$3 + 3 + 3 + 3 + 3 = \ ?$`, color: RED }],
          check: {
            question: r`$3 + 3 + 3 + 3 + 3$ ni ko'paytirish bilan yozing.`,
            choices: [r`$3 \cdot 5$`, r`$3 \cdot 3$`, r`$5 \cdot 5$`, r`$3 + 5$`],
            answerIndex: 0,
            explanation: r`$3$ soni $5$ marta qo'shilgan: $3 \cdot 5 = 15$.`,
          },
        },
      ],
    },
    /* 5. tables (method) */
    {
      materialLatex: r`\begin{rule}[2 ga ko'paytirish]
$2$ ga ko'paytirish — sonni \textbf{ikkilantirish}: $2 \cdot 7 = 7 + 7 = 14$.
\[ 2\cdot 1 = 2,\ 2\cdot 2 = 4,\ 2\cdot 3 = 6,\ 2\cdot 4 = 8,\ 2\cdot 5 = 10, \]
\[ 2\cdot 6 = 12,\ 2\cdot 7 = 14,\ 2\cdot 8 = 16,\ 2\cdot 9 = 18,\ 2\cdot 10 = 20. \]
\end{rule}
\begin{rule}[5 ga ko'paytirish]
$5$ ga ko'paytmalar doim $0$ yoki $5$ bilan tugaydi:
\[ 5,\ 10,\ 15,\ 20,\ 25,\ 30,\ 35,\ 40,\ 45,\ 50. \]
\end{rule}
\begin{remark}
Har bir keyingi ko'paytma oldingisidan bitta ko'paytuvchiga katta: $3 \cdot 4 = 12$, $3 \cdot 5 = 12 + 3 = 15$. Shu yo'l bilan $3$ va $4$ ga ko'paytirish jadvalini ham topamiz. Ko'paytuvchilar o'rnini almashtirsa bo'ladi: $4 \cdot 8 = 8 \cdot 4 = 32$.

Bo'lish — jadvalni teskari o'qish: $5 \cdot 6 = 30$, demak $30 : 5 = 6$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'paytirish jadvalini o'rganamiz. Ikkiga ko'paytirish juda oson — sonni ikkilantiramiz. Ikki karra yetti — bu yetti qo'shuv yetti, ya'ni o'n to'rt. Jadval ikkitalab sanash bilan bir xil, qarang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "2 ga ko'paytirish — ikkilantirish", color: BLUE },
            { type: 'write', text: r`$2 \cdot 7 = 7 + 7 = 14$`, color: GREEN },
            { type: 'write', text: r`$2,\ 4,\ 6,\ 8,\ 10,\ 12,\ 14,\ 16,\ 18,\ 20$` },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Beshga ko'paytirishning siri bor: javob doim nol yoki besh bilan tugaydi. Qo'lingizdagi barmoqlarni beshtalab sanang: besh, o'n, o'n besh... Har qadamda yana besh qo'shiladi. Uchga va to'rtga ko'paytirishni ham shunday topamiz.`,
          board: [
            { type: 'write', text: "5 ga ko'paytirish: oxiri 0 yoki 5", color: BLUE },
            { type: 'write', text: r`$5,\ 10,\ 15,\ 20,\ 25,\ 30,\ 35,\ 40,\ 45,\ 50$` },
            { type: 'write', text: r`$3 \cdot 4 = 12$, $\ 3 \cdot 5 = 12 + 3 = 15$` },
            { type: 'write', text: r`$4 \cdot 8 = 8 \cdot 4 = 32$`, color: GREEN },
          ],
        },
        {
          say: r`Va eng muhimi: bo'lish — jadvalni teskari o'qish. Besh karra olti — o'ttiz, demak o'ttizni beshga bo'lsak — olti. Endi o'zingiz: besh karra yetti nechaga teng?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Bo'lish — jadvalni teskari o'qish", color: BLUE },
            { type: 'write', text: r`$5 \cdot 6 = 30 \ \Rightarrow\ 30 : 5 = 6$` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$5 \cdot 7 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$5 \cdot 7$ nechaga teng?`,
            choices: ['$35$', '$12$', '$30$', '$57$'],
            answerIndex: 0,
            explanation: r`Beshtalab $7$ qadam sanaymiz: $5,\ 10,\ 15,\ 20,\ 25,\ 30,\ 35$. Javob $0$ yoki $5$ bilan tugadi — to'g'ri.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}[qalamlar]
$5$ ta qutining har birida $2$ tadan qalam bor. Jami nechta qalam?
\end{example}
\begin{solution}
$2$ ni $5$ marta olamiz: $2 \cdot 5 = 10$ ta qalam.
\end{solution}
\begin{example}[konfetlar]
$15$ ta konfetni $5$ bolaga teng bo'lishdi. Har biriga nechta tegdi?
\end{example}
\begin{solution}
$15 : 5 = 3$ ta konfet, chunki $3 \cdot 5 = 15$.
\end{solution}
\begin{example}
$2 \cdot 9$ ni hisoblang.
\end{example}
\begin{solution}
O'rin almashtiramiz: $2 \cdot 9 = 9 \cdot 2 = 9 + 9 = 18$.
\end{solution}
\begin{example}[bog']
Bog'da $4$ ta qatorda $5$ tadan olma daraxti va $2$ ta qatorda $3$ tadan nok daraxti bor. Bog'da jami nechta daraxt bor?
\end{example}
\begin{solution}
Olma: $5 \cdot 4 = 20$. Nok: $3 \cdot 2 = 6$. Jami: $20 + 6 = 26$ ta daraxt.
\end{solution}`,
      steps: [
        {
          say: r`Endi masalalar yechamiz. Birinchisi: beshta qutining har birida ikkitadan qalam bor. Qaysi son necha marta olinyapti? Ikki — besh marta. Ikki karra besh — o'n ta qalam.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) 5 ta quti, har birida 2 tadan qalam', color: BLUE },
            { type: 'write', text: r`$2 + 2 + 2 + 2 + 2 = 2 \cdot 5$` },
            { type: 'write', text: r`$2 \cdot 5 = 10$ ta qalam`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Har bir velosipedda $2$ ta g'ildirak bor. $7$ ta velosipedda nechta g'ildirak bor?`,
            choices: ['$14$', '$9$', '$27$', '$12$'],
            answerIndex: 0,
            explanation: r`$2$ ni $7$ marta olamiz: $2 \cdot 7 = 7 + 7 = 14$ ta g'ildirak.`,
          },
        },
        {
          say: r`Ikkinchisi — bo'lish. O'n beshta konfetni beshta bolaga teng bo'lamiz. Har biriga nechtadan? Jadvalni eslaymiz: besh karra nima o'n besh bo'ladi? Uch! Demak har biriga uchtadan.`,
          board: [
            { type: 'write', text: '2) 15 ta konfet, 5 ta bola', color: BLUE },
            { type: 'write', text: r`$15 : 5 = 3$ ta konfet`, color: GREEN },
            { type: 'write', text: r`Tekshiramiz: $3 \cdot 5 = 15$ ✓` },
          ],
        },
        {
          say: r`Uchinchisi — kichik hiyla. Ikki karra to'qqizni qanday tez topamiz? Ko'paytuvchilar o'rnini almashtiramiz: to'qqiz karra ikki — bu to'qqiz qo'shuv to'qqiz, ya'ni o'n sakkiz. Juda oson-a?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $2 \cdot 9$`, color: BLUE },
            { type: 'write', text: r`$2 \cdot 9 = 9 \cdot 2 = 9 + 9 = 18$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$20$ ta qalamni $5$ ta qutiga teng solishdi. Har bir qutida nechta qalam bor?`,
            choices: ['$4$', '$15$', '$25$', '$5$'],
            answerIndex: 0,
            explanation: r`$20 : 5 = 4$, chunki $4 \cdot 5 = 20$.`,
          },
        },
        {
          say: r`To'rtinchisi — qiyinroq masala. Bog'da to'rtta qatorda beshtadan olma daraxti bor. Qarang, chizib ko'rsataman: har bir nuqta — bitta daraxt. Olma daraxtlari: besh karra to'rt — yigirma.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) Olma: 4 qator, har birida 5 tadan', color: BLUE },
            { type: 'write', text: 'Nok: 2 qator, har birida 3 tadan', color: BLUE },
            { type: 'write', text: r`Olma: $5 \cdot 4 = 20$` },
            ...grid(4, 5, -3, 4),
          ],
        },
        {
          say: r`Nok daraxtlari: ikkita qatorda uchtadan — uch karra ikki, olti. Endi hammasini qo'shamiz: yigirma qo'shuv olti — yigirma olti ta daraxt. Ikki qadamda yechdik, barakalla!`,
          board: [
            { type: 'write', text: r`Nok: $3 \cdot 2 = 6$` },
            { type: 'write', text: r`Jami: $20 + 6 = 26$ ta daraxt`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ko'paytirish o'rniga qo'shish: $4 \cdot 3 = 7$ \emph{noto'g'ri}. $4 \cdot 3 = 4 + 4 + 4 = 12$.
\end{remark}
\begin{remark}[2-xato]
$4 + 4 + 4$ ni $4 \cdot 4$ deb yozish \emph{noto'g'ri}. Ikkinchi ko'paytuvchi — nechta qo'shiluvchi borligini ko'rsatadi: bu yerda $3$ ta to'rt, ya'ni $4 \cdot 3$.
\end{remark}
\begin{remark}[3-xato]
Bo'lish o'rniga ayirish: $12 : 3 = 9$ \emph{noto'g'ri}. $12$ ni $3$ ga teng bo'lamiz: $12 : 3 = 4$, chunki $4 \cdot 3 = 12$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi: to'rt karra uchni yetti deb yozish. Bu qo'shish-ku! Ko'paytirish — to'rtni uch marta olish: to'rt, sakkiz, o'n ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4 \cdot 3 = 7$ ✗`, color: RED },
            { type: 'write', text: r`$4 \cdot 3 = 4 + 4 + 4 = 12$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: to'rt qo'shuv to'rt qo'shuv to'rtni "to'rt karra to'rt" deb yozish. Qarang, bu yerda to'rtlar nechta? Uchta! Demak to'rt karra uch. Ikkinchi ko'paytuvchi — nechta marta qo'shganimiz.`,
          board: [
            { type: 'write', text: r`$4 + 4 + 4 = 4 \cdot 4$ ✗`, color: RED },
            { type: 'write', text: r`$4 + 4 + 4 = 4 \cdot 3$ ✓`, color: GREEN },
            { type: 'write', text: "Nechta qo'shiluvchi — shuni sanang!", color: RED },
          ],
        },
        {
          say: r`Uchinchi xato: o'n ikkini uchga bo'lishda o'n ikkidan uchni ayirib, to'qqiz deb yozish. Bo'lish — teng taqsimlash, ayirish emas! Endi qaysi yozuv to'g'riligini toping.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$12 : 3 = 9$ ✗`, color: RED },
            { type: 'write', text: r`$12 : 3 = 4$, chunki $4 \cdot 3 = 12$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: "Qaysi yozuv to'g'ri?",
            choices: [
              r`$5 \cdot 4 = 20$`,
              r`$5 \cdot 4 = 9$`,
              r`$5 + 5 + 5 = 5 \cdot 4$`,
              r`$20 : 5 = 15$`,
            ],
            answerIndex: 0,
            explanation: r`$5 \cdot 4 = 5 + 5 + 5 + 5 = 20$. Qolganlari xato: $9$ — qo'shish, $5+5+5 = 5 \cdot 3$, $20 : 5 = 4$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ko'paytirish — bir xil qo'shiluvchilarni qisqa yozish: $4 + 4 + 4 = 4 \cdot 3 = 12$.
\item $4$ va $3$ — ko'paytuvchilar, $12$ — ko'paytma.
\item Bo'lish — teng taqsimlash: $12 : 3 = 4$; u ko'paytirishga teskari amal.
\item $2$ ga ko'paytirish — ikkilantirish; $5$ ga ko'paytmalar $0$ yoki $5$ bilan tugaydi; $a \cdot b = b \cdot a$.
\end{itemize}
\textbf{Keyingi mavzu:} kattaliklar — vaqt va perimetr; u yerda beshtalab sanash soat bilan ishlashda yordam beradi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ko'paytirish — bir xil sonlarni qo'shishning qisqa yozuvi. Bo'lish — teng taqsimlash, u ko'paytirishga teskari. Jadvalni bilsangiz, ikkalasini ham tez hisoblaysiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`4 + 4 + 4 = 4 \cdot 3 = 12` },
            { type: 'formula', latex: r`12 : 3 = 4` },
            {
              type: 'write',
              text: r`$2 \cdot 7 = 7 + 7$; $\ 5 \cdot \square$ — oxiri $0$ yoki $5$`,
              color: RED,
            },
          ],
        },
        {
          say: r`Uyda ikki va beshga ko'paytirish jadvalini ovoz chiqarib takrorlang. Keyingi darsda soatni o'rganamiz — u yerda beshtalab sanash juda asqotadi. Bugun juda yaxshi ishladingiz, barakalla!`,
          board: [
            { type: 'write', text: r`$a \cdot b = b \cdot a$`, color: GREEN },
            { type: 'write', text: 'Keyin: vaqt va perimetr' },
          ],
        },
      ],
    },
  ],
};
