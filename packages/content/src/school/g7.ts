import type { SkillDef } from '../gen/types';
import { poly, pN, sN, cv } from '../gen/text';
import { mc, num, opt, T } from './kit';

/** Same text in all three languages (pure formulas). */
const S = (s: string) => T(s, s, s);
/** Sympy form of a quadratic with coefficients [a, b, c]. */
const py = (c: number[]) => `${pN(c[0])}*x**2 ${sN(c[1])}*x ${sN(c[2])}`;
const lin = (a: number, b: number) => poly([a, 'x'], [b, '']);

// ───────────────────────────── Monomials and polynomials ─────────────────────────────
const polynomials: SkillDef = {
  id: 'g7-polynomials',
  title: T("Birhad va ko'phadlar", 'Одночлены и многочлены', 'Monomials and polynomials'),
  theory: T(
    "Birhad — sonlar, o'zgaruvchilar va ularning natural darajalari ko'paytmasi: $-3x^2y$, $5a$, $7$. Birhadning son ko'paytuvchisi — koeffitsiyent, o'zgaruvchilar daraja ko'rsatkichlari yig'indisi — birhadning darajasi ($-3x^2y$ ning darajasi $3$). Ko'phad — birhadlar yig'indisi: $4x^2-3x+1$. Harf qismi bir xil hadlar o'xshash hadlar deyiladi va ular koeffitsiyentlarni qo'shish orqali ixchamlanadi: $5x^2+2x^2=7x^2$. Ko'phadlarni qo'shish/ayirishda qavslar ochiladi (oldida minus bo'lsa, qavs ichidagi barcha ishoralar o'zgaradi) va o'xshash hadlar ixchamlanadi. Ko'phadni ko'phadga ko'paytirishda birinchisining har bir hadi ikkinchisining har bir hadiga ko'paytiriladi: $(x+2)(x-5)=x^2-5x+2x-10=x^2-3x-10$. Tipik xato: $-(2x-3)$ ni $-2x-3$ deb ochish (to'g'risi $-2x+3$) yoki $x\\cdot x=2x$ deb yozish (to'g'risi $x^2$). Ko'phadlar tenglamalar, qisqa ko'paytirish formulalari va ko'paytuvchilarga ajratishning asosi bo'lib, Milliy sertifikat testlarining deyarli har bir algebra masalasida uchraydi.",
    'Одночлен — произведение чисел, переменных и их натуральных степеней: $-3x^2y$, $5a$, $7$. Числовой множитель — коэффициент, сумма показателей степеней переменных — степень одночлена (степень $-3x^2y$ равна $3$). Многочлен — сумма одночленов: $4x^2-3x+1$. Члены с одинаковой буквенной частью называются подобными; их приводят, складывая коэффициенты: $5x^2+2x^2=7x^2$. При сложении и вычитании многочленов раскрывают скобки (если перед скобкой минус, все знаки в ней меняются) и приводят подобные. Чтобы умножить многочлен на многочлен, каждый член первого умножают на каждый член второго: $(x+2)(x-5)=x^2-5x+2x-10=x^2-3x-10$. Типичные ошибки: раскрыть $-(2x-3)$ как $-2x-3$ (верно $-2x+3$) или написать $x\\cdot x=2x$ (верно $x^2$). Многочлены — основа уравнений, формул сокращённого умножения и разложения на множители; они встречаются почти в каждой алгебраической задаче теста.',
    'A monomial is a product of numbers, variables and their natural powers: $-3x^2y$, $5a$, $7$. Its numeric factor is the coefficient, and the sum of the exponents is its degree (the degree of $-3x^2y$ is $3$). A polynomial is a sum of monomials: $4x^2-3x+1$. Terms with the same letter part are like terms; combine them by adding coefficients: $5x^2+2x^2=7x^2$. To add or subtract polynomials, remove brackets (a minus in front changes every sign inside) and combine like terms. To multiply two polynomials, multiply each term of the first by each term of the second: $(x+2)(x-5)=x^2-5x+2x-10=x^2-3x-10$. Typical mistakes: opening $-(2x-3)$ as $-2x-3$ (correct: $-2x+3$) or writing $x\\cdot x=2x$ (correct: $x^2$). Polynomials underlie equations, special products and factoring, and appear in almost every algebra problem of the exam.',
  ),
  templates: {
    easy: (r) => {
      const P = [r.nz(-6, 9), r.nz(-9, 9), r.nz(-9, 9)];
      const Q = [r.nz(-6, 9), r.nz(-9, 9), r.nz(-9, 9)];
      const minus = r.int(0, 1) === 1;
      const k = r.int(0, 2);
      const sg = minus ? -1 : 1;
      const R = P.map((p, i) => p + sg * (Q[i] as number));
      const ps = poly([P[0]!, 'x^2'], [P[1]!, 'x'], [P[2]!, '']);
      const qs = poly([Q[0]!, 'x^2'], [Q[1]!, 'x'], [Q[2]!, '']);
      const res = poly([R[0]!, 'x^2'], [R[1]!, 'x'], [R[2]!, '']);
      const expr = `${pN(ps)} ${minus ? '-' : '+'} ${pN(qs)}`;
      const what = [
        T('$x^2$ oldidagi koeffitsiyentini', 'коэффициент при $x^2$', 'the coefficient of $x^2$'),
        T('$x$ oldidagi koeffitsiyentini', 'коэффициент при $x$', 'the coefficient of $x$'),
        T('ozod hadini', 'свободный член', 'the constant term'),
      ][k]!;
      const v = R[k]!;
      return num(
        T(
          `Ifodani soddalashtiring: $${expr}$. Hosil bo'lgan ko'phadning ${what.uz} toping.`,
          `Упростите выражение $${expr}$ и найдите ${what.ru} полученного многочлена.`,
          `Simplify $${expr}$ and find ${what.en} of the result.`,
        ),
        v,
        [
          minus
            ? T(
                "Ikkinchi qavs oldida minus turibdi, shuning uchun qavsni ochganda uning ichidagi barcha ishoralar o'zgaradi.",
                'Перед второй скобкой стоит минус, поэтому при раскрытии все знаки в ней меняются.',
                'There is a minus before the second bracket, so every sign inside changes when it is removed.',
              )
            : T(
                "Qavslar oldida plyus turibdi, ularni ishoralarni o'zgartirmasdan ochamiz.",
                'Перед скобками плюс — раскрываем их, не меняя знаков.',
                'The brackets are preceded by plus, so remove them without changing signs.',
              ),
          T(
            `O'xshash hadlarni ixchamlaymiz: $${res}$.`,
            `Приводим подобные члены: $${res}$.`,
            `Combine like terms: $${res}$.`,
          ),
          T(`Javob: $${v}$.`, `Ответ: $${v}$.`, `Answer: $${v}$.`),
        ],
        [
          T('Avval qavslarni oching.', 'Сначала раскройте скобки.', 'First remove the brackets.'),
          T(
            "Faqat bir xil darajali hadlarni qo'shing (masalan, $x^2$ li hadlarni alohida).",
            'Складывайте только члены одной степени (например, отдельно члены с $x^2$).',
            'Add only terms of the same degree (for example, the $x^2$ terms separately).',
          ),
          minus
            ? T(
                `Ikkinchi ko'phad hadlarining ishorasini o'zgartiring: $${poly([-Q[0]!, 'x^2'], [-Q[1]!, 'x'], [-Q[2]!, ''])}$.`,
                `Поменяйте знаки членов второго многочлена: $${poly([-Q[0]!, 'x^2'], [-Q[1]!, 'x'], [-Q[2]!, ''])}$.`,
                `Change the signs of the second polynomial: $${poly([-Q[0]!, 'x^2'], [-Q[1]!, 'x'], [-Q[2]!, ''])}$.`,
              )
            : T(
                `Kerakli hadning koeffitsiyentlarini qo'shing: $${P[k]}${sN(Q[k])}$.`,
                `Сложите коэффициенты нужного члена: $${P[k]}${sN(Q[k])}$.`,
                `Add the coefficients of that term: $${P[k]}${sN(Q[k])}$.`,
              ),
        ],
        `expand(${py(P)} ${minus ? '-' : '+'} ${pN(py(Q))}).coeff(x, ${2 - k})`,
      );
    },
    medium: (r) => {
      const a = r.int(1, 5);
      const c = r.int(1, 5);
      const b = r.nz(-7, 7);
      const d = r.nz(-7, 7);
      const ac = a * c;
      const mid = a * d + b * c;
      const bd = b * d;
      const correct = poly([ac, 'x^2'], [mid, 'x'], [bd, '']);
      const dis = [
        poly([ac, 'x^2'], [bd, '']),
        poly([ac, 'x^2'], [-mid, 'x'], [bd, '']),
        poly([ac, 'x^2'], [a * d - b * c, 'x'], [bd, '']),
        poly([ac, 'x^2'], [mid, 'x'], [b + d, '']),
        poly([ac, 'x^2'], [mid, 'x'], [-bd, '']),
        poly([ac, 'x^2'], [a * d, 'x'], [bd, '']),
      ];
      const e = `${pN(lin(a, b))}(${lin(c, d)})`;
      return mc(
        T(
          `Ko'paytmani ko'phad shaklida yozing: $${e}$`,
          `Запишите произведение в виде многочлена: $${e}$`,
          `Write the product as a polynomial: $${e}$`,
        ),
        `$${correct}$`,
        dis.map((s) => `$${s}$`),
        [
          T(
            `Birinchi qavsning har bir hadini ikkinchi qavsning har bir hadiga ko'paytiramiz: $${poly([ac, 'x^2'], [a * d, 'x'])}${b * c < 0 ? ' - ' : ' + '}${cv(Math.abs(b * c), 'x')}${bd < 0 ? ' - ' : ' + '}${Math.abs(bd)}$.`,
            `Умножаем каждый член первой скобки на каждый член второй: $${poly([ac, 'x^2'], [a * d, 'x'])}${b * c < 0 ? ' - ' : ' + '}${cv(Math.abs(b * c), 'x')}${bd < 0 ? ' - ' : ' + '}${Math.abs(bd)}$.`,
            `Multiply each term of the first bracket by each term of the second: $${poly([ac, 'x^2'], [a * d, 'x'])}${b * c < 0 ? ' - ' : ' + '}${cv(Math.abs(b * c), 'x')}${bd < 0 ? ' - ' : ' + '}${Math.abs(bd)}$.`,
          ),
          T(
            `$x$ li hadlarni ixchamlaymiz: $${a * d} ${sN(b * c)} = ${mid}$, natija $${correct}$.`,
            `Приводим члены с $x$: $${a * d} ${sN(b * c)} = ${mid}$, получаем $${correct}$.`,
            `Combine the $x$ terms: $${a * d} ${sN(b * c)} = ${mid}$, giving $${correct}$.`,
          ),
        ],
        [
          T(
            "Har bir qavsdagi ikkala hadni ham hisobga oling — jami 4 ta ko'paytma bo'ladi.",
            'Учтите оба члена каждой скобки — всего получится 4 произведения.',
            'Use both terms of each bracket — there are 4 products in total.',
          ),
          T(
            `Ozod had: $${b}\\cdot ${d < 0 ? `${pN(d)}` : d} = ${bd}$.`,
            `Свободный член: $${b}\\cdot ${d < 0 ? `${pN(d)}` : d} = ${bd}$.`,
            `Constant term: $${b}\\cdot ${d < 0 ? `${pN(d)}` : d} = ${bd}$.`,
          ),
          T(
            `$x$ oldidagi koeffitsiyent: $${a}\\cdot ${d < 0 ? `${pN(d)}` : d} + ${b < 0 ? `${pN(b)}` : b}\\cdot ${c}$.`,
            `Коэффициент при $x$: $${a}\\cdot ${d < 0 ? `${pN(d)}` : d} + ${b < 0 ? `${pN(b)}` : b}\\cdot ${c}$.`,
            `Coefficient of $x$: $${a}\\cdot ${d < 0 ? `${pN(d)}` : d} + ${b < 0 ? `${pN(b)}` : b}\\cdot ${c}$.`,
          ),
        ],
        `expand((${a}*x ${sN(b)})*(${c}*x ${sN(d)})).subs(x, 2)`,
        String(4 * ac + 2 * mid + bd),
      );
    },
    hard: (r) => {
      const a = r.nz(-8, 8);
      const b = r.nz(-8, 8);
      const c = r.nz(-8, 8);
      const d = r.nz(-8, 8);
      const k = r.pick([-12, -11, -9, 11, 12, 15, 20, 25, 50]);
      const L1 = a + b - (c - d);
      const C0 = a * b + c * d;
      const v = L1 * k + C0;
      const e = `${pN(lin(1, a))}(${lin(1, b)}) -${pN(lin(1, c))}(${lin(1, -d)})`;
      const simp = poly([L1, 'x'], [C0, '']);
      return num(
        T(
          `Ifodani soddalashtiring va uning $x = ${k}$ dagi qiymatini toping: $${e}$`,
          `Упростите выражение и найдите его значение при $x = ${k}$: $${e}$`,
          `Simplify the expression and find its value at $x = ${k}$: $${e}$`,
        ),
        v,
        [
          T(
            `$(${lin(1, a)})(${lin(1, b)}) = ${poly([1, 'x^2'], [a + b, 'x'], [a * b, ''])}$, $(${lin(1, c)})(${lin(1, -d)}) = ${poly([1, 'x^2'], [c - d, 'x'], [-c * d, ''])}$.`,
            `$(${lin(1, a)})(${lin(1, b)}) = ${poly([1, 'x^2'], [a + b, 'x'], [a * b, ''])}$, $(${lin(1, c)})(${lin(1, -d)}) = ${poly([1, 'x^2'], [c - d, 'x'], [-c * d, ''])}$.`,
            `$(${lin(1, a)})(${lin(1, b)}) = ${poly([1, 'x^2'], [a + b, 'x'], [a * b, ''])}$, $(${lin(1, c)})(${lin(1, -d)}) = ${poly([1, 'x^2'], [c - d, 'x'], [-c * d, ''])}$.`,
          ),
          T(
            `Ayirganda $x^2$ lar qisqaradi: $${simp}$.`,
            `При вычитании $x^2$ сокращаются: $${simp}$.`,
            `Subtracting, the $x^2$ terms cancel: $${simp}$.`,
          ),
          T(
            `$x = ${k}$ da: $${L1}\\cdot ${pN(k)} ${sN(C0)} = ${v}$.`,
            `При $x = ${k}$: $${L1}\\cdot ${pN(k)} ${sN(C0)} = ${v}$.`,
            `At $x = ${k}$: $${L1}\\cdot ${pN(k)} ${sN(C0)} = ${v}$.`,
          ),
        ],
        [
          T(
            "Darhol qo'ymang — avval ifodani soddalashtirish qulayroq.",
            'Не подставляйте сразу — сначала удобнее упростить.',
            "Don't substitute right away — simplifying first is easier.",
          ),
          T(
            "Ikkala ko'paytmani ochib, ikkinchisini minus bilan oling.",
            'Раскройте оба произведения, второе возьмите со знаком минус.',
            'Expand both products and subtract the second one.',
          ),
          T(
            `Natija chiziqli: $${simp}$. Endi $x = ${k}$ ni qo'ying.`,
            `Получится линейное выражение $${simp}$. Подставьте $x = ${k}$.`,
            `The result is linear: $${simp}$. Now substitute $x = ${k}$.`,
          ),
        ],
        `expand((x ${sN(a)})*(x ${sN(b)}) - (x ${sN(c)})*(x -${pN(d)})).subs(x, ${k})`,
      );
    },
  },
};

