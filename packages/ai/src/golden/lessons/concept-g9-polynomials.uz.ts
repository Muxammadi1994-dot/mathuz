import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 9-sinf. Tushuncha darsi: ko'phadlarni bo'lish, Bezu teoremasi, yuqori darajali tenglamalar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s7',
  conceptId: 'g9-polynomials',
  locale: 'uz',
  grade: 9,
  plan: {
    title: "Ko'phadlarni bo'lish va Bezu teoremasi",
    objectives: [
      "Ko'phadni (x − a) ga burchak usulida va Gorner sxemasi bilan bo'la oladi",
      'Bezu teoremasini aytib, isbotlay oladi: qoldiq P(a) ga teng',
      "Butun koeffitsiyentli ko'phadning butun ildizlarini ozod hadning bo'luvchilari orasidan izlaydi",
      'Uchinchi darajali tenglamani bitta ildizni topib, darajani pasaytirish orqali yecha oladi',
      'Parametrli va «ikki qoldiq» turidagi imtihon masalalarini yecha oladi',
    ],
    prerequisites: [
      "Ko'phadlar ustida amallar",
      'Kvadrat tenglama va kvadrat uchhadni ko‘paytuvchilarga ajratish',
      "Sonlarni qoldiqli bo'lish",
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: qoldiqli bo'lish va ko'phadning qiymati",
        goal: 'Sonlar uchun a = bq + r tengligini va P(a) ni hisoblashni yangilash',
        keyPoints: ['47 = 6 · 7 + 5, 0 ≤ 5 < 6', 'P(x) = x³ − 2x + 1, P(2) = 5'],
        exampleIdeas: ['P(2) = 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Kub tenglama uchun formula yo‘q',
        goal: "Bitta ildiz ma'lum bo'lsa, darajani pasaytirish g'oyasini ko'rsatish",
        keyPoints: [
          'x³ − 6x² + 11x − 6 = 0',
          'x = 1 — ildiz (koeffitsiyentlar yig‘indisi 0)',
          'Qolgan ildizlar qanday topiladi?',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Burchak usulida bo'lamiz",
        goal: "Ko'phadni (x − a) ga bo'lish va qoldiq P(a) ga tengligini payqash",
        keyPoints: [
          'x³ − 6x² + 11x − 6 = (x − 1)(x² − 5x + 6)',
          'x² + 3x + 5 = (x − 2)(x + 5) + 15, P(2) = 15',
        ],
        exampleIdeas: ['x² − 4x + 7 ni x − 1 ga: qoldiq 4'],
      },
      {
        id: 'define',
        kind: 'theorem',
        title: 'Bezu teoremasi va butun ildizlar',
        goal: "Qoldiqli bo'lish, Bezu teoremasi va uning isboti, natijalari",
        keyPoints: [
          'P(x) = (x − a)Q(x) + R',
          'Bezu: R = P(a); isbot — x = a ni qo‘yamiz',
          'a — ildiz ⇔ P(x) ⋮ (x − a)',
          'Butun ildiz ozod hadni bo‘ladi',
        ],
        exampleIdeas: ['x³ + 2x² − 5x − 6: nomzodlar ±1, ±2, ±3, ±6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Gorner sxemasi va tenglamani yechish rejasi',
        goal: "Bo'lishni tez bajarish va kub tenglamani yechish algoritmi",
        keyPoints: [
          '1 | 1 −6 11 −6 → 1 −5 6 | 0',
          'Nomzod → tekshiruv → Gorner → kvadrat tenglama',
          'Nol koeffitsiyentni tashlab ketmaslik',
        ],
        exampleIdeas: ['x³ − 3x² + 4 : (x − 2) = x² − x − 2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Qoldiq → kub tenglama → kasr ildiz → parametr → ikki qoldiq',
        keyPoints: [
          'x⁴ − 3x³ + 2x − 5 ni x + 1 ga',
          'x³ − 2x² − 5x + 6 = 0',
          '2x³ − 5x² + x + 2 = 0',
          'x³ + ax² − x + 2 ⋮ (x − 2)',
          'Qoldiqlar 3 va 5 → (x − 1)(x − 2) ga qoldiq',
        ],
        exampleIdeas: ['−3', '{−2; 1; 3}', '{−1/2; 1; 2}', 'a = −2', '2x + 1'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ishora, nol koeffitsiyent, nomzodlarni noto'g'ri tanlash, qoldiq darajasi",
        keyPoints: [
          'x + 1 ga bo‘lishda P(1) ✗',
          'x³ − 3x² + 4: 0 · x tushib qoladi ✗',
          'Faqat musbat bo‘luvchilar ✗',
          'Kvadrat uchhadga bo‘lganda qoldiq — son ✗',
        ],
        exampleIdeas: ['x³ − 7x + 6 ni x + 3 ga'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: ['R = P(a)', 'Ildiz ⇔ (x − a) ga bo‘linadi', 'Butun ildiz | ozod had', 'Gorner'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Sonlarni qoldiqli bo'lishda $a = b \cdot q + r$, $\ 0 \le r < b$: masalan, $47 = 6 \cdot 7 + 5$. Ko'phadlar ham xuddi shunday bo'linadi — faqat qoldiqning \emph{darajasi} bo'luvchining darajasidan kichik bo'ladi.

Ko'phadning $x = a$ dagi qiymati $P(a)$ — $x$ o'rniga $a$ ni qo'yib hisoblangan son: $P(x) = x^3 - 2x + 1$ uchun $P(2) = 8 - 4 + 1 = 5$.`,
      steps: [
        {
          say: r`Salom! Bugun ko'phadlarni bo'lishni o'rganamiz va kub tenglamalarni yechishning kuchli qurolini — Bezu teoremasini olamiz. Avval eng oddiy narsani eslaylik: sonlarni qoldiqli bo'lish. Qirq yettini oltiga bo'lsak, bo'linma yetti, qoldiq besh: qirq yetti teng olti karra yetti qo'shuv besh. Qoldiq bo'luvchidan kichik.`,
          board: [
            { type: 'write', text: "Qoldiqli bo'lish", color: BLUE },
            { type: 'formula', latex: r`47 = 6 \cdot 7 + 5, \qquad 0 \le 5 < 6` },
            {
              type: 'write',
              text: r`Ko'phadlarda: $\deg R < \deg(\text{bo'luvchi})$`,
              color: GRAY,
            },
          ],
        },
        {
          say: r`Ikkinchi tushuncha — ko'phadning qiymati. P ning a dagi qiymati — bu x o'rniga a sonini qo'yib hisoblangan son. Masalan, P iks teng iks kub ayiruv ikki iks qo'shuv bir bo'lsa, P ikki — sakkiz ayiruv to'rt qo'shuv bir, ya'ni besh. Bu bugun eng ko'p ishlatiladigan amal bo'ladi.`,
          board: [
            { type: 'formula', latex: r`P(x) = x^3 - 2x + 1` },
            { type: 'formula', latex: r`P(2) = 2^3 - 2 \cdot 2 + 1 = 8 - 4 + 1 = 5` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Shu ko'phadning qiymatini emas, boshqasini hisoblang: P iks teng iks kub ayiruv uch iks kvadrat qo'shuv to'rt. P ikki nechaga teng?`,
          board: [{ type: 'formula', latex: r`P(x) = x^3 - 3x^2 + 4, \quad P(2) = \ ?` }],
          check: {
            question: r`$P(x) = x^3 - 3x^2 + 4$ bo'lsa, $P(2)$ nechaga teng?`,
            choices: ['$0$', '$24$', '$8$', '$-4$'],
            answerIndex: 0,
            explanation: r`$P(2) = 8 - 3 \cdot 4 + 4 = 8 - 12 + 4 = 0$. ($24 = 8 + 12 + 4$ — ishora adashgan; $8 = 8 - 4 + 4$ — $3x^2$ o'rniga $x^2$ olingan; $-4 = 8 - 12$ — ozod had tushib qolgan.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
$x^3 - 6x^2 + 11x - 6 = 0$ tenglamani yeching.
\end{example}
Kvadrat tenglama uchun formula bor, kub tenglama uchun maktabda formula yo'q. Lekin $x = 1$ ildiz ekanini ko'rish oson: $1 - 6 + 11 - 6 = 0$. Agar chap tomonni $(x - 1) \cdot Q(x)$ ko'rinishida yoza olsak, $Q(x)$ — kvadrat uchhad, qolgan ildizlarni esa formula beradi. Buning uchun ko'phadni ko'phadga bo'lishni o'rganamiz.`,
      steps: [
        {
          say: r`Mana imtihonlarda tez-tez uchraydigan tenglama: iks kub ayiruv olti iks kvadrat qo'shuv o'n bir iks ayiruv olti teng nol. Kvadrat tenglamada diskriminant bor edi, kub tenglama uchun esa maktabda formula yo'q. Grafikka qarang: u o'qni uch joyda kesadi — bir, ikki va uchda. Ularni qanday topamiz?`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`x^3 - 6x^2 + 11x - 6 = 0` },
            { type: 'write', text: 'Kub tenglama uchun formula yo‘q', color: RED },
            { type: 'axes' },
            { type: 'plot', expr: 'x^3 - 6*x^2 + 11*x - 6', color: BLUE },
            { type: 'point', at: [1, 0], label: '1' },
            { type: 'point', at: [2, 0], label: '2' },
            { type: 'point', at: [3, 0], label: '3' },
          ],
        },
        {
          say: r`Bitta ildizni topish oson: koeffitsiyentlarni qo'shing — bir, minus olti, o'n bir, minus olti — nol chiqadi. Demak, iks teng bir — ildiz. Endi g'oya: agar chap tomonni iks ayiruv bir karra qandaydir kvadrat uchhad deb yoza olsak, qolgan ikki ildizni diskriminant beradi. Buning uchun ko'phadni iks ayiruv birga bo'lish kerak.`,
          board: [
            { type: 'write', text: r`$x = 1$: $\ 1 - 6 + 11 - 6 = 0$ — ildiz!`, color: GREEN },
            { type: 'formula', latex: r`x^3 - 6x^2 + 11x - 6 = (x - 1) \cdot Q(x)` },
            { type: 'write', text: r`$Q(x)$ — kvadrat uchhad. Uni qanday topamiz?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Burchak usuli} — sonlarni ustun usulida bo'lishning o'zi: har qadamda bo'linuvchining bosh hadini bo'luvchining bosh hadiga bo'lamiz.
\[ x^3 - 6x^2 + 11x - 6 = (x - 1)(x^2 - 5x + 6), \qquad x^2 - 5x + 6 = (x - 2)(x - 3). \]
Ildizlar: $1, 2, 3$. Endi qoldiqli misol:
\[ x^2 + 3x + 5 = (x - 2)(x + 5) + 15. \]
Qoldiq $15$, va $P(2) = 4 + 6 + 5 = 15$ — xuddi shu son! Tasodifmi?`,
      steps: [
        {
          say: r`Sonlarni ustun usulida bo'lganday bo'lamiz. Bosh had iks kubni iksga bo'lamiz — iks kvadrat. Iks kvadratni iks ayiruv birga ko'paytirib, ayiramiz: minus besh iks kvadrat qoladi, o'n bir iksni tushiramiz. Minus besh iks kvadratni iksga bo'lamiz — minus besh iks; ko'paytirib ayiramiz: olti iks, minus oltini tushiramiz. Olti iksni iksga — olti; ayirsak — nol. Qoldiq nol!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(x^3 - 6x^2 + 11x - 6) : (x - 1)$`, color: BLUE },
            {
              type: 'write',
              text: r`$x^3 : x = x^2$; $\ x^2(x - 1) = x^3 - x^2$; qoldi $-5x^2 + 11x$`,
            },
            {
              type: 'write',
              text: r`$-5x^2 : x = -5x$; $\ -5x(x - 1) = -5x^2 + 5x$; qoldi $6x - 6$`,
            },
            { type: 'write', text: r`$6x : x = 6$; $\ 6(x - 1) = 6x - 6$; qoldi $0$` },
            { type: 'formula', latex: r`x^3 - 6x^2 + 11x - 6 = (x - 1)(x^2 - 5x + 6)` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Kvadrat uchhad iks kvadrat ayiruv besh iks qo'shuv olti — iks ayiruv ikki karra iks ayiruv uch. Ildizlar: bir, ikki, uch — grafikdagi kabi. Endi qoldiqli misol: iks kvadrat qo'shuv uch iks qo'shuv beshni iks ayiruv ikkiga bo'lamiz. Bo'linma iks qo'shuv besh, qoldiq o'n besh. Endi P ikkini hisoblang: to'rt qo'shuv olti qo'shuv besh — yana o'n besh! Qoldiq P ikkiga teng chiqdi. Tasodifmi?`,
          board: [
            {
              type: 'write',
              text: r`$x^2 - 5x + 6 = (x - 2)(x - 3)$ → ildizlar $1, 2, 3$`,
              color: GREEN,
            },
            { type: 'formula', latex: r`x^2 + 3x + 5 = (x - 2)(x + 5) + 15` },
            { type: 'write', text: r`$P(2) = 4 + 6 + 5 = 15$ — qoldiqning o'zi!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`O'zingiz sinab ko'ring: iks kvadrat ayiruv to'rt iks qo'shuv yettini iks ayiruv birga bo'ling. Qoldiq nechaga teng? Bo'lgandan keyin P birni ham hisoblab, solishtiring.`,
          board: [{ type: 'write', text: r`$(x^2 - 4x + 7) : (x - 1)$ — qoldiq?`, color: RED }],
          check: {
            question: r`$x^2 - 4x + 7$ ni $x - 1$ ga bo'lgandagi qoldiq:`,
            choices: ['$4$', '$7$', '$12$', '$0$'],
            answerIndex: 0,
            explanation: r`$x^2 - 4x + 7 = (x - 1)(x - 3) + 4$, chunki $(x - 1)(x - 3) = x^2 - 4x + 3$. Shuningdek $P(1) = 1 - 4 + 7 = 4$. ($12 = P(-1)$; $7$ — ozod had; $0$ — bo'linmaydi.)`,
          },
        },
      ],
    },
    /* 4. define (theorem) */
    {
      materialLatex: r`\begin{theorem}[Qoldiqli bo'lish]
Har qanday $P(x)$ ko'phad va $a$ son uchun yagona $Q(x)$ ko'phad va $R$ son mavjudki,
\[ P(x) = (x - a)\,Q(x) + R. \]
\end{theorem}
\begin{theorem}[Bezu teoremasi]
$P(x)$ ko'phadni $x - a$ ikkihadga bo'lgandagi qoldiq $P(a)$ ga teng.
\end{theorem}
\begin{proof}
$P(x) = (x - a)Q(x) + R$ tenglikda $x = a$ deb olamiz: $P(a) = 0 \cdot Q(a) + R = R$.
\end{proof}
\begin{property}[Natijalar]
\begin{enumerate}
\item $a$ son $P(x)$ ning ildizi $\iff$ $P(x)$ ko'phad $x - a$ ga qoldiqsiz bo'linadi.
\item Butun koeffitsiyentli $P(x) = x^n + \dots + c_1 x + c_0$ ning butun ildizi ozod had $c_0$ ning bo'luvchisi bo'ladi: $P(a) = 0$ dan $c_0 = -a\,(a^{n-1} + \dots + c_1)$.
\end{enumerate}
\end{property}`,
      steps: [
        {
          say: r`Endi aniq qilib aytamiz. Har qanday ko'phadni iks ayiruv a ga qoldiqli bo'lish mumkin: P iks teng iks ayiruv a karra Q iks qo'shuv R. Bo'luvchi birinchi darajali, shuning uchun qoldiq R — oddiy son. Bu sonlardagi qirq yetti teng olti karra yetti qo'shuv beshning aynan o'zi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qoldiqli bo'lish", color: BLUE },
            { type: 'formula', latex: r`P(x) = (x - a)\,Q(x) + R, \qquad R \text{ — son}` },
          ],
        },
        {
          say: r`Bezu teoremasi: P iksni iks ayiruv a ga bo'lgandagi qoldiq P a ga teng. Isboti bir qator! Tenglikka iks o'rniga a ni qo'yamiz. Qavs ichi a ayiruv a — nol bo'ladi, butun ko'paytma yo'qoladi va P a teng R qoladi. Bo'lishni bajarmasdan qoldiqni topa olamiz!`,
          board: [
            { type: 'write', text: 'Bezu teoremasi', color: RED },
            { type: 'formula', latex: r`R = P(a)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Isbot: $x = a$: $\ P(a) = 0 \cdot Q(a) + R = R$ ∎` },
          ],
        },
        {
          say: r`Ikki muhim natija. Birinchisi: a ildiz bo'lsa, P a nol, demak qoldiq nol — ko'phad iks ayiruv a ga bo'linadi. Va aksincha. Ikkinchisi: ildizni qayerdan izlaymiz? Butun koeffitsiyentli, bosh koeffitsiyenti bir bo'lgan ko'phadning butun ildizi ozod hadni bo'ladi. Nega? P a nol tengligida ozod haddan boshqa hamma hadlarda a ko'paytuvchi bor — demak, ozod had ham a ga karrali.`,
          board: [
            { type: 'write', text: r`1) $P(a) = 0 \iff P(x) \ \vdots\ (x - a)$`, color: GREEN },
            { type: 'write', text: r`2) Butun ildiz — ozod hadning bo'luvchisi`, color: GREEN },
            {
              type: 'formula',
              latex: r`a^n + \dots + c_1 a + c_0 = 0 \ \Rightarrow\ c_0 = -a\,(a^{n-1} + \dots + c_1)`,
            },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Iks kub qo'shuv ikki iks kvadrat ayiruv besh iks ayiruv olti ko'phadi berilgan. Quyidagi sonlardan qaysi biri uning butun ildizi bo'la olmaydi — hatto tekshirmasdan ham?`,
          board: [{ type: 'formula', latex: r`P(x) = x^3 + 2x^2 - 5x - 6` }],
          check: {
            question: r`Qaysi son $x^3 + 2x^2 - 5x - 6$ ning ildizi bo'la olmaydi (hisoblamasdan)?`,
            choices: ['$4$', '$-1$', '$2$', '$-3$'],
            answerIndex: 0,
            explanation: r`Butun ildizlar $6$ ning bo'luvchilari orasida: $\pm 1, \pm 2, \pm 3, \pm 6$. $4$ — bo'luvchi emas. Qolganlari haqiqatan ildiz: $P(-1) = -1 + 2 + 5 - 6 = 0$, $P(2) = 8 + 8 - 10 - 6 = 0$, $P(-3) = -27 + 18 + 15 - 6 = 0$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Gorner sxemasi} — $x - a$ ga bo'lishning tez usuli. Koeffitsiyentlarni (nollarini ham!) yozamiz; birinchisini pastga tushiramiz; har gal oxirgi natijani $a$ ga ko'paytirib, keyingi koeffitsiyentga qo'shamiz. Oxirgi son — qoldiq, qolganlari — bo'linmaning koeffitsiyentlari:
\[ \begin{array}{c|cccc} & 1 & -6 & 11 & -6 \\ \hline 1 & 1 & -5 & 6 & 0 \end{array} \qquad x^3 - 6x^2 + 11x - 6 = (x - 1)(x^2 - 5x + 6). \]
\begin{rule}[Uchinchi darajali tenglamani yechish]
\begin{enumerate}
\item Ozod hadning bo'luvchilari orasidan ildiz izlaymiz ($P(a) = 0$ ni tekshiramiz).
\item Gorner sxemasi bilan $x - a$ ga bo'lamiz.
\item Hosil bo'lgan kvadrat tenglamani yechamiz.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Burchak usuli uzun. Tezroq yo'l — Gorner sxemasi. Faqat koeffitsiyentlarni yozamiz: bir, minus olti, o'n bir, minus olti. Chapda a — bir. Birinchi koeffitsiyentni pastga tushiramiz — bir. Uni a ga ko'paytirib, keyingisiga qo'shamiz: bir qo'shuv minus olti — minus besh. Minus beshni birga ko'paytirib, o'n birga qo'shamiz — olti. Oltini birga ko'paytirib, minus oltiga qo'shamiz — nol. Oxirgi son — qoldiq, qolganlari — bo'linma: iks kvadrat ayiruv besh iks qo'shuv olti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Gorner sxemasi', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{c|cccc} & 1 & -6 & 11 & -6 \\ \hline 1 & 1 & -5 & 6 & \boxed{0} \end{array}`,
            },
            {
              type: 'write',
              text: r`$-5 = 1 \cdot 1 - 6$, $\ 6 = -5 \cdot 1 + 11$, $\ 0 = 6 \cdot 1 - 6$`,
            },
            { type: 'write', text: r`Bo'linma: $x^2 - 5x + 6$, qoldiq $0$`, color: GREEN },
          ],
        },
        {
          say: r`Endi butun reja. Birinchi: ozod hadning bo'luvchilari orasidan ildiz izlaymiz, P a nolga tengligini tekshirib. Ikkinchi: Gorner bilan iks ayiruv a ga bo'lamiz. Uchinchi: qolgan kvadrat tenglamani yechamiz. Bitta ogohlantirish: biror daraja yetishmasa, uning o'rniga nol yozing — aks holda sxema noto'g'ri ishlaydi.`,
          board: [
            { type: 'write', text: '1) Nomzod: ozod hadning bo‘luvchilari', color: BLUE },
            { type: 'write', text: r`2) $P(a) = 0$? → Gorner bilan $x - a$ ga bo'lamiz` },
            { type: 'write', text: '3) Kvadrat tenglama' },
            { type: 'write', text: "Yo'q daraja → koeffitsiyent 0!", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz. Iks kub ayiruv uch iks kvadrat qo'shuv to'rtni iks ayiruv ikkiga bo'ling. Ehtiyot bo'ling: unda iks birinchi darajada yo'q. Bo'linma qanday?`,
          board: [{ type: 'formula', latex: r`(x^3 - 3x^2 + 4) : (x - 2) = \ ?` }],
          check: {
            question: r`$x^3 - 3x^2 + 4$ ni $x - 2$ ga bo'lganda bo'linma:`,
            choices: [r`$x^2 - x - 2$`, r`$x^2 - 5x + 10$`, r`$x - 1$`, r`$x^2 + x - 2$`],
            answerIndex: 0,
            explanation: r`Koeffitsiyentlar $1, -3, 0, 4$; $\ a = 2$: $\ 1$; $\ 2 - 3 = -1$; $\ -2 + 0 = -2$; $\ -4 + 4 = 0$. Bo'linma $x^2 - x - 2$. ($x^2 - 5x + 10$ — $a = -2$ olingan; $x - 1$ — nol koeffitsiyent tushib qolgan; $x^2 + x - 2$ — ishora xatosi.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$P(x) = x^4 - 3x^3 + 2x - 5$ ni $x + 1$ ga bo'lgandagi qoldiqni toping.
\end{example}
\begin{solution}
$x + 1 = x - (-1)$, $\ R = P(-1) = 1 + 3 - 2 - 5 = -3$.
\end{solution}
\begin{example}
$x^3 - 2x^2 - 5x + 6 = 0$.
\end{example}
\begin{solution}
$P(1) = 1 - 2 - 5 + 6 = 0$. Gorner: $1;\ -1;\ -6;\ 0$, ya'ni $(x - 1)(x^2 - x - 6) = (x - 1)(x - 3)(x + 2)$. Javob: $-2;\ 1;\ 3$.
\end{solution}
\begin{example}
$2x^3 - 5x^2 + x + 2 = 0$.
\end{example}
\begin{solution}
$P(2) = 16 - 20 + 2 + 2 = 0$. Gorner ($a = 2$): $2;\ -1;\ -1;\ 0$: $\ (x - 2)(2x^2 - x - 1) = (x - 2)(x - 1)(2x + 1)$. Javob: $-\tfrac{1}{2};\ 1;\ 2$.
\end{solution}
\begin{example}
$a$ ning qanday qiymatida $x^3 + ax^2 - x + 2$ ko'phad $x - 2$ ga qoldiqsiz bo'linadi?
\end{example}
\begin{solution}
Bezu: $P(2) = 8 + 4a - 2 + 2 = 4a + 8 = 0$, $\ a = -2$.
\end{solution}
\begin{example}[imtihon darajasi]
$P(x)$ ni $x - 1$ ga bo'lganda qoldiq $3$, $\ x - 2$ ga bo'lganda qoldiq $5$. $P(x)$ ni $(x - 1)(x - 2)$ ga bo'lgandagi qoldiqni toping.
\end{example}
\begin{solution}
Bo'luvchi ikkinchi darajali, qoldiq birinchi darajali: $P(x) = (x - 1)(x - 2)Q(x) + kx + b$. $\ P(1) = k + b = 3$, $\ P(2) = 2k + b = 5$, bundan $k = 2$, $b = 1$. Qoldiq: $2x + 1$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: iks to'rtinchi darajada ayiruv uch iks kub qo'shuv ikki iks ayiruv beshni iks qo'shuv birga bo'lgandagi qoldiq. Bo'lish shart emas — Bezu bor! Diqqat: iks qo'shuv bir — bu iks ayiruv minus bir. Demak, P minus birni hisoblaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $(x^4 - 3x^3 + 2x - 5) : (x + 1)$, qoldiq?`, color: BLUE },
            { type: 'write', text: r`$x + 1 = x - (-1)$ → $R = P(-1)$` },
          ],
          check: {
            question: 'Qoldiq nechaga teng?',
            choices: ['$-3$', '$-5$', '$-9$', '$1$'],
            answerIndex: 0,
            explanation: r`$P(-1) = (-1)^4 - 3(-1)^3 + 2(-1) - 5 = 1 + 3 - 2 - 5 = -3$. ($-5 = P(1)$ — ishora adashgan; $-9$ — $(-1)^3$ ning ishorasi hisobga olinmagan: $1 - 3 - 2 - 5$.)`,
          },
        },
        {
          say: r`Ikkinchisi — tenglama: iks kub ayiruv ikki iks kvadrat ayiruv besh iks qo'shuv olti teng nol. Nomzodlar — oltining bo'luvchilari. Birni tekshiramiz: bir ayiruv ikki ayiruv besh qo'shuv olti — nol. Gorner: bir; minus bir; minus olti; nol. Qolgan kvadrat tenglama: iks kvadrat ayiruv iks ayiruv olti. Uning ildizlarini o'zingiz toping.`,
          board: [
            { type: 'write', text: r`2) $x^3 - 2x^2 - 5x + 6 = 0$`, color: BLUE },
            { type: 'write', text: r`$P(1) = 1 - 2 - 5 + 6 = 0$` },
            {
              type: 'formula',
              latex: r`\begin{array}{c|cccc} & 1 & -2 & -5 & 6 \\ \hline 1 & 1 & -1 & -6 & 0 \end{array}`,
            },
            { type: 'write', text: r`$(x - 1)(x^2 - x - 6) = 0$` },
          ],
          check: {
            question: 'Tenglamaning ildizlari:',
            choices: [
              r`$\{-2;\ 1;\ 3\}$`,
              r`$\{2;\ -1;\ -3\}$`,
              r`$\{1;\ 2;\ 3\}$`,
              r`$\{1;\ -1;\ 6\}$`,
            ],
            answerIndex: 0,
            explanation: r`$x^2 - x - 6 = (x - 3)(x + 2)$, ildizlar $3$ va $-2$; yana $x = 1$. Tekshiruv: $P(-2) = -8 - 8 + 10 + 6 = 0$, $\ P(3) = 27 - 18 - 15 + 6 = 0$. ($\{2; -1; -3\}$ — hammasining ishorasi teskari.)`,
          },
        },
        {
          say: r`Uchinchisi — bosh koeffitsiyent birga teng emas: ikki iks kub ayiruv besh iks kvadrat qo'shuv iks qo'shuv ikki teng nol. Butun nomzodlar baribir ozod hadning bo'luvchilari. Ikkini tekshiramiz: o'n olti ayiruv yigirma qo'shuv ikki qo'shuv ikki — nol. Gorner: ikki; minus bir; minus bir; nol. Ikki iks kvadrat ayiruv iks ayiruv bir — iks ayiruv bir karra ikki iks qo'shuv bir. Ildizlar: ikki, bir va minus yarim — kasr ildiz ham chiqdi!`,
          board: [
            { type: 'write', text: r`3) $2x^3 - 5x^2 + x + 2 = 0$`, color: BLUE },
            { type: 'write', text: r`$P(2) = 16 - 20 + 2 + 2 = 0$` },
            {
              type: 'formula',
              latex: r`\begin{array}{c|cccc} & 2 & -5 & 1 & 2 \\ \hline 2 & 2 & -1 & -1 & 0 \end{array}`,
            },
            {
              type: 'formula',
              latex: r`(x - 2)(x - 1)(2x + 1) = 0 \ \Rightarrow\ x \in \left\{-\tfrac{1}{2};\ 1;\ 2\right\}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — parametr. A ning qanday qiymatida iks kub qo'shuv a iks kvadrat ayiruv iks qo'shuv ikki ko'phadi iks ayiruv ikkiga qoldiqsiz bo'linadi? Bezu bo'yicha qoldiq — P ikki. Uni nolga tenglang.`,
          board: [
            { type: 'write', text: r`4) $x^3 + ax^2 - x + 2 \ \vdots\ (x - 2)$`, color: BLUE },
            { type: 'write', text: r`$P(2) = 0$` },
          ],
          check: {
            question: r`$a$ ning qiymati:`,
            choices: ['$-2$', '$2$', '$-4$', '$1$'],
            answerIndex: 0,
            explanation: r`$P(2) = 8 + 4a - 2 + 2 = 4a + 8 = 0$, $\ a = -2$. Tekshiruv: $x^3 - 2x^2 - x + 2 = (x - 2)(x^2 - 1)$. ($a = 2$ — ishora xatosi; $-4$ — $a \cdot 2^2$ o'rniga $a \cdot 2$ olingan; $1$ — $P(-2) = 4a - 4$ hisoblangan.)`,
          },
        },
        {
          say: r`Va imtihon darajasidagi masala. P iksni iks ayiruv birga bo'lganda qoldiq uch, iks ayiruv ikkiga bo'lganda — besh. Uni iks ayiruv bir karra iks ayiruv ikkiga bo'lgandagi qoldiq qanday? Bo'luvchi ikkinchi darajali, shuning uchun qoldiq birinchi darajali: k iks qo'shuv b. Bezu bo'yicha P bir — uch, P ikki — besh. Ikki noma'lumli sistema hosil bo'ladi.`,
          board: [
            { type: 'write', text: r`5) $P(1) = 3$, $\ P(2) = 5$`, color: BLUE },
            { type: 'formula', latex: r`P(x) = (x - 1)(x - 2)\,Q(x) + kx + b` },
            { type: 'formula', latex: r`\begin{cases} k + b = 3 \\ 2k + b = 5 \end{cases}` },
          ],
          check: {
            question: r`$P(x)$ ni $(x - 1)(x - 2)$ ga bo'lgandagi qoldiq:`,
            choices: [r`$2x + 1$`, r`$2x - 1$`, r`$x + 2$`, '$8$'],
            answerIndex: 0,
            explanation: r`Ayirsak: $k = 2$, keyin $b = 3 - 2 = 1$: qoldiq $2x + 1$. Tekshiruv: $2 \cdot 1 + 1 = 3$, $\ 2 \cdot 2 + 1 = 5$ ✓. ($8 = 3 + 5$ — qoldiq son deb o'ylangan; $x + 2$ va $2x - 1$ shartlarni qanoatlantirmaydi.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ishorani adashtirish: $x + 1$ ga bo'lishda $P(1)$ ni hisoblash. $x + 1 = x - (-1)$, shuning uchun qoldiq $P(-1)$.
\end{remark}
\begin{remark}[2-xato]
Gorner sxemasida yetishmayotgan darajani tashlab ketish: $x^3 - 3x^2 + 4$ uchun koeffitsiyentlar $1, -3, 0, 4$ — nolni yozish shart.
\end{remark}
\begin{remark}[3-xato]
Nomzodlarni noto'g'ri tanlash: faqat musbat bo'luvchilarni tekshirish yoki ozod had o'rniga bosh koeffitsiyentning bo'luvchilarini olish. $x^3 + 2x^2 - 5x - 6$ ning ildizlari $-3, -1, 2$ — ikkitasi manfiy!
\end{remark}
\begin{remark}[4-xato]
Kvadrat uchhadga bo'lganda qoldiqni son deb olish. Qoldiqning darajasi bo'luvchinikidan kichik: ikkinchi darajaliga bo'lganda qoldiq $kx + b$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — ishora: iks qo'shuv birga bo'lishda P birni hisoblash. Iks qo'shuv bir — bu iks ayiruv minus bir, demak P minus bir kerak. Ikkinchisi — Gorner sxemasida yetishmayotgan darajani tashlab ketish. Iks kub ayiruv uch iks kvadrat qo'shuv to'rtda iks birinchi darajada yo'q — uning o'rniga nol yozamiz: bir, minus uch, nol, to'rt.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(\dots) : (x + 1)$ → $P(1)$ ✗ $\quad P(-1)$ ✓`, color: RED },
            { type: 'write', text: r`$x^3 - 3x^2 + 4$: $\ 1, -3, 4$ ✗`, color: RED },
            { type: 'write', text: r`$1, -3, 0, 4$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — faqat musbat nomzodlarni tekshirish. Iks kub qo'shuv ikki iks kvadrat ayiruv besh iks ayiruv oltining uchta ildizidan ikkitasi manfiy: minus uch va minus bir! Plyus va minusni birga tekshiring. To'rtinchi xato — kvadrat uchhadga bo'lganda qoldiqni son deb olish. Qoldiq darajasi bo'luvchinikidan kichik, ya'ni k iks qo'shuv b.`,
          board: [
            {
              type: 'write',
              text: r`Nomzodlar: $\pm 1, \pm 2, \pm 3, \pm 6$ — ikkala ishora!`,
              color: BLUE,
            },
            { type: 'write', text: r`$x^3 + 2x^2 - 5x - 6$: ildizlar $-3, -1, 2$` },
            { type: 'write', text: r`$(x - 1)(x - 2)$ ga: qoldiq $kx + b$, son emas`, color: RED },
          ],
        },
        {
          say: r`Siz tekshiring: iks kub ayiruv yetti iks qo'shuv oltini iks qo'shuv uchga bo'lgandagi qoldiq nechaga teng? Ishoraga ehtiyot bo'ling.`,
          board: [{ type: 'formula', latex: r`(x^3 - 7x + 6) : (x + 3), \quad R = \ ?` }],
          check: {
            question: r`$x^3 - 7x + 6$ ni $x + 3$ ga bo'lgandagi qoldiq:`,
            choices: ['$0$', '$12$', '$6$', '$-42$'],
            answerIndex: 0,
            explanation: r`$R = P(-3) = -27 + 21 + 6 = 0$ — ko'phad $x + 3$ ga bo'linadi. ($12 = P(3) = 27 - 21 + 6$ — ishora adashgan; $6$ — ozod had; $-42 = -27 - 21 + 6$ — ishora xatosi: $-7 \cdot (-3) = +21$.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $P(x) = (x - a)Q(x) + R$; Bezu teoremasi: $R = P(a)$.
\item $a$ — ildiz $\iff P(x)$ ko'phad $x - a$ ga bo'linadi.
\item Butun koeffitsiyentli ko'phadning butun ildizlari — ozod hadning bo'luvchilari (ikkala ishora bilan).
\item Gorner sxemasi: bo'lishning tez usuli; yo'q darajalar uchun $0$ yoziladi.
\item Kub tenglama: ildizni topamiz → $x - a$ ga bo'lamiz → kvadrat tenglama.
\end{itemize}
\textbf{Keyingi mavzular:} parametrli tenglamalar; 10–11-sinflarda — ko'phadlarning hosilasi va grafiklari.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ko'phadni iks ayiruv a ga bo'lganda qoldiq — P a. Agar P a nol bo'lsa, a — ildiz va ko'phad iks ayiruv a ga bo'linadi. Butun ildizlarni ozod hadning bo'luvchilari orasidan, ikkala ishora bilan izlaymiz. Bo'lishni Gorner sxemasi bilan tez bajaramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`P(x) = (x - a)Q(x) + R, \qquad R = P(a)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$P(a) = 0 \iff P(x) \ \vdots\ (x - a)$` },
            { type: 'write', text: 'Butun ildiz | ozod had (± bilan)', color: GREEN },
            {
              type: 'write',
              text: 'Kub tenglama: ildiz → Gorner → kvadrat tenglama',
              color: GREEN,
            },
          ],
        },
        {
          say: r`Bu bilim imtihonlarda tez-tez kerak bo'ladi: qoldiqni topish, parametrni topish, yuqori darajali tenglamani yechish. Keyingi darsda parametrli tenglamalar bilan ishlaymiz — u yerda ham Bezu yordam beradi. Omad!`,
          board: [{ type: 'write', text: 'Keyingi: parametrli tenglamalar', color: GRAY }],
        },
      ],
    },
  ],
};
