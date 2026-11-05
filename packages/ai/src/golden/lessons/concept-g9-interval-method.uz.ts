import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 9-sinf. Tushuncha darsi: tengsizliklarni intervallar usulida yechish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s1',
  conceptId: 'g9-interval-method',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Intervallar usuli',
    objectives: [
      "Ko'paytma va bo'linmaning ishorasi ko'paytuvchilar ishorasiga qanday bog'liqligini tushuntira oladi",
      'Intervallar usuli nega ishlashini asoslay oladi',
      "Ko'phad va kasr ko'rinishidagi tengsizliklarni intervallar usulida yecha oladi",
      "Juft karrali ildiz va maxraj nollarini to'g'ri hisobga oladi",
      'Javobni intervallar birlashmasi ko‘rinishida to‘g‘ri yoza oladi',
    ],
    prerequisites: [
      'Chiziqli tengsizlik, sonli oraliqlar',
      'Kvadrat uchhadni ko‘paytuvchilarga ajratish',
      'Ko‘paytma ishorasi qoidasi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: ko‘paytma ishorasi',
        goal: 'Ko‘paytma ishorasi va x − a ikkihad ishorasini yangilash',
        keyPoints: ['Manfiy ko‘paytuvchilar soni toq — ko‘paytma manfiy', 'x − a > 0 ⇔ x > a'],
        exampleIdeas: ['(x − 5)(x + 2) ning x = 0 dagi ishorasi'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Hollarni ko‘rib chiqish juda uzun',
        goal: 'Uch ko‘paytuvchili tengsizlikda hollar soni 8 ta ekanini ko‘rsatish',
        keyPoints: ['(x − 1)(x + 3)(x − 4) > 0', '2³ = 8 ta hol'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Nuqtalar orasida ishora o‘zgarmaydi',
        goal: 'Har bir oraliqdan bitta son olib, ishoralar almashinishini payqash',
        keyPoints: ['(x + 2)(x − 1)(x − 3)', 'x = −3, 0, 2, 4: − + − +'],
        exampleIdeas: ['(x + 1)(x − 2), (−1; 2) da'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Usul nega ishlaydi',
        goal: 'Ishora faqat nollarda o‘zgarishini asoslash; juft karrali ildiz va kasrlar',
        keyPoints: [
          'x − a ishorasini faqat a da o‘zgartiradi',
          'Eng o‘ngdagi oraliqda «+»',
          'Juft karrali ildizda ishora saqlanadi',
          'Maxraj nollari — teshik nuqtalar',
        ],
        exampleIdeas: ['(x − 2)²(x + 1)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Algoritm',
        goal: 'Intervallar usulining 5 qadami',
        keyPoints: [
          'Hammasini chapga, o‘ngda 0',
          'Ko‘paytuvchilarga ajratish, x oldida musbat koeffitsiyent',
          'Nollarni o‘qda belgilash (to‘la/teshik)',
          'O‘ngdan «+», almashtirib',
          'Javob',
        ],
        exampleIdeas: ['(x − 1)(x + 3)(x − 4) > 0'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Ko‘paytma → kvadrat uchhad → manfiy koeffitsiyent → kasr → juft karra + maxraj',
        keyPoints: [
          '(x − 1)(x + 3)(x − 4) > 0',
          'x² − x − 6 ≤ 0',
          '(2 − x)(x + 5) ≥ 0',
          '(x + 1)/(x − 2) ≥ 0',
          '(x − 3)²(x + 1)/(x − 5) ≥ 0',
        ],
        exampleIdeas: [
          '(−3; 1) ∪ (4; +∞)',
          '[−2; 3]',
          '[−5; 2]',
          '(−∞; −1] ∪ (2; +∞)',
          '(−∞; −1] ∪ {3} ∪ (5; +∞)',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Manfiy koeffitsiyent, maxraj noli va maxrajga ko‘paytirish xatolari',
        keyPoints: [
          '(2 − x) ni almashtirmasdan o‘ngdan «+» qo‘yish',
          'Maxraj nolini javobga qo‘shish',
          'Tengsizlikni noma’lum ishorali maxrajga ko‘paytirish',
        ],
        exampleIdeas: ['(3 − x)/(x + 1) > 0 → (−1; 3)'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Usulni jamlash',
        keyPoints: [
          'Ishora faqat nollarda o‘zgarishi mumkin.',
          'Ko‘paytuvchilarga ajrating, o‘ngdan «+», almashtiring.',
          'Juft karrali ildiz — ishora saqlanadi; maxraj noli — doim teshik.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Ko'paytma ishorasi: manfiy ko'paytuvchilar soni \emph{juft} bo'lsa, ko'paytma musbat; \emph{toq} bo'lsa — manfiy. Bo'linma uchun ham xuddi shunday.

$x - a$ ikkihad $x > a$ da musbat, $x < a$ da manfiy, $x = a$ da nolga teng. Demak u ishorasini faqat bitta nuqtada — $x = a$ da o'zgartiradi.
\begin{example}
$x = 0$ da $(x - 5)(x + 2) = (-5) \cdot 2 = -10 < 0$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun tengsizliklarni yechishning eng kuchli usullaridan biri — intervallar usulini o'rganamiz. Avval ko'paytma ishorasini eslaylik: manfiy ko'paytuvchilar soni juft bo'lsa, ko'paytma musbat, toq bo'lsa — manfiy.`,
          board: [
            { type: 'write', text: "Ko'paytma ishorasi", color: BLUE },
            { type: 'write', text: r`$(-) \cdot (-) = (+)$, $\ (-) \cdot (+) = (-)$` },
            { type: 'write', text: r`$(-)(-)(-) = (-)$ — toq son manfiy`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi iks ayiruv a ikkihadini olaylik. Iks a dan katta bo'lsa — musbat, kichik bo'lsa — manfiy, a da esa nol. Demak bu ikkihad ishorasini faqat bitta nuqtada — a da almashtiradi. Bu faktni yodda tuting, butun usul shunga qurilgan.`,
          board: [
            { type: 'write', text: r`$x - a > 0 \iff x > a$` },
            { type: 'write', text: r`$x - a < 0 \iff x < a$` },
            { type: 'write', text: r`Ishora faqat $x = a$ da o'zgaradi`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks ayiruv besh karra iks qo'shuv ikki ifodasining iks nolga teng bo'lgandagi ishorasi qanday?`,
          board: [{ type: 'write', text: r`$(x - 5)(x + 2)$, $\ x = 0$`, color: RED }],
          check: {
            question: r`$x = 0$ da $(x - 5)(x + 2)$ ning ishorasi:`,
            choices: ['musbat', 'manfiy', 'nol', 'aniqlab bo‘lmaydi'],
            answerIndex: 1,
            explanation: r`$(0 - 5)(0 + 2) = -10 < 0$: bitta manfiy ko'paytuvchi.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
$(x - 1)(x + 3)(x - 4) > 0$ tengsizlikni yeching.
\end{example}
Hollar usulida ko'paytma musbat bo'lishi uchun manfiy ko'paytuvchilar soni juft bo'lishi kerak: hammasi musbat yoki istalgan ikkitasi manfiy — $4$ ta sistema, har birida $3$ ta tengsizlik. Ko'paytuvchilar soni ortishi bilan hollar soni tez o'sadi: $3$ ta ko'paytuvchida ishoralarning $2^3 = 8$ ta kombinatsiyasi bor. Bizga tezroq usul kerak.`,
      steps: [
        {
          say: r`Endi masala. Iks ayiruv bir, iks qo'shuv uch va iks ayiruv to'rtning ko'paytmasi noldan katta. Hollarni ko'rib chiqsak: hammasi musbat yoki istalgan ikkitasi manfiy — to'rtta sistema, har birida uchta tengsizlik. Bu juda uzun va adashish oson.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(x - 1)(x + 3)(x - 4) > 0$`, color: BLUE },
            { type: 'write', text: r`$(+)(+)(+)$, $\ (+)(-)(-)$, $\ (-)(+)(-)$, $\ (-)(-)(+)$` },
            { type: 'write', text: r`$4$ ta sistema $\times$ $3$ ta tengsizlik ?!`, color: RED },
          ],
        },
        {
          say: r`To'rtta ko'paytuvchi bo'lsa, ishoralar kombinatsiyasi o'n olti bo'ladi. Bizga tezroq va ishonchliroq usul kerak. Kalit fikr shu: ko'paytuvchilarning har biri ishorasini faqat bitta nuqtada o'zgartiradi. Keling, bundan foydalanamiz.`,
          board: [
            { type: 'write', text: r`$3$ ko'paytuvchi: $2^3 = 8$ kombinatsiya` },
            { type: 'write', text: 'Tezroq usul kerak!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$f(x) = (x + 2)(x - 1)(x - 3)$ ning nollari $-2$, $1$, $3$ son o'qini to'rtta oraliqqa bo'ladi. Har bir oraliqdan bitta son olib, ishorani aniqlaymiz:
\begin{center}
\begin{tabular}{ccc}
oraliq & sinov soni & $f$ \\
$(-\infty;\ -2)$ & $-3$ & $(-1)(-4)(-6) = -24$ \\
$(-2;\ 1)$ & $0$ & $2 \cdot (-1)(-3) = 6$ \\
$(1;\ 3)$ & $2$ & $4 \cdot 1 \cdot (-1) = -4$ \\
$(3;\ +\infty)$ & $4$ & $6 \cdot 3 \cdot 1 = 18$
\end{tabular}
\end{center}
Ishoralar almashinib keladi: $-$, $+$, $-$, $+$. Eng o'ngdagi oraliqda «$+$».`,
      steps: [
        {
          say: r`Keling, o'zimiz tajriba qilamiz. Iks qo'shuv ikki, iks ayiruv bir va iks ayiruv uchning ko'paytmasi. Uning nollari: minus ikki, bir va uch. Ular son o'qini to'rtta oraliqqa bo'ladi. Har bir oraliqdan bitta son olib, ko'paytmani hisoblaymiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$f = (x + 2)(x - 1)(x - 3)$, nollar: $-2$, $1$, $3$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = -3$: $\ (-1)(-4)(-6) = -24$` },
            { type: 'write', text: r`$x = 0$: $\ 2 \cdot (-1)(-3) = 6$` },
            { type: 'write', text: r`$x = 2$: $\ 4 \cdot 1 \cdot (-1) = -4$` },
            { type: 'write', text: r`$x = 4$: $\ 6 \cdot 3 \cdot 1 = 18$` },
          ],
        },
        {
          say: r`Ishoralarga qarang: minus, plyus, minus, plyus — ular almashinib keladi va eng o'ngda plyus. Grafikda bu yaxshi ko'rinadi: egri chiziq har bir nolda o'qni kesib o'tadi va tomonini almashtiradi. Ikki nol orasida esa grafik o'qni kesmaydi — ishora o'zgarmaydi.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: '(x + 2)*(x - 1)*(x - 3)/2', color: BLUE },
            { type: 'point', at: [-2, 0], label: '−2' },
            { type: 'point', at: [1, 0], label: '1' },
            { type: 'point', at: [3, 0], label: '3' },
            { type: 'write', text: r`$- \quad + \quad - \quad +$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz: iks qo'shuv bir karra iks ayiruv ikki. Minus bir va ikki oralig'ida bu ifodaning ishorasi qanday? Oraliqdan qulay son tanlang — masalan, nol.`,
          board: [{ type: 'write', text: r`$(x + 1)(x - 2)$ — $(-1;\ 2)$ da?`, color: RED }],
          check: {
            question: r`$(-1; 2)$ oraliqda $(x + 1)(x - 2)$ ning ishorasi:`,
            choices: ['musbat', 'manfiy', 'oraliq ichida o‘zgaradi', 'nol'],
            answerIndex: 1,
            explanation: r`$x = 0$: $1 \cdot (-2) = -2 < 0$. Oraliq ichida nol yo'q, shuning uchun ishora butun oraliqda bir xil.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[intervallar usuli asosi]
$f(x) = (x - x_1)(x - x_2)\cdots(x - x_n)$, bu yerda $x_1 > x_2 > \dots > x_n$. U holda $f$ ishorasi har bir $(x_{k+1};\ x_k)$ oraliqda o'zgarmaydi; eng o'ngdagi $(x_1;\ +\infty)$ oraliqda $f > 0$, har bir nol orqali o'tganda esa ishora almashinadi.
\end{theorem}
\begin{proof}
Har bir ko'paytuvchi $x - x_k$ ishorasini faqat $x_k$ da o'zgartiradi. Ikki qo'shni nol orasida hech bir ko'paytuvchi ishorasini o'zgartirmaydi — ko'paytma ishorasi ham o'zgarmaydi. $x > x_1$ da barcha ko'paytuvchilar musbat — $f > 0$. $x_k$ nuqtadan o'tganda faqat bitta ko'paytuvchi ishorasini o'zgartiradi — ko'paytma ham.
\end{proof}
\begin{remark}
1) Ko'paytuvchi juft darajada bo'lsa ($(x - a)^2$, $(x - a)^4$ …), $a$ dan o'tganda ishora \emph{o'zgarmaydi}: $(x - a)^2 \ge 0$.

2) Kasr $\frac{P(x)}{Q(x)}$ ning ishorasi $P(x) \cdot Q(x)$ ning ishorasi bilan bir xil, lekin maxraj nollari aniqlanish sohasiga kirmaydi — ular doim «teshik» nuqta (javobga kirmaydi).
\end{remark}`,
      steps: [
        {
          say: r`Endi nega bunday bo'lishini asoslaymiz. Har bir ko'paytuvchi ishorasini faqat o'z nolida o'zgartiradi. Ikki qo'shni nol orasida birorta ko'paytuvchi ham ishora almashtirmaydi — demak ko'paytma ishorasi ham o'zgarmaydi. Eng o'ngdagi oraliqda hamma ko'paytuvchi musbat, shuning uchun u yerda plyus.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Nega ishlaydi?', color: BLUE },
            { type: 'write', text: r`$x - x_k$ ishorasini faqat $x_k$ da o'zgartiradi` },
            { type: 'write', text: 'Nollar orasida — ishora o‘zgarmaydi' },
            { type: 'write', text: r`$x > x_1$: hamma ko'paytuvchi $> 0$ → «$+$»`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Nol orqali o'tganda faqat bitta ko'paytuvchi ishorasini o'zgartiradi, shuning uchun ko'paytma ham ishorasini almashtiradi. Lekin ko'paytuvchi kvadratda bo'lsa-chi? Iks ayiruv ikkining kvadrati doim manfiy emas — u ishorasini o'zgartirmaydi. Demak, juft karrali ildizda ishora saqlanadi.`,
          board: [
            { type: 'write', text: r`$(x - a)^2 \ge 0$ — ishora o'zgarmaydi`, color: RED },
            { type: 'axes' },
            { type: 'plot', expr: '(x - 2)^2*(x + 1)/3', color: BLUE },
            { type: 'point', at: [-1, 0], label: '−1' },
            { type: 'point', at: [2, 0], label: '2' },
          ],
        },
        {
          say: r`Kasrlar ham xuddi shunday: bo'linmaning ishorasi ko'paytmaning ishorasi bilan bir xil. Lekin maxrajning nollari ifodani ma'nosiz qiladi — ular hech qachon javobga kirmaydi. O'qda ularni teshik nuqta qilib belgilaymiz, hatto tengsizlik noqat'iy bo'lsa ham.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\frac{P(x)}{Q(x)} \ \text{va}\ P(x) \cdot Q(x) \ \text{— ishorasi bir xil}`,
            },
            { type: 'write', text: r`$Q(x) = 0$ nuqtalar — doim teshik (○)`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Tekshiramiz. Iks ayiruv ikkining kvadrati karra iks qo'shuv bir. Qaysi nuqtadan o'tganda bu ifoda ishorasini o'zgartirmaydi?`,
          board: [{ type: 'write', text: r`$(x - 2)^2(x + 1)$`, color: RED }],
          check: {
            question: r`$(x - 2)^2(x + 1)$ qaysi nuqtadan o'tganda ishorasini o'zgartirmaydi?`,
            choices: [r`$x = -1$`, r`$x = 2$`, r`$x = -2$`, r`ikkala nolda ham o'zgartiradi`],
            answerIndex: 1,
            explanation: r`$(x - 2)^2$ — juft daraja, $x = 2$ ning ikki tomonida ham musbat. $x = -1$ da esa ishora o'zgaradi.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[intervallar usuli]
\begin{enumerate}
\item Hamma hadlarni chap tomonga o'tkazing: o'ngda $0$ qolsin.
\item Chap tomonni ko'paytuvchilarga ajrating; har bir ko'paytuvchida $x$ oldidagi koeffitsiyent musbat bo'lsin ($2 - x = -(x - 2)$, minusni chiqarib, tengsizlik belgisini almashtiring).
\item Surat va maxraj nollarini son o'qida belgilang: qat'iy tengsizlikda hammasi teshik; noqat'iyda surat nollari to'la, maxraj nollari doim teshik.
\item Eng o'ngdagi oraliqqa «$+$» qo'ying va chapga qarab almashtiring (juft karrali nolda ishora saqlanadi).
\item Kerakli ishorali oraliqlarni tanlab, javobni yozing.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Endi algoritm — besh qadam. Birinchi: hamma narsani chapga o'tkazamiz, o'ngda nol qoladi. Ikkinchi: ko'paytuvchilarga ajratamiz, har bir ko'paytuvchida iks oldida musbat son bo'lishi kerak. Uchinchi: nollarni o'qda belgilaymiz — to'la yoki teshik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) O'ngda $0$`, color: BLUE },
            { type: 'write', text: r`2) Ko'paytuvchilar, $x$ oldida «$+$»`, color: BLUE },
            { type: 'write', text: '3) Nollar: to‘la (●) yoki teshik (○)', color: BLUE },
            { type: 'write', text: r`4) O'ngdan «$+$», almashtirib`, color: BLUE },
            { type: 'write', text: '5) Javob — oraliqlar birlashmasi', color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Darsning boshidagi tengsizlikka qaytamiz. Nollar minus uch, bir va to'rt. Tengsizlik qat'iy — hamma nuqta teshik. O'ngdan plyus, keyin minus, plyus, minus. Bizga noldan katta kerak — plyusli oraliqlarni olamiz. Qaysilari?`,
          board: [
            { type: 'write', text: r`$(x - 1)(x + 3)(x - 4) > 0$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: '(x - 1)*(x + 3)*(x - 4)/6', color: BLUE },
            { type: 'point', at: [-3, 0], label: '−3' },
            { type: 'point', at: [1, 0], label: '1' },
            { type: 'point', at: [4, 0], label: '4' },
            { type: 'write', text: r`$- \quad + \quad - \quad +$`, color: RED },
          ],
          check: {
            question: r`$(x - 1)(x + 3)(x - 4) > 0$ ning yechimi:`,
            choices: [
              r`$(-3;\ 1) \cup (4;\ +\infty)$`,
              r`$(-\infty;\ -3) \cup (1;\ 4)$`,
              r`$(-3;\ 4)$`,
              r`$[-3;\ 1] \cup [4;\ +\infty)$`,
            ],
            answerIndex: 0,
            explanation: r`O'ngdan: $(4; +\infty)$ — «$+$», $(1; 4)$ — «$-$», $(-3; 1)$ — «$+$», $(-\infty; -3)$ — «$-$». Qat'iy tengsizlik — uchlari kirmaydi.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$x^2 - x - 6 \le 0$.
\end{example}
\begin{solution}
$x^2 - x - 6 = (x - 3)(x + 2)$. Nollar $-2$, $3$ (to'la). Ishoralar: $+$, $-$, $+$. Javob: $[-2;\ 3]$.
\end{solution}
\begin{example}
$(2 - x)(x + 5) \ge 0$.
\end{example}
\begin{solution}
$2 - x = -(x - 2)$: $\ -(x - 2)(x + 5) \ge 0 \iff (x - 2)(x + 5) \le 0$. Nollar $-5$, $2$. Javob: $[-5;\ 2]$.
\end{solution}
\begin{example}
$\frac{x + 1}{x - 2} \ge 0$.
\end{example}
\begin{solution}
Surat noli $-1$ (to'la), maxraj noli $2$ (teshik). Ishoralar: $+$, $-$, $+$. Javob: $(-\infty;\ -1] \cup (2;\ +\infty)$.
\end{solution}
\begin{example}[imtihon darajasi]
$\frac{(x - 3)^2(x + 1)}{x - 5} \ge 0$.
\end{example}
\begin{solution}
Nollar: $-1$ (to'la), $3$ (to'la, juft karrali), $5$ (teshik). O'ngdan: $(5; +\infty)$ — $+$; $(3; 5)$ — $-$; $3$ dan o'tganda ishora saqlanadi: $(-1; 3)$ — $-$; $(-\infty; -1)$ — $+$. $x = 3$ da ifoda $0$ ga teng — u ham yechim! Javob: $(-\infty;\ -1] \cup \{3\} \cup (5;\ +\infty)$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: iks kvadrat ayiruv iks ayiruv olti kichik yoki teng nol. Avval ko'paytuvchilarga ajratamiz: iks ayiruv uch karra iks qo'shuv ikki. Nollar minus ikki va uch, tengsizlik noqat'iy — nuqtalar to'la. Ishoralar: plyus, minus, plyus. Bizga minus kerak: minus ikkidan uchgacha, uchlari bilan.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x^2 - x - 6 \le 0$`, color: BLUE },
            { type: 'write', text: r`$(x - 3)(x + 2) \le 0$, nollar: $-2$, $3$ (●)` },
            { type: 'write', text: r`$+ \quad - \quad +$` },
            { type: 'write', text: r`$x \in [-2;\ 3]$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: ikki ayiruv iks karra iks qo'shuv besh katta yoki teng nol. Diqqat: birinchi ko'paytuvchida iks oldida minus! Uni minus iks ayiruv ikki deb yozamiz va ikkala tomonni minus birga ko'paytiramiz — belgi almashadi. Endi oddiy holat: minus beshdan ikkigacha.`,
          board: [
            { type: 'write', text: r`2) $(2 - x)(x + 5) \ge 0$`, color: BLUE },
            { type: 'write', text: r`$-(x - 2)(x + 5) \ge 0 \ | \cdot (-1)$` },
            { type: 'write', text: r`$(x - 2)(x + 5) \le 0$` },
            { type: 'write', text: r`$x \in [-5;\ 2]$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — kasr: iks qo'shuv bir bo'lingan iks ayiruv ikki katta yoki teng nol. Surat noli minus bir — to'la nuqta. Maxraj noli ikki — u doim teshik, chunki nolga bo'lib bo'lmaydi. Ishoralar: plyus, minus, plyus. Javobni o'zingiz yozing.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\frac{x + 1}{x - 2} \ge 0$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: '(x + 1)/(x - 2)', color: BLUE },
            { type: 'point', at: [-1, 0], label: '−1 (●)' },
            { type: 'point', at: [2, 0], label: '2 (○)' },
            { type: 'write', text: r`$+ \quad - \quad +$` },
          ],
          check: {
            question: r`$\frac{x + 1}{x - 2} \ge 0$ ning yechimi:`,
            choices: [
              r`$(-\infty;\ -1] \cup [2;\ +\infty)$`,
              r`$[-1;\ 2)$`,
              r`$(-\infty;\ -1] \cup (2;\ +\infty)$`,
              r`$(-\infty;\ -1) \cup (2;\ +\infty)$`,
            ],
            answerIndex: 2,
            explanation: r`Plyusli oraliqlar; $-1$ kiradi (ifoda $0$), $2$ kirmaydi (maxraj $0$).`,
          },
        },
        {
          say: r`Va imtihon darajasidagi masala. Iks ayiruv uchning kvadrati karra iks qo'shuv bir, bo'lingan iks ayiruv besh — katta yoki teng nol. Nollar: minus bir va uch to'la, besh — teshik. Uch — juft karrali, unda ishora saqlanadi. O'ngdan: plyus, keyin minus, uchdan o'tganda yana minus, minus birdan keyin plyus.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`4)\ \frac{(x - 3)^2(x + 1)}{x - 5} \ge 0` },
            { type: 'write', text: r`Nollar: $-1$ (●), $\ 3$ (●, juft), $\ 5$ (○)` },
            {
              type: 'write',
              text: r`$(-\infty; -1)$: $+$, $\ (-1; 3)$: $-$, $\ (3; 5)$: $-$, $\ (5; +\infty)$: $+$`,
            },
          ],
        },
        {
          say: r`Endi javobni yig'ing. Plyusli oraliqlarni oling va to'la nuqtalarni unutmang. Diqqat: uch nuqtada ifoda nolga teng — noqat'iy tengsizlikda u ham yechim, garchi atrofida ishora minus bo'lsa ham!`,
          board: [{ type: 'write', text: r`Javob: $\ ?$`, color: RED }],
          check: {
            question: r`$\frac{(x - 3)^2(x + 1)}{x - 5} \ge 0$ ning yechimi:`,
            choices: [
              r`$(-\infty;\ -1] \cup (5;\ +\infty)$`,
              r`$(-\infty;\ -1] \cup \{3\} \cup (5;\ +\infty)$`,
              r`$(-\infty;\ -1] \cup [3;\ 5)$`,
              r`$[-1;\ 5)$`,
            ],
            answerIndex: 1,
            explanation: r`Plyusli oraliqlar $(-\infty; -1]$ va $(5; +\infty)$, hamda $x = 3$ (ifoda $0$) — ajralgan nuqta. Uni yo'qotish — eng ko'p uchraydigan xato.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$x$ oldida manfiy koeffitsiyentli ko'paytuvchini almashtirmay, o'ngdan «$+$» qo'yish. $(2 - x)(x + 5)$ da $x > 2$ bo'lganda $2 - x < 0$ — ko'paytma manfiy! Avval $2 - x = -(x - 2)$ deb yozing.
\end{remark}
\begin{remark}[2-xato]
Noqat'iy tengsizlikda maxraj nolini to'la nuqta qilish: $\frac{x + 1}{x - 2} \ge 0$ da «$[2; +\infty)$» \emph{noto'g'ri} — $x = 2$ da kasr ma'noga ega emas.
\end{remark}
\begin{remark}[3-xato]
Tengsizlikni maxrajga ko'paytirish: $\frac{x + 1}{x - 2} \ge 0 \Rightarrow x + 1 \ge 0$ \emph{noto'g'ri}. $x - 2$ ning ishorasi noma'lum: manfiy songa ko'paytirsak, belgi almashadi. Maxrajni tashlamang — intervallar usulida u ham ko'paytuvchi kabi ishtirok etadi.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — iks oldida minus turgan ko'paytuvchini almashtirmaslik. Shunda o'ngdagi oraliqda ishora aslida minus bo'ladi va butun javob teskari chiqadi. Ikkinchisi — maxraj nolini to'la nuqta qilish. Nolga bo'lib bo'lmaydi — maxraj nollari doim teshik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(2 - x)(\ldots)$: o'ngdan «$+$» ✗`, color: RED },
            { type: 'write', text: r`$2 - x = -(x - 2)$, belgini almashtiramiz ✓`, color: GREEN },
            {
              type: 'write',
              text: r`$\frac{x + 1}{x - 2} \ge 0$: $\ [2; +\infty)$ ✗ $\quad (2; +\infty)$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — tengsizlikni maxrajga ko'paytirib, uni tashlab yuborish. Maxrajning ishorasi noma'lum: manfiy bo'lsa, belgi almashishi kerak edi. Shuning uchun maxrajni tashlamaymiz — intervallar usulida u ham oddiy ko'paytuvchi kabi qatnashadi, faqat uning nollari teshik.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{x + 1}{x - 2} \ge 0 \Rightarrow x + 1 \ge 0$ ✗`,
              color: RED,
            },
            { type: 'write', text: 'Maxrajni tashlamaymiz!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Uch ayiruv iks bo'lingan iks qo'shuv bir — noldan katta. Ikki tuzoq bor: suratdagi minus va maxraj. Diqqat bilan yeching.`,
          board: [{ type: 'write', text: r`$\frac{3 - x}{x + 1} > 0$`, color: RED }],
          check: {
            question: r`$\frac{3 - x}{x + 1} > 0$ ning yechimi:`,
            choices: [
              r`$(-\infty;\ -1) \cup (3;\ +\infty)$`,
              r`$(-1;\ 3)$`,
              r`$(-1;\ 3]$`,
              r`$(-\infty;\ 3)$`,
            ],
            answerIndex: 1,
            explanation: r`$\frac{3 - x}{x + 1} > 0 \iff \frac{x - 3}{x + 1} < 0$. Ishoralar $+$, $-$, $+$: minusli oraliq $(-1; 3)$. Tekshiruv: $x = 0$ da $\frac{3}{1} > 0$ ✓.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ko'paytma (bo'linma) ishorasini faqat ko'paytuvchilar nollarida o'zgartirishi mumkin.
\item Algoritm: o'ngda $0$ $\to$ ko'paytuvchilarga ajratish ($x$ oldida «$+$») $\to$ nollar o'qda $\to$ o'ngdan «$+$», almashtirib $\to$ javob.
\item Juft karrali nolda ishora saqlanadi; noqat'iy tengsizlikda u ajralgan yechim bo'lishi mumkin.
\item Maxraj nollari doim teshik.
\end{itemize}
\textbf{Keyingi mavzular:} kvadrat tengsizliklar, ko'rsatkichli, logarifmik va trigonometrik tengsizliklar — oxirida hammasi intervallar usuliga keladi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ifoda ishorasini faqat nollarda o'zgartirishi mumkin — usulning butun siri shu. Ko'paytuvchilarga ajrating, iks oldida musbat koeffitsiyent qiling, nollarni belgilang, o'ngdan plyus qo'yib almashtiring. Juft karrali nolda ishora saqlanadi, maxraj nollari doim teshik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'Ishora faqat nollarda o‘zgaradi' },
            { type: 'write', text: r`O'ngdan «$+$», almashtirib`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(x - a)^2$ — ishora saqlanadi; maxraj noli — ○` },
          ],
        },
        {
          say: r`Intervallar usuli faqat bugungi mavzu emas: ko'rsatkichli, logarifmik va trigonometrik tengsizliklar ham oxirida shu usulga keladi. Milliy sertifikatda bunday tengsizliklar har yili bor, ko'pincha «butun yechimlar soni» deb so'raladi. Mashqlarda har doim nollarni to'la-teshik deb belgilang. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: ko‘rsatkichli, logarifmik tengsizliklar' },
            { type: 'write', text: 'Har doim: ● yoki ○ ?', color: GREEN },
          ],
        },
      ],
    },
  ],
};
