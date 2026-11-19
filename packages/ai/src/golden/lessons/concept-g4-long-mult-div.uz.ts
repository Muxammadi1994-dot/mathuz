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
/** a column computation (written multiplication) as a right-aligned LaTeX array */
const column = (top: string, by: string, partial: string[], result: string): A => ({
  type: 'formula',
  latex: [
    r`\begin{array}{r}`,
    `${top} \\\\`,
    r`\times \;\; ` + `${by} \\\\ \\hline`,
    ...partial.map((p) => `${p} \\\\`),
    ...(partial.length ? [r`\hline`] : []),
    result,
    r`\end{array}`,
  ].join(' '),
});
/** area model: a rectangle split by a horizontal line into two parts, with the products written inside */
const areaModel = (top: string, bottom: string, left: string, right: string): A[] => [
  rect(-5, -3.5, 5, 2.5),
  { type: 'line', from: [-5, -1.5], to: [5, -1.5], color: RED },
  { type: 'point', at: [-0.5, 3], label: left },
  { type: 'point', at: [-7.5, 0.4], label: right.split('|')[0]! },
  { type: 'point', at: [-7.5, -2.8], label: right.split('|')[1]! },
  { type: 'point', at: [-2, 0.4], label: top },
  { type: 'point', at: [-2, -2.8], label: bottom },
];

