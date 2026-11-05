import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 10-sinf. Tushuncha darsi: irratsional tenglamalar va chet ildizlar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s2',
  conceptId: 'g10-irrational-eq',
  locale: 'uz',
  grade: 10,
  plan: {
    title: 'Irratsional tenglamalar',
    objectives: [
      'Kvadratga ko‘tarish nega chet ildiz berishini tushuntira oladi',
      '√f(x) = g(x) ⇔ f(x) = g²(x), g(x) ≥ 0 teng kuchlilikni isbotlay va qo‘llay oladi',
      'Ikki radikalli tenglamani radikalni yolg‘izlab yecha oladi',
      'Yangi o‘zgaruvchi t = √x ≥ 0 kiritib yecha oladi',
      'Har doim ildizlarni shart yoki qo‘yib ko‘rish bilan tekshiradi',
    ],
    prerequisites: [
      'Arifmetik kvadrat ildiz va uning xossalari',
      'Kvadrat tenglama',
      'Qisqa ko‘paytirish formulalari',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: arifmetik kvadrat ildiz',
        goal: '√a ning ma’nosi va xossalarini yangilash',
        keyPoints: ['√a faqat a ≥ 0 da, √a ≥ 0', '(√a)² = a', '√(a²) = |a|'],
        exampleIdeas: ['√((−3)²) = 3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Ikkita ildiz chiqdi — biri yolg‘on',
        goal: 'Kvadratga ko‘tarishdan keyin ortiqcha ildiz paydo bo‘lishini ko‘rsatish',
        keyPoints: ['√(x + 7) = x − 5', 'x = 9 va x = 2', 'x = 2 da: 3 = −3 ?!'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Chet ildiz qayerdan keladi?',
        goal: 'a = b ⇒ a² = b², lekin teskarisi emas; grafikda ko‘rish',
        keyPoints: [
          'x = 3 → x² = 9: ±3',
          '√(x + 2) = x va −√(x + 2) = x birlashib ketadi',
          'y = ±√(x + 2) — parabola x + 2 = y²',
        ],
        exampleIdeas: ['√(x + 2) = x → x = 2'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Teng kuchli o‘tish',
        goal: '√f = g ⇔ f = g², g ≥ 0 ni isbotlash',
        keyPoints: ['√f = g ⇔ { f = g², g ≥ 0 }', 'f ≥ 0 sharti avtomatik', '√f = √g ⇔ f = g ≥ 0'],
        exampleIdeas: ['√(x − 1) = −2 — ildizi yo‘q'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Yechish usullari',
        goal: 'Algoritm; ikki radikal; yangi o‘zgaruvchi',
        keyPoints: [
          'Yolg‘izlash → shart → kvadrat → yechish → tekshirish',
          'x − 3√x − 4 = 0, t = √x ≥ 0',
        ],
        exampleIdeas: ['x + √x = 6 → x = 4'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Sodda → chet ildizli → ikki ildiz tengligi → ikki radikal → ikki marta kvadrat va chet ildiz',
        keyPoints: [
          '√(2x + 3) = 5',
          '√(x + 7) = x − 5',
          '√(3x + 1) = √(x + 5)',
          '√(x + 5) − √x = 1',
          '√(2x + 1) + √(x − 3) = 4',
        ],
        exampleIdeas: ['x = 11', 'x = 9', 'x = 2', 'x = 4', 'x = 4 (84 — chet)'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Tekshirmaslik, ildizlarni qo‘shish, ayirma kvadratini noto‘g‘ri ochish',
        keyPoints: ['x = 2 ni ham javobga yozish', '√a + √b = √(a + b) ✗', '(x − 5)² = x² − 25 ✗'],
        exampleIdeas: ['√(5 − x) = x + 1 → x = 1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Usulni jamlash',
        keyPoints: [
          '√f = g ⇔ f = g², g ≥ 0.',
          'Kvadratga ko‘tarish chet ildiz beradi — tekshiruv shart.',
          'Ikki radikal: yolg‘izlab, ikki marta kvadrat.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Manfiy bo'lmagan $a$ sonning \textbf{arifmetik kvadrat ildizi} $\sqrt{a}$ — kvadrati $a$ ga teng bo'lgan \emph{manfiy bo'lmagan} son. Demak:
\begin{itemize}
\item $\sqrt{a}$ faqat $a \ge 0$ da ma'noga ega;
\item har doim $\sqrt{a} \ge 0$;
\item $(\sqrt{a})^2 = a$ ($a \ge 0$), $\ \sqrt{a^2} = |a|$ (istalgan $a$).
\end{itemize}
Masalan, $\sqrt{(-3)^2} = \sqrt{9} = 3 = |-3|$, $-3$ emas.`,
      steps: [
        {
          say: r`Salom! Bugun noma'lum ildiz ostida turgan tenglamalarni — irratsional tenglamalarni yechamiz. Ularning sirli tomoni bor, va hammasi ildizning ta'rifidan kelib chiqadi. Eslaylik: a ning arifmetik kvadrat ildizi — kvadrati a ga teng bo'lgan manfiy bo'lmagan son. Ikki muhim shart: ildiz ostidagi son manfiy emas, ildizning o'zi ham manfiy emas.`,
          board: [
            { type: 'write', text: 'Arifmetik kvadrat ildiz', color: BLUE },
            { type: 'write', text: r`$\sqrt{a}$: $\ a \ge 0$ va $\sqrt{a} \ge 0$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\sqrt{16} = 4$, $-4$ emas` },
          ],
        },
        {
          say: r`Ikki formula. Ildizning kvadrati — ildiz ostidagi son: a manfiy bo'lmasa, ildiz a ning kvadrati a. Kvadratning ildizi esa — modul: a kvadratning ildizi a ning moduli. Masalan, minus uch kvadratining ildizi — to'qqizning ildizi, uch. Minus uch emas!`,
          board: [
            { type: 'formula', latex: r`(\sqrt{a})^2 = a \ (a \ge 0), \qquad \sqrt{a^2} = |a|` },
            { type: 'write', text: r`$\sqrt{(-3)^2} = \sqrt{9} = 3 = |-3|$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks minus beshga teng bo'lsa, iks kvadratning ildizi nechaga teng?`,
          board: [{ type: 'write', text: r`$x = -5$: $\ \sqrt{x^2} = \ ?$`, color: RED }],
          check: {
            question: r`$x = -5$ bo'lsa, $\sqrt{x^2}$ nechaga teng?`,
            choices: ['$-5$', '$5$', '$25$', 'ma’noga ega emas'],
            answerIndex: 1,
            explanation: r`$\sqrt{x^2} = |x| = |-5| = 5$. Ildiz ostida $x^2 = 25 \ge 0$ — ifoda ma'noga ega, qiymati esa manfiy bo'la olmaydi.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
$\sqrt{x + 7} = x - 5$ tenglamani yeching.
\end{example}
Ildizdan qutulish uchun ikkala tomonni kvadratga ko'taramiz:
\[ x + 7 = x^2 - 10x + 25, \qquad x^2 - 11x + 18 = 0, \qquad x_1 = 9, \ \ x_2 = 2. \]
Tekshiramiz. $x = 9$: $\sqrt{16} = 4 = 9 - 5$ ✓. $\ x = 2$: $\sqrt{9} = 3$, o'ng tomon esa $2 - 5 = -3$; $\ 3 \ne -3$ — $x = 2$ tenglamani qanoatlantirmaydi! Bunday son \textbf{chet ildiz} deyiladi. U qayerdan paydo bo'ldi?`,
      steps: [
        {
          say: r`Mana birinchi tenglama: iks qo'shuv yettining ildizi teng iks ayiruv besh. Ildizdan qutulish uchun ikkala tomonni kvadratga ko'taramiz. Chapda — iks qo'shuv yetti, o'ngda — iks ayiruv beshning kvadrati. Kvadrat tenglama chiqdi: iks kvadrat ayiruv o'n bir iks qo'shuv o'n sakkiz teng nol. Viet bo'yicha ildizlar — to'qqiz va ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\sqrt{x + 7} = x - 5` },
            { type: 'formula', latex: r`x + 7 = x^2 - 10x + 25` },
            { type: 'formula', latex: r`x^2 - 11x + 18 = 0 \;\Rightarrow\; x_1 = 9, \ \ x_2 = 2` },
          ],
        },
        {
          say: r`Endi ikkalasini tekshiramiz. To'qqizda: o'n oltining ildizi to'rt, o'ng tomonda ham to'rt — to'g'ri. Ikkida: to'qqizning ildizi uch, o'ng tomonda esa minus uch! Uch minus uchga teng emas. Demak, ikki — yolg'on ildiz, uni chet ildiz deyishadi. Biz hech qanday hisob xatosi qilmadik — u qayerdan paydo bo'ldi? Bu savol bugungi darsning markazi.`,
          board: [
            { type: 'write', text: r`$x = 9$: $\ \sqrt{16} = 4 = 9 - 5$ ✓`, color: GREEN },
            { type: 'write', text: r`$x = 2$: $\ \sqrt{9} = 3$, $\ 2 - 5 = -3$ ✗`, color: RED },
            { type: 'write', text: 'Chet ildiz — qayerdan?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Eng sodda misol: $x = 3$ tenglamaning bitta ildizi bor. Ikkala tomonni kvadratga ko'tarsak, $x^2 = 9$ — ikkita ildiz: $3$ va $-3$. Ya'ni $a = b \Rightarrow a^2 = b^2$, lekin $a^2 = b^2$ dan faqat $a = b$ \emph{yoki} $a = -b$ kelib chiqadi.

Shuning uchun $\sqrt{f(x)} = g(x)$ ni kvadratga ko'targanimizda, $-\sqrt{f(x)} = g(x)$ tenglamaning ildizlari ham qo'shilib ketadi: ikkalasi ham $f(x) = g^2(x)$ ga aylanadi. Grafikda: $y = \sqrt{x + 2}$ va $y = -\sqrt{x + 2}$ birgalikda $x + 2 = y^2$ parabolani tashkil qiladi. $y = x$ to'g'ri chiziq parabolani ikki nuqtada kesadi: $(2; 2)$ — yuqori tarmoqda (haqiqiy ildiz) va $(-1; -1)$ — pastki tarmoqda (chet ildiz).`,
      steps: [
        {
          say: r`Keling, eng sodda misolda ko'raylik. Iks teng uch — bitta ildiz. Ikkala tomonni kvadratga ko'taramiz: iks kvadrat teng to'qqiz — endi ikkita ildiz, uch va minus uch! Kvadratga ko'tarish ma'lumotni yo'qotadi: a teng b bo'lsa, kvadratlari teng, lekin kvadratlar teng bo'lsa, a teng b yoki a teng minus b. Ishora yo'qoladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x = 3$ → $x^2 = 9$ → $x = \pm 3$`, color: BLUE },
            {
              type: 'formula',
              latex: r`a = b \;\Rightarrow\; a^2 = b^2, \qquad a^2 = b^2 \;\Rightarrow\; a = \pm b`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi grafikda. Iks qo'shuv ikkining ildizi teng iks tenglamasini olaylik. Ko'k egri — ildiz grafigi, u faqat yuqorida. Kulrang — minus ildiz, pastki yarmi. Ikkalasi birgalikda yotgan parabolani hosil qiladi — kvadratga ko'targanda aynan shu parabola tenglamasini olamiz. Qizil to'g'ri chiziq iks parabolani ikki joyda kesadi: ikki, ikki nuqtada — ko'k tarmoqda, va minus bir, minus bir nuqtada — kulrang tarmoqda. Ikkinchisi — chet ildiz!`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'sqrt(x + 2)', color: BLUE },
            { type: 'plot', expr: '-sqrt(x + 2)', color: GRAY },
            { type: 'plot', expr: 'x', color: RED },
            { type: 'point', at: [2, 2], label: '(2; 2) ✓' },
            { type: 'point', at: [-1, -1], label: '(−1; −1) ✗' },
            { type: 'write', text: r`$\sqrt{x + 2} = x$ → $x + 2 = x^2$: $\ x = 2$ yoki $x = -1$` },
          ],
        },
        {
          say: r`Endi o'zingiz xulosa qiling. Iks qo'shuv ikkining ildizi teng iks tenglamasining ildizlari qaysilar? Grafikka qarang yoki har birini qo'yib tekshiring.`,
          board: [{ type: 'formula', latex: r`\sqrt{x + 2} = x` }],
          check: {
            question: r`$\sqrt{x + 2} = x$ tenglamaning ildizlari:`,
            choices: [r`$2$ va $-1$`, r`faqat $2$`, r`faqat $-1$`, 'ildizi yo‘q'],
            answerIndex: 1,
            explanation: r`$x = 2$: $\sqrt{4} = 2$ ✓. $\ x = -1$: $\sqrt{1} = 1 \ne -1$ — chet ildiz (u $-\sqrt{x + 2} = x$ ning ildizi).`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}
\[ \sqrt{f(x)} = g(x) \iff \begin{cases} f(x) = g^2(x), \\ g(x) \ge 0. \end{cases} \]
\end{theorem}
\begin{proof}
($\Rightarrow$) Agar $\sqrt{f(x)} = g(x)$ bo'lsa, $g(x) = \sqrt{f(x)} \ge 0$, kvadratga ko'tarsak, $f(x) = g^2(x)$.

($\Leftarrow$) Agar $f(x) = g^2(x)$ va $g(x) \ge 0$ bo'lsa, $f(x) \ge 0$ va $\sqrt{f(x)} = \sqrt{g^2(x)} = |g(x)| = g(x)$.
\end{proof}
E'tibor bering: $f(x) \ge 0$ shartini alohida yozish shart emas — u $f(x) = g^2(x)$ dan kelib chiqadi. Ikki ildiz tengligi uchun: $\sqrt{f(x)} = \sqrt{g(x)} \iff f(x) = g(x)$, $\ f(x) \ge 0$ (ikkalasidan bittasi yetarli). Natija: agar o'ng tomon manfiy bo'lsa, masalan $\sqrt{x - 1} = -2$, tenglamaning ildizi yo'q.`,
      steps: [
        {
          say: r`Endi aniq qoida. Ildiz f teng g tenglamasi quyidagi sistemaga teng kuchli: f teng g kvadrat va g katta yoki teng nol. Ikkinchi shart chet ildizlarni darhol chiqarib tashlaydi — ular aynan g manfiy bo'lgan joyda paydo bo'lardi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\sqrt{f(x)} = g(x) \iff \begin{cases} f(x) = g^2(x), \\ g(x) \ge 0 \end{cases}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Isbotlaymiz. Chapdan o'ngga: ildiz manfiy emas, demak g ham manfiy emas; kvadratga ko'tarsak, f teng g kvadrat. O'ngdan chapga: f teng g kvadrat bo'lsa, f manfiy emas, va f ning ildizi — g kvadratning ildizi, ya'ni g ning moduli. g manfiy bo'lmagani uchun modul g ning o'zi. Isbotlandi. Qarang: f katta yoki teng nol shartini alohida yozish shart emas, u o'zi bajariladi.`,
          board: [
            { type: 'write', text: r`$(\Rightarrow)$ $\ g = \sqrt{f} \ge 0$, $\ f = g^2$` },
            {
              type: 'write',
              text: r`$(\Leftarrow)$ $\ \sqrt{f} = \sqrt{g^2} = |g| = g$, chunki $g \ge 0$`,
            },
            { type: 'write', text: r`$f \ge 0$ — avtomatik ($f = g^2$)`, color: GREEN },
          ],
        },
        {
          say: r`Ikki ildiz tengligi ham sodda: f ning ildizi g ning ildiziga teng bo'lsa — f teng g, va ulardan biri manfiy emas. Muhim natija: ildiz manfiy songa teng bo'la olmaydi. Masalan, iks ayiruv birning ildizi teng minus ikki — hech qanday hisobsiz, ildizi yo'q.`,
          board: [
            { type: 'formula', latex: r`\sqrt{f(x)} = \sqrt{g(x)} \iff f(x) = g(x) \ge 0` },
            { type: 'write', text: r`$\sqrt{\dots} = -2$ → ildizi yo'q`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks ayiruv birning ildizi teng minus ikki tenglamasini kimdir kvadratga ko'tarib, iks teng besh deb topdi. To'g'rimi?`,
          board: [{ type: 'formula', latex: r`\sqrt{x - 1} = -2` }],
          check: {
            question: r`$\sqrt{x - 1} = -2$ tenglamaning yechimi:`,
            choices: [r`$x = 5$`, r`$x = 3$`, r`$x = -3$`, 'ildizi yo‘q'],
            answerIndex: 3,
            explanation: r`Ildiz manfiy bo'la olmaydi: $g(x) = -2 < 0$, shart bajarilmaydi. $x = 5$ — chet ildiz: $\sqrt{4} = 2 \ne -2$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[yechish algoritmi]
\begin{enumerate}
\item Radikalni bir tomonda yolg'izlang: $\sqrt{f(x)} = g(x)$.
\item Shartni yozing: $g(x) \ge 0$.
\item Ikkala tomonni kvadratga ko'taring va hosil bo'lgan tenglamani yeching.
\item Ildizlarni shart bo'yicha (yoki dastlabki tenglamaga qo'yib) tekshiring.
\end{enumerate}
\end{rule}
\textbf{Ikki radikal.} $\sqrt{A} \pm \sqrt{B} = c$ ko'rinishida avval bitta radikalni yolg'izlaymiz, kvadratga ko'taramiz; qolgan radikalni yana yolg'izlab, yana kvadratga ko'taramiz. Oxirida — albatta qo'yib tekshirish.

\textbf{Yangi o'zgaruvchi.} Tenglamada $x$ va $\sqrt{x}$ bo'lsa, $t = \sqrt{x} \ge 0$ deymiz: $x - 3\sqrt{x} - 4 = 0 \Rightarrow t^2 - 3t - 4 = 0$, $\ t = 4$ yoki $t = -1$. $t \ge 0$ bo'lgani uchun $t = 4$, $\ x = 16$.`,
      steps: [
        {
          say: r`Endi ish tartibi. Birinchi: radikalni bir tomonda yolg'izlang — ildiz yolg'iz qolsin. Ikkinchi: o'ng tomon manfiy emas, degan shartni yozing. Uchinchi: kvadratga ko'tarib, yeching. To'rtinchi: ildizlarni shart bo'yicha tekshiring. Tenglamada ikkita ildiz bo'lsa, bittasini yolg'izlab, ikki marta kvadratga ko'taramiz — bu holda qo'yib tekshirish eng ishonchli yo'l.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Radikalni yolg‘izlash', color: BLUE },
            { type: 'write', text: r`2) Shart: $g(x) \ge 0$`, color: RED },
            { type: 'write', text: '3) Kvadratga ko‘tarish, yechish' },
            { type: 'write', text: '4) Tekshirish!', color: GREEN },
            { type: 'box', color: BLUE },
            {
              type: 'write',
              text: r`Ikki radikal: yolg'izla → kvadrat → yana yolg'izla → kvadrat`,
              color: GRAY,
            },
          ],
        },
        {
          say: r`Yana bir usul — yangi o'zgaruvchi. Iks ayiruv uch ildiz iks ayiruv to'rt teng nol. Bu yerda iks ham, ildiz iks ham bor. Te teng ildiz iks deymiz — te manfiy emas, iks esa te kvadrat. Kvadrat tenglama chiqadi: te kvadrat ayiruv uch te ayiruv to'rt teng nol, te — to'rt yoki minus bir. Minus bir — te uchun mumkin emas. Te teng to'rt, iks — o'n olti.`,
          board: [
            { type: 'formula', latex: r`x - 3\sqrt{x} - 4 = 0, \qquad t = \sqrt{x} \ge 0` },
            {
              type: 'formula',
              latex: r`t^2 - 3t - 4 = 0 \;\Rightarrow\; t = 4 \ \ (t = -1 < 0 \text{ mos emas})`,
            },
            { type: 'write', text: r`$\sqrt{x} = 4$ → $x = 16$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz: iks qo'shuv ildiz iks teng olti. Yangi o'zgaruvchi kiriting va te uchun shartni unutmang.`,
          board: [{ type: 'formula', latex: r`x + \sqrt{x} = 6` }],
          check: {
            question: r`$x + \sqrt{x} = 6$ tenglamaning yechimi:`,
            choices: [r`$x = 4$`, r`$x = 9$`, r`$x = 4$ va $x = 9$`, r`$x = 2$`],
            answerIndex: 0,
            explanation: r`$t = \sqrt{x} \ge 0$: $t^2 + t - 6 = 0$, $t = 2$ yoki $t = -3$ (✗). $\sqrt{x} = 2$, $x = 4$. Tekshiruv: $4 + 2 = 6$ ✓. ($x = 9$ — $t = -3$ ni kvadratga ko'tarish xatosi: $9 + 3 = 12 \ne 6$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\sqrt{2x + 3} = 5$.
\end{example}
\begin{solution}
O'ng tomon musbat. $2x + 3 = 25$, $\ x = 11$.
\end{solution}
\begin{example}
$\sqrt{x + 7} = x - 5$.
\end{example}
\begin{solution}
Shart: $x - 5 \ge 0$, ya'ni $x \ge 5$. $x^2 - 11x + 18 = 0$, $x = 9$ yoki $x = 2$; shartni faqat $x = 9$ qanoatlantiradi.
\end{solution}
\begin{example}
$\sqrt{3x + 1} = \sqrt{x + 5}$.
\end{example}
\begin{solution}
$3x + 1 = x + 5$, $\ x = 2$; $\ x + 5 = 7 \ge 0$ ✓. Javob: $x = 2$.
\end{solution}
\begin{example}
$\sqrt{x + 5} - \sqrt{x} = 1$.
\end{example}
\begin{solution}
$\sqrt{x + 5} = 1 + \sqrt{x}$. Kvadrat: $x + 5 = 1 + 2\sqrt{x} + x$, $\ \sqrt{x} = 2$, $\ x = 4$. Tekshiruv: $3 - 2 = 1$ ✓.
\end{solution}
\begin{example}[imtihon darajasi]
$\sqrt{2x + 1} + \sqrt{x - 3} = 4$.
\end{example}
\begin{solution}
$\sqrt{2x + 1} = 4 - \sqrt{x - 3}$. Kvadrat: $2x + 1 = 16 - 8\sqrt{x - 3} + x - 3$, $\ 8\sqrt{x - 3} = 12 - x$ (shart: $x \le 12$). Yana kvadrat: $64(x - 3) = 144 - 24x + x^2$, $\ x^2 - 88x + 336 = 0$, $\ D = 7744 - 1344 = 6400$, $\ x = \frac{88 \pm 80}{2}$: $x = 84$ yoki $x = 4$. $x = 84 > 12$ — chet ildiz ($\sqrt{169} + \sqrt{81} = 22 \ne 4$). $x = 4$: $\sqrt{9} + \sqrt{1} = 4$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi eng oddiy: ikki iks qo'shuv uchning ildizi teng besh. O'ng tomon musbat — shart bajarilgan. Kvadratga ko'taramiz: ikki iks qo'shuv uch teng yigirma besh, iks — o'n bir. Tekshiruv: yigirma beshning ildizi besh. To'g'ri.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`1)\ \ \sqrt{2x + 3} = 5 \;\Rightarrow\; 2x + 3 = 25 \;\Rightarrow\; x = 11`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — darsning boshidagi tenglama, endi to'g'ri usul bilan. Avval shart: iks ayiruv besh manfiy emas, ya'ni iks kamida besh. Kvadratga ko'tarib, to'qqiz va ikkini topgan edik. Shartga qarab javobni tanlang.`,
          board: [
            { type: 'formula', latex: r`2)\ \ \sqrt{x + 7} = x - 5, \qquad x - 5 \ge 0` },
            { type: 'write', text: r`$x^2 - 11x + 18 = 0$: $\ x = 9$ yoki $x = 2$` },
          ],
          check: {
            question: r`$\sqrt{x + 7} = x - 5$ tenglamaning yechimi:`,
            choices: [r`$x = 9$ va $x = 2$`, r`$x = 2$`, r`$x = 9$`, 'ildizi yo‘q'],
            answerIndex: 2,
            explanation: r`Shart $x \ge 5$: $x = 9$ mos, $x = 2$ mos emas. Tekshiruv: $\sqrt{16} = 4 = 9 - 5$ ✓.`,
          },
        },
        {
          say: r`Uchinchisi — ikki ildiz tengligi. Uch iks qo'shuv birning ildizi teng iks qo'shuv beshning ildizi. Ildiz ostidagi ifodalarni tenglaymiz: uch iks qo'shuv bir teng iks qo'shuv besh, iks — ikki. Ildiz ostidagi ifoda manfiy emasligini tekshiramiz: yetti — yaxshi. To'rtinchisi — ikki radikal: iks qo'shuv beshning ildizi ayiruv ildiz iks teng bir. Bitta radikalni yolg'izlaymiz va kvadratga ko'taramiz: iks qisqaradi, ildiz iks — ikki, iks — to'rt.`,
          board: [
            {
              type: 'formula',
              latex: r`3)\ \ 3x + 1 = x + 5 \;\Rightarrow\; x = 2, \quad x + 5 = 7 \ge 0 \ \checkmark`,
            },
            { type: 'formula', latex: r`4)\ \ \sqrt{x + 5} = 1 + \sqrt{x}` },
            {
              type: 'formula',
              latex: r`x + 5 = 1 + 2\sqrt{x} + x \;\Rightarrow\; \sqrt{x} = 2 \;\Rightarrow\; x = 4`,
            },
            {
              type: 'write',
              text: r`Tekshiruv: $\sqrt{9} - \sqrt{4} = 3 - 2 = 1$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Va imtihon darajasidagi tenglama: ikki iks qo'shuv birning ildizi qo'shuv iks ayiruv uchning ildizi teng to'rt. Birinchi radikalni yolg'izlab kvadratga ko'taramiz: sakkiz ildiz iks ayiruv uch teng o'n ikki ayiruv iks. Bu yerda shart paydo bo'ldi — iks o'n ikkidan oshmasin. Yana kvadratga ko'taramiz va kvadrat tenglama olamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`5)\ \ \sqrt{2x + 1} + \sqrt{x - 3} = 4` },
            { type: 'formula', latex: r`2x + 1 = 16 - 8\sqrt{x - 3} + x - 3` },
            { type: 'formula', latex: r`8\sqrt{x - 3} = 12 - x, \qquad x \le 12` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ikkinchi marta kvadratga ko'taramiz: oltmish to'rt karra iks ayiruv uch teng o'n ikki ayiruv iksning kvadrati. Soddalashtirsak: iks kvadrat ayiruv sakson sakkiz iks qo'shuv uch yuz o'ttiz olti teng nol. Diskriminant — olti ming to'rt yuz, ildizi sakson. Iks — sakson to'rt yoki to'rt. Endi shartni va tekshiruvni qo'llang.`,
          board: [
            { type: 'formula', latex: r`64(x - 3) = 144 - 24x + x^2` },
            {
              type: 'formula',
              latex: r`x^2 - 88x + 336 = 0, \quad D = 6400, \quad x = \frac{88 \pm 80}{2}`,
            },
          ],
          check: {
            question: r`$\sqrt{2x + 1} + \sqrt{x - 3} = 4$ tenglamaning yechimi:`,
            choices: [r`$x = 4$ va $x = 84$`, r`$x = 84$`, r`$x = 4$`, 'ildizi yo‘q'],
            answerIndex: 2,
            explanation: r`$x = 84 > 12$ — chet ildiz: $\sqrt{169} + \sqrt{81} = 13 + 9 = 22 \ne 4$. $\ x = 4$: $\sqrt{9} + \sqrt{1} = 3 + 1 = 4$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Tekshirmasdan javob yozish: $\sqrt{x + 7} = x - 5$ da «$x = 9$; $x = 2$» \emph{noto'g'ri}. Kvadratga ko'tarish teng kuchli o'tish emas — $g(x) \ge 0$ shart yoki qo'yib ko'rish shart.
\end{remark}
\begin{remark}[2-xato]
«$\sqrt{a} + \sqrt{b} = \sqrt{a + b}$» \emph{noto'g'ri}: $\sqrt{9} + \sqrt{16} = 7$, $\ \sqrt{25} = 5$. Shuningdek, $\sqrt{a + b}$ ni «hadlab» ildizdan chiqarib bo'lmaydi.
\end{remark}
\begin{remark}[3-xato]
Ayirma kvadratini noto'g'ri ochish: «$(x - 5)^2 = x^2 - 25$» \emph{noto'g'ri}, to'g'risi $x^2 - 10x + 25$. Ikki radikalli tenglamada ham $(1 + \sqrt{x})^2 = 1 + 2\sqrt{x} + x$ — o'rtadagi had kerak.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi va eng keng tarqalgani — tekshirmasdan javob yozish. Kvadratga ko'tarish teng kuchli o'tish emas — bunda chet ildizlar qo'shiladi. Shuning uchun yo shartni yozamiz, yo ildizlarni qo'yib ko'ramiz. Ikkinchi xato — ildizlarni qo'shish: to'qqizning ildizi qo'shuv o'n oltining ildizi — yetti, yigirma beshning ildizi esa besh. Teng emas!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`«$x = 9$; $x = 2$» — tekshiruvsiz ✗`, color: RED },
            {
              type: 'write',
              text: r`$\sqrt{f} = g$: shart $g \ge 0$ yoki qo'yib ko'rish`,
              color: GREEN,
            },
            { type: 'write', text: r`$\sqrt{9} + \sqrt{16} = 7 \ne \sqrt{25} = 5$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — kvadratga ko'targanda ayirma kvadratini noto'g'ri ochish. Iks ayiruv beshning kvadrati — iks kvadrat ayiruv yigirma besh emas, o'rtada minus o'n iks bor. Ikki radikalli tenglamada ham bir qo'shuv ildiz iksning kvadratida o'rtadagi ikki ildiz iks juda muhim — usiz yechim yo'qoladi.`,
          board: [
            { type: 'write', text: r`$(x - 5)^2 = x^2 - 25$ ✗`, color: RED },
            {
              type: 'formula',
              latex: r`(x - 5)^2 = x^2 - 10x + 25, \qquad (1 + \sqrt{x})^2 = 1 + 2\sqrt{x} + x`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Besh ayiruv iksning ildizi teng iks qo'shuv bir. Kvadratga ko'tarib, shartni qo'llang.`,
          board: [{ type: 'formula', latex: r`\sqrt{5 - x} = x + 1` }],
          check: {
            question: r`$\sqrt{5 - x} = x + 1$ tenglamaning yechimi:`,
            choices: [r`$x = 1$ va $x = -4$`, r`$x = -4$`, 'ildizi yo‘q', r`$x = 1$`],
            answerIndex: 3,
            explanation: r`$5 - x = x^2 + 2x + 1$, $\ x^2 + 3x - 4 = 0$, $\ x = 1$ yoki $x = -4$. Shart $x + 1 \ge 0$: faqat $x = 1$ ($\sqrt{4} = 2$ ✓); $x = -4$ da $\sqrt{9} = 3 \ne -3$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\sqrt{f(x)} = g(x) \iff f(x) = g^2(x)$, $\ g(x) \ge 0$.
\item $\sqrt{f(x)} = \sqrt{g(x)} \iff f(x) = g(x) \ge 0$.
\item Kvadratga ko'tarish chet ildiz qo'shadi ($a^2 = b^2 \Rightarrow a = \pm b$) — shart yoki tekshiruv majburiy.
\item Ikki radikal: yolg'izlab, ikki marta kvadratga ko'tarish; $x$ va $\sqrt{x}$ bo'lsa — $t = \sqrt{x} \ge 0$.
\end{itemize}
\textbf{Keyingi mavzular:} irratsional tengsizliklar, ko'rsatkichli va logarifmik tenglamalar (ularda ham aniqlanish sohasi tekshiriladi).`,
      steps: [
        {
          say: r`Xulosa qilamiz. Irratsional tenglamani yechishda radikalni yolg'izlaymiz va kvadratga ko'taramiz. Lekin kvadratga ko'tarish ishorani yo'qotadi va chet ildizlar qo'shadi. Shuning uchun o'ng tomon manfiy emas degan shartni yozamiz yoki har bir ildizni qo'yib tekshiramiz. Ikki radikal bo'lsa — ikki marta kvadratga ko'taramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\sqrt{f(x)} = g(x) \iff f(x) = g^2(x),\ \ g(x) \ge 0` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Kvadrat → chet ildiz → tekshiruv!', color: GREEN },
            { type: 'write', text: r`$x$ va $\sqrt{x}$ → $t = \sqrt{x} \ge 0$` },
          ],
        },
        {
          say: r`Bu fikr — har bir o'zgartirish teng kuchlimi, deb so'rash — logarifmik va ko'rsatkichli tenglamalarda ham, tengsizliklarda ham kerak bo'ladi. Milliy sertifikatda chet ildiz eng ko'p uchraydigan tuzoq: javoblarda u albatta bo'ladi. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: irratsional tengsizliklar, logarifmik tenglamalar' },
            { type: 'write', text: 'Har o‘tish teng kuchlimi?', color: GREEN },
          ],
        },
      ],
    },
  ],
};
