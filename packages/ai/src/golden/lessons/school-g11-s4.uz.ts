import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
/** Ikki o'yin soqqasi natijalari jadvali: 6 × 6 katak (ustun — 1-soqqa, qator — 2-soqqa). */
const diceGrid = () =>
  [-6, -4, -2, 0, 2, 4, 6].flatMap((t) => [
    { type: 'line' as const, from: [t, -6] as P, to: [t, 6] as P, color: GRAY },
    { type: 'line' as const, from: [-6, t] as P, to: [6, t] as P, color: GRAY },
  ]);
/** (i; j) katak markazidagi belgi. */
const mark = (i: number, j: number) => ({
  type: 'circle' as const,
  center: [-7 + 2 * i, -7 + 2 * j] as P,
  r: 0.5,
});

/** 11-sinf. Ehtimollar nazariyasi elementlari va tanlanma bo'yicha xulosa — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s4',
  locale: 'uz',
  grade: 11,
  plan: {
    title: 'Ehtimollik va statistika: hodisalar, Bernulli formulasi, tanlanma',
    objectives: [
      "Ehtimollikning klassik ta'rifini qo'llay oladi va natijalar sonini kombinatorika bilan hisoblay oladi",
      "Qarama-qarshi, birgalikda bo'lmagan va erkli hodisalar uchun qo'shish va ko'paytirish qoidalarini qo'llay oladi",
      '«Kamida bitta» masalalarini qarama-qarshi hodisa orqali yecha oladi',
      'Bernulli formulasi va to‘la ehtimol formulasini qo‘llay oladi',
      "Tasodifiy tanlanma bo'yicha to'plam haqida baho bera oladi va xatolik chegarasini talqin qila oladi",
    ],
    prerequisites: [
      'Kombinatorika: n!, guruhlashlar soni C_n^k',
      'Kasrlar va foizlar bilan amallar',
      'Ehtimollik haqida dastlabki tushuncha (6–9-sinflar)',
    ],
    durationMin: 45,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: kombinatorika',
        goal: 'Guruhlashlar sonini hisoblashni yangilash',
        keyPoints: ['n! = 1 · 2 · … · n', 'C_n^k = n!/(k!(n − k)!)', 'C_5^2 = 10'],
        exampleIdeas: ['C_6^2 = 15'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ehtimollikning klassik ta'rifi",
        goal: 'Teng imkoniyatli natijalar, qulay natijalar va P(A) = m/n',
        keyPoints: [
          'Elementar hodisalar teng imkoniyatli bo‘lishi shart',
          'P(A) = m/n, 0 ≤ P(A) ≤ 1',
          'Ikki soqqa: 36 ta natija, yig‘indi 7 — 6 ta',
        ],
        exampleIdeas: ['P(yig‘indi 7) = 1/6', 'P(yig‘indi 8) = 5/36'],
      },
      {
        id: 'rules',
        kind: 'theorem',
        title: 'Hodisalar ustida amallar',
        goal: "Qarama-qarshi hodisa, qo'shish va ko'paytirish qoidalari, «kamida bitta»",
        keyPoints: [
          'P(Ā) = 1 − P(A)',
          "Birgalikda bo'lmagan: P(A + B) = P(A) + P(B); umumiy holda − P(AB)",
          'Erkli: P(AB) = P(A)P(B)',
          '«Kamida bitta»: 1 − q_1 q_2 … q_n',
        ],
        exampleIdeas: ['0,8 va 0,7: kamida bittasi tegadi — 0,94'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Qaytarmasdan tanlash',
        goal: 'Qaytarmasdan olishda ehtimollikni ikki usulda hisoblash',
        keyPoints: ['Ketma-ket: r/n · (r − 1)/(n − 1)', 'Kombinatorika: C_r^2 / C_n^2'],
        exampleIdeas: ['5 qizil, 3 ko‘k: ikkalasi qizil — 5/14', 'ikkalasi ko‘k — 3/28'],
      },
      {
        id: 'bernoulli',
        kind: 'theorem',
        title: 'Bernulli formulasi',
        goal: 'n ta erkli sinovda roppa-rosa k marta muvaffaqiyat ehtimoli',
        keyPoints: [
          'P_n(k) = C_n^k p^k q^(n−k), q = 1 − p',
          'C_n^k — muvaffaqiyatlar o‘rinlarini tanlash usullari',
        ],
        exampleIdeas: ['tanga 4 marta, 2 ta gerb: 3/8', 'soqqa 3 marta, roppa-rosa bitta 6: 25/72'],
      },
      {
        id: 'inference',
        kind: 'discover',
        title: "Tanlanma bo'yicha xulosa va xatolik chegarasi",
        goal: "Tasodifiy tanlanmadagi ulush orqali to'plamni baholash va xatolik chegarasini talqin qilish",
        keyPoints: [
          'Nisbiy chastota ehtimollikka yaqinlashadi',
          "Baho = ulush × to'plam hajmi",
          'Xatolik chegarasi ±m: haqiqiy qiymat ehtimol [p̂ − m; p̂ + m] da',
          'Tanlanma kattalashsa, m kichrayadi',
        ],
        exampleIdeas: ['2000 o‘quvchi, 80 tadan 24 tasi: 600, ±5% → 500…700'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Zinapoya: klassik ta'rif → kombinatorika → to'la ehtimol → Bernulli → statistik xulosa",
        keyPoints: [
          "3 ga yoki 5 ga bo'linadigan son",
          'Lotereya: kamida bitta yutuq',
          "To'la ehtimol formulasi (daraxt)",
          'Bernulli: kamida 2 ta tegish',
          "So'rovnoma va xatolik chegarasi",
        ],
        exampleIdeas: [
          '1…30: 7/15',
          '10 bilet, 3 yutuqli, 2 ta olinadi: 8/15',
          '0,6 · 0,02 + 0,4 · 0,05 = 0,032',
          'p = 0,6, n = 3, k ≥ 2: 0,648',
          '400 kishi, 52% ± 5%: ko‘pchilik deb aytib bo‘lmaydi',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Imtihonda ko'p uchraydigan xatolarni ko'rish",
        keyPoints: [
          "«Kamida bitta» ehtimolini qo'shib topish",
          'Qaytarmasdan olishda ikkinchi maxrajni kamaytirmaslik',
          "Tasodifiy bo'lmagan yoki boshqa to'plamdan olingan tanlanma bo'yicha xulosa chiqarish",
        ],
        exampleIdeas: ['0,8 + 0,7 = 1,5 > 1', '5/8 · 5/8 ✗, 5/8 · 4/7 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          'Teng imkoniyatli natijalarda P(A) = m/n, natijalar soni kombinatorika bilan hisoblanadi, «kamida bitta» esa qarama-qarshi hodisa orqali topiladi: P = 1 − P(Ā).',
          "Birgalikda bo'lmagan hodisalar ehtimollari qo'shiladi, erkli hodisalarniki ko'paytiriladi; n ta erkli sinovda roppa-rosa k ta muvaffaqiyat ehtimoli P_n(k) = C_n^k p^k q^(n−k).",
          "Tasodifiy tanlanmadagi ulush butun to'plam haqida baho beradi, xatolik chegarasi esa haqiqiy qiymat yotishi mumkin bo'lgan oraliqni ko'rsatadi va tanlanma kattalashgani sari kichrayadi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Ehtimollik masalalarida natijalarni sanash kerak bo'ladi. Eslatma:
\[ n! = 1 \cdot 2 \cdot \ldots \cdot n, \qquad C_n^k = \frac{n!}{k!\,(n - k)!} \]
— $n$ ta turli elementdan tartibga e'tibor bermay $k$ tasini tanlash usullari soni.
\begin{example}
$C_5^2 = \frac{5 \cdot 4}{2} = 10$: beshta o'quvchidan ikkitasini navbatchi qilib tanlash usullari soni.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun ehtimollar nazariyasi va statistikaning imtihonda eng ko'p uchraydigan masalalarini o'rganamiz. Avval sanashni eslaymiz: $n$ ta elementdan $k$ tasini tartibsiz tanlash usullari soni — guruhlashlar soni $C_n^k$.`,
          board: [
            { type: 'write', text: 'Guruhlashlar', color: BLUE },
            { type: 'formula', latex: r`C_n^k = \frac{n!}{k!\,(n - k)!}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$C_5^2 = \frac{5 \cdot 4}{2 \cdot 1} = 10$`, color: GREEN },
          ],
        },
        {
          say: r`Qizdirish uchun mashq. Olti kishilik guruhdan ikki kishini konferensiyaga yuborish kerak. Tartib muhim emas, shuning uchun $C_6^2$ ni hisoblaymiz. Javobni tanlang.`,
          board: [{ type: 'write', text: r`$C_6^2 = \ ?$`, color: RED }],
          check: {
            question: r`$C_6^2$ nimaga teng?`,
            choices: ['$15$', '$30$', '$12$', '$36$'],
            answerIndex: 0,
            explanation: r`$C_6^2 = \frac{6 \cdot 5}{2} = 15$. $30$ — tartib hisobga olingan son (o'rinlashtirishlar).`,
          },
        },
      ],
    },
    /* 2. define */
    {
      materialLatex: r`\begin{definition}
Tajribaning $n$ ta teng imkoniyatli, birgalikda bo'lmagan natijalaridan $m$ tasi $A$ hodisaga qulay bo'lsa, $A$ hodisaning \textbf{ehtimolligi}
\[ P(A) = \frac{m}{n}, \qquad 0 \le P(A) \le 1. \]
\end{definition}
\begin{remark}
Muqarrar hodisa ehtimolligi $1$, mumkin bo'lmagan hodisaniki $0$. Natijalar \emph{teng imkoniyatli} bo'lishi shart: masalan, ikki soqqa tashlanganda yig'indilar $2, 3, \ldots, 12$ teng imkoniyatli emas, shuning uchun natija sifatida $(i; j)$ juftliklarni olamiz.
\end{remark}
\begin{example}
Ikki soqqa tashlanganda $n = 6 \cdot 6 = 36$. Yig'indi $7$: $(1;6), (2;5), (3;4), (4;3), (5;2), (6;1)$ — $m = 6$, $P = \frac{6}{36} = \frac{1}{6}$.
\end{example}`,
      steps: [
        {
          say: r`Klassik ta'rif: tajribaning hamma natijalari teng imkoniyatli bo'lsa, hodisa ehtimolligi qulay natijalar sonining barcha natijalar soniga nisbati. Shuning uchun ehtimollik doim noldan birgacha bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Klassik ta'rif", color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$m$ — qulay, $n$ — barcha natijalar; $0 \le P(A) \le 1$` },
          ],
        },
        {
          say: r`Muhim nozik joy: natijalar teng imkoniyatli bo'lishi kerak. Ikki soqqa tashlasak, yig'indini natija deb olsak bo'lmaydi: ikki faqat bir usulda, yetti esa olti usulda chiqadi. Shuning uchun natija — juftlik. Jadvalda 36 ta katak, yig'indi yetti — diagonal bo'ylab oltita belgi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n = 6 \cdot 6 = 36$; yig'indi $7$: $m = 6$` },
            { type: 'write', text: r`$P = \frac{6}{36} = \frac{1}{6}$`, color: GREEN },
            ...diceGrid(),
            ...[1, 2, 3, 4, 5, 6].map((i) => mark(i, 7 - i)),
          ],
        },
        {
          say: r`Endi o'zingiz: yig'indi sakkiz bo'lish ehtimolligi qancha? Jadvalda qo'shni diagonalni sanang: ikki-olti, uch-besh, to'rt-to'rt, besh-uch, olti-ikki. Bir-birdan farqli juftliklarni unutmang!`,
          board: [{ type: 'write', text: r`$P(\text{yig'indi } 8) = \ ?$`, color: RED }],
          check: {
            question: r`Ikki soqqa tashlanganda tushgan ochkolar yig'indisi $8$ bo'lish ehtimolligi qancha?`,
            choices: [r`$\frac{5}{36}$`, r`$\frac{1}{11}$`, r`$\frac{1}{6}$`, r`$\frac{4}{36}$`],
            answerIndex: 0,
            explanation: r`$(2;6), (3;5), (4;4), (5;3), (6;2)$ — $5$ ta, $P = \frac{5}{36}$. $\frac{1}{11}$ — yig'indilarni teng imkoniyatli deb olingan xato javob.`,
          },
        },
      ],
    },
    /* 3. rules (theorem) */
    {
      materialLatex: r`\begin{theorem}[asosiy qoidalar]
\begin{itemize}
\item Qarama-qarshi hodisa: $P(\bar{A}) = 1 - P(A)$.
\item $A$ va $B$ birgalikda bo'lmasa: $P(A + B) = P(A) + P(B)$; umumiy holda $P(A + B) = P(A) + P(B) - P(AB)$.
\item $A$ va $B$ erkli bo'lsa: $P(AB) = P(A) \cdot P(B)$.
\end{itemize}
\end{theorem}
\begin{rule}[«kamida bitta»]
$A_1, \ldots, A_n$ erkli, $P(A_i) = p_i$, $q_i = 1 - p_i$ bo'lsa, ulardan kamida bittasi ro'y berish ehtimolligi
\[ P = 1 - q_1 q_2 \cdots q_n. \]
\end{rule}
\begin{example}
Ikki mergan nishonga tekkizish ehtimolligi $0{,}8$ va $0{,}7$. Kamida bittasi tegishi: $1 - 0{,}2 \cdot 0{,}3 = 0{,}94$.
\end{example}`,
      steps: [
        {
          say: r`Endi hodisalar bilan amallar. Qarama-qarshi hodisa — "A ro'y bermadi", uning ehtimolligi birdan $P(A)$ ni ayirish. Ikki hodisa birga ro'y bera olmasa, "yoki" ehtimolligi qo'shiladi. Agar birga ro'y bera olsa, umumiy qismni bir marta ayiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`P(\bar{A}) = 1 - P(A)` },
            { type: 'write', text: r`Birgalikda emas: $P(A + B) = P(A) + P(B)$` },
            { type: 'write', text: r`Umumiy: $P(A + B) = P(A) + P(B) - P(AB)$` },
          ],
        },
        {
          say: r`Erkli hodisalar — biri ikkinchisining ehtimolligiga ta'sir qilmaydi. Ular uchun "va" ehtimolligi ko'paytiriladi. Masalan, ikki marta tanga tashlasak, ikkala marta gerb tushishi $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$.`,
          board: [
            { type: 'write', text: r`Erkli: $P(AB) = P(A) \cdot P(B)$`, color: BLUE },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`Ikki gerb: $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Eng foydali hiyla — "kamida bitta" uchun qarama-qarshi hodisaga o'tish. Ikki mergan, tekkizish ehtimolligi 0,8 va 0,7. "Kamida bittasi tegdi"ning teskarisi — "ikkalasi ham tegmadi": $0{,}2 \cdot 0{,}3 = 0{,}06$. Demak javob $1 - 0{,}06$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`P(\text{kamida bitta}) = 1 - q_1 q_2 \cdots q_n` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$p_1 = 0{,}8$, $p_2 = 0{,}7$: $\ q_1 q_2 = 0{,}2 \cdot 0{,}3 = 0{,}06$`,
            },
            { type: 'write', text: r`$P = 1 - 0{,}06 = 0{,}94$`, color: GREEN },
          ],
          check: {
            question: r`Tanga $3$ marta tashlanadi. Kamida bir marta gerb tushish ehtimolligi qancha?`,
            choices: [r`$\frac{7}{8}$`, r`$\frac{3}{2}$`, r`$\frac{1}{8}$`, r`$\frac{3}{8}$`],
            answerIndex: 0,
            explanation: r`Teskari hodisa — uch marta ham raqam: $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$. $P = 1 - \frac{1}{8} = \frac{7}{8}$.`,
          },
        },
      ],
    },
    /* 4. method */
    {
      materialLatex: r`\begin{rule}
Qutida $n$ ta shar, ulardan $r$ tasi qizil. Qaytarmasdan ikkita shar olinsa:
\[ P(\text{ikkalasi qizil}) = \frac{r}{n} \cdot \frac{r - 1}{n - 1} = \frac{C_r^2}{C_n^2}. \]
Ikkinchi kasrda surat ham, maxraj ham bittaga kamayadi: birinchi qizil shar endi qutida yo'q.
\end{rule}
\begin{example}
$5$ ta qizil va $3$ ta ko'k shar. Ikkalasi qizil: $\frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$; yoki $\frac{C_5^2}{C_8^2} = \frac{10}{28} = \frac{5}{14}$.
\end{example}`,
      steps: [
        {
          say: r`Qaytarmasdan olish masalasi. Qutida beshta qizil va uchta ko'k shar, ikkitasini olamiz. Birinchi qizil chiqish ehtimolligi sakkizdan besh. Endi qutida yetti shar qoldi, qizili to'rtta — ikkinchi kasr yettidan to'rt. Ko'paytirsak, o'n to'rtdan besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5 qizil, 3 ko‘k; qaytarmasdan 2 ta', color: BLUE },
            {
              type: 'write',
              text: r`$P = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} = \frac{5}{14}$`,
              color: GREEN,
            },
            { type: 'circle', center: [-6, 0], r: 0.8 },
            { type: 'circle', center: [-4, 0], r: 0.8 },
            { type: 'circle', center: [-2, 0], r: 0.8 },
            { type: 'circle', center: [0, 0], r: 0.8 },
            { type: 'circle', center: [2, 0], r: 0.8 },
            { type: 'point', at: [-2.4, -2], label: 'qizil: 5' },
            {
              type: 'polygon',
              points: [
                [3.5, -1],
                [5, -1],
                [5, 1],
                [3.5, 1],
              ],
            },
            {
              type: 'polygon',
              points: [
                [5.5, -1],
                [7, -1],
                [7, 1],
                [5.5, 1],
              ],
            },
            { type: 'point', at: [4.5, -2], label: "ko'k: 3" },
          ],
        },
        {
          say: r`Xuddi shu javobni kombinatorika bilan ham olamiz: ikkita qizilni tanlash usullari $C_5^2 = 10$, ikkita istalgan sharni tanlash usullari $C_8^2 = 28$. Nisbat yana o'n to'rtdan besh. Ikki usul bir-birini tekshiradi.`,
          board: [
            {
              type: 'write',
              text: r`$P = \frac{C_5^2}{C_8^2} = \frac{10}{28} = \frac{5}{14}$`,
              color: GREEN,
            },
            {
              type: 'formula',
              latex: r`\frac{r}{n} \cdot \frac{r - 1}{n - 1} = \frac{C_r^2}{C_n^2}`,
            },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Xuddi shu qutidan ($5$ qizil, $3$ ko'k) qaytarmasdan $2$ ta shar olinadi. Ikkalasi ko'k bo'lish ehtimolligi qancha?`,
            choices: [r`$\frac{3}{28}$`, r`$\frac{9}{64}$`, r`$\frac{3}{8}$`, r`$\frac{5}{14}$`],
            answerIndex: 0,
            explanation: r`$\frac{3}{8} \cdot \frac{2}{7} = \frac{6}{56} = \frac{3}{28}$. $\frac{9}{64}$ — qaytarib olinganda bo'lardi.`,
          },
        },
      ],
    },
    /* 5. bernoulli (theorem) */
    {
      materialLatex: r`\begin{theorem}[Bernulli formulasi]
Har birida $A$ hodisa $p$ ehtimollik bilan ro'y beradigan $n$ ta erkli sinovda $A$ roppa-rosa $k$ marta ro'y berish ehtimolligi
\[ P_n(k) = C_n^k\, p^k q^{n-k}, \qquad q = 1 - p. \]
\end{theorem}
\begin{proof}[g'oyasi]
Muvaffaqiyatlar ma'lum $k$ ta o'rinda bo'lgan har bir ketma-ketlik ehtimolligi erklilik bo'yicha $p^k q^{n-k}$. Bunday ketma-ketliklar soni — $k$ ta o'rinni $n$ tadan tanlash usullari soni $C_n^k$. Ular birgalikda emas, shuning uchun ehtimolliklar qo'shiladi.
\end{proof}
\begin{example}
Tanga $4$ marta tashlanadi. Roppa-rosa $2$ marta gerb: $P_4(2) = C_4^2 \left(\frac{1}{2}\right)^2 \left(\frac{1}{2}\right)^2 = \frac{6}{16} = \frac{3}{8}$.
\end{example}`,
      steps: [
        {
          say: r`Tanga to'rt marta tashlansa, roppa-rosa ikki marta gerb tushishi ehtimolligi qancha? Masalan GGRR ketma-ketligi ehtimolligi $\left(\frac{1}{2}\right)^4$. Lekin gerblar boshqa o'rinlarda ham bo'lishi mumkin: ikki o'rinni to'rttadan tanlash usullari $C_4^2 = 6$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'GGRR, GRGR, GRRG, RGGR, RGRG, RRGG', color: BLUE },
            {
              type: 'write',
              text: r`Har biri: $\left(\frac{1}{2}\right)^4 = \frac{1}{16}$; soni: $C_4^2 = 6$`,
            },
            { type: 'write', text: r`$P_4(2) = \frac{6}{16} = \frac{3}{8}$`, color: GREEN },
          ],
        },
        {
          say: r`Umumiy holda bu Bernulli formulasi: o'rinlarni tanlash usullari soni karra $p^k$ karra $q^{n-k}$. Faqat sinovlar erkli va har birida ehtimollik bir xil bo'lishi kerak. Soqqa misolida sinab ko'ring.`,
          board: [
            { type: 'formula', latex: r`P_n(k) = C_n^k\, p^k q^{n-k}, \quad q = 1 - p` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`O'yin soqqasi $3$ marta tashlanadi. Roppa-rosa bir marta $6$ tushish ehtimolligi qancha?`,
            choices: [r`$\frac{25}{72}$`, r`$\frac{1}{6}$`, r`$\frac{1}{2}$`, r`$\frac{25}{216}$`],
            answerIndex: 0,
            explanation: r`$P_3(1) = C_3^1 \cdot \frac{1}{6} \cdot \left(\frac{5}{6}\right)^2 = 3 \cdot \frac{25}{216} = \frac{75}{216} = \frac{25}{72}$.`,
          },
        },
      ],
    },
    /* 6. inference (discover) */
    {
      materialLatex: r`Tajriba ko'p marta takrorlansa, hodisaning \textbf{nisbiy chastotasi} $\frac{m}{n}$ uning ehtimolligiga yaqinlashadi (katta sonlar qonuni). Statistika shu g'oyadan foydalanadi: butun to'plamni o'rganish o'rniga undan \textbf{tasodifiy tanlanma} olinadi.
\begin{rule}
Tasodifiy tanlanmada belgi ulushi $\hat{p}$ bo'lsa, hajmi $N$ bo'lgan to'plamda bu belgiga ega elementlar soni taxminan $\hat{p} \cdot N$. Xatolik chegarasi $\pm m$ bo'lsa, to'plamdagi haqiqiy ulush ehtimol $[\hat{p} - m;\ \hat{p} + m]$ oraliqda yotadi.
\end{rule}
\begin{remark}
Tanlanma hajmi oshgan sari xatolik chegarasi kichrayadi (taxminan $\frac{1}{\sqrt{n}}$ ga proporsional: tanlanma $4$ marta oshsa, $m$ ikki marta kichrayadi). Xulosa faqat tanlanma olingan to'plamga tegishli va faqat tanlanma tasodifiy bo'lganda ishonchli.
\end{remark}
\begin{example}
Maktabdagi $2000$ o'quvchidan tasodifiy $80$ tasi so'raldi, $24$ tasi shaxmat o'ynaydi. $\hat{p} = \frac{24}{80} = 0{,}3$, baho: $0{,}3 \cdot 2000 = 600$. Xatolik chegarasi $\pm 5\%$ bo'lsa, ulush $25\%$ dan $35\%$ gacha, ya'ni $500$ dan $700$ gacha o'quvchi.
\end{example}`,
      steps: [
        {
          say: r`Endi statistikaga o'tamiz. Tangani o'n marta tashlasak, gerb to'rt yoki yetti marta tushishi mumkin. Ming marta tashlasak, gerb ulushi yarimga juda yaqin bo'ladi. Ko'p tajribada nisbiy chastota ehtimollikka yaqinlashadi — statistika aynan shunga tayanadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Nisbiy chastota: $\frac{m}{n} \to P(A)$, $\ n$ katta`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$10$ marta: $\frac{7}{10}$ bo'lishi mumkin; $\ 1000$ marta: $\approx \frac{1}{2}$`,
            },
          ],
        },
        {
          say: r`Maktabda ikki ming o'quvchi bor, ulardan tasodifiy sakson tasini so'radik, yigirma to'rttasi shaxmat o'ynaydi. Ulush 0,3. Butun maktabga ko'chiramiz: $0{,}3 \cdot 2000 = 600$. Lekin bu aniq son emas, baho — shuning uchun xatolik chegarasi beriladi.`,
          board: [
            { type: 'write', text: r`$\hat{p} = \frac{24}{80} = 0{,}3$`, color: BLUE },
            { type: 'write', text: r`Baho: $0{,}3 \cdot 2000 = 600$`, color: GREEN },
            { type: 'formula', latex: r`\text{baho} = \hat{p} \cdot N` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$3000$ o'quvchidan tasodifiy $120$ tasi so'raldi, $36$ tasi to'garakka qatnashadi. Maktabda taxminan nechta o'quvchi to'garakka qatnashadi?`,
            choices: ['$900$', '$36$', '$1080$', '$300$'],
            answerIndex: 0,
            explanation: r`$\hat{p} = \frac{36}{120} = 0{,}3$, $0{,}3 \cdot 3000 = 900$.`,
          },
        },
        {
          say: r`Xatolik chegarasi plyus-minus besh foiz bo'lsa, haqiqiy ulush ehtimol yigirma besh foizdan o'ttiz besh foizgacha, ya'ni besh yuzdan yetti yuzgacha o'quvchi. Tanlanma qancha katta bo'lsa, bu oraliq shuncha tor: hajm to'rt marta oshsa, chegara ikki marta kichrayadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$30\% \pm 5\%$: $\ [25\%; 35\%]$ $\Rightarrow$ $500$ … $700$`,
              color: GREEN,
            },
            { type: 'write', text: r`$n \times 4$ $\Rightarrow$ $m : 2$`, color: RED },
            { type: 'line', from: [-7, 0], to: [7, 0], color: GRAY },
            { type: 'line', from: [-3, 0], to: [3, 0], color: RED },
            { type: 'point', at: [-3, 0], label: '25%' },
            { type: 'point', at: [0, 0], label: '30%' },
            { type: 'point', at: [3, 0], label: '35%' },
          ],
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$1$ dan $30$ gacha sonlardan biri tasodifiy tanlanadi. Uning $3$ ga yoki $5$ ga bo'linish ehtimolligini toping.
\end{example}
\begin{solution}
$3$ ga bo'linadiganlar $10$ ta, $5$ ga — $6$ ta, $15$ ga (ikkalasiga) — $2$ ta. $m = 10 + 6 - 2 = 14$, $P = \frac{14}{30} = \frac{7}{15}$.
\end{solution}
\begin{example}
$10$ ta lotereya biletidan $3$ tasi yutuqli. Tasodifiy $2$ ta bilet olindi. Kamida bittasi yutuqli bo'lish ehtimolligini toping.
\end{example}
\begin{solution}
Teskari hodisa — ikkalasi yutuqsiz: $\frac{C_7^2}{C_{10}^2} = \frac{21}{45}$. $P = 1 - \frac{21}{45} = \frac{24}{45} = \frac{8}{15}$.
\end{solution}
\begin{example}
Do'konga mahsulotning $60\%$ i $A$ zavoddan, $40\%$ i $B$ zavoddan keladi. $A$ zavodda brak $2\%$, $B$ da $5\%$. Tasodifiy olingan mahsulot brak bo'lish ehtimolligi qancha?
\end{example}
\begin{solution}
To'la ehtimol formulasi: $P = 0{,}6 \cdot 0{,}02 + 0{,}4 \cdot 0{,}05 = 0{,}012 + 0{,}02 = 0{,}032$.
\end{solution}
\begin{example}[imtihon darajasi]
Mergan nishonga $0{,}6$ ehtimollik bilan tekkizadi. U $3$ marta otadi. Kamida $2$ marta tekkizish ehtimolligini toping.
\end{example}
\begin{solution}
$P_3(2) + P_3(3) = C_3^2 \cdot 0{,}6^2 \cdot 0{,}4 + 0{,}6^3 = 0{,}432 + 0{,}216 = 0{,}648$.
\end{solution}
\begin{example}[imtihon darajasi]
Tasodifiy tanlangan $400$ saylovchining $52\%$ i nomzodni qo'llab-quvvatladi, xatolik chegarasi $\pm 5\%$. Barcha saylovchilarning ko'pchiligi nomzodni qo'llaydi, deb aytish mumkinmi?
\end{example}
\begin{solution}
Haqiqiy ulush ehtimol $[47\%; 57\%]$ da. Oraliqda $50\%$ dan kichik qiymatlar ham bor, shuning uchun ko'pchilik qo'llashini \emph{ishonch bilan aytib bo'lmaydi}.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: birdan o'ttizgacha son, uchga yoki beshga bo'linadi. Uchga bo'linadiganlar o'nta, beshga — oltita. Lekin 15 va 30 ikkalasiga bo'linadi, ular ikki marta sanaldi. Shuning uchun ularni bir marta ayiramiz: o'n to'rt.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $1 \ldots 30$: $3$ ga yoki $5$ ga bo'linadi`, color: BLUE },
            { type: 'write', text: r`$m = 10 + 6 - 2 = 14$ (15 va 30 — ikki marta)` },
            { type: 'write', text: r`$P = \frac{14}{30} = \frac{7}{15}$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: o'nta biletdan uchtasi yutuqli, ikkitasini olamiz. "Kamida bitta" ko'rdikmi — darhol teskari hodisaga o'tamiz: ikkalasi yutuqsiz. Yettitadan ikkitani tanlash yigirma bir usul, o'ntadan — qirq besh. Javob: $1 - \frac{21}{45} = \frac{8}{15}$.`,
          board: [
            { type: 'write', text: r`2) $10$ bilet, $3$ yutuqli, $2$ ta olinadi`, color: BLUE },
            { type: 'write', text: r`$P(\bar{A}) = \frac{C_7^2}{C_{10}^2} = \frac{21}{45}$` },
            {
              type: 'write',
              text: r`$P = 1 - \frac{21}{45} = \frac{24}{45} = \frac{8}{15}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Uchinchisi — to'la ehtimol. Mahsulot ikki yo'l bilan brak bo'lishi mumkin: $A$ zavoddan kelib brak, yoki $B$ dan kelib brak. Daraxt chizamiz: har bir shox bo'ylab ehtimolliklarni ko'paytiramiz, brakka olib boruvchi shoxlarni qo'shamiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $P = 0{,}6 \cdot 0{,}02 + 0{,}4 \cdot 0{,}05$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 0{,}012 + 0{,}02 = 0{,}032$`, color: GREEN },
            { type: 'line', from: [-7, 0], to: [-2, 3.5] },
            { type: 'line', from: [-7, 0], to: [-2, -3.5] },
            { type: 'line', from: [-2, 3.5], to: [3, 5], color: RED },
            { type: 'line', from: [-2, 3.5], to: [3, 2] },
            { type: 'line', from: [-2, -3.5], to: [3, -2], color: RED },
            { type: 'line', from: [-2, -3.5], to: [3, -5] },
            { type: 'point', at: [-2, 3.5], label: 'A: 0,6' },
            { type: 'point', at: [-2, -3.5], label: 'B: 0,4' },
            { type: 'point', at: [3, 5], label: 'brak 0,02' },
            { type: 'point', at: [3, -2], label: 'brak 0,05' },
          ],
          check: {
            question: r`Ikki qutining biri tasodifiy tanlanadi ($\frac{1}{2}$ ehtimollik bilan). Birinchisida oq sharlar ulushi $0{,}4$, ikkinchisida $0{,}8$. Tanlangan qutidan olingan shar oq bo'lish ehtimolligi qancha?`,
            choices: ['$0{,}6$', '$1{,}2$', '$0{,}32$', '$0{,}4$'],
            answerIndex: 0,
            explanation: r`$P = \frac{1}{2} \cdot 0{,}4 + \frac{1}{2} \cdot 0{,}8 = 0{,}2 + 0{,}4 = 0{,}6$.`,
          },
        },
        {
          say: r`To'rtinchisi imtihon darajasida: mergan 0,6 ehtimollik bilan tegadi, uch marta otadi. "Kamida ikki marta" — bu roppa-rosa ikki yoki roppa-rosa uch. Bernulli bo'yicha: $3 \cdot 0{,}36 \cdot 0{,}4 = 0{,}432$ va $0{,}6^3 = 0{,}216$. Yig'indi 0,648.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $p = 0{,}6$, $n = 3$, $\ k \ge 2$`, color: BLUE },
            { type: 'write', text: r`$P_3(2) = C_3^2 \cdot 0{,}6^2 \cdot 0{,}4 = 0{,}432$` },
            { type: 'write', text: r`$P_3(3) = 0{,}6^3 = 0{,}216$` },
            { type: 'write', text: r`$P = 0{,}432 + 0{,}216 = 0{,}648$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Beshinchisi — statistik xulosa, SAT va Milliy sertifikatda sevimli savol. Tanlanmada 52 foiz qo'llab-quvvatlagan, xatolik besh foiz. Haqiqiy ulush 47 dan 57 foizgacha bo'lishi mumkin. Qarang, ellik foiz chizig'i shu oraliqning ichida!`,
          board: [
            { type: 'write', text: r`5) $52\% \pm 5\%$: $\ [47\%; 57\%]$`, color: BLUE },
            { type: 'line', from: [-7, 0], to: [7, 0], color: GRAY },
            { type: 'line', from: [-5, 0], to: [5, 0], color: RED },
            { type: 'line', from: [-2, -1.5], to: [-2, 1.5], color: BLUE },
            { type: 'point', at: [-5, 0], label: '47%' },
            { type: 'point', at: [-2, 1.5], label: '50%' },
            { type: 'point', at: [5, 0], label: '57%' },
          ],
        },
        {
          say: r`Demak "ko'pchilik qo'llaydi" deb ishonch bilan aytib bo'lmaydi: haqiqiy ulush 48 foiz ham bo'lishi mumkin. Xulosani mustahkamlash uchun tanlanmani kattalashtirish kerak. Hajm to'rt marta oshsa, xatolik chegarasi qanday o'zgaradi?`,
          board: [
            { type: 'write', text: r`Oraliqda $50\%$ dan kichik qiymatlar bor`, color: RED },
            { type: 'write', text: r`$\Rightarrow$ ko'pchilik deb aytib bo'lmaydi`, color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Xuddi shunday so'rovnomada tanlanma $400$ dan $1600$ ga oshirilsa, xatolik chegarasi ($\pm 5\%$) taxminan qanday bo'ladi?`,
            choices: [r`$\pm 2{,}5\%$`, r`$\pm 1{,}25\%$`, r`$\pm 5\%$`, r`$\pm 10\%$`],
            answerIndex: 0,
            explanation: r`$m \sim \frac{1}{\sqrt{n}}$: $n$ $4$ marta oshsa, $m$ $\sqrt{4} = 2$ marta kichrayadi: $\pm 2{,}5\%$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
«Kamida bitta» ehtimolligini qo'shib topish: $0{,}8 + 0{,}7 = 1{,}5 > 1$ — ehtimollik birdan katta bo'lolmaydi. Hodisalar birgalikda bo'lishi mumkin, to'g'risi: $1 - 0{,}2 \cdot 0{,}3 = 0{,}94$.
\end{remark}
\begin{remark}[2-xato]
Qaytarmasdan olishda ikkinchi kasrni o'zgartirmaslik: $\frac{5}{8} \cdot \frac{5}{8}$ — bu qaytarib olish holati. To'g'risi: $\frac{5}{8} \cdot \frac{4}{7}$.
\end{remark}
\begin{remark}[3-xato]
Tanlanma bo'yicha noto'g'ri xulosa: tanlanma tasodifiy bo'lmasa (masalan, faqat ixtiyoriy javob berganlar) yoki boshqa to'plamdan olingan bo'lsa (bitta maktab o'quvchilari — butun shahar haqida), natijani to'plamga ko'chirib bo'lmaydi. Xatolik chegarasi ham faqat tasodifiy tanlanma uchun ma'noga ega.
\end{remark}`,
      steps: [
        {
          say: r`Tipik xatolar. Birinchisi juda keng tarqalgan: "kamida bittasi tegadi" ehtimolligini qo'shib topish. Natija 1,5 chiqadi — ehtimollik birdan katta bo'lishi mumkin emas! Bu hodisalar birgalikda ro'y berishi mumkin, shuning uchun qarama-qarshi hodisa orqali hisoblaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$0{,}8 + 0{,}7 = 1{,}5 > 1$ ✗`, color: RED },
            { type: 'write', text: r`$1 - 0{,}2 \cdot 0{,}3 = 0{,}94$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — qaytarmasdan olganda ikkinchi kasrni o'zgartirmaslik. Birinchi qizil shar olindi, u endi qutida yo'q: ham qizillar, ham jami sharlar bittaga kamaydi. Sakkizdan besh karra sakkizdan besh — bu qaytarib olish holati.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{5}{8} \cdot \frac{5}{8}$ ✗ (qaytarib olish)`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{5}{8} \cdot \frac{4}{7}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — statistik. Faqat bitta maktab o'quvchilarini so'rab, butun shahar haqida xulosa chiqarish yoki faqat o'z xohishi bilan javob berganlarni hisoblash. Bunday tanlanma tasodifiy emas, xulosa ishonchsiz. Qaysi xulosa to'g'ri, o'ylab ko'ring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Tanlanma tasodifiy bo‘lishi shart', color: RED },
            { type: 'write', text: "Xulosa — faqat o'sha to'plam haqida", color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`Bir maktabdagi $10$-sinflardan tasodifiy $100$ o'quvchi so'raldi, $40\%$ i matematikani sevimli fan dedi. Qaysi xulosa asosli?`,
            choices: [
              r`Shu maktab $10$-sinf o'quvchilarining taxminan $40\%$ i`,
              r`Shahardagi barcha o'quvchilarning $40\%$ i`,
              r`Shu maktab $10$-sinf o'quvchilarining roppa-rosa $40\%$ i`,
            ],
            answerIndex: 0,
            explanation: r`Tanlanma faqat shu maktab $10$-sinflaridan olingan, shuning uchun xulosa faqat ular haqida, va u aniq emas, taxminiy.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $P(A) = \frac{m}{n}$ (teng imkoniyatli natijalar); $P(\bar{A}) = 1 - P(A)$.
\item Birgalikda bo'lmagan: $P(A + B) = P(A) + P(B)$; erkli: $P(AB) = P(A)P(B)$; «kamida bitta»: $1 - q_1 \cdots q_n$.
\item Qaytarmasdan: $\frac{r}{n} \cdot \frac{r - 1}{n - 1}$; Bernulli: $P_n(k) = C_n^k p^k q^{n-k}$; to'la ehtimol: $P(A) = \sum P(H_i) P(A \mid H_i)$.
\item Tanlanma: baho $= \hat{p} \cdot N$, haqiqiy ulush ehtimol $[\hat{p} - m; \hat{p} + m]$ da; $n$ ortsa, $m$ kamayadi.
\end{itemize}`,
      steps: [
        {
          say: r`Xulosa. Ehtimollik — qulay natijalarning barcha teng imkoniyatli natijalarga nisbati. "Yoki" uchun birgalikda bo'lmagan hodisalarda qo'shamiz, "va" uchun erkli hodisalarda ko'paytiramiz. "Kamida bitta" — doim qarama-qarshi hodisa orqali.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}, \quad P(\bar{A}) = 1 - P(A)` },
            { type: 'formula', latex: r`P_n(k) = C_n^k p^k q^{n-k}` },
            { type: 'write', text: r`Kamida bitta: $1 - q_1 q_2 \cdots q_n$` },
          ],
        },
        {
          say: r`Statistikada tasodifiy tanlanma butun to'plam haqida baho beradi, xatolik chegarasi esa uning aniqligini ko'rsatadi. Xulosa chiqarishdan oldin oraliqni tekshiring. Uy vazifasidagi masalalarni shu qoidalar bilan yeching. Omad!`,
          board: [
            {
              type: 'write',
              text: r`Baho: $\hat{p} \cdot N$, oraliq: $\hat{p} \pm m$`,
              color: GREEN,
            },
            { type: 'write', text: 'Tasodifiy tanlanma → ehtiyotkor xulosa', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
  ],
};