// ───────────────────────────── Special products ─────────────────────────────
const specialProducts: SkillDef = {
  id: 'g7-special-products',
  title: T("Qisqa ko'paytirish formulalari", 'Формулы сокращённого умножения', 'Special products'),
  theory: T(
    "Qisqa ko'paytirish formulalari: $(a+b)^2=a^2+2ab+b^2$, $(a-b)^2=a^2-2ab+b^2$, $(a-b)(a+b)=a^2-b^2$, $(a+b)^3=a^3+3a^2b+3ab^2+b^3$, $a^3+b^3=(a+b)(a^2-ab+b^2)$, $a^3-b^3=(a-b)(a^2+ab+b^2)$. Ular qavslarni tez ochish va og'zaki hisoblash uchun ishlatiladi: $51^2=(50+1)^2=2500+100+1=2601$, $57\\cdot43=(50+7)(50-7)=2500-49=2451$. Muhim natijalar: $a^2+b^2=(a+b)^2-2ab$, $(a-b)^2=(a+b)^2-4ab$, $a^3+b^3=(a+b)^3-3ab(a+b)$. Misol: $a+b=5$, $ab=6$ bo'lsa, $a^2+b^2=25-12=13$. Tipik xato: $(a+b)^2=a^2+b^2$ deb yozish — o'rta had $2ab$ unutiladi; $(3x)^2$ ni $3x^2$ deb yozish (to'g'risi $9x^2$). Bu formulalar ko'paytuvchilarga ajratish, kasrlarni qisqartirish, kvadrat tenglamalar va Milliy sertifikatning «ifoda qiymatini toping» masalalarida doimo kerak bo'ladi.",
    'Формулы сокращённого умножения: $(a+b)^2=a^2+2ab+b^2$, $(a-b)^2=a^2-2ab+b^2$, $(a-b)(a+b)=a^2-b^2$, $(a+b)^3=a^3+3a^2b+3ab^2+b^3$, $a^3+b^3=(a+b)(a^2-ab+b^2)$, $a^3-b^3=(a-b)(a^2+ab+b^2)$. Они позволяют быстро раскрывать скобки и считать устно: $51^2=(50+1)^2=2500+100+1=2601$, $57\\cdot43=(50+7)(50-7)=2500-49=2451$. Важные следствия: $a^2+b^2=(a+b)^2-2ab$, $(a-b)^2=(a+b)^2-4ab$, $a^3+b^3=(a+b)^3-3ab(a+b)$. Пример: если $a+b=5$, $ab=6$, то $a^2+b^2=25-12=13$. Типичная ошибка: писать $(a+b)^2=a^2+b^2$, забывая удвоенное произведение $2ab$; писать $(3x)^2=3x^2$ (верно $9x^2$). Формулы нужны при разложении на множители, сокращении дробей, решении квадратных уравнений и в задачах «найдите значение выражения» на экзамене.',
    'Special products: $(a+b)^2=a^2+2ab+b^2$, $(a-b)^2=a^2-2ab+b^2$, $(a-b)(a+b)=a^2-b^2$, $(a+b)^3=a^3+3a^2b+3ab^2+b^3$, $a^3+b^3=(a+b)(a^2-ab+b^2)$, $a^3-b^3=(a-b)(a^2+ab+b^2)$. They let you expand quickly and compute mentally: $51^2=(50+1)^2=2500+100+1=2601$, $57\\cdot43=(50+7)(50-7)=2500-49=2451$. Useful consequences: $a^2+b^2=(a+b)^2-2ab$, $(a-b)^2=(a+b)^2-4ab$, $a^3+b^3=(a+b)^3-3ab(a+b)$. Example: if $a+b=5$ and $ab=6$, then $a^2+b^2=25-12=13$. Typical mistake: writing $(a+b)^2=a^2+b^2$ and forgetting the middle term $2ab$; writing $(3x)^2=3x^2$ (correct: $9x^2$). These formulas are needed for factoring, simplifying fractions, quadratic equations and "find the value of the expression" exam problems.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(1, 4);
      const b = r.nz(-9, 9);
      const A = a * a;
      const ax = a === 1 ? 'x' : `${cv(a, 'x')}`;
      if (r.int(0, 2) === 0) {
        const bb = Math.abs(b);
        const correct = poly([A, 'x^2'], [-bb * bb, '']);
        const e = `(${ax} - ${bb})(${ax} + ${bb})`;
        return mc(
          T(`Qavslarni oching: $${e}$`, `Раскройте скобки: $${e}$`, `Expand: $${e}$`),
          `$${correct}$`,
          [
            poly([A, 'x^2'], [bb * bb, '']),
            poly([A, 'x^2'], [-2 * a * bb, 'x'], [-bb * bb, '']),
            poly([a, 'x^2'], [-bb * bb, '']),
            poly([A, 'x^2'], [-2 * bb, '']),
            poly([A, 'x^2'], [2 * a * bb, 'x'], [bb * bb, '']),
          ].map((s) => `$${s}$`),
          [
            S(`$(a-b)(a+b) = a^2 - b^2$, $a = ${ax}$, $b = ${bb}$.`),
            S(`$(${ax})^2 - ${bb}^2 = ${correct}$.`),
          ],
          [
            T(
              "Bu ikki son ayirmasining ularning yig'indisiga ko'paytmasi.",
              'Это произведение разности двух выражений на их сумму.',
              'This is a difference times a sum of the same two terms.',
            ),
            S('$(a-b)(a+b) = a^2 - b^2$'),
            T(
              `$(${ax})^2 = ${poly([A, 'x^2'])}$ va $${bb}^2 = ${bb * bb}$.`,
              `$(${ax})^2 = ${poly([A, 'x^2'])}$ и $${bb}^2 = ${bb * bb}$.`,
              `$(${ax})^2 = ${poly([A, 'x^2'])}$ and $${bb}^2 = ${bb * bb}$.`,
            ),
          ],
          `expand((${a}*x - ${bb})*(${a}*x + ${bb})).subs(x, 3)`,
          String(9 * A - bb * bb),
        );
      }
      const correct = poly([A, 'x^2'], [2 * a * b, 'x'], [b * b, '']);
      const e = `${pN(lin(a, b))}^2`;
      return mc(
        T(`Qavslarni oching: $${e}$`, `Раскройте скобки: $${e}$`, `Expand: $${e}$`),
        `$${correct}$`,
        [
          poly([A, 'x^2'], [b * b, '']),
          poly([A, 'x^2'], [a * b, 'x'], [b * b, '']),
          poly([A, 'x^2'], [-2 * a * b, 'x'], [b * b, '']),
          poly([A, 'x^2'], [2 * a * b, 'x'], [-b * b, '']),
          poly([a, 'x^2'], [2 * a * b, 'x'], [b * b, '']),
          poly([A, 'x^2'], [2 * b, 'x'], [b * b, '']),
        ].map((s) => `$${s}$`),
        [
          S(
            `$(a${b < 0 ? '-' : '+'}b)^2 = a^2 ${b < 0 ? '-' : '+'} 2ab + b^2$, $a = ${ax}$, $b = ${Math.abs(b)}$.`,
          ),
          S(
            `$(${ax})^2 ${b < 0 ? '-' : '+'} 2\\cdot ${ax}\\cdot ${Math.abs(b)} + ${Math.abs(b)}^2 = ${correct}$.`,
          ),
        ],
        [
          T(
            'Ikkihadning kvadrati formulasini eslang.',
            'Вспомните формулу квадрата двучлена.',
            'Recall the square of a binomial.',
          ),
          T(
            "O'rta had — ikkilangan ko'paytma $2ab$; uni unutmang.",
            'Средний член — удвоенное произведение $2ab$; не забудьте его.',
            "The middle term is twice the product, $2ab$ — don't forget it.",
          ),
          T(
            `$2\\cdot ${ax}\\cdot ${Math.abs(b)} = ${cv(Math.abs(2 * a * b), 'x')}$.`,
            `$2\\cdot ${ax}\\cdot ${Math.abs(b)} = ${cv(Math.abs(2 * a * b), 'x')}$.`,
            `$2\\cdot ${ax}\\cdot ${Math.abs(b)} = ${cv(Math.abs(2 * a * b), 'x')}$.`,
          ),
        ],
        `expand((${a}*x ${sN(b)})**2).subs(x, 3)`,
        String(9 * A + 6 * a * b + b * b),
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const p = r.int(51, 89);
        const q = 100 - p;
        const v = p * p - q * q;
        return num(
          T(
            `Qulay usulda hisoblang: $${p}^2 - ${q}^2$`,
            `Вычислите удобным способом: $${p}^2 - ${q}^2$`,
            `Compute in a convenient way: $${p}^2 - ${q}^2$`,
          ),
          v,
          [S(`$${p}^2 - ${q}^2 = (${p} - ${q})(${p} + ${q})$`), S(`$= ${p - q}\\cdot 100 = ${v}$`)],
          [
            T(
              "Kvadratlar ayirmasi formulasini qo'llang.",
              'Примените формулу разности квадратов.',
              'Use the difference of squares.',
            ),
            S('$a^2 - b^2 = (a-b)(a+b)$'),
            T(
              `$${p} + ${q} = 100$ — bu juda qulay.`,
              `$${p} + ${q} = 100$ — это очень удобно.`,
              `$${p} + ${q} = 100$ — very convenient.`,
            ),
          ],
          `${p}**2 - ${q}**2`,
        );
      }
      if (kind === 1) {
        const k = r.int(1, 9);
        const plus = r.int(0, 1) === 1;
        const n = plus ? 100 + k : 100 - k;
        const v = n * n;
        return num(
          T(
            `Qisqa ko'paytirish formulasi yordamida hisoblang: $${n}^2$`,
            `Вычислите с помощью формулы сокращённого умножения: $${n}^2$`,
            `Use a special product to compute $${n}^2$.`,
          ),
          v,
          [
            S(
              `$${n}^2 = (100 ${plus ? '+' : '-'} ${k})^2 = 10000 ${plus ? '+' : '-'} 2\\cdot100\\cdot${k} + ${k}^2$`,
            ),
            S(`$= 10000 ${plus ? '+' : '-'} ${200 * k} + ${k * k} = ${v}$`),
          ],
          [
            T(
              `$${n}$ ni $100$ ga yaqin son sifatida yozing.`,
              `Запишите $${n}$ через $100$.`,
              `Write $${n}$ in terms of $100$.`,
            ),
            S(`$(a ${plus ? '+' : '-'} b)^2 = a^2 ${plus ? '+' : '-'} 2ab + b^2$`),
            S(`$a = 100,\\ b = ${k}$`),
          ],
          `${n}**2`,
        );
      }
      const k = r.int(2, 19);
      const v = 2500 - k * k;
      return num(
        T(
          `Qulay usulda hisoblang: $${50 + k}\\cdot ${50 - k}$`,
          `Вычислите удобным способом: $${50 + k}\\cdot ${50 - k}$`,
          `Compute in a convenient way: $${50 + k}\\cdot ${50 - k}$`,
        ),
        v,
        [
          S(`$${50 + k}\\cdot ${50 - k} = (50 + ${k})(50 - ${k}) = 50^2 - ${k}^2$`),
          S(`$= 2500 - ${k * k} = ${v}$`),
        ],
        [
          T(
            'Ikkala son qaysi «yumaloq» sondan teng uzoqlikda?',
            'От какого «круглого» числа оба числа равноудалены?',
            'Which round number are both factors equally far from?',
          ),
          T(
            `Ikkalasi ham $50$ dan $${k}$ ga farq qiladi.`,
            `Оба отличаются от $50$ на $${k}$.`,
            `Both differ from $50$ by $${k}$.`,
          ),
          S('$(a+b)(a-b) = a^2 - b^2$'),
        ],
        `${50 + k}*${50 - k}`,
      );
    },
    hard: (r) => {
      const x0 = r.nz(-7, 9);
      let y0 = r.nz(-7, 9);
      if (x0 === y0) y0 = x0 + 3;
      const s = x0 + y0;
      const p = x0 * y0;
      const kind = r.int(0, 2);
      const sp = s < 0 ? `${pN(s)}` : String(s);
      const data = [
        {
          ask: 'a^2 + b^2',
          v: s * s - 2 * p,
          f: `(a+b)^2 - 2ab = ${sp}^2 - 2\\cdot ${pN(p)}`,
          ver: 'r[0][0]**2 + r[0][1]**2',
          h: T(
            '$(a+b)^2$ ni oching — unda $a^2+b^2$ qatnashadi.',
            'Раскройте $(a+b)^2$ — там есть $a^2+b^2$.',
            'Expand $(a+b)^2$ — it contains $a^2+b^2$.',
          ),
          id: 'a^2 + b^2 = (a+b)^2 - 2ab',
        },
        {
          ask: '(a - b)^2',
          v: s * s - 4 * p,
          f: `(a+b)^2 - 4ab = ${sp}^2 - 4\\cdot ${pN(p)}`,
          ver: '(r[0][0] - r[0][1])**2',
          h: T(
            "$(a-b)^2$ va $(a+b)^2$ faqat o'rta had bilan farq qiladi.",
            '$(a-b)^2$ и $(a+b)^2$ отличаются только средним членом.',
            '$(a-b)^2$ and $(a+b)^2$ differ only in the middle term.',
          ),
          id: '(a-b)^2 = (a+b)^2 - 4ab',
        },
        {
          ask: 'a^3 + b^3',
          v: s ** 3 - 3 * p * s,
          f: `(a+b)^3 - 3ab(a+b) = ${sp}^3 - 3\\cdot ${pN(p)}\\cdot ${sp}`,
          ver: 'r[0][0]**3 + r[0][1]**3',
          h: T(
            '$(a+b)^3$ ni oching va $a^3+b^3$ ni ajrating.',
            'Раскройте $(a+b)^3$ и выделите $a^3+b^3$.',
            'Expand $(a+b)^3$ and isolate $a^3+b^3$.',
          ),
          id: 'a^3 + b^3 = (a+b)^3 - 3ab(a+b)',
        },
      ][kind]!;
      return num(
        T(
          `$a + b = ${s}$ va $ab = ${p}$ bo'lsa, $${data.ask}$ ning qiymatini toping.`,
          `Известно, что $a + b = ${s}$ и $ab = ${p}$. Найдите $${data.ask}$.`,
          `Given $a + b = ${s}$ and $ab = ${p}$, find $${data.ask}$.`,
        ),
        data.v,
        [
          T(`Formula: $${data.id}$.`, `Формула: $${data.id}$.`, `Identity: $${data.id}$.`),
          S(`$${data.ask} = ${data.f} = ${data.v}$`),
        ],
        [
          T(
            `$a$ va $b$ ni alohida topish shart emas — ifodani $a+b = ${s}$ va $ab = ${p}$ orqali yozing.`,
            `Не нужно находить $a$ и $b$ по отдельности — выразите всё через $a+b = ${s}$ и $ab = ${p}$.`,
            `No need to find $a$ and $b$ separately — express everything via $a+b = ${s}$ and $ab = ${p}$.`,
          ),
          data.h,
          S(`$${data.id}$`),
        ],
        `(lambda r: ${data.ver})(solve([x + y -${pN(s)}, x*y -${pN(p)}], [x, y]))`,
      );
    },
  },
};

