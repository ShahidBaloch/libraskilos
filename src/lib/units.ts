// Conversion pairs: page data used at build time only (never imported by islands).

import { UNITS, unitName, convert, type UnitId, type Category, type Unit } from './units-core';
export { UNITS, unitName, convert };
export type { UnitId, Category, Unit };

export interface Pair {
  slug: string;          // "libras-a-kilos"
  from: UnitId;
  to: UnitId;
  decimals: number;      // display precision for the headline result
  values: number[];      // values that get their own static page
  popular: number[];     // values shown as quick chips / featured links
  title: string;         // <title> of the hub page
  h1: string;
  description: string;   // meta description
  intro: string;         // first paragraph (HTML allowed)
  formula: string;       // human formula
  trick: string;         // mental-math shortcut
  uses: string[];        // real-life contexts
  reverse?: string;      // slug of the reverse pair, if it exists
  label: string;         // short nav label
  aliases?: string;      // optional paragraph explaining other ways people search this
}

const range = (a: number, b: number, step = 1) => {
  const out: number[] = [];
  for (let i = a; i <= b; i += step) out.push(i);
  return out;
};
const uniq = (a: number[]) => [...new Set(a)].sort((x, y) => x - y);

export const PAIRS: Pair[] = [
  {
    slug: 'libras-a-kilos', from: 'lb', to: 'kg', decimals: 2, label: 'Libras a kilos',
    values: range(1, 500),
    popular: [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 90, 100, 120, 130, 140, 150, 160, 170, 180, 200, 300],
    title: 'Libras a kilos: convertidor de lb a kg rápido y exacto',
    h1: 'Libras a kilos',
    description: 'Libras a kilos al instante: 1 libra = 0.4536 kg. Convertidor de lb a kg gratis, con fórmula, tabla de 1 a 500 libras y ejemplos de gym, peso y equipaje.',
    intro: 'Escribe cualquier cantidad en <strong>libras (lb)</strong> y obtén su equivalencia en <strong>kilos (kg)</strong> al instante. Una libra equivale exactamente a <strong>0.45359237 kilogramos</strong>, así que para convertir libras a kilos solo multiplicas por 0.4536 (o divides entre 2.2046).',
    formula: 'kilos = libras × 0.45359237',
    trick: 'Divide las libras entre 2 y réstale el 10 % al resultado. Ejemplo: 150 lb → 75 → 75 − 7.5 = 67.5 kg (el valor exacto es 68.04 kg).',
    uses: ['peso corporal en básculas de EE. UU.', 'mancuernas y discos del gimnasio', 'límite de equipaje de las aerolíneas', 'peso de bebés al nacer', 'recetas y compras en libras'],
    reverse: 'kilos-a-libras',
  },
  {
    slug: 'kilos-a-libras', from: 'kg', to: 'lb', decimals: 2, label: 'Kilos a libras',
    values: range(1, 300),
    popular: [1, 2, 5, 10, 15, 20, 25, 30, 40, 50, 55, 60, 65, 70, 72, 75, 80, 85, 90, 100, 120, 150],
    title: 'Kilos a libras: convertidor de kg a lb al instante',
    h1: 'Kilos a libras',
    description: 'Kilos a libras al instante: 1 kg = 2.2046 lb. Convertidor de kg a lb con fórmula, tabla de 1 a 300 kilos y ejemplos de peso corporal y equipaje.',
    intro: 'Pasa de <strong>kilos (kg)</strong> a <strong>libras (lb)</strong> sin hacer cuentas. Un kilogramo equivale a <strong>2.20462 libras</strong>: multiplica los kilos por 2.2046 y tendrás el resultado en libras.',
    formula: 'libras = kilos × 2.20462262',
    trick: 'Multiplica los kilos por 2 y súmale el 10 % del resultado. Ejemplo: 70 kg → 140 → 140 + 14 = 154 lb (exacto: 154.32 lb).',
    uses: ['peso corporal para formularios de EE. UU.', 'equipaje y paquetería', 'pesas y discos del gimnasio', 'peso de mascotas'],
    reverse: 'libras-a-kilos',
    aliases: 'Lo verás escrito de muchas formas: kg a libras, kilogramos a libras, kilo a libra o kilos en libras. Todas significan lo mismo, porque kg es la abreviatura de kilogramo (kilo) y lb la de libra. En Guatemala esta conversión se busca incluso más que la contraria, sobre todo para el peso corporal: 60, 70 o 72 kilos en libras son de las más consultadas.',
  },
  {
    slug: 'libras-a-gramos', from: 'lb', to: 'g', decimals: 1, label: 'Libras a gramos',
    values: uniq([...range(1, 30), 35, 40, 50, 75, 100]),
    popular: [1, 2, 3, 5, 10],
    title: 'Libras a gramos: convertidor de lb a g',
    h1: 'Libras a gramos',
    description: 'Libras a gramos: 1 libra = 453.59 gramos. Convertidor gratis con fórmula, tabla de 1 a 100 libras y ejemplos para recetas, carne y compras.',
    intro: 'Una <strong>libra</strong> equivale a <strong>453.59237 gramos</strong>. Es la conversión que más se usa en la cocina cuando una receta de EE. UU. pide carne, harina o azúcar en libras.',
    formula: 'gramos = libras × 453.59237',
    trick: 'Multiplica por 450 y suma un poco: 2 lb ≈ 900 g (exacto: 907.18 g).',
    uses: ['recetas de cocina', 'carne y queso por libra', 'café y granos'],
    reverse: 'gramos-a-libras',
  },
  {
    slug: 'gramos-a-libras', from: 'g', to: 'lb', decimals: 3, label: 'Gramos a libras',
    values: uniq([25, 50, 75, 100, 125, 150, 175, 200, 225, 250, 275, 300, 350, 375, 400, 425, 450, 500, 550, 600, 700, 750, 800, 900, 1000, 1200, 1500, 2000, 2500, 3000, 5000]),
    popular: [100, 250, 500, 1000],
    title: 'Gramos a libras: convertidor de g a lb',
    h1: 'Gramos a libras',
    description: 'Gramos a libras: 100 g = 0.22 lb y 500 g = 1.1 lb. Convertidor gratis con fórmula, tabla de equivalencias y ejemplos de cocina y envíos.',
    intro: 'Para pasar <strong>gramos a libras</strong> divide los gramos entre <strong>453.59237</strong>. Así, medio kilo (500 g) equivale a 1.10 libras.',
    formula: 'libras = gramos ÷ 453.59237',
    trick: 'Cada 450 g son casi 1 libra; 900 g ≈ 2 lb.',
    uses: ['recetas', 'envíos de paquetes pequeños', 'nutrición'],
    reverse: 'libras-a-gramos',
  },
  {
    slug: 'libras-a-onzas', from: 'lb', to: 'oz', decimals: 2, label: 'Libras a onzas',
    values: uniq([...range(1, 30), 35, 40, 50, 60, 75, 100]),
    popular: [1, 2, 5, 10],
    title: 'Libras a onzas: convertidor de lb a oz',
    h1: 'Libras a onzas',
    description: 'Libras a onzas: 1 libra = 16 onzas. Convertidor de lb a oz con fórmula, tabla de 1 a 100 libras y ejemplos para bebés, recetas y paquetes.',
    intro: 'Una <strong>libra</strong> tiene exactamente <strong>16 onzas</strong>. Para convertir libras a onzas solo multiplicas por 16.',
    formula: 'onzas = libras × 16',
    trick: 'Multiplica por 10, luego suma 6 veces el número: 3 lb → 30 + 18 = 48 oz.',
    uses: ['peso de bebés (lb y oz)', 'recetas', 'paquetería'],
    reverse: 'onzas-a-libras',
  },
  {
    slug: 'onzas-a-libras', from: 'oz', to: 'lb', decimals: 3, label: 'Onzas a libras',
    values: uniq([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20, 22, 24, 28, 30, 32, 36, 40, 48, 50, 60, 64, 80, 96, 100, 128]),
    popular: [4, 8, 12, 16, 32],
    title: 'Onzas a libras: convertidor de oz a lb',
    h1: 'Onzas a libras',
    description: 'Onzas a libras: 16 oz = 1 lb y 8 oz = media libra. Convertidor de oz a lb con fórmula, tabla de equivalencias y fracciones de libra explicadas.',
    intro: 'Para convertir <strong>onzas a libras</strong> divide entre <strong>16</strong>. Por eso 8 onzas son media libra y 32 onzas son 2 libras.',
    formula: 'libras = onzas ÷ 16',
    trick: '8 oz = ½ lb, 4 oz = ¼ lb, 12 oz = ¾ lb.',
    uses: ['carne para hamburguesas', 'productos empacados', 'peso de bebés'],
    reverse: 'libras-a-onzas',
  },
  {
    slug: 'onzas-a-gramos', from: 'oz', to: 'g', decimals: 2, label: 'Onzas a gramos',
    values: uniq([...range(1, 20), 24, 25, 28, 30, 32, 35, 36, 40, 48, 50, 60, 64, 80, 100]),
    popular: [1, 2, 4, 8, 16],
    title: 'Onzas a gramos: convertidor de oz a g',
    h1: 'Onzas a gramos',
    description: 'Onzas a gramos: 1 onza = 28.35 gramos. Convertidor de oz a g con fórmula, tabla de 1 a 100 onzas y ejemplos para repostería y porciones.',
    intro: 'Una <strong>onza</strong> (avoirdupois) equivale a <strong>28.3495 gramos</strong>. Multiplica las onzas por 28.35 para obtener gramos.',
    formula: 'gramos = onzas × 28.349523',
    trick: 'Multiplica por 30 y resta un poco: 4 oz ≈ 120 − 7 = 113 g.',
    uses: ['recetas de repostería', 'joyería y oro (ojo: la onza troy es distinta)', 'porciones de comida'],
    reverse: 'gramos-a-onzas',
  },
  {
    slug: 'gramos-a-onzas', from: 'g', to: 'oz', decimals: 2, label: 'Gramos a onzas',
    values: uniq([1, 2, 3, 4, 5, 8, 10, 12, 15, 20, 25, 28, 30, 40, 50, 60, 75, 80, 90, 100, 113, 125, 150, 200, 225, 250, 300, 340, 350, 400, 450, 500, 1000]),
    popular: [10, 50, 100, 250, 500],
    title: 'Gramos a onzas: convertidor de g a oz',
    h1: 'Gramos a onzas',
    description: 'Gramos a onzas: 100 g = 3.53 oz. Convertidor de g a oz con fórmula, tabla de equivalencias y ejemplos para recetas, café y envíos pequeños.',
    intro: 'Para pasar <strong>gramos a onzas</strong> divide los gramos entre <strong>28.3495</strong>. 100 gramos son 3.53 onzas.',
    formula: 'onzas = gramos ÷ 28.349523',
    trick: 'Divide entre 30 y súmale un poco: 300 g ≈ 10 + 0.6 = 10.6 oz.',
    uses: ['recetas', 'café', 'envíos'],
    reverse: 'onzas-a-gramos',
  },
  {
    slug: 'onzas-a-ml', from: 'floz', to: 'ml', decimals: 1, label: 'Onzas a ml',
    values: uniq([...range(1, 20), 24, 25, 30, 32, 33, 40, 50, 64, 100, 128]),
    popular: [1, 2, 4, 8, 12, 16],
    title: 'Onzas a ml: convertidor de onzas líquidas a mililitros',
    h1: 'Onzas a ml',
    description: 'Onzas a ml: 1 onza líquida = 29.57 ml. Convertidor para biberones, latas y recetas, con fórmula y tabla de 1 a 128 onzas líquidas.',
    intro: 'Una <strong>onza líquida</strong> de EE. UU. equivale a <strong>29.5735 mililitros</strong>. Es la medida de biberones, latas y botellas de bebidas.',
    formula: 'ml = onzas × 29.5735',
    trick: 'Multiplica por 30: 8 oz ≈ 240 ml (exacto: 236.6 ml).',
    uses: ['biberones y fórmula para bebés', 'latas de 12 oz', 'medicamentos líquidos', 'perfumes'],
    reverse: 'ml-a-onzas',
  },
  {
    slug: 'ml-a-onzas', from: 'ml', to: 'floz', decimals: 2, label: 'ml a onzas',
    values: uniq([5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 90, 100, 120, 150, 180, 200, 225, 240, 250, 300, 330, 350, 355, 375, 400, 450, 473, 500, 600, 700, 750, 1000]),
    popular: [30, 100, 250, 500, 1000],
    title: 'ml a onzas: convertidor de mililitros a onzas líquidas',
    h1: 'ml a onzas',
    description: 'ml a onzas: 100 ml = 3.38 oz líquidas. Convertidor de mililitros a onzas con tabla, para líquidos en avión, biberones y botellas.',
    intro: 'Para pasar <strong>mililitros a onzas líquidas</strong> divide entre <strong>29.5735</strong>. El límite de líquidos en avión (100 ml) equivale a 3.4 oz.',
    formula: 'onzas = ml ÷ 29.5735',
    trick: 'Divide entre 30: 500 ml ≈ 16.7 oz (exacto: 16.9 oz).',
    uses: ['líquidos en equipaje de mano', 'biberones', 'botellas de agua'],
    reverse: 'onzas-a-ml',
  },
  {
    slug: 'pulgadas-a-cm', from: 'in', to: 'cm', decimals: 2, label: 'Pulgadas a cm',
    values: uniq([...range(1, 80), 85, 86, 90, 98, 100]),
    popular: [1, 5, 10, 12, 24, 28, 30, 32, 40, 43, 50, 55, 65, 75],
    title: 'Pulgadas a cm: convertidor de pulgadas a centímetros',
    h1: 'Pulgadas a cm',
    description: 'Pulgadas a cm: 1 pulgada = 2.54 cm. Convertidor con tabla de 1 a 100 pulgadas y ejemplos de pantallas de TV, tallas de pantalón y rines.',
    intro: 'Una <strong>pulgada</strong> equivale exactamente a <strong>2.54 centímetros</strong>. Multiplica las pulgadas por 2.54 y tendrás los centímetros.',
    formula: 'cm = pulgadas × 2.54',
    trick: 'Multiplica por 2.5 y suma un poco: 10 in → 25 + 0.4 = 25.4 cm.',
    uses: ['pantallas de TV y celulares (medida diagonal)', 'tallas de pantalón (cintura)', 'rines de llantas', 'tubería y herramientas'],
    reverse: 'cm-a-pulgadas',
  },
  {
    slug: 'cm-a-pulgadas', from: 'cm', to: 'in', decimals: 2, label: 'cm a pulgadas',
    values: uniq([...range(1, 30), 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 90, 100, 120, 150, 160, 170, 180, 200]),
    popular: [1, 5, 10, 15, 20, 30, 50, 100],
    title: 'cm a pulgadas: convertidor de centímetros a pulgadas',
    h1: 'cm a pulgadas',
    description: 'cm a pulgadas: 1 cm = 0.3937 pulgadas. Convertidor de centímetros a pulgadas con fórmula, tabla de 1 a 200 cm y estatura en pies y pulgadas.',
    intro: 'Para convertir <strong>centímetros a pulgadas</strong> divide entre <strong>2.54</strong>. Así, 10 cm son 3.94 pulgadas.',
    formula: 'pulgadas = cm ÷ 2.54',
    trick: 'Multiplica por 4 y divide entre 10: 30 cm ≈ 12 in (exacto: 11.81 in).',
    uses: ['medidas de muebles', 'ropa y calzado', 'manualidades'],
    reverse: 'pulgadas-a-cm',
  },
  {
    slug: 'mm-a-pulgadas', from: 'mm', to: 'in', decimals: 3, label: 'mm a pulgadas',
    values: uniq([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 22, 24, 25, 28, 30, 32, 35, 40, 45, 50, 60, 70, 75, 100]),
    popular: [1, 5, 10, 20, 25],
    title: 'mm a pulgadas: convertidor de milímetros a pulgadas',
    h1: 'mm a pulgadas',
    description: 'mm a pulgadas: 25.4 mm = 1 pulgada. Convertidor de milímetros a pulgadas con tabla y fracciones comunes para brocas, llaves y tornillos.',
    intro: 'Una pulgada son <strong>25.4 milímetros</strong>. Para pasar <strong>mm a pulgadas</strong> divide entre 25.4.',
    formula: 'pulgadas = mm ÷ 25.4',
    trick: '25 mm ≈ 1 in; 13 mm ≈ ½ in; 6 mm ≈ ¼ in.',
    uses: ['brocas y llaves', 'tornillería', 'joyería'],
    reverse: undefined,
  },
  {
    slug: 'pies-a-metros', from: 'ft', to: 'm', decimals: 2, label: 'Pies a metros',
    values: uniq([...range(1, 50), 60, 70, 75, 80, 90, 100, 150, 200, 500, 1000]),
    popular: [1, 5, 6, 10, 20, 30, 100],
    title: 'Pies a metros: convertidor de ft a m',
    h1: 'Pies a metros',
    description: 'Pies a metros: 1 pie = 0.3048 m. Convertidor de ft a m con tabla de 1 a 1000 pies y ejemplos de estatura, construcción y altitud de vuelo.',
    intro: 'Un <strong>pie</strong> mide exactamente <strong>0.3048 metros</strong>. Multiplica los pies por 0.3048 para obtener metros.',
    formula: 'metros = pies × 0.3048',
    trick: 'Divide entre 3 y resta un poco: 30 ft → 10 − 0.85 ≈ 9.1 m.',
    uses: ['estatura (5 pies 8 pulgadas)', 'tamaño de departamentos', 'altitud de vuelos', 'contenedores de 20 y 40 pies'],
    reverse: 'metros-a-pies',
  },
  {
    slug: 'metros-a-pies', from: 'm', to: 'ft', decimals: 2, label: 'Metros a pies',
    values: uniq([...range(1, 30), 40, 50, 100, 200, 500, 1000]),
    popular: [1, 2, 3, 5, 10, 100],
    title: 'Metros a pies: convertidor de m a ft',
    h1: 'Metros a pies',
    description: 'Metros a pies: 1 metro = 3.2808 pies. Convertidor de m a ft con fórmula, tabla de equivalencias y ejemplos de estatura y construcción.',
    intro: 'Un <strong>metro</strong> equivale a <strong>3.28084 pies</strong>. Para pasar metros a pies, multiplica por 3.2808.',
    formula: 'pies = metros × 3.28084',
    trick: 'Multiplica por 3 y suma el 10 %: 10 m → 30 + 3 = 33 ft (exacto: 32.8 ft).',
    uses: ['estatura', 'construcción', 'buceo y altitud'],
    reverse: 'pies-a-metros',
  },
  {
    slug: 'pies-a-cm', from: 'ft', to: 'cm', decimals: 2, label: 'Pies a cm',
    values: uniq([...range(1, 30), 40, 50, 100]),
    popular: [1, 2, 5, 6],
    title: 'Pies a cm: convertidor de pies a centímetros',
    h1: 'Pies a cm',
    description: 'Pies a cm: 1 pie = 30.48 cm. Convertidor de pies a centímetros con tabla de 1 a 100 pies, ideal para estatura, muebles y medidas de casa.',
    intro: 'Un <strong>pie</strong> equivale a <strong>30.48 centímetros</strong>. Multiplica los pies por 30.48.',
    formula: 'cm = pies × 30.48',
    trick: 'Multiplica por 30 y suma medio centímetro por pie: 5 ft ≈ 150 + 2.4 = 152.4 cm.',
    uses: ['estatura', 'muebles', 'telas'],
    reverse: undefined,
  },
  {
    slug: 'pulgadas-a-metros', from: 'in', to: 'm', decimals: 3, label: 'Pulgadas a metros',
    values: uniq([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 20, 24, 25, 30, 32, 36, 39, 40, 42, 45, 48, 50, 55, 60, 65, 72, 80, 90, 96, 100]),
    popular: [12, 36, 39, 100],
    title: 'Pulgadas a metros: convertidor de in a m',
    h1: 'Pulgadas a metros',
    description: 'Pulgadas a metros: 1 pulgada = 0.0254 m y 39.37 pulgadas = 1 metro. Convertidor con fórmula y tabla para telas, tubos y pantallas.',
    intro: 'Una <strong>pulgada</strong> son <strong>0.0254 metros</strong> (2.54 cm). Un metro tiene unas 39.37 pulgadas.',
    formula: 'metros = pulgadas × 0.0254',
    trick: 'Unas 40 pulgadas ≈ 1 metro.',
    uses: ['telas', 'tuberías', 'pantallas grandes'],
    reverse: 'metros-a-pulgadas',
  },
  {
    slug: 'metros-a-pulgadas', from: 'm', to: 'in', decimals: 2, label: 'Metros a pulgadas',
    values: uniq([...range(1, 20), 25, 30, 35, 40, 45, 50, 60, 70, 75, 80, 90, 100]),
    popular: [1, 2, 5],
    title: 'Metros a pulgadas: convertidor de m a in',
    h1: 'Metros a pulgadas',
    description: 'Metros a pulgadas: 1 metro = 39.37 pulgadas. Convertidor de m a in con fórmula, tabla de 1 a 100 metros y ejemplos de telas y carpintería.',
    intro: 'Un <strong>metro</strong> equivale a <strong>39.3701 pulgadas</strong>. Multiplica los metros por 39.37.',
    formula: 'pulgadas = metros × 39.3701',
    trick: '1 m ≈ 40 in, quita un poco y listo.',
    uses: ['telas', 'carpintería'],
    reverse: 'pulgadas-a-metros',
  },
  {
    slug: 'yardas-a-metros', from: 'yd', to: 'm', decimals: 2, label: 'Yardas a metros',
    values: uniq([...range(1, 20), 25, 30, 40, 50, 60, 70, 80, 90, 100, 200, 300, 400, 500]),
    popular: [1, 5, 10, 50, 100],
    title: 'Yardas a metros: convertidor de yd a m',
    h1: 'Yardas a metros',
    description: 'Yardas a metros: 1 yarda = 0.9144 m. Convertidor de yd a m con tabla para fútbol americano, golf y telas. Fórmula y truco mental incluidos.',
    intro: 'Una <strong>yarda</strong> mide <strong>0.9144 metros</strong> (3 pies). Multiplica las yardas por 0.9144.',
    formula: 'metros = yardas × 0.9144',
    trick: 'Resta el 10 %: 100 yd ≈ 90 m (exacto: 91.44 m).',
    uses: ['fútbol americano (campo de 100 yardas)', 'golf', 'telas'],
    reverse: undefined,
  },
  {
    slug: 'millas-a-km', from: 'mi', to: 'km', decimals: 2, label: 'Millas a km',
    values: uniq([...range(1, 30), 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 90, 100, 120, 150, 200, 250, 300, 500, 1000]),
    popular: [1, 3, 5, 10, 26, 55, 60, 65, 70, 100],
    title: 'Millas a km: convertidor de millas a kilómetros',
    h1: 'Millas a km',
    description: 'Millas a km: 1 milla = 1.609 km. Convertidor de millas a kilómetros con tabla, velocidad en mph a km/h y distancias de maratón y viajes.',
    intro: 'Una <strong>milla</strong> equivale a <strong>1.609344 kilómetros</strong>. Multiplica las millas por 1.609 y tendrás los kilómetros (también sirve para mph a km/h).',
    formula: 'km = millas × 1.609344',
    trick: 'Multiplica por 1.6: 50 mi ≈ 80 km (exacto: 80.47 km).',
    uses: ['límites de velocidad en EE. UU. (mph)', 'carreras y maratones', 'kilometraje de autos importados'],
    reverse: 'km-a-millas',
  },
  {
    slug: 'km-a-millas', from: 'km', to: 'mi', decimals: 2, label: 'km a millas',
    values: uniq([...range(1, 21), 25, 30, 40, 42, 50, 60, 80, 90, 100, 110, 120, 150, 200, 300, 500, 1000]),
    popular: [1, 5, 10, 21, 42, 100],
    title: 'km a millas: convertidor de kilómetros a millas',
    h1: 'km a millas',
    description: 'km a millas: 1 km = 0.6214 millas. Convertidor de kilómetros a millas con tabla para carreras de 5K, 10K y maratón, viajes y velocidad.',
    intro: 'Un <strong>kilómetro</strong> equivale a <strong>0.621371 millas</strong>. Multiplica los km por 0.6214 (o divide entre 1.609).',
    formula: 'millas = km × 0.621371',
    trick: 'Multiplica por 6 y divide entre 10: 10 km ≈ 6 mi (exacto: 6.21 mi).',
    uses: ['carreras de 5K, 10K y maratón', 'viajes por carretera', 'velocidad (km/h a mph)'],
    reverse: 'millas-a-km',
  },
  {
    slug: 'galones-a-litros', from: 'gal', to: 'l', decimals: 2, label: 'Galones a litros',
    values: uniq([...range(1, 30), 35, 40, 50, 55, 60, 75, 100, 200, 500, 1000]),
    popular: [1, 2, 5, 10, 15, 20, 55],
    title: 'Galones a litros: convertidor de gal a L',
    h1: 'Galones a litros',
    description: 'Galones a litros: 1 galón (EE. UU.) = 3.785 litros. Convertidor con tabla para gasolina, garrafones de agua y pintura. Galón imperial explicado.',
    intro: 'Un <strong>galón estadounidense</strong> equivale a <strong>3.78541 litros</strong>. Multiplica los galones por 3.785. (El galón imperial británico es distinto: 4.546 L.)',
    formula: 'litros = galones × 3.785411784',
    trick: 'Multiplica por 4 y resta un 5 %: 10 gal → 40 − 2 = 38 L (exacto: 37.85 L).',
    uses: ['gasolina en EE. UU.', 'garrafones de agua', 'pintura', 'tanques y peceras'],
    reverse: 'litros-a-galones',
  },
  {
    slug: 'litros-a-galones', from: 'l', to: 'gal', decimals: 2, label: 'Litros a galones',
    values: uniq([...range(1, 20), 25, 30, 40, 50, 60, 70, 80, 100, 200, 500, 1000]),
    popular: [1, 4, 5, 10, 19, 20, 100],
    title: 'Litros a galones: convertidor de L a gal',
    h1: 'Litros a galones',
    description: 'Litros a galones: 1 litro = 0.264 galones (EE. UU.). Convertidor de L a gal con tabla para tanques de gasolina, garrafones y aceite.',
    intro: 'Para pasar <strong>litros a galones</strong> divide entre <strong>3.785</strong>. Un garrafón de 19 litros son unos 5 galones.',
    formula: 'galones = litros ÷ 3.785411784',
    trick: 'Divide entre 4 y súmale un poco: 20 L → 5 + 0.3 ≈ 5.3 gal.',
    uses: ['tanque de gasolina', 'garrafones de agua', 'aceite y químicos'],
    reverse: 'galones-a-litros',
  },
  {
    slug: 'fahrenheit-a-celsius', from: 'f', to: 'c', decimals: 1, label: 'Fahrenheit a Celsius',
    values: uniq([0, 10, 20, 30, 32, 40, 45, 50, 55, 60, 65, 68, 70, 72, 75, 77, 80, 85, 90, 95, 97, 98, 99, 100, 101, 102, 103, 104, 105, 110, 120, 150, 180, 200, 212, 250, 300, 325, 350, 375, 400, 425, 450, 500]),
    popular: [32, 50, 70, 98, 100, 212, 350],
    title: 'Fahrenheit a Celsius: convertidor de °F a °C',
    h1: 'Fahrenheit a Celsius',
    description: 'Fahrenheit a Celsius: °C = (°F − 32) × 5/9. Convertidor de °F a °C con tabla para fiebre, clima y temperatura del horno en recetas.',
    intro: 'Para convertir <strong>Fahrenheit a Celsius</strong> resta 32 y multiplica por 5/9. El agua se congela a 32 °F (0 °C) y hierve a 212 °F (100 °C).',
    formula: '°C = (°F − 32) × 5 ÷ 9',
    trick: 'Resta 30 y divide entre 2: 80 °F → 50 ÷ 2 = 25 °C (exacto: 26.7 °C).',
    uses: ['temperatura corporal y fiebre', 'clima en EE. UU.', 'temperatura del horno en recetas'],
    reverse: 'celsius-a-fahrenheit',
  },
  {
    slug: 'celsius-a-fahrenheit', from: 'c', to: 'f', decimals: 1, label: 'Celsius a Fahrenheit',
    values: uniq([0, 5, 10, 15, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 30, 32, 35, 36, 37, 38, 39, 40, 45, 50, 60, 70, 80, 90, 100, 150, 160, 170, 180, 190, 200, 220, 250]),
    popular: [0, 20, 25, 30, 37, 100, 180],
    title: 'Celsius a Fahrenheit: convertidor de °C a °F',
    h1: 'Celsius a Fahrenheit',
    description: 'Celsius a Fahrenheit: °F = °C × 9/5 + 32. Convertidor de °C a °F con tabla para clima, temperatura corporal y hornos en Fahrenheit.',
    intro: 'Para pasar <strong>Celsius a Fahrenheit</strong> multiplica por 9/5 (1.8) y suma 32. La temperatura normal del cuerpo, 37 °C, equivale a 98.6 °F.',
    formula: '°F = °C × 9 ÷ 5 + 32',
    trick: 'Duplica y suma 30: 25 °C → 50 + 30 = 80 °F (exacto: 77 °F).',
    uses: ['clima', 'fiebre', 'horno'],
    reverse: 'fahrenheit-a-celsius',
  },
  {
    slug: 'kilogramos-a-gramos', from: 'kg', to: 'g', decimals: 0, label: 'Kilogramos a gramos',
    values: uniq([...range(1, 25), 30, 40, 50, 75, 100]),
    popular: [1, 2, 5, 10, 20],
    title: 'Kilogramos a gramos: convertidor de kg a g',
    h1: 'Kilogramos a gramos',
    description: 'Kilogramos a gramos: 1 kg = 1,000 g. Convertidor de kg a g con tabla, fracciones de kilo (medio, cuarto) y ejemplos de cocina y compras.',
    intro: 'Un <strong>kilogramo</strong> tiene exactamente <strong>1,000 gramos</strong>. Para pasar kilos a gramos solo multiplicas por 1,000, o lo que es igual, recorres el punto decimal tres lugares a la derecha.',
    formula: 'gramos = kilogramos × 1,000',
    trick: 'Recorre el punto tres lugares: 2.5 kg → 2,500 g; 0.75 kg → 750 g.',
    uses: ['recetas y repostería', 'compras en el súper (medio kilo, cuarto de kilo)', 'envíos y paquetería', 'nutrición y porciones'],
    reverse: 'gramos-a-kilos',
  },
  {
    slug: 'gramos-a-kilos', from: 'g', to: 'kg', decimals: 3, label: 'Gramos a kilos',
    values: uniq([1, 5, 10, 25, 50, 100, 125, 150, 200, 250, 300, 400, 450, 500, 600, 700, 750, 800, 900, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 7500, 10000, 20000]),
    popular: [100, 250, 500, 750, 1000],
    title: 'Gramos a kilos: convertidor de g a kg',
    h1: 'Gramos a kilos',
    description: 'Gramos a kilos: 1,000 g = 1 kg y 500 g = medio kilo. Convertidor de g a kg con tabla y ejemplos de etiquetas, recetas y paquetes.',
    intro: 'Para pasar <strong>gramos a kilos</strong> divide entre <strong>1,000</strong>. Así, 250 gramos son un cuarto de kilo (0.25 kg) y 500 gramos son medio kilo.',
    formula: 'kilos = gramos ÷ 1,000',
    trick: 'Recorre el punto tres lugares a la izquierda: 750 g → 0.75 kg.',
    uses: ['etiquetas de productos', 'recetas', 'peso de paquetes', 'porciones de comida'],
    reverse: 'kilogramos-a-gramos',
  },
  {
    slug: 'nm-a-libras-pie', from: 'nm', to: 'lbft', decimals: 2, label: 'Nm a libras-pie',
    values: uniq([1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 110, 120, 130, 140, 150, 160, 180, 200, 250, 300, 400, 500]),
    popular: [10, 25, 50, 100, 120],
    title: 'Nm a libras-pie: convertidor de torque N·m a lb·ft',
    h1: 'Nm a libras-pie',
    description: 'Nm a libras-pie: 1 N·m = 0.7376 lb·ft. Convertidor de torque con tabla para birlos de llantas, motores y llaves dinamométricas.',
    intro: 'Un <strong>newton metro (N·m)</strong> equivale a <strong>0.737562 libras-pie (lb·ft)</strong>. Sirve para ajustar el torque de tuercas de llantas, culatas y llaves dinamométricas.',
    formula: 'lb·ft = N·m × 0.737562',
    trick: 'Multiplica por 3 y divide entre 4: 100 N·m ≈ 75 lb·ft (exacto: 73.76).',
    uses: ['torque de birlos de llantas', 'especificaciones de motor', 'llave de torque'],
    reverse: undefined,
  },
];

