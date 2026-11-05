import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 9-sinf. Tushuncha darsi: kvadrat tengsizliklarni parabola yordamida yechish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s1',
  conceptId: 'g9-quadratic-ineq',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Kvadrat tengsizliklar',
    objectives: [
      'Kvadrat tengsizlikni parabola eskizi yordamida yechadi',
      "Yechim qoidasini ko'paytuvchilarga ajratish orqali asoslaydi",
      'D = 0 va D < 0 hollarini to‘g‘ri tahlil qiladi',
      "a < 0 bo'lganda tengsizlikni −1 ga ko'paytirib, belgini almashtiradi",
      'Aniqlanish sohasi va matnli masalalarni kvadrat tengsizlikka keltiradi',
    ],
    prerequisites: [
      'Kvadrat tenglama va diskriminant',
      'Kvadrat funksiya grafigi',
      'Sonli oraliqlar',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: parabola va uning nollari',
        goal: 'a ning ishorasi va kvadrat uchhad ildizlarini yangilash',
        keyPoints: ['a > 0 — tarmoqlar yuqoriga', 'x² − 2x − 3 = 0 → −1 va 3'],
        exampleIdeas: ['x² − 5x + 6 = 0 → 2 va 3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'To‘p qachon baland uchadi?',
        goal: "Balandlik shartidan kvadrat tengsizlik hosil bo'lishini ko'rsatish",
        keyPoints: ['h = −5t² + 20t', 'h > 15 → −5t² + 20t > 15'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Grafikdan o'qiymiz",
        goal: 'y = x² − 2x − 3 grafigida musbat va manfiy qismlarni ko‘rish',
        keyPoints: ['Ox dan yuqorida: x < −1 yoki x > 3', 'Ox dan pastda: −1 < x < 3'],
        exampleIdeas: ['x² − 2x − 3 < 0 → (−1; 3)'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Yechim qoidasi va uning isboti',
        goal: 'a > 0 da D > 0, D = 0, D < 0 hollarini isbotlash',
        keyPoints: [
          'a(x − x₁)(x − x₂): ishoralar tahlili',
          'D > 0: «> 0» — chetlarda, «< 0» — ildizlar orasida',
          'D = 0: a(x − x₀)² ≥ 0',
          'D < 0: uchhad doim a ishorasida',
        ],
        exampleIdeas: ['x² + 2x + 5 > 0 — barcha x'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Yechish algoritmi',
        goal: 'a > 0 ga keltirish, ildizlar, eskiz, oraliq va qavslar',
        keyPoints: [
          'a < 0 bo‘lsa −1 ga ko‘paytirib, belgini almashtiramiz',
          'Ildizlar',
          'Eskiz',
          'Qat’iy — ( ), noqat’iy — [ ]',
        ],
        exampleIdeas: ['−x² + 4x ≥ 0 → [0; 4]'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Oddiy → kasr ildizli → to'p masalasi → D = 0 → aniqlanish sohasi",
        keyPoints: [
          'x² − 7x + 10 ≤ 0',
          '2x² + x − 6 > 0',
          't² − 4t + 3 < 0',
          'x² − 6x + 9 > 0 va ≤ 0',
          'y = √(12 + x − x²)',
        ],
        exampleIdeas: [
          '[2; 5]',
          'x < −2 yoki x > 1,5',
          '1 < t < 3, 2 s',
          'x ≠ 3; x = 3',
          '[−3; 4], 8 ta butun',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: '«x < ±3» kabi yozuvlar, D < 0 da «yechim yo‘q» deb shoshilish, qavslar',
        keyPoints: [
          'x² < 9 → −3 < x < 3',
          'x² > 4 → x < −2 yoki x > 2',
          'D < 0: hammasi yoki hech nima',
        ],
        exampleIdeas: ['x² ≥ 16'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Kvadrat tengsizliklarni jamlash',
        keyPoints: [
          'a > 0 qilib, ildizlarni topamiz va parabolani chizamiz.',
          '«> 0» — ildizlardan tashqarida, «< 0» — ildizlar orasida.',
          'D ≤ 0 da javobni grafikdan o‘qiymiz.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`$y = ax^2 + bx + c$ funksiya grafigi — parabola: $a > 0$ da tarmoqlari yuqoriga, $a < 0$ da pastga qaragan. Parabolaning $Ox$ o'qi bilan kesishish nuqtalari — $ax^2 + bx + c = 0$ tenglamaning ildizlari:
\[ x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}, \qquad D = b^2 - 4ac. \]
Masalan, $x^2 - 2x - 3 = 0$: $D = 4 + 12 = 16$, $\ x_1 = -1$, $\ x_2 = 3$. $D > 0$ da ikki nuqta, $D = 0$ da bitta (parabola o'qqa uchi bilan tegadi), $D < 0$ da kesishmaydi.`,
      steps: [
        {
          say: r`Salom! Bugun kvadrat tengsizliklarni yechishni o'rganamiz. Bizga ikki eski do'st kerak: parabola va kvadrat tenglama. Kvadrat funksiya grafigi parabola: a musbat bo'lsa tarmoqlari yuqoriga, manfiy bo'lsa pastga qaraydi. Parabola iks o'qini kvadrat tenglamaning ildizlarida kesadi.`,
          board: [
            { type: 'write', text: r`$y = ax^2 + bx + c$`, color: BLUE },
            { type: 'write', text: r`$a > 0$ — tarmoqlar yuqoriga, $\ a < 0$ — pastga` },
            {
              type: 'formula',
              latex: r`x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}, \quad D = b^2 - 4ac`,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Masalan, iks kvadrat ayiruv ikki iks ayiruv uch. Diskriminant — to'rt qo'shuv o'n ikki, o'n olti. Ildizlar minus bir va uch. Diskriminant musbat bo'lsa ikki nuqta, nol bo'lsa bitta — parabola o'qqa uchi bilan tegadi, manfiy bo'lsa umuman kesishmaydi.`,
          board: [
            { type: 'write', text: r`$x^2 - 2x - 3 = 0$: $\ D = 16$` },
            { type: 'write', text: r`$x_1 = -1$, $\ x_2 = 3$`, color: GREEN },
            { type: 'write', text: r`$D > 0$ — $2$ nuqta, $\ D = 0$ — $1$, $\ D < 0$ — yo'q` },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks kvadrat ayiruv besh iks qo'shuv olti teng nol tenglamaning ildizlarini toping. Viet teoremasi bilan tez topsa bo'ladi.`,
          board: [{ type: 'write', text: r`$x^2 - 5x + 6 = 0$`, color: RED }],
          check: {
            question: r`$x^2 - 5x + 6 = 0$ tenglamaning ildizlari:`,
            choices: [r`$2$ va $3$`, r`$-2$ va $-3$`, r`$1$ va $6$`, r`$-1$ va $6$`],
            answerIndex: 0,
            explanation: r`$x_1 + x_2 = 5$, $\ x_1 x_2 = 6$: $\ 2$ va $3$. Tekshiruv: $4 - 10 + 6 = 0$, $\ 9 - 15 + 6 = 0$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Yuqoriga otilgan to'pning $t$ sekunddan keyingi balandligi $h = -5t^2 + 20t$ (metr). To'p qancha vaqt davomida $15$ m dan yuqorida bo'ladi?
\end{example}
Shart: $-5t^2 + 20t > 15$. Bu tengsizlikda noma'lum kvadrat ko'rinishida qatnashadi — bu \textbf{kvadrat tengsizlik}: $ax^2 + bx + c > 0$ (yoki $<$, $\ge$, $\le$), $a \ne 0$. Uni chiziqli tengsizlik kabi yechib bo'lmaydi.`,
      steps: [
        {
          say: r`Endi hayotiy masala. To'p yuqoriga otildi, uning balandligi minus besh t kvadrat qo'shuv yigirma t metr. To'p qancha vaqt o'n besh metrdan baland uchadi? Shartni yozamiz: minus besh t kvadrat qo'shuv yigirma t o'n beshdan katta.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "To'p balandligi", color: BLUE },
            { type: 'formula', latex: r`h = -5t^2 + 20t` },
            { type: 'formula', latex: r`-5t^2 + 20t > 15` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bunday tengsizlikda noma'lum kvadratda qatnashadi — u kvadrat tengsizlik deyiladi. Uni chiziqli tengsizlikdagidek «iksni bir tomonga yig'ib» yechib bo'lmaydi. Bizga yangi g'oya kerak — va bu g'oya parabolada yashiringan. Javobni misollar qismida topamiz.`,
          board: [
            { type: 'write', text: r`$ax^2 + bx + c > 0$ $(<,\ \ge,\ \le)$, $\ a \ne 0$` },
            {
              type: 'write',
              text: 'Chiziqli usul ishlamaydi — parabola yordam beradi',
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$y = x^2 - 2x - 3$ grafigini chizamiz: nollari $-1$ va $3$, uchi $(1; -4)$. Grafikka qarab:
\begin{itemize}
\item parabola $Ox$ dan \emph{yuqorida} ($y > 0$), qachonki $x < -1$ yoki $x > 3$;
\item parabola $Ox$ dan \emph{pastda} ($y < 0$), qachonki $-1 < x < 3$;
\item $y = 0$ — faqat $x = -1$ va $x = 3$ da.
\end{itemize}
Demak, $x^2 - 2x - 3 > 0 \iff x \in (-\infty; -1) \cup (3; +\infty)$, $\ x^2 - 2x - 3 < 0 \iff x \in (-1; 3)$.`,
      steps: [
        {
          say: r`Keling, javobni grafikdan o'qishni o'rganamiz. Igrek teng iks kvadrat ayiruv ikki iks ayiruv uch parabolasini chizaman: nollari minus bir va uch, uchi bir, minus to'rt nuqtada. Kvadrat uchhadning ishorasi — parabolaning iks o'qidan yuqorida yoki pastda ekani.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x - 3', color: BLUE },
            { type: 'point', at: [-1, 0], label: '−1' },
            { type: 'point', at: [3, 0], label: '3' },
            { type: 'point', at: [1, -4], label: '(1; −4)' },
            { type: 'line', from: [-8, 0], to: [-1, 0], color: GREEN },
            { type: 'line', from: [3, 0], to: [8, 0], color: GREEN },
            { type: 'line', from: [-1, 0], to: [3, 0], color: RED },
          ],
        },
        {
          say: r`Qarang: minus birdan chapda va uchdan o'ngda parabola o'q ustida — u yerda uchhad musbat, yashil bilan belgiladim. Minus bir va uch orasida parabola o'q ostida — uchhad manfiy, qizil. Ana, butun sir shu: ildizlar o'qni bo'laklarga ajratadi, parabola esa har bo'lakdagi ishorani ko'rsatadi.`,
          board: [
            { type: 'write', text: r`$y > 0$: $\ x < -1$ yoki $x > 3$`, color: GREEN },
            { type: 'write', text: r`$y < 0$: $\ -1 < x < 3$`, color: RED },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Endi o'zingiz. Grafikka qarab, iks kvadrat ayiruv ikki iks ayiruv uch noldan kichik tengsizlikning yechimini tanlang. Qavslarga ham e'tibor bering: tengsizlik qat'iy.`,
          board: [{ type: 'write', text: r`$x^2 - 2x - 3 < 0$`, color: RED }],
          check: {
            question: r`$x^2 - 2x - 3 < 0$ tengsizlikning yechimi:`,
            choices: [
              r`$(-1; 3)$`,
              r`$(-\infty; -1) \cup (3; +\infty)$`,
              r`$(-3; 1)$`,
              r`$[-1; 3]$`,
            ],
            answerIndex: 0,
            explanation: r`Parabola $Ox$ dan pastda — ildizlar orasida: $-1 < x < 3$. $\ [-1; 3]$ noto'g'ri: $x = -1$ va $x = 3$ da uchhad $0$ ga teng, $0 < 0$ esa bajarilmaydi.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}
$a > 0$ bo'lsin.
\begin{enumerate}
\item $D > 0$, $x_1 < x_2$ — ildizlar. U holda $ax^2 + bx + c > 0 \iff x < x_1$ yoki $x > x_2$; $\ ax^2 + bx + c < 0 \iff x_1 < x < x_2$.
\item $D = 0$, $x_0$ — ildiz. U holda $ax^2 + bx + c = a(x - x_0)^2 \ge 0$: $\ \ > 0$ barcha $x \ne x_0$ da, $\ < 0$ hech qachon.
\item $D < 0$. U holda $ax^2 + bx + c > 0$ barcha $x$ da.
\end{enumerate}
\end{theorem}
\begin{proof}
1) $ax^2 + bx + c = a(x - x_1)(x - x_2)$. $x < x_1$ da ikkala qavs manfiy — ko'paytma musbat; $x_1 < x < x_2$ da birinchi qavs musbat, ikkinchisi manfiy — ko'paytma manfiy; $x > x_2$ da ikkala qavs musbat. $a > 0$ ishorani o'zgartirmaydi.

3) To'la kvadrat ajratamiz: $ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a}$. Birinchi qo'shiluvchi $\ge 0$, ikkinchisi $-\frac{D}{4a} > 0$ (chunki $D < 0$, $a > 0$). Yig'indi musbat.
\end{proof}`,
      steps: [
        {
          say: r`Endi kuzatuvimizni teorema qilib yozamiz va isbotlaymiz. a musbat va ikki ildiz bo'lsin. Kvadrat uchhadni a karra iks ayiruv iks bir karra iks ayiruv iks ikki deb yozamiz. Ishoralarni tekshiramiz. Iks bir dan chapda ikkala qavs manfiy — ko'paytma musbat. Ildizlar orasida bitta qavs manfiy — ko'paytma manfiy. Iks ikki dan o'ngda ikkalasi musbat.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`ax^2 + bx + c = a(x - x_1)(x - x_2)` },
            { type: 'line', from: [-7, -2], to: [7, -2] },
            { type: 'point', at: [-2, -2], label: 'x₁' },
            { type: 'point', at: [3, -2], label: 'x₂' },
            { type: 'point', at: [-5, -1], label: '(−)(−) = +' },
            { type: 'point', at: [0.5, -1], label: '(+)(−) = −' },
            { type: 'point', at: [5.5, -1], label: '(+)(+) = +' },
          ],
        },
        {
          say: r`Demak, qoida: a musbat bo'lsa, «noldan katta» — ildizlardan tashqarida, «noldan kichik» — ildizlar orasida. Buni oson eslash uchun parabolani ko'z oldingizga keltiring: tarmoqlar yuqorida, o'rtasi pastda.`,
          board: [
            { type: 'write', text: r`$a > 0$, $\ D > 0$:`, color: BLUE },
            { type: 'write', text: r`$> 0$: $\ x < x_1$ yoki $x > x_2$`, color: GREEN },
            { type: 'write', text: r`$< 0$: $\ x_1 < x < x_2$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Diskriminant nol bo'lsa, uchhad a karra iks ayiruv iks nol kvadrat — u hech qachon manfiy emas, faqat bitta nuqtada nol. Diskriminant manfiy bo'lsa, to'la kvadrat ajratamiz: kvadrat qo'shuv musbat son — doim musbat. Grafikda: parabola butunlay o'qdan yuqorida.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$D = 0$: $\ a(x - x_0)^2 \ge 0$`, color: BLUE },
            {
              type: 'formula',
              latex: r`D < 0:\ \ a\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a} > 0`,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 + 2*x + 5', color: GREEN },
            { type: 'write', text: r`$y = x^2 + 2x + 5$: $\ D = -16 < 0$`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz: iks kvadrat qo'shuv ikki iks qo'shuv besh noldan katta tengsizlikni yeching. Avval diskriminantni hisoblang, keyin grafikka qarang.`,
          board: [{ type: 'write', text: r`$x^2 + 2x + 5 > 0$`, color: RED }],
          check: {
            question: r`$x^2 + 2x + 5 > 0$ tengsizlikning yechimi:`,
            choices: ['Barcha haqiqiy sonlar', "Yechim yo'q", r`$x > -1$`, r`$x \ne -1$`],
            answerIndex: 0,
            explanation: r`$D = 4 - 20 = -16 < 0$, $\ a = 1 > 0$: parabola butunlay $Ox$ dan yuqorida. Yoki: $x^2 + 2x + 5 = (x + 1)^2 + 4 \ge 4 > 0$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[kvadrat tengsizlikni yechish]
\begin{enumerate}
\item Hamma hadlarni bir tomonga o'tkazamiz: $ax^2 + bx + c \vee 0$.
\item $a < 0$ bo'lsa, ikkala tomonni $-1$ ga ko'paytiramiz va tengsizlik belgisini \emph{teskarisiga} almashtiramiz.
\item $ax^2 + bx + c = 0$ ning ildizlarini topamiz.
\item Parabola eskizini chizamiz va kerakli qismini tanlaymiz.
\item Qat'iy tengsizlikda ($>$, $<$) ildizlar kirmaydi — qavs $( \ )$; noqat'iyda ($\ge$, $\le$) kiradi — qavs $[ \ ]$.
\end{enumerate}
\end{rule}
Masalan, $-x^2 + 4x \ge 0 \iff x^2 - 4x \le 0 \iff x(x - 4) \le 0 \iff 0 \le x \le 4$.`,
      steps: [
        {
          say: r`Endi algoritm. Birinchi — hamma narsani bir tomonga o'tkazamiz, o'ng tomonda nol qolsin. Ikkinchi — a manfiy bo'lsa, minus birga ko'paytiramiz va belgini teskarisiga almashtiramiz. Uchinchi — ildizlarni topamiz. To'rtinchi — parabola eskizi. Beshinchi — qavslar: qat'iy tengsizlikda ildizlar kirmaydi, noqat'iyda kiradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Algoritm', color: BLUE },
            { type: 'write', text: r`1) $ax^2 + bx + c \vee 0$` },
            { type: 'write', text: r`2) $a < 0$ → $\cdot(-1)$, belgi teskari!`, color: RED },
            { type: 'write', text: '3) ildizlar, 4) eskiz' },
            { type: 'write', text: r`5) $>,\ <$ → $(\ )$; $\ \ge,\ \le$ → $[\ ]$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Masalan, minus iks kvadrat qo'shuv to'rt iks noldan katta yoki teng. a manfiy — minus birga ko'paytiramiz: iks kvadrat ayiruv to'rt iks noldan kichik yoki teng. Belgi almashdi! Ildizlar nol va to'rt. Parabola tarmoqlari yuqoriga, bizga o'q ostidagi qism kerak — ildizlar orasi. Tengsizlik noqat'iy, ildizlar kiradi.`,
          board: [
            { type: 'write', text: r`$-x^2 + 4x \ge 0$ → $x^2 - 4x \le 0$`, color: BLUE },
            { type: 'write', text: r`$x(x - 4) = 0$: $\ x = 0$, $\ x = 4$` },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4*x', color: BLUE },
            { type: 'line', from: [0, 0], to: [4, 0], color: RED },
          ],
        },
        {
          say: r`Javobni o'zingiz yozing: qaysi oraliq va qanday qavslar bilan?`,
          board: [{ type: 'write', text: r`$-x^2 + 4x \ge 0$: javob?`, color: RED }],
          check: {
            question: r`$-x^2 + 4x \ge 0$ tengsizlikning yechimi:`,
            choices: [r`$[0; 4]$`, r`$(0; 4)$`, r`$(-\infty; 0] \cup [4; +\infty)$`, r`$[-4; 0]$`],
            answerIndex: 0,
            explanation: r`$x^2 - 4x \le 0$: ildizlar orasida, uchlari bilan — $[0; 4]$. Tekshiruv: $x = 2$ da $-4 + 8 = 4 \ge 0$. $\ (-\infty; 0] \cup [4; +\infty)$ — belgini almashtirishni unutish natijasi.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$x^2 - 7x + 10 \le 0$ ni yeching.
\end{example}
\begin{solution}
Ildizlar $2$ va $5$, $a > 0$: $\ 2 \le x \le 5$, ya'ni $[2; 5]$.
\end{solution}
\begin{example}
$2x^2 + x - 6 > 0$ ni yeching.
\end{example}
\begin{solution}
$D = 1 + 48 = 49$, $\ x_{1,2} = \frac{-1 \pm 7}{4}$: $\ x_1 = -2$, $\ x_2 = 1{,}5$. Javob: $(-\infty; -2) \cup (1{,}5; +\infty)$.
\end{solution}
\begin{example}
Darsning boshidagi to'p: $-5t^2 + 20t > 15$.
\end{example}
\begin{solution}
$-5$ ga bo'lamiz (belgi almashadi): $t^2 - 4t < -3$, $\ t^2 - 4t + 3 < 0$. Ildizlar $1$ va $3$: $\ 1 < t < 3$. To'p $3 - 1 = 2$ sekund davomida $15$ m dan yuqorida bo'ladi.
\end{solution}
\begin{example}
a) $x^2 - 6x + 9 > 0$; b) $x^2 - 6x + 9 \le 0$ ni yeching.
\end{example}
\begin{solution}
$x^2 - 6x + 9 = (x - 3)^2$. a) $(x - 3)^2 > 0 \iff x \ne 3$. b) $(x - 3)^2 \le 0 \iff x = 3$.
\end{solution}
\begin{example}[imtihon darajasi]
$y = \sqrt{12 + x - x^2}$ funksiyaning aniqlanish sohasini toping. Unda nechta butun son bor?
\end{example}
\begin{solution}
$12 + x - x^2 \ge 0 \iff x^2 - x - 12 \le 0$. Ildizlar: $-3$ va $4$. $\ D(y) = [-3; 4]$; butun sonlar $-3, -2, \ldots, 4$ — sakkizta.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: iks kvadrat ayiruv yetti iks qo'shuv o'n noldan kichik yoki teng. Ildizlar ikki va besh — Viet bo'yicha: yig'indisi yetti, ko'paytmasi o'n. a musbat, «noldan kichik» — ildizlar orasida, noqat'iy — uchlari bilan. Javob: ikkidan beshgacha kesma.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x^2 - 7x + 10 \le 0$`, color: BLUE },
            { type: 'write', text: r`$x_1 = 2$, $\ x_2 = 5$; $\ a > 0$` },
            { type: 'write', text: r`$x \in [2; 5]$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: ikki iks kvadrat qo'shuv iks ayiruv olti noldan katta. Diskriminant — bir qo'shuv qirq sakkiz, qirq to'qqiz. Ildizlar: minus bir plyus-minus yetti, bo'lingan to'rt. Ildizlarni toping, so'ng parabolaning qaysi qismi kerakligini aniqlang.`,
          board: [
            { type: 'write', text: r`2) $2x^2 + x - 6 > 0$`, color: BLUE },
            { type: 'formula', latex: r`D = 49, \quad x_{1,2} = \frac{-1 \pm 7}{4}` },
            { type: 'axes' },
            { type: 'plot', expr: '2*x^2 + x - 6', color: BLUE },
          ],
          check: {
            question: r`$2x^2 + x - 6 > 0$ tengsizlikning yechimi:`,
            choices: [
              r`$(-\infty; -2) \cup (1{,}5; +\infty)$`,
              r`$(-2; 1{,}5)$`,
              r`$(-\infty; -1{,}5) \cup (2; +\infty)$`,
              r`$(-1{,}5; 2)$`,
            ],
            answerIndex: 0,
            explanation: r`$x_1 = \frac{-8}{4} = -2$, $\ x_2 = \frac{6}{4} = 1{,}5$. $\ a > 0$, «$> 0$» — ildizlardan tashqarida. $\ -1{,}5$ va $2$ — formulada ishorani yo'qotish.`,
          },
        },
        {
          say: r`Uchinchisi — darsning boshidagi to'p. Minus beshga bo'lamiz — manfiy songa bo'lganimiz uchun belgi almashadi: t kvadrat ayiruv to'rt t qo'shuv uch noldan kichik. Ildizlar bir va uch. Javob: bir va uch sekund orasida. Demak, to'p ikki sekund davomida o'n besh metrdan baland uchadi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $-5t^2 + 20t > 15$ $\ \mid : (-5)$`, color: BLUE },
            { type: 'write', text: r`$t^2 - 4t + 3 < 0$ — belgi almashdi!`, color: RED },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4*x + 3', color: BLUE },
            { type: 'line', from: [1, 0], to: [3, 0], color: GREEN },
            { type: 'write', text: r`$1 < t < 3$: $\ 2$ sekund`, color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — diskriminant nol. Iks kvadrat ayiruv olti iks qo'shuv to'qqiz — bu iks ayiruv uchning kvadrati. Kvadrat noldan katta — iks uchdan boshqa hamma son. Kvadrat noldan kichik yoki teng — faqat iks uch, chunki kvadrat manfiy bo'lmaydi. Beshinchisi — imtihon darajasi: ildiz ostidagi ifoda manfiy bo'lmasligi kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $(x - 3)^2 > 0 \iff x \ne 3$`, color: BLUE },
            { type: 'write', text: r`$(x - 3)^2 \le 0 \iff x = 3$`, color: BLUE },
            { type: 'write', text: r`5) $y = \sqrt{12 + x - x^2}$`, color: BLUE },
            { type: 'write', text: r`$12 + x - x^2 \ge 0 \iff x^2 - x - 12 \le 0$` },
          ],
        },
        {
          say: r`Iks kvadrat ayiruv iks ayiruv o'n ikkining ildizlarini toping, aniqlanish sohasini yozing va undagi butun sonlarni sanang. Uchlarini ham hisobga oling!`,
          board: [{ type: 'write', text: r`$x^2 - x - 12 \le 0$: butun sonlar?`, color: RED }],
          check: {
            question: r`$y = \sqrt{12 + x - x^2}$ ning aniqlanish sohasida nechta butun son bor?`,
            choices: ['$8$', '$7$', '$6$', '$9$'],
            answerIndex: 0,
            explanation: r`Ildizlar $-3$ va $4$ ($9 + 3 - 12 = 0$, $\ 16 - 4 - 12 = 0$): $\ D(y) = [-3; 4]$. Butun sonlar: $-3, -2, -1, 0, 1, 2, 3, 4$ — sakkizta.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
«$x^2 < 9 \Rightarrow x < \pm 3$» yoki «$x < 3$» \emph{noto'g'ri}. $x^2 - 9 < 0$: ildizlar $\pm 3$, javob $-3 < x < 3$. Tekshiruv: $x = -5$ da $25 < 9$ bajarilmaydi.
\end{remark}
\begin{remark}[2-xato]
«$x^2 > 4 \Rightarrow x > 2$» — yarim javob. $x < -2$ ham yechim: $(-3)^2 = 9 > 4$. Javob: $x < -2$ yoki $x > 2$.
\end{remark}
\begin{remark}[3-xato]
«$D < 0$ — demak yechim yo'q» deb shoshilish. $D < 0$ da uchhad doim $a$ ning ishorasida: $x^2 + x + 1 > 0$ — barcha $x$; $\ x^2 + x + 1 < 0$ — yechim yo'q.
\end{remark}
\begin{remark}[4-xato]
$a < 0$ da $-1$ ga ko'paytirib, belgini almashtirmaslik; qat'iy tengsizlikda ildizlarni javobga kiritish.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — iks kvadrat to'qqizdan kichik bo'lsa, «iks plyus-minus uchdan kichik» deb yozish. Bunday yozuv ma'nosiz! Minus besh uchdan kichik, lekin uning kvadrati yigirma besh — to'qqizdan katta. To'g'ri javob: minus uch va uch orasida. Ikkinchisi — iks kvadrat to'rtdan katta bo'lsa, faqat «iks ikkidan katta» deyish. Minus uch ham yechim!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 < 9$: $\ x < \pm 3$ ✗`, color: RED },
            { type: 'write', text: r`$x^2 < 9 \iff -3 < x < 3$ ✓`, color: GREEN },
            { type: 'write', text: r`$x^2 > 4$: $\ x > 2$ ✗ (yarim javob)`, color: RED },
            { type: 'write', text: r`$x^2 > 4 \iff x < -2$ yoki $x > 2$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — diskriminant manfiy bo'lsa, o'ylamay «yechim yo'q» deb yozish. Javob belgiga bog'liq: parabola butunlay o'q ustida bo'lsa, «noldan katta» — hamma son, «noldan kichik» — hech nima. To'rtinchisi — a manfiy bo'lganda belgini almashtirmaslik. Har doim parabolani chizing — u aldamaydi.`,
          board: [
            {
              type: 'write',
              text: r`$D < 0$, $\ a > 0$: $\ > 0$ — barcha $x$; $\ < 0$ — yo'q`,
              color: BLUE,
            },
            { type: 'write', text: r`$a < 0$: $\cdot(-1)$ va belgini almashtiramiz`, color: RED },
            { type: 'write', text: 'Har doim parabolani chizing!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks kvadrat o'n oltidan katta yoki teng tengsizlikning yechimini tanlang. Bitta son qo'yib tekshirishni unutmang.`,
          board: [{ type: 'write', text: r`$x^2 \ge 16$`, color: RED }],
          check: {
            question: r`$x^2 \ge 16$ tengsizlikning yechimi:`,
            choices: [
              r`$x \ge 4$`,
              r`$[-4; 4]$`,
              r`$(-\infty; -4] \cup [4; +\infty)$`,
              r`$x \ge \pm 4$`,
            ],
            answerIndex: 2,
            explanation: r`$x^2 - 16 \ge 0$: ildizlar $\pm 4$, «$\ge 0$» — tashqarida, uchlari bilan. $\ x \ge 4$ — yarim javob: $x = -5$ da ham $25 \ge 16$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Kvadrat tengsizlikni $ax^2 + bx + c \vee 0$, $a > 0$ ko'rinishiga keltiramiz ($a < 0$ bo'lsa $-1$ ga ko'paytirib, belgini almashtiramiz).
\item $D > 0$: «$> 0$» — $x < x_1$ yoki $x > x_2$; «$< 0$» — $x_1 < x < x_2$.
\item $D = 0$: $a(x - x_0)^2$ — «$> 0$» da $x \ne x_0$, «$\le 0$» da $x = x_0$.
\item $D < 0$: uchhad doim musbat — «$> 0$» barcha $x$, «$< 0$» yechim yo'q.
\item Qat'iy tengsizlikda ildizlar kirmaydi, noqat'iyda kiradi.
\end{itemize}
\textbf{Keyingi mavzular:} intervallar usuli, kasr-ratsional tengsizliklar, tengsizliklar sistemasi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Kvadrat tengsizlikni yechish — parabolaga qarash. a ni musbat qilamiz, ildizlarni topamiz, eskiz chizamiz. «Noldan katta» — ildizlardan tashqarida, «noldan kichik» — ildizlar orasida. Diskriminant nol yoki manfiy bo'lsa, javobni grafikdan o'qiymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$a > 0$, $\ D > 0$:` },
            { type: 'write', text: r`$> 0$ — tashqarida, $\ < 0$ — orasida`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$D \le 0$ — grafikdan o'qiymiz` },
          ],
        },
        {
          say: r`Kvadrat tengsizliklar aniqlanish sohasi, parametrli masalalar va fizika masalalarida doim uchraydi. Keyingi darsda intervallar usulini o'rganamiz — u yuqori darajali va kasrli tengsizliklarni ham yechadi. Mashqlarda har safar parabolani chizing. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: intervallar usuli' },
            { type: 'write', text: 'Parabolani chizing — u aldamaydi!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
