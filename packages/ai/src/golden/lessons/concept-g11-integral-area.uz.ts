import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 11-sinf. Tushuncha darsi: integral yordamida egri chiziqlar orasidagi yuza va aylanma jism hajmi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s2',
  conceptId: 'g11-integral-area',
  locale: 'uz',
  grade: 11,
  plan: {
    title: 'Integral yordamida yuza va hajm',
    objectives: [
      'Ikki egri chiziq orasidagi yuza formulasini asoslay oladi: S = ∫(yuqori − pastki)',
      'Integral chegaralarini kesishish nuqtalaridan topa oladi',
      'Funksiya ishorasi o‘zgarganda yuzani bo‘laklab hisoblay oladi',
      'Aylanma jism hajmini V = π∫f²dx bilan hisoblay oladi',
    ],
    prerequisites: [
      'Boshlang‘ich funksiya',
      'Nyuton–Leybnits formulasi',
      'Kvadrat funksiya grafigi',
      'Kvadrat tenglama',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: Nyuton–Leybnits formulasi',
        goal: 'Aniq integralni hisoblash va egri chiziqli trapetsiya yuzini yangilash',
        keyPoints: ['∫ₐᵇ f dx = F(b) − F(a)', 'xⁿ → xⁿ⁺¹/(n + 1)', 'f ≥ 0 da integral — yuza'],
        exampleIdeas: ['∫₀² x² dx = 8/3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'O‘qqa tegmaydigan figura',
        goal: 'Ikki egri chiziq orasidagi yuzani topish zaruratini ko‘rsatish',
        keyPoints: ['y = x² va y = 2x orasidagi «yaproq»', 'Egri chiziqli trapetsiya emas'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Kattadan kichikni ayiramiz',
        goal: 'Yuzalar ayirmasi integrallar ayirmasi ekanini ko‘rish',
        keyPoints: [
          'Uchburchak: ∫₀² 2x dx = 4',
          'Parabola osti: 8/3',
          'Yaproq: 4 − 8/3 = 4/3 = ∫₀²(2x − x²)dx',
        ],
        exampleIdeas: ['S = 4/3'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Yuza va hajm formulalari',
        goal: 'S = ∫(f − g)dx ni siljitish bilan asoslash; o‘qdan pastdagi figura; V = π∫f²dx',
        keyPoints: [
          'f ≥ g: S = ∫ₐᵇ(f − g)dx',
          'Ikkalasini C ga ko‘tarsak, C qisqaradi',
          'f ≤ 0: S = −∫f dx',
          'V = π∫ₐᵇ f² dx — doiralar',
        ],
        exampleIdeas: ['y = x² − 4 va Ox: 32/3'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Yuzani hisoblash algoritmi',
        goal: 'Chizma → kesishish nuqtalari → yuqori funksiya → integral',
        keyPoints: [
          'y = x² − 2x va y = x',
          'x² − 3x = 0: x = 0, x = 3',
          'x = 1 da: 1 > −1 → to‘g‘ri chiziq yuqorida',
        ],
        exampleIdeas: ['S = 9/2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Parabola osti → ikki egri chiziq → ishora o‘zgarishi → hajm → ikki parabola',
        keyPoints: [
          'y = 4x − x², Ox',
          'y = x² va y = x',
          'y = x² − 1, [0; 2]',
          'y = √x, [0; 4] — aylanish',
          'y = x² va y = 2 − x²',
        ],
        exampleIdeas: ['32/3', '1/6', '2', '8π', '8/3'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Manfiy integralni yuza deb olish, ayirmani teskari yozish, hajmda π yoki kvadratni unutish',
        keyPoints: ['∫₀²(x² − 1)dx = 2/3 — bu yuza emas', '∫(pastki − yuqori) < 0', 'V = π∫f dx ✗'],
        exampleIdeas: ['y = x, [0; 3] → V = 9π'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Formulalarni jamlash',
        keyPoints: [
          'S = ∫ₐᵇ(f − g)dx, f ≥ g.',
          'Chegaralar — kesishish nuqtalari.',
          'V = π∫ₐᵇ f²dx.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Nyuton–Leybnits formulasi:} agar $F$ — $f$ ning boshlang'ich funksiyasi bo'lsa,
\[ \int_a^b f(x)\,dx = F(x)\Big|_a^b = F(b) - F(a). \]
Boshlang'ich funksiyalar: $x^n \to \frac{x^{n+1}}{n + 1}$, $\ k \to kx$. Agar $[a; b]$ da $f(x) \ge 0$ bo'lsa, integral $y = f(x)$, $y = 0$, $x = a$, $x = b$ chiziqlar bilan chegaralangan \textbf{egri chiziqli trapetsiya} yuziga teng. Masalan, $\int_0^2 x^2\,dx = \frac{x^3}{3}\Big|_0^2 = \frac{8}{3}$.`,
      steps: [
        {
          say: r`Salom! Bugun integral yordamida murakkab figuralarning yuzini va jismlarning hajmini hisoblaymiz. Avval Nyuton–Leybnits formulasini eslaylik: a dan b gacha integral — boshlang'ich funksiyaning b dagi qiymati ayiruv a dagi qiymati. Darajali funksiya uchun boshlang'ich: ko'rsatkich bittaga oshadi va shu songa bo'linadi.`,
          board: [
            { type: 'write', text: 'Nyuton–Leybnits formulasi', color: BLUE },
            { type: 'formula', latex: r`\int_a^b f(x)\,dx = F(b) - F(a)` },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`x^n \to \frac{x^{n+1}}{n + 1}, \qquad k \to kx` },
          ],
        },
        {
          say: r`Funksiya manfiy bo'lmasa, integral — egri chiziqli trapetsiyaning yuzi: tepadan grafik, pastdan iks o'qi, yonlardan ikki tik chiziq bilan chegaralangan figura. Masalan, iks kvadrat grafigi ostida, noldan ikkigacha: iks kub bo'lingan uch, ikkida sakkiz bo'lingan uch.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [2, 0], to: [2, 4], color: RED },
            { type: 'formula', latex: r`\int_0^2 x^2\,dx = \frac{x^3}{3}\Big|_0^2 = \frac{8}{3}` },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Birdan uchgacha ikki iks integrali nechaga teng?`,
          board: [{ type: 'formula', latex: r`\int_1^3 2x\,dx = \ ?` }],
          check: {
            question: r`$\int_1^3 2x\,dx$ nechaga teng?`,
            choices: ['$8$', '$9$', '$4$', '$10$'],
            answerIndex: 0,
            explanation: r`$x^2\Big|_1^3 = 9 - 1 = 8$. ($9$ — pastki chegara qiymati ayirilmagan, $10 = 9 + 1$ — ayirish o'rniga qo'shilgan.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
$y = x^2$ parabola va $y = 2x$ to'g'ri chiziq bilan chegaralangan figura yuzini toping.
\end{example}
Chiziqlar $x^2 = 2x$ dan $x = 0$ va $x = 2$ nuqtalarda kesishadi va «yaproq» shaklidagi figura hosil qiladi. U egri chiziqli trapetsiya emas: pastdan $Ox$ o'qi bilan emas, parabola bilan chegaralangan. Bunday figuralar uchun yangi formula kerak.`,
      steps: [
        {
          say: r`Mana yangi masala. Iks kvadrat parabola va ikki iks to'g'ri chiziq bilan chegaralangan figura yuzini topish kerak. Ular qayerda kesishadi? Iks kvadrat teng ikki iks — iks nol yoki ikki. Ular orasida yaproqqa o'xshash figura hosil bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '2*x', color: RED },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'point', at: [2, 4], label: '(2; 4)' },
            { type: 'write', text: r`$x^2 = 2x$ → $x = 0$, $\ x = 2$` },
          ],
        },
        {
          say: r`Bu figura egri chiziqli trapetsiya emas: u iks o'qiga umuman tegmaydi — pastdan parabola, tepadan to'g'ri chiziq bilan chegaralangan. Eski formula to'g'ridan-to'g'ri ishlamaydi. Qanday hisoblaymiz? Bugungi darsning birinchi savoli shu.`,
          board: [
            { type: 'write', text: 'Pastdan — parabola, tepadan — to‘g‘ri chiziq', color: BLUE },
            { type: 'write', text: 'Egri chiziqli trapetsiya emas → S = ?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Figurani ikki egri chiziqli trapetsiyaning ayirmasi sifatida ko'ramiz: $[0; 2]$ da to'g'ri chiziq ostidagi uchburchak va parabola ostidagi trapetsiya.
\[ S_1 = \int_0^2 2x\,dx = x^2\Big|_0^2 = 4 \quad \Big(\text{uchburchak: } \tfrac{1}{2} \cdot 2 \cdot 4 = 4\Big), \qquad S_2 = \int_0^2 x^2\,dx = \frac{8}{3}. \]
\[ S = S_1 - S_2 = 4 - \frac{8}{3} = \frac{4}{3} = \int_0^2 (2x - x^2)\,dx. \]
Yuza — yuqoridagi funksiya bilan pastdagi funksiya \emph{ayirmasining} integrali.`,
      steps: [
        {
          say: r`Keling, o'ylab ko'raylik. To'g'ri chiziq ostida, noldan ikkigacha — uchburchak. Uning yuzi: asosi ikki, balandligi to'rt, yarim ko'paytma — to'rt. Integral ham to'rt beradi. Bu uchburchakdan parabola ostidagi qismni olib tashlasak, yaproq qoladi. Parabola osti — uchdan sakkiz, buni hozirgina hisobladik.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '2*x', color: RED },
            { type: 'line', from: [2, 0], to: [2, 4], color: GRAY },
            {
              type: 'formula',
              latex: r`S_1 = \int_0^2 2x\,dx = 4, \qquad S_2 = \int_0^2 x^2\,dx = \frac{8}{3}`,
            },
          ],
        },
        {
          say: r`Demak, yaproq yuzi — to'rt ayiruv uchdan sakkiz, uchdan to'rt. Endi diqqat: integrallar ayirmasi — ayirmaning integrali. Ya'ni noldan ikkigacha ikki iks ayiruv iks kvadrat integrali. Qoida ko'rinyapti: yuqoridagi funksiyadan pastdagini ayirib, integrallaymiz.`,
          board: [
            {
              type: 'formula',
              latex: r`S = 4 - \frac{8}{3} = \frac{4}{3} = \int_0^2 (2x - x^2)\,dx`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Yuqoridagi − pastdagi', color: GREEN },
          ],
        },
        {
          say: r`Tekshirib ko'ring: noldan ikkigacha ikki iks ayiruv iks kvadrat integralini Nyuton–Leybnits bo'yicha hisoblang. Natija yaproq yuziga teng chiqishi kerak.`,
          board: [
            {
              type: 'formula',
              latex: r`\int_0^2 (2x - x^2)\,dx = \Big(x^2 - \frac{x^3}{3}\Big)\Big|_0^2 = \ ?`,
            },
          ],
          check: {
            question: r`$\int_0^2 (2x - x^2)\,dx$ nechaga teng?`,
            choices: [r`$\frac{4}{3}$`, '$4$', r`$\frac{20}{3}$`, r`$\frac{8}{3}$`],
            answerIndex: 0,
            explanation: r`$4 - \frac{8}{3} = \frac{4}{3}$. ($\frac{20}{3} = 4 + \frac{8}{3}$ — yuzalar qo'shilgan, ayirilmagan.)`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}
Agar $[a; b]$ da $f(x) \ge g(x)$ bo'lsa, $y = f(x)$, $y = g(x)$, $x = a$, $x = b$ chiziqlar bilan chegaralangan figura yuzi
\[ S = \int_a^b \big(f(x) - g(x)\big)\,dx. \]
\end{theorem}
\begin{proof}
$[a; b]$ da $g(x) + C \ge 0$ bo'ladigan $C$ sonni tanlab, ikkala grafikni $C$ birlik yuqoriga suramiz — figura shakli va yuzi o'zgarmaydi, endi u ikki egri chiziqli trapetsiyaning ayirmasi:
\[ S = \int_a^b (f + C)\,dx - \int_a^b (g + C)\,dx = \int_a^b (f - g)\,dx. \]
\end{proof}
\textbf{Xususiy hol.} $[a; b]$ da $f(x) \le 0$ bo'lsa, $Ox$ o'qi yuqorida ($g = 0$ o'rnida $f$, $f$ o'rnida $0$): $S = \int_a^b (0 - f(x))\,dx = -\int_a^b f(x)\,dx$. Funksiya ishorasini o'zgartirsa, oraliqni bo'laklarga ajratamiz.

\textbf{Aylanma jism hajmi.} $y = f(x)$, $x \in [a; b]$ grafik ostidagi figura $Ox$ atrofida aylantirilsa, $x$ nuqtadagi kesim — radiusi $|f(x)|$ doira, yuzi $\pi f^2(x)$. Yupqa «tangalar» hajmlarini qo'shib:
\[ V = \pi\int_a^b f^2(x)\,dx. \]`,
      steps: [
        {
          say: r`Topganimizni teorema qilib yozamiz. Agar a dan b gacha f grafigi g grafigidan yuqorida bo'lsa, ular orasidagi figura yuzi — f ayiruv g ning integrali. Har bir iks nuqtada figuraning «balandligi» — f ayiruv g, yashil kesma. Integral shu balandliklarni yig'adi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`S = \int_a^b \big(f(x) - g(x)\big)\,dx, \qquad f(x) \ge g(x)`,
            },
            { type: 'box', color: RED },
            { type: 'axes' },
            { type: 'plot', expr: '2*x', color: RED },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [1, 1], to: [1, 2], color: GREEN },
            { type: 'point', at: [1.9, 1.5], label: 'f − g' },
          ],
        },
        {
          say: r`Nega bu har doim to'g'ri, hatto figura iks o'qidan pastda bo'lsa ham? Ikkala grafikni bir xil C birlikka yuqoriga suramiz — figura shunchaki ko'chadi, yuzi o'zgarmaydi, lekin endi ikkala grafik o'qdan yuqorida. Shunda yuza — ikki egri chiziqli trapetsiya ayirmasi. C ikkala integralda bor va qisqarib ketadi: yana f ayiruv g qoladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`S = \int_a^b (f + C)\,dx - \int_a^b (g + C)\,dx = \int_a^b (f - g)\,dx`,
            },
            {
              type: 'write',
              text: r`$C$ qisqaradi → figura qayerda bo'lsa ham to'g'ri`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$f \le 0$: $\ S = \int_a^b (0 - f)\,dx = -\int_a^b f\,dx$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi hajm. Grafik ostidagi figurani iks o'qi atrofida aylantirsak, jism hosil bo'ladi. Uni iks o'qiga perpendikulyar kessak, kesim — doira, radiusi f iks, yuzi pi f kvadrat. Jismni yupqa tangalarga bo'lib, hajmlarini qo'shamiz — bu integral: pi karra f kvadrat integrali. Yuzaga o'xshash, faqat balandlik o'rnida doira yuzi.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'sqrt(x)', color: BLUE },
            { type: 'plot', expr: '-sqrt(x)', color: GRAY },
            { type: 'line', from: [2.25, -1.5], to: [2.25, 1.5], color: RED },
            { type: 'point', at: [2.6, 0.7], label: 'r = f(x)' },
            { type: 'formula', latex: r`V = \pi\int_a^b f^2(x)\,dx` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks kvadrat ayiruv to'rt parabolasi va iks o'qi bilan chegaralangan figura yuzi nechaga teng? Parabola o'qni minus ikki va ikkida kesadi va ular orasida o'qdan pastda yotadi. Qaysi funksiya yuqorida?`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4', color: BLUE },
            { type: 'formula', latex: r`S = \int_{-2}^{2} \big(0 - (x^2 - 4)\big)\,dx = \ ?` },
          ],
          check: {
            question: r`$y = x^2 - 4$ va $y = 0$ bilan chegaralangan figura yuzi:`,
            choices: [r`$-\frac{32}{3}$`, r`$\frac{32}{3}$`, r`$\frac{16}{3}$`, '$8$'],
            answerIndex: 1,
            explanation: r`Yuqorida $Ox$ o'qi: $S = \int_{-2}^{2} (4 - x^2)\,dx = \Big(4x - \frac{x^3}{3}\Big)\Big|_{-2}^{2} = \frac{16}{3} + \frac{16}{3} = \frac{32}{3}$. ($-\frac{32}{3}$ — integral, yuza manfiy bo'lmaydi; $\frac{16}{3}$ — faqat yarmi.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[yuzani hisoblash]
\begin{enumerate}
\item Grafiklarni chizing (taxminiy).
\item Kesishish nuqtalarini toping: $f(x) = g(x)$ — integral chegaralari.
\item Har bir oraliqda qaysi funksiya yuqorida ekanini oraliqdagi bitta nuqta bilan aniqlang.
\item $S = \int (\text{yuqori} - \text{pastki})\,dx$; yuqori funksiya almashsa, bo'laklab hisoblang.
\end{enumerate}
\end{rule}
\begin{example}
$y = x^2 - 2x$ va $y = x$ bilan chegaralangan figura.
\end{example}
\begin{solution}
$x^2 - 2x = x \Rightarrow x^2 - 3x = 0$, $\ x = 0$, $x = 3$. $\ x = 1$ da: $y = x$ da $1$, parabolada $-1$ — to'g'ri chiziq yuqorida. $\ S = \int_0^3 (x - x^2 + 2x)\,dx = \int_0^3 (3x - x^2)\,dx = \Big(\frac{3x^2}{2} - \frac{x^3}{3}\Big)\Big|_0^3 = \frac{27}{2} - 9 = \frac{9}{2}$.
\end{solution}`,
      steps: [
        {
          say: r`Endi ish tartibi. Birinchi: grafiklarni taxminan chizamiz — qaysi figura ekanini ko'rish uchun. Ikkinchi: funksiyalarni tenglab, kesishish nuqtalarini topamiz — ular integral chegaralari. Uchinchi: oraliqdan bitta nuqta olib, qaysi funksiya yuqorida ekanini tekshiramiz. To'rtinchi: yuqori ayiruv pastki ni integrallaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Chizma', color: BLUE },
            { type: 'write', text: r`2) $f(x) = g(x)$ → chegaralar` },
            { type: 'write', text: '3) Nuqta bilan: kim yuqorida?' },
            {
              type: 'write',
              text: r`4) $S = \int(\text{yuqori} - \text{pastki})\,dx$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: iks kvadrat ayiruv ikki iks parabolasi va igrek teng iks to'g'ri chizig'i. Tenglaymiz: iks kvadrat ayiruv uch iks teng nol, iks — nol va uch. Iks teng bir nuqtada tekshiramiz: to'g'ri chiziqda bir, parabolada minus bir. Demak, to'g'ri chiziq yuqorida. Ayirma: iks ayiruv iks kvadrat qo'shuv ikki iks — uch iks ayiruv iks kvadrat.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x', color: BLUE },
            { type: 'plot', expr: 'x', color: RED },
            { type: 'point', at: [3, 3], label: '(3; 3)' },
            { type: 'point', at: [1, -1], label: '(1; −1)' },
            {
              type: 'formula',
              latex: r`S = \int_0^3 \big(x - (x^2 - 2x)\big)\,dx = \int_0^3 (3x - x^2)\,dx`,
            },
          ],
        },
        {
          say: r`Integralni o'zingiz hisoblang: uch iks ayiruv iks kvadratning boshlang'ichi — uch iks kvadrat yarmi ayiruv iks kub uchdan biri. Uchda qiymatini toping.`,
          board: [
            { type: 'formula', latex: r`\Big(\frac{3x^2}{2} - \frac{x^3}{3}\Big)\Big|_0^3 = \ ?` },
          ],
          check: {
            question: r`$y = x^2 - 2x$ va $y = x$ bilan chegaralangan figura yuzi:`,
            choices: [r`$\frac{27}{2}$`, r`$-\frac{9}{2}$`, r`$\frac{9}{2}$`, '$9$'],
            answerIndex: 2,
            explanation: r`$\frac{3 \cdot 9}{2} - \frac{27}{3} = \frac{27}{2} - 9 = \frac{9}{2}$. ($-\frac{9}{2}$ — ayirma teskari olingan: pastki $-$ yuqori.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$y = 4x - x^2$ va $y = 0$ bilan chegaralangan figura yuzi.
\end{example}
\begin{solution}
Kesishish: $x = 0$, $x = 4$; oraliqda parabola yuqorida. $\ S = \Big(2x^2 - \frac{x^3}{3}\Big)\Big|_0^4 = 32 - \frac{64}{3} = \frac{32}{3}$.
\end{solution}
\begin{example}
$y = x^2$ va $y = x$.
\end{example}
\begin{solution}
$x = 0$, $x = 1$; $[0; 1]$ da $x \ge x^2$. $\ S = \int_0^1 (x - x^2)\,dx = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}$.
\end{solution}
\begin{example}
$y = x^2 - 1$, $y = 0$, $x = 0$, $x = 2$ bilan chegaralangan figura yuzi.
\end{example}
\begin{solution}
$[0; 1]$ da funksiya manfiy, $[1; 2]$ da musbat. $\ S = \int_0^1 (1 - x^2)\,dx + \int_1^2 (x^2 - 1)\,dx = \frac{2}{3} + \frac{4}{3} = 2$. (Integralning o'zi $\int_0^2 (x^2 - 1)\,dx = \frac{2}{3}$ — yuza emas.)
\end{solution}
\begin{example}
$y = \sqrt{x}$, $x \in [0; 4]$ grafik ostidagi figura $Ox$ atrofida aylantirildi. Hajmni toping.
\end{example}
\begin{solution}
$V = \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx = \pi \cdot \frac{x^2}{2}\Big|_0^4 = 8\pi$.
\end{solution}
\begin{example}[imtihon darajasi]
$y = x^2$ va $y = 2 - x^2$ parabolalar bilan chegaralangan figura yuzi.
\end{example}
\begin{solution}
$x^2 = 2 - x^2 \Rightarrow x = \pm 1$; $x = 0$ da $2 > 0$ — $y = 2 - x^2$ yuqorida. $\ S = \int_{-1}^{1} (2 - 2x^2)\,dx = \Big(2x - \frac{2x^3}{3}\Big)\Big|_{-1}^{1} = \frac{4}{3} + \frac{4}{3} = \frac{8}{3}$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: to'rt iks ayiruv iks kvadrat parabolasi va iks o'qi. Parabola o'qni nol va to'rtda kesadi, orada u yuqorida. Integral: ikki iks kvadrat ayiruv iks kub uchdan biri, to'rtda — o'ttiz ikki ayiruv uchdan oltmish to'rt, uchdan o'ttiz ikki. Ikkinchisi — iks kvadrat va iks: kesishish nol va bir, orada to'g'ri chiziq yuqorida. Yarim ayiruv uchdan bir — oltidan bir.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`1)\ \ S = \int_0^4 (4x - x^2)\,dx = 32 - \frac{64}{3} = \frac{32}{3}`,
            },
            {
              type: 'formula',
              latex: r`2)\ \ S = \int_0^1 (x - x^2)\,dx = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — nozik: iks kvadrat ayiruv bir, iks o'qi, iks teng nol va iks teng ikki. Grafikka qarang: noldan birgacha parabola o'qdan pastda, birdan ikkigacha — yuqorida. Shuning uchun yuzani ikki bo'lakda hisoblaymiz: birinchi bo'lakda o'q yuqorida, ikkinchisida parabola. Yuzani toping.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 1', color: BLUE },
            { type: 'line', from: [2, 0], to: [2, 3], color: GRAY },
            {
              type: 'formula',
              latex: r`3)\ \ S = \int_0^1 (1 - x^2)\,dx + \int_1^2 (x^2 - 1)\,dx`,
            },
          ],
          check: {
            question: r`$y = x^2 - 1$, $y = 0$, $x = 0$, $x = 2$ bilan chegaralangan figura yuzi:`,
            choices: [r`$\frac{2}{3}$`, '$2$', r`$\frac{4}{3}$`, r`$\frac{8}{3}$`],
            answerIndex: 1,
            explanation: r`$\int_0^1 (1 - x^2)\,dx = \frac{2}{3}$, $\ \int_1^2 (x^2 - 1)\,dx = \Big(\frac{8}{3} - 2\Big) - \Big(\frac{1}{3} - 1\Big) = \frac{4}{3}$; $\ S = 2$. ($\frac{2}{3}$ — bo'laklamasdan olingan integral: manfiy qism musbatdan ayirilib ketgan.)`,
          },
        },
        {
          say: r`To'rtinchisi — hajm. Ildiz iks grafigi ostidagi figura, noldan to'rtgacha, iks o'qi atrofida aylantiriladi — kosaga o'xshash jism hosil bo'ladi. Formula: pi karra f kvadrat integrali. Ildiz iksning kvadrati — iks. Pi karra iks kvadrat yarmi, to'rtda — sakkiz pi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'sqrt(x)', color: BLUE },
            { type: 'plot', expr: '-sqrt(x)', color: GRAY },
            { type: 'line', from: [4, -2], to: [4, 2], color: RED },
            {
              type: 'formula',
              latex: r`4)\ \ V = \pi\int_0^4 (\sqrt{x})^2\,dx = \pi \cdot \frac{x^2}{2}\Big|_0^4 = 8\pi`,
            },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala: iks kvadrat va ikki ayiruv iks kvadrat parabolalari orasidagi figura. Tenglaymiz: ikki iks kvadrat teng ikki, iks — plyus-minus bir. Nolda tekshiramiz: ikkinchi parabola ikkida, birinchisi nolda — ikkinchisi yuqorida. Integral minus birdan birgacha ikki ayiruv ikki iks kvadrat. Hisoblang.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '2 - x^2', color: RED },
            { type: 'point', at: [-1, 1], label: '(−1; 1)' },
            { type: 'point', at: [1, 1], label: '(1; 1)' },
            { type: 'formula', latex: r`5)\ \ S = \int_{-1}^{1} (2 - 2x^2)\,dx` },
          ],
          check: {
            question: r`$y = x^2$ va $y = 2 - x^2$ bilan chegaralangan figura yuzi:`,
            choices: [r`$\frac{4}{3}$`, r`$\frac{16}{3}$`, '$2$', r`$\frac{8}{3}$`],
            answerIndex: 3,
            explanation: r`$\Big(2x - \frac{2x^3}{3}\Big)\Big|_{-1}^{1} = \Big(2 - \frac{2}{3}\Big) - \Big(-2 + \frac{2}{3}\Big) = \frac{8}{3}$. ($\frac{4}{3}$ — faqat $[0; 1]$ dagi yarmi.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ishorasi o'zgaradigan funksiya integralini yuza deb olish: $\int_0^2 (x^2 - 1)\,dx = \frac{2}{3}$, lekin yuza $2$. Integral — «ishorali» yuza: o'qdan pastdagi qism manfiy hisoblanadi. Avval grafikni chizing, kerak bo'lsa bo'laklang.
\end{remark}
\begin{remark}[2-xato]
Ayirmani teskari yozish: $\int (\text{pastki} - \text{yuqori})\,dx$ manfiy son beradi. Yuza manfiy chiqsa — funksiyalar o'rni almashgan.
\end{remark}
\begin{remark}[3-xato]
Hajm formulasida $\pi$ ni yoki kvadratni unutish: $V = \pi\int_a^b f^2\,dx$. Masalan, $y = x$, $[0; 3]$ (konus, $r = 3$, $h = 3$): $V = \pi\int_0^3 x^2\,dx = 9\pi = \frac{1}{3}\pi \cdot 3^2 \cdot 3$ ✓.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — ishorasi o'zgaradigan funksiyaning integralini yuza deb olish. Uchinchi misolda integral uchdan ikki, yuza esa ikki. Integral — ishorali yuza: o'qdan pastdagi qismni manfiy hisoblaydi. Shuning uchun avval chizma, keyin integral. Ikkinchi xato — ayirmani teskari yozish: pastki ayiruv yuqori. Yuza manfiy chiqsa — bu signal!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\int_0^2 (x^2 - 1)\,dx = \frac{2}{3}$ — yuza emas! ✗`,
              color: RED,
            },
            { type: 'write', text: r`$S = \frac{2}{3} + \frac{4}{3} = 2$ ✓`, color: GREEN },
            { type: 'write', text: r`$S < 0$ → yuqori va pastki almashgan`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — hajm formulasida pi ni yoki kvadratni unutish. Igrek teng iks, noldan uchgacha aylantirilsa — konus, radiusi uch, balandligi uch. Maktab formulasi bo'yicha hajmi — uchdan bir pi r kvadrat h, to'qqiz pi. Integral ham shuni berishi kerak — bu formulani tekshirishning yaxshi usuli.`,
          board: [
            {
              type: 'formula',
              latex: r`V = \pi\int_a^b f^2(x)\,dx \quad (\pi \text{ va kvadrat!})`,
            },
            { type: 'box', color: GREEN },
            {
              type: 'write',
              text: r`Konus: $\frac{1}{3}\pi r^2 h = \frac{1}{3}\pi \cdot 9 \cdot 3 = 9\pi$`,
            },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Igrek teng iks grafigi ostidagi figura, noldan uchgacha, iks o'qi atrofida aylantirildi. Integral bilan hajmni hisoblang.`,
          board: [{ type: 'formula', latex: r`V = \pi\int_0^3 x^2\,dx = \ ?` }],
          check: {
            question: r`$y = x$, $x \in [0; 3]$ ni $Ox$ atrofida aylantirishdan hosil bo'lgan jism hajmi:`,
            choices: [r`$\frac{9\pi}{2}$`, '$9$', r`$27\pi$`, r`$9\pi$`],
            answerIndex: 3,
            explanation: r`$V = \pi \cdot \frac{x^3}{3}\Big|_0^3 = \pi \cdot 9 = 9\pi$ — konus formulasi bilan mos. ($\frac{9\pi}{2} = \pi\int_0^3 x\,dx$ — kvadrat unutilgan, $9$ — $\pi$ unutilgan.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ikki egri chiziq orasidagi yuza: $S = \int_a^b (f - g)\,dx$, $[a; b]$ da $f \ge g$.
\item Chegaralar — kesishish nuqtalari; kim yuqorida ekanini oraliqdagi nuqta bilan tekshiramiz.
\item Funksiya ishorasi o'zgarsa — bo'laklab hisoblaymiz; yuza doim musbat.
\item Aylanma jism hajmi: $V = \pi\int_a^b f^2(x)\,dx$.
\end{itemize}
\textbf{Keyingi mavzular:} integralning fizik tatbiqlari (yo'l, ish), aylanma jismlar sirti.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ikki egri chiziq orasidagi yuza — yuqoridagi ayiruv pastdagi funksiya integrali. Chegaralar — kesishish nuqtalari. Funksiya o'qdan pastga tushsa, yuzani bo'laklab hisoblaymiz — integralning o'zi ishorali. Aylanma jism hajmi — pi karra f kvadrat integrali.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`S = \int_a^b \big(f(x) - g(x)\big)\,dx, \qquad f \ge g` },
            { type: 'formula', latex: r`V = \pi\int_a^b f^2(x)\,dx` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Avval chizma, keyin integral!', color: GREEN },
          ],
        },
        {
          say: r`Integral — yig'ish quroli: kichik bo'laklarni qo'shib, butunni topadi. Bugun yuzani balandliklardan, hajmni doiralardan yig'dik; fizikada xuddi shunday yo'lni tezlikdan, ishni kuchdan yig'ishadi. Imtihonda chizmani albatta chizing — u yarim yechim. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: yo‘l, ish, aylanma jism sirti' },
            { type: 'write', text: 'Integral — kichik bo‘laklar yig‘indisi', color: GREEN },
          ],
        },
      ],
    },
  ],
};
