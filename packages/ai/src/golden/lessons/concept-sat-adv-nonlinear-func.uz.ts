import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 9-sinf. Tushuncha darsi: kvadrat funksiya va uning grafigi (parabola) — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s1',
  conceptId: 'sat-adv-nonlinear-func',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Kvadrat funksiya va uning grafigi',
    objectives: [
      "y = ax² + bx + c funksiya grafigi parabola ekanini va a ning ishorasi tarmoqlar yo'nalishini belgilashini tushuntira oladi",
      "To'la kvadrat ajratib, parabola uchining koordinatalarini keltirib chiqara oladi: x₀ = −b/(2a)",
      'Parabolani reja asosida (uch, o‘q, Oy bilan kesishish, nollar) chiza oladi',
      'Funksiyaning eng katta/eng kichik qiymatini, qiymatlar sohasini va monotonlik oraliqlarini topa oladi',
      'Hayotiy masalalarda (otilgan to‘p) eng katta qiymatni topa oladi',
    ],
    prerequisites: [
      'y = x² funksiya',
      'Kvadrat tenglama va diskriminant',
      "To'la kvadrat ajratish",
      'Koordinata tekisligi',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: y = x² parabola',
        goal: 'y = x² grafigining xossalarini yangilash',
        keyPoints: ['Jadval: x = −2…2', 'Uchi (0; 0), Oy o‘qiga nisbatan simmetrik', 'y ≥ 0'],
        exampleIdeas: ['(−3; 9) grafikda yotadi'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'To‘p qancha balandlikka chiqadi?',
        goal: 'Eng katta qiymatni topish zaruratini ko‘rsatish',
        keyPoints: ['h(t) = 20t − 5t²', 'Qachon eng baland? Qancha?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Parabolani siljitamiz',
        goal: 'y = x² + n, y = (x − m)², y = −x², y = 2x² grafiklarini solishtirish',
        keyPoints: [
          '+n — yuqoriga',
          '(x − m) — o‘ngga',
          'minus — ag‘dariladi',
          '|a| > 1 — torayadi',
        ],
        exampleIdeas: ['y = (x + 1)² − 2 uchi (−1; −2)'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: "Kvadrat funksiya: ta'rif va parabola uchi",
        goal: "To'la kvadrat ajratib, uch formulasini va xossalarni isbotlash",
        keyPoints: [
          'y = ax² + bx + c, a ≠ 0',
          'y = a(x − x₀)² + y₀',
          'x₀ = −b/(2a), y₀ = f(x₀)',
          'a > 0 — tarmoqlar yuqoriga, a < 0 — pastga',
        ],
        exampleIdeas: ['y = x² − 6x + 5 → (3; −4)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Parabolani chizish rejasi',
        goal: 'Olti qadamli reja bo‘yicha grafik chizish',
        keyPoints: [
          'Yo‘nalish',
          'Uch va o‘q',
          'Oy bilan kesishish (0; c) va simmetrik nuqta',
          'Nollar',
          'Chizish',
        ],
        exampleIdeas: ['y = x² − 4x + 3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Pastga qaragan parabola, eng katta qiymat, qiymatlar sohasi, koeffitsiyentlarni topish',
        keyPoints: [
          'y = −x² + 2x + 3',
          'To‘p: h = 20t − 5t²',
          'y = 2x² − 8x + 5: E(y), monotonlik',
          'Uchi (3; −2) bo‘lgan y = x² + bx + c',
          'Grafik bo‘yicha a, b, c ishoralari',
        ],
        exampleIdeas: ['(1; 4)', '20 m, t = 2 s', '[−3; +∞)', 'c = 7', 'a < 0, b > 0, c > 0'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Uch formulasi va siljitish bilan bog‘liq xatolar',
        keyPoints: [
          'x₀ = b/(2a) deb ishorani yo‘qotish',
          '(x − 3)² ni chapga siljitish',
          '−x² ni hisoblashda xato',
        ],
        exampleIdeas: ['y = (x + 2)² − 5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy xossalarni jamlash',
        keyPoints: [
          'y = ax² + bx + c ning grafigi — parabola; a > 0 da tarmoqlar yuqoriga, a < 0 da pastga.',
          'Uchi: x₀ = −b/(2a), y₀ = f(x₀); simmetriya o‘qi x = x₀.',
          'Eng katta yoki eng kichik qiymat parabola uchida erishiladi.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`$y = x^2$ funksiyaning qiymatlari jadvali:
\begin{center}
\begin{tabular}{ccc}
$x$ & $\pm 1$ & $\pm 2$ \\
$y$ & $1$ & $4$
\end{tabular}
\end{center}
va $x = 0$ da $y = 0$. Grafik — \textbf{parabola}. Xossalari:
\begin{itemize}
\item uchi — $(0; 0)$ nuqta, bu funksiyaning eng kichik qiymati;
\item $Oy$ o'qiga nisbatan simmetrik: $(-x)^2 = x^2$;
\item $x \le 0$ da kamayadi, $x \ge 0$ da o'sadi; barcha qiymatlari $y \ge 0$.
\end{itemize}`,
      steps: [
        {
          say: r`Salom! Bugun 9-sinfning eng muhim funksiyasi — kvadrat funksiya bilan tanishamiz. Avval eng sodda kvadrat funksiyani eslaylik: igrek teng iks kvadrat. Jadval tuzamiz: nolda nol, plyus-minus birda bir, plyus-minus ikkida to'rt.`,
          board: [
            { type: 'write', text: r`$y = x^2$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'point', at: [-2, 4], label: '(−2; 4)' },
            { type: 'point', at: [2, 4], label: '(2; 4)' },
          ],
        },
        {
          say: r`Bu egri chiziq parabola deyiladi. Qarang: u igrek o'qiga nisbatan simmetrik, chunki minus iksning kvadrati iks kvadratga teng. Eng past nuqtasi — uchi — koordinatalar boshida. Chapda funksiya kamayadi, o'ngda o'sadi.`,
          board: [
            { type: 'write', text: r`Uchi $(0; 0)$, simmetriya o'qi — $Oy$` },
            { type: 'write', text: r`$x \le 0$: kamayadi; $\ x \ge 0$: o'sadi` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Quyidagi nuqtalardan qaysi biri igrek teng iks kvadrat grafigida yotadi?`,
          board: [],
          check: {
            question: r`Qaysi nuqta $y = x^2$ grafigida yotadi?`,
            choices: [r`$(3; 6)$`, r`$(-3; -9)$`, r`$(-3; 9)$`, r`$(9; 3)$`],
            answerIndex: 2,
            explanation: r`$(-3)^2 = 9$, demak $(-3; 9)$ grafikda yotadi.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
To'p yerdan tik yuqoriga otildi. Uning $t$ sekunddan keyingi balandligi (metrda) taxminan $h(t) = 20t - 5t^2$ formula bilan ifodalanadi. To'p qachon eng yuqori nuqtaga chiqadi va bu balandlik qancha?
\end{example}
Jadval tuzsak: $h(1) = 15$, $h(2) = 20$, $h(3) = 15$. Eng katta qiymat $t = 2$ da bo'lganga o'xshaydi, lekin $t = 1{,}9$ yoki $t = 2{,}1$ da balandroq emasmi? Taxmin isbot emas. Bizga $y = ax^2 + bx + c$ grafigining «cho'qqisini» aniq topish usuli kerak.`,
      steps: [
        {
          say: r`Endi hayotiy savol. To'pni tik yuqoriga otdik. Uning balandligi vaqtga bog'liq: h teng yigirma t ayiruv besh t kvadrat. To'p qachon eng baland nuqtaga chiqadi va qancha balandlikka?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Otilgan to‘p', color: BLUE },
            { type: 'formula', latex: r`h(t) = 20t - 5t^2` },
            { type: 'write', text: r`$h(1) = 15$, $\ h(2) = 20$, $\ h(3) = 15$` },
          ],
        },
        {
          say: r`Jadvalga qarab, ikkinchi sekundda eng baland deb taxmin qilish mumkin. Lekin bir butun o'ndan to'qqizda yoki ikki butun o'ndan birda balandroq emasmi? Taxmin isbot emas. Bunday funksiyaning cho'qqisini aniq topishni bugun o'rganamiz.`,
          board: [
            { type: 'write', text: 'Eng katta qiymat qayerda? Aniq!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$y = x^2$ parabolani o'zgartirib ko'ramiz:
\begin{itemize}
\item $y = x^2 + n$ — parabola $n$ birlik \textbf{yuqoriga} ($n < 0$ bo'lsa pastga) siljiydi;
\item $y = (x - m)^2$ — parabola $m$ birlik \textbf{o'ngga} ($m < 0$ bo'lsa chapga) siljiydi, uchi $(m; 0)$;
\item $y = -x^2$ — parabola $Ox$ o'qiga nisbatan ag'dariladi, tarmoqlar pastga qaraydi;
\item $y = 2x^2$ — parabola «torayadi», $y = \frac{1}{2}x^2$ — «kengayadi».
\end{itemize}
Demak, $y = a(x - m)^2 + n$ grafigi — uchi $(m; n)$ nuqtada bo'lgan parabola.`,
      steps: [
        {
          say: r`Keling, parabolani siljitib ko'ramiz. Iks kvadratga ikki qo'shsak, har bir nuqta ikki birlik yuqoriga ko'tariladi. Iks o'rniga iks ayiruv uch qo'ysak — parabola uch birlik o'ngga suriladi. Diqqat: minus uch, lekin o'ngga! Chunki uch nuqtasida qavs nolga aylanadi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: GRAY },
            { type: 'plot', expr: 'x^2 + 2', color: BLUE },
            { type: 'plot', expr: '(x - 3)^2', color: RED },
            { type: 'write', text: r`$y = x^2 + 2$ — yuqoriga 2`, color: BLUE },
            { type: 'write', text: r`$y = (x - 3)^2$ — o'ngga 3`, color: RED },
          ],
        },
        {
          say: r`Endi a koeffitsiyentining ta'siri. Minus iks kvadrat — parabola ag'dariladi, tarmoqlari pastga qaraydi. Ikki iks kvadrat — har bir qiymat ikki marta katta, parabola torayadi. Shunday qilib, a ning ishorasi yo'nalishni, kattaligi esa kengligini belgilaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: GRAY },
            { type: 'plot', expr: '-x^2', color: RED },
            { type: 'plot', expr: '2*x^2', color: BLUE },
            { type: 'write', text: r`$y = -x^2$ — pastga, $\ y = 2x^2$ — tor` },
            { type: 'write', text: r`$y = a(x - m)^2 + n$: uchi $(m; n)$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz: igrek teng iks qo'shuv birning kvadrati ayiruv ikki. Bu parabolaning uchi qayerda? Qavsni nolga aylantiradigan iks va keyin qo'shilgan songa qarang.`,
          board: [{ type: 'write', text: r`$y = (x + 1)^2 - 2$: uchi?`, color: RED }],
          check: {
            question: r`$y = (x + 1)^2 - 2$ parabolaning uchi:`,
            choices: [r`$(1; -2)$`, r`$(-1; -2)$`, r`$(-1; 2)$`, r`$(1; 2)$`],
            answerIndex: 1,
            explanation: r`$x + 1 = 0$ da $x = -1$, $y = -2$: parabola $1$ birlik chapga va $2$ birlik pastga siljigan.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
$y = ax^2 + bx + c$ ko'rinishidagi funksiya, bunda $a$, $b$, $c$ — sonlar va $a \ne 0$, \textbf{kvadrat funksiya} deyiladi.
\end{definition}
\begin{theorem}
Kvadrat funksiyaning grafigi — uchi $(x_0; y_0)$ nuqtada bo'lgan parabola, bunda
\[ x_0 = -\frac{b}{2a}, \qquad y_0 = f(x_0) = -\frac{D}{4a}, \quad D = b^2 - 4ac. \]
$a > 0$ da tarmoqlar yuqoriga, $a < 0$ da pastga yo'nalgan; simmetriya o'qi — $x = x_0$ to'g'ri chiziq.
\end{theorem}
\begin{proof}
To'la kvadrat ajratamiz:
\begin{align*}
ax^2 + bx + c &= a\left(x^2 + \frac{b}{a}x\right) + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a} + c \\
&= a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}.
\end{align*}
Demak $y = a(x - x_0)^2 + y_0$ — bu $y = ax^2$ parabolani uchi $(x_0; y_0)$ ga tushadigan qilib siljitish.
\end{proof}
Xususan, $a > 0$ da funksiyaning eng kichik qiymati $y_0$ ($x = x_0$ da), $a < 0$ da eng katta qiymati $y_0$.`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Igrek teng a iks kvadrat qo'shuv b iks qo'shuv c, bunda a nolga teng emas — bu kvadrat funksiya. Asosiy savol: uning grafigi qanday? Javob: bu ham parabola, faqat siljigan. Buni isbotlaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Kvadrat funksiya', color: BLUE },
            { type: 'formula', latex: r`y = ax^2 + bx + c, \quad a \ne 0` },
          ],
        },
        {
          say: r`Siljigan parabola ko'rinishi — a karra iks ayiruv m ning kvadrati qo'shuv n. Umumiy ifodani shu ko'rinishga keltiramiz: a ni qavsdan chiqaramiz va to'la kvadrat ajratamiz. Natijada iks nol — minus b bo'lingan ikki a chiqadi.`,
          board: [
            {
              type: 'formula',
              latex: r`ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}`,
            },
            { type: 'formula', latex: r`y = a(x - x_0)^2 + y_0` },
            { type: 'formula', latex: r`x_0 = -\frac{b}{2a}, \qquad y_0 = f(x_0)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Demak, grafik — uchi iks nol, igrek nol nuqtada bo'lgan parabola. a musbat bo'lsa, tarmoqlar yuqoriga va uchda eng kichik qiymat. a manfiy bo'lsa, tarmoqlar pastga va uchda eng katta qiymat. Igrek nolni hisoblash uchun formulani yodlash shart emas — iks nolni funksiyaga qo'yish kifoya.`,
          board: [
            { type: 'write', text: r`$a > 0$: tarmoqlar ↑, uchda eng kichik qiymat`, color: GREEN },
            { type: 'write', text: r`$a < 0$: tarmoqlar ↓, uchda eng katta qiymat`, color: RED },
            { type: 'write', text: r`Simmetriya o'qi: $x = x_0$` },
          ],
        },
        {
          say: r`Tekshiramiz. Igrek teng iks kvadrat ayiruv olti iks qo'shuv besh. Parabola uchining koordinatalarini toping: avval iks nol, keyin uni funksiyaga qo'ying.`,
          board: [{ type: 'write', text: r`$y = x^2 - 6x + 5$: uchi?`, color: RED }],
          check: {
            question: r`$y = x^2 - 6x + 5$ parabolaning uchi:`,
            choices: [r`$(-3; 32)$`, r`$(3; -4)$`, r`$(3; 5)$`, r`$(6; 5)$`],
            answerIndex: 1,
            explanation: r`$x_0 = -\frac{-6}{2} = 3$, $y_0 = 9 - 18 + 5 = -4$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[parabolani chizish rejasi]
\begin{enumerate}
\item $a$ ning ishorasi bo'yicha tarmoqlar yo'nalishini aniqlang.
\item Uchini toping: $x_0 = -\frac{b}{2a}$, $y_0 = f(x_0)$; simmetriya o'qi $x = x_0$ ni chizing.
\item $Oy$ bilan kesishish nuqtasi: $(0; c)$; unga o'qqa nisbatan simmetrik nuqta: $(2x_0; c)$.
\item $Ox$ bilan kesishish nuqtalari (nollar): $ax^2 + bx + c = 0$ ning ildizlari (agar $D \ge 0$).
\item Nuqtalarni silliq chiziq bilan tutashtiring.
\end{enumerate}
\end{rule}
\begin{example}
$y = x^2 - 4x + 3$: $a = 1 > 0$; $x_0 = 2$, $y_0 = 4 - 8 + 3 = -1$; $(0; 3)$ va $(4; 3)$; nollar $x = 1$, $x = 3$.
\end{example}`,
      steps: [
        {
          say: r`Endi parabolani chizish rejasi. Yo'nalish, uch, simmetriya o'qi, igrek o'qi bilan kesishish va nollar. Misol: igrek teng iks kvadrat ayiruv to'rt iks qo'shuv uch. a — bir, musbat, tarmoqlar yuqoriga. Iks nol — ikki, igrek nol — to'rt ayiruv sakkiz qo'shuv uch, ya'ni minus bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = x^2 - 4x + 3$`, color: BLUE },
            { type: 'write', text: r`1) $a = 1 > 0$ — tarmoqlar yuqoriga` },
            { type: 'write', text: r`2) $x_0 = 2$, $\ y_0 = 4 - 8 + 3 = -1$` },
            { type: 'write', text: r`3) $(0; 3)$ va simmetrik $(4; 3)$` },
          ],
        },
        {
          say: r`Ozod had uch — demak, parabola igrek o'qini nol, uch nuqtada kesadi. Simmetriya o'qi iks teng ikki, shuning uchun to'rt, uch nuqta ham grafikda. Endi barcha nuqtalarni belgilab, silliq chiziq bilan tutashtiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'line', from: [2, -2], to: [2, 6], color: GRAY },
            { type: 'plot', expr: 'x^2 - 4*x + 3', color: BLUE },
            { type: 'point', at: [2, -1], label: '(2; −1)' },
            { type: 'point', at: [0, 3], label: '(0; 3)' },
            { type: 'point', at: [4, 3], label: '(4; 3)' },
            { type: 'write', text: r`O'q: $x = 2$`, color: GRAY },
          ],
        },
        {
          say: r`Rejaning to'rtinchi qadami — nollar, ya'ni parabola iks o'qini kesadigan nuqtalar. Ular qaysi? Grafikka qarab yoki tenglamani yechib aniqlang.`,
          board: [{ type: 'write', text: r`4) $x^2 - 4x + 3 = 0$`, color: RED }],
          check: {
            question: r`$y = x^2 - 4x + 3$ funksiyaning nollari:`,
            choices: [r`$-1$ va $-3$`, r`$1$ va $3$`, r`$2$ va $-1$`, r`$0$ va $3$`],
            answerIndex: 1,
            explanation: r`Viet bo'yicha $x_1 + x_2 = 4$, $x_1x_2 = 3$: $x = 1$ va $x = 3$. Ular $x_0 = 2$ ga nisbatan simmetrik.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$y = -x^2 + 2x + 3$ grafigini chizing.
\end{example}
\begin{solution}
$a = -1 < 0$ — tarmoqlar pastga. $x_0 = -\frac{2}{2 \cdot (-1)} = 1$, $y_0 = -1 + 2 + 3 = 4$. $(0; 3)$ va $(2; 3)$. Nollar: $x^2 - 2x - 3 = 0$, $x = -1$, $x = 3$. Eng katta qiymat $4$.
\end{solution}
\begin{example}[to'p]
$h(t) = 20t - 5t^2$ ning eng katta qiymatini toping.
\end{example}
\begin{solution}
$a = -5 < 0$. $t_0 = -\frac{20}{2 \cdot (-5)} = 2$ s, $h(2) = 40 - 20 = 20$ m. To'p $t = 2$ s da eng yuqori — $20$ m balandlikda bo'ladi.
\end{solution}
\begin{example}
$y = 2x^2 - 8x + 5$ funksiyaning qiymatlar sohasi va monotonlik oraliqlarini toping.
\end{example}
\begin{solution}
$x_0 = \frac{8}{4} = 2$, $y_0 = 8 - 16 + 5 = -3$, $a > 0$. $E(y) = [-3; +\infty)$; $(-\infty; 2]$ da kamayadi, $[2; +\infty)$ da o'sadi.
\end{solution}
\begin{example}[imtihon darajasi]
$y = x^2 + bx + c$ parabolaning uchi $(3; -2)$ nuqtada. $b$ va $c$ ni toping.
\end{example}
\begin{solution}
$y = (x - 3)^2 - 2 = x^2 - 6x + 7$: $b = -6$, $c = 7$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — tarmoqlari pastga qaragan parabola: igrek teng minus iks kvadrat qo'shuv ikki iks qo'shuv uch. a — minus bir. Iks nol — minus ikki bo'lingan minus ikki, ya'ni bir. Igrek nol — minus bir qo'shuv ikki qo'shuv uch, to'rt. Nollar — minus bir va uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $y = -x^2 + 2x + 3$, $\ a < 0$`, color: BLUE },
            { type: 'write', text: r`$x_0 = 1$, $\ y_0 = 4$; nollar $-1$ va $3$` },
            { type: 'axes' },
            { type: 'plot', expr: '-x^2 + 2*x + 3', color: RED },
            { type: 'point', at: [1, 4], label: '(1; 4)' },
            { type: 'point', at: [0, 3], label: '(0; 3)' },
            { type: 'point', at: [-1, 0], label: '−1' },
            { type: 'point', at: [3, 0], label: '3' },
          ],
        },
        {
          say: r`Ikkinchisi — darsimiz boshidagi to'p. h teng minus besh t kvadrat qo'shuv yigirma t. a manfiy, demak uchda eng katta qiymat. t nol — minus yigirma bo'lingan minus o'n, ya'ni ikki sekund. Balandlik — qirq ayiruv yigirma, yigirma metr. Endi aniq bilamiz!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $h(t) = -5t^2 + 20t$, $\ a = -5 < 0$`, color: BLUE },
            { type: 'write', text: r`$t_0 = -\frac{20}{2 \cdot (-5)} = 2$ s` },
            { type: 'write', text: r`$h_{\max} = h(2) = 40 - 20 = 20$ m`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Qo'shimcha savol: to'p yerga qachon qaytib tushadi? Bu balandlik nolga teng bo'ladigan vaqt. Parabola simmetrik ekanini eslang!`,
          board: [{ type: 'write', text: r`$20t - 5t^2 = 0$, $\ t > 0$`, color: RED }],
          check: {
            question: r`To'p necha sekunddan keyin yerga tushadi?`,
            choices: [r`$2$ s`, r`$4$ s`, r`$5$ s`, r`$20$ s`],
            answerIndex: 1,
            explanation: r`$5t(4 - t) = 0$: $t = 0$ (otilgan payt) yoki $t = 4$ s. Bu $t_0 = 2$ ga nisbatan simmetrik.`,
          },
        },
        {
          say: r`Uchinchisi: igrek teng ikki iks kvadrat ayiruv sakkiz iks qo'shuv besh. Uchi — ikki, minus uch. a musbat, demak eng kichik qiymat minus uch. Qiymatlar sohasi — minus uchdan plyus cheksizlikkacha. Uchdan chapda funksiya kamayadi, o'ngda o'sadi.`,
          board: [
            {
              type: 'write',
              text: r`3) $y = 2x^2 - 8x + 5$: $\ x_0 = 2$, $\ y_0 = -3$`,
              color: BLUE,
            },
            { type: 'write', text: r`$E(y) = [-3; +\infty)$`, color: GREEN },
            { type: 'write', text: r`$(-\infty; 2]$ — kamayadi, $[2; +\infty)$ — o'sadi` },
          ],
        },
        {
          say: r`To'rtinchisi — imtihon darajasi. Igrek teng iks kvadrat qo'shuv b iks qo'shuv c parabolaning uchi uch, minus ikki nuqtada. b va c ni toping. Eng qisqa yo'l: parabolani uch ko'rinishida yozib, qavsni ochamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Uchi $(3; -2)$, $\ a = 1$`, color: BLUE },
            { type: 'write', text: r`$y = (x - 3)^2 - 2 = x^2 - 6x + 9 - 2$` },
          ],
          check: {
            question: r`$y = x^2 + bx + c$ uchi $(3; -2)$ bo'lsa, $c$ nechaga teng?`,
            choices: ['$-2$', '$9$', '$7$', '$11$'],
            answerIndex: 2,
            explanation: r`$y = x^2 - 6x + 7$: $b = -6$, $c = 7$. Tekshiruv: $f(3) = 9 - 18 + 7 = -2$.`,
          },
        },
        {
          say: r`Va oxirgi — grafik bo'yicha koeffitsiyentlar ishorasini aniqlash. Birinchi misoldagi parabolaga qarang: tarmoqlar pastga — a manfiy. Igrek o'qini musbat nuqtada kesadi — c musbat. Uchi o'ngda, ya'ni minus b bo'lingan ikki a musbat, a manfiy bo'lgani uchun b musbat.`,
          board: [
            { type: 'write', text: '5) Grafik bo‘yicha ishoralar', color: BLUE },
            {
              type: 'write',
              text: r`Tarmoqlar ↓ $\Rightarrow a < 0$; $\ (0; c)$ yuqorida $\Rightarrow c > 0$`,
            },
            {
              type: 'write',
              text: r`$x_0 = -\frac{b}{2a} > 0$, $a < 0 \Rightarrow b > 0$`,
              color: GREEN,
            },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Uch formulasida minusni yo'qotish: $y = x^2 - 6x + 5$ da «$x_0 = \frac{-6}{2} = -3$» \emph{noto'g'ri}. $x_0 = -\frac{b}{2a} = -\frac{-6}{2} = 3$.
\end{remark}
\begin{remark}[2-xato]
$y = (x - 3)^2$ ni chapga siljitish. Uchi $x - 3 = 0$, ya'ni $x = 3$ da — parabola \textbf{o'ngga} siljiydi. $y = (x + 2)^2$ esa chapga.
\end{remark}
\begin{remark}[3-xato]
$-x^2$ ni hisoblashda xato: $y = -x^2 + 2x + 3$ da $x = 1$: «$1 + 2 + 3 = 6$» \emph{noto'g'ri}. $-x^2 = -(1^2) = -1$, $y = -1 + 2 + 3 = 4$. Manfiy $x$ da ham: $-(-2)^2 = -4$, $+4$ emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — uch formulasidagi minus. Iks nol — minus b bo'lingan ikki a. b manfiy olti bo'lsa, minus minus olti — plyus olti, iks nol uch. Ko'pchilik minus uch deb yozadi va parabolani boshqa joyga chizadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = x^2 - 6x + 5$: $\ x_0 = -3$ ✗`, color: RED },
            { type: 'write', text: r`$x_0 = -\frac{-6}{2} = 3$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — siljitish yo'nalishi. Iks ayiruv uchning kvadrati — parabola o'ngga, chunki uchi iks teng uchda. Uchinchi xato — minus iks kvadratni hisoblash: avval kvadratga ko'taramiz, keyin minus qo'yamiz. Minus bir kvadrat — minus bir, plyus bir emas.`,
          board: [
            { type: 'write', text: r`$(x - 3)^2$: o'ngga 3 ✓, chapga ✗`, color: RED },
            { type: 'write', text: r`$-x^2$ da $x = 1$: $-1$ ✓, $+1$ ✗`, color: RED },
            { type: 'write', text: r`$-(-2)^2 = -4$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Igrek teng iks qo'shuv ikkining kvadrati ayiruv besh. Parabola uchi qayerda? Siljitish yo'nalishiga e'tibor bering!`,
          board: [{ type: 'write', text: r`$y = (x + 2)^2 - 5$: uchi?`, color: RED }],
          check: {
            question: r`$y = (x + 2)^2 - 5$ parabolaning uchi:`,
            choices: [r`$(2; -5)$`, r`$(-2; 5)$`, r`$(2; 5)$`, r`$(-2; -5)$`],
            answerIndex: 3,
            explanation: r`$x + 2 = 0$ da $x = -2$, $y = -5$: parabola $2$ birlik chapga, $5$ birlik pastga siljigan.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $y = ax^2 + bx + c$ ($a \ne 0$) grafigi — parabola.
\item $a > 0$: tarmoqlar yuqoriga, uchda eng kichik qiymat; $a < 0$: pastga, uchda eng katta qiymat.
\item Uchi: $x_0 = -\frac{b}{2a}$, $y_0 = f(x_0)$; simmetriya o'qi $x = x_0$.
\item $Oy$ bilan kesishish $(0; c)$, $Ox$ bilan — $ax^2 + bx + c = 0$ ning ildizlari.
\item $y = a(x - m)^2 + n$: uchi $(m; n)$.
\end{itemize}
\textbf{Keyingi mavzular:} kvadrat tengsizliklar (parabola bo'yicha), intervallar usuli, funksiyalar xossalari, 11-sinfda hosila yordamida eng katta va eng kichik qiymatni topish.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Kvadrat funksiya grafigi — parabola. a ning ishorasi yo'nalishni belgilaydi. Uchi — iks nol teng minus b bo'lingan ikki a, igrek nol esa funksiyaning shu nuqtadagi qiymati. Eng katta yoki eng kichik qiymat aynan uchda erishiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`y = ax^2 + bx + c = a(x - x_0)^2 + y_0` },
            { type: 'formula', latex: r`x_0 = -\frac{b}{2a}, \quad y_0 = f(x_0)` },
            { type: 'write', text: r`$a > 0$: ↑ min; $\ a < 0$: ↓ max` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keyingi darsda parabola yordamida kvadrat tengsizliklarni yechamiz — grafikdan qayerda funksiya musbat, qayerda manfiy ekanini ko'ramiz. Mashqlarda har bir parabolani reja bo'yicha chizing. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: kvadrat tengsizliklar' },
            { type: 'formula', latex: r`x^2 - 4x + 3 < 0 \iff 1 < x < 3` },
          ],
        },
      ],
    },
  ],
};
