"use client";

import { ChartColumn, Landmark, Plus, Receipt, Target, Wallet, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";

import { monto } from "@/lib/landing/datos-ejemplo";
import type { Idioma, TextosLanding } from "@/lib/landing/textos";

import { DEGRADADOS } from "./graficos";
import { irA, SALIDA, TitularAnimado } from "./movimiento";

const ICONOS: LucideIcon[] = [Receipt, Wallet, ChartColumn, Target, ChartColumn];
const TONOS = ["k-bg-lima", "k-bg-info", "k-bg-alerta", "k-bg-ingreso", "k-bg-acero"];

type Props = { textos: TextosLanding; idioma: Idioma };

function PantallaRegistro({ textos, idioma }: Props) {
  const p = textos.recorrido.pantallas;
  return (
    <div className="grid gap-4">
      <div className="bg-k-fondo-2 rounded-2xl p-5">
        <p className="text-k-tinta-3 text-xs">{p.monto}</p>
        <p className="mt-1 text-5xl font-semibold tracking-[-0.04em]">
          {monto(1_250, idioma)}
          <span
            className="k-cursor bg-k-tinta ml-1 inline-block h-10 w-0.5 translate-y-1"
            aria-hidden="true"
          />
        </p>
      </div>
      <div>
        <p className="text-k-tinta-3 mb-2 text-xs">{p.categoria}</p>
        <div className="flex flex-wrap gap-2">
          {p.categorias.map((c, i) => (
            <span
              key={c}
              className={`rounded-full px-3.5 py-1.5 text-sm ${i === 0 ? "k-bg-lima text-k-tinta font-semibold shadow-sm" : "border-k-linea text-k-tinta-2 border"}`}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
      <div className="border-k-linea flex items-center justify-between rounded-2xl border px-4 py-3 text-sm">
        <span className="text-k-tinta-3">{p.cuenta}</span>
        <span className="font-medium">{p.efectivo}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="bg-k-tinta inline-flex h-11 items-center rounded-full px-6 text-sm font-semibold text-white">
          {p.guardar}
        </span>
        <motion.span
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.5, ease: SALIDA }}
          className="k-chip-ingreso rounded-full px-3 py-1.5 text-xs font-semibold"
        >
          ✓ {p.guardado}
        </motion.span>
      </div>
    </div>
  );
}

function PantallaCuentas({ textos, idioma }: Props) {
  const p = textos.recorrido.pantallas;
  const filas = textos.bento.cuentas.filas;
  const total = filas.reduce((a, [, v]) => a + v, 0);
  return (
    <div className="grid gap-1">
      {filas.map(([nombre, centavos], i) => (
        <motion.div
          key={nombre}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.5, ease: SALIDA }}
          className="border-k-linea flex items-center gap-4 border-b py-4"
        >
          <span className={`k-icono size-11 ${["k-bg-info", "k-bg-ingreso", "k-bg-gasto"][i]}`}>
            {i === 0 ? (
              <Landmark className="relative z-10 size-5" aria-hidden="true" />
            ) : (
              <Wallet className="relative z-10 size-5" aria-hidden="true" />
            )}
          </span>
          <span>
            <span className="block font-medium">{nombre}</span>
            <span className="text-k-tinta-3 block text-xs">•••• {[4021, 7730, 1198][i]}</span>
          </span>
          <span
            className={`ml-auto text-lg font-semibold tracking-[-0.02em] ${centavos < 0 ? "text-k-gasto" : ""}`}
          >
            {monto(centavos * 10, idioma)}
          </span>
        </motion.div>
      ))}
      <div className="text-k-tinta-3 flex items-center gap-4 py-4">
        <span className="border-k-linea-fuerte grid size-11 place-items-center rounded-full border border-dashed">
          <Plus className="size-4" aria-hidden="true" />
        </span>
        {p.agregarCuenta}
        <span className="ml-auto text-sm">
          {p.totalCuentas}: <strong className="text-k-tinta">{monto(total * 10, idioma)}</strong>
        </span>
      </div>
    </div>
  );
}

