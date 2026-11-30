/**
 * Cifras que muestra la landing (sección 3, "Cifras provisionales y sustentables").
 * Las que tienen `provisional: true` todavía no salen de datos reales: cada una dice cómo se va a
 * sustentar, para reemplazarla cuando exista el dato.
 */

export interface Cifra {
  /** Valor numérico que anima el contador. */
  valor: number;
  decimales?: number;
  prefijo?: string;
  sufijo?: string;
  provisional: boolean;
  /** Cómo se sustenta (o se sustentará) la cifra. */
  fuente: string;
}

export const CIFRAS = {
  segundosRegistro: {
    valor: 6,
    sufijo: " s",
    provisional: true,
    fuente: "Medir el tiempo del flujo de registro con teclado en la prueba e2e y con usuarios reales.",
  },
  reglas: {
    valor: 28,
    provisional: false,
    fuente: "Reglas R1 a R28 de la sección 11 de la especificación.",
  },
  graficos: {
    valor: 22,
    provisional: false,
    fuente: "Los 22 gráficos del panel de análisis (sección 14).",
  },
  ahorroExtra: {
    valor: 18,
    prefijo: "+",
    sufijo: " %",
    provisional: true,
    fuente: "Comparar la tasa de ahorro del primer trimestre de uso contra el mes de entrada.",
  },
  valoracion: {
    valor: 4.9,
    decimales: 1,
    sufijo: "/5",
    provisional: true,
    fuente: "Encuesta dentro de la app a los usuarios de prueba.",
  },
  costo: {
    valor: 0,
    prefijo: "$",
    provisional: false,
    fuente: 'Planes gratuitos permanentes (sección 2, "Costo cero").',
  },
  minutosInicio: {
    valor: 2,
    sufijo: " min",
    provisional: true,
    fuente: "Tiempo desde entrar con Google hasta registrar el primer gasto, medido en pruebas.",
  },
} satisfies Record<string, Cifra>;

export type ClaveCifra = keyof typeof CIFRAS;
