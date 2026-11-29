// Per-value page content. Every value page gets real, number-specific copy
// (worked steps, mental-math check, life contexts, FAQ) so programmatic
// pages are genuinely useful and not thin duplicates of each other.

import { convert, unitName, UNITS, type Pair, PAIR_BY_SLUG, valueSlug, kw } from './units';
import { fmt, fmtExact, fmtSmart } from './format';

export interface Faq { q: string; a: string }

export interface ValuePage {
  n: number;
  result: number;
  resultText: string;   // "11.34"
  exactText: string;    // "11.339809"
  exactName: string;    // unit name agreeing with exactText
  isExact: boolean;     // exactText is the true value (not truncated)
  title: string;
  h1: string;
  description: string;
  lead: string;         // the snippet-style answer sentence (HTML)
  intro: string;        // conversational paragraph, rotates between variants
  quick: string;        // mental-math trick applied to this exact number
  steps: string[];
  extras: { label: string; value: string }[];
  contexts: string[];   // HTML paragraphs
  faqs: Faq[];
  nearby: number[];
  reverseHref?: string;
  reverseLabel?: string;
}

const KG_PER_LB = 0.45359237;

function nearbyValues(pair: Pair, n: number, count = 10): number[] {
  const vals = pair.values;
  const i = vals.indexOf(n);
  const half = Math.floor(count / 2);
  let start = Math.max(0, i - half);
  const end = Math.min(vals.length, start + count + 1);
  start = Math.max(0, end - count - 1);
  return vals.slice(start, end);
}

function kgAndGrams(kg: number) {
  const whole = Math.floor(kg);
  const g = Math.round((kg - whole) * 1000);
  if (g === 1000) return `${fmt(whole + 1)} kg`;
  if (whole === 0) return `${fmt(g)} gramos`;
  return `${fmt(whole)} kg y ${fmt(g)} gramos`;
}

function lbAndOz(lb: number) {
  const whole = Math.floor(lb);
  const oz = Math.round((lb - whole) * 16 * 10) / 10;
  if (oz >= 16) return `${fmt(whole + 1)} lb`;
  return `${fmt(whole)} lb y ${fmt(oz, 1)} oz`;
}

// ---------- context rules per pair ----------

