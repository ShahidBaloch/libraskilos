// Grams per US cup (≈240 ml) for common ingredients. Averages for spooned-and-leveled
// measuring; shared by the cups tool island and the static tables.
export interface Ingredient { id: string; name: string; g: number; note?: string }

export const INGREDIENTS: Ingredient[] = [
  { id: 'harina', name: 'Harina de trigo', g: 125, note: 'cernida y nivelada' },
  { id: 'azucar', name: 'Azúcar blanca', g: 200 },
  { id: 'morena', name: 'Azúcar morena', g: 220, note: 'compactada' },
  { id: 'glass', name: 'Azúcar glass', g: 120 },
  { id: 'mantequilla', name: 'Mantequilla', g: 227, note: '2 barras (sticks)' },
  { id: 'aceite', name: 'Aceite vegetal', g: 218 },
  { id: 'leche', name: 'Leche', g: 245 },
  { id: 'agua', name: 'Agua', g: 240 },
  { id: 'miel', name: 'Miel', g: 340 },
  { id: 'arroz', name: 'Arroz crudo', g: 190 },
  { id: 'avena', name: 'Avena en hojuelas', g: 90 },
  { id: 'cacao', name: 'Cacao en polvo', g: 100 },
  { id: 'maicena', name: 'Fécula de maíz (maicena)', g: 128 },
  { id: 'chispas', name: 'Chispas de chocolate', g: 170 },
  { id: 'nuez', name: 'Nuez picada', g: 120 },
  { id: 'queso', name: 'Queso rallado', g: 100 },
];

// Measures expressed in cups
export const MEASURES = [
  { id: 'taza', name: 'taza', plural: 'tazas', cups: 1 },
  { id: 'cda', name: 'cucharada', plural: 'cucharadas', cups: 1 / 16 },
  { id: 'cdta', name: 'cucharadita', plural: 'cucharaditas', cups: 1 / 48 },
] as const;

export const FRACTIONS = [
  { label: '¼ taza', cups: 0.25 },
  { label: '⅓ taza', cups: 1 / 3 },
  { label: '½ taza', cups: 0.5 },
  { label: '⅔ taza', cups: 2 / 3 },
  { label: '¾ taza', cups: 0.75 },
  { label: '1 taza', cups: 1 },
];
