import type { SkillDef } from '../gen/types';
import { fmt, frac, fracPlain, pN, sN, cv } from '../gen/text';
import { mc, num, opt, T } from './kit';

/** Russian noun agreement with a count: 1 ученик, 2 ученика, 5 учеников. */
const ruN = (n: number, f: [string, string, string]) => {
  const m = Math.abs(n) % 100;
  const d = m % 10;
  return m >= 11 && m <= 14 ? f[2] : d === 1 ? f[0] : d >= 2 && d <= 4 ? f[1] : f[2];
};

/** Same text in all three languages (pure math). */
const S = (s: string) => T(s, s, s);
/** Decimal for uz/ru (comma) and en (point). */
const dc = (x: number) => fmt(x).replace('.', '{,}');
const dp = (x: number) => fmt(x);
/** Signed number inside a sum: 3 → "+ 3", -3 → "- 3". */
const sg = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);
/** Number in brackets when negative. */
const pb = (n: number) => (n < 0 ? `${pN(n)}` : `${n}`);

// ───────────────────────────── Triangles and their types ─────────────────────────────
const triangleTypes: SkillDef = {
  id: 'g5-triangle-types',
  title: T('Uchburchak va uning turlari', 'Треугольник и его виды', 'Triangles and their types'),
  theory: T(
    `Uchburchak — bir to'g'ri chiziqda yotmagan uchta nuqta (uchlar) va ularni tutashtiruvchi uchta kesmadan (tomonlar) iborat figura: $\\triangle ABC$. Har qanday uchburchakda ichki burchaklar yig'indisi $\\angle A+\\angle B+\\angle C=180^\\circ$. Burchaklari bo'yicha uchburchaklar: o'tkir burchakli (hamma burchaklar $90^\\circ$ dan kichik), to'g'ri burchakli (bitta burchak $90^\\circ$), o'tmas burchakli (bitta burchak $90^\\circ$ dan katta). Tomonlari bo'yicha: turli tomonli, teng yonli (ikki tomoni teng, ular yon tomonlar, uchinchisi asos) va teng tomonli (uchala tomoni teng). Uchburchak tengsizligi: har bir tomon qolgan ikki tomon yig'indisidan kichik. Misol: $\\angle A=35^\\circ$, $\\angle B=47^\\circ$ bo'lsa, $\\angle C=180^\\circ-35^\\circ-47^\\circ=98^\\circ$, demak uchburchak o'tmas burchakli. Tipik xato: turni faqat berilgan ikki burchakka qarab aniqlash — uchinchi burchakni ham hisoblash shart.`,
    'Треугольник — фигура из трёх точек, не лежащих на одной прямой (вершин), и трёх отрезков, их соединяющих (сторон): $\\triangle ABC$. В любом треугольнике сумма внутренних углов $\\angle A+\\angle B+\\angle C=180^\\circ$. По углам треугольники бывают: остроугольные (все углы меньше $90^\\circ$), прямоугольные (один угол $90^\\circ$), тупоугольные (один угол больше $90^\\circ$). По сторонам: разносторонние, равнобедренные (две стороны равны — боковые, третья — основание) и равносторонние (все стороны равны). Неравенство треугольника: каждая сторона меньше суммы двух других. Пример: если $\\angle A=35^\\circ$, $\\angle B=47^\\circ$, то $\\angle C=180^\\circ-35^\\circ-47^\\circ=98^\\circ$, значит, треугольник тупоугольный. Типичная ошибка: определять вид только по двум данным углам — обязательно найдите третий.',
    'A triangle is a figure made of three points not on one line (vertices) and the three segments joining them (sides): $\\triangle ABC$. In every triangle the interior angles add up to $\\angle A+\\angle B+\\angle C=180^\\circ$. By angles, triangles are acute (all angles less than $90^\\circ$), right (one angle is $90^\\circ$) or obtuse (one angle greater than $90^\\circ$). By sides: scalene, isosceles (two equal sides called legs, the third is the base) and equilateral (all three sides equal). Triangle inequality: each side is less than the sum of the other two. Example: if $\\angle A=35^\\circ$ and $\\angle B=47^\\circ$, then $\\angle C=180^\\circ-35^\\circ-47^\\circ=98^\\circ$, so the triangle is obtuse. Typical mistake: judging the type from the two given angles only — always find the third angle.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(20, 100);
      const b = r.int(15, 160 - a);
      const c = 180 - a - b;
      return num(
        T(
          `$\\triangle ABC$ da $\\angle A = ${a}^\\circ$, $\\angle B = ${b}^\\circ$. $\\angle C$ ni toping (gradusda).`,
          `В $\\triangle ABC$ $\\angle A = ${a}^\\circ$, $\\angle B = ${b}^\\circ$. Найдите $\\angle C$ (в градусах).`,
          `In $\\triangle ABC$, $\\angle A = ${a}^\\circ$ and $\\angle B = ${b}^\\circ$. Find $\\angle C$ in degrees.`,
        ),
        c,
        [
          T(
            `Burchaklar yig'indisi: $\\angle A + \\angle B + \\angle C = 180^\\circ$.`,
            'Сумма углов: $\\angle A + \\angle B + \\angle C = 180^\\circ$.',
            'Angle sum: $\\angle A + \\angle B + \\angle C = 180^\\circ$.',
          ),
          S(`$\\angle C = 180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ$`),
        ],
        [
          T(
            `Uchburchak burchaklari yig'indisi nechaga teng?`,
            'Чему равна сумма углов треугольника?',
            'What is the sum of the angles of a triangle?',
          ),
          T(
            `Ma'lum burchaklarni qo'shing: $${a} + ${b} = ${a + b}$.`,
            `Сложите известные углы: $${a} + ${b} = ${a + b}$.`,
            `Add the known angles: $${a} + ${b} = ${a + b}$.`,
          ),
          S(`$180 - ${a + b}$`),
        ],
        `180 - ${a} - ${b}`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      let a = 0;
      let b = 0;
      if (kind === 0) {
        a = r.int(46, 85);
        b = r.int(Math.max(46, 91 - a), Math.min(85, 170 - a));
      } else if (kind === 1) {
        a = r.int(12, 78);
        b = r.int(0, 1) ? 90 - a : 90;
      } else if (r.int(0, 1)) {
        a = r.int(95, 150);
        b = r.int(10, 175 - a);
      } else {
        a = r.int(15, 50);
        b = r.int(10, 85 - a);
      }
      const c = 180 - a - b;
      const m = Math.max(a, b, c);
      const names = [
        opt(`O'tkir burchakli`, 'Остроугольный', 'Acute'),
        opt(`To'g'ri burchakli`, 'Прямоугольный', 'Right'),
        opt(`O'tmas burchakli`, 'Тупоугольный', 'Obtuse'),
      ];
      const why = [
        T(
          `Eng katta burchak $${m}^\\circ < 90^\\circ$ — hamma burchaklar o'tkir.`,
          `Наибольший угол $${m}^\\circ < 90^\\circ$ — все углы острые.`,
          `The largest angle is $${m}^\\circ < 90^\\circ$ — all angles are acute.`,
        ),
        T(
          "Bitta burchak $90^\\circ$ ga teng — uchburchak to'g'ri burchakli.",
          'Один угол равен $90^\\circ$ — треугольник прямоугольный.',
          'One angle equals $90^\\circ$ — the triangle is right.',
        ),
        T(
          `Eng katta burchak $${m}^\\circ > 90^\\circ$ — uchburchak o'tmas burchakli.`,
          `Наибольший угол $${m}^\\circ > 90^\\circ$ — треугольник тупоугольный.`,
          `The largest angle is $${m}^\\circ > 90^\\circ$ — the triangle is obtuse.`,
        ),
      ][kind]!;
      return mc(
        T(
          `Uchburchakning ikki burchagi $${a}^\\circ$ va $${b}^\\circ$. Uchburchak burchaklari bo'yicha qanday turga kiradi?`,
          `Два угла треугольника равны $${a}^\\circ$ и $${b}^\\circ$. Каков вид треугольника по углам?`,
          `Two angles of a triangle are $${a}^\\circ$ and $${b}^\\circ$. What type is the triangle by its angles?`,
        ),
        names[kind]!,
        [
          ...names.filter((_, i) => i !== kind),
          opt(
            'Bunday uchburchak mavjud emas',
            'Такого треугольника не существует',
            'No such triangle exists',
          ),
        ],
        [S(`$180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ$`), why],
        [
          T(
            'Avval uchinchi burchakni toping.',
            'Сначала найдите третий угол.',
            'First find the third angle.',
          ),
          T(
            `Uchinchi burchak: $180 - ${a} - ${b}$.`,
            `Третий угол: $180 - ${a} - ${b}$.`,
            `The third angle: $180 - ${a} - ${b}$.`,
          ),
          T(
            `Eng katta burchakni $90^\\circ$ bilan solishtiring.`,
            'Сравните наибольший угол с $90^\\circ$.',
            'Compare the largest angle with $90^\\circ$.',
          ),
        ],
        `1 + Min(Max(Max(${a}, ${b}, 180 - ${a} - ${b}) - 89, 0), 2)`,
        String(kind + 1),
      );
    },
    hard: (r) => {
      const a = r.int(2, 12);
      const b = r.int(2 * a, 2 * a + 15);
      const P = 2 * b + a;
      return num(
        T(
          `Teng yonli uchburchakning ikki tomoni ${a} sm va ${b} sm. Uning perimetrini toping (sm).`,
          `Две стороны равнобедренного треугольника равны ${a} см и ${b} см. Найдите его периметр (см).`,
          `Two sides of an isosceles triangle are ${a} cm and ${b} cm. Find its perimeter (cm).`,
        ),
        P,
        [
          T(
            `Agar yon tomonlar ${a} sm bo'lsa: $${a} + ${a} = ${2 * a} \\le ${b}$ — uchburchak tengsizligi bajarilmaydi.`,
            `Если боковые стороны по ${a} см: $${a} + ${a} = ${2 * a} \\le ${b}$ — неравенство треугольника нарушено.`,
            `If the legs were ${a} cm: $${a} + ${a} = ${2 * a} \\le ${b}$ — the triangle inequality fails.`,
          ),
          T(
            `Demak yon tomonlar ${b} sm, asos ${a} sm: $${b} + ${b} > ${a}$ — mumkin.`,
            `Значит, боковые стороны по ${b} см, основание ${a} см: $${b} + ${b} > ${a}$ — возможно.`,
            `So the legs are ${b} cm and the base is ${a} cm: $${b} + ${b} > ${a}$ — possible.`,
          ),
          S(`$P = ${b} + ${b} + ${a} = ${P}$`),
        ],
        [
          T(
            'Qaysi tomon ikki marta takrorlanadi — ikki holat bor.',
            'Какая сторона повторяется дважды — два случая.',
            'Which side appears twice? There are two cases.',
          ),
          T(
            'Har bir holatda uchburchak tengsizligini tekshiring.',
            'В каждом случае проверьте неравенство треугольника.',
            'Check the triangle inequality in each case.',
          ),
          T(
            `$${a} + ${a}$ ni $${b}$ bilan solishtiring.`,
            `Сравните $${a} + ${a}$ с $${b}$.`,
            `Compare $${a} + ${a}$ with $${b}$.`,
          ),
        ],
        `2*${b} + ${a}`,
      );
    },
  },
};

// ───────────────────────────── Surface area of a box ─────────────────────────────
const surfaceBox: SkillDef = {
  id: 'g5-surface-box',
  title: T(
    `To'g'ri burchakli parallelepiped sirti`,
    'Площадь поверхности прямоугольного параллелепипеда',
    'Surface area of a box',
  ),
  theory: T(
    `To'g'ri burchakli parallelepipedning 6 ta yog'i bor, ular juft-juft teng to'g'ri to'rtburchaklar. O'lchamlari $a$ (uzunlik), $b$ (eni), $c$ (balandlik) bo'lsa, to'la sirt yuzi $S=2(ab+bc+ac)$. Kubda hamma qirralar teng ($a$), shuning uchun $S=6a^2$. Misol: $5\\times3\\times2$ sm quti uchun $S=2(5\\cdot3+3\\cdot2+5\\cdot2)=2(15+6+10)=62$ sm². Qopqog'i yo'q quti (akvarium) uchun yuqori yoq hisobga olinmaydi: $S=ab+2ac+2bc$. Yuz kvadrat birliklarda (sm², dm², m²), hajm esa kub birliklarda o'lchanadi. Tipik xatolar: yig'indini 2 ga ko'paytirishni unutish (faqat 3 ta yoqni hisoblash) yoki sirt yuzini hajm $abc$ bilan adashtirish.`,
    'У прямоугольного параллелепипеда 6 граней — попарно равные прямоугольники. Если его измерения $a$ (длина), $b$ (ширина), $c$ (высота), то площадь полной поверхности $S=2(ab+bc+ac)$. У куба все рёбра равны $a$, поэтому $S=6a^2$. Пример: для коробки $5\\times3\\times2$ см $S=2(5\\cdot3+3\\cdot2+5\\cdot2)=2(15+6+10)=62$ см². Для коробки без крышки (аквариума) верхняя грань не считается: $S=ab+2ac+2bc$. Площадь измеряют в квадратных единицах (см², дм², м²), объём — в кубических. Типичные ошибки: забыть умножить сумму на 2 (посчитать только 3 грани) или спутать площадь поверхности с объёмом $abc$.',
    'A rectangular box has 6 faces, which are equal rectangles in pairs. If its dimensions are $a$ (length), $b$ (width) and $c$ (height), the total surface area is $S=2(ab+bc+ac)$. A cube has all edges equal to $a$, so $S=6a^2$. Example: for a $5\\times3\\times2$ cm box, $S=2(5\\cdot3+3\\cdot2+5\\cdot2)=2(15+6+10)=62$ cm². For a box without a lid (an aquarium) the top face is not counted: $S=ab+2ac+2bc$. Area is measured in square units (cm², dm², m²), volume in cubic units. Typical mistakes: forgetting to double the sum (counting only 3 faces) or confusing surface area with the volume $abc$.',
  ),
  templates: {
    easy: (r) => {
      const cube = r.int(0, 3) === 0;
      const a = r.int(2, 15);
      const b = cube ? a : r.int(2, 12);
      const c = cube ? a : r.int(2, 10);
      const v = 2 * (a * b + b * c + a * c);
      const stem = cube
        ? T(
            `Kubning qirrasi ${a} sm. Uning to'la sirt yuzini toping (sm²).`,
            `Ребро куба ${a} см. Найдите площадь его полной поверхности (см²).`,
            `The edge of a cube is ${a} cm. Find its total surface area (cm²).`,
          )
        : T(
            `To'g'ri burchakli parallelepipedning o'lchamlari ${a} sm, ${b} sm va ${c} sm. To'la sirt yuzini toping (sm²).`,
            `Измерения прямоугольного параллелепипеда ${a} см, ${b} см и ${c} см. Найдите площадь полной поверхности (см²).`,
            `A box measures ${a} cm by ${b} cm by ${c} cm. Find its total surface area (cm²).`,
          );
      return num(
        stem,
        v,
        cube
          ? [
              T(
                `Kubning 6 ta teng kvadrat yog'i bor: $S = 6a^2$.`,
                'У куба 6 равных квадратных граней: $S = 6a^2$.',
                'A cube has 6 equal square faces: $S = 6a^2$.',
              ),
              S(`$S = 6\\cdot ${a}^2 = 6\\cdot ${a * a} = ${v}$`),
            ]
          : [
              S(`$ab = ${a * b}$, $bc = ${b * c}$, $ac = ${a * c}$`),
              S(`$S = 2(${a * b} + ${b * c} + ${a * c}) = ${v}$`),
            ],
        [
          cube
            ? T(
                `Qirrasi ${a} sm bo'lgan kubning nechta yog'i bor va ular qanday?`,
                `Сколько граней у куба с ребром ${a} см и какие они?`,
                `How many faces does a cube with edge ${a} cm have, and what are they like?`,
              )
            : T(
                `Nechta yoq bor? Ularning o'lchamlari: $${a}\\times ${b}$, $${b}\\times ${c}$, $${a}\\times ${c}$.`,
                `Сколько граней? Их размеры: $${a}\\times ${b}$, $${b}\\times ${c}$, $${a}\\times ${c}$.`,
                `How many faces are there? Their sizes are $${a}\\times ${b}$, $${b}\\times ${c}$, $${a}\\times ${c}$.`,
              ),
          T(
            `Qarama-qarshi yoqlar teng — har bir o'lchamdagi yoq ikkitadan.`,
            'Противоположные грани равны — граней каждого размера по две.',
            'Opposite faces are equal — there are two faces of each size.',
          ),
          S(
            cube
              ? `$S = 6a^2 = 6\\cdot ${a}^2$`
              : `$S = 2(${a}\\cdot ${b} + ${b}\\cdot ${c} + ${a}\\cdot ${c})$`,
          ),
        ],
        `2*(${a}*${b} + ${b}*${c} + ${a}*${c})`,
      );
    },
    medium: (r) => {
      const a = r.int(3, 12);
      const b = r.int(2, 8);
      const c = r.int(2, 8);
      const v = a * b + 2 * a * c + 2 * b * c;
      return num(
        T(
          `Qopqog'i yo'q akvariumning uzunligi ${a} dm, eni ${b} dm, balandligi ${c} dm. Uni yasash uchun necha dm² shisha kerak?`,
          `Аквариум без крышки имеет длину ${a} дм, ширину ${b} дм и высоту ${c} дм. Сколько дм² стекла нужно для него?`,
          `An aquarium without a lid is ${a} dm long, ${b} dm wide and ${c} dm high. How many dm² of glass are needed to make it?`,
        ),
        v,
        [
          T(
            `Tub: $${a}\\cdot ${b} = ${a * b}$; old va orqa devor: $2\\cdot ${a}\\cdot ${c} = ${2 * a * c}$; yon devorlar: $2\\cdot ${b}\\cdot ${c} = ${2 * b * c}$.`,
            `Дно: $${a}\\cdot ${b} = ${a * b}$; передняя и задняя стенки: $2\\cdot ${a}\\cdot ${c} = ${2 * a * c}$; боковые: $2\\cdot ${b}\\cdot ${c} = ${2 * b * c}$.`,
            `Bottom: $${a}\\cdot ${b} = ${a * b}$; front and back: $2\\cdot ${a}\\cdot ${c} = ${2 * a * c}$; sides: $2\\cdot ${b}\\cdot ${c} = ${2 * b * c}$.`,
          ),
          S(`$S = ${a * b} + ${2 * a * c} + ${2 * b * c} = ${v}$`),
        ],
        [
          T(
            `Qopqoq yo'q — nechta yoq qoladi? Tub $${a}\\times ${b}$ dm.`,
            `Крышки нет — сколько граней остаётся? Дно $${a}\\times ${b}$ дм.`,
            `No lid — how many faces remain? The bottom is $${a}\\times ${b}$ dm.`,
          ),
          T(
            `Tub bitta, devorlar to'rtta: ikkitasi $${a}\\times ${c}$, ikkitasi $${b}\\times ${c}$.`,
            `Дно одно, стенок четыре: две $${a}\\times ${c}$ и две $${b}\\times ${c}$.`,
            `One bottom and four walls: two of $${a}\\times ${c}$ and two of $${b}\\times ${c}$.`,
          ),
          S(
            `$S = ab + 2ac + 2bc = ${a}\\cdot ${b} + 2\\cdot ${a}\\cdot ${c} + 2\\cdot ${b}\\cdot ${c}$`,
          ),
        ],
        `${a}*${b} + 2*${a}*${c} + 2*${b}*${c}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const a = r.int(1, 9);
        const k = r.int(2, 6);
        const v = 2 * a * a + 4 * k * a * a;
        return num(
          T(
            `Qirrasi ${a} sm bo'lgan ${k} ta kub bir qatorga yopishtirilib, parallelepiped hosil qilindi. Uning to'la sirt yuzini toping (sm²).`,
            `${k} куба с ребром ${a} см склеили в один ряд и получили параллелепипед. Найдите площадь его полной поверхности (см²).`,
            `${k} cubes with edge ${a} cm are glued in a row to form a box. Find the total surface area of the box (cm²).`,
          ),
          v,
          [
            T(
              `Parallelepiped o'lchamlari: $${a}\\times ${a}\\times ${k * a}$.`,
              `Измерения параллелепипеда: $${a}\\times ${a}\\times ${k * a}$.`,
              `The box measures $${a}\\times ${a}\\times ${k * a}$.`,
            ),
            S(
              `$S = 2(${a}\\cdot ${a} + ${a}\\cdot ${k * a} + ${a}\\cdot ${k * a}) = 2(${a * a} + ${2 * k * a * a}) = ${v}$`,
            ),
          ],
          [
            T(
              'Yopishgan yoqlar ichkarida qoladi.',
              'Склеенные грани оказываются внутри.',
              'The glued faces end up inside.',
            ),
            T(
              "Hosil bo'lgan jismning o'lchamlarini toping.",
              'Найдите измерения получившегося тела.',
              'Find the dimensions of the new solid.',
            ),
            S(`$a = ${a}$, $b = ${a}$, $c = ${k}\\cdot ${a}$`),
          ],
          `2*(${a}*${a} + 2*${a}*${k * a})`,
        );
      }
      const n = r.int(2, 9);
      const v = 6 * n ** 3 - 6 * n * n;
      return num(
        T(
          `Qirrasi ${n} sm bo'lgan kub qirrasi 1 sm bo'lgan kubchalarga arralandi. Hamma kubchalar sirtlari yig'indisi katta kub sirtidan necha sm² ga ortiq?`,
          `Куб с ребром ${n} см распилили на кубики с ребром 1 см. На сколько см² суммарная поверхность всех кубиков больше поверхности большого куба?`,
          `A cube with edge ${n} cm is sawn into unit cubes with edge 1 cm. By how many cm² is the total surface of all small cubes greater than that of the big cube?`,
        ),
        v,
        [
          T(
            `Kubchalar soni $${n}^3 = ${n ** 3}$, har birining sirti 6 sm²: jami $${6 * n ** 3}$.`,
            `Кубиков $${n}^3 = ${n ** 3}$, у каждого поверхность 6 см²: всего $${6 * n ** 3}$.`,
            `There are $${n}^3 = ${n ** 3}$ small cubes, each with surface 6 cm²: $${6 * n ** 3}$ in total.`,
          ),
          T(
            `Katta kub sirti $6\\cdot ${n}^2 = ${6 * n * n}$; farq $${6 * n ** 3} - ${6 * n * n} = ${v}$.`,
            `Поверхность большого куба $6\\cdot ${n}^2 = ${6 * n * n}$; разность $${6 * n ** 3} - ${6 * n * n} = ${v}$.`,
            `The big cube has $6\\cdot ${n}^2 = ${6 * n * n}$; difference $${6 * n ** 3} - ${6 * n * n} = ${v}$.`,
          ),
        ],
        [
          T(
            "Nechta kubcha hosil bo'ladi?",
            'Сколько получится кубиков?',
            'How many small cubes are there?',
          ),
          T(
            'Bitta kubchaning sirti 6 sm².',
            'Поверхность одного кубика 6 см².',
            'One small cube has surface 6 cm².',
          ),
          S(`$6\\cdot ${n}^3 - 6\\cdot ${n}^2$`),
        ],
        `6*${n}**3 - 6*${n}**2`,
      );
    },
  },
};

