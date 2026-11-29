// Pure unit math. Imported by the Preact island, so keep it tiny and free of page data.

export type UnitId =
  | 'lb' | 'kg' | 'g' | 'oz' | 'floz' | 'ml' | 'in' | 'cm' | 'mm' | 'ft' | 'm'
  | 'yd' | 'mi' | 'km' | 'gal' | 'l' | 'f' | 'c' | 'nm' | 'lbft';

export type Category = 'peso' | 'longitud' | 'volumen' | 'temperatura' | 'torque';

export interface Unit {
  id: UnitId;
  slug: string;      // used in URLs: "libras", "kilos", "cm"
  singular: string;  // "libra"
  plural: string;    // "libras"
  symbol: string;    // "lb"
  gender: 'f' | 'm';
  category: Category;
  toBase: (v: number) => number;   // to SI base of the category
  fromBase: (v: number) => number;
}

const lin = (factor: number) => ({
  toBase: (v: number) => v * factor,
  fromBase: (v: number) => v / factor,
});

export const UNITS: Record<UnitId, Unit> = {
  lb:   { id: 'lb', slug: 'libras', singular: 'libra', plural: 'libras', symbol: 'lb', gender: 'f', category: 'peso', ...lin(0.45359237) },
  kg:   { id: 'kg', slug: 'kilos', singular: 'kilo', plural: 'kilos', symbol: 'kg', gender: 'm', category: 'peso', ...lin(1) },
  g:    { id: 'g', slug: 'gramos', singular: 'gramo', plural: 'gramos', symbol: 'g', gender: 'm', category: 'peso', ...lin(0.001) },
  oz:   { id: 'oz', slug: 'onzas', singular: 'onza', plural: 'onzas', symbol: 'oz', gender: 'f', category: 'peso', ...lin(0.028349523125) },
  floz: { id: 'floz', slug: 'onzas', singular: 'onza líquida', plural: 'onzas líquidas', symbol: 'fl oz', gender: 'f', category: 'volumen', ...lin(0.0295735295625) },
  ml:   { id: 'ml', slug: 'ml', singular: 'mililitro', plural: 'mililitros', symbol: 'ml', gender: 'm', category: 'volumen', ...lin(0.001) },
  l:    { id: 'l', slug: 'litros', singular: 'litro', plural: 'litros', symbol: 'L', gender: 'm', category: 'volumen', ...lin(1) },
  gal:  { id: 'gal', slug: 'galones', singular: 'galón', plural: 'galones', symbol: 'gal', gender: 'm', category: 'volumen', ...lin(3.785411784) },
  in:   { id: 'in', slug: 'pulgadas', singular: 'pulgada', plural: 'pulgadas', symbol: 'in', gender: 'f', category: 'longitud', ...lin(0.0254) },
  cm:   { id: 'cm', slug: 'cm', singular: 'centímetro', plural: 'centímetros', symbol: 'cm', gender: 'm', category: 'longitud', ...lin(0.01) },
  mm:   { id: 'mm', slug: 'mm', singular: 'milímetro', plural: 'milímetros', symbol: 'mm', gender: 'm', category: 'longitud', ...lin(0.001) },
  ft:   { id: 'ft', slug: 'pies', singular: 'pie', plural: 'pies', symbol: 'ft', gender: 'm', category: 'longitud', ...lin(0.3048) },
  m:    { id: 'm', slug: 'metros', singular: 'metro', plural: 'metros', symbol: 'm', gender: 'm', category: 'longitud', ...lin(1) },
  yd:   { id: 'yd', slug: 'yardas', singular: 'yarda', plural: 'yardas', symbol: 'yd', gender: 'f', category: 'longitud', ...lin(0.9144) },
  mi:   { id: 'mi', slug: 'millas', singular: 'milla', plural: 'millas', symbol: 'mi', gender: 'f', category: 'longitud', ...lin(1609.344) },
  km:   { id: 'km', slug: 'km', singular: 'kilómetro', plural: 'kilómetros', symbol: 'km', gender: 'm', category: 'longitud', ...lin(1000) },
  f:    { id: 'f', slug: 'fahrenheit', singular: 'grado Fahrenheit', plural: 'grados Fahrenheit', symbol: '°F', gender: 'm', category: 'temperatura',
          toBase: (v) => (v - 32) * 5 / 9, fromBase: (v) => v * 9 / 5 + 32 },
  c:    { id: 'c', slug: 'celsius', singular: 'grado Celsius', plural: 'grados Celsius', symbol: '°C', gender: 'm', category: 'temperatura',
          toBase: (v) => v, fromBase: (v) => v },
  nm:   { id: 'nm', slug: 'nm', singular: 'newton metro', plural: 'newton metros', symbol: 'N·m', gender: 'm', category: 'torque', ...lin(1) },
  lbft: { id: 'lbft', slug: 'libras-pie', singular: 'libra-pie', plural: 'libras-pie', symbol: 'lb·ft', gender: 'f', category: 'torque', ...lin(1.3558179483314004) },
};

export function convert(value: number, from: UnitId, to: UnitId): number {
  return UNITS[to].fromBase(UNITS[from].toBase(value));
}


export function unitName(id: UnitId, n: number) {
  const u = UNITS[id];
  return Math.abs(n) === 1 ? u.singular : u.plural;
}
