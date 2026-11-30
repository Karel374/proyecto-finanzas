/**
 * Juego de datos de ejemplo de los paneles de la landing. Todo en centavos enteros, como en la app.
 * Nada de esto es de un usuario real: los paneles lo dicen con la etiqueta "Datos de ejemplo".
 */

import type { Idioma } from "./textos";

export type Tono = "lima" | "ingreso" | "gasto" | "alerta" | "info" | "acero";

export const RESUMEN = {
  ingresosMes: 182_000,
  gastosMes: 143_750,
  balanceMes: 128_450,
  gastadoHoy: 2_380,
  salud: 78,
} as const;

export type Periodo = "dia" | "semana" | "mes" | "anio";

/** Serie de ingresos y gastos por período, en centavos. */
export const FLUJO: Record<Periodo, { ingresos: number[]; gastos: number[] }> = {
  dia: {
    ingresos: [0, 0, 0, 4_500, 4_500, 4_500, 12_000, 12_000],
    gastos: [0, 350, 1_200, 1_200, 2_380, 3_900, 4_400, 6_150],
  },
  semana: {
    ingresos: [0, 4_500, 4_500, 22_000, 22_000, 34_000, 34_000],
    gastos: [3_100, 7_800, 11_200, 14_900, 21_400, 30_100, 33_600],
  },
  mes: {
    ingresos: [0, 91_000, 91_000, 103_000, 103_000, 120_500, 120_500, 182_000],
    gastos: [6_200, 41_500, 55_300, 68_900, 84_100, 101_600, 124_000, 143_750],
  },
  anio: {
    ingresos: [
      158_000, 162_000, 171_000, 168_000, 175_000, 179_000, 176_000, 182_000, 185_000, 188_000, 191_000,
      182_000,
    ],
    gastos: [
      151_000, 149_500, 152_000, 147_000, 149_000, 146_500, 144_000, 145_500, 142_000, 140_000, 139_000,
      143_750,
    ],
  },
};

/** Distribución de gastos por categoría, en centavos. */
export const CATEGORIAS: { clave: string; centavos: number; tono: Tono }[] = [
  { clave: "vivienda", centavos: 52_000, tono: "info" },
  { clave: "comida", centavos: 38_650, tono: "ingreso" },
  { clave: "transporte", centavos: 21_400, tono: "alerta" },
  { clave: "ocio", centavos: 17_300, tono: "gasto" },
  { clave: "otros", centavos: 14_400, tono: "acero" },
];

/** Gasto mensual en comida fuera, base del simulador "¿Qué pasa si...?". */
export const GASTO_COMIDA_FUERA = 28_650;

/** Movimientos que van entrando en el panel vivo. */
export const MOVIMIENTOS_VIVOS: { clave: string; centavos: number; tipo: "GASTO" | "INGRESO" }[] = [
  { clave: "cafe", centavos: 350, tipo: "GASTO" },
  { clave: "bus", centavos: 45, tipo: "GASTO" },
  { clave: "freelance", centavos: 12_000, tipo: "INGRESO" },
  { clave: "almuerzo", centavos: 450, tipo: "GASTO" },
  { clave: "farmacia", centavos: 1_280, tipo: "GASTO" },
];

const FORMATOS: Record<Idioma, Intl.NumberFormat> = {
  es: new Intl.NumberFormat("es-EC", { style: "currency", currency: "USD" }),
  en: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }),
};

const FORMATOS_ENTEROS: Record<Idioma, Intl.NumberFormat> = {
  es: new Intl.NumberFormat("es-EC", { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
  en: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
};

/** Monto en el formato del idioma; `enteros` quita los centavos para cifras grandes. */
export function monto(centavos: number, idioma: Idioma, enteros = false): string {
  const formato = enteros ? FORMATOS_ENTEROS[idioma] : FORMATOS[idioma];
  const texto = formato.format(Math.abs(centavos) / 100);
  return centavos < 0 ? `−${texto}` : texto;
}

/** Número con los separadores del idioma. */
export function numero(valor: number, idioma: Idioma, decimales = 0): string {
  return new Intl.NumberFormat(idioma === "es" ? "es-EC" : "en-US", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(valor);
}
