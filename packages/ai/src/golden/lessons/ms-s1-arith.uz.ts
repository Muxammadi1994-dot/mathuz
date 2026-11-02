import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Milliy sertifikat, 1-bosqich. Sonlar va kasrlar: amallar tartibi, kasrlar, bo'linish, EKUB/EKUK, foizlar, proporsiya — oltin dars (imtihonga tayyorlov). */
export const lesson: GoldenLesson = {
  topicId: 'ms-s1-arith',
  locale: 'uz',
  grade: null,
  plan: {
    title: 'Sonlar va kasrlar (Milliy sertifikat)',
    objectives: [
      "Amallar tartibiga rioya qilib, oddiy va o'nli kasrli ifodalarni tez va xatosiz hisoblay oladi",
      "Bo'linish belgilari, EKUB va EKUK yordamida qoldiqli va davriylik masalalarini yecha oladi",
      'Foiz, nisbat va proporsiyaga oid masalalarni koeffitsient (ko‘paytuvchi) usuli bilan yecha oladi',
      'Baholash, oxirgi raqam va javobni o‘rniga qo‘yish usullari bilan vaqtni tejay oladi',
      'Imtihonning 1–12-topshiriqlaridagi tipik tuzoqlarni taniy oladi',
    ],
    prerequisites: [
      'Natural sonlar ustida amallar',
      'Oddiy va o‘nli kasrlar',
      'Musbat va manfiy sonlar',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Bu blok imtihonda qayerda?',
        goal: 'Imtihon formatini va sonlar blokining o‘rnini tushuntirish',
        keyPoints: [
          '150 daqiqa, 45 topshiriq: 35 ta yopiq (1 ball), 10 ta ochiq (2 ball)',
          '1–12-topshiriqlar 5–7-sinf materiali: sonlar, kasrlar, foizlar',
          'Maqsad: har biriga 2 daqiqadan oshmasin, xatosiz',
        ],
        exampleIdeas: ['1/2 + 1/3 = 5/6'],
      },
      {
        id: 'fractions',
        kind: 'method',
        title: 'Amallar tartibi va kasrlar',
        goal: 'Kasrli ifodalarni hisoblash algoritmini mustahkamlash',
        keyPoints: [
          'Qavs → daraja → ko‘paytirish/bo‘lish (chapdan o‘ngga) → qo‘shish/ayirish',
          'Qo‘shish-ayirishda umumiy maxraj = EKUK',
          'Aralash sonni ko‘paytirish va bo‘lishdan oldin noto‘g‘ri kasrga aylantirish',
          "O'nli kasrlarni oddiy kasrga o'tkazish: 0,25 = 1/4, 0,125 = 1/8",
        ],
        exampleIdeas: [
          '24 : 4 · 2 = 12',
          '5/6 − 3/8 = 11/24',
          '2 1/4 : 1 1/2 = 1 1/2',
          '0,2 · 5/8 = 1/8',
        ],
      },
      {
        id: 'divisibility',
        kind: 'method',
        title: "Bo'linish, EKUB va EKUK",
        goal: "Bo'linish belgilari va tub ko'paytuvchilarga ajratish orqali EKUB/EKUK masalalarini yechish",
        keyPoints: [
          "2, 5, 10 — oxirgi raqam; 3, 9 — raqamlar yig'indisi; 4 — oxirgi ikki raqam",
          'EKUB — umumiy tub ko‘paytuvchilar kichik darajada, EKUK — hammasi katta darajada',
          'EKUB(a, b) · EKUK(a, b) = a · b',
          '«Yana birga» masalalari — EKUK',
        ],
        exampleIdeas: [
          '4572 : 36 = 127',
          'EKUB(84, 90) = 6, EKUK = 1260',
          'Avtobuslar 12 va 18 daqiqa → 8:36',
        ],
      },
      {
        id: 'percent',
        kind: 'method',
        title: 'Foiz, nisbat va proporsiya',
        goal: 'Foiz masalalarini ko‘paytuvchi orqali, proporsiyani asosiy xossa orqali yechish',
        keyPoints: [
          'p% = p/100; sonning p% i — ko‘paytirish, foizi bo‘yicha son — bo‘lish',
          '+p% → ×(1 + p/100), −p% → ×(1 − p/100); ketma-ket o‘zgarishlar ko‘paytiriladi',
          'a : b = c : d ⇔ ad = bc; to‘g‘ri va teskari proporsionallik',
          'Sonni a : b nisbatda bo‘lish — qismlar soni a + b',
        ],
        exampleIdeas: [
          '240 ning 15% i = 36',
          '+20%, −20% → −4%',
          '6 ishchi 12 kun → 9 ishchi 8 kun',
          '120 = 45 + 75',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Imtihon misollari: oddiydan eng qiyingacha',
        goal: 'Blokning eng ko‘p uchraydigan topshiriq turlarini to‘liq yechish',
        keyPoints: [
          'Kasrli ifoda',
          'Modul va manfiy sonlar',
          'Kasrlarni taqqoslash',
          'Qoldiqli bo‘linish va EKUK',
          '«Tarvuz» foiz masalasi',
        ],
        exampleIdeas: [
          '(3/4 − 2/3) · 24 + 0,5 : 1/4 = 4',
          '|−7| − |3 − 8| + (−2)^3 = −6',
          '5/8, 7/12, 2/3 — eng kattasi 2/3',
          '4, 6, 9 ga bo‘lganda 3, 5, 8 qoldiq → 35',
          '99% suv → 98% suv: 100 kg → 50 kg',
        ],
      },
      {
        id: 'speed',
        kind: 'method',
        title: 'Vaqtni tejash usullari',
        goal: 'Hisoblamay turib variantlarni saralash va javobni tekshirish',
        keyPoints: [
          'Baholash: sonlarni yaxlitlab, javob tartibini topish',
          'Oxirgi raqam va kvadratlar ayirmasi',
          'Javobni masala shartiga qo‘yib tekshirish',
        ],
        exampleIdeas: ['19,8 · 5,1 : 9,9 = 10,2', '37 · 43 = 40² − 3² = 1591', '99 · 101 = 9999'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Imtihondagi tipik tuzoqlar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, to'g'ri usulni mustahkamlash",
        keyPoints: [
          'Surat va maxrajlarni alohida qo‘shish',
          'Amallar tartibini buzish va −3² = 9 deb olish',
          'Foizni noto‘g‘ri asosdan hisoblash',
        ],
        exampleIdeas: ['1/2 + 1/3 ≠ 2/5', '12 − 6 : 3 · 2 = 8', '−30% dan keyin 70 000 → 100 000'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa va keyingi qadamlar',
        goal: 'Asosiy usullarni jamlash va mashq rejasini berish',
        keyPoints: [
          "Kasrli ifodalarda amallar tartibi qat'iy: qavs, daraja, ko'paytirish va bo'lish chapdan o'ngga, so'ng qo'shish va ayirish; qo'shishda umumiy maxraj EKUK bo'ladi.",
          "Foiz masalalarida o'zgarishni ko'paytuvchi bilan yozamiz: p% oshish 1 + p/100 ga, p% kamayish 1 − p/100 ga ko'paytirish, ketma-ket o'zgarishlar esa ko'paytiriladi.",
          "Imtihonda 1–12-topshiriqlarga 2 daqiqadan ko'p vaqt sarflamaymiz: baholash, oxirgi raqam va javobni o'rniga qo'yish bilan tekshiramiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Milliy sertifikat matematika imtihoni \textbf{150 daqiqa} davom etadi va \textbf{45 ta} topshiriqdan iborat:
\begin{itemize}
\item 1–35-topshiriqlar — \textbf{yopiq} (to'rtta javob variantidan bittasini tanlash), har biri 1 ball;
\item 36–45-topshiriqlar — \textbf{ochiq} (javobni o'zingiz yozasiz), har biri 2 ball.
\end{itemize}
Birinchi 12 ta topshiriq asosan 5–7-sinf materialidan tuziladi: natural sonlar, kasrlar, foizlar, nisbat va proporsiya. Ular eng "arzon" ballar: bu yerda xato qilmaslik va vaqtni tejash muhim.
\begin{remark}
O'rtacha bir topshiriqqa $150 : 45 \approx 3{,}3$ daqiqa to'g'ri keladi. Agar 1–12-topshiriqlarni 2 daqiqadan yechsangiz, qiyin topshiriqlar uchun 15 daqiqadan ortiq vaqt yig'iladi.
\end{remark}`,
      steps: [
        {
          say: r`Assalomu alaykum! Bugun Milliy sertifikatning eng "arzon", lekin eng ko'p ball yo'qotiladigan bloki — sonlar va kasrlarni takrorlaymiz. Avval imtihon formatini eslaylik: 150 daqiqa, 45 ta topshiriq.`,
          board: [
            { type: 'write', text: 'Milliy sertifikat: 150 daqiqa, 45 topshiriq', color: BLUE },
            { type: 'write', text: '1–35: yopiq (test), har biri 1 ball' },
            { type: 'write', text: '36–45: ochiq (javob yoziladi), har biri 2 ball' },
          ],
        },
        {
          say: r`Birinchi o'n ikkita topshiriq asosan 5–7-sinf materiali: kasrlar, foizlar, bo'linish. Ular oson, lekin shoshilib qilingan bitta xato butun ballni olib ketadi. Bizning maqsad — har biriga ikki daqiqadan oshirmay, xatosiz yechish.`,
          board: [
            { type: 'write', text: '1–12: 5–7-sinf — sonlar, kasrlar, foizlar', color: RED },
            { type: 'write', text: r`O'rtacha: $150 : 45 \approx 3{,}3$ daqiqa` },
            { type: 'write', text: 'Maqsad: ≤ 2 daqiqa, xatosiz', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Qizib olish uchun bitta oddiy savol. Ikkidan bir va uchdan birni qo'shing. Javobni bir necha soniyada toping — imtihonda aynan shu tezlik kerak.`,
          board: [{ type: 'write', text: r`$\frac{1}{2} + \frac{1}{3} = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{1}{2} + \frac{1}{3}$ nimaga teng?`,
            choices: [r`$\frac{5}{6}$`, r`$\frac{2}{5}$`, r`$\frac{1}{6}$`, r`$\frac{2}{6}$`],
            answerIndex: 0,
            explanation: r`Umumiy maxraj $6$: $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.`,
          },
        },
      ],
    },
    /* 2. fractions */
    {
      materialLatex: r`\begin{rule}[amallar tartibi]
\begin{enumerate}
\item Qavs ichidagi amallar;
\item darajaga ko'tarish;
\item ko'paytirish va bo'lish — \textbf{chapdan o'ngga}, yozilish tartibida;
\item qo'shish va ayirish — chapdan o'ngga.
\end{enumerate}
\end{rule}
Masalan, $24 : 4 \cdot 2 = 6 \cdot 2 = 12$ (lekin $24 : 8 = 3$ emas!), $2 + 3 \cdot 2^2 = 2 + 12 = 14$.
\begin{rule}[kasrlar]
\[ \frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}, \qquad \frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd}, \qquad \frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}. \]
Qo'shish va ayirishda eng qulay umumiy maxraj — maxrajlarning EKUKi. Aralash sonlarni ko'paytirish va bo'lishdan oldin noto'g'ri kasrga aylantiramiz.
\end{rule}
\begin{example}
$\frac{5}{6} - \frac{3}{8} = \frac{20}{24} - \frac{9}{24} = \frac{11}{24}$; $\quad 2\frac{1}{4} : 1\frac{1}{2} = \frac{9}{4} \cdot \frac{2}{3} = \frac{3}{2} = 1\frac{1}{2}$.
\end{example}
\begin{remark}
Foydali o'nli kasrlar: $0{,}5 = \frac{1}{2}$, $0{,}25 = \frac{1}{4}$, $0{,}75 = \frac{3}{4}$, $0{,}2 = \frac{1}{5}$, $0{,}125 = \frac{1}{8}$. Oddiy va o'nli kasr aralashgan ifodada odatda hammasini oddiy kasrga o'tkazish qulay.
\end{remark}`,
      steps: [
        {
          say: r`Birinchi qoida — amallar tartibi. Qavs, keyin daraja, keyin ko'paytirish va bo'lish, eng oxirida qo'shish va ayirish. Diqqat: ko'paytirish va bo'lish teng huquqli, ular chapdan o'ngga bajariladi. Shuning uchun $24 : 4 \cdot 2$ — bu o'n ikki, uch emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Qavs → daraja → $\cdot$, $:$ → $+$, $-$`, color: BLUE },
            { type: 'write', text: r`$24 : 4 \cdot 2 = 6 \cdot 2 = 12$`, color: GREEN },
            { type: 'write', text: r`$2 + 3 \cdot 2^2 = 2 + 12 = 14$` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Kasrlarni qo'shish va ayirishda umumiy maxraj kerak, eng qulayi — maxrajlarning EKUKi. Qarang: oltinchi va sakkizinchi ulushlar uchun EKUK yigirma to'rt. Beshdan oltini 20/24 ga, uchdan sakkizni 9/24 ga aylantiramiz va ayiramiz.`,
          board: [
            { type: 'write', text: r`$\frac{5}{6} - \frac{3}{8}$; EKUK$(6, 8) = 24$`, color: BLUE },
            { type: 'write', text: r`$= \frac{20}{24} - \frac{9}{24}$` },
            { type: 'write', text: r`$= \frac{11}{24}$`, color: GREEN },
          ],
        },
        {
          say: r`Aralash sonlarni ko'paytirish yoki bo'lishdan oldin albatta noto'g'ri kasrga aylantiramiz. Bo'lish — bu teskari kasrga ko'paytirish. Siz qanday o'ylaysiz, ikki butun to'rtdan birni bir butun ikkidan birga bo'lsak nima chiqadi?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$2\frac{1}{4} : 1\frac{1}{2} = \frac{9}{4} : \frac{3}{2}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= \frac{9}{4} \cdot \frac{2}{3} = \frac{18}{12}$` },
            { type: 'write', text: r`$= \frac{3}{2} = 1\frac{1}{2}$`, color: GREEN },
          ],
          check: {
            question: r`$3\frac{1}{3} \cdot \frac{3}{5}$ nimaga teng?`,
            choices: ['$2$', r`$1\frac{4}{5}$`, r`$3\frac{1}{5}$`, r`$\frac{9}{5}$`],
            answerIndex: 0,
            explanation: r`$3\frac{1}{3} = \frac{10}{3}$, $\frac{10}{3} \cdot \frac{3}{5} = \frac{30}{15} = 2$.`,
          },
        },
        {
          say: r`Imtihonda oddiy va o'nli kasrlar ko'pincha aralashib keladi. Eng tez yo'l — o'nli kasrni oddiy kasrga o'tkazish. Bu jadvalni yoddan bilish kerak: nol butun yigirma besh — chorak, nol butun bir yuz yigirma besh — sakkizdan bir.`,
          board: [
            {
              type: 'write',
              text: r`$0{,}5 = \frac{1}{2}$, $\ 0{,}25 = \frac{1}{4}$, $\ 0{,}75 = \frac{3}{4}$`,
            },
            { type: 'write', text: r`$0{,}2 = \frac{1}{5}$, $\ 0{,}125 = \frac{1}{8}$` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$0{,}2 \cdot \frac{5}{8} = \ ?$`, color: BLUE },
          ],
          check: {
            question: r`$0{,}2 \cdot \frac{5}{8}$ nimaga teng?`,
            choices: [r`$\frac{1}{8}$`, r`$\frac{1}{4}$`, r`$0{,}8$`, r`$\frac{2}{5}$`],
            answerIndex: 0,
            explanation: r`$0{,}2 = \frac{1}{5}$, $\frac{1}{5} \cdot \frac{5}{8} = \frac{1}{8}$.`,
          },
        },
      ],
    },
    /* 3. divisibility */
    {
      materialLatex: r`\begin{rule}[bo'linish belgilari]
\begin{itemize}
\item $2$, $5$, $10$ ga — oxirgi raqam bo'yicha;
\item $3$ va $9$ ga — raqamlar yig'indisi $3$ ga (mos ravishda $9$ ga) bo'linsa;
\item $4$ ga — oxirgi ikki raqamdan tuzilgan son $4$ ga bo'linsa;
\item $6$ ga — ham $2$ ga, ham $3$ ga bo'linsa; umuman, o'zaro tub $m$ va $n$ ga bo'linsa, $mn$ ga ham bo'linadi.
\end{itemize}
\end{rule}
\begin{example}
$4572$: raqamlar yig'indisi $18$ — son $9$ ga bo'linadi; $72$ son $4$ ga bo'linadi. $4$ va $9$ o'zaro tub, demak $4572$ son $36$ ga bo'linadi: $4572 : 36 = 127$.
\end{example}
\begin{rule}[EKUB va EKUK]
Sonlarni tub ko'paytuvchilarga ajratamiz. EKUB — umumiy tub ko'paytuvchilarning \emph{eng kichik} darajalari ko'paytmasi, EKUK — barcha tub ko'paytuvchilarning \emph{eng katta} darajalari ko'paytmasi. Har doim
\[ \text{EKUB}(a, b) \cdot \text{EKUK}(a, b) = a \cdot b. \]
\end{rule}
\begin{example}
$84 = 2^2 \cdot 3 \cdot 7$, $90 = 2 \cdot 3^2 \cdot 5$. EKUB $= 2 \cdot 3 = 6$, EKUK $= 2^2 \cdot 3^2 \cdot 5 \cdot 7 = 1260$. Tekshirish: $6 \cdot 1260 = 7560 = 84 \cdot 90$.
\end{example}
\begin{example}
Ikki avtobus bekatdan soat $8{:}00$ da birga jo'nadi; biri har $12$ daqiqada, ikkinchisi har $18$ daqiqada qaytib keladi. Ular yana qachon birga jo'naydi?
\end{example}
\begin{solution}
EKUK$(12, 18) = 36$, demak soat $8{:}36$ da.
\end{solution}`,
      steps: [
        {
          say: r`Endi bo'linish belgilari. Imtihonda ular "hisoblamay javob topish" quroli. Masalan, 4572 soni 36 ga bo'linadimi? Raqamlar yig'indisi o'n sakkiz — demak to'qqizga bo'linadi. Oxirgi ikki raqam 72 — demak to'rtga bo'linadi. To'rt va to'qqiz o'zaro tub, shuning uchun son 36 ga ham bo'linadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2, 5, 10 — oxirgi raqam; 4 — oxirgi ikki raqam', color: BLUE },
            { type: 'write', text: "3, 9 — raqamlar yig'indisi", color: BLUE },
            { type: 'write', text: r`$4572$: $4+5+7+2 = 18 \Rightarrow 9 \mid 4572$` },
            { type: 'write', text: r`$72 : 4 = 18 \Rightarrow 4 \mid 4572$` },
            {
              type: 'write',
              text: r`$\Rightarrow 36 \mid 4572$, $\ 4572 : 36 = 127$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`EKUB va EKUK ni topishning eng ishonchli yo'li — tub ko'paytuvchilarga ajratish. EKUB uchun umumiy tub ko'paytuvchilarni eng kichik darajada, EKUK uchun hammasini eng katta darajada olamiz. Tekshirish uchun ajoyib xossa bor: EKUB va EKUK ko'paytmasi sonlarning o'z ko'paytmasiga teng.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$84 = 2^2 \cdot 3 \cdot 7$, $\quad 90 = 2 \cdot 3^2 \cdot 5$`,
            },
            { type: 'write', text: r`EKUB $= 2 \cdot 3 = 6$`, color: GREEN },
            { type: 'write', text: r`EKUK $= 2^2 \cdot 3^2 \cdot 5 \cdot 7 = 1260$`, color: GREEN },
            { type: 'formula', latex: r`\text{EKUB} \cdot \text{EKUK} = a \cdot b` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Matnli masalalarda kalit so'zga e'tibor bering: "yana qachon birga", "eng kichik son" — bu EKUK; "eng ko'p teng guruh", "eng katta bo'lak" — bu EKUB. Qani, avtobuslar masalasini yeching: biri har 12 daqiqada, ikkinchisi har 18 daqiqada, soat sakkizda birga jo'nashdi.`,
          board: [
            { type: 'write', text: '«Yana birga» → EKUK, «teng guruh» → EKUB', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: '12 va 18 daqiqa, birga: 8:00. Yana qachon?', color: BLUE },
          ],
          check: {
            question: 'Avtobuslar yana qachon birga jo‘naydi?',
            choices: ['8:36', '8:30', '9:12', '8:06'],
            answerIndex: 0,
            explanation: r`EKUK$(12, 18) = 36$ daqiqa, demak $8{:}00 + 36$ daqiqa $= 8{:}36$.`,
          },
        },
      ],
    },
    /* 4. percent */
    {
      materialLatex: r`\begin{definition}
Sonning yuzdan bir qismi \textbf{foiz} deyiladi: $p\% = \frac{p}{100}$.
\end{definition}
\begin{rule}
\begin{itemize}
\item $a$ sonning $p\%$ i: $a \cdot \frac{p}{100}$. Masalan, $240$ ning $15\%$ i $= 240 \cdot 0{,}15 = 36$.
\item $p\%$ i $b$ ga teng son: $b : \frac{p}{100}$. Masalan, $30\%$ i $45$ bo'lgan son $45 : 0{,}3 = 150$.
\item $p\%$ ga oshirish — $\left(1 + \frac{p}{100}\right)$ ga, $p\%$ ga kamaytirish — $\left(1 - \frac{p}{100}\right)$ ga ko'paytirish. Ketma-ket o'zgarishlarda ko'paytuvchilar ko'paytiriladi.
\end{itemize}
\end{rule}
\begin{example}
Narx $20\%$ oshdi, keyin $20\%$ kamaydi: $1{,}2 \cdot 0{,}8 = 0{,}96$, ya'ni narx dastlabkidan $4\%$ ga \emph{kamaygan}.
\end{example}
\begin{rule}[proporsiya]
$a : b = c : d \iff ad = bc$. To'g'ri proporsional kattaliklarda nisbat saqlanadi, teskari proporsionallarda — ko'paytma.
\end{rule}
\begin{example}
$6$ ishchi ishni $12$ kunda bajaradi. $9$ ishchi necha kunda bajaradi? Ish hajmi $6 \cdot 12 = 72$ "ishchi-kun", demak $72 : 9 = 8$ kun.
\end{example}
\begin{example}
$120$ ni $3 : 5$ nisbatda bo'ling. Qismlar soni $3 + 5 = 8$, bir qism $120 : 8 = 15$; javob $45$ va $75$.
\end{example}`,
      steps: [
        {
          say: r`Foiz — bu yuzdan bir ulush. Uchta asosiy savol bor. Sonning foizini topish — ko'paytiramiz: 240 ning 15 foizi 36. Foiziga ko'ra sonni topish — bo'lamiz: 30 foizi 45 bo'lgan son — 150.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`p\% = \frac{p}{100}` },
            { type: 'write', text: r`$240 \cdot 0{,}15 = 36$`, color: GREEN },
            {
              type: 'write',
              text: r`$x \cdot 0{,}3 = 45 \Rightarrow x = 45 : 0{,}3 = 150$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Endi eng kuchli usul — ko'paytuvchi. Yigirma foiz oshirish — 1,2 ga ko'paytirish, yigirma foiz kamaytirish — 0,8 ga. Narx avval 20 foiz oshib, keyin 20 foiz kamaysa, joyiga qaytadimi? Yo'q! Ko'paytuvchilarni ko'paytiramiz: 0,96 — narx 4 foizga arzonlagan.`,
          board: [
            {
              type: 'write',
              text: r`$+p\% \to \times\left(1 + \frac{p}{100}\right)$, $\ -p\% \to \times\left(1 - \frac{p}{100}\right)$`,
              color: BLUE,
            },
            { type: 'write', text: r`$+20\%$, $-20\%$: $\ 1{,}2 \cdot 0{,}8 = 0{,}96$` },
            { type: 'write', text: r`Natija: $-4\%$, joyiga qaytmaydi!`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Proporsiyada asosiy xossa: chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng. Lekin avval aniqlang: kattaliklar to'g'ri proporsionalmi yoki teskari? Ishchilar ko'paysa, kunlar kamayadi — bu teskari proporsionallik, ko'paytma saqlanadi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`a : b = c : d \iff ad = bc` },
            { type: 'write', text: r`6 ishchi — 12 kun: $6 \cdot 12 = 72$`, color: BLUE },
            { type: 'write', text: r`9 ishchi: $72 : 9 = 8$ kun`, color: GREEN },
            { type: 'write', text: r`$120$ ni $3 : 5$: $\ 120 : 8 = 15 \Rightarrow 45$ va $75$` },
          ],
        },
        {
          say: r`Imtihonning sevimli savoli — teskari foiz. Narx 25 foiz oshgandan keyin 50 ming so'm bo'ldi. Dastlabki narxni topish uchun 25 foizni ayirmaymiz, balki 1,25 ga bo'lamiz. Qani, hisoblang.`,
          board: [{ type: 'write', text: r`$x \cdot 1{,}25 = 50\,000$, $\ x = \ ?$`, color: BLUE }],
          check: {
            question: r`25% oshgandan keyin narx $50\,000$ so'm bo'ldi. Dastlabki narx qancha?`,
            choices: [r`$40\,000$`, r`$37\,500$`, r`$62\,500$`, r`$45\,000$`],
            answerIndex: 0,
            explanation: r`$x = 50\,000 : 1{,}25 = 40\,000$. Tekshirish: $40\,000 \cdot 1{,}25 = 50\,000$.`,
          },
        },
      ],
    },
    /* 5. examples */
    {
      materialLatex: r`\begin{example}[oddiy]
Hisoblang: $\left(\frac{3}{4} - \frac{2}{3}\right) \cdot 24 + 0{,}5 : \frac{1}{4}$.
\end{example}
\begin{solution}
$\frac{3}{4} - \frac{2}{3} = \frac{9}{12} - \frac{8}{12} = \frac{1}{12}$; $\frac{1}{12} \cdot 24 = 2$; $0{,}5 : \frac{1}{4} = \frac{1}{2} \cdot 4 = 2$. Javob: $4$.
\end{solution}
\begin{example}[tipik]
Hisoblang: $|-7| - |3 - 8| + (-2)^3$.
\end{example}
\begin{solution}
$7 - 5 + (-8) = -6$.
\end{solution}
\begin{example}[tipik]
$\frac{5}{8}$, $\frac{7}{12}$, $\frac{2}{3}$ kasrlardan eng kattasini toping.
\end{example}
\begin{solution}
Umumiy maxraj $24$: $\frac{15}{24}$, $\frac{14}{24}$, $\frac{16}{24}$. Eng kattasi $\frac{2}{3}$.
\end{solution}
\begin{example}[qiyin]
$4$ ga bo'linganda $3$, $6$ ga bo'linganda $5$, $9$ ga bo'linganda $8$ qoldiq qoladigan eng kichik natural sonni toping.
\end{example}
\begin{solution}
Har safar qoldiq bo'luvchidan $1$ ta kam, demak $n + 1$ son $4$, $6$, $9$ ga bo'linadi. EKUK$(4, 6, 9) = 36$, eng kichik $n + 1 = 36$, $n = 35$.
\end{solution}
\begin{example}[imtihondagi eng qiyin tur]
$100$ kg tarvuzning $99\%$ i suv. Bir oz quritilgandan keyin suv $98\%$ ni tashkil qildi. Endi tarvuz necha kg?
\end{example}
\begin{solution}
Quruq modda o'zgarmaydi: $100 \cdot 1\% = 1$ kg. Endi u massaning $2\%$ i: $1 : 0{,}02 = 50$ kg.
\end{solution}`,
      steps: [
        {
          say: r`Endi imtihon misollari — oddiydan eng qiyingacha. Birinchisi kasrli ifoda. Avval qavs: umumiy maxraj o'n ikki, ayirma o'n ikkidan bir. Keyin ko'paytirish va bo'lish, eng oxirida qo'shish.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\left(\frac{3}{4} - \frac{2}{3}\right) \cdot 24 + 0{,}5 : \frac{1}{4}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{3}{4} - \frac{2}{3} = \frac{9}{12} - \frac{8}{12} = \frac{1}{12}$`,
            },
            {
              type: 'write',
              text: r`$\frac{1}{12} \cdot 24 = 2$, $\quad 0{,}5 : \frac{1}{4} = 2$`,
            },
            { type: 'write', text: r`$2 + 2 = 4$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — modul va manfiy sonlar. Modul doim manfiy emas: minus yettining moduli yetti, uch ayirilgan sakkiz esa minus besh, uning moduli besh. Minus ikkining kubi — minus sakkiz, chunki toq daraja ishorani saqlaydi.`,
          board: [
            { type: 'write', text: r`2) $|-7| - |3 - 8| + (-2)^3$`, color: BLUE },
            { type: 'write', text: r`$= 7 - 5 + (-8)$` },
            { type: 'write', text: r`$= -6$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — kasrlarni taqqoslash. Hammasini umumiy maxraj yigirma to'rtga keltiramiz va suratlarni solishtiramiz. Qaysi biri eng katta ekanini o'zingiz ayting.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $\frac{5}{8}$, $\ \frac{7}{12}$, $\ \frac{2}{3}$ — eng kattasi?`,
              color: BLUE,
            },
            { type: 'write', text: r`$\frac{15}{24}$, $\ \frac{14}{24}$, $\ \frac{16}{24}$` },
          ],
          check: {
            question: r`$\frac{5}{8}$, $\frac{7}{12}$, $\frac{2}{3}$ dan eng kattasi qaysi?`,
            choices: [r`$\frac{2}{3}$`, r`$\frac{5}{8}$`, r`$\frac{7}{12}$`],
            answerIndex: 0,
            explanation: r`$\frac{2}{3} = \frac{16}{24}$ — surati eng katta.`,
          },
        },
        {
          say: r`To'rtinchisi — qiyinroq. Qoldiqlarga qarang: uch, besh, sakkiz — har safar bo'luvchidan bitta kam. Demak sonning o'ziga bir qo'shsak, u to'rtga, oltiga va to'qqizga qoldiqsiz bo'linadi. Bu — EKUK!`,
          board: [
            { type: 'write', text: '4) $n$: 4 ga → 3, 6 ga → 5, 9 ga → 8 qoldiq', color: BLUE },
            { type: 'write', text: r`$n + 1$ son $4$, $6$, $9$ ga bo'linadi` },
            { type: 'write', text: r`EKUK$(4, 6, 9) = 36 \Rightarrow n = 35$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va imtihondagi eng qiyin tur — mashhur tarvuz masalasi. 100 kg tarvuzning 99 foizi suv. Quritilgandan keyin suv 98 foiz bo'ldi. Ko'pchilik "99 kg" deb javob beradi. Kalit fikr: quruq modda o'zgarmaydi — u bir kilogramm. Endi u massaning necha foizi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) 100 kg, suv 99% → suv 98%. Massa?', color: BLUE },
            { type: 'write', text: r`Quruq modda: $100 \cdot 0{,}01 = 1$ kg — o'zgarmaydi` },
            { type: 'write', text: r`Endi u $100\% - 98\% = 2\%$` },
            { type: 'write', text: r`$1 : 0{,}02 = \ ?$`, color: RED },
          ],
          check: {
            question: 'Quritilgan tarvuz massasi necha kg?',
            choices: ['50 kg', '98 kg', '99 kg', '90 kg'],
            answerIndex: 0,
            explanation: r`Quruq modda $1$ kg massaning $2\%$ i: $1 : 0{,}02 = 50$ kg.`,
          },
        },
      ],
    },
    /* 6. speed */
    {
      materialLatex: r`\begin{rule}[vaqtni tejash]
\begin{enumerate}
\item \textbf{Baholash.} Sonlarni yaxlitlab, javobning taxminiy qiymatini toping — bu ko'pincha uchta variantni darhol chiqarib tashlaydi.
\item \textbf{Oxirgi raqam va qulay formulalar.} $(a - b)(a + b) = a^2 - b^2$: $37 \cdot 43 = 40^2 - 3^2 = 1591$.
\item \textbf{Tekshirish.} Topilgan javobni masala shartiga qo'yib ko'ring: foiz va proporsiya masalalarida bu 10 soniya oladi.
\end{enumerate}
\end{rule}
\begin{example}
$\frac{19{,}8 \cdot 5{,}1}{9{,}9}$: baholash $\frac{20 \cdot 5}{10} = 10$; aniq: $\frac{19{,}8}{9{,}9} = 2$, $2 \cdot 5{,}1 = 10{,}2$.
\end{example}`,
      steps: [
        {
          say: r`Endi vaqtni tejash usullari. Birinchisi — baholash. Bu kasrga qarang: o'n to'qqiz sakkiz taxminan yigirma, besh bir — besh, to'qqiz to'qqiz — o'n. Javob o'n atrofida. Aslida esa hisob yanada oson: 19,8 aynan 9,9 ning ikki hissasi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{19{,}8 \cdot 5{,}1}{9{,}9} \approx \frac{20 \cdot 5}{10} = 10$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`Aniq: $\frac{19{,}8}{9{,}9} = 2$, $\ 2 \cdot 5{,}1 = 10{,}2$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchi usul — qulay formulalar. 37 ni 43 ga ko'paytirish kerak. Bu sonlar qirqdan uchtaga farq qiladi! Demak ko'paytma qirqning kvadrati ayiruv uchning kvadrati. Bundan tashqari, yetti karra uch — yigirma bir, demak javob bir bilan tugaydi; boshqa raqam bilan tugaydigan variantlar darhol chiqib ketadi.`,
          board: [
            { type: 'formula', latex: r`(a - b)(a + b) = a^2 - b^2` },
            { type: 'write', text: r`$37 \cdot 43 = (40 - 3)(40 + 3)$` },
            { type: 'write', text: r`$= 1600 - 9 = 1591$`, color: GREEN },
            { type: 'write', text: r`Oxirgi raqam: $7 \cdot 3 = 21 \to 1$`, color: RED },
          ],
        },
        {
          say: r`Uchinchi usul — javobni tekshirish. Foiz masalasida topilgan sonni shartga qo'yish o'n soniya oladi, lekin bir ballni saqlab qoladi. Endi o'zingiz qulay formula bilan hisoblang: to'qson to'qqizni bir yuz birga ko'paytiring.`,
          board: [
            { type: 'write', text: 'Javobni shartga qo‘yib tekshiring!', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$99 \cdot 101 = \ ?$`, color: BLUE },
          ],
          check: {
            question: r`$99 \cdot 101$ nimaga teng?`,
            choices: ['$9999$', r`$10\,099$`, '$9899$', r`$10\,001$`],
            answerIndex: 0,
            explanation: r`$(100 - 1)(100 + 1) = 10\,000 - 1 = 9999$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ — suratlar va maxrajlar alohida qo'shilgan. To'g'risi: $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$. Tekshirish: $\frac{2}{5} < \frac{1}{2}$, ya'ni yig'indi qo'shiluvchidan kichik chiqib qolgan — bu mumkin emas.
\end{remark}
\begin{remark}[2-xato]
Amallar tartibini buzish: $12 - 6 : 3 \cdot 2$ ni $(12 - 6) : 3 \cdot 2 = 4$ yoki $12 - 6 : 6 = 11$ deb hisoblash. To'g'risi: $6 : 3 = 2$, $2 \cdot 2 = 4$, $12 - 4 = 8$. Shuningdek $-3^2 = -9$, chunki daraja faqat $3$ ga tegishli; $(-3)^2 = 9$.
\end{remark}
\begin{remark}[3-xato]
Foizni noto'g'ri asosdan hisoblash. Narx $30\%$ ga kamayib $70\,000$ so'm bo'lsa, dastlabki narx $70\,000 + 30\% = 91\,000$ \emph{emas}: $70\,000 : 0{,}7 = 100\,000$ so'm.
\end{remark}`,
      steps: [
        {
          say: r`Endi imtihonda eng ko'p ball yo'qotiladigan tuzoqlar. Birinchisi: suratlarni suratlarga, maxrajlarni maxrajlarga qo'shish. Ikkidan bir qo'shuv uchdan bir — beshdan ikki emas! Tekshirib ko'ring: beshdan ikki yarimdan ham kichik, yig'indi esa qo'shiluvchidan kichik bo'lmaydi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ — XATO`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{2}{5} < \frac{1}{2}$ — bo'lishi mumkin emas` },
            { type: 'write', text: r`$\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi tuzoq — amallar tartibi. $12 - 6 : 3 \cdot 2$ da avval bo'lish va ko'paytirish, chapdan o'ngga: olti bo'lingan uch — ikki, karra ikki — to'rt, o'n ikkidan to'rt — sakkiz. Yana bir klassik: minus uchning kvadrati — bu qavssiz yozilsa minus to'qqiz.`,
          board: [
            { type: 'write', text: r`$12 - 6 : 3 \cdot 2 = 12 - 4 = 8$ ✓`, color: GREEN },
            { type: 'write', text: r`$(12 - 6) : 3 \cdot 2 = 4$ — XATO`, color: RED },
            { type: 'write', text: r`$-3^2 = -9$, $\quad (-3)^2 = 9$` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$-2^4$ nimaga teng?`,
            choices: ['$-16$', '$16$', '$-8$', '$8$'],
            answerIndex: 0,
            explanation: r`Daraja faqat $2$ ga tegishli: $-2^4 = -(2^4) = -16$.`,
          },
        },
        {
          say: r`Uchinchi tuzoq — foiz asosi. Narx 30 foizga kamayib 70 ming bo'lgan. Ko'pchilik 70 mingga uning 30 foizini qo'shadi va 91 ming oladi. Lekin 30 foiz yangi narxdan emas, eski narxdan olingan edi! To'g'risi — 0,7 ga bo'lish: 100 ming.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-30\%$ dan keyin $70\,000$. Dastlabki narx?`, color: BLUE },
            { type: 'write', text: r`$70\,000 + 21\,000 = 91\,000$ — XATO`, color: RED },
            {
              type: 'write',
              text: r`$x \cdot 0{,}7 = 70\,000 \Rightarrow x = 100\,000$ ✓`,
              color: GREEN,
            },
          ],
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Amallar tartibi: qavs $\to$ daraja $\to$ ko'paytirish/bo'lish (chapdan o'ngga) $\to$ qo'shish/ayirish.
\item Kasrlarni qo'shishda umumiy maxraj — EKUK; aralash sonlar ko'paytirish va bo'lishdan oldin noto'g'ri kasrga aylantiriladi.
\item EKUB$\cdot$EKUK $= ab$; "yana birga" — EKUK, "teng guruhlar" — EKUB.
\item Foiz: $+p\% \to \times\left(1 + \frac{p}{100}\right)$, $-p\% \to \times\left(1 - \frac{p}{100}\right)$; teskari masalada bo'linadi.
\end{itemize}
\textbf{Keyingi mashq:} 20 ta kasrli ifodani taymer bilan (har biri $\le 2$ daqiqa), 10 ta foiz masalasini ko'paytuvchi usulida, 5 ta qoldiqli bo'linish masalasini yeching.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Kasrli ifodalarda amallar tartibi qat'iy, umumiy maxraj — EKUK. Foiz masalalarida o'zgarishni ko'paytuvchi bilan yozamiz, ketma-ket o'zgarishlarda esa ko'paytuvchilar ko'paytiriladi. Teskari foizda bo'lamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`Qavs → daraja → $\cdot$, $:$ → $+$, $-$` },
            { type: 'write', text: r`Umumiy maxraj = EKUK; EKUB $\cdot$ EKUK $= ab$` },
            {
              type: 'write',
              text: r`$\pm p\% \to \times\left(1 \pm \frac{p}{100}\right)$`,
              color: RED,
            },
          ],
        },
        {
          say: r`Imtihonda bu blokka har bir topshiriqqa ikki daqiqadan ko'p vaqt bermang: baholang, oxirgi raqamga qarang, javobni shartga qo'yib tekshiring. Keyingi mashq: taymer bilan yigirmata kasrli ifoda va o'nta foiz masalasi. Omad!`,
          board: [
            { type: 'write', text: 'Baholash → yechish → tekshirish', color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'Mashq: 20 ifoda + 10 foiz masalasi (taymer)' },
          ],
        },
      ],
    },
  ],
};
