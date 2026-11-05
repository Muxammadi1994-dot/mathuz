import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 6-sinf. Tushuncha darsi: nisbat va proporsiya, proporsiyaning asosiy xossasi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s2',
  conceptId: 'g6-ratio',
  locale: 'uz',
  grade: 6,
  plan: {
    title: 'Nisbat va proporsiya',
    objectives: [
      'Ikki sonning nisbatini tuzadi va uni qisqartiradi',
      "Proporsiyaning asosiy xossasini asoslaydi va noma'lum hadni topadi",
      "Sonni berilgan nisbatda bo'laklarga bo'la oladi",
      "Retsept, bo'yoq aralashmasi, burchaklar kabi masalalarni proporsiya bilan yechadi",
    ],
    prerequisites: [
      'Kasrlarni qisqartirish (EKUB)',
      "Kasrlarni ko'paytirish va bo'lish",
      "O'nli kasrlar",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: bo'lish va kasrni qisqartirish",
        goal: "Bo'linma kasr ko'rinishida yozilishini va EKUB ga qisqartirishni yangilash",
        keyPoints: ['12 : 4 = 12/4 = 3', '18/24 = 3/4 (EKUB = 6)'],
        exampleIdeas: ['15/35 = 3/7'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Retseptni kattalashtiramiz',
        goal: "Miqdorlarni bir xil marta o'zgartirish zaruratini ko'rsatish",
        keyPoints: [
          '4 kishilik osh — 500 g guruch',
          '6 kishiga qancha?',
          "«+2 kishi → +2 g» — noto'g'ri fikr",
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Nisbat nimani ko‘rsatadi?',
        goal: "Sinfdagi o'g'il va qizlar misolida nisbat ma'nosini va teng nisbatlarni kashf qilish",
        keyPoints: [
          "12 o'g'il, 18 qiz: 12 : 18 = 2 : 3",
          "Har 2 o'g'ilga 3 qiz",
          '2 : 3 = 4 : 6 = 6 : 9',
          '2 · 6 = 3 · 4',
        ],
        exampleIdeas: ['12 : 18 → 2 : 3'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Proporsiya va uning asosiy xossasi',
        goal: "Ta'riflar, asosiy xossa isboti, noma'lum hadni topish",
        keyPoints: [
          'a : b = a/b',
          'a : b = c : d — proporsiya',
          'Chetki va o‘rta hadlar',
          'ad = bc',
        ],
        exampleIdeas: ['3 : x = 9 : 12 → x = 4'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Ikki asosiy usul',
        goal: "Noma'lum hadni topish va sonni nisbatda bo'lish (bir qism usuli)",
        keyPoints: [
          'x : 8 = 5 : 4 → x = 10',
          '60 ni 2 : 3 nisbatda: 1 qism = 12',
          'Kesmalar modeli',
        ],
        exampleIdeas: ['42 ni 3 : 4 → 18 va 24'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Retsept → kasrli proporsiya → bo‘yoq → burchaklar → ayirma bo‘yicha masala',
        keyPoints: [
          '4 kishi — 500 g, 6 kishi — ?',
          '1,2 : x = 3 : 2,5',
          "Ko'k : sariq = 2 : 3, 4 l ko'k",
          'Uchburchak burchaklari 2 : 3 : 4',
          "Nisbat 5 : 7, ayirma 18 — yig'indi?",
        ],
        exampleIdeas: ['750 g', 'x = 1', '6 l, jami 10 l', '40°, 60°, 80°', '108'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Tartibni almashtirish, har xil birliklar, noto'g'ri ko'paytirish",
        keyPoints: ["o'g'il : qiz ≠ qiz : o'g'il", '50 sm : 2 m ≠ 25', 'x : 8 = 5 : 4 da x ≠ 2,5'],
        exampleIdeas: ['30 sm : 1,5 m = 1 : 5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Nisbat va proporsiyani jamlash',
        keyPoints: [
          'Nisbat — ikki son bo‘linmasi, a : b = a/b.',
          'Proporsiyada chetki hadlar ko‘paytmasi o‘rta hadlar ko‘paytmasiga teng.',
          "Sonni m : n nisbatda bo'lish: bir qism = son : (m + n).",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Bo'lishni kasr ko'rinishida yozish mumkin: $12 : 4 = \frac{12}{4} = 3$, $\ 3 : 4 = \frac{3}{4} = 0{,}75$.

Kasrni qisqartirishda surat va maxrajni ularning umumiy bo'luvchisiga bo'lamiz; eng katta umumiy bo'luvchiga (EKUB) bo'lsak, kasr birdaniga qisqarmas holga keladi: EKUB$(18;\ 24) = 6$, shuning uchun $\frac{18}{24} = \frac{18 : 6}{24 : 6} = \frac{3}{4}$.`,
      steps: [
        {
          say: r`Salom! Bugun hayotda juda ko'p ishlatiladigan tushuncha — nisbat va proporsiyani o'rganamiz. Avval eski bilimni eslaylik: bo'lishni kasr qilib yozish mumkin. O'n ikkini to'rtga bo'lish — to'rtdan o'n ikki, ya'ni uch. Uchni to'rtga bo'lish — to'rtdan uch, nol butun yuzdan yetmish besh.`,
          board: [
            { type: 'write', text: "Bo'lish — kasr", color: BLUE },
            {
              type: 'formula',
              latex: r`12 : 4 = \frac{12}{4} = 3, \qquad 3 : 4 = \frac{3}{4} = 0{,}75`,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Kasrni qisqartirishni ham eslaymiz. Yigirma to'rtdan o'n sakkiz: o'n sakkiz va yigirma to'rtning EKUBi olti. Surat va maxrajni oltiga bo'lsak, to'rtdan uch qoladi. Bu kasr endi qisqarmaydi.`,
          board: [
            { type: 'write', text: r`EKUB$(18;\ 24) = 6$` },
            { type: 'formula', latex: r`\frac{18}{24} = \frac{18 : 6}{24 : 6} = \frac{3}{4}` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. O'ttiz beshdan o'n beshni qisqartiring. O'n besh va o'ttiz besh qaysi eng katta songa bo'linadi?`,
          board: [{ type: 'write', text: r`$\frac{15}{35} = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{15}{35}$ kasrni qisqartiring:`,
            choices: [r`$\frac{3}{7}$`, r`$\frac{5}{7}$`, r`$\frac{1}{2}$`, r`$\frac{3}{5}$`],
            answerIndex: 0,
            explanation: r`EKUB$(15;\ 35) = 5$: $\ \frac{15 : 5}{35 : 5} = \frac{3}{7}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Oshpaz $4$ kishilik osh uchun $500$ g guruch oladi. Mehmonlar soni $6$ ta bo'lsa, qancha guruch kerak?
\end{example}
Ba'zan shunday o'ylashadi: «$2$ kishi ko'paydi — $2$ g, yoki $200$ g qo'shamiz». Lekin har bir kishiga tushadigan guruch o'zgarmasligi kerak. Kishilar soni necha marta ortsa, guruch ham shuncha marta ortishi lozim. Bunday miqdorlarni solishtirish uchun \textbf{nisbat} tushunchasi kerak.`,
      steps: [
        {
          say: r`Endi hayotiy masala. Oshpaz to'rt kishilik oshga besh yuz gramm guruch oladi. Bugun mehmon olti kishi. Qancha guruch kerak? Ba'zilar o'ylaydi: ikki kishi qo'shildi — ikki yuz gramm qo'shamiz. To'g'rimi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Osh retsepti', color: BLUE },
            { type: 'write', text: r`$4$ kishi — $500$ g guruch` },
            { type: 'write', text: r`$6$ kishi — $\ ?$ g`, color: RED },
          ],
        },
        {
          say: r`Muhimi — har bir kishiga tushadigan ulush o'zgarmasligi. To'rt kishiga besh yuz gramm bo'lsa, bir kishiga bir yuz yigirma besh gramm. Kishilar soni necha marta ortsa, guruch ham shuncha marta ortishi kerak. Miqdorlarni shunday solishtirish — nisbat. Bugun uni o'rganamiz.`,
          board: [
            { type: 'write', text: r`$1$ kishi: $500 : 4 = 125$ g` },
            { type: 'write', text: 'Necha marta ortsa — shuncha marta!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Sinfda $12$ o'g'il va $18$ qiz bor. O'g'il bolalar sonining qizlar soniga nisbati:
\[ 12 : 18 = \frac{12}{18} = \frac{2}{3}, \quad \text{ya'ni } 12 : 18 = 2 : 3. \]
Bu shuni bildiradi: sinfni $6$ ta bir xil guruhga bo'lsak, har guruhda $2$ o'g'il va $3$ qiz bo'ladi — «har $2$ o'g'ilga $3$ qiz».

Teng nisbatlar: $2 : 3 = 4 : 6 = 6 : 9$. E'tibor bering: $2 \cdot 6 = 3 \cdot 4 = 12$, $\ 2 \cdot 9 = 3 \cdot 6 = 18$ — ko'ndalang ko'paytmalar teng.`,
      steps: [
        {
          say: r`Keling, nisbat nimani ko'rsatishini o'zimiz ko'ramiz. Sinfda o'n ikki o'g'il va o'n sakkiz qiz bor. Ularni oltita bir xil guruhga bo'lamiz. Har guruhda ikki o'g'il va uch qiz chiqadi. Doskaga bitta guruhni chizaman: ikkita ko'k kvadrat — o'g'illar, uchta qizil — qizlar.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$12$ o'g'il, $\ 18$ qiz → $6$ guruh`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, 0],
                [-4, 0],
                [-4, 2],
                [-6, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-3.5, 0],
                [-1.5, 0],
                [-1.5, 2],
                [-3.5, 2],
              ],
            },
            { type: 'line', from: [-6, -0.5], to: [-1.5, -0.5], color: BLUE },
            {
              type: 'polygon',
              points: [
                [0, 0],
                [2, 0],
                [2, 2],
                [0, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [2.5, 0],
                [4.5, 0],
                [4.5, 2],
                [2.5, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [5, 0],
                [7, 0],
                [7, 2],
                [5, 2],
              ],
            },
            { type: 'line', from: [0, -0.5], to: [7, -0.5], color: RED },
            { type: 'write', text: r`Har guruhda: $2$ o'g'il, $\ 3$ qiz` },
          ],
        },
        {
          say: r`Demak, o'n ikkining o'n sakkizga nisbati ikkining uchga nisbatiga teng. Kasr kabi qisqartirdik! Endi teng nisbatlarni yozaylik: ikkiga uch, to'rtga olti, oltiga to'qqiz. Qiziq narsani payqang: ikki karra olti — o'n ikki, uch karra to'rt ham o'n ikki. Ko'ndalang ko'paytmalar teng chiqdi.`,
          board: [
            { type: 'formula', latex: r`12 : 18 = \frac{12}{18} = \frac{2}{3}` },
            { type: 'write', text: r`$2 : 3 = 4 : 6 = 6 : 9$` },
            { type: 'write', text: r`$2 \cdot 6 = 3 \cdot 4 = 12$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz. Futbol to'garagida o'n besh kishi, shaxmat to'garagida yigirma besh kishi. Futbolchilar sonining shaxmatchilar soniga nisbatini qisqartirib yozing.`,
          board: [{ type: 'write', text: r`$15 : 25 = \ ?$`, color: RED }],
          check: {
            question: r`$15 : 25$ nisbatni qisqartiring:`,
            choices: [r`$5 : 3$`, r`$3 : 5$`, r`$1 : 10$`, r`$3 : 4$`],
            answerIndex: 1,
            explanation: r`Ikkala hadni $5$ ga bo'lamiz: $15 : 25 = 3 : 5$. $\ 5 : 3$ — teskari tartib, u shaxmatchilarning futbolchilarga nisbati.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
Ikki son bo'linmasi ularning \textbf{nisbati} deyiladi: $a : b = \frac{a}{b}$ ($b \ne 0$). Ikki nisbatning tengligi \textbf{proporsiya} deyiladi:
\[ a : b = c : d \quad \text{yoki} \quad \frac{a}{b} = \frac{c}{d}. \]
$a$ va $d$ — \textbf{chetki hadlar}, $b$ va $c$ — \textbf{o'rta hadlar}.
\end{definition}
\begin{theorem}[proporsiyaning asosiy xossasi]
To'g'ri proporsiyada chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng: $ad = bc$.
\end{theorem}
\begin{proof}
$\frac{a}{b} = \frac{c}{d}$ tenglikning ikkala tomonini $bd$ ga ko'paytiramiz: $\frac{a}{b} \cdot bd = \frac{c}{d} \cdot bd$, ya'ni $ad = cb$.
\end{proof}
Teskarisi ham to'g'ri: $ad = bc$ bo'lsa (sonlar noldan farqli), $a : b = c : d$. Bundan noma'lum hadni topish qoidasi kelib chiqadi: chetki had o'rta hadlar ko'paytmasini ikkinchi chetki hadga bo'lganiga teng; o'rta had — chetki hadlar ko'paytmasini ikkinchi o'rta hadga bo'lganiga teng. Masalan, $3 : x = 9 : 12$ dan $9x = 36$, $x = 4$.`,
      steps: [
        {
          say: r`Endi qat'iy ta'riflar. Ikki sonning bo'linmasi ularning nisbati deyiladi. a ning b ga nisbati — b dan a kasr. Ikki nisbatning tengligi esa proporsiya deyiladi: a ning b ga nisbati c ning d ga nisbatiga teng.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Nisbat va proporsiya', color: BLUE },
            { type: 'formula', latex: r`a : b = \frac{a}{b} \quad (b \ne 0)` },
            { type: 'formula', latex: r`a : b = c : d` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Proporsiyada a va d — chetda turibdi, ular chetki hadlar. b va c — o'rtada, ular o'rta hadlar. Kashf qilgan qonuniyatimiz endi teorema: chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng.`,
          board: [
            { type: 'write', text: r`$a,\ d$ — chetki hadlar`, color: BLUE },
            { type: 'write', text: r`$b,\ c$ — o'rta hadlar`, color: GREEN },
            { type: 'formula', latex: r`a \cdot d = b \cdot c` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Isboti juda qisqa. Proporsiyani kasrlar tengligi qilib yozamiz. Ikkala tomonni b karra d ga ko'paytiramiz. Chap tomonda b qisqaradi — a d qoladi. O'ng tomonda d qisqaradi — c b qoladi. Isbotlandi! Bundan noma'lum hadni topish qoidasi chiqadi: masalan, uchga iks teng to'qqizga o'n ikki bo'lsa, to'qqiz iks teng o'ttiz olti.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{a}{b} \cdot bd = \frac{c}{d} \cdot bd \ \Rightarrow \ ad = cb`,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$3 : x = 9 : 12$ → $9x = 3 \cdot 12$` },
          ],
        },
        {
          say: r`Iksni o'zingiz toping. To'qqiz iks o'ttiz oltiga teng bo'lsa, iks nechaga teng? Javobni proporsiyaga qo'yib tekshirib ko'ring.`,
          board: [{ type: 'write', text: r`$3 : x = 9 : 12$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`$3 : x = 9 : 12$ proporsiyada $x$ nimaga teng?`,
            choices: ['$4$', '$36$', r`$2{,}25$`, '$8$'],
            answerIndex: 0,
            explanation: r`$9x = 3 \cdot 12 = 36$, $\ x = 4$. Tekshiruv: $3 : 4 = 0{,}75$ va $9 : 12 = 0{,}75$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[noma'lum hadni topish]
$x : 8 = 5 : 4$ bo'lsa, asosiy xossa bo'yicha $4x = 8 \cdot 5$, $\ x = \frac{40}{4} = 10$.
\end{rule}
\begin{rule}[sonni $m : n$ nisbatda bo'lish]
Son $m + n$ ta teng qismga bo'linadi: bir qism $= \frac{\text{son}}{m + n}$; bo'laklar $m$ qism va $n$ qism.
\end{rule}
Masalan, $60$ ni $2 : 3$ nisbatda bo'lamiz: $2 + 3 = 5$ qism, bir qism $60 : 5 = 12$, bo'laklar $2 \cdot 12 = 24$ va $3 \cdot 12 = 36$. Tekshiruv: $24 + 36 = 60$, $\ 24 : 36 = 2 : 3$.`,
      steps: [
        {
          say: r`Endi ikki asosiy usul. Birinchisi — noma'lum hadni topish. Iksning sakkizga nisbati beshning to'rtga nisbatiga teng. Chetki hadlar ko'paytmasi — to'rt iks, o'rta hadlar ko'paytmasi — qirq. Iks o'nga teng.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "1) Noma'lum had", color: BLUE },
            { type: 'formula', latex: r`x : 8 = 5 : 4 \ \Rightarrow \ 4x = 40, \ \ x = 10` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi usul — sonni nisbatda bo'lish. Oltmishni ikkiga uch nisbatda bo'lamiz. Ikki qism va uch qism — jami besh qism. Kesmani beshta teng bo'lakka bo'laman. Bir qism — oltmish bo'lingan besh, o'n ikki. Bo'laklar yigirma to'rt va o'ttiz olti.`,
          board: [
            { type: 'write', text: r`2) $60$ ni $2 : 3$ nisbatda`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [5, -2],
                [5, 0],
                [-5, 0],
              ],
            },
            { type: 'line', from: [-3, -2], to: [-3, 0] },
            { type: 'line', from: [-1, -2], to: [-1, 0], color: RED },
            { type: 'line', from: [1, -2], to: [1, 0] },
            { type: 'line', from: [3, -2], to: [3, 0] },
            { type: 'point', at: [-3, -3], label: '24' },
            { type: 'point', at: [2, -3], label: '36' },
            { type: 'write', text: r`Bir qism: $60 : (2 + 3) = 12$` },
            { type: 'write', text: r`$2 \cdot 12 = 24$, $\ 3 \cdot 12 = 36$`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz: qirq ikkini uchga to'rt nisbatda bo'ling. Avval jami nechta qism ekanini toping, so'ng bir qismni.`,
          board: [{ type: 'write', text: r`$42$ ni $3 : 4$ nisbatda`, color: RED }],
          check: {
            question: r`$42$ ni $3 : 4$ nisbatda bo'ling:`,
            choices: [r`$18$ va $24$`, r`$21$ va $21$`, r`$14$ va $28$`, r`$12$ va $30$`],
            answerIndex: 0,
            explanation: r`$3 + 4 = 7$ qism, bir qism $42 : 7 = 6$: $\ 3 \cdot 6 = 18$, $\ 4 \cdot 6 = 24$. Tekshiruv: $18 + 24 = 42$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$4$ kishilik oshga $500$ g guruch kerak. $6$ kishiga qancha kerak?
\end{example}
\begin{solution}
Kishilar va guruch bir xil marta o'zgaradi: $4 : 6 = 500 : x$, $\ 4x = 3000$, $\ x = 750$ g.
\end{solution}
\begin{example}
$1{,}2 : x = 3 : 2{,}5$ proporsiyadan $x$ ni toping.
\end{example}
\begin{solution}
$3x = 1{,}2 \cdot 2{,}5 = 3$, $\ x = 1$.
\end{solution}
\begin{example}
Yashil bo'yoq olish uchun ko'k va sariq bo'yoq $2 : 3$ nisbatda aralashtiriladi. $4$ l ko'k bo'yoqqa qancha sariq bo'yoq kerak? Jami qancha yashil bo'yoq chiqadi?
\end{example}
\begin{solution}
$2 : 3 = 4 : x$, $\ 2x = 12$, $\ x = 6$ l sariq. Jami $4 + 6 = 10$ l.
\end{solution}
\begin{example}
Uchburchak burchaklari $2 : 3 : 4$ nisbatda. Burchaklarni toping.
\end{example}
\begin{solution}
$2 + 3 + 4 = 9$ qism, burchaklar yig'indisi $180^\circ$: bir qism $20^\circ$. Burchaklar $40^\circ$, $60^\circ$, $80^\circ$.
\end{solution}
\begin{example}[imtihon darajasi]
Ikki sonning nisbati $5 : 7$, ayirmasi $18$. Sonlarning yig'indisini toping.
\end{example}
\begin{solution}
Sonlar $5k$ va $7k$: $7k - 5k = 2k = 18$, $\ k = 9$. Sonlar $45$ va $63$, yig'indisi $108$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — darsning boshidagi osh. Kishilar soni va guruch bir xil marta o'zgaradi, shuning uchun to'rtning oltiga nisbati besh yuzning iksga nisbatiga teng. To'rt iks — uch ming, iks — yetti yuz ellik gramm. Ikki yuz emas, ikki yuz ellik gramm qo'shildi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $4 : 6 = 500 : x$`, color: BLUE },
            { type: 'write', text: r`$4x = 6 \cdot 500 = 3000$, $\ x = 750$ g`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — o'nli kasrli proporsiya. Bir butun o'ndan ikkining iksga nisbati uchning ikki butun o'ndan beshga nisbatiga teng. Qoida o'sha: chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng. Iksni toping.`,
          board: [{ type: 'write', text: r`2) $1{,}2 : x = 3 : 2{,}5$`, color: RED }],
          check: {
            question: r`$1{,}2 : x = 3 : 2{,}5$ bo'lsa, $x$ nimaga teng?`,
            choices: ['$1$', r`$6{,}25$`, r`$0{,}9$`, r`$1{,}44$`],
            answerIndex: 0,
            explanation: r`O'rta hadlar: $3 \cdot x$; chetki hadlar: $1{,}2 \cdot 2{,}5 = 3$. $\ 3x = 3$, $\ x = 1$.`,
          },
        },
        {
          say: r`Uchinchisi — bo'yoq. Ko'k va sariq ikkiga uch nisbatda aralashtiriladi, ko'k bo'yoq to'rt litr. Ikkining uchga nisbati to'rtning iksga nisbatiga teng: iks — olti litr sariq. Jami o'n litr yashil bo'yoq. To'rtinchisi — uchburchak burchaklari ikkiga uchga to'rt nisbatda. Jami to'qqiz qism, burchaklar yig'indisi bir yuz sakson gradus, bir qism — yigirma gradus.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $2 : 3 = 4 : x$, $\ x = 6$ l; jami $10$ l`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [5, -5],
                [-1.5, 1],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'write',
              text: r`4) $2 : 3 : 4$, $\ 9$ qism, $\ 180^\circ : 9 = 20^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`$40^\circ$, $\ 60^\circ$, $\ 80^\circ$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $40 + 60 + 80 = 180$` },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Ikki sonning nisbati beshga yetti, ayirmasi o'n sakkiz. Sonlarni besh k va yetti k deb belgilaymiz — shunda nisbat albatta beshga yetti bo'ladi. Ayirma ikki k ga teng, demak ikki k — o'n sakkiz.`,
          board: [
            { type: 'write', text: r`5) $a : b = 5 : 7$, $\ b - a = 18$`, color: BLUE },
            { type: 'write', text: r`$a = 5k$, $\ b = 7k$` },
            { type: 'write', text: r`$7k - 5k = 2k = 18$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi k ni toping, so'ng ikkala sonni va ularning yig'indisini hisoblang. Diqqat: savol sonlarning o'zini emas, yig'indisini so'rayapti.`,
          board: [{ type: 'write', text: r`$k = \ ?$, $\ a + b = \ ?$`, color: RED }],
          check: {
            question: r`Nisbati $5 : 7$, ayirmasi $18$ bo'lgan sonlarning yig'indisi:`,
            choices: ['$108$', '$12$', '$63$', '$216$'],
            answerIndex: 0,
            explanation: r`$k = 9$: sonlar $45$ va $63$; $\ 45 + 63 = 108$. Yoki birdaniga: $12k = 12 \cdot 9 = 108$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Nisbat tartibini almashtirish. «O'g'il bolalar sonining qizlarga nisbati» $12 : 18 = 2 : 3$; $\ 3 : 2$ esa qizlarning o'g'illarga nisbati — boshqa son.
\end{remark}
\begin{remark}[2-xato]
Har xil birliklardagi miqdorlarni solishtirish: «$50$ sm $: 2$ m $= 25$» \emph{noto'g'ri}. Avval bir xil birlikka keltiramiz: $50$ sm $: 200$ sm $= 1 : 4$.
\end{remark}
\begin{remark}[3-xato]
Proporsiyada noto'g'ri hadlarni ko'paytirish: $x : 8 = 5 : 4$ dan «$x = \frac{5 \cdot 4}{8} = 2{,}5$» \emph{noto'g'ri}. Chetki hadlar $x$ va $4$, o'rta hadlar $8$ va $5$: $4x = 40$, $\ x = 10$. Javobni doim proporsiyaga qo'yib tekshiring: $10 : 8 = 1{,}25 = 5 : 4$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — tartibni almashtirish. O'g'il bolalarning qizlarga nisbati ikkiga uch, qizlarning o'g'il bolalarga nisbati esa uchga ikki — bu boshqa son! Nisbatni savolda aytilgan tartibda yozing. Ikkinchi xato — har xil birliklar. Ellik santimetrning ikki metrga nisbati yigirma besh emas: avval ikki metrni ikki yuz santimetrga aylantiramiz, nisbat birga to'rt.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`o'g'il : qiz $= 2 : 3$; qiz : o'g'il $= 3 : 2$`, color: BLUE },
            { type: 'write', text: r`$50$ sm $: 2$ m $= 25$ ✗`, color: RED },
            { type: 'write', text: r`$50$ sm $: 200$ sm $= 1 : 4$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — noto'g'ri hadlarni ko'paytirish. Iksning sakkizga nisbati beshning to'rtga nisbatiga teng bo'lsa, ba'zilar besh karra to'rtni sakkizga bo'lib, ikki butun o'ndan besh deydi. Yo'q! Iks bilan to'rt — chetki hadlar, ular juft bo'lib ko'paytiriladi. To'g'ri javob — o'n. Javobni har doim proporsiyaga qo'yib tekshiring.`,
          board: [
            { type: 'write', text: r`$x : 8 = 5 : 4$: $\ x = \frac{5 \cdot 4}{8}$ ✗`, color: RED },
            { type: 'write', text: r`$4x = 8 \cdot 5$, $\ x = 10$ ✓`, color: GREEN },
            { type: 'write', text: 'Tekshiruv: javobni proporsiyaga qo‘ying', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. O'ttiz santimetrning bir butun o'ndan besh metrga nisbatini toping. Birliklarga ehtiyot bo'ling!`,
          board: [{ type: 'write', text: r`$30$ sm $: 1{,}5$ m $= \ ?$`, color: RED }],
          check: {
            question: r`$30$ sm ning $1{,}5$ m ga nisbati:`,
            choices: [r`$20 : 1$`, r`$1 : 5$`, r`$2 : 1$`, r`$1 : 50$`],
            answerIndex: 1,
            explanation: r`$1{,}5$ m $= 150$ sm: $\ 30 : 150 = 1 : 5$. $\ 20 : 1$ — birliklarni tenglamay, $30 : 1{,}5$ deb hisoblash natijasi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Nisbat — ikki son bo'linmasi: $a : b = \frac{a}{b}$; uni kasr kabi qisqartirish mumkin.
\item Proporsiya: $a : b = c : d$; asosiy xossa: $ad = bc$.
\item Noma'lum had: $x : b = c : d \Rightarrow x = \frac{bc}{d}$.
\item Sonni $m : n$ nisbatda bo'lish: bir qism $= \frac{\text{son}}{m + n}$.
\item Miqdorlar bir xil birlikda bo'lishi va nisbat savoldagi tartibda yozilishi shart.
\end{itemize}
\textbf{Keyingi mavzular:} to'g'ri va teskari proporsionallik, masshtab, foizlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Nisbat — ikki sonning bo'linmasi, uni kasr kabi qisqartiramiz. Proporsiya — ikki nisbatning tengligi, unda chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng. Sonni nisbatda bo'lish uchun avval bir qismni topamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`a : b = c : d \ \Leftrightarrow \ ad = bc` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$m : n$ nisbatda: bir qism $=$ son $: (m + n)$` },
          ],
        },
        {
          say: r`Nisbat hamma joyda: retseptda, xaritada, bo'yoq aralashtirishda, sport natijalarida. Keyingi darsda to'g'ri va teskari proporsionallikni o'rganamiz. Mashqlarda ikki narsani unutmang: birliklar bir xil bo'lsin va javobni proporsiyaga qo'yib tekshiring. Omad!`,
          board: [
            { type: 'write', text: "Keyin: to'g'ri va teskari proporsionallik" },
            { type: 'write', text: 'Birliklar bir xilmi? Tekshirdingizmi?', color: GREEN },
          ],
        },
      ],
    },
  ],
};
