/** @jsxImportSource preact */
// Cups/spoons of an ingredient → grams (and back). Ingredient density matters,
// so the user picks what they are measuring.
import { useState } from 'preact/hooks';
import { INGREDIENTS, MEASURES } from '../lib/cups';
import { fmt, parseInput } from '../lib/format';
import CopyButton from './CopyButton';

const CUP_SIZES = [
  { ml: 240, label: 'Taza de EE. UU. (240 ml)' },
  { ml: 236.6, label: 'Taza estándar de EE. UU. (236.6 ml)' },
  { ml: 250, label: 'Taza métrica (250 ml)' },
];

export default function CupsConverter() {
  const [ing, setIng] = useState('harina');
  const [measure, setMeasure] = useState<string>('taza');
  const [qty, setQty] = useState('1');
  const [grams, setGrams] = useState('');
  const [src, setSrc] = useState<'qty' | 'grams'>('qty');
  const [cupMl, setCupMl] = useState(240);

  const g = INGREDIENTS.find((i) => i.id === ing)!.g;
  const m = MEASURES.find((x) => x.id === measure)!;
  // grams per one unit of the chosen measure; table values are for a 240 ml cup,
  // spoons are fixed (15 ml / 5 ml) whatever the cup size
  const per = measure === 'taza' ? g * (cupMl / 240) : g * m.cups;

  const q = parseInput(qty);
  const gr = parseInput(grams);
  const shownGrams = src === 'qty' ? (q === null ? '' : String(Math.round(q * per * 10) / 10)) : grams;
  const shownQty = src === 'grams' ? (gr === null ? '' : String(Math.round((gr / per) * 100) / 100)) : qty;
  const qn = parseInput(shownQty);
  const gn = parseInput(shownGrams);
  const name = INGREDIENTS.find((i) => i.id === ing)!.name.toLowerCase();
  const line = qn !== null && gn !== null ? `${fmt(qn, 2)} ${qn === 1 ? m.name : m.plural} de ${name} = ${fmt(gn, 1)} g` : null;

  return (
    <div class="cv" role="group" aria-label="Convertidor de tazas a gramos">
      <div class="cv-row" style="grid-template-columns:1fr 1fr">
        <label class="cv-field">
          <span class="cv-label">Ingrediente</span>
          <select class="cv-input" style="font-size:1.05rem" value={ing} onChange={(e) => setIng((e.target as HTMLSelectElement).value)}>
            {INGREDIENTS.map((i) => <option value={i.id}>{i.name}</option>)}
          </select>
        </label>
        <label class="cv-field">
          <span class="cv-label">Medida</span>
          <select class="cv-input" style="font-size:1.05rem" value={measure} onChange={(e) => setMeasure((e.target as HTMLSelectElement).value)}>
            {MEASURES.map((x) => <option value={x.id}>{x.plural.charAt(0).toUpperCase() + x.plural.slice(1)}</option>)}
          </select>
        </label>
      </div>
      <div class="cv-row" style="margin-top:10px">
        <label class="cv-field">
          <span class="cv-label">Cantidad ({m.plural})</span>
          <input class="cv-input" type="text" inputmode="decimal" onFocus={(e) => (e.target as HTMLInputElement).select()} value={shownQty}
            onInput={(e) => { setQty((e.target as HTMLInputElement).value); setSrc('qty'); }} aria-label={`Cantidad en ${m.plural}`} />
        </label>
        <span class="cv-eq" aria-hidden="true">=</span>
        <label class="cv-field">
          <span class="cv-label">Gramos (g)</span>
          <input class="cv-input cv-out" type="text" inputmode="decimal" onFocus={(e) => (e.target as HTMLInputElement).select()} value={shownGrams}
            onInput={(e) => { setGrams((e.target as HTMLInputElement).value); setSrc('grams'); }} aria-label="Cantidad en gramos" />
        </label>
      </div>
      <div class="cv-result" aria-live="polite" aria-atomic="true">
        <output>{line ?? 'Escribe una cantidad'}</output>
        <CopyButton text={line} />
      </div>
      <div class="cv-tools">
        {measure === 'taza' && (
          <label class="cv-prec">Tamaño de taza
            <select value={cupMl} onChange={(e) => setCupMl(Number((e.target as HTMLSelectElement).value))}>
              {CUP_SIZES.map((c) => <option value={c.ml}>{c.label}</option>)}
            </select>
          </label>
        )}
        <span>Valores promedio, medidos con cuchara y nivelados.</span>
      </div>
    </div>
  );
}
