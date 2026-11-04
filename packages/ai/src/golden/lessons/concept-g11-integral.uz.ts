import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 11-sinf. Tushuncha darsi: boshlang'ich funksiya, integral va egri chiziqli trapetsiya yuzi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s2',
  conceptId: 'g11-integral',
  locale: 'uz',
  grade: 11,
  plan: {
    title: "Boshlang'ich funksiya, integral va yuza",
    objectives: [
      "Boshlang'ich funksiya ta'rifini biladi va barcha boshlang'ichlar F(x) + C ko'rinishda ekanini asoslay oladi",
      "Boshlang'ichlar jadvali va integrallash qoidalarini qo'llay oladi",
      "Berilgan nuqtadan o'tuvchi boshlang'ich funksiyani topa oladi",
      'Nyuton–Leybnits formulasini tushuntira oladi va aniq integralni hisoblay oladi',
      'Egri chiziqli trapetsiya va ikki chiziq bilan chegaralangan figura yuzini hisoblay oladi',
    ],
    prerequisites: [
      'Hosila va hosilalar jadvali',
      'Murakkab funksiya hosilasi',
      'Kvadrat funksiya grafigi',
      'Trigonometrik funksiyalar qiymatlari',
    ],
    durationMin: 36,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: hosilalar',
        goal: 'Hosilalar jadvalini yangilash — integral uning teskarisi',
        keyPoints: ["(x³)' = 3x²", "(sin x)' = cos x", "(C)' = 0"],
        exampleIdeas: ["(x² + 5)' = 2x"],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Teskari masala',
        goal: "Tezlik bo'yicha yo'lni va egri chiziq ostidagi yuzani topish zaruratini ko'rsatish",
        keyPoints: ['v(t) = 2t bo‘lsa, yo‘l qancha?', 'y = x² ostidagi yuza — ko‘pburchak emas'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Hosilasi berilgan funksiyani izlaymiz',
        goal: "F' = f ni tanlash va javob bitta emasligini (+C) payqash",
        keyPoints: [
          '2x → x²',
          '3x² → x³',
          'cos x → sin x',
          'x², x² + 2, x² − 2 — hammasining hosilasi 2x',
        ],
        exampleIdeas: ['4x³ → x⁴ + C'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Boshlang'ich funksiya va aniqmas integral",
        goal: "Ta'rif, umumiy ko'rinish F + C, jadval va qoidalar",
        keyPoints: [
          "F'(x) = f(x)",
          "Barcha boshlang'ichlar F(x) + C (isbot: (F − G)' = 0)",
          '∫xⁿ dx = xⁿ⁺¹/(n + 1) + C, ∫sin x dx = −cos x + C, ∫cos x dx = sin x + C',
          '∫f(kx + b)dx = F(kx + b)/k + C',
        ],
        exampleIdeas: ['∫(6x² − 2x)dx = 2x³ − x² + C'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Nyuton–Leybnits formulasi va yuza',
        goal: 'Egri chiziqli trapetsiya yuzini F(b) − F(a) orqali hisoblash va uni asoslash; yuza hisoblash algoritmi',
        keyPoints: [
          'Egri chiziqli trapetsiya',
          "S(x) — yuza funksiyasi, S'(x) = f(x)",
          '∫ₐᵇ f(x)dx = F(b) − F(a)',
          'Algoritm: chizma → chegaralar → yuqori − pastki → F(b) − F(a)',
        ],
        exampleIdeas: ['∫₀² x² dx = 8/3', '∫₀¹ x² dx = 1/3', '∫₋₂² (4 − x²)dx = 32/3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Aniqmas integral → nuqtadan o‘tuvchi boshlang‘ich → aniq integral → ikki chiziq orasidagi yuza',
        keyPoints: [
          '∫(3x² + 4x − 5)dx',
          'f = 2x + 1, F(1) = 5',
          '∫₀^π sin x dx',
          'y = x² va y = x + 2 orasidagi yuza',
          '∫(2x + 1)⁴ dx',
        ],
        exampleIdeas: ['x³ + 2x² − 5x + C', 'x² + x + 3', '2', '9/2', '(2x + 1)⁵/10 + C'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Integrallashdagi tipik xatolarni tushunish',
        keyPoints: [
          '+C ni unutish',
          'Integral o‘rniga hosila olish',
          'Ox dan pastdagi qismda integralni yuza deb olish',
        ],
        exampleIdeas: ['∫₀^{2π} sin x dx = 0, lekin yuza 4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy formulalarni jamlash',
        keyPoints: [
          "F' = f bo'lsa, F — f ning boshlang'ichi; barcha boshlang'ichlar F + C.",
          'Nyuton–Leybnits: ∫ₐᵇ f(x)dx = F(b) − F(a).',
          'Yuza: S = ∫ₐᵇ (yuqori − pastki) dx; f < 0 bo‘lgan qism alohida olinadi.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Asosiy hosilalar:
\[ (C)' = 0, \quad (x^n)' = nx^{n-1}, \quad (\sin x)' = \cos x, \quad (\cos x)' = -\sin x, \quad \left(\frac{1}{x}\right)' = -\frac{1}{x^2}. \]
\begin{example}
$(x^3)' = 3x^2$, $\ (x^2 + 5)' = 2x$, $\ (\sin 2x)' = 2\cos 2x$.
\end{example}
Bugungi darsda teskari savolni beramiz: hosilasi \emph{ma'lum} bo'lgan funksiyaning o'zini qanday topamiz?`,
      steps: [
        {
          say: r`Salom! Bugun analizning ikkinchi buyuk g'oyasi — integral bilan tanishamiz. U hosilaning teskarisi, shuning uchun avval hosilalarni eslaylik. Iks kubning hosilasi — uch iks kvadrat, sinus iksning hosilasi — kosinus iks, sonning hosilasi — nol.`,
          board: [
            { type: 'write', text: 'Hosilalar', color: BLUE },
            {
              type: 'formula',
              latex: r`(x^n)' = nx^{n-1}, \quad (\sin x)' = \cos x, \quad (C)' = 0`,
            },
            { type: 'write', text: r`$(x^3)' = 3x^2$, $\ (x^2 + 5)' = 2x$` },
          ],
        },
        {
          say: r`Qarang: iks kvadrat qo'shuv beshning hosilasi ham ikki iks — besh yo'qolib ketdi, chunki sonning hosilasi nol. Bu kichik kuzatish bugun juda muhim bo'ladi. Endi teskari savol: hosilasi berilgan funksiyaning o'zini qanday topamiz?`,
          board: [
            { type: 'write', text: r`$(x^2)' = (x^2 + 5)' = (x^2 - 7)' = 2x$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Quyidagi funksiyalardan qaysi birining hosilasi ikki iksga teng?`,
          board: [{ type: 'write', text: r`$F'(x) = 2x$, $\ F = \ ?$`, color: RED }],
          check: {
            question: r`Qaysi funksiyaning hosilasi $2x$ ga teng?`,
            choices: [r`$2x^2$`, r`$x^2 + 5$`, r`$2$`, r`$x^3$`],
            answerIndex: 1,
            explanation: r`$(x^2 + 5)' = 2x + 0 = 2x$. $(2x^2)' = 4x$, $(x^3)' = 3x^2$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Jismning tezligi $v(t) = 2t$ (m/s). U dastlabki $3$ sekundda qancha yo'l bosadi?
\end{example}
Tezlik o'zgarmas bo'lganda yo'l $s = vt$. Bu yerda tezlik o'zgarib turadi. Lekin biz bilamizki, yo'lning hosilasi tezlik: $s'(t) = v(t)$. Demak, \emph{hosilasi} $2t$ bo'lgan funksiyani topish kerak.
\begin{example}
$y = x^2$ parabola, $Ox$ o'qi va $x = 2$ to'g'ri chiziq bilan chegaralangan figura yuzi qancha?
\end{example}
Bu figura ko'pburchak emas — uning yuzini geometriya formulalari bilan topib bo'lmaydi. Ikkala savolga ham bir xil vosita — integral javob beradi.`,
      steps: [
        {
          say: r`Endi ikkita savol. Birinchisi: jismning tezligi ikki t ga teng, ya'ni u tezlashmoqda. Dastlabki uch sekundda qancha yo'l bosadi? Tezlik o'zgarmas bo'lsa, tezlikni vaqtga ko'paytirardik. Bu yerda bunday qilib bo'lmaydi. Lekin yo'lning hosilasi tezlik ekanini bilamiz!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $v(t) = 2t$, $\ s(3) = \ ?$`, color: BLUE },
            { type: 'write', text: r`Ma'lum: $s'(t) = v(t)$` },
            { type: 'write', text: r`Hosilasi $2t$ bo'lgan $s(t)$ ni topish kerak`, color: RED },
          ],
        },
        {
          say: r`Ikkinchi savol: parabola, iks o'qi va iks teng ikki chizig'i bilan chegaralangan figuraning yuzi. Bu ko'pburchak emas — uchburchak yoki trapetsiya formulasi ishlamaydi. Bu ikki savol bir-biriga juda bog'liq ekan — bugun buni ko'ramiz.`,
          board: [
            { type: 'write', text: r`2) $y = x^2$ ostidagi yuza, $0 \le x \le 2$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [2, 0], to: [2, 4], color: RED },
            { type: 'point', at: [2, 4], label: '(2; 4)' },
            { type: 'write', text: 'Ko‘pburchak emas — formula yo‘q!', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Hosilasi berilgan funksiyani «teskari» jadval bo'yicha izlaymiz:
\begin{itemize}
\item hosilasi $2x$ bo'lgan funksiya: $x^2$;
\item hosilasi $3x^2$ bo'lgan funksiya: $x^3$;
\item hosilasi $\cos x$ bo'lgan funksiya: $\sin x$.
\end{itemize}
Lekin $x^2 + 2$, $x^2 - 2$, $x^2 + 100$ ning ham hosilasi $2x$. Javob \textbf{bitta emas}: $x^2 + C$, bunda $C$ — istalgan son. Grafikda bu funksiyalar bir-biridan $Oy$ o'qi bo'ylab siljitish bilan farq qiladi — har bir $x$ da ularning urinmalari parallel.`,
      steps: [
        {
          say: r`Keling, teskari savolni o'zimiz yechamiz. Hosilasi ikki iks bo'lgan funksiya — iks kvadrat. Hosilasi uch iks kvadrat — iks kub. Hosilasi kosinus iks — sinus iks. Lekin kutib turing: iks kvadrat qo'shuv ikki, iks kvadrat ayiruv ikkining hosilasi ham ikki iks!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$F' = 2x \Rightarrow F = x^2$`, color: BLUE },
            { type: 'write', text: r`$F' = 3x^2 \Rightarrow F = x^3$`, color: BLUE },
            { type: 'write', text: r`$F' = \cos x \Rightarrow F = \sin x$`, color: BLUE },
          ],
        },
        {
          say: r`Demak, javob bitta emas — cheksiz ko'p! Ularning hammasi iks kvadrat qo'shuv C ko'rinishida, C — istalgan son. Grafikda bu parallel siljigan parabolalar oilasi. Har bir iks da ularning qiyaligi bir xil — ikki iks.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: 'x^2 + 2', color: GREEN },
            { type: 'plot', expr: 'x^2 - 2', color: GRAY },
            { type: 'write', text: r`$F(x) = x^2 + C$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz: hosilasi to'rt iks kub bo'lgan barcha funksiyalarni toping. Qaysi darajaning hosilasi to'rt iks kub beradi?`,
          board: [{ type: 'write', text: r`$F'(x) = 4x^3$, $\ F = \ ?$`, color: RED }],
          check: {
            question: r`Hosilasi $4x^3$ bo'lgan barcha funksiyalar:`,
            choices: [r`$12x^2 + C$`, r`$x^4 + C$`, r`$4x^4 + C$`, r`$x^4$`],
            answerIndex: 1,
            explanation: r`$(x^4 + C)' = 4x^3$. Faqat $x^4$ deyish — oilaning bitta a'zosini aytish.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Agar $I$ oraliqdagi barcha $x$ uchun $F'(x) = f(x)$ bo'lsa, $F$ funksiya $f$ ning $I$ dagi \textbf{boshlang'ich funksiyasi} deyiladi.
\end{definition}
\begin{theorem}
$F$ — $f$ ning boshlang'ichi bo'lsa, $f$ ning barcha boshlang'ichlari $F(x) + C$ ko'rinishida bo'ladi.
\end{theorem}
\begin{proof}
$(F + C)' = F' = f$ — bular boshlang'ich. Aksincha, $G$ ham boshlang'ich bo'lsa, $(G - F)' = f - f = 0$. Hosilasi oraliqda nolga teng funksiya o'zgarmas: $G - F = C$.
\end{proof}
Barcha boshlang'ichlar to'plami \textbf{aniqmas integral} deyiladi: $\int f(x)\,dx = F(x) + C$.
\begin{property}[boshlang'ichlar jadvali]
\[ \int x^n dx = \frac{x^{n+1}}{n+1} + C\ (n \ne -1), \quad \int \frac{dx}{x} = \ln|x| + C, \quad \int \sin x\,dx = -\cos x + C, \quad \int \cos x\,dx = \sin x + C. \]
\end{property}
\begin{rule}
$\int (f \pm g)\,dx = \int f\,dx \pm \int g\,dx$, $\ \int kf\,dx = k\int f\,dx$, $\ \int f(kx + b)\,dx = \frac{1}{k}F(kx + b) + C$.
\end{rule}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Agar katta F ning hosilasi kichik f ga teng bo'lsa, F funksiya f ning boshlang'ich funksiyasi deyiladi. Va teorema: bitta boshlang'ichni topsak, qolganlari undan o'zgarmas songa farq qiladi. Nega? Ikki boshlang'ich ayirmasining hosilasi nol, hosilasi nol funksiya esa o'zgarmas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Boshlang'ich funksiya", color: BLUE },
            { type: 'formula', latex: r`F'(x) = f(x)` },
            { type: 'write', text: r`$(G - F)' = 0 \Rightarrow G = F + C$` },
            { type: 'formula', latex: r`\int f(x)\,dx = F(x) + C` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Hosilalar jadvalini teskari o'qib, boshlang'ichlar jadvalini olamiz. Eng muhimi: iksning n-darajasi — ko'rsatkich bittaga oshadi va yangi ko'rsatkichga bo'linadi. Tekshirish oson: hosila oling, integral ostidagi funksiya chiqishi kerak. Sinusning boshlang'ichi — minus kosinus, ishorani unutmang.`,
          board: [
            { type: 'formula', latex: r`\int x^n dx = \frac{x^{n+1}}{n+1} + C \quad (n \ne -1)` },
            {
              type: 'formula',
              latex: r`\int \sin x\,dx = -\cos x + C, \quad \int \cos x\,dx = \sin x + C`,
            },
            {
              type: 'write',
              text: r`Tekshiruv: $\left(\frac{x^{n+1}}{n+1}\right)' = x^n$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Qoidalar ham hosilanikidek: yig'indining integrali — integrallar yig'indisi, son ko'paytuvchi tashqariga chiqadi. Ichki funksiya chiziqli bo'lsa, k ga bo'lamiz — chunki hosila olganda k ko'paytuvchi paydo bo'ladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\int (f \pm g)\,dx = \int f\,dx \pm \int g\,dx, \quad \int kf\,dx = k\int f\,dx`,
            },
            { type: 'formula', latex: r`\int f(kx + b)\,dx = \frac{1}{k}F(kx + b) + C` },
            { type: 'write', text: r`$\int \cos 3x\,dx = \frac{1}{3}\sin 3x + C$`, color: GREEN },
          ],
        },
        {
          say: r`Tekshiramiz. Olti iks kvadrat ayiruv ikki iks ning aniqmas integralini toping. Har bir hadni alohida integrallang va C ni unutmang.`,
          board: [{ type: 'write', text: r`$\int (6x^2 - 2x)\,dx = \ ?$`, color: RED }],
          check: {
            question: r`$\int (6x^2 - 2x)\,dx$ nimaga teng?`,
            choices: [r`$12x - 2 + C$`, r`$2x^3 - x^2 + C$`, r`$6x^3 - 2x^2 + C$`, r`$2x^3 - x^2$`],
            answerIndex: 1,
            explanation: r`$6 \cdot \frac{x^3}{3} - 2 \cdot \frac{x^2}{2} + C = 2x^3 - x^2 + C$. Tekshiruv: $(2x^3 - x^2)' = 6x^2 - 2x$.`,
          },
        },
      ],
    },
    /* 5. theorem */
    {
      materialLatex: r`\begin{definition}
$[a; b]$ da uzluksiz va manfiy bo'lmagan $f$ funksiya grafigi, $Ox$ o'qi va $x = a$, $x = b$ to'g'ri chiziqlar bilan chegaralangan figura \textbf{egri chiziqli trapetsiya} deyiladi.
\end{definition}
\begin{theorem}[Nyuton–Leybnits formulasi]
$F$ — $f$ ning boshlang'ichi bo'lsa, egri chiziqli trapetsiya yuzi
\[ S = \int_a^b f(x)\,dx = F(b) - F(a). \]
\end{theorem}
\textbf{Asoslash.} $S(x)$ — $a$ dan $x$ gacha bo'lgan qism yuzi. $x$ ni $\Delta x$ ga oshirsak, yuza taxminan asosi $\Delta x$, balandligi $f(x)$ bo'lgan ingichka to'g'ri to'rtburchakka oshadi: $\Delta S \approx f(x)\Delta x$. Demak $S'(x) = \lim \frac{\Delta S}{\Delta x} = f(x)$ — $S$ ham $f$ ning boshlang'ichi: $S(x) = F(x) + C$. $S(a) = 0$ dan $C = -F(a)$, va $S = S(b) = F(b) - F(a)$.
\begin{example}
$\int_0^2 x^2 dx = \frac{x^3}{3}\Big|_0^2 = \frac{8}{3}$. Tezlik masalasi: $s = \int_0^3 2t\,dt = t^2\Big|_0^3 = 9$ m.
\end{example}
\begin{rule}[yuzani hisoblash]
\begin{enumerate}
\item Chizma chizing. \item Chegaralarni toping (kerak bo'lsa, chiziqlarning kesishish nuqtalari). \item $S = \int_a^b (\text{yuqori} - \text{pastki})\,dx$. \item Boshlang'ichni toping va $F(b) - F(a)$ ni hisoblang.
\end{enumerate}
\end{rule}
\begin{example}
$y = 4 - x^2$ va $Ox$: $\ S = \int_{-2}^{2}(4 - x^2)\,dx = \left(4x - \frac{x^3}{3}\right)\Big|_{-2}^{2} = \frac{16}{3} + \frac{16}{3} = \frac{32}{3}$.
\end{example}`,
      steps: [
        {
          say: r`Endi asosiy kashfiyot. Funksiya grafigi, iks o'qi va ikki vertikal chiziq bilan chegaralangan figura egri chiziqli trapetsiya deyiladi. Uning yuzini Nyuton va Leybnits topgan: boshlang'ich funksiyaning b dagi qiymatidan a dagi qiymatini ayirish kifoya!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Nyuton–Leybnits formulasi', color: BLUE },
            { type: 'formula', latex: r`S = \int_a^b f(x)\,dx = F(b) - F(a)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Nega bu to'g'ri? a dan iks gacha bo'lgan yuzani S iks deb olamiz. Iksni delta iksga oshirsak, yuza ingichka tasma qadar oshadi — taxminan f iks karra delta iks. Demak, yuza funksiyasining hosilasi f iks — u ham boshlang'ich! a da yuza nol, shundan formula chiqadi.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [1, 0], to: [1, 1], color: GRAY },
            { type: 'line', from: [1.5, 0], to: [1.5, 2.25], color: RED },
            { type: 'line', from: [1.8, 0], to: [1.8, 3.24], color: RED },
            { type: 'write', text: r`$\Delta S \approx f(x)\Delta x \Rightarrow S'(x) = f(x)$` },
            { type: 'write', text: r`$S(a) = 0 \Rightarrow S = F(b) - F(a)$`, color: GREEN },
          ],
        },
        {
          say: r`Endi darsimiz boshidagi savollarga qaytamiz. Parabola ostidagi yuza: iks kvadratning boshlang'ichi — iks kub bo'lingan uch. Ikkida — uchdan sakkiz, nolda — nol. Yuza — uchdan sakkiz. Tezlik masalasi: ikki t ning boshlang'ichi — t kvadrat, uchda to'qqiz, nolda nol — jism to'qqiz metr yo'l bosadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\int_0^2 x^2 dx = \frac{x^3}{3}\Big|_0^2 = \frac{8}{3} - 0 = \frac{8}{3}`,
            },
            { type: 'formula', latex: r`s = \int_0^3 2t\,dt = t^2\Big|_0^3 = 9 \ \text{m}` },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$\int_0^1 x^2\,dx$ nimaga teng?`,
            choices: [r`$1$`, r`$\frac{1}{2}$`, r`$\frac{1}{3}$`, r`$2$`],
            answerIndex: 2,
            explanation: r`$\frac{x^3}{3}\Big|_0^1 = \frac{1}{3} - 0 = \frac{1}{3}$.`,
          },
        },
        {
          say: r`Yuza hisoblash rejasi: chizma, chegaralar, yuqori chiziq ayiruv pastki chiziq, boshlang'ich va ayirma. Misol: igrek teng to'rt ayiruv iks kvadrat va iks o'qi. Chegaralar — parabolaning nollari, minus ikki va ikki. Boshlang'ich — to'rt iks ayiruv iks kub bo'lingan uch.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '4 - x^2', color: BLUE },
            { type: 'point', at: [-2, 0], label: '−2' },
            { type: 'point', at: [2, 0], label: '2' },
            {
              type: 'formula',
              latex: r`S = \left(4x - \frac{x^3}{3}\right)\Big|_{-2}^{2} = \frac{16}{3} - \left(-\frac{16}{3}\right) = \frac{32}{3}`,
            },
            {
              type: 'write',
              text: 'Chizma → chegaralar → yuqori − pastki → F(b) − F(a)',
              color: RED,
            },
          ],
        },
        {
          say: r`Tekshiramiz. Birdan uchgacha ikki iks ning aniq integrali nechaga teng? Boshlang'ichni topib, uchdagi qiymatdan birdagisini ayiring.`,
          board: [{ type: 'write', text: r`$\int_1^3 2x\,dx = \ ?$`, color: RED }],
          check: {
            question: r`$\int_1^3 2x\,dx$ nimaga teng?`,
            choices: ['$9$', '$8$', '$4$', '$10$'],
            answerIndex: 1,
            explanation: r`$x^2\Big|_1^3 = 9 - 1 = 8$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\int (3x^2 + 4x - 5)\,dx$.
\end{example}
\begin{solution}
$x^3 + 2x^2 - 5x + C$.
\end{solution}
\begin{example}
$f(x) = 2x + 1$ ning grafigi $(1; 5)$ nuqtadan o'tuvchi boshlang'ichini toping.
\end{example}
\begin{solution}
$F(x) = x^2 + x + C$; $\ F(1) = 1 + 1 + C = 5$, $C = 3$. $\ F(x) = x^2 + x + 3$.
\end{solution}
\begin{example}
$\int_0^{\pi} \sin x\,dx$.
\end{example}
\begin{solution}
$-\cos x\Big|_0^{\pi} = -\cos\pi + \cos 0 = 1 + 1 = 2$.
\end{solution}
\begin{example}[imtihon darajasi]
$y = x^2$ va $y = x + 2$ chiziqlar bilan chegaralangan figura yuzini toping.
\end{example}
\begin{solution}
Kesishish: $x^2 = x + 2$, $x = -1$ yoki $x = 2$. $[-1; 2]$ da to'g'ri chiziq yuqorida:
\[ S = \int_{-1}^{2} (x + 2 - x^2)\,dx = \left(\frac{x^2}{2} + 2x - \frac{x^3}{3}\right)\Big|_{-1}^{2} = \frac{10}{3} - \left(-\frac{7}{6}\right) = \frac{9}{2}. \]
\end{solution}
\begin{example}
$\int (2x + 1)^4\,dx$.
\end{example}
\begin{solution}
$\frac{1}{2} \cdot \frac{(2x + 1)^5}{5} + C = \frac{(2x + 1)^5}{10} + C$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — aniqmas integral: uch iks kvadrat qo'shuv to'rt iks ayiruv besh. Har bir had: iks kub, ikki iks kvadrat, minus besh iks. Va C! Ikkinchisi — boshlang'ichlar oilasidan bitta nuqtadan o'tuvchisini tanlash: C ni shartdan topamiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\int(3x^2 + 4x - 5)dx = x^3 + 2x^2 - 5x + C$`,
              color: GREEN,
            },
            { type: 'write', text: r`2) $f = 2x + 1$, $\ F(1) = 5$`, color: BLUE },
            { type: 'write', text: r`$F = x^2 + x + C$, $\ 1 + 1 + C = 5$, $\ C = 3$` },
            { type: 'write', text: r`$F(x) = x^2 + x + 3$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — aniq integral: noldan pi gacha sinus iks. Bu sinusoidaning bitta «do'ngi» ostidagi yuza. Boshlang'ich — minus kosinus iks. Pi va noldagi qiymatlarni qo'ying, ishoralarga e'tibor bering.`,
          board: [
            {
              type: 'write',
              text: r`3) $\int_0^{\pi} \sin x\,dx = -\cos x\Big|_0^{\pi}$`,
              color: BLUE,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'sin(x)', color: BLUE },
            { type: 'point', at: [3.14, 0], label: 'π' },
          ],
          check: {
            question: r`$\int_0^{\pi} \sin x\,dx$ nimaga teng?`,
            choices: ['$0$', '$1$', '$2$', '$-2$'],
            answerIndex: 2,
            explanation: r`$-\cos\pi - (-\cos 0) = 1 + 1 = 2$.`,
          },
        },
        {
          say: r`To'rtinchisi — imtihon darajasi: parabola va to'g'ri chiziq orasidagi yuza. Avval chizma va kesishish nuqtalari: iks kvadrat teng iks qo'shuv ikki — minus bir va ikki. Bu oraliqda to'g'ri chiziq yuqorida, shuning uchun integral ostida iks qo'shuv ikki ayiruv iks kvadrat.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: 'x + 2', color: RED },
            { type: 'point', at: [-1, 1], label: '(−1; 1)' },
            { type: 'point', at: [2, 4], label: '(2; 4)' },
            { type: 'formula', latex: r`S = \int_{-1}^{2}(x + 2 - x^2)\,dx` },
          ],
        },
        {
          say: r`Boshlang'ich — iks kvadrat bo'lingan ikki qo'shuv ikki iks ayiruv iks kub bo'lingan uch. Ikkida: ikki qo'shuv to'rt ayiruv uchdan sakkiz — uchdan o'n. Minus birda: yarim ayiruv ikki qo'shuv uchdan bir — oltidan minus yetti. Ayirmani o'zingiz hisoblang.`,
          board: [
            { type: 'write', text: r`$F(x) = \frac{x^2}{2} + 2x - \frac{x^3}{3}$` },
            { type: 'write', text: r`$F(2) = \frac{10}{3}$, $\ F(-1) = -\frac{7}{6}$` },
            { type: 'write', text: r`$S = F(2) - F(-1) = \ ?$`, color: RED },
          ],
          check: {
            question: r`Figura yuzi nechaga teng?`,
            choices: [r`$\frac{13}{6}$`, r`$\frac{9}{2}$`, r`$\frac{10}{3}$`, r`$\frac{7}{2}$`],
            answerIndex: 1,
            explanation: r`$\frac{10}{3} + \frac{7}{6} = \frac{20 + 7}{6} = \frac{27}{6} = \frac{9}{2}$.`,
          },
        },
        {
          say: r`Va oxirgisi — ichki chiziqli funksiya: ikki iks qo'shuv birning to'rtinchi darajasi. Qavsni ochish shart emas! Darajani bittaga oshirib, beshga bo'lamiz va ichki koeffitsiyent — ikkiga ham bo'lamiz. Tekshiruv: hosila olsak, besh va ikki qisqaradi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\int (2x + 1)^4 dx = \frac{1}{2}\cdot\frac{(2x + 1)^5}{5} + C = \frac{(2x + 1)^5}{10} + C`,
            },
            {
              type: 'write',
              text: r`Tekshiruv: $\left(\frac{(2x + 1)^5}{10}\right)' = \frac{5 \cdot 2 (2x + 1)^4}{10}$ ✓`,
              color: GREEN,
            },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$+C$ ni unutish: $\int 2x\,dx = x^2$ — to'liq emas. Aniqmas integral — boshlang'ichlarning butun oilasi: $x^2 + C$.
\end{remark}
\begin{remark}[2-xato]
Integral o'rniga hosila olish: $\int x^3 dx = 3x^2$ \emph{noto'g'ri}. Ko'rsatkich \textbf{oshadi}: $\frac{x^4}{4} + C$. Har doim hosila olib tekshiring.
\end{remark}
\begin{remark}[3-xato]
Grafik $Ox$ dan pastda bo'lgan qismda integralni yuza deb olish. $\int_0^{2\pi}\sin x\,dx = -\cos x\Big|_0^{2\pi} = 0$, lekin figura yuzi $0$ emas! $[\pi; 2\pi]$ da $\sin x \le 0$, integral manfiy. Yuza: $\int_0^{\pi}\sin x\,dx + \left|\int_{\pi}^{2\pi}\sin x\,dx\right| = 2 + 2 = 4$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — C ni unutish. Aniqmas integral bitta funksiya emas, butun oila. Ikkinchisi — integral o'rniga hosila olish: iks kubning integrali uch iks kvadrat emas, iksning to'rtinchi darajasi bo'lingan to'rt. Ko'rsatkich oshadi! Har doim hosila olib tekshiring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\int 2x\,dx = x^2$ — C qani?`, color: RED },
            {
              type: 'write',
              text: r`$\int x^3 dx = 3x^2$ ✗ $\quad \frac{x^4}{4} + C$ ✓`,
              color: RED,
            },
            { type: 'write', text: 'Tekshiruv: hosila oling!', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato eng nozik. Noldan ikki pi gacha sinus iks ning integrali nol. Lekin figura yuzi nol bo'lishi mumkinmi? Yo'q! Pi dan ikki pi gacha sinus manfiy, u yerda integral yuzani minus bilan hisoblaydi va musbat qism bilan yo'qotishadi. Yuza uchun manfiy qismni alohida olib, modulini qo'shamiz.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'sin(x)', color: BLUE },
            {
              type: 'write',
              text: r`$\int_0^{2\pi}\sin x\,dx = 0$, lekin yuza $\ne 0$!`,
              color: RED,
            },
            { type: 'write', text: r`$S = 2 + |-2| = 4$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Sinusoida va iks o'qi bilan noldan ikki pi gacha chegaralangan figura yuzi nechaga teng? Integral emas, yuza so'ralyapti!`,
          board: [
            { type: 'write', text: r`$y = \sin x$, $Ox$, $[0; 2\pi]$: $\ S = \ ?$`, color: RED },
          ],
          check: {
            question: r`$y = \sin x$ va $Ox$ o'qi bilan $[0; 2\pi]$ da chegaralangan figura yuzi:`,
            choices: ['$0$', '$2$', '$4$', r`$2\pi$`],
            answerIndex: 2,
            explanation: r`$[0; \pi]$ da yuza $2$, $[\pi; 2\pi]$ da integral $-2$, yuza esa $2$. Jami $4$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $F' = f$ bo'lsa, $F$ — $f$ ning boshlang'ichi; $\int f(x)\,dx = F(x) + C$.
\item $\int x^n dx = \frac{x^{n+1}}{n+1} + C$, $\int \sin x\,dx = -\cos x + C$, $\int \cos x\,dx = \sin x + C$.
\item $\int f(kx + b)\,dx = \frac{1}{k}F(kx + b) + C$.
\item Nyuton–Leybnits: $\int_a^b f(x)\,dx = F(b) - F(a)$.
\item Yuza: $S = \int_a^b (\text{yuqori} - \text{pastki})\,dx$; $Ox$ dan pastdagi qism alohida, modul bilan olinadi.
\end{itemize}
\textbf{Keyingi mavzular:} integral yordamida aylanma jismlar hajmini hisoblash, fizikadagi tatbiqlar (yo'l, ish), oliy matematikada — integrallash usullari.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Boshlang'ich funksiya — hosilasi berilgan funksiyaga teng funksiya, va ular cheksiz ko'p: F qo'shuv C. Nyuton–Leybnits formulasi integral va yuzani bog'laydi: yuza — boshlang'ichning ikki chetdagi qiymatlari ayirmasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\int f(x)\,dx = F(x) + C, \quad F' = f` },
            { type: 'formula', latex: r`\int_a^b f(x)\,dx = F(b) - F(a)` },
            {
              type: 'write',
              text: r`$S = \int_a^b (\text{yuqori} - \text{pastki})\,dx$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Hosila va integral — bir tanganing ikki tomoni: biri o'zgarish tezligini, ikkinchisi to'plangan miqdorni beradi. Keyingi darsda integral yordamida jismlar hajmini hisoblaymiz. Mashqlarda har doim chizma chizing va javobni hosila bilan tekshiring. Omad!`,
          board: [
            { type: 'write', text: 'Hosila ⇄ integral', color: GREEN },
            { type: 'formula', latex: r`V = \pi\int_a^b f^2(x)\,dx` },
          ],
        },
      ],
    },
  ],
};