// ───────────────────────────── Factoring ─────────────────────────────
const gcdInt = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcdInt(b, a % b));

const factoring: SkillDef = {
  id: 'g7-factoring',
  title: T("Ko'paytuvchilarga ajratish", 'Разложение на множители', 'Factoring'),
  theory: T(
    "Ko'phadni ko'paytuvchilarga ajratish — uni bir nechta ko'phadlar ko'paytmasi shaklida yozish. Asosiy usullar: 1) umumiy ko'paytuvchini qavsdan tashqariga chiqarish: $6x^2+9x=3x(2x+3)$; 2) guruhlash: $ax+ay+bx+by=a(x+y)+b(x+y)=(x+y)(a+b)$; 3) qisqa ko'paytirish formulalari: $x^2-25=(x-5)(x+5)$, $x^2-6x+9=(x-3)^2$; 4) kvadrat uchhad $x^2+px+q$ ni $(x+m)(x+n)$ ko'rinishida yozish, bunda $m+n=p$, $mn=q$: $x^2+5x+6=(x+2)(x+3)$. Tekshirish: qavslarni ochib, dastlabki ko'phad hosil bo'lishini ko'ring. Misol: $87^2-2\\cdot87\\cdot77+77^2=(87-77)^2=100$. Tipik xatolar: umumiy ko'paytuvchini to'liq chiqarmaslik ($6x^2+9x=3(2x^2+3x)$ — hali $x$ qoldi) va ishoralarda adashish: $x^2-x-6=(x-3)(x+2)$, $(x+3)(x-2)$ emas. Ko'paytuvchilarga ajratish kasrlarni qisqartirish, tenglamalarni yechish ($ab=0$ bo'lsa $a=0$ yoki $b=0$) va murakkab ifodalarni hisoblashda qo'llaniladi.",
    'Разложить многочлен на множители — записать его в виде произведения многочленов. Основные способы: 1) вынесение общего множителя за скобки: $6x^2+9x=3x(2x+3)$; 2) группировка: $ax+ay+bx+by=a(x+y)+b(x+y)=(x+y)(a+b)$; 3) формулы сокращённого умножения: $x^2-25=(x-5)(x+5)$, $x^2-6x+9=(x-3)^2$; 4) квадратный трёхчлен $x^2+px+q$ записывают как $(x+m)(x+n)$, где $m+n=p$, $mn=q$: $x^2+5x+6=(x+2)(x+3)$. Проверка: раскройте скобки и получите исходный многочлен. Пример: $87^2-2\\cdot87\\cdot77+77^2=(87-77)^2=100$. Типичные ошибки: выносить общий множитель не полностью ($6x^2+9x=3(2x^2+3x)$ — остался $x$) и путать знаки: $x^2-x-6=(x-3)(x+2)$, а не $(x+3)(x-2)$. Разложение применяют для сокращения дробей, решения уравнений (если $ab=0$, то $a=0$ или $b=0$) и вычисления сложных выражений.',
    'Factoring a polynomial means writing it as a product of polynomials. Main methods: 1) taking out a common factor: $6x^2+9x=3x(2x+3)$; 2) grouping: $ax+ay+bx+by=a(x+y)+b(x+y)=(x+y)(a+b)$; 3) special products: $x^2-25=(x-5)(x+5)$, $x^2-6x+9=(x-3)^2$; 4) writing a trinomial $x^2+px+q$ as $(x+m)(x+n)$ with $m+n=p$, $mn=q$: $x^2+5x+6=(x+2)(x+3)$. Check by expanding back to the original polynomial. Example: $87^2-2\\cdot87\\cdot77+77^2=(87-77)^2=100$. Typical mistakes: not taking out the whole common factor ($6x^2+9x=3(2x^2+3x)$ still has an $x$ inside) and sign errors: $x^2-x-6=(x-3)(x+2)$, not $(x+3)(x-2)$. Factoring is used to simplify fractions, solve equations (if $ab=0$ then $a=0$ or $b=0$) and evaluate complicated expressions.',
  ),
  templates: {
    easy: (r) => {
      const g = r.int(2, 9);
      const u = r.int(1, 5);
      let v = r.nz(-9, 9);
      while (gcdInt(u, v) !== 1) v = r.nz(-9, 9);
      const e = poly([g * u, 'x^2'], [g * v, 'x']);
      const inner = lin(u, v);
      const correct = `${g}x(${inner})`;
      return mc(
        T(
          `Umumiy ko'paytuvchini qavsdan tashqariga chiqaring: $${e}$`,
          `Вынесите общий множитель за скобки: $${e}$`,
          `Factor out the greatest common factor: $${e}$`,
        ),
        `$${correct}$`,
        [
          `${g}x(${lin(u, -v)})`,
          `x(${poly([u, 'x'], [g * v, ''])})`,
          `${g}(${lin(u, v)})`,
          `${g}x(${poly([v, 'x'], [u, ''])})`,
          `${2 * g}x(${inner})`,
        ].map((s) => `$${s}$`),
        [
          T(
            `Koeffitsiyentlar $${g * u}$ va $${g * v}$ ning EKUBi $${g}$; ikkala hadda ham $x$ bor.`,
            `НОД коэффициентов $${g * u}$ и $${g * v}$ равен $${g}$; в обоих членах есть $x$.`,
            `The GCD of $${g * u}$ and $${g * v}$ is $${g}$, and both terms contain $x$.`,
          ),
          T(
            `Har bir hadni $${cv(g, 'x')}$ ga bo'lamiz: $${correct}$.`,
            `Делим каждый член на $${cv(g, 'x')}$: $${correct}$.`,
            `Divide each term by $${cv(g, 'x')}$: $${correct}$.`,
          ),
        ],
        [
          T(
            'Ikkala had uchun umumiy son va harfni toping.',
            'Найдите общий числовой и буквенный множитель.',
            'Find the common number and letter of both terms.',
          ),
          T(
            `Umumiy ko'paytuvchi: $${cv(g, 'x')}$.`,
            `Общий множитель: $${cv(g, 'x')}$.`,
            `The common factor is $${cv(g, 'x')}$.`,
          ),
          T(
            'Javobni qavslarni ochib tekshiring.',
            'Проверьте ответ, раскрыв скобки.',
            'Check by expanding.',
          ),
        ],
        `(${g * u}*x**2 ${sN(g * v)}*x).subs(x, 2)`,
        String(2 * g * (2 * u + v)),
      );
    },
    medium: (r) => {
      let p = r.nz(-9, 9);
      let q = r.nz(-9, 9);
      while (Math.abs(p) === Math.abs(q)) q = r.nz(-9, 9);
      if (p > q) [p, q] = [q, p];
      const e = poly([1, 'x^2'], [p + q, 'x'], [p * q, '']);
      const f = (m: number, n: number) => `${pN(lin(1, m))}(${lin(1, n)})`;
      const correct = f(p, q);
      return mc(
        T(`Ko'paytuvchilarga ajrating: $${e}$`, `Разложите на множители: $${e}$`, `Factor: $${e}$`),
        `$${correct}$`,
        [f(-p, -q), f(p, -q), f(-p, q), f(p + q, 1), f(p * q, 1)].map((s) => `$${s}$`),
        [
          T(
            `Ko'paytmasi $${p * q}$, yig'indisi $${p + q}$ bo'lgan ikki sonni izlaymiz: $${p}$ va $${q}$.`,
            `Ищем два числа с произведением $${p * q}$ и суммой $${p + q}$: $${p}$ и $${q}$.`,
            `Look for two numbers with product $${p * q}$ and sum $${p + q}$: $${p}$ and $${q}$.`,
          ),
          T(
            `Demak, $${e} = ${correct}$ (tekshirish: qavslarni oching).`,
            `Значит, $${e} = ${correct}$ (проверка: раскройте скобки).`,
            `So $${e} = ${correct}$ (check by expanding).`,
          ),
        ],
        [
          S('$(x+m)(x+n) = x^2 + (m+n)x + mn$'),
          T(
            `$mn = ${p * q}$ va $m + n = ${p + q}$ bo'lishi kerak.`,
            `Нужно $mn = ${p * q}$ и $m + n = ${p + q}$.`,
            `You need $mn = ${p * q}$ and $m + n = ${p + q}$.`,
          ),
          T(
            `$${p * q}$ ning bo'luvchilari juftlarini ishoralari bilan sinab ko'ring.`,
            `Переберите пары делителей $${p * q}$ с учётом знаков.`,
            `Try factor pairs of $${p * q}$, paying attention to signs.`,
          ),
        ],
        `factor(x**2 ${sN(p + q)}*x ${sN(p * q)}).subs(x, 10)`,
        String((10 + p) * (10 + q)),
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 2) {
        const a = r.int(41, 99);
        const b = a - r.pick([5, 10, 20, 30]);
        const v = (a - b) ** 2;
        return num(
          T(
            `Hisoblang: $${a}^2 - 2\\cdot ${a}\\cdot ${b} + ${b}^2$`,
            `Вычислите: $${a}^2 - 2\\cdot ${a}\\cdot ${b} + ${b}^2$`,
            `Compute $${a}^2 - 2\\cdot ${a}\\cdot ${b} + ${b}^2$.`,
          ),
          v,
          [
            T(
              `Ifoda $a^2 - 2ab + b^2 = (a-b)^2$ ko'rinishida, $a = ${a}$, $b = ${b}$.`,
              `Выражение имеет вид $a^2 - 2ab + b^2 = (a-b)^2$, $a = ${a}$, $b = ${b}$.`,
              `The expression is $a^2 - 2ab + b^2 = (a-b)^2$ with $a = ${a}$, $b = ${b}$.`,
            ),
            S(`$(${a} - ${b})^2 = ${a - b}^2 = ${v}$`),
          ],
          [
            T(
              "Har bir sonni alohida kvadratga ko'tarmang.",
              'Не возводите каждое число в квадрат отдельно.',
              "Don't square each number separately.",
            ),
            T(
              "Ifoda qaysi formulaga o'xshaydi?",
              'На какую формулу похоже выражение?',
              'Which identity does it look like?',
            ),
            S('$a^2 - 2ab + b^2 = (a-b)^2$'),
          ],
          `${a}**2 - 2*${a}*${b} + ${b}**2`,
        );
      }
      const x0 = r.nz(-6, 9);
      let y0 = r.nz(-6, 9);
      if (x0 === y0) y0 = x0 - 2 || 1;
      if (kind === 0) {
        const d = x0 - y0;
        const p = x0 * y0;
        const v = p * d;
        return num(
          T(
            `$x - y = ${d}$ va $xy = ${p}$ bo'lsa, $x^2y - xy^2$ ning qiymatini toping.`,
            `Известно, что $x - y = ${d}$ и $xy = ${p}$. Найдите $x^2y - xy^2$.`,
            `Given $x - y = ${d}$ and $xy = ${p}$, find $x^2y - xy^2$.`,
          ),
          v,
          [
            T(
              `Umumiy ko'paytuvchi $xy$ ni chiqaramiz: $x^2y - xy^2 = xy(x - y)$.`,
              `Выносим общий множитель $xy$: $x^2y - xy^2 = xy(x - y)$.`,
              `Factor out $xy$: $x^2y - xy^2 = xy(x - y)$.`,
            ),
            S(`$= ${p}\\cdot ${pN(d)} = ${v}$`),
          ],
          [
            T(
              `$x$ va $y$ ni topish shart emas — $x - y = ${d}$ va $xy = ${p}$ yetarli.`,
              `Находить $x$ и $y$ не нужно — достаточно $x - y = ${d}$ и $xy = ${p}$.`,
              `You don't need $x$ and $y$ themselves — $x - y = ${d}$ and $xy = ${p}$ are enough.`,
            ),
            T(
              "$x^2y$ va $xy^2$ hadlarida qanday umumiy ko'paytuvchi bor?",
              'Какой общий множитель у членов $x^2y$ и $xy^2$?',
              'What factor do the terms $x^2y$ and $xy^2$ share?',
            ),
            S(`$x^2y - xy^2 = xy(x-y) = ${p}\\cdot ${pN(d)}$`),
          ],
          `(lambda r: r[0][0]**2*r[0][1] - r[0][0]*r[0][1]**2)(solve([x - y -${pN(d)}, x*y -${pN(p)}], [x, y]))`,
        );
      }
      const s = x0 + y0;
      const p = x0 * y0;
      const v = p * (s * s - 2 * p);
      return num(
        T(
          `$x + y = ${s}$ va $xy = ${p}$ bo'lsa, $x^3y + xy^3$ ning qiymatini toping.`,
          `Известно, что $x + y = ${s}$ и $xy = ${p}$. Найдите $x^3y + xy^3$.`,
          `Given $x + y = ${s}$ and $xy = ${p}$, find $x^3y + xy^3$.`,
        ),
        v,
        [
          T(
            `Umumiy ko'paytuvchini chiqaramiz: $x^3y + xy^3 = xy(x^2 + y^2)$.`,
            `Выносим общий множитель: $x^3y + xy^3 = xy(x^2 + y^2)$.`,
            `Factor: $x^3y + xy^3 = xy(x^2 + y^2)$.`,
          ),
          S(
            `$x^2 + y^2 = (x+y)^2 - 2xy = ${s * s} - ${2 * p < 0 ? `${pN(2 * p)}` : 2 * p} = ${s * s - 2 * p}$`,
          ),
          S(`$xy(x^2+y^2) = ${p}\\cdot ${s * s - 2 * p} = ${v}$`),
        ],
        [
          T(
            `Avval umumiy ko'paytuvchi $xy = ${p}$ ni chiqaring.`,
            `Сначала вынесите общий множитель $xy = ${p}$.`,
            `First take out the common factor $xy = ${p}$.`,
          ),
          T(
            `Qavs ichida $x^2+y^2$ qoladi; uni $x + y = ${s}$ va $xy$ orqali ifodalang.`,
            `В скобках останется $x^2+y^2$; выразите его через $x + y = ${s}$ и $xy$.`,
            `What remains in brackets is $x^2+y^2$; express it through $x + y = ${s}$ and $xy$.`,
          ),
          S(`$x^2+y^2 = (x+y)^2 - 2xy = ${pN(s)}^2 - 2\\cdot ${pN(p)}$`),
        ],
        `(lambda r: r[0][0]**3*r[0][1] + r[0][0]*r[0][1]**3)(solve([x + y -${pN(s)}, x*y -${pN(p)}], [x, y]))`,
      );
    },
  },
};

