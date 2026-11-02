import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
/** Ko'chat bo'yi: x — hafta, y — bo'yi (dm). Eng yaxshi moslik chizig'i aynan y = 1 + 0,5x. */
const PLANT: P[] = [
  [1, 1.5],
  [2, 2.5],
  [3, 2],
  [4, 3],
  [5, 3],
  [6, 4.5],
  [7, 4.5],
];
const dots = (pts: P[]) => pts.map((at) => ({ type: 'point' as const, at, label: '' }));
const scatter = () => [{ type: 'axes' as const }, ...dots(PLANT)];
const bestFit = () => ({
  type: 'line' as const,
  from: [0, 1] as P,
  to: [8, 5] as P,
  color: RED,
});

/** 10-sinf. Ikki o'zgaruvchili ma'lumotlar: tarqalish diagrammasi, eng yaxshi moslik chizig'i, chiziqli va ko'rsatkichli modellar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s4',
  locale: 'uz',
  grade: 10,
  plan: {
    title: "Ikki o'zgaruvchili ma'lumotlar: tarqalish diagrammasi va modellar",
    objectives: [
      "Tarqalish diagrammasini chiza oladi va bog'liqlik turini (musbat, manfiy, yo'q) aniqlay oladi",
      "Eng yaxshi moslik chizig'i y = a + bx ning koeffitsiyentlarini kontekstda izohlay oladi va bashorat qila oladi",
      'Qoldiqni (haqiqiy − bashorat) hisoblay oladi',
      "Jadvaldan chiziqli va ko'rsatkichli modelni farqlay oladi va y = a·bˣ modelini tuza oladi",
      "Foizli o'sish va kamayish masalalarini ko'rsatkichli model bilan yecha oladi",
    ],
    prerequisites: [
      'Chiziqli funksiya y = kx + b, burchak koeffitsiyenti',
      "Ko'rsatkichli funksiya y = aˣ",
      'Foizlar',
      'Koordinatalar tekisligi',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: chiziqli va ko‘rsatkichli funksiya',
        goal: "Modellar uchun kerak bo'ladigan ikki funksiya turini yangilash",
        keyPoints: [
          "y = a + bx: b — x 1 ga oshganda y ning o'zgarishi, a — x = 0 dagi qiymat",
          "y = a·bˣ: x 1 ga oshganda y b marta ko'payadi",
        ],
        exampleIdeas: ['y = 3 + 2x, x = 4 → 11', 'y = 5·2ˣ: 5, 10, 20, 40'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Ko'chat qanday o'smoqda?",
        goal: "Haqiqiy ma'lumotlar aniq formulaga tushmasligini, lekin tendensiya borligini ko'rsatish",
        keyPoints: [
          "7 hafta davomida ko'chat bo'yi o'lchangan",
          'Nuqtalar bitta chiziqda yotmaydi',
          '10-haftada bo‘yi qancha bo‘ladi?',
        ],
        exampleIdeas: ['(1; 1,5), (2; 2,5), (3; 2), (4; 3), (5; 3), (6; 4,5), (7; 4,5)'],
      },
      {
        id: 'scatter',
        kind: 'define',
        title: "Tarqalish diagrammasi va eng yaxshi moslik chizig'i",
        goal: "Tarqalish diagrammasi, bog'liqlik turlari va eng yaxshi moslik chizig'ini ta'riflash",
        keyPoints: [
          'Har bir (x; y) juftlik — bitta nuqta',
          "Musbat, manfiy bog'liqlik yoki bog'liqlik yo'q",
          "Eng yaxshi moslik chizig'i nuqtalar «bulutining» o'rtasidan o'tadi",
        ],
        exampleIdeas: ['y = 1 + 0,5x'],
      },
      {
        id: 'linear-vs-exp',
        kind: 'discover',
        title: 'Chiziqli yoki ko‘rsatkichli?',
        goal: "Teng oraliqlarda ayirma yoki nisbat o'zgarmasligidan model turini aniqlashni kashf qilish",
        keyPoints: [
          'Teng ayirmalar → chiziqli model',
          'Teng nisbatlar → ko‘rsatkichli model',
          "Ko'rsatkichli o'sish oxir-oqibat istalgan chiziqlidan o'zib ketadi",
        ],
        exampleIdeas: ['7, 11, 15, 19 → +4', '5, 15, 45, 135 → ×3'],
      },
      {
        id: 'models',
        kind: 'define',
        title: 'Modellar va ularning parametrlari',
        goal: "Parametrlarni kontekstda izohlash, foizli o'zgarish va qoldiq tushunchasi",
        keyPoints: [
          'y = a + bx: b — o‘sish tezligi, a — boshlang‘ich qiymat',
          "y = a·bˣ: b = 1 + r — r foizga o'sish, b = 1 − r — r foizga kamayish",
          'Qoldiq = haqiqiy qiymat − bashorat qilingan qiymat',
        ],
        exampleIdeas: ['5% o‘sish → b = 1,05', '15% kamayish → b = 0,85'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Ma’lumotni modellashtirish rejasi',
        goal: "Ma'lumotdan model tuzib, bashorat qilish algoritmi",
        keyPoints: [
          'Diagramma yoki jadvalga qarash',
          'Ayirma yoki nisbatni tekshirish',
          'Parametrlarni topish (ikki nuqta orqali)',
          "Bashorat — faqat ma'lumot oralig'iga yaqin",
        ],
        exampleIdeas: ['(2; 3) va (10; 7) nuqtalardan chiziq'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: izohlash va qoldiq → jadvaldan ko‘rsatkichli model → foizli o‘sish → kamayish → ikki nuqtadan chiziq',
        keyPoints: [
          "Ko'chat modeli: bashorat va qoldiq",
          'y = 5·3ˣ',
          'Aholi: P = 2000·1,05ᵗ',
          'Mashina narxi: V = 20000·0,85ᵗ',
          'SAT uslubidagi savol: chiziq tenglamasi va bashorat',
        ],
        exampleIdeas: [
          'x = 6: bashorat 4, qoldiq 0,5',
          'x = 4: 405',
          't = 2: 2205',
          't = 2: 14450',
          '(2; 3), (10; 7) → y = 2 + 0,5x, x = 6 → 5',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Statistik va hisoblash xatolarini ko'rib chiqish",
        keyPoints: [
          'Bog‘liqlikni sabab-oqibat deb talqin qilish',
          'Uzoq ekstrapolyatsiya',
          '5% o‘sishda b = 0,05 deb yozish',
          'Qoldiq ishorasini teskari olish',
        ],
        exampleIdeas: ['50-hafta: 26 dm — 2,6 metrli ko‘chat?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy g'oyalarni jamlash",
        keyPoints: [
          "Tarqalish diagrammasi ikki o'zgaruvchi orasidagi bog'liqlikni ko'rsatadi, eng yaxshi moslik chizig'i y = a + bx esa uning tendensiyasini ifodalaydi: b — x bir birlikka oshganda y ning taxminiy o'zgarishi, a — x = 0 dagi taxminiy qiymat.",
          "Teng oraliqlarda y bir xil songa oshsa — chiziqli model, bir xil songa ko'paytirilsa — ko'rsatkichli model y = a·bˣ, bunda r foizli o'sishda b = 1 + r, kamayishda b = 1 − r.",
          "Qoldiq — haqiqiy va bashorat qilingan qiymatlar ayirmasi, bashoratni esa faqat ma'lumotlar oralig'iga yaqin joyda ishonchli deb hisoblaymiz va bog'liqlikni sabab deb talqin qilmaymiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{property}[chiziqli funksiya]
$y = a + bx$ da $b$ — burchak koeffitsiyenti: $x$ bir birlikka oshganda $y$ aynan $b$ ga o'zgaradi; $a$ — $x = 0$ dagi qiymat (grafikning $Oy$ o'qni kesish nuqtasi).
\end{property}
\begin{property}[ko'rsatkichli funksiya]
$y = a \cdot b^x$ ($a > 0$, $b > 0$, $b \ne 1$) da $x$ bir birlikka oshganda $y$ $b$ marta ko'payadi; $a$ — $x = 0$ dagi qiymat. $b > 1$ da o'sadi, $0 < b < 1$ da kamayadi.
\end{property}
\begin{example}
$y = 3 + 2x$: $3, 5, 7, 9, \ldots$ (har safar $+2$). $y = 5 \cdot 2^x$: $5, 10, 20, 40, \ldots$ (har safar $\times 2$).
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun matematikani haqiqiy ma'lumotlarga qo'llaymiz — ikki o'zgaruvchili statistika. Avval ikki eski tanishni eslaymiz. Chiziqli funksiya $y = a + bx$: $x$ bir birlikka oshsa, $y$ har doim $b$ ga oshadi. $a$ esa boshlang'ich qiymat, $x = 0$ dagi.`,
          board: [
            { type: 'write', text: 'Chiziqli: $y = a + bx$', color: BLUE },
            { type: 'write', text: r`$b$ — $x$ 1 ga oshganda $y$ ning o'zgarishi` },
            { type: 'write', text: r`$a$ — $x = 0$ dagi qiymat` },
            { type: 'write', text: r`$y = 3 + 2x$: $\ 3, 5, 7, 9$ ($+2$)`, color: GREEN },
          ],
        },
        {
          say: r`Ko'rsatkichli funksiya $y = a \cdot b^x$ boshqacha: $x$ bir birlikka oshsa, $y$ $b$ marta ko'payadi. Masalan $5 \cdot 2^x$: besh, o'n, yigirma, qirq — har safar ikki marta. Bu farq bugungi darsning kaliti.`,
          board: [
            { type: 'write', text: r`Ko'rsatkichli: $y = a \cdot b^x$`, color: BLUE },
            {
              type: 'write',
              text: r`$y = 5 \cdot 2^x$: $\ 5, 10, 20, 40$ ($\times 2$)`,
              color: GREEN,
            },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$y = 3 + 2x$ funksiyada $x = 4$ bo'lsa, $y$ nechaga teng?`,
            choices: ['$11$', '$20$', '$14$', '$9$'],
            answerIndex: 0,
            explanation: r`$3 + 2 \cdot 4 = 11$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Biologiya to'garagida ko'chat bo'yi har hafta o'lchandi:
\begin{center}
\begin{tabular}{cc}
hafta $x$ & bo'yi $y$ (dm) \\
$1$ & $1{,}5$ \\
$2$ & $2{,}5$ \\
$3$ & $2$ \\
$4$ & $3$ \\
$5$ & $3$ \\
$6$ & $4{,}5$ \\
$7$ & $4{,}5$
\end{tabular}
\end{center}
Ko'chat bir tekis o'smaydi: ba'zi haftalarda o'lchov xatosi yoki ob-havo ta'sir qilgan. Shunga qaramay, umumiy tendensiya ko'rinib turibdi. 10-haftada bo'yi qancha bo'lishini qanday bashorat qilamiz?`,
      steps: [
        {
          say: r`Endi bir masala. Biologiya to'garagida ko'chat bo'yi yetti hafta davomida o'lchandi. Qarang, men har bir o'lchovni nuqta qilib qo'ydim: gorizontal o'qda hafta, vertikalda bo'yi detsimetrlarda.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ko'chat: $x$ — hafta, $y$ — bo'yi (dm)", color: BLUE },
            ...scatter(),
          ],
        },
        {
          say: r`Nuqtalar bitta to'g'ri chiziqda yotmaydi: uchinchi haftada bo'yi hatto kamaygandek, chunki o'lchash aniq emas. Lekin umumiy yo'nalish aniq — ko'chat o'smoqda. Savol: 10-haftada uning bo'yi qancha bo'ladi? Aniq formula yo'q, lekin model qurish mumkin.`,
          board: [
            { type: 'write', text: 'Nuqtalar bitta chiziqda emas!', color: RED },
            { type: 'write', text: r`$x = 10$: $\ y \approx \ ?$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. scatter (define) */
    {
      materialLatex: r`\begin{definition}
Ikki o'zgaruvchining $(x; y)$ juftliklari koordinatalar tekisligida nuqtalar sifatida tasvirlansa, \textbf{tarqalish diagrammasi} hosil bo'ladi.
\end{definition}
\begin{definition}
$x$ oshganda $y$ asosan oshsa — \textbf{musbat bog'liqlik}, asosan kamaysa — \textbf{manfiy bog'liqlik}; aniq yo'nalish bo'lmasa — bog'liqlik yo'q. Nuqtalar to'g'ri chiziqqa qanchalik yaqin bo'lsa, bog'liqlik shunchalik kuchli.
\end{definition}
\begin{definition}
\textbf{Eng yaxshi moslik chizig'i} — nuqtalarga eng yaqin o'tadigan to'g'ri chiziq $y = a + bx$: u nuqtalar «bulutining» o'rtasidan o'tadi, nuqtalar uning ikki tomonida taxminan teng taqsimlanadi.
\end{definition}
\begin{example}
Ko'chat ma'lumotlari uchun eng yaxshi moslik chizig'i $y = 1 + 0{,}5x$.
\end{example}`,
      steps: [
        {
          say: r`Bunday rasm tarqalish diagrammasi deyiladi: har bir juftlik — bitta nuqta. Birinchi savol: bog'liqlik qanday? Bizda $x$ oshganda $y$ asosan oshyapti — bu musbat bog'liqlik. Agar $y$ asosan kamaysa — manfiy, aniq yo'nalish bo'lmasa — bog'liqlik yo'q.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Tarqalish diagrammasi', color: BLUE },
            { type: 'write', text: r`$x \uparrow$, $y \uparrow$ — musbat bog'liqlik` },
            { type: 'write', text: r`$x \uparrow$, $y \downarrow$ — manfiy bog'liqlik` },
            { type: 'write', text: "Yo'nalish yo'q — bog'liqlik yo'q" },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi nuqtalar orasidan eng yaxshi moslik chizig'ini o'tkazamiz. U nuqtalarning hammasidan o'tmaydi, lekin ularga eng yaqin: nuqtalar chiziqning ikki tomonida taxminan teng taqsimlangan. Ko'chat uchun bu chiziq $y = 1 + 0{,}5x$.`,
          board: [
            { type: 'newPage' },
            ...scatter(),
            bestFit(),
            { type: 'write', text: r`$y = 1 + 0{,}5x$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qarang, bu diagrammada nuqtalar pastga qarab ketmoqda. Masalan, $x$ — mashina yoshi, $y$ — uning narxi. Bog'liqlik qanday? O'ylab, javobni tanlang.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'point', at: [1, 6], label: '' },
            { type: 'point', at: [2, 5.5], label: '' },
            { type: 'point', at: [3, 4.5], label: '' },
            { type: 'point', at: [4, 4.5], label: '' },
            { type: 'point', at: [5, 3], label: '' },
            { type: 'point', at: [6, 2.5], label: '' },
            { type: 'line', from: [0, 6.8], to: [7, 1.7], color: GRAY },
          ],
          check: {
            question: "Mashina yoshi oshgan sari narxi asosan kamaysa, bu qanday bog'liqlik?",
            choices: ["Manfiy bog'liqlik", "Musbat bog'liqlik", "Bog'liqlik yo'q"],
            answerIndex: 0,
            explanation:
              "x oshganda y kamaymoqda — bu manfiy bog'liqlik, eng yaxshi moslik chizig'ining burchak koeffitsiyenti manfiy.",
          },
        },
      ],
    },
    /* 4. linear vs exponential (discover) */
    {
      materialLatex: r`Teng qadamli jadvallarni solishtiraylik ($x = 0, 1, 2, 3$):
\begin{center}
\begin{tabular}{ccc}
$x$ & $A$ jadval & $B$ jadval \\
$0$ & $7$ & $5$ \\
$1$ & $11$ & $15$ \\
$2$ & $15$ & $45$ \\
$3$ & $19$ & $135$
\end{tabular}
\end{center}
$A$ da ketma-ket ayirmalar teng ($+4$), $B$ da ketma-ket nisbatlar teng ($\times 3$).
\begin{rule}
Teng oraliqlarda $y$ \textbf{bir xil songa oshsa} (ayirmalar teng) — model chiziqli: $y = a + bx$. Teng oraliqlarda $y$ \textbf{bir xil songa ko'paytirilsa} (nisbatlar teng) — model ko'rsatkichli: $y = a \cdot b^x$.
\end{rule}
\begin{remark}
$b > 1$ bo'lgan ko'rsatkichli funksiya boshida sekin o'ssa ham, oxir-oqibat istalgan chiziqli funksiyadan o'zib ketadi.
\end{remark}`,
      steps: [
        {
          say: r`Endi kashfiyot. Ikki jadvalga qarang. $A$ jadvalda qo'shni qiymatlar ayirmasini hisoblang: har safar to'rt. $B$ jadvalda ayirmalar o'n, o'ttiz, to'qson — teng emas. Lekin nisbatlarga qarang: har safar uch marta!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$A$: $\ 7, 11, 15, 19$ $\ \to +4, +4, +4$`, color: BLUE },
            {
              type: 'write',
              text: r`$B$: $\ 5, 15, 45, 135$ $\ \to \times 3, \times 3, \times 3$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Demak qoida: ayirmalar teng bo'lsa — chiziqli model, nisbatlar teng bo'lsa — ko'rsatkichli model. $A$ uchun $y = 7 + 4x$, $B$ uchun $y = 5 \cdot 3^x$. Bu SAT va Milliy sertifikatda eng ko'p so'raladigan savollardan biri.`,
          board: [
            { type: 'write', text: r`Teng ayirmalar $\Rightarrow y = a + bx$`, color: RED },
            { type: 'write', text: r`Teng nisbatlar $\Rightarrow y = a \cdot b^x$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$A$: $y = 7 + 4x$; $\ B$: $y = 5 \cdot 3^x$` },
          ],
          check: {
            question: r`Jadval: $x = 0, 1, 2, 3$ da $y = 80, 40, 20, 10$. Qaysi model mos?`,
            choices: [
              r`$y = 80 \cdot \left(\frac{1}{2}\right)^x$`,
              r`$y = 80 - 20x$`,
              r`$y = 80 - 40x$`,
              r`$y = 10 \cdot 2^x$`,
            ],
            answerIndex: 0,
            explanation: r`Har qadamda $y$ ikki marta kamayadi (nisbat $\frac{1}{2}$), boshlang'ich qiymat $80$: $y = 80 \cdot \left(\frac{1}{2}\right)^x$.`,
          },
        },
        {
          say: r`Grafikda farq yaqqol: chiziqli funksiya bir tekis ko'tariladi, ko'rsatkichli esa boshida sekin, keyin tobora tez. Qarang, ko'k chiziq $y = 1 + 0{,}5x$, yashil egri $y = 0{,}5 \cdot 2^x$ — u boshida pastda, lekin keyin chiziqni quvib o'tadi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '1 + 0.5*x', color: BLUE },
            { type: 'plot', expr: '0.5 * 2^x', color: GREEN },
            { type: 'write', text: r`$y = 1 + 0{,}5x$ — chiziqli`, color: BLUE },
            { type: 'write', text: r`$y = 0{,}5 \cdot 2^x$ — ko'rsatkichli`, color: GREEN },
          ],
        },
      ],
    },
    /* 5. models (define) */
    {
      materialLatex: r`\begin{definition}[chiziqli model]
$y = a + bx$ modelida $b$ — $x$ bir birlikka oshganda $y$ ning \emph{taxminiy} o'zgarishi, $a$ — $x = 0$ dagi \emph{taxminiy} qiymat. Ko'chat modeli $y = 1 + 0{,}5x$: ko'chat haftasiga taxminan $0{,}5$ dm (5 sm) o'sadi, kuzatuv boshida bo'yi taxminan $1$ dm bo'lgan.
\end{definition}
\begin{definition}[ko'rsatkichli model]
$y = a \cdot b^x$; $a$ — boshlang'ich qiymat. Har davrda $r$ ulushga (foizga) o'sish $b = 1 + r$ ni, $r$ ulushga kamayish $b = 1 - r$ ni beradi. Masalan, yiliga $5\%$ o'sish: $b = 1{,}05$; yiliga $15\%$ kamayish: $b = 0{,}85$.
\end{definition}
\begin{definition}
\textbf{Qoldiq} — haqiqiy qiymat bilan model bashorat qilgan qiymat ayirmasi:
\[ \text{qoldiq} = y_{\text{haqiqiy}} - y_{\text{bashorat}}. \]
Qoldiq musbat bo'lsa, nuqta chiziqdan yuqorida, manfiy bo'lsa — pastda.
\end{definition}`,
      steps: [
        {
          say: r`Endi model parametrlarini so'z bilan izohlashni o'rganamiz — bu imtihonda alohida so'raladi. $y = 1 + 0{,}5x$: $0{,}5$ — ko'chat haftasiga taxminan yarim detsimetr, ya'ni 5 santimetr o'sadi. Bir esa — kuzatuv boshidagi taxminiy bo'yi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = 1 + 0{,}5x$`, color: BLUE },
            { type: 'write', text: r`$b = 0{,}5$: haftasiga $\approx 0{,}5$ dm o'sadi` },
            { type: 'write', text: r`$a = 1$: boshida bo'yi $\approx 1$ dm` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Ko'rsatkichli modelda asosiy narsa — foiz. Har yili besh foizga o'sish degani har yili $1{,}05$ ga ko'paytirish: eski miqdor plyus uning besh foizi. O'n besh foizga kamayish esa $0{,}85$ ga ko'paytirish — o'n besh foiz ketadi, sakson besh foiz qoladi.`,
          board: [
            { type: 'formula', latex: r`y = a \cdot b^x` },
            {
              type: 'write',
              text: r`$r$ ga o'sish: $b = 1 + r$; $\ 5\% \to 1{,}05$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$r$ ga kamayish: $b = 1 - r$; $\ 15\% \to 0{,}85$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$y = 300 \cdot (0{,}9)^t$ model nimani bildiradi?`,
            choices: [
              r`Har davrda $10\%$ ga kamayish`,
              r`Har davrda $90\%$ ga kamayish`,
              r`Har davrda $0{,}9$ ga kamayish`,
              r`Har davrda $9\%$ ga o'sish`,
            ],
            answerIndex: 0,
            explanation: r`$b = 0{,}9 = 1 - 0{,}1$: har davrda $90\%$ qoladi, ya'ni $10\%$ ga kamayadi.`,
          },
        },
        {
          say: r`Oxirgi tushuncha — qoldiq: haqiqiy qiymatdan bashoratni ayiramiz. 6-haftada ko'chat aslida $4{,}5$ dm, model esa $1 + 0{,}5 \cdot 6 = 4$ ni beradi. Qoldiq $0{,}5$ — musbat, nuqta chiziqdan yuqorida.`,
          board: [
            { type: 'newPage' },
            ...scatter(),
            bestFit(),
            { type: 'line', from: [6, 4], to: [6, 4.5], color: GREEN },
            {
              type: 'write',
              text: r`qoldiq $= y_{\text{haqiqiy}} - y_{\text{bashorat}}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = 6$: $\ 4{,}5 - 4 = 0{,}5$`, color: GREEN },
          ],
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[modellashtirish rejasi]
\begin{enumerate}
\item Ma'lumotni diagrammada yoki jadvalda ko'ring: bog'liqlik bormi, qaysi yo'nalishda?
\item Teng oraliqlarda ayirmalar yoki nisbatlarni tekshiring: chiziqli yoki ko'rsatkichli model?
\item Parametrlarni toping: chiziq uchun ikki nuqta orqali $b = \frac{y_2 - y_1}{x_2 - x_1}$, so'ng $a$; ko'rsatkichli model uchun $a$ — $x = 0$ dagi qiymat, $b$ — bir qadamdagi nisbat.
\item Parametrlarni kontekstda izohlang va bashorat qiling. Bashorat faqat ma'lumotlar oralig'i ichida yoki unga yaqin joyda ishonchli.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Endi barchasini bitta rejaga yig'amiz. Avval qarang: bog'liqlik bormi? Keyin ayirma yoki nisbatni tekshiring. So'ng parametrlarni toping: chiziq uchun ikki nuqtadan burchak koeffitsiyenti, keyin $a$. Va oxirida bashorat.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Reja', color: BLUE },
            { type: 'write', text: "1) diagramma: bog'liqlik bormi?" },
            { type: 'write', text: '2) ayirma yoki nisbat → model turi' },
            { type: 'write', text: r`3) $b = \frac{y_2 - y_1}{x_2 - x_1}$, so'ng $a$` },
            { type: 'write', text: '4) izoh va bashorat' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bashorat haqida ogohlantirish: model faqat ma'lumot olingan oraliqda ishonchli. Ko'chatni 1–7 hafta kuzatdik — 10-hafta uchun taxmin qilsa bo'ladi, lekin 50-hafta uchun emas. Qani, 10-hafta uchun bashoratni hisoblang.`,
          board: [
            { type: 'write', text: "Bashorat — ma'lumot oralig'iga yaqin!", color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`$y = 1 + 0{,}5x$ modeli bo'yicha 10-haftada ko'chat bo'yi taxminan qancha?`,
            choices: ['$6$ dm', '$5{,}5$ dm', '$10{,}5$ dm', '$5$ dm'],
            answerIndex: 0,
            explanation: r`$1 + 0{,}5 \cdot 10 = 6$ dm. $10$ hafta ma'lumot oralig'iga yaqin, bashorat o'rinli.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Jadval: $x = 0, 1, 2, 3$ da $y = 5, 15, 45, 135$. Model tuzing va $x = 4$ dagi qiymatni bashorat qiling.
\end{example}
\begin{solution}
Nisbatlar teng: $\frac{15}{5} = \frac{45}{15} = \frac{135}{45} = 3$. $a = 5$, $b = 3$: $y = 5 \cdot 3^x$. $x = 4$: $5 \cdot 81 = 405$.
\end{solution}
\begin{example}
Shaharcha aholisi $2000$ kishi va har yili $5\%$ ga oshadi. $t$ yildan keyingi aholi uchun model yozing va $2$ yildan keyingi aholini toping.
\end{example}
\begin{solution}
$P = 2000 \cdot 1{,}05^t$. $t = 2$: $2000 \cdot 1{,}1025 = 2205$ kishi.
\end{solution}
\begin{example}
Mashina $20\,000$ dollar turadi va har yili qiymatining $15\%$ ini yo'qotadi. $2$ yildan keyin uning qiymati qancha?
\end{example}
\begin{solution}
$V = 20\,000 \cdot 0{,}85^t$; $t = 2$: $20\,000 \cdot 0{,}7225 = 14\,450$ dollar.
\end{solution}
\begin{example}[imtihon darajasi]
Tarqalish diagrammasidagi eng yaxshi moslik chizig'i $(2; 3)$ va $(10; 7)$ nuqtalardan o'tadi. Chiziq tenglamasini yozing va $x = 6$ da bashorat qiling. Agar $x = 6$ da haqiqiy qiymat $4{,}2$ bo'lsa, qoldiq qancha?
\end{example}
\begin{solution}
$b = \frac{7 - 3}{10 - 2} = 0{,}5$; $3 = a + 0{,}5 \cdot 2$, $a = 2$: $y = 2 + 0{,}5x$. $x = 6$: $y = 5$. Qoldiq: $4{,}2 - 5 = -0{,}8$ (nuqta chiziqdan pastda).
\end{solution}`,
      steps: [
        {
          say: r`Misollarni boshlaymiz. Birinchisi: jadvalda 5, 15, 45, 135. Ayirmalar teng emas, nisbatlar esa uchga teng. Demak ko'rsatkichli model: boshlang'ich qiymat besh, asos uch. $x = 4$ da: $5 \cdot 3^4 = 405$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $y$: $5, 15, 45, 135$`, color: BLUE },
            { type: 'write', text: r`$\frac{15}{5} = \frac{45}{15} = \frac{135}{45} = 3$` },
            { type: 'write', text: r`$y = 5 \cdot 3^x$`, color: GREEN },
            { type: 'write', text: r`$x = 4$: $\ 5 \cdot 81 = 405$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — foizli o'sish. Aholi 2000, har yili besh foizga oshadi: asos $1{,}05$. Ikki yildan keyin $2000 \cdot 1{,}05^2$. $1{,}05$ ning kvadrati $1{,}1025$, demak 2205 kishi. E'tibor bering: 2200 emas — ikkinchi yilda foiz kattaroq songa hisoblanadi.`,
          board: [
            { type: 'write', text: r`2) $P = 2000 \cdot 1{,}05^t$`, color: BLUE },
            { type: 'write', text: r`$t = 2$: $\ 2000 \cdot 1{,}1025 = 2205$`, color: GREEN },
          ],
          check: {
            question: r`$2000$ ta bakteriya har soatda $2$ marta ko'payadi. $3$ soatdan keyin nechta bo'ladi?`,
            choices: [r`$16\,000$`, r`$12\,000$`, '$8000$', '$6000$'],
            answerIndex: 0,
            explanation: r`$2000 \cdot 2^3 = 2000 \cdot 8 = 16\,000$.`,
          },
        },
        {
          say: r`Uchinchisi — kamayish. Mashina 20 ming dollar, har yili 15 foizini yo'qotadi. Har yili 85 foizi qoladi: asos $0{,}85$. $0{,}85^2 = 0{,}7225$, ko'paytirsak 14 450 dollar.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $V = 20\,000 \cdot 0{,}85^t$`, color: BLUE },
            { type: 'write', text: r`$0{,}85^2 = 0{,}7225$` },
            { type: 'write', text: r`$V(2) = 20\,000 \cdot 0{,}7225 = 14\,450$`, color: GREEN },
          ],
        },
        {
          say: r`Endi imtihon darajasi. Chiziq $(2; 3)$ va $(10; 7)$ dan o'tadi. Burchak koeffitsiyenti: $y$ lar ayirmasi to'rt, $x$ lar ayirmasi sakkiz — yarim. Keyin bitta nuqtani qo'yib $a$ ni topamiz: $3 = a + 1$, demak $a = 2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $(2; 3)$, $(10; 7)$`, color: BLUE },
            { type: 'write', text: r`$b = \frac{7 - 3}{10 - 2} = \frac{4}{8} = 0{,}5$` },
            { type: 'write', text: r`$3 = a + 0{,}5 \cdot 2 \Rightarrow a = 2$` },
            { type: 'write', text: r`$y = 2 + 0{,}5x$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`$x = 6$ da bashorat: $2 + 3 = 5$. Haqiqiy qiymat $4{,}2$ bo'lsa, qoldiq haqiqiydan bashoratni ayirib topiladi: $4{,}2 - 5 = -0{,}8$. Manfiy qoldiq — nuqta chiziqdan pastda. Qani, o'xshash savolni o'zingiz yeching.`,
          board: [
            { type: 'write', text: r`$x = 6$: $\ y = 2 + 0{,}5 \cdot 6 = 5$` },
            { type: 'write', text: r`qoldiq $= 4{,}2 - 5 = -0{,}8$`, color: GREEN },
          ],
          check: {
            question: r`Model $y = 2 + 0{,}5x$. $x = 8$ da haqiqiy qiymat $6{,}5$. Qoldiq nechaga teng?`,
            choices: [r`$0{,}5$`, r`$-0{,}5$`, r`$6$`, r`$1{,}5$`],
            answerIndex: 0,
            explanation: r`Bashorat $2 + 0{,}5 \cdot 8 = 6$; qoldiq $6{,}5 - 6 = 0{,}5$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Bog'liqlikni sabab-oqibat deb talqin qilish. Yozda muzqaymoq savdosi va suzishdagi baxtsiz hodisalar soni birga oshadi, lekin biri ikkinchisiga sabab emas: ikkalasiga issiq havo ta'sir qiladi.
\end{remark}
\begin{remark}[2-xato]
Uzoq ekstrapolyatsiya. $y = 1 + 0{,}5x$ bo'yicha 50-haftada ko'chat $26$ dm $= 2{,}6$ m bo'lishi kerak — bu real emas, o'sish sekinlashadi. Model faqat ma'lumot oralig'iga yaqin joyda ishonchli.
\end{remark}
\begin{remark}[3-xato]
$5\%$ o'sishda $b = 0{,}05$ yoki $b = 5$ deb yozish. To'g'risi $b = 1 + 0{,}05 = 1{,}05$. $b = 0{,}05$ esa har davrda $95\%$ ga kamayishni bildiradi.
\end{remark}
\begin{remark}[4-xato]
Qoldiqni «bashorat $-$ haqiqiy» deb olish va ishorani teskari qilish. Qoldiq $= y_{\text{haqiqiy}} - y_{\text{bashorat}}$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — eng xavflisi: bog'liqlik sabab emas. Yozda muzqaymoq ko'p sotiladi va suvdagi baxtsiz hodisalar ham ko'payadi. Muzqaymoq sababmi? Yo'q — ikkalasiga issiq havo ta'sir qiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Bog'liqlik ≠ sabab-oqibat", color: RED },
            { type: 'write', text: 'muzqaymoq ↑, baxtsiz hodisa ↑ ← issiq havo' },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Ikkinchi xato — uzoq bashorat. Modelimiz bo'yicha 50-haftada ko'chat 26 detsimetr, ya'ni 2,6 metr bo'ladi. Bu kulgili — o'sish sekinlashadi. Uchinchi xato: besh foiz o'sishda asosni $0{,}05$ deb yozish. Bu aslida har yili 95 foizga kamayish!`,
          board: [
            { type: 'write', text: r`$x = 50$: $\ y = 26$ dm $= 2{,}6$ m ✗`, color: RED },
            {
              type: 'write',
              text: r`$5\%$ o'sish: $b = 0{,}05$ ✗ $\quad b = 1{,}05$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`To'rtinchi xato — qoldiq ishorasi. Tartib doim bir xil: haqiqiy minus bashorat. Chiziqdan yuqoridagi nuqta musbat qoldiqqa, pastdagisi manfiyga ega. Tekshirib ko'ring.`,
          board: [
            {
              type: 'write',
              text: r`qoldiq $= y_{\text{haqiqiy}} - y_{\text{bashorat}}$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
          check: {
            question: "Nuqta eng yaxshi moslik chizig'idan pastda yotadi. Uning qoldig'i qanday?",
            choices: ['Manfiy', 'Musbat', 'Nolga teng'],
            answerIndex: 0,
            explanation: 'Haqiqiy qiymat bashoratdan kichik, shuning uchun haqiqiy − bashorat < 0.',
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Tarqalish diagrammasi: musbat, manfiy bog'liqlik yoki bog'liqlik yo'q.
\item Eng yaxshi moslik chizig'i $y = a + bx$: $b$ — $x$ bir birlikka oshganda $y$ ning taxminiy o'zgarishi, $a$ — $x = 0$ dagi taxminiy qiymat.
\item Teng ayirmalar — chiziqli model, teng nisbatlar — ko'rsatkichli model $y = a \cdot b^x$; $r$ ga o'sish $b = 1 + r$, kamayish $b = 1 - r$.
\item Qoldiq $= y_{\text{haqiqiy}} - y_{\text{bashorat}}$; bashorat faqat ma'lumot oralig'iga yaqin ishonchli; bog'liqlik sabab emas.
\end{itemize}
\textbf{Keyingi mavzular:} korrelyatsiya koeffitsiyenti, kvadratik modellar, statistik xulosalar.`,
      steps: [
        {
          say: r`Xulosa. Tarqalish diagrammasi bog'liqlikni ko'rsatadi, eng yaxshi moslik chizig'i esa uni formulaga aylantiradi. Ayirmalar teng bo'lsa — chiziqli, nisbatlar teng bo'lsa — ko'rsatkichli model. Foizli o'zgarishda asos $1 + r$ yoki $1 - r$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$y = a + bx$: $b$ — o'zgarish tezligi, $a$ — boshi` },
            { type: 'write', text: r`$y = a \cdot b^x$: $b = 1 \pm r$` },
            { type: 'write', text: r`teng ayirmalar → chiziqli, teng nisbatlar → ko'rsatkichli` },
            { type: 'write', text: r`qoldiq $=$ haqiqiy $-$ bashorat`, color: RED },
          ],
        },
        {
          say: r`Va ikki ogohlantirish: bashoratni ma'lumotlardan uzoqqa cho'zmang va bog'liqlikni sabab deb talqin qilmang. Keyingi darsda bog'liqlik kuchini son bilan o'lchashni — korrelyatsiya koeffitsiyentini o'rganamiz. Omad!`,
          board: [
            { type: 'write', text: "Uzoq bashorat ✗, bog'liqlik ≠ sabab", color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Keyin: korrelyatsiya koeffitsiyenti' },
          ],
        },
      ],
    },
  ],
};
