import { ALGEBRA_EXTRA } from './bank-algebra';
import { withExtra } from './kit';
import { choice, m, numeric } from '../gen/helpers';
import { L, frac, fracPlain, poly, steps, pN, sN, cv } from '../gen/text';
import type { SkillDef } from '../gen/types';

export const linearOneVar: SkillDef = {
  id: 'sat-alg-linear-eq-1',
  title: L(
    "Bir o'zgaruvchili chiziqli tenglamalar",
    'Линейные уравнения с одной переменной',
    'Linear equations in one variable',
  ),
  theory: L(
    "Chiziqli tenglama $ax+b=c$ ko'rinishida bo'ladi. Uni yechish uchun ikkala tomonga bir xil amallarni bajaramiz: avval $b$ ni o'ngga o'tkazamiz, so'ng $a$ ga bo'lamiz: $x=\\frac{c-b}{a}$. Agar tenglama $ax+b=ax+d$ ga keltirilsa: $b\\ne d$ bo'lsa yechim yo'q, $b=d$ bo'lsa cheksiz ko'p yechim bor.",
    'Линейное уравнение имеет вид $ax+b=c$. Чтобы его решить, выполняем одинаковые действия с обеими частями: переносим $b$ вправо и делим на $a$: $x=\\frac{c-b}{a}$. Если уравнение сводится к $ax+b=ax+d$: при $b\\ne d$ решений нет, при $b=d$ — бесконечно много.',
    'A linear equation has the form $ax+b=c$. Solve it by doing the same operation to both sides: move $b$ to the right, then divide by $a$: $x=\\frac{c-b}{a}$. If it reduces to $ax+b=ax+d$: when $b\\ne d$ there is no solution; when $b=d$ there are infinitely many.',
  ),
  templates: {
    easy: (r) => {
      const s = r.int(-9, 12);
      const a = r.int(2, 9);
      const b = r.nz(-20, 20);
      const c = a * s + b;
      const eq = `${poly([a, 'x'], [b, ''])} = ${c}`;
      return numeric(
        L(
          `${m(eq)} bo'lsa, $x$ ning qiymatini toping.`,
          `Найдите $x$, если ${m(eq)}.`,
          `If ${m(eq)}, what is the value of $x$?`,
        ),
        s,
        steps(
          b > 0
            ? L(
                `Ikkala tomondan ${m(b)} ni ayiramiz: ${m(`${cv(a, 'x')} = ${c - b}`)}`,
                `Вычитаем ${m(b)} из обеих частей: ${m(`${cv(a, 'x')} = ${c - b}`)}`,
                `Subtract ${m(b)} from both sides: ${m(`${cv(a, 'x')} = ${c - b}`)}`,
              )
            : L(
                `Ikkala tomonga ${m(-b)} ni qo'shamiz: ${m(`${cv(a, 'x')} = ${c - b}`)}`,
                `Прибавляем ${m(-b)} к обеим частям: ${m(`${cv(a, 'x')} = ${c - b}`)}`,
                `Add ${m(-b)} to both sides: ${m(`${cv(a, 'x')} = ${c - b}`)}`,
              ),
          L(
            `${m(a)} ga bo'lamiz: ${m(`x = ${s}`)}`,
            `Делим на ${m(a)}: ${m(`x = ${s}`)}`,
            `Divide by ${m(a)}: ${m(`x = ${s}`)}`,
          ),
        ),
        [
          L(
            `Chap tomonda ${m(`${cv(a, 'x')}`)} ${b > 0 ? 'ga' : 'dan'} ${m(Math.abs(b))} ${b > 0 ? "qo'shilgan" : 'ayirilgan'}: $x$ ni yolg'iz qoldirish uchun avval shu sonni yo'qoting.`,
            `Слева к ${m(`${cv(a, 'x')}`)} ${b > 0 ? `прибавлено ${m(b)}` : `вычитается ${m(-b)}`}: чтобы оставить $x$ одного, сначала уберите это число.`,
            `On the left, ${m(b > 0 ? b : -b)} is ${b > 0 ? 'added to' : 'subtracted from'} ${m(`${cv(a, 'x')}`)}: remove it first to get $x$ alone.`,
          ),
          b > 0
            ? L(
                `Avval ikkala tomondan ${m(b)} ni ayiring.`,
                `Сначала вычтите ${m(b)} из обеих частей.`,
                `First subtract ${m(b)} from both sides.`,
              )
            : L(
                `Avval ikkala tomonga ${m(-b)} ni qo'shing.`,
                `Сначала прибавьте ${m(-b)} к обеим частям.`,
                `First add ${m(-b)} to both sides.`,
              ),
          L(
            `${m(`${cv(a, 'x')} = ${c - b}`)}. Endi ${m(a)} ga bo'ling.`,
            `${m(`${cv(a, 'x')} = ${c - b}`)}. Теперь разделите на ${m(a)}.`,
            `${m(`${cv(a, 'x')} = ${c - b}`)}. Now divide by ${m(a)}.`,
          ),
        ],
        { verify: `solve(Eq(${a}*x ${sN(b)}, ${c}), x)[0]` },
      );
    },
    medium: (r) => {
      const s = r.int(-8, 10);
      const a = r.int(2, 7);
      const b = r.nz(-6, 6);
      let c = r.int(1, 9);
      if (c === a) c = a + 1;
      const d = a * (s + b) - c * s;
      const lhs = `${a}(${poly([1, 'x'], [b, ''])})`;
      const rhs = poly([c, 'x'], [d, '']);
      return choice(
        L(
          `${m(`${lhs} = ${rhs}`)} tenglamaning yechimi qaysi?`,
          `Какое значение $x$ является решением уравнения ${m(`${lhs} = ${rhs}`)}?`,
          `What value of $x$ is the solution to ${m(`${lhs} = ${rhs}`)}?`,
        ),
        m(s),
        [-s, s + 1, s - 2, s + 3, 2 * s + 1].map(m),
        steps(
          L(
            `Qavsni ochamiz: ${m(`${poly([a, 'x'], [a * b, ''])} = ${rhs}`)}`,
            `Раскрываем скобки: ${m(`${poly([a, 'x'], [a * b, ''])} = ${rhs}`)}`,
            `Distribute: ${m(`${poly([a, 'x'], [a * b, ''])} = ${rhs}`)}`,
          ),
          L(
            `$x$ li hadlarni chapga, sonlarni o'ngga: ${m(`${poly([a - c, 'x'])} = ${d - a * b}`)}`,
            `Переносим: ${m(`${poly([a - c, 'x'])} = ${d - a * b}`)}`,
            `Collect terms: ${m(`${poly([a - c, 'x'])} = ${d - a * b}`)}`,
          ),
          L(`${m(`x = ${s}`)}`, `${m(`x = ${s}`)}`, `${m(`x = ${s}`)}`),
        ),
        [
          L('Avval qavsni oching.', 'Сначала раскройте скобки.', 'Start by distributing.'),
          L(
            "$x$ qatnashgan hadlarni bir tomonga yig'ing.",
            'Соберите члены с $x$ в одной части.',
            'Get all the $x$ terms on one side.',
          ),
          L(
            `${m(`${poly([a - c, 'x'])} = ${d - a * b}`)} ni yeching.`,
            `Решите ${m(`${poly([a - c, 'x'])} = ${d - a * b}`)}.`,
            `Solve ${m(`${poly([a - c, 'x'])} = ${d - a * b}`)}.`,
          ),
        ],
        { verify: `solve(Eq(${a}*(x ${sN(b)}), ${c}*x ${sN(d)}), x)[0]`, target: String(s) },
      );
    },
    hard: (r) => {
      const p = r.int(2, 9);
      const mm = r.nz(-7, 9);
      const n = p * mm;
      const eq = `p(x ${mm < 0 ? '-' : '+'} ${Math.abs(mm)}) = ${cv(p, 'x')} + n`;
      return numeric(
        L(
          `${m(eq)} tenglama cheksiz ko'p yechimga ega, bu yerda $p$ va $n$ — o'zgarmaslar. $n$ ning qiymati nechaga teng?`,
          `Уравнение ${m(eq)}, где $p$ и $n$ — константы, имеет бесконечно много решений. Чему равно $n$?`,
          `The equation ${m(eq)}, where $p$ and $n$ are constants, has infinitely many solutions. What is the value of $n$?`,
        ),
        n,
        steps(
          L(
            `Chap tomon: ${m(`px ${mm < 0 ? '-' : '+'} ${cv(Math.abs(mm) === 1 ? '' : Math.abs(mm), 'p')}`)}.`,
            `Левая часть: ${m(`px ${mm < 0 ? '-' : '+'} ${cv(Math.abs(mm) === 1 ? '' : Math.abs(mm), 'p')}`)}.`,
            `Left side: ${m(`px ${mm < 0 ? '-' : '+'} ${cv(Math.abs(mm) === 1 ? '' : Math.abs(mm), 'p')}`)}.`,
          ),
          L(
            `Cheksiz yechim uchun koeffitsiyentlar teng: ${m(`p = ${p}`)}.`,
            `Для бесконечного числа решений коэффициенты равны: ${m(`p = ${p}`)}.`,
            `For infinitely many solutions the coefficients match: ${m(`p = ${p}`)}.`,
          ),
          L(
            `Ozod hadlar ham teng: ${m(`n = ${mm}\\cdot ${p} = ${n}`)}.`,
            `Свободные члены тоже равны: ${m(`n = ${mm}\\cdot ${p} = ${n}`)}.`,
            `Constants match too: ${m(`n = ${mm}\\cdot ${p} = ${n}`)}.`,
          ),
        ),
        [
          L(
            "Tenglama qachon cheksiz ko'p yechimga ega bo'ladi?",
            'Когда уравнение имеет бесконечно много решений?',
            'When does an equation have infinitely many solutions?',
          ),
          L(
            "Ikkala tomon bir xil ifoda bo'lishi kerak: $x$ oldidagi koeffitsiyentlar va ozod hadlar teng.",
            'Обе части должны совпадать: равны коэффициенты при $x$ и свободные члены.',
            'Both sides must be identical: equal $x$-coefficients and equal constants.',
          ),
          L(
            `Demak ${m(`p=${p}`)}; endi ozod hadlarni tenglang.`,
            `Значит ${m(`p=${p}`)}; теперь приравняйте свободные члены.`,
            `So ${m(`p=${p}`)}; now match the constants.`,
          ),
        ],
        { verify: `${p}*${pN(mm)}` },
      );
    },
  },
};

