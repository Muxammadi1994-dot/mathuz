import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Abituriyent (OTMga kirish testi). Test strategiyasi: vaqtni boshqarish va variantlarni chiqarib tashlash — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'ab-s4-strategy',
  locale: 'uz',
  grade: null,
  plan: {
    title: 'Test strategiyasi: vaqtni boshqarish va variantlarni chiqarib tashlash',
    objectives: [
      "60 daqiqani 30 ta savolga uch o'tishli reja bilan taqsimlay oladi",
      'Oxirgi raqam, bo‘linish belgilari va ishora bo‘yicha noto‘g‘ri variantlarni hisobsiz chiqarib tashlay oladi',
      'Kattaliklarni baholash va solishtirish orqali javobni tez topa oladi',
      "Variantlarni tenglamaga qo'yish va maxsus qiymat usulidan foydalana oladi",
      'Taxmin qilishning foydasini hisoblab, birorta savolni javobsiz qoldirmaydi',
    ],
    prerequisites: [
      "Bo'linish belgilari",
      'Daraja xossalari',
      'Kvadrat ildiz, kasrlarni solishtirish',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Test formati va vaqt',
        goal: 'Test formatidan kelib chiqib, bir savolga qancha vaqt borligini hisoblash',
        keyPoints: [
          '30 ta savol, 60 daqiqa: o‘rtacha 2 daqiqa',
          'Har bir to‘g‘ri javob 3,1 ball; noto‘g‘ri javob uchun ball ayrilmaydi',
          'Bir savolda 6 daqiqa "qotish" — boshqa 2–3 savolni yo‘qotish',
        ],
        exampleIdeas: ['60 : 30 = 2 daqiqa'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Hisoblamasdan topish mumkinmi?',
        goal: "Variantlardan foydalanib, hisobsiz to'g'ri javobni topish mumkinligini ko'rsatish",
        keyPoints: [
          '37 · 27 ning oxirgi raqami 9 (7 · 7 = 49)',
          '27 ga ko‘paytma 9 ga bo‘linadi: raqamlar yig‘indisi 9 ga karrali',
          'Ikki tekshiruvdan faqat 999 o‘tadi',
        ],
        exampleIdeas: ['37 · 27: 989, 999, 1009, 1008'],
      },
      {
        id: 'time',
        kind: 'method',
        title: 'Uch o‘tishli vaqt rejasi',
        goal: 'Vaqtni uch bosqichda taqsimlash va savolni qachon tashlab ketishni bilish',
        keyPoints: [
          '1-o‘tish (≈ 35 daqiqa): 1 daqiqada yo‘l ko‘ringan savollar; qolganini belgilab o‘tish',
          '2-o‘tish (≈ 20 daqiqa): belgilangan savollar, variantlarni chiqarib tashlash',
          '3-o‘tish (oxirgi 5 daqiqa): bo‘sh qolgan barcha savollarga javob belgilash',
          'Taxminning o‘rtacha bahosi: 4 tadan 1 — 0,775 ball, 2 tadan 1 — 1,55 ball',
        ],
        exampleIdeas: ['0,25 · 3,1 ≈ 0,78', '0,5 · 3,1 = 1,55'],
      },
      {
        id: 'tricks',
        kind: 'method',
        title: 'Chiqarib tashlash usullari',
        goal: 'Oxirgi raqam, bo‘linish, ishora va baholash bilan variantlarni tez saralash',
        keyPoints: [
          "Oxirgi raqam faqat oxirgi raqamlarga bog'liq; darajalarda davriy: 7, 9, 3, 1",
          '3 va 9 ga bo‘linish — raqamlar yig‘indisi bo‘yicha',
          'Ishora va juft-toqlik',
          'Baholash: √50 ≈ 7; 11/12 < 12/13',
        ],
        exampleIdeas: [
          '7^2026 ning oxirgi raqami 9',
          '43 · 57: 2451, 2541, 2441, 2453',
          '11/12 va 12/13',
        ],
      },
      {
        id: 'substitute',
        kind: 'example',
        title: 'Variantlarni qo‘yish va maxsus qiymat',
        goal: 'Tenglama va ayniyat savollarini variantlarni tekshirib yechish',
        keyPoints: [
          'Tenglamada: variantni qo‘yib tekshirish ko‘pincha yechishdan tez',
          'Ayniyatda: o‘zgaruvchiga qulay son (masalan, 2) qo‘yib, har bir variantni hisoblash',
          '0 va 1 ko‘p variantni bir xil qilib qo‘yadi — 2 yoki 3 qulayroq',
        ],
        exampleIdeas: [
          '√(x + 3) = x − 3: variantlar 1; 6; 1 va 6; −1',
          '(a³ − 1)/(a − 1) ni a = 2 da tekshirish',
        ],
      },
      {
        id: 'hard',
        kind: 'example',
        title: 'Imtihonning eng qiyin turi: solishtirish va AS',
        goal: "Katta sonlarni umumiy ko'rsatkichga keltirib solishtirish va aniqlanish sohasi bilan variantlarni saralash",
        keyPoints: [
          'Darajalarni umumiy ko‘rsatkichga keltirish: 2^60 = 64^10',
          'Logarifmik tenglamada AS dan tashqaridagi variantlarni darhol chiqarish',
        ],
        exampleIdeas: [
          '2^60, 3^40, 5^20, 6^30 dan eng kattasi 6^30',
          'log₂(x − 3) + log₂(x − 2) = 1: variantlar 1; 4; 1 va 4; 2',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Strategiyadagi tipik xatolar',
        goal: 'Vaqt va tekshiruv usullaridagi xatolarni tanish',
        keyPoints: [
          'Bitta savolda "qotib qolish"',
          '3 ga bo‘linishni 9 ga bo‘linish deb olish',
          'Bitta tekshiruvga ishonish: ikki variant qolsa, ikkinchi tekshiruv kerak',
          'Maxsus qiymat sifatida 0 yoki 1 ni olish — variantlar bir xil chiqadi',
          'Javobsiz savol qoldirish',
        ],
        exampleIdeas: ['123 — 3 ga bo‘linadi, 9 ga emas', 'a = 1 da a² va a teng'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa va mashq rejasi',
        goal: 'Strategiyani jamlash va uni qanday mashq qilishni aytish',
        keyPoints: [
          "Testda o'rtacha 2 daqiqa bor: bir daqiqada yo'l topilmasa, savolni belgilab o'tib keting va oxirida qayting.",
          "Oxirgi raqam, bo'linish belgilari, ishora, baholash va variantlarni qo'yish noto'g'ri javoblarni hisobsiz chiqarib tashlaydi.",
          "Noto'g'ri javob uchun ball ayrilmaydi, shuning uchun oxirgi besh daqiqada barcha bo'sh savollarga javob belgilang.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Abituriyent testida matematikadan \textbf{30 ta} savol va \textbf{60 daqiqa} beriladi, har bir savolda to'rtta variant. Demak bir savolga o'rtacha
\[ 60 : 30 = 2 \text{ daqiqa}. \]
Har bir to'g'ri javob $3{,}1$ ball, noto'g'ri javob uchun ball \emph{ayrilmaydi}.
\begin{remark}
Bitta qiyin savolga 6 daqiqa sarflash — bu yana uchta savolning vaqtini yo'qotish demak. Barcha savollar bir xil ball berishini unutmang: oson savol ham, qiyin savol ham $3{,}1$ ball.
\end{remark}`,
      steps: [
        {
          say: r`Salom! Bugun matematikaning o'zini emas, test topshirish san'atini o'rganamiz. Testda o'ttizta savol va oltmish daqiqa bor. Demak har bir savolga o'rtacha ikki daqiqa — bu juda kam!`,
          board: [
            { type: 'write', text: '30 ta savol, 60 daqiqa', color: BLUE },
            { type: 'write', text: r`$60 : 30 = 2$ daqiqa / savol`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Muhim fakt: barcha savollar bir xil — 3,1 ball. Oson savol ham, eng qiyini ham. Shuning uchun bitta qiyin savolda olti daqiqa qotib qolish — boshqa uchta oson savolni yo'qotish demak. Va noto'g'ri javob uchun ball ayrilmaydi.`,
          board: [
            { type: 'write', text: r`Har bir savol: $3{,}1$ ball` },
            { type: 'write', text: '1 savolga 6 daqiqa = 3 savol yo‘qoldi', color: RED },
            { type: 'write', text: 'Noto‘g‘ri javob: 0 ball (minus emas)', color: GREEN },
          ],
        },
        {
          say: r`Savol: siz o'n to'rtinchi savolda to'rt daqiqadan beri o'tiribsiz va hali yechim ko'rinmayapti. Eng to'g'ri qaror qaysi?`,
          board: [{ type: 'write', text: '4 daqiqa o‘tdi, yo‘l ko‘rinmayapti...', color: BLUE }],
          check: {
            question: "Savolga 4 daqiqa sarfladingiz, yechim ko'rinmayapti. Nima qilasiz?",
            choices: [
              'Yechilguncha davom etaman',
              "Belgilab qo'yib, keyingisiga o'taman",
              'Javobsiz qoldirib, unutaman',
            ],
            answerIndex: 1,
            explanation:
              "Savolni belgilab o'ting va oxirida qayting. Javobsiz qoldirmang: oxirida hech bo'lmasa taxmin qiling, chunki noto'g'ri javob uchun ball ayrilmaydi.",
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
$37 \cdot 27$ nimaga teng? $\quad$ A) $989$ $\quad$ B) $999$ $\quad$ C) $1009$ $\quad$ D) $1008$
\end{example}
\begin{solution}
Ko'paytirmaymiz. Oxirgi raqam: $7 \cdot 7 = 49$, demak ko'paytma $9$ bilan tugaydi — $1008$ chiqib ketadi. $27$ ga karrali son $9$ ga bo'linadi, ya'ni raqamlar yig'indisi $9$ ga karrali: $9 + 8 + 9 = 26$ — yo'q, $9 + 9 + 9 = 27$ — ha, $1 + 0 + 0 + 9 = 10$ — yo'q. Javob: B) $999$.
\end{solution}`,
      steps: [
        {
          say: r`Bir misol. O'ttiz yetti karra yigirma yetti nechaga teng? Variantlar: to'qqiz yuz sakson to'qqiz, to'qqiz yuz to'qson to'qqiz, ming to'qqiz va ming sakkiz. Ko'paytirmasdan topa olasizmi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$37 \cdot 27 = \ ?$`, color: BLUE },
            {
              type: 'write',
              text: r`A) $989$ $\quad$ B) $999$ $\quad$ C) $1009$ $\quad$ D) $1008$`,
            },
          ],
        },
        {
          say: r`Birinchi tekshiruv — oxirgi raqam: yetti karra yetti qirq to'qqiz, demak javob to'qqiz bilan tugaydi. Ming sakkiz chiqib ketdi. Ikkinchi tekshiruv: yigirma yettiga karrali son to'qqizga bo'linadi. Raqamlar yig'indisini hisoblang — faqat bittasi o'tadi.`,
          board: [
            { type: 'write', text: r`Oxirgi raqam: $7 \cdot 7 = 49 \to 9$ ✗ D`, color: RED },
            { type: 'write', text: r`$27 \mid$ ko'paytma $\Rightarrow 9 \mid$ ko'paytma` },
            { type: 'write', text: r`$9+8+9 = 26$ ✗, $\ 9+9+9 = 27$ ✓, $\ 1+0+0+9 = 10$ ✗` },
            { type: 'write', text: r`Javob: B) $999$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. time (method) */
    {
      materialLatex: r`\begin{rule}[uch o'tishli reja]
\begin{enumerate}
\item \textbf{1-o'tish} (taxminan 35 daqiqa): barcha savollarni ketma-ket o'qing. Bir daqiqada yechim yo'li ko'rinsa — yeching; ko'rinmasa — belgilab, keyingisiga o'ting.
\item \textbf{2-o'tish} (taxminan 20 daqiqa): belgilangan savollarga qayting. Yechib bo'lmasa, variantlarni chiqarib tashlang.
\item \textbf{3-o'tish} (oxirgi 5 daqiqa): bo'sh qolgan har bir savolga qolgan variantlardan birini belgilang.
\end{enumerate}
\end{rule}
\begin{remark}
Taxminning o'rtacha bahosi. To'rtta variantdan tasodifan tanlasak, to'g'ri javob ehtimoli $\frac{1}{4}$, o'rtacha ball $\frac{1}{4} \cdot 3{,}1 \approx 0{,}78$. Ikki variantni chiqarib tashlasak, ehtimol $\frac{1}{2}$, o'rtacha ball $1{,}55$ — ikki barobar ko'p. Javobsiz savol esa har doim $0$ ball.
\end{remark}`,
      steps: [
        {
          say: r`Endi vaqt rejasi. Uch o'tish usuli: birinchi o'tishda, taxminan o'ttiz besh daqiqa, faqat bir daqiqada yo'li ko'ringan savollarni yechasiz, qolganini belgilaysiz. Ikkinchi o'tishda belgilanganlarga qaytasiz. Oxirgi besh daqiqa — bo'sh savollarni to'ldirish.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-7, 0], to: [7, 0], color: BLUE },
            { type: 'point', at: [-7, 0], label: '0' },
            { type: 'point', at: [1.17, 0], label: '35' },
            { type: 'point', at: [5.83, 0], label: '55' },
            { type: 'point', at: [7, 0], label: '60' },
            { type: 'write', text: '1-o‘tish: 0–35 daq — oson va o‘rta savollar' },
            { type: 'write', text: '2-o‘tish: 35–55 daq — belgilanganlar' },
            { type: 'write', text: '3-o‘tish: 55–60 daq — bo‘shlarni to‘ldirish', color: RED },
          ],
        },
        {
          say: r`Nega bo'sh joy qoldirmaslik kerak? Hisoblaymiz. To'rtta variantdan tasodifan tanlasak, to'g'ri topish ehtimoli chorak, o'rtacha ball — taxminan nol butun yetmish sakkiz. Javobsiz qoldirsak — aniq nol.`,
          board: [
            {
              type: 'write',
              text: r`4 tadan 1: $\ \frac{1}{4} \cdot 3{,}1 \approx 0{,}78$ ball`,
              color: BLUE,
            },
            { type: 'write', text: 'Javobsiz: 0 ball', color: RED },
          ],
        },
        {
          say: r`Endi faraz qiling: ikki variantni chiqarib tashladingiz va qolgan ikkitadan birini tanladingiz. O'rtacha qancha ball olasiz? Ko'rasiz, chiqarib tashlash usullari nega muhim.`,
          board: [
            { type: 'write', text: r`2 tadan 1: $\ \frac{1}{2} \cdot 3{,}1 = \ ?$`, color: GREEN },
          ],
          check: {
            question:
              "Ikki noto'g'ri variant chiqarib tashlandi, qolgan ikkitadan biri tanlandi. Bu savoldan olinadigan o'rtacha ball qancha?",
            choices: [r`$0{,}78$`, r`$1{,}55$`, r`$3{,}1$`, r`$2{,}33$`],
            answerIndex: 1,
            explanation: r`To'g'ri javob ehtimoli $\frac{1}{2}$, o'rtacha ball $\frac{1}{2} \cdot 3{,}1 = 1{,}55$ — tasodifiy tanlovdan ikki barobar ko'p.`,
          },
        },
      ],
    },
    /* 4. tricks (method) */
    {
      materialLatex: r`\begin{rule}[chiqarib tashlash usullari]
\begin{enumerate}
\item \textbf{Oxirgi raqam.} $a \cdot b$ ning oxirgi raqami faqat $a$ va $b$ ning oxirgi raqamlariga bog'liq. Darajalarning oxirgi raqamlari davriy: $7^1, 7^2, 7^3, 7^4$ uchun $7, 9, 3, 1$, so'ng takrorlanadi.
\item \textbf{Bo'linish belgilari.} $3$ ga va $9$ ga bo'linish raqamlar yig'indisi bilan tekshiriladi; $4$ ga — oxirgi ikki raqam bilan.
\item \textbf{Ishora va juft-toqlik.} Masalan, manfiy sonning toq darajasi manfiy; ikki toq son ko'paytmasi toq.
\item \textbf{Baholash.} $\sqrt{50} \approx 7$; $\frac{11}{12} = 1 - \frac{1}{12}$ va $\frac{12}{13} = 1 - \frac{1}{13}$, demak $\frac{12}{13}$ katta.
\end{enumerate}
\end{rule}
\begin{example}
$7^{2026}$ ning oxirgi raqami: $2026 = 4 \cdot 506 + 2$, demak $7^2$ niki kabi — $9$.
\end{example}
\begin{example}
$43 \cdot 57$: A) $2451$ B) $2541$ C) $2441$ D) $2453$. Oxirgi raqam $3 \cdot 7 = 21 \to 1$: D chiqadi. $57$ ga karrali son $3$ ga bo'linadi: $2 + 4 + 4 + 1 = 11$ — C chiqadi. Baholash: $43 \cdot 57 = (50 - 7)(50 + 7) < 2500$ — B chiqadi. Javob: A) $2451 = 2500 - 49$.
\end{example}`,
      steps: [
        {
          say: r`Endi asosiy usullar. Birinchisi — oxirgi raqam. Darajalarning oxirgi raqamlari takrorlanadi: yettining darajalari yetti, to'qqiz, uch, bir bilan tugaydi, keyin yana yetti. Davr to'rt. Yettining ikki ming yigirma oltinchi darajasi uchun ko'rsatkichni to'rtga bo'lamiz: qoldiq ikki, demak oxirgi raqam to'qqiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$7^1 \to 7$, $\ 7^2 \to 9$, $\ 7^3 \to 3$, $\ 7^4 \to 1$`,
              color: BLUE,
            },
            { type: 'write', text: r`$2026 = 4 \cdot 506 + 2$` },
            {
              type: 'write',
              text: r`$7^{2026}$ — oxirgi raqami $7^2$ niki kabi: $9$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$3^{2027}$ sonining oxirgi raqami nechaga teng?`,
            choices: ['$1$', '$3$', '$9$', '$7$'],
            answerIndex: 3,
            explanation: r`$3^1, 3^2, 3^3, 3^4$ uchun oxirgi raqamlar $3, 9, 7, 1$. $2027 = 4 \cdot 506 + 3$, demak oxirgi raqam $3^3 = 27$ niki kabi: $7$.`,
          },
        },
        {
          say: r`Bir savolda bir nechta usulni ketma-ket ishlatamiz. Qirq uch karra ellik yetti. Oxirgi raqam bir bo'lishi kerak — D chiqadi. Ellik yetti uchga bo'linadi, demak ko'paytma ham uchga bo'linishi kerak: C ning raqamlar yig'indisi o'n bir — chiqadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$43 \cdot 57$: A) $2451$ B) $2541$ C) $2441$ D) $2453$`,
              color: BLUE,
            },
            { type: 'write', text: r`Oxirgi raqam: $3 \cdot 7 = 21 \to 1$ ✗ D`, color: RED },
            { type: 'write', text: r`$3 \mid 57$: $\ 2+4+4+1 = 11$ ✗ C`, color: RED },
          ],
        },
        {
          say: r`A va B qoldi — ikkalasida ham oxirgi raqam bir, ikkalasi ham uchga bo'linadi. Endi baholash: qirq uch karra ellik yetti — bu ellik minus yetti karra ellik plyus yetti, ya'ni ikki ming besh yuzdan kichik. B chiqib ketdi. Javob — ikki ming besh yuz minus qirq to'qqiz.`,
          board: [
            { type: 'write', text: r`$(50 - 7)(50 + 7) = 2500 - 49 < 2500$ ✗ B`, color: RED },
            { type: 'write', text: r`Javob: A) $2451$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Baholash kasrlar uchun ham ishlaydi. O'n bir o'n ikkidan va o'n ikki o'n uchdan — qaysi biri katta? Ikkalasini birdan ayirmani ko'rib solishtiring: qaysi biri birga yaqinroq bo'lsa, o'sha katta.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{11}{12} = 1 - \frac{1}{12}$, $\quad \frac{12}{13} = 1 - \frac{1}{13}$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Qaysi tengsizlik to'g'ri?`,
            choices: [
              r`$\frac{11}{12} > \frac{12}{13}$`,
              r`$\frac{11}{12} < \frac{12}{13}$`,
              r`$\frac{11}{12} = \frac{12}{13}$`,
            ],
            answerIndex: 1,
            explanation: r`$\frac{1}{13} < \frac{1}{12}$, demak $\frac{12}{13}$ birga yaqinroq va kattaroq: $\frac{11}{12} < \frac{12}{13}$.`,
          },
        },
      ],
    },
    /* 5. substitute (example) */
    {
      materialLatex: r`\begin{example}
$\sqrt{x + 3} = x - 3$ tenglamani yeching. $\quad$ A) $1$ $\quad$ B) $6$ $\quad$ C) $1$; $6$ $\quad$ D) $-1$
\end{example}
\begin{solution}
Yechmasdan, variantlarni qo'yamiz. $x = 6$: $\sqrt{9} = 3 = 6 - 3$ ✓. $x = 1$: $\sqrt{4} = 2$, lekin $1 - 3 = -2$ ✗ — demak A va C chiqadi. $x = -1$: $\sqrt{2} \ne -4$ ✗. Javob: B.
\end{solution}
\begin{example}
$\frac{a^3 - 1}{a - 1}$ ifoda qaysi ifodaga aynan teng? $\quad$ A) $a^2 + a + 1$ $\quad$ B) $a^2 - a + 1$ $\quad$ C) $a^2 + 1$ $\quad$ D) $(a + 1)^2$
\end{example}
\begin{solution}
Maxsus qiymat: $a = 2$. Berilgan ifoda: $\frac{8 - 1}{1} = 7$. Variantlar: A) $7$, B) $3$, C) $5$, D) $9$. Javob: A.
\end{solution}
\begin{remark}
Maxsus qiymat sifatida $0$ yoki $1$ ni olmang: ular ko'p variantni bir xil qiladi (masalan, $a = 1$ da $a^2 = a$), $a = 1$ esa bu yerda umuman mumkin emas. $2$ yoki $3$ qulay.
\end{remark}`,
      steps: [
        {
          say: r`Keyingi usul — variantlarni tenglamaga qo'yish. Ildiz ostida iks plyus uch, o'ngda iks minus uch. Yechish uchun kvadratga ko'tarish, kvadrat tenglama va tekshiruv kerak. Variantlarni qo'yish esa yarim daqiqa oladi: oltini qo'ysak, to'qqizning ildizi uch, olti minus uch ham uch — to'g'ri.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\sqrt{x + 3} = x - 3$`, color: BLUE },
            { type: 'write', text: r`A) $1$ $\quad$ B) $6$ $\quad$ C) $1$; $6$ $\quad$ D) $-1$` },
            { type: 'write', text: r`$x = 6$: $\ \sqrt{9} = 3 = 6 - 3$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Endi birni qo'yamiz: chapda to'rtning ildizi ikki, o'ngda minus ikki. Teng emas — demak A ham, C ham noto'g'ri. Qarang, C varianti aynan begona ildizni ham qo'shgan o'quvchi uchun qo'yilgan tuzoq.`,
          board: [
            { type: 'write', text: r`$x = 1$: $\ \sqrt{4} = 2 \ne -2$ ✗ A, C`, color: RED },
            { type: 'write', text: r`Javob: B) $6$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ayniyat savollarida maxsus qiymat usuli. a ga ikkini qo'yamiz: berilgan ifoda yetti. Endi har bir variantni a teng ikkida hisoblaymiz va yettini qidiramiz. Faqat bitta variant yetti beradi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{a^3 - 1}{a - 1} = \ ?$, $\quad a = 2$: $\ \frac{8 - 1}{1} = 7$`,
              color: BLUE,
            },
            { type: 'write', text: r`A) $a^2 + a + 1 = 7$ ✓ $\quad$ B) $a^2 - a + 1 = 3$` },
            { type: 'write', text: r`C) $a^2 + 1 = 5$ $\quad$ D) $(a + 1)^2 = 9$` },
            { type: 'write', text: r`Javob: A`, color: GREEN },
          ],
        },
        {
          say: r`O'zingiz sinab ko'ring. Ifodani soddalashtirish o'rniga iksga ikkini qo'ying va variantlarni hisoblang.`,
          board: [{ type: 'write', text: r`$\frac{x^2 - 9}{x + 3} + 3 = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{x^2 - 9}{x + 3} + 3$ ifoda qaysi ifodaga aynan teng ($x \ne -3$)?`,
            choices: [r`$x - 6$`, r`$x + 6$`, r`$x$`, r`$x - 3$`],
            answerIndex: 2,
            explanation: r`$x = 2$: $\frac{4 - 9}{5} + 3 = -1 + 3 = 2$, faqat $x$ varianti $2$ beradi. Soddalashtirsak ham: $(x - 3) + 3 = x$.`,
          },
        },
      ],
    },
    /* 6. hard (example) */
    {
      materialLatex: r`\begin{example}
Qaysi son eng katta? $\quad$ A) $2^{60}$ $\quad$ B) $3^{40}$ $\quad$ C) $5^{20}$ $\quad$ D) $6^{30}$
\end{example}
\begin{solution}
Ko'rsatkichlarni umumiy $10$ ga keltiramiz: $2^{60} = (2^6)^{10} = 64^{10}$, $3^{40} = (3^4)^{10} = 81^{10}$, $5^{20} = (5^2)^{10} = 25^{10}$, $6^{30} = (6^3)^{10} = 216^{10}$. Asoslarni solishtiramiz: eng kattasi D) $6^{30}$.
\end{solution}
\begin{example}
$\log_2(x - 3) + \log_2(x - 2) = 1$. $\quad$ A) $1$ $\quad$ B) $4$ $\quad$ C) $1$; $4$ $\quad$ D) $2$
\end{example}
\begin{solution}
AS: $x > 3$. Bu shartga faqat B) $4$ mos keladi: A, C, D darhol chiqib ketadi. Tekshiruv: $\log_2 1 + \log_2 2 = 0 + 1 = 1$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Endi imtihonning eng qiyin turlaridan biri — katta darajalarni solishtirish. Bu sonlarni hech kim hisoblamaydi! Hiyla: ko'rsatkichlarni umumiy songa keltiramiz. Oltmish, qirq, yigirma va o'ttiz — hammasi o'nga bo'linadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Eng kattasi? $\ 2^{60}$, $\ 3^{40}$, $\ 5^{20}$, $\ 6^{30}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$2^{60} = (2^6)^{10} = 64^{10}$` },
            { type: 'write', text: r`$3^{40} = (3^4)^{10} = 81^{10}$` },
            { type: 'write', text: r`$5^{20} = 25^{10}$, $\quad 6^{30} = (6^3)^{10} = 216^{10}$` },
          ],
        },
        {
          say: r`Endi faqat asoslarni solishtiramiz: oltmish to'rt, sakson bir, yigirma besh va ikki yuz o'n olti. Eng kattasi ikki yuz o'n olti, demak oltining o'ttizinchi darajasi. Ko'rsatkich eng katta bo'lgan ikkining oltmishinchi darajasi esa faqat uchinchi o'rinda — bu tuzoq.`,
          board: [
            { type: 'write', text: r`$25 < 64 < 81 < 216$` },
            { type: 'write', text: r`Javob: D) $6^{30}$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Yana bir kuchli usul — aniqlanish sohasi. Logarifmik tenglamada AS iks uchdan katta. Variantlarga qarang: qaysilari darhol chiqib ketadi? Bitta tekshiruv bilan javob tayyor bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\log_2(x - 3) + \log_2(x - 2) = 1$`, color: BLUE },
            { type: 'write', text: r`A) $1$ $\quad$ B) $4$ $\quad$ C) $1$; $4$ $\quad$ D) $2$` },
            { type: 'write', text: r`AS: $x > 3$`, color: RED },
          ],
          check: {
            question: r`$\log_2(x - 3) + \log_2(x - 2) = 1$ tenglamaning yechimi qaysi?`,
            choices: ['$1$', '$4$', '$1$; $4$', '$2$'],
            answerIndex: 1,
            explanation: r`AS: $x > 3$ — unga faqat $4$ mos. Tekshiruv: $\log_2 1 + \log_2 2 = 0 + 1 = 1$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Bitta savolda "qotib qolish". Qoida: bir daqiqada yo'l ko'rinmasa — belgilab, o'tib keting.
\end{remark}
\begin{remark}[2-xato]
$3$ va $9$ ga bo'linish belgilarini adashtirish: $123$ ning raqamlar yig'indisi $6$ — u $3$ ga bo'linadi, lekin $9$ ga emas.
\end{remark}
\begin{remark}[3-xato]
Bitta tekshiruvga ishonish. Bitta belgi bo'yicha ikki variant mos kelsa, ikkinchi usul (bo'linish, baholash, qo'yish) kerak.
\end{remark}
\begin{remark}[4-xato]
Maxsus qiymat sifatida $0$ yoki $1$ ni olish: $a = 1$ da $a^2$, $a^3$ va $a$ teng, variantlar farqlanmaydi.
\end{remark}
\begin{remark}[5-xato]
Savolni javobsiz qoldirish: bu har doim $0$ ball, taxmin esa o'rtacha $0{,}78$ dan $1{,}55$ gacha ball beradi.
\end{remark}`,
      steps: [
        {
          say: r`Endi strategiyadagi xatolar. Birinchisi — qotib qolish, buni gaplashdik. Ikkinchisi — uch va to'qqiz ga bo'linishni adashtirish. Bir yuz yigirma uchning raqamlar yig'indisi olti: u uchga bo'linadi, to'qqizga esa yo'q.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$123$: $1 + 2 + 3 = 6$`, color: BLUE },
            { type: 'write', text: r`$3 \mid 123$ ✓, $\quad 9 \mid 123$ ✗`, color: RED },
          ],
        },
        {
          say: r`Uchinchisi — bitta tekshiruvga ishonish: qirq uch karra ellik yettida oxirgi raqam faqat bitta variantni chiqardi, qolganlari uchun boshqa usullar kerak bo'ldi. To'rtinchisi — maxsus qiymat sifatida bir olish. Bir ning har qanday darajasi bir, shuning uchun variantlar farqlanmaydi.`,
          board: [
            { type: 'write', text: 'Bitta tekshiruv ≠ javob: ikkinchisini qo‘llang', color: RED },
            { type: 'write', text: r`$a = 1$: $\ a = a^2 = a^3$ — farq yo'q ✗`, color: RED },
            { type: 'write', text: r`$a = 2$ yoki $a = 3$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Tekshirib ko'ramiz. O'quvchi ayniyatni tekshirish uchun a ga bir qo'ydi va ikki variant bir xil son berdi. Qaysi qiymatni qo'yish kerak edi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(a + 1)^2 - 2a = \ ?$`, color: BLUE },
            { type: 'write', text: r`A) $a^2 + 1$ $\quad$ B) $2a^2$` },
          ],
          check: {
            question: r`$(a + 1)^2 - 2a$ ifoda A) $a^2 + 1$ yoki B) $2a^2$ ga tengligini tekshirish uchun $a$ ning qaysi qiymati yaroqli?`,
            choices: ['$a = 1$', '$a = 2$', 'ikkalasi ham bir xil'],
            answerIndex: 1,
            explanation: r`$a = 1$ da A ham, B ham $2$ beradi — farqlanmaydi. $a = 2$ da: ifoda $9 - 4 = 5$, A) $5$ ✓, B) $8$ ✗.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item O'rtacha 2 daqiqa savolga: bir daqiqada yo'l ko'rinmasa — belgilab o'ting; uch o'tishli reja.
\item Chiqarib tashlash: oxirgi raqam, bo'linish belgilari, ishora, baholash.
\item Variantlarni tenglamaga qo'ying; ayniyatda maxsus qiymat ($2$ yoki $3$, $0$ va $1$ emas).
\item Aniqlanish sohasi variantlarni bir zumda saralaydi.
\item Oxirgi 5 daqiqada barcha bo'sh savollarga javob belgilang.
\end{itemize}
\begin{exercise}
Mashq rejasi: haftada bir marta 60 daqiqalik to'liq sinov testi; har bir savolga sarflangan vaqtni yozib boring; "belgilangan" savollarni keyin tahlil qiling va qaysi chiqarib tashlash usuli yordam berishi mumkin edi — shuni yozing.
\end{exercise}`,
      steps: [
        {
          say: r`Xulosa. Vaqt — eng qimmat resurs: o'rtacha ikki daqiqa, bir daqiqada yo'l ko'rinmasa — belgilab o'ting. Chiqarib tashlash usullari: oxirgi raqam, bo'linish, ishora, baholash, variantlarni qo'yish va aniqlanish sohasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: '1 daqiqa — yo‘l yo‘q → belgila, o‘t' },
            { type: 'write', text: 'Oxirgi raqam, bo‘linish, ishora, baholash' },
            { type: 'write', text: 'Variantni qo‘yish, maxsus qiymat, AS' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Va oxirgi besh daqiqada birorta ham bo'sh savol qolmasin — noto'g'ri javob uchun ball ayrilmaydi. Mashq rejasi: haftada bir marta soatlik to'liq sinov testi, har bir savolga sarflangan vaqtni yozib boring. Omad tilayman!`,
          board: [
            { type: 'write', text: 'Oxirgi 5 daqiqa: bo‘sh savol qolmasin!', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Mashq: haftada 1 ta to‘liq 60 daqiqalik test', color: GREEN },
          ],
        },
      ],
    },
  ],
};
