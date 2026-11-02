import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 6-sinf. Harfli ifodalarni soddalashtirish, qavslarni ochish va tenglama tuzib masala yechish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s5',
  locale: 'uz',
  grade: 6,
  plan: {
    title: 'Ifodalarni soddalashtirish va tenglama tuzib masala yechish',
    objectives: [
      "O'xshash hadlarni topa oladi va ularni ixchamlay oladi",
      'Oldida «+», «−» yoki ko‘paytuvchi turgan qavslarni to‘g‘ri ocha oladi',
      'Ifodani soddalashtirib, uning qiymatini tez hisoblay oladi',
      "Matnli masalada noma'lumni x bilan belgilab, tenglama tuza va yecha oladi",
      'Javobni masala ma’nosi bo‘yicha tekshira oladi',
    ],
    prerequisites: [
      'Ratsional sonlar ustida amallar (ishoralar qoidasi)',
      "Ko'paytirishning taqsimot qonuni",
      'Chiziqli tenglamalarni yechish',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: taqsimot qonuni va tenglama',
        goal: "Taqsimot qonuni va oddiy tenglama yechishni yangilash",
        keyPoints: ['3·(10 + 2) = 3·10 + 3·2', "3x + 7 = −8: hadni o'tkazamiz, bo'lamiz"],
        exampleIdeas: ['3·12 = 30 + 6 = 36', '3x + 7 = −8 → x = −5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: 'Uzun ifodani qisqartirish va masalani taxminsiz yechish zarurligini his qilish',
        keyPoints: [
          '5x + 3x − 2x ni x = 7 da hisoblash: uzun va qisqa yo‘l',
          "Yig'indisi 84, biri ikkinchisidan 3 marta katta — taxmin qilish qiyin",
        ],
        exampleIdeas: ['6x, x = 7 → 42', 'x + 3x = 84'],
      },
      {
        id: 'like-terms',
        kind: 'define',
        title: "O'xshash hadlar",
        goal: "O'xshash hadlar va koeffitsiyent tushunchasi, ularni ixchamlash",
        keyPoints: [
          "Harfiy qismi bir xil hadlar — o'xshash hadlar",
          'Harf oldidagi son — koeffitsiyent',
          "Ixchamlash: koeffitsiyentlar qo'shiladi, harfiy qism o'zgarmaydi",
        ],
        exampleIdeas: ['5x − 3x + 7x = 9x', '4a + 2b − a + 5b = 3a + 7b'],
      },
      {
        id: 'brackets',
        kind: 'method',
        title: 'Qavslarni ochish',
        goal: '«+» va «−» oldidagi qavslar va ko‘paytuvchini qavsga kiritish qoidalari',
        keyPoints: [
          'a + (b − c) = a + b − c',
          'a − (b − c) = a − b + c: barcha ishoralar o‘zgaradi',
          'k(a + b) = ka + kb',
          'Avval qavslar, keyin o‘xshash hadlar',
        ],
        exampleIdeas: ['3(2x − 5) − 2(x − 4) = 4x − 7', 'x = 3 da 5'],
      },
      {
        id: 'equation-problems',
        kind: 'method',
        title: 'Tenglama tuzib masala yechish',
        goal: "Masalani tenglamaga keltirishning 5 bosqichi",
        keyPoints: [
          "Noma'lumni x bilan belgilash",
          'Boshqa kattaliklarni x orqali ifodalash',
          'Shartdagi tenglikdan tenglama tuzish',
          'Yechish va javobni tekshirish',
        ],
        exampleIdeas: ['x + 3x = 84 → 21 va 63'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan olimpiadagacha',
        goal: 'Zinapoya: ixchamlash → qavsli tenglama → javon masalasi → yosh masalasi → parametr',
        keyPoints: [
          'O‘xshash hadlarni ixchamlab qiymat hisoblash',
          'Qavslarni ochib tenglama yechish',
          'Javonlar masalasi',
          'Ota va o‘g‘il yoshi',
          "Ifoda x ga bog'liq bo'lmaydigan p",
        ],
        exampleIdeas: [
          '7a + 2a − 4a = 5a, a = 6 → 30',
          '2(x + 3) − (x − 5) = 20 → x = 9',
          '3x − 8 = x + 12 → x = 10',
          '40 + x = 3(10 + x) → x = 5',
          '2(px − 3) − 4(3x − 1) → p = 6',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          '«−» oldidagi qavsda faqat birinchi ishorani o‘zgartirish',
          '−2(x − 4) da −2·(−4) = +8 ni unutish',
          'x ni topib, so‘ralgan kattalikni hisoblamaslik',
        ],
        exampleIdeas: ['10 − (x − 3) = 13 − x, 7 − x emas', '−2(x − 4) = −2x + 8'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy fikrlarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Harfiy qismi bir xil hadlar o'xshash hadlar deyiladi; ularni ixchamlash uchun koeffitsiyentlar qo'shiladi: 5x − 3x + 7x = 9x.",
          "Oldida «−» turgan qavs ochilganda ichidagi barcha hadlarning ishorasi o'zgaradi, ko'paytuvchi esa qavsdagi har bir hadga ko'paytiriladi.",
          "Masalani tenglama bilan yechishda noma'lumni x deb belgilaymiz, qolganlarini x orqali ifodalaymiz, tenglama tuzib yechamiz va javobni masala ma'nosi bo'yicha tekshiramiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{rule}[taqsimot qonuni]
Songa yig'indini ko'paytirish uchun shu sonni har bir qo'shiluvchiga ko'paytirib, natijalarni qo'shish mumkin:
\[ k\cdot(a + b) = k\cdot a + k\cdot b. \]
\end{rule}
Masalan, $3\cdot 12 = 3\cdot(10 + 2) = 30 + 6 = 36$.
\begin{example}
Tenglamani yeching: $3x + 7 = -8$.
\end{example}
\begin{solution}
$7$ ni o'ng tomonga qarama-qarshi ishora bilan o'tkazamiz: $3x = -8 - 7 = -15$. Ikkala qismni $3$ ga bo'lamiz: $x = -5$. Tekshirish: $3\cdot(-5) + 7 = -8$.
\end{solution}`,
      steps: [
        {
          say: r`Salom! Bugun harflar bilan ishlashni o'rganamiz: uzun ifodalarni qisqartiramiz va hayotiy masalalarni tenglama yordamida yechamiz. Avval eslaymiz: uchni o'n ikkiga ko'paytirish uchun o'n ikkini o'n va ikkiga ajratish qulay.`,
          board: [
            { type: 'write', text: 'Taqsimot qonuni', color: BLUE },
            { type: 'write', text: r`$3\cdot 12 = 3\cdot(10 + 2) = 30 + 6 = 36$` },
            { type: 'formula', latex: r`k(a + b) = ka + kb` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Tenglamalarni ham eslaylik. $3x + 7 = -8$ da yettini o'ng tomonga minus ishora bilan o'tkazamiz, keyin uchga bo'lamiz. Qani, javobni o'zingiz toping!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3x + 7 = -8$`, color: BLUE },
            { type: 'write', text: r`$3x = -8 - 7$` },
            { type: 'write', text: r`$3x = -15$` },
          ],
          check: {
            question: r`$3x + 7 = -8$ tenglamaning ildizi nechaga teng?`,
            choices: [r`$-5$`, r`$5$`, r`$-\frac{1}{3}$`, r`$-15$`],
            answerIndex: 0,
            explanation: r`$3x = -15$, ikkala qismni $3$ ga bo'lamiz: $x = -5$. Tekshirish: $-15 + 7 = -8$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
$5x + 3x - 2x$ ifodaning $x = 7$ dagi qiymatini toping.
\end{example}
Uzun yo'l: $35 + 21 - 14 = 42$. Qisqa yo'l: avval ifodani soddalashtiramiz $5x + 3x - 2x = 6x$, keyin $6\cdot 7 = 42$. Ifoda qancha sodda bo'lsa, hisoblash shuncha oson.
\begin{example}
Ikki sonning yig'indisi $84$ ga teng, ulardan biri ikkinchisidan $3$ marta katta. Bu sonlarni toping.
\end{example}
Sonlarni taxmin qilib topish uzoq davom etadi. Noma'lum sonni harf bilan belgilab, \textbf{tenglama} tuzsak, javob bir necha qatorda chiqadi.`,
      steps: [
        {
          say: r`Bir savol: $5x + 3x - 2x$ ni $x = 7$ da hisoblang. Uchta ko'paytirish va ikkita amal kerak — 35, 21, 14, natija 42. Ammo qarang: beshta x, yana uchta x, ikkitasini olib tashlasak — oltita x qoladi. Oltini yettiga ko'paytirsak, darhol 42!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5x + 3x - 2x$, $x = 7$`, color: BLUE },
            { type: 'write', text: r`Uzun: $35 + 21 - 14 = 42$` },
            { type: 'write', text: r`Qisqa: $6x = 6\cdot 7 = 42$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Yana bir topishmoq: ikki sonning yig'indisi 84, biri ikkinchisidan uch marta katta. Taxmin qilib ko'ring — 20 va 60? Yig'indi 80, yetmaydi. Taxmin bilan uzoq ketamiz. Bugun buni tenglama yordamida bir zumda yechishni o'rganamiz.`,
          board: [
            { type: 'write', text: r`Yig'indi $84$, biri $3$ marta katta`, color: BLUE },
            { type: 'write', text: r`$20 + 60 = 80$ — yetmaydi` },
            { type: 'write', text: 'Taxmin emas — tenglama!', color: RED },
          ],
        },
      ],
    },
    /* 3. like terms */
    {
      materialLatex: r`\begin{definition}
Harfiy qismi bir xil bo'lgan qo'shiluvchilar \textbf{o'xshash hadlar} deyiladi. Hadning harf oldidagi son ko'paytuvchisi uning \textbf{koeffitsiyenti} deyiladi.
\end{definition}
Masalan, $5x$ va $-3x$ — o'xshash hadlar (koeffitsiyentlari $5$ va $-3$), $4a$ va $4b$ esa o'xshash emas. $x$ ning koeffitsiyenti $1$, $-x$ niki $-1$.
\begin{rule}
O'xshash hadlarni ixchamlash uchun ularning koeffitsiyentlari qo'shiladi, harfiy qism o'zgarmaydi:
\[ 5x - 3x + 7x = (5 - 3 + 7)x = 9x. \]
\end{rule}
\begin{example}
$4a + 2b - a + 5b = (4 - 1)a + (2 + 5)b = 3a + 7b$.
\end{example}`,
      steps: [
        {
          say: r`Bunday hadlar o'xshash hadlar deyiladi: ularning harfiy qismi bir xil. Harf oldidagi son — koeffitsiyent. Tasavvur qiling: x — bitta olma qutisi. Besh quti, yana yetti quti, uchtasi berib yuborildi — necha quti qoldi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'xshash hadlar", color: BLUE },
            { type: 'write', text: r`$5x$ va $-3x$ — o'xshash` },
            { type: 'write', text: r`$4a$ va $4b$ — o'xshash emas`, color: RED },
          ],
        },
        {
          say: r`Ixchamlash uchun koeffitsiyentlarni qo'shamiz: besh ayiruv uch qo'shuv yetti — to'qqiz. Harfiy qism o'zgarmaydi: $9x$. Harflar har xil bo'lsa, ularni alohida guruhlaymiz: a lar alohida, b lar alohida.`,
          board: [
            { type: 'formula', latex: r`5x - 3x + 7x = (5 - 3 + 7)x = 9x` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$4a + 2b - a + 5b = 3a + 7b$`, color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz sinab ko'ring. Ehtiyot bo'ling: yolg'iz $y$ ning koeffitsiyenti bir, $-y$ niki esa minus bir.`,
          board: [{ type: 'write', text: r`$8y - y + 2y - 3 = \ ?$`, color: RED }],
          check: {
            question: r`$8y - y + 2y - 3$ ifodani soddalashtiring.`,
            choices: [r`$9y - 3$`, r`$10y - 3$`, r`$6y$`, r`$7y - 3$`],
            answerIndex: 0,
            explanation: r`$8 - 1 + 2 = 9$, demak $9y$. $-3$ da harf yo'q, u $y$ li hadlar bilan qo'shilmaydi: $9y - 3$.`,
          },
        },
      ],
    },
    /* 4. brackets */
    {
      materialLatex: r`\begin{rule}[qavslarni ochish]
\begin{enumerate}
\item Oldida «$+$» turgan qavs ichidagi ishoralar o'zgarmasdan ochiladi: $a + (b - c) = a + b - c$.
\item Oldida «$-$» turgan qavs ochilganda ichidagi \textbf{har bir} hadning ishorasi teskarisiga o'zgaradi: $a - (b - c) = a - b + c$.
\item Ko'paytuvchi qavsdagi har bir hadga ko'paytiriladi: $k(a + b) = ka + kb$.
\end{enumerate}
\end{rule}
\begin{example}
$3(2x - 5) - 2(x - 4)$ ifodani soddalashtiring va $x = 3$ dagi qiymatini toping.
\end{example}
\begin{solution}
\[ 3(2x - 5) - 2(x - 4) = 6x - 15 - 2x + 8 = 4x - 7. \]
Bu yerda $-2\cdot(-4) = +8$. $x = 3$ da: $4\cdot 3 - 7 = 5$.
\end{solution}`,
      steps: [
        {
          say: r`Endi qavslar. Qavs oldida plyus tursa, qavsni shunchaki olib tashlaymiz, ishoralar o'zgarmaydi. Qavs oldida minus tursa, ichidagi har bir hadning ishorasi teskarisiga aylanadi. Minus qavsning hamma a'zolariga "tegadi".`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qavslarni ochish', color: BLUE },
            { type: 'write', text: r`$a + (b - c) = a + b - c$` },
            { type: 'write', text: r`$a - (b - c) = a - b + c$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi qoida — taqsimot qonuni: qavs oldidagi ko'paytuvchi qavsdagi har bir hadga ko'paytiriladi. Qarang: $3(2x - 5)$ — olti x minus o'n besh. Minus ikkini esa ham x ga, ham minus to'rtga ko'paytiramiz: minus ikki x va plyus sakkiz.`,
          board: [
            { type: 'write', text: r`$3(2x - 5) - 2(x - 4)$`, color: BLUE },
            { type: 'write', text: r`$= 6x - 15 - 2x + 8$` },
            { type: 'write', text: r`$= 4x - 7$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi $x = 3$ dagi qiymatini hisoblash juda oson: to'rtni uchga ko'paytirib, yettini ayiramiz. Javobni tanlang.`,
          board: [{ type: 'write', text: r`$4x - 7$, $x = 3$: $\ ?$`, color: RED }],
          check: {
            question: r`$3(2x - 5) - 2(x - 4)$ ifodaning $x = 3$ dagi qiymati nechaga teng?`,
            choices: [r`$5$`, r`$-11$`, r`$19$`, r`$-3$`],
            answerIndex: 0,
            explanation: r`Soddalashtirilgan ifoda $4x - 7$: $4\cdot 3 - 7 = 12 - 7 = 5$.`,
          },
        },
      ],
    },
    /* 5. equation problems */
    {
      materialLatex: r`\begin{rule}[tenglama tuzib masala yechish]
\begin{enumerate}
\item Noma'lum kattalikni $x$ bilan belgilang (ko'pincha kichigini).
\item Qolgan kattaliklarni $x$ orqali ifodalang.
\item Shartdagi tenglik («teng bo'ldi», «jami») asosida tenglama tuzing.
\item Tenglamani yeching.
\item Javobni masala ma'nosi bo'yicha tekshiring va \textbf{so'ralgan} kattalikni yozing.
\end{enumerate}
\end{rule}
\begin{example}
Ikki sonning yig'indisi $84$, biri ikkinchisidan $3$ marta katta. Sonlarni toping.
\end{example}
\begin{solution}
Kichik son $x$, katta son $3x$. Tenglama: $x + 3x = 84$, $4x = 84$, $x = 21$. Katta son $3\cdot 21 = 63$. Tekshirish: $21 + 63 = 84$, $63 = 3\cdot 21$.
\end{solution}`,
      steps: [
        {
          say: r`Endi masalaga qaytamiz. Birinchi qadam — noma'lumni belgilash. Kichik sonni x deymiz. Katta son undan uch marta katta, demak $3x$. Ko'rdingizmi, ikkala son ham bitta harf orqali yozildi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Kichik son: $x$', color: BLUE },
            { type: 'write', text: '2) Katta son: $3x$', color: BLUE },
          ],
        },
        {
          say: r`Shartda yig'indi 84 deyilgan — mana tenglama: $x + 3x = 84$. O'xshash hadlarni ixchamlaymiz: $4x = 84$, bundan x yigirma bir. Lekin to'xtamang! Masalada ikkala son so'ralgan: katta son 63.`,
          board: [
            { type: 'write', text: r`3) $x + 3x = 84$` },
            { type: 'write', text: r`4) $4x = 84$, $x = 21$` },
            { type: 'write', text: r`5) $3x = 63$; $21 + 63 = 84$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Bosqichlarni tartib bilan eslab qoling: belgilaymiz, ifodalaymiz, tenglama tuzamiz, yechamiz, tekshiramiz. Qani, keyingi savol: tenglamani to'g'ri tuza olasizmi?`,
          board: [
            { type: 'write', text: "Belgila → ifodala → tenglama → yech → tekshir", color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Ikki sonning yig'indisi $50$, biri ikkinchisidan $8$ ga katta. Kichik son $x$ bo'lsa, qaysi tenglama to'g'ri?`,
            choices: [r`$x + (x + 8) = 50$`, r`$x + 8x = 50$`, r`$x + 8 = 50$`],
            answerIndex: 0,
            explanation: r`Katta son $x + 8$; yig'indi $x + x + 8 = 50$, bundan $2x = 42$, $x = 21$, katta son $29$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$7a + 2a - 4a$ ifodaning $a = 6$ dagi qiymatini toping.
\end{example}
\begin{solution}
$7a + 2a - 4a = 5a$, $5\cdot 6 = 30$.
\end{solution}
\begin{example}
Tenglamani yeching: $2(x + 3) - (x - 5) = 20$.
\end{example}
\begin{solution}
$2x + 6 - x + 5 = 20$, $x + 11 = 20$, $x = 9$.
\end{solution}
\begin{example}[javonlar]
Birinchi javonda ikkinchisiga qaraganda $3$ marta ko'p kitob bor. Birinchi javondan $8$ ta kitob olinib, ikkinchisiga $12$ ta qo'yilsa, kitoblar teng bo'ladi. Har bir javonda nechtadan kitob bor edi?
\end{example}
\begin{solution}
Ikkinchi javonda $x$, birinchisida $3x$ kitob. $3x - 8 = x + 12$, $2x = 20$, $x = 10$. Javob: $30$ va $10$ ta. Tekshirish: $30 - 8 = 22 = 10 + 12$.
\end{solution}
\begin{example}[yosh]
Ota $40$ yoshda, o'g'li $10$ yoshda. Necha yildan keyin ota o'g'lidan $3$ marta katta bo'ladi?
\end{example}
\begin{solution}
$x$ yildan keyin: $40 + x = 3(10 + x)$, $40 + x = 30 + 3x$, $10 = 2x$, $x = 5$. Tekshirish: $45 = 3\cdot 15$.
\end{solution}
\begin{example}[olimpiada]
$p$ ning qanday qiymatida $2(px - 3) - 4(3x - 1)$ ifodaning qiymati $x$ ga bog'liq bo'lmaydi?
\end{example}
\begin{solution}
$2px - 6 - 12x + 4 = (2p - 12)x - 2$. $x$ oldidagi koeffitsiyent nol bo'lishi kerak: $2p = 12$, $p = 6$. Shunda ifoda har doim $-2$ ga teng.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi — osondan qiyinga. Birinchisi: $7a + 2a - 4a$. Koeffitsiyentlar: yetti qo'shuv ikki ayiruv to'rt — besh. Demak $5a$, va $a = 6$ da natija o'ttiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $7a + 2a - 4a = 5a$`, color: BLUE },
            { type: 'write', text: r`$a = 6$: $5\cdot 6 = 30$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — qavsli tenglama. Avval qavslarni ochamiz. Ikkinchi qavs oldida minus bor: minus besh plyus beshga aylanadi. Keyin o'xshash hadlarni ixchamlaymiz va oddiy tenglama hosil bo'ladi.`,
          board: [
            { type: 'write', text: r`2) $2(x + 3) - (x - 5) = 20$`, color: BLUE },
            { type: 'write', text: r`$2x + 6 - x + 5 = 20$` },
            { type: 'write', text: r`$x + 11 = 20$` },
            { type: 'write', text: r`$x = 9$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — javonlar. Ikkinchi javondagi kitoblarni x deymiz, birinchisida $3x$. Birinchidan sakkizta oldik — $3x - 8$, ikkinchisiga o'n ikkita qo'ydik — $x + 12$. Ular teng bo'ldi: mana tenglama!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) Javonlar', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -1],
                [-1, -1],
                [-1, 2],
                [-6, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [1, -1],
                [6, -1],
                [6, 2],
                [1, 2],
              ],
            },
            { type: 'point', at: [-3.5, 0.5], label: '3x' },
            { type: 'point', at: [3.5, 0.5], label: 'x' },
            { type: 'write', text: r`$3x - 8 = x + 12$` },
          ],
        },
        {
          say: r`Yechamiz: x larni chapga, sonlarni o'ngga o'tkazamiz — $2x = 20$. Ikkinchi javonda nechta kitob bor edi? Birinchisida-chi? Javobni tanlang va tekshirishni unutmang.`,
          board: [
            { type: 'write', text: r`$3x - x = 12 + 8$` },
            { type: 'write', text: r`$2x = 20$` },
          ],
          check: {
            question: 'Javonlarda nechtadan kitob bor edi (birinchi; ikkinchi)?',
            choices: [r`$30$ va $10$`, r`$10$ va $30$`, r`$20$ va $10$`, r`$30$ va $20$`],
            answerIndex: 0,
            explanation: r`$x = 10$ — ikkinchi javon, birinchisi $3x = 30$. Tekshirish: $30 - 8 = 22$ va $10 + 12 = 22$.`,
          },
        },
        {
          say: r`To'rtinchisi — yosh masalasi. Ota 40, o'g'li 10 yoshda. Diqqat: x yildan keyin ikkalasi ham x yoshga qariydi! Ota $40 + x$, o'g'il $10 + x$. Ota uch marta katta bo'ladi: $40 + x = 3(10 + x)$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $40 + x = 3(10 + x)$`, color: BLUE },
            { type: 'write', text: r`$40 + x = 30 + 3x$` },
            { type: 'write', text: r`$10 = 2x$, $x = 5$` },
            { type: 'write', text: r`Tekshirish: $45 = 3\cdot 15$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Va olimpiada savoli: p ning qaysi qiymatida ifoda x ga bog'liq bo'lmaydi? Qavslarni ochib, x li hadlarni yig'amiz: $(2p - 12)x$. Agar bu koeffitsiyent nol bo'lsa, x qanday bo'lmasin, ifoda doim minus ikki. Demak, p nechaga teng?`,
          board: [
            { type: 'write', text: r`5) $2(px - 3) - 4(3x - 1)$`, color: BLUE },
            { type: 'write', text: r`$= 2px - 6 - 12x + 4$` },
            { type: 'write', text: r`$= (2p - 12)x - 2$` },
          ],
          check: {
            question: r`$p$ ning qanday qiymatida $2(px - 3) - 4(3x - 1)$ ifoda $x$ ga bog'liq bo'lmaydi?`,
            choices: [r`$6$`, r`$12$`, r`$3$`, r`$-2$`],
            answerIndex: 0,
            explanation: r`$x$ oldidagi koeffitsiyent nol: $2p - 12 = 0$, $p = 6$. Shunda ifoda doim $-2$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
«$-$» oldidagi qavsda faqat birinchi hadning ishorasini o'zgartirish: $10 - (x - 3) = 10 - x - 3$ \emph{noto'g'ri}. To'g'risi: $10 - (x - 3) = 10 - x + 3 = 13 - x$.
\end{remark}
\begin{remark}[2-xato]
Manfiy ko'paytuvchini oxirgi hadga ko'paytirishni unutish: $-2(x - 4) = -2x - 8$ \emph{noto'g'ri}. $(-2)\cdot(-4) = +8$, shuning uchun $-2(x - 4) = -2x + 8$.
\end{remark}
\begin{remark}[3-xato]
$x$ ni topib, masalada so'ralgan kattalikni hisoblamaslik. «Katta sonni toping» deyilgan bo'lsa, $x = 21$ emas, $3x = 63$ javob bo'ladi. Javobni doim shart bilan solishtiring.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: minus oldidagi qavsda faqat birinchi hadning ishorasini o'zgartirish. $10 - (x - 3)$ ni $10 - x - 3$ deb yozishadi. Yo'q! Minus qavsning hamma a'zosiga tegadi: minus uch plyus uchga aylanadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$10 - (x - 3) = 10 - x - 3$ ✗`, color: RED },
            { type: 'write', text: r`$10 - (x - 3) = 10 - x + 3 = 13 - x$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: minus ikkini faqat x ga ko'paytirib, minus to'rtni unutish yoki uning ishorasini adashtirish. Minus ikki karra minus to'rt — plyus sakkiz, chunki manfiy son manfiyga ko'paytirilsa musbat chiqadi.`,
          board: [
            { type: 'write', text: r`$-2(x - 4) = -2x - 8$ ✗`, color: RED },
            { type: 'write', text: r`$-2(x - 4) = -2x + 8$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: x ni topdim — tamom, deb o'ylash. Ammo masalada boshqa kattalik so'ralgan bo'lishi mumkin. Shartni qayta o'qing va so'ralgan narsani yozing. Qani, tekshiramiz!`,
          board: [{ type: 'write', text: "Javob — so'ralgan kattalik!", color: RED }],
          check: {
            question: r`$5 - (2x - 7)$ ifodani soddalashtiring.`,
            choices: [r`$12 - 2x$`, r`$-2 - 2x$`, r`$12 + 2x$`, r`$-2x - 2$`],
            answerIndex: 0,
            explanation: r`Minus ikkala hadning ishorasini o'zgartiradi: $5 - 2x + 7 = 12 - 2x$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item O'xshash hadlar — harfiy qismi bir xil hadlar; ixchamlashda koeffitsiyentlar qo'shiladi.
\item $a + (b - c) = a + b - c$; $\ a - (b - c) = a - b + c$; $\ k(a + b) = ka + kb$.
\item Masala: belgilash $\to$ $x$ orqali ifodalash $\to$ tenglama $\to$ yechish $\to$ tekshirish.
\end{itemize}
\textbf{Keyingi mavzular:} tengsizliklar, 7-sinfda ko'phadlar va tenglamalar sistemasi — bularning barchasi bugungi ko'nikmalarga tayanadi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. O'xshash hadlarni ixchamlashda koeffitsiyentlarni qo'shamiz. Minus oldidagi qavsni ochganda ichidagi barcha ishoralar o'zgaradi, ko'paytuvchi esa har bir hadga ko'paytiriladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$5x - 3x + 7x = 9x$` },
            { type: 'write', text: r`$a - (b - c) = a - b + c$` },
            { type: 'write', text: r`$k(a + b) = ka + kb$` },
          ],
        },
        {
          say: r`Masalani tenglama bilan yechish besh bosqichdan iborat: belgilaymiz, ifodalaymiz, tenglama tuzamiz, yechamiz va tekshiramiz. Endi uy vazifasidagi masalalarni shu tartibda yeching. Omad!`,
          board: [
            { type: 'write', text: "Belgila → ifodala → tenglama → yech → tekshir", color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
