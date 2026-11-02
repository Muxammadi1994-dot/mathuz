import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
/** Ustunli diagramma ustuni: chap chekka x0, kengligi 2, asosi y = −4, balandligi h (1 o'quvchi = 0,5 katak). */
const bar = (x0: number, h: number, grade: string, count: string) => ({
  type: 'polygon' as const,
  points: [
    [x0, -4],
    [x0 + 2, -4],
    [x0 + 2, -4 + h],
    [x0, -4 + h],
  ] as P[],
  labels: [grade, '', count, ''],
});

/** Milliy sertifikat. Statistika, ehtimollik, kombinatorika bloki — imtihonga tayyorlov oltin darsi. */
export const lesson: GoldenLesson = {
  topicId: 'ms-s2-data',
  locale: 'uz',
  grade: null,
  plan: {
    title: 'Statistika, kombinatorika, ehtimollik: imtihon topshiriqlari',
    objectives: [
      "O'rta arifmetik, mediana, moda va kenglikni tez topa oladi, yo'qolgan qiymatni «yig'indi = o'rtacha × soni» bilan hisoblay oladi",
      "Tartib muhimligiga qarab ko'paytirish qoidasi, $P_n$, $A_n^k$ yoki $C_n^k$ ni to'g'ri tanlay oladi",
      'Klassik ehtimollikni hisoblay oladi va «kamida bitta» masalalarini qarama-qarshi hodisa orqali yecha oladi',
      'Kombinatorika va ehtimollik birlashgan imtihon masalalarini (shar, soqqa, komissiya) yecha oladi',
      r`Javobni tez tekshirish usullarini qo'llay oladi: $0 \le P \le 1$, $C_n^k = C_n^{n-k}$, o'rtacha min va max orasida`,
    ],
    prerequisites: [
      'Oddiy kasrlar bilan amallar va qisqartirish',
      'Foiz va ulush',
      "Ko'paytirish jadvali va faktorial tushunchasi",
      '9-sinf kombinatorika va ehtimollik asoslari',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'exam',
        kind: 'connect',
        title: 'Bu blok imtihonda',
        goal: "Statistika, kombinatorika va ehtimollik topshiriqlari imtihonning qayerida va qanday ko'rinishda kelishini bilish",
        keyPoints: [
          '150 daqiqa: 35 ta yopiq (1–35) va 10 ta ochiq (36–45) topshiriq',
          "Bu blok 7–9-sinf qismida keladi: yopiq 13–26 va ochiq 36–40 oralig'ida",
          r`Uch vosita: o'rtacha/mediana, $n!$, $A_n^k$, $C_n^k$ va $P = \frac{m}{n}$`,
          "Bitta yopiq topshiriqqa o'rtacha 2–3 daqiqa",
        ],
        exampleIdeas: ["2, 4, 9 sonlarining o'rtachasi 5"],
      },
      {
        id: 'stats',
        kind: 'method',
        title: "1-tur: o'rta qiymat, mediana, moda",
        goal: "Statistik ko'rsatkichlarni hisoblash va yo'qolgan qiymatni topish usulini o'rganish",
        keyPoints: [
          "O'rta arifmetik = yig'indi : soni; yig'indi = o'rtacha × soni",
          "Mediana — tartiblangan qatorning o'rtasi; moda — eng ko'p uchragan; kenglik = max − min",
          "Yangi qiymat qo'shilsa: yangi yig'indi − eski yig'indi",
        ],
        exampleIdeas: [
          "4, 9, 2, 9, 6: o'rtacha 6, mediana 6, moda 9, kenglik 7",
          "5 o'quvchi o'rtachasi 72, oltinchisi bilan 75 → 90 ball",
        ],
      },
      {
        id: 'counting',
        kind: 'method',
        title: '2-tur: kombinatorika — tartib muhimmi?',
        goal: "Masala matnidan to'g'ri sanash formulasini tanlashni o'rganish",
        keyPoints: [
          "Ko'paytirish qoidasi: ketma-ket tanlovlarda usullar ko'paytiriladi",
          r`$P_n = n!$; tartib muhim — $A_n^k = \frac{n!}{(n-k)!}$; muhim emas — $C_n^k = \frac{n!}{k!(n-k)!}$`,
          "Raqamlardan son tuzishda 0 birinchi o'rinda turolmaydi",
        ],
        exampleIdeas: [
          '0, 1, 2, 3, 4 dan takrorlanmas uch xonali sonlar: 4 · 4 · 3 = 48',
          "8 kishidan komissiya C(8,3) = 56, rais-o'rinbosar-kotib A(8,3) = 336",
          'Doiraviy turnir, 6 jamoa: C(6,2) = 15',
        ],
      },
      {
        id: 'probability',
        kind: 'method',
        title: '3-tur: klassik ehtimollik',
        goal: 'Ehtimollikni qulay natijalarni sanash va qarama-qarshi hodisa orqali topish',
        keyPoints: [
          r`$P(A) = \frac{m}{n}$, $0 \le P(A) \le 1$`,
          'Ikki soqqa: 36 ta teng imkoniyatli natija',
          r`«Kamida bitta»: $P = 1 - P(\text{hech biri})$`,
        ],
        exampleIdeas: [
          "Ikki soqqa, yig'indi 8: 5/36",
          'Uch marta tanga, kamida bitta gerb: 1 − 1/8 = 7/8',
          'Ikki soqqa, kamida bitta 6: 11/36',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Imtihon darajasidagi masalalar',
        goal: 'Kombinatorika bilan ehtimollik va chastota jadvali bilan statistika birlashgan masalalarni yechish',
        keyPoints: [
          r`Shar masalasi: $P = \frac{C_{\text{qulay}}}{C_{\text{hammasi}}}$`,
          "Har xil rang: ko'paytirish qoidasi bilan sanash",
          "Chastota jadvalidan o'rtacha va mediana",
        ],
        exampleIdeas: [
          '5 oq, 3 qora, 2 ta olinadi: ikkalasi oq 5/14, har xil rang 15/28, kamida bitta qora 9/14',
          "Baholar 3, 4, 5 chastotalari 4, 10, 6: o'rtacha 4,1, mediana 4",
        ],
      },
      {
        id: 'checks',
        kind: 'method',
        title: 'Vaqtni tejash va javobni tekshirish',
        goal: "Hisobni qisqartiradigan va noto'g'ri variantlarni darhol chiqaradigan usullar",
        keyPoints: [
          "Ehtimollik 1 dan katta yoki manfiy bo'lsa — xato",
          '$C_n^k = C_n^{n-k}$: kichik $k$ bilan hisoblang',
          "O'rtacha har doim eng kichik va eng katta qiymat orasida",
        ],
        exampleIdeas: ['C(20,18) = C(20,2) = 190', 'C(12,10) = 66'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Imtihondagi tipik tuzoqlar',
        goal: "Chalg'ituvchi variantlar qaysi xatolarga mos kelishini ko'rish",
        keyPoints: [
          'Tartib muhim emas joyda $A$ ishlatish — har bir juft ikki marta sanaladi',
          'Medianani tartiblamasdan olish',
          "Teng imkoniyatli bo'lmagan natijalarni sanash: «ikki tanga — 3 natija»",
        ],
        exampleIdeas: [
          "10 kishi qo'l berishadi: 45, 90 emas",
          'Ikki tanga, bitta gerb: 1/2, 1/3 emas',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa va keyingi mashqlar',
        goal: 'Blokning asosiy usullarini jamlash va nimani mashq qilishni belgilash',
        keyPoints: [
          "Statistik topshiriqlarda asosiy kalit — «yig'indi = o'rtacha × soni» va medianani faqat tartiblangan qatordan olish.",
          "Kombinatorikada avval «tartib muhimmi?» degan savolga javob beramiz: muhim bo'lsa $A_n^k$, muhim bo'lmasa $C_n^k$, ketma-ket tanlovda esa ko'paytirish qoidasi.",
          r`Ehtimollik $P = \frac{m}{n}$ teng imkoniyatli natijalar bo'yicha hisoblanadi, «kamida bitta» masalasi esa $1 - P(\text{hech biri})$ orqali tez yechiladi.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect — bu blok imtihonda */
    {
      materialLatex: r`Milliy sertifikat matematika testi $150$ daqiqa davom etadi: $35$ ta \textbf{yopiq} topshiriq (to'rtta variantdan bittasi to'g'ri) va $10$ ta \textbf{ochiq} topshiriq (javobni o'zingiz yozasiz). Statistika, kombinatorika va ehtimollik masalalari 7--9-sinf qismida keladi: taxminan yopiq $13$--$26$ va ochiq $36$--$40$ oralig'ida.
\begin{remark}
Format rasmiy spetsifikatsiyaga yaqinlashtirilgan, topshiriqlar raqami yildan yilga biroz o'zgarishi mumkin. Lekin topshiriq turlari barqaror: o'rta qiymat va mediana, sanash (kombinatorika) va klassik ehtimollik.
\end{remark}
Bu blokda uchta asosiy vosita bor:
\begin{itemize}
\item statistika: $\bar{x} = \frac{x_1 + x_2 + \ldots + x_n}{n}$, mediana, moda, kenglik;
\item kombinatorika: $P_n = n!$, $A_n^k$, $C_n^k$;
\item ehtimollik: $P(A) = \frac{m}{n}$.
\end{itemize}`,
      steps: [
        {
          say: r`Salom! Bugun Milliy sertifikatning eng "arzon" ballari haqida gaplashamiz — statistika, kombinatorika va ehtimollik. Bu masalalar odatda qisqa, lekin ularda tuzoqlar ko'p. Avval imtihon formatini eslab olaylik.`,
          board: [
            { type: 'write', text: 'Milliy sertifikat: 150 daqiqa', color: BLUE },
            { type: 'write', text: "1–35: yopiq (4 variant, bittasi to'g'ri)" },
            { type: 'write', text: "36–45: ochiq (javobni o'zingiz yozasiz)" },
            { type: 'write', text: 'Bu blok: yopiq ≈ 13–26, ochiq ≈ 36–40', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Bu blokda uchta vosita bor: statistika — o'rtacha, mediana, moda; kombinatorika — faktorial, o'rinlashtirish va guruhlash; ehtimollik — qulay natijalar sonini barcha natijalar soniga bo'lish. Qizdirib olamiz: 2, 4 va 9 sonlarining o'rta arifmetigi nechaga teng?`,
          board: [
            {
              type: 'write',
              text: r`Statistika: $\bar{x} = \frac{x_1 + \ldots + x_n}{n}$`,
              color: BLUE,
            },
            { type: 'write', text: r`Kombinatorika: $n!$, $A_n^k$, $C_n^k$`, color: BLUE },
            { type: 'write', text: r`Ehtimollik: $P(A) = \frac{m}{n}$`, color: BLUE },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\frac{2 + 4 + 9}{3} = \ ?$`, color: RED },
          ],
          check: {
            question: r`$2$, $4$ va $9$ sonlarining o'rta arifmetigi nechaga teng?`,
            choices: ['$5$', '$4$', '$15$', r`$4{,}5$`],
            answerIndex: 0,
            explanation: r`Yig'indi $2 + 4 + 9 = 15$, sonlar $3$ ta: $15 : 3 = 5$. $4$ esa mediana — uni o'rtacha bilan adashtirmang.`,
          },
        },
      ],
    },
    /* 2. stats — o'rta qiymat, mediana, moda */
    {
      materialLatex: r`\begin{definition}
$x_1, x_2, \ldots, x_n$ qator uchun:
\begin{itemize}
\item \textbf{o'rta arifmetik}: $\bar{x} = \frac{x_1 + x_2 + \ldots + x_n}{n}$;
\item \textbf{mediana} — qator o'sish tartibida yozilganda o'rtada turgan son ($n$ juft bo'lsa, o'rtadagi ikki sonning o'rta arifmetigi);
\item \textbf{moda} — eng ko'p uchragan qiymat;
\item \textbf{kenglik} — eng katta va eng kichik qiymatlar ayirmasi.
\end{itemize}
\end{definition}
\begin{rule}
Imtihonning eng foydali formulasi: $\text{yig'indi} = \bar{x} \cdot n$. Yo'qolgan yoki qo'shilgan qiymat — bu ikki yig'indining ayirmasi.
\end{rule}
\begin{example}
$4, 9, 2, 9, 6$ qator uchun o'rtacha, mediana, moda va kenglikni toping.
\end{example}
\begin{solution}
Tartiblaymiz: $2, 4, 6, 9, 9$. $\bar{x} = \frac{30}{5} = 6$, mediana $6$, moda $9$, kenglik $9 - 2 = 7$.
\end{solution}
\begin{example}
$5$ o'quvchining o'rtacha bali $72$. Oltinchi o'quvchi qo'shilgach, o'rtacha $75$ ga teng bo'ldi. Oltinchi o'quvchi necha ball olgan?
\end{example}
\begin{solution}
Eski yig'indi $5 \cdot 72 = 360$, yangi yig'indi $6 \cdot 75 = 450$. Oltinchi o'quvchi: $450 - 360 = 90$ ball.
\end{solution}`,
      steps: [
        {
          say: r`Birinchi tur — statistik ko'rsatkichlar. Qarang, to'rtta tushuncha bor: o'rta arifmetik, mediana, moda va kenglik. Eng muhim qoida: medianani topishdan oldin qatorni albatta tartiblaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'rtacha: yig'indi : soni", color: BLUE },
            { type: 'write', text: "Mediana: tartiblangan qatorning o'rtasi", color: BLUE },
            { type: 'write', text: "Moda: eng ko'p uchragan; kenglik: max − min", color: BLUE },
            { type: 'formula', latex: r`\text{yig'indi} = \bar{x} \cdot n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: 4, 9, 2, 9, 6. Avval tartiblaymiz: 2, 4, 6, 9, 9. Yig'indi o'ttiz, sonlar beshta — o'rtacha olti. O'rtadagi son ham olti, eng ko'p uchragani to'qqiz, kenglik esa to'qqiz ayiruv ikki — yetti.`,
          board: [
            { type: 'write', text: r`$4, 9, 2, 9, 6 \ \to \ 2, 4, 6, 9, 9$` },
            { type: 'write', text: r`$\bar{x} = \frac{30}{5} = 6$, mediana $= 6$` },
            { type: 'write', text: r`moda $= 9$, kenglik $= 9 - 2 = 7$`, color: GREEN },
          ],
        },
        {
          say: r`Endi imtihonning sevimli turi. Besh o'quvchining o'rtachasi 72, oltinchisi qo'shilgach 75 bo'ldi. O'rtachalarni emas, yig'indilarni solishtiramiz: 360 edi, 450 bo'ldi. Demak oltinchi o'quvchi 90 ball olgan. Endi o'zingiz sinab ko'ring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "5 ta, o'rtacha 72; 6 ta, o'rtacha 75", color: BLUE },
            { type: 'write', text: r`Eski: $5 \cdot 72 = 360$` },
            { type: 'write', text: r`Yangi: $6 \cdot 75 = 450$` },
            { type: 'write', text: r`$450 - 360 = 90$ ball`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`To'rtta sonning o'rta arifmetigi $10$. Beshinchi son qo'shilgach, o'rtacha $12$ bo'ldi. Beshinchi son nechaga teng?`,
            choices: ['$20$', '$12$', '$14$', '$22$'],
            answerIndex: 0,
            explanation: r`Eski yig'indi $4 \cdot 10 = 40$, yangi $5 \cdot 12 = 60$. Beshinchi son $60 - 40 = 20$.`,
          },
        },
      ],
    },
    /* 3. counting — kombinatorika */
    {
      materialLatex: r`\begin{rule}[sanash formulasini tanlash]
\begin{enumerate}
\item Tanlov bir necha ketma-ket qadamdan iborat bo'lsa — \textbf{ko'paytirish qoidasi}: usullar soni ko'paytiriladi.
\item $n$ ta turli elementni qatorga terish: $P_n = n! = 1 \cdot 2 \cdot \ldots \cdot n$.
\item $n$ tadan $k$ tasini tanlash, \textbf{tartib muhim} (o'rinlar, lavozimlar, raqamlar): $A_n^k = \frac{n!}{(n-k)!} = n(n-1)\cdots(n-k+1)$.
\item \textbf{Tartib muhim emas} (guruh, komissiya, juftlik, qo'l berish): $C_n^k = \frac{n!}{k!\,(n-k)!}$.
\end{enumerate}
\end{rule}
\begin{example}
$0, 1, 2, 3, 4$ raqamlaridan raqamlari takrorlanmaydigan nechta uch xonali son tuzish mumkin?
\end{example}
\begin{solution}
Birinchi raqam $0$ bo'lolmaydi: $4$ usul. Ikkinchi raqam — qolgan $4$ tadan biri ($0$ ham mumkin), uchinchisi — qolgan $3$ tadan biri. Jami $4 \cdot 4 \cdot 3 = 48$.
\end{solution}
\begin{example}
$8$ kishidan a) $3$ kishilik komissiya; b) rais, o'rinbosar va kotib necha usulda tanlanadi?
\end{example}
\begin{solution}
a) Tartib muhim emas: $C_8^3 = \frac{8 \cdot 7 \cdot 6}{1 \cdot 2 \cdot 3} = 56$. b) Lavozimlar har xil — tartib muhim: $A_8^3 = 8 \cdot 7 \cdot 6 = 336$. E'tibor bering: $336 = 56 \cdot 3!$.
\end{solution}`,
      steps: [
        {
          say: r`Ikkinchi tur — kombinatorika. Formulani tanlashdan oldin o'zingizga bitta savol bering: tartib muhimmi? Lavozimlar, o'rinlar, sonning raqamlari — tartib muhim, bu $A$. Guruh, komissiya, qo'l berish — tartib muhim emas, bu $C$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Savol: tartib muhimmi?', color: RED },
            { type: 'underline', color: RED },
            { type: 'formula', latex: r`\text{ha: } A_n^k = \frac{n!}{(n-k)!}` },
            { type: 'formula', latex: r`\text{yo'q: } C_n^k = \frac{n!}{k!\,(n-k)!}` },
            { type: 'write', text: r`Qatorga terish: $P_n = n!$`, color: BLUE },
          ],
        },
        {
          say: r`Misol: 0, 1, 2, 3, 4 raqamlaridan takrorlanmas uch xonali sonlar. Uchta katak chizamiz. Birinchi katakka nol qo'yib bo'lmaydi — to'rt usul. Ikkinchisiga qolgan to'rttadan biri, endi nol ham mumkin. Uchinchisiga — uchtadan biri. Jami 48.`,
          board: [
            { type: 'write', text: r`Raqamlar: $0, 1, 2, 3, 4$; uch xonali son`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [-3, -3],
                [-3, -1],
                [-5, -1],
              ],
              labels: ['4', '', '', ''],
            },
            {
              type: 'polygon',
              points: [
                [-1, -3],
                [1, -3],
                [1, -1],
                [-1, -1],
              ],
              labels: ['4', '', '', ''],
            },
            {
              type: 'polygon',
              points: [
                [3, -3],
                [5, -3],
                [5, -1],
                [3, -1],
              ],
              labels: ['3', '', '', ''],
            },
            {
              type: 'write',
              text: r`$4 \cdot 4 \cdot 3 = 48$ (birinchi raqam $\ne 0$)`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Endi bitta shartning ikki xil o'qilishi. Sakkiz kishidan uch kishilik komissiya — tartib muhim emas, $C_8^3 = 56$. Rais, o'rinbosar va kotib — lavozimlar har xil, $A_8^3 = 336$. Qarang, farq aynan $3! = 6$ marta.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '8 kishidan 3 tasi:', color: BLUE },
            {
              type: 'write',
              text: r`Komissiya: $C_8^3 = \frac{8 \cdot 7 \cdot 6}{1 \cdot 2 \cdot 3} = 56$`,
            },
            { type: 'write', text: r`Lavozimlar: $A_8^3 = 8 \cdot 7 \cdot 6 = 336$` },
            { type: 'write', text: r`$336 = 56 \cdot 3!$`, color: RED },
          ],
          check: {
            question: r`Doiraviy turnirda $6$ ta jamoa bor, har ikki jamoa bir martadan o'ynaydi. Jami nechta o'yin bo'ladi?`,
            choices: ['$15$', '$30$', '$36$', '$12$'],
            answerIndex: 0,
            explanation: r`O'yin — bu jamoalar juftligi, tartib muhim emas: $C_6^2 = \frac{6 \cdot 5}{2} = 15$. $30$ — har bir juftni ikki marta sanash ($A_6^2$).`,
          },
        },
      ],
    },
    /* 4. probability — klassik ehtimollik */
    {
      materialLatex: r`\begin{definition}
Tajribaning $n$ ta teng imkoniyatli natijasidan $m$ tasi $A$ hodisaga qulay bo'lsa,
\[ P(A) = \frac{m}{n}, \qquad 0 \le P(A) \le 1. \]
\end{definition}
\begin{rule}
\textbf{Qarama-qarshi hodisa}: $P(\bar{A}) = 1 - P(A)$. «Kamida bitta» so'zi bo'lsa, «hech biri» ehtimolini topib, uni $1$ dan ayiramiz. Bog'liq bo'lmagan tajribalarda ehtimolliklar ko'paytiriladi.
\end{rule}
\begin{example}
Ikki o'yin soqqasi tashlanadi. Tushgan ochkolar yig'indisi $8$ bo'lish ehtimolini toping.
\end{example}
\begin{solution}
Barcha natijalar $6 \cdot 6 = 36$. Qulaylari: $(2;6)$, $(3;5)$, $(4;4)$, $(5;3)$, $(6;2)$ — $5$ ta. $P = \frac{5}{36}$.
\end{solution}
\begin{example}
Tanga $3$ marta tashlanadi. Kamida bir marta gerb tushish ehtimoli qancha?
\end{example}
\begin{solution}
Hech bir marta gerb tushmasligi: $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$. Demak $P = 1 - \frac{1}{8} = \frac{7}{8}$.
\end{solution}`,
      steps: [
        {
          say: r`Uchinchi tur — klassik ehtimollik. Formula oddiy: qulay natijalar sonini barcha teng imkoniyatli natijalar soniga bo'lamiz. Muhimi — natijalar haqiqatan teng imkoniyatli bo'lishi kerak. Ikki soqqada 36 ta natija bor, chunki birinchi va ikkinchi soqqa farqlanadi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`P(A) = \frac{m}{n}, \qquad 0 \le P(A) \le 1` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Ikki soqqa: $n = 6 \cdot 6 = 36$`, color: BLUE },
          ],
        },
        {
          say: r`Yig'indi sakkiz bo'lishi uchun juftlarni tartib bilan yozamiz: ikki va olti, uch va besh, to'rt va to'rt, besh va uch, olti va ikki. Beshta. Diqqat qiling: ikki-olti va olti-ikki — bu har xil natijalar! Javob: o'ttiz oltidan besh.`,
          board: [
            { type: 'write', text: r`Yig'indi $8$: $(2;6)$, $(3;5)$, $(4;4)$, $(5;3)$, $(6;2)$` },
            { type: 'write', text: r`$m = 5$, $\ P = \frac{5}{36}$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi «kamida bitta» so'zi. Tanga uch marta tashlanadi, kamida bitta gerb kerak. To'g'ridan-to'g'ri sanash uzoq — teskarisini olamiz: hech bir marta gerb tushmasligi sakkizdan bir. Birdan ayiramiz — sakkizdan yetti. Shu usul bilan keyingi savolni yeching.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`P(\text{kamida bitta}) = 1 - P(\text{hech biri})` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$P(\text{gerb yo'q}) = \left(\frac{1}{2}\right)^3 = \frac{1}{8}$`,
            },
            { type: 'write', text: r`$P = 1 - \frac{1}{8} = \frac{7}{8}$`, color: GREEN },
          ],
          check: {
            question: r`O'yin soqqasi ikki marta tashlanadi. Kamida bir marta $6$ tushish ehtimoli qancha?`,
            choices: [r`$\frac{11}{36}$`, r`$\frac{1}{3}$`, r`$\frac{1}{6}$`, r`$\frac{25}{36}$`],
            answerIndex: 0,
            explanation: r`Hech qachon $6$ tushmasligi: $\frac{5}{6} \cdot \frac{5}{6} = \frac{25}{36}$. Demak $1 - \frac{25}{36} = \frac{11}{36}$. $\frac{1}{3}$ — ehtimolliklarni noto'g'ri qo'shish natijasi.`,
          },
        },
      ],
    },
    /* 5. examples — imtihon darajasi */
    {
      materialLatex: r`\begin{example}[imtihon darajasi]
Qutida $5$ ta oq va $3$ ta qora shar bor. Tavakkaliga $2$ ta shar olinadi. a) Ikkalasi oq; b) sharlar har xil rangda; c) kamida bittasi qora bo'lish ehtimolini toping.
\end{example}
\begin{solution}
Barcha natijalar: $C_8^2 = \frac{8 \cdot 7}{2} = 28$.
a) $C_5^2 = 10$, $P = \frac{10}{28} = \frac{5}{14}$.
b) Bitta oq va bitta qora: $5 \cdot 3 = 15$, $P = \frac{15}{28}$.
c) «Kamida bitta qora» — «ikkalasi oq» ga qarama-qarshi: $P = 1 - \frac{5}{14} = \frac{9}{14}$.
Tekshiruv: ikkalasi qora $C_3^2 = 3$; $10 + 15 + 3 = 28$ — barcha hollar sanaldi.
\end{solution}
\begin{example}[chastota jadvali]
$20$ o'quvchidan $4$ tasi «3», $10$ tasi «4», $6$ tasi «5» baho oldi. O'rtacha baho va medianani toping.
\end{example}
\begin{solution}
$\bar{x} = \frac{3 \cdot 4 + 4 \cdot 10 + 5 \cdot 6}{20} = \frac{82}{20} = 4{,}1$. Tartiblangan qatorda $10$- va $11$-o'rinda: $1$--$4$-o'rinlarda «3», $5$--$14$-o'rinlarda «4». Ikkalasi ham $4$, mediana $= 4$.
\end{solution}`,
      steps: [
        {
          say: r`Endi imtihonning eng qiyin turi — kombinatorika va ehtimollik birga. Qutida beshta oq va uchta qora shar, ikkitasini olamiz. Sharlarni olish tartibi muhim emas, shuning uchun barcha natijalar soni $C_8^2$, ya'ni 28. Ikkalasi oq bo'lishi uchun beshta oqdan ikkitasini tanlaymiz: o'nta usul.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5 oq, 3 qora; 2 ta shar olinadi', color: BLUE },
            { type: 'write', text: r`$n = C_8^2 = \frac{8 \cdot 7}{2} = 28$` },
            { type: 'write', text: r`Ikkalasi oq: $C_5^2 = 10$` },
            { type: 'write', text: r`$P = \frac{10}{28} = \frac{5}{14}$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Har xil rang: bitta oqni besh usulda, bitta qorani uch usulda tanlaymiz — ko'paytirish qoidasi bo'yicha o'n besh. «Kamida bitta qora» esa «ikkalasi oq» ning teskarisi. Tekshirib qo'yamiz: ikkalasi qora — uch hol, jami 10 + 15 + 3 = 28. Hamma hol sanaldi!`,
          board: [
            { type: 'write', text: r`Har xil: $5 \cdot 3 = 15$, $\ P = \frac{15}{28}$` },
            {
              type: 'write',
              text: r`Kamida bitta qora: $1 - \frac{5}{14} = \frac{9}{14}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`Tekshiruv: $10 + 15 + C_3^2 = 10 + 15 + 3 = 28$ ✓`,
              color: RED,
            },
          ],
          check: {
            question: r`Qutida $4$ ta qizil va $2$ ta ko'k shar bor. Tavakkaliga $2$ ta olinadi. Ikkalasi qizil bo'lish ehtimoli qancha?`,
            choices: [r`$\frac{2}{5}$`, r`$\frac{4}{9}$`, r`$\frac{2}{3}$`, r`$\frac{1}{3}$`],
            answerIndex: 0,
            explanation: r`$C_6^2 = 15$, $C_4^2 = 6$, $P = \frac{6}{15} = \frac{2}{5}$. $\frac{4}{9} = \left(\frac{2}{3}\right)^2$ — sharni qaytarib solgandagi javob.`,
          },
        },
        {
          say: r`Statistikaning imtihon turi — chastota jadvali. Yigirma o'quvchi: to'rttasi «uch», o'ntasi «to'rt», oltitasi «besh» olgan. Diagrammaga qarang. O'rtachani topishda har bir bahoni chastotasiga ko'paytirib qo'shamiz va yigirmaga bo'lamiz: 4,1.`,
          board: [
            { type: 'newPage' },
            bar(-5, 2, '3', '4 ta'),
            bar(-1, 5, '4', '10 ta'),
            bar(3, 3, '5', '6 ta'),
            { type: 'line', from: [-6, -4], to: [6, -4], color: GRAY },
            {
              type: 'write',
              text: r`$\bar{x} = \frac{3 \cdot 4 + 4 \cdot 10 + 5 \cdot 6}{20} = \frac{82}{20} = 4{,}1$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Mediana uchun o'rta arifmetikni emas, o'rinlarni sanaymiz. Yigirmata son bor, o'rtada o'ninchi va o'n birinchi o'rinlar. Birinchidan to'rtinchigacha — «uch», beshinchidan o'n to'rtinchigacha — «to'rt». Demak ikkalasi to'rt, mediana to'rtga teng.`,
          board: [
            { type: 'write', text: r`$n = 20$: o'rtada $10$- va $11$-o'rin`, color: BLUE },
            { type: 'write', text: r`$1$–$4$: «3», $\ 5$–$14$: «4», $\ 15$–$20$: «5»` },
            { type: 'write', text: 'Mediana = 4', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 6. checks — vaqtni tejash */
    {
      materialLatex: r`\begin{rule}[tez tekshiruvlar]
\begin{itemize}
\item Ehtimollik har doim $0 \le P \le 1$. $\frac{7}{5}$ yoki manfiy javob — albatta xato.
\item Qarama-qarshi hodisalar ehtimolliklari yig'indisi $1$: $P(A) + P(\bar{A}) = 1$.
\item $C_n^k = C_n^{n-k}$: katta $k$ o'rniga kichigini oling. $C_n^1 = n$, $C_n^n = 1$.
\item O'rta arifmetik eng kichik va eng katta qiymat orasida yotadi.
\item Tartib muhim bo'lsa javob $C_n^k$ dan $k!$ marta katta: $A_n^k = C_n^k \cdot k!$.
\end{itemize}
\end{rule}
\begin{example}
$C_{20}^{18} = C_{20}^{2} = \frac{20 \cdot 19}{2} = 190$.
\end{example}`,
      steps: [
        {
          say: r`Endi vaqtni tejash usullari. Birinchidan, ehtimollik hech qachon birdan katta bo'lmaydi — bunday variantni o'qimasdan chiqaring. Ikkinchidan, $C_{20}^{18}$ ni hisoblashga shoshilmang: yigirmadan o'n sakkiztasini tanlash — bu ikkitasini qoldirish bilan bir xil. Natija 190.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$0 \le P \le 1$; $\ P(A) + P(\bar{A}) = 1$`, color: RED },
            { type: 'formula', latex: r`C_n^k = C_n^{n-k}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$C_{20}^{18} = C_{20}^{2} = \frac{20 \cdot 19}{2} = 190$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Uchinchidan, o'rtacha doim eng kichik va eng katta qiymat orasida — chegaradan tashqaridagi variant xato. To'rtinchidan, $A_n^k$ har doim $C_n^k$ dan $k!$ marta katta: bittasini topsangiz, ikkinchisi tayyor. Qani, $C_{12}^{10}$ ni bir daqiqada toping.`,
          board: [
            { type: 'write', text: r`$\min \le \bar{x} \le \max$` },
            { type: 'write', text: r`$A_n^k = C_n^k \cdot k!$` },
            { type: 'write', text: r`$C_{12}^{10} = \ ?$`, color: RED },
          ],
          check: {
            question: r`$C_{12}^{10}$ nimaga teng?`,
            choices: ['$66$', '$132$', '$120$', '$660$'],
            answerIndex: 0,
            explanation: r`$C_{12}^{10} = C_{12}^{2} = \frac{12 \cdot 11}{2} = 66$. $132 = A_{12}^2$ — ikkiga bo'lish unutilgan.`,
          },
        },
      ],
    },
    /* 7. mistakes — tipik tuzoqlar */
    {
      materialLatex: r`\begin{remark}[1-tuzoq]
$10$ kishi o'zaro bir martadan qo'l berib ko'rishdi. Noto'g'ri: $A_{10}^2 = 90$ — har bir qo'l berish ikki marta sanalgan ($A$ bilan $B$, $B$ bilan $A$). To'g'ri: $C_{10}^2 = \frac{10 \cdot 9}{2} = 45$.
\end{remark}
\begin{remark}[2-tuzoq]
$7, 1, 8, 3, 5$ qatorning medianasi $8$ emas (yozilish tartibidagi o'rtadagi son). Avval tartiblaymiz: $1, 3, 5, 7, 8$; mediana $5$.
\end{remark}
\begin{remark}[3-tuzoq]
Ikki tanga tashlanganda natijalar «ikki gerb, bitta gerb, gerb yo'q» deb $3$ ta deb olinsa, ular teng imkoniyatli emas. To'g'ri ro'yxat: GG, GR, RG, RR — $4$ ta. Bitta gerb: GR va RG, $P = \frac{2}{4} = \frac{1}{2}$, $\frac{1}{3}$ emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi imtihon tuzoqlari — noto'g'ri variantlar aynan shu xatolarga moslab yoziladi. Birinchi tuzoq: o'n kishi qo'l berib ko'rishadi. Ko'pchilik o'n marta to'qqiz — to'qson deb yozadi. Lekin Alining Vali bilan qo'l berishi va Valining Ali bilan — bitta qo'l berish! Ikkiga bo'lamiz: 45.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "10 kishi, har biri bir marta qo'l beradi", color: BLUE },
            { type: 'write', text: r`$A_{10}^2 = 90$ — har juft ikki marta!`, color: RED },
            { type: 'write', text: r`$C_{10}^2 = \frac{10 \cdot 9}{2} = 45$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi tuzoq: medianani yozilgan tartibda olish. 7, 1, 8, 3, 5 — o'rtada sakkiz turibdi, lekin bu mediana emas. Tartiblaymiz: 1, 3, 5, 7, 8. Mediana — besh.`,
          board: [
            { type: 'write', text: r`$7, 1, \underline{8}, 3, 5$: mediana $8$ — xato`, color: RED },
            { type: 'write', text: r`$1, 3, \underline{5}, 7, 8$: mediana $5$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi tuzoq eng nozik. Ikki tanga tashlansa, «ikki gerb, bitta gerb, gerb yo'q» — uchta natija deb o'ylashadi. Lekin ular teng imkoniyatli emas! Haqiqiy ro'yxat: GG, GR, RG, RR. Bitta gerb ikki holda tushadi. Xo'sh, ehtimol qancha?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '«3 natija»: GG, bitta G, RR — xato', color: RED },
            { type: 'write', text: 'Teng imkoniyatli: GG, GR, RG, RR', color: GREEN },
            { type: 'write', text: r`Bitta gerb: GR, RG $\Rightarrow m = 2$, $n = 4$` },
            { type: 'box', color: RED },
          ],
          check: {
            question: 'Ikki tanga tashlanadi. Aynan bitta gerb tushish ehtimoli qancha?',
            choices: [r`$\frac{1}{2}$`, r`$\frac{1}{3}$`, r`$\frac{1}{4}$`, r`$\frac{2}{3}$`],
            answerIndex: 0,
            explanation: r`Teng imkoniyatli natijalar: GG, GR, RG, RR. Qulaylari GR va RG: $P = \frac{2}{4} = \frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Statistika: $\text{yig'indi} = \bar{x} \cdot n$; mediana faqat tartiblangan qatordan; moda — eng ko'p uchragan; kenglik — $\max - \min$.
\item Kombinatorika: ketma-ket tanlov — ko'paytirish; tartib muhim — $A_n^k$; muhim emas — $C_n^k$; qatorga terish — $n!$; $0$ birinchi raqam bo'lolmaydi.
\item Ehtimollik: $P = \frac{m}{n}$ teng imkoniyatli natijalar bo'yicha; «kamida bitta» — $1 - P(\text{hech biri})$; $0 \le P \le 1$.
\end{itemize}
\textbf{Keyingi mashqlar:} shar va soqqa masalalari (qaytarib va qaytarmasdan olish), raqamlardan son tuzish (juft son, $5$ ga bo'linadigan son), chastota jadvali va diagrammadan o'rtacha va medianani topish.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Statistikada kalit — yig'indi teng o'rtacha marta soni, mediana esa faqat tartiblangan qatordan olinadi. Kombinatorikada birinchi savol — tartib muhimmi. Ehtimollikda natijalar teng imkoniyatli bo'lishi shart, «kamida bitta» esa teskari hodisa orqali yechiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$\text{yig'indi} = \bar{x} \cdot n$; mediana — tartiblab` },
            { type: 'write', text: r`Tartib muhim — $A_n^k$; muhim emas — $C_n^k$` },
            { type: 'write', text: r`$P = \frac{m}{n}$; kamida bitta: $1 - P(\text{hech biri})$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keyingi mashqlar: shar va soqqa masalalari, ayniqsa qaytarib va qaytarmasdan olish farqi; raqamlardan juft yoki beshga bo'linadigan son tuzish; diagrammadan o'rtacha va medianani topish. Har kuni beshta shunday masala — va bu blok sizga kafolatli ball beradi. Omad!`,
          board: [
            { type: 'write', text: 'Mashq qiling:', color: GREEN },
            { type: 'write', text: '1) Shar va soqqa: qaytarib / qaytarmasdan' },
            { type: 'write', text: "2) Raqamlardan son: juft, 5 ga bo'linadigan" },
            { type: 'write', text: "3) Diagramma: o'rtacha va mediana" },
          ],
        },
      ],
    },
  ],
};
