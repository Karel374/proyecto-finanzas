"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import type { TextosLanding } from "@/lib/landing/textos";

import { SALIDA } from "./movimiento";

/** Registro que se escribe solo: monto, categoría y "Guardado", en bucle mientras se ve. */
export function RegistroTecleado({ textos }: { textos: TextosLanding }) {
  const r = textos.bento.registro;
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "-10% 0px" });
  const reducir = useReducedMotion();
  const pasosTotales = r.monto.length + 4;
  const [paso, setPaso] = useState(pasosTotales);

  useEffect(() => {
    if (!visible || reducir) return;
    const id = window.setInterval(() => setPaso((p) => (p + 1) % (pasosTotales + 3)), 380);
    return () => window.clearInterval(id);
  }, [visible, reducir, pasosTotales]);

  const escrito = r.monto.slice(0, Math.min(paso, r.monto.length));
  const conCategoria = paso >= r.monto.length + 1;
  const guardado = paso >= r.monto.length + 3;

  return (
    <div ref={ref} className="bg-k-fondo-2 mt-5 rounded-2xl p-4">
      <p className="text-3xl font-semibold tracking-[-0.04em]">
        ${escrito || "0"}
        <span
          className="k-cursor bg-k-tinta ml-0.5 inline-block h-7 w-0.5 translate-y-1"
          aria-hidden="true"
        />
      </p>
      <div className="mt-3 flex h-8 items-center gap-2">
        <AnimatePresence>
          {conCategoria && (
            <motion.span
              key="categoria"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", bounce: 0.4, duration: 0.5 }}
              className="k-bg-lima text-k-tinta rounded-full px-3 py-1 text-xs font-semibold"
            >
              {r.categoria}
            </motion.span>
          )}
          {guardado && (
            <motion.span
              key="guardado"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: SALIDA }}
              className="k-chip-ingreso ml-auto rounded-full px-3 py-1 text-xs font-semibold"
            >
              ✓ {r.guardado}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Preguntas frecuentes en acordeón, con animación de altura. */
export function Acordeon({ items }: { items: { p: string; r: string }[] }) {
  const [abierta, setAbierta] = useState<number | null>(0);
  return (
    <ul className="grid gap-3">
      {items.map((item, i) => {
        const abierto = abierta === i;
        return (
          <li key={item.p} className="k-tarjeta overflow-hidden !rounded-2xl">
            <h3>
              <button
                type="button"
                aria-expanded={abierto}
                onClick={() => setAbierta(abierto ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-medium"
              >
                {item.p}
                <motion.span
                  animate={{ rotate: abierto ? 45 : 0 }}
                  transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
                  className={`grid size-8 shrink-0 place-items-center rounded-full ${abierto ? "bg-k-tinta text-white" : "bg-k-fondo-2"}`}
                >
                  <Plus className="size-4" aria-hidden="true" />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {abierto && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: SALIDA }}
                >
                  <p className="text-k-tinta-2 px-6 pb-6">{item.r}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
