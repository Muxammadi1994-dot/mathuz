import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Abituriyent (OTMga kirish testi). "Asoslar" bloki: 5–6-sinf matematikasi testning 1–10-savollarida — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'ab-s1-all',
  locale: 'uz',
  grade: null,
  plan: {
    title: 'Abituriyent testi: asoslar bloki (kasrlar, bo‘linish, foiz, tenglama, yuz)',
    objectives: [
      "Testning birinchi savollarida keladigan topshiriq turlarini taniy oladi va har biriga 1–2 daqiqadan ko'p vaqt sarflamaydi",
      "Oddiy va o'nli kasrlar, aralash sonlar bilan amallarni xatosiz bajara oladi",
      'EKUB va EKUK ni tub ko‘paytuvchilar orqali topib, matnli masalada qaysi biri kerakligini ajrata oladi',
      "Foiz, ketma-ket foiz o'zgarishi, to'g'ri va teskari proporsiya, eritma masalalarini yecha oladi",
      'Tenglama, harakat masalasi, perimetr, yuz va hajm topshiriqlarini tez yechib, javobni tekshira oladi',
    ],
    prerequisites: [
      "Natural sonlar, oddiy va o'nli kasrlar",
      "Bo'linish belgilari, tub va murakkab sonlar",
      'Foiz tushunchasi, nisbat va proporsiya',
      'To‘g‘ri to‘rtburchak, kub, aylana',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Testda bu blokning o‘rni',
        goal: 'Asoslar bloki testning qaysi savollarida kelishini va unga qancha vaqt ajratish kerakligini tushuntirish',
        keyPoints: [
          'Test: 30 ta savol, 60 daqiqa, har bir to‘g‘ri javob 3,1 ball',
          '1–10-savollar asosan 5–8-sinf materiali: bu "kafolatlangan" ballar',
          'Har bir savolga 1–2 daqiqa; noto‘g‘ri javob uchun ball ayrilmaydi',
          'Eng ko‘p uchraydigan 5 tur: kasrlar, bo‘linish, foiz, tenglama, geometriya',
        ],
        exampleIdeas: ['10 ta savol × 3,1 = 31 ball', '2 + 3 · 4 = 14'],
      },
      {
        id: 'fractions',
        kind: 'method',
        title: '1-tur: kasrlar va amallar tartibi',
        goal: "Kasrli ifodalarni amallar tartibiga rioya qilib tez va to'g'ri hisoblash",
        keyPoints: [
          "Amallar tartibi: qavs → daraja → ko'paytirish/bo'lish → qo'shish/ayirish",
          'Umumiy maxraj — EKUK; bo‘lish — teskari kasrga ko‘paytirish',
          "O'nli kasrni oddiy kasrga o'tkazish: 0,25 = 1/4, 0,5 = 1/2, 0,2 = 1/5",
          'Aralash sonni noto‘g‘ri kasrga aylantirib ko‘paytirish',
        ],
        exampleIdeas: ['(3/4 − 2/3) : 1/6 + 0,25 · 4 = 1,5', '2 1/3 · 1 2/7 − 1,5 = 1,5'],
      },
      {
        id: 'divisibility',
        kind: 'example',
        title: '2-tur: bo‘linish, EKUB va EKUK',
        goal: 'Tub ko‘paytuvchilarga ajratish orqali EKUB/EKUK topish va bo‘linish belgilarini qo‘llash',
        keyPoints: [
          'EKUB — umumiy tub ko‘paytuvchilar, eng kichik darajalari bilan',
          'EKUK — barcha tub ko‘paytuvchilar, eng katta darajalari bilan',
          'EKUB(a, b) · EKUK(a, b) = a · b',
          '36 ga bo‘linish = 4 ga va 9 ga bo‘linish',
        ],
        exampleIdeas: [
          'EKUB(84; 126) + EKUK(12; 18) = 78',
          'Avtobuslar 12 va 18 daqiqada: 8:00 dan keyin 8:36 da',
          '4572 soni 36 ga bo‘linadi',
        ],
      },
      {
        id: 'percent',
        kind: 'example',
        title: '3-tur: foiz va proporsiya',
        goal: 'Foiz, ketma-ket foiz o‘zgarishi, proporsiya va eritma masalalarini koeffitsiyent usulida yechish',
        keyPoints: [
          'p% — bu p/100; sonni (1 + p/100) ga ko‘paytirish = p% oshirish',
          'Ketma-ket o‘zgarishlarda koeffitsiyentlar ko‘paytiriladi',
          'Teskari proporsiyada ko‘paytma o‘zgarmaydi',
          'Eritmada avval toza modda massasini topamiz',
        ],
        exampleIdeas: [
          'Sonning 30% i 45 → son 150',
          '+20%, so‘ng −20% → 4% kamayadi',
          '6 ishchi 12 kun → 9 ishchi 8 kun',
          '200 g 15% li eritma + 50 g tuz → 32%',
        ],
      },
      {
        id: 'equations',
        kind: 'example',
        title: '4-tur: tenglama va matnli masalalar',
        goal: 'Chiziqli tenglamalarni va harakat masalalarini tuzib yechish, javobni qo‘yib tekshirish',
        keyPoints: [
          'Kasrli tenglamada maxrajlarning EKUK iga ko‘paytiramiz',
          'Qarama-qarshi harakat: tezliklar qo‘shiladi',
          'Oqim masalasi: v_oqim = (v_bo‘ylab − v_qarshi) / 2',
          'Javobni shartga qo‘yib tekshirish — 10 soniya',
        ],
        exampleIdeas: [
          'x/3 + x/4 = 14 → x = 24',
          '360 km, 50 va 70 km/soat → 3 soat',
          'Qayiq: 48 km 3 va 4 soatda → oqim 2 km/soat',
        ],
      },
      {
        id: 'geometry',
        kind: 'example',
        title: '5-tur: perimetr, yuz, hajm, aylana',
        goal: 'Asosiy formulalar bilan geometriya topshiriqlarini chizma asosida yechish',
        keyPoints: [
          'To‘g‘ri to‘rtburchak: P = 2(a + b), S = ab',
          'Kub: V = a³; qirra k marta oshsa, hajm k³ marta oshadi',
          'Aylana: C = 2πr, doira: S = πr²',
        ],
        exampleIdeas: [
          'P = 28, a − b = 4 → S = 45',
          'Qirra 2 marta → hajm 8 marta',
          'r = 5: C = 10π, S = 25π',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Testning tipik tuzoqlari',
        goal: "Javob variantlariga ataylab qo'yilgan xato javoblarni tanib olish",
        keyPoints: [
          'Kasrlarni qo‘shishda surat va maxrajlarni alohida qo‘shish',
          '+20% va −20% bir-birini yo‘qotadi deb o‘ylash',
          'Amallar tartibini buzish; −3² va (−3)² ni adashtirish',
          'Masalada EKUB o‘rniga EKUK (yoki aksincha) olish',
        ],
        exampleIdeas: ['1/2 + 1/3 ≠ 2/5', '−3² = −9', '2 + 3 · 4 ≠ 20'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa va keyingi mashqlar',
        goal: 'Asosiy fikrlarni jamlash va nimani mashq qilish kerakligini aytish',
        keyPoints: [
          "Testning birinchi o'nta savoli asosan 5–8-sinf materiali bo'lib, ularning har biriga 1–2 daqiqa ajratib, barchasini xatosiz yechish kerak.",
          "Kasrlarda amallar tartibi va umumiy maxraj, bo'linishda tub ko'paytuvchilar, foizda esa koeffitsiyentlar ko'paytmasi asosiy qurol hisoblanadi.",
          "Har bir javobni shartga qo'yib yoki baholab tekshiring, chunki noto'g'ri variantlar aynan tipik xatolardan tuzilgan.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Abituriyent testida matematika bo'yicha \textbf{30 ta} yopiq savol beriladi, har birida to'rtta javob varianti bor va faqat bittasi to'g'ri. Vaqt — \textbf{60 daqiqa}, har bir to'g'ri javob \textbf{3,1 ball}, demak eng yuqori natija $30 \cdot 3{,}1 = 93$ ball.
\begin{remark}
Dastlabki taxminan o'nta savol 5–8-sinf materialidan tuziladi: kasrlar, bo'linish, foiz va proporsiya, sodda tenglama va matnli masalalar, perimetr, yuz va hajm. Bu savollar oson, lekin ular ham $10 \cdot 3{,}1 = 31$ ball beradi. Ularni 1–2 daqiqada va \emph{xatosiz} yechish — yaxshi natijaning poydevori.
\end{remark}
\begin{rule}
Noto'g'ri javob uchun ball ayrilmaydi, shuning uchun birorta ham savolni javobsiz qoldirmang. Variantlar tasodifiy emas: noto'g'ri javoblar ko'pincha tipik xatodan chiqqan son bo'ladi.
\end{rule}`,
      steps: [
        {
          say: r`Salom! Bugun abituriyent testining "asoslar" bloki bilan ishlaymiz. Testda o'ttizta savol bor, vaqt bir soat, har bir to'g'ri javob 3,1 ball. Qarang, birinchi o'nta savolning o'zi 31 ball beradi — bu juda katta ulush.`,
          board: [
            { type: 'write', text: 'Abituriyent testi: matematika', color: BLUE },
            { type: 'write', text: '30 ta savol, 60 daqiqa, 4 ta variant' },
            { type: 'write', text: r`Har biri $3{,}1$ ball: jami $30 \cdot 3{,}1 = 93$` },
            { type: 'write', text: r`1–10-savollar: $10 \cdot 3{,}1 = 31$ ball`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Bu savollar 5–8-sinf materialidan: kasrlar, bo'linish, foiz, tenglama va oddiy geometriya. Ular oson, shuning uchun har biriga bir-ikki daqiqa yetadi. Eng muhimi — shoshib xato qilmaslik, chunki noto'g'ri variantlar aynan tipik xatolardan tuzilgan.`,
          board: [
            { type: 'write', text: 'Beshta asosiy tur:', color: BLUE },
            { type: 'write', text: '1) kasrlar  2) bo‘linish  3) foiz' },
            { type: 'write', text: '4) tenglama, matnli masala  5) geometriya' },
            { type: 'write', text: 'Har biriga: 1–2 daqiqa', color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Kichik qizdiruv. Bu ifodani hisoblang va qaysi variantni tanlaysiz? E'tibor bering: variantlar orasida amallar tartibini buzganda chiqadigan son ham bor.`,
          board: [{ type: 'write', text: r`$2 + 3 \cdot 4 = \ ?$`, color: RED }],
          check: {
            question: r`$2 + 3 \cdot 4$ nimaga teng?`,
            choices: ['$20$', '$14$', '$24$', '$9$'],
            answerIndex: 1,
            explanation: r`Avval ko'paytirish: $3 \cdot 4 = 12$, so'ng $2 + 12 = 14$. $20$ — amallar tartibini buzgandagi tuzoq javob.`,
          },
        },
      ],
    },
    /* 2. fractions (method) */
    {
      materialLatex: r`\begin{rule}[amallar tartibi]
Qavs ichidagi amallar $\to$ darajaga ko'tarish $\to$ ko'paytirish va bo'lish (chapdan o'ngga) $\to$ qo'shish va ayirish (chapdan o'ngga).
\end{rule}
\begin{property}
\[ \frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}, \qquad \frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd}, \qquad \frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}. \]
Qulay umumiy maxraj — maxrajlarning EKUK i. Tez-tez uchraydigan o'nli kasrlar: $0{,}5 = \frac{1}{2}$, $0{,}25 = \frac{1}{4}$, $0{,}2 = \frac{1}{5}$, $0{,}75 = \frac{3}{4}$.
\end{property}
\begin{example}
$\left(\frac{3}{4} - \frac{2}{3}\right) : \frac{1}{6} + 0{,}25 \cdot 4$ ni hisoblang.
\end{example}
\begin{solution}
$\frac{3}{4} - \frac{2}{3} = \frac{9}{12} - \frac{8}{12} = \frac{1}{12}$; $\ \frac{1}{12} : \frac{1}{6} = \frac{1}{12} \cdot 6 = \frac{1}{2}$; $\ 0{,}25 \cdot 4 = 1$. Javob: $\frac{1}{2} + 1 = 1{,}5$.
\end{solution}
\begin{example}
$2\frac{1}{3} \cdot 1\frac{2}{7} - 1{,}5$ ni hisoblang.
\end{example}
\begin{solution}
$2\frac{1}{3} = \frac{7}{3}$, $1\frac{2}{7} = \frac{9}{7}$; $\frac{7}{3} \cdot \frac{9}{7} = \frac{9}{3} = 3$ (ko'paytirishdan oldin qisqartiramiz). $3 - 1{,}5 = 1{,}5$.
\end{solution}`,
      steps: [
        {
          say: r`Birinchi tur — kasrli ifodalar. Qoida oddiy: avval qavs, keyin daraja, so'ng ko'paytirish va bo'lish, eng oxirida qo'shish va ayirish. Kasrlarni qo'shishda umumiy maxraj olamiz, bo'lishda esa teskari kasrga ko'paytiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Amallar tartibi', color: BLUE },
            { type: 'write', text: r`qavs → daraja → $\cdot$, : → +, −` },
            {
              type: 'formula',
              latex: r`\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}`,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$0{,}5 = \frac{1}{2}$, $0{,}25 = \frac{1}{4}$, $0{,}2 = \frac{1}{5}$`,
            },
          ],
        },
        {
          say: r`Odatiy test misoli. Avval qavs: to'rtdan uch minus uchdan ikki. Umumiy maxraj o'n ikki: to'qqiz o'n ikkidan minus sakkiz o'n ikkidan — o'n ikkidan bir. Uni oltidan birga bo'lamiz, ya'ni oltiga ko'paytiramiz: yarim chiqadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\left(\frac{3}{4} - \frac{2}{3}\right) : \frac{1}{6} + 0{,}25 \cdot 4$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{3}{4} - \frac{2}{3} = \frac{9}{12} - \frac{8}{12} = \frac{1}{12}$`,
            },
            {
              type: 'write',
              text: r`$\frac{1}{12} : \frac{1}{6} = \frac{1}{12} \cdot 6 = \frac{1}{2}$`,
            },
          ],
        },
        {
          say: r`Endi ko'paytma: chorakni to'rtga ko'paytirsak bir. Yarimga birni qo'shamiz — bir butun o'ndan besh. Qarang, o'nli kasrni oddiy kasr qilib ko'rsak, hisob og'izaki bo'lib qoladi.`,
          board: [
            { type: 'write', text: r`$0{,}25 \cdot 4 = \frac{1}{4} \cdot 4 = 1$` },
            { type: 'write', text: r`$\frac{1}{2} + 1 = 1{,}5$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Aralash sonlar bilan ham shunday. Ikki butun uchdan birni yetti uchdan qilamiz, bir butun yettidan ikkini to'qqiz yettidan. Ko'paytirishdan oldin qisqartiring: yettilar qisqaradi, to'qqiz uchga bo'linadi — uch chiqadi. Endi o'zingiz sinab ko'ring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2\frac{1}{3} \cdot 1\frac{2}{7} - 1{,}5$`, color: BLUE },
            {
              type: 'write',
              text: r`$= \frac{7}{3} \cdot \frac{9}{7} - 1{,}5 = 3 - 1{,}5 = 1{,}5$`,
            },
            {
              type: 'write',
              text: r`Mashq: $\frac{2}{5} + 0{,}3 \cdot \frac{2}{3} = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$\frac{2}{5} + 0{,}3 \cdot \frac{2}{3}$ nimaga teng?`,
            choices: [r`$0{,}5$`, r`$0{,}6$`, r`$\frac{7}{15}$`, r`$0{,}7$`],
            answerIndex: 1,
            explanation: r`Avval ko'paytirish: $0{,}3 \cdot \frac{2}{3} = 0{,}2$. So'ng $0{,}4 + 0{,}2 = 0{,}6$.`,
          },
        },
      ],
    },
    /* 3. divisibility (example) */
    {
      materialLatex: r`\begin{rule}
Sonlarni tub ko'paytuvchilarga ajratamiz. \textbf{EKUB} (eng katta umumiy bo'luvchi) — umumiy tub ko'paytuvchilarning eng kichik darajalari ko'paytmasi; \textbf{EKUK} (eng kichik umumiy karrali) — barcha tub ko'paytuvchilarning eng katta darajalari ko'paytmasi. Tekshiruv uchun: $\text{EKUB}(a, b) \cdot \text{EKUK}(a, b) = a \cdot b$.
\end{rule}
\begin{example}
$\text{EKUB}(84; 126) + \text{EKUK}(12; 18)$ ni toping.
\end{example}
\begin{solution}
$84 = 2^2 \cdot 3 \cdot 7$, $126 = 2 \cdot 3^2 \cdot 7$, demak $\text{EKUB} = 2 \cdot 3 \cdot 7 = 42$. $12 = 2^2 \cdot 3$, $18 = 2 \cdot 3^2$, demak $\text{EKUK} = 2^2 \cdot 3^2 = 36$. Javob: $42 + 36 = 78$.
\end{solution}
\begin{example}
Bekatdan bir avtobus har 12 daqiqada, ikkinchisi har 18 daqiqada jo'naydi. Soat 8:00 da ular birga jo'nadi. Keyingi safar qachon birga jo'naydi?
\end{example}
\begin{solution}
Kerakli vaqt 12 ga ham, 18 ga ham bo'linadi va eng kichigi: $\text{EKUK}(12; 18) = 36$ daqiqa. Javob: 8:36.
\end{solution}
\begin{remark}
Murakkab songa bo'linishni o'zaro tub ko'paytuvchilar orqali tekshiramiz: $36 = 4 \cdot 9$, $12 = 3 \cdot 4$, $15 = 3 \cdot 5$. $4$ ga bo'linish — oxirgi ikki raqam bo'yicha, $9$ ga bo'linish — raqamlar yig'indisi bo'yicha.
\end{remark}`,
      steps: [
        {
          say: r`Ikkinchi tur — bo'linish, EKUB va EKUK. Eng ishonchli yo'l — tub ko'paytuvchilarga ajratish. Sakson to'rt — bu ikki kvadrat, uch va yetti. Bir yuz yigirma olti — ikki, uch kvadrat va yetti. Umumiy ko'paytuvchilarni eng kichik darajada olsak, EKUB qirq ikki chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\text{EKUB}(84; 126) + \text{EKUK}(12; 18)$`, color: BLUE },
            { type: 'write', text: r`$84 = 2^2 \cdot 3 \cdot 7$, $\ 126 = 2 \cdot 3^2 \cdot 7$` },
            { type: 'write', text: r`$\text{EKUB} = 2 \cdot 3 \cdot 7 = 42$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`EKUK uchun esa barcha tub ko'paytuvchilarni eng katta darajada olamiz: ikki kvadrat va uch kvadrat, ya'ni o'ttiz olti. Yig'indi yetmish sakkiz. Tekshirish usuli ham bor: EKUB ni EKUK ga ko'paytirsak, sonlarning o'z ko'paytmasi chiqishi kerak.`,
          board: [
            { type: 'write', text: r`$12 = 2^2 \cdot 3$, $\ 18 = 2 \cdot 3^2$` },
            { type: 'write', text: r`$\text{EKUK} = 2^2 \cdot 3^2 = 36$` },
            { type: 'write', text: r`Javob: $42 + 36 = 78$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $6 \cdot 36 = 216 = 12 \cdot 18$ ✓` },
          ],
        },
        {
          say: r`Matnli masalada qaysi biri kerakligini aniqlash muhim. Avtobuslar har o'n ikki va har o'n sakkiz daqiqada jo'naydi. Biz ikkala songa ham bo'linadigan eng kichik vaqtni qidiryapmiz — bu EKUK, o'ttiz olti daqiqa. Demak, soat sakkiz-u o'ttiz oltida.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Avtobuslar: har 12 va har 18 daqiqada', color: BLUE },
            { type: 'write', text: '"birga qachon" → umumiy karrali → EKUK' },
            { type: 'write', text: r`$\text{EKUK}(12; 18) = 36$ daqiqa` },
            { type: 'write', text: 'Javob: 8:36', color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi bo'linish belgisi. Qaysi son o'ttiz oltiga bo'linadi? O'ttiz olti — bu to'rt va to'qqiz, ular o'zaro tub. To'rtga bo'linishni oxirgi ikki raqamdan, to'qqizga bo'linishni raqamlar yig'indisidan tekshiring. Siz qaysi variantni tanlaysiz?`,
          board: [
            { type: 'write', text: r`$36 = 4 \cdot 9$: oxirgi 2 raqam va raqamlar yig'indisi` },
            {
              type: 'write',
              text: r`$2346$, $\ 4572$, $\ 7218$, $\ 3654$ — qaysi biri?`,
              color: RED,
            },
          ],
          check: {
            question: r`Qaysi son $36$ ga qoldiqsiz bo'linadi?`,
            choices: ['$2346$', '$7218$', '$4572$', '$3654$'],
            answerIndex: 2,
            explanation: r`$4572$: $72$ soni $4$ ga bo'linadi, raqamlar yig'indisi $4 + 5 + 7 + 2 = 18$ esa $9$ ga bo'linadi. Qolganlarida oxirgi ikki raqam ($46$, $18$, $54$) $4$ ga bo'linmaydi.`,
          },
        },
      ],
    },
    /* 4. percent (example) */
    {
      materialLatex: r`\begin{rule}[koeffitsiyent usuli]
$p\%$ — bu $\frac{p}{100}$. Miqdorni $p\%$ ga oshirish — uni $1 + \frac{p}{100}$ ga, $p\%$ ga kamaytirish — $1 - \frac{p}{100}$ ga ko'paytirish. Ketma-ket o'zgarishlarda koeffitsiyentlar \textbf{ko'paytiriladi}.
\end{rule}
\begin{example}
Sonning $30\%$ i $45$ ga teng. Sonni toping.
\end{example}
\begin{solution}
$0{,}3x = 45$, $x = 150$.
\end{solution}
\begin{example}
Tovar narxi avval $20\%$ ga oshirildi, so'ng $20\%$ ga kamaytirildi. Narx qanday o'zgardi?
\end{example}
\begin{solution}
$1{,}2 \cdot 0{,}8 = 0{,}96$: yangi narx eskisining $96\%$ i, ya'ni narx $4\%$ ga \emph{kamaydi}.
\end{solution}
\begin{example}
6 ishchi ishni 12 kunda bajaradi. 9 ishchi shu ishni necha kunda bajaradi?
\end{example}
\begin{solution}
Ishchilar soni va kunlar teskari proporsional: ko'paytma o'zgarmaydi. $6 \cdot 12 = 9 \cdot x$, $x = 8$ kun.
\end{solution}
\begin{example}
$200$ g $15\%$ li tuz eritmasiga $50$ g tuz qo'shildi. Yangi eritmaning konsentratsiyasini toping.
\end{example}
\begin{solution}
Tuz: $0{,}15 \cdot 200 = 30$ g, keyin $30 + 50 = 80$ g. Eritma: $200 + 50 = 250$ g. $\frac{80}{250} = 0{,}32$, ya'ni $32\%$.
\end{solution}`,
      steps: [
        {
          say: r`Uchinchi tur — foiz. Bir qurol hammasini yechadi: foizni koeffitsiyentga aylantiring. Yigirma foizga oshirish — bir butun o'ndan ikkiga ko'paytirish, yigirma foizga kamaytirish — nol butun o'ndan sakkizga ko'paytirish. Sonning o'ttiz foizi qirq beshga teng bo'lsa, son bir yuz ellik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$p\% = \frac{p}{100}$`, color: BLUE },
            { type: 'write', text: r`$+20\% \to \cdot 1{,}2$, $\quad -20\% \to \cdot 0{,}8$` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$0{,}3x = 45 \Rightarrow x = 150$`, color: GREEN },
          ],
        },
        {
          say: r`Endi testning sevimli savoli: narx yigirma foiz oshib, so'ng yigirma foiz kamaydi. Ko'pchilik "o'zgarmadi" deydi — va bu variant albatta bo'ladi! Lekin koeffitsiyentlarni ko'paytiramiz: bir butun o'ndan ikki karra nol butun o'ndan sakkiz. Siz qanday o'ylaysiz, nima chiqadi?`,
          board: [
            {
              type: 'write',
              text: r`$+20\%$, so'ng $-20\%$: $\ 1{,}2 \cdot 0{,}8 = \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Narx $20\%$ ga oshirilib, so'ng $20\%$ ga kamaytirildi. Natijada narx...`,
            choices: ["o'zgarmadi", r`$4\%$ ga kamaydi`, r`$4\%$ ga oshdi`, r`$2\%$ ga kamaydi`],
            answerIndex: 1,
            explanation: r`$1{,}2 \cdot 0{,}8 = 0{,}96$: narx eskisining $96\%$ i, ya'ni $4\%$ ga kamaydi.`,
          },
        },
        {
          say: r`Proporsiya. Olti ishchi ishni o'n ikki kunda bajaradi. Ishchi ko'p bo'lsa, kun kam bo'ladi — bu teskari proporsiya, unda ko'paytma o'zgarmaydi. Olti karra o'n ikki — yetmish ikki, uni to'qqizga bo'lamiz: sakkiz kun.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '6 ishchi — 12 kun, 9 ishchi — $x$ kun', color: BLUE },
            { type: 'write', text: 'Teskari proporsiya: ko‘paytma o‘zgarmas' },
            { type: 'write', text: r`$6 \cdot 12 = 9x \Rightarrow x = 8$ kun`, color: GREEN },
          ],
        },
        {
          say: r`Eng qiyin variant — eritma. Qoida: avval toza moddaning massasini toping. Ikki yuz grammning o'n besh foizi — o'ttiz gramm tuz. Ellik gramm qo'shsak sakson gramm bo'ladi, eritma esa ikki yuz ellik gramm. Sakson ni ikki yuz ellikka bo'lsak, o'ttiz ikki foiz.`,
          board: [
            { type: 'write', text: '200 g, 15% li eritma + 50 g tuz', color: BLUE },
            { type: 'write', text: r`Tuz: $0{,}15 \cdot 200 + 50 = 30 + 50 = 80$ g` },
            { type: 'write', text: r`Eritma: $200 + 50 = 250$ g` },
            { type: 'write', text: r`$\frac{80}{250} = 0{,}32 = 32\%$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 5. equations (example) */
    {
      materialLatex: r`\begin{rule}
Kasrli chiziqli tenglamada ikkala tomonni maxrajlarning EKUK iga ko'paytiramiz. Harakat masalalarida $s = vt$; qarama-qarshi harakatda tezliklar qo'shiladi, quvib yetishda ayiriladi. Daryoda: $v_{\text{bo'ylab}} = v + u$, $v_{\text{qarshi}} = v - u$, bunda $u$ — oqim tezligi.
\end{rule}
\begin{example}
$\frac{x}{3} + \frac{x}{4} = 14$ tenglamani yeching.
\end{example}
\begin{solution}
$12$ ga ko'paytiramiz: $4x + 3x = 168$, $7x = 168$, $x = 24$. Tekshiruv: $8 + 6 = 14$.
\end{solution}
\begin{example}
Oralig'i $360$ km bo'lgan ikki shahardan bir vaqtda bir-biriga qarab $50$ km/soat va $70$ km/soat tezlikdagi ikki mashina chiqdi. Ular necha soatdan keyin uchrashadi?
\end{example}
\begin{solution}
Yaqinlashish tezligi $50 + 70 = 120$ km/soat, $t = \frac{360}{120} = 3$ soat.
\end{solution}
\begin{example}
Qayiq oqim bo'ylab $48$ km ni $3$ soatda, oqimga qarshi esa $4$ soatda bosib o'tdi. Oqim tezligini toping.
\end{example}
\begin{solution}
$v + u = 16$, $v - u = 12$. Ayiramiz: $2u = 4$, $u = 2$ km/soat (qayiqning o'z tezligi $v = 14$ km/soat).
\end{solution}`,
      steps: [
        {
          say: r`To'rtinchi tur — tenglama va matnli masala. Kasrli tenglamada maxrajlardan qutulamiz: uch va to'rtning EKUK i o'n ikki. Ikkala tomonni o'n ikkiga ko'paytirsak, to'rt iks qo'shuv uch iks bir yuz oltmish sakkizga teng. Iks yigirma to'rt. Va qarang, tekshirish o'n soniya oladi: sakkiz qo'shuv olti — o'n to'rt.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{x}{3} + \frac{x}{4} = 14 \quad | \cdot 12$`,
              color: BLUE,
            },
            { type: 'write', text: r`$4x + 3x = 168$` },
            { type: 'write', text: r`$7x = 168 \Rightarrow x = 24$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $8 + 6 = 14$ ✓` },
          ],
        },
        {
          say: r`Harakat masalasi. Mashinalar bir-biriga qarab harakatlanmoqda, demak har soatda oraliq ellik plyus yetmish, ya'ni bir yuz yigirma kilometrga qisqaradi. Uch yuz oltmishni bir yuz yigirmaga bo'lamiz — uch soat.`,
          board: [
            { type: 'write', text: '360 km; 50 va 70 km/soat, bir-biriga qarab', color: BLUE },
            { type: 'write', text: r`$v = 50 + 70 = 120$ km/soat` },
            { type: 'write', text: r`$t = \frac{360}{120} = 3$ soat`, color: GREEN },
          ],
        },
        {
          say: r`Qiyinroq: qayiq oqim bo'ylab qirq sakkiz kilometrni uch soatda, qarshi esa to'rt soatda o'tdi. Demak tezliklar o'n olti va o'n ikki. Oqim bo'ylab tezlikka oqim qo'shiladi, qarshi harakatda ayiriladi. Oqim tezligi qancha?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: 'Qayiq: 48 km — 3 soat (bo‘ylab), 4 soat (qarshi)',
              color: BLUE,
            },
            { type: 'write', text: r`$v + u = 16$, $\quad v - u = 12$` },
            { type: 'write', text: r`$2u = 4 \Rightarrow u = \ ?$`, color: RED },
          ],
          check: {
            question: 'Oqim tezligi necha km/soat?',
            choices: ['$4$', '$14$', '$2$', '$3$'],
            answerIndex: 2,
            explanation: r`$(16 - 12) : 2 = 2$ km/soat. $4$ — ikkiga bo'lishni unutgandagi, $14$ esa qayiqning o'z tezligi: ikkalasi ham tuzoq.`,
          },
        },
      ],
    },
    /* 6. geometry (example) */
    {
      materialLatex: r`\begin{property}
To'g'ri to'rtburchak: $P = 2(a + b)$, $S = ab$. Kub: $V = a^3$, $S_{\text{sirt}} = 6a^2$. Aylana uzunligi $C = 2\pi r$, doira yuzi $S = \pi r^2$.
\end{property}
\begin{example}
To'g'ri to'rtburchakning perimetri $28$ sm, bo'yi enidan $4$ sm uzun. Yuzini toping.
\end{example}
\begin{solution}
$a + b = 14$, $a - b = 4$. Qo'shamiz: $2a = 18$, $a = 9$, $b = 5$. $S = 9 \cdot 5 = 45$ sm$^2$.
\end{solution}
\begin{remark}
O'lchamlar $k$ marta oshsa, uzunliklar $k$ marta, yuzlar $k^2$ marta, hajmlar $k^3$ marta oshadi. Masalan, kub qirrasi $2$ marta oshsa, hajmi $8$ marta, sirti $4$ marta oshadi.
\end{remark}
\begin{example}
Radiusi $5$ ga teng aylana uzunligi va doira yuzini toping.
\end{example}
\begin{solution}
$C = 2\pi \cdot 5 = 10\pi$, $S = \pi \cdot 5^2 = 25\pi$.
\end{solution}`,
      steps: [
        {
          say: r`Beshinchi tur — geometriya. Doim chizmadan boshlang. To'g'ri to'rtburchakning perimetri yigirma sakkiz, demak bo'yi va eni yig'indisi o'n to'rt. Bo'yi enidan to'rt sm uzun. Ikki tenglamani qo'shsak, ikki a o'n sakkiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4.5, -2.5],
                [4.5, -2.5],
                [4.5, 2.5],
                [-4.5, 2.5],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'write', text: r`$P = 28$, $\ a - b = 4$`, color: BLUE },
            { type: 'write', text: r`$a + b = 14$, $\ a - b = 4$` },
            { type: 'write', text: r`$2a = 18 \Rightarrow a = 9$, $\ b = 5$` },
          ],
        },
        {
          say: r`Demak tomonlar to'qqiz va besh, yuz qirq besh kvadrat santimetr. Javobni tekshiramiz: perimetr ikki karra o'n to'rt, ya'ni yigirma sakkiz — to'g'ri. Variantlarda yigirma sakkiz yoki o'n to'rt kabi "chalg'ituvchi" sonlar ham bo'lishi mumkin.`,
          board: [
            { type: 'write', text: r`$S = 9 \cdot 5 = 45$ sm$^2$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $2(9 + 5) = 28$ ✓` },
          ],
        },
        {
          say: r`Aylana va doira: uzunlik ikki pi er, yuz pi er kvadrat. Radius besh bo'lsa, uzunlik o'n pi, yuz yigirma besh pi. Bu ikki formulani adashtirmang — test variantlarida ikkalasi ham turadi.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 3 },
            { type: 'line', from: [0, 0], to: [3, 0], color: RED },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'formula', latex: r`C = 2\pi r, \qquad S = \pi r^2` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$r = 5$: $C = 10\pi$, $\ S = 25\pi$`, color: GREEN },
          ],
        },
        {
          say: r`Va masshtab haqida qoida: o'lchamlar k marta oshsa, yuz k kvadrat marta, hajm esa k kub marta oshadi. Kub qirrasi ikki marta oshsa, hajm sakkiz marta oshadi. Endi siz: qirra uch marta oshsa-chi?`,
          board: [
            {
              type: 'write',
              text: r`Uzunlik $\times k$, yuz $\times k^2$, hajm $\times k^3$`,
              color: BLUE,
            },
            { type: 'write', text: r`Kub: $a \to 2a \Rightarrow V \to 8V$` },
          ],
          check: {
            question: 'Kubning qirrasi 3 marta oshirilsa, uning hajmi necha marta oshadi?',
            choices: ['$3$', '$9$', '$6$', '$27$'],
            answerIndex: 3,
            explanation: r`$V = a^3$, demak $(3a)^3 = 27a^3$: hajm $27$ marta oshadi. $9$ — bu sirt yuzining o'zgarishi.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ deb surat va maxrajlarni alohida qo'shish. To'g'risi: $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.
\end{remark}
\begin{remark}[2-xato]
"$+20\%$ va $-20\%$ bir-birini yo'qotadi" deb o'ylash. Koeffitsiyentlar ko'paytiriladi: $1{,}2 \cdot 0{,}8 = 0{,}96$.
\end{remark}
\begin{remark}[3-xato]
Daraja va ishorani adashtirish: $-3^2 = -9$, chunki darajaga faqat $3$ ko'tariladi; $(-3)^2 = 9$.
\end{remark}
\begin{remark}[4-xato]
Matnli masalada EKUB va EKUK ni almashtirish. "Birga qachon takrorlanadi", "eng kam miqdor nechtaga bo'linadi" — EKUK; "eng katta teng bo'laklarga bo'lish", "eng ko'p nechta bir xil sovg'a" — EKUB.
\end{remark}`,
      steps: [
        {
          say: r`Endi test tuzuvchilar qo'yadigan tuzoqlar. Birinchisi: kasrlarni qo'shganda surat va maxrajlarni alohida qo'shish. Yarim qo'shuv uchdan bir — beshdan ikki emas! Umumiy maxraj olti: oltidan uch qo'shuv oltidan ikki, oltidan besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$ ✓`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$-3^2 = 9$ ✗ $\quad -3^2 = -9$, $(-3)^2 = 9$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchi tuzoq — ketma-ket foizlar, buni ko'rdik: koeffitsiyentlar ko'paytiriladi, qo'shilmaydi. Uchinchisi — EKUB va EKUK. "Birga qachon" yoki "eng kam miqdor" desa — EKUK; "eng katta teng bo'laklar" desa — EKUB.`,
          board: [
            {
              type: 'write',
              text: r`$+20\%, -20\% \ne 0$: $\ 1{,}2 \cdot 0{,}8 = 0{,}96$`,
              color: RED,
            },
            { type: 'write', text: '"birga qachon", "eng kam" → EKUK' },
            { type: 'write', text: '"eng katta teng bo‘lak" → EKUB' },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Sinab ko'ramiz. Ellik to'rtta olma va o'ttiz oltita nokni bir xil sovg'alarga, hech narsa qoldirmay bo'lmoqchimiz. Eng ko'pi bilan nechta sovg'a tayyorlash mumkin? Qaysi biri kerak — EKUB yoki EKUK?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '54 olma, 36 nok → eng ko‘p nechta sovg‘a?', color: BLUE },
            { type: 'write', text: r`$54 = 2 \cdot 3^3$, $\ 36 = 2^2 \cdot 3^2$` },
          ],
          check: {
            question:
              '54 ta olma va 36 ta nokdan eng ko‘pi bilan nechta bir xil sovg‘a tayyorlash mumkin?',
            choices: ['$108$', '$18$', '$9$', '$6$'],
            answerIndex: 1,
            explanation: r`Sovg'alar soni $54$ ga ham, $36$ ga ham bo'linishi kerak va eng kattasi: $\text{EKUB}(54; 36) = 2 \cdot 3^2 = 18$. $108$ — EKUK, bu tuzoq.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Testning birinchi o'nta savoli asosan 5–8-sinf materiali: har biriga 1–2 daqiqa, maqsad — barchasini xatosiz yechish.
\item Kasrlarda: amallar tartibi, umumiy maxraj — EKUK, bo'lish — teskari kasrga ko'paytirish.
\item Bo'linishda: tub ko'paytuvchilarga ajratish; EKUB $\cdot$ EKUK $= a \cdot b$.
\item Foizda: koeffitsiyentlar; ketma-ket o'zgarishlarda ular ko'paytiriladi.
\item Har bir javobni shartga qo'yib tekshiring: noto'g'ri variantlar tipik xatolardan tuzilgan.
\end{itemize}
\begin{exercise}
Keyingi mashqlar: aralash sonli ifodalar; EKUB/EKUK matnli masalalari; ketma-ket foiz o'zgarishlari va eritmalar; harakat va ish masalalari; yuz va hajmning masshtabga bog'liqligi.
\end{exercise}`,
      steps: [
        {
          say: r`Xulosa qilamiz. Birinchi o'nta savol — bu kafolatlangan o'ttiz bir ball, lekin faqat xatosiz yechsangiz. Kasrlarda amallar tartibi, bo'linishda tub ko'paytuvchilar, foizda koeffitsiyentlar ko'paytmasi — mana asosiy qurollaringiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'Kasrlar: tartib, EKUK — umumiy maxraj' },
            { type: 'write', text: r`EKUB $\cdot$ EKUK $= a \cdot b$` },
            { type: 'write', text: r`Foiz: koeffitsiyentlar ko'paytiriladi` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Har bir javobni o'n soniyada tekshiring: shartga qo'ying yoki taxminan baholang. Keyingi mashqlar uchun: aralash sonli ifodalar, ketma-ket foiz va eritma masalalari, harakat masalalari. Keyingi darsda 7–9-sinf bloki — algebra va geometriyaga o'tamiz.`,
          board: [
            { type: 'write', text: 'Javobni tekshirish: 10 soniya', color: GREEN },
            { type: 'write', text: 'Mashq: foiz, eritma, harakat, EKUB/EKUK' },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Keyin: algebra va geometriya bloki' },
          ],
        },
      ],
    },
  ],
};