// ───────────────────────────── Geometry basics ─────────────────────────────
const geomBasics: SkillDef = {
  id: 'g7-geom-basics',
  title: T(
    "Nuqta, to'g'ri chiziq, kesma, burchak",
    'Точка, прямая, отрезок, угол',
    'Points, lines, segments, angles',
  ),
  theory: T(
    "Geometriyaning asosiy figuralari: nuqta, to'g'ri chiziq, nur va kesma. Kesma uzunligi o'lchanadi; agar $B$ nuqta $A$ va $C$ orasida yotsa, $AC=AB+BC$. Kesmaning o'rtasi uni ikkita teng qismga bo'ladi. Burchak — bir nuqtadan chiqqan ikki nur. Yoyiq burchak $180^\\circ$, to'g'ri burchak $90^\\circ$, o'tkir burchak $90^\\circ$ dan kichik, o'tmas burchak $90^\\circ$ dan katta. Qo'shni burchaklar (bitta tomoni umumiy, qolgan ikkitasi bitta to'g'ri chiziq hosil qiladi) yig'indisi $180^\\circ$. Vertikal burchaklar teng. Burchak bissektrisasi burchakni teng ikkiga bo'ladi. Misol: qo'shni burchaklardan biri ikkinchisidan $40^\\circ$ katta bo'lsa, $x+(x+40^\\circ)=180^\\circ$, $x=70^\\circ$, katta burchak $110^\\circ$. Tipik xato: vertikal burchaklarni qo'shni deb hisoblab, yig'indini $180^\\circ$ ga tenglash, yoki nuqtalar tartibini (qaysi nuqta o'rtada) hisobga olmaslik. Bu tushunchalar barcha keyingi geometriya mavzularining poydevori.",
    'Основные фигуры геометрии: точка, прямая, луч и отрезок. Длину отрезка измеряют; если точка $B$ лежит между $A$ и $C$, то $AC=AB+BC$. Середина отрезка делит его на две равные части. Угол — фигура из двух лучей с общим началом. Развёрнутый угол равен $180^\\circ$, прямой — $90^\\circ$, острый меньше $90^\\circ$, тупой больше $90^\\circ$. Смежные углы (одна сторона общая, две другие образуют прямую) в сумме дают $180^\\circ$. Вертикальные углы равны. Биссектриса делит угол пополам. Пример: если один из смежных углов на $40^\\circ$ больше другого, то $x+(x+40^\\circ)=180^\\circ$, $x=70^\\circ$, больший угол $110^\\circ$. Типичные ошибки: считать вертикальные углы смежными и приравнивать их сумму к $180^\\circ$; не учитывать порядок точек на прямой (какая точка лежит между). Эти понятия — фундамент всей дальнейшей геометрии.',
    'The basic figures of geometry are the point, line, ray and segment. If point $B$ lies between $A$ and $C$, then $AC=AB+BC$. The midpoint of a segment splits it into two equal parts. An angle is formed by two rays from a common point. A straight angle is $180^\\circ$, a right angle $90^\\circ$, an acute angle is less than $90^\\circ$ and an obtuse angle is more than $90^\\circ$. Adjacent (linear-pair) angles share a side and their other sides form a line, so they add up to $180^\\circ$. Vertical angles are equal. An angle bisector splits an angle in half. Example: if one of two adjacent angles is $40^\\circ$ larger than the other, $x+(x+40^\\circ)=180^\\circ$, so $x=70^\\circ$ and the larger angle is $110^\\circ$. Typical mistakes: treating vertical angles as adjacent and setting their sum to $180^\\circ$, or ignoring the order of points on a line (which one is in between). These ideas are the foundation of all later geometry.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(12, 168);
      const v = 180 - a;
      return num(
        T(
          `Qo'shni burchaklardan biri $${a}^\\circ$ ga teng. Ikkinchi burchakni toping (gradusda).`,
          `Один из смежных углов равен $${a}^\\circ$. Найдите другой угол (в градусах).`,
          `One of two adjacent (linear-pair) angles is $${a}^\\circ$. Find the other angle in degrees.`,
        ),
        v,
        [
          T(
            "Qo'shni burchaklar yig'indisi $180^\\circ$.",
            'Сумма смежных углов равна $180^\\circ$.',
            'Adjacent angles add up to $180^\\circ$.',
          ),
          S(`$180^\\circ - ${a}^\\circ = ${v}^\\circ$`),
        ],
        [
          T(
            "Qo'shni burchaklarning tashqi tomonlari qanday chiziq hosil qiladi?",
            'Какую линию образуют внешние стороны смежных углов?',
            'What do the outer sides of adjacent angles form?',
          ),
          T(
            "Ular yoyiq burchakni, ya'ni $180^\\circ$ ni tashkil qiladi.",
            'Они образуют развёрнутый угол, то есть $180^\\circ$.',
            'They form a straight angle, i.e. $180^\\circ$.',
          ),
          S(`$180 - ${a}$`),
        ],
        `180 - ${a}`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = 2 * r.int(5, 60);
        const big = (180 + k) / 2;
        return num(
          T(
            `Qo'shni burchaklardan biri ikkinchisidan $${k}^\\circ$ ga katta. Katta burchakni toping.`,
            `Один из смежных углов на $${k}^\\circ$ больше другого. Найдите больший угол.`,
            `One of two adjacent angles is $${k}^\\circ$ larger than the other. Find the larger angle.`,
          ),
          big,
          [
            T(
              `Kichik burchak $x$, katta $x + ${k}$: $x + x + ${k} = 180$.`,
              `Меньший угол $x$, больший $x + ${k}$: $x + x + ${k} = 180$.`,
              `Let the smaller be $x$, the larger $x + ${k}$: $x + x + ${k} = 180$.`,
            ),
            S(`$2x = ${180 - k}$, $x = ${(180 - k) / 2}$, $x + ${k} = ${big}$`),
          ],
          [
            T(
              "Qo'shni burchaklar yig'indisini eslang.",
              'Вспомните сумму смежных углов.',
              'Recall the sum of adjacent angles.',
            ),
            T(
              'Kichik burchakni $x$ deb belgilang.',
              'Обозначьте меньший угол через $x$.',
              'Call the smaller angle $x$.',
            ),
            S(`$2x + ${k} = 180$`),
          ],
          `solve(Eq(x + x + ${k}, 180), x)[0] + ${k}`,
        );
      }
      if (kind === 1) {
        const pair = r.pick([
          [1, 2],
          [1, 3],
          [1, 5],
          [2, 3],
          [3, 7],
          [4, 5],
          [1, 4],
          [2, 7],
          [5, 7],
          [7, 8],
          [1, 8],
          [4, 11],
        ]);
        const [m, n] = pair as [number, number];
        const unit = 180 / (m + n);
        const v = n * unit;
        return num(
          T(
            `Qo'shni burchaklar $${m}:${n}$ nisbatda. Katta burchakni toping.`,
            `Смежные углы относятся как $${m}:${n}$. Найдите больший угол.`,
            `Two adjacent angles are in the ratio $${m}:${n}$. Find the larger angle.`,
          ),
          v,
          [
            T(
              `Burchaklar $${cv(m, 'k')}$ va $${cv(n, 'k')}$: $${cv(m + n, 'k')} = 180^\\circ$, $k = ${unit}^\\circ$.`,
              `Углы $${cv(m, 'k')}$ и $${cv(n, 'k')}$: $${cv(m + n, 'k')} = 180^\\circ$, $k = ${unit}^\\circ$.`,
              `The angles are $${cv(m, 'k')}$ and $${cv(n, 'k')}$: $${cv(m + n, 'k')} = 180^\\circ$, $k = ${unit}^\\circ$.`,
            ),
            S(`$${n}\\cdot ${unit}^\\circ = ${v}^\\circ$`),
          ],
          [
            T(
              `Burchaklarni $${cv(m, 'k')}$ va $${cv(n, 'k')}$ deb belgilang.`,
              `Обозначьте углы как $${cv(m, 'k')}$ и $${cv(n, 'k')}$.`,
              `Write the angles as $${cv(m, 'k')}$ and $${cv(n, 'k')}$.`,
            ),
            T(
              `Ularning yig'indisi $180^\\circ$.`,
              `Их сумма равна $180^\\circ$.`,
              `Their sum is $180^\\circ$.`,
            ),
            S(`$k = 180 : ${m + n}$`),
          ],
          `180*${n}/(${m}+${n})`,
        );
      }
      const sum = 2 * r.int(10, 85);
      const v = 180 - sum / 2;
      return num(
        T(
          `Ikki to'g'ri chiziq kesishganda hosil bo'lgan ikkita vertikal burchakning yig'indisi $${sum}^\\circ$. Qolgan burchaklardan birini toping.`,
          `Сумма двух вертикальных углов, образованных при пересечении двух прямых, равна $${sum}^\\circ$. Найдите один из остальных углов.`,
          `Two intersecting lines form two vertical angles whose sum is $${sum}^\\circ$. Find one of the other angles.`,
        ),
        v,
        [
          T(
            `Vertikal burchaklar teng: har biri $${sum}^\\circ : 2 = ${sum / 2}^\\circ$.`,
            `Вертикальные углы равны: каждый $${sum}^\\circ : 2 = ${sum / 2}^\\circ$.`,
            `Vertical angles are equal: each is $${sum}^\\circ / 2 = ${sum / 2}^\\circ$.`,
          ),
          T(
            `Qolgan burchak unga qo'shni: $180^\\circ - ${sum / 2}^\\circ = ${v}^\\circ$.`,
            `Остальной угол смежен с ним: $180^\\circ - ${sum / 2}^\\circ = ${v}^\\circ$.`,
            `The other angle is adjacent to it: $180^\\circ - ${sum / 2}^\\circ = ${v}^\\circ$.`,
          ),
        ],
        [
          T(
            'Vertikal burchaklar haqida nima bilasiz?',
            'Что вы знаете о вертикальных углах?',
            'What do you know about vertical angles?',
          ),
          T(
            `Har bir vertikal burchak $${sum / 2}^\\circ$.`,
            `Каждый вертикальный угол равен $${sum / 2}^\\circ$.`,
            `Each vertical angle is $${sum / 2}^\\circ$.`,
          ),
          T(
            "Endi qo'shni burchakni toping.",
            'Теперь найдите смежный угол.',
            'Now find the adjacent angle.',
          ),
        ],
        `180 - ${sum}/2`,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      if (kind === 2) {
        const a = 2 * r.int(10, 80);
        const v = 180 - a / 2;
        return num(
          T(
            `$\\angle AOB$ va $\\angle BOC$ qo'shni burchaklar, $\\angle AOB = ${a}^\\circ$. $OM$ — $\\angle AOB$ ning bissektrisasi. $\\angle MOC$ ni toping.`,
            `$\\angle AOB$ и $\\angle BOC$ — смежные, $\\angle AOB = ${a}^\\circ$. $OM$ — биссектриса $\\angle AOB$. Найдите $\\angle MOC$.`,
            `$\\angle AOB$ and $\\angle BOC$ are adjacent angles with $\\angle AOB = ${a}^\\circ$. $OM$ bisects $\\angle AOB$. Find $\\angle MOC$.`,
          ),
          v,
          [
            S(
              `$\\angle BOC = 180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$, $\\angle MOB = ${a}^\\circ : 2 = ${a / 2}^\\circ$`,
            ),
            S(
              `$\\angle MOC = \\angle MOB + \\angle BOC = ${a / 2}^\\circ + ${180 - a}^\\circ = ${v}^\\circ$`,
            ),
          ],
          [
            T(
              "Chizma chizing: $OA$ va $OC$ bitta to'g'ri chiziqda yotadi.",
              'Сделайте чертёж: $OA$ и $OC$ лежат на одной прямой.',
              'Draw it: $OA$ and $OC$ lie on one line.',
            ),
            T(
              '$\\angle BOC$ va $\\angle MOB$ ni alohida toping.',
              'Найдите отдельно $\\angle BOC$ и $\\angle MOB$.',
              'Find $\\angle BOC$ and $\\angle MOB$ separately.',
            ),
            T(
              "$\\angle MOC$ — ular yig'indisi.",
              '$\\angle MOC$ — их сумма.',
              '$\\angle MOC$ is their sum.',
            ),
          ],
          `${a}/2 + (180 - ${a})`,
        );
      }
      const a = r.int(6, 30);
      const b = r.int(4, 24);
      if (kind === 0) {
        const v = (a + b) / 2;
        return num(
          T(
            `$A$, $B$, $C$ nuqtalar bitta to'g'ri chiziqda shu tartibda yotadi. $AB = ${a}$ sm, $BC = ${b}$ sm. $M$ — $AB$ ning, $N$ — $BC$ ning o'rtasi. $MN$ ni toping (sm).`,
            `Точки $A$, $B$, $C$ лежат на прямой в указанном порядке, $AB = ${a}$ см, $BC = ${b}$ см. $M$ — середина $AB$, $N$ — середина $BC$. Найдите $MN$ (см).`,
            `Points $A$, $B$, $C$ lie on a line in this order, $AB = ${a}$ cm, $BC = ${b}$ cm. $M$ is the midpoint of $AB$ and $N$ the midpoint of $BC$. Find $MN$ in cm.`,
          ),
          v,
          [
            S(`$MB = ${a} : 2 = ${a / 2}$, $BN = ${b} : 2 = ${b / 2}$`),
            T(
              `$B$ nuqta $M$ va $N$ orasida: $MN = MB + BN = ${v}$.`,
              `$B$ лежит между $M$ и $N$: $MN = MB + BN = ${v}$.`,
              `$B$ lies between $M$ and $N$: $MN = MB + BN = ${v}$.`,
            ),
          ],
          [
            T(
              'Chizma chizing va nuqtalarni tartib bilan joylashtiring.',
              'Сделайте чертёж, расположив точки по порядку.',
              'Draw the points in order.',
            ),
            T(
              "$MN$ ikki bo'lakdan iborat: $MB$ va $BN$.",
              '$MN$ состоит из двух частей: $MB$ и $BN$.',
              '$MN$ consists of $MB$ and $BN$.',
            ),
            T(
              "Har bir bo'lak — tegishli kesmaning yarmi.",
              'Каждая часть — половина соответствующего отрезка.',
              'Each part is half of its segment.',
            ),
          ],
          `${a}/2 + ${b}/2`,
        );
      }
      const big = Math.max(a, b) + 2;
      const small = Math.min(a, b);
      const v = (big - small) / 2;
      return num(
        T(
          `$A$, $C$, $B$ nuqtalar bitta to'g'ri chiziqda shu tartibda yotadi. $AB = ${big}$ sm, $CB = ${small}$ sm. $M$ — $AB$ ning, $N$ — $CB$ ning o'rtasi. $MN$ ni toping (sm).`,
          `Точки $A$, $C$, $B$ лежат на прямой в указанном порядке, $AB = ${big}$ см, $CB = ${small}$ см. $M$ — середина $AB$, $N$ — середина $CB$. Найдите $MN$ (см).`,
          `Points $A$, $C$, $B$ lie on a line in this order, $AB = ${big}$ cm, $CB = ${small}$ cm. $M$ is the midpoint of $AB$ and $N$ the midpoint of $CB$. Find $MN$ in cm.`,
        ),
        v,
        [
          S(`$MB = ${big} : 2 = ${big / 2}$, $NB = ${small} : 2 = ${small / 2}$`),
          T(
            `Ikkala nuqta ham $B$ dan bir tomonda: $MN = MB - NB = ${v}$.`,
            `Обе точки по одну сторону от $B$: $MN = MB - NB = ${v}$.`,
            `Both points are on the same side of $B$: $MN = MB - NB = ${v}$.`,
          ),
        ],
        [
          T(
            'Chizma chizing: $C$ nuqta $A$ va $B$ orasida.',
            'Сделайте чертёж: точка $C$ между $A$ и $B$.',
            'Draw it: $C$ is between $A$ and $B$.',
          ),
          T(
            '$B$ dan $M$ gacha va $B$ dan $N$ gacha masofalarni toping.',
            'Найдите расстояния от $B$ до $M$ и до $N$.',
            'Find the distances from $B$ to $M$ and to $N$.',
          ),
          S('$MN = MB - NB$'),
        ],
        `${big}/2 - ${small}/2`,
      );
    },
  },
};