// ───────────────────────────── Equations (grade 5) ─────────────────────────────
const equations5: SkillDef = {
  id: 'g5-equations',
  title: T('Tenglamalar', 'Уравнения', 'Equations'),
  theory: T(
    `Tenglama — noma'lum son harf bilan belgilangan tenglik, masalan $x+17=45$. Tenglamani yechish — tenglikni to'g'ri qiladigan $x$ ni (ildizni) topish. Noma'lum komponent amallar orasidagi bog'lanish orqali topiladi: noma'lum qo'shiluvchi = yig'indi − ma'lum qo'shiluvchi; noma'lum kamayuvchi = ayirma + ayriluvchi; noma'lum ayriluvchi = kamayuvchi − ayirma; noma'lum ko'paytuvchi = ko'paytma : ma'lum ko'paytuvchi; noma'lum bo'linuvchi = bo'linma · bo'luvchi. Murakkab tenglamani «tashqi» amaldan boshlab yechamiz. Misol: $3x+14=50$; $3x=50-14=36$; $x=36:3=12$. Tekshirish: $3\\cdot12+14=50$ ✓. O'xshash hadlar birlashtiriladi: $5x+3x=8x$. Tipik xato: $x-8=20$ da $x=20-8$ deb yozish (to'g'risi $x=20+8=28$). Javobni doim tenglamaga qo'yib tekshiring.`,
    'Уравнение — равенство, в котором неизвестное число обозначено буквой, например $x+17=45$. Решить уравнение — найти значение $x$ (корень), при котором равенство верно. Неизвестный компонент находят по связи между действиями: неизвестное слагаемое = сумма − известное слагаемое; уменьшаемое = разность + вычитаемое; вычитаемое = уменьшаемое − разность; неизвестный множитель = произведение : известный множитель; делимое = частное · делитель. Сложное уравнение решаем, начиная с «внешнего» действия. Пример: $3x+14=50$; $3x=50-14=36$; $x=36:3=12$. Проверка: $3\\cdot12+14=50$ ✓. Подобные слагаемые объединяют: $5x+3x=8x$. Типичная ошибка: в $x-8=20$ писать $x=20-8$ (правильно $x=20+8=28$). Всегда проверяйте корень подстановкой.',
    'An equation is an equality in which an unknown number is denoted by a letter, for example $x+17=45$. Solving it means finding the value of $x$ (the root) that makes it true. An unknown component is found from the links between operations: unknown addend = sum − known addend; minuend = difference + subtrahend; subtrahend = minuend − difference; unknown factor = product ÷ known factor; dividend = quotient · divisor. A complex equation is solved starting with the "outer" operation. Example: $3x+14=50$; $3x=50-14=36$; $x=36:3=12$. Check: $3\\cdot12+14=50$ ✓. Like terms are combined: $5x+3x=8x$. Typical mistake: in $x-8=20$ writing $x=20-8$ (correct: $x=20+8=28$). Always check the root by substitution.',
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 4);
      const x = r.int(5, 99);
      const a = r.int(3, 60);
      let eq = '';
      let step = '';
      let rule: [string, string, string] = ['', '', ''];
      let ver = '';
      let ans = x;
      if (kind === 0) {
        eq = `x + ${a} = ${x + a}`;
        step = `x = ${x + a} - ${a} = ${x}`;
        rule = [
          "Noma'lum qo'shiluvchi = yig'indi − qo'shiluvchi.",
          'Неизвестное слагаемое = сумма − слагаемое.',
          'Unknown addend = sum − addend.',
        ];
        ver = `${x + a} - ${a}`;
      } else if (kind === 1) {
        eq = `x - ${a} = ${x}`;
        step = `x = ${x} + ${a} = ${x + a}`;
        ans = x + a;
        rule = [
          'Kamayuvchi = ayirma + ayriluvchi.',
          'Уменьшаемое = разность + вычитаемое.',
          'Minuend = difference + subtrahend.',
        ];
        ver = `${x} + ${a}`;
      } else if (kind === 2) {
        eq = `${x + a} - x = ${a}`;
        step = `x = ${x + a} - ${a} = ${x}`;
        rule = [
          'Ayriluvchi = kamayuvchi − ayirma.',
          'Вычитаемое = уменьшаемое − разность.',
          'Subtrahend = minuend − difference.',
        ];
        ver = `${x + a} - ${a}`;
      } else if (kind === 3) {
        const k = r.int(2, 9);
        eq = `${cv(k, 'x')} = ${k * x}`;
        step = `x = ${k * x} : ${k} = ${x}`;
        rule = [
          "Ko'paytuvchi = ko'paytma : ko'paytuvchi.",
          'Множитель = произведение : множитель.',
          'Factor = product ÷ factor.',
        ];
        ver = `${k * x}/${k}`;
      } else {
        const k = r.int(2, 9);
        eq = `x : ${k} = ${x}`;
        step = `x = ${x}\\cdot ${k} = ${x * k}`;
        rule = [
          "Bo'linuvchi = bo'linma · bo'luvchi.",
          'Делимое = частное · делитель.',
          'Dividend = quotient · divisor.',
        ];
        ver = `${x}*${k}`;
        ans = x * k;
      }
      return num(
        T(
          `Tenglamani yeching: $${eq}$`,
          `Решите уравнение: $${eq}$`,
          `Solve the equation $${eq}$.`,
        ),
        ans,
        [T(...rule), S(`$${step}$`)],
        [
          T(
            `$x$ qaysi komponent: qo'shiluvchi, kamayuvchi, ayriluvchi, ko'paytuvchi yoki bo'linuvchi?`,
            '$x$ — какой компонент: слагаемое, уменьшаемое, вычитаемое, множитель или делимое?',
            'Which component is $x$: addend, minuend, subtrahend, factor or dividend?',
          ),
          T(...rule),
          T(
            "Javobni tenglamaga qo'yib tekshiring.",
            'Проверьте ответ подстановкой.',
            'Check the answer by substituting it.',
          ),
        ],
        ver,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 3);
      const x = r.int(2, 40);
      const k = r.int(2, 9);
      const b = r.int(3, 70);
      let eq = '';
      let s1 = '';
      let ver = '';
      if (kind === 0) {
        eq = `${cv(k, 'x')} + ${b} = ${k * x + b}`;
        s1 = `${cv(k, 'x')} = ${k * x + b} - ${b} = ${k * x}`;
        ver = `(${k * x + b} - ${b})/${k}`;
      } else if (kind === 1) {
        eq = `${cv(k, 'x')} - ${b} = ${k * x - b}`;
        s1 = `${cv(k, 'x')} = ${k * x - b} + ${b} = ${k * x}`;
        ver = `(${k * x - b} + ${b})/${k}`;
      } else if (kind === 2) {
        eq = `(x + ${b})\\cdot ${k} = ${(x + b) * k}`;
        s1 = `x + ${b} = ${(x + b) * k} : ${k} = ${x + b}`;
        ver = `${(x + b) * k}/${k} - ${b}`;
      } else {
        eq = `${k}\\cdot (x - ${b}) = ${k * x}`;
        s1 = `x - ${b} = ${k * x} : ${k} = ${x}`;
        ver = `${k * x}/${k} + ${b}`;
      }
      const ans = kind === 3 ? x + b : x;
      const last =
        kind === 0 || kind === 1
          ? `x = ${k * x} : ${k} = ${x}`
          : kind === 2
            ? `x = ${x + b} - ${b} = ${x}`
            : `x = ${x} + ${b} = ${x + b}`;
      return num(
        T(
          `Tenglamani yeching: $${eq}$`,
          `Решите уравнение: $${eq}$`,
          `Solve the equation $${eq}$.`,
        ),
        ans,
        [S(`$${s1}$`), S(`$${last}$`)],
        [
          T(
            'Oxirgi bajariladigan amal qaysi?',
            'Какое действие выполняется последним?',
            'Which operation is done last?',
          ),
          T(
            'Avval shu amalni «olib tashlang».',
            'Сначала «снимите» это действие.',
            'Undo that operation first.',
          ),
          S(`$${s1}$`),
        ],
        ver,
      );
    },
    hard: (r) => {
      const kind = r.int(0, 2);
      const x = r.int(3, 30);
      let eq = '';
      let st: string[] = [];
      let ver = '';
      if (kind === 0) {
        const a = r.int(2, 9);
        const b = r.int(2, 9);
        const c = r.int(5, 60);
        const d = (a + b) * x - c;
        eq = `${cv(a, 'x')} + ${cv(b, 'x')} - ${c} = ${d}`;
        st = [
          `${cv(a + b, 'x')} - ${c} = ${d}`,
          `${cv(a + b, 'x')} = ${d + c}`,
          `x = ${d + c} : ${a + b} = ${x}`,
        ];
        ver = `(${d} + ${c})/(${a} + ${b})`;
      } else if (kind === 1) {
        const b = r.int(2, 7);
        const a = r.int(b + 2, 15);
        const c = r.int(5, 60);
        const d = (a - b) * x + c;
        eq = `${cv(a, 'x')} - ${cv(b, 'x')} + ${c} = ${d}`;
        st = [
          `${cv(a - b, 'x')} + ${c} = ${d}`,
          `${cv(a - b, 'x')} = ${d - c}`,
          `x = ${d - c} : ${a - b} = ${x}`,
        ];
        ver = `(${d} - ${c})/(${a} - ${b})`;
      } else {
        const k = r.int(2, 6);
        const m = r.int(2, 9);
        const b = r.int(1, m * x - 1);
        const c = k * (m * x - b);
        eq = `${k}\\cdot (${cv(m, 'x')} - ${b}) = ${c}`;
        st = [
          `${cv(m, 'x')} - ${b} = ${c} : ${k} = ${m * x - b}`,
          `${cv(m, 'x')} = ${m * x - b} + ${b} = ${m * x}`,
          `x = ${m * x} : ${m} = ${x}`,
        ];
        ver = `(${c}/${k} + ${b})/${m}`;
      }
      return num(
        T(
          `Tenglamani yeching: $${eq}$`,
          `Решите уравнение: $${eq}$`,
          `Solve the equation $${eq}$.`,
        ),
        x,
        st.map((s) => S(`$${s}$`)),
        [
          T(
            kind === 2
              ? "Qavsni butun ko'paytuvchi deb qarang."
              : "O'xshash hadlarni birlashtiring.",
            kind === 2 ? 'Считайте скобку одним множителем.' : 'Приведите подобные слагаемые.',
            kind === 2 ? 'Treat the bracket as one factor.' : 'Combine like terms.',
          ),
          S(`$${st[0]}$`),
          T(
            'Endi oddiy tenglamani bosqichma-bosqich yeching.',
            'Теперь решите простое уравнение по шагам.',
            'Now solve the simple equation step by step.',
          ),
        ],
        ver,
      );
    },
  },
};