function lbToKgContexts(n: number, kg: number): string[] {
  const out: string[] = [];
  const k = fmt(kg, 2);
  if (n <= 4) {
    out.push(`<strong>En la cocina:</strong> si una receta pide ${n} ${unitName('lb', n)} de carne, harina o azúcar, necesitas ${fmt(n * 453.59237, 0)} gramos.${kg >= 1 ? ` En el súper de México equivale a pedir ${kgAndGrams(kg)}.` : ' Es un poco menos de lo que pedirías como “medio kilo” en el súper.'}`);
  }
  if (n >= 4 && n <= 12) {
    out.push(`<strong>Peso de un bebé:</strong> un recién nacido suele pesar entre 5.5 y 10 libras (2.5 a 4.5 kg). Si tu bebé pesa ${n} libras, son ${k} kg. Para pesos con onzas (por ejemplo ${n} lb 8 oz) usa nuestra <a href="/libras-a-kilos-bebes/">calculadora de libras y onzas para bebés</a>.`);
  }
  const dumbbells = [2, 3, 5, 8, 10, 12, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 110, 120];
  if (dumbbells.includes(n)) {
    out.push(`<strong>En el gimnasio:</strong> una mancuerna de ${n} lb pesa ${k} kg, y un par (${n * 2} lb) suma ${fmt(kg * 2, 2)} kg. Consulta la <a href="/mancuernas-libras-a-kilos/">tabla de mancuernas y discos en kilos</a>.`);
  }
  if (n === 45) out.push('La <strong>barra olímpica estándar</strong> y el disco grande de gimnasio pesan 45 lb, es decir 20.41 kg; por eso en muchos gimnasios se redondea a 20 kg.');
  if (n === 35) out.push('La barra olímpica de mujer pesa 35 lb (15.88 kg), que suele redondearse a 15 kg.');
  if (n >= 15 && n <= 80) {
    const verdict = n <= 50
      ? `está dentro del límite de <strong>50 lb (23 kg)</strong> que permiten la mayoría de las aerolíneas para la maleta documentada en clase turista`
      : n <= 70
        ? `supera el límite estándar de 50 lb (23 kg), pero entra en el de <strong>70 lb (32 kg)</strong> de clase business o con cargo por sobrepeso`
        : `supera incluso el límite de 70 lb (32 kg); tendrías que dividir el equipaje en dos maletas`;
    out.push(`<strong>Equipaje:</strong> una maleta de ${n} libras (${k} kg) ${verdict}. Más detalles en <a href="/equipaje-libras-a-kilos/">libras a kilos para equipaje</a>.`);
  }
  if (n >= 80 && n <= 450) {
    const minus10 = n - 10;
    out.push(`<strong>Peso corporal:</strong> si la báscula marca ${n} libras, tu peso es <strong>${k} kilos</strong>. Bajar 10 libras te dejaría en ${minus10} lb, o sea ${fmt(minus10 * KG_PER_LB, 1)} kg. Ve la <a href="/peso-corporal-libras-a-kilos/">tabla de peso corporal en libras y kilos</a>.`);
  }
  if (n > 200 && n % 50 === 0) {
    out.push(`<strong>Carga y paquetería:</strong> ${n} libras son ${kgAndGrams(kg)}, unas ${fmt(kg / 1000, 3)} toneladas métricas.`);
  }
  if (out.length === 0) {
    out.push(`${n} libras equivalen a ${kgAndGrams(kg)}. Es útil para leer pesos de productos, básculas o etiquetas de envío de EE. UU.`);
  }
  return out;
}

function kgToLbContexts(n: number, lb: number): string[] {
  const out: string[] = [];
  const l = fmt(lb, 2);
  if (n <= 5) out.push(`<strong>Bebés y cocina:</strong> ${n} ${unitName('kg', n)} ${n === 1 ? 'equivale' : 'equivalen'} a ${lbAndOz(lb)}, la forma en que en EE. UU. se expresa el peso de un bebé o un paquete pequeño.`);
  const plates = [1, 2, 5, 10, 15, 20, 25];
  if (plates.includes(n)) out.push(`<strong>En el gimnasio:</strong> un disco de ${n} kg pesa ${l} lb.${n === 20 ? ' La barra olímpica de 20 kg equivale a 44.09 lb (casi la barra de 45 lb).' : ''}`);
  if (n === 23) out.push('<strong>Equipaje:</strong> 23 kg es el límite habitual de la maleta documentada; en libras son 50.71 lb, que las aerolíneas de EE. UU. redondean a 50 lb.');
  if (n === 32) out.push('<strong>Equipaje:</strong> 32 kg es el máximo por maleta en la mayoría de aerolíneas; equivale a 70.55 lb.');
  if (n >= 10 && n <= 30 && n !== 23) out.push(`<strong>Equipaje:</strong> una maleta de ${n} kg pesa ${l} lb. El límite común es 23 kg (50 lb).`);
  if (n >= 40 && n <= 200) out.push(`<strong>Peso corporal:</strong> si pesas ${n} kilos, en libras son <strong>${l} lb</strong>. Es el dato que te piden en formularios médicos, visas o apps de fitness de EE. UU. Consulta la <a href="/peso-corporal-kilos-a-libras/">tabla de peso corporal de kilos a libras</a>.`);
  if (out.length === 0) out.push(`${n} kilos equivalen a ${lbAndOz(lb)}.`);
  return out;
}

type Rule = (n: number, r: number) => string[];