// ───────────────────────────── Triangle congruence ─────────────────────────────
const crit = {
  sas: opt(
    "Ikki tomon va ular orasidagi burchak bo'yicha (1-alomat)",
    'По двум сторонам и углу между ними (1-й признак)',
    'Side-angle-side (SAS)',
  ),
  asa: opt(
    "Bir tomon va unga yopishgan ikki burchak bo'yicha (2-alomat)",
    'По стороне и двум прилежащим к ней углам (2-й признак)',
    'Angle-side-angle (ASA)',
  ),
  sss: opt(
    "Uch tomon bo'yicha (3-alomat)",
    'По трём сторонам (3-й признак)',
    'Side-side-side (SSS)',
  ),
  aaa: opt("Uch burchak bo'yicha", 'По трём углам', 'Angle-angle-angle (AAA)'),
  ssa: opt(
    "Ikki tomon va ulardan biriga qarshi burchak bo'yicha",
    'По двум сторонам и углу, противолежащему одной из них',
    'Side-side-angle (SSA)',
  ),
};

const triangleCongruence: SkillDef = {
  id: 'g7-triangle-congruence',
  title: T(
    'Uchburchaklar tengligi alomatlari',
    'Признаки равенства треугольников',
    'Triangle congruence',
  ),
  theory: T(
    "Ikki uchburchak teng deyiladi, agar ularni ustma-ust qo'yish mumkin bo'lsa; bunda mos tomonlar va mos burchaklar teng. Tenglik alomatlari: 1-alomat (TBT): ikki tomon va ular orasidagi burchak mos ravishda teng bo'lsa; 2-alomat (BTB): bir tomon va unga yopishgan ikki burchak teng bo'lsa; 3-alomat (TTT): uchala tomon teng bo'lsa. Uch burchakning tengligi yetarli emas (o'xshash, lekin har xil kattalikdagi uchburchaklar bor). Teng uchburchaklarda teng tomonlar qarshisida teng burchaklar yotadi. Misol: $AB$ va $CD$ kesmalar $O$ nuqtada kesishadi va $O$ ikkalasining o'rtasi bo'lsa, $AO=OB$, $CO=OD$, $\\angle AOC=\\angle BOD$ (vertikal), demak 1-alomat bo'yicha $\\triangle AOC=\\triangle BOD$ va $AC=BD$. Teng yonli uchburchakda asosga tushirilgan mediana ham bissektrisa, ham balandlik bo'ladi. Tipik xato: burchak berilgan tomonlar orasida emasligini sezmasdan 1-alomatni qo'llash. Alomatlar isbotlash masalalarida va noma'lum kesma yoki burchakni teng uchburchakdan «ko'chirish» uchun ishlatiladi.",
    'Два треугольника равны, если их можно совместить наложением; тогда равны соответствующие стороны и углы. Признаки равенства: 1-й (СУС): две стороны и угол между ними; 2-й (УСУ): сторона и два прилежащих к ней угла; 3-й (ССС): три стороны. Равенства трёх углов недостаточно (бывают подобные треугольники разного размера). В равных треугольниках против равных сторон лежат равные углы. Пример: отрезки $AB$ и $CD$ пересекаются в точке $O$, которая является серединой каждого; тогда $AO=OB$, $CO=OD$, $\\angle AOC=\\angle BOD$ (вертикальные), значит $\\triangle AOC=\\triangle BOD$ по 1-му признаку и $AC=BD$. В равнобедренном треугольнике медиана к основанию является и биссектрисой, и высотой. Типичная ошибка: применять 1-й признак, когда угол не лежит между данными сторонами. Признаки используются в задачах на доказательство и чтобы «перенести» неизвестный отрезок или угол из равного треугольника.',
    'Two triangles are congruent if one can be placed exactly on the other; then corresponding sides and angles are equal. Congruence criteria: SAS — two sides and the included angle; ASA — a side and the two angles adjacent to it; SSS — all three sides. Three equal angles are not enough (similar triangles can have different sizes). In congruent triangles equal angles lie opposite equal sides. Example: segments $AB$ and $CD$ meet at $O$, the midpoint of both; then $AO=OB$, $CO=OD$, $\\angle AOC=\\angle BOD$ (vertical), so $\\triangle AOC\\cong\\triangle BOD$ by SAS and $AC=BD$. In an isosceles triangle the median to the base is also the bisector and the altitude. Typical mistake: using SAS when the angle is not between the given sides. The criteria are used in proofs and to "transfer" an unknown segment or angle from a congruent triangle.',
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      const a = r.int(3, 15);
      const b = r.int(3, 15);
      const al = r.int(25, 110);
      const be = r.int(20, 60);
      const cond = [
        S(`$AB = DE = ${a}$, $AC = DF = ${b}$, $\\angle A = \\angle D = ${al}^\\circ$`),
        S(
          `$AB = DE = ${a}$, $\\angle A = \\angle D = ${al}^\\circ$, $\\angle B = \\angle E = ${be}^\\circ$`,
        ),
        S(`$AB = DE = ${a}$, $BC = EF = ${b}$, $AC = DF = ${a + b - 2}$`),
      ][kind]!;
      const options = [crit.sas, crit.asa, crit.sss];
      const correct = options[kind]!;
      const dis = [...options.filter((_, i) => i !== kind), crit.aaa, crit.ssa];
      const why = [
        T(
          '$\\angle A$ — $AB$ va $AC$ tomonlar orasidagi burchak.',
          '$\\angle A$ лежит между сторонами $AB$ и $AC$.',
          '$\\angle A$ is between sides $AB$ and $AC$.',
        ),
        T(
          '$\\angle A$ va $\\angle B$ — $AB$ tomonga yopishgan burchaklar.',
          '$\\angle A$ и $\\angle B$ прилежат к стороне $AB$.',
          '$\\angle A$ and $\\angle B$ are adjacent to side $AB$.',
        ),
        T(
          'Uchala tomon mos ravishda teng.',
          'Все три стороны соответственно равны.',
          'All three pairs of sides are equal.',
        ),
      ][kind]!;
      return mc(
        T(
          `$\\triangle ABC$ va $\\triangle DEF$ da: ${cond.uz}. Uchburchaklar tengligi qaysi alomat bo'yicha isbotlanadi?`,
          `В $\\triangle ABC$ и $\\triangle DEF$: ${cond.ru}. По какому признаку треугольники равны?`,
          `In $\\triangle ABC$ and $\\triangle DEF$: ${cond.en}. Which criterion proves the triangles congruent?`,
        ),
        correct,
        dis,
        [
          T(
            'Berilgan elementlar qanday joylashganini aniqlaymiz.',
            'Определяем, как расположены данные элементы.',
            'Look at how the given elements are arranged.',
          ),
          why,
        ],
        [
          T(
            `Berilgan: ${cond.uz} — ${['ikki tomon va bitta burchak', 'bitta tomon va ikki burchak', 'uchta tomon'][kind]}.`,
            `Дано: ${cond.ru} — ${['две стороны и один угол', 'одна сторона и два угла', 'три стороны'][kind]}.`,
            `Given: ${cond.en} — ${['two sides and one angle', 'one side and two angles', 'three sides'][kind]}.`,
          ),
          [
            T(
              `$\\angle A = ${al}^\\circ$ $AB = ${a}$ va $AC = ${b}$ tomonlar orasidami?`,
              `Лежит ли $\\angle A = ${al}^\\circ$ между сторонами $AB = ${a}$ и $AC = ${b}$?`,
              `Is $\\angle A = ${al}^\\circ$ between the sides $AB = ${a}$ and $AC = ${b}$?`,
            ),
            T(
              `$\\angle A = ${al}^\\circ$ va $\\angle B = ${be}^\\circ$ ikkalasi ham $AB = ${a}$ tomonga yopishganmi?`,
              `Прилежат ли оба угла $\\angle A = ${al}^\\circ$ и $\\angle B = ${be}^\\circ$ к стороне $AB = ${a}$?`,
              `Are both $\\angle A = ${al}^\\circ$ and $\\angle B = ${be}^\\circ$ adjacent to the side $AB = ${a}$?`,
            ),
            T(
              `Burchaklar berilmagan, lekin uchala juft tomon teng: $${a}$, $${b}$, $${a + b - 2}$.`,
              `Углы не даны, но равны все три пары сторон: $${a}$, $${b}$, $${a + b - 2}$.`,
              `No angles are given, but all three pairs of sides are equal: $${a}$, $${b}$, $${a + b - 2}$.`,
            ),
          ][kind]!,
          T(
            'Uchta alomatni eslang: TBT, BTB, TTT.',
            'Вспомните три признака: СУС, УСУ, ССС.',
            'Recall the three criteria: SAS, ASA, SSS.',
          ),
        ],
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const a = r.int(4, 15);
        const b = r.int(4, 15);
        const c = r.int(Math.abs(a - b) + 1, a + b - 1);
        const P = a + b + c;
        return num(
          T(
            `$\\triangle ABC = \\triangle DEF$. $AB = ${a}$ sm, $BC = ${b}$ sm, $\\triangle DEF$ ning perimetri $${P}$ sm. $DF$ ni toping.`,
            `$\\triangle ABC = \\triangle DEF$, $AB = ${a}$ см, $BC = ${b}$ см, периметр $\\triangle DEF$ равен $${P}$ см. Найдите $DF$.`,
            `$\\triangle ABC \\cong \\triangle DEF$, $AB = ${a}$ cm, $BC = ${b}$ cm and the perimeter of $\\triangle DEF$ is $${P}$ cm. Find $DF$.`,
          ),
          c,
          [
            T(
              `Teng uchburchaklarda mos tomonlar teng: $DE = ${a}$, $EF = ${b}$, perimetrlar ham teng.`,
              `В равных треугольниках соответственные стороны равны: $DE = ${a}$, $EF = ${b}$, периметры тоже равны.`,
              `Corresponding sides are equal: $DE = ${a}$, $EF = ${b}$, and the perimeters are equal.`,
            ),
            S(`$DF = ${P} - ${a} - ${b} = ${c}$`),
          ],
          [
            T(
              'Teng uchburchaklarda mos tomonlar va perimetrlar teng; harflar tartibi: $AB \\leftrightarrow DE$, $BC \\leftrightarrow EF$, $AC \\leftrightarrow DF$.',
              'У равных треугольников равны соответственные стороны и периметры; по порядку букв: $AB \\leftrightarrow DE$, $BC \\leftrightarrow EF$, $AC \\leftrightarrow DF$.',
              'Congruent triangles have equal corresponding sides and perimeters; by letter order: $AB \\leftrightarrow DE$, $BC \\leftrightarrow EF$, $AC \\leftrightarrow DF$.',
            ),
            T(
              `$DE = AB = ${a}$, $EF = BC = ${b}$, $P_{DEF} = ${P}$.`,
              `$DE = AB = ${a}$, $EF = BC = ${b}$, $P_{DEF} = ${P}$.`,
              `$DE = AB = ${a}$, $EF = BC = ${b}$, $P_{DEF} = ${P}$.`,
            ),
            S(`$DF = P_{DEF} - DE - EF = ${P} - ${a} - ${b}$`),
          ],
          `${P} - ${a} - ${b}`,
        );
      }
      const tri = r.pick([
        [3, 4, 5],
        [4, 3, 5],
        [5, 12, 13],
        [12, 5, 13],
        [8, 15, 17],
        [15, 8, 17],
        [7, 24, 25],
        [20, 21, 29],
        [21, 20, 29],
      ]) as number[];
      const kk = tri[2]! > 20 ? 1 : r.int(1, 3);
      const half = tri[0]! * kk;
      const m = tri[1]! * kk;
      const side = tri[2]! * kk;
      const P = 2 * side + 2 * half;
      const Q = side + half + m;
      return num(
        T(
          `Teng yonli $\\triangle ABC$ ($AB = BC$) ning perimetri $${P}$ sm. $BD$ — mediana, $\\triangle ABD$ ning perimetri $${Q}$ sm. $BD$ ni toping.`,
          `Периметр равнобедренного $\\triangle ABC$ ($AB = BC$) равен $${P}$ см. $BD$ — медиана, периметр $\\triangle ABD$ равен $${Q}$ см. Найдите $BD$.`,
          `Isosceles $\\triangle ABC$ ($AB = BC$) has perimeter $${P}$ cm. $BD$ is a median and $\\triangle ABD$ has perimeter $${Q}$ cm. Find $BD$.`,
        ),
        m,
        [
          T(
            `$AB + AD = \\frac{AB + BC + AC}{2} = \\frac{${P}}{2} = ${P / 2}$, chunki $AB = BC$ va $AD = \\frac{AC}{2}$.`,
            `$AB + AD = \\frac{AB + BC + AC}{2} = \\frac{${P}}{2} = ${P / 2}$, так как $AB = BC$ и $AD = \\frac{AC}{2}$.`,
            `$AB + AD = \\frac{AB + BC + AC}{2} = \\frac{${P}}{2} = ${P / 2}$ because $AB = BC$ and $AD = \\frac{AC}{2}$.`,
          ),
          S(`$BD = P_{ABD} - (AB + AD) = ${Q} - ${P / 2} = ${m}$`),
        ],
        [
          T(
            "Mediana $AC$ ni teng ikkiga bo'ladi.",
            'Медиана делит $AC$ пополам.',
            'The median halves $AC$.',
          ),
          T(
            "$AB + AD$ yig'indisi perimetrning qanday qismi?",
            'Какую часть периметра составляет $AB + AD$?',
            'What part of the perimeter is $AB + AD$?',
          ),
          T(
            `$AB + AD = ${P / 2}$; qolgani $BD$.`,
            `$AB + AD = ${P / 2}$; остаток — это $BD$.`,
            `$AB + AD = ${P / 2}$; the rest is $BD$.`,
          ),
        ],
        `${Q} - ${P}/2`,
      );
    },
    hard: (r) => {
      const m = r.int(3, 15);
      const n = r.int(3, 15);
      const c = r.int(Math.abs(m - n) + 1, m + n - 1);
      const v = m + n + c;
      return num(
        T(
          `$AB$ va $CD$ kesmalar $O$ nuqtada kesishadi, $O$ — ikkala kesmaning o'rtasi. $AB = ${2 * m}$, $CD = ${2 * n}$, $AC = ${c}$. $\\triangle BOD$ ning perimetrini toping.`,
          `Отрезки $AB$ и $CD$ пересекаются в точке $O$, которая является серединой каждого из них. $AB = ${2 * m}$, $CD = ${2 * n}$, $AC = ${c}$. Найдите периметр $\\triangle BOD$.`,
          `Segments $AB$ and $CD$ intersect at $O$, the midpoint of each. $AB = ${2 * m}$, $CD = ${2 * n}$, $AC = ${c}$. Find the perimeter of $\\triangle BOD$.`,
        ),
        v,
        [
          T(
            `$AO = OB = ${m}$, $CO = OD = ${n}$, $\\angle AOC = \\angle BOD$ (vertikal burchaklar).`,
            `$AO = OB = ${m}$, $CO = OD = ${n}$, $\\angle AOC = \\angle BOD$ (вертикальные).`,
            `$AO = OB = ${m}$, $CO = OD = ${n}$, $\\angle AOC = \\angle BOD$ (vertical angles).`,
          ),
          T(
            `1-alomat (TBT) bo'yicha $\\triangle AOC = \\triangle BOD$, demak $BD = AC = ${c}$.`,
            `По 1-му признаку (СУС) $\\triangle AOC = \\triangle BOD$, значит $BD = AC = ${c}$.`,
            `By SAS, $\\triangle AOC \\cong \\triangle BOD$, so $BD = AC = ${c}$.`,
          ),
          S(`$P_{BOD} = OB + OD + BD = ${m} + ${n} + ${c} = ${v}$`),
        ],
        [
          T(
            `$O$ — ikkala kesmaning o'rtasi: $AO = OB = \\frac{${2 * m}}{2}$, $CO = OD = \\frac{${2 * n}}{2}$.`,
            `$O$ — середина обоих отрезков: $AO = OB = \\frac{${2 * m}}{2}$, $CO = OD = \\frac{${2 * n}}{2}$.`,
            `$O$ is the midpoint of both: $AO = OB = \\frac{${2 * m}}{2}$, $CO = OD = \\frac{${2 * n}}{2}$.`,
          ),
          T(
            `$\\triangle AOC$ va $\\triangle BOD$: ikki tomon va ular orasidagi vertikal burchaklar teng (TBT), demak $BD = AC = ${c}$.`,
            `$\\triangle AOC$ и $\\triangle BOD$: две стороны и вертикальные углы между ними равны (СУС), значит $BD = AC = ${c}$.`,
            `$\\triangle AOC$ and $\\triangle BOD$: two sides and the vertical angles between them are equal (SAS), so $BD = AC = ${c}$.`,
          ),
          S(`$P_{BOD} = OB + OD + BD = ${m} + ${n} + ${c}$`),
        ],
        `${2 * m}/2 + ${2 * n}/2 + ${c}`,
      );
    },
  },
};