/** 4-sinf. Tushuncha darsi: yozma (ustun shaklida) ko'paytirish va bo'lish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s1',
  conceptId: 'g4-long-mult-div',
  locale: 'uz',
  grade: 4,
  plan: {
    title: "Yozma ko'paytirish va bo'lish",
    objectives: [
      "Ko'p xonali sonni bir xonali songa ustun shaklida ko'paytira oladi",
      "Ikki xonali songa ko'paytirishda chala ko'paytmalarni to'g'ri yozadi va qo'shadi",
      "Ko'p xonali sonni bir xonali songa burchak shaklida bo'la oladi, bo'linmadagi nollarni yo'qotmaydi",
      "Natijani teskari amal bilan tekshiradi: bo'linma × bo'luvchi = bo'linuvchi",
    ],
    prerequisites: ["Ko'paytirish jadvali", "10 ga ko'paytirish", "Qoldiqli bo'lish"],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: jadval va yaxlit sonlar',
        goal: "Ko'paytirish jadvalini va 10 ga, yaxlit o'nlikka ko'paytirishni yangilash",
        keyPoints: ['7 · 8 = 56', '40 · 6 = 240'],
        exampleIdeas: ['23 · 10 = 230'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Og‘zaki hisoblash qiyin bo‘lganda',
        goal: 'Katta sonlarni ko‘paytirish va bo‘lish uchun yozma usul kerakligini ko‘rsatish',
        keyPoints: ['Avtobusda 48 o‘rin, 6 avtobus', '324 · 7 — og‘zaki qiyin'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Xonalarga bo‘lib ko‘paytiramiz',
        goal: 'Ustun shaklidagi ko‘paytirish xonalab ko‘paytirishning qisqa yozuvi ekanini kashf qilish',
        keyPoints: ['324 · 7 = 2100 + 140 + 28 = 2268', 'Ustunda: 8 yozamiz, 2 eslab qolamiz…'],
        exampleIdeas: ['213 · 3 = 639'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ikki xonali songa ko'paytirish",
        goal: "Chala ko'paytmalar va ikkinchisini bir xona chapga surish qoidasi",
        keyPoints: [
          '46 · 23 = 46 · 3 + 46 · 20',
          '138 + 920 = 1058',
          'Ikkinchi chala ko‘paytma bir xona chapdan',
        ],
        exampleIdeas: ['35 · 12 = 420'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Burchak shaklida bo‘lish',
        goal: "Bo'linmani yuqori xonadan boshlab topish, nolni yo'qotmaslik, tekshirish",
        keyPoints: [
          '864 : 4 = 216',
          '756 : 6 = 126',
          '624 : 3 = 208 — nol!',
          'Tekshiruv: 208 · 3 = 624',
        ],
        exampleIdeas: ['945 : 5 = 189'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Bir xonaliga ko'paytirish → nolli son → ikki xonaliga → nolli bo'linma → ikki bosqichli masala",
        keyPoints: ['1205 · 4', '508 · 6', '72 · 34', '4872 : 8', '144 · 6 : 8'],
        exampleIdeas: ['4820', '3048', '2448', '609', '108'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Eslab qolinganni qo'shmaslik, chala ko'paytmani surmaslik, bo'linmadagi nolni yo'qotish",
        keyPoints: ['324 · 7 = 2148 ✗', '46 · 23 = 230 ✗', '624 : 3 = 28 ✗'],
        exampleIdeas: ['To‘g‘ri yozuvni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          'O‘ngdan chapga ko‘paytiramiz',
          'Chapdan o‘ngga bo‘lamiz',
          'Teskari amal bilan tekshiramiz',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Ko'paytirish jadvali: $7 \cdot 8 = 56$, $\ 6 \cdot 9 = 54$.

Songa $10$ ni ko'paytirsak, o'ng tomoniga bitta nol yoziladi: $23 \cdot 10 = 230$. Yaxlit o'nlikka ko'paytirish: $40 \cdot 6 = 4 \cdot 6 \cdot 10 = 240$.`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun katta sonlarni ko'paytirish va bo'lishni o'rganamiz. Buning uchun ikki do'stimiz kerak. Birinchisi — ko'paytirish jadvali: yetti karra sakkiz — ellik olti. Ikkinchisi — o'nga ko'paytirish: yigirma uch karra o'n — ikki yuz o'ttiz, o'ng tomoniga bitta nol qo'shildi.`,
          board: [
            { type: 'write', text: r`$7 \cdot 8 = 56$`, color: BLUE },
            { type: 'write', text: r`$23 \cdot 10 = 230$`, color: BLUE },
            { type: 'write', text: r`$40 \cdot 6 = 4 \cdot 6 \cdot 10 = 240$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Qirq karra olti qanday hisoblanadi? Qirq — bu to'rtta o'nlik. To'rt karra olti — yigirma to'rt, demak yigirma to'rtta o'nlik, ya'ni ikki yuz qirq. Avval jadval bo'yicha ko'paytiramiz, keyin nolni yozamiz.`,
          board: [
            { type: 'write', text: r`$40 = 4$ o'nlik` },
            { type: 'write', text: r`$4$ o'nlik $\cdot \ 6 = 24$ o'nlik $= 240$`, color: GREEN },
          ],
        },
        {
          say: r`Qani, eslaylik: qirq karra olti qancha bo'ladi? Endi o'zingiz hisoblang: oltmish karra yetti qancha?`,
          board: [{ type: 'write', text: r`$60 \cdot 7 = \ ?$`, color: RED }],
          check: {
            question: r`$60 \cdot 7 = \ ?$`,
            choices: ['$420$', '$67$', r`$4\,200$`, '$42$'],
            answerIndex: 0,
            explanation: r`$6 \cdot 7 = 42$ o'nlik $= 420$. ($67$ — raqamlar yonma-yon; $4\,200$ — ortiqcha nol; $42$ — nol unutilgan.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Bitta avtobusda $48$ o'rin bor. $6$ ta avtobusda nechta o'rin bor? Bitta qutida $324$ ta qalam bo'lsa, $7$ ta qutida-chi?
\end{example}
Bunday hisoblarni og'zaki bajarish qiyin. Katta sonlar uchun \textbf{yozma} — ustun va burchak shaklidagi usul bor.`,
      steps: [
        {
          say: r`Maktab sayohatga chiqmoqda. Bitta avtobusda qirq sakkiz o'rin bor, oltita avtobus keldi. Hammasida nechta o'rin? Yoki: bitta qutida uch yuz yigirma to'rtta qalam, yettita quti bor. Jami nechta qalam? Bularni og'zaki hisoblash qiyin, adashib ketish oson.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$48 \cdot 6 = \ ?$`, color: BLUE },
            { type: 'write', text: r`$324 \cdot 7 = \ ?$`, color: BLUE },
            rect(-6, -3, -1, -1),
            rect(1, -3, 6, -1),
            { type: 'circle', center: [-4.8, -3.3], r: 0.4 },
            { type: 'circle', center: [-2.2, -3.3], r: 0.4 },
            { type: 'circle', center: [2.2, -3.3], r: 0.4 },
            { type: 'circle', center: [4.8, -3.3], r: 0.4 },
          ],
        },
        {
          say: r`Ota-bobolarimiz katta sonlarni ham qog'ozda oson hisoblashning ajoyib usulini o'ylab topishgan — ustun shaklida yozish. Uning siri oddiy: katta sonni xonalarga bo'lamiz va har bir xonani alohida, jadval bo'yicha ko'paytiramiz.`,
          board: [
            { type: 'write', text: 'Siri: sonni xonalarga bo‘lamiz', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$324 = 300 + 20 + 4$, shuning uchun
\[324 \cdot 7 = 300 \cdot 7 + 20 \cdot 7 + 4 \cdot 7 = 2100 + 140 + 28 = 2268.\]
Ustun shaklida xuddi shu hisob qisqa yoziladi: birlardan boshlaymiz. $4 \cdot 7 = 28$: $8$ ni yozamiz, $2$ o'nlikni eslab qolamiz. $2 \cdot 7 = 14$, $\ 14 + 2 = 16$: $6$ ni yozamiz, $1$ yuzlikni eslab qolamiz. $3 \cdot 7 = 21$, $\ 21 + 1 = 22$. Javob: $2268$.`,
      steps: [
        {
          say: r`Uch yuz yigirma to'rtni xonalarga bo'lamiz: uch yuz, yigirma va to'rt. Har birini yettiga ko'paytiramiz: uch yuz karra yetti — ikki ming bir yuz, yigirma karra yetti — bir yuz qirq, to'rt karra yetti — yigirma sakkiz. Qo'shamiz: ikki ming ikki yuz oltmish sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$324 = 300 + 20 + 4$` },
            {
              type: 'write',
              text: r`$300 \cdot 7 = 2100$, $\ 20 \cdot 7 = 140$, $\ 4 \cdot 7 = 28$`,
            },
            { type: 'write', text: r`$2100 + 140 + 28 = 2268$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi xuddi shu hisobni ustun shaklida yozamiz. Birlardan boshlaymiz: to'rt karra yetti — yigirma sakkiz. Sakkizni yozamiz, ikkini eslab qolamiz. Ikki karra yetti — o'n to'rt, qo'shuv ikki — o'n olti. Oltini yozamiz, birni eslab qolamiz. Uch karra yetti — yigirma bir, qo'shuv bir — yigirma ikki.`,
          board: [
            column('324', '7', [], '2268'),
            { type: 'write', text: r`$4 \cdot 7 = 28$: $8$ yozamiz, $2$ esda`, color: BLUE },
            { type: 'write', text: r`$2 \cdot 7 + 2 = 16$: $6$ yozamiz, $1$ esda`, color: BLUE },
            { type: 'write', text: r`$3 \cdot 7 + 1 = 22$`, color: BLUE },
          ],
        },
        {
          say: r`Endi siz. Ikki yuz o'n uchni uchga ko'paytiring. Bu yerda eslab qolish ham kerak emas — har bir xona alohida.`,
          board: [{ type: 'write', text: r`$213 \cdot 3 = \ ?$`, color: RED }],
          check: {
            question: r`$213 \cdot 3 = \ ?$`,
            choices: ['$639$', '$216$', '$539$', r`$6\,309$`],
            answerIndex: 0,
            explanation: r`$3 \cdot 3 = 9$, $\ 1 \cdot 3 = 3$, $\ 2 \cdot 3 = 6$: $639$. ($216 = 213 + 3$ — qo'shilgan; $539$ — yuzlar xato; $6\,309$ — raqamlar orasiga nol tushgan.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}
Ikki xonali songa ko'paytirish: $46 \cdot 23 = 46 \cdot 3 + 46 \cdot 20$.
\begin{enumerate}
\item Birlarga ko'paytiramiz — \textbf{birinchi chala ko'paytma}: $46 \cdot 3 = 138$.
\item O'nlarga ko'paytiramiz — \textbf{ikkinchi chala ko'paytma}: $46 \cdot 2 = 92$ o'nlik, ya'ni $920$. Uni bir xona chapga surib yozamiz.
\item Chala ko'paytmalarni qo'shamiz: $138 + 920 = 1058$.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Endi ikki xonali songa ko'paytiramiz: qirq olti karra yigirma uch. Yigirma uchni yigirma va uchga bo'lamiz. Qirq olti karra uch — bir yuz o'ttiz sakkiz. Qirq olti karra yigirma — to'qqiz yuz yigirma. Qo'shsak — bir ming ellik sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$46 \cdot 23 = 46 \cdot 3 + 46 \cdot 20$` },
            { type: 'write', text: r`$= 138 + 920 = 1058$`, color: GREEN },
            ...areaModel('46 · 20 = 920', '46 · 3 = 138', '46', '20|3'),
          ],
        },
        {
          say: r`Ustunda shunday yoziladi. Birinchi qatorga qirq olti karra uch — bir yuz o'ttiz sakkiz. Ikkinchi qatorga qirq olti karra ikki — to'qson ikki, lekin bu to'qson ikkita o'nlik! Shuning uchun uni bir xona chapga surib yozamiz. Ikkala qatorni qo'shamiz.`,
          board: [
            column('46', '23', ['138', r`92\phantom{0}`], '1058'),
            { type: 'write', text: '2-qator bir xona chapga!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qoida shunday: avval birlarga, keyin o'nlarga ko'paytiramiz. Ikkinchi chala ko'paytmani bir xona chapga surib yozamiz, keyin chala ko'paytmalarni qo'shamiz. Natijani taxminan tekshirish ham foydali: qirq olti — taxminan ellik, ellik karra yigirma — ming. Bir ming ellik sakkiz — yaqin, demak ishonsa bo'ladi.`,
          board: [
            { type: 'write', text: '1) birlarga, 2) o‘nlarga (surib), 3) qo‘shamiz', color: BLUE },
            { type: 'write', text: r`Taxmin: $50 \cdot 20 = 1000$ — yaqin ✓`, color: GREEN },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. O'ttiz beshni o'n ikkiga ko'paytiring. Chala ko'paytmalarni topib, ularni qo'shing.`,
          board: [{ type: 'write', text: r`$35 \cdot 12 = \ ?$`, color: RED }],
          check: {
            question: r`$35 \cdot 12 = \ ?$`,
            choices: ['$420$', '$105$', '$385$', r`$4\,200$`],
            answerIndex: 0,
            explanation: r`$35 \cdot 2 = 70$, $\ 35 \cdot 10 = 350$, $\ 70 + 350 = 420$. ($105 = 70 + 35$ — ikkinchi chala ko'paytma surilmagan; $385 = 35 \cdot 11$; $4\,200$ — ortiqcha nol.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Burchak shaklida bo'lish} yuqori xonadan boshlanadi:
\begin{itemize}
\item $864 : 4$: $\ 8 : 4 = 2$; $\ 6 : 4 = 1$ (qoldiq $2$); $\ 24 : 4 = 6$. Javob: $216$.
\item $756 : 6$: $\ 7 : 6 = 1$ (qoldiq $1$); $\ 15 : 6 = 2$ (qoldiq $3$); $\ 36 : 6 = 6$. Javob: $126$.
\item $624 : 3$: $\ 6 : 3 = 2$; $\ 2 < 3$ — bo'linmaga $0$ yozamiz; $\ 24 : 3 = 8$. Javob: $208$.
\end{itemize}
\textbf{Tekshiruv:} bo'linma $\times$ bo'luvchi $=$ bo'linuvchi: $\ 208 \cdot 3 = 624$ ✓.`,
      steps: [
        {
          say: r`Endi bo'lish. Ko'paytirish o'ngdan boshlanadi, bo'lish esa chapdan — eng katta xonadan. Sakkiz yuz oltmish to'rtni to'rtga bo'lamiz. Sakkizta yuzlikni to'rtga — ikkitadan. Oltita o'nlikni to'rtga — bittadan, ikkitasi ortib qoladi. Ortgan ikki o'nlik va to'rt birlik — yigirma to'rt. Yigirma to'rt bo'lingan to'rt — olti. Javob: ikki yuz o'n olti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$864 : 4$`, color: BLUE },
            { type: 'write', text: r`$8 : 4 = 2$` },
            { type: 'write', text: r`$6 : 4 = 1$ (qoldiq $2$)` },
            { type: 'write', text: r`$24 : 4 = 6$` },
            { type: 'write', text: r`$864 : 4 = 216$; $\ 216 \cdot 4 = 864$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Diqqat, bir nozik joy. Olti yuz yigirma to'rtni uchga bo'lamiz. Olti bo'lingan uch — ikki. Keyingi raqam — ikki, u uchdan kichik, bo'linmaydi. Shunda bo'linmaga albatta nol yozamiz! Keyin yigirma to'rt bo'lingan uch — sakkiz. Javob: ikki yuz sakkiz. Tekshiramiz: ikki yuz sakkiz karra uch — olti yuz yigirma to'rt.`,
          board: [
            { type: 'write', text: r`$624 : 3$`, color: BLUE },
            { type: 'write', text: r`$6 : 3 = 2$; $\ 2 < 3$ → bo'linmaga $0$`, color: RED },
            { type: 'write', text: r`$24 : 3 = 8$` },
            { type: 'write', text: r`$624 : 3 = 208$; $\ 208 \cdot 3 = 624$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz. To'qqiz yuz qirq beshni beshga bo'ling. Har qadamda qoldiqni keyingi raqam bilan birga yozing. Oxirida ko'paytirib tekshiring.`,
          board: [{ type: 'write', text: r`$945 : 5 = \ ?$`, color: RED }],
          check: {
            question: r`$945 : 5 = \ ?$`,
            choices: ['$189$', '$179$', r`$1\,809$`, '$199$'],
            answerIndex: 0,
            explanation: r`$9 : 5 = 1$ (qoldiq $4$); $\ 44 : 5 = 8$ (qoldiq $4$); $\ 45 : 5 = 9$. Tekshiruv: $189 \cdot 5 = 945$ ✓. ($179 \cdot 5 = 895$; $\ 199 \cdot 5 = 995$; $1\,809$ — ortiqcha nol.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$1205 \cdot 4$ ni hisoblang.
\end{example}
\begin{solution}
$5 \cdot 4 = 20$: $0$ yozamiz, $2$ esda; $\ 0 \cdot 4 + 2 = 2$; $\ 2 \cdot 4 = 8$; $\ 1 \cdot 4 = 4$. Javob: $4820$.
\end{solution}
\begin{example}
$508 \cdot 6$ ni hisoblang.
\end{example}
\begin{solution}
$8 \cdot 6 = 48$: $8$ yozamiz, $4$ esda; $\ 0 \cdot 6 + 4 = 4$; $\ 5 \cdot 6 = 30$. Javob: $3048$.
\end{solution}
\begin{example}
$72 \cdot 34$ ni hisoblang.
\end{example}
\begin{solution}
$72 \cdot 4 = 288$, $\ 72 \cdot 30 = 2160$, $\ 288 + 2160 = 2448$.
\end{solution}
\begin{example}
$4872 : 8$ ni hisoblang.
\end{example}
\begin{solution}
$48 : 8 = 6$; $\ 7 < 8$ — bo'linmaga $0$; $\ 72 : 8 = 9$. Javob: $609$; tekshiruv: $609 \cdot 8 = 4872$.
\end{solution}
\begin{example}
$6$ ta qutining har birida $144$ tadan qalam bor. Qalamlarni $8$ ta sinfga teng bo'lishdi. Har bir sinfga nechta qalam tegdi?
\end{example}
\begin{solution}
$144 \cdot 6 = 864$ ta qalam; $\ 864 : 8 = 108$ ta.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi: bir ming ikki yuz beshni to'rtga ko'paytiramiz. Besh karra to'rt — yigirma: nolni yozamiz, ikkini eslab qolamiz. Nol karra to'rt — nol, qo'shuv ikki — ikki. Ikki karra to'rt — sakkiz, bir karra to'rt — to'rt. Javob: to'rt ming sakkiz yuz yigirma.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $1205 \cdot 4 = 4820$`, color: GREEN },
            column('1205', '4', [], '4820'),
          ],
        },
        {
          say: r`Ikkinchisi: besh yuz sakkizni oltiga ko'paytiring. O'rtadagi nolga ehtiyot bo'ling — eslab qolingan sonni unutmang!`,
          board: [{ type: 'write', text: r`2) $508 \cdot 6 = \ ?$`, color: BLUE }],
          check: {
            question: r`$508 \cdot 6 = \ ?$`,
            choices: ['$3048$', '$348$', '$3480$', '$3008$'],
            answerIndex: 0,
            explanation: r`$8 \cdot 6 = 48$: $8$ yozamiz, $4$ esda; $\ 0 \cdot 6 + 4 = 4$; $\ 5 \cdot 6 = 30$. Javob: $3048$. ($348$ — yuzlar yo'qolgan; $3480$ — raqamlar o'rni almashgan; $3008$ — eslab qolingan $4$ unutilgan.)`,
          },
        },
        {
          say: r`Uchinchisi: yetmish ikkini o'ttiz to'rtga ko'paytiring. Ikki chala ko'paytma bo'ladi. Ikkinchisini qayerga yozishni unutmang.`,
          board: [{ type: 'write', text: r`3) $72 \cdot 34 = \ ?$`, color: BLUE }],
          check: {
            question: r`$72 \cdot 34 = \ ?$`,
            choices: ['$2448$', '$504$', '$288$', '$2548$'],
            answerIndex: 0,
            explanation: r`$72 \cdot 4 = 288$, $\ 72 \cdot 30 = 2160$, $\ 288 + 2160 = 2448$. ($504 = 288 + 216$ — ikkinchi chala ko'paytma surilmagan; $288$ — faqat birinchisi; $2548$ — qo'shishda xato.)`,
          },
        },
        {
          say: r`To'rtinchisi: to'rt ming sakkiz yuz yetmish ikkini sakkizga bo'ling. Bo'lishni qaysi raqamdan boshlash kerakligiga e'tibor bering va bo'linmadagi nolni yo'qotmang.`,
          board: [{ type: 'write', text: r`4) $4872 : 8 = \ ?$`, color: BLUE }],
          check: {
            question: r`$4872 : 8 = \ ?$`,
            choices: ['$609$', '$69$', '$619$', '$6009$'],
            answerIndex: 0,
            explanation: r`$48 : 8 = 6$; $\ 7 < 8$ — bo'linmaga $0$; $\ 72 : 8 = 9$. Javob: $609$, tekshiruv: $609 \cdot 8 = 4872$ ✓. ($69$ — nol yo'qolgan: $69 \cdot 8 = 552$; $619 \cdot 8 = 4952$; $6009$ — ortiqcha nol.)`,
          },
        },
        {
          say: r`Beshinchisi — masala. Oltita qutining har birida bir yuz qirq to'rttadan qalam bor. Barcha qalamlarni sakkizta sinfga teng bo'lishdi. Har bir sinfga nechta qalam tegdi? Ikki qadam: avval jami qalamlar, keyin bo'lish.`,
          board: [
            { type: 'write', text: r`5) $6$ quti, har birida $144$ ta; $8$ sinf`, color: BLUE },
            { type: 'write', text: r`$144 \cdot 6 = \ ?$, $\quad ? : 8 = \ ?$` },
          ],
          check: {
            question: 'Har bir sinfga nechta qalam tegdi?',
            choices: ['$108$', '$18$', '$864$', '$180$'],
            answerIndex: 0,
            explanation: r`$144 \cdot 6 = 864$, $\ 864 : 8 = 108$; tekshiruv: $108 \cdot 8 = 864$ ✓. ($18$ — bo'linmadagi nol yo'qolgan; $864$ — bu jami qalamlar; $180$ — $180 \cdot 8 = 1440$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Eslab qolingan sonni qo'shmaslik: $324 \cdot 7 = 2148$ — \emph{noto'g'ri}, to'g'risi $2268$.
\end{remark}
\begin{remark}[2-xato]
Ikkinchi chala ko'paytmani surmaslik: $46 \cdot 23$ da $138 + 92 = 230$ — \emph{noto'g'ri}. $92$ — bu $92$ ta o'nlik: $138 + 920 = 1058$.
\end{remark}
\begin{remark}[3-xato]
Bo'linmadagi nolni yo'qotish: $624 : 3 = 28$ — \emph{noto'g'ri}. Tekshiruv yordam beradi: $28 \cdot 3 = 84 \ne 624$. To'g'risi $208$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — eslab qolingan sonni qo'shishni unutish. Uch yuz yigirma to'rt karra yetti — ikki ming bir yuz qirq sakkiz deyishadi. Lekin eslab qolingan ikkini va birni keyingi xonalarga qo'shish kerak edi. Ikkinchi xato — ikkinchi chala ko'paytmani surmaslik: unda javob o'n marta kichik chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$324 \cdot 7 = 2148$ ✗ $\quad 2268$ ✓`, color: RED },
            { type: 'write', text: r`$46 \cdot 23$: $\ 138 + 92 = 230$ ✗`, color: RED },
            { type: 'write', text: r`$138 + 920 = 1058$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — bo'linmadagi nolni yo'qotish. Olti yuz yigirma to'rt bo'lingan uch — yigirma sakkiz deyishadi. Tekshiramiz: yigirma sakkiz karra uch — sakson to'rt, olti yuz yigirma to'rt emas! Shuning uchun har doim teskari amal bilan tekshiring. Bu sizning eng yaxshi yordamchingiz.`,
          board: [
            { type: 'write', text: r`$624 : 3 = 28$ ✗ $\quad 28 \cdot 3 = 84$`, color: RED },
            { type: 'write', text: r`$624 : 3 = 208$ ✓ $\quad 208 \cdot 3 = 624$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'rtta o'quvchi to'rt xil misol yechdi. Faqat bittasi to'g'ri. Qaysi biri? Har birini tekshiring.`,
          board: [{ type: 'write', text: 'Qaysi yozuv to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi yozuv to‘g‘ri?',
            choices: [
              r`$624 : 3 = 28$`,
              r`$46 \cdot 23 = 230$`,
              r`$508 \cdot 6 = 3048$`,
              r`$324 \cdot 7 = 2148$`,
            ],
            answerIndex: 2,
            explanation: r`$508 \cdot 6 = 3048$ ✓. Qolganlari: $624 : 3 = 208$ (nol yo'qolgan); $\ 46 \cdot 23 = 1058$ (chala ko'paytma surilmagan); $\ 324 \cdot 7 = 2268$ (eslab qolingan son unutilgan).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ko'paytirish — o'ngdan chapga (birlardan), eslab qolingan sonni keyingi xonaga qo'shamiz.
\item Ikki xonali songa: ikki chala ko'paytma, ikkinchisi bir xona chapga suriladi.
\item Bo'lish — chapdan o'ngga; bo'linmaydigan raqam uchun bo'linmaga $0$ yoziladi.
\item Tekshiruv: bo'linma $\times$ bo'luvchi $=$ bo'linuvchi.
\end{itemize}
\textbf{Keyingi mavzular:} amallar tartibi, harakat masalalari, tenglamalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ko'paytirishni birlardan boshlaymiz va eslab qolingan sonni keyingi xonaga qo'shamiz. Ikki xonali songa ko'paytirganda ikkinchi chala ko'paytmani bir xona chapga suramiz. Bo'lishni eng katta xonadan boshlaymiz va bo'linmadagi nollarni yo'qotmaymiz. Oxirida — albatta tekshiruv.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: "Ko'paytirish: o'ngdan, esdagini qo'sh" },
            { type: 'write', text: "2-chala ko'paytma — bir xona chapga" },
            { type: 'write', text: "Bo'lish: chapdan, nolni yo'qotma", color: RED },
            { type: 'write', text: r`Tekshiruv: $208 \cdot 3 = 624$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uyda bitta qiziq o'yin o'ynang: o'zingiz ko'paytirish misolini tuzing, keyin javobni bo'lib tekshiring — boshidagi son qaytib chiqishi kerak. Keyingi darslarda bu ko'nikma harakat masalalari va tenglamalarda kerak bo'ladi. Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: "Ko'paytir → bo'lib tekshir", color: GRAY }],
        },
      ],
    },
  ],
};
