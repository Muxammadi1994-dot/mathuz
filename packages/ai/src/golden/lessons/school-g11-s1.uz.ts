import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 11-sinf. Hosila va uning tatbiqlari: ta'rif, qoidalar, urinma, monotonlik, ekstremum, optimallashtirish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s1',
  locale: 'uz',
  grade: 11,
  plan: {
    title: 'Hosila va uning tatbiqlari',
    objectives: [
      "Hosilaning ta'rifini limit orqali aytib bera oladi, geometrik va fizik ma'nosini tushuntira oladi",
      "Hosilalar jadvali va differensiallash qoidalarini (ko'paytma, bo'linma, murakkab funksiya) qo'llay oladi",
      'Funksiya grafigiga berilgan nuqtada urinma tenglamasini tuza oladi',
      "Hosila yordamida funksiyaning o'sish-kamayish oraliqlari va ekstremum nuqtalarini topa oladi",
      'Kesmadagi eng katta va eng kichik qiymatni topib, amaliy optimallashtirish masalasini yecha oladi',
    ],
    prerequisites: [
      "Chiziqli funksiya va to'g'ri chiziqning burchak koeffitsiyenti",
      'Kvadrat tengsizliklar va oraliqlar usuli',
      "Trigonometrik, ko'rsatkichli va logarifmik funksiyalar",
      'Limit haqida dastlabki tasavvur',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "O'rtacha tezlikdan oniy tezlikka",
        goal: "O'rtacha o'zgarish tezligi va kesuvchining burchak koeffitsiyentini eslab, oniy tezlik g'oyasiga olib kelish",
        keyPoints: [
          "O'rtacha tezlik: Δs/Δt",
          'Oraliqni kichraytirganda nisbat bitta songa yaqinlashadi',
          'Bu son — oniy tezlik, grafikda urinmaning qiyaligi',
        ],
        exampleIdeas: [
          's(t) = t^2, [1; 3] da o‘rtacha tezlik 4',
          '[1; 2] → 3, [1; 1,1] → 2,1, [1; 1,01] → 2,01',
        ],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Hosila ta'rifi va ma'nosi",
        goal: "Hosilaning limit orqali ta'rifi, (x^2)' = 2x ni ta'rif bo'yicha keltirib chiqarish",
        keyPoints: [
          "f'(x0) = lim (f(x0 + Δx) − f(x0))/Δx, Δx → 0",
          "(x^2)' = 2x ning keltirib chiqarilishi",
          "Geometrik ma'no: k = tg α = f'(x0); fizik ma'no: v(t) = s'(t)",
        ],
        exampleIdeas: ["f(x) = x^2: f'(3) = 6"],
      },
      {
        id: 'rules',
        kind: 'theorem',
        title: 'Hosilalar jadvali va differensiallash qoidalari',
        goal: "Asosiy formulalar, yig'indi, ko'paytma, bo'linma va murakkab funksiya hosilasi",
        keyPoints: [
          "(C)' = 0, (x^n)' = n x^(n−1), (sin x)' = cos x, (cos x)' = −sin x, (e^x)' = e^x, (ln x)' = 1/x",
          "(uv)' = u'v + uv', (u/v)' = (u'v − uv')/v^2",
          "(f(g(x)))' = f'(g(x))·g'(x)",
        ],
        exampleIdeas: [
          "(x^2 sin x)' = 2x sin x + x^2 cos x",
          "(sin 3x)' = 3 cos 3x, ((2x + 1)^5)' = 10(2x + 1)^4",
        ],
      },
      {
        id: 'tangent',
        kind: 'discover',
        title: 'Urinma tenglamasi',
        goal: "Urinma tenglamasini keltirib chiqarish va grafikda ko'rish",
        keyPoints: [
          "Urinma (x0; f(x0)) nuqtadan o'tadi, qiyaligi f'(x0)",
          "y = f(x0) + f'(x0)(x − x0)",
          'y = x^2 ga x0 = 1 da urinma: y = 2x − 1',
        ],
        exampleIdeas: ['y = x^2, x0 = 2: y = 4x − 4'],
      },
      {
        id: 'extrema',
        kind: 'theorem',
        title: 'Monotonlik va ekstremumlar',
        goal: "Hosila ishorasi bo'yicha o'sish-kamayish oraliqlari va ekstremum nuqtalarini topish",
        keyPoints: [
          "f' > 0 oraliqda — o'suvchi, f' < 0 — kamayuvchi",
          "Kritik nuqta: f'(x) = 0 yoki hosila mavjud emas",
          'Ishora + dan − ga — maksimum, − dan + ga — minimum',
        ],
        exampleIdeas: [
          "f(x) = x^3 − 3x: f' = 3(x − 1)(x + 1), max (−1; 2), min (1; −2)",
          'f(x) = x^2 − 6x + 1 ning minimum nuqtasi x = 3',
        ],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Kesmadagi eng katta va eng kichik qiymat',
        goal: 'Uzluksiz funksiyaning kesmadagi eng katta va eng kichik qiymatini topish algoritmi',
        keyPoints: [
          "f'(x) = 0 ni yechish",
          'Kesmaga tegishli kritik nuqtalarni olish',
          'Kritik nuqtalarda va kesma uchlarida qiymatlarni solishtirish',
        ],
        exampleIdeas: ['f(x) = x^3 − 3x^2, [−1; 3]: eng katta 0, eng kichik −4'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Zinapoya: hosila qiymati → bo'linma → berilgan shartli urinma → optimallashtirish",
        keyPoints: [
          'Nuqtadagi hosila qiymati',
          "Bo'linmaning hosilasi",
          "Berilgan to'g'ri chiziqqa parallel urinma",
          'Qutining eng katta hajmi (optimallashtirish)',
        ],
        exampleIdeas: [
          "f(x) = x^3 − 4x^2 + 5: f'(2) = −4",
          "f(x) = (2x + 1)/(x − 1): f'(2) = −3",
          'y = x^2 − 4x + 5 ga y = 2x + 7 ga parallel urinma: y = 2x − 4',
          '12 × 12 list, burchaklaridan x kesiladi: x = 2, V = 128',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Imtihonda ko'p uchraydigan xatolarni ko'rib, sababini tushunish",
        keyPoints: [
          "(uv)' = u'v' deb yozish",
          'Murakkab funksiyada ichki funksiya hosilasini unutish',
          'Maksimum nuqtasini maksimum qiymati bilan adashtirish, kesma uchlarini tekshirmaslik',
        ],
        exampleIdeas: ["(x·x)' = 2x ≠ 1", "(sin 3x)' ≠ cos 3x", 'y = x^2, [−1; 3]: eng katta 9'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy fikrlarni jamlash va integralga bog'lash",
        keyPoints: [
          "Hosila — funksiyaning oniy o'zgarish tezligi: f'(x0) urinmaning burchak koeffitsiyentiga teng, urinma tenglamasi y = f(x0) + f'(x0)(x − x0).",
          "Hosila jadval formulalari va qoidalar bilan hisoblanadi, murakkab funksiyada ichki funksiya hosilasiga ko'paytirish shart.",
          "Hosila ishorasi funksiyaning o'sish-kamayishini va ekstremumlarini ko'rsatadi, kesmadagi eng katta va eng kichik qiymat esa kritik nuqtalar va kesma uchlaridagi qiymatlarni solishtirib topiladi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Avtomobil $t$ sekundda $s(t) = t^2$ metr yo'l bossin. $[t_1; t_2]$ vaqt oralig'idagi \textbf{o'rtacha tezlik}
\[ v_{\text{o'rt}} = \frac{\Delta s}{\Delta t} = \frac{s(t_2) - s(t_1)}{t_2 - t_1}. \]
\begin{example}
$[1; 3]$ da: $v_{\text{o'rt}} = \frac{9 - 1}{3 - 1} = 4$ m/s.
\end{example}
Oraliqni $t = 1$ atrofida kichraytiramiz:
\begin{center}
\begin{tabular}{cccc}
oraliq & $[1; 2]$ & $[1; 1{,}1]$ & $[1; 1{,}01]$ \\
$\frac{\Delta s}{\Delta t}$ & $3$ & $2{,}1$ & $2{,}01$
\end{tabular}
\end{center}
Nisbat $2$ ga yaqinlashadi: bu avtomobilning $t = 1$ paytdagi \textbf{oniy tezligi}. Grafikda $\frac{\Delta s}{\Delta t}$ — kesuvchining burchak koeffitsiyenti, oraliq kichrayganda kesuvchi urinmaga aylanadi.`,
      steps: [
        {
          say: r`Salom! Bugun matematik analizning eng kuchli asbobi — hosila bilan tanishamiz. Boshlanishi oddiy savol: avtomobil $s(t) = t^2$ metr yo'l bossa, birinchi va uchinchi sekundlar orasidagi o'rtacha tezligi qancha? Bosib o'tilgan yo'lni vaqtga bo'lamiz: sakkiz metr ikki sekundda, ya'ni sekundiga to'rt metr.`,
          board: [
            { type: 'write', text: r`$s(t) = t^2$ (m)`, color: BLUE },
            {
              type: 'formula',
              latex: r`v_{\text{o'rt}} = \frac{\Delta s}{\Delta t} = \frac{s(3) - s(1)}{3 - 1}`,
            },
            { type: 'write', text: r`$= \frac{9 - 1}{2} = 4$ m/s`, color: GREEN },
          ],
        },
        {
          say: r`Lekin spidometr o'rtacha emas, aynan shu paytdagi tezlikni ko'rsatadi. Oraliqni bir nuqtaga qisqartiramiz: $[1; 2]$ da nisbat uch, $[1; 1{,}1]$ da 2,1, $[1; 1{,}01]$ da esa 2,01. Qarang, sonlar ikkiga intilyapti. Bu ikki — birinchi sekunddagi oniy tezlik.`,
          board: [
            { type: 'write', text: r`$[1; 2]$: $\frac{4 - 1}{1} = 3$` },
            { type: 'write', text: r`$[1; 1{,}1]$: $\frac{1{,}21 - 1}{0{,}1} = 2{,}1$` },
            { type: 'write', text: r`$[1; 1{,}01]$: $\frac{1{,}0201 - 1}{0{,}01} = 2{,}01$` },
            { type: 'write', text: r`$\Delta t \to 0$: $\ v(1) = 2$ m/s`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Grafikda bu nima? $(1; 1)$ va $(2; 4)$ nuqtalardan o'tgan kesuvchining qiyaligi uchga teng. Ikkinchi nuqtani birinchisiga yaqinlashtirsak, kesuvchi aylanib, parabolaga faqat tegib o'tadigan to'g'ri chiziqqa — urinmaga aylanadi. Uning qiyaligi ikki. O'zingiz sinab ko'ring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Kesuvchi: $y = 3x - 2$ (qiyalik 3)`, color: GRAY },
            { type: 'write', text: r`Urinma: $y = 2x - 1$ (qiyalik 2)`, color: RED },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '3*x - 2', color: GRAY },
            { type: 'plot', expr: '2*x - 1', color: RED },
            { type: 'point', at: [1, 1], label: 'A' },
            { type: 'point', at: [2, 4], label: 'B' },
          ],
          check: {
            question: r`$f(x) = x^2$ funksiyaning $[2; 4]$ kesmadagi o'rtacha o'zgarish tezligi qancha?`,
            choices: ['$6$', '$12$', '$3$', '$8$'],
            answerIndex: 0,
            explanation: r`$\frac{f(4) - f(2)}{4 - 2} = \frac{16 - 4}{2} = 6$.`,
          },
        },
      ],
    },
    /* 2. define */
    {
      materialLatex: r`\begin{definition}
$f$ funksiya $x_0$ nuqta atrofida aniqlangan bo'lsin. Argument orttirmasi $\Delta x$ ga funksiya orttirmasi $\Delta f = f(x_0 + \Delta x) - f(x_0)$ mos keladi. Agar $\Delta x \to 0$ da $\frac{\Delta f}{\Delta x}$ nisbat chekli limitga ega bo'lsa, bu limit $f$ ning $x_0$ nuqtadagi \textbf{hosilasi} deyiladi:
\[ f'(x_0) = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}. \]
\end{definition}
\begin{example}
$f(x) = x^2$ uchun: $\Delta f = (x + \Delta x)^2 - x^2 = 2x\,\Delta x + (\Delta x)^2$, $\frac{\Delta f}{\Delta x} = 2x + \Delta x \to 2x$. Demak $(x^2)' = 2x$.
\end{example}
\begin{remark}
\textbf{Geometrik ma'nosi:} $f'(x_0) = k = \tg \alpha$ — grafikka $(x_0; f(x_0))$ nuqtada o'tkazilgan urinmaning burchak koeffitsiyenti ($\alpha$ — urinmaning $Ox$ o'qi bilan hosil qilgan burchagi). \textbf{Fizik ma'nosi:} $s(t)$ — yo'l bo'lsa, $v(t) = s'(t)$ — oniy tezlik.
\end{remark}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Argumentga kichik $\Delta x$ orttirma beramiz, funksiya $\Delta f$ ga o'zgaradi. Ularning nisbati — o'rtacha tezlik. $\Delta x$ nolga intilganda shu nisbatning limiti hosila deyiladi. Bu formulani ramkaga olamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ta'rif", color: BLUE },
            { type: 'write', text: r`$\Delta f = f(x_0 + \Delta x) - f(x_0)$` },
            {
              type: 'formula',
              latex: r`f'(x_0) = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ta'rif bo'yicha $x^2$ ning hosilasini topamiz. Qavsni ochamiz: $\Delta f = 2x\,\Delta x + (\Delta x)^2$. $\Delta x$ ga bo'lsak, $2x + \Delta x$ qoladi. $\Delta x$ nolga intilsa, ikkinchi qo'shiluvchi yo'qoladi. Natija: $(x^2)' = 2x$.`,
          board: [
            { type: 'write', text: r`$f(x) = x^2$:`, color: BLUE },
            {
              type: 'write',
              text: r`$\Delta f = (x + \Delta x)^2 - x^2 = 2x\,\Delta x + (\Delta x)^2$`,
            },
            { type: 'write', text: r`$\frac{\Delta f}{\Delta x} = 2x + \Delta x \to 2x$` },
            { type: 'formula', latex: r`(x^2)' = 2x` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Hosilaning ikki ma'nosini eslab qoling. Geometrik ma'no: $f'(x_0)$ — urinmaning burchak koeffitsiyenti, ya'ni urinma og'ish burchagining tangensi. Fizik ma'no: yo'ldan olingan hosila — tezlik. Bizning avtomobil uchun $s'(1) = 2 \cdot 1 = 2$, xuddi jadvaldagidek!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Geometrik: $k = \tg \alpha = f'(x_0)$`, color: BLUE },
            { type: 'write', text: r`Fizik: $v(t) = s'(t)$`, color: BLUE },
            {
              type: 'write',
              text: r`$s(t) = t^2 \Rightarrow v(1) = 2 \cdot 1 = 2$ m/s`,
              color: GREEN,
            },
          ],
          check: {
            question: r`$f(x) = x^2$ bo'lsa, $f'(3)$ nimaga teng?`,
            choices: ['$6$', '$9$', '$3$', '$2$'],
            answerIndex: 0,
            explanation: r`$f'(x) = 2x$, demak $f'(3) = 2 \cdot 3 = 6$.`,
          },
        },
      ],
    },
    /* 3. rules (theorem) */
    {
      materialLatex: r`\begin{property}[hosilalar jadvali]
\[ (C)' = 0, \quad (x^n)' = n x^{n-1}, \quad (\sqrt{x})' = \frac{1}{2\sqrt{x}}, \]
\[ (\sin x)' = \cos x, \quad (\cos x)' = -\sin x, \quad (e^x)' = e^x, \quad (\ln x)' = \frac{1}{x}. \]
\end{property}
\begin{theorem}[differensiallash qoidalari]
$u$ va $v$ — differensiallanuvchi funksiyalar, $C$ — o'zgarmas bo'lsa:
\[ (u \pm v)' = u' \pm v', \quad (Cu)' = Cu', \quad (uv)' = u'v + uv', \quad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2} \ (v \ne 0). \]
\end{theorem}
\begin{proof}[ko'paytma qoidasi]
$\Delta(uv) = (u + \Delta u)(v + \Delta v) - uv = \Delta u \cdot v + u \cdot \Delta v + \Delta u \cdot \Delta v$. $\Delta x$ ga bo'lib, $\Delta x \to 0$ da limitga o'tamiz: $\Delta u \to 0$ bo'lgani uchun oxirgi had nolga intiladi va $(uv)' = u'v + uv'$.
\end{proof}
\begin{theorem}[murakkab funksiya hosilasi]
\[ \big(f(g(x))\big)' = f'(g(x)) \cdot g'(x). \]
\end{theorem}
\begin{example}
$(x^2 \sin x)' = 2x \sin x + x^2 \cos x$; $(\sin 3x)' = 3\cos 3x$; $\big((2x + 1)^5\big)' = 5(2x + 1)^4 \cdot 2 = 10(2x + 1)^4$.
\end{example}`,
      steps: [
        {
          say: r`Har safar limit hisoblamaslik uchun hosilalar jadvali bor. Daraja formulasi: ko'rsatkich oldinga tushadi va bittaga kamayadi. Sinusning hosilasi kosinus, kosinusniki esa minus sinus. $e^x$ ning hosilasi o'ziga teng: $(e^x)'=e^x$, $\ln x$ ning hosilasi esa $\frac{1}{x}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Jadval', color: BLUE },
            { type: 'formula', latex: r`(C)' = 0, \quad (x^n)' = n x^{n-1}` },
            { type: 'formula', latex: r`(\sin x)' = \cos x, \quad (\cos x)' = -\sin x` },
            { type: 'formula', latex: r`(e^x)' = e^x, \quad (\ln x)' = \frac{1}{x}` },
            { type: 'formula', latex: r`(\sqrt{x})' = \frac{1}{2\sqrt{x}}` },
          ],
        },
        {
          say: r`Endi qoidalar. Yig'indining hosilasi — hosilalar yig'indisi. Lekin ko'paytmada ehtiyot bo'ling: birinchisining hosilasi ikkinchisiga, qo'shuv birinchisi ikkinchisining hosilasiga. Bo'linma formulasida suratda ayirma, maxrajda esa maxrajning kvadrati turadi.`,
          board: [
            { type: 'write', text: 'Qoidalar', color: BLUE },
            { type: 'formula', latex: r`(uv)' = u'v + uv'` },
            { type: 'formula', latex: r`\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$(x^2 \sin x)'$ nimaga teng?`,
            choices: [
              r`$2x \sin x + x^2 \cos x$`,
              r`$2x \cos x$`,
              r`$2x \sin x - x^2 \cos x$`,
              r`$x^2 \cos x$`,
            ],
            answerIndex: 0,
            explanation: r`$u = x^2$, $v = \sin x$: $u'v + uv' = 2x \sin x + x^2 \cos x$.`,
          },
        },
        {
          say: r`Eng ko'p ishlatiladigan qoida — murakkab funksiya hosilasi. Avval tashqi funksiyaning hosilasini olamiz, ichini o'zgartirmaymiz, so'ng ichki funksiya hosilasiga ko'paytiramiz. $\sin 3x$ ning hosilasi $3\cos 3x$; $(2x + 1)^5$ niki esa $5(2x+1)^4$ ni ikkiga ko'paytirib, $10(2x + 1)^4$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\big(f(g(x))\big)' = f'(g(x)) \cdot g'(x)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(\sin 3x)' = \cos 3x \cdot 3 = 3\cos 3x$` },
            { type: 'write', text: r`$\big((2x + 1)^5\big)' = 5(2x + 1)^4 \cdot 2$` },
            { type: 'write', text: r`$= 10(2x + 1)^4$`, color: GREEN },
          ],
          check: {
            question: r`$\big((3x - 1)^4\big)'$ nimaga teng?`,
            choices: [r`$12(3x - 1)^3$`, r`$4(3x - 1)^3$`, r`$12(3x - 1)^4$`, r`$3(3x - 1)^3$`],
            answerIndex: 0,
            explanation: r`$4(3x - 1)^3 \cdot (3x - 1)' = 4(3x - 1)^3 \cdot 3 = 12(3x - 1)^3$.`,
          },
        },
      ],
    },
    /* 4. tangent (discover) */
    {
      materialLatex: r`Grafikning $M(x_0; f(x_0))$ nuqtasidagi urinma — shu nuqtadan o'tuvchi va burchak koeffitsiyenti $k = f'(x_0)$ bo'lgan to'g'ri chiziq. Nuqtadan o'tuvchi $k$ qiyalikli to'g'ri chiziq $y - y_0 = k(x - x_0)$ ko'rinishida yoziladi, demak:
\begin{rule}[urinma tenglamasi]
\[ y = f(x_0) + f'(x_0)(x - x_0). \]
\end{rule}
\begin{example}
$y = x^2$ ga $x_0 = 1$ nuqtada: $f(1) = 1$, $f'(x) = 2x$, $f'(1) = 2$. Urinma: $y = 1 + 2(x - 1) = 2x - 1$.
\end{example}`,
      steps: [
        {
          say: r`Endi urinma tenglamasini keltirib chiqaramiz. Urinma ikki narsa bilan aniqlanadi: u $(x_0; f(x_0))$ nuqtadan o'tadi va qiyaligi $f'(x_0)$ ga teng. Nuqta va qiyalik orqali to'g'ri chiziq tenglamasini yozsak, urinma formulasi hosil bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Nuqta: $(x_0; f(x_0))$, qiyalik: $k = f'(x_0)$` },
            { type: 'write', text: r`$y - y_0 = k(x - x_0)$` },
            { type: 'formula', latex: r`y = f(x_0) + f'(x_0)(x - x_0)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: $y = x^2$ ga $x_0 = 1$ nuqtada urinma. Funksiya qiymati bir, hosila $2x$, demak $f'(1) = 2$. Formulaga qo'ysak: $y = 1 + 2(x - 1)$, ya'ni $y = 2x - 1$. Grafikda qarang: qizil chiziq parabolaga $A$ nuqtada tegib o'tadi va uni kesmaydi.`,
          board: [
            { type: 'write', text: r`$f(1) = 1$, $\ f'(1) = 2$`, color: BLUE },
            { type: 'write', text: r`$y = 1 + 2(x - 1) = 2x - 1$`, color: GREEN },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '2*x - 1', color: RED },
            { type: 'point', at: [1, 1], label: 'A' },
          ],
          check: {
            question: r`$y = x^2$ funksiya grafigiga $x_0 = 2$ nuqtada o'tkazilgan urinma tenglamasi qaysi?`,
            choices: [r`$y = 4x - 4$`, r`$y = 4x + 4$`, r`$y = 2x$`, r`$y = 4x - 2$`],
            answerIndex: 0,
            explanation: r`$f(2) = 4$, $f'(2) = 4$: $y = 4 + 4(x - 2) = 4x - 4$.`,
          },
        },
      ],
    },
    /* 5. extrema (theorem) */
    {
      materialLatex: r`\begin{theorem}[monotonlik alomati]
Agar $(a; b)$ oraliqda $f'(x) > 0$ bo'lsa, $f$ shu oraliqda o'suvchi; $f'(x) < 0$ bo'lsa, kamayuvchi.
\end{theorem}
\begin{definition}
Funksiya aniqlanish sohasining $f'(x) = 0$ yoki $f'(x)$ mavjud bo'lmagan ichki nuqtalari \textbf{kritik nuqtalar} deyiladi.
\end{definition}
\begin{theorem}[ekstremumning yetarli sharti]
$x_0$ — kritik nuqta va $f$ unda uzluksiz bo'lsin. $x_0$ dan o'tishda $f'$ ishorasini $+$ dan $-$ ga o'zgartirsa, $x_0$ — \textbf{maksimum nuqtasi}; $-$ dan $+$ ga o'zgartirsa — \textbf{minimum nuqtasi}.
\end{theorem}
\begin{example}
$f(x) = x^3 - 3x$. $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. $f' > 0$ da $x < -1$ yoki $x > 1$, $f' < 0$ da $-1 < x < 1$. Funksiya $(-\infty; -1]$ va $[1; +\infty)$ da o'sadi, $[-1; 1]$ da kamayadi. $x_{max} = -1$, $f_{max} = f(-1) = 2$; $x_{min} = 1$, $f_{min} = f(1) = -2$.
\end{example}`,
      steps: [
        {
          say: r`Hosila funksiyaning harakatini ham aytib beradi. Urinma yuqoriga qarasa, ya'ni hosila musbat bo'lsa, funksiya o'sadi; hosila manfiy bo'lsa, kamayadi. Hosila nolga teng yoki mavjud bo'lmagan nuqtalar kritik nuqtalar deyiladi — ekstremumlar faqat shular orasida bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$f'(x) > 0$ $\Rightarrow$ $f$ o'suvchi`, color: GREEN },
            { type: 'write', text: r`$f'(x) < 0$ $\Rightarrow$ $f$ kamayuvchi`, color: RED },
            { type: 'write', text: r`Kritik nuqta: $f'(x) = 0$ yoki $f'$ mavjud emas` },
            { type: 'write', text: r`$+ \to -$: maksimum, $\ - \to +$: minimum`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`$f(x) = x^3 - 3x$ ni tekshiramiz. Hosila $3x^2 - 3$, uni ko'paytuvchilarga ajratamiz: $3(x - 1)(x + 1)$. Kritik nuqtalar minus bir va bir. Oraliqlar usuli bilan ishoralarni qo'yamiz: chetlarda plyus, o'rtada minus.`,
          board: [
            { type: 'write', text: r`$f(x) = x^3 - 3x$`, color: BLUE },
            { type: 'write', text: r`$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$` },
            { type: 'write', text: r`$(-\infty; -1)$ da $f' > 0$`, color: GREEN },
            { type: 'write', text: r`$(-1; 1)$ da $f' < 0$`, color: RED },
            { type: 'write', text: r`$(1; +\infty)$ da $f' > 0$`, color: GREEN },
          ],
        },
        {
          say: r`Demak minus birda ishora plyusdan minusga o'tadi — bu maksimum nuqtasi, funksiya qiymati ikki. Birda minusdan plyusga — minimum, qiymati minus ikki. Grafikda ko'ring: "tepalik" va "chuqurlik" aynan shu nuqtalarda, ularda urinma gorizontal.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x_{max} = -1$, $\ f(-1) = 2$`, color: GREEN },
            { type: 'write', text: r`$x_{min} = 1$, $\ f(1) = -2$`, color: GREEN },
            { type: 'axes' },
            { type: 'plot', expr: 'x^3 - 3*x', color: BLUE },
            { type: 'point', at: [-1, 2], label: 'max' },
            { type: 'point', at: [1, -2], label: 'min' },
          ],
          check: {
            question: r`$f(x) = x^2 - 6x + 1$ funksiyaning minimum nuqtasi qaysi?`,
            choices: [r`$x = 3$`, r`$x = -8$`, r`$x = -3$`, r`$x = 6$`],
            answerIndex: 0,
            explanation: r`$f'(x) = 2x - 6 = 0 \Rightarrow x = 3$; ishora $-$ dan $+$ ga o'zgaradi. $-8$ — bu minimum qiymati $f(3)$, nuqtasi emas.`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}
$[a; b]$ kesmada uzluksiz $f$ funksiyaning eng katta va eng kichik qiymatini topish uchun:
\begin{enumerate}
\item $f'(x)$ ni topib, $f'(x) = 0$ tenglamani yechamiz;
\item kesmaga tegishli kritik nuqtalarni ajratamiz;
\item $f$ ning shu nuqtalardagi va kesma uchlari $a$, $b$ dagi qiymatlarini hisoblaymiz;
\item ular orasidan eng kattasi va eng kichigini tanlaymiz.
\end{enumerate}
\end{rule}
\begin{example}
$f(x) = x^3 - 3x^2$, $[-1; 3]$. $f'(x) = 3x^2 - 6x = 3x(x - 2) = 0 \Rightarrow x = 0,\ x = 2$ (ikkalasi kesmada). $f(-1) = -4$, $f(0) = 0$, $f(2) = -4$, $f(3) = 0$. Eng katta qiymat $0$, eng kichik qiymat $-4$.
\end{example}`,
      steps: [
        {
          say: r`Imtihonda ko'p so'raladigan savol: kesmadagi eng katta va eng kichik qiymat. Algoritm to'rt qadam: hosilani nolga tenglaymiz, kesmaga tushgan kritik nuqtalarni olamiz, ularda va kesma uchlarida funksiya qiymatini hisoblaymiz, so'ng solishtiramiz. Kesma uchlarini unutmang!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $f'(x) = 0$ ni yechish`, color: BLUE },
            { type: 'write', text: '2) kesmadagi kritik nuqtalarni olish', color: BLUE },
            { type: 'write', text: r`3) $f$ ni ularda va uchlarda hisoblash`, color: BLUE },
            { type: 'write', text: '4) solishtirish', color: BLUE },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Misol: $f(x) = x^3 - 3x^2$, kesma minus birdan uchgacha. Hosila $3x(x - 2)$, kritik nuqtalar nol va ikki — ikkalasi kesmada. To'rtta qiymatni hisoblaymiz: minus to'rt, nol, minus to'rt, nol. Demak eng katta qiymat nol, eng kichigi minus to'rt.`,
          board: [
            { type: 'write', text: r`$f(x) = x^3 - 3x^2$, $\ [-1; 3]$`, color: BLUE },
            { type: 'write', text: r`$f'(x) = 3x(x - 2) = 0 \Rightarrow x = 0,\ x = 2$` },
            { type: 'write', text: r`$f(-1) = -4$, $f(0) = 0$, $f(2) = -4$, $f(3) = 0$` },
            { type: 'write', text: r`$\max = 0$, $\quad \min = -4$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$f(x) = x^3 - 3x$ funksiyaning $[0; 2]$ kesmadagi eng katta qiymati nechaga teng?`,
            choices: ['$2$', '$0$', '$-2$', '$1$'],
            answerIndex: 0,
            explanation: r`$f'(x) = 3x^2 - 3 = 0 \Rightarrow x = 1$ (kesmada). $f(0) = 0$, $f(1) = -2$, $f(2) = 8 - 6 = 2$. Eng kattasi $2$ — kesma uchida.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$f(x) = x^3 - 4x^2 + 5$ bo'lsa, $f'(2)$ ni toping.
\end{example}
\begin{solution}
$f'(x) = 3x^2 - 8x$, $f'(2) = 12 - 16 = -4$.
\end{solution}
\begin{example}
$f(x) = \frac{2x + 1}{x - 1}$ bo'lsa, $f'(2)$ ni toping.
\end{example}
\begin{solution}
$f'(x) = \frac{2(x - 1) - (2x + 1) \cdot 1}{(x - 1)^2} = \frac{-3}{(x - 1)^2}$, $f'(2) = -3$.
\end{solution}
\begin{example}
$y = x^2 - 4x + 5$ grafigiga $y = 2x + 7$ to'g'ri chiziqqa parallel bo'lgan urinma tenglamasini tuzing.
\end{example}
\begin{solution}
Parallel to'g'ri chiziqlarning burchak koeffitsiyentlari teng: $f'(x_0) = 2$. $f'(x) = 2x - 4 = 2 \Rightarrow x_0 = 3$, $f(3) = 2$. Urinma: $y = 2 + 2(x - 3) = 2x - 4$.
\end{solution}
\begin{example}[imtihon darajasi]
Tomoni $12$ sm bo'lgan kvadrat shaklidagi tunukaning burchaklaridan tomoni $x$ bo'lgan teng kvadratlar kesib olinib, ustsiz quti yasaldi. $x$ qanday bo'lganda qutining hajmi eng katta bo'ladi?
\end{example}
\begin{solution}
Qutining asosi $(12 - 2x) \times (12 - 2x)$, balandligi $x$: $V(x) = x(12 - 2x)^2$, $0 < x < 6$.
\[ V'(x) = (12 - 2x)^2 - 4x(12 - 2x) = (12 - 2x)(12 - 6x). \]
$(0; 6)$ oraliqda $V'(x) = 0 \Rightarrow x = 2$. $0 < x < 2$ da $V' > 0$, $2 < x < 6$ da $V' < 0$, demak $x = 2$ — maksimum nuqtasi. $V(2) = 2 \cdot 8^2 = 128$ sm$^3$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi oddiy: har bir hadni alohida differensiallaymiz va $x = 2$ ni qo'yamiz. $3 \cdot 4$ — o'n ikki, $8 \cdot 2$ — o'n olti. Javob: minus to'rt.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $f(x) = x^3 - 4x^2 + 5$, $\ f'(2) = \ ?$`, color: BLUE },
            { type: 'write', text: r`$f'(x) = 3x^2 - 8x$` },
            { type: 'write', text: r`$f'(2) = 12 - 16 = -4$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — bo'linma. Surat hosilasi ikki, maxraj hosilasi bir. Formula bo'yicha: $2(x - 1) - (2x + 1)$, bu minus uch, maxrajda $(x - 1)^2$. $x = 2$ da maxraj bir, demak $f'(2) = -3$.`,
          board: [
            { type: 'write', text: r`2) $f(x) = \frac{2x + 1}{x - 1}$`, color: BLUE },
            {
              type: 'write',
              text: r`$f'(x) = \frac{2(x - 1) - (2x + 1)}{(x - 1)^2} = \frac{-3}{(x - 1)^2}$`,
            },
            { type: 'write', text: r`$f'(2) = -3$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi qiyinroq: $y = x^2 - 4x + 5$ ga $y = 2x + 7$ ga parallel urinma. Parallel to'g'ri chiziqlarning qiyaliklari teng, demak $f'(x_0) = 2$. $2x - 4 = 2$ dan $x_0 = 3$, funksiya qiymati ikki. Urinma: $y = 2x - 4$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $y = x^2 - 4x + 5$, urinma $\parallel y = 2x + 7$`,
              color: BLUE,
            },
            { type: 'write', text: r`$f'(x_0) = 2$: $\ 2x_0 - 4 = 2 \Rightarrow x_0 = 3$` },
            { type: 'write', text: r`$f(3) = 9 - 12 + 5 = 2$` },
            { type: 'write', text: r`$y = 2 + 2(x - 3) = 2x - 4$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Rasmda tekshiramiz: parabola, unga $(3; 2)$ nuqtada urinma va kulrang berilgan to'g'ri chiziq. Ikki to'g'ri chiziq haqiqatan ham parallel. Endi savol: parabolaning qaysi nuqtasida urinma gorizontal, ya'ni qiyaligi nolga teng?`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4*x + 5', color: BLUE },
            { type: 'plot', expr: '2*x - 4', color: RED },
            { type: 'plot', expr: '2*x + 7', color: GRAY },
            { type: 'point', at: [3, 2], label: 'M' },
          ],
          check: {
            question: r`$y = x^2 - 4x + 5$ grafigining qaysi nuqtasida urinma $Ox$ o'qiga parallel?`,
            choices: [r`$(2; 1)$`, r`$(0; 5)$`, r`$(4; 5)$`, r`$(1; 2)$`],
            answerIndex: 0,
            explanation: r`$f'(x) = 2x - 4 = 0 \Rightarrow x = 2$, $f(2) = 4 - 8 + 5 = 1$.`,
          },
        },
        {
          say: r`Endi imtihon darajasidagi amaliy masala. Tomoni o'n ikki santimetrli kvadrat tunukaning burchaklaridan tomoni $x$ bo'lgan kvadratchalar kesib, qirralarini bukamiz. Qutining asosi $12 - 2x$ ga teng kvadrat, balandligi $x$. Hajmi $V(x) = x(12 - 2x)^2$, bunda $0 < x < 6$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) Quti: hajm eng katta bo‘lsin', color: BLUE },
            { type: 'write', text: r`$V(x) = x(12 - 2x)^2$, $\ 0 < x < 6$` },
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
                [-6, -6],
                [-4, -6],
                [-4, -4],
                [-6, -4],
              ],
            },
            {
              type: 'polygon',
              points: [
                [4, -6],
                [6, -6],
                [6, -4],
                [4, -4],
              ],
            },
            {
              type: 'polygon',
              points: [
                [4, 4],
                [6, 4],
                [6, 6],
                [4, 6],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-6, 4],
                [-4, 4],
                [-4, 6],
                [-6, 6],
              ],
            },
            { type: 'point', at: [-5.3, -7], label: 'x' },
            { type: 'point', at: [-1, -7.2], label: '12 − 2x' },
          ],
        },
        {
          say: r`Hosilani olamiz va $(12 - 2x)$ ni qavsdan chiqaramiz: $V' = (12 - 2x)(12 - 6x)$. Oraliqda hosila faqat $x = 2$ da nolga teng, undan o'tishda ishora plyusdan minusga o'zgaradi — bu maksimum. Eng katta hajm: $2 \cdot 8^2 = 128$ kub santimetr.`,
          board: [
            { type: 'write', text: r`$V' = (12 - 2x)^2 - 4x(12 - 2x)$` },
            { type: 'write', text: r`$= (12 - 2x)(12 - 6x)$` },
            { type: 'write', text: r`$x = 2$: $\ V' \colon + \to -$, maksimum` },
            { type: 'write', text: r`$V_{max} = V(2) = 2 \cdot 8^2 = 128$ sm$^3$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Tunuka $6 \times 6$ bo'lsa, qutining hajmi qaysi $x$ da eng katta bo'ladi?`,
            choices: [r`$x = 1$`, r`$x = 2$`, r`$x = \frac{3}{2}$`, r`$x = 3$`],
            answerIndex: 0,
            explanation: r`$V = x(6 - 2x)^2$, $V' = (6 - 2x)(6 - 6x) = 0 \Rightarrow x = 1$ ($x = 3$ oraliqqa kirmaydi). $V(1) = 16$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$(uv)' = u'v'$ deb yozish \emph{noto'g'ri}. Masalan, $(x \cdot x)' = (x^2)' = 2x$, lekin $x' \cdot x' = 1$. To'g'risi: $(uv)' = u'v + uv'$.
\end{remark}
\begin{remark}[2-xato]
Murakkab funksiyada ichki funksiya hosilasini unutish: $(\sin 3x)' \ne \cos 3x$, $\big((2x + 1)^5\big)' \ne 5(2x + 1)^4$. To'g'risi: $3\cos 3x$ va $10(2x + 1)^4$.
\end{remark}
\begin{remark}[3-xato]
Maksimum \emph{nuqtasi} ($x$) va maksimum \emph{qiymati} ($f(x)$) ni adashtirish hamda kesma uchlaridagi qiymatlarni tekshirmaslik. Masalan, $y = x^2$ uchun $[-1; 3]$ da yagona kritik nuqta $x = 0$ minimum beradi, eng katta qiymat esa kesma uchida: $f(3) = 9$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: ko'paytmaning hosilasini hosilalar ko'paytmasi deb olish. Oddiy tekshiruv: $x \cdot x = x^2$, uning hosilasi $2x$. Lekin $x' \cdot x' = 1 \cdot 1 = 1$. Teng emas! Ko'paytma formulasida ikkita qo'shiluvchi bor.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(uv)' = u'v'$ ✗`, color: RED },
            { type: 'write', text: r`$(x \cdot x)' = 2x$, lekin $x' \cdot x' = 1$`, color: RED },
            { type: 'write', text: r`$(uv)' = u'v + uv'$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — ichki funksiyani unutish. $\sin 3x$ ning hosilasini $\cos 3x$ deb yozishadi, uchga ko'paytirish esdan chiqadi. Xuddi shunday $(2x + 1)^5$ da ikkiga ko'paytirish kerak. O'zingizga savol bering: ichkarida $x$ emas, boshqa ifoda turibdimi?`,
          board: [
            { type: 'write', text: r`$(\sin 3x)' = \cos 3x$ ✗`, color: RED },
            { type: 'write', text: r`$(\sin 3x)' = 3\cos 3x$ ✓`, color: GREEN },
            { type: 'write', text: r`$\big((2x + 1)^5\big)' = 10(2x + 1)^4$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: savol "eng katta qiymat" bo'lsa, javobga $x$ ni yozish yoki kesma uchlarini tekshirmaslik. $y = x^2$ ni minus birdan uchgacha qaraylik: yagona kritik nuqta nol, lekin u minimum beradi! Eng katta qiymat qayerda?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = x^2$, $\ [-1; 3]$`, color: BLUE },
            {
              type: 'write',
              text: r`$y' = 2x = 0 \Rightarrow x = 0$, $\ y(0) = 0$ — min`,
              color: RED,
            },
            { type: 'write', text: r`Uchlar: $y(-1) = 1$, $\ y(3) = 9$` },
          ],
          check: {
            question: r`$y = x^2$ funksiyaning $[-1; 3]$ kesmadagi eng katta qiymati qancha?`,
            choices: ['$9$', '$0$', '$1$', '$3$'],
            answerIndex: 0,
            explanation: r`Kritik nuqtada $y(0) = 0$, uchlarda $y(-1) = 1$, $y(3) = 9$. Eng kattasi $9$ ($x = 3$ — bu nuqta, qiymat emas).`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $f'(x_0) = \lim\limits_{\Delta x \to 0} \frac{\Delta f}{\Delta x}$ — oniy o'zgarish tezligi; $f'(x_0) = \tg \alpha$ — urinma qiyaligi.
\item $(uv)' = u'v + uv'$, $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$, $\big(f(g(x))\big)' = f'(g(x))\,g'(x)$.
\item Urinma: $y = f(x_0) + f'(x_0)(x - x_0)$.
\item $f' > 0$ — o'sadi, $f' < 0$ — kamayadi; ishora $+ \to -$ maksimum, $- \to +$ minimum.
\item Kesmada: kritik nuqtalar va uchlardagi qiymatlar solishtiriladi.
\end{itemize}
\textbf{Keyingi mavzu:} boshlang'ich funksiya va integral — hosilaga teskari amal.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Hosila — funksiyaning oniy o'zgarish tezligi, grafikda esa urinmaning qiyaligi. Uni jadval va qoidalar bilan hisoblaymiz, murakkab funksiyada ichki hosilaga ko'paytirishni unutmaymiz. Urinma tenglamasi nuqta va qiyalik orqali yoziladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`f'(x_0) = \lim_{\Delta x \to 0} \frac{\Delta f}{\Delta x} = \tg \alpha`,
            },
            { type: 'write', text: r`$y = f(x_0) + f'(x_0)(x - x_0)$` },
            { type: 'write', text: r`$f' > 0$ — o'sadi, $f' < 0$ — kamayadi` },
          ],
        },
        {
          say: r`Hosila ishorasi ekstremumlarni ko'rsatadi, kesmada esa uchlarni ham tekshiramiz. Keyingi darsda teskari savolni beramiz: hosilasi ma'lum bo'lsa, funksiyaning o'zini qanday topamiz? Bu integral bo'ladi. Uy vazifasini bajaring, omad!`,
          board: [
            { type: 'write', text: 'Kritik nuqtalar + kesma uchlari', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: "Keyin: boshlang'ich funksiya va integral" },
          ],
        },
      ],
    },
  ],
};
