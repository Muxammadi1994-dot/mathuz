import { ADVANCED_EXTRA } from './bank-advanced';
import { withExtra } from './kit';
import { choice, expression, m, numeric } from '../gen/helpers';
import { L, poly, steps, term, pN, sN, cv } from '../gen/text';
import type { SkillDef } from '../gen/types';

const sgn = (n: number) => (n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`);

export const equivalentExpressions: SkillDef = {
  id: 'sat-adv-equivalent',
  title: L('Teng kuchli ifodalar', 'Равносильные выражения', 'Equivalent expressions'),
  theory: L(
    "Ifodalarni soddalashtirish uchun qavslarni ochamiz (taqsimot qonuni $a(b+c)=ab+ac$), o'xshash hadlarni ixchamlaymiz va ko'paytuvchilarga ajratamiz. Muhim formulalar: $(x+a)(x+b)=x^2+(a+b)x+ab$, $x^2-a^2=(x-a)(x+a)$.",
    'Чтобы упростить выражение, раскрываем скобки ($a(b+c)=ab+ac$), приводим подобные слагаемые и раскладываем на множители. Важные формулы: $(x+a)(x+b)=x^2+(a+b)x+ab$, $x^2-a^2=(x-a)(x+a)$.',
    'To simplify, distribute ($a(b+c)=ab+ac$), combine like terms, and factor. Key identities: $(x+a)(x+b)=x^2+(a+b)x+ab$ and $x^2-a^2=(x-a)(x+a)$.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(2, 6);
      const b = r.nz(-7, 7);
      const c = r.int(2, 6);
      const d = r.nz(-7, 7);
      const e = `${a}(x ${sgn(b)}) + ${c}(x ${sgn(d)})`;
      const ans = poly([a + c, 'x'], [a * b + c * d, '']);
      return expression(
        L(
          `${m(e)} ifodaga teng kuchli ifodani yozing.`,
          `Запишите выражение, равносильное ${m(e)}.`,
          `Write an expression equivalent to ${m(e)} in the form $ax+b$.`,
        ),
        ans,
        ['x'],
        steps(
          L(
            `Qavslarni ochamiz: ${m(`${poly([a, 'x'], [a * b, ''])} + ${poly([c, 'x'], [c * d, ''])}`)}`,
            `Раскрываем скобки: ${m(`${poly([a, 'x'], [a * b, ''])} + ${poly([c, 'x'], [c * d, ''])}`)}`,
            `Distribute: ${m(`${poly([a, 'x'], [a * b, ''])} + ${poly([c, 'x'], [c * d, ''])}`)}`,
          ),
          L(
            `O'xshash hadlar: ${m(ans)}`,
            `Приводим подобные: ${m(ans)}`,
            `Combine like terms: ${m(ans)}`,
          ),
        ),
        [
          L(
            'Har bir qavsni alohida oching.',
            'Раскройте каждую скобку отдельно.',
            'Distribute each set of parentheses separately.',
          ),
          L(
            `$x$ li hadlar: ${m(`${cv(a, 'x')} + ${cv(c, 'x')}`)}.`,
            `Члены с $x$: ${m(`${cv(a, 'x')} + ${cv(c, 'x')}`)}.`,
            `The $x$ terms are ${m(`${cv(a, 'x')} + ${cv(c, 'x')}`)}.`,
          ),
          L(
            `Ozod hadlar: ${m(`${a * b} ${sN(c * d)}`)}.`,
            `Свободные члены: ${m(`${a * b} ${sN(c * d)}`)}.`,
            `The constants are ${m(`${a * b} ${sN(c * d)}`)}.`,
          ),
        ],
      );
    },
    medium: (r) => {
      const a = r.nz(-8, 8);
      let b = r.nz(-8, 8);
      if (b === -a) b = a + 1 === 0 ? 2 : a + 1;
      const e = `(x ${sgn(a)})(x ${sgn(b)})`;
      const ans = poly([1, 'x^2'], [a + b, 'x'], [a * b, '']);
      return expression(
        L(
          `${m(e)} ko'paytmani ko'phad shaklida yozing.`,
          `Запишите произведение ${m(e)} в виде многочлена.`,
          `Which expression is equivalent to ${m(e)}? Write it as a polynomial.`,
        ),
        ans,
        ['x'],
        steps(
          L(
            `${m(`x\\cdot x${term(b, 'x')}${term(a, 'x')} ${a < 0 ? '-' : '+'} ${Math.abs(a)}\\cdot ${pN(b)}`)}`,
            `${m(`x\\cdot x${term(b, 'x')}${term(a, 'x')} ${a < 0 ? '-' : '+'} ${Math.abs(a)}\\cdot ${pN(b)}`)}`,
            `${m(`x\\cdot x${term(b, 'x')}${term(a, 'x')} ${a < 0 ? '-' : '+'} ${Math.abs(a)}\\cdot ${pN(b)}`)}`,
          ),
          L(`${m(ans)}`, `${m(ans)}`, `${m(ans)}`),
        ),
        [
          L(
            "Birinchi qavsdagi har bir hadni ikkinchi qavsdagi har bir hadga ko'paytiring.",
            'Умножьте каждый член первой скобки на каждый член второй.',
            'Multiply each term in the first factor by each term in the second.',
          ),
          L(
            `$x$ oldidagi koeffitsiyent: ${m(`${a} ${sN(b)} = ${a + b}`)}.`,
            `Коэффициент при $x$: ${m(`${a} ${sN(b)} = ${a + b}`)}.`,
            `The $x$ coefficient is ${m(`${a} ${sN(b)} = ${a + b}`)}.`,
          ),
          L(
            `Ozod had: ${m(`${pN(a)}\\cdot ${pN(b)} = ${a * b}`)}.`,
            `Свободный член: ${m(`${pN(a)}\\cdot ${pN(b)} = ${a * b}`)}.`,
            `The constant term is ${m(`${pN(a)}\\cdot ${pN(b)} = ${a * b}`)}.`,
          ),
        ],
      );
    },
    hard: (r) => {
      const a = r.nz(-9, 9);
      let b = r.nz(-9, 9);
      if (b === a) b = -b === a ? b + 1 : -b;
      const num = poly([1, 'x^2'], [a + b, 'x'], [a * b, '']);
      const ans = poly([1, 'x'], [b, '']);
      const e = `\\frac{${num}}{x ${sgn(a)}}`;
      return expression(
        L(
          `${m(`x \\ne ${-a}`)} bo'lganda ${m(e)} ifodani soddalashtiring.`,
          `Упростите ${m(e)} при ${m(`x \\ne ${-a}`)}.`,
          `For ${m(`x \\ne ${-a}`)}, simplify ${m(e)}.`,
        ),
        ans,
        ['x'],
        steps(
          L(
            `Suratni ko'paytuvchilarga ajratamiz: ${m(`(x ${sgn(a)})(x ${sgn(b)})`)}`,
            `Раскладываем числитель: ${m(`(x ${sgn(a)})(x ${sgn(b)})`)}`,
            `Factor the numerator: ${m(`(x ${sgn(a)})(x ${sgn(b)})`)}`,
          ),
          L(
            `${m(`x ${sgn(a)}`)} ga qisqartiramiz: ${m(ans)}`,
            `Сокращаем на ${m(`x ${sgn(a)}`)}: ${m(ans)}`,
            `Cancel ${m(`x ${sgn(a)}`)}: ${m(ans)}`,
          ),
        ),
        [
          L(
            "Suratni ko'paytuvchilarga ajratib bo'ladimi?",
            'Можно ли разложить числитель на множители?',
            'Can the numerator be factored?',
          ),
          L(
            `Ko'paytmasi ${m(a * b)}, yig'indisi ${m(a + b)} bo'lgan ikki sonni toping.`,
            `Найдите два числа с произведением ${m(a * b)} и суммой ${m(a + b)}.`,
            `Find two numbers with product ${m(a * b)} and sum ${m(a + b)}.`,
          ),
          L(
            `Ulardan biri ${m(a)}. Umumiy ko'paytuvchini qisqartiring.`,
            `Одно из них ${m(a)}. Сократите общий множитель.`,
            `One of them is ${m(a)}. Cancel the common factor.`,
          ),
        ],
      );
    },
  },
};