export const linearFunctions: SkillDef = {
  id: 'sat-alg-linear-func',
  title: L('Chiziqli funksiyalar', 'Линейные функции', 'Linear functions'),
  theory: L(
    "Chiziqli funksiya $f(x)=mx+b$: $m$ — burchak koeffitsiyenti (x bir birlikka oshganda f qanchaga o'zgaradi), $b$ — boshlang'ich qiymat ($f(0)$). Ikki nuqta orqali: $m=\\frac{y_2-y_1}{x_2-x_1}$.",
    'Линейная функция $f(x)=mx+b$: $m$ — угловой коэффициент (на сколько меняется f при увеличении x на 1), $b$ — начальное значение ($f(0)$). По двум точкам: $m=\\frac{y_2-y_1}{x_2-x_1}$.',
    'A linear function is $f(x)=mx+b$: $m$ is the slope (how much f changes when x increases by 1) and $b$ is the starting value $f(0)$. From two points: $m=\\frac{y_2-y_1}{x_2-x_1}$.',
  ),
  templates: {
    easy: (r) => {
      const a = r.nz(-6, 8);
      const b = r.nz(-15, 15);
      const k = r.nz(-5, 6);
      const v = a * k + b;
      const f = poly([a, 'x'], [b, '']);
      return numeric(
        L(
          `${m(`f(x) = ${f}`)} funksiya berilgan. ${m(`f(${k})`)} ni toping.`,
          `Дана функция ${m(`f(x) = ${f}`)}. Найдите ${m(`f(${k})`)}.`,
          `The function $f$ is defined by ${m(`f(x) = ${f}`)}. What is ${m(`f(${k})`)}?`,
        ),
        v,
        steps(
          L(
            `$x$ o'rniga ${m(k)} qo'yamiz: ${m(`f(${k}) = ${a}\\cdot ${pN(k)} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`)}`,
            `Подставляем ${m(k)}: ${m(`f(${k}) = ${a}\\cdot ${pN(k)} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`)}`,
            `Substitute ${m(k)}: ${m(`f(${k}) = ${a}\\cdot ${pN(k)} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`)}`,
          ),
          L(`${m(`= ${v}`)}`, `${m(`= ${v}`)}`, `${m(`= ${v}`)}`),
        ),
        [
          L(
            `${m(`f(${k})`)} nimani anglatadi?`,
            `Что означает ${m(`f(${k})`)}?`,
            `What does ${m(`f(${k})`)} mean?`,
          ),
          L(
            `Formulada $x$ ni ${m(k)} bilan almashtiring.`,
            `Замените $x$ на ${m(k)} в формуле.`,
            `Replace $x$ with ${m(k)} in the formula.`,
          ),
          L(
            `${m(`${a}\\cdot ${pN(k)} = ${a * k}`)}; endi ${m(b)} ni qo'shing.`,
            `${m(`${a}\\cdot ${pN(k)} = ${a * k}`)}; теперь прибавьте ${m(b)}.`,
            `${m(`${a}\\cdot ${pN(k)} = ${a * k}`)}; now add ${m(b)}.`,
          ),
        ],
        { verify: `${pN(a)}*${pN(k)} ${sN(b)}` },
      );
    },
    medium: (r) => {
      const x1 = r.int(-5, 3);
      const dx = r.int(1, 6);
      const x2 = x1 + dx;
      const y1 = r.int(-8, 8);
      const dy = r.nz(-9, 9);
      const y2 = y1 + dy;
      const slope = fracPlain(dy, dx);
      return choice(
        L(
          `To'g'ri chiziq ${m(`(${x1}, ${y1})`)} va ${m(`(${x2}, ${y2})`)} nuqtalardan o'tadi. Uning burchak koeffitsiyenti qancha?`,
          `Прямая проходит через точки ${m(`(${x1}, ${y1})`)} и ${m(`(${x2}, ${y2})`)}. Каков её угловой коэффициент?`,
          `A line passes through the points ${m(`(${x1}, ${y1})`)} and ${m(`(${x2}, ${y2})`)}. What is the slope of the line?`,
        ),
        m(frac(dy, dx)),
        [frac(dx, dy), frac(-dy, dx), frac(dy + 1, dx), frac(dy, dx + 1), frac(-dx, dy)].map(m),
        steps(
          L(
            `${m(`m = \\frac{y_2-y_1}{x_2-x_1}`)}`,
            `${m(`m = \\frac{y_2-y_1}{x_2-x_1}`)}`,
            `${m(`m = \\frac{y_2-y_1}{x_2-x_1}`)}`,
          ),
          L(
            `${m(`m = \\frac{${y2}-${pN(y1)}}{${x2}-${pN(x1)}} = ${frac(dy, dx)}`)}`,
            `${m(`m = \\frac{${y2}-${pN(y1)}}{${x2}-${pN(x1)}} = ${frac(dy, dx)}`)}`,
            `${m(`m = \\frac{${y2}-${pN(y1)}}{${x2}-${pN(x1)}} = ${frac(dy, dx)}`)}`,
          ),
        ),
        [
          L(
            "Burchak koeffitsiyenti — y ning o'zgarishi x ning o'zgarishiga nisbati.",
            'Угловой коэффициент — отношение изменения y к изменению x.',
            'Slope is the change in y divided by the change in x.',
          ),
          L(
            `y o'zgarishi: ${m(`${y2}-${pN(y1)}`)}.`,
            `Изменение y: ${m(`${y2}-${pN(y1)}`)}.`,
            `Change in y: ${m(`${y2}-${pN(y1)}`)}.`,
          ),
          L(
            `x o'zgarishi: ${m(dx)}. Endi bo'ling.`,
            `Изменение x: ${m(dx)}. Теперь разделите.`,
            `Change in x: ${m(dx)}. Now divide.`,
          ),
        ],
        { verify: `Rational(${dy}, ${dx})`, target: slope },
      );
    },
    hard: (r) => {
      const fee = r.int(4, 12) * 1000;
      const perKm = r.int(2, 6) * 500;
      const k1 = r.int(2, 5);
      const k2 = k1 + r.int(3, 6);
      const k3 = k2 + r.int(2, 8);
      const c1 = fee + perKm * k1;
      const c2 = fee + perKm * k2;
      const c3 = fee + perKm * k3;
      return numeric(
        L(
          `Taksi narxi masofaga chiziqli bog'liq. ${k1} km yo'l ${c1} so'm, ${k2} km yo'l ${c2} so'm turadi. ${k3} km yo'l necha so'm turadi?`,
          `Стоимость такси линейно зависит от расстояния. Поездка на ${k1} км стоит ${c1} сумов, на ${k2} км — ${c2} сумов. Сколько стоит поездка на ${k3} км?`,
          `A taxi fare is a linear function of distance. A ${k1} km ride costs ${c1} sum and a ${k2} km ride costs ${c2} sum. How much does a ${k3} km ride cost, in sum?`,
        ),
        c3,
        steps(
          L(
            `1 km narxi: ${m(`\\frac{${c2}-${c1}}{${k2}-${k1}} = ${perKm}`)}`,
            `Цена за 1 км: ${m(`\\frac{${c2}-${c1}}{${k2}-${k1}} = ${perKm}`)}`,
            `Cost per km: ${m(`\\frac{${c2}-${c1}}{${k2}-${k1}} = ${perKm}`)}`,
          ),
          L(
            `Boshlang'ich to'lov: ${m(`${c1} - ${perKm}\\cdot ${k1} = ${fee}`)}`,
            `Посадка: ${m(`${c1} - ${perKm}\\cdot ${k1} = ${fee}`)}`,
            `Base fee: ${m(`${c1} - ${perKm}\\cdot ${k1} = ${fee}`)}`,
          ),
          L(
            `${m(`${fee} + ${perKm}\\cdot ${k3} = ${c3}`)}`,
            `${m(`${fee} + ${perKm}\\cdot ${k3} = ${c3}`)}`,
            `${m(`${fee} + ${perKm}\\cdot ${k3} = ${c3}`)}`,
          ),
        ),
        [
          L(
            "Narxni $C(d)=md+b$ ko'rinishida yozib ko'ring.",
            'Запишите цену как $C(d)=md+b$.',
            'Write the fare as $C(d)=md+b$.',
          ),
          L(
            "Ikki ma'lumotdan 1 km narxini ($m$) toping.",
            'По двум данным найдите цену 1 км ($m$).',
            'Use the two data points to find the cost per km ($m$).',
          ),
          L(
            `${m(`m = ${perKm}`)}. Endi $b$ ni topib, ${m(`d=${k3}`)} ni qo'ying.`,
            `${m(`m = ${perKm}`)}. Найдите $b$ и подставьте ${m(`d=${k3}`)}.`,
            `${m(`m = ${perKm}`)}. Find $b$, then plug in ${m(`d=${k3}`)}.`,
          ),
        ],
        { verify: `${c1} + (${c2}-${c1})/(${k2}-${k1})*(${k3}-${k1})` },
      );
    },
  },
};

