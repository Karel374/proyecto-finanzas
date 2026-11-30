"use client";

import { Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";

import { ahorroPorRecorte, proyectarAportes } from "@/lib/calculos/ahorro";
import { FLUJO, GASTO_COMIDA_FUERA, monto, type Periodo } from "@/lib/landing/datos-ejemplo";
import type { Idioma, TextosLanding } from "@/lib/landing/textos";

import { Contador, SALIDA, TitularAnimado } from "./movimiento";

const PERIODOS: Periodo[] = ["dia", "semana", "mes", "anio"];

/** Gasto de cada tramo: las series de día, semana y mes son acumuladas; la del año ya es mensual. */
function gastosPorTramo(periodo: Periodo): number[] {
  const serie = FLUJO[periodo].gastos;
  if (periodo === "anio") return serie;
  return serie.map((v, i) => v - (serie[i - 1] ?? 0));
}

/** Panel para tocar (sección 3): mismas fórmulas que la app, sobre datos de ejemplo. */
export function DemoInteractivo({ textos, idioma }: { textos: TextosLanding; idioma: Idioma }) {
  const t = textos.demo;
  const locale = idioma === "es" ? "es-EC" : "en-US";
  const idDeslizador = useId();
  const [periodo, setPeriodo] = useState<Periodo>("semana");
  const [encima, setEncima] = useState<number | null>(null);
  const [recorte, setRecorte] = useState(15);

  const tramos = gastosPorTramo(periodo);
  const etiquetas = t.etiquetas[periodo];
  const maximo = Math.max(...tramos) || 1;
  const total = tramos.reduce((a, v) => a + v, 0);
  const mensual = ahorroPorRecorte(GASTO_COMIDA_FUERA, recorte);
  const anual = mensual * 12;
  const cincoAnios = proyectarAportes(mensual, 60, 5);

  return (
    <section id="demo" aria-label={t.titulo} className="mx-auto max-w-6xl scroll-mt-28 px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <p className="k-rotulo text-k-tinta-3">{t.rotulo}</p>
        <TitularAnimado texto={t.titulo} className="mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)]" />
        <p className="text-k-tinta-2 mt-4 text-lg">{t.bajada}</p>
      </div>

      <div className="mt-14 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        {/* Gráfico por período */}
        <div className="k-tarjeta p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-k-tinta-3 text-sm">{t.grafico}</p>
              <p className="mt-1 text-3xl font-semibold tracking-[-0.03em]">
                <Contador valor={total / 100} decimales={2} prefijo="$" locale={locale} />
              </p>
            </div>
            <div role="tablist" aria-label={t.grafico} className="bg-k-fondo-2 flex rounded-full p-1">
              {PERIODOS.map((p) => (
                <button
                  key={p}
                  type="button"
                  role="tab"
                  aria-selected={p === periodo}
                  onClick={() => {
                    setPeriodo(p);
                    setEncima(null);
                  }}
                  className="relative rounded-full px-4 py-1.5 text-sm"
                >
                  {p === periodo && (
                    <motion.span
                      layoutId="demo-periodo"
                      className="absolute inset-0 rounded-full bg-white shadow-sm"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className={`relative ${p === periodo ? "font-semibold" : "text-k-tinta-3"}`}>
                    {textos.panel.periodos[p]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div
            className="relative mt-8 flex h-64 items-end gap-1.5 sm:gap-3"
            onMouseLeave={() => setEncima(null)}
          >
            {tramos.map((v, i) => {
              const activo = encima === i;
              return (
                <div
                  key={`${periodo}-${i}`}
                  className="relative flex h-full flex-1 flex-col items-center justify-end gap-2"
                  onMouseEnter={() => setEncima(i)}
                >
                  <AnimatePresence>
                    {activo && (
                      <motion.span
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        className="bg-k-tinta absolute z-10 rounded-lg px-2 py-1 text-xs font-medium whitespace-nowrap text-white shadow-lg"
                        style={{ bottom: `calc(${(v / maximo) * 82}% + 2.2rem)` }}
                      >
                        {monto(v, idioma)}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <motion.div
                    className={`w-full rounded-t-xl rounded-b-md transition-[filter] ${
                      activo ? "k-bg-lima" : encima === null ? "k-bg-info" : "k-bg-info opacity-45"
                    }`}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(2, (v / maximo) * 82)}%` }}
                    transition={{ type: "spring", bounce: 0.25, duration: 0.8, delay: i * 0.03 }}
                  />
                  <span className="text-k-tinta-3 text-[0.7rem]">{etiquetas[i]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Simulador */}
        <div className="bg-k-tinta relative overflow-hidden rounded-3xl p-6 text-white shadow-[var(--k-sombra-flotante)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[radial-gradient(closest-side,rgb(182_242_74/0.35),transparent)]"
          />
          <p className="relative inline-flex items-center gap-2 text-sm font-medium">
            <Sparkles className="text-k-lima size-4" aria-hidden="true" />
            {t.simulador}
          </p>
          <label htmlFor={idDeslizador} className="relative mt-6 block text-lg text-white/80">
            {t.simuladorPregunta} <strong className="text-k-lima">{recorte} %</strong>
          </label>
          <input
            id={idDeslizador}
            type="range"
            min={0}
            max={50}
            step={5}
            value={recorte}
            onChange={(e) => setRecorte(Number(e.target.value))}
            className="relative mt-4 w-full accent-[#b6f24a]"
          />
          <dl className="relative mt-8 grid gap-3">
            {[
              { e: t.mensual, v: mensual },
              { e: t.anual, v: anual },
              { e: t.cincoAnios, v: cincoAnios, destacado: true },
            ].map((fila) => (
              <div
                key={fila.e}
                className={`flex items-baseline justify-between rounded-2xl px-4 py-3 ${
                  fila.destacado ? "ring-k-lima/40 bg-white/10 ring-1" : "bg-white/5"
                }`}
              >
                <dt className="text-sm text-white/70">{fila.e}</dt>
                <dd
                  className={`font-semibold tracking-[-0.02em] ${fila.destacado ? "text-k-lima text-3xl" : "text-xl"}`}
                >
                  <Contador valor={fila.v / 100} decimales={2} prefijo="$" locale={locale} />
                </dd>
              </div>
            ))}
          </dl>
          <motion.div
            className="relative mt-5 h-1.5 overflow-hidden rounded-full bg-white/10"
            aria-hidden="true"
          >
            <motion.div
              className="k-bg-lima h-full rounded-full"
              animate={{ width: `${(recorte / 50) * 100}%` }}
              transition={{ duration: 0.5, ease: SALIDA }}
            />
          </motion.div>
          <p className="relative mt-5 text-xs text-white/55">{t.nota}</p>
        </div>
      </div>
    </section>
  );
}