export const nonlinearEquations: SkillDef = {
  id: 'sat-adv-nonlinear-eq',
  title: L(
    "Chiziqli bo'lmagan tenglamalar va sistemalar",
    'Нелинейные уравнения и системы',
    'Nonlinear equations and systems',
  ),
  theory: L(
    "Kvadrat tenglama $ax^2+bx+c=0$ ni ko'paytuvchilarga ajratish yoki formula bilan yechamiz: $x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$. Ildizlar yig'indisi $-\\frac{b}{a}$, ko'paytmasi $\\frac{c}{a}$. Parabola va to'g'ri chiziq kesishishini topish uchun ifodalarni tenglaymiz.",
    'Квадратное уравнение $ax^2+bx+c=0$ решаем разложением или по формуле $x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$. Сумма корней $-\\frac{b}{a}$, произведение $\\frac{c}{a}$. Пересечение параболы и прямой находим, приравнивая выражения.',
    'Solve $ax^2+bx+c=0$ by factoring or with $x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$. The roots sum to $-\\frac{b}{a}$ and multiply to $\\frac{c}{a}$. To intersect a parabola and a line, set the expressions equal.',
  ),
  templates: {
    easy: (r) => {
      const s = r.int(2, 15);
      const k = r.int(1, 4);
      const rhs = k * s * s;
      return numeric(
        L(
          `${m(`${cv(k === 1 ? '' : k, 'x')}^2 = ${rhs}`)} tenglamaning musbat yechimini toping.`,
          `Найдите положительное решение уравнения ${m(`${cv(k === 1 ? '' : k, 'x')}^2 = ${rhs}`)}.`,
          `What is the positive solution to ${m(`${cv(k === 1 ? '' : k, 'x')}^2 = ${rhs}`)}?`,
        ),
        s,
        steps(
          L(`${m(`x^2 = ${s * s}`)}`, `${m(`x^2 = ${s * s}`)}`, `${m(`x^2 = ${s * s}`)}`),
          L(
            `${m(`x = \\pm ${s}`)}; musbati ${m(s)}`,
            `${m(`x = \\pm ${s}`)}; положительное ${m(s)}`,
            `${m(`x = \\pm ${s}`)}; the positive one is ${m(s)}`,
          ),
        ),
        [
          L(
            "Avval $x^2$ ni yolg'iz qoldiring.",
            'Сначала оставьте $x^2$ одного.',
            'Isolate $x^2$ first.',
          ),
          L(
            'Qaysi sonning kvadrati shunga teng?',
            'Квадрат какого числа равен этому?',
            'Which number squared gives that?',
          ),
          L(
            `${m(`x^2 = ${s * s}`)} — kvadrat ildiz oling.`,
            `${m(`x^2 = ${s * s}`)} — извлеките корень.`,
            `${m(`x^2 = ${s * s}`)} — take the square root.`,
          ),
        ],
        { verify: `max(solve(Eq(${k}*x**2, ${rhs}), x))` },
      );
    },
    medium: (r) => {
      const p = r.int(1, 9);
      const q = -r.int(1, 9);
      const b = -(p + q);
      const c = p * q;
      const eq = `${poly([1, 'x^2'], [b, 'x'], [c, ''])} = 0`;
      return numeric(
        L(
          `${m(eq)} tenglamaning musbat yechimini toping.`,
          `Найдите положительный корень уравнения ${m(eq)}.`,
          `What is the positive solution to ${m(eq)}?`,
        ),
        p,
        steps(
          L(
            `Ko'paytuvchilarga ajratamiz: ${m(`(x - ${p})(x + ${-q}) = 0`)}`,
            `Раскладываем: ${m(`(x - ${p})(x + ${-q}) = 0`)}`,
            `Factor: ${m(`(x - ${p})(x + ${-q}) = 0`)}`,
          ),
          L(
            `${m(`x = ${p}`)} yoki ${m(`x = ${q}`)}; musbati ${m(p)}`,
            `${m(`x = ${p}`)} или ${m(`x = ${q}`)}; положительный ${m(p)}`,
            `${m(`x = ${p}`)} or ${m(`x = ${q}`)}; the positive one is ${m(p)}`,
          ),
        ),
        [
          L(
            "Ko'paytuvchilarga ajratishga harakat qiling.",
            'Попробуйте разложить на множители.',
            'Try factoring.',
          ),
          L(
            `Ko'paytmasi ${m(c)}, yig'indisi ${m(-b)} bo'lgan ikki son kerak.`,
            `Нужны два числа с произведением ${m(c)} и суммой ${m(-b)}.`,
            `You need two numbers with product ${m(c)} and sum ${m(-b)}.`,
          ),
          L(
            `Bu sonlar ${m(p)} va ${m(q)}.`,
            `Это числа ${m(p)} и ${m(q)}.`,
            `They are ${m(p)} and ${m(q)}.`,
          ),
        ],
        { verify: `max(solve(x**2 ${sN(b)}*x ${sN(c)}, x))` },
      );
    },
    hard: (r) => {
      const r1 = r.int(1, 7);
      const r2 = -r.int(1, 6);
      const mm = r1 + r2;
      const d = r.int(-5, 8);
      const c = d + r1 * r2;
      const e1 = `y = ${poly([1, 'x^2'], [c, ''])}`;
      const e2 = `y = ${poly([mm, 'x'], [d, ''])}`;
      return numeric(
        L(
          `${m(e1)} va ${m(e2)} grafiklar ikki nuqtada kesishadi. Kesishish nuqtalarining kattaroq $x$ koordinatasini toping.`,
          `Графики ${m(e1)} и ${m(e2)} пересекаются в двух точках. Найдите большую из $x$-координат точек пересечения.`,
          `The graphs of ${m(e1)} and ${m(e2)} intersect at two points. What is the greater x-coordinate of the intersection points?`,
        ),
        r1,
        steps(
          L(
            `Tenglaymiz: ${m(`${poly([1, 'x^2'], [-mm, 'x'], [c - d, ''])} = 0`)}`,
            `Приравниваем: ${m(`${poly([1, 'x^2'], [-mm, 'x'], [c - d, ''])} = 0`)}`,
            `Set equal: ${m(`${poly([1, 'x^2'], [-mm, 'x'], [c - d, ''])} = 0`)}`,
          ),
          L(
            `${m(`(x - ${r1})(x ${sgn(-r2)}) = 0`)}`,
            `${m(`(x - ${r1})(x ${sgn(-r2)}) = 0`)}`,
            `${m(`(x - ${r1})(x ${sgn(-r2)}) = 0`)}`,
          ),
          L(
            `${m(`x = ${r1}`)} yoki ${m(`x = ${r2}`)}; kattasi ${m(r1)}`,
            `${m(`x = ${r1}`)} или ${m(`x = ${r2}`)}; большая ${m(r1)}`,
            `${m(`x = ${r1}`)} or ${m(`x = ${r2}`)}; the greater is ${m(r1)}`,
          ),
        ),
        [
          L(
            'Kesishish nuqtasida ikkala $y$ teng.',
            'В точке пересечения оба $y$ равны.',
            'At an intersection both $y$ values are equal.',
          ),
          L(
            "Ifodalarni tenglang va hammasini bir tomonga o'tkazing.",
            'Приравняйте выражения и перенесите всё в одну часть.',
            'Set them equal and move everything to one side.',
          ),
          L(
            `${m(`${poly([1, 'x^2'], [-mm, 'x'], [c - d, ''])} = 0`)} ni yeching.`,
            `Решите ${m(`${poly([1, 'x^2'], [-mm, 'x'], [c - d, ''])} = 0`)}.`,
            `Solve ${m(`${poly([1, 'x^2'], [-mm, 'x'], [c - d, ''])} = 0`)}.`,
          ),
        ],
        { verify: `max(solve(Eq(x**2 ${sN(c)}, ${mm}*x ${sN(d)}), x))` },
      );
    },
  },
};

