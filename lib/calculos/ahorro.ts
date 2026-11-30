/**
 * Fórmulas de ahorro (secciones 8 y 14). Todo en centavos enteros: nada de flotantes en dinero.
 */

/** Porcentaje del ingreso que queda sin gastar. null si no hubo ingresos ("Sin datos"). */
export function tasaAhorro(ingresosCentavos: number, gastosCentavos: number): number | null {
  if (ingresosCentavos <= 0) return null;
  return ((ingresosCentavos - gastosCentavos) / ingresosCentavos) * 100;
}

/** Cuánto se libera al mes si una categoría baja un porcentaje (0 a 100), redondeado al centavo. */
export function ahorroPorRecorte(gastoMensualCentavos: number, porcentajeRecorte: number): number {
  const recorte = Math.min(100, Math.max(0, porcentajeRecorte));
  return Math.round((gastoMensualCentavos * recorte) / 100);
}

/**
 * Valor al final de `meses` aportes mensuales iguales, con interés compuesto mensual a la tasa
 * anual dada (en %). Con tasa 0 es la suma simple de los aportes.
 */
export function proyectarAportes(
  aporteMensualCentavos: number,
  meses: number,
  tasaAnualPorcentaje: number,
): number {
  if (meses <= 0 || aporteMensualCentavos === 0) return 0;
  const i = tasaAnualPorcentaje / 100 / 12;
  if (i === 0) return aporteMensualCentavos * meses;
  return Math.round(aporteMensualCentavos * ((Math.pow(1 + i, meses) - 1) / i));
}
