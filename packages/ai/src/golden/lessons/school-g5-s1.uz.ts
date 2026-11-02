import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Koordinata nurida x nuqtadagi kichik chiziqcha. */
const tick = (x: number) => ({
  type: 'line' as const,
  from: [x, -0.3] as [number, number],
  to: [x, 0.3] as [number, number],
});

/** 5-sinf. Natural sonlar: amallar qonunlari, daraja, amallar tartibi, koordinata nuri — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s1',
  locale: 'uz',
  grade: 5,
  plan: {
    title: 'Natural sonlar: amallar, daraja va amallar tartibi',
    objectives: [
      "Qo'shish va ko'paytirish qonunlaridan foydalanib, hisobni qulay usulda bajara oladi",
      'Qoldiqli bo‘lishni a = b·q + r ko‘rinishida yoza oladi',
      'Sonning kvadrati, kubi va darajasini hisoblay oladi',
      'Qavs va darajali ifodalarda amallar tartibini to‘g‘ri qo‘llay oladi',
      'Koordinata nurida nuqtani belgilay oladi va nuqtalar orasidagi masofani topa oladi',
    ],
    prerequisites: [
      "Ko'p xonali sonlarni qo'shish va ayirish",
      "Ustun shaklida ko'paytirish va bo'lish",
      "Ko'paytirish jadvali",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: natural sonlar va to‘rt amal',
        goal: 'Natural sonlar va amal komponentlarining nomlarini yangilash',
        keyPoints: [
          'Natural sonlar: 1, 2, 3, ... — sanashda ishlatiladi',
          "Qo'shiluvchi, yig'indi, ko'paytuvchi, ko'paytma, bo'linuvchi, bo'luvchi, bo'linma",
          'Javobni teskari amal bilan tekshirish',
        ],
        exampleIdeas: ['3240 : 6 = 540, tekshiruv 540·6 = 3240'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Kim haq?',
        goal: 'Bitta ifodaga ikki xil javob — kelishilgan tartib kerak',
        keyPoints: ['2 + 3·4: 20 yoki 14?', "Do'kondagi xarid masalasi"],
        exampleIdeas: ['Daftar 3 ta 4 ming so‘mdan va ruchka 2 ming so‘m'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Aqlli hisob: amallar qonunlari',
        goal: "O'rin almashtirish, guruhlash va taqsimot qonunlarini misollarda kashf etish",
        keyPoints: [
          'a + b = b + a, ab = ba',
          '(ab)c = a(bc)',
          'a(b + c) = ab + ac',
          'Qoldiqli bo‘lish: a = b·q + r, r < b',
        ],
        exampleIdeas: ['37·25·4 = 3700', '25·44 = 1100', '47 = 6·7 + 5'],
      },
      {
        id: 'powers',
        kind: 'define',
        title: 'Sonning darajasi',
        goal: "Darajani bir xil ko'paytuvchilar ko'paytmasining qisqa yozuvi sifatida kiritish",
        keyPoints: [
          'aⁿ — n ta a ning ko‘paytmasi',
          'asos va ko‘rsatkich',
          'kvadrat va kub',
          'a¹ = a',
        ],
        exampleIdeas: ['2³ = 8', '5² = 25', '3³ = 27', '10³ = 1000', '2¹⁰ = 1024'],
      },
      {
        id: 'order',
        kind: 'method',
        title: 'Amallar tartibi',
        goal: 'To‘rt bosqichli qoidani o‘rganish',
        keyPoints: [
          '1) qavs, 2) daraja, 3) ko‘paytirish va bo‘lish chapdan o‘ngga, 4) qo‘shish va ayirish chapdan o‘ngga',
          'Amallar ustiga tartib raqamini yozish',
        ],
        exampleIdeas: ['48 : (2 + 6)·3 − 5 = 13', '2 + 3·4 = 14'],
      },
      {
        id: 'ray',
        kind: 'define',
        title: 'Koordinata nuri',
        goal: 'Sonlarni nurda tasvirlash va masofani topish',
        keyPoints: [
          'Boshlanish nuqtasi O(0), birlik kesma, yo‘nalish',
          'A(5) — A nuqtaning koordinatasi 5',
          'A(a), B(b) orasidagi masofa b − a',
          'Bir bo‘linma 1 dan katta bo‘lishi mumkin',
        ],
        exampleIdeas: ['A(3), B(11): AB = 8', '0 dan 20 gacha 4 bo‘linma → 5 birlik'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: daraja → qavs va daraja → qoldiqli bo‘lish → olimpiada darajasidagi ifoda',
        keyPoints: [
          'Daraja qo‘shishdan oldin',
          'Qavs ichidagi daraja',
          'Qoldiqli bo‘lish masalasi',
          'Ko‘p qavatli ifoda',
        ],
        exampleIdeas: [
          '2 + 3² = 11, 2·3² = 18',
          '(17 + 3)² : 8 − 5·7 = 15',
          '100 o‘quvchi, avtobusda 30 o‘rin → 4 avtobus',
          '2⁵ − 3·(18 − 4²)³ = 8',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          '2³ ni 2·3 = 6 deb hisoblash',
          "48 : 8·3 da avval ko'paytirish",
          'Bo‘linmada nolni tushirib qoldirish',
        ],
        exampleIdeas: ['2³ = 8, 6 emas', '48 : 8·3 = 18, 2 emas', '3240 : 6 = 540, 54 emas'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy qoidalarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Qo'shish va ko'paytirish qonunlari (o'rin almashtirish, guruhlash, taqsimot) hisobni qulay qiladi, javob esa teskari amal bilan tekshiriladi.",
          "Daraja bir xil ko'paytuvchilar ko'paytmasining qisqa yozuvi: aⁿ da n ta a ko'paytiriladi, masalan 2³ = 8.",
          "Amallar tartibi: qavs, daraja, ko'paytirish va bo'lish, so'ng qo'shish va ayirish; bir xil bosqichdagi amallar chapdan o'ngga bajariladi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Sanashda ishlatiladigan $1, 2, 3, 4, \dots$ sonlar \textbf{natural sonlar} deyiladi. Eng kichik natural son $1$, eng kattasi yo'q.
\begin{remark}
Amallarning qismlari nomlari:
\begin{itemize}
\item $a + b = c$: $a$ va $b$ — qo'shiluvchilar, $c$ — yig'indi;
\item $a - b = c$: $a$ — kamayuvchi, $b$ — ayriluvchi, $c$ — ayirma;
\item $a \cdot b = c$: $a$ va $b$ — ko'paytuvchilar, $c$ — ko'paytma;
\item $a : b = c$: $a$ — bo'linuvchi, $b$ — bo'luvchi, $c$ — bo'linma.
\end{itemize}
\end{remark}
\begin{rule}[tekshiruv]
Har bir amalni teskari amal bilan tekshirish mumkin: $a - b = c$ bo'lsa, $c + b = a$; $a : b = c$ bo'lsa, $c \cdot b = a$. Masalan, $3240 : 6 = 540$, chunki $540 \cdot 6 = 3240$.
\end{rule}`,
      steps: [
        {
          say: r`Salom! Bugun natural sonlar bilan katta sayohat qilamiz. Eslaylik: bir, ikki, uch va hokazo — narsalarni sanashda ishlatadigan sonlar natural sonlar deyiladi. Ular ustida to'rt amal bajaramiz.`,
          board: [
            { type: 'write', text: r`Natural sonlar: $1, 2, 3, 4, \dots$`, color: BLUE },
            { type: 'write', text: "$a + b$: qo'shiluvchilar → yig'indi" },
            { type: 'write', text: r`$a \cdot b$: ko'paytuvchilar → ko'paytma` },
            { type: 'write', text: "$a : b$: bo'linuvchi, bo'luvchi → bo'linma" },
          ],
        },
        {
          say: r`Har qanday javobni teskari amal bilan tekshirish mumkin. Masalan, uch ming ikki yuz qirqni oltiga bo'lsak, besh yuz qirq chiqadi. Tekshiramiz: besh yuz qirqni oltiga ko'paytirsak, yana uch ming ikki yuz qirq. Demak to'g'ri!`,
          board: [
            { type: 'write', text: '$3240 : 6 = 540$', color: GREEN },
            { type: 'write', text: r`Tekshiruv: $540 \cdot 6 = 3240$ ✓` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Ayirmani qaysi amal bilan tekshiramiz? O'ylab ko'ring: ayirishga teskari amal qaysi?`,
          board: [{ type: 'write', text: '$905 - 378 = 527$. Qanday tekshiramiz?', color: RED }],
          check: {
            question: r`$905 - 378 = 527$ ekanini qanday tekshirish mumkin?`,
            choices: [r`$527 + 378 = 905$`, r`$527 - 378 = 149$`, r`$905 + 378 = 1283$`],
            answerIndex: 0,
            explanation: r`Ayirma bilan ayriluvchining yig'indisi kamayuvchiga teng bo'lishi kerak: $527 + 378 = 905$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[kim haq?]
Doskaga $2 + 3 \cdot 4$ ifoda yozildi. Ali: "$2 + 3 = 5$, $5 \cdot 4 = 20$". Vali: "$3 \cdot 4 = 12$, $2 + 12 = 14$". Kim haq?
\end{example}
Hayotiy ma'nosi: siz $3$ ta daftarni $4$ ming so'mdan va bitta ruchkani $2$ ming so'mga oldingiz. Jami $2 + 3 \cdot 4 = 14$ ming so'm to'laysiz, $20$ emas. Demak hamma bir xil javob olishi uchun \textbf{amallar tartibi} haqida kelishib olish kerak.`,
      steps: [
        {
          say: r`Endi qiziq voqea. Doskaga ikki qo'shuv uch karra to'rt yozildi. Ali avval qo'shdi va yigirma oldi. Vali avval ko'paytirdi va o'n to'rt oldi. Bitta ifoda — ikki xil javob! Siz qanday o'ylaysiz, kim haq?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Kim haq?', color: BLUE },
            { type: 'formula', latex: r`2 + 3 \cdot 4 = \ ?` },
            { type: 'write', text: r`Ali: $5 \cdot 4 = 20$` },
            { type: 'write', text: 'Vali: $2 + 12 = 14$' },
          ],
        },
        {
          say: r`Do'konni tasavvur qiling: uchta daftar to'rt ming so'mdan va bitta ruchka ikki ming so'm. Uchta daftar — o'n ikki ming, ruchka bilan — o'n to'rt ming. Vali haq! Lekin buni har safar o'ylab o'tirmaslik uchun qat'iy qoida kerak.`,
          board: [
            {
              type: 'write',
              text: r`$3$ daftar $\cdot 4$ ming $+ 2$ ming $= 14$ ming`,
              color: GREEN,
            },
            { type: 'write', text: 'Amallar tartibi kerak!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\begin{property}[qo'shish va ko'paytirish qonunlari]
\begin{itemize}
\item O'rin almashtirish: $a + b = b + a$, $\; a \cdot b = b \cdot a$.
\item Guruhlash: $(a + b) + c = a + (b + c)$, $\; (a \cdot b) \cdot c = a \cdot (b \cdot c)$.
\item Taqsimot: $a \cdot (b + c) = a \cdot b + a \cdot c$.
\end{itemize}
\end{property}
\begin{example}
$37 \cdot 25 \cdot 4 = 37 \cdot (25 \cdot 4) = 37 \cdot 100 = 3700$.

$25 \cdot 44 = 25 \cdot (40 + 4) = 1000 + 100 = 1100$.
\end{example}
\begin{definition}
$a$ ni $b$ ga qoldiqli bo'lish — $a = b \cdot q + r$ ko'rinishida yozish, bunda $q$ — to'liqsiz bo'linma, $r$ — qoldiq va $0 \le r < b$.
\end{definition}
Masalan, $47 = 6 \cdot 7 + 5$: $47$ ni $6$ ga bo'lsak, bo'linma $7$, qoldiq $5$.`,
      steps: [
        {
          say: r`Avval aqlli hisobni o'rganamiz. O'ttiz yetti karra yigirma besh karra to'rt. Ketma-ket ko'paytirish qiyin. Lekin qarang: yigirma besh karra to'rt — roppa-rosa yuz! Guruhlash qonuni shunday qilishga ruxsat beradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Aqlli hisob', color: BLUE },
            { type: 'write', text: r`$37 \cdot 25 \cdot 4 = 37 \cdot (25 \cdot 4)$` },
            { type: 'write', text: r`$= 37 \cdot 100 = 3700$`, color: GREEN },
            { type: 'write', text: 'Guruhlash: $(ab)c = a(bc)$' },
          ],
        },
        {
          say: r`Yana bir sir: taqsimot qonuni. Yigirma besh karra qirq to'rtni yigirma besh karra qirq qo'shuv yigirma besh karra to'rt deb yozamiz: ming qo'shuv yuz — ming yuz. Endi qoldiqli bo'lishni eslang: qirq yettida oltita yetti va yana besh qoladi.`,
          board: [
            { type: 'formula', latex: r`a(b + c) = ab + ac` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$25 \cdot 44 = 25 \cdot 40 + 25 \cdot 4 = 1100$` },
            { type: 'write', text: r`Qoldiqli: $47 = 6 \cdot 7 + 5$, $\ 5 < 6$`, color: BLUE },
          ],
        },
        {
          say: r`Endi siz sinab ko'ring. To'rt karra o'n yetti karra yigirma beshni qulay usulda hisoblang. Qaysi ikki sonni birinchi ko'paytirish qulay?`,
          board: [{ type: 'write', text: r`$4 \cdot 17 \cdot 25 = \ ?$`, color: RED }],
          check: {
            question: r`$4 \cdot 17 \cdot 25$ nimaga teng?`,
            choices: [r`$1700$`, r`$1600$`, r`$170$`, r`$1725$`],
            answerIndex: 0,
            explanation: r`O'rin almashtiramiz va guruhlaymiz: $(4 \cdot 25) \cdot 17 = 100 \cdot 17 = 1700$.`,
          },
        },
      ],
    },
    /* 4. powers */
    {
      materialLatex: r`\begin{definition}
$n$ ta bir xil $a$ ko'paytuvchining ko'paytmasi $a$ sonining $n$-\textbf{darajasi} deyiladi va $a^n$ ko'rinishida yoziladi:
\[ a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n\ \text{ta}}. \]
$a$ — daraja \textbf{asosi}, $n$ — daraja \textbf{ko'rsatkichi}.
\end{definition}
\begin{example}
$2^3 = 2 \cdot 2 \cdot 2 = 8$; $\quad 5^2 = 25$ («besh kvadrat»); $\quad 3^3 = 27$ («uch kub»); $\quad 10^3 = 1000$.
\end{example}
\begin{remark}
Har qanday son uchun $a^1 = a$. Darajalar juda tez o'sadi: $2^{10} = 1024$.
\end{remark}`,
      steps: [
        {
          say: r`Endi yangi amal — darajaga ko'tarish. Ikki karra ikki karra ikkini uzun yozish noqulay. Matematiklar qisqa yozuv o'ylab topishgan: ikki uchinchi darajada. Pastdagi katta son — asos, tepadagi kichik son — ko'rsatkich.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Sonning darajasi', color: BLUE },
            {
              type: 'formula',
              latex: r`a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n\ \text{ta}}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: '$a$ — asos, $n$ — ko‘rsatkich' },
          ],
        },
        {
          say: r`Qarang: ikki kub — uchta ikkining ko'paytmasi, sakkiz. Besh kvadrat — yigirma besh. O'n kub — ming, ya'ni birdan keyin uchta nol. Ko'rsatkich ko'paytuvchilar sonini bildiradi, ko'paytuvchini emas!`,
          board: [
            { type: 'write', text: r`$2^3 = 2 \cdot 2 \cdot 2 = 8$` },
            { type: 'write', text: r`$5^2 = 5 \cdot 5 = 25$` },
            { type: 'write', text: r`$10^3 = 1000$, $\ a^1 = a$` },
            { type: 'write', text: '$2^{10} = 1024$ — tez o‘sadi!', color: GREEN },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Uch to'rtinchi darajada nechaga teng? Uchni to'rt marta ko'paytiring: avval to'qqiz, keyin...`,
          board: [{ type: 'write', text: r`$3^4 = \ ?$`, color: RED }],
          check: {
            question: r`$3^4$ nimaga teng?`,
            choices: [r`$81$`, r`$12$`, r`$27$`, r`$64$`],
            answerIndex: 0,
            explanation: r`$3^4 = 3 \cdot 3 \cdot 3 \cdot 3 = 9 \cdot 9 = 81$. $12 = 3 \cdot 4$ — bu xato yo'l.`,
          },
        },
      ],
    },
    /* 5. order of operations */
    {
      materialLatex: r`\begin{rule}[amallar tartibi]
\begin{enumerate}
\item Qavs ichidagi amallar.
\item Darajaga ko'tarish.
\item Ko'paytirish va bo'lish — chapdan o'ngga, qaysi biri oldin kelsa.
\item Qo'shish va ayirish — chapdan o'ngga.
\end{enumerate}
\end{rule}
\begin{example}
$48 : (2 + 6) \cdot 3 - 5$.
\end{example}
\begin{solution}
\begin{align*}
2 + 6 &= 8 \quad \text{(qavs)}\\
48 : 8 &= 6\\
6 \cdot 3 &= 18\\
18 - 5 &= 13.
\end{align*}
\end{solution}
\begin{remark}
Amallar ustiga ularning tartib raqamini yozib qo'ysangiz, xato kamayadi.
\end{remark}`,
      steps: [
        {
          say: r`Endi Ali va Vali bahsini hal qiluvchi qoida. To'rt bosqich: birinchi qavslar, ikkinchi darajalar, uchinchi ko'paytirish va bo'lish, to'rtinchi qo'shish va ayirish. Bir xil bosqichdagi amallar chapdan o'ngga bajariladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Amallar tartibi', color: BLUE },
            { type: 'write', text: '1) qavs' },
            { type: 'write', text: '2) daraja' },
            { type: 'write', text: r`3) $\cdot$ va $:$ — chapdan o'ngga` },
            { type: 'write', text: "4) $+$ va $-$ — chapdan o'ngga" },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: qirq sakkiz bo'lingan qavs ichida ikki qo'shuv olti, karra uch, ayiruv besh. Avval qavs: sakkiz. Keyin chapdan o'ngga: qirq sakkiz bo'lingan sakkiz — olti, olti karra uch — o'n sakkiz. Oxirida ayirish: o'n uch.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`48 : (2 + 6) \cdot 3 - 5` },
            { type: 'write', text: r`$= 48 : 8 \cdot 3 - 5$` },
            { type: 'write', text: r`$= 6 \cdot 3 - 5$` },
            { type: 'write', text: '$= 18 - 5 = 13$', color: GREEN },
          ],
        },
        {
          say: r`Endi siz. Yigirma ayiruv o'n ikki bo'lingan to'rt karra ikki. Qavs yo'q, daraja yo'q. Avval bo'lish va ko'paytirish chapdan o'ngga, keyin ayirish.`,
          board: [{ type: 'write', text: r`$20 - 12 : 4 \cdot 2 = \ ?$`, color: RED }],
          check: {
            question: r`$20 - 12 : 4 \cdot 2$ ning qiymatini toping.`,
            choices: [r`$14$`, r`$4$`, r`$26$`],
            answerIndex: 0,
            explanation: r`$12 : 4 = 3$, $3 \cdot 2 = 6$, so'ng $20 - 6 = 14$. Ayirishni oldin bajarsak, $4$ degan noto'g'ri javob chiqadi.`,
          },
        },
      ],
    },
    /* 6. number ray */
    {
      materialLatex: r`\begin{definition}
Boshlanish nuqtasi $O$ ga $0$ soni mos keladigan, \textbf{birlik kesma} tanlangan va yo'nalishi strelka bilan ko'rsatilgan nur \textbf{koordinata nuri} deyiladi.
\end{definition}
Nurdagi har bir nuqtaga bitta son — uning \textbf{koordinatasi} mos keladi. $A(5)$ yozuvi «$A$ nuqtaning koordinatasi $5$» deb o'qiladi. O'ngdagi nuqtaning koordinatasi kattaroq.
\begin{rule}
$A(a)$ va $B(b)$ nuqtalar orasidagi masofa ($b > a$): $AB = b - a$. Kesma o'rtasining koordinatasi $\frac{a + b}{2}$.
\end{rule}
\begin{example}
$A(3)$, $B(11)$: $AB = 11 - 3 = 8$, o'rtasi $\frac{3 + 11}{2} = 7$.
\end{example}
\begin{remark}
Bir bo'linma har doim $1$ ga teng bo'lishi shart emas: $0$ dan $20$ gacha $4$ ta teng bo'linma bo'lsa, bir bo'linma $20 : 4 = 5$ birlik.
\end{remark}`,
      steps: [
        {
          say: r`Endi sonlarni chizib ko'ramiz. Nur chizaman, uning boshiga nol yozaman va teng kesmalar — birlik kesmalar ajrataman. Bu koordinata nuri. Har bir nuqtaga son mos keladi: A nuqta uchda, B nuqta o'n birda.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Koordinata nuri', color: BLUE },
            { type: 'line', from: [-6.5, 0], to: [7.5, 0] },
            { type: 'line', from: [7.5, 0], to: [6.8, 0.4] },
            { type: 'line', from: [7.5, 0], to: [6.8, -0.4] },
            tick(-6),
            tick(-5),
            tick(-4),
            tick(-3),
            tick(-2),
            tick(-1),
            tick(0),
            tick(1),
            tick(2),
            tick(3),
            tick(4),
            tick(5),
            tick(6),
            { type: 'point', at: [-6, 0], label: 'O(0)' },
            { type: 'point', at: [-3, 0], label: 'A(3)' },
            { type: 'point', at: [5, 0], label: 'B(11)' },
          ],
        },
        {
          say: r`A dan B gacha nechta birlik kesma bor? Sanab ko'ring — sakkizta. Hisob bilan ham shunday: kattasidan kichigini ayiramiz, o'n bir ayiruv uch — sakkiz. O'rtasi esa yettida.`,
          board: [
            { type: 'write', text: '$AB = 11 - 3 = 8$', color: GREEN },
            { type: 'write', text: r`O'rtasi: $\frac{3 + 11}{2} = 7$` },
            { type: 'write', text: '$0$ dan $20$ gacha $4$ bo‘linma: $20 : 4 = 5$' },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. C nuqta oltida, D nuqta o'n to'rtda. Ular orasidagi masofa qancha va kesma o'rtasi qayerda?`,
          board: [{ type: 'write', text: r`$C(6)$, $D(14)$: $CD = \ ?$`, color: RED }],
          check: {
            question: r`$C(6)$ va $D(14)$ nuqtalar berilgan. $CD$ masofa va $CD$ kesma o'rtasining koordinatasi?`,
            choices: [r`$8$ va $10$`, r`$20$ va $10$`, r`$8$ va $7$`, r`$9$ va $10$`],
            answerIndex: 0,
            explanation: r`$CD = 14 - 6 = 8$, o'rtasi $\frac{6 + 14}{2} = 10$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Hisoblang: $2 + 3^2$ va $2 \cdot 3^2$.
\end{example}
\begin{solution}
Daraja birinchi: $3^2 = 9$. $2 + 9 = 11$; $\; 2 \cdot 9 = 18$.
\end{solution}
\begin{example}
Hisoblang: $(17 + 3)^2 : 8 - 5 \cdot 7$.
\end{example}
\begin{solution}
Qavs: $20$. Daraja: $20^2 = 400$. Bo'lish va ko'paytirish: $400 : 8 = 50$, $5 \cdot 7 = 35$. Ayirish: $50 - 35 = 15$.
\end{solution}
\begin{example}[avtobus]
Ekskursiyaga $100$ o'quvchi boradi. Har bir avtobusda $30$ ta o'rin bor. Nechta avtobus kerak?
\end{example}
\begin{solution}
$100 = 30 \cdot 3 + 10$. Uchta avtobus to'ladi, yana $10$ o'quvchi qoladi, ularga ham avtobus kerak: jami $4$ ta avtobus.
\end{solution}
\begin{example}[imtihon darajasi]
Hisoblang: $2^5 - 3 \cdot (18 - 4^2)^3$.
\end{example}
\begin{solution}
Qavs ichida avval daraja: $4^2 = 16$, $18 - 16 = 2$. So'ng $2^3 = 8$, $2^5 = 32$. Ko'paytirish: $3 \cdot 8 = 24$. Ayirish: $32 - 24 = 8$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: ikki qo'shuv uch kvadrat. Daraja qo'shishdan oldin! Uch kvadrat — to'qqiz, ikki qo'shuv to'qqiz — o'n bir. Ikki karra uch kvadrat esa o'n sakkiz, o'ttiz olti emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $2 + 3^2 = 2 + 9 = 11$', color: GREEN },
            { type: 'write', text: r`$\ \ \ 2 \cdot 3^2 = 2 \cdot 9 = 18$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: qavs ichida o'n yetti qo'shuv uch, kvadratga ko'tarilgan, bo'lingan sakkiz, ayiruv besh karra yetti. Qadam-baqadam: qavs — yigirma, daraja — to'rt yuz, bo'lish — ellik, ko'paytirish — o'ttiz besh, ayirish — o'n besh.`,
          board: [
            { type: 'write', text: r`2) $(17 + 3)^2 : 8 - 5 \cdot 7$`, color: BLUE },
            { type: 'write', text: r`$= 20^2 : 8 - 5 \cdot 7$` },
            { type: 'write', text: '$= 400 : 8 - 35$' },
            { type: 'write', text: '$= 50 - 35 = 15$', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — hayotiy masala. Yuz o'quvchi, har avtobusda o'ttiz o'rin. Qoldiqli bo'lamiz: yuz — o'ttiz karra uch qo'shuv o'n. Uchta avtobus to'ladi, lekin o'nta o'quvchini qoldirib ketolmaymiz-ku! Siz qanday o'ylaysiz, nechta avtobus kerak?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) $100$ o‘quvchi, avtobusda $30$ o‘rin', color: BLUE },
            { type: 'write', text: r`$100 = 30 \cdot 3 + 10$` },
          ],
          check: {
            question: 'Nechta avtobus kerak?',
            choices: ['$4$', '$3$', '$10$'],
            answerIndex: 0,
            explanation: r`Uchta avtobusga $90$ o'quvchi sig'adi, qolgan $10$ kishiga to'rtinchi avtobus kerak.`,
          },
        },
        {
          say: r`Va imtihon darajasidagi misol. Ikki beshinchi darajada ayiruv uch karra qavs ichida o'n sakkiz ayiruv to'rt kvadrat, qavs kubda. Avval qavs ichi: to'rt kvadrat o'n olti, o'n sakkiz ayiruv o'n olti — ikki. Keyin darajalar: ikki kub sakkiz, ikki beshinchi darajada o'ttiz ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`2^5 - 3 \cdot (18 - 4^2)^3` },
            { type: 'write', text: r`$= 2^5 - 3 \cdot (18 - 16)^3$` },
            { type: 'write', text: r`$= 2^5 - 3 \cdot 2^3$` },
            { type: 'write', text: r`$= 32 - 3 \cdot 8$` },
          ],
        },
        {
          say: r`Oxirida ko'paytirish va ayirish: uch karra sakkiz — yigirma to'rt, o'ttiz ikki ayiruv yigirma to'rt — sakkiz. Endi o'zingiz bitta shunday misol yeching!`,
          board: [
            { type: 'write', text: '$= 32 - 24 = 8$', color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$3^3 - (2 + 3)^2 : 5$ ni hisoblang.`,
            choices: [r`$22$`, r`$2$`, r`$32$`],
            answerIndex: 0,
            explanation: r`$3^3 = 27$, $(2 + 3)^2 = 25$, $25 : 5 = 5$, $27 - 5 = 22$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$2^3$ ni $2 \cdot 3 = 6$ deb hisoblash. Ko'rsatkich — ko'paytuvchi emas, ko'paytuvchilar soni: $2^3 = 2 \cdot 2 \cdot 2 = 8$.
\end{remark}
\begin{remark}[2-xato]
Ko'paytirishni har doim bo'lishdan oldin bajarish. $48 : 8 \cdot 3$ da $8 \cdot 3 = 24$, $48 : 24 = 2$ — \emph{noto'g'ri}. Ular chapdan o'ngga bajariladi: $48 : 8 = 6$, $6 \cdot 3 = 18$.
\end{remark}
\begin{remark}[3-xato]
Bo'linmada nolni tushirib qoldirish: $3240 : 6 = 54$ — noto'g'ri. Tekshiruv: $54 \cdot 6 = 324 \ne 3240$. To'g'risi $540$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: ikki kubni ikki karra uch, ya'ni olti deb yozish. Yo'q! Uch — bu nechta ikki ko'paytirilishini bildiradi: ikki karra ikki karra ikki, sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2^3 = 2 \cdot 3 = 6$ ✗`, color: RED },
            { type: 'write', text: r`$2^3 = 2 \cdot 2 \cdot 2 = 8$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: bo'lingan nolni yo'qotish. Uch ming ikki yuz qirqni oltiga bo'lib, ellik to'rt deb yozishadi. Tekshiramiz: ellik to'rt karra olti — uch yuz yigirma to'rt, uch ming emas! Teskari amal xatoni darrov ko'rsatadi.`,
          board: [
            { type: 'write', text: '$3240 : 6 = 54$ ✗', color: RED },
            { type: 'write', text: r`$54 \cdot 6 = 324 \ne 3240$` },
            { type: 'write', text: '$3240 : 6 = 540$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: ko'paytirishni har doim bo'lishdan oldin bajarish. Aslida ular teng huquqli va chapdan o'ngga bajariladi. Qaysi javob to'g'ri?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$48 : 8 \cdot 3 = 48 : 24 = 2$ ✗`, color: RED },
          ],
          check: {
            question: r`$48 : 8 \cdot 3$ nimaga teng?`,
            choices: [r`$18$`, r`$2$`, r`$24$`],
            answerIndex: 0,
            explanation: r`Bo'lish va ko'paytirish chapdan o'ngga: $48 : 8 = 6$, keyin $6 \cdot 3 = 18$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Qonunlar: $a + b = b + a$, $ab = ba$, $(ab)c = a(bc)$, $a(b + c) = ab + ac$ — hisobni qulay qiladi.
\item Qoldiqli bo'lish: $a = b \cdot q + r$, $0 \le r < b$.
\item Daraja: $a^n$ — $n$ ta $a$ ning ko'paytmasi.
\item Amallar tartibi: qavs → daraja → $\cdot$, $:$ → $+$, $-$; bir bosqichda chapdan o'ngga.
\item Koordinata nurida $A(a)$, $B(b)$ orasidagi masofa $b - a$.
\end{itemize}
\textbf{Keyingi mavzular:} bo'linish belgilari, tub sonlar, EKUB va EKUK — ular ham ko'paytirish va darajaga tayanadi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Amallar qonunlari hisobni osonlashtiradi, javobni esa teskari amal bilan tekshiramiz. Daraja — bir xil ko'paytuvchilarning qisqa yozuvi. Amallar tartibi: qavs, daraja, ko'paytirish va bo'lish, keyin qo'shish va ayirish.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: '$a(b + c) = ab + ac$' },
            { type: 'write', text: '$a^n$: $n$ ta $a$ ko‘paytiriladi' },
            { type: 'write', text: r`qavs → daraja → $\cdot\,:$ → $+\,-$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Koordinata nuri sonlarni ko'rish imkonini beradi: o'ngdagi son katta, masofa esa ayirma. Keyingi darsda bo'linish belgilari va tub sonlarni o'rganamiz. Barakalla, bugun ajoyib ishladingiz!`,
          board: [
            { type: 'write', text: '$AB = b - a$' },
            { type: 'write', text: "Keyin: bo'linish belgilari, tub sonlar", color: GREEN },
          ],
        },
      ],
    },
  ],
};
