import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 5–6-sinf. Tushuncha darsi: har xil maxrajli kasrlarni qo'shish va ayirish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s3',
  conceptId: 'g6-frac-add',
  locale: 'uz',
  grade: 5,
  plan: {
    title: "Har xil maxrajli kasrlarni qo'shish va ayirish",
    objectives: [
      "Bir xil maxrajli kasrlarni qo'shish va ayirish qoidasini asoslab bera oladi",
      'Kasrlarni EKUK yordamida eng kichik umumiy maxrajga keltira oladi',
      "Har xil maxrajli kasrlarni qo'shib, ayirib, javobni qisqartira oladi",
      "Aralash sonlarni qo'shish va ayirishni (butundan qarz olish bilan) bajara oladi",
      'Kasrli matnli masalalarni yecha oladi va tipik xatolardan qochadi',
    ],
    prerequisites: [
      'Kasr, surat va maxraj',
      'Kasrning asosiy xossasi, qisqartirish',
      'EKUK (eng kichik umumiy karrali)',
      'Aralash sonlar',
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: bir xil maxrajli kasrlar',
        goal: "Bir xil maxrajli kasrlarni qo'shishni va kasrning asosiy xossasini yangilash",
        keyPoints: [
          "Maxraj bir xil bo'lsa, suratlar qo'shiladi, maxraj o'zgarmaydi",
          "Surat va maxrajni bir xil songa ko'paytirsak, kasr o'zgarmaydi",
        ],
        exampleIdeas: ['2/7 + 3/7 = 5/7', '1/2 = 2/4 = 3/6'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Yarim va uchdan birni qanday qo‘shamiz?',
        goal: "Har xil o'lchamdagi bo'laklarni to'g'ridan-to'g'ri qo'shib bo'lmasligini his qilish",
        keyPoints: ['1/2 l va 1/3 l suv — jami qancha?', '«2/5» javobi nega bema’ni'],
        exampleIdeas: ['1/2 + 1/3 = ?'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Bo‘laklarni bir xil qilamiz',
        goal: "Kasr tasmalari yordamida umumiy maxraj g'oyasini o'quvchining o'zi topishi",
        keyPoints: ['1/2 = 3/6, 1/3 = 2/6', '1/4 = 3/12, 1/6 = 2/12'],
        exampleIdeas: ['1/2 + 1/3 = 5/6', '1/4 + 1/6 = 5/12', '1/2 + 1/4 = 3/4'],
      },
      {
        id: 'rule',
        kind: 'define',
        title: 'Umumiy maxraj va qoida',
        goal: "Umumiy maxraj, qo'shimcha ko'paytuvchi va qoidani aniq ifodalash, asoslash",
        keyPoints: [
          'Umumiy maxraj — ikkala maxrajga bo‘linadigan son',
          'Eng qulayi — EKUK',
          "Qo'shimcha ko'paytuvchi = umumiy maxraj : eski maxraj",
          "Asos: kasrning asosiy xossasi qiymatni o'zgartirmaydi",
        ],
        exampleIdeas: ['EKUK(4; 6) = 12', '5/6 + 3/8 = 29/24'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Ish tartibi',
        goal: "Qo'shish va ayirishning 5 qadamli algoritmi",
        keyPoints: [
          'EKUK ni topish',
          "Qo'shimcha ko'paytuvchilarni yozish",
          "Suratlarni qo'shish yoki ayirish",
          'Qisqartirish, butun qismini ajratish',
        ],
        exampleIdeas: ['3/4 − 2/3 = 1/12'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: bir maxraj ikkinchisiga karrali → EKUK → aralash sonlar → qarz olish → masala',
        keyPoints: ['2/3 + 1/6', '7/10 − 4/15', '3 1/4 + 1 5/6', '5 1/3 − 2 3/4', 'Hovuz masalasi'],
        exampleIdeas: ['5/6', '13/30', '5 1/12', '2 7/12', '4/15'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          "Suratni suratga, maxrajni maxrajga qo'shish",
          "Maxrajni o'zgartirib, suratni o'zgartirmaslik",
          'Aralash sonlarda kichik kasrdan kattasini ayirish o‘rniga teskarisini qilish',
        ],
        exampleIdeas: ['1/2 + 1/3 ≠ 2/5', '1/4 + 1/6 ≠ 2/12'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy qoidani jamlash va keyingi mavzularga bog‘lash',
        keyPoints: [
          "Har xil maxrajli kasrlarni qo'shish uchun avval ularni umumiy maxrajga (EKUK ga) keltiramiz.",
          "Keyin suratlarni qo'shamiz yoki ayiramiz, maxraj o'zgarmaydi; javobni qisqartiramiz.",
          "Aralash sonlarda butun qismlar va kasr qismlar alohida hisoblanadi; kerak bo'lsa, butundan bitta qarz olamiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{rule}
Bir xil maxrajli kasrlarni qo'shishda (ayirishda) suratlar qo'shiladi (ayriladi), maxraj esa o'zgarmaydi:
\[ \frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}, \qquad \frac{a}{n} - \frac{b}{n} = \frac{a - b}{n}. \]
\end{rule}
Masalan, $\frac{2}{7} + \frac{3}{7} = \frac{5}{7}$: yettidan ikki bo'lak va yana yettidan uch bo'lak — jami yettidan besh bo'lak.
\begin{property}[kasrning asosiy xossasi]
Kasrning surati va maxrajini bir xil natural songa ko'paytirsak yoki bo'lsak, kasrning qiymati o'zgarmaydi:
\[ \frac{1}{2} = \frac{2}{4} = \frac{3}{6} = \frac{4}{8}. \]
\end{property}`,
      steps: [
        {
          say: r`Salom! Bugun bitta muhim ishni puxta o'rganamiz: maxrajlari har xil bo'lgan kasrlarni qo'shish va ayirish. Avval eski bilimni eslaylik: maxrajlar bir xil bo'lsa, nima qilardik?`,
          board: [
            { type: 'write', text: 'Bir xil maxrajli kasrlar', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{2}{7} + \frac{3}{7} = \frac{2 + 3}{7} = \frac{5}{7}`,
            },
            { type: 'write', text: "Suratlar qo'shiladi, maxraj o'zgarmaydi" },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`To'g'ri, bo'laklar bir xil o'lchamda — shuning uchun ularni oddiygina sanaymiz. Yana bir eski do'stimiz — kasrning asosiy xossasi: surat va maxrajni bir xil songa ko'paytirsak, kasr o'zgarmaydi. Yarim, to'rtdan ikki, oltidan uch — hammasi bir xil miqdor.`,
          board: [
            { type: 'write', text: 'Kasrning asosiy xossasi', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{1}{2} = \frac{1\cdot 2}{2\cdot 2} = \frac{2}{4} = \frac{3}{6}`,
            },
            { type: 'line', from: [-6, -4], to: [6, -4] },
            {
              type: 'polygon',
              points: [
                [-6, -6],
                [6, -6],
                [6, -4],
                [-6, -4],
              ],
            },
            { type: 'line', from: [0, -6], to: [0, -4] },
            { type: 'line', from: [-6, -6], to: [0, -6], color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Sakkizdan uch qo'shuv sakkizdan to'rt nechaga teng? Javobni tanlang.`,
          board: [{ type: 'write', text: r`$\frac{3}{8} + \frac{4}{8} = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{3}{8} + \frac{4}{8}$ nimaga teng?`,
            choices: [r`$\frac{7}{16}$`, r`$\frac{7}{8}$`, r`$\frac{12}{8}$`, r`$\frac{1}{8}$`],
            answerIndex: 1,
            explanation: r`Maxraj bir xil: suratlarni qo'shamiz, $3 + 4 = 7$, maxraj $8$ qoladi — $\frac{7}{8}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Ali ertalab $\frac{1}{2}$ litr, tushda yana $\frac{1}{3}$ litr suv ichdi. U jami qancha suv ichdi?
\end{example}
Bu yerda bo'laklar har xil: yarim litr va uchdan bir litr. Ularni to'g'ridan-to'g'ri «sanab» bo'lmaydi. Ba'zan shunday yozishadi: $\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$. Lekin $\frac{2}{5}$ litr hatto $\frac{1}{2}$ litrdan ham kam! Ikki miqdorning yig'indisi ulardan biridan kichik bo'la olmaydi — demak, bu javob noto'g'ri. Bizga boshqa yo'l kerak.`,
      steps: [
        {
          say: r`Endi hayotiy savol. Ali ertalab yarim litr suv ichdi, tushda yana uchdan bir litr. Jami qancha ichdi? Ko'pchilik shoshib «surat qo'shuv surat, maxraj qo'shuv maxraj» qiladi va beshdan ikki deb aytadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Suv masalasi', color: BLUE },
            { type: 'write', text: r`Ertalab $\frac{1}{2}$ l, tushda $\frac{1}{3}$ l. Jami?` },
            { type: 'write', text: r`$\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ ?`, color: RED },
          ],
        },
        {
          say: r`Lekin o'ylab ko'ring: beshdan ikki yarimdan ham kichik! Ali yarim litrdan ko'proq ichgani aniq, demak bu javob bema'ni. Muammo shundaki, yarim va uchdan bir — har xil o'lchamdagi bo'laklar. Ularni qanday qo'shishni bugun o'rganamiz.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{2}{5} < \frac{1}{2}$ — bo'lishi mumkin emas!`,
              color: RED,
            },
            { type: 'underline', color: RED },
            { type: 'write', text: "Bo'laklar har xil o'lchamda → nima qilamiz?" },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Uzunligi bir xil uchta tasma olamiz. Birinchisini $2$ ga, ikkinchisini $3$ ga, uchinchisini $6$ ga teng bo'lamiz. Ko'rinib turibdiki, yarim tasmaga oltidan uch bo'lak, uchdan bir tasmaga oltidan ikki bo'lak sig'adi:
\[ \frac{1}{2} = \frac{3}{6}, \qquad \frac{1}{3} = \frac{2}{6}. \]
Endi bo'laklar bir xil, ularni qo'shish oson:
\[ \frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}. \]
Xuddi shunday $\frac{1}{4} = \frac{3}{12}$, $\frac{1}{6} = \frac{2}{12}$, shuning uchun $\frac{1}{4} + \frac{1}{6} = \frac{5}{12}$.

\textbf{G'oya:} kasrlarni shunday bir xil maxrajga keltiramizki, ikkala maxraj ham unga bo'linsin.`,
      steps: [
        {
          say: r`Keling, yechimni o'zimiz topamiz. Bir xil uzunlikdagi uchta tasma chizaman. Birinchisini ikkiga, ikkinchisini uchga, uchinchisini oltiga bo'laman. Qarang: yarim tasma oltidan uch bo'lakka, uchdan bir tasma esa oltidan ikki bo'lakka teng.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, 4],
                [6, 4],
                [6, 6],
                [-6, 6],
              ],
            },
            { type: 'line', from: [0, 4], to: [0, 6] },
            { type: 'line', from: [-6, 4], to: [0, 4], color: RED },
            {
              type: 'polygon',
              points: [
                [-6, 0],
                [6, 0],
                [6, 2],
                [-6, 2],
              ],
            },
            { type: 'line', from: [-2, 0], to: [-2, 2] },
            { type: 'line', from: [2, 0], to: [2, 2] },
            { type: 'line', from: [-6, 0], to: [-2, 0], color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [6, -2],
                [-6, -2],
              ],
            },
            { type: 'line', from: [-4, -4], to: [-4, -2] },
            { type: 'line', from: [-2, -4], to: [-2, -2] },
            { type: 'line', from: [0, -4], to: [0, -2] },
            { type: 'line', from: [2, -4], to: [2, -2] },
            { type: 'line', from: [4, -4], to: [4, -2] },
            {
              type: 'write',
              text: r`$\frac{1}{2} = \frac{3}{6}$, $\frac{1}{3} = \frac{2}{6}$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Endi bo'laklar bir xil — oltidan bir. Oltidan uch qo'shuv oltidan ikki — oltidan besh. Demak, Ali oltidan besh litr suv ichgan. Bu yarimdan ko'p, birdan kam — mantiqqa mos! Yana bir misol: to'rtdan bir va oltidan bir. Ikkalasini o'n ikkidan bir bo'laklarga bo'lsak bo'ladi.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}`,
            },
            { type: 'underline', color: GREEN },
            {
              type: 'formula',
              latex: r`\frac{1}{4} + \frac{1}{6} = \frac{3}{12} + \frac{2}{12} = \frac{5}{12}`,
            },
          ],
        },
        {
          say: r`Endi o'zingiz sinab ko'ring. Ikkidan bir qo'shuv to'rtdan bir. Yarimni to'rtdan bir bo'laklarda qanday yozamiz? Sizningcha, javob qanday?`,
          board: [{ type: 'write', text: r`$\frac{1}{2} + \frac{1}{4} = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{1}{2} + \frac{1}{4}$ nimaga teng?`,
            choices: [r`$\frac{2}{6}$`, r`$\frac{1}{3}$`, r`$\frac{3}{4}$`, r`$\frac{2}{4}$`],
            answerIndex: 2,
            explanation: r`$\frac{1}{2} = \frac{2}{4}$, shuning uchun $\frac{2}{4} + \frac{1}{4} = \frac{3}{4}$.`,
          },
        },
      ],
    },
    /* 4. rule */
    {
      materialLatex: r`\begin{definition}
Berilgan kasrlarning har bir maxrajiga bo'linadigan son ularning \textbf{umumiy maxraji} deyiladi. Eng kichik umumiy maxraj — maxrajlarning \textbf{EKUK}i.
\end{definition}
Har bir kasr uchun \textbf{qo'shimcha ko'paytuvchi} topiladi: umumiy maxraj eski maxrajga bo'linadi. Kasrning surati ham, maxraji ham shu songa ko'paytiriladi.
\begin{rule}
Har xil maxrajli kasrlarni qo'shish (ayirish) uchun ularni umumiy maxrajga keltirib, so'ng bir xil maxrajli kasrlar kabi qo'shish (ayirish) kerak.
\end{rule}
\textbf{Nega bu to'g'ri?} Kasrning asosiy xossasi bo'yicha surat va maxrajni bir xil songa ko'paytirish kasrning qiymatini o'zgartirmaydi. Demak biz qo'shiluvchilarni o'zgartirmadik, faqat ularni bir xil bo'laklarda yozdik.
\begin{example}
$\frac{5}{6} + \frac{3}{8}$. $\text{EKUK}(6; 8) = 24$, qo'shimcha ko'paytuvchilar $24 : 6 = 4$ va $24 : 8 = 3$:
\[ \frac{5}{6} + \frac{3}{8} = \frac{20}{24} + \frac{9}{24} = \frac{29}{24} = 1\frac{5}{24}. \]
\end{example}`,
      steps: [
        {
          say: r`Endi topganimizni aniq qoida qilib yozamiz. Ikkala maxrajga ham bo'linadigan son umumiy maxraj deyiladi. Eng qulayi — eng kichigi, ya'ni maxrajlarning EKUKi. Masalan, 4 va 6 uchun umumiy maxrajlar 12, 24, 36... — eng kichigi 12.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Umumiy maxraj = EKUK', color: BLUE },
            { type: 'write', text: '4 ning karralilari: 4, 8, 12, 16, 20, 24' },
            { type: 'write', text: '6 ning karralilari: 6, 12, 18, 24' },
            { type: 'write', text: r`$\text{EKUK}(4; 6) = 12$`, color: GREEN },
          ],
        },
        {
          say: r`Har bir kasr uchun qo'shimcha ko'paytuvchi topamiz: umumiy maxrajni eski maxrajga bo'lamiz. Uni odatda kasrning tepasiga, chap tomonga kichkina qilib yozib qo'yamiz. Keyin surat va maxrajni shu songa ko'paytiramiz.`,
          board: [
            { type: 'write', text: "Qo'shimcha ko'paytuvchi = umumiy maxraj : maxraj", color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$12 : 4 = 3$, $\ 12 : 6 = 2$` },
          ],
        },
        {
          say: r`Nega bunday qilish mumkin? Chunki kasrning asosiy xossasi: surat va maxrajni bir xil songa ko'paytirsak, kasr o'zgarmaydi. Biz sonlarni o'zgartirmadik — faqat ularni bir xil bo'laklarda yozdik. Mana qoida, uni ramkaga olamiz.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{a}{b} + \frac{c}{d} = \frac{a\cdot m}{K} + \frac{c\cdot n}{K}`,
            },
            { type: 'write', text: r`$K$ — umumiy maxraj, $m = K : b$, $n = K : d$` },
            { type: 'write', text: 'Avval umumiy maxraj, keyin suratlar!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bir misolda ko'ramiz: oltidan besh qo'shuv sakkizdan uch. 6 va 8 ning EKUKi — 24. Qo'shimcha ko'paytuvchilar 4 va 3. Yigirma to'rtdan yigirma qo'shuv yigirma to'rtdan to'qqiz — yigirma to'rtdan yigirma to'qqiz, ya'ni bir butun yigirma to'rtdan besh.`,
          board: [
            {
              type: 'write',
              text: r`$\text{EKUK}(6; 8) = 24$; $\ 24:6 = 4$, $\ 24:8 = 3$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\frac{5}{6} + \frac{3}{8} = \frac{20}{24} + \frac{9}{24} = \frac{29}{24} = 1\frac{5}{24}`,
            },
          ],
          check: {
            question: r`$\frac{3}{10}$ va $\frac{4}{15}$ kasrlar uchun eng kichik umumiy maxraj nechaga teng?`,
            choices: ['$150$', '$30$', '$25$', '$60$'],
            answerIndex: 1,
            explanation: r`$30$ soni $10$ ga ham, $15$ ga ham bo'linadi va bunday sonlarning eng kichigi: $\text{EKUK}(10; 15) = 30$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[ish tartibi]
\begin{enumerate}
\item Maxrajlarning EKUKini toping — bu umumiy maxraj.
\item Har bir kasr uchun qo'shimcha ko'paytuvchini toping.
\item Surat va maxrajni qo'shimcha ko'paytuvchiga ko'paytiring.
\item Suratlarni qo'shing yoki ayiring, maxrajni o'zgartirmang.
\item Javobni qisqartiring; noto'g'ri kasr bo'lsa, butun qismini ajrating.
\end{enumerate}
\end{rule}
\begin{example}
$\frac{3}{4} - \frac{2}{3} = \frac{9}{12} - \frac{8}{12} = \frac{1}{12}$.
\end{example}
\begin{remark}
Agar bir maxraj ikkinchisiga bo'linsa (masalan, $6$ soni $3$ ga), umumiy maxraj — kattasi. Agar maxrajlarning umumiy bo'luvchisi bo'lmasa (masalan, $4$ va $3$), umumiy maxraj — ularning ko'paytmasi.
\end{remark}`,
      steps: [
        {
          say: r`Endi ishni beshta qadamga ajratamiz — har bir misolda shu tartibda ishlaysiz. Birinchi — EKUK, ikkinchi — qo'shimcha ko'paytuvchilar, uchinchi — kasrlarni qayta yozish, to'rtinchi — suratlar bilan amal, beshinchi — qisqartirish.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ish tartibi', color: BLUE },
            { type: 'write', text: '1) EKUK — umumiy maxraj' },
            { type: 'write', text: "2) Qo'shimcha ko'paytuvchilar" },
            { type: 'write', text: '3) Kasrlarni qayta yozish' },
            { type: 'write', text: "4) Suratlarni qo'shish yoki ayirish" },
            { type: 'write', text: '5) Qisqartirish, butun qismni ajratish' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ayirish ham xuddi shunday. To'rtdan uch ayiruv uchdan ikki. 4 va 3 ning umumiy bo'luvchisi yo'q, shuning uchun EKUK — ularning ko'paytmasi, 12. To'qqiz o'n ikkidan ayiruv sakkiz o'n ikkidan — o'n ikkidan bir.`,
          board: [
            { type: 'write', text: r`$\text{EKUK}(4; 3) = 12$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{3}{4} - \frac{2}{3} = \frac{9}{12} - \frac{8}{12} = \frac{1}{12}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkita foydali kuzatish. Agar bir maxraj ikkinchisiga bo'linsa, umumiy maxraj — kattasi; masalan, 3 va 6 uchun 6. Agar maxrajlarning 1 dan boshqa umumiy bo'luvchisi bo'lmasa, umumiy maxraj — ularning ko'paytmasi; masalan, 3 va 4 uchun 12. Endi siz: oltidan besh ayiruv to'rtdan bir nechaga teng?`,
          board: [
            { type: 'write', text: r`$\frac{1}{3} + \frac{1}{6}$: umumiy maxraj $6$` },
            { type: 'write', text: r`$\frac{5}{6} - \frac{1}{4} = \ ?$`, color: RED },
          ],
          check: {
            question: r`$\frac{5}{6} - \frac{1}{4}$ nimaga teng?`,
            choices: [r`$\frac{4}{2}$`, r`$\frac{7}{12}$`, r`$\frac{1}{3}$`, r`$\frac{13}{12}$`],
            answerIndex: 1,
            explanation: r`$\text{EKUK}(6; 4) = 12$: $\frac{10}{12} - \frac{3}{12} = \frac{7}{12}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\frac{2}{3} + \frac{1}{6}$.
\end{example}
\begin{solution}
$6$ soni $3$ ga bo'linadi, umumiy maxraj $6$: $\frac{4}{6} + \frac{1}{6} = \frac{5}{6}$.
\end{solution}
\begin{example}
$\frac{7}{10} - \frac{4}{15}$.
\end{example}
\begin{solution}
$\text{EKUK}(10; 15) = 30$: $\frac{21}{30} - \frac{8}{30} = \frac{13}{30}$.
\end{solution}
\begin{example}
$3\frac{1}{4} + 1\frac{5}{6}$.
\end{example}
\begin{solution}
Butun qismlar: $3 + 1 = 4$. Kasr qismlar: $\frac{3}{12} + \frac{10}{12} = \frac{13}{12} = 1\frac{1}{12}$. Javob: $4 + 1\frac{1}{12} = 5\frac{1}{12}$.
\end{solution}
\begin{example}
$5\frac{1}{3} - 2\frac{3}{4}$.
\end{example}
\begin{solution}
$5\frac{4}{12} - 2\frac{9}{12}$. $\frac{4}{12} < \frac{9}{12}$, shuning uchun butundan bitta qarz olamiz: $5\frac{4}{12} = 4\frac{16}{12}$. Endi $4\frac{16}{12} - 2\frac{9}{12} = 2\frac{7}{12}$.
\end{solution}
\begin{example}[imtihon darajasi]
Hovuzning birinchi kuni $\frac{2}{5}$ qismi, ikkinchi kuni $\frac{1}{3}$ qismi suvga to'ldirildi. Hovuzning qancha qismi bo'sh qoldi?
\end{example}
\begin{solution}
Ikki kunda: $\frac{2}{5} + \frac{1}{3} = \frac{6}{15} + \frac{5}{15} = \frac{11}{15}$. Butun hovuz — $1 = \frac{15}{15}$. Bo'sh qism: $\frac{15}{15} - \frac{11}{15} = \frac{4}{15}$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi oson: uchdan ikki qo'shuv oltidan bir. 6 soni 3 ga bo'linadi, demak umumiy maxraj 6. Uchdan ikkini oltidan to'rt qilib yozamiz va qo'shamiz — oltidan besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Bir maxraj ikkinchisiga karrali', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{2}{3} + \frac{1}{6} = \frac{4}{6} + \frac{1}{6} = \frac{5}{6}`,
            },
          ],
        },
        {
          say: r`Ikkinchisi: o'ndan yetti ayiruv o'n beshdan to'rt. Bu yerda ko'paytma 150 juda katta, EKUK esa 30. Qo'shimcha ko'paytuvchilar 3 va 2. Siz hisoblang!`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{7}{10} - \frac{4}{15}$, $\ \text{EKUK} = 30$`,
              color: BLUE,
            },
            { type: 'write', text: r`$30 : 10 = 3$, $\ 30 : 15 = 2$` },
          ],
          check: {
            question: r`$\frac{7}{10} - \frac{4}{15}$ nimaga teng?`,
            choices: [r`$\frac{3}{5}$`, r`$\frac{13}{30}$`, r`$\frac{3}{30}$`, r`$\frac{11}{30}$`],
            answerIndex: 1,
            explanation: r`$\frac{21}{30} - \frac{8}{30} = \frac{13}{30}$; $13$ tub son, kasr qisqarmaydi.`,
          },
        },
        {
          say: r`Uchinchisi — aralash sonlar. Uch butun to'rtdan bir qo'shuv bir butun oltidan besh. Butunlarni alohida qo'shamiz: to'rt. Kasrlarni alohida: o'n ikkidan uch qo'shuv o'n ikkidan o'n — o'n ikkidan o'n uch, bu bir butun o'n ikkidan bir. Hammasi birga — besh butun o'n ikkidan bir.`,
          board: [
            { type: 'write', text: r`3) $3\frac{1}{4} + 1\frac{5}{6}$`, color: BLUE },
            { type: 'write', text: r`Butunlar: $3 + 1 = 4$` },
            {
              type: 'write',
              text: r`Kasrlar: $\frac{3}{12} + \frac{10}{12} = \frac{13}{12} = 1\frac{1}{12}$`,
            },
            { type: 'write', text: r`$4 + 1\frac{1}{12} = 5\frac{1}{12}$`, color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi qiyinroq: besh butun uchdan bir ayiruv ikki butun to'rtdan uch. Umumiy maxrajga keltirsak, o'n ikkidan to'rtdan o'n ikkidan to'qqizni ayirib bo'lmaydi. Nima qilamiz? Butundan bitta qarz olamiz: besh butun o'n ikkidan to'rt — bu to'rt butun o'n ikkidan o'n olti.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $5\frac{1}{3} - 2\frac{3}{4} = 5\frac{4}{12} - 2\frac{9}{12}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{4}{12} < \frac{9}{12}$ — butundan qarz olamiz`,
              color: RED,
            },
            { type: 'write', text: r`$5\frac{4}{12} = 4 + 1 + \frac{4}{12} = 4\frac{16}{12}$` },
            {
              type: 'write',
              text: r`$4\frac{16}{12} - 2\frac{9}{12} = 2\frac{7}{12}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Tekshiramiz: ikki butun o'n ikkidan yetti qo'shuv ikki butun to'rtdan uch, ya'ni o'n ikkidan to'qqiz — to'rt butun o'n ikkidan o'n olti, ya'ni besh butun o'n ikkidan to'rt. Bu besh butun uchdan bir — to'g'ri! Endi imtihon darajasidagi masala: hovuz ikki kunda to'ldirilmoqda.`,
          board: [
            {
              type: 'write',
              text: r`Tekshiruv: $2\frac{7}{12} + 2\frac{9}{12} = 4\frac{16}{12} = 5\frac{1}{3}$ ✓`,
            },
            {
              type: 'write',
              text: r`5) 1-kun $\frac{2}{5}$, 2-kun $\frac{1}{3}$. Bo'sh qism?`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\frac{2}{5} + \frac{1}{3} = \frac{6}{15} + \frac{5}{15} = \frac{11}{15}`,
            },
          ],
        },
        {
          say: r`Ikki kunda hovuzning o'n beshdan o'n bir qismi to'ldi. Butun hovuz — bir, ya'ni o'n beshdan o'n besh. Qancha qismi bo'sh qoldi? Diqqat qiling: savol yig'indini emas, qolgan qismni so'rayapti.`,
          board: [
            { type: 'write', text: r`Butun hovuz: $1 = \frac{15}{15}$` },
            { type: 'write', text: r`Bo'sh qism: $1 - \frac{11}{15} = \ ?$`, color: RED },
          ],
          check: {
            question: r`Hovuzning qancha qismi bo'sh qoldi?`,
            choices: [r`$\frac{11}{15}$`, r`$\frac{1}{2}$`, r`$\frac{4}{15}$`, r`$\frac{3}{8}$`],
            answerIndex: 2,
            explanation: r`$\frac{15}{15} - \frac{11}{15} = \frac{4}{15}$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Suratni suratga, maxrajni maxrajga qo'shish: $\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ \emph{noto'g'ri}. Tekshirish usuli: yig'indi har bir qo'shiluvchidan katta bo'lishi kerak, $\frac{2}{5}$ esa $\frac{1}{2}$ dan kichik. To'g'risi: $\frac{5}{6}$.
\end{remark}
\begin{remark}[2-xato]
Maxrajni o'zgartirib, suratni o'zgartirmaslik: $\frac{1}{4} + \frac{1}{6} = \frac{1}{12} + \frac{1}{12}$ \emph{noto'g'ri}. Surat ham qo'shimcha ko'paytuvchiga ko'paytiriladi: $\frac{3}{12} + \frac{2}{12} = \frac{5}{12}$.
\end{remark}
\begin{remark}[3-xato]
Aralash sonlarni ayirishda kattadan kichikni «teskari» ayirish: $5\frac{1}{3} - 2\frac{3}{4} = 3\frac{5}{12}$ \emph{noto'g'ri} (bunda $\frac{3}{4} - \frac{1}{3}$ hisoblangan). Butundan qarz olish kerak: javob $2\frac{7}{12}$.
\end{remark}`,
      steps: [
        {
          say: r`Endi eng ko'p uchraydigan xatolar. Birinchisi — darsimiz boshidagi xato: suratlarni ham, maxrajlarni ham qo'shib yuborish. Uni oson tutish mumkin: yig'indi har bir qo'shiluvchidan katta bo'lishi shart. Beshdan ikki esa yarimdan kichik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchi xato: maxrajni o'n ikkiga almashtirib, suratni o'zgartirmaslik. To'rtdan bir — bu o'n ikkidan uch, o'n ikkidan bir emas! Surat ham qo'shimcha ko'paytuvchiga ko'paytiriladi. Uchinchi xato aralash sonlarda: kichik kasrdan katta kasrni ayirib bo'lmasa, ularning o'rnini almashtirib bo'lmaydi — butundan qarz olamiz.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{4} + \frac{1}{6} = \frac{1}{12} + \frac{1}{12}$ ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{1}{4} + \frac{1}{6} = \frac{3}{12} + \frac{2}{12} = \frac{5}{12}$ ✓`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$5\frac{1}{3} - 2\frac{3}{4} = 3\frac{5}{12}$ ✗ → $2\frac{7}{12}$ ✓`,
              color: RED,
            },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Bola shunday yozdi: to'rtdan uch qo'shuv beshdan ikki teng to'qqizdan besh. Nima deb o'ylaysiz, to'g'ri javob qaysi?`,
          board: [
            { type: 'write', text: r`$\frac{3}{4} + \frac{2}{5} = \frac{5}{9}$ ?`, color: RED },
          ],
          check: {
            question: r`$\frac{3}{4} + \frac{2}{5}$ ning to'g'ri qiymati qaysi?`,
            choices: [r`$\frac{5}{9}$`, r`$\frac{5}{20}$`, r`$1\frac{3}{20}$`, r`$\frac{6}{20}$`],
            answerIndex: 2,
            explanation: r`$\text{EKUK}(4; 5) = 20$: $\frac{15}{20} + \frac{8}{20} = \frac{23}{20} = 1\frac{3}{20}$. $\frac{5}{9}$ esa $\frac{3}{4}$ dan kichik — bo'lishi mumkin emas.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Bir xil maxrajda: suratlar qo'shiladi (ayriladi), maxraj o'zgarmaydi.
\item Har xil maxrajda: avval umumiy maxrajga (maxrajlarning EKUKiga) keltiriladi.
\item Qo'shimcha ko'paytuvchi $=$ umumiy maxraj $:$ eski maxraj; surat ham, maxraj ham unga ko'paytiriladi.
\item Aralash sonlarda butun va kasr qismlar alohida; kerak bo'lsa, butundan bitta qarz olinadi.
\item Javobni doim qisqartiring va mantiqan tekshiring.
\end{itemize}
\textbf{Keyingi mavzular:} kasrlarni ko'paytirish va bo'lish, o'nli kasrlar, foizlar, keyinchalik esa algebraik kasrlar — ularning hammasida umumiy maxraj g'oyasi qayta ishlatiladi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Har xil o'lchamdagi bo'laklarni to'g'ridan-to'g'ri qo'shib bo'lmaydi — avval ularni bir xil bo'laklarga keltiramiz. Buning uchun EKUK topamiz, qo'shimcha ko'paytuvchilarni yozamiz, keyin suratlar bilan ishlaymiz. Aralash sonlarda kerak bo'lsa butundan qarz olamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: '1) Umumiy maxraj — EKUK' },
            { type: 'write', text: "2) Qo'shimcha ko'paytuvchilar" },
            { type: 'write', text: '3) Suratlar bilan amal, maxraj o‘zgarmaydi' },
            { type: 'write', text: '4) Qisqartirish va tekshirish' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu qoida keyin juda ko'p joyda kerak bo'ladi: foizlarda, o'nli kasrlarda, 8-sinfdagi algebraik kasrlarda ham. Endi mashqlarni bajaring — har birida beshta qadamni ketma-ket yozing. Omad!`,
          board: [
            { type: 'write', text: "Keyin: kasrlarni ko'paytirish, foizlar" },
            { type: 'formula', latex: r`\frac{1}{x} + \frac{1}{x+1} = \frac{2x + 1}{x(x+1)}` },
            { type: 'write', text: '8-sinfda — xuddi shu g‘oya!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