// ───────────────────────────── Motion problems ─────────────────────────────
const motion: SkillDef = {
  id: 'g5-motion-problems',
  title: T('Harakatga doir masalalar', 'Задачи на движение', 'Motion problems'),
  theory: T(
    `Harakat masalalarida uch kattalik bog'langan: masofa $s$, tezlik $v$ va vaqt $t$: $s=v\\cdot t$, $v=s:t$, $t=s:v$. Ikki jism bir-biriga qarab harakatlansa, ular orasidagi masofa har soatda $v_1+v_2$ ga (yaqinlashish tezligi) kamayadi, shuning uchun uchrashish vaqti $t=s:(v_1+v_2)$. Qarama-qarshi tomonga ketsa, masofa har soatda $v_1+v_2$ ga ortadi. Bir yo'nalishda quvib yetishda yaqinlashish tezligi $v_2-v_1$. Daryoda: oqim bo'yicha $v+u$, oqimga qarshi $v-u$ ($u$ — oqim tezligi). Misol: shaharlar orasi 360 km, mashinalar 70 km/soat va 50 km/soat tezlik bilan bir-biriga qarab yo'lga chiqdi: $t=360:(70+50)=3$ soat. Tipik xato: quvib yetish masalasida tezliklarni qo'shish yoki birliklarni (km va m, soat va minut) aralashtirish.`,
    'В задачах на движение связаны три величины: расстояние $s$, скорость $v$ и время $t$: $s=v\\cdot t$, $v=s:t$, $t=s:v$. Если два тела движутся навстречу, расстояние между ними каждый час уменьшается на $v_1+v_2$ (скорость сближения), поэтому время встречи $t=s:(v_1+v_2)$. При движении в противоположные стороны расстояние каждый час растёт на $v_1+v_2$. При догонянии в одном направлении скорость сближения $v_2-v_1$. На реке: по течению $v+u$, против течения $v-u$ ($u$ — скорость течения). Пример: между городами 360 км, машины выехали навстречу со скоростями 70 км/ч и 50 км/ч: $t=360:(70+50)=3$ ч. Типичная ошибка: складывать скорости при догонянии или смешивать единицы (км и м, часы и минуты).',
    'Motion problems link three quantities: distance $s$, speed $v$ and time $t$: $s=v\\cdot t$, $v=s:t$, $t=s:v$. When two objects move towards each other, the distance between them shrinks by $v_1+v_2$ every hour (the closing speed), so they meet after $t=s:(v_1+v_2)$. Moving in opposite directions, the distance grows by $v_1+v_2$ each hour. When one catches up with the other in the same direction, the closing speed is $v_2-v_1$. On a river: downstream $v+u$, upstream $v-u$ ($u$ is the current). Example: towns 360 km apart, cars set off towards each other at 70 km/h and 50 km/h: $t=360:(70+50)=3$ h. Typical mistake: adding speeds in a catch-up problem or mixing units (km and m, hours and minutes).',
  ),
  templates: {
    easy: (r) => {
      const kind = r.int(0, 2);
      const v = r.int(4, 18) * 5;
      const t = r.int(2, 9);
      const s = v * t;
      if (kind === 0)
        return num(
          T(
            `Avtobus ${v} km/soat tezlik bilan ${t} soat yurdi. U qancha masofani bosib o'tdi (km)?`,
            `Автобус ехал ${t} ч со скоростью ${v} км/ч. Какое расстояние он проехал (км)?`,
            `A bus travelled for ${t} h at ${v} km/h. How far did it go (km)?`,
          ),
          s,
          [S('$s = v\\cdot t$'), S(`$s = ${v}\\cdot ${t} = ${s}$`)],
          [
            T(
              'Masofa formulasini eslang.',
              'Вспомните формулу расстояния.',
              'Recall the distance formula.',
            ),
            S('$s = v\\cdot t$'),
            S(`$${v}\\cdot ${t}$`),
          ],
          `${v}*${t}`,
        );
      if (kind === 1)
        return num(
          T(
            `Poyezd ${s} km masofani ${t} soatda bosib o'tdi. Uning tezligini toping (km/soat).`,
            `Поезд прошёл ${s} км за ${t} ч. Найдите его скорость (км/ч).`,
            `A train covered ${s} km in ${t} h. Find its speed (km/h).`,
          ),
          v,
          [S('$v = s : t$'), S(`$v = ${s} : ${t} = ${v}$`)],
          [
            T('Tezlik qanday topiladi?', 'Как найти скорость?', 'How is speed found?'),
            S('$v = s : t$'),
            S(`$${s} : ${t}$`),
          ],
          `${s}/${t}`,
        );
      return num(
        T(
          `Mashina ${v} km/soat tezlik bilan ${s} km yo'l yurishi kerak. Bunga necha soat ketadi?`,
          `Машине нужно проехать ${s} км со скоростью ${v} км/ч. Сколько часов это займёт?`,
          `A car must cover ${s} km at ${v} km/h. How many hours will it take?`,
        ),
        t,
        [S('$t = s : v$'), S(`$t = ${s} : ${v} = ${t}$`)],
        [
          T('Vaqt qanday topiladi?', 'Как найти время?', 'How is time found?'),
          S('$t = s : v$'),
          S(`$${s} : ${v}$`),
        ],
        `${s}/${v}`,
      );
    },
    medium: (r) => {
      const v1 = r.int(8, 18) * 5;
      const v2 = r.int(6, 16) * 5;
      const t = r.int(2, 6);
      if (r.int(0, 1) === 0) {
        const D = (v1 + v2) * t;
        return num(
          T(
            `Oralig'i ${D} km bo'lgan ikki shahardan bir vaqtda bir-biriga qarab ikki mashina yo'lga chiqdi. Tezliklari ${v1} km/soat va ${v2} km/soat. Necha soatdan keyin ular uchrashadi?`,
            `Из двух городов, расстояние между которыми ${D} км, одновременно навстречу друг другу выехали две машины со скоростями ${v1} км/ч и ${v2} км/ч. Через сколько часов они встретятся?`,
            `Two cars leave two towns ${D} km apart at the same time, driving towards each other at ${v1} km/h and ${v2} km/h. After how many hours will they meet?`,
          ),
          t,
          [
            T(
              `Yaqinlashish tezligi: $${v1} + ${v2} = ${v1 + v2}$ km/soat.`,
              `Скорость сближения: $${v1} + ${v2} = ${v1 + v2}$ км/ч.`,
              `Closing speed: $${v1} + ${v2} = ${v1 + v2}$ km/h.`,
            ),
            S(`$t = ${D} : ${v1 + v2} = ${t}$`),
          ],
          [
            T(
              'Bir soatda ular orasidagi masofa qanchaga kamayadi?',
              'На сколько уменьшается расстояние между ними за час?',
              'By how much does the gap shrink in one hour?',
            ),
            T("Tezliklarni qo'shing.", 'Сложите скорости.', 'Add the speeds.'),
            S(`$${D} : (${v1} + ${v2})$`),
          ],
          `${D}/(${v1} + ${v2})`,
        );
      }
      const d0 = r.int(1, 12) * 10;
      const D = d0 + (v1 + v2) * t;
      return num(
        T(
          `Oralig'i ${d0} km bo'lgan ikki punktdan qarama-qarshi tomonlarga ikki mashina bir vaqtda yo'lga chiqdi: ${v1} km/soat va ${v2} km/soat. ${t} soatdan keyin ular orasidagi masofa qancha bo'ladi (km)?`,
          `Из двух пунктов, расстояние между которыми ${d0} км, одновременно в противоположные стороны выехали две машины со скоростями ${v1} км/ч и ${v2} км/ч. Каким будет расстояние между ними через ${t} ч (км)?`,
          `Two cars leave two points ${d0} km apart at the same time, driving in opposite directions (away from each other) at ${v1} km/h and ${v2} km/h. How far apart will they be after ${t} h (km)?`,
        ),
        D,
        [
          T(
            `Uzoqlashish tezligi $${v1} + ${v2} = ${v1 + v2}$ km/soat; ${t} soatda $${(v1 + v2) * t}$ km.`,
            `Скорость удаления $${v1} + ${v2} = ${v1 + v2}$ км/ч; за ${t} ч — $${(v1 + v2) * t}$ км.`,
            `Separation speed $${v1} + ${v2} = ${v1 + v2}$ km/h; in ${t} h that is $${(v1 + v2) * t}$ km.`,
          ),
          S(`$${d0} + ${(v1 + v2) * t} = ${D}$`),
        ],
        [
          T(
            'Bir soatda masofa qanchaga ortadi?',
            'На сколько растёт расстояние за час?',
            'By how much does the gap grow per hour?',
          ),
          T(
            "Boshlang'ich masofani unutmang.",
            'Не забудьте начальное расстояние.',
            'Do not forget the starting distance.',
          ),
          S(`$${d0} + (${v1} + ${v2})\\cdot ${t}$`),
        ],
        `${d0} + (${v1} + ${v2})*${t}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        let h = 1;
        let t = 1;
        let d = 10;
        let v1 = 0;
        for (let i = 0; i < 200; i++) {
          h = r.int(1, 4);
          t = r.int(1, 5);
          d = r.pick([5, 10, 15, 20, 25, 30, 40]);
          v1 = (d * t) / h;
          if (Number.isInteger(v1) && v1 >= 10 && v1 <= 60) break;
        }
        if (!Number.isInteger(v1) || v1 < 10 || v1 > 60) {
          h = 1;
          t = 2;
          d = 10;
          v1 = 20;
        }
        const v2 = v1 + d;
        return num(
          T(
            `Velosipedchi ${v1} km/soat tezlik bilan yo'lga chiqdi. ${h} soatdan keyin xuddi shu joydan uning ortidan mototsiklchi ${v2} km/soat tezlik bilan yo'lga chiqdi. Mototsiklchi necha soatda velosipedchiga yetib oladi?`,
            `Велосипедист выехал со скоростью ${v1} км/ч. Через ${h} ч из того же места вслед за ним выехал мотоциклист со скоростью ${v2} км/ч. Через сколько часов мотоциклист догонит велосипедиста?`,
            `A cyclist sets off at ${v1} km/h. ${h} h later a motorcyclist leaves the same place after him at ${v2} km/h. How many hours will it take the motorcyclist to catch up?`,
          ),
          t,
          [
            T(
              `${h} soatda velosipedchi $${v1}\\cdot ${h} = ${v1 * h}$ km uzoqlashdi.`,
              `За ${h} ч велосипедист отъехал на $${v1}\\cdot ${h} = ${v1 * h}$ км.`,
              `In ${h} h the cyclist got $${v1}\\cdot ${h} = ${v1 * h}$ km ahead.`,
            ),
            T(
              `Yaqinlashish tezligi $${v2} - ${v1} = ${d}$ km/soat.`,
              `Скорость сближения $${v2} - ${v1} = ${d}$ км/ч.`,
              `Closing speed $${v2} - ${v1} = ${d}$ km/h.`,
            ),
            S(`$t = ${v1 * h} : ${d} = ${t}$`),
          ],
          [
            T(
              'Mototsiklchi chiqqanda ular orasidagi masofa qancha?',
              'Какое расстояние между ними, когда выезжает мотоциклист?',
              'How far apart are they when the motorcyclist starts?',
            ),
            T(
              "Bir yo'nalishda yaqinlashish tezligi — tezliklar ayirmasi.",
              'При движении в одну сторону скорость сближения — разность скоростей.',
              'In the same direction the closing speed is the difference of speeds.',
            ),
            S(`$${v1 * h} : (${v2} - ${v1})$`),
          ],
          `${v1}*${h}/(${v2} - ${v1})`,
        );
      }
      let t1 = 2;
      let t2 = 3;
      let k = 2;
      for (let i = 0; i < 200; i++) {
        t1 = r.int(2, 6);
        t2 = r.int(t1 + 1, t1 + 4);
        k = r.int(2, 8);
        if ((k * (t2 - t1)) % 2 === 0) break;
      }
      const d = k * t1 * t2;
      const u = (k * (t2 - t1)) / 2;
      return num(
        T(
          `Kater ikki pristan orasidagi ${d} km masofani oqim bo'yicha ${t1} soatda, oqimga qarshi ${t2} soatda o'tadi. Daryo oqimining tezligini toping (km/soat).`,
          `Катер проходит ${d} км между пристанями по течению за ${t1} ч, а против течения — за ${t2} ч. Найдите скорость течения реки (км/ч).`,
          `A boat covers the ${d} km between two piers in ${t1} h downstream and in ${t2} h upstream. Find the speed of the current (km/h).`,
        ),
        u,
        [
          T(
            `Oqim bo'yicha: $${d} : ${t1} = ${d / t1}$; oqimga qarshi: $${d} : ${t2} = ${d / t2}$ km/soat.`,
            `По течению: $${d} : ${t1} = ${d / t1}$; против течения: $${d} : ${t2} = ${d / t2}$ км/ч.`,
            `Downstream: $${d} : ${t1} = ${d / t1}$; upstream: $${d} : ${t2} = ${d / t2}$ km/h.`,
          ),
          T(
            `Ayirma ikki oqim tezligiga teng: $(${d / t1} - ${d / t2}) : 2 = ${u}$.`,
            `Разность равна двум скоростям течения: $(${d / t1} - ${d / t2}) : 2 = ${u}$.`,
            `The difference equals twice the current: $(${d / t1} - ${d / t2}) : 2 = ${u}$.`,
          ),
        ],
        [
          T(
            "Ikkala yo'nalishdagi tezlikni toping.",
            'Найдите скорость в каждом направлении.',
            'Find the speed in each direction.',
          ),
          S('$(v + u) - (v - u) = 2u$'),
          T(
            "Tezliklar ayirmasini 2 ga bo'ling.",
            'Разделите разность скоростей на 2.',
            'Divide the difference of speeds by 2.',
          ),
        ],
        `(Rational(${d}, ${t1}) - Rational(${d}, ${t2}))/2`,
      );
    },
  },
};

