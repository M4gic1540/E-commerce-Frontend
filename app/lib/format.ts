/**
 * Formatea un número como moneda chilena (CLP).
 * Usa puntos como separador de miles, 1 decimal y símbolo $.
 * Ejemplo: 1234567.8 → "$1.234.567,8"
 */
const clpFormatter = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatCLP(value: number): string {
  return clpFormatter.format(value);
}
