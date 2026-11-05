import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 11-sinf. Tushuncha darsi: hodisalar ustida amallar, ehtimollarni qo'shish va ko'paytirish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s4',
  conceptId: 'g11-probability-theory',
  locale: 'uz',
  grade: 11,
  plan: {
    title: 'Hodisalar ustida amallar: qarama-qarshi hodisa, qo‘shish va ko‘paytirish',
    objectives: [
      'Qarama-qarshi hodisa, hodisalar yig‘indisi va ko‘paytmasini tushuntira oladi',
      'P(Ā) = 1 − P(A) va P(A + B) = P(A) + P(B) − P(AB) formulalarini isbotlay oladi',
      'Erkli hodisalar uchun P(AB) = P(A) · P(B) dan foydalana oladi',
      '«Kamida bitta» masalalarini qarama-qarshi hodisa orqali yecha oladi',
      'Qaytarmasdan tanlashda ehtimollarni to‘g‘ri ko‘paytira oladi',
    ],
    prerequisites: [
      'Ehtimollikning klassik ta’rifi',
      'Kombinatorika: ko‘paytirish qoidasi',
      'Kasrlar ustida amallar',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: klassik ta’rif',
        goal: 'P(A) = m/n va teng imkoniyatli natijalarni yangilash',
        keyPoints: [
          'P(A) = m/n, 0 ≤ P(A) ≤ 1',
          'Kubik: P(juft) = 3/6',
          'Ikki tanga: GG, GR, RG, RR',
        ],
        exampleIdeas: ['P(ikkala tanga gerb) = 1/4'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'De Mere garovi',
        goal: 'Natijalarni sanash qiyin bo‘lganda qoidalar kerakligini ko‘rsatish',
        keyPoints: ['Kubik 4 marta: kamida bitta 6 — garov foydalimi?', '6⁴ = 1296 natija'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Hodisalarni rasmda ko‘ramiz',
        goal: 'Venn diagrammasida yig‘indi, ko‘paytma va qarama-qarshi hodisani ko‘rish',
        keyPoints: [
          'A = {2, 4, 6}, B = {4, 5, 6}',
          'A + B = {2, 4, 5, 6}: 4/6, lekin 3/6 + 3/6 = 1',
          '{4, 6} ikki marta sanaldi',
          'Ā = {1, 3, 5}',
        ],
        exampleIdeas: ['P(«6 emas») = 5/6'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Qo‘shish va ko‘paytirish teoremalari',
        goal: 'Ta’riflar; uch formulani sanash orqali isbotlash',
        keyPoints: [
          'P(Ā) = 1 − P(A)',
          'P(A + B) = P(A) + P(B) − P(AB)',
          'Birgalikda bo‘lmagan: P(A + B) = P(A) + P(B)',
          'Erkli: P(AB) = P(A) · P(B) — 6 × 6 jadval',
        ],
        exampleIdeas: ['1-kubikda juft, 2-sida 6: 1/12'],
      },
      {
        id: 'method',
        kind: 'method',
        title: '«Kamida bitta» va usul tanlash',
        goal: 'P(kamida bitta) = 1 − q₁q₂…qₙ; qaysi qoidani tanlash',
        keyPoints: [
          'Hodisalarni nomlash',
          'Birgalikda emasmi? Erklimi?',
          '«Kamida bitta» → qarama-qarshi',
          'De Mere: 1 − (5/6)⁴ ≈ 0,518',
        ],
        exampleIdeas: ['0,8 va 0,7 → 0,94'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Qarama-qarshi → qo‘shish → «roppa-rosa bittasi» → De Mere → qaytarmasdan olish',
        keyPoints: [
          '100 bilet, 5 tasi yutuqli',
          'Juft yoki 3 dan katta',
          'Ali 0,9, Vali 0,8: roppa-rosa bittasi',
          '4 marta tashlash',
          '5 qizil, 3 ko‘k: kamida bitta ko‘k',
        ],
        exampleIdeas: ['0,95', '2/3', '0,26', '671/1296', '9/14'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Birgalikdagi hodisalarni qo‘shish, «kamida bitta» ni qo‘shish bilan topish, qaytarmasdan olishda maxrajni kamaytirmaslik',
        keyPoints: [
          '3/6 + 3/6 = 1 ✗',
          '4 · 1/6 = 2/3 ✗ (7 marta — 7/6 > 1!)',
          '5/8 · 5/8 ✗ → 5/8 · 4/7',
        ],
        exampleIdeas: ['2 marta: kamida bitta 6 — 11/36'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Qoidalarni jamlash',
        keyPoints: [
          'P(Ā) = 1 − P(A).',
          'P(A + B) = P(A) + P(B) − P(AB).',
          'Erkli: P(AB) = P(A)P(B); «kamida bitta» = 1 − «hech biri».',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Agar tajribaning $n$ ta teng imkoniyatli natijasidan $m$ tasi $A$ hodisaga qulay bo'lsa, $P(A) = \frac{m}{n}$. Har doim $0 \le P(A) \le 1$: mumkin bo'lmagan hodisa ehtimoli $0$, muqarrar hodisaniki $1$.

Masalan, kubik tashlanganda «juft son tushdi»: $m = 3$ ($2, 4, 6$), $n = 6$, $P = \frac{1}{2}$. Ikki tanga tashlanganda natijalar: GG, GR, RG, RR ($n = 4$).`,
      steps: [
        {
          say: r`Salom! Bugun ehtimollar bilan hisoblashning asosiy qoidalarini o'rganamiz. Avval klassik ta'rifni eslaylik: teng imkoniyatli n ta natijadan m tasi hodisaga qulay bo'lsa, ehtimol — m bo'lingan n. Kubikda juft son: ikki, to'rt, olti — oltidan uch, yarim. Ehtimol doim noldan birgacha.`,
          board: [
            { type: 'write', text: 'Klassik ta’rif', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}, \qquad 0 \le P(A) \le 1` },
            { type: 'box', color: BLUE },
            { type: 'write', text: r`Kubik, «juft»: $\frac{3}{6} = \frac{1}{2}$` },
          ],
        },
        {
          say: r`Ikki tanga tashlasak, natijalar to'rtta: gerb-gerb, gerb-raqam, raqam-gerb, raqam-raqam. Diqqat: gerb-raqam va raqam-gerb — har xil natijalar, chunki tangalar har xil. Aks holda natijalar teng imkoniyatli bo'lmay qoladi.`,
          board: [
            { type: 'write', text: r`Ikki tanga: GG, GR, RG, RR → $n = 4$` },
            { type: 'write', text: 'GR ≠ RG — tangalar har xil!', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Ikki tanga tashlanganda ikkalasida ham gerb tushish ehtimoli nechaga teng?`,
          board: [{ type: 'write', text: r`$P(\text{GG}) = \ ?$`, color: RED }],
          check: {
            question: r`Ikki tanga tashlanganda ikkalasida ham gerb tushish ehtimoli:`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{1}{3}$`, r`$\frac{1}{4}$`, r`$\frac{2}{3}$`],
            answerIndex: 2,
            explanation: r`To'rtta teng imkoniyatli natijadan bittasi — GG: $P = \frac{1}{4}$. ($\frac{1}{3}$ — GR va RG ni bitta natija deb sanash xatosi.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
XVII asrda fransuz zodagoni De Mere shunday garov o'ynagan: kubik $4$ marta tashlanadi; kamida bir marta $6$ tushsa, u yutadi. Bu garov unga foydalimi, ya'ni yutish ehtimoli $\frac{1}{2}$ dan kattami?
\end{example}
Natijalar soni $6^4 = 1296$ — ularni bittalab sanash juda uzoq. «Kamida bir marta» — bir, ikki, uch yoki to'rt marta: hollar ko'p. Hodisalar bilan ishlashning umumiy qoidalari kerak.`,
      steps: [
        {
          say: r`Endi tarixiy masala. O'n yettinchi asrda fransuz zodagoni De Mere shunday garov o'ynagan: kubik to'rt marta tashlanadi, kamida bir marta olti tushsa — u yutadi. Bu garov foydalimi? Ya'ni yutish ehtimoli yarimdan kattami?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'De Mere garovi', color: BLUE },
            { type: 'write', text: r`Kubik $4$ marta: kamida bitta «$6$»`, color: BLUE },
            { type: 'write', text: r`$P > \frac{1}{2}$ ?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`To'g'ridan-to'g'ri sanash qiyin: natijalar olti to'rtinchi darajada — bir ming ikki yuz to'qson olti. Kamida bir marta — bu bir, ikki, uch yoki to'rt marta degani, hollar ko'p. Bizga hodisalarni birlashtirish va ehtimollarni hisoblashning qoidalari kerak. Ularni bugun topamiz va oxirida De Mere savoliga javob beramiz.`,
          board: [
            { type: 'write', text: r`$n = 6^4 = 1296$ — sanash uzoq`, color: GRAY },
            { type: 'write', text: r`«Kamida bitta» = $1$, $2$, $3$ yoki $4$ marta`, color: GRAY },
            { type: 'write', text: 'Hodisalar bilan hisoblash qoidalari kerak', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Kubik tashlanadi. $A$ — «juft son tushdi» $= \{2, 4, 6\}$, $B$ — «$3$ dan katta son tushdi» $= \{4, 5, 6\}$.
\begin{itemize}
\item «$A$ yoki $B$» $= \{2, 4, 5, 6\}$: $P = \frac{4}{6}$. Lekin $P(A) + P(B) = \frac{3}{6} + \frac{3}{6} = 1$ — ortiqcha! $4$ va $6$ ikki marta sanaldi.
\item «$A$ va $B$» $= \{4, 6\}$: $P = \frac{2}{6}$. To'g'ri hisob: $\frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6}$.
\item «$A$ emas» $= \{1, 3, 5\}$: $P = \frac{3}{6} = 1 - P(A)$.
\end{itemize}`,
      steps: [
        {
          say: r`Keling, kubikda rasm chizib ko'ramiz. To'rtburchak — barcha natijalar, bir dan oltigacha. Chap doira — A hodisa, juft son: ikki, to'rt, olti. O'ng doira — B hodisa, uchdan katta son: to'rt, besh, olti. To'rt va olti ikkala doirada ham bor — ular kesishmada. Bir va uch hech qaysi doirada yo'q.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -5],
                [7, -5],
                [7, 3],
                [-7, 3],
              ],
            },
            { type: 'circle', center: [-1.5, -1], r: 3 },
            { type: 'circle', center: [1.5, -1], r: 3 },
            { type: 'point', at: [-4.5, 2.2], label: 'A' },
            { type: 'point', at: [4.5, 2.2], label: 'B' },
            { type: 'point', at: [-3, -1], label: '2' },
            { type: 'point', at: [0, -0.2], label: '4' },
            { type: 'point', at: [0, -1.8], label: '6' },
            { type: 'point', at: [3, -1], label: '5' },
            { type: 'point', at: [-6, -4], label: '1' },
            { type: 'point', at: [6, -4], label: '3' },
            { type: 'write', text: r`$A$ — juft, $\ B$ — «$> 3$»`, color: BLUE },
          ],
        },
        {
          say: r`Endi «A yoki B» hodisa — ikkala doiraning birlashmasi: ikki, to'rt, besh, olti — oltidan to'rt. Agar ehtimollarni shunchaki qo'shsak: oltidan uch qo'shuv oltidan uch — bir chiqadi, bu noto'g'ri! Sabab rasmda ko'rinib turibdi: to'rt va olti ikki marta sanaldi. Kesishma ehtimolini — oltidan ikkini — bir marta ayirsak, to'g'ri javob chiqadi. «A emas» esa doiradan tashqari hamma narsa: bir, uch, besh — bir ayiruv P A.`,
          board: [
            { type: 'write', text: r`«$A$ yoki $B$»: $\{2, 4, 5, 6\}$, $\ P = \frac{4}{6}$` },
            {
              type: 'write',
              text: r`$\frac{3}{6} + \frac{3}{6} = 1$ ✗ — $\{4, 6\}$ ikki marta`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6}$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: r`«$A$ emas»: $\{1, 3, 5\}$, $\ P = 1 - \frac{3}{6}$` },
          ],
        },
        {
          say: r`Endi o'zingiz. Kubik tashlanganda «olti tushmadi» hodisasining ehtimoli nechaga teng? Teskari hodisa orqali o'ylang.`,
          board: [{ type: 'write', text: r`$P$(«$6$ emas») $= \ ?$`, color: RED }],
          check: {
            question: r`Kubik tashlanganda $6$ tushmaslik ehtimoli:`,
            choices: [r`$\frac{1}{6}$`, r`$\frac{5}{6}$`, r`$\frac{1}{5}$`, '$1$'],
            answerIndex: 1,
            explanation: r`$P(\bar{A}) = 1 - P(A) = 1 - \frac{1}{6} = \frac{5}{6}$ — natijalar $1, 2, 3, 4, 5$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
\begin{itemize}
\item $\bar{A}$ — $A$ ga \textbf{qarama-qarshi} hodisa: «$A$ ro'y bermadi».
\item $A + B$ — hodisalar \textbf{yig'indisi}: «$A$ yoki $B$ (yoki ikkalasi) ro'y berdi».
\item $AB$ — hodisalar \textbf{ko'paytmasi}: «$A$ ham, $B$ ham ro'y berdi».
\item $A$ va $B$ \textbf{birgalikda bo'lmagan}, agar $AB$ — mumkin bo'lmagan hodisa.
\item $A$ va $B$ \textbf{erkli}, agar biri ro'y berishi ikkinchisining ehtimoliga ta'sir qilmasa; bunda $P(AB) = P(A) \cdot P(B)$.
\end{itemize}
\end{definition}
\begin{theorem}
\[ P(\bar{A}) = 1 - P(A), \qquad P(A + B) = P(A) + P(B) - P(AB). \]
Birgalikda bo'lmagan hodisalar uchun $P(A + B) = P(A) + P(B)$.
\end{theorem}
\begin{proof}
$A$ ga $m$ natija qulay bo'lsa, $\bar{A}$ ga qolgan $n - m$ ta: $P(\bar{A}) = \frac{n - m}{n} = 1 - \frac{m}{n}$. $\ A + B$ ga qulay natijalarni sanaymiz: $m_A + m_B$ yig'indida $AB$ ga qulay $m_{AB}$ natija ikki marta sanalgan, shuning uchun $m_{A+B} = m_A + m_B - m_{AB}$; $n$ ga bo'lamiz.
\end{proof}
\textbf{Ko'paytirish (erkli tajribalar).} Ikki kubik tashlanadi: $6 \cdot 6 = 36$ natija. «Birinchisida juft» ($3$ ta qiymat) va «ikkinchisida $6$» ($1$ ta qiymat) hodisalariga $3 \cdot 1 = 3$ natija qulay: $P = \frac{3}{36} = \frac{3}{6} \cdot \frac{1}{6} = \frac{1}{12}$.`,
      steps: [
        {
          say: r`Endi aniq ta'riflar. A ning qarama-qarshisi — A ustiga chiziq, «A ro'y bermadi». Yig'indi A qo'shuv B — «A yoki B», ikkalasi birga ham bo'lishi mumkin. Ko'paytma A B — «A ham, B ham». Agar A va B birga ro'y bera olmasa, ular birgalikda bo'lmagan hodisalar. Agar biri ikkinchisiga ta'sir qilmasa — erkli hodisalar.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\bar{A}$ — «$A$ emas»`, color: BLUE },
            {
              type: 'write',
              text: r`$A + B$ — «$A$ yoki $B$»; $\ AB$ — «$A$ va $B$»`,
              color: BLUE,
            },
            { type: 'write', text: r`Birgalikda bo'lmagan: $AB$ — mumkin emas` },
            { type: 'write', text: 'Erkli: biri ikkinchisiga ta’sir qilmaydi' },
          ],
        },
        {
          say: r`Teoremalar. Qarama-qarshi hodisa ehtimoli — bir ayiruv P A: A ga m ta natija qulay bo'lsa, qolgan n ayiruv m tasi A emasga qulay. Yig'indi ehtimoli — ehtimollar yig'indisi ayiruv ko'paytma ehtimoli, chunki kesishmadagi natijalar ikki marta sanaladi. Hodisalar birgalikda bo'lmasa, kesishma bo'sh — shunchaki qo'shamiz.`,
          board: [
            { type: 'formula', latex: r`P(\bar{A}) = 1 - P(A)` },
            { type: 'formula', latex: r`P(A + B) = P(A) + P(B) - P(AB)` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`Isbot: $m_{A+B} = m_A + m_B - m_{AB}$, $\ m_{\bar{A}} = n - m$`,
            },
          ],
        },
        {
          say: r`Ko'paytirish qoidasi. Ikki kubik tashlaymiz: o'ttiz olti natija — jadvalning o'ttiz olti katagi. Birinchi kubikda juft son, ikkinchisida olti tushsin. Qulay kataklar: oltinchi qatorda, juft ustunlarda — uchta. Ehtimol o'ttiz oltidan uch. Qarang: bu oltidan uch karra oltidan bir! Kubiklar bir-biriga ta'sir qilmaydi — erkli hodisalar ehtimoli ko'paytiriladi.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-6, -6], to: [-6, 6], color: GRAY },
            { type: 'line', from: [-4, -6], to: [-4, 6], color: GRAY },
            { type: 'line', from: [-2, -6], to: [-2, 6], color: GRAY },
            { type: 'line', from: [0, -6], to: [0, 6], color: GRAY },
            { type: 'line', from: [2, -6], to: [2, 6], color: GRAY },
            { type: 'line', from: [4, -6], to: [4, 6], color: GRAY },
            { type: 'line', from: [6, -6], to: [6, 6], color: GRAY },
            { type: 'line', from: [-6, -6], to: [6, -6], color: GRAY },
            { type: 'line', from: [-6, -4], to: [6, -4], color: GRAY },
            { type: 'line', from: [-6, -2], to: [6, -2], color: GRAY },
            { type: 'line', from: [-6, 0], to: [6, 0], color: GRAY },
            { type: 'line', from: [-6, 2], to: [6, 2], color: GRAY },
            { type: 'line', from: [-6, 4], to: [6, 4], color: GRAY },
            { type: 'line', from: [-6, 6], to: [6, 6], color: GRAY },
            { type: 'point', at: [-5, -6.7], label: '1' },
            { type: 'point', at: [-3, -6.7], label: '2' },
            { type: 'point', at: [-1, -6.7], label: '3' },
            { type: 'point', at: [1, -6.7], label: '4' },
            { type: 'point', at: [3, -6.7], label: '5' },
            { type: 'point', at: [5, -6.7], label: '6' },
            { type: 'point', at: [-6.7, -5], label: '1' },
            { type: 'point', at: [-6.7, -3], label: '2' },
            { type: 'point', at: [-6.7, -1], label: '3' },
            { type: 'point', at: [-6.7, 1], label: '4' },
            { type: 'point', at: [-6.7, 3], label: '5' },
            { type: 'point', at: [-6.7, 5], label: '6' },
            { type: 'point', at: [-3, 5], label: '✓' },
            { type: 'point', at: [1, 5], label: '✓' },
            { type: 'point', at: [5, 5], label: '✓' },
            {
              type: 'formula',
              latex: r`P(AB) = \frac{3 \cdot 1}{6 \cdot 6} = \frac{3}{6} \cdot \frac{1}{6} = P(A) \cdot P(B)`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Jadvalda belgilangan hodisa — birinchi kubikda juft, ikkinchisida olti. Uning ehtimoli nechaga teng?`,
          board: [{ type: 'write', text: r`$P(\text{1-sida juft, 2-sida } 6) = \ ?$`, color: RED }],
          check: {
            question: r`Ikki kubik tashlanganda birinchisida juft son, ikkinchisida $6$ tushish ehtimoli:`,
            choices: [r`$\frac{1}{12}$`, r`$\frac{2}{3}$`, r`$\frac{1}{36}$`, r`$\frac{7}{12}$`],
            answerIndex: 0,
            explanation: r`Erkli hodisalar: $\frac{1}{2} \cdot \frac{1}{6} = \frac{1}{12}$ ($36$ katakdan $3$ tasi). ($\frac{2}{3} = \frac{1}{2} + \frac{1}{6}$ — «va» o'rniga qo'shilgan; $\frac{7}{12} = \frac{1}{2} + \frac{1}{6} - \frac{1}{12}$ — bu «yoki» ehtimoli.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[usulni tanlash]
\begin{enumerate}
\item Hodisalarni nomlang va so'ralgan hodisani ular orqali yozing («va» — ko'paytma, «yoki» — yig'indi, «emas» — qarama-qarshi).
\item «Va» uchun: hodisalar erklimi? Erkli bo'lsa — ko'paytiramiz.
\item «Yoki» uchun: birgalikda bo'lmaganmi? Bo'lmasa — qo'shamiz, aks holda $P(AB)$ ni ayiramiz.
\item «Kamida bitta» — qarama-qarshisi orqali: $P = 1 - P(\text{hech biri}) = 1 - q_1q_2 \cdots q_n$, $\ q_i = 1 - p_i$.
\end{enumerate}
\end{rule}
\textbf{De Mere garovi.} Bir tashlashda $6$ tushmaslik ehtimoli $\frac{5}{6}$, tashlashlar erkli: «to'rt marta ham $6$ tushmadi» ehtimoli $\left(\frac{5}{6}\right)^4 = \frac{625}{1296}$. $\ P(\text{kamida bitta } 6) = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 0{,}518 > \frac{1}{2}$ — garov foydali.`,
      steps: [
        {
          say: r`Endi ish tartibi. Birinchi: hodisalarni nomlaymiz va so'ralganini ular orqali yozamiz: «va» — ko'paytma, «yoki» — yig'indi, «emas» — qarama-qarshi. Ikkinchi: «va» bo'lsa — hodisalar erklimi, tekshiramiz. Uchinchi: «yoki» bo'lsa — birga ro'y bera oladimi? To'rtinchi — eng kuchli hiyla: «kamida bitta» so'zini ko'rsangiz, qarama-qarshisini hisoblang — «hech biri».`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '«va» → ko‘paytma (erkli: P·P)', color: BLUE },
            { type: 'write', text: '«yoki» → yig‘indi (− P(AB))', color: BLUE },
            { type: 'write', text: '«kamida bitta» → 1 − «hech biri»', color: RED },
            { type: 'formula', latex: r`P(\text{kamida bitta}) = 1 - q_1 q_2 \cdots q_n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`De Mere savoliga javob beramiz. Bir tashlashda olti tushmaslik ehtimoli — oltidan besh. Tashlashlar erkli, demak to'rt marta ham olti tushmaslik — oltidan beshning to'rtinchi darajasi, bir ming ikki yuz to'qson oltidan olti yuz yigirma besh. Kamida bitta olti — bir ayiruv shu son: taxminan nol butun mingdan besh yuz o'n sakkiz. Yarimdan katta — De Mere uzoq muddatda yutgan!`,
          board: [
            {
              type: 'formula',
              latex: r`P(\text{hech bir } 6) = \Big(\frac{5}{6}\Big)^4 = \frac{625}{1296}`,
            },
            {
              type: 'formula',
              latex: r`P(\text{kamida bitta } 6) = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 0{,}518`,
            },
            { type: 'write', text: r`$0{,}518 > 0{,}5$ — garov foydali`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz. Ikki mergan nishonga bir-biridan mustaqil o'q uzadi: birinchisi nol butun o'ndan sakkiz, ikkinchisi nol butun o'ndan yetti ehtimol bilan tegizadi. Nishonga kamida bitta o'q tegish ehtimoli nechaga teng?`,
          board: [
            {
              type: 'write',
              text: r`$p_1 = 0{,}8$, $\ p_2 = 0{,}7$: $\ P(\text{kamida bitta}) = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$p_1 = 0{,}8$, $p_2 = 0{,}7$ (erkli). Kamida bitta o'q tegish ehtimoli:`,
            choices: [r`$1{,}5$`, r`$0{,}56$`, r`$0{,}94$`, r`$0{,}06$`],
            answerIndex: 2,
            explanation: r`$1 - 0{,}2 \cdot 0{,}3 = 1 - 0{,}06 = 0{,}94$. ($1{,}5$ — qo'shilgan, ehtimol $1$ dan katta bo'lmaydi; $0{,}56$ — ikkalasi ham tegishi; $0{,}06$ — ikkalasi ham tegmasligi.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Lotereyada $100$ bilet, ulardan $5$ tasi yutuqli. Bitta bilet sotib olindi. Yutmaslik ehtimoli?
\end{example}
\begin{solution}
$P(\bar{A}) = 1 - \frac{5}{100} = 0{,}95$.
\end{solution}
\begin{example}
Kubik tashlanadi. «Juft son yoki $3$ dan katta son» tushish ehtimoli?
\end{example}
\begin{solution}
$P(A + B) = \frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6} = \frac{2}{3}$.
\end{solution}
\begin{example}
Ali imtihondan $0{,}9$, Vali $0{,}8$ ehtimol bilan o'tadi (erkli). Roppa-rosa bittasi o'tish ehtimoli?
\end{example}
\begin{solution}
«Ali o'tdi, Vali o'tmadi» yoki «Ali o'tmadi, Vali o'tdi» — birgalikda bo'lmagan hodisalar: $0{,}9 \cdot 0{,}2 + 0{,}1 \cdot 0{,}8 = 0{,}18 + 0{,}08 = 0{,}26$.
\end{solution}
\begin{example}
De Mere garovi: kubik $4$ marta tashlanadi, kamida bitta $6$.
\end{example}
\begin{solution}
$1 - \left(\frac{5}{6}\right)^4 = \frac{671}{1296} \approx 0{,}518$.
\end{solution}
\begin{example}[imtihon darajasi]
Qutida $5$ ta qizil va $3$ ta ko'k shar bor. Qaytarmasdan $2$ ta shar olinadi. Kamida bittasi ko'k bo'lish ehtimoli?
\end{example}
\begin{solution}
Qarama-qarshi hodisa — «ikkalasi qizil»: $\frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$ (birinchi qizil olingach, $7$ shardan $4$ tasi qizil). $\ P = 1 - \frac{5}{14} = \frac{9}{14}$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: yuzta biletdan beshtasi yutuqli. Yutmaslik — yutishning qarama-qarshisi: bir ayiruv yuzdan besh, nol butun yuzdan to'qson besh. Ikkinchisi — darsning o'rtasidagi kubik: juft yoki uchdan katta. Hodisalar birgalikda — to'rt va olti ikkalasiga ham kiradi. Shuning uchun kesishmani ayiramiz: oltidan to'rt, ya'ni uchdan ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $P(\bar{A}) = 1 - \frac{5}{100} = 0{,}95$`, color: BLUE },
            {
              type: 'write',
              text: r`2) $P(A + B) = \frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{2}{3}$`,
              color: BLUE,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: Ali imtihondan nol butun o'ndan to'qqiz, Vali nol butun o'ndan sakkiz ehtimol bilan o'tadi, ular bir-biriga bog'liq emas. Roppa-rosa bittasi o'tishi — ikki hol: Ali o'tdi va Vali o'tmadi, yoki Ali o'tmadi va Vali o'tdi. Har bir holda ko'paytiramiz, hollar birga bo'la olmaydi — qo'shamiz.`,
          board: [
            {
              type: 'write',
              text: r`3) $P_A = 0{,}9$, $\ P_V = 0{,}8$ — roppa-rosa bittasi`,
              color: BLUE,
            },
            { type: 'formula', latex: r`P = 0{,}9 \cdot 0{,}2 + 0{,}1 \cdot 0{,}8` },
          ],
          check: {
            question: r`Roppa-rosa bittasi imtihondan o'tish ehtimoli:`,
            choices: [r`$0{,}72$`, r`$0{,}98$`, r`$0{,}26$`, r`$1{,}7$`],
            answerIndex: 2,
            explanation: r`$0{,}18 + 0{,}08 = 0{,}26$. ($0{,}72$ — ikkalasi o'tishi, $0{,}98 = 1 - 0{,}1 \cdot 0{,}2$ — kamida bittasi o'tishi.)`,
          },
        },
        {
          say: r`To'rtinchisi — De Mere garovi, endi bilamiz: bir ayiruv oltidan beshning to'rtinchi darajasi, nol butun mingdan besh yuz o'n sakkiz. Qiziq fakt: «kamida bitta» ehtimolni qo'shib topmoqchi bo'lganlar to'rtta oltidan birni qo'shib, uchdan ikki deb o'ylashgan — bu xato, uni keyin ko'ramiz.`,
          board: [
            {
              type: 'write',
              text: r`4) $1 - \left(\frac{5}{6}\right)^4 = \frac{671}{1296} \approx 0{,}518$`,
              color: BLUE,
            },
            { type: 'write', text: r`«$4 \cdot \frac{1}{6} = \frac{2}{3}$» — xato!`, color: RED },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Qutida beshta qizil va uchta ko'k shar. Qaytarmasdan ikkita olamiz. Kamida bittasi ko'k bo'lish ehtimoli? «Kamida bitta» — demak qarama-qarshisi: ikkalasi ham qizil. Birinchisi qizil — sakkizdan besh. Diqqat: shar qaytarilmaydi, ikkinchisi uchun yettita shar qoladi, ulardan to'rttasi qizil.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $5$ qizil, $3$ ko'k, $2$ ta qaytarmasdan`, color: BLUE },
            { type: 'formula', latex: r`P(\text{ikkalasi qizil}) = \frac{5}{8} \cdot \frac{4}{7}` },
          ],
          check: {
            question: r`Kamida bitta ko'k shar chiqish ehtimoli:`,
            choices: [r`$\frac{5}{14}$`, r`$\frac{39}{64}$`, r`$\frac{3}{28}$`, r`$\frac{9}{14}$`],
            answerIndex: 3,
            explanation: r`$\frac{5}{8} \cdot \frac{4}{7} = \frac{5}{14}$, $\ P = 1 - \frac{5}{14} = \frac{9}{14}$. ($\frac{39}{64} = 1 - \left(\frac{5}{8}\right)^2$ — shar qaytarilgandek hisoblangan; $\frac{3}{28} = \frac{3}{8} \cdot \frac{2}{7}$ — ikkalasi ko'k.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Birgalikda bo'ladigan hodisalar ehtimollarini shunchaki qo'shish: «$P(\text{juft yoki} > 3) = \frac{3}{6} + \frac{3}{6} = 1$» — \emph{noto'g'ri}, $P(AB)$ ni ayirish kerak.
\end{remark}
\begin{remark}[2-xato]
«Kamida bitta» ehtimolini qo'shib topish: «$4 \cdot \frac{1}{6} = \frac{2}{3}$» — \emph{noto'g'ri}. $7$ marta tashlasak, $\frac{7}{6} > 1$ chiqardi! To'g'ri yo'l: $1 - \left(\frac{5}{6}\right)^n$.
\end{remark}
\begin{remark}[3-xato]
Qaytarmasdan olishda maxrajni kamaytirmaslik: «$\frac{5}{8} \cdot \frac{5}{8}$» — \emph{noto'g'ri}; birinchi shar olingach, $7$ ta shar va $4$ ta qizil qoladi: $\frac{5}{8} \cdot \frac{4}{7}$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — birgalikda bo'ladigan hodisalarni shunchaki qo'shish. Juft yoki uchdan katta — bir chiqib qoladi, ya'ni muqarrar hodisa, lekin bir tushsa ikkalasi ham bajarilmaydi! Ikkinchi xato — «kamida bitta» ni qo'shib topish. To'rt marta tashlasak — uchdan ikki, yetti marta tashlasak — oltidan yetti, birdan katta! Bu bema'ni, demak usul noto'g'ri.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{3}{6} + \frac{3}{6} = 1$ ✗ (birgalikda!)`, color: RED },
            { type: 'write', text: r`$7 \cdot \frac{1}{6} = \frac{7}{6} > 1$ ✗`, color: RED },
            { type: 'underline', color: RED },
            {
              type: 'write',
              text: r`«Kamida bitta» $= 1 - \left(\frac{5}{6}\right)^n$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — qaytarmasdan olishda maxrajni kamaytirmaslik. Birinchi qizil shar olingach, qutida yettita shar qoladi, qizillari to'rtta. Ikkinchi ko'paytuvchi — yettidan to'rt, sakkizdan besh emas. Hodisalar erkli emas: birinchi natija ikkinchisiga ta'sir qiladi.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{5}{8} \cdot \frac{5}{8}$ ✗ $\quad$ $\frac{5}{8} \cdot \frac{4}{7}$ ✓`,
              color: BLUE,
            },
            { type: 'write', text: 'Qaytarmasdan — erkli emas!', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Kubik ikki marta tashlanadi. Kamida bir marta olti tushish ehtimoli nechaga teng?`,
          board: [
            { type: 'write', text: r`$2$ marta: $\ P(\text{kamida bitta } 6) = \ ?$`, color: RED },
          ],
          check: {
            question: r`Kubik $2$ marta tashlanganda kamida bir marta $6$ tushish ehtimoli:`,
            choices: [r`$\frac{1}{3}$`, r`$\frac{11}{36}$`, r`$\frac{1}{36}$`, r`$\frac{25}{36}$`],
            answerIndex: 1,
            explanation: r`$1 - \left(\frac{5}{6}\right)^2 = 1 - \frac{25}{36} = \frac{11}{36}$. ($\frac{1}{3} = \frac{1}{6} + \frac{1}{6}$ — «$66$» natijasi ikki marta sanalgan; $\frac{25}{36}$ — hech bir $6$ tushmasligi.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $P(\bar{A}) = 1 - P(A)$.
\item $P(A + B) = P(A) + P(B) - P(AB)$; birgalikda bo'lmagan hodisalar uchun $P(A + B) = P(A) + P(B)$.
\item Erkli hodisalar: $P(AB) = P(A) \cdot P(B)$; qaytarmasdan olishda ikkinchi ehtimol o'zgaradi.
\item «Kamida bitta» $= 1 - $ «hech biri» $= 1 - q_1q_2 \cdots q_n$.
\end{itemize}
\textbf{Keyingi mavzular:} Bernulli formulasi, to'la ehtimol formulasi, tasodifiy miqdorlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Qarama-qarshi hodisa ehtimoli — bir ayiruv P A. «Yoki» uchun ehtimollarni qo'shamiz va kesishmani ayiramiz; birgalikda bo'lmasa — shunchaki qo'shamiz. «Va» uchun erkli hodisalarda ko'paytiramiz. «Kamida bitta» — har doim qarama-qarshisi orqali: bir ayiruv «hech biri».`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`P(\bar{A}) = 1 - P(A), \qquad P(A + B) = P(A) + P(B) - P(AB)`,
            },
            { type: 'formula', latex: r`P(AB) = P(A) \cdot P(B) \ \ (\text{erkli})` },
            { type: 'box', color: RED },
            { type: 'write', text: '«Kamida bitta» = 1 − «hech biri»', color: GREEN },
          ],
        },
        {
          say: r`Ehtimollar nazariyasi aynan De Mere kabi savollardan boshlangan — Paskal va Ferma ularni yozishmalarda hal qilishgan. Bugun u sug'urta, tibbiyot va sun'iy intellektning asosi. Masalada avval «va», «yoki», «kamida» so'zlarini toping — ular qaysi qoidani tanlashni aytadi. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: Bernulli formulasi, to‘la ehtimol' },
            { type: 'write', text: '«va», «yoki», «kamida» — qoidani tanlang', color: GREEN },
          ],
        },
      ],
    },
  ],
};
