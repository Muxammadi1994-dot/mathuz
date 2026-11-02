import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 8-sinf. Algebraik kasrlar (qisqartirish, amallar) va arifmetik kvadrat ildiz (xossalar, soddalashtirish) — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s1',
  locale: 'uz',
  grade: 8,
  plan: {
    title: 'Algebraik kasrlar va kvadrat ildizlar',
    objectives: [
      "Algebraik kasrning aniqlanish sohasini topa oladi va kasrni ko'paytuvchilarga ajratib qisqartira oladi",
      "Algebraik kasrlarni qo'shish, ayirish, ko'paytirish va bo'lishni bajara oladi",
      r`Arifmetik kvadrat ildiz ta'rifini va xossalarini, jumladan $\sqrt{a^2} = |a|$ ni qo'llay oladi`,
      "Ko'paytuvchini ildiz ostidan chiqara oladi va o'xshash ildizlarni qo'sha oladi",
      'Maxrajni irratsionallikdan qutqara oladi',
    ],
    prerequisites: [
      'Oddiy kasrlar va ularning asosiy xossasi',
      "Qisqa ko'paytirish formulalari: $a^2 - b^2 = (a - b)(a + b)$",
      "Ko'phadni ko'paytuvchilarga ajratish",
      'Sonning moduli',
    ],
    durationMin: 34,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: oddiy kasrlar va kvadratlar ayirmasi',
        goal: 'Kasrning asosiy xossasi va a² − b² formulasini yangilash',
        keyPoints: ["Surat va maxrajni bir xil songa bo'lish mumkin", 'a² − b² = (a − b)(a + b)'],
        exampleIdeas: ['18/24 = 3/4', 'x² − 9 = (x − 3)(x + 3)'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak? Katta ifoda — bitta son',
        goal: "Uzun ifoda soddalashtirilganda oddiy songa aylanishini ko'rsatish",
        keyPoints: ['(3/(x−3) + 3/(x+3)) · (x²−9)/x = 6', 'x ga bog‘liq emas!'],
        exampleIdeas: ['x = 1: −3/2 + 3/4 = −3/4; −8 · (−3/4) = 6'],
      },
      {
        id: 'fractions',
        kind: 'define',
        title: 'Algebraik kasr va uni qisqartirish',
        goal: 'Ta’rif, aniqlanish sohasi, asosiy xossa, qisqartirish',
        keyPoints: [
          "Surati va maxraji ko'phad bo'lgan kasr",
          "Maxraj nolga teng bo'lmasligi kerak",
          "Qisqartirish: avval ko'paytuvchilarga ajratamiz",
        ],
        exampleIdeas: ['(x+1)/(x−3): x ≠ 3', '(x² − 9)/(x + 3) = x − 3'],
      },
      {
        id: 'operations',
        kind: 'method',
        title: 'Algebraik kasrlar ustida amallar',
        goal: "Qo'shish/ayirish umumiy maxraj orqali, ko'paytirish va bo'lish",
        keyPoints: [
          'Umumiy maxrajga keltiramiz',
          'Ayirishda ikkinchi suratni qavsga olamiz',
          "Bo'lish — teskarisiga ko'paytirish",
        ],
        exampleIdeas: ['1/(x−2) − 1/(x+2) = 4/(x²−4)', '(a²−4)/(3a) : (a+2)/(6a²) = 2a(a−2)'],
      },
      {
        id: 'roots',
        kind: 'define',
        title: 'Arifmetik kvadrat ildiz va uning xossalari',
        goal: "Ta'rif, xossalar va √(a²) = |a|",
        keyPoints: [
          '√a — kvadrati a ga teng nomanfiy son',
          '√(ab) = √a·√b, √(a/b) = √a/√b',
          '√(a²) = |a|',
        ],
        exampleIdeas: ['√49 = 7', '√((−7)²) = 7'],
      },
      {
        id: 'roots-method',
        kind: 'method',
        title: 'Ildizlarni soddalashtirish',
        goal: "Ko'paytuvchini chiqarish, o'xshash ildizlarni qo'shish, maxrajni qutqarish",
        keyPoints: [
          'Ildiz ostidan eng katta to‘la kvadratni ajratamiz',
          "O'xshash ildizlar koeffitsiyentlari qo'shiladi",
          '(√a + √b)(√a − √b) = a − b',
        ],
        exampleIdeas: ['√72 = 6√2', '√12 + √27 = 5√3', '1/(√3 + √2) = √3 − √2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan olimpiada darajasigacha',
        goal: 'Zinapoya: qisqartirish → ayirish → katta ifoda → modul → teleskopik yig‘indi',
        keyPoints: [
          'Kasrni qisqartirish va aniqlanish sohasi',
          'Motivatsiyadagi ifodani isbotlash',
          '√((3 − √10)²)',
          "Maxrajlarni qutqarib yig'indini hisoblash",
        ],
        exampleIdeas: [
          '(x² − 9)/(x² + 3x) = (x − 3)/x',
          '= 6',
          '√10 − 3',
          '1/(√2+1) + 1/(√3+√2) + 1/(2+√3) = 1',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          "Yig'indidagi hadni qisqartirish",
          'Ayirishda ishorani o‘zgartirmaslik',
          '√(a + b) = √a + √b deb yozish',
          '√(a²) = a deb modulni unutish',
        ],
        exampleIdeas: ['(x + 3)/x ≠ 3', '√(9 + 16) ≠ 7'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash va keyingi mavzularga bog‘lash',
        keyPoints: [
          "Algebraik kasr maxraji nolga teng bo'lmagan qiymatlarda aniqlangan; uni qisqartirish uchun surat va maxraj ko'paytuvchilarga ajratiladi.",
          "Kasrlarni qo'shish va ayirish umumiy maxrajga keltirib, ko'paytirish va bo'lish esa oddiy kasrlardagi kabi bajariladi.",
          r`Arifmetik kvadrat ildiz nomanfiy son, $\sqrt{a^2} = |a|$; ildizlarni soddalashtirish kvadrat tenglamalar va Pifagor teoremasida doim kerak bo'ladi.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{property}[kasrning asosiy xossasi]
Kasrning surati va maxrajini bir xil, nolga teng bo'lmagan songa ko'paytirish yoki bo'lish mumkin:
\[ \frac{a}{b} = \frac{a \cdot k}{b \cdot k}, \qquad k \ne 0. \]
\end{property}
Masalan, $\frac{18}{24} = \frac{3 \cdot 6}{4 \cdot 6} = \frac{3}{4}$: qisqartirish — umumiy \emph{ko'paytuvchiga} bo'lish.
\begin{property}[kvadratlar ayirmasi]
\[ a^2 - b^2 = (a - b)(a + b). \]
\end{property}
Masalan, $x^2 - 9 = (x - 3)(x + 3)$.`,
      steps: [
        {
          say: r`Salom! Bugun ikki muhim mavzu: algebraik kasrlar va kvadrat ildizlar. Avval oddiy kasrni eslaymiz. 18 yigirma to'rtdan qisqartirish uchun surat va maxrajni ularning umumiy ko'paytuvchisi 6 ga bo'lamiz.`,
          board: [
            { type: 'write', text: 'Kasrning asosiy xossasi', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{18}{24} = \frac{3 \cdot 6}{4 \cdot 6} = \frac{3}{4}`,
            },
          ],
        },
        {
          say: r`Diqqat qiling: biz ko'paytuvchiga bo'ldik. Bugun bu juda muhim bo'ladi. Ikkinchi eslatma — kvadratlar ayirmasi formulasi: a kvadrat minus b kvadrat teng a minus b ko'paytirish a plus b.`,
          board: [
            { type: 'formula', latex: r`a^2 - b^2 = (a - b)(a + b)` },
            { type: 'box', color: RED },
            { type: 'write', text: '$x^2 - 9 = (x - 3)(x + 3)$' },
          ],
          check: {
            question: r`$x^2 - 25$ ni ko'paytuvchilarga ajrating.`,
            choices: ['$(x - 5)(x + 5)$', '$(x - 5)^2$', '$(x - 25)(x + 1)$'],
            answerIndex: 0,
            explanation: r`$25 = 5^2$, demak $x^2 - 5^2 = (x - 5)(x + 5)$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Quyidagi ifodaga qarang:
\[ \left(\frac{3}{x - 3} + \frac{3}{x + 3}\right) \cdot \frac{x^2 - 9}{x}. \]
$x = 1$ da: $\left(-\frac{3}{2} + \frac{3}{4}\right) \cdot \frac{-8}{1} = -\frac{3}{4} \cdot (-8) = 6$.
$x = 5$ da: $\left(\frac{3}{2} + \frac{3}{8}\right) \cdot \frac{16}{5} = \frac{15}{8} \cdot \frac{16}{5} = 6$.
Ikki marta $6$ chiqdi. Tasodifmi? Algebraik kasrlar ustida amallarni o'rgangach, bu ifoda \emph{har doim} $6$ ga teng ekanini isbotlaymiz.`,
      steps: [
        {
          say: r`Endi qiziq jumboq. Doskadagi ifoda juda uzun ko'rinadi. Keling, x o'rniga 1 ni qo'yaylik. Qavs ichida minus uch ikkidan qo'shuv uch to'rtdan — minus uch to'rtdan. Uni minus 8 ga ko'paytirsak — 6!`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\left(\frac{3}{x - 3} + \frac{3}{x + 3}\right) \cdot \frac{x^2 - 9}{x}`,
            },
            { type: 'write', text: r`$x = 1$: $-\frac{3}{4} \cdot (-8) = 6$`, color: BLUE },
          ],
        },
        {
          say: r`Endi x teng 5 ni qo'yamiz: qavs ichida o'n besh sakkizdan, ko'paytiruvchi o'n olti beshdan. Natija — yana 6! Ifoda x ga umuman bog'liq emasga o'xshaydi. Nega shunday? Javobni bugungi dars beradi.`,
          board: [
            { type: 'write', text: r`$x = 5$: $\frac{15}{8} \cdot \frac{16}{5} = 6$`, color: BLUE },
            { type: 'write', text: 'Har doim $6$? Nega?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. fractions */
    {
      materialLatex: r`\begin{definition}
Surati va maxraji ko'phad bo'lgan kasr \textbf{algebraik kasr} deyiladi, masalan $\frac{x + 1}{x - 3}$.
\end{definition}
Maxrajni nolga aylantiradigan qiymatlar mumkin emas: $\frac{x + 1}{x - 3}$ uchun $x \ne 3$. Bu shart kasrning \textbf{aniqlanish sohasi}ni beradi.
\begin{rule}
Algebraik kasrni qisqartirish uchun:
\begin{enumerate}
\item surat va maxrajni ko'paytuvchilarga ajrating;
\item umumiy \textbf{ko'paytuvchiga} qisqartiring;
\item aniqlanish sohasini (taqiqlangan qiymatlarni) yozib qo'ying.
\end{enumerate}
\end{rule}
\begin{example}
$\frac{x^2 - 9}{x + 3} = \frac{(x - 3)(x + 3)}{x + 3} = x - 3$, \quad $x \ne -3$.
\end{example}`,
      steps: [
        {
          say: r`Surati va maxraji ko'phad bo'lgan kasr algebraik kasr deyiladi. Masalan, x plus 1 ning x minus 3 ga nisbati. Nolga bo'lish mumkin emas, shuning uchun x 3 ga teng bo'lolmaydi. Buni har doim yozib qo'yamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Algebraik kasr', color: BLUE },
            { type: 'formula', latex: r`\frac{x + 1}{x - 3}, \qquad x \ne 3` },
          ],
          check: {
            question: r`$\frac{2x}{x^2 - 4}$ kasr qaysi qiymatlarda aniqlanmagan?`,
            choices: ['$x = 2$ va $x = -2$', '$x = 0$', '$x = 4$', '$x = 2$ faqat'],
            answerIndex: 0,
            explanation: r`Maxraj $x^2 - 4 = (x - 2)(x + 2)$ nolga teng bo'ladi, agar $x = 2$ yoki $x = -2$.`,
          },
        },
        {
          say: r`Endi qisqartirish. Oddiy kasrdagi kabi, umumiy ko'paytuvchiga bo'lamiz. Lekin avval uni ko'rish kerak! Qarang: x kvadrat minus 9 — bu x minus 3 ko'paytirish x plus 3. Endi x plus 3 ni qisqartiramiz.`,
          board: [
            { type: 'formula', latex: r`\frac{x^2 - 9}{x + 3} = \frac{(x - 3)(x + 3)}{x + 3}` },
            { type: 'write', text: r`$= x - 3$, $x \ne -3$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Qoida: avval ko'paytuvchilarga ajrat, keyin qisqartir. Faqat ko'paytuvchini qisqartirish mumkin, qo'shiluvchini emas! Bu haqda xatolar bo'limida yana gaplashamiz.`,
          board: [
            { type: 'write', text: "1) Ko'paytuvchilarga ajrat", color: RED },
            { type: 'write', text: "2) Umumiy ko'paytuvchiga qisqartir", color: RED },
          ],
          check: {
            question: r`$\frac{x^2 - 25}{x + 5}$ ni qisqartiring.`,
            choices: ['$x - 5$', '$x + 5$', '$x - 20$', '$x^2 - 5$'],
            answerIndex: 0,
            explanation: r`$\frac{(x - 5)(x + 5)}{x + 5} = x - 5$ ($x \ne -5$).`,
          },
        },
      ],
    },
    /* 4. operations */
    {
      materialLatex: r`\begin{rule}
Maxrajlari har xil algebraik kasrlarni qo'shish yoki ayirish uchun ularni \textbf{umumiy maxrajga} keltiramiz:
\[ \frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}. \]
Ko'paytirish va bo'lish:
\[ \frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd}, \qquad \frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}. \]
\end{rule}
\begin{example}
$\frac{1}{x - 2} - \frac{1}{x + 2} = \frac{(x + 2) - (x - 2)}{(x - 2)(x + 2)} = \frac{4}{x^2 - 4}$.
\end{example}
\begin{example}
$\frac{a^2 - 4}{3a} : \frac{a + 2}{6a^2} = \frac{(a - 2)(a + 2)}{3a} \cdot \frac{6a^2}{a + 2} = 2a(a - 2)$.
\end{example}`,
      steps: [
        {
          say: r`Algebraik kasrlar ustida amallar oddiy kasrlardagi kabi. Qo'shish va ayirishda umumiy maxrajga keltiramiz. Misol: bir x minus 2 dan ayiruv bir x plus 2 dan. Umumiy maxraj — ikkala maxrajning ko'paytmasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qo'shish va ayirish", color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{1}{x - 2} - \frac{1}{x + 2} = \frac{(x + 2) - (x - 2)}{(x - 2)(x + 2)}`,
            },
          ],
        },
        {
          say: r`Qarang, ikkinchi suratni qavsga oldim — bu juda muhim. Qavsni ochsak: x plus 2 minus x plus 2, ya'ni 4. Maxraj esa x kvadrat minus 4. Javob: to'rt x kvadrat minus to'rtdan.`,
          board: [
            { type: 'formula', latex: r`= \frac{x + 2 - x + 2}{x^2 - 4} = \frac{4}{x^2 - 4}` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Ko'paytirishda suratni suratga, maxrajni maxrajga ko'paytiramiz. Bo'lishda esa ikkinchi kasrni ag'darib ko'paytiramiz. Har doim avval ko'paytuvchilarga ajratamiz — shunda ko'p narsa qisqaradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Bo'lish — teskarisiga ko'paytirish", color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a^2 - 4}{3a} : \frac{a + 2}{6a^2} = \frac{(a - 2)(a + 2)}{3a} \cdot \frac{6a^2}{a + 2}`,
            },
            { type: 'write', text: '$= 2a(a - 2)$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 5. roots */
    {
      materialLatex: r`\begin{definition}
$a \ge 0$ sonining \textbf{arifmetik kvadrat ildizi} deb kvadrati $a$ ga teng bo'lgan \textbf{nomanfiy} songa aytiladi va $\sqrt{a}$ bilan belgilanadi.
\end{definition}
Masalan, $\sqrt{49} = 7$, chunki $7 \ge 0$ va $7^2 = 49$. Manfiy sondan kvadrat ildiz mavjud emas.
\begin{property}
$a \ge 0$, $b \ge 0$ uchun:
\[ \sqrt{ab} = \sqrt{a} \cdot \sqrt{b}, \qquad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}\ (b > 0), \qquad (\sqrt{a})^2 = a. \]
Har qanday $a$ uchun $\sqrt{a^2} = |a|$.
\end{property}
\begin{example}
$\sqrt{(-7)^2} = \sqrt{49} = 7 = |-7|$.
\end{example}`,
      steps: [
        {
          say: r`Endi ikkinchi mavzu — kvadrat ildiz. a sonining arifmetik kvadrat ildizi — kvadrati a ga teng bo'lgan nomanfiy son. Masalan, ildiz 49 teng 7, chunki 7 nomanfiy va uning kvadrati 49.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Arifmetik kvadrat ildiz', color: BLUE },
            { type: 'formula', latex: r`\sqrt{a} = b \iff b \ge 0,\ b^2 = a` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\sqrt{49} = 7$, $\sqrt{0{,}25} = 0{,}5$` },
          ],
        },
        {
          say: r`Ildizning xossalari: ko'paytmaning ildizi ildizlar ko'paytmasiga teng, bo'linmaniki — ildizlar bo'linmasiga. Masalan, ildiz ostida 4 ko'paytirish 25 — bu 2 ko'paytirish 5, ya'ni 10.`,
          board: [
            {
              type: 'formula',
              latex: r`\sqrt{ab} = \sqrt{a} \cdot \sqrt{b}, \quad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}`,
            },
            { type: 'write', text: r`$\sqrt{4 \cdot 25} = 2 \cdot 5 = 10$` },
          ],
        },
        {
          say: r`Va eng nozik xossa: a kvadratning ildizi a ning moduliga teng. Nega? Ildiz har doim nomanfiy, a esa manfiy bo'lishi mumkin. Masalan, minus 7 ning kvadrati 49, ildizi esa 7 — minus 7 emas!`,
          board: [
            { type: 'formula', latex: r`\sqrt{a^2} = |a|` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\sqrt{(-7)^2} = \sqrt{49} = 7$`, color: GREEN },
          ],
          check: {
            question: r`$\sqrt{(-12)^2}$ nechaga teng?`,
            choices: ['$12$', '$-12$', '$144$', 'mavjud emas'],
            answerIndex: 0,
            explanation: r`$\sqrt{a^2} = |a|$: $\sqrt{(-12)^2} = \sqrt{144} = 12$. Ildiz hech qachon manfiy bo'lmaydi.`,
          },
        },
      ],
    },
    /* 6. roots-method */
    {
      materialLatex: r`\begin{rule}[ko'paytuvchini ildiz ostidan chiqarish]
Ildiz ostidagi sondan eng katta to'la kvadratni ajrating: $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$.
\end{rule}
\textbf{O'xshash ildizlar} (ildiz ostidagi soni bir xil) koeffitsiyentlari bo'yicha qo'shiladi:
\[ \sqrt{12} + \sqrt{27} = 2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3}. \]
\begin{rule}[maxrajni irratsionallikdan qutqarish]
Maxrajdagi $\sqrt{a} + \sqrt{b}$ ni yo'qotish uchun surat va maxrajni \emph{qo'shma} ifoda $\sqrt{a} - \sqrt{b}$ ga ko'paytiramiz: $(\sqrt{a} + \sqrt{b})(\sqrt{a} - \sqrt{b}) = a - b$.
\end{rule}
\begin{example}
$\frac{1}{\sqrt{3} + \sqrt{2}} = \frac{\sqrt{3} - \sqrt{2}}{(\sqrt{3} + \sqrt{2})(\sqrt{3} - \sqrt{2})} = \frac{\sqrt{3} - \sqrt{2}}{3 - 2} = \sqrt{3} - \sqrt{2}$.
\end{example}`,
      steps: [
        {
          say: r`Endi ildizlarni soddalashtiramiz. Ildiz 72 ni qanday soddaroq yozish mumkin? 72 ichidan eng katta to'la kvadratni ajratamiz: 36 ko'paytirish 2. Ildiz 36 — bu 6, demak natija olti ildiz ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ko'paytuvchini chiqarish", color: BLUE },
            { type: 'write', text: r`$\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$`, color: GREEN },
          ],
          check: {
            question: r`$\sqrt{48}$ ni soddalashtiring.`,
            choices: [r`$4\sqrt{3}$`, r`$16\sqrt{3}$`, r`$2\sqrt{6}$`, r`$3\sqrt{4}$`],
            answerIndex: 0,
            explanation: r`$48 = 16 \cdot 3$, demak $\sqrt{48} = \sqrt{16} \cdot \sqrt{3} = 4\sqrt{3}$.`,
          },
        },
        {
          say: r`Bu usul ildizlarni qo'shishga yordam beradi. Ildiz 12 va ildiz 27 ni to'g'ridan-to'g'ri qo'shib bo'lmaydi. Lekin ular ikki ildiz uch va uch ildiz uch — o'xshash ildizlar! Xuddi 2x qo'shuv 3x kabi: besh ildiz uch.`,
          board: [
            { type: 'write', text: r`$\sqrt{12} + \sqrt{27} = 2\sqrt{3} + 3\sqrt{3}$` },
            { type: 'write', text: r`$= 5\sqrt{3}$`, color: GREEN },
          ],
        },
        {
          say: r`Oxirgi usul — maxrajni irratsionallikdan qutqarish. Maxrajda ildiz uch plus ildiz ikki turibdi. Surat va maxrajni ildiz uch minus ildiz ikkiga ko'paytiramiz. Maxrajda kvadratlar ayirmasi chiqadi: 3 minus 2, ya'ni 1!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Maxrajni qutqarish', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{1}{\sqrt{3} + \sqrt{2}} = \frac{\sqrt{3} - \sqrt{2}}{3 - 2} = \sqrt{3} - \sqrt{2}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$\frac{x^2 - 9}{x^2 + 3x}$ kasrni qisqartiring.
\end{example}
\begin{solution}
$\frac{(x - 3)(x + 3)}{x(x + 3)} = \frac{x - 3}{x}$, \quad $x \ne 0$, $x \ne -3$.
\end{solution}
\begin{example}
$\left(\frac{3}{x - 3} + \frac{3}{x + 3}\right) \cdot \frac{x^2 - 9}{x} = 6$ ekanini isbotlang.
\end{example}
\begin{solution}
Qavs ichida: $\frac{3(x + 3) + 3(x - 3)}{(x - 3)(x + 3)} = \frac{6x}{x^2 - 9}$. Ko'paytiramiz: $\frac{6x}{x^2 - 9} \cdot \frac{x^2 - 9}{x} = 6$ ($x \ne 0, \pm 3$).
\end{solution}
\begin{example}
$\sqrt{(3 - \sqrt{10})^2}$ ni soddalashtiring.
\end{example}
\begin{solution}
$\sqrt{a^2} = |a|$ va $3 = \sqrt{9} < \sqrt{10}$, shuning uchun $|3 - \sqrt{10}| = \sqrt{10} - 3$.
\end{solution}
\begin{example}[olimpiada darajasi]
$\frac{1}{\sqrt{2} + 1} + \frac{1}{\sqrt{3} + \sqrt{2}} + \frac{1}{2 + \sqrt{3}}$ ni hisoblang.
\end{example}
\begin{solution}
Har bir maxrajni qutqaramiz: $(\sqrt{2} - 1) + (\sqrt{3} - \sqrt{2}) + (2 - \sqrt{3}) = 2 - 1 = 1$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: x kvadrat minus 9 ning x kvadrat plus 3x ga nisbati. Suratni kvadratlar ayirmasi bo'yicha, maxrajdan esa x ni qavsdan chiqaramiz. Umumiy ko'paytuvchi x plus 3 qisqaradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Qisqartiring', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{x^2 - 9}{x^2 + 3x} = \frac{(x - 3)(x + 3)}{x(x + 3)} = \frac{x - 3}{x}`,
            },
            { type: 'write', text: r`$x \ne 0$, $x \ne -3$`, color: RED },
          ],
        },
        {
          say: r`Ikkinchisi — darsning boshidagi jumboq. Qavs ichini umumiy maxrajga keltiramiz: suratda 3x plus 9 plus 3x minus 9, ya'ni 6x. Keyin x kvadrat minus 9 ga ko'paytirsak, hammasi qisqaradi va 6 qoladi!`,
          board: [
            { type: 'write', text: '2) Jumboqning yechimi', color: BLUE },
            { type: 'formula', latex: r`\frac{3(x + 3) + 3(x - 3)}{x^2 - 9} = \frac{6x}{x^2 - 9}` },
            { type: 'formula', latex: r`\frac{6x}{x^2 - 9} \cdot \frac{x^2 - 9}{x} = 6` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — modulga e'tibor. Ildiz ostida 3 minus ildiz 10 ning kvadrati. Bu modulga teng. 3 bu ildiz 9, u ildiz 10 dan kichik, demak ichidagi ifoda manfiy. Modul ishorani almashtiradi: ildiz 10 minus 3.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $\sqrt{(3 - \sqrt{10})^2} = |3 - \sqrt{10}|$`,
              color: BLUE,
            },
            { type: 'write', text: r`$3 = \sqrt{9} < \sqrt{10}$ → ichi manfiy` },
            { type: 'write', text: r`$= \sqrt{10} - 3$`, color: GREEN },
          ],
          check: {
            question: r`$\sqrt{(2 - \sqrt{5})^2}$ nechaga teng?`,
            choices: [r`$\sqrt{5} - 2$`, r`$2 - \sqrt{5}$`, r`$2 + \sqrt{5}$`],
            answerIndex: 0,
            explanation: r`$2 = \sqrt{4} < \sqrt{5}$, demak $2 - \sqrt{5} < 0$ va $|2 - \sqrt{5}| = \sqrt{5} - 2$.`,
          },
        },
        {
          say: r`Va olimpiada darajasi: uchta kasrning yig'indisi. Har birining maxrajini qutqaramiz: ildiz ikki minus bir, ildiz uch minus ildiz ikki, ikki minus ildiz uch. Qo'shsak, o'rtadagilar bir-birini yo'qotadi va faqat 2 minus 1 qoladi — javob 1!`,
          board: [
            { type: 'write', text: '4) Olimpiada:', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{1}{\sqrt{2} + 1} + \frac{1}{\sqrt{3} + \sqrt{2}} + \frac{1}{2 + \sqrt{3}}`,
            },
            {
              type: 'formula',
              latex: r`= (\sqrt{2} - 1) + (\sqrt{3} - \sqrt{2}) + (2 - \sqrt{3}) = 1`,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$\frac{1}{\sqrt{5} + 2}$ ni maxrajni qutqarib yozing.`,
            choices: [r`$\sqrt{5} - 2$`, r`$\sqrt{5} + 2$`, r`$\frac{\sqrt{5} - 2}{3}$`],
            answerIndex: 0,
            explanation: r`$(\sqrt{5} + 2)(\sqrt{5} - 2) = 5 - 4 = 1$, demak kasr $\sqrt{5} - 2$ ga teng.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Yig'indidagi hadni qisqartirish: $\frac{x + 3}{x} \ne 3$. Qisqartirish faqat \textbf{ko'paytuvchilar} uchun. Tekshirish: $x = 1$ da $\frac{4}{1} = 4 \ne 3$.
\end{remark}
\begin{remark}[2-xato]
Ayirishda ikkinchi suratni qavsga olmaslik: $\frac{x + 2}{d} - \frac{x - 2}{d} = \frac{x + 2 - x - 2}{d}$ \emph{noto'g'ri}. To'g'risi: $\frac{(x + 2) - (x - 2)}{d} = \frac{4}{d}$.
\end{remark}
\begin{remark}[3-xato]
$\sqrt{a + b} = \sqrt{a} + \sqrt{b}$ deb yozish: $\sqrt{9 + 16} = 5$, lekin $\sqrt{9} + \sqrt{16} = 7$.
\end{remark}
\begin{remark}[4-xato]
$\sqrt{a^2} = a$ deb modulni unutish: $\sqrt{(-5)^2} = 5$, $-5$ emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: x plus 3 ning x ga nisbatida x larni «qisqartirib», 3 deb yozish. Bu xato! x qo'shiluvchi, ko'paytuvchi emas. Tekshiring: x teng 1 da kasr 4 ga teng, 3 ga emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{x + 3}{x} = 3$ ✗`, color: RED },
            { type: 'write', text: r`$x = 1$: $\frac{4}{1} = 4 \ne 3$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: ayirishda ikkinchi suratning ishorasini o'zgartirmaslik. Minus x minus 2 emas, minus qavs ichida x minus 2, ya'ni minus x plus 2. Shuning uchun ikkinchi suratni doim qavsga oling.`,
          board: [
            { type: 'write', text: '$x + 2 - x - 2 = 0$ ✗', color: RED },
            { type: 'write', text: '$(x + 2) - (x - 2) = 4$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi va to'rtinchi xatolar ildizlar bilan. Yig'indining ildizi ildizlar yig'indisiga teng emas: ildiz 25 — bu 5, 3 qo'shuv 4 esa 7. Va a kvadratning ildizi modulga teng, a ning o'ziga emas. Tekshiramiz!`,
          board: [
            { type: 'write', text: r`$\sqrt{9 + 16} = 5 \ne 3 + 4$`, color: RED },
            { type: 'write', text: r`$\sqrt{a^2} = |a|$, $a$ emas!`, color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: 'Qaysi tenglik to‘g‘ri?',
            choices: [
              r`$\frac{2x + 6}{x + 3} = 2$`,
              r`$\frac{x + 6}{x} = 6$`,
              r`$\sqrt{x^2 + 9} = x + 3$`,
            ],
            answerIndex: 0,
            explanation: r`$2x + 6 = 2(x + 3)$ — umumiy ko'paytuvchi $x + 3$ qisqaradi ($x \ne -3$). Qolganlarida qo'shiluvchi qisqartirilgan.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Algebraik kasr maxraji nolga teng bo'lmagan qiymatlarda aniqlangan.
\item Qisqartirish: ko'paytuvchilarga ajratib, umumiy \textbf{ko'paytuvchiga} bo'lamiz.
\item $\frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}$; bo'lish — teskarisiga ko'paytirish.
\item $\sqrt{a} \ge 0$; $\sqrt{ab} = \sqrt{a}\sqrt{b}$; $\sqrt{a^2} = |a|$.
\item $\sqrt{72} = 6\sqrt{2}$; $\frac{1}{\sqrt{a} + \sqrt{b}} = \frac{\sqrt{a} - \sqrt{b}}{a - b}$.
\end{itemize}
\textbf{Keyingi mavzular:} kvadrat tenglamalar (diskriminant ildizi), ratsional tenglamalar va Pifagor teoremasi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Algebraik kasrlar oddiy kasrlar qoidalari bilan ishlaydi: qisqartirish uchun avval ko'paytuvchilarga ajratamiz, qo'shish uchun umumiy maxrajga keltiramiz. Maxraj nolga aylanadigan qiymatlarni unutmang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: "Qisqartirish: avval ko'paytuvchilarga ajrat" },
            { type: 'formula', latex: r`\frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}` },
          ],
        },
        {
          say: r`Kvadrat ildiz — nomanfiy son, shuning uchun a kvadratning ildizi a ning moduli. Ko'paytuvchini chiqarish va maxrajni qutqarish keyingi mavzu — kvadrat tenglamalarda doim kerak bo'ladi. Uy vazifasini bajaring — omad!`,
          board: [
            { type: 'formula', latex: r`\sqrt{a^2} = |a|, \quad \sqrt{ab} = \sqrt{a}\sqrt{b}` },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