export const linearTwoVar: SkillDef = {
  id: 'sat-alg-linear-eq-2',
  title: L(
    "Ikki o'zgaruvchili chiziqli tenglamalar",
    'Линейные уравнения с двумя переменными',
    'Linear equations in two variables',
  ),
  theory: L(
    "$ax+by=c$ tenglamaning grafigi to'g'ri chiziq. Bir o'zgaruvchi ma'lum bo'lsa, ikkinchisini topish uchun uni qo'yib, chiziqli tenglamani yechamiz. $y$ o'qini kesish nuqtasi: $x=0$ bo'lganda $y=\\frac{c}{b}$.",
    'График уравнения $ax+by=c$ — прямая. Если известна одна переменная, подставляем её и решаем линейное уравнение. Пересечение с осью $y$: при $x=0$ $y=\\frac{c}{b}$.',
    'The graph of $ax+by=c$ is a line. If one variable is known, substitute it and solve the resulting linear equation. The y-intercept is found by setting $x=0$: $y=\\frac{c}{b}$.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(2, 7);
      const b = r.int(2, 6);
      const x = r.int(-5, 8);
      const y = r.int(-6, 9);
      const c = a * x + b * y;
      const eq = `${cv(a, 'x')} + ${cv(b, 'y')} = ${c}`;
      return numeric(
        L(
          `${m(eq)} tenglamada ${m(`x = ${x}`)} bo'lsa, $y$ nechaga teng?`,
          `В уравнении ${m(eq)} $x = ${x}$. Чему равно $y$?`,
          `In the equation ${m(eq)}, if ${m(`x = ${x}`)}, what is the value of $y$?`,
        ),
        y,
        steps(
          L(
            `${m(`${a}\\cdot ${pN(x)} + ${cv(b, 'y')} = ${c}`)}`,
            `${m(`${a}\\cdot ${pN(x)} + ${cv(b, 'y')} = ${c}`)}`,
            `${m(`${a}\\cdot ${pN(x)} + ${cv(b, 'y')} = ${c}`)}`,
          ),
          L(
            `${m(`${cv(b, 'y')} = ${c - a * x}`)}, ${m(`y = ${y}`)}`,
            `${m(`${cv(b, 'y')} = ${c - a * x}`)}, ${m(`y = ${y}`)}`,
            `${m(`${cv(b, 'y')} = ${c - a * x}`)}, so ${m(`y = ${y}`)}`,
          ),
        ),
        [
          L(
            "$x$ ning qiymatini tenglamaga qo'ying.",
            'Подставьте значение $x$ в уравнение.',
            'Substitute the value of $x$.',
          ),
          L(
            `${m(`${a}\\cdot ${pN(x)} = ${a * x}`)}. Uni o'ng tomonga o'tkazing.`,
            `${m(`${a}\\cdot ${pN(x)} = ${a * x}`)}. Перенесите это вправо.`,
            `${m(`${a}\\cdot ${pN(x)} = ${a * x}`)}. Move it to the right side.`,
          ),
          L(
            `${m(`${cv(b, 'y')} = ${c - a * x}`)} — endi ${m(b)} ga bo'ling.`,
            `${m(`${cv(b, 'y')} = ${c - a * x}`)} — разделите на ${m(b)}.`,
            `${m(`${cv(b, 'y')} = ${c - a * x}`)} — divide by ${m(b)}.`,
          ),
        ],
        { verify: `solve(Eq(${a}*${pN(x)} + ${b}*y, ${c}), y)[0]` },
      );
    },
    medium: (r) => {
      const a = r.int(2, 9);
      const b = r.pick([2, 3, 4, 5, 6, 8]);
      const c = r.nz(-30, 30);
      const yi = fracPlain(c, b);
      const eq = `${cv(a, 'x')} + ${cv(b, 'y')} = ${c}`;
      return choice(
        L(
          `${m(eq)} to'g'ri chiziq $y$ o'qini qaysi nuqtada kesadi? ($y$ koordinatasini tanlang)`,
          `В какой точке прямая ${m(eq)} пересекает ось $y$? (выберите координату $y$)`,
          `What is the y-coordinate of the y-intercept of the line ${m(eq)}?`,
        ),
        m(frac(c, b)),
        [frac(c, a), frac(-c, b), frac(b, c), String(c), frac(c + a, b)].map(m),
        steps(
          L(
            `$y$ o'qida ${m('x = 0')}: ${m(`${cv(b, 'y')} = ${c}`)}`,
            `На оси $y$: ${m('x = 0')}, ${m(`${cv(b, 'y')} = ${c}`)}`,
            `On the y-axis ${m('x = 0')}, so ${m(`${cv(b, 'y')} = ${c}`)}`,
          ),
          L(`${m(`y = ${frac(c, b)}`)}`, `${m(`y = ${frac(c, b)}`)}`, `${m(`y = ${frac(c, b)}`)}`),
        ),
        [
          L(
            "$y$ o'qidagi har bir nuqtada $x$ nechaga teng?",
            'Чему равен $x$ в любой точке оси $y$?',
            'What is $x$ at every point on the y-axis?',
          ),
          L("$x=0$ ni qo'ying.", 'Подставьте $x=0$.', 'Substitute $x=0$.'),
          L(
            `${m(`${cv(b, 'y')} = ${c}`)} ni yeching.`,
            `Решите ${m(`${cv(b, 'y')} = ${c}`)}.`,
            `Solve ${m(`${cv(b, 'y')} = ${c}`)}.`,
          ),
        ],
        { verify: `Rational(${c}, ${b})`, target: yi },
      );
    },
    hard: (r) => {
      const pa = r.int(3, 8) * 1000;
      let pb = r.int(3, 8) * 1000;
      if (pb === pa) pb += 1000;
      const na = r.int(2, 6);
      const nb = r.int(2, 7);
      const total = pa * na + pb * nb;
      return numeric(
        L(
          `Olma kilosi ${pa} so'm, nok kilosi ${pb} so'm. Dilnoza ${na} kg olma va bir necha kg nok olib, jami ${total} so'm to'ladi. U necha kg nok oldi?`,
          `Килограмм яблок стоит ${pa} сумов, груш — ${pb} сумов. Дилноза купила ${na} кг яблок и несколько кг груш, заплатив всего ${total} сумов. Сколько кг груш она купила?`,
          `Apples cost ${pa} sum per kg and pears cost ${pb} sum per kg. Dilnoza bought ${na} kg of apples and some pears, paying ${total} sum in total. How many kg of pears did she buy?`,
        ),
        nb,
        steps(
          L(
            `${m(`${cv(pa, 'a')} + ${cv(pb, 'p')} = ${total}`)}, bu yerda ${m(`a = ${na}`)}`,
            `${m(`${cv(pa, 'a')} + ${cv(pb, 'p')} = ${total}`)}, где ${m(`a = ${na}`)}`,
            `${m(`${cv(pa, 'a')} + ${cv(pb, 'p')} = ${total}`)} with ${m(`a = ${na}`)}`,
          ),
          L(
            `${m(`${cv(pb, 'p')} = ${total - pa * na}`)}`,
            `${m(`${cv(pb, 'p')} = ${total - pa * na}`)}`,
            `${m(`${cv(pb, 'p')} = ${total - pa * na}`)}`,
          ),
          L(`${m(`p = ${nb}`)}`, `${m(`p = ${nb}`)}`, `${m(`p = ${nb}`)}`),
        ),
        [
          L(
            "Umumiy narxni ikki o'zgaruvchili tenglama bilan yozing.",
            'Запишите общую стоимость уравнением с двумя переменными.',
            'Write the total cost as an equation in two variables.',
          ),
          L(
            `Olma uchun ${m(`${pa}\\cdot ${na}`)} so'm to'langan.`,
            `За яблоки заплачено ${m(`${pa}\\cdot ${na}`)} сумов.`,
            `Apples cost ${m(`${pa}\\cdot ${na}`)} sum.`,
          ),
          L(
            `Qolgan ${m(total - pa * na)} so'mni ${m(pb)} ga bo'ling.`,
            `Разделите оставшиеся ${m(total - pa * na)} на ${m(pb)}.`,
            `Divide the remaining ${m(total - pa * na)} by ${m(pb)}.`,
          ),
        ],
        { verify: `(${total} - ${pa}*${na})/${pb}` },
      );
    },
  },
};