export const PAIR_BY_SLUG: Record<string, Pair> = Object.fromEntries(PAIRS.map((p) => [p.slug, p]));

export const CATEGORY_LABEL: Record<Category, string> = {
  peso: 'Peso y masa',
  longitud: 'Longitud y distancia',
  volumen: 'Volumen',
  temperatura: 'Temperatura',
  torque: 'Torque',
};

/** Indexing rule for the two big number families (decision 2026-11-29).
 *  The report lists only the top ~100 of 11,538 (Semrush MX) keywords, and even that top slice
 *  contains exact body weights (138, 168, 172 lb; 72 kg) — people search their exact weight.
 *  So every body-weight value is indexed: 1–300 lb and 1–150 kg, plus round values (multiples of 5)
 *  above that. Only non-round values beyond normal body weights (e.g. 347 lb, 233 kg) are
 *  noindex, follow: still live, linked and useful, but kept out of the index and sitemap.
 *  Re-check in Search Console after ~3 months (Pages → "Crawled – currently not indexed"). */
const INDEX_UP_TO: Record<string, number> = { 'libras-a-kilos': 300, 'kilos-a-libras': 150 };
/** Pairs whose head term is too small (< ~5K/mo in the report, or absent) to spread demand across
 *  individual numbers. Their hub stays indexed (it answers "1 X = Y"); their number pages are
 *  noindex, follow — live, linked, out of the sitemap. Revisit with Search Console data. */
const LOW_DEMAND_PAIRS = new Set([
  'libras-a-onzas', 'onzas-a-libras', 'gramos-a-libras', 'libras-a-gramos',
  'nm-a-libras-pie', 'kilogramos-a-gramos', 'gramos-a-kilos', 'ml-a-onzas',
]);
export function isIndexable(pair: Pair, n: number) {
  if (LOW_DEMAND_PAIRS.has(pair.slug)) return false;
  const max = INDEX_UP_TO[pair.slug];
  if (max === undefined) return true;
  return n <= max || n % 5 === 0;
}

export function valueSlug(pair: Pair, n: number) {
  return `${String(n).replace('.', '-')}-${pair.slug}`;
}


/** Keyword form of the pair name for running text: "libras a kilos", but keeps "Fahrenheit a Celsius" / "Nm a libras-pie". */
export function kw(pair: Pair) {
  return /^(Fahrenheit|Celsius|Nm)/.test(pair.h1) ? pair.h1 : pair.h1.charAt(0).toLowerCase() + pair.h1.slice(1);
}