const RULES: Record<string, Rule> = {
  'libras-a-kilos': lbToKgContexts,
  'kilos-a-libras': kgToLbContexts,
  'pulgadas-a-cm': (n, r) => {
    const out: string[] = [];
    const c = fmt(r, 2);
    if ([24, 32, 40, 42, 43, 48, 50, 55, 58, 60, 65, 70, 75, 77, 85, 86, 98, 100].includes(n)) {
      out.push(`<strong>Pantallas:</strong> una TV de ${n} pulgadas mide ${c} cm en diagonal (de esquina a esquina), no de ancho. El ancho real es de unos ${fmt(r * 0.8716, 0)} cm en formato 16:9.`);
    }
    if (n >= 26 && n <= 44) out.push(`<strong>Ropa:</strong> una talla de pantalón ${n} (cintura en pulgadas) equivale a ${c} cm de cintura.`);
    if (n >= 13 && n <= 22) out.push(`<strong>Llantas:</strong> un rin de ${n} pulgadas mide ${c} cm de diámetro.`);
    if (n <= 12) out.push(`<strong>Herramientas y medidas pequeñas:</strong> ${n} ${unitName('in', n)} son ${c} cm, o ${fmt(r * 10, 1)} milímetros.`);
    if (out.length === 0) out.push(`${n} pulgadas son ${c} centímetros, o ${fmt(r / 100, 3)} metros.`);
    return out;
  },
  'cm-a-pulgadas': (n, r) => {
    const out = [`${n} cm son ${fmt(r, 2)} pulgadas.`];
    if (n >= 150 && n <= 200) {
      const totalIn = r;
      const ft = Math.floor(totalIn / 12);
      out.push(`<strong>Estatura:</strong> medir ${n} cm equivale a ${ft} pies y ${fmt(totalIn - ft * 12, 1)} pulgadas.`);
    }
    return out;
  },
  'millas-a-km': (n, r) => {
    const out: string[] = [];
    if ([25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80].includes(n)) out.push(`<strong>Velocidad:</strong> un límite de ${n} mph en EE. UU. equivale a ${fmt(r, 0)} km/h.`);
    if (n === 26) out.push('Un <strong>maratón</strong> mide 26.2 millas, es decir 42.195 km.');
    if (n === 13) out.push('Un <strong>medio maratón</strong> mide 13.1 millas (21.1 km).');
    if (n === 3) out.push('Una carrera de <strong>5K</strong> equivale a 3.1 millas.');
    out.push(`${n} ${unitName('mi', n)} son ${fmt(r, 2)} km, o ${fmt(r * 1000, 0)} metros.`);
    return out;
  },
  'km-a-millas': (n, r) => {
    const out: string[] = [];
    if (n === 5) out.push('Una carrera de <strong>5K</strong> son 3.11 millas.');
    if (n === 10) out.push('Una carrera de <strong>10K</strong> son 6.21 millas.');
    if (n === 21) out.push('Un <strong>medio maratón</strong> (21.1 km) son 13.1 millas.');
    if (n === 42) out.push('Un <strong>maratón</strong> (42.195 km) son 26.2 millas.');
    if (n >= 30 && n <= 120 && n % 10 === 0) out.push(`<strong>Velocidad:</strong> ${n} km/h equivalen a ${fmt(r, 0)} mph.`);
    out.push(`${n} km son ${fmt(r, 2)} millas.`);
    return out;
  },
  'fahrenheit-a-celsius': (n, r) => {
    const out: string[] = [];
    if (n >= 97 && n <= 105) {
      const label = r < 37.5 ? 'temperatura corporal normal' : r < 38 ? 'febrícula' : r < 39.5 ? 'fiebre' : 'fiebre alta: consulta a un médico';
      out.push(`<strong>Temperatura corporal:</strong> ${n} °F son ${fmt(r, 1)} °C, lo que se considera <strong>${label}</strong>.`);
    }
    if (n === 32) out.push('32 °F es el punto de congelación del agua (0 °C).');
    if (n === 212) out.push('212 °F es el punto de ebullición del agua a nivel del mar (100 °C).');
    if (n >= 250 && n <= 500) out.push(`<strong>Horno:</strong> si una receta dice ${n} °F, programa tu horno a unos ${fmt(Math.round(r / 5) * 5, 0)} °C.`);
    if (n >= 0 && n <= 95 && n !== 32) out.push(`<strong>Clima:</strong> ${n} °F en el pronóstico de EE. UU. son ${fmt(r, 1)} °C${r < 10 ? ', hace frío' : r < 25 ? ', un clima templado' : ', hace calor'}.`);
    return out.length ? out : [`${n} °F equivalen a ${fmt(r, 1)} °C.`];
  },
  'celsius-a-fahrenheit': (n, r) => {
    const out: string[] = [];
    if (n >= 35 && n <= 40) out.push(`<strong>Temperatura corporal:</strong> ${n} °C son ${fmt(r, 1)} °F${n >= 38 ? ', ya se considera fiebre' : ''}.`);
    if (n >= 150 && n <= 250) out.push(`<strong>Horno:</strong> ${n} °C equivalen a ${fmt(r, 0)} °F; útil si tu horno está marcado en Fahrenheit.`);
    if (n <= 32) out.push(`<strong>Clima:</strong> ${n} °C son ${fmt(r, 1)} °F.`);
    return out.length ? out : [`${n} °C equivalen a ${fmt(r, 1)} °F.`];
  },
  'galones-a-litros': (n, r) => {
    const out: string[] = [`${n} ${unitName('gal', n)} (EE. UU.) son ${fmt(r, 2)} litros. Si es galón imperial (Reino Unido) serían ${fmt(n * 4.54609, 2)} litros.`];
    if (n === 5) out.push('Un <strong>garrafón de agua</strong> de 5 galones contiene 18.9 litros (el garrafón mexicano es de 20 L).');
    if (n >= 10 && n <= 30) out.push(`<strong>Gasolina:</strong> llenar ${n} galones en EE. UU. equivale a cargar ${fmt(r, 1)} litros.`);
    return out;
  },
  'onzas-a-ml': (n, r) => {
    const out: string[] = [];
    if (n <= 9) out.push(`<strong>Biberón:</strong> ${n} ${n === 1 ? 'onza' : 'onzas'} de leche o fórmula ${n === 1 ? 'equivale' : 'equivalen'} a ${fmt(r, 0)} ml.`);
    if (n === 12) out.push('Una <strong>lata de refresco</strong> de 12 oz contiene 355 ml.');
    if (n === 16) out.push('Un vaso o botella de 16 oz son 473 ml (una pinta de EE. UU.).');
    out.push(`${n} ${unitName('floz', n)} = ${fmt(r, 1)} ml = ${fmt(r / 1000, 3)} litros.`);
    return out;
  },
};

