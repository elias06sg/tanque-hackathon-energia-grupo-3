/** Respuesta de una acción de formulario. */
export type Estado = { error?: string; mensaje?: string; secreto?: { etiqueta: string; valor: string } };

export const error = (e: string): Estado => ({ error: e });

/** Texto de un campo, sin espacios a los lados; vacío → null. */
export function texto(d: FormData, k: string): string | null {
  const v = d.get(k);
  if (typeof v !== 'string') return null;
  const t = v.trim();
  return t === '' ? null : t;
}

/** Número de un campo. Acepta coma decimal y puntos de miles ("1.234,5"). Vacío → null; inválido → NaN. */
export function num(d: FormData, k: string): number | null {
  const t = texto(d, k);
  if (t == null) return null;
  const limpio = t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t;
  return Number(limpio);
}
