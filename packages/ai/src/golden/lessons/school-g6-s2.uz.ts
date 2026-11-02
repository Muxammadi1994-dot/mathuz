import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 6-sinf. Nisbat, proporsiya, to'g'ri va teskari proporsionallik, masshtab — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s2',
  locale: 'uz',
  grade: 6,
  plan: {
    title: 'Nisbat va proporsiya',
    objectives: [
      "Ikki son nisbatini yoza oladi va qisqartira oladi, sonni berilgan nisbatda bo'la oladi",
      "Proporsiyaning asosiy xossasi (ad = bc) yordamida noma'lum hadni topa oladi",
      "To'g'ri va teskari proporsional bog'lanishlarni ajrata oladi va ularga doir masalalarni yecha oladi",
      'Masshtab yordamida xaritadagi va haqiqiy masofani topa oladi',
    ],
    prerequisites: [
      'Kasrni qisqartirish',
      "Kasrlarni ko'paytirish va bo'lish",
      'Uzunlik birliklari: sm, m, km',
      "O'nli kasrlar",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: bo'lish va kasr",
        goal: "Bo'lishni kasr ko'rinishida yozish va kasrni qisqartirishni yangilash",
        keyPoints: ['a : b = a/b', 'Kasrni qisqartirish: 12/18 = 2/3'],
        exampleIdeas: ['6 : 4 = 6/4 = 3/2', '12/18 = 2/3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "Retsept va xarita — miqdorlarni mutanosib o'zgartirish zarurati",
        keyPoints: [
          '3 kishilik palovga 600 g guruch — 5 kishiga qancha?',
          'Xaritada 3,2 sm — haqiqatda necha km?',
        ],
        exampleIdeas: ['600 : 3 · 5 = 1000 g', '1 : 250 000'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Sharbatning ta'mi",
        goal: "Ikki miqdorni bir xil marta oshirsak, nisbat o'zgarmasligini o'quvchi o'zi payqashi",
        keyPoints: [
          '2 stakan suv : 1 stakan sharbat',
          "4 : 2, 6 : 3 — ta'm o'zgarmaydi",
          'Nisbatni kasrdek qisqartirish mumkin',
        ],
        exampleIdeas: ['2 : 1 = 4 : 2 = 6 : 3', '8 stakan suv → 4 stakan sharbat'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Nisbat va proporsiya',
        goal: "Nisbat, proporsiya, uning asosiy xossasi va sonni nisbatda bo'lish qoidasi",
        keyPoints: [
          'a : b = a/b — a son b sondan necha marta katta (yoki qanday qismi)',
          'Proporsiya: a : b = c : d',
          'Asosiy xossa: ad = bc',
          "Sonni a : b nisbatda bo'lish: bir ulush = son : (a + b)",
        ],
        exampleIdeas: ['2 : 3 = 6 : 9, 2·9 = 3·6', '3 : x = 9 : 12 → x = 4'],
      },
      {
        id: 'proportionality',
        kind: 'theorem',
        title: "To'g'ri va teskari proporsionallik",
        goal: "Ikki turdagi bog'lanishni ajratish va har biri uchun yechish usuli",
        keyPoints: [
          "To'g'ri: biri necha marta ortsa, ikkinchisi ham shuncha marta ortadi, y/x o'zgarmas",
          "Teskari: biri necha marta ortsa, ikkinchisi shuncha marta kamayadi, x·y o'zgarmas",
          "«Ko'proq — ko'proq» → to'g'ri, «ko'proq — kamroq» → teskari",
        ],
        exampleIdeas: [
          "3 kg olma 24 000 so'm → 5 kg 40 000 so'm",
          '6 ishchi 10 kun → 4 ishchi 15 kun',
        ],
      },
      {
        id: 'scale',
        kind: 'method',
        title: 'Masshtab',
        goal: 'Masshtab tushunchasi, haqiqiy va xaritadagi masofani topish, birliklarni o‘tkazish',
        keyPoints: [
          '1 : n — xaritada 1 sm haqiqatda n sm',
          'Haqiqiy = xaritadagi · n; xaritadagi = haqiqiy : n',
          '1 km = 100 000 sm',
        ],
        exampleIdeas: ['1 : 100 000 → 1 sm = 1 km', '3,2 · 250 000 sm = 8 km'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Zinapoya: proporsiya → nisbatda bo'lish → teskari proporsionallik → masshtab → yuza",
        keyPoints: [
          "Proporsiyaning noma'lum hadi",
          "Sonni nisbatda bo'lish",
          'Tezlik va vaqt — teskari bog‘lanish',
          'Xaritadagi masofa',
          'Xaritadagi maydon yuzi — masshtab kvadratga',
        ],
        exampleIdeas: [
          'x : 12 = 5 : 4 → x = 15',
          '360 ni 4 : 5 nisbatda → 160 va 200',
          '60 km/soat · 4 soat; 80 km/soat → 3 soat',
          '1 : 250 000, 3,2 sm → 8 km',
          '1 : 50 000, 4 sm × 3 sm → 3 km²',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          "Teskari bog'lanishni to'g'ri proporsiya bilan yechish",
          'Masshtabda sm ni km ga o‘tkazishni unutish',
          'Yuzani n² o‘rniga n ga ko‘paytirish',
        ],
        exampleIdeas: ['6 ishchi 10 kun → 4 ishchi 6 2/3 kun ✗', '3 · 100 000 = 300 000 km ✗'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy fikrlarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Nisbat a : b — bu a/b kasr, proporsiyada esa chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng: ad = bc.",
          "To'g'ri proporsionallikda kattaliklar bir xil marta ortadi va ularning nisbati o'zgarmaydi, teskari proporsionallikda esa ko'paytmasi o'zgarmaydi.",
          "Masshtab 1 : n bo'lsa, haqiqiy masofa xaritadagi masofani n ga ko'paytirib topiladi, birliklarni esa albatta to'g'ri o'tkazish kerak.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Bo'lishni har doim kasr ko'rinishida yozish mumkin:
\[ a : b = \frac{a}{b}, \qquad 6 : 4 = \frac{6}{4} = \frac{3}{2}. \]
\begin{rule}
Kasrning surat va maxrajini ularning umumiy bo'luvchisiga bo'lsak, kasr qisqaradi, lekin qiymati o'zgarmaydi: $\frac{12}{18} = \frac{12 : 6}{18 : 6} = \frac{2}{3}$.
\end{rule}
Bugungi mavzu — \textbf{nisbat} — aynan shu ikki g'oyaga tayanadi.`,
      steps: [
        {
          say: r`Salom! Bugun hayotda eng ko'p ishlatiladigan mavzulardan biri — nisbat va proporsiyani o'rganamiz. Avval eslaylik: bo'lishni kasr ko'rinishida yozish mumkin. Oltini to'rtga bo'lish — bu to'rtdan olti, qisqartirsak ikkidan uch.`,
          board: [
            { type: 'write', text: "Bo'lish = kasr", color: BLUE },
            { type: 'formula', latex: r`a : b = \frac{a}{b}` },
            { type: 'write', text: r`$6 : 4 = \frac{6}{4} = \frac{3}{2}$` },
          ],
        },
        {
          say: r`Qisqartirishni ham eslaymiz: surat va maxrajni bir xil songa bo'lsak, kasr o'zgarmaydi. Qani, o'n sakkizdan o'n ikkini qisqartiring. Eng katta umumiy bo'luvchini toping!`,
          board: [{ type: 'write', text: r`$\frac{12}{18} = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{12}{18}$ kasrni qisqartiring.`,
            choices: [r`$\frac{2}{3}$`, r`$\frac{3}{2}$`, r`$\frac{4}{6}$`, r`$\frac{6}{8}$`],
            answerIndex: 0,
            explanation: r`$12$ va $18$ ni $6$ ga bo'lamiz: $\frac{12}{18} = \frac{2}{3}$. $\frac{4}{6}$ ham teng, lekin hali qisqarmagan.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[palov]
Oyimiz $3$ kishilik palovga $600$ g guruch soladilar. Mehmonlar bilan $5$ kishi bo'ldik. Qancha guruch kerak?
\end{example}
\begin{example}[xarita]
Xaritada ikki shahar orasi $3{,}2$ sm. Xarita ostida «$1 : 250\,000$» deb yozilgan. Shaharlar orasidagi haqiqiy masofa necha kilometr?
\end{example}
Ikkala savolda ham miqdorlar \textbf{mutanosib} o'zgaradi. Bunday masalalar nisbat va proporsiya yordamida yechiladi.`,
      steps: [
        {
          say: r`Hayotiy savol. Oyingiz uch kishilik palovga olti yuz gramm guruch soladilar. Bugun mehmonlar keldi va beshta odam bo'ldingiz. Qancha guruch kerak? Ko'p solsangiz — palov bo'tqa bo'ladi, kam solsangiz — yetmaydi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Palov masalasi', color: BLUE },
            { type: 'write', text: '3 kishi — 600 g guruch' },
            { type: 'write', text: '5 kishi — ? g', color: RED },
          ],
        },
        {
          say: r`Ikkinchi savol. Xaritada ikki shahar orasi uch butun o'ndan ikki santimetr, ostida esa birga ikki yuz ellik ming deb yozilgan. Haqiqatda shaharlar orasi necha kilometr? Bugun ikkala savolga javob beramiz.`,
          board: [
            { type: 'point', at: [-5, -4], label: 'A' },
            { type: 'point', at: [3, -2], label: 'B' },
            { type: 'line', from: [-5, -4], to: [3, -2], color: RED },
            { type: 'write', text: r`Xaritada $3{,}2$ sm, masshtab $1 : 250\,000$` },
            { type: 'write', text: 'Haqiqatda necha km?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Sharbat tayyorlaymiz: $2$ stakan suvga $1$ stakan meva sharbati. Ko'proq odam uchun ikkala miqdorni bir xil marta oshiramiz:
\begin{itemize}
\item $4$ stakan suv va $2$ stakan sharbat — ta'm o'sha;
\item $6$ stakan suv va $3$ stakan sharbat — ta'm o'sha;
\item $3$ stakan suv va $2$ stakan sharbat — ta'm \emph{boshqa} (shirinroq).
\end{itemize}
Ta'mni miqdorlarning o'zi emas, ularning \textbf{nisbati} belgilaydi: $\frac{2}{1} = \frac{4}{2} = \frac{6}{3} = 2$ — suv sharbatdan $2$ marta ko'p.`,
      steps: [
        {
          say: r`Keling, qonuniyatni o'zimiz topamiz. Ikki stakan suvga bir stakan sharbat qo'shsak, mazali ichimlik chiqadi. Ko'proq kerak bo'lsa, to'rt stakan suvga ikki stakan sharbat qo'shamiz. Ta'm o'zgaradimi? Yo'q, chunki ikkalasini ham ikki marta oshirdik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Suv : sharbat', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -6],
                [-4, -6],
                [-4, -2],
                [-6, -2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-3, -6],
                [-1, -6],
                [-1, -2],
                [-3, -2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [2, -6],
                [4, -6],
                [4, -2],
                [2, -2],
              ],
            },
            { type: 'line', from: [-6, -4], to: [-4, -4], color: BLUE },
            { type: 'line', from: [-3, -4], to: [-1, -4], color: BLUE },
            { type: 'line', from: [2, -4], to: [4, -4], color: RED },
            { type: 'write', text: '2 stakan suv : 1 stakan sharbat' },
          ],
        },
        {
          say: r`Jadvalga qarang: ikki va bir, to'rt va ikki, olti va uch. Har safar suv sharbatdan ikki marta ko'p. Ikkini birga bo'lsak ham, to'rtni ikkiga bo'lsak ham — ikki chiqadi. Mana shu bo'linma nisbat deyiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2 : 1 = 4 : 2 = 6 : 3$`, color: GREEN },
            { type: 'write', text: r`$\frac{2}{1} = \frac{4}{2} = \frac{6}{3} = 2$` },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$3 : 2$ — ta'm boshqa!`, color: RED },
          ],
        },
        {
          say: r`Demak, nisbatni kasr kabi qisqartirish va kengaytirish mumkin. Endi siz ayting: sakkiz stakan suvga necha stakan sharbat qo'shsak, ta'm o'zgarmaydi?`,
          board: [{ type: 'write', text: r`$2 : 1 = 8 : \ ?$`, color: RED }],
          check: {
            question: r`Suv va sharbat nisbati $2 : 1$. $8$ stakan suvga necha stakan sharbat kerak?`,
            choices: ['$4$', '$16$', '$7$', '$6$'],
            answerIndex: 0,
            explanation: r`Suv $4$ marta ko'paydi ($2\cdot 4 = 8$), sharbat ham $4$ marta: $1\cdot 4 = 4$ stakan.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Ikki son bo'linmasi bu sonlarning \textbf{nisbati} deyiladi: $a : b = \frac{a}{b}$. U $a$ son $b$ dan necha marta katta ekanini yoki $b$ ning qanday qismini tashkil etishini ko'rsatadi.
\end{definition}
\begin{definition}
Ikki nisbatning tengligi \textbf{proporsiya} deyiladi: $a : b = c : d$. Bunda $a$ va $d$ — \textbf{chetki hadlar}, $b$ va $c$ — \textbf{o'rta hadlar}.
\end{definition}
\begin{property}[proporsiyaning asosiy xossasi]
Proporsiyada chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng:
\[ \frac{a}{b} = \frac{c}{d} \ \Longrightarrow\ a\cdot d = b\cdot c. \]
\end{property}
Masalan, $2 : 3 = 6 : 9$, chunki $2\cdot 9 = 3\cdot 6 = 18$. Noma'lum hadni topish: $3 : x = 9 : 12 \Rightarrow 9x = 36 \Rightarrow x = 4$.
\begin{rule}[sonni nisbatda bo'lish]
Sonni $a : b$ nisbatda bo'lish uchun uni $(a + b)$ ta teng ulushga bo'lamiz, so'ng bir ulushni $a$ ga va $b$ ga ko'paytiramiz.
\end{rule}`,
      steps: [
        {
          say: r`Endi aniq ta'riflar. Ikki son bo'linmasi — bu nisbat: a ning b ga nisbati, kasr ko'rinishida b dan a. Ikki nisbat teng bo'lsa, proporsiya hosil bo'ladi. Qarang: a va d chetda turibdi — ular chetki hadlar, b va c o'rtada — o'rta hadlar.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Nisbat: $a : b = \frac{a}{b}$`, color: BLUE },
            { type: 'write', text: r`Proporsiya: $a : b = c : d$`, color: BLUE },
            { type: 'write', text: r`$a, d$ — chetki hadlar; $b, c$ — o'rta hadlar` },
          ],
        },
        {
          say: r`Proporsiyaning eng muhim xossasi: chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng. Tekshiramiz: uchdan ikki teng to'qqizdan olti, ikki karra to'qqiz — o'n sakkiz, uch karra olti ham o'n sakkiz! Bu xossa bilan istalgan noma'lum hadni topamiz.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{a}{b} = \frac{c}{d} \ \Longrightarrow\ a\cdot d = b\cdot c`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$2 : 3 = 6 : 9$: $\ 2\cdot 9 = 3\cdot 6 = 18$`, color: GREEN },
          ],
        },
        {
          say: r`Yana bir qoida: sonni berilgan nisbatda bo'lish. Masalan, nisbat ikkiga uch bo'lsa, jami besh ulush bo'ladi: sonni beshga bo'lib, bir ulushni topamiz. Endi siz proporsiyadan noma'lum hadni toping.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$a : b$ nisbatda: bir ulush $=$ son $: (a + b)$`,
              color: BLUE,
            },
            { type: 'underline', color: BLUE },
            { type: 'write', text: r`$3 : x = 9 : 12$, $\ x = \ ?$`, color: RED },
          ],
          check: {
            question: r`$3 : x = 9 : 12$ proporsiyadan $x$ ni toping.`,
            choices: ['$4$', '$36$', '$6$', r`$\frac{9}{4}$`],
            answerIndex: 0,
            explanation: r`Asosiy xossa: $9\cdot x = 3\cdot 12 = 36$, demak $x = 36 : 9 = 4$.`,
          },
        },
      ],
    },
    /* 5. proportionality */
    {
      materialLatex: r`\begin{definition}
Ikki kattalik \textbf{to'g'ri proporsional} deyiladi, agar ulardan biri necha marta ortsa, ikkinchisi ham shuncha marta ortsa. Bunda ularning nisbati o'zgarmas: $\frac{y}{x} = k$, ya'ni $y = kx$.
\end{definition}
\begin{definition}
Ikki kattalik \textbf{teskari proporsional} deyiladi, agar ulardan biri necha marta ortsa, ikkinchisi shuncha marta kamaysa. Bunda ularning ko'paytmasi o'zgarmas: $x\cdot y = k$.
\end{definition}
\begin{example}[to'g'ri]
$3$ kg olma $24\,000$ so'm. $5$ kg qancha? Bir kg: $24\,000 : 3 = 8000$; $\ 5$ kg: $8000\cdot 5 = 40\,000$ so'm.
\end{example}
\begin{example}[teskari]
$6$ ishchi ishni $10$ kunda bajaradi. $4$ ishchi necha kunda bajaradi? Ish hajmi: $6\cdot 10 = 60$ «ishchi-kun»; $\ 60 : 4 = 15$ kun.
\end{example}
\begin{remark}
Avval bog'lanish turini aniqlang: «ko'proq — ko'proq» bo'lsa to'g'ri, «ko'proq — kamroq» bo'lsa teskari proporsionallik.
\end{remark}`,
      steps: [
        {
          say: r`Endi ikki xil bog'lanish. Olma qancha ko'p bo'lsa, shuncha ko'p pul to'laymiz: uch kilo yigirma to'rt ming bo'lsa, besh kilo qirq ming so'm. Bu to'g'ri proporsionallik: miqdorlar bir xil marta ortadi, nisbati o'zgarmaydi. Palov masalamiz ham shunday: bir kishiga ikki yuz gramm, besh kishiga ming gramm guruch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "To'g'ri: «ko'proq — ko'proq»", color: BLUE },
            { type: 'write', text: r`3 kg — $24\,000$; 1 kg — $8000$; 5 kg — $40\,000$` },
            { type: 'write', text: r`Palov: $600 : 3\cdot 5 = 1000$ g`, color: GREEN },
            { type: 'write', text: r`$\frac{y}{x} = k$ — o'zgarmas`, color: RED },
          ],
        },
        {
          say: r`Endi boshqacha holat. Ishchilar qancha ko'p bo'lsa, ish shuncha tez tugaydi. Olti ishchi o'n kunda bajarsa, butun ish oltmish ishchi-kun. To'rt ishchiga bo'lsak — o'n besh kun. Bu teskari proporsionallik: ko'paytma o'zgarmaydi.`,
          board: [
            { type: 'write', text: "Teskari: «ko'proq — kamroq»", color: BLUE },
            { type: 'write', text: r`$6\cdot 10 = 60$ ishchi-kun` },
            { type: 'write', text: r`$60 : 4 = 15$ kun`, color: GREEN },
            { type: 'write', text: r`$x\cdot y = k$ — o'zgarmas`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. To'rtta nasos hovuzni to'qqiz soatda to'ldiradi. Oltita nasos necha soatda to'ldiradi? Avval o'ylang: nasos ko'paysa, vaqt ko'payadimi yoki kamayadimi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4 nasos — 9 soat; 6 nasos — ? soat', color: RED },
          ],
          check: {
            question: r`$4$ ta nasos hovuzni $9$ soatda to'ldiradi. $6$ ta nasos necha soatda to'ldiradi?`,
            choices: ['$6$ soat', r`$13{,}5$ soat`, '$9$ soat', '$4$ soat'],
            answerIndex: 0,
            explanation: r`Teskari proporsionallik: $4\cdot 9 = 36$, $\ 36 : 6 = 6$ soat. $13{,}5$ — to'g'ri proporsiya bilan yechish xatosi.`,
          },
        },
      ],
    },
    /* 6. scale */
    {
      materialLatex: r`\begin{definition}
Xarita yoki chizmadagi uzunlikning haqiqiy uzunlikka nisbati \textbf{masshtab} deyiladi. $1 : n$ masshtab xaritadagi $1$ sm haqiqatda $n$ sm ekanini bildiradi.
\end{definition}
\begin{rule}
\[ \text{haqiqiy masofa} = \text{xaritadagi masofa}\cdot n, \qquad \text{xaritadagi masofa} = \text{haqiqiy masofa} : n. \]
\end{rule}
Birliklar: $1$ m $= 100$ sm, $\ 1$ km $= 1000$ m $= 100\,000$ sm. Masalan, $1 : 100\,000$ masshtabda $1$ sm $= 100\,000$ sm $= 1$ km.
\begin{example}
Masshtab $1 : 250\,000$, xaritada $3{,}2$ sm. Haqiqiy masofa: $3{,}2\cdot 250\,000 = 800\,000$ sm $= 8$ km.
\end{example}`,
      steps: [
        {
          say: r`Endi masshtab — xaritadagi nisbat. Birga n masshtab xaritadagi bir santimetr haqiqatda n santimetr ekanini bildiradi. Masalan, birga yuz ming masshtabda bir santimetr — yuz ming santimetr, ya'ni roppa-rosa bir kilometr.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Masshtab $1 : n$: xaritada 1 sm $=$ haqiqatda $n$ sm`,
              color: BLUE,
            },
            { type: 'write', text: r`$1$ km $= 100\,000$ sm`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$1 : 100\,000$: $\ 1$ sm $\to 1$ km` },
          ],
        },
        {
          say: r`Endi shaharlar masalasini yechamiz. Xaritadagi masofani n ga ko'paytiramiz: uch butun o'ndan ikkini ikki yuz ellik mingga ko'paytirsak, sakkiz yuz ming santimetr. Yuz mingga bo'lib, kilometrga o'tkazamiz — sakkiz kilometr.`,
          board: [
            { type: 'write', text: r`Haqiqiy $=$ xaritadagi $\cdot\ n$`, color: BLUE },
            { type: 'box', color: RED },
            { type: 'write', text: r`$3{,}2\cdot 250\,000 = 800\,000$ sm` },
            { type: 'write', text: r`$800\,000$ sm $= 8$ km`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz sinab ko'ring. Masshtab birga ikki yuz ming, xaritada besh santimetr. Haqiqiy masofa necha kilometr? Santimetrni kilometrga o'tkazishni unutmang!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1 : 200\,000$, xaritada $5$ sm. Necha km?`, color: RED },
          ],
          check: {
            question: r`Masshtab $1 : 200\,000$. Xaritada $5$ sm bo'lgan masofa haqiqatda necha km?`,
            choices: ['$10$ km', '$1$ km', '$100$ km', '$40$ km'],
            answerIndex: 0,
            explanation: r`$5\cdot 200\,000 = 1\,000\,000$ sm $= 10$ km (chunki $1$ km $= 100\,000$ sm).`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Proporsiyadan $x$ ni toping: $x : 12 = 5 : 4$.
\end{example}
\begin{solution}
$4x = 12\cdot 5 = 60$, $\ x = 15$. Tekshirish: $15 : 12 = \frac{5}{4}$.
\end{solution}
\begin{example}
$360$ ni $4 : 5$ nisbatda bo'ling.
\end{example}
\begin{solution}
Jami $4 + 5 = 9$ ulush; bir ulush $360 : 9 = 40$. Qismlar: $4\cdot 40 = 160$ va $5\cdot 40 = 200$.
\end{solution}
\begin{example}[tezlik va vaqt]
Avtomobil $60$ km/soat tezlik bilan yo'lni $4$ soatda bosib o'tdi. $80$ km/soat tezlik bilan necha soatda o'tadi?
\end{example}
\begin{solution}
Tezlik ortsa, vaqt kamayadi — teskari proporsionallik. Yo'l: $60\cdot 4 = 240$ km; $\ 240 : 80 = 3$ soat.
\end{solution}
\begin{example}[imtihon darajasi]
$1 : 50\,000$ masshtabli xaritada to'g'ri to'rtburchak shaklidagi dala $4$ sm $\times\ 3$ sm. Dalaning haqiqiy yuzi necha km$^2$?
\end{example}
\begin{solution}
Haqiqiy tomonlar: $4\cdot 50\,000 = 200\,000$ sm $= 2$ km, $\ 3\cdot 50\,000 = 150\,000$ sm $= 1{,}5$ km. Yuz: $2\cdot 1{,}5 = 3$ km$^2$. Diqqat: xaritadagi yuz $12$ sm$^2$, haqiqiy yuz esa $50\,000^2$ marta katta — yuzalar uchun masshtab kvadratga ko'tariladi.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: x ning o'n ikkiga nisbati beshning to'rtga nisbatiga teng. Asosiy xossa bo'yicha to'rt x teng o'n ikki karra besh, oltmish. Demak x — o'n besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x : 12 = 5 : 4$`, color: BLUE },
            { type: 'write', text: r`$4x = 12\cdot 5 = 60$` },
            { type: 'write', text: r`$x = 60 : 4 = 15$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: uch yuz oltmishni to'rtga besh nisbatda bo'lamiz. Jami to'qqiz ulush, bir ulush — qirq. To'rt ulush bir yuz oltmish, besh ulush ikki yuz. Tekshiramiz: yig'indisi uch yuz oltmish — to'g'ri!`,
          board: [
            { type: 'write', text: r`2) $360$ ni $4 : 5$ nisbatda`, color: BLUE },
            { type: 'write', text: r`$4 + 5 = 9$ ulush; $\ 360 : 9 = 40$` },
            { type: 'write', text: r`$4\cdot 40 = 160$, $\ 5\cdot 40 = 200$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: tezlik va vaqt. Tezlik ortsa, vaqt kamayadi — demak teskari proporsionallik. Avval yo'lni topamiz: oltmish karra to'rt, ikki yuz qirq kilometr. Uni saksonga bo'lsak — uch soat.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $60$ km/soat — $4$ soat; $80$ km/soat — ?`, color: BLUE },
            { type: 'write', text: 'Tezlik ortadi → vaqt kamayadi: teskari' },
            { type: 'write', text: r`$60\cdot 4 = 240$ km; $\ 240 : 80 = 3$ soat`, color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala: xaritadagi dala yuzi. Har bir tomonni alohida haqiqiy o'lchamga o'tkazamiz: to'rt santimetr — ikki kilometr, uch santimetr — bir yarim kilometr. Yuz — uch kvadrat kilometr. Qarang, yuzni masshtabga faqat bir marta ko'paytirib bo'lmaydi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $1 : 50\,000$, dala $4$ sm $\times\ 3$ sm`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -7],
                [4, -7],
                [4, -1],
                [-4, -1],
              ],
            },
            { type: 'write', text: r`$4\cdot 50\,000 = 200\,000$ sm $= 2$ km` },
            { type: 'write', text: r`$3\cdot 50\,000 = 150\,000$ sm $= 1{,}5$ km` },
            { type: 'write', text: r`$S = 2\cdot 1{,}5 = 3$ km$^2$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi siz: xaritada ikki qishloq orasi to'rt santimetr, haqiqatda esa yigirma kilometr. Xaritaning masshtabi qanday? Avval kilometrni santimetrga o'tkazing.`,
          board: [
            { type: 'write', text: r`Xaritada $4$ sm, haqiqatda $20$ km. $1 : n$?`, color: RED },
          ],
          check: {
            question: r`Xaritada $4$ sm, haqiqatda $20$ km. Masshtabni toping.`,
            choices: [r`$1 : 500\,000$`, r`$1 : 5000$`, r`$1 : 80$`, r`$1 : 50\,000$`],
            answerIndex: 0,
            explanation: r`$20$ km $= 2\,000\,000$ sm; $\ n = 2\,000\,000 : 4 = 500\,000$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Teskari bog'lanishni to'g'ri proporsiya bilan yechish: «$6$ ishchi — $10$ kun, $4$ ishchi — $\frac{10\cdot 4}{6} = 6\frac{2}{3}$ kun» \emph{noto'g'ri}: ishchi kamaysa, ish uzoqroq davom etadi! To'g'risi: $6\cdot 10 : 4 = 15$ kun.
\end{remark}
\begin{remark}[2-xato]
Birliklarni o'tkazishni unutish: $1 : 100\,000$, $3$ sm $\to$ «$300\,000$ km» \emph{noto'g'ri}. $300\,000$ — bu santimetr: $300\,000$ sm $= 3$ km.
\end{remark}
\begin{remark}[3-xato]
Yuzani masshtabga bir marta ko'paytirish. Har bir o'lcham $n$ marta kattalashadi, shuning uchun yuza $n^2$ marta kattalashadi.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Eng xavflisi: teskari bog'lanishni to'g'ri proporsiya bilan yechish. Olti ishchi o'n kunda bajarsa, to'rt ishchi olti kundan sal ko'proqda bajaradi deyishadi. Lekin ishchi kamaysa, ish tezroq tugashi mumkinmi? Yo'q! To'g'ri javob — o'n besh kun.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$4$ ishchi: $\frac{10\cdot 4}{6} = 6\frac{2}{3}$ kun ✗`,
              color: RED,
            },
            { type: 'write', text: r`$6\cdot 10 : 4 = 15$ kun ✓`, color: GREEN },
            { type: 'write', text: "Avval so'rang: ko'proq — ko'proqmi, kamroqmi?", color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Ikkinchi xato: masshtabda birliklarni unutish. Uch santimetrni yuz mingga ko'paytirib, uch yuz ming kilometr deb yozishadi — bu Yerdan Oygacha bo'lgan masofaga yaqin! Aslida bu santimetr, ya'ni uch kilometr. Uchinchi xato: yuzani masshtabga faqat bir marta ko'paytirish.`,
          board: [
            { type: 'write', text: r`$3\cdot 100\,000 = 300\,000$ km ✗`, color: RED },
            { type: 'write', text: r`$300\,000$ sm $= 3$ km ✓`, color: GREEN },
            { type: 'write', text: r`Yuza: $n$ emas, $n^2$ marta katta`, color: RED },
          ],
        },
        {
          say: r`Endi o'zingizni sinang. Uchta mashina yukni sakkiz soatda tashiydi. To'rtta mashina necha soatda tashiydi? Avval bog'lanish turini aniqlang!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3 mashina — 8 soat; 4 mashina — ?', color: RED },
          ],
          check: {
            question: r`$3$ ta mashina yukni $8$ soatda tashiydi. $4$ ta mashina necha soatda tashiydi?`,
            choices: ['$6$ soat', r`$10\frac{2}{3}$ soat`, '$32$ soat', '$7$ soat'],
            answerIndex: 0,
            explanation: r`Mashina ko'paysa, vaqt kamayadi — teskari: $3\cdot 8 = 24$, $\ 24 : 4 = 6$ soat.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Nisbat: $a : b = \frac{a}{b}$; proporsiya: $a : b = c : d$, asosiy xossa $ad = bc$.
\item Sonni $a : b$ nisbatda bo'lish: bir ulush $=$ son $: (a + b)$.
\item To'g'ri proporsionallik: $\frac{y}{x}$ o'zgarmas; teskari proporsionallik: $x\cdot y$ o'zgarmas.
\item Masshtab $1 : n$: haqiqiy $=$ xaritadagi $\cdot\ n$; $1$ km $= 100\,000$ sm; yuzalar $n^2$ marta.
\end{itemize}
\textbf{Keyingi mavzular:} foizga doir masalalar, chiziqli funksiya $y = kx$, o'xshash figuralar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Nisbat — bu bo'linma, proporsiya — ikki nisbatning tengligi, unda chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng. To'g'ri proporsionallikda nisbat, teskarisida ko'paytma o'zgarmaydi. Masshtabda esa xaritadagi masofani n ga ko'paytiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`a : b = c : d \ \Longrightarrow\ ad = bc` },
            { type: 'write', text: r`To'g'ri: $\frac{y}{x} = k$; teskari: $x\cdot y = k$` },
            { type: 'write', text: r`Masshtab $1 : n$: haqiqiy $=$ xaritadagi $\cdot\ n$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bugun palov retsepti, sharbat, ishchilar va xarita masalalarini yechdik. Esda tuting: har bir masalada avval bog'lanish turini aniqlang. Keyingi darslarda bu bilimlar foizlar va chiziqli funksiyada kerak bo'ladi. Barakalla!`,
          board: [
            { type: 'write', text: r`Palov: $5$ kishiga $1000$ g guruch`, color: GREEN },
            { type: 'write', text: r`Xarita: $8$ km`, color: GREEN },
            { type: 'write', text: 'Keyin: foizlar, $y = kx$, o‘xshashlik' },
          ],
        },
      ],
    },
  ],
};
