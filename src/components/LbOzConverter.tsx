/** @jsxImportSource preact */
// Libras + onzas → kilos (and grams). For baby weights like "7 lb 8 oz".
import { useState } from 'preact/hooks';
import { fmt, parseInput } from '../lib/format';
import CopyButton from './CopyButton';

export default function LbOzConverter({ lb: lb0 = 7, oz: oz0 = 8 }: { lb?: number; oz?: number }) {
  const [lb, setLb] = useState(String(lb0));
  const [oz, setOz] = useState(String(oz0));
  const l = parseInput(lb) ?? 0;
  const o = parseInput(oz) ?? 0;
  const grams = l * 453.59237 + o * 28.349523125;
  // valid only if every non-empty field is a number, and at least one has a value
  const bad = (v: string) => v.trim() !== '' && parseInput(v) === null;
  const valid = !bad(lb) && !bad(oz) && (parseInput(lb) !== null || parseInput(oz) !== null);
  const line = valid ? `${fmt(l)} lb ${fmt(o, 2)} oz = ${fmt(grams / 1000, 3)} kg (${fmt(grams, 0)} g)` : null;

  return (
    <div class="cv" role="group" aria-label="Convertidor de libras y onzas a kilos">
      <div class="cv-row">
        <label class="cv-field">
          <span class="cv-label">Libras (lb)</span>
          <input class="cv-input" type="text" inputMode="decimal" onFocus={(e) => (e.target as HTMLInputElement).select()} value={lb} onInput={(e) => setLb((e.target as HTMLInputElement).value)} />
        </label>
        <span class="cv-eq" aria-hidden="true">+</span>
        <label class="cv-field">
          <span class="cv-label">Onzas (oz)</span>
          <input class="cv-input" type="text" inputMode="decimal" onFocus={(e) => (e.target as HTMLInputElement).select()} value={oz} onInput={(e) => setOz((e.target as HTMLInputElement).value)} />
        </label>
      </div>
      <div class="cv-result" aria-live="polite" aria-atomic="true">
        <output>{line ?? 'Escribe una cantidad válida en libras y onzas'}</output>
        <CopyButton text={line} />
      </div>
    </div>
  );
}