export const systems: SkillDef = {
  id: 'sat-alg-systems',
  title: L(
    'Ikki chiziqli tenglamalar sistemasi',
    'Системы двух линейных уравнений',
    'Systems of two linear equations',
  ),
  theory: L(
    "Sistemani o'rniga qo'yish yoki qo'shish usuli bilan yechamiz. Qo'shish usulida bir o'zgaruvchi yo'qolishi uchun tenglamalarni songa ko'paytirib qo'shamiz. $a_1x+b_1y=c_1$, $a_2x+b_2y=c_2$ sistemaning yechimi yo'q, agar $\\frac{a_1}{a_2}=\\frac{b_1}{b_2}\\ne\\frac{c_1}{c_2}$ bo'lsa (parallel chiziqlar).",
    'Систему решаем подстановкой или сложением. При сложении умножаем уравнения на числа, чтобы одна переменная исчезла. Система $a_1x+b_1y=c_1$, $a_2x+b_2y=c_2$ не имеет решений, если $\\frac{a_1}{a_2}=\\frac{b_1}{b_2}\\ne\\frac{c_1}{c_2}$ (параллельные прямые).',
    'Solve a system by substitution or elimination. In elimination, multiply equations so that one variable cancels when you add them. The system $a_1x+b_1y=c_1$, $a_2x+b_2y=c_2$ has no solution when $\\frac{a_1}{a_2}=\\frac{b_1}{b_2}\\ne\\frac{c_1}{c_2}$ (parallel lines).',
  ),
  templates: {
    easy: (r) => {
      const x = r.int(-5, 12);
      const y = r.int(-6, 10);
      const S = x + y;
      const D = x - y;
      return numeric(
        L(
          `${m(`x + y = ${S}`)} va ${m(`x - y = ${D}`)} bo'lsa, $x$ ni toping.`,
          `Если ${m(`x + y = ${S}`)} и ${m(`x - y = ${D}`)}, найдите $x$.`,
          `If ${m(`x + y = ${S}`)} and ${m(`x - y = ${D}`)}, what is the value of $x$?`,
        ),
        x,
        steps(
          L(
            `Tenglamalarni qo'shamiz: ${m(`2x = ${S + D}`)}`,
            `Складываем уравнения: ${m(`2x = ${S + D}`)}`,
            `Add the equations: ${m(`2x = ${S + D}`)}`,
          ),
          L(`${m(`x = ${x}`)}`, `${m(`x = ${x}`)}`, `${m(`x = ${x}`)}`),
        ),
        [
          L(
            "Tenglamalarni qo'shsangiz, $y$ bilan nima bo'ladi?",
            'Что произойдёт с $y$, если сложить уравнения?',
            'What happens to $y$ if you add the equations?',
          ),
          L(
            "Ikkala tenglamani qo'shing.",
            'Сложите оба уравнения.',
            'Add both equations together.',
          ),
          L(
            `${m(`2x = ${S + D}`)} — ikkiga bo'ling.`,
            `${m(`2x = ${S + D}`)} — разделите на 2.`,
            `${m(`2x = ${S + D}`)} — divide by 2.`,
          ),
        ],
        { verify: `solve([Eq(x+y, ${S}), Eq(x-y, ${D})], [x, y])[x]` },
      );
    },
    medium: (r) => {
      const x = r.int(-4, 7);
      const y = r.int(-4, 7);
      let a1 = 0,
        b1 = 0,
        a2 = 0,
        b2 = 0;
      do {
        a1 = r.int(1, 5);
        b1 = r.nz(-4, 5);
        a2 = r.int(1, 5);
        b2 = r.nz(-4, 5);
      } while (a1 === b1 || a2 === b2 || a1 * b2 === a2 * b1);
      const c1 = a1 * x + b1 * y;
      const c2 = a2 * x + b2 * y;
      const e1 = `${poly([a1, 'x'], [b1, 'y'])} = ${c1}`;
      const e2 = `${poly([a2, 'x'], [b2, 'y'])} = ${c2}`;
      return numeric(
        L(
          `Sistema: ${m(e1)}, ${m(e2)}. Agar ${m('(x, y)')} uning yechimi bo'lsa, ${m('x + y')} nechaga teng?`,
          `Система: ${m(e1)}, ${m(e2)}. Если ${m('(x, y)')} — её решение, чему равно ${m('x + y')}?`,
          `The system ${m(e1)} and ${m(e2)} has solution ${m('(x, y)')}. What is the value of ${m('x + y')}?`,
        ),
        x + y,
        steps(
          L(
            "Bir o'zgaruvchini yo'qotish uchun tenglamalarni mos songa ko'paytiramiz.",
            'Умножаем уравнения на подходящие числа, чтобы исключить переменную.',
            'Multiply the equations so that one variable cancels.',
          ),
          L(
            `Yechim: ${m(`x = ${x},\\ y = ${y}`)}`,
            `Решение: ${m(`x = ${x},\\ y = ${y}`)}`,
            `Solution: ${m(`x = ${x},\\ y = ${y}`)}`,
          ),
          L(`${m(`x + y = ${x + y}`)}`, `${m(`x + y = ${x + y}`)}`, `${m(`x + y = ${x + y}`)}`),
        ),
        [
          L(
            "Qaysi o'zgaruvchini yo'qotish osonroq?",
            'Какую переменную проще исключить?',
            'Which variable is easier to eliminate?',
          ),
          L(
            `Birinchi tenglamani ${m(a2)} ga, ikkinchisini ${m(a1)} ga ko'paytirib ayiring — $x$ yo'qoladi.`,
            `Умножьте первое на ${m(a2)}, второе на ${m(a1)} и вычтите — $x$ исчезнет.`,
            `Multiply the first by ${m(a2)} and the second by ${m(a1)}, then subtract — $x$ cancels.`,
          ),
          L(
            `${m(`y = ${y}`)}. Endi $x$ ni toping va qo'shing.`,
            `${m(`y = ${y}`)}. Найдите $x$ и сложите.`,
            `${m(`y = ${y}`)}. Now find $x$ and add.`,
          ),
        ],
        {
          verify: `(lambda s: s[x] + s[y])(solve([Eq(${a1}*x ${sN(b1)}*y, ${c1}), Eq(${a2}*x ${sN(b2)}*y, ${c2})], [x, y]))`,
        },
      );
    },
    hard: (r) => {
      const a1 = r.int(2, 5);
      const b1 = r.int(2, 7);
      const c1 = r.int(3, 12);
      const k = r.int(2, 4);
      const a2 = k * a1;
      const c2 = k * c1 + r.nz(-5, 5);
      const kk = k * b1;
      return numeric(
        L(
          `${m(`${cv(a1, 'x')} + ${cv(b1, 'y')} = ${c1}`)} va ${m(`${cv(a2, 'x')} + ky = ${c2}`)} sistemaning yechimi yo'q, bu yerda $k$ — o'zgarmas. $k$ ni toping.`,
          `Система ${m(`${cv(a1, 'x')} + ${cv(b1, 'y')} = ${c1}`)} и ${m(`${cv(a2, 'x')} + ky = ${c2}`)}, где $k$ — константа, не имеет решений. Найдите $k$.`,
          `In the system ${m(`${cv(a1, 'x')} + ${cv(b1, 'y')} = ${c1}`)} and ${m(`${cv(a2, 'x')} + ky = ${c2}`)}, $k$ is a constant. If the system has no solution, what is the value of $k$?`,
        ),
        kk,
        steps(
          L(
            "Yechim yo'q — chiziqlar parallel: koeffitsiyentlar proporsional.",
            'Нет решений — прямые параллельны: коэффициенты пропорциональны.',
            'No solution means parallel lines: the coefficients are proportional.',
          ),
          L(
            `${m(`\\frac{${a2}}{${a1}} = ${k}`)}, demak ${m(`k = ${k}\\cdot ${b1} = ${kk}`)}`,
            `${m(`\\frac{${a2}}{${a1}} = ${k}`)}, значит ${m(`k = ${k}\\cdot ${b1} = ${kk}`)}`,
            `${m(`\\frac{${a2}}{${a1}} = ${k}`)}, so ${m(`k = ${k}\\cdot ${b1} = ${kk}`)}`,
          ),
          L(
            `Tekshiruv: ${m(`${k}\\cdot ${c1} = ${k * c1} \\ne ${c2}`)} — chiziqlar ustma-ust emas.`,
            `Проверка: ${m(`${k}\\cdot ${c1} = ${k * c1} \\ne ${c2}`)} — прямые не совпадают.`,
            `Check: ${m(`${k}\\cdot ${c1} = ${k * c1} \\ne ${c2}`)}, so the lines are distinct.`,
          ),
        ),
        [
          L(
            `Yechim yo'q — ${m(`${cv(a1, 'x')} + ${cv(b1, 'y')} = ${c1}`)} va ${m(`${cv(a2, 'x')} + ky = ${c2}`)} chiziqlari parallel: $x$ va $y$ koeffitsiyentlari proporsional, ozod hadlar esa yo'q.`,
            `Нет решений — прямые ${m(`${cv(a1, 'x')} + ${cv(b1, 'y')} = ${c1}`)} и ${m(`${cv(a2, 'x')} + ky = ${c2}`)} параллельны: коэффициенты при $x$ и $y$ пропорциональны, а свободные члены — нет.`,
            `No solution means the lines ${m(`${cv(a1, 'x')} + ${cv(b1, 'y')} = ${c1}`)} and ${m(`${cv(a2, 'x')} + ky = ${c2}`)} are parallel: the $x$- and $y$-coefficients are proportional, the constants are not.`,
          ),
          L(
            `$x$ koeffitsiyentlari nisbati ${m(`\\frac{${a2}}{${a1}} = ${k}`)}; $y$ koeffitsiyentlari ham shunday nisbatda bo'lsin: ${m(`\\frac{k}{${b1}} = ${k}`)}.`,
            `Отношение коэффициентов при $x$: ${m(`\\frac{${a2}}{${a1}} = ${k}`)}; при $y$ — такое же: ${m(`\\frac{k}{${b1}} = ${k}`)}.`,
            `The $x$-coefficients have ratio ${m(`\\frac{${a2}}{${a1}} = ${k}`)}; the $y$-coefficients need the same: ${m(`\\frac{k}{${b1}} = ${k}`)}.`,
          ),
          L(
            `${m(`k = ${k}\\cdot ${b1}`)}; tekshiruv: ${m(`${k}\\cdot ${c1} = ${k * c1} \\ne ${c2}`)} — chiziqlar ustma-ust tushmaydi.`,
            `${m(`k = ${k}\\cdot ${b1}`)}; проверка: ${m(`${k}\\cdot ${c1} = ${k * c1} \\ne ${c2}`)} — прямые не совпадают.`,
            `${m(`k = ${k}\\cdot ${b1}`)}; check: ${m(`${k}\\cdot ${c1} = ${k * c1} \\ne ${c2}`)}, so the lines are distinct.`,
          ),
        ],
        { verify: `${a2}*${b1}/${a1}` },
      );
    },
  },
};