// ───────────────────────────── Bar and pie charts ─────────────────────────────
const charts: SkillDef = {
  id: 'g5-charts',
  title: T(
    'Ustunli va doiraviy diagrammalar',
    'Столбчатые и круговые диаграммы',
    'Bar and pie charts',
  ),
  theory: T(
    `Diagramma ma'lumotlarni ko'rgazmali tasvirlaydi. Ustunli diagrammada har bir toifaga ustun mos keladi, ustun balandligi miqdorni bildiradi; uni o'qish uchun shkalaga qaraymiz va ustunlarni solishtiramiz (kim ko'p, qanchaga ko'p, jami qancha). Doiraviy diagrammada butun doira — hamma ma'lumot (100 % yoki $360^\\circ$), har bir sektor — bir qism. 1 % ga $360^\\circ:100=3{,}6^\\circ$ to'g'ri keladi, shuning uchun $p$ % li sektor burchagi $3{,}6\\cdot p$ gradus. Misol: sinfda 30 o'quvchi, 40 % i futbolni yoqtiradi: $30\\cdot0{,}4=12$ o'quvchi, sektor burchagi $3{,}6\\cdot40=144^\\circ$. Agar sektorlar burchaklari ma'lum bo'lsa, sonlar burchaklarga proporsional. Tipik xato: foizni sektor burchagi deb olish ($25$ % — $25^\\circ$ emas, $90^\\circ$).`,
    'Диаграмма наглядно изображает данные. В столбчатой диаграмме каждой категории соответствует столбец, его высота показывает величину; чтобы читать её, смотрим на шкалу и сравниваем столбцы (у кого больше, на сколько, сколько всего). В круговой диаграмме весь круг — все данные (100 % или $360^\\circ$), каждый сектор — часть. На 1 % приходится $360^\\circ:100=3{,}6^\\circ$, поэтому угол сектора в $p$ % равен $3{,}6\\cdot p$ градусов. Пример: в классе 30 учеников, 40 % любят футбол: $30\\cdot0{,}4=12$ учеников, угол сектора $3{,}6\\cdot40=144^\\circ$. Если известны углы секторов, то количества пропорциональны углам. Типичная ошибка: принять процент за угол сектора ($25$ % — это не $25^\\circ$, а $90^\\circ$).',
    'A chart shows data visually. In a bar chart each category has a bar whose height shows the amount; to read it we look at the scale and compare bars (which is larger, by how much, what is the total). In a pie chart the whole circle is all the data (100 % or $360^\\circ$) and each sector is a part. Each 1 % corresponds to $360^\\circ:100=3.6^\\circ$, so a sector of $p$ % has angle $3.6\\cdot p$ degrees. Example: a class has 30 pupils and 40 % like football: $30\\cdot0.4=12$ pupils, sector angle $3.6\\cdot40=144^\\circ$. If the sector angles are known, the amounts are proportional to the angles. Typical mistake: taking the percentage as the sector angle ($25$ % is not $25^\\circ$ but $90^\\circ$).',
  ),
  templates: {
    easy: (r) => {
      const items = r
        .shuffle([
          ['olma', 'яблоки', 'apples'],
          ['nok', 'груши', 'pears'],
          ['uzum', 'виноград', 'grapes'],
          ['shaftoli', 'персики', 'peaches'],
          ['anor', 'гранаты', 'pomegranates'],
        ])
        .slice(0, 4);
      const vals = items.map(() => r.int(3, 30) * 10);
      const i = r.int(0, 3);
      let j = r.int(0, 3);
      if (j === i) j = (i + 1) % 4;
      const [hi, lo] = vals[i]! >= vals[j]! ? [i, j] : [j, i];
      const totalQ = r.int(0, 2) === 0;
      const list = (l: number) => items.map((it, k) => `${it[l]} — ${vals[k]} kg`).join('; ');
      const listRu = items.map((it, k) => `${it[1]} — ${vals[k]} кг`).join('; ');
      if (totalQ) {
        const tot = vals.reduce((a, b) => a + b, 0);
        return num(
          T(
            `Ustunli diagrammada do'konda bir kunda sotilgan mevalar ko'rsatilgan: ${list(0)}. Jami necha kg meva sotilgan?`,
            `Столбчатая диаграмма показывает, сколько фруктов продал магазин за день: ${listRu}. Сколько всего кг фруктов продано?`,
            `A bar chart shows fruit sold by a shop in one day: ${list(2)}. How many kg of fruit were sold in total?`,
          ),
          tot,
          [
            T(
              "Barcha ustunlar balandliklarini qo'shamiz.",
              'Складываем высоты всех столбцов.',
              'Add the heights of all bars.',
            ),
            S(`$${vals.join(' + ')} = ${tot}$`),
          ],
          [
            T('Nechta ustun bor?', 'Сколько столбцов?', 'How many bars are there?'),
            T("«Jami» — qo'shish.", '«Всего» — сложение.', '"In total" means add.'),
            S(`$${vals.join(' + ')}$`),
          ],
          vals.join(' + '),
        );
      }
      const dif = vals[hi]! - vals[lo]!;
      return num(
        T(
          `Ustunli diagrammada do'konda bir kunda sotilgan mevalar ko'rsatilgan: ${list(0)}. ${items[hi]![0]} ${items[lo]![0]}dan necha kg ko'p sotilgan?`,
          `Столбчатая диаграмма показывает, сколько фруктов продал магазин за день: ${listRu}. На сколько кг больше продано ${pN(items[hi]![1])}, чем ${pN(items[lo]![1])}?`,
          `A bar chart shows fruit sold by a shop in one day: ${list(2)}. How many more kg of ${items[hi]![2]} than ${items[lo]![2]} were sold?`,
        ),
        dif,
        [S(`$${vals[hi]}$, $${vals[lo]}$`), S(`$${vals[hi]} - ${vals[lo]} = ${dif}$`)],
        [
          T(
            'Kerakli ikki ustunni toping.',
            'Найдите два нужных столбца.',
            'Find the two bars you need.',
          ),
          T(
            "«Qanchaga ko'p» — ayirish.",
            '«На сколько больше» — вычитание.',
            '"How many more" means subtract.',
          ),
          S(`$${vals[hi]} - ${vals[lo]}$`),
        ],
        `${vals[hi]} - ${vals[lo]}`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const p = r.int(1, 19) * 5;
        const ang = (p * 18) / 5;
        return num(
          T(
            `Doiraviy diagrammada bir sektor butunning ${p} % ini tashkil etadi. Shu sektor burchagini toping (gradusda).`,
            `На круговой диаграмме один сектор составляет ${p} % целого. Найдите угол этого сектора (в градусах).`,
            `In a pie chart one sector is ${p} % of the whole. Find the angle of this sector in degrees.`,
          ),
          ang,
          [
            T(
              "Butun doira $360^\\circ$, 1 % ga $3{,}6^\\circ$ to'g'ri keladi.",
              'Весь круг $360^\\circ$, на 1 % приходится $3{,}6^\\circ$.',
              'The whole circle is $360^\\circ$; 1 % corresponds to $3.6^\\circ$.',
            ),
            T(
              `$3{,}6\\cdot ${p} = ${ang}^\\circ$`,
              `$3{,}6\\cdot ${p} = ${ang}^\\circ$`,
              `$3.6\\cdot ${p} = ${ang}^\\circ$`,
            ),
          ],
          [
            T(
              'Butun doira necha gradus?',
              'Сколько градусов во всём круге?',
              'How many degrees in a full circle?',
            ),
            T(
              `$360^\\circ$ ning ${p} % ini toping.`,
              `Найдите ${p} % от $360^\\circ$.`,
              `Find ${p} % of $360^\\circ$.`,
            ),
            S(`$360\\cdot ${p} : 100$`),
          ],
          `360*${p}/100`,
        );
      }
      const N = r.int(2, 30) * 20;
      const p = r.int(1, 19) * 5;
      const v = (N * p) / 100;
      return num(
        T(
          `Maktabda ${N} o'quvchi bor. Doiraviy diagrammaga ko'ra, ularning ${p} % i to'garakka qatnashadi. Nechta o'quvchi to'garakka qatnashadi?`,
          `В школе ${N} ${ruN(N, ['ученик', 'ученика', 'учеников'])}. По круговой диаграмме ${p} % из них ходят в кружок. Сколько учеников ходят в кружок?`,
          `A school has ${N} pupils. According to a pie chart, ${p} % of them attend a club. How many pupils attend the club?`,
        ),
        v,
        [
          T(
            `1 %: $${N} : 100 = ${dc(N / 100)}$`,
            `1 %: $${N} : 100 = ${dc(N / 100)}$`,
            `1 %: $${N} : 100 = ${dp(N / 100)}$`,
          ),
          T(
            `$${dc(N / 100)}\\cdot ${p} = ${v}$`,
            `$${dc(N / 100)}\\cdot ${p} = ${v}$`,
            `$${dp(N / 100)}\\cdot ${p} = ${v}$`,
          ),
        ],
        [
          T('Avval 1 % ni toping.', 'Сначала найдите 1 %.', 'First find 1 %.'),
          T("Butunni 100 ga bo'ling.", 'Разделите целое на 100.', 'Divide the whole by 100.'),
          S(`$${N}\\cdot ${p} : 100$`),
        ],
        `${N}*${p}/100`,
      );
    },
    hard: (r) => {
      const ks = [1, 2, 3, 4, 5, 6];
      const ka = r.pick(ks);
      let kb = r.pick(ks);
      if (kb === ka) kb = ka === 6 ? 1 : ka + 1;
      const angA = ka * 36;
      const angB = kb * 36;
      const m = r.int(2, 15);
      const cA = ka * m;
      const cB = kb * m;
      if (r.int(0, 1) === 0)
        return num(
          T(
            `Doiraviy diagrammada «shaxmat» sektori $${angA}^\\circ$, «kurash» sektori $${angB}^\\circ$. Shaxmatga ${cA} o'quvchi qatnashadi. Kurashga nechta o'quvchi qatnashadi?`,
            `На круговой диаграмме сектор «шахматы» — $${angA}^\\circ$, сектор «борьба» — $${angB}^\\circ$. В шахматы ходят ${cA} ${ruN(cA, ['ученик', 'ученика', 'учеников'])}. Сколько учеников ходят на борьбу?`,
            `In a pie chart the "chess" sector is $${angA}^\\circ$ and the "wrestling" sector is $${angB}^\\circ$. ${cA} pupils play chess. How many pupils do wrestling?`,
          ),
          cB,
          [
            T(
              `$${angA}^\\circ$ ga ${cA} o'quvchi: $36^\\circ$ ga $${cA} : ${ka} = ${m}$ o'quvchi.`,
              `На $${angA}^\\circ$ приходится ${cA} ${ruN(cA, ['ученик', 'ученика', 'учеников'])}, значит, на $36^\\circ$ — $${cA} : ${ka} = ${m}$.`,
              `$${angA}^\\circ$ is ${cA} pupils, so $36^\\circ$ is $${cA} : ${ka} = ${m}$ pupils.`,
            ),
            S(`$${angB}^\\circ = ${kb}\\cdot 36^\\circ$: $${kb}\\cdot ${m} = ${cB}$`),
          ],
          [
            T(
              'Sonlar sektor burchaklariga proporsional.',
              'Количества пропорциональны углам секторов.',
              'The amounts are proportional to the angles.',
            ),
            T(
              "Bir gradusga (yoki $36^\\circ$ ga) nechta o'quvchi to'g'ri keladi?",
              'Сколько учеников приходится на один градус (или на $36^\\circ$)?',
              'How many pupils per degree (or per $36^\\circ$)?',
            ),
            S(`$${cA}\\cdot ${angB} : ${angA}$`),
          ],
          `${cA}*${angB}/${angA}`,
        );
      const total = 10 * m;
      return num(
        T(
          `Doiraviy diagrammada «shaxmat» sektori $${angA}^\\circ$. Shaxmatga ${cA} o'quvchi qatnashadi. Diagrammada jami nechta o'quvchi aks etgan?`,
          `На круговой диаграмме сектор «шахматы» — $${angA}^\\circ$. В шахматы ходят ${cA} ${ruN(cA, ['ученик', 'ученика', 'учеников'])}. Сколько всего учеников отражено на диаграмме?`,
          `In a pie chart the "chess" sector is $${angA}^\\circ$, and ${cA} pupils play chess. How many pupils does the whole chart show?`,
        ),
        total,
        [
          T(
            `Sektor doiraning $${angA} : 360 = ${frac(angA, 360)}$ qismi.`,
            `Сектор составляет $${angA} : 360 = ${frac(angA, 360)}$ круга.`,
            `The sector is $${angA} : 360 = ${frac(angA, 360)}$ of the circle.`,
          ),
          S(`$${cA} : ${frac(angA, 360)} = ${total}$`),
        ],
        [
          T(
            "Butun doira — barcha o'quvchilar.",
            'Весь круг — все ученики.',
            'The whole circle is all pupils.',
          ),
          T(
            'Sektor doiraning qanday qismi?',
            'Какую часть круга составляет сектор?',
            'What fraction of the circle is the sector?',
          ),
          S(`$${cA}\\cdot 360 : ${angA}$`),
        ],
        `${cA}*360/${angA}`,
      );
    },
  },
};

// ───────────────────────────── The arithmetic mean ─────────────────────────────
const mean: SkillDef = {
  id: 'g5-mean',
  title: T(`O'rta arifmetik`, 'Среднее арифметическое', 'The arithmetic mean'),
  theory: T(
    `Bir nechta sonning o'rta arifmetigi — ularning yig'indisini sonlar soniga bo'lish natijasi: $\\overline{x}=\\dfrac{a_1+a_2+\\dots+a_n}{n}$. Misol: $4{,}2$; $5$; $3{,}7$; $6{,}1$ sonlarining o'rta arifmetigi $(4{,}2+5+3{,}7+6{,}1):4=19:4=4{,}75$. O'rta arifmetik eng kichik va eng katta son orasida yotadi. Undan teskari foydalanish mumkin: $n$ ta sonning o'rtachasi $m$ bo'lsa, yig'indisi $n\\cdot m$. Shu orqali yo'qolgan son topiladi: yig'indidan ma'lum sonlarni ayiramiz. O'rtacha tezlik = umumiy yo'l : umumiy vaqt. Tipik xatolar: yig'indini noto'g'ri songa bo'lish (masalan, nolni hisobga olmaslik) yoki ikki guruh o'rtachalarining o'rtachasini olish — guruhlar har xil kattalikda bo'lsa, bu noto'g'ri.`,
    'Среднее арифметическое нескольких чисел — их сумма, делённая на количество чисел: $\\overline{x}=\\dfrac{a_1+a_2+\\dots+a_n}{n}$. Пример: среднее чисел $4{,}2$; $5$; $3{,}7$; $6{,}1$ равно $(4{,}2+5+3{,}7+6{,}1):4=19:4=4{,}75$. Среднее лежит между наименьшим и наибольшим числом. Им пользуются и в обратную сторону: если среднее $n$ чисел равно $m$, то их сумма $n\\cdot m$. Так находят пропущенное число: из суммы вычитают известные числа. Средняя скорость = весь путь : всё время. Типичные ошибки: делить сумму не на то количество (например, не учесть нуль) или брать среднее двух средних — если группы разного размера, это неверно.',
    'The arithmetic mean of several numbers is their sum divided by how many there are: $\\overline{x}=\\dfrac{a_1+a_2+\\dots+a_n}{n}$. Example: the mean of $4.2$, $5$, $3.7$, $6.1$ is $(4.2+5+3.7+6.1):4=19:4=4.75$. The mean lies between the smallest and largest numbers. It also works backwards: if the mean of $n$ numbers is $m$, their sum is $n\\cdot m$. This finds a missing number: subtract the known numbers from the sum. Average speed = total distance : total time. Typical mistakes: dividing by the wrong count (for example forgetting a zero) or averaging two group means — wrong when the groups have different sizes.',
  ),
  templates: {
    easy: (r) => {
      const n = r.int(3, 5);
      const vals = Array.from({ length: n }, () => r.int(10, 99));
      const sum0 = vals.reduce((a, b) => a + b, 0);
      vals[n - 1] = vals[n - 1]! + ((n - (sum0 % n)) % n);
      const sum = vals.reduce((a, b) => a + b, 0);
      const m = sum / n;
      return num(
        T(
          `Sonlarning o'rta arifmetigini toping: $${vals.join(';\\ ')}$`,
          `Найдите среднее арифметическое чисел: $${vals.join(';\\ ')}$`,
          `Find the arithmetic mean of $${vals.join(',\\ ')}$.`,
        ),
        m,
        [
          T(
            `Yig'indi: $${vals.join(' + ')} = ${sum}$`,
            `Сумма: $${vals.join(' + ')} = ${sum}$`,
            `Sum: $${vals.join(' + ')} = ${sum}$`,
          ),
          S(`$${sum} : ${n} = ${m}$`),
        ],
        [
          T("Avval sonlarni qo'shing.", 'Сначала сложите числа.', 'First add the numbers.'),
          T(`Nechta son bor? — ${n} ta.`, `Сколько чисел? — ${n}.`, `How many numbers? — ${n}.`),
          S(`$${sum} : ${n}$`),
        ],
        `${pN(vals.join(' + '))}/${n}`,
      );
    },
    medium: (r) => {
      const n = r.pick([2, 4, 5]);
      const t = Array.from({ length: n }, () => r.int(11, 99));
      const vals = t.map((x) => x / 10);
      const sumT = t.reduce((a, b) => a + b, 0);
      const m = sumT / 10 / n;
      return num(
        T(
          `Bir hafta davomida ${n} kunda o'lchangan harorat: $${vals.map(dc).join(';\\ ')}$ (°C). O'rtacha haroratni toping.`,
          `Температура, измеренная в течение ${n} дней: $${vals.map(dc).join(';\\ ')}$ (°C). Найдите среднюю температуру.`,
          `The temperature measured on ${n} days was $${vals.map(dp).join(',\\ ')}$ (°C). Find the mean temperature.`,
        ),
        m,
        [
          T(
            `Yig'indi: $${vals.map(dc).join(' + ')} = ${dc(sumT / 10)}$`,
            `Сумма: $${vals.map(dc).join(' + ')} = ${dc(sumT / 10)}$`,
            `Sum: $${vals.map(dp).join(' + ')} = ${dp(sumT / 10)}$`,
          ),
          T(
            `$${dc(sumT / 10)} : ${n} = ${dc(m)}$`,
            `$${dc(sumT / 10)} : ${n} = ${dc(m)}$`,
            `$${dp(sumT / 10)} : ${n} = ${dp(m)}$`,
          ),
        ],
        [
          T(
            "O'nli kasrlarni vergul ostiga vergul qilib qo'shing.",
            'Складывайте десятичные дроби запятая под запятой.',
            'Add the decimals lining up the decimal points.',
          ),
          T(`Yig'indini ${n} ga bo'ling.`, `Разделите сумму на ${n}.`, `Divide the sum by ${n}.`),
          T(`$${dc(sumT / 10)} : ${n}$`, `$${dc(sumT / 10)} : ${n}$`, `$${dp(sumT / 10)} : ${n}$`),
        ],
        `(${t.map((x) => `Rational(${x}, 10)`).join(' + ')})/${n}`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const n = r.int(4, 12);
        const m = r.int(20, 60);
        const m2 = m + r.nz(-4, 6);
        const x = (n + 1) * m2 - n * m;
        if (x <= 0) {
          // keep it positive: shift the new mean upward
          const mm = m + 2;
          const xx = (n + 1) * mm - n * m;
          return hardAdd(n, m, mm, xx);
        }
        return hardAdd(n, m, m2, x);
      }
      let n = 6;
      let k = 2;
      let m = 30;
      let m1 = 20;
      let mRest = 35;
      for (let i = 0; i < 300; i++) {
        n = r.int(5, 12);
        k = r.int(2, n - 2);
        m = r.int(15, 50);
        m1 = r.int(10, 60);
        const rest = n * m - k * m1;
        if (m1 !== m && rest > 0 && rest % (n - k) === 0) {
          mRest = rest / (n - k);
          break;
        }
      }
      if ((n * m - k * m1) / (n - k) !== mRest) {
        n = 6;
        k = 2;
        m = 30;
        m1 = 20;
        mRest = 35;
      }
      return num(
        T(
          `${n} ta sonning o'rta arifmetigi ${m} ga teng. Ulardan dastlabki ${k} tasining o'rta arifmetigi ${m1}. Qolgan sonlarning o'rta arifmetigini toping.`,
          `Среднее арифметическое ${n} чисел равно ${m}. Среднее первых ${k} из них равно ${m1}. Найдите среднее арифметическое остальных чисел.`,
          `The mean of ${n} numbers is ${m}. The mean of the first ${k} of them is ${m1}. Find the mean of the remaining numbers.`,
        ),
        mRest,
        [
          T(
            `Hamma sonlar yig'indisi $${n}\\cdot ${m} = ${n * m}$, dastlabki ${k} tasiniki $${k}\\cdot ${m1} = ${k * m1}$.`,
            `Сумма всех чисел $${n}\\cdot ${m} = ${n * m}$, первых ${k} — $${k}\\cdot ${m1} = ${k * m1}$.`,
            `Sum of all numbers $${n}\\cdot ${m} = ${n * m}$; of the first ${k}: $${k}\\cdot ${m1} = ${k * m1}$.`,
          ),
          T(
            `Qolgan ${n - k} ta son: $(${n * m} - ${k * m1}) : ${n - k} = ${mRest}$.`,
            `Остальные ${n - k} чисел: $(${n * m} - ${k * m1}) : ${n - k} = ${mRest}$.`,
            `The remaining ${n - k} numbers: $(${n * m} - ${k * m1}) : ${n - k} = ${mRest}$.`,
          ),
        ],
        [
          T(
            "O'rtachadan yig'indiga o'ting: yig'indi = soni · o'rtacha.",
            'Перейдите от среднего к сумме: сумма = количество · среднее.',
            'Go from mean to sum: sum = count · mean.',
          ),
          T(
            "Qolgan sonlar yig'indisini toping.",
            'Найдите сумму остальных чисел.',
            'Find the sum of the remaining numbers.',
          ),
          T(`Uni ${n - k} ga bo'ling.`, `Разделите её на ${n - k}.`, `Divide it by ${n - k}.`),
        ],
        `(${n}*${m} - ${k}*${m1})/(${n} - ${k})`,
      );
    },
  },
};