// ───────────────────────────── Triangle angle sum ─────────────────────────────
const triangleAngleSum: SkillDef = {
  id: 'g7-triangle-angle-sum',
  title: T(
    "Uchburchak burchaklari yig'indisi",
    'Сумма углов треугольника',
    'Angle sum of a triangle',
  ),
  theory: T(
    "Teorema: har qanday uchburchak ichki burchaklarining yig'indisi $180^\\circ$: $\\angle A+\\angle B+\\angle C=180^\\circ$. Isbot: uchidan qarshi tomonga parallel to'g'ri chiziq o'tkazilsa, ichki almashinuvchi burchaklar teng bo'lib, yoyiq burchak hosil bo'ladi. Natijalar: uchburchakning tashqi burchagi unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng ($\\angle C_{\\text{tashqi}}=\\angle A+\\angle B$); to'g'ri burchakli uchburchakda o'tkir burchaklar yig'indisi $90^\\circ$; teng yonli uchburchakda asosdagi burchaklar teng; teng tomonli uchburchakda har bir burchak $60^\\circ$. Misol: $\\angle A=50^\\circ$, $\\angle B=70^\\circ$ bo'lsa, $A$ va $B$ burchaklar bissektrisalari orasidagi burchak $\\angle AOB=180^\\circ-25^\\circ-35^\\circ=120^\\circ$. Tipik xato: tashqi burchakni ichki burchak deb $180^\\circ$ dan ayirish yoki teng yonli uchburchakda qaysi burchaklar teng ekanini adashtirish. Bu teorema ko'pburchaklar, aylanadagi burchaklar va trigonometriya masalalarida doim qo'llaniladi.",
    'Теорема: сумма внутренних углов любого треугольника равна $180^\\circ$: $\\angle A+\\angle B+\\angle C=180^\\circ$. Доказательство: через вершину проводят прямую, параллельную противоположной стороне; накрест лежащие углы равны и вместе образуют развёрнутый угол. Следствия: внешний угол треугольника равен сумме двух внутренних, не смежных с ним ($\\angle C_{\\text{внеш}}=\\angle A+\\angle B$); в прямоугольном треугольнике сумма острых углов $90^\\circ$; в равнобедренном углы при основании равны; в равностороннем каждый угол $60^\\circ$. Пример: при $\\angle A=50^\\circ$, $\\angle B=70^\\circ$ угол между биссектрисами углов $A$ и $B$: $\\angle AOB=180^\\circ-25^\\circ-35^\\circ=120^\\circ$. Типичные ошибки: путать внешний угол с внутренним; путать, какие углы равны в равнобедренном треугольнике. Теорема постоянно применяется в задачах о многоугольниках, вписанных углах и в тригонометрии.',
    'Theorem: the interior angles of any triangle add up to $180^\\circ$: $\\angle A+\\angle B+\\angle C=180^\\circ$. Proof: draw a line through a vertex parallel to the opposite side; alternate interior angles are equal and together form a straight angle. Consequences: an exterior angle equals the sum of the two non-adjacent interior angles ($\\angle C_{\\text{ext}}=\\angle A+\\angle B$); in a right triangle the acute angles add up to $90^\\circ$; in an isosceles triangle the base angles are equal; each angle of an equilateral triangle is $60^\\circ$. Example: if $\\angle A=50^\\circ$ and $\\angle B=70^\\circ$, the bisectors of $A$ and $B$ meet at an angle $\\angle AOB=180^\\circ-25^\\circ-35^\\circ=120^\\circ$. Typical mistakes: confusing an exterior angle with an interior one, or mixing up which angles are equal in an isosceles triangle. The theorem is used constantly with polygons, inscribed angles and trigonometry.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(20, 100);
      const b = r.int(15, 160 - a);
      const v = 180 - a - b;
      return num(
        T(
          `Uchburchakda $\\angle A = ${a}^\\circ$, $\\angle B = ${b}^\\circ$. $\\angle C$ ni toping.`,
          `В треугольнике $\\angle A = ${a}^\\circ$, $\\angle B = ${b}^\\circ$. Найдите $\\angle C$.`,
          `In a triangle $\\angle A = ${a}^\\circ$ and $\\angle B = ${b}^\\circ$. Find $\\angle C$.`,
        ),
        v,
        [
          T(
            "Uchburchak burchaklari yig'indisi $180^\\circ$.",
            'Сумма углов треугольника $180^\\circ$.',
            'The angles of a triangle add up to $180^\\circ$.',
          ),
          S(`$\\angle C = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${v}^\\circ$`),
        ],
        [
          T(
            "Uchburchak burchaklari yig'indisi nechaga teng?",
            'Чему равна сумма углов треугольника?',
            'What is the angle sum of a triangle?',
          ),
          T(
            `Ma'lum burchaklar yig'indisi: $${a + b}^\\circ$.`,
            `Сумма известных углов: $${a + b}^\\circ$.`,
            `Known angles sum to $${a + b}^\\circ$.`,
          ),
          S(`$180 - ${a + b}$`),
        ],
        `180 - ${a} - ${b}`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const t = r.pick([
          [1, 2, 3],
          [2, 3, 4],
          [1, 3, 5],
          [2, 3, 5],
          [3, 4, 5],
          [1, 4, 7],
          [2, 5, 8],
          [4, 5, 6],
          [1, 2, 6],
          [5, 6, 7],
          [3, 5, 7],
        ]) as number[];
        const s = t[0]! + t[1]! + t[2]!;
        const u = 180 / s;
        const v = t[2]! * u;
        return num(
          T(
            `Uchburchak burchaklari $${t[0]}:${t[1]}:${t[2]}$ nisbatda. Eng katta burchakni toping.`,
            `Углы треугольника относятся как $${t[0]}:${t[1]}:${t[2]}$. Найдите наибольший угол.`,
            `The angles of a triangle are in the ratio $${t[0]}:${t[1]}:${t[2]}$. Find the largest angle.`,
          ),
          v,
          [
            S(
              `$${cv(t[0], 'k')} + ${cv(t[1], 'k')} + ${cv(t[2], 'k')} = 180^\\circ \\Rightarrow ${cv(s, 'k')} = 180^\\circ,\\ k = ${fmtN(u)}^\\circ$`,
            ),
            S(`$${cv(t[2], 'k')} = ${t[2]}\\cdot ${fmtN(u)}^\\circ = ${fmtN(v)}^\\circ$`),
          ],
          [
            T(
              'Burchaklarni $k$ orqali ifodalang.',
              'Выразите углы через $k$.',
              'Express the angles through $k$.',
            ),
            T(
              "Ularning yig'indisi $180^\\circ$.",
              'Их сумма $180^\\circ$.',
              'They add up to $180^\\circ$.',
            ),
            S(`$k = 180 : ${s}$`),
          ],
          `180*${t[2]}/${s}`,
        );
      }
      const a = r.int(25, 80);
      const e = r.int(a + 15, 170);
      const v = e - a;
      return num(
        T(
          `$\\triangle ABC$ da $\\angle A = ${a}^\\circ$, $C$ uchidagi tashqi burchak $${e}^\\circ$. $\\angle B$ ni toping.`,
          `В $\\triangle ABC$ $\\angle A = ${a}^\\circ$, внешний угол при вершине $C$ равен $${e}^\\circ$. Найдите $\\angle B$.`,
          `In $\\triangle ABC$, $\\angle A = ${a}^\\circ$ and the exterior angle at $C$ is $${e}^\\circ$. Find $\\angle B$.`,
        ),
        v,
        [
          T(
            "Tashqi burchak unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng: $\\angle A + \\angle B = " +
              e +
              '^\\circ$.',
            'Внешний угол равен сумме двух внутренних, не смежных с ним: $\\angle A + \\angle B = ' +
              e +
              '^\\circ$.',
            'An exterior angle equals the sum of the two remote interior angles: $\\angle A + \\angle B = ' +
              e +
              '^\\circ$.',
          ),
          S(`$\\angle B = ${e}^\\circ - ${a}^\\circ = ${v}^\\circ$`),
        ],
        [
          T(
            'Tashqi burchak xossasini eslang.',
            'Вспомните свойство внешнего угла.',
            'Recall the exterior angle property.',
          ),
          T(
            "Qaysi ichki burchaklar $C$ ga qo'shni emas?",
            'Какие внутренние углы не смежны с внешним углом при $C$?',
            'Which interior angles are not adjacent to it?',
          ),
          S(`$\\angle B = ${e} - ${a}$`),
        ],
        `${e} - ${a}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const a = 2 * r.int(12, 50);
        const b = 2 * r.int(12, 85 - a / 2);
        const v = 180 - a / 2 - b / 2;
        return num(
          T(
            `$\\triangle ABC$ da $\\angle A = ${a}^\\circ$, $\\angle B = ${b}^\\circ$. $A$ va $B$ burchaklar bissektrisalari $O$ nuqtada kesishadi. $\\angle AOB$ ni toping.`,
            `В $\\triangle ABC$ $\\angle A = ${a}^\\circ$, $\\angle B = ${b}^\\circ$. Биссектрисы углов $A$ и $B$ пересекаются в точке $O$. Найдите $\\angle AOB$.`,
            `In $\\triangle ABC$, $\\angle A = ${a}^\\circ$ and $\\angle B = ${b}^\\circ$. The bisectors of angles $A$ and $B$ meet at $O$. Find $\\angle AOB$.`,
          ),
          v,
          [
            S(`$\\angle OAB = ${a / 2}^\\circ$, $\\angle OBA = ${b / 2}^\\circ$`),
            T(
              `$\\triangle AOB$ da: $\\angle AOB = 180^\\circ - ${a / 2}^\\circ - ${b / 2}^\\circ = ${v}^\\circ$.`,
              `В $\\triangle AOB$: $\\angle AOB = 180^\\circ - ${a / 2}^\\circ - ${b / 2}^\\circ = ${v}^\\circ$.`,
              `In $\\triangle AOB$: $\\angle AOB = 180^\\circ - ${a / 2}^\\circ - ${b / 2}^\\circ = ${v}^\\circ$.`,
            ),
          ],
          [
            T(
              "$\\triangle AOB$ ni ko'rib chiqing.",
              'Рассмотрите $\\triangle AOB$.',
              'Look at $\\triangle AOB$.',
            ),
            T(
              "Bissektrisa burchakni teng ikkiga bo'ladi.",
              'Биссектриса делит угол пополам.',
              'A bisector halves the angle.',
            ),
            S(`$\\angle AOB = 180^\\circ - \\frac{\\angle A}{2} - \\frac{\\angle B}{2}$`),
          ],
          `180 - ${a}/2 - ${b}/2`,
        );
      }
      const beta = 4 * r.int(3, 40);
      const A = (180 - beta) / 2;
      const v = 180 - A / 2 - A;
      return num(
        T(
          `Teng yonli $\\triangle ABC$ da $AB = BC$, $\\angle B = ${beta}^\\circ$. $AD$ — $A$ burchak bissektrisasi ($D$ nuqta $BC$ da). $\\angle ADC$ ni toping.`,
          `В равнобедренном $\\triangle ABC$ $AB = BC$, $\\angle B = ${beta}^\\circ$. $AD$ — биссектриса угла $A$ ($D$ на $BC$). Найдите $\\angle ADC$.`,
          `In isosceles $\\triangle ABC$, $AB = BC$ and $\\angle B = ${beta}^\\circ$. $AD$ bisects angle $A$ ($D$ on $BC$). Find $\\angle ADC$.`,
        ),
        v,
        [
          T(
            `Asosdagi burchaklar teng: $\\angle A = \\angle C = \\frac{180^\\circ - ${beta}^\\circ}{2} = ${A}^\\circ$.`,
            `Углы при основании равны: $\\angle A = \\angle C = \\frac{180^\\circ - ${beta}^\\circ}{2} = ${A}^\\circ$.`,
            `Base angles are equal: $\\angle A = \\angle C = \\frac{180^\\circ - ${beta}^\\circ}{2} = ${A}^\\circ$.`,
          ),
          S(`$\\angle DAC = ${A}^\\circ : 2 = ${fmtN(A / 2)}^\\circ$`),
          T(
            `$\\triangle ADC$ da: $\\angle ADC = 180^\\circ - ${fmtN(A / 2)}^\\circ - ${A}^\\circ = ${fmtN(v)}^\\circ$.`,
            `В $\\triangle ADC$: $\\angle ADC = 180^\\circ - ${fmtN(A / 2)}^\\circ - ${A}^\\circ = ${fmtN(v)}^\\circ$.`,
            `In $\\triangle ADC$: $\\angle ADC = 180^\\circ - ${fmtN(A / 2)}^\\circ - ${A}^\\circ = ${fmtN(v)}^\\circ$.`,
          ),
        ],
        [
          T(
            "$AB = BC$ bo'lsa, qaysi burchaklar teng?",
            'Если $AB = BC$, какие углы равны?',
            'If $AB = BC$, which angles are equal?',
          ),
          T(
            `Avval $\\angle A$ va $\\angle C$ ni toping: $\\frac{180^\\circ - ${beta}^\\circ}{2}$.`,
            `Сначала найдите $\\angle A$ и $\\angle C$: $\\frac{180^\\circ - ${beta}^\\circ}{2}$.`,
            `First find $\\angle A$ and $\\angle C$: $\\frac{180^\\circ - ${beta}^\\circ}{2}$.`,
          ),
          T(
            `$\\triangle ADC$ burchaklari yig'indisidan foydalaning: $\\angle C = ${fmtN(A)}^\\circ$, $\\angle DAC = ${fmtN(A / 2)}^\\circ$.`,
            `Используйте сумму углов $\\triangle ADC$: $\\angle C = ${fmtN(A)}^\\circ$, $\\angle DAC = ${fmtN(A / 2)}^\\circ$.`,
            `Use the angle sum in $\\triangle ADC$: $\\angle C = ${fmtN(A)}^\\circ$, $\\angle DAC = ${fmtN(A / 2)}^\\circ$.`,
          ),
        ],
        `180 - (180 - ${beta})/4 - (180 - ${beta})/2`,
      );
    },
  },
};

function fmtN(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(4)));
}

export const grade7Skills: SkillDef[] = [
  polynomials,
  specialProducts,
  factoring,
  geomBasics,
  triangleCongruence,
  triangleAngleSum,
];
