// Number formatting for es-MX (point decimal, comma thousands): the main
// market is Mexico + US Hispanics, who both use the decimal point.

export function fmt(n: number, maxDecimals = 2, minDecimals = 0): string {
  if (!Number.isFinite(n)) return '';
  return n.toLocaleString('es-MX', {
    maximumFractionDigits: maxDecimals,
    minimumFractionDigits: minDecimals,
  });
}

/** Precise value, up to 6 decimals, no trailing zeros. */
export function fmtExact(n: number): string {
  return fmt(Number(n.toPrecision(12)), 6);
}

/** Choose sensible decimals so tiny results don't show as "0". */
export function smartDecimals(n: number, base: number): number {
  const a = Math.abs(n);
  if (a === 0) return 0;
  if (a < 0.01) return 5;
  if (a < 0.1) return Math.max(base, 4);
  if (a < 1) return Math.max(base, 3);
  return base;
}

export function fmtSmart(n: number, base: number): string {
  return fmt(n, smartDecimals(n, base));
}

/** Parse user input: accepts "1,5" or "1.5", spaces, thousands commas like "1,250". */
export function parseInput(raw: string): number | null {
  let s = raw.trim().replace(/\s/g, '');
  if (!s) return null;
  // "1,250.5" → thousands comma; "1,5" → decimal comma
  if (s.includes(',') && s.includes('.')) s = s.replace(/,/g, '');
  else if (/^-?\d{1,3}(,\d{3})+$/.test(s)) s = s.replace(/,/g, '');
  else s = s.replace(',', '.');
  if (!/^-?\d*\.?\d+$|^-?\d+\.$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}
