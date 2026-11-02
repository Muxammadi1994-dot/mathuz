import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Abituriyent (OTMga kirish testi). "Algebra va geometriya" bloki: 7–9-sinf materiali testning o'rta qismida — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'ab-s2-all',
  locale: 'uz',
  grade: null,
  plan: {
    title: 'Abituriyent testi: algebra va geometriya bloki (7–9-sinf)',
    objectives: [
      "Qisqa ko'paytirish formulalari yordamida hisob va soddalashtirishni og'zaki bajara oladi",
      'Kvadrat tenglamalarda Viet teoremasidan foydalanib, ildizlarni topmasdan ifoda qiymatini hisoblay oladi',
      'Kvadrat tengsizlikni parabola eskizi yordamida yechib, butun yechimlarni sanay oladi',
      'Arifmetik va geometrik progressiya formulalarini va "teng uzoqlikdagi hadlar" xossasini qo‘llay oladi',
      "To'g'ri burchakli uchburchakda gipotenuza, yuz, balandlik va ichki chizilgan aylana radiusini tez topa oladi",
    ],
    prerequisites: [
      "Ko'phadlar va qisqa ko'paytirish formulalari",
      'Kvadrat tenglama va diskriminant',
      'Arifmetik va geometrik progressiya',
      'Pifagor teoremasi, uchburchak yuzi',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Testda bu blokning o‘rni',
        goal: 'Algebra va geometriya bloki testning qaysi qismida kelishini va qanday turlardan iboratligini tushuntirish',
        keyPoints: [
          'O‘rta qism (taxminan 11–22-savollar) asosan 7–9-sinf materiali',
          'Har bir savol 3,1 ball, o‘rtacha 2 daqiqa',
          'Asosiy turlar: formulalar, kvadrat tenglama, tengsizlik, progressiya, planimetriya',
        ],
        exampleIdeas: ['12 savol × 3,1 = 37,2 ball'],
      },
      {
        id: 'formulas',
        kind: 'method',
        title: "1-tur: qisqa ko'paytirish formulalari",
        goal: 'Formulalarni chapdan o‘ngga ham, o‘ngdan chapga ham ishlatib hisobni qisqartirish',
        keyPoints: [
          '(a ± b)² = a² ± 2ab + b², a² − b² = (a − b)(a + b)',
          'Sonli hisobda: 101² − 99² = 2 · 200',
          'Kasrni soddalashtirish: avval ko‘paytuvchilarga ajratish, keyin qisqartirish, oxirida son qo‘yish',
        ],
        exampleIdeas: [
          '(101² − 99²) : 20 = 20',
          '(x² − 4)/(x² − 4x + 4) ni x = 12 da → 1,4',
          '(a+b)² − (a−b)² = 4ab',
        ],
      },
      {
        id: 'quadratic',
        kind: 'example',
        title: '2-tur: kvadrat tenglama va Viet teoremasi',
        goal: 'Ildizlarni topmasdan simmetrik ifodalarni Viet teoremasi orqali hisoblash',
        keyPoints: [
          'x² + px + q = 0: x₁ + x₂ = −p, x₁x₂ = q',
          'x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂',
          'Bitta ildiz ma’lum bo‘lsa, ikkinchisi ko‘paytmadan topiladi',
        ],
        exampleIdeas: [
          'x² − 7x + 10 = 0: x₁² + x₂² = 29',
          'x² + px + 12 = 0, x₁ = 3 → x₂ = 4, p = −7',
          'x² − 5x + 3 = 0: x₁² + x₂² = 19',
        ],
      },
      {
        id: 'inequality',
        kind: 'example',
        title: '3-tur: kvadrat tengsizlik',
        goal: 'Tengsizlikni ildizlar va parabola eskizi orqali yechish, butun yechimlarni sanash',
        keyPoints: [
          'Ildizlarni topamiz, parabolani chizamiz (a > 0 — shoxlari yuqoriga)',
          '≤ 0 — parabola o‘qdan pastda: ildizlar orasida',
          'Butun yechimlar sonida chegaralarni unutmaslik',
        ],
        exampleIdeas: [
          'x² − x − 6 ≤ 0 → [−2; 3], 6 ta butun yechim',
          'x² − 4 > 0 → x < −2 yoki x > 2',
        ],
      },
      {
        id: 'progressions',
        kind: 'example',
        title: '4-tur: progressiyalar',
        goal: 'n-had va yig‘indi formulalari hamda teng uzoqlikdagi hadlar xossasini qo‘llash',
        keyPoints: [
          'aₙ = a₁ + (n − 1)d, Sₙ = (a₁ + aₙ)n/2',
          'bₙ = b₁qⁿ⁻¹, Sₙ = b₁(qⁿ − 1)/(q − 1)',
          'a₁ + aₙ = a₂ + aₙ₋₁ = …: indekslar yig‘indisi bir xil',
        ],
        exampleIdeas: [
          'a₁ = 3, d = 4: a₁₀ = 39, S₁₀ = 210',
          'b₁ = 2, q = 3: b₅ = 162, S₅ = 242',
          'a₃ + a₈ = 20 → S₁₀ = 100',
        ],
      },
      {
        id: 'geometry',
        kind: 'example',
        title: '5-tur: to‘g‘ri burchakli uchburchak',
        goal: 'Bitta chizmadan gipotenuza, yuz, balandlik va radiuslarni topish',
        keyPoints: [
          'c² = a² + b²; S = ab/2',
          'Gipotenuzaga tushirilgan balandlik h = ab/c',
          'r = (a + b − c)/2, R = c/2',
          "O'xshash shakllar: yuzlar nisbati k²",
        ],
        exampleIdeas: ['Katetlar 6 va 8: c = 10, S = 24, h = 4,8, r = 2, R = 5'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Testning tipik tuzoqlari',
        goal: "Javob variantlariga qo'yilgan tipik xatolarni tanish",
        keyPoints: [
          '(a + b)² = a² + b² deb yozish',
          'Viet teoremasida ishorani yo‘qotish: x₁ + x₂ = −p',
          '√(x²) = x deb yozish (to‘g‘risi |x|)',
          'Tengsizlikni manfiy songa bo‘lganda ishorani almashtirmaslik',
        ],
        exampleIdeas: [
          '(3 + 4)² = 49 ≠ 25',
          'x² − 7x + 10: yig‘indi 7, −7 emas',
          '−2x > 6 → x < −3',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa va keyingi mashqlar',
        goal: 'Asosiy usullarni jamlash va mashq yo‘nalishlarini aytish',
        keyPoints: [
          "Testning o'rta qismidagi algebra savollari qisqa ko'paytirish formulalari, Viet teoremasi va parabola eskizi bilan bir-ikki daqiqada yechiladi.",
          "Progressiyalarda n-had va yig'indi formulalari hamda indekslar yig'indisi teng bo'lgan hadlar xossasi uzun hisobning o'rnini bosadi.",
          "Geometriya masalasida doim chizma chizing: to'g'ri burchakli uchburchakda Pifagor teoremasi, yuz formulasi va h = ab/c ko'p savolni yopadi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Testning o'rta qismi (taxminan 11–22-savollar) asosan 7–9-sinf algebra va geometriyasidan tuziladi. Har bir savol $3{,}1$ ball, o'rtacha vaqt — 2 daqiqa. Bu qismda eng ko'p uchraydigan topshiriqlar:
\begin{enumerate}
\item qisqa ko'paytirish formulalari: hisoblash va soddalashtirish;
\item kvadrat tenglama va Viet teoremasi;
\item kvadrat tengsizliklar;
\item arifmetik va geometrik progressiyalar;
\item planimetriya: to'g'ri burchakli uchburchak, o'xshashlik, yuzlar.
\end{enumerate}
\begin{remark}
Bu savollarni "to'g'ridan-to'g'ri" uzun hisob bilan yechish mumkin, lekin vaqt yetmaydi. Har bir tur uchun bitta qisqa yo'l bor — darsda aynan shularni o'rganamiz.
\end{remark}`,
      steps: [
        {
          say: r`Salom! Bugun testning o'rta qismi — 7–9-sinf algebra va geometriyasini tayyorlaymiz. Taxminan o'n birinchidan yigirma ikkinchi savolgacha shu materialdan. Bu o'n ikkita savol, ya'ni o'ttiz yetti balldan ko'proq!`,
          board: [
            { type: 'write', text: 'Algebra va geometriya bloki', color: BLUE },
            { type: 'write', text: 'Taxminan 11–22-savollar: 7–9-sinf' },
            { type: 'write', text: r`$12 \cdot 3{,}1 = 37{,}2$ ball`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Beshta asosiy tur bor: formulalar, kvadrat tenglama, tengsizlik, progressiya va to'g'ri burchakli uchburchak. Har biriga o'rtacha ikki daqiqa. Qarang, har bir tur uchun bitta "qisqa yo'l" bor — uzun hisob bilan vaqt yetmaydi.`,
          board: [
            { type: 'write', text: '1) formulalar  2) kvadrat tenglama', color: BLUE },
            { type: 'write', text: '3) tengsizlik  4) progressiya', color: BLUE },
            { type: 'write', text: '5) to‘g‘ri burchakli uchburchak', color: BLUE },
            { type: 'write', text: 'Har biriga ≈ 2 daqiqa', color: GREEN },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 2. formulas (method) */
    {
      materialLatex: r`\begin{property}[qisqa ko'paytirish formulalari]
\[ (a \pm b)^2 = a^2 \pm 2ab + b^2, \qquad a^2 - b^2 = (a - b)(a + b), \]
\[ a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2). \]
\end{property}
\begin{example}
$\frac{101^2 - 99^2}{20}$ ni hisoblang.
\end{example}
\begin{solution}
$101^2 - 99^2 = (101 - 99)(101 + 99) = 2 \cdot 200 = 400$, $\ 400 : 20 = 20$.
\end{solution}
\begin{example}
$\frac{x^2 - 4}{x^2 - 4x + 4}$ ifodaning $x = 12$ dagi qiymatini toping.
\end{example}
\begin{solution}
Avval soddalashtiramiz: $\frac{(x - 2)(x + 2)}{(x - 2)^2} = \frac{x + 2}{x - 2}$ ($x \ne 2$). $x = 12$ da $\frac{14}{10} = 1{,}4$.
\end{solution}
\begin{remark}
Foydali natija: $(a + b)^2 - (a - b)^2 = 4ab$ va $a^2 + b^2 = (a + b)^2 - 2ab$.
\end{remark}`,
      steps: [
        {
          say: r`Birinchi tur — qisqa ko'paytirish formulalari. Ularni nafaqat ochish, balki teskari tomonga — ko'paytuvchilarga ajratish uchun ham ishlatamiz. Ayniqsa kvadratlar ayirmasi: test tuzuvchilar uni juda yaxshi ko'rishadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qisqa ko'paytirish formulalari", color: BLUE },
            { type: 'formula', latex: r`(a \pm b)^2 = a^2 \pm 2ab + b^2` },
            { type: 'formula', latex: r`a^2 - b^2 = (a - b)(a + b)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: bir yuz birning kvadratidan to'qson to'qqizning kvadratini ayirib, yigirmaga bo'lamiz. Kvadratlarni hisoblash shart emas! Ayirma ikki, yig'indi ikki yuz — ko'paytma to'rt yuz. Yigirmaga bo'lsak, yigirma.`,
          board: [
            { type: 'write', text: r`$\frac{101^2 - 99^2}{20} = \frac{(101 - 99)(101 + 99)}{20}$` },
            { type: 'write', text: r`$= \frac{2 \cdot 200}{20} = 20$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Kasrli ifodada qoida: avval soddalashtiring, son esa eng oxirida qo'yiladi. Surat — kvadratlar ayirmasi, maxraj — to'liq kvadrat. Iks minus ikki qisqaradi, qoladi iks plyus ikki taqsim iks minus ikki. O'n ikkini qo'ysak, o'n to'rt taqsim o'n.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{x^2 - 4}{x^2 - 4x + 4}$, $\ x = 12$`, color: BLUE },
            { type: 'write', text: r`$= \frac{(x - 2)(x + 2)}{(x - 2)^2} = \frac{x + 2}{x - 2}$` },
            { type: 'write', text: r`$x = 12$: $\ \frac{14}{10} = 1{,}4$`, color: GREEN },
          ],
        },
        {
          say: r`Endi formulani "teskari" ishlatib ko'ring. Sonlar yig'indisi yetti, ko'paytmasi o'n. Ularning kvadratlari yig'indisi nechaga teng? Sonlarning o'zini topish shart emas.`,
          board: [
            { type: 'write', text: r`$a^2 + b^2 = (a + b)^2 - 2ab$`, color: RED },
            { type: 'write', text: r`$a + b = 7$, $\ ab = 10$: $\ a^2 + b^2 = \ ?$` },
          ],
          check: {
            question: r`$a + b = 7$, $ab = 10$ bo'lsa, $a^2 + b^2$ nimaga teng?`,
            choices: ['$49$', '$39$', '$29$', '$59$'],
            answerIndex: 2,
            explanation: r`$a^2 + b^2 = (a + b)^2 - 2ab = 49 - 20 = 29$.`,
          },
        },
      ],
    },
    /* 3. quadratic (example) */
    {
      materialLatex: r`\begin{theorem}[Viet teoremasi]
$x^2 + px + q = 0$ tenglama $x_1$, $x_2$ ildizlarga ega bo'lsa, $x_1 + x_2 = -p$, $\ x_1 x_2 = q$. Umumiy $ax^2 + bx + c = 0$ uchun: $x_1 + x_2 = -\frac{b}{a}$, $x_1 x_2 = \frac{c}{a}$.
\end{theorem}
\begin{example}
$x^2 - 7x + 10 = 0$ ning ildizlari $x_1$, $x_2$. $x_1^2 + x_2^2$ ni toping.
\end{example}
\begin{solution}
$x_1 + x_2 = 7$, $x_1 x_2 = 10$. $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 49 - 20 = 29$. (Tekshiruv: ildizlar $2$ va $5$, $4 + 25 = 29$.)
\end{solution}
\begin{example}
$x^2 + px + 12 = 0$ tenglamaning bir ildizi $3$ ga teng. Ikkinchi ildiz va $p$ ni toping.
\end{example}
\begin{solution}
$3 \cdot x_2 = 12$, $x_2 = 4$. $3 + 4 = -p$, $p = -7$.
\end{solution}`,
      steps: [
        {
          say: r`Ikkinchi tur — kvadrat tenglama. Testda ko'pincha ildizlarning o'zi emas, ulardan tuzilgan ifoda so'raladi. Bu yerda Viet teoremasi vaqtni tejaydi: keltirilgan tenglamada ildizlar yig'indisi minus p, ko'paytmasi q.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 + px + q = 0$`, color: BLUE },
            { type: 'formula', latex: r`x_1 + x_2 = -p, \qquad x_1 x_2 = q` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: iks kvadrat minus yetti iks plyus o'n. Yig'indi yetti — ishoraga e'tibor bering, minus p — va ko'paytma o'n. Kvadratlar yig'indisi: yig'indining kvadrati minus ikki ko'paytma, ya'ni yigirma to'qqiz. Ildizlar ikki va besh bo'lgani uchun tekshirish ham oson.`,
          board: [
            { type: 'write', text: r`$x^2 - 7x + 10 = 0$: $\ x_1 + x_2 = 7$, $\ x_1 x_2 = 10$` },
            { type: 'write', text: r`$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$` },
            { type: 'write', text: r`$= 49 - 20 = 29$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $2^2 + 5^2 = 29$ ✓` },
          ],
        },
        {
          say: r`Imtihondagi variant: bir ildiz uchga teng, p ni toping. Tenglamani yechish shart emas! Ko'paytma o'n ikki, demak ikkinchi ildiz to'rt. Yig'indi yetti, u minus p ga teng, demak p minus yetti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 + px + 12 = 0$, $\ x_1 = 3$`, color: BLUE },
            { type: 'write', text: r`$3 \cdot x_2 = 12 \Rightarrow x_2 = 4$` },
            { type: 'write', text: r`$3 + 4 = -p \Rightarrow p = -7$`, color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz. Bu tenglamaning ildizlari butun emas — ularni topish uzoq va noqulay. Lekin Viet teoremasi bilan javob yarim daqiqada chiqadi.`,
          board: [
            { type: 'write', text: r`$x^2 - 5x + 3 = 0$: $\ x_1^2 + x_2^2 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$x^2 - 5x + 3 = 0$ tenglamaning ildizlari uchun $x_1^2 + x_2^2$ nimaga teng?`,
            choices: ['$19$', '$31$', '$25$', '$22$'],
            answerIndex: 0,
            explanation: r`$x_1 + x_2 = 5$, $x_1 x_2 = 3$: $\ 25 - 2 \cdot 3 = 19$. $31$ — ikki ko'paytmani ayirish o'rniga qo'shgandagi xato.`,
          },
        },
      ],
    },
    /* 4. inequality (example) */
    {
      materialLatex: r`\begin{rule}
$ax^2 + bx + c \le 0$ (yoki $\ge$, $<$, $>$) tengsizlikni yechish uchun:
\begin{enumerate}
\item $ax^2 + bx + c = 0$ ning ildizlarini topamiz;
\item parabolaning eskizini chizamiz: $a > 0$ da shoxlari yuqoriga;
\item parabola $Ox$ o'qidan pastda ($< 0$) yoki yuqorida ($> 0$) bo'lgan oraliqlarni yozamiz.
\end{enumerate}
\end{rule}
\begin{example}
$x^2 - x - 6 \le 0$ tengsizlikning butun yechimlari nechta?
\end{example}
\begin{solution}
$x^2 - x - 6 = (x - 3)(x + 2)$, ildizlar $-2$ va $3$. Shoxlar yuqoriga, demak parabola ildizlar orasida o'qdan pastda: $x \in [-2; 3]$. Butun yechimlar: $-2, -1, 0, 1, 2, 3$ — jami $6$ ta.
\end{solution}
\begin{example}
$x^2 - 4 > 0$: ildizlar $\pm 2$, parabola ildizlardan tashqarida yuqorida: $x < -2$ yoki $x > 2$.
\end{example}`,
      steps: [
        {
          say: r`Uchinchi tur — kvadrat tengsizlik. Eng ishonchli usul — parabola eskizi. Iks kvadrat minus iks minus olti: ildizlari minus ikki va uch. Bosh koeffitsiyent musbat, demak shoxlar yuqoriga qaragan. Grafikka qarang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - x - 6 \le 0$`, color: BLUE },
            { type: 'write', text: r`$(x - 3)(x + 2) = 0$: $\ x = -2$, $x = 3$` },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - x - 6', color: BLUE },
            { type: 'point', at: [-2, 0], label: '-2' },
            { type: 'point', at: [3, 0], label: '3' },
          ],
        },
        {
          say: r`Bizga "kichik yoki teng nol" kerak — parabola o'qdan pastda yoki o'qda bo'lgan joy. Bu ildizlar orasidagi kesma, chegaralari ham kiradi. Butun sonlarni sanaymiz: minus ikkidan uchgacha — oltita. Ko'pchilik beshta deb javob beradi, chunki chegarani unutadi.`,
          board: [
            { type: 'write', text: r`$x \in [-2; 3]$`, color: GREEN },
            { type: 'write', text: r`Butunlar: $-2, -1, 0, 1, 2, 3$ — 6 ta`, color: GREEN },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi "katta" belgisi bilan. Iks kvadrat minus to'rt noldan katta. Ildizlar minus ikki va ikki. Parabola qayerda o'qdan yuqorida? Siz qanday o'ylaysiz?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - 4 > 0$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4', color: BLUE },
            { type: 'point', at: [-2, 0], label: '-2' },
            { type: 'point', at: [2, 0], label: '2' },
          ],
          check: {
            question: r`$x^2 - 4 > 0$ tengsizlikning yechimi qaysi?`,
            choices: [r`$-2 < x < 2$`, r`$x > 2$`, r`$x < -2$ yoki $x > 2$`, r`$x > \pm 2$`],
            answerIndex: 2,
            explanation: r`Shoxlari yuqoriga qaragan parabola ildizlardan tashqarida o'qdan yuqorida: $x < -2$ yoki $x > 2$. Faqat $x > 2$ — "ildiz chiqarib" yechgandagi tipik xato.`,
          },
        },
      ],
    },
    /* 5. progressions (example) */
    {
      materialLatex: r`\begin{property}
Arifmetik progressiya: $a_n = a_1 + (n - 1)d$, $\ S_n = \frac{(a_1 + a_n) n}{2}$.
Geometrik progressiya: $b_n = b_1 q^{n - 1}$, $\ S_n = \frac{b_1(q^n - 1)}{q - 1}$ ($q \ne 1$).
\end{property}
\begin{property}[teng uzoqlikdagi hadlar]
Arifmetik progressiyada $k + m = p + s$ bo'lsa, $a_k + a_m = a_p + a_s$. Xususan, $a_1 + a_n = a_2 + a_{n-1} = \ldots$
\end{property}
\begin{example}
$a_1 = 3$, $d = 4$. $a_{10}$ va $S_{10}$ ni toping.
\end{example}
\begin{solution}
$a_{10} = 3 + 9 \cdot 4 = 39$, $S_{10} = \frac{(3 + 39) \cdot 10}{2} = 210$.
\end{solution}
\begin{example}
$b_1 = 2$, $q = 3$. $b_5$ va $S_5$ ni toping.
\end{example}
\begin{solution}
$b_5 = 2 \cdot 3^4 = 162$, $S_5 = \frac{2(3^5 - 1)}{3 - 1} = 243 - 1 = 242$.
\end{solution}
\begin{example}
Arifmetik progressiyada $a_3 + a_8 = 20$. $S_{10}$ ni toping.
\end{example}
\begin{solution}
$3 + 8 = 1 + 10$, demak $a_1 + a_{10} = a_3 + a_8 = 20$. $S_{10} = \frac{20 \cdot 10}{2} = 100$.
\end{solution}`,
      steps: [
        {
          say: r`To'rtinchi tur — progressiyalar. To'rtta formulani bilish shart: arifmetikda n-had va yig'indi, geometrikda ham shunday. E'tibor bering: n-hadda ko'paytuvchi n minus bir, n emas.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`a_n = a_1 + (n - 1)d, \quad S_n = \frac{(a_1 + a_n)n}{2}` },
            {
              type: 'formula',
              latex: r`b_n = b_1 q^{n-1}, \quad S_n = \frac{b_1(q^n - 1)}{q - 1}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Oddiy misollar. Birinchi had uch, ayirma to'rt: o'ninchi had — uch qo'shuv to'qqiz karra to'rt, o'ttiz to'qqiz. Yig'indi — birinchi va oxirgi hadlar yig'indisining yarmi karra o'n, ikki yuz o'n. Geometrikda: ikki karra uchning to'rtinchi darajasi — bir yuz oltmish ikki.`,
          board: [
            { type: 'write', text: r`$a_1 = 3$, $d = 4$: $\ a_{10} = 3 + 9 \cdot 4 = 39$` },
            { type: 'write', text: r`$S_{10} = \frac{(3 + 39) \cdot 10}{2} = 210$`, color: GREEN },
            { type: 'write', text: r`$b_1 = 2$, $q = 3$: $\ b_5 = 2 \cdot 3^4 = 162$` },
            { type: 'write', text: r`$S_5 = \frac{2(3^5 - 1)}{2} = 242$`, color: GREEN },
          ],
        },
        {
          say: r`Endi imtihonning eng sevimli hiylasi. Uchinchi va sakkizinchi hadlar yig'indisi yigirma, o'nta had yig'indisini toping. Na birinchi had, na ayirma ma'lum! Lekin indekslar yig'indisi: uch qo'shuv sakkiz — o'n bir, bir qo'shuv o'n ham o'n bir. Demak birinchi va o'ninchi hadlar yig'indisi ham yigirma.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a_3 + a_8 = 20$, $\ S_{10} = \ ?$`, color: BLUE },
            {
              type: 'write',
              text: r`$3 + 8 = 1 + 10 \Rightarrow a_1 + a_{10} = a_3 + a_8$`,
              color: RED,
            },
            { type: 'write', text: r`$S_{10} = \frac{20 \cdot 10}{2} = 100$`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Shu usulni o'zingiz qo'llang. To'rtinchi va to'qqizinchi hadlar yig'indisi o'n sakkiz. O'n ikkita had yig'indisi nechaga teng? Indekslarni qo'shib ko'ring.`,
          board: [{ type: 'write', text: r`$a_4 + a_9 = 18$, $\ S_{12} = \ ?$`, color: RED }],
          check: {
            question: r`Arifmetik progressiyada $a_4 + a_9 = 18$. $S_{12}$ nimaga teng?`,
            choices: ['$216$', '$108$', '$117$', "aniqlab bo'lmaydi"],
            answerIndex: 1,
            explanation: r`$4 + 9 = 1 + 12 = 13$, demak $a_1 + a_{12} = 18$ va $S_{12} = \frac{18 \cdot 12}{2} = 108$.`,
          },
        },
      ],
    },
    /* 6. geometry (example) */
    {
      materialLatex: r`\begin{property}[to'g'ri burchakli uchburchak]
$a$, $b$ — katetlar, $c$ — gipotenuza bo'lsa:
\[ c^2 = a^2 + b^2, \qquad S = \frac{ab}{2}, \qquad h_c = \frac{ab}{c}, \qquad r = \frac{a + b - c}{2}, \qquad R = \frac{c}{2}. \]
\end{property}
\begin{example}
Katetlari $6$ va $8$ bo'lgan to'g'ri burchakli uchburchakda gipotenuza, yuz, gipotenuzaga tushirilgan balandlik, ichki va tashqi chizilgan aylanalar radiuslarini toping.
\end{example}
\begin{solution}
$c = \sqrt{36 + 64} = 10$; $S = \frac{6 \cdot 8}{2} = 24$; $h_c = \frac{2S}{c} = \frac{48}{10} = 4{,}8$; $r = \frac{6 + 8 - 10}{2} = 2$; $R = \frac{10}{2} = 5$.
\end{solution}
\begin{remark}
O'xshash shakllarda o'xshashlik koeffitsiyenti $k$ bo'lsa, uzunliklar nisbati $k$, yuzlar nisbati $k^2$ ga teng.
\end{remark}`,
      steps: [
        {
          say: r`Beshinchi tur — geometriya, va eng ko'p uchraydigani to'g'ri burchakli uchburchak. Katetlar olti va sakkiz. Chizmaga qarang: Pifagor bo'yicha gipotenuza o'n. Bu "Misr uchburchagi" — uch, to'rt, besh ning ikki barobari, uni yoddan biling.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [-4, 3],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'angle', vertex: [-4, -3], a: [4, -3], b: [-4, 3] },
            { type: 'write', text: r`$AC = 6$, $\ BC = 8$`, color: BLUE },
            { type: 'write', text: r`$AB = \sqrt{36 + 64} = 10$` },
          ],
        },
        {
          say: r`Yuz — katetlar ko'paytmasining yarmi, yigirma to'rt. Gipotenuzaga tushirilgan balandlikni yuzdan topamiz: ikkilangan yuz taqsim gipotenuza, ya'ni to'rt butun o'ndan sakkiz. Bu formulani eslab qoling: balandlik katetlar ko'paytmasi taqsim gipotenuza.`,
          board: [
            { type: 'line', from: [-4, -3], to: [-1.12, 0.84], color: RED },
            { type: 'write', text: r`$S = \frac{6 \cdot 8}{2} = 24$` },
            { type: 'write', text: r`$h_c = \frac{ab}{c} = \frac{48}{10} = 4{,}8$`, color: GREEN },
          ],
        },
        {
          say: r`Radiuslar ham bir qatorda: ichki chizilgan aylana radiusi — katetlar yig'indisidan gipotenuzani ayirib, ikkiga bo'lamiz, ikki chiqadi. Tashqi chizilgan aylananing markazi gipotenuza o'rtasida, radiusi besh.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`r = \frac{a + b - c}{2}, \qquad R = \frac{c}{2}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$r = \frac{6 + 8 - 10}{2} = 2$, $\ R = 5$`, color: GREEN },
          ],
          check: {
            question: r`Katetlari $5$ va $12$ bo'lgan to'g'ri burchakli uchburchakning gipotenuzaga tushirilgan balandligi nechaga teng?`,
            choices: [r`$\frac{60}{13}$`, '$30$', r`$\frac{13}{2}$`, '$4$'],
            answerIndex: 0,
            explanation: r`$c = \sqrt{25 + 144} = 13$, $h = \frac{ab}{c} = \frac{60}{13}$. $30$ — bu yuz, $\frac{13}{2}$ — tashqi chizilgan aylana radiusi.`,
          },
        },
        {
          say: r`Va o'xshashlik haqida bitta qoida. Shakllar o'xshash, koeffitsiyent k bo'lsa, tomonlar k marta, yuzlar esa k kvadrat marta farq qiladi. Masalan, tomonlari uch marta katta uchburchakning yuzi qancha katta?`,
          board: [{ type: 'write', text: r`O'xshashlik: tomonlar $k$, yuzlar $k^2$`, color: BLUE }],
          check: {
            question:
              "Ikki o'xshash uchburchakning mos tomonlari nisbati 3 ga teng. Yuzlari nisbati nechaga teng?",
            choices: ['$3$', '$6$', '$9$', '$27$'],
            answerIndex: 2,
            explanation: r`Yuzlar nisbati o'xshashlik koeffitsiyentining kvadratiga teng: $3^2 = 9$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$(a + b)^2 = a^2 + b^2$ deb yozish. Masalan, $(3 + 4)^2 = 49$, lekin $3^2 + 4^2 = 25$. O'rta had $2ab$ ni unutmang.
\end{remark}
\begin{remark}[2-xato]
Viet teoremasida ishorani yo'qotish: $x^2 - 7x + 10 = 0$ da $x_1 + x_2 = 7$ ($-7$ emas).
\end{remark}
\begin{remark}[3-xato]
$\sqrt{x^2} = x$ deb yozish. To'g'risi: $\sqrt{x^2} = |x|$; masalan, $\sqrt{(-5)^2} = 5$.
\end{remark}
\begin{remark}[4-xato]
Tengsizlikni manfiy songa bo'lganda belgini almashtirmaslik: $-2x > 6 \Rightarrow x < -3$.
\end{remark}`,
      steps: [
        {
          say: r`Endi bu blokdagi tuzoqlar. Birinchisi: yig'indining kvadratini kvadratlar yig'indisi deb yozish. Uch qo'shuv to'rtning kvadrati qirq to'qqiz, kvadratlar yig'indisi esa yigirma besh. O'rtadagi ikki ab hadini unutmang!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(a + b)^2 = a^2 + b^2$ ✗`, color: RED },
            { type: 'write', text: r`$(3 + 4)^2 = 49 \ne 25 = 3^2 + 4^2$` },
            { type: 'write', text: r`$(a + b)^2 = a^2 + 2ab + b^2$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi va uchinchi tuzoq: Viet teoremasida ishora — yig'indi minus p ga teng. Ildizdan chiqarishda esa modul: minus beshning kvadratidan ildiz besh, minus besh emas. Test variantlarida ikkala javob ham albatta turadi.`,
          board: [
            { type: 'write', text: r`$x^2 - 7x + 10$: $\ x_1 + x_2 = 7$, $-7$ emas`, color: RED },
            { type: 'write', text: r`$\sqrt{x^2} = |x|$: $\ \sqrt{(-5)^2} = 5$`, color: GREEN },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`To'rtinchi tuzoq — tengsizlikni manfiy songa bo'lish. Minus ikki iks oltidan katta. Ikkala tomonni minus ikkiga bo'lamiz. Belgi nima bo'ladi? Javobni tanlang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-2x > 6 \quad | : (-2)$`, color: BLUE },
          ],
          check: {
            question: r`$-2x > 6$ tengsizlikning yechimi qaysi?`,
            choices: [r`$x > -3$`, r`$x < -3$`, r`$x > 3$`, r`$x < 3$`],
            answerIndex: 1,
            explanation: r`Manfiy songa bo'lganda tengsizlik belgisi teskarisiga o'zgaradi: $x < -3$. Tekshiruv: $x = -4$ da $8 > 6$ ✓.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Qisqa ko'paytirish formulalarini ikki tomonga ishlating: $a^2 - b^2 = (a - b)(a + b)$, $a^2 + b^2 = (a + b)^2 - 2ab$.
\item Kvadrat tenglamada ildizlardan tuzilgan ifoda so'ralsa — Viet teoremasi: $x_1 + x_2 = -p$, $x_1 x_2 = q$.
\item Kvadrat tengsizlik: ildizlar + parabola eskizi; chegaralarni unutmang.
\item Progressiya: $a_k + a_m = a_p + a_s$, agar $k + m = p + s$.
\item To'g'ri burchakli uchburchak: $c^2 = a^2 + b^2$, $S = \frac{ab}{2}$, $h = \frac{ab}{c}$, $r = \frac{a + b - c}{2}$, $R = \frac{c}{2}$.
\end{itemize}
\begin{exercise}
Keyingi mashqlar: parametrli kvadrat tenglamalar; kasr-ratsional tengsizliklar (oraliqlar usuli); geometrik progressiyaning yig'indisi; o'xshashlik va kosinuslar teoremasi masalalari.
\end{exercise}`,
      steps: [
        {
          say: r`Xulosa. Bu blokda har bir tur uchun qisqa yo'l bor: formulalar ikki tomonga ishlaydi, kvadrat tenglamada Viet teoremasi, tengsizlikda parabola eskizi. Progressiyada esa indekslar yig'indisi teng bo'lgan hadlar xossasi uzun hisobni yo'q qiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$a^2 + b^2 = (a + b)^2 - 2ab$` },
            { type: 'write', text: r`Viet: $x_1 + x_2 = -p$, $\ x_1 x_2 = q$` },
            { type: 'write', text: r`$k + m = p + s \Rightarrow a_k + a_m = a_p + a_s$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Geometriyada doim chizma chizing va to'g'ri burchakli uchburchak formulalarini yoddan biling. Keyingi mashqlar: parametrli kvadrat tenglamalar, oraliqlar usuli va kosinuslar teoremasi. Keyingi darsda esa testning eng qiyin qismi — 10–11-sinf matematikasiga o'tamiz.`,
          board: [
            {
              type: 'write',
              text: r`$h = \frac{ab}{c}$, $\ r = \frac{a + b - c}{2}$, $\ R = \frac{c}{2}$`,
            },
            { type: 'write', text: 'Mashq: parametr, oraliqlar usuli, kosinuslar' },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Keyin: 10–11-sinf bloki' },
          ],
        },
      ],
    },
  ],
};
