import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 7-sinf. Chiziqli funksiya, ikki o'zgaruvchili chiziqli tenglama va tenglamalar sistemasi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s3',
  locale: 'uz',
  grade: 7,
  plan: {
    title: 'Chiziqli funksiya va chiziqli tenglamalar sistemasi',
    objectives: [
      "$y = kx + b$ funksiyaning grafigini ikki nuqta bo'yicha chiza oladi, $k$ va $b$ ning ma'nosini tushuntira oladi",
      "Ikki nuqta orqali o'tuvchi to'g'ri chiziqning burchak koeffitsiyentini va tenglamasini topa oladi",
      '$ax + by = c$ tenglamaning yechimlarini topa oladi va grafigini chiza oladi',
      "Ikki chiziqli tenglama sistemasini grafik, o'rniga qo'yish va qo'shish usullarida yecha oladi",
      'Sistema yechimlari sonini aniqlay oladi va matnli masalalarni sistemaga keltira oladi',
    ],
    prerequisites: [
      'Koordinata tekisligi',
      'Bir o‘zgaruvchili chiziqli tenglamalar',
      'Ifodaning qiymatini hisoblash',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: nuqta va formula',
        goal: 'Koordinata tekisligi va formulaga son qo‘yishni yangilash',
        keyPoints: ['Nuqta (x;y)', "Nuqta formulani qanoatlantiradimi — qo'yib tekshiramiz"],
        exampleIdeas: ['y = 2x − 1 da (2;3)', 'y = 3x − 2 da (1;1)'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak? Ikki taksi',
        goal: "Ikki tarifni solishtirish masalasi — qachon narxlar teng bo'ladi?",
        keyPoints: [
          'A: 4 ming + 2 ming/km',
          'B: 7 ming + 1 ming/km',
          'Qaysi masofada narxlar teng?',
        ],
        exampleIdeas: ['1 km: 6 va 8', '3 km: 10 va 10', '5 km: 14 va 12'],
      },
      {
        id: 'linear-func',
        kind: 'define',
        title: 'Chiziqli funksiya y = kx + b',
        goal: "Chiziqli funksiya, uning grafigi, k va b ning ma'nosi, ikki nuqta bo'yicha k ni topish",
        keyPoints: [
          'y = kx + b, grafigi — to‘g‘ri chiziq',
          "b — Oy o'qini kesish nuqtasi (x = 0 da y = b)",
          "k — x bir birlikka oshganda y qanchaga o'zgaradi",
          'k = (y₂ − y₁)/(x₂ − x₁)',
        ],
        exampleIdeas: ['y = 2x − 1: (0;−1), (2;3)', 'A(1;3), B(3;7) → y = 2x + 1'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'k va b grafikka qanday ta’sir qiladi?',
        goal: "Bir nechta grafikni chizib, k ishorasi va b ning rolini o'quvchi o'zi payqashi",
        keyPoints: [
          "k > 0 — o'suvchi, k < 0 — kamayuvchi",
          '|k| katta — tikroq',
          'b — chiziqni yuqoriga/pastga suradi',
        ],
        exampleIdeas: ['y = x, y = 2x, y = −x', 'y = x + 3'],
      },
      {
        id: 'two-var',
        kind: 'define',
        title: "Ikki o'zgaruvchili chiziqli tenglama",
        goal: 'ax + by = c tenglama, uning yechimlari (juftliklar) va grafigi',
        keyPoints: [
          'Yechim — (x;y) juftlik',
          'Grafigi — to‘g‘ri chiziq',
          'y ni x orqali ifodalash',
        ],
        exampleIdeas: ['2x + y = 4: (0;4), (1;2), (2;0)', '3x − 2y = 5, x = 3 → y = 2'],
      },
      {
        id: 'systems',
        kind: 'method',
        title: 'Tenglamalar sistemasi va uni yechish usullari',
        goal: "Grafik, o'rniga qo'yish va qo'shish usullari; yechimlar soni",
        keyPoints: [
          'Sistema yechimi — ikkala tenglamani qanoatlantiruvchi juftlik',
          'Grafik usul: chiziqlar kesishish nuqtasi',
          "O'rniga qo'yish va qo'shish usullari",
          "Kesishadi — bitta yechim, parallel — yechim yo'q, ustma-ust — cheksiz ko'p",
        ],
        exampleIdeas: ['x + y = 5, x − y = 1 → (3;2)'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Zinapoya: o'rniga qo'yish → qo'shish (ko'paytirib) → matnli → parametrli",
        keyPoints: [
          'y = 2x − 1, 3x + y = 9',
          '2x + 3y = 12, 5x − y = 13',
          'Taksi masalasi',
          'a ning qaysi qiymatida yechim yo‘q',
        ],
        exampleIdeas: ['(2;3)', '(3;2)', '3 km, 10 ming', 'a = 1'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          'k ni topishda nuqtalar tartibini aralashtirish',
          "Tenglamani songa ko'paytirganda o'ng tomonni unutish",
          'Javobda faqat x ni yozish',
        ],
        exampleIdeas: ['A(1;2), B(3;8): k = 3, −3 emas', '2x + y = 5 | ·3 → 6x + 3y = 15'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy fikrlarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Chiziqli funksiya y = kx + b ning grafigi to'g'ri chiziq: b — Oy o'qini kesish nuqtasi, k — burchak koeffitsiyenti, k = (y₂ − y₁)/(x₂ − x₁).",
          "ax + by = c tenglamaning yechimlari (x;y) juftliklar bo'lib, ular to'g'ri chiziqda yotadi; sistema yechimi — ikki chiziqning kesishish nuqtasi.",
          "Sistemani o'rniga qo'yish yoki qo'shish usulida yechamiz; chiziqlar parallel bo'lsa yechim yo'q, ustma-ust tushsa cheksiz ko'p yechim bor.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Koordinata tekisligida har bir nuqta $(x;y)$ juftlik bilan beriladi. Agar $y$ ni $x$ orqali hisoblaydigan formula berilgan bo'lsa, nuqtaning shu formulaga mosligini tekshirish uchun uning koordinatalarini formulaga qo'yamiz.
\begin{example}
$(2;3)$ nuqta $y = 2x - 1$ formulani qanoatlantiradimi?
\end{example}
\begin{solution}
$x = 2$ da $y = 2 \cdot 2 - 1 = 3$. Ha, qanoatlantiradi. $(1;4)$ nuqta esa qanoatlantirmaydi: $2 \cdot 1 - 1 = 1 \ne 4$.
\end{solution}`,
      steps: [
        {
          say: r`Salom! Bugun grafiklar va tenglamalar uchrashadigan mavzuni o'rganamiz. Avval eslaymiz: koordinata tekisligida nuqta ikki son bilan beriladi. Qarang, $(2;3)$ nuqtani belgilayman: 2 birlik o'ngga, 3 birlik yuqoriga.`,
          board: [
            { type: 'write', text: 'Nuqta: $(x;y)$', color: BLUE },
            { type: 'axes' },
            { type: 'point', at: [2, 3], label: '(2;3)' },
          ],
        },
        {
          say: r`Endi formula: $y = 2x - 1$. $(2;3)$ nuqta unga mosmi? $x$ o'rniga 2 ni qo'yamiz: $2 \cdot 2 - 1 = 3$ — aynan nuqtaning $y$ i! Demak mos. $(1;4)$ esa mos emas: $2 \cdot 1 - 1 = 1$, to'rt emas.`,
          board: [
            { type: 'write', text: '$y = 2x - 1$' },
            { type: 'write', text: '$(2;3)$: $2 \\cdot 2 - 1 = 3$ ✓', color: GREEN },
            { type: 'write', text: '$(1;4)$: $2 \\cdot 1 - 1 = 1 \\ne 4$ ✗', color: RED },
          ],
        },
        {
          say: r`O'zingiz tekshiring: qaysi nuqta $y = 3x - 2$ formulaga mos keladi? Har bir nuqtaning $x$ ini qo'yib, $y$ bilan solishtiring.`,
          board: [],
          check: {
            question: r`Qaysi nuqta $y = 3x - 2$ formulani qanoatlantiradi?`,
            choices: ['$(1;1)$', '$(2;3)$', '$(0;2)$'],
            answerIndex: 0,
            explanation: r`$x = 1$: $3 \cdot 1 - 2 = 1$ ✓. $x = 2$ da $y = 4 \ne 3$, $x = 0$ da $y = -2 \ne 2$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[ikki taksi]
A taksi: chaqirish $4$ ming so'm va har bir km uchun $2$ ming so'm. B taksi: chaqirish $7$ ming so'm va har bir km uchun $1$ ming so'm. Qaysi masofada ikkala taksi narxi teng bo'ladi? Qachon qaysi taksi arzon?
\end{example}
\begin{itemize}
\item $1$ km: A — $6$, B — $8$ ming so'm;
\item $3$ km: A — $10$, B — $10$ ming so'm;
\item $5$ km: A — $14$, B — $12$ ming so'm.
\end{itemize}
Har bir masofani alohida sinab ko'rish noqulay. Narxni masofaning \emph{funksiyasi} sifatida yozib, ikki formulani birga tekshirsak, javob darhol chiqadi.`,
      steps: [
        {
          say: r`Hayotiy savol. Ikki taksi bor. A taksida chaqirish 4 ming so'm, har kilometr 2 ming. B taksida chaqirish 7 ming, har kilometr 1 ming. Qaysi biri arzon? Jadval tuzamiz: 1 kilometrda A arzon, 5 kilometrda esa B arzon!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "A: $4 + 2x$ (ming so'm)", color: BLUE },
            { type: 'write', text: "B: $7 + x$ (ming so'm)", color: BLUE },
            { type: 'write', text: '$x = 1$: $6$ va $8$' },
            { type: 'write', text: '$x = 5$: $14$ va $12$' },
          ],
        },
        {
          say: r`Demak qayerdadir narxlar teng bo'ladi. Qaysi masofada? Taxmin qilib ko'ring. Bugun bunday savollarni grafik va tenglamalar sistemasi bilan aniq yechishni o'rganamiz.`,
          board: [
            { type: 'write', text: '$4 + 2x = 7 + x$ — qachon?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. linear function */
    {
      materialLatex: r`\begin{definition}
$y = kx + b$ formula bilan berilgan funksiya \textbf{chiziqli funksiya} deyiladi; $k$ va $b$ — berilgan sonlar. Uning grafigi — \textbf{to'g'ri chiziq}. (Ba'zi testlarda u $f(x) = mx + b$ ko'rinishda yoziladi.)
\end{definition}
\begin{itemize}
\item $b$ — boshlang'ich qiymat: $x = 0$ da $y = b$, ya'ni chiziq $Oy$ o'qini $(0;b)$ nuqtada kesadi.
\item $k$ — \textbf{burchak koeffitsiyenti}: $x$ bir birlikka oshganda $y$ ning o'zgarishi.
\end{itemize}
\begin{rule}
To'g'ri chiziqni chizish uchun ikki nuqta yetarli. $(x_1;y_1)$ va $(x_2;y_2)$ nuqtalar orqali o'tuvchi chiziq uchun
\[ k = \frac{y_2 - y_1}{x_2 - x_1}. \]
\end{rule}
\begin{example}
$A(1;3)$ va $B(3;7)$ nuqtalardan o'tuvchi chiziqli funksiyani toping.
\end{example}
\begin{solution}
$k = \frac{7 - 3}{3 - 1} = 2$. $y = 2x + b$ ga $A$ ni qo'yamiz: $3 = 2 + b$, $b = 1$. Javob: $y = 2x + 1$.
\end{solution}`,
      steps: [
        {
          say: r`$y = kx + b$ ko'rinishidagi funksiya chiziqli funksiya deyiladi. Uning grafigi har doim to'g'ri chiziq, shuning uchun ikki nuqta yetarli. $y = 2x - 1$ ni chizamiz: $x = 0$ da $y = -1$, $x = 2$ da $y = 3$. Ikki nuqtani belgilab, chiziq o'tkazamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Chiziqli funksiya: $y = kx + b$', color: BLUE },
            { type: 'box', color: RED },
            { type: 'axes' },
            { type: 'point', at: [0, -1], label: '(0;-1)' },
            { type: 'point', at: [2, 3], label: '(2;3)' },
            { type: 'plot', expr: '2*x - 1' },
            { type: 'write', text: '$y = 2x - 1$: $x = 0 \\Rightarrow y = -1$' },
          ],
        },
        {
          say: r`Endi $b$ va $k$ ning ma'nosi. $b$ — chiziq $Oy$ o'qini kesgan joy, bu yerda minus bir. $k$ esa $x$ bir qadam o'ngga yurganda $y$ qancha ko'tarilishini bildiradi — bu yerda 2. Ikki nuqta berilsa, $k$ ni $y$ lar farqini $x$ lar farqiga bo'lib topamiz.`,
          board: [
            { type: 'write', text: '$b$ — $Oy$ ni kesish nuqtasi' },
            { type: 'formula', latex: 'k = \\frac{y_2 - y_1}{x_2 - x_1}' },
            { type: 'box', color: RED },
            { type: 'write', text: '$A(1;3)$, $B(3;7)$: $k = \\frac{7 - 3}{3 - 1} = 2$' },
            {
              type: 'write',
              text: '$3 = 2 \\cdot 1 + b \\Rightarrow b = 1$: $y = 2x + 1$',
              color: GREEN,
            },
          ],
        },
        {
          say: r`Sinab ko'ring. $A(0;1)$ va $B(2;-3)$ nuqtalardan o'tuvchi chiziqning burchak koeffitsiyenti qancha? Ayirmalarni bir xil tartibda oling.`,
          board: [],
          check: {
            question: r`$A(0;1)$ va $B(2;-3)$ nuqtalardan o'tuvchi chiziqning burchak koeffitsiyenti $k$ ni toping.`,
            choices: ['$-2$', '$2$', '$-\\frac{1}{2}$', '$-1$'],
            answerIndex: 0,
            explanation: r`$k = \frac{-3 - 1}{2 - 0} = \frac{-4}{2} = -2$. Chiziq pastga tushadi.`,
          },
        },
      ],
    },
    /* 4. discover */
    {
      materialLatex: r`Bir koordinata tekisligida $y = x$, $y = 2x$, $y = -x$ va $y = x + 3$ grafiklarini chizamiz va solishtiramiz.
\begin{property}
\begin{itemize}
\item $k > 0$ bo'lsa, funksiya \textbf{o'suvchi}: chiziq chapdan o'ngga ko'tariladi.
\item $k < 0$ bo'lsa, funksiya \textbf{kamayuvchi}: chiziq chapdan o'ngga tushadi.
\item $|k|$ qancha katta bo'lsa, chiziq shuncha tik.
\item $k$ lari teng, $b$ lari har xil chiziqlar \textbf{parallel}: $y = x$ va $y = x + 3$.
\end{itemize}
\end{property}`,
      steps: [
        {
          say: r`Keling, tajriba qilamiz. Bitta tekislikda $y = x$, $y = 2x$ va $y = -x$ ni chizaman. Qarang: $k$ musbat bo'lsa chiziq ko'tariladi, $k = 2$ da esa tikroq. $k$ manfiy bo'lsa — chiziq pastga tushadi. Endi $y = x + 3$: u $y = x$ ga parallel, faqat 3 birlik yuqorida.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x', color: BLUE },
            { type: 'plot', expr: '2*x', color: GREEN },
            { type: 'plot', expr: '-x', color: RED },
            { type: 'plot', expr: 'x + 3', color: BLUE },
            { type: 'write', text: "$k > 0$ — o'suvchi, $k < 0$ — kamayuvchi" },
            { type: 'write', text: '$|k|$ katta — tikroq' },
          ],
        },
        {
          say: r`Xulosa: $k$ chiziqning qiyaligini, $b$ esa uning balandligini boshqaradi. $k$ lari teng chiziqlar parallel — ular hech qachon kesishmaydi. Bu fakt sistemalarda juda muhim bo'ladi. Qani, qaysi funksiya kamayuvchi?`,
          board: [
            { type: 'write', text: 'Teng $k$, har xil $b$ — parallel', color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Qaysi funksiya kamayuvchi?`,
            choices: ['$y = -3x + 5$', '$y = 3x - 5$', '$y = x + 10$'],
            answerIndex: 0,
            explanation: r`Kamayuvchi funksiyada $k < 0$. Faqat $y = -3x + 5$ da $k = -3$.`,
          },
        },
      ],
    },
    /* 5. two-variable equation */
    {
      materialLatex: r`\begin{definition}
$ax + by = c$ ko'rinishidagi tenglama \textbf{ikki o'zgaruvchili chiziqli tenglama} deyiladi. Tenglikni to'g'ri qiladigan har bir $(x;y)$ juftlik uning \textbf{yechimi}.
\end{definition}
\begin{example}
$2x + y = 4$ tenglamaning yechimlari: $(0;4)$, $(1;2)$, $(2;0)$, $(3;-2)$, \dots — cheksiz ko'p.
\end{example}
Tenglamadan $y$ ni ifodalasak, $y = -2x + 4$ — chiziqli funksiya hosil bo'ladi. Demak $b \ne 0$ bo'lganda $ax + by = c$ ning grafigi to'g'ri chiziq. $Oy$ o'qini kesish nuqtasi $x = 0$ da topiladi: $y = \frac{c}{b}$.
\begin{remark}
Bir o'zgaruvchi ma'lum bo'lsa, ikkinchisi bir o'zgaruvchili tenglamadan topiladi: $3x - 2y = 5$ da $x = 3$ bo'lsa, $9 - 2y = 5$, $y = 2$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ikki o'zgaruvchili tenglama: $2x + y = 4$. Uning yechimi bitta son emas, balki juftlik. $(0;4)$ yechim: $0 + 4 = 4$. $(1;2)$ ham yechim, $(2;0)$ ham. Yechimlar cheksiz ko'p!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$2x + y = 4$', color: BLUE },
            { type: 'write', text: 'Yechimlar: $(0;4)$, $(1;2)$, $(2;0)$, ...' },
            { type: 'axes' },
            { type: 'point', at: [0, 4], label: '(0;4)' },
            { type: 'point', at: [1, 2], label: '(1;2)' },
            { type: 'point', at: [2, 0], label: '(2;0)' },
          ],
        },
        {
          say: r`Qarang, barcha yechimlar bitta chiziqda yotibdi! Buning sababi: tenglamadan $y$ ni ifodalasak, $y = -2x + 4$ — tanish chiziqli funksiya. Demak $ax + by = c$ tenglamaning grafigi to'g'ri chiziq.`,
          board: [
            { type: 'plot', expr: '-2*x + 4' },
            { type: 'write', text: '$y = -2x + 4$', color: GREEN },
            { type: 'write', text: 'Grafik — to‘g‘ri chiziq', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Bir o'zgaruvchi berilsa, ikkinchisini topish oson — qo'yamiz va oddiy tenglama yechamiz. $3x - 2y = 5$ da $x = 3$ bo'lsa, $y$ nechaga teng?`,
          board: [{ type: 'write', text: '$3x - 2y = 5$, $x = 3$, $y = ?$' }],
          check: {
            question: r`$3x - 2y = 5$ tenglamada $x = 3$ bo'lsa, $y$ ni toping.`,
            choices: ['$2$', '$-2$', '$7$', '$1$'],
            answerIndex: 0,
            explanation: r`$9 - 2y = 5 \Rightarrow -2y = -4 \Rightarrow y = 2$.`,
          },
        },
      ],
    },
    /* 6. systems */
    {
      materialLatex: r`\begin{definition}
Ikkala tenglamani bir vaqtda qanoatlantiradigan $(x;y)$ juftliklarni topish talab qilinsa, tenglamalar \textbf{sistemasi} berilgan deyiladi. Bunday juftlik sistemaning \textbf{yechimi}.
\end{definition}
\begin{rule}[yechish usullari]
\begin{enumerate}
\item \textbf{Grafik usul}: ikkala chiziqni chizamiz; kesishish nuqtasi — yechim.
\item \textbf{O'rniga qo'yish}: bir tenglamadan bir o'zgaruvchini ifodalab, ikkinchisiga qo'yamiz.
\item \textbf{Qo'shish}: tenglamalarni (kerak bo'lsa songa ko'paytirib) qo'shamiz, shunda bir o'zgaruvchi yo'qoladi.
\end{enumerate}
\end{rule}
\begin{example}
$x + y = 5$, $\ x - y = 1$. Qo'shamiz: $2x = 6$, $x = 3$; so'ng $y = 5 - 3 = 2$. Yechim: $(3;2)$.
\end{example}
\begin{theorem}[yechimlar soni]
Chiziqlar kesishsa — bitta yechim; parallel bo'lsa — yechim yo'q; ustma-ust tushsa — cheksiz ko'p yechim. $a_1x + b_1y = c_1$, $a_2x + b_2y = c_2$ uchun $\frac{a_1}{a_2} = \frac{b_1}{b_2} \ne \frac{c_1}{c_2}$ bo'lsa, chiziqlar parallel va yechim yo'q.
\end{theorem}`,
      steps: [
        {
          say: r`Endi asosiy savol: ikki tenglamani bir vaqtda qanoatlantiradigan juftlik. Bu tenglamalar sistemasi deyiladi. Masalan, $x + y = 5$ va $x - y = 1$. Grafik usulda ikkala chiziqni chizamiz: $y = 5 - x$ va $y = x - 1$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: '\\begin{cases} x + y = 5 \\\\ x - y = 1 \\end{cases}' },
            { type: 'axes' },
            { type: 'plot', expr: '5 - x', color: BLUE },
            { type: 'plot', expr: 'x - 1', color: GREEN },
          ],
        },
        {
          say: r`Qarang, chiziqlar bitta nuqtada kesishdi — $(3;2)$. Bu nuqta ikkala chiziqda ham yotadi, demak ikkala tenglamani qanoatlantiradi. Tekshiramiz: $3 + 2 = 5$ va $3 - 2 = 1$. To'g'ri!`,
          board: [
            { type: 'point', at: [3, 2], label: '(3;2)' },
            { type: 'write', text: 'Kesishish: $(3;2)$', color: RED },
            { type: 'write', text: '$3 + 2 = 5$ ✓, $3 - 2 = 1$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Grafik har doim aniq emas, shuning uchun algebraik usullar kerak. Qo'shish usuli: tenglamalarni qo'shsak, $y$ va minus $y$ yo'qoladi: $2x = 6$, $x = 3$. O'rniga qo'yish usuli: birinchidan $y = 5 - x$ ni olib, ikkinchisiga qo'yamiz: $x - (5 - x) = 1$, yana $x = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qo'shish: $(x + y) + (x - y) = 5 + 1$", color: BLUE },
            { type: 'write', text: '$2x = 6 \\Rightarrow x = 3$, $y = 2$' },
            { type: 'write', text: "O'rniga qo'yish: $y = 5 - x$", color: BLUE },
            { type: 'write', text: '$x - (5 - x) = 1 \\Rightarrow 2x = 6$' },
          ],
        },
        {
          say: r`Yechimlar soni haqida. Chiziqlar kesishsa — bitta yechim. Parallel bo'lsa — hech qachon kesishmaydi, yechim yo'q. Ustma-ust tushsa — barcha nuqtalar umumiy, yechim cheksiz ko'p. Savol: $y = 2x + 1$ va $y = 2x - 3$ sistemasi nechta yechimga ega?`,
          board: [
            { type: 'write', text: 'Kesishadi — $1$ ta yechim' },
            { type: 'write', text: "Parallel — yechim yo'q" },
            { type: 'write', text: "Ustma-ust — cheksiz ko'p", color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$y = 2x + 1$ va $y = 2x - 3$ sistemasi nechta yechimga ega?`,
            choices: ["Yechim yo'q", 'Bitta', "Cheksiz ko'p"],
            answerIndex: 0,
            explanation: r`Burchak koeffitsiyentlari teng ($k = 2$), $b$ lar har xil — chiziqlar parallel, kesishmaydi.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$y = 2x - 1$, $\ 3x + y = 9$ sistemani yeching.
\end{example}
\begin{solution}
O'rniga qo'yamiz: $3x + 2x - 1 = 9 \Rightarrow 5x = 10 \Rightarrow x = 2$, $y = 3$. Javob: $(2;3)$.
\end{solution}
\begin{example}
$2x + 3y = 12$, $\ 5x - y = 13$ sistemani yeching.
\end{example}
\begin{solution}
Ikkinchi tenglamani $3$ ga ko'paytiramiz: $15x - 3y = 39$. Birinchisiga qo'shamiz: $17x = 51$, $x = 3$. So'ng $y = 5 \cdot 3 - 13 = 2$. Javob: $(3;2)$.
\end{solution}
\begin{example}[taksi]
A: $y = 4 + 2x$, B: $y = 7 + x$. Narxlar qachon teng?
\end{example}
\begin{solution}
$4 + 2x = 7 + x \Rightarrow x = 3$, $y = 10$. $3$ km gacha A arzon, $3$ km dan keyin B arzon.
\end{solution}
\begin{example}[imtihon darajasi]
$a$ ning qanday qiymatida $ax + 2y = 5$, $\ 3x + 6y = 7$ sistema yechimga ega emas?
\end{example}
\begin{solution}
Birinchi tenglamani $3$ ga ko'paytiramiz: $3ax + 6y = 15$. Ikkinchisini ayiramiz: $(3a - 3)x = 8$. $a = 1$ da $0 \cdot x = 8$ — yechim yo'q. Tekshirish: $\frac{1}{3} = \frac{2}{6} \ne \frac{5}{7}$. Javob: $a = 1$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisida $y$ allaqachon ifodalangan: $y = 2x - 1$. Uni ikkinchi tenglamaga qo'yamiz va bitta o'zgaruvchili tenglama hosil bo'ladi: $5x - 1 = 9$, $x = 2$. Keyin $y = 2 \cdot 2 - 1 = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $y = 2x - 1$, $3x + y = 9$', color: BLUE },
            { type: 'write', text: '$3x + (2x - 1) = 9$' },
            { type: 'write', text: '$5x = 10 \\Rightarrow x = 2$' },
            { type: 'write', text: '$y = 2 \\cdot 2 - 1 = 3$; javob $(2;3)$', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi qo'shish usuliga: $2x + 3y = 12$ va $5x - y = 13$. Hozir qo'shsak, hech narsa yo'qolmaydi. Ikkinchi tenglamani 3 ga ko'paytiramiz — butun tenglamani, o'ng tomonini ham! Endi $3y$ va $-3y$ yo'qoladi: $17x = 51$, $x = 3$, $y = 2$.`,
          board: [
            {
              type: 'write',
              text: '2) $2x + 3y = 12$, $5x - y = 13 \\quad | \\cdot 3$',
              color: BLUE,
            },
            { type: 'write', text: '$15x - 3y = 39$' },
            { type: 'write', text: '$17x = 51 \\Rightarrow x = 3$' },
            { type: 'write', text: '$y = 15 - 13 = 2$; javob $(3;2)$', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — darsning boshidagi taksi masalasi. A narxi $4 + 2x$, B narxi $7 + x$. Ularni tenglaymiz: $x = 3$ kilometr, narx 10 ming so'm. Grafikda ikki chiziq aynan shu nuqtada kesishadi: 3 kilometrgacha A arzon, keyin B arzon.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) Taksi: $4 + 2x = 7 + x$', color: BLUE },
            { type: 'write', text: '$x = 3$ km, $y = 10$ ming so‘m', color: GREEN },
            { type: 'write', text: '$x < 3$: A arzon; $x > 3$: B arzon' },
          ],
        },
        {
          say: r`Endi siz matnli masala yeching. Sinfda 30 o'quvchi bor, qizlar o'g'il bolalardan 4 ta ko'p. Qizlar sonini $x$, o'g'il bolalarnikini $y$ deb sistema tuzing: $x + y = 30$, $x - y = 4$.`,
          board: [
            { type: 'formula', latex: '\\begin{cases} x + y = 30 \\\\ x - y = 4 \\end{cases}' },
          ],
          check: {
            question: r`Sinfda $30$ o'quvchi, qizlar o'g'il bolalardan $4$ ta ko'p. Sinfda nechta qiz bor?`,
            choices: ['$17$', '$13$', '$15$', '$26$'],
            answerIndex: 0,
            explanation: r`Qo'shamiz: $2x = 34$, $x = 17$ qiz; $y = 30 - 17 = 13$ o'g'il bola. Tekshirish: $17 - 13 = 4$.`,
          },
        },
        {
          say: r`Va imtihon darajasi: $a$ ning qanday qiymatida sistema yechimga ega emas? Birinchi tenglamani 3 ga ko'paytirib, ikkinchisini ayiramiz — $y$ yo'qoladi: $(3a - 3)x = 8$. $a = 1$ bo'lsa, $0 \cdot x = 8$ — yechim yo'q. Grafikda bu ikki parallel chiziq.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) $ax + 2y = 5$, $3x + 6y = 7$', color: BLUE },
            { type: 'write', text: '$3ax + 6y = 15$' },
            { type: 'write', text: '$(3a - 3)x = 8$' },
            { type: 'write', text: "$a = 1$: $0 \\cdot x = 8$ — yechim yo'q", color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Tekshiramiz: $a = 1$ da koeffitsiyentlar nisbati $\frac{1}{3} = \frac{2}{6}$, ozod hadlar nisbati esa $\frac{5}{7}$ — boshqacha. Demak chiziqlar parallel, lekin ustma-ust emas. Qarang, parallel chiziqlar hech qachon kesishmaydi.`,
          board: [
            { type: 'formula', latex: '\\frac{1}{3} = \\frac{2}{6} \\ne \\frac{5}{7}' },
            { type: 'axes' },
            { type: 'plot', expr: '-x/2 + 2.5', color: BLUE },
            { type: 'plot', expr: '-x/2 + 7/6', color: RED },
          ],
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$k$ ni topishda nuqtalar tartibini aralashtirish. $A(1;2)$, $B(3;8)$: $k = \frac{8 - 2}{1 - 3} = -3$ \emph{noto'g'ri}. Surat va maxrajda bir xil tartib: $k = \frac{8 - 2}{3 - 1} = 3$.
\end{remark}
\begin{remark}[2-xato]
Tenglamani songa ko'paytirganda faqat chap tomonni ko'paytirish: $2x + y = 5 \;|\cdot 3 \Rightarrow 6x + 3y = 5$ \emph{noto'g'ri}. To'g'risi: $6x + 3y = 15$.
\end{remark}
\begin{remark}[3-xato]
Javobda faqat $x$ ni yozish. Sistemaning yechimi — \textbf{juftlik} $(x;y)$; ikkala qiymatni toping va ikkala tenglamaga qo'yib tekshiring.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: burchak koeffitsiyentida tartibni buzish. $A(1;2)$, $B(3;8)$ uchun suratda $8 - 2$, maxrajda esa $1 - 3$ yozishadi va $-3$ chiqadi. Xato! Suratda $B$ dan $A$ ni ayirsangiz, maxrajda ham shunday: $k = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$k = \\frac{8 - 2}{1 - 3} = -3$ ✗', color: RED },
            { type: 'write', text: '$k = \\frac{8 - 2}{3 - 1} = 3$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: tenglamani songa ko'paytirganda o'ng tomonni unutish. $2x + y = 5$ ni 3 ga ko'paytirsak, $6x + 3y = 15$ bo'ladi, 5 emas. Uchinchi xato: faqat $x$ ni topib to'xtash. Sistema yechimi — juftlik, ikkala sonni yozing.`,
          board: [
            { type: 'write', text: '$2x + y = 5 \\;|\\cdot 3$: $6x + 3y = 5$ ✗', color: RED },
            { type: 'write', text: '$6x + 3y = 15$ ✓', color: GREEN },
            { type: 'write', text: 'Javob — juftlik $(x;y)$!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Xatosiz yeching: $x + y = 7$ va $2x - y = 5$. Javobni to'liq tanlang.`,
          board: [
            { type: 'formula', latex: '\\begin{cases} x + y = 7 \\\\ 2x - y = 5 \\end{cases}' },
          ],
          check: {
            question: r`$x + y = 7$, $2x - y = 5$ sistemaning yechimini toping.`,
            choices: ['$(4;3)$', '$(3;4)$', '$x = 4$'],
            answerIndex: 0,
            explanation: r`Qo'shamiz: $3x = 12$, $x = 4$; $y = 7 - 4 = 3$. Javob juftlik $(4;3)$: $4 + 3 = 7$, $8 - 3 = 5$. $(3;4)$ ikkinchi tenglamani qanoatlantirmaydi.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $y = kx + b$ — chiziqli funksiya, grafigi to'g'ri chiziq; $b$ — $Oy$ ni kesish nuqtasi, $k = \frac{y_2 - y_1}{x_2 - x_1}$.
\item $k > 0$ — o'suvchi, $k < 0$ — kamayuvchi; teng $k$ li chiziqlar parallel.
\item $ax + by = c$ yechimlari — chiziqdagi $(x;y)$ juftliklar.
\item Sistema: grafik, o'rniga qo'yish, qo'shish usullari; yechimlar soni $1$, $0$ yoki cheksiz ko'p.
\end{itemize}
\textbf{Keyingi mavzular:} kvadrat funksiya va parabola, tengsizliklar sistemalari, chiziqli modellar bilan matnli masalalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Chiziqli funksiya $y = kx + b$ ning grafigi to'g'ri chiziq: $b$ — uning balandligi, $k$ — qiyaligi. Ikki o'zgaruvchili tenglamaning yechimlari ham chiziqda yotadi. Sistema yechimi — ikki chiziqning kesishish nuqtasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: 'y = kx + b, \\quad k = \\frac{y_2 - y_1}{x_2 - x_1}' },
            { type: 'write', text: "Sistema: o'rniga qo'yish yoki qo'shish" },
            { type: 'write', text: 'Kesishadi — 1, parallel — 0, ustma-ust — cheksiz' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu bilimlar ko'plab hayotiy masalalarning kaliti: tariflarni solishtirish, aralashmalar, harakat masalalari. Keyinchalik kvadrat funksiya va tengsizliklarni o'rganamiz. Endi mashqlarni bajaring — muvaffaqiyat!`,
          board: [{ type: 'write', text: 'Keyin: kvadrat funksiya, tengsizliklar', color: GREEN }],
        },
      ],
    },
  ],
};