function hardAdd(n: number, m: number, m2: number, x: number) {
  const up = m2 > m;
  return num(
    T(
      `${n} ta sonning o'rta arifmetigi ${m}. Ularga yana bitta son qo'shilgach, o'rta arifmetik ${m2} bo'ldi. Qanday son qo'shilgan?`,
      `Среднее арифметическое ${n} чисел равно ${m}. После того как добавили ещё одно число, среднее стало ${m2}. Какое число добавили?`,
      `The mean of ${n} numbers is ${m}. After one more number is added, the mean becomes ${m2}. Which number was added?`,
    ),
    x,
    [
      T(
        `Avvalgi yig'indi: $${n}\\cdot ${m} = ${n * m}$; yangi yig'indi: $${n + 1}\\cdot ${m2} = ${(n + 1) * m2}$.`,
        `Прежняя сумма: $${n}\\cdot ${m} = ${n * m}$; новая сумма: $${n + 1}\\cdot ${m2} = ${(n + 1) * m2}$.`,
        `Old sum: $${n}\\cdot ${m} = ${n * m}$; new sum: $${n + 1}\\cdot ${m2} = ${(n + 1) * m2}$.`,
      ),
      S(`$${(n + 1) * m2} - ${n * m} = ${x}$`),
    ],
    [
      T(
        "O'rtachalardan yig'indilarga o'ting.",
        'Перейдите от средних к суммам.',
        'Turn the means into sums.',
      ),
      T(`Endi ${n + 1} ta son bor.`, `Теперь чисел ${n + 1}.`, `Now there are ${n + 1} numbers.`),
      T(
        up
          ? "Yangi yig'indidan eskisini ayiring."
          : "Yangi yig'indidan eskisini ayiring (son o'rtachadan kichik).",
        up
          ? 'Вычтите из новой суммы старую.'
          : 'Вычтите из новой суммы старую (число меньше среднего).',
        up
          ? 'Subtract the old sum from the new one.'
          : 'Subtract the old sum from the new one (the number is below the mean).',
      ),
    ],
    `${n + 1}*${m2} - ${n}*${m}`,
  );
}

// ───────────────────────────── Line and point symmetry ─────────────────────────────
const figures: [string, string, string, number][] = [
  ['kvadrat', 'квадрат', 'a square', 4],
  [
    `kvadrat bo'lmagan to'g'ri to'rtburchak`,
    'прямоугольник, не являющийся квадратом',
    'a rectangle that is not a square',
    2,
  ],
  [`kvadrat bo'lmagan romb`, 'ромб, не являющийся квадратом', 'a rhombus that is not a square', 2],
  ['teng tomonli uchburchak', 'равносторонний треугольник', 'an equilateral triangle', 3],
  [
    `teng tomonli bo'lmagan teng yonli uchburchak`,
    'равнобедренный, но не равносторонний треугольник',
    'an isosceles triangle that is not equilateral',
    1,
  ],
  ['turli tomonli uchburchak', 'разносторонний треугольник', 'a scalene triangle', 0],
  ['muntazam beshburchak', 'правильный пятиугольник', 'a regular pentagon', 5],
  ['muntazam oltiburchak', 'правильный шестиугольник', 'a regular hexagon', 6],
  [
    `romb ham, to'g'ri to'rtburchak ham bo'lmagan parallelogramm`,
    'параллелограмм, не являющийся ни ромбом, ни прямоугольником',
    'a parallelogram that is neither a rhombus nor a rectangle',
    0,
  ],
  ['muntazam sakkizburchak', 'правильный восьмиугольник', 'a regular octagon', 8],
  ['teng yonli trapetsiya', 'равнобедренная трапеция', 'an isosceles trapezoid', 1],
  ['kesma', 'отрезок', 'a line segment', 2],
];

const symmetry: SkillDef = {
  id: 'g6-symmetry',
  title: T(
    `O'q va markaziy simmetriya`,
    'Осевая и центральная симметрия',
    'Line and point symmetry',
  ),
  theory: T(
    `$A$ va $A'$ nuqtalar $l$ to'g'ri chiziqqa nisbatan simmetrik, agar $l$ kesma $AA'$ ga perpendikulyar bo'lib, uning o'rtasidan o'tsa. $A$ va $A'$ nuqtalar $O$ nuqtaga nisbatan simmetrik, agar $O$ — $AA'$ kesmaning o'rtasi bo'lsa. Koordinatalarda: $A(x;y)$ ga $Ox$ o'qqa nisbatan simmetrik nuqta $(x;-y)$, $Oy$ o'qqa nisbatan $(-x;y)$, koordinata boshiga nisbatan $(-x;-y)$. $M(p;q)$ markazga nisbatan simmetrik nuqta: $(2p-x;\\,2q-y)$. Figura simmetriya o'qiga ega, agar o'q bo'yicha buklaganda yarimlari ustma-ust tushsa: kvadratda 4 ta o'q, to'g'ri to'rtburchakda 2 ta, teng tomonli uchburchakda 3 ta. Misol: $A(3;-5)$ ga $Oy$ ga nisbatan simmetrik nuqta $A'(-3;-5)$. Tipik xato: $Ox$ ga nisbatan aks ettirganda $x$ ning ishorasini o'zgartirish — aslida $y$ o'zgaradi.`,
    "Точки $A$ и $A'$ симметричны относительно прямой $l$, если $l$ перпендикулярна отрезку $AA'$ и проходит через его середину. Точки $A$ и $A'$ симметричны относительно точки $O$, если $O$ — середина отрезка $AA'$. В координатах: точка, симметричная $A(x;y)$ относительно оси $Ox$, — $(x;-y)$, относительно $Oy$ — $(-x;y)$, относительно начала координат — $(-x;-y)$. Относительно центра $M(p;q)$: $(2p-x;\\,2q-y)$. Фигура имеет ось симметрии, если при перегибании по оси половины совпадают: у квадрата 4 оси, у прямоугольника 2, у равностороннего треугольника 3. Пример: точка, симметричная $A(3;-5)$ относительно $Oy$, — $A'(-3;-5)$. Типичная ошибка: при отражении относительно $Ox$ менять знак $x$ — на самом деле меняется $y$.",
    "Points $A$ and $A'$ are symmetric about a line $l$ if $l$ is perpendicular to segment $AA'$ and passes through its midpoint. They are symmetric about a point $O$ if $O$ is the midpoint of $AA'$. In coordinates: the reflection of $A(x;y)$ in the $Ox$ axis is $(x;-y)$, in the $Oy$ axis $(-x;y)$, and in the origin $(-x;-y)$. About a centre $M(p;q)$ the image is $(2p-x;\\,2q-y)$. A figure has an axis of symmetry if folding along it makes the halves coincide: a square has 4 axes, a rectangle 2, an equilateral triangle 3. Example: the reflection of $A(3;-5)$ in $Oy$ is $A'(-3;-5)$. Typical mistake: changing the sign of $x$ when reflecting in $Ox$ — in fact $y$ changes.",
  ),
  templates: {
    easy: (r) => {
      const [uz, ru, en, k] = r.pick(figures);
      return num(
        T(
          `${uz[0]!.toUpperCase() + uz.slice(1)} nechta simmetriya o'qiga ega?`,
          `Сколько осей симметрии имеет ${ru}?`,
          `How many axes of symmetry does ${en} have?`,
        ),
        k,
        [
          T(
            "Figurani qaysi to'g'ri chiziqlar bo'yicha buklasak, yarimlari ustma-ust tushadi?",
            'По каким прямым можно перегнуть фигуру так, чтобы половины совпали?',
            'Along which lines can the figure be folded so the halves coincide?',
          ),
          T(
            `Bunday chiziqlar soni: ${k}.`,
            `Таких прямых: ${k}.`,
            `The number of such lines: ${k}.`,
          ),
        ],
        [
          T(
            `${uz[0]!.toUpperCase() + uz.slice(1)}ni chizib, uni ikki yarmi ustma-ust tushadigan qilib buklashni tasavvur qiling.`,
            `Фигура — ${ru}: нарисуйте её и представьте, что её перегибают так, чтобы половины совпали.`,
            `Sketch ${en} and imagine folding it so that the two halves coincide.`,
          ),
          uz === 'kesma'
            ? T(
                "Kesmani o'zi yotgan to'g'ri chiziq va o'rtasidan o'tuvchi perpendikulyar bo'yicha buklab ko'ring.",
                'Попробуйте перегнуть отрезок по прямой, на которой он лежит, и по перпендикуляру через его середину.',
                'Try folding the segment along its own line and along the perpendicular through its midpoint.',
              )
            : T(
                `Bunday buklash chiziqlarini sanang: ${uz} uchlari, tomonlari o'rtalari va markazi orqali o'tuvchi to'g'ri chiziqlarni tekshiring.`,
                `Сосчитайте такие линии сгиба: проверьте прямые через вершины, середины сторон и центр фигуры (${ru}).`,
                `Count such fold lines: check the lines through the vertices, the midpoints of the sides and the centre of ${en}.`,
              ),
          T(
            "Muntazam $n$-burchakda $n$ ta o'q bor.",
            'У правильного $n$-угольника $n$ осей.',
            'A regular $n$-gon has $n$ axes.',
          ),
        ],
        `${k}`,
      );
    },
    medium: (r) => {
      const a = r.nz(-9, 9);
      const b = r.nz(-9, 9);
      const mode = r.int(0, 2);
      const askX = r.int(0, 1) === 0;
      const img = mode === 0 ? [a, -b] : mode === 1 ? [-a, b] : [-a, -b];
      const ans = askX ? img[0]! : img[1]!;
      const where = [
        [`$Ox$ o'qqa`, 'оси $Ox$', 'the $Ox$ axis'],
        [`$Oy$ o'qqa`, 'оси $Oy$', 'the $Oy$ axis'],
        ['koordinata boshiga', 'начала координат', 'the origin'],
      ][mode]!;
      const coord = askX
        ? ['abssissasini', 'абсциссу', 'abscissa ($x$-coordinate)']
        : ['ordinatasini', 'ординату', 'ordinate ($y$-coordinate)'];
      const rule = ['(x;\\,-y)', '(-x;\\,y)', '(-x;\\,-y)'][mode]!;
      return num(
        T(
          `$A(${a};\\,${b})$ nuqtaga ${where[0]} nisbatan simmetrik $A'$ nuqtaning ${coord[0]} toping.`,
          `Найдите ${coord[1]} точки $A'$, симметричной точке $A(${a};\\,${b})$ относительно ${where[1]}.`,
          `Find the ${coord[2]} of the point $A'$ symmetric to $A(${a};\\,${b})$ about ${where[2]}.`,
        ),
        ans,
        [S(`$(x;\\,y) \\to ${rule}$`), S(`$A'(${img[0]};\\,${img[1]})$`)],
        [
          T(
            `${where[0]!.charAt(0).toUpperCase() + where[0]!.slice(1)} nisbatan simmetriyada $A(${a};\\,${b})$ ning qaysi koordinatasi ishorasini o'zgartiradi?`,
            `При симметрии относительно ${where[1]} у какой координаты точки $A(${a};\\,${b})$ меняется знак?`,
            `Under symmetry about ${where[2]}, which coordinate of $A(${a};\\,${b})$ changes sign?`,
          ),
          T(
            `$(x;\\,y) \\to ${rule}$ — buni $A(${a};\\,${b})$ ga qo'llang.`,
            `$(x;\\,y) \\to ${rule}$ — примените это к $A(${a};\\,${b})$.`,
            `$(x;\\,y) \\to ${rule}$ — apply it to $A(${a};\\,${b})$.`,
          ),
          T(
            `${askX ? 'Abssissa' : 'Ordinata'} so'ralgan: $A'$ ning ${askX ? 'birinchi' : 'ikkinchi'} koordinatasini oling${(askX ? mode === 0 : mode === 1) ? " — u o'zgarmaydi" : " — uning ishorasi o'zgaradi"}.`,
            `Спрашивают ${askX ? 'абсциссу' : 'ординату'}: возьмите ${askX ? 'первую' : 'вторую'} координату $A'$${(askX ? mode === 0 : mode === 1) ? ' — она не меняется' : ' — у неё меняется знак'}.`,
            `The ${askX ? 'abscissa' : 'ordinate'} is asked: take the ${askX ? 'first' : 'second'} coordinate of $A'$${(askX ? mode === 0 : mode === 1) ? ' — it does not change' : ' — its sign changes'}.`,
          ),
        ],
        askX ? `${mode === 0 ? '' : '-'}(${a})` : `${mode === 1 ? '' : '-'}(${b})`,
      );
    },
    hard: (r) => {
      const a = r.nz(-9, 9);
      const b = r.nz(-9, 9);
      const mode = r.int(0, 2);
      const p = r.nz(-6, 6);
      const q = r.nz(-6, 6);
      let img: [number, number];
      let stemUz = '';
      let stemRu = '';
      let stemEn = '';
      let rule = '';
      let ver = '';
      if (mode === 0) {
        img = [2 * p - a, 2 * q - b];
        stemUz = `$A(${a};\\,${b})$ nuqtaga $M(${p};\\,${q})$ nuqtaga nisbatan simmetrik $B$ nuqta koordinatalari yig'indisini toping.`;
        stemRu = `Найдите сумму координат точки $B$, симметричной точке $A(${a};\\,${b})$ относительно точки $M(${p};\\,${q})$.`;
        stemEn = `Find the sum of the coordinates of point $B$ symmetric to $A(${a};\\,${b})$ about the point $M(${p};\\,${q})$.`;
        rule = `B = (2\\cdot ${pb(p)} - ${pb(a)};\\ 2\\cdot ${pb(q)} - ${pb(b)})`;
        ver = `2*${pN(p)} -${pN(a)} + 2*${pN(q)} -${pN(b)}`;
      } else if (mode === 1) {
        img = [2 * p - a, b];
        stemUz = `$A(${a};\\,${b})$ nuqtaga $x = ${p}$ to'g'ri chiziqqa nisbatan simmetrik $B$ nuqta koordinatalari yig'indisini toping.`;
        stemRu = `Найдите сумму координат точки $B$, симметричной точке $A(${a};\\,${b})$ относительно прямой $x = ${p}$.`;
        stemEn = `Find the sum of the coordinates of point $B$ symmetric to $A(${a};\\,${b})$ about the line $x = ${p}$.`;
        rule = `B = (2\\cdot ${pb(p)} - ${pb(a)};\\ ${b})`;
        ver = `2*${pN(p)} -${pN(a)} ${sN(b)}`;
      } else {
        img = [a, 2 * q - b];
        stemUz = `$A(${a};\\,${b})$ nuqtaga $y = ${q}$ to'g'ri chiziqqa nisbatan simmetrik $B$ nuqta koordinatalari yig'indisini toping.`;
        stemRu = `Найдите сумму координат точки $B$, симметричной точке $A(${a};\\,${b})$ относительно прямой $y = ${q}$.`;
        stemEn = `Find the sum of the coordinates of point $B$ symmetric to $A(${a};\\,${b})$ about the line $y = ${q}$.`;
        rule = `B = (${a};\\ 2\\cdot ${pb(q)} - ${pb(b)})`;
        ver = `${pN(a)} + 2*${pN(q)} -${pN(b)}`;
      }
      const sum = img[0] + img[1];
      return num(
        T(stemUz, stemRu, stemEn),
        sum,
        [
          T(
            mode === 0
              ? `$M$ — $AB$ kesmaning o'rtasi, shuning uchun $B = 2M - A$.`
              : `Simmetriya chizig'i $AB$ kesmaning o'rtasidan o'tadi va unga perpendikulyar.`,
            mode === 0
              ? '$M$ — середина отрезка $AB$, поэтому $B = 2M - A$.'
              : 'Ось симметрии проходит через середину $AB$ перпендикулярно ему.',
            mode === 0
              ? '$M$ is the midpoint of $AB$, so $B = 2M - A$.'
              : 'The mirror line passes through the midpoint of $AB$ at right angles.',
          ),
          S(`$${rule} = (${img[0]};\\,${img[1]})$`),
          S(`$${img[0]} ${sg(img[1])} = ${sum}$`),
        ],
        [
          [
            T(
              `$M(${p};\\,${q})$ — $AB$ kesmaning o'rtasi.`,
              `$M(${p};\\,${q})$ — середина отрезка $AB$.`,
              `$M(${p};\\,${q})$ is the midpoint of $AB$.`,
            ),
            T(
              `$x = ${p}$ to'g'ri chiziq $AB$ ga perpendikulyar va uning o'rtasidan o'tadi: $y$ o'zgarmaydi.`,
              `Прямая $x = ${p}$ перпендикулярна $AB$ и проходит через его середину: $y$ не меняется.`,
              `The line $x = ${p}$ is perpendicular to $AB$ through its midpoint: $y$ stays the same.`,
            ),
            T(
              `$y = ${q}$ to'g'ri chiziq $AB$ ga perpendikulyar va uning o'rtasidan o'tadi: $x$ o'zgarmaydi.`,
              `Прямая $y = ${q}$ перпендикулярна $AB$ и проходит через его середину: $x$ не меняется.`,
              `The line $y = ${q}$ is perpendicular to $AB$ through its midpoint: $x$ stays the same.`,
            ),
          ][mode]!,
          S(
            [
              `$\\frac{${a} + x_B}{2} = ${p}$, $\\frac{${b} + y_B}{2} = ${q}$`,
              `$\\frac{${a} + x_B}{2} = ${p}$, $y_B = ${b}$`,
              `$x_B = ${a}$, $\\frac{${b} + y_B}{2} = ${q}$`,
            ][mode]!,
          ),
          S(`$${rule}$`),
        ],
        ver,
      );
    },
  },
};

