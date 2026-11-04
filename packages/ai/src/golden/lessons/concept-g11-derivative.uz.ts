import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 11-sinf. Tushuncha darsi: hosila ta'rifi, ma'nosi va hisoblash qoidalari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s1',
  conceptId: 'g11-derivative',
  locale: 'uz',
  grade: 11,
  plan: {
    title: "Hosila: ta'rifi, ma'nosi va hisoblash qoidalari",
    objectives: [
      "Hosilani o'rtacha o'zgarish tezligining limiti sifatida ta'riflay oladi",
      "Hosilaning geometrik (urinma burchak koeffitsiyenti) va fizik (oniy tezlik) ma'nosini tushuntira oladi",
      "Ta'rif bo'yicha (x²)' = 2x va (kx + b)' = k ni keltirib chiqara oladi",
      "Asosiy hosilalar jadvali va yig'indi, ko'paytma, bo'linma, murakkab funksiya qoidalarini qo'llay oladi",
      'Urinma tenglamasini tuza oladi',
    ],
    prerequisites: [
      'Chiziqli funksiya va burchak koeffitsiyenti',
      'Funksiya limiti',
      "Qisqa ko'paytirish formulalari",
      'Trigonometrik funksiyalar',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: burchak koeffitsiyenti va o‘rtacha tezlik',
        goal: "To'g'ri chiziq qiyaligi va o'rtacha tezlikni Δy/Δx sifatida yangilash",
        keyPoints: ['k = Δy/Δx', 'O‘rtacha tezlik = Δs/Δt'],
        exampleIdeas: ['(1; 2) va (3; 8) → k = 3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Spidometr nimani ko‘rsatadi?',
        goal: "O'rtacha tezlik bilan oniy tezlik farqini ko'rsatish",
        keyPoints: [
          's(t) = t²',
          'O‘rtacha tezlik [0; 2] da 2 m/s, lekin tezlik o‘zgarib turadi',
          'Egri chiziqqa urinma qiyaligi',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Oraliqni kichraytiramiz',
        goal: "t = 2 atrofida o'rtacha tezlik 4 ga intilishini kashf qilish",
        keyPoints: ['(s(2 + h) − s(2))/h = 4 + h', 'h = 1; 0,1; 0,01', 'h → 0 da 4'],
        exampleIdeas: ['t = 3 da 6'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Hosila ta'rifi va ma'nosi",
        goal: "Ta'rif, geometrik va fizik ma'no, ta'rif bo'yicha hisoblash",
        keyPoints: [
          "f'(x₀) = lim (f(x₀ + Δx) − f(x₀))/Δx",
          'Urinma burchak koeffitsiyenti',
          'Oniy tezlik',
          "(x²)' = 2x, (C)' = 0, (kx + b)' = k",
        ],
        exampleIdeas: ['y = x² ga x = −1 dagi urinma qiyaligi −2'],
      },
      {
        id: 'rules',
        kind: 'theorem',
        title: 'Hosilalar jadvali va qoidalar',
        goal: 'Asosiy formulalar va to‘rt qoida, hisoblash algoritmi',
        keyPoints: [
          "(xⁿ)' = nxⁿ⁻¹, (√x)' = 1/(2√x), (sin x)' = cos x, (cos x)' = −sin x",
          "(u ± v)' = u' ± v', (Cu)' = Cu'",
          "(uv)' = u'v + uv', (u/v)' = (u'v − uv')/v²",
          "(f(g(x)))' = f'(g(x)) · g'(x)",
        ],
        exampleIdeas: ["(3x⁴)' = 12x³", "f = x³ − 3x² + 5: f'(2) = 0"],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Ko‘phad → ko‘paytma → bo‘linma → murakkab funksiya → urinma',
        keyPoints: [
          '2x⁵ − 4x³ + x − 7',
          'x² sin x',
          '(x + 1)/(x − 1)',
          '(3x − 1)⁵, sin 2x',
          'y = x² − 3x + 1 ga x₀ = 2 dagi urinma',
        ],
        exampleIdeas: [
          '10x⁴ − 12x² + 1',
          '2x sin x + x² cos x',
          '−2/(x − 1)²',
          '15(3x − 1)⁴; 2 cos 2x',
          'y = x − 3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Qoidalarni noto‘g‘ri qo‘llashni ko‘rib, tuzatish',
        keyPoints: [
          "(uv)' = u'v' deb yozish",
          "(sin 2x)' = cos 2x — ichki hosilani unutish",
          "(5)' = 5, (x³)' = 3x³",
        ],
        exampleIdeas: ["(x · x)' = 2x ≠ 1", "(x cos x)'"],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          "Hosila — funksiya o'zgarishining oniy tezligi: f'(x₀) = lim Δf/Δx.",
          "Geometrik ma'no: urinmaning burchak koeffitsiyenti; urinma: y = f(x₀) + f'(x₀)(x − x₀).",
          "Ko'paytma va murakkab funksiya hosilasi uchun maxsus qoidalar bor.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`$y = kx + b$ to'g'ri chiziqning \textbf{burchak koeffitsiyenti} $k$ — argument $1$ ga oshganda funksiya qanchaga o'zgarishi. Chiziqdagi ikki nuqta bo'yicha:
\[ k = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}. \]
Harakatda esa $\frac{\Delta s}{\Delta t}$ — $\Delta t$ vaqt oralig'idagi \textbf{o'rtacha tezlik}.
\begin{example}
$(1; 2)$ va $(3; 8)$ nuqtalardan o'tuvchi chiziq: $k = \frac{8 - 2}{3 - 1} = 3$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun matematik analizning markaziy tushunchasi — hosila bilan tanishamiz. U o'zgarish tezligini o'lchaydi. Avval eslaylik: to'g'ri chiziqning qiyaligi — burchak koeffitsiyenti k — igrek o'zgarishining iks o'zgarishiga nisbati.`,
          board: [
            { type: 'write', text: 'Burchak koeffitsiyenti', color: BLUE },
            {
              type: 'formula',
              latex: r`k = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}`,
            },
            { type: 'axes' },
            { type: 'plot', expr: '3*x - 1', color: BLUE },
            { type: 'point', at: [1, 2], label: '(1; 2)' },
            { type: 'point', at: [3, 8], label: '(3; 8)' },
          ],
        },
        {
          say: r`Harakatda ham xuddi shu nisbat bor: yo'l o'zgarishini vaqt o'zgarishiga bo'lsak, o'rtacha tezlik chiqadi. Masalan, ikki soatda bir yuz yigirma kilometr — o'rtacha soatiga oltmish kilometr.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`v_{\text{o'rt}} = \frac{\Delta s}{\Delta t}` },
            { type: 'write', text: r`$\frac{120 \text{ km}}{2 \text{ soat}} = 60$ km/soat` },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Bir, ikki va uch, sakkiz nuqtalardan o'tuvchi to'g'ri chiziqning burchak koeffitsiyenti nechaga teng?`,
          board: [{ type: 'write', text: r`$(1; 2)$, $(3; 8)$: $\ k = \ ?$`, color: RED }],
          check: {
            question: r`$(1; 2)$ va $(3; 8)$ nuqtalardan o'tuvchi to'g'ri chiziqning burchak koeffitsiyenti:`,
            choices: ['$6$', '$3$', r`$\frac{1}{3}$`, '$2$'],
            answerIndex: 1,
            explanation: r`$k = \frac{8 - 2}{3 - 1} = \frac{6}{2} = 3$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Jism $s(t) = t^2$ qonun bo'yicha harakatlanadi ($s$ — metr, $t$ — sekund). $t = 2$ s paytdagi tezlik qancha?
\end{example}
$[0; 2]$ oraliqda o'rtacha tezlik $\frac{4 - 0}{2} = 2$ m/s. Lekin jism tezlashib bormoqda: boshida sekin, keyin tez. Avtomobil spidometri o'rtacha emas, \textbf{oniy} tezlikni ko'rsatadi. Grafikda bu savol shunday: $y = x^2$ egri chiziqning qiyaligi $x = 2$ nuqtada qancha? Egri chiziqning qiyaligi har nuqtada har xil — uni \textbf{urinma} qiyaligi bilan o'lchaymiz.`,
      steps: [
        {
          say: r`Endi savol. Jism es teng te kvadrat qonun bo'yicha harakatlanadi. Ikkinchi sekunddagi tezligi qancha? Nol bilan ikki orasida o'rtacha tezlik — sekundiga ikki metr. Lekin jism tezlashmoqda: boshida sekin, oxirida tez. Spidometr esa aynan shu paytdagi, oniy tezlikni ko'rsatadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$s(t) = t^2$: $\ v(2) = \ ?$`, color: BLUE },
            { type: 'write', text: r`$[0; 2]$: $\ v_{\text{o'rt}} = \frac{4 - 0}{2} = 2$ m/s` },
            { type: 'write', text: 'Oniy tezlik qanday topiladi?', color: RED },
          ],
        },
        {
          say: r`Grafikda bu boshqacha ko'rinadi. To'g'ri chiziqning qiyaligi hamma joyda bir xil, egri chiziqniki esa har nuqtada har xil. Nuqtadagi qiyalikni o'sha nuqtadagi urinma ko'rsatadi. Uni qanday hisoblaymiz? Bu savolga hosila javob beradi.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [0.25, -3], to: [3, 8], color: RED },
            { type: 'point', at: [2, 4], label: '(2; 4)' },
            { type: 'write', text: 'Urinma qiyaligi = ?', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$[2; 2 + h]$ oraliqdagi o'rtacha tezlikni hisoblaymiz:
\[ \frac{s(2 + h) - s(2)}{h} = \frac{(2 + h)^2 - 4}{h} = \frac{4h + h^2}{h} = 4 + h. \]
\begin{center}
\begin{tabular}{cc}
$h$ & o'rtacha tezlik \\
$1$ & $5$ \\
$0{,}1$ & $4{,}1$ \\
$0{,}01$ & $4{,}01$
\end{tabular}
\end{center}
$h$ nolga yaqinlashgani sari o'rtacha tezlik $4$ ga yaqinlashadi: $\lim\limits_{h \to 0} (4 + h) = 4$. Demak, $t = 2$ s dagi oniy tezlik $4$ m/s.`,
      steps: [
        {
          say: r`Keling, javobni o'zimiz topamiz. Ikki va ikki qo'shuv h oralig'ida o'rtacha tezlikni hisoblaymiz. Yo'l o'zgarishi — ikki qo'shuv h ning kvadrati ayiruv to'rt. Qavsni ochsak, to'rt h qo'shuv h kvadrat. h ga bo'lsak — to'rt qo'shuv h.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\frac{s(2 + h) - s(2)}{h} = \frac{(2 + h)^2 - 4}{h}` },
            { type: 'formula', latex: r`= \frac{4h + h^2}{h} = 4 + h` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi oraliqni kichraytiramiz. h bir bo'lsa — besh, nol butun o'ndan bir bo'lsa — to'rt butun o'ndan bir, nol butun yuzdan bir bo'lsa — to'rt butun yuzdan bir. Qarang, h nolga intilgan sari o'rtacha tezlik to'rtga intiladi. Demak, oniy tezlik — sekundiga to'rt metr!`,
          board: [
            { type: 'write', text: r`$h = 1$: $\ 5$` },
            { type: 'write', text: r`$h = 0{,}1$: $\ 4{,}1$` },
            { type: 'write', text: r`$h = 0{,}01$: $\ 4{,}01$` },
            { type: 'formula', latex: r`\lim_{h \to 0}(4 + h) = 4 \ \text{m/s}` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz sinab ko'ring: shu jismning uchinchi sekunddagi oniy tezligi qancha? Xuddi shunday hisoblang: uch qo'shuv h ning kvadrati ayiruv to'qqiz, bo'lingan h.`,
          board: [
            { type: 'write', text: r`$\frac{(3 + h)^2 - 9}{h} = \ ?$, $\ h \to 0$`, color: RED },
          ],
          check: {
            question: r`$s(t) = t^2$ bo'lsa, $t = 3$ dagi oniy tezlik:`,
            choices: ['$9$ m/s', '$6$ m/s', '$3$ m/s', '$7$ m/s'],
            answerIndex: 1,
            explanation: r`$\frac{6h + h^2}{h} = 6 + h \to 6$ m/s.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
$f$ funksiyaning $x_0$ nuqtadagi \textbf{hosilasi} deb, $\Delta x \to 0$ da funksiya orttirmasining argument orttirmasiga nisbati limitiga aytiladi:
\[ f'(x_0) = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}. \]
\end{definition}
\textbf{Fizik ma'nosi:} $s(t)$ harakat qonuni bo'lsa, $s'(t_0)$ — $t_0$ paytdagi oniy tezlik.

\textbf{Geometrik ma'nosi:} $f'(x_0)$ — grafikka $(x_0; f(x_0))$ nuqtada o'tkazilgan urinmaning burchak koeffitsiyenti. Urinma tenglamasi:
\[ y = f(x_0) + f'(x_0)(x - x_0). \]
\begin{example}
$(x^2)' = 2x$: $\ \frac{(x + \Delta x)^2 - x^2}{\Delta x} = \frac{2x\Delta x + \Delta x^2}{\Delta x} = 2x + \Delta x \to 2x$. Xuddi shunday $(C)' = 0$, $(kx + b)' = k$.
\end{example}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Funksiyaning nuqtadagi hosilasi — funksiya orttirmasining argument orttirmasiga nisbati limiti, argument orttirmasi nolga intilganda. Biz hozir aynan shuni hisobladik! Hosila f shtrix deb belgilanadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Hosila ta'rifi", color: BLUE },
            {
              type: 'formula',
              latex: r`f'(x_0) = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Hosilaning ikki ma'nosi bor. Fizikada — oniy tezlik. Geometriyada — urinmaning burchak koeffitsiyenti. Grafikda kesuvchi chiziqni olamiz: Δx kichraygan sari u urinmaga aylanadi, uning qiyaligi esa hosilaga. Shundan urinma tenglamasi kelib chiqadi.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'line', from: [-1, -3], to: [3, 5], color: RED },
            { type: 'line', from: [-0.5, -3.5], to: [3, 7], color: GRAY },
            { type: 'point', at: [1, 1], label: 'M' },
            { type: 'point', at: [2, 4], label: 'N' },
            { type: 'formula', latex: r`y = f(x_0) + f'(x_0)(x - x_0)` },
          ],
        },
        {
          say: r`Ta'rif bo'yicha iks kvadratning hosilasini topamiz. Iks qo'shuv delta iksning kvadrati ayiruv iks kvadrat — ikki iks delta iks qo'shuv delta iks kvadrat. Delta iksga bo'lamiz — ikki iks qo'shuv delta iks. Limit — ikki iks. O'zgarmasning hosilasi nol, chiziqli funksiyaniki — k.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\frac{(x + \Delta x)^2 - x^2}{\Delta x} = 2x + \Delta x \to 2x`,
            },
            { type: 'write', text: r`$(x^2)' = 2x$`, color: GREEN },
            { type: 'write', text: r`$(C)' = 0$, $\ (kx + b)' = k$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Tekshiramiz. Igrek teng iks kvadrat parabolaga iks teng minus bir nuqtada urinma o'tkazildi. Uning burchak koeffitsiyenti nechaga teng?`,
          board: [{ type: 'write', text: r`$y = x^2$, $\ x_0 = -1$: $\ k = \ ?$`, color: RED }],
          check: {
            question: r`$y = x^2$ grafigiga $x_0 = -1$ nuqtada o'tkazilgan urinmaning burchak koeffitsiyenti:`,
            choices: ['$1$', '$-2$', '$2$', '$-1$'],
            answerIndex: 1,
            explanation: r`$k = f'(-1) = 2 \cdot (-1) = -2$. Chap tomonda parabola kamayadi — qiyalik manfiy.`,
          },
        },
      ],
    },
    /* 5. rules */
    {
      materialLatex: r`\begin{theorem}[asosiy hosilalar]
\[ (C)' = 0, \quad (x^n)' = nx^{n-1}, \quad (\sqrt{x})' = \frac{1}{2\sqrt{x}}, \quad (\sin x)' = \cos x, \quad (\cos x)' = -\sin x. \]
\end{theorem}
\begin{theorem}[hisoblash qoidalari]
$u$ va $v$ — differensiallanuvchi funksiyalar, $C$ — son:
\begin{align*}
(u \pm v)' &= u' \pm v', \qquad (Cu)' = Cu', \\
(uv)' &= u'v + uv', \\
\left(\frac{u}{v}\right)' &= \frac{u'v - uv'}{v^2} \quad (v \ne 0), \\
\bigl(f(g(x))\bigr)' &= f'(g(x)) \cdot g'(x).
\end{align*}
\end{theorem}
\begin{proof}[yig'indi qoidasining isboti]
$\frac{\Delta(u + v)}{\Delta x} = \frac{\Delta u}{\Delta x} + \frac{\Delta v}{\Delta x}$; $\Delta x \to 0$ da yig'indining limiti limitlar yig'indisiga teng: $u' + v'$.
\end{proof}
\begin{rule}
Hosila olishdan oldin funksiyaning \textbf{tuzilishini} aniqlang: yig'indimi, ko'paytmami, bo'linmami yoki murakkab funksiyami. Keyin mos qoidani qo'llang va soddalashtiring.
\end{rule}
\begin{example}
$f(x) = x^3 - 3x^2 + 5$: $f'(x) = 3x^2 - 6x$, $f'(2) = 12 - 12 = 0$ — bu nuqtada urinma gorizontal.
\end{example}`,
      steps: [
        {
          say: r`Har safar limit hisoblash noqulay. Shuning uchun bir marta hisoblangan natijalar jadvalga yig'ilgan. Eng muhimi: iksning n-darajasining hosilasi — n karra iksning n ayiruv birinchi darajasi. Ko'rsatkich oldinga tushadi va bittaga kamayadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Hosilalar jadvali', color: BLUE },
            { type: 'formula', latex: r`(x^n)' = nx^{n-1}` },
            { type: 'box', color: RED },
            {
              type: 'formula',
              latex: r`(\sqrt{x})' = \frac{1}{2\sqrt{x}}, \quad (\sin x)' = \cos x, \quad (\cos x)' = -\sin x`,
            },
          ],
        },
        {
          say: r`Endi qoidalar. Yig'indining hosilasi — hosilalar yig'indisi, o'zgarmas ko'paytuvchi tashqariga chiqadi. Lekin ko'paytmaning hosilasi hosilalar ko'paytmasi emas! Birinchisining hosilasi karra ikkinchisi qo'shuv birinchisi karra ikkinchisining hosilasi. Bo'linma uchun ham o'z formulasi bor.`,
          board: [
            { type: 'formula', latex: r`(u \pm v)' = u' \pm v', \quad (Cu)' = Cu'` },
            { type: 'formula', latex: r`(uv)' = u'v + uv'` },
            { type: 'formula', latex: r`\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}` },
          ],
        },
        {
          say: r`Va murakkab funksiya: tashqi funksiyaning hosilasi, ichki funksiyani o'zgartirmasdan, karra ichki funksiyaning hosilasi. Masalan, iks kub ayiruv uch iks kvadrat qo'shuv besh: hosila — uch iks kvadrat ayiruv olti iks, ikkida esa nol. Demak, bu nuqtada urinma gorizontal.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\bigl(f(g(x))\bigr)' = f'(g(x)) \cdot g'(x)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$f = x^3 - 3x^2 + 5$: $\ f' = 3x^2 - 6x$` },
            { type: 'write', text: r`$f'(2) = 12 - 12 = 0$ — urinma gorizontal`, color: GREEN },
          ],
        },
        {
          say: r`Tekshiramiz. Uch iksning to'rtinchi darajasi hosilasi nimaga teng? O'zgarmas ko'paytuvchi va darajaning hosilasi.`,
          board: [{ type: 'write', text: r`$(3x^4)' = \ ?$`, color: RED }],
          check: {
            question: r`$(3x^4)'$ nimaga teng?`,
            choices: [r`$12x^4$`, r`$12x^3$`, r`$3x^3$`, r`$4x^3$`],
            answerIndex: 1,
            explanation: r`$3 \cdot 4x^{3} = 12x^3$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$(2x^5 - 4x^3 + x - 7)'$.
\end{example}
\begin{solution}
$10x^4 - 12x^2 + 1$.
\end{solution}
\begin{example}
$(x^2 \sin x)'$.
\end{example}
\begin{solution}
Ko'paytma: $2x \sin x + x^2 \cos x$.
\end{solution}
\begin{example}
$\left(\frac{x + 1}{x - 1}\right)'$.
\end{example}
\begin{solution}
$\frac{1 \cdot (x - 1) - (x + 1) \cdot 1}{(x - 1)^2} = \frac{-2}{(x - 1)^2}$.
\end{solution}
\begin{example}
$\bigl((3x - 1)^5\bigr)'$ va $(\sin 2x)'$.
\end{example}
\begin{solution}
$5(3x - 1)^4 \cdot 3 = 15(3x - 1)^4$; $\quad \cos 2x \cdot 2 = 2\cos 2x$.
\end{solution}
\begin{example}[imtihon darajasi]
$y = x^2 - 3x + 1$ grafigiga $x_0 = 2$ nuqtada o'tkazilgan urinma tenglamasini yozing.
\end{example}
\begin{solution}
$f(2) = 4 - 6 + 1 = -1$, $f'(x) = 2x - 3$, $f'(2) = 1$. $\ y = -1 + 1 \cdot (x - 2) = x - 3$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — ko'phad. Har bir hadni alohida differensiallaymiz: ikki iks beshinchi darajada — o'n iks to'rtinchi darajada; minus to'rt iks kub — minus o'n ikki iks kvadrat; iks — bir; minus yetti — nol.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $(2x^5 - 4x^3 + x - 7)'$`, color: BLUE },
            { type: 'write', text: r`$= 10x^4 - 12x^2 + 1$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — ko'paytma: iks kvadrat karra sinus iks. Birinchisining hosilasi — ikki iks, karra sinus iks; qo'shuv iks kvadrat karra sinusning hosilasi — kosinus iks.`,
          board: [
            {
              type: 'write',
              text: r`2) $(x^2 \sin x)' = (x^2)'\sin x + x^2(\sin x)'$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 2x\sin x + x^2\cos x$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — bo'linma: iks qo'shuv bir bo'lingan iks ayiruv bir. Suratning hosilasi bir, maxrajniki ham bir. Formula bo'yicha hisoblang va soddalashtiring.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`3)\ \left(\frac{x + 1}{x - 1}\right)' = \frac{1 \cdot (x - 1) - (x + 1) \cdot 1}{(x - 1)^2}`,
            },
          ],
          check: {
            question: r`$\left(\frac{x + 1}{x - 1}\right)'$ nimaga teng?`,
            choices: [
              r`$\frac{2}{(x - 1)^2}$`,
              r`$1$`,
              r`$\frac{-2}{(x - 1)^2}$`,
              r`$\frac{2x}{(x - 1)^2}$`,
            ],
            answerIndex: 2,
            explanation: r`Surat: $x - 1 - x - 1 = -2$, javob $\frac{-2}{(x - 1)^2}$.`,
          },
        },
        {
          say: r`To'rtinchisi — murakkab funksiya. Uch iks ayiruv birning beshinchi darajasi: tashqi funksiya — beshinchi daraja, ichki — uch iks ayiruv bir. Besh karra ichki funksiyaning to'rtinchi darajasi, karra ichki hosila — uch. Sinus ikki iks: kosinus ikki iks karra ikki.`,
          board: [
            {
              type: 'write',
              text: r`4) $\bigl((3x - 1)^5\bigr)' = 5(3x - 1)^4 \cdot 3 = 15(3x - 1)^4$`,
              color: GREEN,
            },
            { type: 'write', text: r`$(\sin 2x)' = \cos 2x \cdot 2 = 2\cos 2x$`, color: GREEN },
          ],
          check: {
            question: r`$\bigl((2x + 1)^3\bigr)'$ nimaga teng?`,
            choices: [r`$3(2x + 1)^2$`, r`$6(2x + 1)^2$`, r`$6x^2$`, r`$(2x + 1)^2$`],
            answerIndex: 1,
            explanation: r`$3(2x + 1)^2 \cdot (2x + 1)' = 3(2x + 1)^2 \cdot 2 = 6(2x + 1)^2$.`,
          },
        },
        {
          say: r`Va imtihon darajasidagi masala — urinma tenglamasi. Igrek teng iks kvadrat ayiruv uch iks qo'shuv bir, iks nol — ikki. Avval funksiya qiymati: to'rt ayiruv olti qo'shuv bir — minus bir. Keyin hosila: ikki iks ayiruv uch, ikkida — bir. Formulaga qo'yamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $f = x^2 - 3x + 1$, $\ x_0 = 2$`, color: BLUE },
            { type: 'write', text: r`$f(2) = -1$, $\ f'(x) = 2x - 3$, $\ f'(2) = 1$` },
            { type: 'write', text: r`$y = -1 + 1 \cdot (x - 2) = x - 3$`, color: GREEN },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 3*x + 1', color: BLUE },
            { type: 'plot', expr: 'x - 3', color: RED },
            { type: 'point', at: [2, -1], label: '(2; −1)' },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$(uv)' = u'v'$ \emph{noto'g'ri}. Tekshiruv: $(x \cdot x)' = (x^2)' = 2x$, lekin $x' \cdot x' = 1$. To'g'risi: $(uv)' = u'v + uv'$.
\end{remark}
\begin{remark}[2-xato]
Ichki funksiya hosilasini unutish: $(\sin 2x)' = \cos 2x$ \emph{noto'g'ri}, to'g'risi $2\cos 2x$; $\ \bigl((3x - 1)^5\bigr)' = 5(3x - 1)^4$ \emph{noto'g'ri}, to'g'risi $15(3x - 1)^4$.
\end{remark}
\begin{remark}[3-xato]
O'zgarmasning hosilasi: $(5)' = 5$, $(\pi^2)' = 2\pi$ \emph{noto'g'ri} — bular sonlar, hosilasi $0$. Daraja: $(x^3)' = 3x^3$ \emph{noto'g'ri}, ko'rsatkich bittaga kamayadi: $3x^2$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Eng ko'p uchraydigani — ko'paytmaning hosilasini hosilalar ko'paytmasi deb yozish. Oson tekshiruv: iks karra iks — iks kvadrat, hosilasi ikki iks. Hosilalar ko'paytmasi esa bir karra bir — bir. Teng emas!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(uv)' = u'v'$ ✗`, color: RED },
            { type: 'write', text: r`$(x \cdot x)' = 2x$, lekin $x' \cdot x' = 1$`, color: RED },
            { type: 'write', text: r`$(uv)' = u'v + uv'$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — ichki funksiya hosilasini unutish: sinus ikki iks hosilasi ikki kosinus ikki iks, oddiy kosinus emas. Uchinchi xato — sonning hosilasi. Besh ham, pi kvadrat ham — o'zgarmas son, ularning hosilasi nol. Va iks kubda ko'rsatkichni kamaytirishni unutmaslik kerak.`,
          board: [
            { type: 'write', text: r`$(\sin 2x)' = \cos 2x$ ✗ $\quad 2\cos 2x$ ✓`, color: RED },
            { type: 'write', text: r`$(\pi^2)' = 2\pi$ ✗ $\quad 0$ ✓`, color: RED },
            { type: 'write', text: r`$(x^3)' = 3x^3$ ✗ $\quad 3x^2$ ✓`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks karra kosinus iksning hosilasi nimaga teng? Ko'paytma qoidasini va kosinus hosilasining ishorasini eslang.`,
          board: [{ type: 'write', text: r`$(x\cos x)' = \ ?$`, color: RED }],
          check: {
            question: r`$(x\cos x)'$ nimaga teng?`,
            choices: [r`$-\sin x$`, r`$\cos x + x\sin x$`, r`$\cos x - x\sin x$`, r`$-x\sin x$`],
            answerIndex: 2,
            explanation: r`$x' \cos x + x(\cos x)' = \cos x - x\sin x$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $f'(x_0) = \lim\limits_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}$ — o'zgarishning oniy tezligi.
\item Geometrik ma'no: urinmaning burchak koeffitsiyenti; $y = f(x_0) + f'(x_0)(x - x_0)$.
\item $(x^n)' = nx^{n-1}$, $(\sin x)' = \cos x$, $(\cos x)' = -\sin x$, $(C)' = 0$.
\item $(uv)' = u'v + uv'$, $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$, $(f(g(x)))' = f'(g(x))g'(x)$.
\end{itemize}
\textbf{Keyingi mavzular:} hosila yordamida funksiyani tekshirish (o'sish-kamayish, ekstremumlar), eng katta va eng kichik qiymat masalalari, boshlang'ich funksiya va integral.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Hosila — o'zgarishning oniy tezligi, orttirmalar nisbatining limiti. Grafikda u urinmaning qiyaligi. Hisoblash uchun jadval va to'rtta qoida yetarli, lekin ko'paytma va murakkab funksiya qoidalariga alohida e'tibor bering.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`f'(x_0) = \lim_{\Delta x \to 0} \frac{\Delta f}{\Delta x}`,
            },
            { type: 'formula', latex: r`(x^n)' = nx^{n-1},\quad (uv)' = u'v + uv'` },
            { type: 'formula', latex: r`y = f(x_0) + f'(x_0)(x - x_0)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keyingi darsda hosila yordamida funksiyani tekshiramiz: qayerda o'sadi, qayerda kamayadi, eng katta va eng kichik qiymati qayerda. Bu Milliy sertifikatning eng ko'p ball beradigan mavzularidan biri. Mashqlarda avval funksiya tuzilishini aniqlang. Omad!`,
          board: [
            { type: 'write', text: r`Keyin: $f' > 0$ — o'sadi, $f' < 0$ — kamayadi` },
            { type: 'write', text: r`$f'(x_0) = 0$ — ekstremumga nomzod`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
