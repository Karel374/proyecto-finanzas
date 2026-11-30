import { describe, expect, it } from "vitest";

import { ahorroPorRecorte, proyectarAportes, tasaAhorro } from "@/lib/calculos/ahorro";

describe("tasaAhorro", () => {
  it("es el porcentaje del ingreso que no se gastó", () => {
    expect(tasaAhorro(200_000, 150_000)).toBe(25);
  });

  it("es negativa si se gastó más de lo que entró", () => {
    expect(tasaAhorro(100_000, 120_000)).toBe(-20);
  });

  it("sin ingresos no hay dato", () => {
    expect(tasaAhorro(0, 5_000)).toBeNull();
    expect(tasaAhorro(-1, 0)).toBeNull();
  });
});

describe("ahorroPorRecorte", () => {
  it("redondea al centavo", () => {
    expect(ahorroPorRecorte(28_650, 15)).toBe(4_298);
  });

  it("limita el recorte entre 0 % y 100 %", () => {
    expect(ahorroPorRecorte(10_000, 140)).toBe(10_000);
    expect(ahorroPorRecorte(10_000, -5)).toBe(0);
  });
});

describe("proyectarAportes", () => {
  it("con tasa cero es la suma de los aportes", () => {
    expect(proyectarAportes(5_000, 12, 0)).toBe(60_000);
  });

  it("con interés compuesto mensual coincide con la fórmula", () => {
    // $100 al mes por 12 meses al 12 % anual (1 % mensual): 100 × ((1,01^12 − 1) / 0,01) = 1.268,25
    expect(proyectarAportes(10_000, 12, 12)).toBe(126_825);
  });

  it("sin meses o sin aporte no hay nada", () => {
    expect(proyectarAportes(10_000, 0, 5)).toBe(0);
    expect(proyectarAportes(0, 24, 5)).toBe(0);
  });
});