// ───────────────────────────── Perpendicular and parallel lines ─────────────────────────────
const perpParallel: SkillDef = {
  id: 'g6-perp-parallel',
  title: T(
    `Perpendikulyar va parallel to'g'ri chiziqlar`,
    'Перпендикулярные и параллельные прямые',
    'Perpendicular and parallel lines',
  ),
  theory: T(
    `Ikki to'g'ri chiziq kesishganda 4 ta burchak hosil bo'ladi: vertikal burchaklar teng, qo'shni burchaklar yig'indisi $180^\\circ$. Agar burchaklardan biri $90^\\circ$ bo'lsa, to'g'ri chiziqlar perpendikulyar: $a\\perp b$ (hamma 4 burchak to'g'ri). Bir tekislikda yotib, kesishmaydigan to'g'ri chiziqlar parallel: $a\\parallel b$. Parallel to'g'ri chiziqlarni uchinchi to'g'ri chiziq (kesuvchi) kesganda: ichki almashinuvchi va mos burchaklar teng, ichki bir tomonli burchaklar yig'indisi $180^\\circ$. Ikki parallel to'g'ri chiziq orasidagi masofa — biridan ikkinchisiga tushirilgan perpendikulyar uzunligi. Misol: $a\\perp b$, $O$ nuqtadan to'g'ri burchak ichida $OE$ nur o'tkazilgan, $\\angle AOE=38^\\circ$ bo'lsa, $\\angle EOC=90^\\circ-38^\\circ=52^\\circ$. Tipik xato: ichki bir tomonli burchaklarni teng deb hisoblash — ular $180^\\circ$ gacha to'ldiradi.`,
    'При пересечении двух прямых образуются 4 угла: вертикальные углы равны, смежные в сумме дают $180^\\circ$. Если один из углов $90^\\circ$, прямые перпендикулярны: $a\\perp b$ (все 4 угла прямые). Прямые на плоскости, которые не пересекаются, параллельны: $a\\parallel b$. Когда параллельные прямые пересечены секущей: накрест лежащие и соответственные углы равны, односторонние углы в сумме дают $180^\\circ$. Расстояние между параллельными прямыми — длина перпендикуляра, опущенного с одной на другую. Пример: $a\\perp b$, из точки $O$ внутри прямого угла проведён луч $OE$, $\\angle AOE=38^\\circ$, тогда $\\angle EOC=90^\\circ-38^\\circ=52^\\circ$. Типичная ошибка: считать односторонние углы равными — они дополняют друг друга до $180^\\circ$.',
    'When two lines intersect they form 4 angles: vertical angles are equal and adjacent angles add up to $180^\\circ$. If one angle is $90^\\circ$ the lines are perpendicular: $a\\perp b$ (all 4 angles are right). Lines in a plane that never meet are parallel: $a\\parallel b$. When parallel lines are cut by a transversal, alternate interior angles and corresponding angles are equal, and co-interior (same-side interior) angles add up to $180^\\circ$. The distance between parallel lines is the length of a perpendicular from one to the other. Example: $a\\perp b$ at $O$, a ray $OE$ is drawn inside the right angle and $\\angle AOE=38^\\circ$; then $\\angle EOC=90^\\circ-38^\\circ=52^\\circ$. Typical mistake: treating co-interior angles as equal — they add up to $180^\\circ$.',
  ),
  templates: {
    easy: (r) => {
      const al = r.int(8, 82);
      const far = r.int(0, 1) === 1;
      const v = far ? 180 - al : 90 - al;
      return num(
        T(
          `$AB$ va $CD$ to'g'ri chiziqlar $O$ nuqtada perpendikulyar kesishadi. $AOC$ to'g'ri burchak ichida $OE$ nur o'tkazilgan, $\\angle AOE = ${al}^\\circ$. $\\angle ${far ? 'EOB' : 'EOC'}$ ni toping (gradusda).`,
          `Прямые $AB$ и $CD$ перпендикулярны и пересекаются в точке $O$. Внутри прямого угла $AOC$ проведён луч $OE$, $\\angle AOE = ${al}^\\circ$. Найдите $\\angle ${far ? 'EOB' : 'EOC'}$ (в градусах).`,
          `Lines $AB$ and $CD$ are perpendicular and meet at $O$. A ray $OE$ is drawn inside the right angle $AOC$, and $\\angle AOE = ${al}^\\circ$. Find $\\angle ${far ? 'EOB' : 'EOC'}$ in degrees.`,
        ),
        v,
        far
          ? [
              T(
                `$A$, $O$, $B$ bir to'g'ri chiziqda: $\\angle AOB = 180^\\circ$.`,
                '$A$, $O$, $B$ лежат на одной прямой: $\\angle AOB = 180^\\circ$.',
                '$A$, $O$, $B$ are on one line: $\\angle AOB = 180^\\circ$.',
              ),
              S(`$\\angle EOB = 180^\\circ - ${al}^\\circ = ${v}^\\circ$`),
            ]
          : [
              T(
                `$AB\\perp CD$, demak $\\angle AOC = 90^\\circ$.`,
                '$AB\\perp CD$, значит, $\\angle AOC = 90^\\circ$.',
                '$AB\\perp CD$, so $\\angle AOC = 90^\\circ$.',
              ),
              S(`$\\angle EOC = 90^\\circ - ${al}^\\circ = ${v}^\\circ$`),
            ],
        [
          T(
            'Perpendikulyar chiziqlar qanday burchak hosil qiladi?',
            'Какой угол образуют перпендикулярные прямые?',
            'What angle do perpendicular lines form?',
          ),
          T(
            far ? '$\\angle AOB$ — yoyiq burchak.' : "$OE$ nur to'g'ri burchakni ikkiga bo'ladi.",
            far ? '$\\angle AOB$ — развёрнутый угол.' : 'Луч $OE$ делит прямой угол на две части.',
            far ? '$\\angle AOB$ is a straight angle.' : 'Ray $OE$ splits the right angle in two.',
          ),
          S(far ? `$180 - ${al}$` : `$90 - ${al}$`),
        ],
        far ? `180 - ${al}` : `90 - ${al}`,
      );
    },
    medium: (r) => {
      const kind = r.int(0, 2);
      if (kind === 0) {
        const al = r.int(25, 155);
        const v = 180 - al;
        return num(
          T(
            `$a\\parallel b$, $c$ — kesuvchi. Ichki bir tomonli burchaklardan biri $${al}^\\circ$. Ikkinchisini toping (gradusda).`,
            `$a\\parallel b$, $c$ — секущая. Один из односторонних углов равен $${al}^\\circ$. Найдите другой (в градусах).`,
            `$a\\parallel b$ and $c$ is a transversal. One of the co-interior angles is $${al}^\\circ$. Find the other one in degrees.`,
          ),
          v,
          [
            T(
              `Ichki bir tomonli burchaklar yig'indisi $180^\\circ$.`,
              'Сумма односторонних углов $180^\\circ$.',
              'Co-interior angles add up to $180^\\circ$.',
            ),
            S(`$180^\\circ - ${al}^\\circ = ${v}^\\circ$`),
          ],
          [
            T(
              'Bir tomonli burchaklar teng emas!',
              'Односторонние углы не равны!',
              'Co-interior angles are not equal!',
            ),
            T("Ularning yig'indisi nechaga teng?", 'Чему равна их сумма?', 'What is their sum?'),
            S(`$180 - ${al}$`),
          ],
          `180 - ${al}`,
        );
      }
      if (kind === 1) {
        const d = r.int(1, 40) * 2;
        const big = (180 + d) / 2;
        return num(
          T(
            `$a\\parallel b$, $c$ — kesuvchi. Ichki bir tomonli burchaklardan biri ikkinchisidan $${d}^\\circ$ katta. Kattasini toping (gradusda).`,
            `$a\\parallel b$, $c$ — секущая. Один из односторонних углов на $${d}^\\circ$ больше другого. Найдите больший (в градусах).`,
            `$a\\parallel b$ and $c$ is a transversal. One co-interior angle is $${d}^\\circ$ larger than the other. Find the larger one in degrees.`,
          ),
          big,
          [S(`$x + (x - ${d}) = 180$`), S(`$2x = ${180 + d}$, $x = ${big}$`)],
          [
            T(
              "Bir tomonli burchaklar yig'indisi $180^\\circ$.",
              'Сумма односторонних углов $180^\\circ$.',
              'Co-interior angles add up to $180^\\circ$.',
            ),
            T(
              'Kattasini $x$ deb belgilang.',
              'Обозначьте больший через $x$.',
              'Let the larger be $x$.',
            ),
            S(`$x + x - ${d} = 180$`),
          ],
          `(180 + ${d})/2`,
        );
      }
      const pairs = [
        [1, 2],
        [1, 3],
        [1, 5],
        [2, 3],
        [1, 4],
        [4, 5],
        [1, 8],
        [2, 7],
        [1, 11],
        [3, 7],
        [5, 7],
        [1, 9],
        [4, 11],
      ] as const;
      const [m, n] = r.pick(pairs);
      const small = (180 * m) / (m + n);
      return num(
        T(
          `$a\\parallel b$, $c$ — kesuvchi. Ichki bir tomonli burchaklar $${m} : ${n}$ nisbatda. Kichik burchakni toping (gradusda).`,
          `$a\\parallel b$, $c$ — секущая. Односторонние углы относятся как $${m} : ${n}$. Найдите меньший угол (в градусах).`,
          `$a\\parallel b$ and $c$ is a transversal. The co-interior angles are in the ratio $${m} : ${n}$. Find the smaller angle in degrees.`,
        ),
        small,
        [
          S(`$${cv(m, 'k')} + ${cv(n, 'k')} = 180$, $k = ${180 / (m + n)}$`),
          S(`$${m}\\cdot ${180 / (m + n)} = ${small}$`),
        ],
        [
          T(
            "Bir tomonli burchaklar yig'indisi $180^\\circ$.",
            'Сумма односторонних углов $180^\\circ$.',
            'Co-interior angles add up to $180^\\circ$.',
          ),
          T(
            `Burchaklarni $${cv(m, 'k')}$ va $${cv(n, 'k')}$ deb belgilang.`,
            `Обозначьте углы $${cv(m, 'k')}$ и $${cv(n, 'k')}$.`,
            `Write the angles as $${cv(m, 'k')}$ and $${cv(n, 'k')}$.`,
          ),
          S(`$180 : ${m + n}$`),
        ],
        `180*${m}/(${m} + ${n})`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const s = r.int(185, 355);
        const miss = 360 - s;
        const v = Math.min(miss, 180 - miss);
        return num(
          T(
            `Ikki to'g'ri chiziq kesishganda hosil bo'lgan to'rt burchakdan uchtasining yig'indisi $${s}^\\circ$. Bu to'g'ri chiziqlar orasidagi burchakni (kichik burchakni) toping.`,
            `Сумма трёх из четырёх углов, образованных при пересечении двух прямых, равна $${s}^\\circ$. Найдите угол между этими прямыми (меньший угол).`,
            `The sum of three of the four angles formed by two intersecting lines is $${s}^\\circ$. Find the angle between the lines (the smaller angle).`,
          ),
          v,
          [
            T(
              `To'rt burchak yig'indisi $360^\\circ$, to'rtinchisi $360^\\circ - ${s}^\\circ = ${miss}^\\circ$.`,
              `Сумма четырёх углов $360^\\circ$, четвёртый равен $360^\\circ - ${s}^\\circ = ${miss}^\\circ$.`,
              `All four angles add up to $360^\\circ$, so the fourth is $360^\\circ - ${s}^\\circ = ${miss}^\\circ$.`,
            ),
            T(
              `Qo'shni burchak $180^\\circ - ${miss}^\\circ = ${180 - miss}^\\circ$; kichigi $${v}^\\circ$.`,
              `Смежный угол $180^\\circ - ${miss}^\\circ = ${180 - miss}^\\circ$; меньший — $${v}^\\circ$.`,
              `The adjacent angle is $180^\\circ - ${miss}^\\circ = ${180 - miss}^\\circ$; the smaller is $${v}^\\circ$.`,
            ),
          ],
          [
            T(
              "To'rtta burchak yig'indisi nechaga teng?",
              'Чему равна сумма всех четырёх углов?',
              'What do all four angles add up to?',
            ),
            T(
              `Yetishmayotgan burchakni toping: $360^\\circ - ${s}^\\circ$.`,
              `Найдите недостающий угол: $360^\\circ - ${s}^\\circ$.`,
              `Find the missing angle: $360^\\circ - ${s}^\\circ$.`,
            ),
            T(
              `Qo'shni burchaklar yig'indisi $180^\\circ$: $${miss}^\\circ$ ga qo'shni burchakni ham toping va kichigini oling.`,
              `Сумма смежных углов $180^\\circ$: найдите и угол, смежный с $${miss}^\\circ$, и возьмите меньший.`,
              `Adjacent angles add up to $180^\\circ$: find the angle adjacent to $${miss}^\\circ$ too and take the smaller.`,
            ),
          ],
          `Min(360 - ${s}, ${s} - 180)`,
        );
      }
      const k = r.pick([2, 3, 4, 5, 8, 9, 11, 14, 17, 19]);
      const v = 180 / (k + 1);
      return num(
        T(
          `Ikki to'g'ri chiziq kesishganda hosil bo'lgan burchaklardan biri boshqasidan ${k} marta katta. To'g'ri chiziqlar orasidagi burchakni toping (gradusda).`,
          `Один из углов, образованных при пересечении двух прямых, в ${k} ${ruN(k, ['раз', 'раза', 'раз'])} больше другого. Найдите угол между прямыми (в градусах).`,
          `One of the angles formed by two intersecting lines is ${k} times another. Find the angle between the lines in degrees.`,
        ),
        v,
        [
          T(
            `Vertikal burchaklar teng, demak bular qo'shni burchaklar: $x + ${cv(k, 'x')} = 180$.`,
            `Вертикальные углы равны, значит, это смежные углы: $x + ${cv(k, 'x')} = 180$.`,
            `Vertical angles are equal, so these are adjacent angles: $x + ${cv(k, 'x')} = 180$.`,
          ),
          S(`$x = 180 : ${k + 1} = ${v}$`),
        ],
        [
          T(
            "Teng bo'lmagan ikki burchak qanday joylashgan?",
            'Как расположены два неравных угла?',
            'How are two unequal angles placed?',
          ),
          T(
            "Ular qo'shni: yig'indisi $180^\\circ$.",
            'Они смежные: в сумме $180^\\circ$.',
            'They are adjacent: they add up to $180^\\circ$.',
          ),
          S(`$x + ${cv(k, 'x')} = 180$`),
        ],
        `180/(${k} + 1)`,
      );
    },
  },
};

