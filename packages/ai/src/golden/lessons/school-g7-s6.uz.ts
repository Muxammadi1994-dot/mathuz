import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 7-sinf. Funksiya tushunchasi, grafigi va to'g'ri proporsionallik y = kx — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s6',
  locale: 'uz',
  grade: 7,
  plan: {
    title: "Funksiya va uning grafigi. To'g'ri proporsionallik y = kx",
    objectives: [
      'Funksiyani har bir x ga yagona y ni mos qo‘yuvchi qoida sifatida ta’riflay oladi',
      'f(a) ni hisoblay oladi va f(x) = a tenglamadan x ni topa oladi',
      'Nuqta grafikda yotishini tekshira oladi va jadval bo‘yicha grafik chiza oladi',
      "y = kx funksiya grafigini chiza oladi, k ning ishorasi va kattaligining ma'nosini tushuntira oladi",
      "Grafik o'tadigan nuqta bo'yicha k ni topa oladi",
    ],
    prerequisites: [
      'Koordinata tekisligi',
      "To'g'ri proporsional kattaliklar",
      'Ifodaning qiymatini hisoblash, chiziqli tenglamalar',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: koordinatalar va proporsionallik',
        goal: "Nuqtani koordinatasi bo'yicha belgilash va to'g'ri proporsionallikni yangilash",
        keyPoints: ['(x;y): avval x, keyin y', "To'g'ri proporsionallik: y/x o'zgarmas"],
        exampleIdeas: ['(2;3), (−3;1)', '5 daftar — 15 ming, 8 daftar — 24 ming'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak? Velosipedchi',
        goal: "Bir kattalik ikkinchisiga bog'liq bo'lgan hayotiy vaziyat",
        keyPoints: [
          's = 12t: har bir t ga bitta s',
          'Jadval, formula va grafik — bitta bog‘lanish',
        ],
        exampleIdeas: ['t = 1, 2, 3 → s = 12, 24, 36'],
      },
      {
        id: 'function',
        kind: 'define',
        title: 'Funksiya tushunchasi',
        goal: 'Funksiya, argument, f(x) yozuvi, aniqlanish va qiymatlar sohasi',
        keyPoints: [
          'Har bir x ga yagona y mos qo‘yiladi',
          'x — argument, y = f(x) — funksiya qiymati',
          'Aniqlanish sohasi va qiymatlar sohasi',
          'Formula, jadval, grafik bilan beriladi',
        ],
        exampleIdeas: ['f(x) = 3x − 4: f(2) = 2, f(−1) = −7', 'f(x) = 11 → x = 5'],
      },
      {
        id: 'graph',
        kind: 'define',
        title: 'Funksiya grafigi',
        goal: "Grafikni (x; f(x)) nuqtalar to'plami sifatida tushunish",
        keyPoints: [
          'Grafik — barcha (x; f(x)) nuqtalar',
          '(a; b) grafikda ⇔ f(a) = b',
          'Jadval tuzib nuqtalarni belgilaymiz',
        ],
        exampleIdeas: ['y = 3x − 4: (0;−4), (1;−1), (2;2)', '(3;5) yotadi, (1;1) yotmaydi'],
      },
      {
        id: 'direct',
        kind: 'discover',
        title: "y = kx: to'g'ri proporsionallik",
        goal: "Bir nechta y = kx grafigini chizib, k ning rolini o'quvchi o'zi payqashi",
        keyPoints: [
          'Grafik — koordinatalar boshidan o‘tuvchi to‘g‘ri chiziq',
          "k > 0: I va III choraklar, o'suvchi",
          'k < 0: II va IV choraklar, kamayuvchi',
          '|k| katta — chiziq tik',
        ],
        exampleIdeas: ['y = x, y = 2x, y = 0,5x', 'y = −x, y = −3x'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'k ni topish va grafikni chizish',
        goal: "Nuqta bo'yicha k = b/a, grafik uchun bitta nuqta yetarli",
        keyPoints: ['k = y/x', 'Grafik: (0;0) va yana bitta nuqta', 'y₁/x₁ = y₂/x₂ = k'],
        exampleIdeas: ['(4;−10) → k = −2,5, x = 6 da y = −15'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: qiymat → argument → chiziqli funksiyani tiklash → k → yuza',
        keyPoints: [
          'f(−2) ni hisoblash',
          'f(x) = 1 dan x ni topish',
          'f(1) = 2, f(3) = 8 → formulani tiklash',
          'y = kx grafigi (−2;6) dan o‘tadi',
          'y = 2x, Ox va x = 3 bilan chegaralangan uchburchak yuzi',
        ],
        exampleIdeas: [
          'x² − 3x, x = −2 → 10',
          '−2x + 7 = 1 → 3',
          'f(x) = 3x − 1',
          'k = −3',
          'S = 9',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          'Manfiy sonni qavssiz qo‘yish',
          'k ni x/y deb hisoblash',
          'y = kx + b (b ≠ 0) ni ham to‘g‘ri proporsionallik deyish',
          'f(a) va f(x) = a ni adashtirish',
        ],
        exampleIdeas: [
          '(−2)² = 4, −2² = −4',
          '(4;−10): k = −2,5, −0,4 emas',
          'y = 2x + 1 (0;0) dan o‘tmaydi',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy fikrlarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Funksiya har bir x ga yagona y = f(x) ni mos qo'yadi; uning grafigi barcha (x; f(x)) nuqtalardan iborat va (a; b) grafikda yotadi faqat f(a) = b bo'lganda.",
          "y = kx (k ≠ 0) to'g'ri proporsionallik: grafigi koordinatalar boshidan o'tuvchi to'g'ri chiziq, k > 0 da I va III, k < 0 da II va IV choraklarda yotadi.",
          "Grafik (a; b) nuqtadan o'tsa, k = b/a; |k| qancha katta bo'lsa, chiziq shuncha tik.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Koordinata tekisligida har bir nuqta $(x;y)$ juftlik bilan beriladi: avval abssissa $x$, keyin ordinata $y$. Masalan, $(2;3)$ nuqtaga borish uchun $2$ birlik o'ngga va $3$ birlik yuqoriga yuramiz.

Ikki kattalik \textbf{to'g'ri proporsional}, agar biri necha marta ortsa, ikkinchisi ham shuncha marta ortsa; bunda $\frac{y}{x} = k$ o'zgarmas, ya'ni $y = kx$.
\begin{example}
$5$ ta daftar $15\,000$ so'm. $8$ ta daftar qancha turadi?
\end{example}
\begin{solution}
Bitta daftar $15\,000 : 5 = 3000$ so'm, $8$ tasi $3000\cdot 8 = 24\,000$ so'm. Bu yerda narx $= 3000\cdot n$.
\end{solution}`,
      steps: [
        {
          say: r`Salom! Bugun matematikaning eng muhim tushunchalaridan biri — funksiya bilan tanishamiz. Avval koordinata tekisligini eslaylik. $(2;3)$ nuqta: ikki birlik o'ngga, uch birlik yuqoriga. $(-3;1)$ esa uch birlik chapga, bir birlik yuqoriga.`,
          board: [
            { type: 'write', text: 'Koordinata tekisligi', color: BLUE },
            { type: 'axes' },
            { type: 'point', at: [2, 3], label: 'A(2;3)' },
            { type: 'point', at: [-3, 1], label: 'B(−3;1)' },
          ],
        },
        {
          say: r`To'g'ri proporsionallikni ham eslaymiz: beshta daftar o'n besh ming so'm. Bitta daftar uch ming, demak narx daftarlar sonining uch ming barobari. Sakkizta daftar qancha turadi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5$ ta — $15\,000$ so'm`, color: BLUE },
            { type: 'write', text: r`$1$ ta — $3000$ so'm` },
            { type: 'write', text: r`$8$ ta — $\ ?$`, color: RED },
          ],
          check: {
            question: r`$5$ ta daftar $15\,000$ so'm bo'lsa, $8$ ta daftar necha so'm?`,
            choices: [r`$24\,000$`, r`$18\,000$`, r`$40\,000$`, r`$21\,000$`],
            answerIndex: 0,
            explanation: r`Bitta daftar $3000$ so'm, $3000\cdot 8 = 24\,000$ so'm.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Velosipedchi soatiga $12$ km tezlik bilan harakatlanmoqda. $t$ soatda u $s = 12t$ km yo'l bosadi.
\end{example}
\begin{center}
\begin{tabular}{c|cccc}
$t$ (soat) & $1$ & $2$ & $3$ & $4$ \\ \hline
$s$ (km) & $12$ & $24$ & $36$ & $48$
\end{tabular}
\end{center}
Har bir vaqt qiymatiga yo'lning \emph{bitta} qiymati mos keladi: vaqtni bilsak, yo'lni aniq hisoblaymiz. Bu bog'lanish formula, jadval va grafik bilan berilishi mumkin. Bunday bog'lanishlar \textbf{funksiya} deyiladi.`,
      steps: [
        {
          say: r`Velosipedchi soatiga o'n ikki kilometr yuradi. Bir soatda — o'n ikki, ikki soatda — yigirma to'rt, uch soatda — o'ttiz olti kilometr. Qarang: vaqtni bilsak, yo'lni aniq aytamiz. Har bir vaqtga bitta yo'l mos keladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Velosipedchi: $s = 12t$`, color: BLUE },
            { type: 'write', text: r`$t$: $\ 1,\ 2,\ 3,\ 4$` },
            { type: 'write', text: r`$s$: $\ 12,\ 24,\ 36,\ 48$` },
          ],
        },
        {
          say: r`Bitta bog'lanishni uch xil yozdik: formula, jadval va so'z bilan. Yana grafik bilan ham chizish mumkin. Matematikada bunday "bir kattalik ikkinchisini aniq belgilaydi" degan bog'lanish funksiya deyiladi. Bugun aynan shuni o'rganamiz.`,
          board: [
            { type: 'write', text: 'Formula · jadval · grafik', color: GREEN },
            { type: 'write', text: 'Har bir $t$ ga — bitta $s$', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. function */
    {
      materialLatex: r`\begin{definition}
Agar $x$ o'zgaruvchining har bir qiymatiga biror qoida bo'yicha $y$ ning \textbf{yagona} qiymati mos qo'yilgan bo'lsa, $y$ ni $x$ ning \textbf{funksiyasi} deyiladi va $y = f(x)$ deb yoziladi. $x$ — \textbf{argument}, $f(x)$ — funksiyaning $x$ dagi qiymati.
\end{definition}
$x$ qabul qila oladigan barcha qiymatlar \textbf{aniqlanish sohasi}, $y$ qabul qiladigan qiymatlar \textbf{qiymatlar sohasi} deyiladi. Funksiya formula, jadval yoki grafik bilan beriladi.
\begin{example}
$f(x) = 3x - 4$. $f(2)$ va $f(-1)$ ni toping; $f(x) = 11$ bo'ladigan $x$ ni toping.
\end{example}
\begin{solution}
$f(2) = 3\cdot 2 - 4 = 2$, $\ f(-1) = 3\cdot(-1) - 4 = -7$. $\ 3x - 4 = 11$, $3x = 15$, $x = 5$.
\end{solution}
\begin{remark}
$f(a)$ ni hisoblashda $x$ \emph{berilgan}, $f(x) = a$ tenglamada esa $x$ \emph{izlanadi}.
\end{remark}`,
      steps: [
        {
          say: r`Ta'rif: agar har bir x ga qandaydir qoida bo'yicha yagona y mos qo'yilsa, y ni x ning funksiyasi deymiz. Yozuvi: $y = f(x)$, "ef iks" deb o'qiladi. x — argument, uni o'zimiz tanlaymiz; y esa unga bog'liq.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Funksiya', color: BLUE },
            { type: 'formula', latex: r`x \;\longmapsto\; y = f(x)` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Har bir $x$ ga — yagona $y$' },
          ],
        },
        {
          say: r`Misol: $f(x) = 3x - 4$. $f(2)$ — bu x o'rniga ikkini qo'yish: olti ayiruv to'rt, ikki. Teskari savol ham bor: qaysi x da funksiya o'n birga teng? Endi tenglama yechamiz: $3x - 4 = 11$, x besh.`,
          board: [
            { type: 'write', text: r`$f(x) = 3x - 4$`, color: BLUE },
            { type: 'write', text: r`$f(2) = 3\cdot 2 - 4 = 2$` },
            { type: 'write', text: r`$f(x) = 11$: $3x = 15$, $x = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz hisoblang. Manfiy sonni qo'yayotganda uni qavsga oling — bu juda muhim odat.`,
          board: [{ type: 'write', text: r`$f(-1) = 3\cdot(-1) - 4 = \ ?$`, color: RED }],
          check: {
            question: r`$f(x) = 3x - 4$ bo'lsa, $f(-1)$ nechaga teng?`,
            choices: [r`$-7$`, r`$-1$`, r`$7$`, r`$1$`],
            answerIndex: 0,
            explanation: r`$3\cdot(-1) - 4 = -3 - 4 = -7$.`,
          },
        },
      ],
    },
    /* 4. graph */
    {
      materialLatex: r`\begin{definition}
$y = f(x)$ funksiyaning \textbf{grafigi} deb koordinata tekisligidagi barcha $(x; f(x))$ nuqtalar to'plamiga aytiladi.
\end{definition}
Demak, $(a; b)$ nuqta grafikda yotadi $\iff$ $f(a) = b$.
\begin{example}
$y = 3x - 4$ grafigini jadval yordamida chizing.
\end{example}
\begin{solution}
\begin{center}
\begin{tabular}{c|cccc}
$x$ & $0$ & $1$ & $2$ & $3$ \\ \hline
$y$ & $-4$ & $-1$ & $2$ & $5$
\end{tabular}
\end{center}
Nuqtalarni belgilaymiz — ular bitta to'g'ri chiziqda yotadi. $(3;5)$ grafikda yotadi, chunki $3\cdot 3 - 4 = 5$; $(1;1)$ esa yotmaydi: $f(1) = -1 \ne 1$.
\end{solution}`,
      steps: [
        {
          say: r`Funksiyani ko'z bilan ko'rish mumkin — grafik orqali. Jadval tuzamiz: x nol bo'lsa y minus to'rt, bir bo'lsa minus bir, ikki bo'lsa ikki. Har bir juftlik — koordinata tekisligida bitta nuqta.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = 3x - 4$: $(0;-4)$, $(1;-1)$, $(2;2)$`, color: BLUE },
            { type: 'axes' },
            { type: 'point', at: [0, -4], label: '(0;−4)' },
            { type: 'point', at: [1, -1], label: '(1;−1)' },
            { type: 'point', at: [2, 2], label: '(2;2)' },
          ],
        },
        {
          say: r`Agar barcha x lar uchun nuqtalarni belgilasak, ular bir chiziqqa tizilib, grafik hosil bo'ladi. Grafik — barcha $(x; f(x))$ nuqtalar. Shuning uchun nuqta grafikda yotadimi, degan savolga javob oddiy: koordinatalarni formulaga qo'yib tekshiramiz.`,
          board: [
            { type: 'plot', expr: '3*x - 4', color: BLUE },
            { type: 'write', text: r`$(a;b)$ grafikda $\iff f(a) = b$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qani, tekshiring: qaysi nuqta $y = 3x - 4$ grafigida yotadi? Har birining x ini formulaga qo'yib, chiqqan sonni y bilan solishtiring.`,
          board: [],
          check: {
            question: r`Qaysi nuqta $y = 3x - 4$ grafigida yotadi?`,
            choices: [r`$(3;5)$`, r`$(1;1)$`, r`$(5;3)$`, r`$(0;4)$`],
            answerIndex: 0,
            explanation: r`$f(3) = 9 - 4 = 5$ — mos keladi. $f(1) = -1 \ne 1$, $f(5) = 11 \ne 3$, $f(0) = -4 \ne 4$.`,
          },
        },
      ],
    },
    /* 5. y = kx */
    {
      materialLatex: r`\begin{definition}
$y = kx$ ($k \ne 0$) ko'rinishidagi funksiya \textbf{to'g'ri proporsionallik} deyiladi, $k$ — \textbf{proporsionallik koeffitsiyenti}.
\end{definition}
\begin{theorem}[xossalari]
\begin{enumerate}
\item $y = kx$ ning grafigi koordinatalar boshidan o'tuvchi to'g'ri chiziq.
\item $k > 0$ da grafik I va III choraklarda yotadi, funksiya o'suvchi.
\item $k < 0$ da grafik II va IV choraklarda yotadi, funksiya kamayuvchi.
\item $|k|$ qancha katta bo'lsa, to'g'ri chiziq shuncha tik.
\end{enumerate}
\end{theorem}
Masalan, $y = x$, $y = 2x$, $y = 0{,}5x$ o'suvchi ($2x$ eng tik), $y = -x$, $y = -3x$ kamayuvchi.`,
      steps: [
        {
          say: r`Velosipedchi formulasi $s = 12t$ edi. Bunday funksiyalar $y = kx$ ko'rinishida yoziladi va to'g'ri proporsionallik deyiladi. Bir nechtasini chizamiz: $y = x$, $y = 2x$ va $y = 0{,}5x$. Ular qaysi nuqtadan o'tyapti, qarang!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = kx$: $\ k = 1,\ 2,\ 0{,}5$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: 'x', color: BLUE },
            { type: 'plot', expr: '2*x', color: GREEN },
            { type: 'plot', expr: '0.5*x', color: RED },
          ],
        },
        {
          say: r`Hammasi koordinatalar boshidan o'tdi — chunki x nol bo'lsa, y ham nol. Uchalasi ham chapdan o'ngga ko'tariladi: k musbat, funksiya o'suvchi, grafik birinchi va uchinchi choraklarda. k ikki bo'lganda chiziq eng tik.`,
          board: [
            { type: 'write', text: r`$x = 0 \Rightarrow y = 0$: $(0;0)$ orqali` },
            { type: 'write', text: r`$k > 0$: I va III chorak, o'suvchi`, color: GREEN },
          ],
        },
        {
          say: r`Endi k manfiy: $y = -x$ va $y = -3x$. Grafiklar pastga tushadi — funksiya kamayuvchi, ikkinchi va to'rtinchi choraklarda. Va yana: k ning moduli katta bo'lsa — chiziq tikroq.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$k = -1,\ -3$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: '-x', color: BLUE },
            { type: 'plot', expr: '-3*x', color: RED },
            { type: 'write', text: r`$k < 0$: II va IV chorak, kamayuvchi`, color: RED },
          ],
          check: {
            question: r`$y = -4x$ funksiyaning grafigi qaysi choraklarda yotadi?`,
            choices: ['II va IV', 'I va III', 'I va II', 'III va IV'],
            answerIndex: 0,
            explanation: r`$k = -4 < 0$: musbat $x$ da $y$ manfiy (IV chorak), manfiy $x$ da $y$ musbat (II chorak).`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item $y = kx$ grafigini chizish uchun koordinatalar boshi va \textbf{yana bitta} nuqta yetarli (masalan, $x = 1$ da $y = k$).
\item Grafik $(a; b)$ nuqtadan ($a \ne 0$) o'tsa, $b = ka$, ya'ni $k = \frac{b}{a}$.
\item To'g'ri proporsionallikda $\frac{y_1}{x_1} = \frac{y_2}{x_2} = k$: $x$ necha marta ortsa, $y$ ham shuncha marta ortadi.
\end{enumerate}
\end{rule}
\begin{example}
$y = kx$ grafigi $(4; -10)$ nuqtadan o'tadi. $k$ ni va $x = 6$ dagi $y$ ni toping.
\end{example}
\begin{solution}
$k = \frac{-10}{4} = -2{,}5$; $\ y = -2{,}5\cdot 6 = -15$.
\end{solution}`,
      steps: [
        {
          say: r`To'g'ri chiziqni ikki nuqta aniqlaydi. y = kx ning bitta nuqtasini bilamiz — koordinatalar boshi. Demak, faqat bitta qo'shimcha nuqta kerak. Va aksincha: grafik o'tadigan nuqtani bilsak, k ni topamiz — y ni x ga bo'lamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(a;b)$ grafikda: $b = ka$`, color: BLUE },
            { type: 'formula', latex: r`k = \frac{b}{a}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: grafik $(4; -10)$ dan o'tadi. k — minus o'nni to'rtga bo'lamiz: minus ikki butun o'ndan besh. Endi formulaga egamiz: $y = -2{,}5x$, va x olti bo'lganda y minus o'n besh.`,
          board: [
            { type: 'write', text: r`$(4;-10)$: $k = \frac{-10}{4} = -2{,}5$` },
            { type: 'write', text: r`$y = -2{,}5x$, $x = 6$: $y = -15$`, color: GREEN },
          ],
          check: {
            question: r`$y = kx$ grafigi $(2; 7)$ nuqtadan o'tadi. $k$ nechaga teng?`,
            choices: [r`$3{,}5$`, r`$\frac{2}{7}$`, r`$5$`, r`$14$`],
            answerIndex: 0,
            explanation: r`$k = \frac{y}{x} = \frac{7}{2} = 3{,}5$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$f(x) = x^2 - 3x$. $f(-2)$ ni toping.
\end{example}
\begin{solution}
$f(-2) = (-2)^2 - 3\cdot(-2) = 4 + 6 = 10$.
\end{solution}
\begin{example}
$f(x) = -2x + 7$. Qaysi $x$ da $f(x) = 1$?
\end{example}
\begin{solution}
$-2x + 7 = 1$, $-2x = -6$, $x = 3$.
\end{solution}
\begin{example}
$f$ — chiziqli funksiya ($f(x) = kx + b$), $f(1) = 2$, $f(3) = 8$. Formulani toping.
\end{example}
\begin{solution}
$x$ $2$ ga ortganda $y$ $6$ ga ortdi: $k = \frac{8 - 2}{3 - 1} = 3$. $f(1) = 3 + b = 2$, $b = -1$. $f(x) = 3x - 1$.
\end{solution}
\begin{example}
$y = kx$ grafigi $(-2; 6)$ nuqtadan o'tadi. $k$ ni toping. $(5; -15)$ nuqta shu grafikda yotadimi?
\end{example}
\begin{solution}
$k = \frac{6}{-2} = -3$. $-3\cdot 5 = -15$ — ha, yotadi.
\end{solution}
\begin{example}[imtihon darajasi]
$y = 2x$ to'g'ri chiziq, $Ox$ o'qi va $x = 3$ to'g'ri chiziq bilan chegaralangan uchburchak yuzini toping.
\end{example}
\begin{solution}
Uchlari: $(0;0)$, $(3;0)$, $(3;6)$. To'g'ri burchakli uchburchak katetlari $3$ va $6$: $S = \frac{3\cdot 6}{2} = 9$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: $f(x) = x^2 - 3x$, $f(-2)$ ni topamiz. Minus ikkini qavs bilan qo'yamiz: minus ikkining kvadrati to'rt, minus uch karra minus ikki — plyus olti. Jami o'n.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $f(x) = x^2 - 3x$, $f(-2) = ?$`, color: BLUE },
            { type: 'write', text: r`$(-2)^2 - 3\cdot(-2) = 4 + 6 = 10$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi teskari savol: $f(x) = -2x + 7$ funksiya qaysi x da birga teng? Endi x berilmagan — uni izlaymiz. Tenglama tuzib yeching.`,
          board: [
            { type: 'write', text: r`2) $-2x + 7 = 1$`, color: BLUE },
            { type: 'write', text: r`$-2x = -6$` },
          ],
          check: {
            question: r`$f(x) = -2x + 7$ bo'lsa, qaysi $x$ da $f(x) = 1$?`,
            choices: [r`$3$`, r`$5$`, r`$-3$`, r`$4$`],
            answerIndex: 0,
            explanation: r`$-2x + 7 = 1 \Rightarrow -2x = -6 \Rightarrow x = 3$. Tekshirish: $-6 + 7 = 1$.`,
          },
        },
        {
          say: r`Uchinchisi: chiziqli funksiyada $f(1) = 2$, $f(3) = 8$. x ikki birlikka ortganda y olti birlikka ortdi, demak har bir birlikka uchtadan: k uch. Keyin $f(1) = 3 + b = 2$ dan b minus bir chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $f(1) = 2$, $f(3) = 8$`, color: BLUE },
            { type: 'write', text: r`$k = \frac{8 - 2}{3 - 1} = 3$` },
            { type: 'write', text: r`$3 + b = 2$, $b = -1$` },
            { type: 'write', text: r`$f(x) = 3x - 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi: y = kx grafigi $(-2; 6)$ dan o'tadi. k olti bo'linib minus ikki, ya'ni minus uch. $(5; -15)$ ni tekshiramiz: minus uch karra besh — minus o'n besh. Ha, yotadi!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $k = \frac{6}{-2} = -3$; $\ -3\cdot 5 = -15$ ✓`,
              color: BLUE,
            },
            { type: 'axes' },
            { type: 'plot', expr: '-3*x', color: RED },
            { type: 'point', at: [-2, 6], label: '(−2;6)' },
          ],
        },
        {
          say: r`Va imtihon masalasi: $y = 2x$, x o'qi va $x = 3$ chizig'i uchburchak hosil qiladi. Uchlari: koordinatalar boshi, $(3;0)$ va $(3;6)$. Bu to'g'ri burchakli uchburchak — katetlari uch va olti. Yuzini hisoblang!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $y = 2x$, $Ox$, $x = 3$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: '2*x', color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, 0],
                [3, 0],
                [3, 6],
              ],
              labels: ['O', 'A', 'B'],
            },
          ],
          check: {
            question: r`$y = 2x$, $Ox$ o'qi va $x = 3$ bilan chegaralangan uchburchak yuzi?`,
            choices: [r`$9$`, r`$18$`, r`$6$`, r`$12$`],
            answerIndex: 0,
            explanation: r`Katetlar $OA = 3$, $AB = 2\cdot 3 = 6$: $S = \frac{3\cdot 6}{2} = 9$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Manfiy sonni qavssiz qo'yish: $f(x) = x^2$ da $f(-3) = -3^2 = -9$ \emph{noto'g'ri}. To'g'risi: $f(-3) = (-3)^2 = 9$.
\end{remark}
\begin{remark}[2-xato]
$k$ ni $\frac{x}{y}$ deb hisoblash: $(4;-10)$ uchun $k = -0{,}4$ \emph{noto'g'ri}. $k = \frac{y}{x} = -2{,}5$; tekshirish: $-2{,}5\cdot 4 = -10$.
\end{remark}
\begin{remark}[3-xato]
$y = 2x + 1$ ni to'g'ri proporsionallik deyish. Uning grafigi $(0;1)$ dan o'tadi, koordinatalar boshidan emas; $y$ ning $x$ ga nisbati o'zgarmas emas. To'g'ri proporsionallik faqat $y = kx$.
\end{remark}
\begin{remark}[4-xato]
$f(5)$ va $f(x) = 5$ ni adashtirish: birinchisida $x = 5$ berilgan, ikkinchisida $x$ izlanadi.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: manfiy sonni qavssiz qo'yish. $f(x) = x^2$ da $f(-3)$ ni minus uch kvadrat deb yozib, minus to'qqiz chiqarishadi. Yo'q! Butun minus uch kvadratga ko'tariladi: to'qqiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$f(-3) = -3^2 = -9$ ✗`, color: RED },
            { type: 'write', text: r`$f(-3) = (-3)^2 = 9$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: k ni x ni y ga bo'lib topish. To'g'risi — y ni x ga bo'lamiz, chunki $y = kx$. Shubha bo'lsa, tekshiring: k ni x ga ko'paytirsangiz, y chiqishi kerak.`,
          board: [
            { type: 'write', text: r`$(4;-10)$: $k = \frac{4}{-10}$ ✗`, color: RED },
            { type: 'write', text: r`$k = \frac{-10}{4} = -2{,}5$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: har qanday to'g'ri chiziqni to'g'ri proporsionallik deb o'ylash. $y = 2x + 1$ ning grafigi koordinatalar boshidan o'tmaydi — bu proporsionallik emas. Qani, to'g'ri proporsionallikni toping.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2*x', color: GREEN },
            { type: 'plot', expr: '2*x + 1', color: RED },
            { type: 'write', text: r`$y = 2x + 1$: $(0;1)$ — proporsionallik emas`, color: RED },
          ],
          check: {
            question: "Qaysi funksiya to'g'ri proporsionallik?",
            choices: [r`$y = -\frac{x}{3}$`, r`$y = 3x - 2$`, r`$y = x^2$`, r`$y = \frac{3}{x}$`],
            answerIndex: 0,
            explanation: r`$y = -\frac{x}{3} = -\frac{1}{3}x$ — bu $y = kx$, $k = -\frac{1}{3}$. Qolganlari $y = kx$ ko'rinishida emas.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Funksiya: har bir $x$ ga yagona $y = f(x)$; grafigi — barcha $(x; f(x))$ nuqtalar.
\item $(a; b)$ grafikda $\iff$ $f(a) = b$. $f(a)$ — qiymat, $f(x) = a$ — tenglama.
\item $y = kx$: grafigi $(0;0)$ dan o'tuvchi to'g'ri chiziq; $k > 0$ — o'suvchi (I, III), $k < 0$ — kamayuvchi (II, IV); $k = \frac{b}{a}$.
\end{itemize}
\textbf{Keyingi mavzular:} chiziqli funksiya $y = kx + b$, tenglamalar sistemasini grafik usulda yechish, keyinroq $y = x^2$ va $y = \frac{k}{x}$ funksiyalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Funksiya har bir x ga yagona y ni mos qo'yadi, grafigi esa barcha $(x; f(x))$ nuqtalardan iborat. Nuqta grafikda yotadimi — koordinatalarini formulaga qo'yib tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$y = f(x)$: har bir $x$ ga yagona $y$` },
            { type: 'write', text: r`$(a;b)$ grafikda $\iff f(a) = b$` },
          ],
        },
        {
          say: r`$y = kx$ — to'g'ri proporsionallik: grafigi koordinatalar boshidan o'tadi, k musbat bo'lsa o'sadi, manfiy bo'lsa kamayadi, k esa y ni x ga bo'lib topiladi. Keyingi darsda $y = kx + b$ ni o'rganamiz. Uy vazifasida omad!`,
          board: [
            { type: 'formula', latex: r`y = kx, \qquad k = \frac{y}{x}` },
            { type: 'write', text: r`$k > 0$: I, III · $k < 0$: II, IV`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
