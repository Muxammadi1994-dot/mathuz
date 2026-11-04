import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 7-sinf. Tushuncha darsi: qisqa ko'paytirish formulalari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s2',
  conceptId: 'g7-special-products',
  locale: 'uz',
  grade: 7,
  plan: {
    title: "Qisqa ko'paytirish formulalari",
    objectives: [
      "Yig'indi va ayirma kvadrati, kvadratlar ayirmasi formulalarini keltirib chiqara oladi",
      "Yig'indi kvadratini kvadrat yuzalari orqali geometrik tushuntira oladi",
      "Formulalarni ikki tomonga — qavs ochishda ham, ko'paytuvchilarga ajratishda ham qo'llay oladi",
      "Kublar yig'indisi va ayirmasi formulalarini biladi",
      "Og'zaki hisoblash va imtihon masalalarida (a + b, ab berilganda a² + b²) formulalardan foydalana oladi",
    ],
    prerequisites: ["Birhad va ko'phadlar", "Ko'phadni ko'phadga ko'paytirish", 'Daraja xossalari'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: ko'phadlarni ko'paytirish",
        goal: "Ko'phadni ko'phadga ko'paytirish qoidasini yangilash",
        keyPoints: ["Har bir hadni har bir hadga ko'paytirish", "O'xshash hadlarni ixchamlash"],
        exampleIdeas: ['(x + 2)(x + 3) = x² + 5x + 6', '(x + 1)(x − 4)'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Tez hisoblash sirlari',
        goal: "101² va 49·51 ni og'zaki hisoblash istagini uyg'otish",
        keyPoints: ['Ustun bilan uzoq', 'Qisqa yo‘l bormi?'],
        exampleIdeas: ['101²', '49 · 51'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Yig'indi kvadratini topamiz",
        goal: "(a + b)² ni ko'paytirib va kvadrat yuzasi orqali topish",
        keyPoints: ['(a + b)(a + b) ni ochish', 'Kvadrat: a², b² va ikkita ab to‘rtburchak'],
        exampleIdeas: ['(x + 3)² = x² + 6x + 9'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Formulalar va ularning isboti',
        goal: 'Beshta asosiy formulani yozish va isbotlash',
        keyPoints: [
          '(a + b)² = a² + 2ab + b²',
          '(a − b)² = a² − 2ab + b²',
          '(a − b)(a + b) = a² − b²',
          'a³ ± b³ = (a ± b)(a² ∓ ab + b²)',
          '(a ± b)³',
        ],
        exampleIdeas: ['(2x − 5)(2x + 5) = 4x² − 25'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Formulani qanday qo‘llaymiz',
        goal: "a va b ni aniqlash, formulani o'ngdan chapga o'qish",
        keyPoints: ['a va b ni aniqlash', '(3x)² = 9x²', "Uch hadni to'la kvadrat deb tanish"],
        exampleIdeas: ['(3x − 2y)²', 'x² − 10x + 25 = (x − 5)²'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Og'zaki hisob → soddalashtirish → ajratish → imtihon masalasi",
        keyPoints: [
          '101²',
          '49 · 51',
          '(x + 4)² − (x − 4)²',
          '9a² − 12ab + 4b²',
          '8x³ − 1',
          'a + b = 7, ab = 10',
        ],
        exampleIdeas: ['10 201', '2 499', '16x', '(3a − 2b)²', '(2x − 1)(4x² + 2x + 1)', '29'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Eng ko'p uchraydigan xatolarni tushunish",
        keyPoints: [
          '(a + b)² = a² + b² deb yozish',
          '(2x)² = 2x² deb yozish',
          'Ayirma kvadratida ishorani adashtirish',
        ],
        exampleIdeas: ['(3 + 4)² = 49 ≠ 25'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Formulalarni jamlash',
        keyPoints: [
          "Yig'indi (ayirma) kvadrati: a² ± 2ab + b² — o'rta hadni unutmang.",
          'Kvadratlar ayirmasi: a² − b² = (a − b)(a + b).',
          "Formulalar ikki tomonga ishlaydi: qavs ochish va ko'paytuvchilarga ajratish.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{rule}
Ko'phadni ko'phadga ko'paytirish uchun birinchi ko'phadning har bir hadini ikkinchi ko'phadning har bir hadiga ko'paytirib, natijalarni qo'shamiz:
\[ (a + b)(c + d) = ac + ad + bc + bd. \]
\end{rule}
\begin{example}
$(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6$.
\end{example}
Ko'paytirgandan so'ng o'xshash hadlarni ixchamlashni unutmang.`,
      steps: [
        {
          say: r`Salom! Bugun algebrada eng ko'p ishlatiladigan formulalarni o'rganamiz — qisqa ko'paytirish formulalari. Ular oddiy ko'paytirishdan kelib chiqadi, shuning uchun avval ko'phadni ko'phadga ko'paytirishni eslaylik: har bir hadni har bir hadga ko'paytiramiz.`,
          board: [
            { type: 'write', text: "Ko'phadni ko'phadga ko'paytirish", color: BLUE },
            { type: 'formula', latex: r`(a + b)(c + d) = ac + ad + bc + bd` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Misol: iks qo'shuv ikki karra iks qo'shuv uch. Iks karra iks — iks kvadrat, iks karra uch — uch iks, ikki karra iks — ikki iks, ikki karra uch — olti. O'xshash hadlarni qo'shamiz: besh iks.`,
          board: [
            { type: 'formula', latex: r`(x + 2)(x + 3) = x^2 + 3x + 2x + 6` },
            { type: 'formula', latex: r`= x^2 + 5x + 6` },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks qo'shuv bir karra iks ayiruv to'rt nimaga teng? Ishoralarga e'tibor bering.`,
          board: [{ type: 'write', text: r`$(x + 1)(x - 4) = \ ?$`, color: RED }],
          check: {
            question: r`$(x + 1)(x - 4)$ ko'paytmani ko'phad shaklida yozing.`,
            choices: [r`$x^2 - 4$`, r`$x^2 + 3x - 4$`, r`$x^2 - 3x - 4$`, r`$x^2 - 5x - 4$`],
            answerIndex: 2,
            explanation: r`$x^2 - 4x + x - 4 = x^2 - 3x - 4$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Kalkulyatorsiz hisoblang: $101^2$ va $49 \cdot 51$.
\end{example}
Ustun usulida ko'paytirish uzoq vaqt oladi. Lekin $101 = 100 + 1$, $49 = 50 - 1$, $51 = 50 + 1$ deb yozsak, bu ko'paytmalar bir xil ko'rinishdagi ifodalar bo'lib qoladi: $(100 + 1)^2$ va $(50 - 1)(50 + 1)$. Bunday ifodalar uchun tayyor formulalar bor — ular \textbf{qisqa ko'paytirish formulalari} deyiladi.`,
      steps: [
        {
          say: r`Endi kichik musobaqa. Bir yuz birning kvadratini va qirq to'qqiz karra ellik birni kalkulyatorsiz hisoblay olasizmi? Ustun bilan ko'paytirsa bo'ladi, lekin bu uzoq. Ustoz esa javobni ikki soniyada aytadi. Qanday qilib?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Og'zaki hisoblang:", color: BLUE },
            { type: 'write', text: r`$101^2 = \ ?$` },
            { type: 'write', text: r`$49 \cdot 51 = \ ?$` },
          ],
        },
        {
          say: r`Sir shunda: 101 — bu yuz qo'shuv bir, 49 — ellik ayiruv bir, 51 — ellik qo'shuv bir. Bunday ifodalarni ko'paytirish uchun tayyor formulalar bor. Ularni bilsangiz, ko'p hisoblarni bir zumda bajarasiz.`,
          board: [
            { type: 'write', text: r`$101^2 = (100 + 1)^2$` },
            { type: 'write', text: r`$49 \cdot 51 = (50 - 1)(50 + 1)$` },
            { type: 'write', text: 'Tayyor formulalar bor!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$(a + b)^2$ ni ikki usulda topamiz.

\textbf{Algebraik usul.} $(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$.

\textbf{Geometrik usul.} Tomoni $a + b$ bo'lgan kvadratni tomonlarini $a$ va $b$ bo'laklarga bo'lib, to'rt qismga ajratamiz: tomoni $a$ bo'lgan kvadrat (yuzi $a^2$), tomoni $b$ bo'lgan kvadrat (yuzi $b^2$) va tomonlari $a$ va $b$ bo'lgan ikkita to'g'ri to'rtburchak (har birining yuzi $ab$). Butun kvadratning yuzi qismlar yuzalarining yig'indisiga teng:
\[ (a + b)^2 = a^2 + 2ab + b^2. \]`,
      steps: [
        {
          say: r`Keling, birinchi formulani o'zimiz topamiz. a qo'shuv b ning kvadrati — bu a qo'shuv b ni o'ziga ko'paytirish. Har bir hadni har bir hadga ko'paytiramiz: a kvadrat, ab, yana ab va b kvadrat. Ikkita ab birlashib, ikki ab bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`(a + b)^2 = (a + b)(a + b)` },
            { type: 'formula', latex: r`= a^2 + ab + ab + b^2` },
            { type: 'formula', latex: r`= a^2 + 2ab + b^2` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi buni chizmada ko'ramiz. Tomoni a qo'shuv b bo'lgan kvadrat chizaman va uni to'rt qismga bo'laman. Qarang: bitta katta kvadrat — a kvadrat, bitta kichik kvadrat — b kvadrat va ikkita bir xil to'g'ri to'rtburchak — har biri ab. Ikkita to'rtburchakni unutmang — o'rta had aynan shu!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [4, -4],
                [4, 4],
                [-4, 4],
              ],
            },
            { type: 'line', from: [1, -4], to: [1, 4], color: RED },
            { type: 'line', from: [-4, 1], to: [4, 1], color: RED },
            { type: 'point', at: [-1.5, -1.5], label: 'a²' },
            { type: 'point', at: [2.5, 2.5], label: 'b²' },
            { type: 'point', at: [-1.5, 2.5], label: 'ab' },
            { type: 'point', at: [2.5, -1.5], label: 'ab' },
            { type: 'write', text: r`Tomon: $a + b$, $\ S = a^2 + 2ab + b^2$`, color: BLUE },
          ],
        },
        {
          say: r`Endi o'zingiz qo'llang: iks qo'shuv uchning kvadrati. Bu yerda a — iks, b — uch. O'rta had ikki karra iks karra uch bo'ladi.`,
          board: [{ type: 'write', text: r`$(x + 3)^2 = \ ?$`, color: RED }],
          check: {
            question: r`$(x + 3)^2$ ni ko'phad shaklida yozing.`,
            choices: [r`$x^2 + 9$`, r`$x^2 + 3x + 9$`, r`$x^2 + 6x + 9$`, r`$x^2 + 6x + 6$`],
            answerIndex: 2,
            explanation: r`$x^2 + 2 \cdot x \cdot 3 + 3^2 = x^2 + 6x + 9$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[qisqa ko'paytirish formulalari]
Istalgan $a$ va $b$ uchun:
\begin{align*}
(a + b)^2 &= a^2 + 2ab + b^2, \\
(a - b)^2 &= a^2 - 2ab + b^2, \\
(a - b)(a + b) &= a^2 - b^2, \\
a^3 + b^3 &= (a + b)(a^2 - ab + b^2), \\
a^3 - b^3 &= (a - b)(a^2 + ab + b^2), \\
(a + b)^3 &= a^3 + 3a^2b + 3ab^2 + b^3, \\
(a - b)^3 &= a^3 - 3a^2b + 3ab^2 - b^3.
\end{align*}
\end{theorem}
\begin{proof}
Har bir formula o'ng yoki chap tomonni ko'paytirib ochish bilan tekshiriladi. Masalan,
\[ (a - b)(a + b) = a^2 + ab - ab - b^2 = a^2 - b^2, \]
\[ (a - b)(a^2 + ab + b^2) = a^3 + a^2b + ab^2 - a^2b - ab^2 - b^3 = a^3 - b^3. \]
$(a - b)^2$ formulasi $(a + b)^2$ dan $b$ ni $-b$ ga almashtirib olinadi.
\end{proof}`,
      steps: [
        {
          say: r`Endi barcha formulalarni yozamiz. Birinchisi — yig'indi kvadrati, uni hozir topdik. Ikkinchisi — ayirma kvadrati: farqi faqat o'rta hadning ishorasida. U birinchisidan b ni minus b ga almashtirib olinadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qisqa ko‘paytirish formulalari', color: BLUE },
            { type: 'formula', latex: r`(a + b)^2 = a^2 + 2ab + b^2` },
            { type: 'formula', latex: r`(a - b)^2 = a^2 - 2ab + b^2` },
          ],
        },
        {
          say: r`Uchinchisi — kvadratlar ayirmasi. a ayiruv b karra a qo'shuv b ni ochsak, ikkita o'rta had — plyus ab va minus ab — bir-birini yo'qotadi. Faqat a kvadrat ayiruv b kvadrat qoladi. Bu formula juda ko'p ishlatiladi, uni ramkaga olamiz.`,
          board: [
            { type: 'formula', latex: r`(a - b)(a + b) = a^2 + ab - ab - b^2` },
            { type: 'formula', latex: r`(a - b)(a + b) = a^2 - b^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Yana ikkita formula — kublar yig'indisi va ayirmasi. Ularni ham ochib tekshirish mumkin: ayirma uchun barcha o'rta hadlar yo'qolib, faqat a kub ayiruv b kub qoladi. Yig'indi va ayirma kubini ham shu yerga yozib qo'yamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`a^3 - b^3 = (a - b)(a^2 + ab + b^2)` },
            { type: 'formula', latex: r`a^3 + b^3 = (a + b)(a^2 - ab + b^2)` },
            { type: 'formula', latex: r`(a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3` },
          ],
        },
        {
          say: r`Tekshiramiz: ikki iks ayiruv besh karra ikki iks qo'shuv besh. Bu qaysi formula? To'g'ri — kvadratlar ayirmasi. a — ikki iks, b — besh.`,
          board: [{ type: 'write', text: r`$(2x - 5)(2x + 5) = \ ?$`, color: RED }],
          check: {
            question: r`$(2x - 5)(2x + 5)$ nimaga teng?`,
            choices: [r`$4x^2 - 25$`, r`$2x^2 - 25$`, r`$4x^2 - 20x - 25$`, r`$4x^2 + 25$`],
            answerIndex: 0,
            explanation: r`$(2x)^2 - 5^2 = 4x^2 - 25$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item Ifodada formulaning qaysi biri «yashiringanini» aniqlang.
\item $a$ va $b$ nimaga tengligini alohida yozing (ular son, harf yoki birhad bo'lishi mumkin).
\item Formulaga qo'ying; birhadni kvadratga ko'targanda koeffitsiyent ham kvadratga ko'tariladi: $(3x)^2 = 9x^2$.
\end{enumerate}
\end{rule}
Formulalar \textbf{o'ngdan chapga} ham o'qiladi — bu ko'phadni ko'paytuvchilarga ajratish:
\[ x^2 - 10x + 25 = x^2 - 2 \cdot x \cdot 5 + 5^2 = (x - 5)^2. \]
\begin{example}
$(3x - 2y)^2 = (3x)^2 - 2 \cdot 3x \cdot 2y + (2y)^2 = 9x^2 - 12xy + 4y^2$.
\end{example}`,
      steps: [
        {
          say: r`Formulani to'g'ri qo'llashning siri — a va b ni aniq belgilash. Uch iks ayiruv ikki igrekning kvadrati: a — uch iks, b — ikki igrek. Har birini alohida yozib, keyin formulaga qo'yamiz. Diqqat: uch iksning kvadrati — to'qqiz iks kvadrat, uch iks kvadrat emas!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(3x - 2y)^2$: $\ a = 3x$, $\ b = 2y$`, color: BLUE },
            { type: 'formula', latex: r`= (3x)^2 - 2 \cdot 3x \cdot 2y + (2y)^2` },
            { type: 'formula', latex: r`= 9x^2 - 12xy + 4y^2` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Eng muhim mahorat — formulani teskari o'qish. Iks kvadrat ayiruv o'n iks qo'shuv yigirma besh. Birinchi had — iksning kvadrati, oxirgisi — beshning kvadrati, o'rtadagi o'n iks esa ikki karra iks karra besh. Demak bu iks ayiruv beshning kvadrati!`,
          board: [
            { type: 'write', text: "O'ngdan chapga — ko'paytuvchilarga ajratish", color: RED },
            { type: 'formula', latex: r`x^2 - 10x + 25 = x^2 - 2 \cdot x \cdot 5 + 5^2` },
            { type: 'formula', latex: r`= (x - 5)^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz: iks kvadrat ayiruv qirq to'qqizni ko'paytuvchilarga ajrating. Qirq to'qqiz qaysi sonning kvadrati?`,
          board: [{ type: 'write', text: r`$x^2 - 49 = \ ?$`, color: RED }],
          check: {
            question: r`$x^2 - 49$ ni ko'paytuvchilarga ajrating.`,
            choices: [
              r`$(x - 7)^2$`,
              r`$(x - 7)(x + 7)$`,
              r`$(x - 49)(x + 1)$`,
              r`$(x - 7)(x - 7)$`,
            ],
            answerIndex: 1,
            explanation: r`$49 = 7^2$, kvadratlar ayirmasi: $x^2 - 7^2 = (x - 7)(x + 7)$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$101^2$ va $49 \cdot 51$ ni hisoblang.
\end{example}
\begin{solution}
$101^2 = (100 + 1)^2 = 10\,000 + 200 + 1 = 10\,201$; $\quad 49 \cdot 51 = (50 - 1)(50 + 1) = 2\,500 - 1 = 2\,499$.
\end{solution}
\begin{example}
Soddalashtiring: $(x + 4)^2 - (x - 4)^2$.
\end{example}
\begin{solution}
$(x^2 + 8x + 16) - (x^2 - 8x + 16) = 16x$.
\end{solution}
\begin{example}
Ko'paytuvchilarga ajrating: $9a^2 - 12ab + 4b^2$ va $8x^3 - 1$.
\end{example}
\begin{solution}
$9a^2 - 12ab + 4b^2 = (3a)^2 - 2 \cdot 3a \cdot 2b + (2b)^2 = (3a - 2b)^2$.
$8x^3 - 1 = (2x)^3 - 1^3 = (2x - 1)(4x^2 + 2x + 1)$.
\end{solution}
\begin{example}[imtihon darajasi]
$a + b = 7$, $ab = 10$. $a^2 + b^2$ ni toping.
\end{example}
\begin{solution}
$(a + b)^2 = a^2 + 2ab + b^2$, shuning uchun $a^2 + b^2 = (a + b)^2 - 2ab = 49 - 20 = 29$. (Tekshiruv: $a = 2$, $b = 5$: $4 + 25 = 29$.)
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Avval darsimiz boshidagi savollar. Bir yuz birning kvadrati — yuz qo'shuv birning kvadrati: o'n ming, qo'shuv ikki yuz, qo'shuv bir — o'n ming ikki yuz bir. Qirq to'qqiz karra ellik bir — kvadratlar ayirmasi: ikki ming besh yuz ayiruv bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $101^2 = (100 + 1)^2 = 10\,000 + 200 + 1$`, color: BLUE },
            { type: 'write', text: r`$= 10\,201$`, color: GREEN },
            { type: 'write', text: r`$49 \cdot 51 = 50^2 - 1^2 = 2\,499$`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz og'zaki hisoblang: to'qson to'qqizning kvadrati. Bu yuz ayiruv bir — ayirma kvadrati formulasi.`,
          board: [{ type: 'write', text: r`$99^2 = (100 - 1)^2 = \ ?$`, color: RED }],
          check: {
            question: r`$99^2$ nimaga teng?`,
            choices: ['$9\\,801$', '$9\\,999$', '$9\\,901$', '$9\\,981$'],
            answerIndex: 0,
            explanation: r`$(100 - 1)^2 = 10\,000 - 200 + 1 = 9\,801$.`,
          },
        },
        {
          say: r`Ikkinchi misol — soddalashtirish. Iks qo'shuv to'rtning kvadratidan iks ayiruv to'rtning kvadratini ayiramiz. Ikkalasini ochamiz va ikkinchi qavs oldidagi minusni unutmaymiz: kvadratlar va sonlar yo'qoladi, faqat o'n olti iks qoladi.`,
          board: [
            { type: 'write', text: r`2) $(x + 4)^2 - (x - 4)^2$`, color: BLUE },
            { type: 'write', text: r`$= (x^2 + 8x + 16) - (x^2 - 8x + 16)$` },
            { type: 'write', text: r`$= x^2 + 8x + 16 - x^2 + 8x - 16 = 16x$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — ko'paytuvchilarga ajratish. To'qqiz a kvadrat — uch a ning kvadrati, to'rt b kvadrat — ikki b ning kvadrati, o'n ikki ab esa ikki karra uch a karra ikki b. Demak, ayirma kvadrati. Sakkiz iks kub ayiruv bir — kublar ayirmasi, chunki sakkiz iks kub — ikki iksning kubi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $9a^2 - 12ab + 4b^2 = (3a - 2b)^2$`, color: GREEN },
            { type: 'write', text: r`$8x^3 - 1 = (2x)^3 - 1^3$`, color: BLUE },
            { type: 'formula', latex: r`= (2x - 1)(4x^2 + 2x + 1)` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. a qo'shuv b — yetti, ab — o'n. a kvadrat qo'shuv b kvadratni toping. a va b ni topmasdan ham bo'ladi! Yig'indi kvadrati formulasidan a kvadrat qo'shuv b kvadrat — bu yig'indi kvadratidan ikki ab ni ayirganiga teng: qirq to'qqiz ayiruv yigirma — yigirma to'qqiz.`,
          board: [
            { type: 'write', text: r`4) $a + b = 7$, $\ ab = 10$, $\ a^2 + b^2 = ?$`, color: BLUE },
            { type: 'formula', latex: r`a^2 + b^2 = (a + b)^2 - 2ab = 49 - 20 = 29` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi o'xshash masalani o'zingiz yeching, lekin bu safar ayirma berilgan: a ayiruv b — uch, ab — to'rt. Qaysi formulani olasiz?`,
          board: [
            { type: 'write', text: r`$a - b = 3$, $\ ab = 4$, $\ a^2 + b^2 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$a - b = 3$, $ab = 4$ bo'lsa, $a^2 + b^2$ nechaga teng?`,
            choices: ['$1$', '$9$', '$17$', '$13$'],
            answerIndex: 2,
            explanation: r`$(a - b)^2 = a^2 - 2ab + b^2$, demak $a^2 + b^2 = 9 + 2 \cdot 4 = 17$ (masalan, $a = 4$, $b = 1$).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$(a + b)^2 = a^2 + b^2$ \emph{noto'g'ri} — o'rta had $2ab$ yo'qolgan. Sonlarda tekshiramiz: $(3 + 4)^2 = 49$, lekin $3^2 + 4^2 = 25$.
\end{remark}
\begin{remark}[2-xato]
Birhadni kvadratga ko'targanda koeffitsiyentni unutish: $(2x)^2 = 2x^2$ \emph{noto'g'ri}, to'g'risi $4x^2$. Shuning uchun $(2x + 1)^2 = 4x^2 + 4x + 1$.
\end{remark}
\begin{remark}[3-xato]
$(a - b)^2 = a^2 - 2ab - b^2$ yoki $a^2 - b^2$ \emph{noto'g'ri}: oxirgi had $b^2$ doim musbat. To'g'risi: $(x - 3)^2 = x^2 - 6x + 9$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Eng mashhuri — yig'indi kvadratini kvadratlar yig'indisi deb yozish. Chizmamizni eslang: ikkita to'rtburchak tushib qoldi! Sonlarda tekshirish oson: uch qo'shuv to'rtning kvadrati — qirq to'qqiz, kvadratlar yig'indisi esa yigirma besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(a + b)^2 = a^2 + b^2$ ✗`, color: RED },
            { type: 'write', text: r`$(3 + 4)^2 = 49 \ne 9 + 16 = 25$`, color: RED },
            { type: 'write', text: r`$(a + b)^2 = a^2 + 2ab + b^2$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: ikki iksning kvadratini ikki iks kvadrat deb yozish. Kvadratga koeffitsiyent ham ko'tariladi: to'rt iks kvadrat. Uchinchi xato — ayirma kvadratida oxirgi hadni minus bilan yozish. b kvadrat doim plyus, chunki minus b ning kvadrati ham musbat.`,
          board: [
            { type: 'write', text: r`$(2x)^2 = 2x^2$ ✗ $\quad (2x)^2 = 4x^2$ ✓`, color: RED },
            { type: 'write', text: r`$(a - b)^2 = a^2 - 2ab - b^2$ ✗`, color: RED },
            { type: 'write', text: r`$(a - b)^2 = a^2 - 2ab + b^2$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks ayiruv uchning kvadrati uchun qaysi yozuv to'g'ri? Uchta xatoni ham eslang.`,
          board: [{ type: 'write', text: r`$(x - 3)^2 = \ ?$`, color: RED }],
          check: {
            question: r`$(x - 3)^2$ ning to'g'ri yoyilmasi qaysi?`,
            choices: [r`$x^2 - 9$`, r`$x^2 - 6x - 9$`, r`$x^2 + 9$`, r`$x^2 - 6x + 9$`],
            answerIndex: 3,
            explanation: r`$x^2 - 2 \cdot x \cdot 3 + 3^2 = x^2 - 6x + 9$: o'rta had bor, oxirgi had musbat.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $(a \pm b)^2 = a^2 \pm 2ab + b^2$ — o'rta hadni unutmang.
\item $a^2 - b^2 = (a - b)(a + b)$.
\item $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$, $\ (a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3$.
\item Formulalar ikki tomonga o'qiladi: qavslarni ochish va ko'paytuvchilarga ajratish.
\item $a^2 + b^2 = (a + b)^2 - 2ab$ — imtihonlarda tez-tez kerak bo'ladi.
\end{itemize}
\textbf{Keyingi mavzular:} ko'phadlarni ko'paytuvchilarga ajratish, algebraik kasrlarni qisqartirish, 8-sinfda kvadrat tenglama va to'la kvadrat ajratish — hammasi shu formulalarga tayanadi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Yig'indi va ayirma kvadratida o'rta had ikki ab — uni hech qachon unutmang. Kvadratlar ayirmasi ikki qavsning ko'paytmasiga teng. Formulalar ikki tomonga ishlaydi: qavsni ochish uchun ham, ko'paytuvchilarga ajratish uchun ham.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`(a \pm b)^2 = a^2 \pm 2ab + b^2` },
            { type: 'formula', latex: r`a^2 - b^2 = (a - b)(a + b)` },
            { type: 'formula', latex: r`a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu formulalar keyingi yillarda har kuni kerak bo'ladi: algebraik kasrlarni qisqartirishda, kvadrat tenglamada to'la kvadrat ajratishda, hatto trigonometriyada ham. Ularni yod oling va har birini chizma yoki ko'paytirish orqali tekshira olishni o'rganing. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: ajratish, algebraik kasrlar' },
            { type: 'formula', latex: r`x^2 + 6x + 5 = (x + 3)^2 - 4` },
          ],
        },
      ],
    },
  ],
};
