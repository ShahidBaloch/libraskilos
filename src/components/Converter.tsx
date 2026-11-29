/** @jsxImportSource preact */
// Two-way live converter island. The server renders it with the initial value,
// so the answer is in the static HTML before any JS runs.
import { useState, useRef } from 'preact/hooks';
import { UNITS, convert, unitName, type UnitId } from '../lib/units-core';
import { fmt, parseInput, smartDecimals } from '../lib/format';

interface Props {
  from: UnitId;
  to: UnitId;
  initial?: number;
  decimals?: number;
  popular?: number[];
  swappable?: boolean;   // swap direction in place (home page)
  headingId?: string;
}

const toInputString = (n: number, d: number) =>
  Number.isFinite(n) ? String(Number(n.toFixed(Math.max(d, smartDecimals(n, d))))) : '';

export default function Converter({ from: f0, to: t0, initial = 1, decimals = 2, popular = [], swappable = false, headingId }: Props) {
  const [from, setFrom] = useState<UnitId>(f0);
  const [to, setTo] = useState<UnitId>(t0);
  const [a, setA] = useState(String(initial));
  const [b, setB] = useState(toInputString(convert(initial, f0, t0), decimals));
  const [prec, setPrec] = useState(decimals);
  const [copied, setCopied] = useState(false);
  const [src, setSrc] = useState<'a' | 'b'>('a'); // field the user typed in (holds the exact value)
  const timer = useRef<number>();

  const fu = UNITS[from];
  const tu = UNITS[to];
  const aNum = parseInput(a);
  const bNum = parseInput(b);

  const onA = (v: string) => {
    setA(v);
    setSrc('a');
    const n = parseInput(v);
    setB(n === null ? '' : toInputString(convert(n, from, to), prec));
  };
  const onB = (v: string) => {
    setB(v);
    setSrc('b');
    const n = parseInput(v);
    setA(n === null ? '' : toInputString(convert(n, to, from), prec));
  };
  const setValue = (n: number) => onA(String(n));
  const swap = () => {
    setFrom(to);
    setTo(from);
    setA(b);
    setB(a);
    setSrc(src === 'a' ? 'b' : 'a'); // the exact value moves with its field
  };
  const changePrec = (d: number) => {
    setPrec(d);
    if (src === 'a' && aNum !== null) setB(toInputString(convert(aNum, from, to), d));
    if (src === 'b' && bNum !== null) setA(toInputString(convert(bNum, to, from), d));
  };

  // Show both sides as displayed, so the sentence always matches the boxes
  const resultLine = aNum !== null && bNum !== null
    ? `${fmt(aNum, 8)} ${unitName(from, aNum)} = ${fmt(bNum, 8)} ${unitName(to, bNum)}`
    : 'Escribe un número para convertir';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(resultLine);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch { /* clipboard blocked: ignore */ }
  };

  return (
    <div class="cv" role="group" aria-labelledby={headingId}>
      <div class="cv-row">
        <label class="cv-field">
          <span class="cv-label">{cap(fu.plural)} <abbr title={fu.plural}>({fu.symbol})</abbr></span>
          <input
            class="cv-input" type="text" inputmode="decimal" autoComplete="off" enterkeyhint="done"
            value={a} onInput={(e) => onA((e.target as HTMLInputElement).value)} onFocus={selectAll}
            aria-label={`Cantidad en ${fu.plural}`}
          />
        </label>
        {swappable ? (
          <button type="button" class="cv-swap" onClick={swap} aria-label="Invertir conversión" title="Invertir">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M7 7h11l-3-3 1.4-1.4L21.8 8l-5.4 5.4L15 12l3-3H7V7zm10 10H6l3 3-1.4 1.4L2.2 16l5.4-5.4L9 12l-3 3h11v2z"/></svg>
          </button>
        ) : (
          <span class="cv-eq" aria-hidden="true">=</span>
        )}
        <label class="cv-field">
          <span class="cv-label">{cap(tu.plural)} <abbr title={tu.plural}>({tu.symbol})</abbr></span>
          <input
            class="cv-input cv-out" type="text" inputmode="decimal" autoComplete="off" enterkeyhint="done"
            value={b} onInput={(e) => onB((e.target as HTMLInputElement).value)} onFocus={selectAll}
            aria-label={`Cantidad en ${tu.plural}`}
          />
        </label>
      </div>

      <div class="cv-result" aria-live="polite" aria-atomic="true">
        <output>{resultLine}</output>
        <button type="button" class="cv-copy" onClick={copy} disabled={aNum === null}>{copied ? '¡Copiado!' : 'Copiar'}</button>
        <span class="sr-only" role="status">{copied ? 'Resultado copiado al portapapeles' : ''}</span>
      </div>

      <div class="cv-tools">
        <label class="cv-prec">
          Decimales
          <select value={prec} onChange={(e) => changePrec(Number((e.target as HTMLSelectElement).value))}>
            {[0, 1, 2, 3, 4, 6].map((d) => <option value={d}>{d}</option>)}
          </select>
        </label>
        {popular.length > 0 && from === f0 && (
          <div class="cv-chips" role="group" aria-label="Valores frecuentes">
            {popular.map((n) => (
              <button type="button" class={`chip${aNum === n ? ' on' : ''}`} aria-pressed={aNum === n} onClick={() => setValue(n)}>{fmt(n)} {fu.symbol}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const selectAll = (e: FocusEvent) => (e.target as HTMLInputElement).select();

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