// ───────────────────────────── Simplifying expressions ─────────────────────────────
const expressions: SkillDef = {
  id: 'g6-expressions',
  title: T(
    'Harfli ifodalarni soddalashtirish, qavslarni ochish',
    'Упрощение буквенных выражений, раскрытие скобок',
    'Simplifying expressions and expanding brackets',
  ),
  theory: T(
    `Harfiy qismi bir xil bo'lgan qo'shiluvchilar o'xshash hadlar deyiladi: $5x$ va $-3x$. Ularni birlashtirish uchun koeffitsiyentlar qo'shiladi: $5x-3x+7x=9x$. Qavslarni ochish qoidalari: oldida «+» turgan qavs ishoralarini o'zgartirmasdan ochiladi: $a+(b-c)=a+b-c$; oldida «−» turgan qavs ochilganda ichidagi har bir hadning ishorasi teskarisiga o'zgaradi: $a-(b-c)=a-b+c$. Ko'paytuvchi qavsdagi har bir hadga ko'paytiriladi (taqsimot qonuni): $k(a+b)=ka+kb$. Misol: $3(2x-5)-2(x-4)=6x-15-2x+8=4x-7$; $x=3$ da qiymati $5$. Soddalashtirilgan ifoda qiymatini hisoblash ancha oson. Tipik xatolar: «−» oldidagi qavsda faqat birinchi hadning ishorasini o'zgartirish va $-2(x-4)$ da $-2\\cdot(-4)=+8$ ni unutish.`,
    'Слагаемые с одинаковой буквенной частью называются подобными: $5x$ и $-3x$. Чтобы привести их, складывают коэффициенты: $5x-3x+7x=9x$. Правила раскрытия скобок: если перед скобкой «+», скобку опускают, не меняя знаков: $a+(b-c)=a+b-c$; если перед скобкой «−», знаки всех слагаемых в скобке меняются на противоположные: $a-(b-c)=a-b+c$. Множитель умножают на каждое слагаемое в скобке (распределительный закон): $k(a+b)=ka+kb$. Пример: $3(2x-5)-2(x-4)=6x-15-2x+8=4x-7$; при $x=3$ значение равно $5$. Значение упрощённого выражения вычислять гораздо легче. Типичные ошибки: менять знак только у первого слагаемого в скобке после «−» и забывать, что в $-2(x-4)$ $-2\\cdot(-4)=+8$.',
    'Terms with the same letter part are called like terms: $5x$ and $-3x$. To combine them, add the coefficients: $5x-3x+7x=9x$. Rules for removing brackets: with a "+" in front, drop the brackets without changing signs: $a+(b-c)=a+b-c$; with a "−" in front, every term inside changes sign: $a-(b-c)=a-b+c$. A factor multiplies every term in the bracket (distributive law): $k(a+b)=ka+kb$. Example: $3(2x-5)-2(x-4)=6x-15-2x+8=4x-7$; at $x=3$ its value is $5$. A simplified expression is much easier to evaluate. Typical mistakes: changing the sign of only the first term after a "−" and forgetting that in $-2(x-4)$ we get $-2\\cdot(-4)=+8$.',
  ),
  templates: {
    easy: (r) => {
      const a = r.int(2, 15);
      const b = r.int(2, 15);
      const c = r.int(1, a + b - 1);
      const k = r.int(2, 12);
      const coef = a + b - c;
      const v = coef * k;
      return num(
        T(
          `Ifodani soddalashtiring va $x = ${k}$ dagi qiymatini toping: $${cv(a, 'x')} + ${cv(b, 'x')} - ${cv(c, 'x')}$`,
          `Упростите выражение и найдите его значение при $x = ${k}$: $${cv(a, 'x')} + ${cv(b, 'x')} - ${cv(c, 'x')}$`,
          `Simplify and find the value at $x = ${k}$: $${cv(a, 'x')} + ${cv(b, 'x')} - ${cv(c, 'x')}$`,
        ),
        v,
        [
          S(
            `$${cv(a, 'x')} + ${cv(b, 'x')} - ${cv(c, 'x')} = (${a} + ${b} - ${c})x = ${cv(coef, 'x')}$`,
          ),
          S(`$${coef}\\cdot ${k} = ${v}$`),
        ],
        [
          T(
            "Barcha hadlar o'xshash — harfiy qismi bir xil.",
            'Все слагаемые подобные — буквенная часть одна.',
            'All terms are like terms — same letter part.',
          ),
          T(
            "Koeffitsiyentlarni qo'shing va ayiring.",
            'Сложите и вычтите коэффициенты.',
            'Add and subtract the coefficients.',
          ),
          S(`$${cv(coef, 'x')}$, $x = ${k}$`),
        ],
        `(${a}*x + ${b}*x - ${c}*x).subs(x, ${k})`,
      );
    },
    medium: (r) => {
      const p = r.int(2, 6);
      const a = r.int(1, 6);
      const b = r.int(1, 9);
      const q = r.int(2, 6);
      const c = r.int(1, 6);
      const d = r.int(1, 9);
      const A = p * a - q * c;
      const B = p * b + q * d;
      const expr = `${p}(${cv(a === 1 ? '' : a, 'x')} + ${b}) - ${q}(${cv(c === 1 ? '' : c, 'x')} - ${d})`;
      const askCoef = r.int(0, 1) === 0;
      const sx = `${cv(p * a, 'x')} + ${p * b} - ${cv(q * c, 'x')} + ${q * d}`;
      const res = `${A === 0 ? '' : `${cv(A === 1 ? '' : A === -1 ? '-' : A, 'x')} `}${A === 0 ? B : sg(B)}`;
      if (askCoef)
        return num(
          T(
            `Qavslarni oching va o'xshash hadlarni ixchamlang: $${expr}$. Natijada $x$ oldidagi koeffitsiyentni toping.`,
            `Раскройте скобки и приведите подобные: $${expr}$. Найдите коэффициент при $x$.`,
            `Expand and collect like terms: $${expr}$. Find the coefficient of $x$.`,
          ),
          A,
          [S(`$${expr} = ${sx}$`), S(`$= ${res}$`)],
          [
            T(
              "Har bir qavsni ko'paytuvchiga ko'paytiring.",
              'Умножьте множитель на каждое слагаемое в скобке.',
              'Multiply each bracket out.',
            ),
            T(
              `«−» oldidagi qavsda ishoralar o'zgaradi: $-${q}\\cdot(-${d}) = +${q * d}$.`,
              `После «−» знаки меняются: $-${q}\\cdot(-${d}) = +${q * d}$.`,
              `After "−" signs flip: $-${q}\\cdot(-${d}) = +${q * d}$.`,
            ),
            S(`$${cv(p * a, 'x')} - ${cv(q * c, 'x')}$`),
          ],
          `expand(${p}*(${a}*x + ${b}) - ${q}*(${c}*x - ${d})).coeff(x)`,
        );
      const k = r.nz(-5, 5);
      const v = A * k + B;
      return num(
        T(
          `Ifodani soddalashtiring va $x = ${k}$ dagi qiymatini toping: $${expr}$`,
          `Упростите выражение и найдите его значение при $x = ${k}$: $${expr}$`,
          `Simplify and evaluate at $x = ${k}$: $${expr}$`,
        ),
        v,
        [S(`$${expr} = ${sx} = ${res}$`), S(`$${A}\\cdot ${pb(k)} ${sg(B)} = ${v}$`)],
        [
          T('Avval qavslarni oching.', 'Сначала раскройте скобки.', 'Expand the brackets first.'),
          T(
            `«−» oldidagi qavsda ishoralar o'zgaradi.`,
            'После «−» знаки в скобке меняются.',
            'After "−" all signs in the bracket flip.',
          ),
          S(`$${res}$`),
        ],
        `(${p}*(${a}*x + ${b}) - ${q}*(${c}*x - ${d})).subs(x, ${k})`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        let a = 2;
        let c = 2;
        let d = 2;
        for (let i = 0; i < 100; i++) {
          a = r.int(2, 6);
          c = r.int(2, 9);
          d = r.int(2, 9);
          if ((c * d) % a === 0) break;
        }
        if ((c * d) % a !== 0) a = c;
        const b = r.int(1, 9);
        const e = r.int(1, 9);
        const p = (c * d) / a;
        const cst = -a * b + c * e;
        return num(
          T(
            `$p$ ning qanday qiymatida $${a}(px - ${b}) - ${c}(${cv(d, 'x')} - ${e})$ ifodaning qiymati $x$ ga bog'liq bo'lmaydi?`,
            `При каком значении $p$ значение выражения $${a}(px - ${b}) - ${c}(${cv(d, 'x')} - ${e})$ не зависит от $x$?`,
            `For which value of $p$ does the value of $${a}(px - ${b}) - ${c}(${cv(d, 'x')} - ${e})$ not depend on $x$?`,
          ),
          p,
          [
            S(
              `$${a}px - ${a * b} - ${cv(c * d, 'x')} + ${c * e} = (${cv(a, 'p')} - ${c * d})x ${sg(cst)}$`,
            ),
            T(
              `$x$ oldidagi koeffitsiyent nol bo'lishi kerak: $${cv(a, 'p')} = ${c * d}$, $p = ${p}$.`,
              `Коэффициент при $x$ должен быть нулём: $${cv(a, 'p')} = ${c * d}$, $p = ${p}$.`,
              `The coefficient of $x$ must be zero: $${cv(a, 'p')} = ${c * d}$, $p = ${p}$.`,
            ),
          ],
          [
            T('Qavslarni oching.', 'Раскройте скобки.', 'Expand the brackets.'),
            T(
              "$x$ li hadlarni bitta qavsga yig'ing.",
              'Соберите слагаемые с $x$ вместе.',
              'Collect the $x$ terms together.',
            ),
            T(
              "Ifoda $x$ ga bog'liq emas ⇔ $x$ oldidagi koeffitsiyent $0$.",
              'Не зависит от $x$ ⇔ коэффициент при $x$ равен $0$.',
              'Independent of $x$ ⇔ the coefficient of $x$ is $0$.',
            ),
          ],
          `solve(expand(${a}*(p*x - ${b}) - ${c}*(${d}*x - ${e})).coeff(x), p)[0]`,
        );
      }
      const a = r.int(5, 30);
      const b = r.int(2, 9);
      const c = r.int(2, 20);
      const d = r.int(2, 9);
      const k = r.nz(-6, 6);
      // a - (bx - (c - dx)) = a - bx + c - dx
      const A = -b - d;
      const B = a + c;
      const v = A * k + B;
      return num(
        T(
          `Ifodani soddalashtiring va $x = ${k}$ dagi qiymatini toping: $${a} - (${cv(b, 'x')} - (${c} - ${cv(d, 'x')}))$`,
          `Упростите выражение и найдите его значение при $x = ${k}$: $${a} - (${cv(b, 'x')} - (${c} - ${cv(d, 'x')}))$`,
          `Simplify and evaluate at $x = ${k}$: $${a} - (${cv(b, 'x')} - (${c} - ${cv(d, 'x')}))$`,
        ),
        v,
        [
          T(
            `Ichki qavsdan boshlaymiz: $${cv(b, 'x')} - (${c} - ${cv(d, 'x')}) = ${cv(b, 'x')} - ${c} + ${cv(d, 'x')} = ${cv(b + d, 'x')} - ${c}$.`,
            `Начинаем с внутренней скобки: $${cv(b, 'x')} - (${c} - ${cv(d, 'x')}) = ${cv(b, 'x')} - ${c} + ${cv(d, 'x')} = ${cv(b + d, 'x')} - ${c}$.`,
            `Start with the inner bracket: $${cv(b, 'x')} - (${c} - ${cv(d, 'x')}) = ${cv(b, 'x')} - ${c} + ${cv(d, 'x')} = ${cv(b + d, 'x')} - ${c}$.`,
          ),
          S(
            `$${a} - (${cv(b + d, 'x')} - ${c}) = ${a} - ${cv(b + d, 'x')} + ${c} = ${B} - ${cv(b + d, 'x')}$`,
          ),
          S(`$${B} - ${b + d}\\cdot ${pb(k)} = ${v}$`),
        ],
        [
          T(
            'Qavslarni ichkaridan tashqariga qarab oching.',
            'Раскрывайте скобки изнутри наружу.',
            'Remove brackets from the inside out.',
          ),
          T(
            "Har bir «−(...)» da ichidagi barcha ishoralar o'zgaradi.",
            'При каждом «−(...)» меняются все знаки внутри.',
            'Every "−(...)" flips all signs inside.',
          ),
          S(`$${B} - ${cv(b + d, 'x')}$`),
        ],
        `(${a} - (${b}*x - (${c} - ${d}*x))).subs(x, ${k})`,
      );
    },
  },
};

// ───────────────────────────── Solving problems with equations ─────────────────────────────
const equationProblems: SkillDef = {
  id: 'g6-equation-problems',
  title: T(
    'Tenglama tuzib masala yechish',
    'Решение задач с помощью уравнений',
    'Solving problems with equations',
  ),
  theory: T(
    `Masalani tenglama yordamida yechish bosqichlari: 1) noma'lum kattalikni $x$ bilan belgilash; 2) qolgan kattaliklarni $x$ orqali ifodalash; 3) shartdagi tenglik asosida tenglama tuzish; 4) tenglamani yechish; 5) javobni masala ma'nosi bo'yicha tekshirish (son butun, musbat va h.k. bo'lishi kerak). Misol: ikki sonning yig'indisi 84, biri ikkinchisidan 3 marta katta. Kichik son $x$, katta son $3x$: $x+3x=84$, $4x=84$, $x=21$, katta son $63$. Ko'pincha kichik kattalikni $x$ deb olish qulay — shunda boshqalari $x+d$, $kx$ ko'rinishida yoziladi. «Teng bo'ldi» so'zlari tenglama tuziladigan joyni ko'rsatadi. Tipik xato: $x$ ni topib, masalada so'ralgan boshqa kattalikni (masalan, katta sonni) hisoblashni unutish.`,
    'Этапы решения задачи с помощью уравнения: 1) обозначить неизвестную величину через $x$; 2) выразить остальные величины через $x$; 3) по условию составить уравнение; 4) решить уравнение; 5) проверить ответ по смыслу задачи (число должно быть целым, положительным и т. п.). Пример: сумма двух чисел 84, одно в 3 раза больше другого. Меньшее число $x$, большее $3x$: $x+3x=84$, $4x=84$, $x=21$, большее $63$. Часто удобно брать за $x$ меньшую величину — тогда остальные записываются как $x+d$, $kx$. Слова «стало поровну», «равно» подсказывают, где составлять уравнение. Типичная ошибка: найти $x$ и забыть вычислить ту величину, о которой спрашивается в задаче (например, большее число).',
    'Steps for solving a problem with an equation: 1) denote the unknown quantity by $x$; 2) express the other quantities through $x$; 3) write an equation from the condition; 4) solve it; 5) check the answer makes sense (whole, positive, etc.). Example: two numbers add up to 84 and one is 3 times the other. The smaller is $x$, the larger $3x$: $x+3x=84$, $4x=84$, $x=21$, the larger is $63$. It is often convenient to let $x$ be the smaller quantity — then the others are $x+d$ or $kx$. Words like "became equal" show where to form the equation. Typical mistake: finding $x$ but forgetting to compute the quantity the problem actually asks for (for example the larger number).',
  ),
  templates: {
    easy: (r) => {
      const x = r.int(8, 90);
      if (r.int(0, 1) === 0) {
        const d = r.int(3, 40);
        const Ssum = 2 * x + d;
        return num(
          T(
            `Ikki sonning yig'indisi ${Ssum}, biri ikkinchisidan ${d} ga katta. Kichik sonni toping.`,
            `Сумма двух чисел равна ${Ssum}, одно больше другого на ${d}. Найдите меньшее число.`,
            `Two numbers add up to ${Ssum}, and one is ${d} more than the other. Find the smaller number.`,
          ),
          x,
          [
            T(
              `Kichik son $x$, katta son $x + ${d}$: $x + x + ${d} = ${Ssum}$.`,
              `Меньшее $x$, большее $x + ${d}$: $x + x + ${d} = ${Ssum}$.`,
              `Smaller $x$, larger $x + ${d}$: $x + x + ${d} = ${Ssum}$.`,
            ),
            S(`$2x = ${2 * x}$, $x = ${x}$`),
          ],
          [
            T(
              'Kichik sonni $x$ deb belgilang.',
              'Обозначьте меньшее число через $x$.',
              'Let the smaller number be $x$.',
            ),
            T(
              'Katta sonni $x$ orqali yozing.',
              'Выразите большее число через $x$.',
              'Write the larger number in terms of $x$.',
            ),
            S(`$2x + ${d} = ${Ssum}$`),
          ],
          `(${Ssum} - ${d})/2`,
        );
      }
      const k = r.int(2, 9);
      const Ssum = (k + 1) * x;
      return num(
        T(
          `Ikki sonning yig'indisi ${Ssum}, biri ikkinchisidan ${k} marta katta. Kichik sonni toping.`,
          `Сумма двух чисел равна ${Ssum}, одно больше другого в ${k} раз. Найдите меньшее число.`,
          `Two numbers add up to ${Ssum}, and one is ${k} times the other. Find the smaller number.`,
        ),
        x,
        [
          T(
            `Kichik son $x$, katta son $${cv(k, 'x')}$: $x + ${cv(k, 'x')} = ${Ssum}$.`,
            `Меньшее $x$, большее $${cv(k, 'x')}$: $x + ${cv(k, 'x')} = ${Ssum}$.`,
            `Smaller $x$, larger $${cv(k, 'x')}$: $x + ${cv(k, 'x')} = ${Ssum}$.`,
          ),
          S(`$${cv(k + 1, 'x')} = ${Ssum}$, $x = ${x}$`),
        ],
        [
          T(
            'Kichik sonni $x$ deb belgilang.',
            'Обозначьте меньшее число через $x$.',
            'Let the smaller number be $x$.',
          ),
          T(
            `Katta son — $${cv(k, 'x')}$.`,
            `Большее — $${cv(k, 'x')}$.`,
            `The larger is $${cv(k, 'x')}$.`,
          ),
          S(`$${cv(k + 1, 'x')} = ${Ssum}$`),
        ],
        `${Ssum}/(${k} + 1)`,
      );
    },
    medium: (r) => {
      if (r.int(0, 1) === 0) {
        const a = r.int(2, 5);
        const x = r.int(6, 40);
        const m = r.int(2, (a - 1) * x - 1);
        const n = (a - 1) * x - m;
        return num(
          T(
            `Birinchi javonda ikkinchisiga qaraganda ${a} marta ko'p kitob bor. Birinchi javondan ${m} ta kitob olinib, ikkinchisiga ${n} ta kitob qo'yilsa, javonlardagi kitoblar teng bo'ladi. Ikkinchi javonda nechta kitob bor edi?`,
            `На первой полке в ${a} раза больше книг, чем на второй. Если с первой полки убрать ${m} книг, а на вторую поставить ${n} книг, книг станет поровну. Сколько книг было на второй полке?`,
            `The first shelf holds ${a} times as many books as the second. If ${m} books are taken off the first shelf and ${n} books are put on the second, the shelves hold the same number. How many books were on the second shelf?`,
          ),
          x,
          [
            T(
              `Ikkinchi javonda $x$, birinchisida $${cv(a, 'x')}$: $${cv(a, 'x')} - ${m} = x + ${n}$.`,
              `На второй $x$, на первой $${cv(a, 'x')}$: $${cv(a, 'x')} - ${m} = x + ${n}$.`,
              `Second shelf $x$, first $${cv(a, 'x')}$: $${cv(a, 'x')} - ${m} = x + ${n}$.`,
            ),
            S(`$${cv(a - 1, 'x')} = ${m + n}$, $x = ${x}$`),
          ],
          [
            T(
              'Ikkinchi javondagi kitoblarni $x$ deb oling.',
              'Обозначьте книги на второй полке через $x$.',
              'Let the second shelf hold $x$ books.',
            ),
            T(
              "O'zgarishlardan keyingi sonlarni yozing va tenglang.",
              'Запишите количества после изменений и приравняйте.',
              'Write both amounts after the changes and set them equal.',
            ),
            S(`$${cv(a, 'x')} - ${m} = x + ${n}$`),
          ],
          `(${m} + ${n})/(${a} - 1)`,
        );
      }
      let b = 8;
      let x = 3;
      let k = 3;
      let a = 0;
      for (let i = 0; i < 100; i++) {
        k = r.int(2, 4);
        b = r.int(4, 14);
        x = r.int(1, 12);
        a = k * (b + x) - x;
        if (a - b >= 20 && a <= 80) break;
      }
      if (a - b < 20 || a > 80) {
        k = 3;
        b = 10;
        x = 5;
        a = 40;
      }
      return num(
        T(
          `Ota ${a} yoshda, o'g'li ${b} yoshda. Necha yildan keyin ota o'g'lidan ${k} marta katta bo'ladi?`,
          `Отцу ${a} лет, сыну ${b} лет. Через сколько лет отец будет в ${k} раза старше сына?`,
          `A father is ${a} and his son is ${b}. In how many years will the father be ${k} times as old as the son?`,
        ),
        x,
        [
          T(
            `$x$ yildan keyin: $${a} + x = ${k}(${b} + x)$.`,
            `Через $x$ лет: $${a} + x = ${k}(${b} + x)$.`,
            `In $x$ years: $${a} + x = ${k}(${b} + x)$.`,
          ),
          S(
            `$${a} + x = ${k * b} + ${cv(k, 'x')}$, $${cv(k - 1, 'x')} = ${a - k * b}$, $x = ${x}$`,
          ),
        ],
        [
          T(
            'Ikkalasi ham $x$ yilga qariydi.',
            'Оба станут старше на $x$ лет.',
            'Both get $x$ years older.',
          ),
          T(
            `Ota yoshi = ${k} · o'g'il yoshi.`,
            `Возраст отца = ${k} · возраст сына.`,
            `Father's age = ${k} · son's age.`,
          ),
          S(`$${a} + x = ${k}(${b} + x)$`),
        ],
        `(${a} - ${k}*${b})/(${k} - 1)`,
      );
    },
    hard: (r) => {
      if (r.int(0, 1) === 0) {
        const nTot = r.int(8, 30);
        const y = r.int(1, nTot - 1);
        const small = r.pick([1000, 2000]);
        const C = small * (nTot - y) + 5000 * y;
        return num(
          T(
            `Hamyonda ${small} so'mlik va 5000 so'mlik jami ${nTot} ta pul bor, ularning umumiy qiymati ${C} so'm. 5000 so'mlik pullar nechta?`,
            `В кошельке ${nTot} купюр по ${small} сум и по 5000 сум, всего на ${C} сум. Сколько купюр по 5000 сум?`,
            `A wallet holds ${nTot} notes of ${small} so'm and 5000 so'm worth ${C} so'm in total. How many 5000 so'm notes are there?`,
          ),
          y,
          [
            T(
              `5000 lik $x$ ta, ${small} lik $${nTot} - x$ ta: $5000x + ${small}(${nTot} - x) = ${C}$.`,
              `Купюр по 5000 — $x$, по ${small} — $${nTot} - x$: $5000x + ${small}(${nTot} - x) = ${C}$.`,
              `$x$ notes of 5000 and $${nTot} - x$ of ${small}: $5000x + ${small}(${nTot} - x) = ${C}$.`,
            ),
            S(
              `$${cv(5000 - small, 'x')} = ${C} - ${small * nTot} = ${C - small * nTot}$, $x = ${y}$`,
            ),
          ],
          [
            T(
              "5000 so'mliklar sonini $x$ deb oling.",
              'Обозначьте число купюр по 5000 через $x$.',
              'Let $x$ be the number of 5000 notes.',
            ),
            T(
              `Qolganlari $${nTot} - x$ ta.`,
              `Остальных $${nTot} - x$.`,
              `The rest are $${nTot} - x$.`,
            ),
            S(`$5000x + ${small}(${nTot} - x) = ${C}$`),
          ],
          `(${C} - ${small}*${nTot})/(5000 - ${small})`,
        );
      }
      const x = r.int(4, 25);
      const d = r.int(1, 9);
      const k = r.int(2, 3);
      const e = r.int(1, 6);
      // sides: x, x + d, kx - e ; triangle inequality check
      const s3 = k * x - e;
      const ok = s3 > 0 && x + x + d > s3 && x + s3 > x + d;
      const third = ok ? s3 : k * x;
      const eTerm = ok ? e : 0;
      const P = x + x + d + third;
      const thirdTxt = eTerm
        ? `birinchisining ${k} baravaridan ${e} sm qisqa`
        : `birinchisidan ${k} marta uzun`;
      const thirdRu = eTerm
        ? `на ${e} см короче ${k === 2 ? 'удвоенной' : 'утроенной'} первой`
        : `в ${k} раза длиннее первой`;
      const thirdEn = eTerm ? `${e} cm shorter than ${k} times the first` : `${k} times the first`;
      return num(
        T(
          `Uchburchakning perimetri ${P} sm. Ikkinchi tomoni birinchisidan ${d} sm uzun, uchinchi tomoni ${thirdTxt}. Birinchi tomonni toping (sm).`,
          `Периметр треугольника ${P} см. Вторая сторона на ${d} см длиннее первой, третья — ${thirdRu}. Найдите первую сторону (см).`,
          `The perimeter of a triangle is ${P} cm. The second side is ${d} cm longer than the first, and the third is ${thirdEn}. Find the first side (cm).`,
        ),
        x,
        [
          S(`$x + (x + ${d}) + (${cv(k, 'x')}${eTerm ? ` - ${e}` : ''}) = ${P}$`),
          S(
            `$${cv(k + 2, 'x')} ${sg(d - eTerm)} = ${P}$, $${cv(k + 2, 'x')} = ${P - d + eTerm}$, $x = ${x}$`,
          ),
        ],
        [
          T(
            'Birinchi tomonni $x$ deb oling.',
            'Обозначьте первую сторону через $x$.',
            'Let the first side be $x$.',
          ),
          T(
            "Qolgan tomonlarni $x$ orqali yozing va qo'shing.",
            'Выразите остальные стороны через $x$ и сложите.',
            'Express the other sides through $x$ and add them.',
          ),
          S(`$${cv(k + 2, 'x')} ${sg(d - eTerm)} = ${P}$`),
        ],
        `(${P} - ${d} + ${eTerm})/(${k} + 2)`,
      );
    },
  },
};

