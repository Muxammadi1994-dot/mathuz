import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Abituriyent (OTMga kirish testi). "Yuqori sinf matematikasi" bloki: 10–11-sinf materiali testning oxirgi savollarida — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'ab-s3-all',
  locale: 'uz',
  grade: null,
  plan: {
    title:
      'Abituriyent testi: yuqori sinf bloki (logarifm, trigonometriya, hosila, integral, stereometriya)',
    objectives: [
      "Logarifmik va ko'rsatkichli tenglamalarni aniqlanish sohasini hisobga olib yecha oladi",
      'Trigonometrik funksiya qiymatini chorak ishorasi bilan topa oladi va kesmadagi ildizlar sonini sanay oladi',
      'Hosila yordamida ekstremum, kesmadagi eng katta/kichik qiymat va urinma burchak koeffitsiyentini topa oladi',
      'Aniq integral orqali yuzni hisoblay oladi va konus, silindr, shar hajmlarini topa oladi',
      'Test variantlarini aniqlanish sohasi va ishora bo‘yicha tez tekshira oladi',
    ],
    prerequisites: [
      'Logarifm va daraja xossalari',
      'Trigonometrik aylana, asosiy ayniyat',
      'Hosila jadvali, boshlang‘ich funksiya',
      'Aylanish jismlari',
    ],
    durationMin: 45,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Testda bu blokning o‘rni',
        goal: 'Yuqori sinf bloki testning oxirgi, eng qiyin savollarida kelishini va vaqtni qanday taqsimlashni tushuntirish',
        keyPoints: [
          'Taxminan 23–30-savollar: 10–11-sinf materiali, eng qiyin qism',
          '8 ta savol × 3,1 = 24,8 ball',
          'Birinchi savollarda tejalgan vaqt shu yerga sarflanadi: 3 daqiqagacha',
          'Turlar: logarifm/daraja, trigonometriya, hosila, integral, stereometriya',
        ],
        exampleIdeas: [],
      },
      {
        id: 'logs',
        kind: 'method',
        title: '1-tur: logarifm va ko‘rsatkichli ifodalar',
        goal: "Logarifm xossalari va asosiy ayniyat bilan ifodalarni og'zaki hisoblash",
        keyPoints: [
          'log_a x + log_a y = log_a(xy), log_a x − log_a y = log_a(x/y)',
          'a^(log_a b) = b',
          'Logarifmik tenglamada avval AS: logarifm ostidagi ifoda > 0',
        ],
        exampleIdeas: ['log₂12 − log₂3 + 5^(log₅2) = 4'],
      },
      {
        id: 'equations',
        kind: 'example',
        title: 'Tenglamalar: logarifmik va ko‘rsatkichli',
        goal: "AS tekshiriladigan logarifmik tenglama va yangi o'zgaruvchi kiritiladigan ko'rsatkichli tenglamani yechish",
        keyPoints: [
          'log_a f + log_a g = c → fg = a^c, keyin AS',
          'a^(2x) ni t² deb belgilash, t > 0',
          'Testda "ildizlar yig‘indisi" so‘raladi: hammasini topish shart',
        ],
        exampleIdeas: [
          'log₃(x − 1) + log₃(x + 1) = 1 → x = 2',
          '4^x − 6 · 2^x + 8 = 0 → x = 1; 2, yig‘indi 3',
          '9^x − 4 · 3^x + 3 = 0 → yig‘indi 1',
        ],
      },
      {
        id: 'trig',
        kind: 'example',
        title: '2-tur: trigonometriya',
        goal: 'Chorak ishorasini hisobga olib qiymat topish va kesmadagi ildizlarni sanash',
        keyPoints: [
          'sin²α + cos²α = 1, tg α = sin α / cos α',
          'Ishorani chorakdan aniqlash',
          'Kvadrat tenglamaga keltirib, t = sin x, |t| ≤ 1',
          'Kesmadagi ildizlarni aylanada sanash',
        ],
        exampleIdeas: [
          'cos α = −3/5, α ∈ (π/2; π) → tg α = −4/3',
          '2sin²x − 3sin x + 1 = 0, [0; 2π] da 3 ta ildiz',
        ],
      },
      {
        id: 'derivative',
        kind: 'example',
        title: '3-tur: hosila va uning tatbiqlari',
        goal: 'Kritik nuqtalar, kesmadagi eng katta qiymat va urinma burchak koeffitsiyentini topish',
        keyPoints: [
          "f'(x) = 0 nuqtalar va ishora almashinishi",
          'Kesmada: kritik nuqtalar va uchlardagi qiymatlarni solishtirish',
          "Urinma: k = f'(x₀), y = f(x₀) + f'(x₀)(x − x₀)",
        ],
        exampleIdeas: [
          'f = x³ − 3x² + 2: max f(0) = 2, min f(2) = −2',
          '[−1; 3] da eng katta qiymat 2',
          'x₀ = 1 da urinma y = −3x + 3',
        ],
      },
      {
        id: 'integral',
        kind: 'example',
        title: '4–5-tur: integral va jismlar hajmi',
        goal: 'Nyuton–Leybnits formulasi bilan yuz topish va aylanish jismlari hajmlarini hisoblash',
        keyPoints: [
          '∫ₐᵇ f(x)dx = F(b) − F(a)',
          'Egri chiziqli trapetsiya yuzi',
          'Konus: V = πr²h/3, S_yon = πrl; silindr: V = πr²h; shar: V = 4πR³/3',
        ],
        exampleIdeas: [
          '∫₋₂² (4 − x²)dx = 32/3',
          'Konus r = 3, h = 4: l = 5, V = 12π, S_to‘la = 24π',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Testning tipik tuzoqlari',
        goal: "Oxirgi savollardagi eng ko'p uchraydigan xatolarni tanish",
        keyPoints: [
          'AS ni tekshirmay begona ildizni javobga qo‘shish',
          'Trigonometrik qiymatda chorak ishorasini yo‘qotish',
          'Ekstremum nuqtasi (x) va ekstremum qiymati (f(x)) ni adashtirish',
          'Konus hajmida 1/3 ni unutish',
        ],
        exampleIdeas: ['x = −2 begona ildiz', 'tg α = 4/3 emas, −4/3', 'max nuqta 0, max qiymat 2'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa va keyingi mashqlar',
        goal: 'Asosiy usullarni jamlash va keyingi mashqlarni belgilash',
        keyPoints: [
          "Testning oxirgi savollari 10–11-sinf materialidan bo'lib, ularga birinchi savollarda tejalgan vaqtni sarflash kerak.",
          "Logarifm va trigonometriyada javobni tanlashdan oldin aniqlanish sohasi va chorak ishorasini tekshirish ko'p tuzoqdan saqlaydi.",
          "Hosila masalalarida savol nimani so'rayotganini — nuqtanimi yoki qiymatnimi — aniqlab oling, integral va hajmlarda esa formulani to'liq yozing.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Testning oxirgi qismi (taxminan 23–30-savollar) 10–11-sinf materialidan tuziladi va eng qiyin hisoblanadi. Bu $8 \cdot 3{,}1 = 24{,}8$ ball.
\begin{remark}
Agar birinchi savollarni 1–1,5 daqiqada yechgan bo'lsangiz, oxirgi savollarning har biriga 3 daqiqagacha vaqt qoladi. Eng ko'p uchraydigan turlar: logarifm va ko'rsatkichli tenglamalar, trigonometriya, hosila, integral, stereometriya.
\end{remark}`,
      steps: [
        {
          say: r`Salom! Bugun testning eng qiyin qismi — 10–11-sinf matematikasi. Taxminan yigirma uchinchidan o'ttizinchi savolgacha shu material: sakkizta savol, yigirma to'rt balldan ko'proq. Yuqori ball olish aynan shu yerda hal bo'ladi.`,
          board: [
            { type: 'write', text: 'Yuqori sinf bloki', color: BLUE },
            { type: 'write', text: 'Taxminan 23–30-savollar: 10–11-sinf' },
            { type: 'write', text: r`$8 \cdot 3{,}1 = 24{,}8$ ball`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Vaqt rejasi: birinchi savollarda tejalgan vaqtni shu yerga sarflaymiz — har biriga uch daqiqagacha. Beshta tur bor: logarifm va daraja, trigonometriya, hosila, integral va stereometriya. Har birida bitta asosiy usul va bitta asosiy tuzoq bor.`,
          board: [
            { type: 'write', text: '1) logarifm, daraja  2) trigonometriya', color: BLUE },
            { type: 'write', text: '3) hosila  4) integral  5) stereometriya', color: BLUE },
            { type: 'write', text: 'Har biriga ≤ 3 daqiqa', color: GREEN },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 2. logs (method) */
    {
      materialLatex: r`\begin{property}
$a > 0$, $a \ne 1$, $x, y > 0$ bo'lsa:
\[ \log_a x + \log_a y = \log_a(xy), \qquad \log_a x - \log_a y = \log_a \frac{x}{y}, \qquad a^{\log_a b} = b. \]
\end{property}
\begin{example}
$\log_2 12 - \log_2 3 + 5^{\log_5 2}$ ni hisoblang.
\end{example}
\begin{solution}
$\log_2 12 - \log_2 3 = \log_2 4 = 2$, $\ 5^{\log_5 2} = 2$. Javob: $4$.
\end{solution}
\begin{rule}
Logarifmik tenglamada \textbf{avval} aniqlanish sohasini (AS) yozamiz: barcha logarifm ostidagi ifodalar musbat. Topilgan har bir ildiz AS bilan tekshiriladi.
\end{rule}`,
      steps: [
        {
          say: r`Birinchi tur — logarifm. Uchta qoida ko'p savolni yopadi: logarifmlar yig'indisi ko'paytmaning logarifmi, ayirmasi bo'linmaning logarifmi, va asosiy ayniyat — a ning log a b darajasi b ning o'zi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\log_a x - \log_a y = \log_a \frac{x}{y}` },
            { type: 'formula', latex: r`a^{\log_a b} = b` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: ikki asosli o'n ikkining logarifmidan uchning logarifmini ayiramiz — bu to'rtning logarifmi, ya'ni ikki. Besh darajasi log besh ikki — asosiy ayniyat bo'yicha ikki. Javob to'rt. Kalkulyatorsiz, o'ttiz soniyada.`,
          board: [
            { type: 'write', text: r`$\log_2 12 - \log_2 3 + 5^{\log_5 2}$`, color: BLUE },
            { type: 'write', text: r`$= \log_2 \frac{12}{3} + 2 = \log_2 4 + 2$` },
            { type: 'write', text: r`$= 2 + 2 = 4$`, color: GREEN },
          ],
          check: {
            question: r`$\log_6 4 + \log_6 9 - 3^{\log_3 5}$ nimaga teng?`,
            choices: ['$-3$', '$7$', '$2$', r`$\log_6 13 - 5$`],
            answerIndex: 0,
            explanation: r`$\log_6 (4 \cdot 9) = \log_6 36 = 2$, $3^{\log_3 5} = 5$, demak $2 - 5 = -3$.`,
          },
        },
      ],
    },
    /* 3. equations (example) */
    {
      materialLatex: r`\begin{example}
$\log_3(x - 1) + \log_3(x + 1) = 1$ tenglamani yeching.
\end{example}
\begin{solution}
AS: $x - 1 > 0$ va $x + 1 > 0$, ya'ni $x > 1$. Yig'indini ko'paytmaga aylantiramiz: $\log_3\left((x - 1)(x + 1)\right) = 1$, $x^2 - 1 = 3$, $x^2 = 4$, $x = \pm 2$. AS ga faqat $x = 2$ tegishli. Javob: $2$.
\end{solution}
\begin{example}
$4^x - 6 \cdot 2^x + 8 = 0$ tenglama ildizlari yig'indisini toping.
\end{example}
\begin{solution}
$4^x = (2^x)^2$. $t = 2^x > 0$: $t^2 - 6t + 8 = 0$, $t_1 = 2$, $t_2 = 4$ (ikkalasi musbat). $2^x = 2 \Rightarrow x = 1$; $2^x = 4 \Rightarrow x = 2$. Yig'indi: $3$.
\end{solution}`,
      steps: [
        {
          say: r`Logarifmik tenglama. Birinchi ish — aniqlanish sohasi: ikkala logarifm ostidagi ifoda musbat, demak iks birdan katta. Endi yig'indini ko'paytmaning logarifmiga aylantiramiz va ta'rif bo'yicha logarifmdan qutulamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\log_3(x - 1) + \log_3(x + 1) = 1$`, color: BLUE },
            { type: 'write', text: r`AS: $x > 1$`, color: RED },
            { type: 'write', text: r`$(x - 1)(x + 1) = 3^1$` },
            { type: 'write', text: r`$x^2 = 4 \Rightarrow x = \pm 2$` },
          ],
        },
        {
          say: r`Diqqat! Minus ikki aniqlanish sohasiga kirmaydi — u begona ildiz. Javob faqat ikki. Testda albatta "ikki va minus ikki" degan variant ham bo'ladi — bu eng mashhur tuzoq.`,
          board: [
            { type: 'write', text: r`$x = -2$ — AS ga tegishli emas ✗`, color: RED },
            { type: 'write', text: r`Javob: $x = 2$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ko'rsatkichli tenglama. To'rtning iks darajasi — bu ikki iks darajasining kvadrati. Ikki iks ni t deb belgilaymiz, t musbat. Kvadrat tenglama: t ikki yoki to'rt. Demak iks bir yoki ikki, yig'indi uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4^x - 6 \cdot 2^x + 8 = 0$, $\ t = 2^x > 0$`, color: BLUE },
            { type: 'write', text: r`$t^2 - 6t + 8 = 0 \Rightarrow t = 2$ yoki $t = 4$` },
            { type: 'write', text: r`$2^x = 2 \Rightarrow x = 1$; $\ 2^x = 4 \Rightarrow x = 2$` },
            { type: 'write', text: r`Ildizlar yig'indisi: $1 + 2 = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz yeching. Usul aynan shu: uchning iks darajasini t deb oling. E'tibor bering, so'ralayotgan narsa — t lar emas, iks larning yig'indisi.`,
          board: [
            {
              type: 'write',
              text: r`$9^x - 4 \cdot 3^x + 3 = 0$: ildizlar yig'indisi?`,
              color: RED,
            },
          ],
          check: {
            question: r`$9^x - 4 \cdot 3^x + 3 = 0$ tenglama ildizlari yig'indisi nimaga teng?`,
            choices: ['$4$', '$1$', '$3$', '$0$'],
            answerIndex: 1,
            explanation: r`$t = 3^x$: $t^2 - 4t + 3 = 0$, $t = 1$ yoki $t = 3$, ya'ni $x = 0$ yoki $x = 1$. Yig'indi $1$. $4$ — bu $t$ lar yig'indisi, tuzoq.`,
          },
        },
      ],
    },
    /* 4. trig (example) */
    {
      materialLatex: r`\begin{property}
$\sin^2\alpha + \cos^2\alpha = 1$, $\ \operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$. II chorakda ($\frac{\pi}{2} < \alpha < \pi$): $\sin\alpha > 0$, $\cos\alpha < 0$, $\operatorname{tg}\alpha < 0$.
\end{property}
\begin{example}
$\cos\alpha = -\frac{3}{5}$, $\alpha \in \left(\frac{\pi}{2}; \pi\right)$. $\operatorname{tg}\alpha$ ni toping.
\end{example}
\begin{solution}
$\sin^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$; II chorakda $\sin\alpha > 0$, demak $\sin\alpha = \frac{4}{5}$. $\operatorname{tg}\alpha = \frac{4/5}{-3/5} = -\frac{4}{3}$.
\end{solution}
\begin{example}
$2\sin^2 x - 3\sin x + 1 = 0$ tenglamaning $[0; 2\pi]$ kesmadagi ildizlari nechta?
\end{example}
\begin{solution}
$t = \sin x$, $|t| \le 1$: $2t^2 - 3t + 1 = 0$, $t = 1$ yoki $t = \frac{1}{2}$. $\sin x = 1$: $x = \frac{\pi}{2}$. $\sin x = \frac{1}{2}$: $x = \frac{\pi}{6}$, $x = \frac{5\pi}{6}$. Jami $3$ ta ildiz.
\end{solution}`,
      steps: [
        {
          say: r`Ikkinchi tur — trigonometriya. Kosinus minus besh ulush uch, burchak ikkinchi chorakda. Avval asosiy ayniyatdan sinus kvadrat: o'n olti yigirma beshdan. Ildiz chiqarganda ishorani chorak hal qiladi: ikkinchi chorakda sinus musbat.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\cos\alpha = -\frac{3}{5}$, $\ \alpha \in \left(\frac{\pi}{2}; \pi\right)$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\sin^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$` },
            {
              type: 'write',
              text: r`II chorak: $\sin\alpha > 0 \Rightarrow \sin\alpha = \frac{4}{5}$`,
              color: RED,
            },
          ],
        },
        {
          say: r`Endi tangens — sinusning kosinusga nisbati. To'rt beshdan taqsim minus uch beshdan. Qanday javob chiqadi? Variantlarga qarang: ular faqat ishora va kasrning ag'darilganligi bilan farq qiladi.`,
          board: [
            {
              type: 'write',
              text: r`$\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha} = \ ?$`,
            },
          ],
          check: {
            question: r`$\cos\alpha = -\frac{3}{5}$, $\alpha \in \left(\frac{\pi}{2}; \pi\right)$ bo'lsa, $\operatorname{tg}\alpha$ nimaga teng?`,
            choices: [r`$\frac{4}{3}$`, r`$-\frac{3}{4}$`, r`$-\frac{4}{3}$`, r`$\frac{3}{4}$`],
            answerIndex: 2,
            explanation: r`$\operatorname{tg}\alpha = \frac{4/5}{-3/5} = -\frac{4}{3}$. II chorakda tangens manfiy.`,
          },
        },
        {
          say: r`Tenglama: sinusga nisbatan kvadrat tenglama. Sinus iks ni t deb olamiz: t bir yoki yarim — ikkalasi ham minus birdan birgacha oraliqda. Endi kesmadagi ildizlarni aylanada sanaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2\sin^2 x - 3\sin x + 1 = 0$, $\ [0; 2\pi]$`, color: BLUE },
            { type: 'write', text: r`$t = \sin x$: $\ 2t^2 - 3t + 1 = 0$` },
            { type: 'write', text: r`$t = 1$ yoki $t = \frac{1}{2}$` },
          ],
        },
        {
          say: r`Aylanaga qarang. Sinus bir bo'ladigan nuqta bitta — pi yarim. Sinus yarim bo'ladigan nuqtalar ikkita: pi oltidan va besh pi oltidan. Jami uchta ildiz. Aylana chizmasi ildizlarni sanashda adashishdan saqlaydi.`,
          board: [
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 4 },
            { type: 'line', from: [-5, 2], to: [5, 2], color: RED },
            { type: 'point', at: [0, 4], label: 'π/2' },
            { type: 'point', at: [3.46, 2], label: 'π/6' },
            { type: 'point', at: [-3.46, 2], label: '5π/6' },
            { type: 'write', text: 'Jami: 3 ta ildiz', color: GREEN },
          ],
        },
      ],
    },
    /* 5. derivative (example) */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item Kritik nuqtalar: $f'(x) = 0$. Hosila ishorasi $+ \to -$ almashsa — maksimum, $- \to +$ — minimum.
\item Kesmadagi eng katta (kichik) qiymat: kesma ichidagi kritik nuqtalarda va uchlarida qiymatlarni hisoblab, solishtiramiz.
\item $x_0$ nuqtadagi urinma: $y = f(x_0) + f'(x_0)(x - x_0)$, burchak koeffitsiyenti $k = f'(x_0)$.
\end{enumerate}
\end{rule}
\begin{example}
$f(x) = x^3 - 3x^2 + 2$. Ekstremumlarni, $[-1; 3]$ kesmadagi eng katta qiymatni va $x_0 = 1$ dagi urinmani toping.
\end{example}
\begin{solution}
$f'(x) = 3x^2 - 6x = 3x(x - 2)$; kritik nuqtalar $0$ va $2$. Ishoralar: $+, -, +$; demak $x = 0$ — maksimum, $f(0) = 2$; $x = 2$ — minimum, $f(2) = -2$. Kesmada: $f(-1) = -2$, $f(0) = 2$, $f(2) = -2$, $f(3) = 2$; eng katta qiymat $2$. Urinma: $f(1) = 0$, $f'(1) = -3$, $y = -3(x - 1) = -3x + 3$.
\end{solution}`,
      steps: [
        {
          say: r`Uchinchi tur — hosila. Funksiya: iks kub minus uch iks kvadrat plyus ikki. Hosila: uch iks kvadrat minus olti iks, ko'paytuvchilarga ajratsak, uch iks karra iks minus ikki. Kritik nuqtalar nol va ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$f(x) = x^3 - 3x^2 + 2$`, color: BLUE },
            { type: 'write', text: r`$f'(x) = 3x^2 - 6x = 3x(x - 2)$` },
            { type: 'write', text: r`$f'(x) = 0$: $\ x = 0$, $x = 2$` },
          ],
        },
        {
          say: r`Hosila ishorasi: chapda plyus, nol bilan ikki orasida minus, o'ngda yana plyus. Demak nol — maksimum nuqtasi, ikki — minimum nuqtasi. Grafikda ham ko'rinib turibdi: funksiya o'sib, kamayib, yana o'sadi.`,
          board: [
            { type: 'axes' },
            { type: 'plot', expr: 'x^3 - 3*x^2 + 2', color: BLUE },
            { type: 'point', at: [0, 2], label: 'max' },
            { type: 'point', at: [2, -2], label: 'min' },
            { type: 'write', text: r`$f(0) = 2$ — max, $\ f(2) = -2$ — min`, color: GREEN },
          ],
        },
        {
          say: r`Kesmadagi eng katta qiymat uchun faqat maksimum yetmaydi — uchlarini ham tekshiramiz. Minus birda minus ikki, uchda esa ikki. Eng katta qiymat ikki. Urinma: birinchi nuqtada funksiya nol, hosila minus uch. Qarang, kulrang chiziq — aynan shu urinma.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$[-1; 3]$: $f(-1) = -2$, $f(0) = 2$, $f(2) = -2$, $f(3) = 2$`,
            },
            { type: 'write', text: r`Eng katta qiymat: $2$`, color: GREEN },
            { type: 'write', text: r`$x_0 = 1$: $f(1) = 0$, $\ f'(1) = -3$` },
            { type: 'write', text: r`Urinma: $y = -3x + 3$`, color: GREEN },
            { type: 'axes' },
            { type: 'plot', expr: 'x^3 - 3*x^2 + 2', color: BLUE },
            { type: 'plot', expr: '-3*x + 3', color: GRAY },
          ],
          check: {
            question: r`$f(x) = x^2 - 4x + 1$ funksiyaning eng kichik qiymati nechaga teng?`,
            choices: ['$2$', '$-3$', '$1$', '$-4$'],
            answerIndex: 1,
            explanation: r`$f'(x) = 2x - 4 = 0 \Rightarrow x = 2$ (minimum nuqtasi). Eng kichik qiymat $f(2) = 4 - 8 + 1 = -3$. $2$ — bu nuqta, qiymat emas.`,
          },
        },
      ],
    },
    /* 6. integral (example) */
    {
      materialLatex: r`\begin{theorem}[Nyuton–Leybnits formulasi]
$F$ funksiya $f$ ning boshlang'ich funksiyasi bo'lsa, $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$. $f \ge 0$ bo'lsa, bu $y = f(x)$, $x = a$, $x = b$ va $Ox$ o'qi bilan chegaralangan shakl yuziga teng.
\end{theorem}
\begin{example}
$y = 4 - x^2$ parabola va $Ox$ o'qi bilan chegaralangan shakl yuzini toping.
\end{example}
\begin{solution}
Kesishish nuqtalari: $4 - x^2 = 0$, $x = \pm 2$. $S = \int_{-2}^{2} (4 - x^2)\,dx = \left(4x - \frac{x^3}{3}\right)\Big|_{-2}^{2} = \left(8 - \frac{8}{3}\right) - \left(-8 + \frac{8}{3}\right) = \frac{32}{3}$.
\end{solution}
\begin{property}[aylanish jismlari]
Konus: $V = \frac{1}{3}\pi r^2 h$, $S_{\text{yon}} = \pi r l$. Silindr: $V = \pi r^2 h$. Shar: $V = \frac{4}{3}\pi R^3$, $S = 4\pi R^2$.
\end{property}
\begin{example}
Konusning asos radiusi $3$, balandligi $4$. Hajmi va to'la sirtini toping.
\end{example}
\begin{solution}
$l = \sqrt{9 + 16} = 5$. $V = \frac{1}{3}\pi \cdot 9 \cdot 4 = 12\pi$. $S = \pi r l + \pi r^2 = 15\pi + 9\pi = 24\pi$.
\end{solution}`,
      steps: [
        {
          say: r`To'rtinchi tur — integral. Nyuton–Leybnits formulasi: boshlang'ich funksiyaning yuqori chegaradagi qiymatidan quyi chegaradagi qiymatini ayiramiz. Parabola to'rt minus iks kvadrat o'qni minus ikki va ikkida kesadi — yuz shu oraliqda.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\int_a^b f(x)\,dx = F(b) - F(a)` },
            { type: 'box', color: RED },
            { type: 'axes' },
            { type: 'plot', expr: '4 - x^2', color: BLUE },
            { type: 'point', at: [-2, 0], label: '-2' },
            { type: 'point', at: [2, 0], label: '2' },
          ],
        },
        {
          say: r`Boshlang'ich funksiya: to'rt iks minus iks kub uchdan. Ikkida: sakkiz minus sakkiz uchdan. Minus ikkida: minus sakkiz plyus sakkiz uchdan. Ayirsak, o'ttiz ikki uchdan. Funksiya juft bo'lgani uchun noldan ikkigacha hisoblab, ikkiga ko'paytirsa ham bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S = \int_{-2}^{2} (4 - x^2)\,dx$`, color: BLUE },
            { type: 'write', text: r`$= \left(4x - \frac{x^3}{3}\right)\Big|_{-2}^{2}$` },
            {
              type: 'write',
              text: r`$= \left(8 - \frac{8}{3}\right) - \left(-8 + \frac{8}{3}\right) = \frac{32}{3}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`$\int_0^2 (2x + 1)\,dx$ nimaga teng?`,
            choices: ['$5$', '$4$', '$6$', '$2$'],
            answerIndex: 2,
            explanation: r`$F(x) = x^2 + x$: $\ F(2) - F(0) = 4 + 2 - 0 = 6$.`,
          },
        },
        {
          say: r`Beshinchi tur — stereometriya, ko'pincha aylanish jismlari. Konusning o'q kesimini chizamiz: radius uch, balandlik to'rt, yasovchi esa Pifagor bo'yicha besh. Hajm — asos yuzi karra balandlikning uchdan biri: o'n ikki pi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-3, -2],
                [3, -2],
                [0, 2],
              ],
              labels: ['A', 'B', 'S'],
            },
            { type: 'line', from: [0, 2], to: [0, -2], color: RED },
            { type: 'point', at: [0, -2], label: 'O' },
            { type: 'write', text: r`$r = 3$, $\ h = 4$, $\ l = \sqrt{9 + 16} = 5$`, color: BLUE },
            { type: 'write', text: r`$V = \frac{1}{3}\pi \cdot 9 \cdot 4 = 12\pi$`, color: GREEN },
          ],
        },
        {
          say: r`To'la sirt — yon sirt pi er el, ya'ni o'n besh pi, plyus asos yuzi to'qqiz pi: yigirma to'rt pi. Endi shar uchun: hajm formulasi to'rt uchdan pi er kub. Radius uch bo'lsa, hajm qancha?`,
          board: [
            { type: 'write', text: r`$S = \pi r l + \pi r^2 = 15\pi + 9\pi = 24\pi$` },
            { type: 'formula', latex: r`V_{\text{shar}} = \frac{4}{3}\pi R^3` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Radiusi $3$ ga teng sharning hajmi nimaga teng?`,
            choices: [r`$12\pi$`, r`$36\pi$`, r`$27\pi$`, r`$108\pi$`],
            answerIndex: 1,
            explanation: r`$V = \frac{4}{3}\pi \cdot 3^3 = \frac{4}{3}\pi \cdot 27 = 36\pi$. $27\pi$ — $\frac{4}{3}$ unutilgan, $108\pi$ — $\frac{4}{3}$ o'rniga $4$ olingan.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Logarifmik tenglamada AS ni tekshirmaslik: $\log_3(x - 1) + \log_3(x + 1) = 1$ da $x = -2$ begona ildiz.
\end{remark}
\begin{remark}[2-xato]
Ildiz chiqarganda chorak ishorasini yo'qotish: II chorakda $\operatorname{tg}\alpha < 0$, shuning uchun $\frac{4}{3}$ emas, $-\frac{4}{3}$.
\end{remark}
\begin{remark}[3-xato]
Ekstremum \emph{nuqtasi} ($x$) va ekstremum \emph{qiymati} ($f(x)$) ni adashtirish. "Maksimum nuqtasi" — $x = 0$, "maksimum qiymati" — $f(0) = 2$.
\end{remark}
\begin{remark}[4-xato]
Konus va piramida hajmida $\frac{1}{3}$ ko'paytuvchini unutish: $\pi \cdot 9 \cdot 4 = 36\pi$ — bu silindr hajmi.
\end{remark}`,
      steps: [
        {
          say: r`Endi bu blokning tuzoqlari. Birinchisi — begona ildiz: aniqlanish sohasini tekshirmaslik. Ikkinchisi — chorak ishorasi: ildiz chiqarganda plyus yoki minusni chorak hal qiladi. Ikkala xato uchun ham variantlarda tayyor "javob" turadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$x = \pm 2$ ✗ $\quad$ AS: $x > 1 \Rightarrow x = 2$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\operatorname{tg}\alpha = \frac{4}{3}$ ✗ $\quad$ II chorak: $-\frac{4}{3}$ ✓`,
              color: RED,
            },
          ],
        },
        {
          say: r`Uchinchisi — savolni diqqat bilan o'qing: "maksimum nuqtasi" desa — iks, "maksimum qiymati" desa — funksiyaning qiymati. To'rtinchisi — konus hajmida uchdan birni unutish: unda silindr hajmi chiqadi, va u ham variantlarda bor.`,
          board: [
            { type: 'write', text: r`Max nuqtasi: $x = 0$; max qiymati: $f(0) = 2$` },
            {
              type: 'write',
              text: r`$V_{\text{konus}} = \frac{1}{3}\pi r^2 h$, $\ \pi r^2 h$ emas`,
              color: GREEN,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Tekshirib ko'ramiz. Bu tenglamada aniqlanish sohasini topib, so'ng yeching. Kvadrat tenglama ikkita ildiz beradi, lekin ikkalasi ham to'g'rimi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\log_2(x + 2) + \log_2(x - 2) = 5$`, color: BLUE },
          ],
          check: {
            question: r`$\log_2(x + 2) + \log_2(x - 2) = 5$ tenglamaning yechimi qaysi?`,
            choices: [r`$x = \pm 6$`, r`$x = -6$`, r`$x = \sqrt{30}$`, r`$x = 6$`],
            answerIndex: 3,
            explanation: r`AS: $x > 2$. $(x + 2)(x - 2) = 32$, $x^2 = 36$, $x = \pm 6$. AS ga faqat $x = 6$ tegishli.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Oxirgi savollar — 10–11-sinf materiali: birinchi savollarda tejalgan vaqtni shu yerga sarflang.
\item Logarifm: avval AS, so'ng xossalar; ko'rsatkichli tenglamada $t = a^x > 0$.
\item Trigonometriya: ishorani chorakdan aniqlang, ildizlarni aylanada sanang.
\item Hosila: kritik nuqtalar va kesma uchlari; nuqta va qiymatni adashtirmang.
\item Integral: $F(b) - F(a)$; konus va piramida hajmida $\frac{1}{3}$.
\end{itemize}
\begin{exercise}
Keyingi mashqlar: logarifmik va ko'rsatkichli tengsizliklar; keltirish formulalari va $\sin 2x$, $\cos 2x$; murakkab funksiya hosilasi; ikki egri chiziq orasidagi yuz; piramida va prizma hajmlari.
\end{exercise}`,
      steps: [
        {
          say: r`Xulosa. Oxirgi savollarga ko'proq vaqt ajrating, lekin har birida bitta asosiy usul bor. Logarifmda avval aniqlanish sohasi, trigonometriyada chorak ishorasi, hosilada kritik nuqtalar va kesma uchlari, integralda Nyuton–Leybnits formulasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'Logarifm: avval AS, keyin xossalar' },
            { type: 'write', text: 'Trigonometriya: chorak ishorasi' },
            { type: 'write', text: 'Hosila: kritik nuqtalar + kesma uchlari' },
            { type: 'write', text: r`Integral: $F(b) - F(a)$; konus: $\frac{1}{3}$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Javobni tanlashdan oldin savolni qayta o'qing: nuqta so'ralyaptimi yoki qiymat, ildizlarmi yoki ularning yig'indisi. Keyingi mashqlar: logarifmik tengsizliklar, ikki burchak formulalari va ikki egri chiziq orasidagi yuz. Keyingi darsda esa test strategiyasi — vaqtni boshqarish va variantlarni chiqarib tashlashni o'rganamiz.`,
          board: [
            { type: 'write', text: 'Savolni qayta o‘qing: nuqta yoki qiymat?', color: GREEN },
            { type: 'write', text: 'Mashq: tengsizliklar, sin 2x, yuzlar' },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Keyin: test strategiyasi' },
          ],
        },
      ],
    },
  ],
};
