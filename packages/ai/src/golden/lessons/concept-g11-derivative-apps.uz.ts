import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 11-sinf. Tushuncha darsi: hosila yordamida monotonlik, ekstremumlar, eng katta va eng kichik qiymat — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s1',
  conceptId: 'g11-derivative-apps',
  locale: 'uz',
  grade: 11,
  plan: {
    title: 'Hosila yordamida funksiyani tekshirish: o‘sish, kamayish, ekstremumlar',
    objectives: [
      "Hosila ishorasi bo'yicha funksiyaning o'sish va kamayish oraliqlarini topadi",
      'Ferma teoremasi va ekstremumning yetarli shartini tushuntiradi',
      'Kritik nuqtalarda ishora almashishini tekshirib, maksimum va minimumni aniqlaydi',
      'Kesmadagi eng katta va eng kichik qiymatni topadi',
      'Optimallashtirish masalasini funksiya tuzib yechadi',
    ],
    prerequisites: [
      'Hosila jadvali va hisoblash qoidalari',
      'Hosilaning geometrik ma’nosi',
      'Intervallar usuli',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: hosila va urinma',
        goal: "Hosila hisoblashni va f'(x₀) = urinma burchak koeffitsiyentini yangilash",
        keyPoints: ["(xⁿ)' = nxⁿ⁻¹", "f(x) = x³ − 3x → f'(x) = 3x² − 3", "f'(x₀) = k = tg α"],
        exampleIdeas: ['f(x) = 2x³ − 6x² + 1 → 6x² − 12x'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Eng katta quti',
        goal: "Eng katta qiymatni topish zaruratini ko'rsatish",
        keyPoints: [
          '12 × 12 sm tunuka, burchaklardan x sm kvadratlar kesiladi',
          'V(x) = x(12 − 2x)²',
          'x = 1: 100, x = 3: 108 — eng kattasi qayerda?',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Urinmalar nimani aytadi?',
        goal: 'y = x³ − 3x grafigida urinma qiyaligi va o‘sish-kamayish bog‘lanishini payqash',
        keyPoints: [
          "O'sish qismida urinma ko'tariladi: f' > 0",
          "Kamayish qismida f' < 0",
          "Cho'qqi va chuqurlikda urinma gorizontal: f' = 0",
        ],
        exampleIdeas: ["f'(1) = 0 — gorizontal urinma"],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Monotonlik va ekstremum teoremalari',
        goal: 'Lagranj formulasi orqali monotonlik, Ferma teoremasi, yetarli shart; x³ misoli',
        keyPoints: [
          "f' > 0 oraliqda → o'sadi; f' < 0 → kamayadi",
          "Ferma: ekstremumda f'(x₀) = 0",
          'Ishora + → − : maksimum, − → + : minimum',
          "f = x³: f'(0) = 0, lekin ekstremum yo'q",
        ],
        exampleIdeas: ['x³ — ekstremum emas'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Tekshirish algoritmi',
        goal: 'Kritik nuqtalar, ishoralar sxemasi; kesmada eng katta va eng kichik qiymat',
        keyPoints: [
          "D(f), f', f' = 0",
          'Ishoralar sxemasi',
          'Kesmada: kritik nuqtalar va uchlar',
          'f = x³ − 3x² [−1; 3] da: max 0, min −4',
        ],
        exampleIdeas: ['x² − 4x + 1 [0; 5] da min −3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Kub funksiya → to‘rtinchi daraja → kasrli funksiya → kesma → quti masalasi',
        keyPoints: [
          'x³ − 12x + 5',
          'x⁴ − 2x²',
          'x + 4/x',
          '2x³ − 3x² − 12x + 1 [−2; 3] da',
          'V = x(12 − 2x)²',
        ],
        exampleIdeas: [
          'max 21, min −11',
          'max x = 0',
          'max −4 < min 4',
          'max 8, min −19',
          'x = 2, V = 128',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "f' = 0 → har doim ekstremum deb o'ylash, nuqta va qiymatni adashtirish, kesma uchlarini unutish",
        keyPoints: [
          "x³: f'(0) = 0, ekstremum yo'q",
          'x_max = −2, y_max = 21',
          'Kesma uchlari va kesmadan tashqaridagi kritik nuqtalar',
        ],
        exampleIdeas: ['x³ − 3x [0; 3] da eng katta qiymat 18'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Tekshirish usullarini jamlash',
        keyPoints: [
          "f' > 0 — o'sadi, f' < 0 — kamayadi.",
          "Ekstremum — f' ishorasi almashadigan kritik nuqtada.",
          'Kesmada: kritik nuqtalar va uchlardagi qiymatlarni solishtiramiz.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Hosilalar jadvali va qoidalari: $(c)' = 0$, $\ (x^n)' = nx^{n-1}$, $\ (cf)' = cf'$, $\ (f + g)' = f' + g'$. Masalan, $f(x) = x^3 - 3x$ bo'lsa, $f'(x) = 3x^2 - 3$.

\textbf{Geometrik ma'nosi:} $f'(x_0)$ — grafikka $x_0$ nuqtada o'tkazilgan urinmaning burchak koeffitsiyenti: $f'(x_0) = k = \operatorname{tg}\alpha$, bu yerda $\alpha$ — urinmaning $Ox$ o'qi bilan hosil qilgan burchagi. $f'(x_0) > 0$ — urinma «ko'tariladi», $f'(x_0) < 0$ — «tushadi», $f'(x_0) = 0$ — gorizontal.`,
      steps: [
        {
          say: r`Salom! Bugun hosilaning eng kuchli qo'llanishini o'rganamiz: uning yordamida funksiya qayerda o'sishini, qayerda kamayishini va eng katta, eng kichik qiymatlarini topamiz. Avval hosila hisoblashni eslaylik: iks kubdan uch iksni ayirsak, hosilasi uch iks kvadrat ayiruv uch.`,
          board: [
            { type: 'write', text: 'Hosila', color: BLUE },
            { type: 'formula', latex: r`(x^n)' = nx^{n-1}, \qquad (f + g)' = f' + g'` },
            { type: 'formula', latex: r`f(x) = x^3 - 3x \ \Rightarrow \ f'(x) = 3x^2 - 3` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Hosilaning geometrik ma'nosi: f shtrix iks nol — grafikka shu nuqtada o'tkazilgan urinmaning burchak koeffitsiyenti, ya'ni og'ish burchagining tangensi. Hosila musbat bo'lsa, urinma ko'tariladi; manfiy bo'lsa — tushadi; nol bo'lsa — gorizontal.`,
          board: [
            { type: 'formula', latex: r`f'(x_0) = k = \operatorname{tg}\alpha` },
            { type: 'write', text: r`$f' > 0$ — urinma ko'tariladi`, color: GREEN },
            { type: 'write', text: r`$f' < 0$ — tushadi, $\ f' = 0$ — gorizontal`, color: RED },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Ikki iks kub ayiruv olti iks kvadrat qo'shuv bir funksiyasining hosilasini toping. O'zgarmas sonning hosilasini eslang.`,
          board: [
            { type: 'write', text: r`$f(x) = 2x^3 - 6x^2 + 1$: $\ f'(x) = \ ?$`, color: RED },
          ],
          check: {
            question: r`$f(x) = 2x^3 - 6x^2 + 1$ funksiyaning hosilasi:`,
            choices: [r`$6x^2 - 12x$`, r`$6x^2 - 12x + 1$`, r`$2x^2 - 6x$`, r`$6x^3 - 12x^2$`],
            answerIndex: 0,
            explanation: r`$(2x^3)' = 6x^2$, $\ (6x^2)' = 12x$, $\ (1)' = 0$: $\ f'(x) = 6x^2 - 12x$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Tomoni $12$ sm bo'lgan kvadrat tunukaning burchaklaridan tomoni $x$ sm bo'lgan to'rtta kvadrat kesib olinadi va qirralari bukilib, qopqoqsiz quti yasaladi. $x$ qanday bo'lganda quti hajmi eng katta bo'ladi?
\end{example}
Quti tubi — tomoni $12 - 2x$ kvadrat, balandligi $x$: $\ V(x) = x(12 - 2x)^2$, $\ 0 < x < 6$. Sinab ko'ramiz: $V(1) = 100$, $\ V(2) = 128$, $\ V(3) = 108$. Eng katta qiymat $2$ atrofida ko'rinadi, lekin aynan qayerda — sinash bilan bilib bo'lmaydi: balki $x = 1{,}9$ da kattaroqdir? Aniq javob uchun funksiyani tekshirish usuli kerak.`,
      steps: [
        {
          say: r`Endi amaliy masala. Tomoni o'n ikki santimetr kvadrat tunuka bor. Uning burchaklaridan tomoni iks bo'lgan to'rtta kichik kvadrat kesamiz va qirralarini bukib, qopqoqsiz quti yasaymiz. Quti tubi tomoni o'n ikki ayiruv ikki iks kvadrat, balandligi iks. Hajm — iks karra o'n ikki ayiruv ikki iksning kvadrati.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -6],
                [6, -6],
                [6, 6],
                [-6, 6],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [4, -4],
                [4, 4],
                [-4, 4],
              ],
            },
            { type: 'line', from: [-6, -4], to: [-4, -4], color: RED },
            { type: 'line', from: [-4, -6], to: [-4, -4], color: RED },
            { type: 'line', from: [4, -6], to: [4, -4], color: RED },
            { type: 'line', from: [4, -4], to: [6, -4], color: RED },
            { type: 'line', from: [-6, 4], to: [-4, 4], color: RED },
            { type: 'line', from: [-4, 4], to: [-4, 6], color: RED },
            { type: 'line', from: [4, 4], to: [6, 4], color: RED },
            { type: 'line', from: [4, 4], to: [4, 6], color: RED },
            { type: 'point', at: [-5, -6.6], label: 'x' },
            { type: 'point', at: [0, -4.6], label: '12 − 2x' },
            { type: 'write', text: r`$V(x) = x(12 - 2x)^2$, $\ 0 < x < 6$`, color: BLUE },
          ],
        },
        {
          say: r`Sinab ko'ramiz: iks bir bo'lsa, hajm yuz; iks ikki — bir yuz yigirma sakkiz; iks uch — bir yuz sakkiz. Eng kattasi ikki atrofida ko'rinadi. Lekin balki bir butun o'ndan to'qqizda yoki ikki butun o'ndan birda kattaroqdir? Sinab ko'rish bilan aniq javob topib bo'lmaydi. Bugun hosila yordamida bunday savollarga aniq javob topamiz.`,
          board: [
            { type: 'write', text: r`$V(1) = 100$, $\ V(2) = 128$, $\ V(3) = 108$` },
            { type: 'write', text: 'Eng kattasi aynan qayerda?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$f(x) = x^3 - 3x$ grafigini ko'ramiz. $x < -1$ da grafik ko'tariladi, $-1 < x < 1$ da tushadi, $x > 1$ da yana ko'tariladi. Hosila $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$: $x < -1$ va $x > 1$ da musbat, $-1 < x < 1$ da manfiy.

$x = -1$ da grafikning «cho'qqisi» ($f(-1) = 2$), $x = 1$ da «chuqurligi» ($f(1) = -2$). Ikkala nuqtada urinma gorizontal: $f'(-1) = f'(1) = 0$.`,
      steps: [
        {
          say: r`Keling, bog'lanishni grafikdan o'zimiz topamiz. Iks kub ayiruv uch iks grafigi. Chapdan yursak: avval ko'tarilamiz, minus birda cho'qqiga chiqamiz — balandlik ikki. Keyin bir gacha tushamiz — u yerda chuqurlik, minus ikki. So'ng yana ko'tarilamiz. Cho'qqi va chuqurlikda urinmalar gorizontal — kulrang chiziqlarga qarang.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^3 - 3*x', color: BLUE },
            { type: 'point', at: [-1, 2], label: '(−1; 2)' },
            { type: 'point', at: [1, -2], label: '(1; −2)' },
            { type: 'line', from: [-2.5, 2], to: [0.5, 2], color: GRAY },
            { type: 'line', from: [-0.5, -2], to: [2.5, -2], color: GRAY },
            { type: 'write', text: r`$y = x^3 - 3x$`, color: BLUE },
          ],
        },
        {
          say: r`Endi hosilaga qaraylik: uch karra iks ayiruv bir karra iks qo'shuv bir. Minus birdan chapda va birdan o'ngda u musbat — aynan funksiya o'sadigan joylarda! Minus bir va bir orasida manfiy — funksiya kamayadigan joyda. Cho'qqi va chuqurlikda esa hosila nol. Hosila ishorasi funksiyaning harakatini ko'rsatar ekan.`,
          board: [
            { type: 'formula', latex: r`f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)` },
            { type: 'line', from: [-7, -5], to: [7, -5] },
            { type: 'point', at: [-2, -5], label: '−1' },
            { type: 'point', at: [2, -5], label: '1' },
            { type: 'point', at: [-5, -4.2], label: '+ ↗' },
            { type: 'point', at: [0, -4.2], label: '− ↘' },
            { type: 'point', at: [5, -4.2], label: '+ ↗' },
          ],
        },
        {
          say: r`Endi o'zingiz. Iks kub ayiruv uch iks grafigiga iks bir nuqtada o'tkazilgan urinma qanday yo'nalgan? Hosilaning shu nuqtadagi qiymatini hisoblang.`,
          board: [{ type: 'write', text: r`$f'(1) = \ ?$ — urinma qanday?`, color: RED }],
          check: {
            question: r`$f(x) = x^3 - 3x$ grafigiga $x = 1$ nuqtada o'tkazilgan urinma:`,
            choices: [
              r`$Ox$ ga parallel (gorizontal)`,
              'Vertikal',
              r`$y = x$ ga parallel`,
              'Mavjud emas',
            ],
            answerIndex: 0,
            explanation: r`$f'(1) = 3 \cdot 1 - 3 = 0$: burchak koeffitsiyenti nol, urinma $y = -2$ — gorizontal to'g'ri chiziq.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[monotonlik alomati]
Agar oraliqning har bir nuqtasida $f'(x) > 0$ bo'lsa, $f$ shu oraliqda o'sadi; $f'(x) < 0$ bo'lsa, kamayadi.
\end{theorem}
\textit{Asoslash.} Lagranj formulasi bo'yicha oraliqdagi $x_1 < x_2$ uchun $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$, bu yerda $c \in (x_1; x_2)$. $f'(c) > 0$ va $x_2 - x_1 > 0$, demak $f(x_2) > f(x_1)$.
\begin{definition}
$x_0$ nuqta atrofidagi barcha $x \ne x_0$ uchun $f(x) < f(x_0)$ bo'lsa, $x_0$ — \textbf{maksimum nuqtasi}; $f(x) > f(x_0)$ bo'lsa — \textbf{minimum nuqtasi}. Ular \textbf{ekstremum nuqtalari} deyiladi. $f'(x) = 0$ yoki $f'(x)$ mavjud bo'lmagan ichki nuqtalar \textbf{kritik nuqtalar} deyiladi.
\end{definition}
\begin{theorem}[Ferma]
Agar $x_0$ — ekstremum nuqtasi va $f'(x_0)$ mavjud bo'lsa, $f'(x_0) = 0$.
\end{theorem}
\begin{proof}
$x_0$ maksimum bo'lsin. $h > 0$ da $\frac{f(x_0 + h) - f(x_0)}{h} \le 0$, $\ h < 0$ da $\ge 0$. $h \to 0$ da ikkala nisbat $f'(x_0)$ ga intiladi, shuning uchun $f'(x_0) \le 0$ va $f'(x_0) \ge 0$, ya'ni $f'(x_0) = 0$.
\end{proof}
\begin{theorem}[ekstremumning yetarli sharti]
$f$ kritik nuqta $x_0$ da uzluksiz bo'lsin. $x_0$ dan o'tishda $f'$ ishorasi $+$ dan $-$ ga o'zgarsa — $x_0$ maksimum, $-$ dan $+$ ga — minimum. Ishora o'zgarmasa, ekstremum yo'q.
\end{theorem}
Masalan, $f(x) = x^3$: $f'(x) = 3x^2$, $f'(0) = 0$, lekin $x = 0$ ning ikki tomonida $f' > 0$ — ekstremum yo'q.`,
      steps: [
        {
          say: r`Kuzatuvlarimizni teoremaga aylantiramiz. Birinchi teorema: oraliqda hosila musbat bo'lsa, funksiya o'sadi; manfiy bo'lsa, kamayadi. Asos — Lagranj formulasi: ikki qiymat ayirmasi hosilaning qandaydir oraliq nuqtadagi qiymati karra argumentlar ayirmasi. Ikkala ko'paytuvchi musbat — demak, funksiya ortdi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Monotonlik', color: BLUE },
            { type: 'write', text: r`$f' > 0$ → o'sadi, $\ f' < 0$ → kamayadi`, color: RED },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`f(x_2) - f(x_1) = f'(c)(x_2 - x_1) > 0` },
          ],
        },
        {
          say: r`Ikkinchi — Ferma teoremasi: ekstremum nuqtasida hosila nolga teng. Isbot: maksimumda o'ngga qadam qo'ysak, funksiya oshmaydi — ayirmali nisbat nomusbat. Chapga qadam qo'ysak, nisbat nomanfiy. Ikkalasi bir songa — hosilaga intiladi. U bir vaqtning o'zida nolga teng yoki kichik va nolga teng yoki katta. Demak, nol.`,
          board: [
            { type: 'write', text: r`Ferma: ekstremumda $f'(x_0) = 0$`, color: BLUE },
            {
              type: 'formula',
              latex: r`h > 0: \ \frac{f(x_0 + h) - f(x_0)}{h} \le 0; \qquad h < 0: \ \ge 0`,
            },
            { type: 'write', text: r`$\Rightarrow f'(x_0) = 0$`, color: GREEN },
          ],
        },
        {
          say: r`Lekin teskarisi to'g'ri emas! Hosila nol bo'lgan har bir nuqta ekstremum emas. Iks kub: hosila uch iks kvadrat, nolda nol. Ammo funksiya nol atrofida doim o'sadi — cho'qqi ham, chuqurlik ham yo'q. Shuning uchun yetarli shart kerak: hosila ishorasi plyusdan minusga o'zgarsa — maksimum, minusdan plyusga — minimum.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^3', color: BLUE },
            { type: 'write', text: r`$y = x^3$: $\ f'(0) = 0$, ekstremum yo'q`, color: RED },
            { type: 'write', text: r`$+ \to -$: maksimum; $\ - \to +$: minimum`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi siz: iks kub funksiyasi uchun nol nuqtasi qanday nuqta? Hosilaning nolning chapida va o'ngida ishorasini aniqlang.`,
          board: [{ type: 'write', text: r`$f(x) = x^3$, $\ x = 0$ — ?`, color: RED }],
          check: {
            question: r`$f(x) = x^3$ uchun $x = 0$ nuqta:`,
            choices: [
              'Maksimum nuqtasi',
              'Minimum nuqtasi',
              'Ekstremum nuqtasi emas',
              r`$f'(0)$ mavjud emas`,
            ],
            answerIndex: 2,
            explanation: r`$f'(x) = 3x^2 \ge 0$: nolning ikki tomonida ham $f' > 0$, ishora almashmaydi. $f'(0) = 0$ bo'lsa ham, ekstremum yo'q.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[funksiyani monotonlik va ekstremumga tekshirish]
\begin{enumerate}
\item Aniqlanish sohasi $D(f)$.
\item $f'(x)$ ni topamiz va kritik nuqtalarni aniqlaymiz.
\item Kritik nuqtalarni son o'qiga qo'yib, har bir oraliqda $f'$ ishorasini aniqlaymiz.
\item Xulosa: $+$ — o'sadi, $-$ — kamayadi; ishora almashadigan nuqtalar — ekstremumlar; $f(x_0)$ — ekstremum qiymati.
\end{enumerate}
\end{rule}
\begin{rule}[kesmadagi eng katta va eng kichik qiymat]
$[a; b]$ kesmada uzluksiz $f$ uchun: kesmaga tegishli kritik nuqtalarni topamiz, ularda va kesma uchlarida $f$ ni hisoblaymiz, eng kattasi va eng kichigini tanlaymiz.
\end{rule}
Masalan, $f(x) = x^3 - 3x^2$, $[-1; 3]$: $f'(x) = 3x^2 - 6x = 3x(x - 2) = 0 \Rightarrow x = 0,\ x = 2$. $\ f(-1) = -4$, $f(0) = 0$, $f(2) = -4$, $f(3) = 0$. Eng katta qiymat $0$, eng kichik $-4$.`,
      steps: [
        {
          say: r`Endi algoritm. Birinchi — aniqlanish sohasi. Ikkinchi — hosila va kritik nuqtalar: hosila nol yoki mavjud bo'lmagan joylar. Uchinchi — kritik nuqtalarni son o'qiga qo'yib, har bir oraliqda hosila ishorasini aniqlaymiz. To'rtinchi — xulosa: o'sish, kamayish oraliqlari va ekstremumlar.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Algoritm', color: BLUE },
            { type: 'write', text: r`1) $D(f)$; 2) $f'(x) = 0$ — kritik nuqtalar` },
            { type: 'write', text: r`3) $f'$ ishoralari sxemasi` },
            { type: 'write', text: r`4) $+$ ↗, $\ -$ ↘; ishora almashsa — ekstremum` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Kesmadagi eng katta va eng kichik qiymat uchun qisqaroq yo'l bor: kesmadagi kritik nuqtalar va kesma uchlarida qiymatlarni hisoblab, solishtiramiz. Masalan, iks kub ayiruv uch iks kvadrat, minus birdan uchgacha. Hosila uch iks karra iks ayiruv ikki — kritik nuqtalar nol va ikki. To'rtta qiymat: minus to'rt, nol, minus to'rt, nol. Eng kattasi nol, eng kichigi minus to'rt.`,
          board: [
            { type: 'write', text: r`$f(x) = x^3 - 3x^2$, $\ [-1; 3]$`, color: BLUE },
            { type: 'write', text: r`$f'(x) = 3x(x - 2) = 0$: $\ x = 0$, $\ x = 2$` },
            { type: 'write', text: r`$f(-1) = -4$, $f(0) = 0$, $f(2) = -4$, $f(3) = 0$` },
            { type: 'write', text: r`$\max = 0$, $\ \min = -4$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz: iks kvadrat ayiruv to'rt iks qo'shuv birning noldan beshgacha kesmadagi eng kichik qiymatini toping. Kritik nuqtani va ikki uchni tekshiring. Diqqat: savol qiymatni so'rayapti, nuqtani emas!`,
          board: [
            {
              type: 'write',
              text: r`$f(x) = x^2 - 4x + 1$, $\ [0; 5]$: $\ \min = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$f(x) = x^2 - 4x + 1$ ning $[0; 5]$ kesmadagi eng kichik qiymati:`,
            choices: ['$-3$', '$2$', '$1$', '$6$'],
            answerIndex: 0,
            explanation: r`$f'(x) = 2x - 4 = 0 \Rightarrow x = 2$. $\ f(0) = 1$, $\ f(2) = 4 - 8 + 1 = -3$, $\ f(5) = 25 - 20 + 1 = 6$. Eng kichigi $-3$; $\ 2$ — bu minimum nuqtasi, qiymat emas.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$f(x) = x^3 - 12x + 5$ ni monotonlik va ekstremumga tekshiring.
\end{example}
\begin{solution}
$f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)$. Ishoralar: $(-\infty; -2)$ da $+$, $(-2; 2)$ da $-$, $(2; +\infty)$ da $+$. $\ x_{\max} = -2$, $\ f(-2) = -8 + 24 + 5 = 21$; $\ x_{\min} = 2$, $\ f(2) = 8 - 24 + 5 = -11$.
\end{solution}
\begin{example}
$f(x) = x^4 - 2x^2$ ning ekstremumlarini toping.
\end{example}
\begin{solution}
$f'(x) = 4x^3 - 4x = 4x(x - 1)(x + 1)$. Ishoralar: $(-\infty; -1)$: $-$; $(-1; 0)$: $+$; $(0; 1)$: $-$; $(1; +\infty)$: $+$. $\ x = \pm 1$ — minimumlar, $f(\pm 1) = -1$; $\ x = 0$ — maksimum, $f(0) = 0$.
\end{solution}
\begin{example}
$f(x) = x + \frac{4}{x}$ ni tekshiring.
\end{example}
\begin{solution}
$D(f)$: $x \ne 0$. $\ f'(x) = 1 - \frac{4}{x^2} = \frac{(x - 2)(x + 2)}{x^2}$. O'sadi: $(-\infty; -2]$ va $[2; +\infty)$; kamayadi: $[-2; 0)$ va $(0; 2]$. $\ f_{\max} = f(-2) = -4$, $\ f_{\min} = f(2) = 4$ — maksimum minimumdan kichik, bu mumkin: ular mahalliy qiymatlar.
\end{solution}
\begin{example}
$f(x) = 2x^3 - 3x^2 - 12x + 1$ ning $[-2; 3]$ kesmadagi eng katta va eng kichik qiymatlarini toping.
\end{example}
\begin{solution}
$f'(x) = 6x^2 - 6x - 12 = 6(x - 2)(x + 1)$; kritik nuqtalar $-1$ va $2$ kesmaga tegishli. $f(-2) = -16 - 12 + 24 + 1 = -3$; $\ f(-1) = -2 - 3 + 12 + 1 = 8$; $\ f(2) = 16 - 12 - 24 + 1 = -19$; $\ f(3) = 54 - 27 - 36 + 1 = -8$. Eng katta $8$, eng kichik $-19$.
\end{solution}
\begin{example}[imtihon darajasi]
Darsning boshidagi quti: $V(x) = x(12 - 2x)^2$, $0 < x < 6$. Eng katta hajmni toping.
\end{example}
\begin{solution}
$V'(x) = (12 - 2x)^2 + x \cdot 2(12 - 2x) \cdot (-2) = (12 - 2x)(12 - 2x - 4x) = (12 - 2x)(12 - 6x)$. $(0; 6)$ oraliqda $V' = 0$ faqat $x = 2$ da; $x < 2$ da $V' > 0$, $x > 2$ da $V' < 0$ — maksimum. $V(2) = 2 \cdot 8^2 = 128$ sm$^3$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: iks kub ayiruv o'n ikki iks qo'shuv besh. Hosila uch iks kvadrat ayiruv o'n ikki, ya'ni uch karra iks ayiruv ikki karra iks qo'shuv ikki. Ishoralar: plyus, minus, plyus. Minus ikkida plyusdan minusga — maksimum, qiymati yigirma bir. Ikkida minusdan plyusga — minimum, qiymati minus o'n bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $f(x) = x^3 - 12x + 5$`, color: BLUE },
            { type: 'write', text: r`$f'(x) = 3(x - 2)(x + 2)$: $\ +,\ -,\ +$` },
            { type: 'write', text: r`$x_{\max} = -2$, $\ f(-2) = -8 + 24 + 5 = 21$`, color: GREEN },
            { type: 'write', text: r`$x_{\min} = 2$, $\ f(2) = 8 - 24 + 5 = -11$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: iks to'rtinchi daraja ayiruv ikki iks kvadrat. Hosila to'rt iks karra iks ayiruv bir karra iks qo'shuv bir — uchta kritik nuqta. Grafikka qarang: bu «W» harfiga o'xshaydi. Ishoralarni aniqlang va maksimum nuqtasini toping.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^4 - 2*x^2', color: BLUE },
            { type: 'point', at: [-1, -1], label: '(−1; −1)' },
            { type: 'point', at: [1, -1], label: '(1; −1)' },
            { type: 'write', text: r`2) $f'(x) = 4x(x - 1)(x + 1)$`, color: BLUE },
          ],
          check: {
            question: r`$f(x) = x^4 - 2x^2$ ning maksimum nuqtasi:`,
            choices: [r`$x = 0$`, r`$x = 1$`, r`$x = -1$`, "Maksimum yo'q"],
            answerIndex: 0,
            explanation: r`Ishoralar: $-,\ +,\ -,\ +$. $x = 0$ da $+$ dan $-$ ga — maksimum, $f(0) = 0$. $x = \pm 1$ da $-$ dan $+$ ga — minimumlar.`,
          },
        },
        {
          say: r`Uchinchisi — kasrli funksiya: iks qo'shuv iksdan to'rt. Avval aniqlanish sohasi: iks nolga teng emas. Hosila bir ayiruv iks kvadratdan to'rt, umumiy maxrajga keltirsak — iks ayiruv ikki karra iks qo'shuv ikki, bo'lingan iks kvadrat. Minus ikkida maksimum, qiymati minus to'rt; ikkida minimum, qiymati to'rt. Qiziq: maksimum minimumdan kichik! Bu mumkin — ekstremum mahalliy tushuncha.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $f(x) = x + \frac{4}{x}$, $\ x \ne 0$`, color: BLUE },
            { type: 'formula', latex: r`f'(x) = 1 - \frac{4}{x^2} = \frac{(x - 2)(x + 2)}{x^2}` },
            {
              type: 'write',
              text: r`$f_{\max} = f(-2) = -4$, $\ f_{\min} = f(2) = 4$`,
              color: GREEN,
            },
            { type: 'write', text: r`$f_{\max} < f_{\min}$ — mahalliy qiymatlar`, color: RED },
          ],
        },
        {
          say: r`To'rtinchisi — kesmada: ikki iks kub ayiruv uch iks kvadrat ayiruv o'n ikki iks qo'shuv bir, minus ikkidan uchgacha. Hosila olti karra iks ayiruv ikki karra iks qo'shuv bir. Ikkala kritik nuqta kesmada. To'rtta qiymat: minus ikkida minus uch, minus birda sakkiz, ikkida minus o'n to'qqiz, uchda minus sakkiz. Eng katta — sakkiz, eng kichik — minus o'n to'qqiz.`,
          board: [
            { type: 'write', text: r`4) $2x^3 - 3x^2 - 12x + 1$, $\ [-2; 3]$`, color: BLUE },
            { type: 'write', text: r`$f' = 6(x - 2)(x + 1)$: $\ x = -1$, $\ x = 2$` },
            { type: 'write', text: r`$f(-2) = -3$, $f(-1) = 8$, $f(2) = -19$, $f(3) = -8$` },
            { type: 'write', text: r`$\max = 8$, $\ \min = -19$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala — darsning boshidagi quti. Hosilani ko'paytmaning hosilasi qoidasi bilan topamiz va o'n ikki ayiruv ikki iksni qavsdan chiqaramiz: o'n ikki ayiruv ikki iks karra o'n ikki ayiruv olti iks. Noldan oltigacha oraliqda hosila faqat iks ikkida nol, u yerda ishora plyusdan minusga o'zgaradi. Eng katta hajmni hisoblang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $V(x) = x(12 - 2x)^2$, $\ 0 < x < 6$`, color: BLUE },
            { type: 'formula', latex: r`V'(x) = (12 - 2x)^2 - 4x(12 - 2x) = (12 - 2x)(12 - 6x)` },
            { type: 'write', text: r`$V' = 0$: $\ x = 2$ ($x = 6$ — oraliqda emas)` },
          ],
          check: {
            question: r`Qutining eng katta hajmi (sm$^3$):`,
            choices: ['$128$', '$2$', '$216$', '$100$'],
            answerIndex: 0,
            explanation: r`$V(2) = 2 \cdot (12 - 4)^2 = 2 \cdot 64 = 128$. Solishtiring: $V(1) = 100$, $\ V(3) = 108$. $\ 2$ — bu $x$, hajm emas.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
«$f'(x_0) = 0$ — demak, $x_0$ ekstremum» \emph{noto'g'ri}. $f(x) = x^3$ da $f'(0) = 0$, lekin ekstremum yo'q. Har doim ishora almashishini tekshiring.
\end{remark}
\begin{remark}[2-xato]
Ekstremum nuqtasini (abssissani) ekstremum qiymati (ordinata) bilan adashtirish. $f(x) = x^3 - 12x + 5$ da maksimum nuqtasi $x = -2$, maksimum qiymati $21$. Savol nimani so'rayotganini o'qing.
\end{remark}
\begin{remark}[3-xato]
Kesmada eng katta qiymatni faqat kritik nuqtalardan qidirish. Kesma uchlarini \emph{albatta} tekshiring; kesmaga tegishli bo'lmagan kritik nuqtalarni esa tashlang. $f(x) = x^3 - 3x$, $[0; 3]$: $x = -1$ kesmada emas; $f(0) = 0$, $f(1) = -2$, $f(3) = 18$ — eng katta qiymat uchda.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — hosila nol bo'lgan har bir nuqtani ekstremum deb yozish. Iks kub misolini eslang: hosila nol, lekin cho'qqi yo'q. Doim ishora almashishini tekshiring. Ikkinchisi — nuqtani qiymat bilan adashtirish: maksimum nuqtasi minus ikki, maksimum qiymati yigirma bir. Savolni diqqat bilan o'qing.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$f'(x_0) = 0$ → ekstremum? ✗ ($x^3$)`, color: RED },
            { type: 'write', text: 'Ishora almashishini tekshiring!', color: GREEN },
            {
              type: 'write',
              text: r`$x_{\max} = -2$ — nuqta, $\ f_{\max} = 21$ — qiymat`,
              color: BLUE,
            },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Uchinchi xato — kesmada eng katta qiymatni faqat kritik nuqtalardan qidirish. Ko'pincha eng katta yoki eng kichik qiymat kesmaning uchida bo'ladi! Va aksincha, kesmaga tegishli bo'lmagan kritik nuqtani hisobga olish ham xato. Chizmada: minus birdagi cho'qqi kesmadan tashqarida, eng baland nuqta esa kesmaning o'ng uchida.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^3 - 3*x', color: GRAY },
            { type: 'line', from: [0, 0], to: [3, 0], color: RED },
            { type: 'point', at: [-1, 2], label: '(−1; 2)' },
            { type: 'point', at: [1, -2], label: '(1; −2)' },
            { type: 'write', text: r`Kesma $[0; 3]$: uchlarini ham tekshiring!`, color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks kub ayiruv uch iksning noldan uchgacha kesmadagi eng katta qiymatini toping. Qaysi kritik nuqtalar kesmaga tegishli? Uchlarini unutmang!`,
          board: [
            { type: 'write', text: r`$f(x) = x^3 - 3x$, $\ [0; 3]$: $\ \max = \ ?$`, color: RED },
          ],
          check: {
            question: r`$f(x) = x^3 - 3x$ ning $[0; 3]$ kesmadagi eng katta qiymati:`,
            choices: ['$18$', '$2$', '$0$', '$-2$'],
            answerIndex: 0,
            explanation: r`$f'(x) = 3x^2 - 3 = 0 \Rightarrow x = \pm 1$; kesmada faqat $x = 1$. $\ f(0) = 0$, $f(1) = -2$, $f(3) = 27 - 9 = 18$. $\ 2 = f(-1)$, lekin $-1$ kesmada emas.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $f' > 0$ oraliqda — $f$ o'sadi; $f' < 0$ — kamayadi.
\item Ferma: ekstremumda $f'(x_0) = 0$ (agar hosila mavjud bo'lsa); teskarisi noto'g'ri ($x^3$).
\item Yetarli shart: $f'$ ishorasi $+ \to -$ — maksimum, $- \to +$ — minimum.
\item Kesmada eng katta/kichik qiymat: kesmadagi kritik nuqtalar va uchlardagi qiymatlarni solishtiramiz.
\item Optimallashtirish: miqdorni bitta o'zgaruvchining funksiyasi qilib yozamiz, oraliqni aniqlaymiz, eng katta/kichik qiymatni topamiz.
\end{itemize}
\textbf{Keyingi mavzular:} funksiyani to'liq tekshirish va grafigini yasash, boshlang'ich funksiya va integral.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Hosila ishorasi funksiyaning harakatini ko'rsatadi: musbat — o'sadi, manfiy — kamayadi. Ekstremumlar hosila ishorasini almashtiradigan kritik nuqtalarda bo'ladi. Kesmadagi eng katta va eng kichik qiymat uchun kritik nuqtalar va uchlardagi qiymatlarni solishtiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$f' > 0$ ↗, $\ f' < 0$ ↘` },
            { type: 'write', text: r`$+ \to -$: max; $\ - \to +$: min`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'Kesmada: kritik nuqtalar + uchlar' },
          ],
        },
        {
          say: r`Bu usul iqtisodda foydani eng ko'p, xarajatni eng kam qilishda, muhandislikda eng yaxshi o'lchamni tanlashda ishlatiladi. Milliy sertifikatda deyarli har doim shunday savol bor. Mashqlarda har safar o'zingizdan so'rang: savol nuqtanimi yoki qiymatnimi so'rayapti? Omad!`,
          board: [
            { type: 'write', text: 'Keyin: grafik yasash, integral' },
            { type: 'write', text: 'Nuqtami yoki qiymatmi? — o‘qing!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
