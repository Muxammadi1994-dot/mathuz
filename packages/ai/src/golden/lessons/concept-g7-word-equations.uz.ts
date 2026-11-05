import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 7-sinf. Tushuncha darsi: matnli masalalarni tenglama tuzib yechish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s8',
  conceptId: 'g7-word-equations',
  locale: 'uz',
  grade: 7,
  plan: {
    title: 'Matnli masalalarni tenglama tuzib yechish',
    objectives: [
      "Masala matnini matematik tilga o'gira oladi («… ta ko'p», «… marta katta»)",
      "Noma'lumni tanlab, qolgan kattaliklarni u orqali ifodalay oladi",
      'Bir kattalikni ikki xil ifodalab tenglama tuza oladi',
      'Harakat, ish va narx masalalarida jadvaldan foydalana oladi',
      'Ildizni masala ma’nosi bo‘yicha tekshirib, so‘ralgan savolga javob bera oladi',
    ],
    prerequisites: [
      'Bir noma’lumli chiziqli tenglama',
      'Qavslarni ochish',
      'Harakat formulasi s = v · t',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: tenglama va matematik til',
        goal: 'Chiziqli tenglamani yechish va so‘zlarni ifodaga o‘girish',
        keyPoints: ['3(x − 2) = x + 8 → x = 7', "«5 ta ko'p» → x + 5, «3 marta ko'p» → 3x"],
        exampleIdeas: ['Akmal Boburdan 3 yosh katta, birgalikda 27 yosh'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Ota o‘g‘lidan qachon 3 marta katta bo‘ladi?',
        goal: 'Tanlash usuli uzoq va ishonchsiz ekanini ko‘rsatish',
        keyPoints: ['Ota 40 yoshda, o‘g‘li 10 yoshda'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Tanlashdan tenglamaga',
        goal: 'Jadval bilan sinab ko‘rib, tenglama nimani «tenglashini» payqash',
        keyPoints: ['x = 1, 3, 5 ni sinash', '40 + x = 3(10 + x)', 'Bir kattalik — ikki ifoda'],
        exampleIdeas: ['x = 5'],
      },
      {
        id: 'plan',
        kind: 'define',
        title: 'Tenglama tuzish rejasi',
        goal: 'Besh qadamli reja va uning mantiqiy asosi',
        keyPoints: [
          '1) x ni tanlash va birligi',
          '2) qolganlarini x orqali',
          '3) bir kattalik ikki usulda → tenglama',
          '4) yechish',
          '5) tekshirish, javob',
        ],
        exampleIdeas: ['3 daftar va 2 ruchka — 13 000 so‘m, ruchka 1500 so‘m qimmat'],
      },
      {
        id: 'table',
        kind: 'method',
        title: 'Jadval usuli: harakat, ish, narx',
        goal: 'v · t = s jadvali bilan tenglama tuzish',
        keyPoints: [
          'Qatorlar — ishtirokchilar, ustunlar — v, t, s',
          'Kater: 3(x + 2) = 4(x − 2)',
          'Ish: unumdorlik · vaqt = ish',
        ],
        exampleIdeas: ['Qarama-qarshi harakat: 3x + 3(x + 10) = 300'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Ketma-ket sonlar → yosh → ish → quvib yetish → partalar',
        keyPoints: [
          'Uchta ketma-ket son, yig‘indi 72',
          'Ota va o‘g‘il',
          'Ustalar 6 va 3 soatda',
          'Velosipedchi va mototsiklchi',
          'Partalarga 2 tadan va 3 tadan',
        ],
        exampleIdeas: ['23, 24, 25', '5 yil', '2 soat', '1 soat', '39 o‘quvchi'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Boshqa savolga javob berish, birliklarni aralashtirish, ma’noga zid ildiz',
        keyPoints: [
          'x = 17 — partalar, so‘ralgan esa o‘quvchilar',
          '40 daqiqa ≠ 40 soat',
          'Odamlar soni 7,5 bo‘lmaydi',
        ],
        exampleIdeas: ['60 km/soat, 40 daqiqa → 40 km'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Rejani jamlash',
        keyPoints: [
          'x — nima va qanday birlikda.',
          'Bir kattalik ikki xil ifodalanadi — tenglama.',
          'Ildizni ma’no bo‘yicha tekshirib, savolga javob beramiz.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Chiziqli tenglamani yechish: qavslarni ochamiz, noma'lumli hadlarni bir tomonga, sonlarni ikkinchi tomonga o'tkazamiz (ishorasini almashtirib):
\[ 3(x - 2) = x + 8, \quad 3x - 6 = x + 8, \quad 2x = 14, \quad x = 7. \]
\textbf{Matematik til:} «$x$ dan $5$ ta ko'p» — $x + 5$; «$x$ dan $5$ ta kam» — $x - 5$; «$x$ dan $3$ marta ko'p» — $3x$; «$x$ ning yarmi» — $\frac{x}{2}$; «$a$ son $b$ dan $4$ ta ko'p» — $a - b = 4$.`,
      steps: [
        {
          say: r`Salom! Bugun matematikaning eng foydali ko'nikmalaridan birini o'rganamiz — matnli masalani tenglama tuzib yechishni. Avval tenglamani yechishni eslaylik. Uch karra iks ayiruv ikki teng iks qo'shuv sakkiz. Qavsni ochamiz, iksli hadlarni chapga, sonlarni o'ngga o'tkazamiz: ikki iks teng o'n to'rt, iks — yetti.`,
          board: [
            { type: 'write', text: 'Tenglamani yechish', color: BLUE },
            { type: 'formula', latex: r`3(x - 2) = x + 8` },
            {
              type: 'formula',
              latex: r`3x - 6 = x + 8 \;\Rightarrow\; 2x = 14 \;\Rightarrow\; x = 7`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi so'zlarni matematik tilga o'giramiz. «Iksdan besh ta ko'p» — iks qo'shuv besh. «Besh ta kam» — iks ayiruv besh. «Uch marta ko'p» — uch iks. «Yarmi» — iks bo'lingan ikki. Bu lug'at bugun bizga har qadamda kerak.`,
          board: [
            { type: 'write', text: r`«$5$ ta ko'p» → $x + 5$; $\quad$ «$5$ ta kam» → $x - 5$` },
            { type: 'write', text: r`«$3$ marta ko'p» → $3x$; $\quad$ «yarmi» → $\frac{x}{2}$` },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Akmal Boburdan uch yosh katta, ikkalasining yoshi birgalikda yigirma yetti. Bobur iks yoshda bo'lsa, qaysi tenglama masalaga mos keladi?`,
          board: [{ type: 'write', text: r`Bobur — $x$ yosh. Tenglama?`, color: RED }],
          check: {
            question: r`Akmal Boburdan $3$ yosh katta, birgalikda $27$ yosh. Bobur $x$ yoshda bo'lsa, tenglama:`,
            choices: [
              r`$x + 3x = 27$`,
              r`$x + (x + 3) = 27$`,
              r`$(x + 3) - x = 27$`,
              r`$x + (x - 3) = 27$`,
            ],
            answerIndex: 1,
            explanation: r`Akmal $x + 3$ yoshda, yig'indi: $x + (x + 3) = 27$, bundan $x = 12$ — Bobur $12$, Akmal $15$ yoshda. $3x$ — «$3$ marta katta» bo'lardi.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Ota $40$ yoshda, o'g'li $10$ yoshda. Necha yildan keyin ota o'g'lidan $3$ marta katta bo'ladi?
\end{example}
Hozir ota o'g'lidan $4$ marta katta. Har yili ikkalasi ham bir yoshga katta bo'ladi, yoshlar \emph{ayirmasi} ($30$ yil) o'zgarmaydi, \emph{nisbati} esa o'zgaradi. Javobni taxmin qilish qiyin: arifmetik usul bilan «nimani nimaga bo'lish» kerakligi ko'rinmaydi.`,
      steps: [
        {
          say: r`Mana bir masala. Ota qirq yoshda, o'g'li o'n yoshda. Hozir ota o'g'lidan to'rt marta katta. Necha yildan keyin u o'g'lidan uch marta katta bo'ladi? Ikkalasi ham har yili bir yoshga kattarishadi — nisbat qanday o'zgaradi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Ota $40$, o'g'li $10$: hozir $4$ marta`, color: BLUE },
            { type: 'write', text: r`Necha yildan keyin $3$ marta katta?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Bu yerda qaysi sonni qaysi songa bo'lish kerakligi darhol ko'rinmaydi. Taxmin qilib sinab ko'rish mumkin, lekin bu uzoq, sonlar kasr bo'lsa umuman ishlamaydi. Bizga noma'lum son bilan hisoblashning ishonchli yo'li kerak — bu tenglama. Bugun qanday masala bo'lmasin, tenglamani qanday tuzishni o'rganamiz.`,
          board: [
            { type: 'write', text: 'Arifmetika: nimani nimaga bo‘lamiz? ✗', color: GRAY },
            { type: 'write', text: 'Tanlash: uzoq va ishonchsiz', color: GRAY },
            { type: 'write', text: 'Tenglama: universal yo‘l', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Avval sinab ko'ramiz: $x$ yildan keyin ota $40 + x$, o'g'li $10 + x$ yoshda bo'ladi.
\begin{center}
\begin{tabular}{cccc}
$x$ & ota: $40 + x$ & o'g'li $\cdot 3$: $3(10 + x)$ & \\
$1$ & $41$ & $33$ & ko'p \\
$3$ & $43$ & $39$ & ko'p \\
$5$ & $45$ & $45$ & teng!
\end{tabular}
\end{center}
Biz har safar bitta kattalikni — otaning yoshini — ikki usulda solishtirdik: to'g'ridan-to'g'ri ($40 + x$) va «o'g'lining uch baravari» ($3(10 + x)$). Ularni tenglasak, tenglama hosil bo'ladi:
\[ 40 + x = 3(10 + x), \quad 40 + x = 30 + 3x, \quad 2x = 10, \quad x = 5. \]`,
      steps: [
        {
          say: r`Keling, avval sinab ko'ramiz. Iks yildan keyin ota qirq qo'shuv iks, o'g'li o'n qo'shuv iks yoshda bo'ladi. Bir yildan keyin: ota qirq bir, o'g'lining uch baravari o'ttiz uch — ota hali katta. Uch yildan keyin: qirq uch va o'ttiz to'qqiz. Besh yildan keyin: qirq besh va qirq besh — teng! Javob — besh yil.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$x$ yildan keyin: ota $40 + x$, o'g'li $10 + x$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = 1$: $\ 41$ va $3 \cdot 11 = 33$` },
            { type: 'write', text: r`$x = 3$: $\ 43$ va $3 \cdot 13 = 39$` },
            { type: 'write', text: r`$x = 5$: $\ 45$ va $3 \cdot 15 = 45$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Endi diqqat qiling: har safar nimani solishtirdik? Otaning yoshini — ikki usulda: bir tomondan u qirq qo'shuv iks, ikkinchi tomondan o'g'lining uch baravari. Bu ikki ifodani tenglasak — tenglama tayyor! Uni yechsak, tanlashsiz, birdaniga iks teng besh chiqadi.`,
          board: [
            { type: 'write', text: 'Otaning yoshi — ikki usulda:', color: BLUE },
            { type: 'formula', latex: r`40 + x = 3(10 + x)` },
            { type: 'box', color: RED },
            {
              type: 'formula',
              latex: r`40 + x = 30 + 3x \;\Rightarrow\; 2x = 10 \;\Rightarrow\; x = 5`,
            },
          ],
        },
        {
          say: r`Endi o'zingiz tanlang. Agar savol «necha yildan keyin ota o'g'lidan ikki marta katta bo'ladi» bo'lsa, qaysi tenglama to'g'ri?`,
          board: [{ type: 'write', text: r`«$2$ marta katta» — tenglama?`, color: RED }],
          check: {
            question: r`Ota $40$, o'g'li $10$ yoshda. «$x$ yildan keyin ota o'g'lidan $2$ marta katta» tenglamasi:`,
            choices: [
              r`$40 + x = 2 \cdot 10 + x$`,
              r`$2(40 + x) = 10 + x$`,
              r`$40 + x = 2(10 + x)$`,
              r`$40 = 2(10 + x)$`,
            ],
            answerIndex: 2,
            explanation: r`Otaning yoshi $40 + x$ o'g'lining yoshi $10 + x$ ning ikki baravariga teng: $40 + x = 2(10 + x)$, bundan $x = 20$ ($60 = 2 \cdot 30$). Qavssiz $2 \cdot 10 + x$ da faqat $10$ ikkilangan — xato.`,
          },
        },
      ],
    },
    /* 4. plan */
    {
      materialLatex: r`\begin{rule}[tenglama tuzish rejasi]
\begin{enumerate}
\item Noma'lumni tanlang va yozing: «$x$ — …», birligi bilan (odatda so'ralgan kattalik yoki eng kichigi).
\item Qolgan kattaliklarni $x$ orqali ifodalang.
\item Bir kattalikni ikki xil ifodalang va ularni tenglang — bu tenglama.
\item Tenglamani yeching.
\item Ildizni ma'no bo'yicha tekshiring (musbat, butun, shartga mos) va \emph{so'ralgan} savolga javob bering.
\end{enumerate}
\end{rule}
\textbf{Nega bu ishlaydi?} Tenglama — bir xil kattalikning ikki xil yozuvi teng degan da'vo. Agar $x$ masalaning haqiqiy javobi bo'lsa, tenglik bajariladi; tenglamani yechib, biz aynan shunday $x$ ni topamiz.
\begin{example}
$3$ ta daftar va $2$ ta ruchka $13\,000$ so'm turadi. Ruchka daftardan $1500$ so'm qimmat. Daftar necha so'm?
\end{example}
\begin{solution}
$x$ so'm — daftar narxi, $x + 1500$ — ruchka. Jami narx ikki usulda: $3x + 2(x + 1500) = 13\,000$, $\ 5x + 3000 = 13\,000$, $\ x = 2000$. Tekshiruv: ruchka $3500$; $\ 6000 + 7000 = 13\,000$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Topganimizni reja qilib yozamiz. Birinchi: noma'lumni tanlaymiz va albatta yozib qo'yamiz — «iks nima» va qanday birlikda. Ikkinchi: qolgan hamma kattaliklarni iks orqali ifodalaymiz. Uchinchi — eng muhimi: bitta kattalikni ikki xil yozamiz va tenglaymiz. To'rtinchi: yechamiz. Beshinchi: tekshiramiz va aynan so'ralgan savolga javob beramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Tenglama tuzish rejasi', color: BLUE },
            { type: 'write', text: r`1) $x$ — nima? (birligi bilan)` },
            { type: 'write', text: r`2) Qolganlari — $x$ orqali` },
            { type: 'write', text: '3) Bir kattalik ikki usulda → tenglama', color: RED },
            { type: 'write', text: '4) Yechish  5) Tekshirish va javob' },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Nega bu ishlaydi? Tenglama — bir xil narsaning ikki xil yozuvi teng degan gap. Haqiqiy javobda bu tenglik albatta bajariladi. Shuning uchun tenglamani yechsak, aynan javobni topamiz. Ko'pincha ikki marta yoziladigan kattalik — «jami», «masofa», «yosh» yoki «ish hajmi».`,
          board: [
            { type: 'write', text: 'Tenglama = bir kattalikning ikki yozuvi', color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: '«Jami», «masofa», «yosh», «ish»', color: GRAY },
          ],
        },
        {
          say: r`Rejani sinab ko'ramiz. Uchta daftar va ikkita ruchka o'n uch ming so'm turadi, ruchka daftardan bir ming besh yuz so'm qimmat. Iks — daftar narxi, so'mda. Ruchka — iks qo'shuv bir ming besh yuz. Jami narxni ikki usulda yozamiz: uch iks qo'shuv ikki karra ruchka narxi — va o'n uch ming.`,
          board: [
            { type: 'write', text: r`$x$ so'm — daftar, $\ x + 1500$ — ruchka`, color: BLUE },
            { type: 'formula', latex: r`3x + 2(x + 1500) = 13\,000` },
            { type: 'formula', latex: r`5x + 3000 = 13\,000` },
          ],
        },
        {
          say: r`Tenglamani oxirigacha yeching. Daftar necha so'm turadi?`,
          board: [{ type: 'write', text: r`$5x = \ ?$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`Daftar necha so'm?`,
            choices: [r`$2000$ so'm`, r`$2600$ so'm`, r`$3500$ so'm`, r`$2300$ so'm`],
            answerIndex: 0,
            explanation: r`$5x = 10\,000$, $\ x = 2000$. Tekshiruv: ruchka $3500$, $\ 3 \cdot 2000 + 2 \cdot 3500 = 6000 + 7000 = 13\,000$ ✓. ($3500$ — ruchka narxi, $2600 = 13\,000 : 5$ — ruchkaning ustamasi hisobga olinmagan.)`,
          },
        },
      ],
    },
    /* 5. table */
    {
      materialLatex: r`Harakat, ish va narx masalalarida kattaliklar $A = B \cdot C$ ko'rinishida bog'langan: $s = v \cdot t$, $\ \text{ish} = \text{unumdorlik} \cdot \text{vaqt}$, $\ \text{narx} = \text{bahosi} \cdot \text{miqdori}$. Jadval tuzamiz: qatorlar — ishtirokchilar, ustunlar — $v$, $t$, $s$.
\begin{example}
Kater oqim bo'yicha $3$ soatda o'tgan masofani oqimga qarshi $4$ soatda o'tadi. Oqim tezligi $2$ km/soat. Katerning o'z tezligini toping.
\end{example}
\begin{solution}
$x$ km/soat — katerning o'z tezligi.
\begin{center}
\begin{tabular}{lccc}
 & $v$ & $t$ & $s$ \\
oqim bo'yicha & $x + 2$ & $3$ & $3(x + 2)$ \\
oqimga qarshi & $x - 2$ & $4$ & $4(x - 2)$
\end{tabular}
\end{center}
Masofalar teng: $3(x + 2) = 4(x - 2)$, $\ 3x + 6 = 4x - 8$, $\ x = 14$ km/soat. Tekshiruv: $3 \cdot 16 = 48 = 4 \cdot 12$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Harakat, ish va narx masalalarida yordamchi — jadval. Bu masalalarda bitta kattalik ikki boshqasining ko'paytmasi: masofa — tezlik karra vaqt. Qatorlarga ishtirokchilarni, ustunlarga tezlik, vaqt va masofani yozamiz. Kater masalasi: oqim bo'yicha uch soat, oqimga qarshi to'rt soat, oqim tezligi ikki. Iks — katerning o'z tezligi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -2],
                [7, -2],
                [7, 4],
                [-7, 4],
              ],
            },
            { type: 'line', from: [-7, 2], to: [7, 2], color: GRAY },
            { type: 'line', from: [-7, 0], to: [7, 0], color: GRAY },
            { type: 'line', from: [-3, -2], to: [-3, 4], color: GRAY },
            { type: 'line', from: [0.5, -2], to: [0.5, 4], color: GRAY },
            { type: 'line', from: [3, -2], to: [3, 4], color: GRAY },
            { type: 'point', at: [-1.3, 3], label: 'v' },
            { type: 'point', at: [1.7, 3], label: 't' },
            { type: 'point', at: [5, 3], label: 's' },
            { type: 'point', at: [-6.5, 1], label: 'oqim bo‘yicha' },
            { type: 'point', at: [-1.3, 1], label: 'x + 2' },
            { type: 'point', at: [1.7, 1], label: '3' },
            { type: 'point', at: [5, 1], label: '3(x + 2)' },
            { type: 'point', at: [-6.5, -1], label: 'oqimga qarshi' },
            { type: 'point', at: [-1.3, -1], label: 'x − 2' },
            { type: 'point', at: [1.7, -1], label: '4' },
            { type: 'point', at: [5, -1], label: '4(x − 2)' },
            { type: 'write', text: r`$s = v \cdot t$: oxirgi ustun = $v \cdot t$`, color: BLUE },
          ],
        },
        {
          say: r`Endi qaysi kattalik ikki marta yozildi? Masofa — kater o'sha yo'lni borib-qaytdi. Demak, oxirgi ustundagi ikki ifodani tenglaymiz: uch karra iks qo'shuv ikki teng to'rt karra iks ayiruv ikki. Qavslarni ochamiz: iks — o'n to'rt kilometr soatiga. Tekshiramiz: uch karra o'n olti — qirq sakkiz, to'rt karra o'n ikki — qirq sakkiz. To'g'ri!`,
          board: [
            { type: 'write', text: 'Masofalar teng:', color: BLUE },
            { type: 'formula', latex: r`3(x + 2) = 4(x - 2)` },
            { type: 'formula', latex: r`3x + 6 = 4x - 8 \;\Rightarrow\; x = 14 \text{ km/soat}` },
            { type: 'write', text: r`Tekshiruv: $3 \cdot 16 = 48 = 4 \cdot 12$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz. Oralig'i uch yuz kilometr bo'lgan ikki shahardan bir vaqtda bir-biriga qarab ikki avtomobil yo'lga chiqdi. Birining tezligi ikkinchisinikidan o'n kilometr soatiga ko'p. Ular uch soatdan keyin uchrashdi. Sekinroq avtomobilning tezligini toping. Bu yerda ikki marta yoziladigan kattalik — umumiy masofa.`,
          board: [
            { type: 'write', text: r`$300$ km, qarama-qarshi, $3$ soatda uchrashdi`, color: BLUE },
            { type: 'formula', latex: r`3x + 3(x + 10) = 300` },
          ],
          check: {
            question: r`Sekinroq avtomobilning tezligi:`,
            choices: [r`$50$ km/soat`, r`$45$ km/soat`, r`$55$ km/soat`, r`$100$ km/soat`],
            answerIndex: 1,
            explanation: r`$6x + 30 = 300$, $\ 6x = 270$, $\ x = 45$ km/soat (ikkinchisi $55$). Tekshiruv: $3 \cdot 45 + 3 \cdot 55 = 135 + 165 = 300$ ✓. $50 = 300 : 6$ — tezliklar farqi hisobga olinmagan.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Uchta ketma-ket natural sonning yig'indisi $72$ ga teng. Bu sonlarni toping.
\end{example}
\begin{solution}
$x$ — eng kichigi: $x + (x + 1) + (x + 2) = 72$, $\ 3x + 3 = 72$, $\ x = 23$. Sonlar: $23, 24, 25$.
\end{solution}
\begin{example}
Ota $40$, o'g'li $10$ yoshda. Necha yildan keyin ota o'g'lidan $3$ marta katta bo'ladi?
\end{example}
\begin{solution}
$40 + x = 3(10 + x)$, $\ x = 5$ yil.
\end{solution}
\begin{example}
Birinchi usta ishni $6$ soatda, ikkinchisi $3$ soatda bajaradi. Birgalikda ular ishni necha soatda bajaradi?
\end{example}
\begin{solution}
Butun ish — $1$. Unumdorliklar: $\frac{1}{6}$ va $\frac{1}{3}$ (ish/soat). $x$ soatda: $\frac{x}{6} + \frac{x}{3} = 1$, $\ \frac{x}{2} = 1$, $\ x = 2$ soat.
\end{solution}
\begin{example}
Velosipedchi $12$ km/soat tezlik bilan yo'lga chiqdi. $2$ soatdan keyin uning ortidan mototsiklchi $36$ km/soat tezlik bilan yo'lga chiqdi. Mototsiklchi velosipedchini necha soatda quvib yetadi?
\end{example}
\begin{solution}
$t$ soat — mototsiklchining yo'ldagi vaqti, velosipedchiniki $t + 2$. Masofalar teng: $36t = 12(t + 2)$, $\ 24t = 24$, $\ t = 1$ soat.
\end{solution}
\begin{example}[imtihon darajasi]
O'quvchilarni partalarga $2$ tadan o'tqazsak, $5$ o'quvchiga joy yetmaydi; $3$ tadan o'tqazsak, $4$ ta parta bo'sh qoladi. Sinfda nechta o'quvchi bor?
\end{example}
\begin{solution}
$x$ — partalar soni. O'quvchilar soni ikki usulda: $2x + 5 = 3(x - 4)$, $\ 2x + 5 = 3x - 12$, $\ x = 17$. O'quvchilar: $2 \cdot 17 + 5 = 39$. Tekshiruv: $3 \cdot 13 = 39$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: uchta ketma-ket natural sonning yig'indisi yetmish ikki. Iks — eng kichigi, keyingilari iks qo'shuv bir va iks qo'shuv ikki. Yig'indini ikki usulda yozamiz: uch iks qo'shuv uch — va yetmish ikki. Iks — yigirma uch. Sonlar: yigirma uch, yigirma to'rt, yigirma besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x$ — eng kichigi: $x$, $x + 1$, $x + 2$`, color: BLUE },
            {
              type: 'formula',
              latex: r`x + (x + 1) + (x + 2) = 72 \;\Rightarrow\; 3x = 69 \;\Rightarrow\; x = 23`,
            },
            { type: 'write', text: r`Javob: $23, 24, 25$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — darsning boshidagi ota va o'g'il. Tenglama tuzdik: qirq qo'shuv iks teng uch karra o'n qo'shuv iks. Uni o'zingiz yeching va javobni tanlang.`,
          board: [
            { type: 'write', text: r`2) $x$ yil — kutish vaqti`, color: BLUE },
            { type: 'formula', latex: r`40 + x = 3(10 + x)` },
          ],
          check: {
            question: r`Necha yildan keyin ota o'g'lidan $3$ marta katta bo'ladi?`,
            choices: [r`$5$ yil`, r`$10$ yil`, r`$15$ yil`, r`$20$ yil`],
            answerIndex: 0,
            explanation: r`$40 + x = 30 + 3x$, $\ 2x = 10$, $\ x = 5$. Tekshiruv: $45 = 3 \cdot 15$ ✓. ($20$ yildan keyin ota $2$ marta katta bo'ladi.)`,
          },
        },
        {
          say: r`Uchinchisi — ish masalasi. Birinchi usta ishni olti soatda, ikkinchisi uch soatda bajaradi. Butun ishni bir deb olamiz. Birinchisi bir soatda ishning oltidan birini, ikkinchisi uchdan birini bajaradi. Iks soatda birgalikda: iks bo'lingan olti qo'shuv iks bo'lingan uch — bu butun ish, bir. Iksning yarmi bir — iks ikki soat.`,
          board: [
            {
              type: 'write',
              text: r`3) Ish $= 1$; unumdorlik: $\frac{1}{6}$ va $\frac{1}{3}$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\frac{x}{6} + \frac{x}{3} = 1 \;\Rightarrow\; \frac{x}{2} = 1 \;\Rightarrow\; x = 2 \text{ soat}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — quvib yetish. Velosipedchi o'n ikki kilometr soatiga yo'lga chiqdi, ikki soatdan keyin ortidan mototsiklchi o'ttiz olti bilan chiqdi. Te — mototsiklchining yo'ldagi vaqti; velosipedchi ikki soat ko'p yurgan: te qo'shuv ikki. Quvib yetganda ikkalasining bosgan yo'li teng: o'ttiz olti te teng o'n ikki karra te qo'shuv ikki. Te — bir soat. Ikkalasi ham o'ttiz olti kilometr yurgan.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-7, -1], to: [7, -1], color: GRAY },
            { type: 'point', at: [-7, -1], label: 'Start' },
            { type: 'point', at: [-2.3, -1], label: '24 km' },
            { type: 'point', at: [7, -1], label: '36 km' },
            { type: 'line', from: [-7, 0], to: [7, 0], color: BLUE },
            { type: 'line', from: [-7, -2], to: [7, -2], color: RED },
            { type: 'write', text: r`4) Velosiped: $12(t + 2)$; mototsikl: $36t$`, color: BLUE },
            {
              type: 'formula',
              latex: r`36t = 12(t + 2) \;\Rightarrow\; 24t = 24 \;\Rightarrow\; t = 1 \text{ soat}`,
            },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. O'quvchilarni partalarga ikki tadan o'tqazsak, besh o'quvchiga joy yetmaydi; uch tadan o'tqazsak, to'rtta parta bo'sh qoladi. Iksni partalar soni deb olamiz. O'quvchilar sonini ikki usulda yozamiz: ikki iks qo'shuv besh — va uch karra iks ayiruv to'rt. Iksni toping, lekin savolga diqqat qiling: o'quvchilar soni so'ralyapti!`,
          board: [
            { type: 'write', text: r`5) $x$ — partalar soni`, color: BLUE },
            { type: 'formula', latex: r`2x + 5 = 3(x - 4)` },
          ],
          check: {
            question: r`Sinfda nechta o'quvchi bor?`,
            choices: ['$17$', '$39$', '$29$', '$51$'],
            answerIndex: 1,
            explanation: r`$2x + 5 = 3x - 12$, $\ x = 17$ — bu partalar soni. O'quvchilar: $2 \cdot 17 + 5 = 39$; tekshiruv: $3 \cdot (17 - 4) = 39$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Boshqa savolga javob berish: partalar masalasida $x = 17$ — partalar soni, so'ralgani esa o'quvchilar ($39$). Shuning uchun $x$ nimani bildirishini \emph{yozib qo'yamiz} va oxirida savolni qayta o'qiymiz.
\end{remark}
\begin{remark}[2-xato]
Birliklarni aralashtirish: tezlik km/soatda, vaqt esa daqiqada berilsa, «$60 \cdot 40 = 2400$ km» \emph{noto'g'ri}. Avval bir xil birlikka o'tkazamiz: $40$ daqiqa $= \frac{2}{3}$ soat, $\ 60 \cdot \frac{2}{3} = 40$ km.
\end{remark}
\begin{remark}[3-xato]
Ildizni ma'no bo'yicha tekshirmaslik: odamlar, partalar, buyumlar soni natural bo'lishi kerak; tezlik, yosh, narx — musbat. Masalan, $x = 7{,}5$ o'quvchi chiqsa — tenglama noto'g'ri tuzilgan.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — boshqa savolga javob berish. Partalar masalasida iks o'n yetti chiqdi, ko'pchilik shu yerda to'xtaydi. Lekin o'n yetti — partalar, so'ralgani esa o'quvchilar! Shuning uchun iks nima ekanini doim yozib qo'ying va oxirida savolni qayta o'qing.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x = 17$ — javob? ✗`, color: RED },
            {
              type: 'write',
              text: r`$x$ — partalar; so'ralgani — o'quvchilar: $39$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — birliklarni aralashtirish. Tezlik kilometr soatiga, vaqt esa daqiqada berilsa, ularni to'g'ridan-to'g'ri ko'paytirib bo'lmaydi. Avval bir xil birlikka o'tkazamiz: yigirma daqiqa — soatning uchdan biri. Uchinchi xato — ildizni ma'no bo'yicha tekshirmaslik. Yetti yarim o'quvchi yoki manfiy tezlik chiqsa, tenglamada xato bor.`,
          board: [
            {
              type: 'write',
              text: r`$20$ daq $= \frac{1}{3}$ soat, $\ 40$ daq $= \frac{2}{3}$ soat`,
              color: BLUE,
            },
            { type: 'box', color: BLUE },
            { type: 'write', text: r`$x = 7{,}5$ o'quvchi ✗ → tenglamani tekshir`, color: RED },
            { type: 'write', text: 'Soni — natural; tezlik, yosh, narx — musbat', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Poyezd soatiga oltmish kilometr tezlik bilan qirq daqiqa yurdi. U qancha yo'l bosdi? Birliklarga e'tibor bering.`,
          board: [
            {
              type: 'write',
              text: r`$v = 60$ km/soat, $\ t = 40$ daqiqa, $\ s = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$60$ km/soat tezlik bilan $40$ daqiqada bosib o'tilgan yo'l:`,
            choices: [r`$2400$ km`, r`$40$ km`, r`$90$ km`, r`$24$ km`],
            answerIndex: 1,
            explanation: r`$40$ daqiqa $= \frac{40}{60} = \frac{2}{3}$ soat, $\ s = 60 \cdot \frac{2}{3} = 40$ km. ($2400$ — daqiqani soatga o'tkazmaslik, $90 = 60 : \frac{2}{3}$ — ko'paytirish o'rniga bo'lish.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Noma'lumni tanlab, \emph{nimani} va qanday birlikda bildirishini yozamiz.
\item Qolgan kattaliklarni $x$ orqali ifodalaymiz; harakat, ish, narx masalalarida — jadval.
\item Bir kattalikni ikki xil ifodalab tenglaymiz: «jami», «masofa», «yosh», «ish».
\item Ildizni ma'no bo'yicha tekshiramiz va so'ralgan savolga javob beramiz.
\end{itemize}
\textbf{Keyingi mavzular:} tenglamalar sistemasi bilan masalalar (ikki noma'lum), kvadrat tenglamaga keladigan masalalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Masalani yechish uchun avval iksni tanlaymiz va nimani bildirishini yozamiz. Qolgan hamma narsani iks orqali ifodalaymiz — harakat va ish masalalarida jadval yordam beradi. Keyin bir kattalikni ikki xil yozib tenglaymiz. Yechgandan keyin javobni ma'no bo'yicha tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`1) $x$ — nima?  2) Hammasi $x$ orqali` },
            { type: 'write', text: '3) Bir kattalik — ikki ifoda → tenglama', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: '4) Yechish  5) Tekshirish va savolga javob' },
          ],
        },
        {
          say: r`Bu reja ikki noma'lumli masalalarda ham, keyinchalik kvadrat tenglamaga keladigan masalalarda ham xuddi shunday ishlaydi. Milliy sertifikatda matnli masalalar har yili bor — va ularning hammasi shu besh qadam bilan yechiladi. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: sistemalar bilan masalalar' },
            { type: 'write', text: 'Savolni oxirida qayta o‘qing!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