// ───────────────────────────── Random events and probability ─────────────────────────────
const probability: SkillDef = {
  id: 'g6-probability-intro',
  title: T(
    'Tasodifiy hodisalar va ehtimollik',
    'Случайные события и вероятность',
    'Random events and probability',
  ),
  theory: T(
    `Tajriba natijasini oldindan aytib bo'lmasa, uning natijasi tasodifiy hodisa deyiladi. Muqarrar hodisa doim ro'y beradi (ehtimoli 1), mumkin bo'lmagan hodisa hech qachon ro'y bermaydi (ehtimoli 0). Barcha natijalar teng imkoniyatli bo'lsa, $A$ hodisaning ehtimoli $P(A)=\\dfrac{m}{n}$, bunda $n$ — barcha natijalar soni, $m$ — $A$ ga qulay natijalar soni; $0\\le P(A)\\le1$. Misol: xaltada 3 ta qizil va 5 ta ko'k shar bor, tavakkaliga bitta olinadi: $P(\\text{qizil})=\\frac{3}{8}$. O'yin kubigi tashlanganda juft son tushish ehtimoli $\\frac{3}{6}=\\frac12$. Ikki kubik tashlanganda $6\\cdot6=36$ ta teng imkoniyatli natija bor. Tipik xato: qulay natijalarni barcha natijalarga emas, qolgan natijalarga bo'lish ($\\frac35$ deb yozish) yoki ikki kubikda «yig'indi 7» ni bitta natija deb hisoblash.`,
    'Если результат опыта нельзя предсказать заранее, его исход — случайное событие. Достоверное событие происходит всегда (вероятность 1), невозможное — никогда (вероятность 0). Если все исходы равновозможны, вероятность события $A$ равна $P(A)=\\dfrac{m}{n}$, где $n$ — число всех исходов, $m$ — число исходов, благоприятных для $A$; $0\\le P(A)\\le1$. Пример: в мешке 3 красных и 5 синих шаров, наугад берут один: $P(\\text{красный})=\\frac{3}{8}$. При бросании игрального кубика вероятность выпадения чётного числа $\\frac{3}{6}=\\frac12$. При бросании двух кубиков $6\\cdot6=36$ равновозможных исходов. Типичная ошибка: делить благоприятные исходы не на все, а на остальные (писать $\\frac35$) или считать «сумма 7» на двух кубиках одним исходом.',
    'If the outcome of an experiment cannot be predicted in advance, it is a random event. A certain event always happens (probability 1), an impossible event never does (probability 0). If all outcomes are equally likely, the probability of event $A$ is $P(A)=\\dfrac{m}{n}$, where $n$ is the number of all outcomes and $m$ the number favourable to $A$; $0\\le P(A)\\le1$. Example: a bag holds 3 red and 5 blue balls and one is drawn at random: $P(\\text{red})=\\frac{3}{8}$. Rolling a die, the probability of an even number is $\\frac{3}{6}=\\frac12$. Rolling two dice gives $6\\cdot6=36$ equally likely outcomes. Typical mistake: dividing the favourable outcomes by the other outcomes instead of all of them (writing $\\frac35$), or counting "sum 7" on two dice as a single outcome.',
  ),
  templates: {
    easy: (r) => {
      const red = r.int(1, 12);
      const blue = r.int(1, 12);
      const green = r.int(1, 12);
      const tot = red + blue + green;
      const which = r.int(0, 2);
      const m = [red, blue, green][which]!;
      const col = [
        ['qizil', 'красный', 'red'],
        [`ko'k`, 'синий', 'blue'],
        ['yashil', 'зелёный', 'green'],
      ][which]!;
      return num(
        T(
          `Xaltada ${red} ta qizil, ${blue} ta ko'k va ${green} ta yashil shar bor. Tavakkaliga bitta shar olinadi. Uning ${col[0]} bo'lish ehtimolini toping.`,
          `В мешке ${red} красных, ${blue} синих и ${green} зелёных шаров. Наугад берут один шар. Найдите вероятность того, что он ${col[1]}.`,
          `A bag holds ${red} red, ${blue} blue and ${green} green balls. One ball is drawn at random. Find the probability that it is ${col[2]}.`,
        ),
        m / tot,
        [
          T(
            `Barcha natijalar: $${red} + ${blue} + ${green} = ${tot}$; qulaylari: $${m}$.`,
            `Всех исходов: $${red} + ${blue} + ${green} = ${tot}$; благоприятных: $${m}$.`,
            `All outcomes: $${red} + ${blue} + ${green} = ${tot}$; favourable: $${m}$.`,
          ),
          S(
            `$P = \\frac{${m}}{${tot}}${frac(m, tot) !== `\\frac{${m}}{${tot}}` ? ` = ${frac(m, tot)}` : ''}$`,
          ),
        ],
        [
          T(
            `Jami nechta shar bor? $${red} + ${blue} + ${green}$.`,
            `Сколько всего шаров? $${red} + ${blue} + ${green}$.`,
            `How many balls are there in total? $${red} + ${blue} + ${green}$.`,
          ),
          T(
            `Nechtasi ${col[0]}? Ular — qulay natijalar.`,
            `Сколько из них — ${col[1]}? Это благоприятные исходы.`,
            `How many are ${col[2]}? Those are the favourable outcomes.`,
          ),
          S(`$P = \\frac{m}{n}$, $n = ${tot}$`),
        ],
        `Rational(${m}, ${tot})`,
        fracPlain(m, tot),
      );
    },
    medium: (r) => {
      const N = r.int(10, 40);
      const k = r.int(2, 7);
      const m = Math.floor(N / k);
      return num(
        T(
          `Kartochkalarga 1 dan ${N} gacha sonlar yozilgan. Tavakkaliga bitta kartochka olinadi. Undagi son ${k} ga bo'linish ehtimolini toping.`,
          `На карточках написаны числа от 1 до ${N}. Наугад берут одну карточку. Найдите вероятность того, что число на ней делится на ${k}.`,
          `Cards are numbered from 1 to ${N}. One card is drawn at random. Find the probability that its number is divisible by ${k}.`,
        ),
        m / N,
        [
          T(
            `${k} ga karralilar: $${k}, ${2 * k}, \\dots, ${m * k}$ — jami $${m}$ ta.`,
            `Кратные ${k}: $${k}, ${2 * k}, \\dots, ${m * k}$ — всего $${m}$.`,
            `Multiples of ${k}: $${k}, ${2 * k}, \\dots, ${m * k}$ — $${m}$ of them.`,
          ),
          S(
            `$P = \\frac{${m}}{${N}}${frac(m, N) !== `\\frac{${m}}{${N}}` ? ` = ${frac(m, N)}` : ''}$`,
          ),
        ],
        [
          T(
            `Jami ${N} ta teng imkoniyatli natija.`,
            `Всего ${N} равновозможных исходов.`,
            `There are ${N} equally likely outcomes.`,
          ),
          T(
            `1 dan ${N} gacha ${k} ga karrali sonlarni sanang.`,
            `Посчитайте числа от 1 до ${N}, кратные ${k}.`,
            `Count the multiples of ${k} from 1 to ${N}.`,
          ),
          T(
            `$${N} : ${k}$ ning butun qismi.`,
            `Целая часть $${N} : ${k}$.`,
            `The whole part of $${N} : ${k}$.`,
          ),
        ],
        `floor(Rational(${N}, ${k}))/${N}`,
        fracPlain(m, N),
      );
    },
    hard: (r) => {
      const ways = (t: number) => 6 - Math.abs(t - 7);
      if (r.int(0, 1) === 0) {
        const s = r.int(2, 12);
        const m = ways(s);
        return num(
          T(
            `Ikkita o'yin kubigi tashlandi. Tushgan ochkolar yig'indisi ${s} ga teng bo'lish ehtimolini toping.`,
            `Бросают два игральных кубика. Найдите вероятность того, что сумма выпавших очков равна ${s}.`,
            `Two dice are rolled. Find the probability that the sum of the points is ${s}.`,
          ),
          m / 36,
          [
            T(
              `Barcha natijalar $6\\cdot 6 = 36$. Yig'indi ${s} bo'ladigan juftliklar soni: $${m}$.`,
              `Всех исходов $6\\cdot 6 = 36$. Пар с суммой ${s}: $${m}$.`,
              `All outcomes: $6\\cdot 6 = 36$. Pairs with sum ${s}: $${m}$.`,
            ),
            S(
              `$P = \\frac{${m}}{36}${frac(m, 36) !== `\\frac{${m}}{36}` ? ` = ${frac(m, 36)}` : ''}$`,
            ),
          ],
          [
            T(
              '(1-kubik; 2-kubik) juftliklari teng imkoniyatli.',
              'Пары (1-й кубик; 2-й кубик) равновозможны.',
              'Ordered pairs (die 1; die 2) are equally likely.',
            ),
            T(
              `Birinchi kubikda $a$ tushsa, ikkinchisida $${s} - a$ kerak.`,
              `Если на первом $a$, на втором нужно $${s} - a$.`,
              `If die 1 shows $a$, die 2 must show $${s} - a$.`,
            ),
            T(
              '$(1;6)$ va $(6;1)$ — har xil natijalar.',
              '$(1;6)$ и $(6;1)$ — разные исходы.',
              '$(1;6)$ and $(6;1)$ are different outcomes.',
            ),
          ],
          `Rational(6 - Abs(${s} - 7), 36)`,
          fracPlain(m, 36),
        );
      }
      const s = r.int(4, 11);
      const ts = Array.from({ length: 12 - s }, (_, i) => s + 1 + i);
      const m = ts.reduce((acc, t) => acc + ways(t), 0);
      return num(
        T(
          `Ikkita o'yin kubigi tashlandi. Tushgan ochkolar yig'indisi ${s} dan katta bo'lish ehtimolini toping.`,
          `Бросают два игральных кубика. Найдите вероятность того, что сумма выпавших очков больше ${s}.`,
          `Two dice are rolled. Find the probability that the sum of the points is greater than ${s}.`,
        ),
        m / 36,
        [
          T(
            `Yig'indilar ${ts.join(', ')} uchun juftliklar: $${ts.map(ways).join(' + ')} = ${m}$.`,
            `Пар с суммами ${ts.join(', ')}: $${ts.map(ways).join(' + ')} = ${m}$.`,
            `Pairs with sums ${ts.join(', ')}: $${ts.map(ways).join(' + ')} = ${m}$.`,
          ),
          S(
            `$P = \\frac{${m}}{36}${frac(m, 36) !== `\\frac{${m}}{36}` ? ` = ${frac(m, 36)}` : ''}$`,
          ),
        ],
        [
          T('Barcha natijalar soni $36$.', 'Всех исходов $36$.', 'There are $36$ outcomes.'),
          T(
            `Har bir yig'indi uchun juftliklarni sanang: yig'indi $t$ uchun $6 - |t - 7|$ ta.`,
            `Для каждой суммы $t$ пар $6 - |t - 7|$.`,
            `For each sum $t$ there are $6 - |t - 7|$ pairs.`,
          ),
          T(
            `${s + 1} dan 12 gacha yig'indilarni qo'shing.`,
            `Сложите количества для сумм от ${s + 1} до 12.`,
            `Add up the counts for sums ${s + 1} to 12.`,
          ),
        ],
        `(${ts.map((t) => `(6 - Abs(${t} - 7))`).join(' + ')})/36`,
        fracPlain(m, 36),
      );
    },
  },
};

export const ext5_6Skills: SkillDef[] = [
  triangleTypes,
  surfaceBox,
  equations5,
  motion,
  charts,
  mean,
  symmetry,
  perpParallel,
  expressions,
  equationProblems,
  probability,
];