export const nonlinearFunctions: SkillDef = {
  id: 'sat-adv-nonlinear-func',
  title: L("Chiziqli bo'lmagan funksiyalar", 'Нелинейные функции', 'Nonlinear functions'),
  theory: L(
    "Kvadrat funksiya $f(x)=a(x-h)^2+k$ ning uchi $(h,k)$ nuqtada; $a>0$ bo'lsa eng kichik qiymati $k$. Standart shaklda uchining $x$ koordinatasi $-\\frac{b}{2a}$. Ko'rsatkichli funksiya $f(t)=P\\cdot r^t$: har bir qadamda qiymat $r$ marta o'zgaradi.",
    'Вершина квадратичной функции $f(x)=a(x-h)^2+k$ — точка $(h,k)$; при $a>0$ наименьшее значение $k$. В стандартном виде $x$-координата вершины $-\\frac{b}{2a}$. Показательная функция $f(t)=P\\cdot r^t$: за каждый шаг значение умножается на $r$.',
    'The quadratic $f(x)=a(x-h)^2+k$ has vertex $(h,k)$; if $a>0$ its minimum value is $k$. In standard form the vertex x-coordinate is $-\\frac{b}{2a}$. An exponential $f(t)=P\\cdot r^t$ multiplies by $r$ each step.',
  ),
  templates: {
    easy: (r) => {
      const a = r.nz(-4, 5);
      const b = r.int(-10, 10);
      const k = r.nz(-5, 5);
      const v = a * k * k + b;
      const f = poly([a, 'x^2'], [b, '']);
      return numeric(
        L(
          `${m(`f(x) = ${f}`)}. ${m(`f(${k})`)} ni toping.`,
          `${m(`f(x) = ${f}`)}. Найдите ${m(`f(${k})`)}.`,
          `If ${m(`f(x) = ${f}`)}, what is ${m(`f(${k})`)}?`,
        ),
        v,
        steps(
          L(
            `${m(`f(${k}) = ${a}\\cdot ${pN(k)}^2 ${b === 0 ? '' : sgn(b)}`)}`,
            `${m(`f(${k}) = ${a}\\cdot ${pN(k)}^2 ${b === 0 ? '' : sgn(b)}`)}`,
            `${m(`f(${k}) = ${a}\\cdot ${pN(k)}^2 ${b === 0 ? '' : sgn(b)}`)}`,
          ),
          L(
            `${m(`= ${a}\\cdot ${k * k} ${sgn(b)} = ${v}`)}`,
            `${m(`= ${a}\\cdot ${k * k} ${sgn(b)} = ${v}`)}`,
            `${m(`= ${a}\\cdot ${k * k} ${sgn(b)} = ${v}`)}`,
          ),
        ),
        [
          L(
            `$x$ o'rniga ${m(k)} qo'ying.`,
            `Подставьте ${m(k)} вместо $x$.`,
            `Substitute ${m(k)} for $x$.`,
          ),
          L(
            `Avval darajani hisoblang: ${m(`${pN(k)}^2 = ${k * k}`)}.`,
            `Сначала степень: ${m(`${pN(k)}^2 = ${k * k}`)}.`,
            `Do the exponent first: ${m(`${pN(k)}^2 = ${k * k}`)}.`,
          ),
          L(
            `${m(`${a}\\cdot ${k * k} = ${a * k * k}`)}, endi ${m(b)} ni qo'shing.`,
            `${m(`${a}\\cdot ${k * k} = ${a * k * k}`)}, теперь прибавьте ${m(b)}.`,
            `${m(`${a}\\cdot ${k * k} = ${a * k * k}`)}; now add ${m(b)}.`,
          ),
        ],
        { verify: `${a}*${pN(k)}**2 ${sN(b)}` },
      );
    },
    medium: (r) => {
      const p0 = r.int(2, 9) * 100;
      const rate = r.pick([2, 3]);
      const d = r.int(2, 6);
      const n = r.int(2, 4);
      const v = p0 * rate ** n;
      const word = { 2: L('ikki', 'вдвое', 'doubles'), 3: L('uch', 'втрое', 'triples') }[rate]!;
      return numeric(
        L(
          `Bakteriyalar soni har ${d} soatda ${word.uz} barobar ortadi. Boshida ${p0} ta bakteriya bor edi. ${n * d} soatdan keyin nechta bo'ladi?`,
          `Число бактерий увеличивается ${word.ru} каждые ${d} ч. Вначале было ${p0} бактерий. Сколько их будет через ${n * d} ч?`,
          `A bacteria population ${word.en} every ${d} hours. It starts at ${p0}. What will the population be after ${n * d} hours?`,
        ),
        v,
        steps(
          L(
            `${m(`${n * d} \\div ${d} = ${n}`)} marta ortadi.`,
            `Рост происходит ${m(`${n * d} \\div ${d} = ${n}`)} раз(а).`,
            `It grows ${m(`${n * d} \\div ${d} = ${n}`)} times.`,
          ),
          L(
            `${m(`${p0}\\cdot ${rate}^{${n}} = ${v}`)}`,
            `${m(`${p0}\\cdot ${rate}^{${n}} = ${v}`)}`,
            `${m(`${p0}\\cdot ${rate}^{${n}} = ${v}`)}`,
          ),
        ),
        [
          L(
            `${n * d} soat ichida necha marta ${word.uz} barobar ortadi?`,
            `Сколько раз произойдёт рост за ${n * d} ч?`,
            `How many times does it multiply in ${n * d} hours?`,
          ),
          L(
            `Model: ${m(`P = ${p0}\\cdot ${rate}^{t/${d}}`)}.`,
            `Модель: ${m(`P = ${p0}\\cdot ${rate}^{t/${d}}`)}.`,
            `Model: ${m(`P = ${p0}\\cdot ${rate}^{t/${d}}`)}.`,
          ),
          L(
            `${m(`${p0}\\cdot ${rate}^{${n}}`)} ni hisoblang.`,
            `Вычислите ${m(`${p0}\\cdot ${rate}^{${n}}`)}.`,
            `Compute ${m(`${p0}\\cdot ${rate}^{${n}}`)}.`,
          ),
        ],
        { verify: `${p0}*${rate}**${n}` },
      );
    },
    hard: (r) => {
      const a = r.int(1, 4);
      const h = r.nz(-6, 6);
      const k = r.int(-12, 12);
      const b = -2 * a * h;
      const c = a * h * h + k;
      const f = poly([a, 'x^2'], [b, 'x'], [c, '']);
      return choice(
        L(
          `${m(`f(x) = ${f}`)} funksiyaning eng kichik qiymati qancha?`,
          `Каково наименьшее значение функции ${m(`f(x) = ${f}`)}?`,
          `What is the minimum value of the function ${m(`f(x) = ${f}`)}?`,
        ),
        m(k),
        // f(0) instead of the vertex value, the vertex x instead of y (and its sign), sign of k.
        [c, h, -h, -k, k + a, c - k === k ? k - 1 : c - k, k - a, k + 2 * a, k - 2 * a].map(m),
        steps(
          L(
            `Uchining $x$ koordinatasi: ${m(`-\\frac{${b}}{2\\cdot ${a}} = ${h}`)}`,
            `$x$-координата вершины: ${m(`-\\frac{${b}}{2\\cdot ${a}} = ${h}`)}`,
            `Vertex x-coordinate: ${m(`-\\frac{${b}}{2\\cdot ${a}} = ${h}`)}`,
          ),
          L(
            `${m(`f(${h}) = ${k}`)} — eng kichik qiymat (chunki ${m(`a = ${a} > 0`)})`,
            `${m(`f(${h}) = ${k}`)} — наименьшее значение (так как ${m(`a = ${a} > 0`)})`,
            `${m(`f(${h}) = ${k}`)} is the minimum (since ${m(`a = ${a} > 0`)})`,
          ),
        ),
        [
          L(
            'Parabola qayerda eng past nuqtaga ega?',
            'Где у параболы самая низкая точка?',
            'Where is the lowest point of the parabola?',
          ),
          L(
            `Uchining $x$ koordinatasi ${m('-\\frac{b}{2a}')}.`,
            `$x$-координата вершины ${m('-\\frac{b}{2a}')}.`,
            `The vertex is at ${m('x = -\\frac{b}{2a}')}.`,
          ),
          L(
            `${m(`x = ${h}`)} ni funksiyaga qo'ying.`,
            `Подставьте ${m(`x = ${h}`)} в функцию.`,
            `Evaluate the function at ${m(`x = ${h}`)}.`,
          ),
        ],
        { verify: `minimum(${a}*x**2 ${sN(b)}*x ${sN(c)}, x)`, target: String(k) },
      );
    },
  },
};

export const advancedSkills = withExtra(
  [equivalentExpressions, nonlinearEquations, nonlinearFunctions],
  ADVANCED_EXTRA,
);
