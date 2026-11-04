import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Milliy sertifikat. Imtihon formati va strategiyalar: yopiq va ochiq topshiriqlar, vaqt, tekshiruv — oltin dars. */
export const lesson: GoldenLesson = {
  topicId: 'ms-s4-format',
  locale: 'uz',
  grade: null,
  plan: {
    title: 'Imtihon formati va strategiyalar: yopiq va ochiq topshiriqlar',
    objectives: [
      'Milliy sertifikat matematika testining tuzilishini, vaqtini va baholanishini biladi',
      "150 daqiqani topshiriqlar bo'yicha rejalashtira oladi va «uch o'tish» usulini qo'llay oladi",
      "Yopiq topshiriqlarda variantni qo'yish, chiqarib tashlash, baholash va xususiy qiymat usullaridan foydalana oladi",
      'Ochiq topshiriqni AS → yechish → tekshirish → savolga javob tartibida yoza oladi',
      "Chalg'ituvchi variantlar va begona ildizlarni tanib, javobni tekshira oladi",
    ],
    prerequisites: [
      "5–11-sinf matematikasining asosiy bo'limlari",
      'Tenglamalarni yechish va aniqlanish sohasi',
      'Foiz va taxminiy hisoblash',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'format',
        kind: 'connect',
        title: 'Imtihon qanday tuzilgan',
        goal: 'Testning qismlari, vaqti va baholanishini aniq bilish',
        keyPoints: [
          '150 daqiqa, 45 topshiriq',
          "1–35: yopiq — 4 variant, bittasi to'g'ri; 36–45: ochiq, har biri a) va b) bandli — javobni o'zingiz yozasiz",
          "Natija 75 ballik shkalaga o'tkaziladi: C — 46 dan, B — 55 dan, A — 65 dan, A+ — 70 dan",
          "Bir topshiriqqa o'rtacha 3,3 daqiqa",
        ],
        exampleIdeas: ['150 : 45 ≈ 3,3 daqiqa'],
      },
      {
        id: 'timeplan',
        kind: 'motivate',
        title: "Vaqt rejasi: uch o'tish",
        goal: 'Vaqtni oldindan taqsimlash va bitta topshiriqda qotib qolmaslik',
        keyPoints: [
          'Yopiq 1–35: ≈ 70 daqiqa (2 daqiqadan)',
          'Ochiq 36–45: ≈ 60 daqiqa (6 daqiqadan)',
          'Tekshiruv: ≈ 20 daqiqa',
          "1-o'tish — oson, 2-o'tish — belgilanganlar, 3-o'tish — eng qiyini",
        ],
        exampleIdeas: ['70 + 60 + 20 = 150'],
      },
      {
        id: 'closed',
        kind: 'method',
        title: "Yopiq topshiriqlar: to'rt usul",
        goal: "To'liq yechmasdan to'g'ri variantni topish usullarini o'rganish",
        keyPoints: [
          "Variantni qo'yish",
          'Chiqarib tashlash: ishora, birlik, AS',
          r`Baholash: $32 < 50 < 64 \Rightarrow 5 < \log_2 50 < 6$`,
          "Xususiy qiymat: ayniyatlarda $x$ o'rniga qulay son qo'yish",
        ],
        exampleIdeas: [
          'x² − 7x + 10 = 0: −2, 5, −5, 7 → 5',
          'Kvadrat yuzi 49 sm²: perimetri 28 sm',
          'sin²x/(1 − cos x) = 1 + cos x, x = π/3 da tekshirish',
        ],
      },
      {
        id: 'open',
        kind: 'method',
        title: 'Ochiq topshiriqlar: yozish va tekshirish',
        goal: "Ochiq topshiriqni xatosiz yechish algoritmini qo'llash",
        keyPoints: [
          '1) AS; 2) teng kuchli almashtirishlar; 3) har bir ildizni tekshirish; 4) aynan savolga javob',
          "Kvadratga ko'tarish, maxrajdan qutulish, logarifmlarni birlashtirish — begona ildiz manbai",
        ],
        exampleIdeas: ['√(x + 3) = x − 3 → 6', "(x + 1)√(x − 2) = 0: ildizlar yig'indisi 2"],
      },
      {
        id: 'simulation',
        kind: 'example',
        title: "Mini-imtihon: to'rtta topshiriq",
        goal: "Usullarni imtihon sharoitida ketma-ket qo'llash",
        keyPoints: [
          "Yopiq: variantni qo'yish",
          "Yopiq: chalg'ituvchi variantlarni tanish",
          'Ochiq: logarifm asosi uchun AS',
          'Ochiq: foiz masalasi va baholash',
        ],
        exampleIdeas: [
          '(x − 2)/(x + 3) = 1/2: 7, −7, 1, 5 → 7',
          "Tomonlari 5 va 12 to'g'ri to'rtburchak diagonali: 13 (17, 60, 7 — tuzoq)",
          'log_x(2x + 3) = 2 → x = 3',
          '500 + 20% − 20% = 480',
        ],
      },
      {
        id: 'final-check',
        kind: 'method',
        title: "Oxirgi 20 daqiqa: tekshiruv ro'yxati",
        goal: 'Javoblarni tizimli tekshirish tartibini bilish',
        keyPoints: [
          "Savol nimani so'rayapti: ildizmi, yig'indimi, eng kattasimi?",
          'AS va birliklar',
          'Javob mantiqiymi: baholash bilan solishtirish',
          "Javob varaqasiga to'g'ri ko'chirilganmi",
        ],
        exampleIdeas: ["26-topshiriqda 5 daqiqa turib qolish — belgilab, keyingisiga o'tish"],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Imtihondagi tipik xatolar',
        goal: "Ball yo'qotadigan strategik va matematik xatolarni ko'rish",
        keyPoints: [
          "Boshqa savolga javob berish (ildiz o'rniga yig'indi va aksincha)",
          "Begona ildizni javobga qo'shish: 1 + 6 = 7",
          'Birinchi «tanish» variantni tekshirmay belgilash',
        ],
        exampleIdeas: ['√(x + 3) = x − 3: javob 6, 7 emas', "Diagonal: 17 — tomonlar yig'indisi"],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa: imtihon kuni rejasi',
        goal: 'Strategiyani bitta qisqa rejaga jamlash',
        keyPoints: [
          'Milliy sertifikat 150 daqiqa davom etadi: 35 ta yopiq va a), b) bandli 10 ta ochiq topshiriq, shuning uchun vaqtni oldindan rejalashtiramiz va bitta topshiriqda qotib qolmaymiz.',
          "Yopiq topshiriqlarda variantni qo'yish, chiqarib tashlash, baholash va xususiy qiymat usullari to'liq yechimdan tezroq natija beradi.",
          "Ochiq topshiriqda aniqlanish sohasini yozamiz, har bir ildizni tekshiramiz va aynan so'ralgan narsaga javob beramiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. format */
    {
      materialLatex: r`\begin{property}[test tuzilishi]
\begin{itemize}
\item Davomiyligi $150$ daqiqa, jami $45$ ta topshiriq.
\item $1$--$35$: \textbf{yopiq} topshiriqlar — to'rtta javob variantidan faqat bittasi to'g'ri. Qiyinlik raqam bilan birga ortadi: avval 5--7-sinf, keyin 7--9-sinf, oxirida 10--11-sinf materiali.
\item $36$--$45$: \textbf{ochiq} topshiriqlar — variant yo'q, yechib javobni o'zingiz yozasiz.
\item Natija $75$ ballik shkalaga o'tkaziladi. Daraja chegaralari (taxminan): C — $46$, C+ — $50$, B — $55$, B+ — $60$, A — $65$, A+ — $70$.
\end{itemize}
\end{property}
\begin{remark}
Format rasmiy spetsifikatsiyaga yaqinlashtirilgan; ballar va chegaralar har yili yangilanishi mumkin. O'rtacha bir topshiriqqa $150 : 45 \approx 3{,}3$ daqiqa to'g'ri keladi, lekin topshiriqlar teng emas — vaqtni oqilona taqsimlash kerak.
\end{remark}`,
      steps: [
        {
          say: r`Salom! Bugun matematika emas, imtihonning o'zi haqida gaplashamiz. Bir xil bilimga ega ikki o'quvchi har xil ball oladi — farq strategiyada. Avval test qanday tuzilganini aniq bilib olaylik.`,
          board: [
            { type: 'write', text: 'Milliy sertifikat: 150 daqiqa, 45 topshiriq', color: BLUE },
            { type: 'write', text: "1–35: yopiq — 4 variant, bittasi to'g'ri" },
            {
              type: 'write',
              text: "36–45: ochiq, har biri a) va b) bandli — javobni o'zingiz yozasiz",
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Topshiriqlar qiyinlik bo'yicha tartiblangan: boshida 5–7-sinf, o'rtada 7–9-sinf, oxirida 10–11-sinf materiali. Natija 75 ballik shkalaga o'tkaziladi. C darajasi taxminan 46 balldan, A+ esa 70 balldan boshlanadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1–12: 5–7-sinf; 13–26: 7–9; 27–35: 10–11', color: BLUE },
            { type: 'write', text: '36–40: 7–9-sinf; 41–45: 10–11-sinf', color: BLUE },
            { type: 'write', text: 'Shkala: 75 ball', color: RED },
            { type: 'write', text: 'C ≥ 46, B ≥ 55, A ≥ 65, A+ ≥ 70' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi oddiy hisob: 150 daqiqani 45 topshiriqqa bo'lsak, bittasiga qancha vaqt to'g'ri keladi? Bu son sizning ichki soatingiz bo'lishi kerak.`,
          board: [{ type: 'write', text: r`$150 : 45 \approx \ ?$ daqiqa`, color: RED }],
          check: {
            question: "Milliy sertifikatda bitta topshiriqqa o'rtacha qancha vaqt to'g'ri keladi?",
            choices: ['≈ 3,3 daqiqa', '≈ 5 daqiqa', '≈ 1,5 daqiqa', '≈ 4,3 daqiqa'],
            answerIndex: 0,
            explanation: r`$150 : 45 = \frac{10}{3} \approx 3{,}3$ daqiqa. $4{,}3$ — faqat $35$ ta yopiq topshiriqqa bo'lingan: $150 : 35$.`,
          },
        },
      ],
    },
    /* 2. timeplan — vaqt rejasi */
    {
      materialLatex: r`\begin{rule}[vaqt rejasi]
\begin{itemize}
\item Yopiq topshiriqlar ($1$--$35$): $\approx 70$ daqiqa, o'rtacha $2$ daqiqadan; boshidagilar tezroq, oxiridagilar sekinroq.
\item Ochiq topshiriqlar ($36$--$45$): $\approx 60$ daqiqa, o'rtacha $6$ daqiqadan.
\item Tekshiruv: $\approx 20$ daqiqa. $\quad 70 + 60 + 20 = 150$.
\end{itemize}
\end{rule}
\begin{rule}[uch o'tish usuli]
\begin{enumerate}
\item \textbf{Birinchi o'tish}: darhol yechiladiganlarni yechamiz. $2$--$3$ daqiqada yo'l topilmasa — belgilab, keyingisiga o'tamiz.
\item \textbf{Ikkinchi o'tish}: belgilangan, lekin yechimi tasavvur qilinganlarga qaytamiz.
\item \textbf{Uchinchi o'tish}: eng qiyinlari; yopiq topshiriqda vaqt tugasa ham, chiqarib tashlash bilan eng ehtimolli variantni belgilaymiz.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Vaqt rejasi shunday: yopiq topshiriqlarga taxminan yetmish daqiqa, ochiqlarga oltmish, tekshiruvga yigirma. Qarang, yig'indi aynan bir yuz ellik. Bu rejani imtihondan oldin qog'ozning burchagiga yozib qo'ying.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1–35: ≈ 70 daqiqa (2 daqiqadan)', color: BLUE },
            { type: 'write', text: '36–45: ≈ 60 daqiqa (6 daqiqadan)', color: BLUE },
            { type: 'write', text: 'Tekshiruv: ≈ 20 daqiqa', color: BLUE },
            { type: 'write', text: r`$70 + 60 + 20 = 150$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Eng muhim qoida — uch o'tish. Birinchi o'tishda faqat darhol yechiladiganlarni yechasiz. Ikki-uch daqiqada yo'l topilmasa, belgi qo'yib, keyingisiga o'tasiz. Bitta qiyin topshiriq uchun beshta oson topshiriqni yo'qotish — eng qimmat xato.`,
          board: [
            { type: 'write', text: "1-o'tish: oson — darhol ✓", color: GREEN },
            { type: 'write', text: "2-o'tish: belgilanganlar (?)", color: BLUE },
            { type: 'write', text: "3-o'tish: eng qiyinlari (✗)", color: RED },
            { type: 'write', text: '2–3 daqiqa qoidasi!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. closed — yopiq topshiriqlar */
    {
      materialLatex: r`Yopiq topshiriqda to'liq yechim talab qilinmaydi — to'g'ri variantni topish kifoya.
\begin{rule}[to'rt usul]
\begin{enumerate}
\item \textbf{Variantni qo'yish}: tenglama yoki shartga variantlarni qo'yib tekshiring.
\item \textbf{Chiqarib tashlash}: ishorasi, birligi (sm, sm$^2$, \%), juft-toqligi yoki aniqlanish sohasi mos kelmaydigan variantlarni o'chiring.
\item \textbf{Baholash}: javobni taxminan hisoblang; masalan, $32 < 50 < 64$, demak $5 < \log_2 50 < 6$.
\item \textbf{Xususiy qiymat}: ayniyat yoki soddalashtirishda $x$ o'rniga qulay son qo'yib, ifoda va variantlarni solishtiring (maxraj nolga aylanmasin!).
\end{enumerate}
\end{rule}
\begin{example}
$x^2 - 7x + 10 = 0$ tenglamaning ildizi qaysi: $-2$, $5$, $-5$, $7$?
\end{example}
\begin{solution}
$x < 0$ da $x^2$, $-7x$ va $10$ musbat — manfiy variantlar chiqadi. $x = 7$: $49 - 49 + 10 = 10 \ne 0$. $x = 5$: $25 - 35 + 10 = 0$ — to'g'ri.
\end{solution}
\begin{example}
$\frac{\sin^2 x}{1 - \cos x}$ ni soddalashtiring: $1 + \cos x$, $1 - \cos x$, $\sin x$, $\cos x$.
\end{example}
\begin{solution}
$x = \frac{\pi}{3}$ ni qo'yamiz: $\frac{3/4}{1/2} = \frac{3}{2}$. Variantlar: $\frac{3}{2}$, $\frac{1}{2}$, $\frac{\sqrt{3}}{2}$, $\frac{1}{2}$ — faqat $1 + \cos x$ mos. Haqiqatan, $\sin^2 x = (1 - \cos x)(1 + \cos x)$.
\end{solution}`,
      steps: [
        {
          say: r`Birinchi usul — variantni qo'yish. $x^2 - 7x + 10 = 0$, variantlar: minus ikki, besh, minus besh, yetti. Avval manfiylarni chiqaramiz — manfiy $x$ da hamma had musbat, yig'indi nol bo'lmaydi. Yettini qo'ysak o'n chiqadi, beshni qo'ysak — nol. Tayyor!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - 7x + 10 = 0$: $\ -2$, $5$, $-5$, $7$`, color: BLUE },
            { type: 'write', text: r`$x < 0$: barcha hadlar $> 0$ — chiqadi`, color: GRAY },
            { type: 'write', text: r`$x = 7$: $49 - 49 + 10 = 10 \ne 0$` },
            { type: 'write', text: r`$x = 5$: $25 - 35 + 10 = 0$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi usul — chiqarib tashlash. Ko'pincha variantlarning yarmi birligi, ishorasi yoki aniqlanish sohasi bilan mos kelmaydi. Masalan, perimetr so'ralganda kvadrat santimetrdagi javob — albatta xato. Shu usulni sinab ko'ring.`,
          board: [
            { type: 'write', text: 'Chiqarib tashlash: ishora, birlik, AS', color: BLUE },
            { type: 'write', text: 'Perimetr — sm, yuza — sm², hajm — sm³', color: RED },
          ],
          check: {
            question: 'Kvadratning yuzi $49$ sm². Uning perimetri nechaga teng?',
            choices: ['$28$ sm', '$49$ sm', '$7$ sm²', '$14$ sm'],
            answerIndex: 0,
            explanation: r`Tomon $\sqrt{49} = 7$ sm, perimetr $4 \cdot 7 = 28$ sm. «sm²» — perimetr uchun noto'g'ri birlik, $14$ — ikki tomon yig'indisi.`,
          },
        },
        {
          say: r`Uchinchi usul — baholash. $\log_2 50$ qaysi oraliqda? Ikkining darajalarini eslaymiz: o'ttiz ikki — beshinchi daraja, oltmish to'rt — oltinchi. Ellik ular orasida, demak javob besh bilan olti orasida. Bir soniyalik hisob!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\log_2 50 \in \ ?$`, color: BLUE },
            { type: 'write', text: r`$2^5 = 32 < 50 < 64 = 2^6$` },
            { type: 'write', text: r`$5 < \log_2 50 < 6$`, color: GREEN },
            { type: 'write', text: r`$\sqrt{50}$: $49 < 50 < 64 \Rightarrow 7 < \sqrt{50} < 8$` },
          ],
        },
        {
          say: r`To'rtinchi usul — xususiy qiymat. Ifodani soddalashtirish kerak bo'lsa, $x$ o'rniga qulay son qo'yamiz. Faqat variantlar bir-biridan farq qiladigan va maxraj nolga aylanmaydigan son tanlang: $x = 0$ yaramaydi, $x = \frac{\pi}{3}$ esa yaxshi. Bu usulni o'zingiz qo'llang.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{\sin^2 x}{1 - \cos x}$, $\ x = \frac{\pi}{3}$:`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{3/4}{1/2} = \frac{3}{2} = 1 + \cos\frac{\pi}{3}$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: r`$x = 0$ — maxraj nol, yaramaydi!`, color: RED },
          ],
          check: {
            question: r`$\frac{\sin 2x}{2\sin x}$ ifoda nimaga teng?`,
            choices: [r`$\cos x$`, r`$\sin x$`, '$1$', r`$2\cos x$`],
            answerIndex: 0,
            explanation: r`$x = \frac{\pi}{3}$: $\frac{\sqrt{3}/2}{\sqrt{3}} = \frac{1}{2} = \cos\frac{\pi}{3}$. Formula bilan: $\sin 2x = 2\sin x\cos x$.`,
          },
        },
      ],
    },
    /* 4. open — ochiq topshiriqlar */
    {
      materialLatex: r`Ochiq topshiriqda variant yo'q: tekshiruv — majburiy qadam.
\begin{rule}[yechimni yozish tartibi]
\begin{enumerate}
\item \textbf{AS}: maxraj $\ne 0$, juft darajali ildiz ostida $\ge 0$, logarifm argumenti $> 0$, asos $> 0$ va $\ne 1$.
\item Teng kuchli almashtirishlar bilan yechish.
\item Har bir ildizni AS ga va dastlabki tenglamaga qo'yib tekshirish.
\item \textbf{Aynan savolga} javob berish: ildizlar yig'indisi, eng kattasi, butun yechimlar soni va h.k.
\end{enumerate}
\end{rule}
Kvadratga ko'tarish, maxrajdan qutulish va logarifmlarni birlashtirish \emph{begona ildiz} paydo qilishi mumkin.
\begin{example}
$\sqrt{x + 3} = x - 3$.
\end{example}
\begin{solution}
Kvadratga ko'taramiz: $x + 3 = x^2 - 6x + 9$, $x^2 - 7x + 6 = 0$, $x = 1$ yoki $x = 6$. Tekshiruv: $x = 1$ da o'ng tomon $-2 < 0$ — begona ildiz; $x = 6$: $\sqrt{9} = 3$ — to'g'ri. Javob: $6$.
\end{solution}`,
      steps: [
        {
          say: r`Endi ochiq topshiriqlar. Bu yerda variant yo'q, shuning uchun yechimni to'rt qadam bilan yozamiz: aniqlanish sohasi, yechish, har bir ildizni tekshirish va savolga aynan javob berish. Ayniqsa oxirgi qadam — ko'p ball aynan shu yerda yo'qoladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) AS', color: BLUE },
            { type: 'write', text: '2) Teng kuchli almashtirishlar', color: BLUE },
            { type: 'write', text: '3) Har bir ildizni tekshirish', color: BLUE },
            { type: 'write', text: '4) Aynan savolga javob!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: $\sqrt{x + 3} = x - 3$. Kvadratga ko'taramiz va kvadrat tenglama olamiz: ildizlar bir va olti. Endi tekshiruv: birda o'ng tomon minus ikki, ildiz esa manfiy bo'lolmaydi — begona ildiz. Oltida uch teng uch. Javob — olti.`,
          board: [
            { type: 'write', text: r`$\sqrt{x + 3} = x - 3$`, color: BLUE },
            { type: 'write', text: r`$x + 3 = x^2 - 6x + 9 \Rightarrow x^2 - 7x + 6 = 0$` },
            { type: 'write', text: r`$x = 1$: $\ \sqrt{4} = 2 \ne -2$ — begona`, color: RED },
            { type: 'write', text: r`$x = 6$: $\ \sqrt{9} = 3$ ✓; javob: $6$`, color: GREEN },
          ],
        },
        {
          say: r`Endi savolga aynan javob berish. $(x + 1)\sqrt{x - 2} = 0$ — ildizlar yig'indisi so'ralgan. Ko'paytma nol: $x = -1$ yoki $x = 2$. Lekin AS: $x \ge 2$! Minus bir begona. Xo'sh, javobga nima yozasiz?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(x + 1)\sqrt{x - 2} = 0$, yig'indi = ?`, color: BLUE },
            { type: 'write', text: r`AS: $x \ge 2$`, color: RED },
            { type: 'write', text: r`$x = -1$ yoki $x = 2$` },
          ],
          check: {
            question: r`$(x + 1)\sqrt{x - 2} = 0$ tenglama ildizlarining yig'indisini toping.`,
            choices: ['$2$', '$1$', '$-1$', '$3$'],
            answerIndex: 0,
            explanation: r`AS: $x \ge 2$. $x = -1$ sohaga kirmaydi, yagona ildiz $x = 2$, yig'indi $2$. $1 = -1 + 2$ — begona ildiz qo'shilgan.`,
          },
        },
      ],
    },
    /* 5. simulation — mini-imtihon */
    {
      materialLatex: r`\begin{example}[yopiq]
$\frac{x - 2}{x + 3} = \frac{1}{2}$ tenglamaning ildizi: $7$, $-7$, $1$, $5$.
\end{example}
\begin{solution}
Variantni qo'yamiz: $x = 7$: $\frac{5}{10} = \frac{1}{2}$ — to'g'ri. Yechim $10$ soniya oladi.
\end{solution}
\begin{example}[yopiq]
Tomonlari $5$ va $12$ bo'lgan to'g'ri to'rtburchak diagonali: $13$, $17$, $60$, $7$.
\end{example}
\begin{solution}
$17 = 5 + 12$ — diagonal tomonlar yig'indisidan kichik (uchburchak tengsizligi), $60$ — yuza, $7$ — ayirma. Qoladi $13$: $\sqrt{25 + 144} = 13$.
\end{solution}
\begin{example}[ochiq]
$\log_x(2x + 3) = 2$.
\end{example}
\begin{solution}
AS: $x > 0$, $x \ne 1$, $2x + 3 > 0$. $x^2 = 2x + 3$, $x^2 - 2x - 3 = 0$, $x = 3$ yoki $x = -1$. $x = -1$ AS ga kirmaydi. Javob: $3$.
\end{solution}
\begin{example}[ochiq]
Mahsulot narxi $500$ so'm edi. Avval $20\%$ ga oshirildi, keyin $20\%$ ga tushirildi. Yangi narx qancha?
\end{example}
\begin{solution}
$500 \cdot 1{,}2 = 600$, $600 \cdot 0{,}8 = 480$ so'm. Baholash: $1{,}2 \cdot 0{,}8 = 0{,}96 < 1$, narx oldingisidan biroz kam bo'lishi kerak — mos.
\end{solution}`,
      steps: [
        {
          say: r`Endi mini-imtihon — to'rtta topshiriq. Birinchisi yopiq: $\frac{x - 2}{x + 3} = \frac{1}{2}$, variantlar: yetti, minus yetti, bir, besh. Yechib o'tirmaymiz — yettini qo'yamiz: beshning o'nga nisbati, yarim. O'n soniya!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\frac{x - 2}{x + 3} = \frac{1}{2}$: $\ 7$, $-7$, $1$, $5$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = 7$: $\frac{5}{10} = \frac{1}{2}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: tomonlari besh va o'n ikki bo'lgan to'g'ri to'rtburchak diagonali. Variantlar: o'n uch, o'n yetti, oltmish, yetti. Qarang, har bir noto'g'ri variant — tipik xato: o'n yetti — yig'indi, oltmish — yuza, yetti — ayirma. Qoladi o'n uch.`,
          board: [
            {
              type: 'write',
              text: r`2) Tomonlar $5$, $12$; diagonal: $13$, $17$, $60$, $7$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$17 = 5 + 12$, $\ 60 = 5 \cdot 12$, $\ 7 = 12 - 5$`,
              color: RED,
            },
            { type: 'write', text: r`$\sqrt{25 + 144} = 13$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi ochiq: $\log_x(2x + 3) = 2$. Asos ham noma'lum — shuning uchun AS da $x > 0$ va $x \ne 1$. Ta'rif bo'yicha $x^2 = 2x + 3$, ildizlar uch va minus bir. Minus bir asos bo'lolmaydi. Javob — uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\log_x(2x + 3) = 2$`, color: BLUE },
            { type: 'write', text: r`AS: $x > 0$, $x \ne 1$`, color: RED },
            { type: 'write', text: r`$x^2 - 2x - 3 = 0 \Rightarrow x = 3$ yoki $x = -1$` },
            { type: 'write', text: r`$x = -1$ — begona; javob: $3$`, color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — foiz. Narx besh yuz, avval yigirma foiz oshdi, keyin yigirma foiz tushdi. «Besh yuzga qaytdi» degan javob — tuzoq! Olti yuzning yigirma foizi yuz yigirma, demak to'rt yuz sakson. Qisqa yo'l: bir butun ikki marta nol butun sakkiz.`,
          board: [
            { type: 'write', text: r`4) $500$; $\ +20\%$, keyin $-20\%$`, color: BLUE },
            {
              type: 'write',
              text: r`$500 \cdot 1{,}2 = 600$; $\ 600 \cdot 0{,}8 = 480$`,
              color: GREEN,
            },
            { type: 'write', text: r`$1{,}2 \cdot 0{,}8 = 0{,}96$ — $4\%$ arzonladi`, color: RED },
          ],
          check: {
            question: r`Narx $30\%$ ga oshirilib, keyin $30\%$ ga tushirildi. Natijada narx qanday o'zgardi?`,
            choices: [r`$9\%$ ga kamaydi`, "o'zgarmadi", r`$9\%$ ga oshdi`, r`$3\%$ ga kamaydi`],
            answerIndex: 0,
            explanation: r`$1{,}3 \cdot 0{,}7 = 0{,}91$, ya'ni narx $9\%$ ga kamaydi.`,
          },
        },
      ],
    },
    /* 6. final-check — tekshiruv ro'yxati */
    {
      materialLatex: r`\begin{rule}[oxirgi $20$ daqiqa]
\begin{enumerate}
\item Shartni qayta o'qing: savol nimani so'rayapti — ildizmi, yig'indimi, eng kattasimi, nechtaligimi?
\item AS va birliklarni tekshiring (sm yoki sm$^2$, daqiqa yoki soat).
\item Javob mantiqiymi: baholash bilan solishtiring (ehtimollik $\le 1$, uzunlik $> 0$).
\item Javob varaqasiga to'g'ri ko'chirilganini tekshiring.
\item Bo'sh qolgan yopiq topshiriqlarda chiqarib tashlash bilan eng ehtimolli variantni belgilang.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Oxirgi yigirma daqiqa — tekshiruv vaqti. Har bir javobga to'rtta savol beramiz: savol nimani so'rayapti? AS va birliklar to'g'rimi? Javob mantiqiymi? Varaqaga to'g'ri ko'chirildimi? Bu ro'yxat ba'zan uch-to'rt ballni qutqaradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "1) Savol nimani so'rayapti?", color: BLUE },
            { type: 'write', text: '2) AS va birliklar', color: BLUE },
            { type: 'write', text: '3) Javob mantiqiymi? (baholash)', color: BLUE },
            { type: 'write', text: "4) Varaqaga to'g'ri ko'chirildimi?", color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi bir vaziyat. Qirq besh daqiqa o'tdi, siz o'n ikkita topshiriqni yechdingiz va yigirma oltinchi topshiriqda besh daqiqadan beri turibsiz. Rejaga ko'ra yetmish daqiqada o'ttiz besh topshiriq bo'lishi kerak. Nima qilasiz?`,
          board: [
            { type: 'write', text: '45 daqiqa: 26-topshiriqda 5 daqiqa turib qoldim', color: RED },
            { type: 'write', text: 'Reja: 70 daqiqada 1–35', color: GRAY },
          ],
          check: {
            question: "26-topshiriqda 5 daqiqadan beri turib qoldingiz. Eng to'g'ri qaror qaysi?",
            choices: [
              "Belgilab qo'yib, keyingi topshiriqqa o'tish",
              'Yechguncha shu topshiriqda qolish',
              'Javobsiz qoldirib, unga umuman qaytmaslik',
              'Ochiq topshiriqlardan boshlab, 1–35 ga qaytmaslik',
            ],
            answerIndex: 0,
            explanation:
              "2–3 daqiqa qoidasi: belgilab o'tamiz, ikkinchi o'tishda qaytamiz. Vaqt tugasa ham, chiqarib tashlash bilan bitta variant belgilaymiz.",
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Boshqa savolga javob berish. «Ildizlar yig'indisi» so'ralganda ildizni, «eng kichik ildiz» so'ralganda barcha ildizlarni yozish. Javobni yozishdan oldin savolni qayta o'qing.
\end{remark}
\begin{remark}[2-xato]
Begona ildizni javobga qo'shish: $\sqrt{x + 3} = x - 3$ da $1 + 6 = 7$ deb yozish. To'g'ri javob $6$, chunki $x = 1$ begona.
\end{remark}
\begin{remark}[3-xato]
Birinchi «tanish» ko'ringan variantni tekshirmay belgilash. Chalg'ituvchi variantlar ataylab tipik xatolarga moslab tuziladi: gipotenuza o'rniga katetlar yig'indisi, narx o'rniga chegirma summasi, ildiz o'rniga uning kvadrati.
\end{remark}`,
      steps: [
        {
          say: r`Endi ball yo'qotadigan xatolar. Birinchisi — boshqa savolga javob berish. Tenglamani to'g'ri yechib, ildizlar yig'indisi o'rniga bitta ildizni yozish — bu to'liq yechilgan, lekin ballsiz topshiriq. Javobni yozishdan oldin savolning oxirgi so'zini qayta o'qing.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Savol: ildizlar yig'indisi → javob: bitta ildiz", color: RED },
            { type: 'write', text: "Savolning oxirgi so'zini qayta o'qing!", color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — begona ildiz. $\sqrt{x + 3} = x - 3$ da ikkala ildizni qo'shib, yetti deb yozishadi. Lekin bir — begona, tekshiruvda o'ng tomon manfiy chiqdi. To'g'ri javob — olti. Tekshiruv qadami hech qachon ixtiyoriy emas.`,
          board: [
            { type: 'write', text: r`$x_1 + x_2 = 1 + 6 = 7$ — xato`, color: RED },
            { type: 'write', text: r`$x = 1$ begona $\Rightarrow$ javob: $6$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — tanish ko'ringan variantni darhol belgilash. Noto'g'ri variantlar ataylab tipik xatolarga moslab tuziladi. Shuning uchun tanlangan variantni shartga qo'yib tekshiring. Masalan, katetlari olti va sakkiz bo'lsa, gipotenuza qaysi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Chalg'ituvchi variant = tipik xato", color: RED },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [2, -4],
                [-4, 4],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'angle', vertex: [-4, -4], a: [2, -4], b: [-4, 4] },
            { type: 'write', text: r`$AC = 8$, $\ BC = 6$, $\ AB = \ ?$`, color: BLUE },
          ],
          check: {
            question:
              "To'g'ri burchakli uchburchakning katetlari $6$ va $8$. Gipotenuzasi nechaga teng?",
            choices: ['$10$', '$14$', '$48$', '$2$'],
            answerIndex: 0,
            explanation: r`$\sqrt{36 + 64} = 10$. $14$ — katetlar yig'indisi, $48$ — ko'paytmasi, $2$ — ayirmasi: hammasi tipik tuzoqlar.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Format: $150$ daqiqa, $35$ ta yopiq va $10$ ta ochiq topshiriq; reja $70 + 60 + 20$ daqiqa; uch o'tish va $2$--$3$ daqiqa qoidasi.
\item Yopiq topshiriqlar: variantni qo'yish, chiqarib tashlash, baholash, xususiy qiymat.
\item Ochiq topshiriqlar: AS $\to$ yechish $\to$ har bir ildizni tekshirish $\to$ aynan savolga javob.
\end{itemize}
\textbf{Keyingi qadam:} haftada bir marta to'liq $150$ daqiqalik sinov testini vaqt bilan yeching va har bir xatoni «bilimmi yoki strategiyami?» deb tahlil qiling.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Imtihon — 150 daqiqa, 35 ta yopiq va 10 ta ochiq topshiriq. Vaqt rejasi: yetmish, oltmish va yigirma daqiqa, uch o'tish. Yopiq topshiriqda to'rt usul, ochiq topshiriqda esa to'rt qadam — va eng muhimi, aynan savolga javob.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: "150 daqiqa: 70 + 60 + 20; uch o'tish" },
            { type: 'write', text: "Yopiq: qo'yish, chiqarish, baholash, xususiy qiymat" },
            { type: 'write', text: 'Ochiq: AS → yechish → tekshirish → savol' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keyingi qadam: haftada bir marta to'liq sinov testini soat bilan yeching. Har bir xatodan keyin o'zingizga savol bering: bu bilim xatosimi yoki strategiya xatosimi? Strategiya xatolarini tuzatish eng tez ball qo'shadi. Omad!`,
          board: [
            { type: 'write', text: 'Har hafta: 150 daqiqalik sinov testi', color: GREEN },
            { type: 'write', text: 'Xato tahlili: bilimmi yoki strategiyami?', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