function PantallaPresupuestos({ textos }: Props) {
  const p = textos.recorrido.pantallas;
  return (
    <div className="grid gap-5">
      {textos.bento.presupuestos.filas.map(([nombre, pct], i) => {
        const estado = pct >= 100 ? "pasado" : pct >= 80 ? "cerca" : "ok";
        const tono = estado === "pasado" ? "gasto" : estado === "cerca" ? "alerta" : "ingreso";
        return (
          <div key={nombre}>
            <div className="mb-2 flex items-center justify-between">
              <span className="font-medium">{nombre}</span>
              <span className={`k-chip-${tono} rounded-full px-2.5 py-1 text-xs font-semibold`}>
                {pct} % · {p.estados[estado]}
              </span>
            </div>
            <div className="bg-k-fondo-3 h-3 overflow-hidden rounded-full">
              <motion.div
                className={`k-bg-${tono} h-full rounded-full`}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(pct, 100)}%` }}
                transition={{ delay: 0.15 + i * 0.1, duration: 1, ease: SALIDA }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PantallaMetas({ textos }: Props) {
  const p = textos.recorrido.pantallas;
  const tonos = ["lima", "info", "ingreso"] as const;
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {p.metas.map(([nombre, pct], i) => {
        const r = 34;
        const c = 2 * Math.PI * r;
        return (
          <div key={nombre} className="bg-k-fondo-2 rounded-2xl p-4 text-center">
            <svg viewBox="0 0 80 80" className="mx-auto size-24 -rotate-90" aria-hidden="true">
              <defs>
                <linearGradient id={`meta-${i}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor={DEGRADADOS[tonos[i]][0]} />
                  <stop offset="1" stopColor={DEGRADADOS[tonos[i]][1]} />
                </linearGradient>
              </defs>
              <circle cx="40" cy="40" r={r} fill="none" stroke="#e5eaf0" strokeWidth="8" />
              <motion.circle
                cx="40"
                cy="40"
                r={r}
                fill="none"
                stroke={`url(#meta-${i})`}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={c}
                initial={{ strokeDashoffset: c }}
                animate={{ strokeDashoffset: c * (1 - pct / 100) }}
                transition={{ delay: 0.1 + i * 0.12, duration: 1.2, ease: SALIDA }}
              />
            </svg>
            <p className="-mt-[3.9rem] mb-9 text-lg font-semibold">{pct} %</p>
            <p className="text-sm font-medium">{nombre}</p>
            <p className="text-k-tinta-3 mt-1 text-xs">
              {p.fecha}: {p.fechas[i]}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function PantallaAnalisis({ textos }: Props) {
  const p = textos.recorrido.pantallas;
  const valores = [9, 11, 8, 12, 14, 17];
  return (
    <div>
      <div className="flex h-48 items-end gap-3">
        {valores.map((v, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-k-tinta-2 text-xs font-medium">{v} %</span>
            <motion.div
              className={`w-full rounded-xl ${i === valores.length - 2 ? "k-bg-lima" : "k-bg-info opacity-70"}`}
              initial={{ height: 0 }}
              animate={{ height: `${v * 8}px` }}
              transition={{ delay: i * 0.07, duration: 0.9, ease: SALIDA }}
            />
            <span className="text-k-tinta-3 text-xs">{p.meses[i]}</span>
          </div>
        ))}
      </div>
      <p className="bg-k-lima-suave text-k-lima-texto mt-5 rounded-2xl px-4 py-3 text-sm">{p.insight}</p>
    </div>
  );
}

const PANTALLAS = [PantallaRegistro, PantallaCuentas, PantallaPresupuestos, PantallaMetas, PantallaAnalisis];

/**
 * Recorrido fijo (sección 3): a la izquierda la lista que se marca sola; a la derecha un panel
 * que se queda quieto y cambia de pantalla con el scroll.
 */
export function Recorrido({ textos, idioma }: Props) {
  const t = textos.recorrido;
  const ref = useRef<HTMLElement>(null);
  const [activo, setActivo] = useState(0);
  const n = t.pasos.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setActivo(Math.min(n - 1, Math.max(0, Math.floor(v * n)))),
  );

  function ir(i: number) {
    const el = ref.current;
    if (!el) return;
    const inicio = el.getBoundingClientRect().top + window.scrollY;
    const recorrido = el.offsetHeight - window.innerHeight;
    irA(inicio + ((i + 0.5) / n) * recorrido);
  }

  const Pantalla = PANTALLAS[activo];
  const Icono = ICONOS[activo];

  return (
    <section
      ref={ref}
      id="recorrido"
      aria-label={t.titulo}
      style={{ height: `${n * 75 + 60}vh` }}
      className="relative"
    >
      <div className="sticky top-0 flex h-svh items-center">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[320px_1fr] lg:gap-16">
          <div className="flex min-w-0 flex-col justify-center">
            <p className="k-rotulo text-k-tinta-3">{t.rotulo}</p>
            <TitularAnimado texto={t.titulo} className="mt-3 text-[clamp(2rem,3.6vw,3rem)]" />
            <ol className="border-k-linea mt-8 hidden border-l lg:block">
              {t.pasos.map((paso, i) => (
                <li key={paso.nombre} className="relative">
                  {i === activo && (
                    <motion.span
                      layoutId="recorrido-barra"
                      className="bg-k-tinta absolute top-0 -left-px h-full w-[3px] rounded-full"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => ir(i)}
                    aria-current={i === activo ? "step" : undefined}
                    className={`block w-full py-3 pl-6 text-left text-lg transition-colors duration-300 ${
                      i === activo ? "text-k-tinta font-medium" : "text-k-tinta-3 hover:text-k-tinta-2"
                    }`}
                  >
                    {paso.titulo}
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex gap-2 overflow-x-auto lg:hidden">
              {t.pasos.map((paso, i) => (
                <button
                  key={paso.nombre}
                  type="button"
                  onClick={() => ir(i)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm ${
                    i === activo ? "bg-k-tinta text-white" : "bg-k-fondo-2 text-k-tinta-2"
                  }`}
                >
                  {paso.nombre}
                </button>
              ))}
            </div>
          </div>

          <div className="border-k-linea bg-k-fondo-2 min-w-0 rounded-[32px] border p-3 shadow-[var(--k-sombra-tarjeta)] sm:p-5">
            <div className="flex items-center gap-4 px-2 pt-1 pb-4 sm:px-3">
              <span className={`k-icono size-12 ${TONOS[activo]}`}>
                <Icono className="relative z-10 size-5 text-white" aria-hidden="true" />
              </span>
              <AnimatePresence mode="wait">
                <motion.h3
                  key={activo}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: SALIDA }}
                  className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl"
                >
                  {t.pasos[activo].titulo}
                </motion.h3>
              </AnimatePresence>
            </div>
            <div className="border-k-linea relative min-h-[360px] overflow-hidden rounded-3xl border bg-white p-5 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activo}
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: SALIDA }}
                >
                  <Pantalla textos={textos} idioma={idioma} />
                </motion.div>
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={activo}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-k-tinta-2 px-3 pt-4 pb-1 text-base sm:text-lg"
              >
                {t.pasos[activo].cuerpo}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