function genericContexts(pair: Pair, n: number, r: number): string[] {
  const from = unitName(pair.from, n);
  const rText = fmtSmart(r, pair.decimals);
  const to = rText === '1' ? UNITS[pair.to].singular : UNITS[pair.to].plural;
  return [`${fmt(n, 4)} ${from} ${n === 1 ? 'equivale' : 'equivalen'} a ${rText} ${to}. Esta conversión se usa sobre todo en: ${pair.uses.join(', ')}.`];
}

// ---------- page builder ----------

export function buildValuePage(pair: Pair, n: number): ValuePage {
  const r = convert(n, pair.from, pair.to);
  const fu = UNITS[pair.from];
  const tu = UNITS[pair.to];
  const nText = fmt(n, 4);
  const resultText = fmtSmart(r, pair.decimals);
  const exactText = fmtExact(r);
  const exactName = exactText === '1' ? tu.singular : tu.plural;
  const isExact = Math.abs(Number(exactText.replace(/,/g, '')) - r) < 1e-9;
  const fromName = unitName(pair.from, n);
  const toPlural = fmtSmart(r, pair.decimals) === '1' ? tu.singular : tu.plural; // "1 kilo", "2 kilos"
  const isTemp = fu.category === 'temperatura';
  const one = Math.abs(n) === 1;
  const factorFull = fmt(Number(convert(1, pair.from, pair.to).toPrecision(12)), 10);
  const idx = Math.max(0, pair.values.indexOf(n)); // rotation key: neighbours always differ

  // Spanish search phrasing: "cuánto es 25 libras en kilos", "cuántos kilos son 25 libras"
  const cuantos = tu.gender === 'f' ? 'cuántas' : 'cuántos';
  const keyName = one ? singularKeyword(pair) : kw(pair); // "libras a kilos" / "libra a kilos"

  const titleBase = `${nText} ${keyName} = ${resultText} ${tu.symbol}`;
  const titleQ = ` | ¿Cuánto es ${nText} ${fu.symbol} en ${tu.symbol}?`;
  const title = (titleBase + titleQ).length <= 60 ? titleBase + titleQ : (titleBase + ' | Convertidor').length <= 60 ? titleBase + ' | Convertidor' : titleBase;
  const h1 = `${nText} ${keyName}`;
  const descBase = `${nText} ${keyName}: ${nText} ${fromName} ${one ? 'es' : 'son'} ${resultText} ${toPlural} (${isExact ? `${exactText} ${tu.symbol} ${exactText === '1' ? 'exacto' : 'exactos'}` : `${exactText} ${tu.symbol} con más precisión`}).`;
  const tails = [' Fórmula, cálculo paso a paso, truco mental y tabla de valores cercanos.', ' Fórmula, cálculo paso a paso y tabla de valores cercanos.', ' Fórmula y tabla de valores cercanos.', ''];
  const description = descBase + (tails.find((t) => (descBase + t).length <= 158) ?? '');

  let steps: string[];
  if (isTemp) {
    steps = pair.from === 'f'
      ? [`Resta 32: ${nText} − 32 = ${fmt(n - 32, 4)}`, `Multiplica por 5/9: ${fmt(n - 32, 4)} × 5 ÷ 9 = ${exactText}`, `Redondea: <strong>${resultText} °C</strong>`]
      : [`Multiplica por 9/5: ${nText} × 1.8 = ${fmt(n * 1.8, 4)}`, `Suma 32: ${fmt(n * 1.8, 4)} + 32 = ${exactText}`, `Redondea: <strong>${resultText} °F</strong>`];
  } else {
    const factor = convert(1, pair.from, pair.to);
    const factorText = fmtExact(factor);
    const stepSets = [
      [
        `Factor de conversión: 1 ${fu.singular} = ${factorText} ${tu.plural}`,
        `Multiplica: ${nText} × ${factorText} = ${exactText}`,
        `Redondea el resultado: <strong>${resultText} ${tu.symbol}</strong>`,
      ],
      [
        `Escribe la cantidad que tienes: ${nText} ${fromName}.`,
        `Multiplícala por ${factorText}, que es lo que vale 1 ${fu.singular} en ${tu.plural}: el resultado es ${exactText}.`,
        `Redondeado para el día a día: <strong>${resultText} ${tu.symbol}</strong>.`,
      ],
      [
        `Recuerda la equivalencia base: 1 ${fu.symbol} = ${factorText} ${tu.symbol}.`,
        `Haz la multiplicación: ${nText} ${fu.symbol} × ${factorText} = ${exactText} ${tu.symbol}.`,
        `Resultado redondeado: <strong>${resultText} ${tu.symbol}</strong>.`,
      ],
    ];
    steps = stepSets[idx % stepSets.length];
  }

  const extras: { label: string; value: string }[] = [];
  if (pair.slug === 'libras-a-kilos') {
    extras.push(
      { label: 'En kilos y gramos', value: kgAndGrams(r) },
      { label: 'En gramos', value: `${fmt(n * 453.59237, 1)} g` },
      { label: 'En onzas', value: `${fmt(n * 16)} oz` },
      { label: 'Cálculo rápido (÷ 2.2)', value: `≈ ${fmt(n / 2.2, 2)} kg` },
    );
  } else if (pair.slug === 'kilos-a-libras') {
    extras.push(
      { label: 'En libras y onzas', value: lbAndOz(r) },
      { label: 'En gramos', value: `${fmt(n * 1000)} g` },
      { label: 'En onzas', value: `${fmt(r * 16, 1)} oz` },
      { label: 'Cálculo rápido (× 2.2)', value: `≈ ${fmt(n * 2.2, 1)} lb` },
    );
  } else {
    extras.push({ label: isExact ? 'Valor exacto' : 'Con más decimales', value: `${exactText} ${tu.symbol}` });
    if (isTemp || Math.abs(r) >= 10) extras.push({ label: 'Redondeado', value: `${fmt(r, 0)} ${tu.symbol}` });
    else extras.push({ label: 'Al revés', value: `1 ${tu.symbol} = ${fmtExact(convert(1, pair.to, pair.from))} ${fu.symbol}` });
  }

  const contexts = (RULES[pair.slug] ?? ((a, b) => genericContexts(pair, a, b)))(n, r);
  if (!isTemp) {
    contexts.push(`<strong>Para tener una referencia:</strong> la mitad, ${fmt(n / 2, 4)} ${unitName(pair.from, n / 2)}, son ${fmtSmart(r / 2, pair.decimals)} ${tu.symbol}; el doble, ${fmt(n * 2, 4)} ${fu.plural}, son ${fmtSmart(r * 2, pair.decimals)} ${tu.symbol}; y diez veces más, ${fmt(n * 10, 4)} ${fu.plural}, equivalen a ${fmtSmart(r * 10, pair.decimals)} ${tu.symbol}. Con estos tres números puedes estimar casi cualquier cantidad parecida sin volver a abrir la calculadora.`);
  }

  // Mental-math trick applied to this exact number
  let approx: number; let how: string;
  if (pair.slug === 'libras-a-kilos') { approx = n / 2 * 0.9; how = `la mitad de ${nText} es ${fmt(n / 2, 2)}, y si le quitas el 10 % queda`; }
  else if (pair.slug === 'kilos-a-libras') { approx = n * 2 * 1.1; how = `el doble de ${nText} es ${fmt(n * 2, 2)}, y si le sumas el 10 % queda`; }
  else if (pair.from === 'f') { approx = (n - 30) / 2; how = `${nText} − 30 = ${fmt(n - 30, 1)}, y la mitad es`; }
  else if (pair.from === 'c') { approx = n * 2 + 30; how = `el doble de ${nText} es ${fmt(n * 2, 1)}, y sumando 30 queda`; }
  else {
    const f = convert(1, pair.from, pair.to);
    const rough = Number(f.toPrecision(f >= 1 && f < 10 ? 2 : 1));
    approx = n * rough; how = rough === f ? `${nText} × ${fmt(rough, 6)} da` : `${nText} × ${fmt(rough, 6)} (el factor redondeado) da`;
  }
  const err = r === 0 ? 0 : Math.abs((approx - r) / r) * 100;
  const off = isTemp ? `se aleja unos ${fmt(Math.abs(approx - r), 1)} ${tu.symbol}: sirve para estimar, pero para el dato final usa el resultado exacto` : err < 0.5 ? 'acierta prácticamente de lleno' : `se desvía solo un ${fmt(err, 1)} %${err >= 6 ? '; sirve para estimar, pero para el dato final usa el resultado exacto' : ''}`;
  const quick = Math.abs(approx - r) < 1e-9
    ? `Para comprobarlo de cabeza: ${how} <strong>exactamente ${resultText} ${tu.symbol}</strong>, el mismo resultado.`
    : `Para comprobarlo de cabeza: ${how} <strong>≈ ${fmtSmart(approx, pair.decimals)} ${tu.symbol}</strong>. El valor real es ${resultText} ${tu.symbol}, así que el truco ${off}.`;
  const lead = `<strong>${nText} ${fromName} = ${resultText} ${toPlural}</strong>. ${isTemp ? `Para calcularlo se usa ${pair.formula}.` : `Para calcularlo, multiplica ${nText} por ${fmtExact(convert(1, pair.from, pair.to))}, que es el valor de 1 ${fu.singular} en ${tu.plural}.`}`;

  const nextVal = pair.values[idx + 1];
  const extraFaqs: Faq[] = [
    { q: '¿El resultado es exacto?', a: `Sí. Usamos la definición oficial (${isTemp ? pair.formula : `1 ${fu.singular} = ${factorFull} ${tu.plural}`}). Mostramos ${resultText} ${tu.symbol} redondeado y ${exactText} ${tu.symbol} como valor ${isExact ? 'exacto' : 'más preciso'}.` },
    nextVal !== undefined
      ? { q: `¿Y cuánto son ${fmt(nextVal, 4)} ${unitName(pair.from, nextVal)}?`, a: `${fmt(nextVal, 4)} ${unitName(pair.from, nextVal)} son ${fmtSmart(convert(nextVal, pair.from, pair.to), pair.decimals)} ${tu.symbol}. Lo tienes explicado en <a href="/${valueSlug(pair, nextVal)}/">${fmt(nextVal, 4)} ${keyName}</a>.` }
      : { q: '¿Puedo convertir cantidades con decimales?', a: `Sí. Escribe el número con punto o coma decimal en el convertidor (por ejemplo ${fmt(n + 0.5, 1)}) y verás el resultado al instante.` },
    { q: `¿Cómo se abrevia ${nText} ${fromName}?`, a: `Se escribe ${nText} ${fu.symbol}, y su equivalencia es ${resultText} ${tu.symbol}. Los símbolos van sin punto y no cambian en plural.` },
    isTemp
      ? { q: `¿${nText} ${fu.symbol} es frío o calor?`, a: r < 10 && pair.to === 'c' || r < 50 && pair.to === 'f' ? `Es una temperatura fría: ${resultText} ${tu.symbol}.` : (pair.to === 'c' ? r : (r - 32) * 5 / 9) < 25 ? `Es una temperatura templada: ${resultText} ${tu.symbol}.` : `Es una temperatura cálida o alta: ${resultText} ${tu.symbol}.` }
      : { q: `¿Cuánto es la mitad de ${nText} ${fromName}?`, a: `La mitad, ${fmt(n / 2, 4)} ${unitName(pair.from, n / 2)}, son ${fmtSmart(r / 2, pair.decimals)} ${tu.symbol}.` },
  ];
  const faqs: Faq[] = [
    { q: `¿Cuánto es ${nText} ${fromName} en ${toPlural}?`, a: `${nText} ${fromName} ${one ? 'equivale' : 'equivalen'} a ${resultText} ${toPlural} (${exactText} ${tu.symbol}).` },
    { q: `¿${cuantos.charAt(0).toUpperCase() + cuantos.slice(1)} ${toPlural} ${one ? 'es' : 'son'} ${nText} ${fromName}?`, a: `Son ${resultText} ${toPlural}. ${isTemp ? `Se usa la fórmula ${pair.formula}.` : `Se obtiene multiplicando ${nText} por ${fmtExact(convert(1, pair.from, pair.to))}.`}` },
    { q: `¿Cómo convertir ${nText} ${fu.symbol} a ${tu.symbol} sin calculadora?`, a: `${pair.trick.replace(/\s*Ejemplo:[\s\S]*$/, '').split(':')[0].replace(/\.$/, '')}. ${Math.abs(approx - r) < 1e-9 ? `Aplicado a ${nText} te da exactamente ${resultText} ${tu.symbol}.` : `Aplicado a ${nText} te da ${tu.gender === 'f' ? 'unas' : 'unos'} ${fmtSmart(approx, pair.decimals)} ${tu.symbol}; el valor exacto es ${resultText} ${tu.symbol}.`}` },
  ];
  faqs.push(extraFaqs[idx % extraFaqs.length]);
  if (idx % 2 === 1) faqs.splice(1, 0, faqs.splice(2, 1)[0]); // vary question order
  if (pair.slug === 'libras-a-kilos') {
    faqs.push({ q: `¿${nText} ${fromName} es lo mismo que ${nText} ${unitName('kg', n)}?`, a: `No. Un kilo pesa más que una libra (1 kg = 2.2 lb), así que ${nText} ${fromName} ${n === 1 ? 'es' : 'son'} solo ${resultText} kg, menos de la mitad.` });
  }

  const rev = pair.reverse ? PAIR_BY_SLUG[pair.reverse] : undefined;
  const reverseHref = rev && rev.values.includes(n) ? `/${valueSlug(rev, n)}/` : rev ? `/${rev.slug === 'libras-a-kilos' ? '' : rev.slug + '/'}` : undefined;
  const reverseLabel = rev ? (rev.values.includes(n) ? `${nText} ${unitName(rev.from, n)} a ${UNITS[rev.to].plural}` : `el convertidor de ${kw(rev)}`) : undefined;

  const phrase = `${nText} ${keyName}`;
  const where = fu.category === 'peso' ? 'una etiqueta, una báscula o una receta'
    : fu.category === 'temperatura' ? 'un pronóstico del clima, un termómetro o una receta'
    : fu.category === 'volumen' ? 'una botella, un biberón o una receta'
    : fu.category === 'torque' ? 'un manual de taller o una llave de torque'
    : 'un manual, una tienda en línea o una cinta de medir';
  const variants = [
    `Si llegaste aquí buscando ${phrase}, seguramente tienes enfrente algo marcado en ${fu.plural} y quieres entenderlo en ${tu.plural}. Le pasa a muchísima gente todos los días. La respuesta corta ya está arriba; aquí abajo te contamos de dónde sale ese número, cómo comprobarlo sin calculadora y en qué situaciones reales te va a servir.`,
    `Pasar ${phrase} parece una cuenta sencilla, y lo es, pero un decimal fuera de lugar lo cambia todo. Por eso te damos dos cosas: el resultado redondeado, que es el que usarás casi siempre, y el valor exacto, para cuando de verdad necesitas precisión. ¿Quieres probar otra cantidad? Cambia el número en el convertidor y listo.`,
    `Mucha gente busca ${phrase} con prisa, así que vamos al grano: el resultado lo tienes en el recuadro de arriba. Lo que sigue es para quien quiere entenderlo bien, con la fórmula, un truco para sacarlo de cabeza y algunos ejemplos de la vida diaria donde aparece justo esta cantidad.`,
    `Hay cantidades que se repiten una y otra vez, y ${phrase} es una de ellas. La puedes ver en ${where}, y conviene tener el dato a la mano. Debajo encontrarás el cálculo explicado paso a paso, una tabla con valores cercanos y las dudas que más nos hacen sobre esta conversión.`,
    `Seamos sinceros: nadie se sabe de memoria cuánto da ${phrase}. Por eso hicimos esta página, para que tengas el número correcto en un segundo y, si te interesa, entiendas cómo se calcula. Así la próxima vez que lo veas en ${where} ya no tendrás que adivinar.`,
  ];
  const intro = variants[idx % variants.length];

  return {
    n, result: r, resultText, exactText, exactName, isExact, title, h1, description, lead, intro, quick, steps, extras, contexts, faqs,
    nearby: nearbyValues(pair, n), reverseHref, reverseLabel,
  };
}

const SING: Record<string, string> = { libras: 'libra', kilos: 'kilo', gramos: 'gramo', onzas: 'onza', pulgadas: 'pulgada', pies: 'pie', metros: 'metro', yardas: 'yarda', millas: 'milla', galones: 'galón', litros: 'litro', kilogramos: 'kilogramo' };
/** Keyword with a singular first unit, for the number 1: "libra a kilos". */
export function singularKeyword(pair: Pair) {
  const k = kw(pair); const w = k.split(' ')[0];
  return SING[w] ? SING[w] + k.slice(w.length) : k;
}

export function hubHref(pair: Pair) {
  return pair.slug === 'libras-a-kilos' ? '/' : `/${pair.slug}/`;
}