export const inequalities: SkillDef = {
  id: 'sat-alg-inequalities',
  title: L('Chiziqli tengsizliklar', 'Линейные неравенства', 'Linear inequalities'),
  theory: L(
    'Tengsizlik tenglama kabi yechiladi, faqat ikkala tomonni manfiy songa ko\'paytirganda yoki bo\'lganda belgi teskarisiga o\'zgaradi. Masalan, $-2x>6 \\Rightarrow x<-3$. Matnli masalalarda "ko\'pi bilan" — $\\le$, "kamida" — $\\ge$.',
    'Неравенство решается как уравнение, но при умножении или делении на отрицательное число знак меняется на противоположный. Например, $-2x>6 \\Rightarrow x<-3$. В задачах «не более» — $\\le$, «не менее» — $\\ge$.',
    'Solve an inequality like an equation, but flip the sign when multiplying or dividing by a negative number. For example $-2x>6 \\Rightarrow x<-3$. In word problems "at most" means $\\le$ and "at least" means $\\ge$.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(2, 7);
      const b = r.nz(-15, 15);
      const c = r.int(-10, 40);
      const bound = (c - b) / a;
      const ans = Math.ceil(bound) - 1;
      const ineq = `${poly([a, 'x'], [b, ''])} < ${c}`;
      return numeric(
        L(
          `${m(ineq)} tengsizlikni qanoatlantiruvchi eng katta butun son $x$ ni toping.`,
          `Найдите наибольшее целое $x$, удовлетворяющее неравенству ${m(ineq)}.`,
          `What is the greatest integer $x$ that satisfies ${m(ineq)}?`,
        ),
        ans,
        steps(
          L(
            `${m(`${cv(a, 'x')} < ${c - b}`)}`,
            `${m(`${cv(a, 'x')} < ${c - b}`)}`,
            `${m(`${cv(a, 'x')} < ${c - b}`)}`,
          ),
          L(
            `${m(`x < ${frac(c - b, a)}`)}`,
            `${m(`x < ${frac(c - b, a)}`)}`,
            `${m(`x < ${frac(c - b, a)}`)}`,
          ),
          L(
            `Eng katta butun son: ${m(ans)}`,
            `Наибольшее целое: ${m(ans)}`,
            `The greatest integer is ${m(ans)}`,
          ),
        ),
        [
          L(
            'Tengsizlikni tenglama kabi yeching.',
            'Решите неравенство как уравнение.',
            'Solve it like an equation.',
          ),
          L(
            `${m(`x < ${frac(c - b, a)}`)} chiqadi. Bu chegaraning o'zi kiradimi?`,
            `Получится ${m(`x < ${frac(c - b, a)}`)}. Входит ли сама граница?`,
            `You get ${m(`x < ${frac(c - b, a)}`)}. Is the boundary itself included?`,
          ),
          L(
            "Qat'iy tengsizlik: chegaradan kichik eng katta butun sonni oling.",
            'Строгое неравенство: возьмите наибольшее целое меньше границы.',
            'Strict inequality: take the largest integer below the boundary.',
          ),
        ],
        { verify: `ceiling(Rational(${c - b}, ${a})) - 1` },
      );
    },
    medium: (r) => {
      const a = r.int(2, 6);
      const b = r.int(-10, 10);
      const k = r.nz(-6, 6);
      const c = b - a * k;
      const ineq = `${b} - ${cv(a, 'x')} \\ge ${c}`;
      return choice(
        L(
          `${m(ineq)} tengsizlikning yechimi qaysi?`,
          `Какое множество является решением неравенства ${m(ineq)}?`,
          `Which of the following is the solution to ${m(ineq)}?`,
        ),
        `$x \\le ${k}$`,
        [`$x \\ge ${k}$`, `$x \\le ${-k}$`, `$x \\ge ${-k}$`, `$x < ${k}$`, `$x \\le ${k + 1}$`],
        steps(
          L(
            `${m(`-${cv(a, 'x')} \\ge ${c - b}`)}`,
            `${m(`-${cv(a, 'x')} \\ge ${c - b}`)}`,
            `${m(`-${cv(a, 'x')} \\ge ${c - b}`)}`,
          ),
          L(
            `Manfiy ${m(-a)} ga bo'lamiz — belgi o'zgaradi: ${m(`x \\le ${k}`)}`,
            `Делим на отрицательное ${m(-a)} — знак меняется: ${m(`x \\le ${k}`)}`,
            `Divide by the negative ${m(-a)} and flip the sign: ${m(`x \\le ${k}`)}`,
          ),
        ),
        [
          L(
            `Avval ${m(b)} ni o'ng tomonga o'tkazing.`,
            `Сначала перенесите ${m(b)} вправо.`,
            `First move ${m(b)} to the right side.`,
          ),
          L(
            "Endi $x$ oldidagi koeffitsiyent manfiy. Unga bo'lganda nima bo'ladi?",
            'Теперь коэффициент при $x$ отрицательный. Что происходит при делении на него?',
            'The coefficient of $x$ is negative. What happens when you divide by it?',
          ),
          L(
            "Manfiy songa bo'lganda tengsizlik belgisi teskari bo'ladi.",
            'При делении на отрицательное число знак неравенства меняется.',
            'Dividing by a negative number reverses the inequality.',
          ),
        ],
      );
    },
    hard: (r) => {
      const fee = r.int(2, 6) * 10000;
      const price = r.int(3, 9) * 5000;
      const budget = fee + price * r.int(4, 12) + r.int(0, price / 1000 - 1) * 1000;
      const n = Math.floor((budget - fee) / price);
      return numeric(
        L(
          `Sport zaliga a'zolik ${fee} so'm, har bir mashg'ulot ${price} so'm. Aziz oyiga ko'pi bilan ${budget} so'm sarflashi mumkin. U oyiga eng ko'p nechta mashg'ulotga bora oladi?`,
          `Членство в спортзале стоит ${fee} сумов, каждое занятие — ${price} сумов. Азиз может тратить в месяц не более ${budget} сумов. Какое наибольшее число занятий в месяц он может посетить?`,
          `A gym charges a ${fee} sum membership fee plus ${price} sum per session. Aziz can spend at most ${budget} sum per month. What is the greatest number of sessions he can attend in a month?`,
        ),
        n,
        steps(
          L(
            `${m(`${fee} + ${cv(price, 'n')} \\le ${budget}`)}`,
            `${m(`${fee} + ${cv(price, 'n')} \\le ${budget}`)}`,
            `${m(`${fee} + ${cv(price, 'n')} \\le ${budget}`)}`,
          ),
          L(
            `${m(`n \\le ${frac(budget - fee, price)}`)}`,
            `${m(`n \\le ${frac(budget - fee, price)}`)}`,
            `${m(`n \\le ${frac(budget - fee, price)}`)}`,
          ),
          L(
            `$n$ butun son: ${m(`n = ${n}`)}`,
            `$n$ — целое: ${m(`n = ${n}`)}`,
            `$n$ must be a whole number: ${m(`n = ${n}`)}`,
          ),
        ),
        [
          L(
            'Umumiy xarajatni $n$ orqali ifodalang.',
            'Выразите общие расходы через $n$.',
            'Express the total cost in terms of $n$.',
          ),
          L(
            `"Ko'pi bilan" — ${m('\\le')}. ${m(`${fee} + ${cv(price, 'n')} \\le ${budget}`)}`,
            `«Не более» — ${m('\\le')}. ${m(`${fee} + ${cv(price, 'n')} \\le ${budget}`)}`,
            `"At most" means ${m('\\le')}: ${m(`${fee} + ${cv(price, 'n')} \\le ${budget}`)}`,
          ),
          L(
            'Yeching va natijani pastga yaxlitlang.',
            'Решите и округлите вниз.',
            'Solve and round down.',
          ),
        ],
        { verify: `floor(Rational(${budget - fee}, ${price}))` },
      );
    },
  },
};

export const algebraSkills = withExtra(
  [linearOneVar, linearFunctions, linearTwoVar, systems, inequalities],
  ALGEBRA_EXTRA,
);
