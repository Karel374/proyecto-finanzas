"use client";

import { Check, Globe, KeyRound, Lock, MapPin, Receipt, TrendingUp, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { CIFRAS } from "@/lib/landing/cifras";
import type { TextosLanding } from "@/lib/landing/textos";

import { LogoGoogle } from "./boton-entrar";
import { Aparecer, SALIDA, TitularAnimado } from "./movimiento";

const DURACION_MS = 4500;

const ESCENAS: {
  izquierda: LucideIcon | "google";
  centro: LucideIcon;
  derecha: LucideIcon;
  tono: string;
  chip: string[];
}[] = [
  {
    izquierda: "google",
    centro: KeyRound,
    derecha: Lock,
    tono: "k-bg-acero",
    chip: ["Sin contraseñas", "No passwords"],
  },
  {
    izquierda: MapPin,
    centro: Globe,
    derecha: Check,
    tono: "k-bg-info",
    chip: ["Ecuador listo", "Ecuador ready"],
  },
  {
    izquierda: Receipt,
    centro: TrendingUp,
    derecha: Check,
    tono: "k-bg-lima",
    chip: ["En 6 segundos", "In 6 seconds"],
  },
];

/** Cómo funciona: pestañas Paso 01, 02 y 03 que avanzan solas, con su ilustración animada. */
export function Pasos({ textos, idioma }: { textos: TextosLanding; idioma: "es" | "en" }) {
  const t = textos.pasos;
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "-20% 0px" });
  const reducir = useReducedMotion();
  const [activo, setActivo] = useState(0);
  const [vuelta, setVuelta] = useState(0);

  useEffect(() => {
    if (!visible || reducir) return;
    const id = window.setTimeout(() => setActivo((a) => (a + 1) % t.items.length), DURACION_MS);
    return () => window.clearTimeout(id);
  }, [visible, reducir, activo, vuelta, t.items.length]);

  const escena = ESCENAS[activo];
  const Centro = escena.centro;
  const Derecha = escena.derecha;
  const Izquierda = escena.izquierda;

  return (
    <section
      id="como-funciona"
      aria-label={t.titulo}
      className="mx-auto max-w-6xl scroll-mt-28 px-4 py-28 sm:px-6"
    >
      <div ref={ref} className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <span className="bg-k-fondo-2 text-k-tinta-2 inline-block rounded-full px-4 py-2 text-sm">
            {t.rotulo}
          </span>
          <TitularAnimado texto={t.titulo} className="mt-5 text-[clamp(2.4rem,5vw,4rem)]" />
          <p className="text-k-tinta-2 mt-5 max-w-md text-lg">{t.bajada}</p>
          <dl className="mt-12 grid grid-cols-2 gap-8">
            {[
              { v: `${CIFRAS.minutosInicio.valor} min`, e: t.datos[0] },
              { v: "$0", e: t.datos[1] },
            ].map((d) => (
              <Aparecer key={d.e}>
                <dt className="text-[clamp(2.2rem,4vw,3.2rem)] font-semibold tracking-[-0.04em]">{d.v}</dt>
                <dd className="text-k-tinta-2 mt-1">{d.e}</dd>
              </Aparecer>
            ))}
          </dl>
        </div>

        <div>
          <div
            role="tablist"
            aria-label={t.titulo}
            className="mx-auto flex w-fit gap-2 rounded-full bg-white p-1.5"
          >
            {t.items.map((item, i) => (
              <button
                key={item.tab}
                type="button"
                role="tab"
                aria-selected={i === activo}
                onClick={() => {
                  setActivo(i);
                  setVuelta((v) => v + 1);
                }}
                className={`relative overflow-hidden rounded-full px-5 py-2.5 text-[0.95rem] transition-colors ${
                  i === activo
                    ? "bg-k-tinta text-white"
                    : "border-k-linea text-k-tinta-3 hover:text-k-tinta border"
                }`}
              >
                {i === activo && !reducir && visible && (
                  <motion.span
                    key={`${activo}-${vuelta}`}
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 bg-white/15"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: DURACION_MS / 1000, ease: "linear" }}
                  />
                )}
                <span className="relative">{item.tab}</span>
              </button>
            ))}
          </div>

          <div className="border-k-linea mt-6 rounded-[32px] border bg-white p-2.5 shadow-[var(--k-sombra-tarjeta)]">
            <div className="bg-k-fondo-2 relative overflow-hidden rounded-3xl px-6 pt-10 pb-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activo}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: SALIDA }}
                  className="flex flex-col items-center"
                >
                  <div className="relative flex w-full max-w-md items-center justify-between">
                    <svg
                      className="absolute inset-x-[12%] top-1/2 h-16 w-[76%] -translate-y-1/2"
                      viewBox="0 0 300 60"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 50 V20 Q0 10 10 10 H120"
                        stroke="#aebccb"
                        strokeWidth="1.5"
                        className="k-hormigas"
                      />
                      <path
                        d="M300 50 V20 Q300 10 290 10 H180"
                        stroke="#aebccb"
                        strokeWidth="1.5"
                        className="k-hormigas"
                      />
                    </svg>
                    {[Izquierda, null, Derecha].map((I, k) =>
                      k === 1 ? (
                        <motion.span
                          key="centro"
                          initial={{ y: 10, rotate: -6 }}
                          animate={{ y: 0, rotate: 0 }}
                          transition={{ type: "spring", bounce: 0.5, duration: 0.9 }}
                          className={`k-icono relative size-28 rounded-[28px] ${escena.tono}`}
                        >
                          <Centro
                            className="relative z-10 size-11 text-white drop-shadow"
                            aria-hidden="true"
                          />
                        </motion.span>
                      ) : (
                        <span
                          key={k}
                          className="relative grid size-20 place-items-center rounded-full bg-white shadow-[0_0_0_8px_rgb(255_255_255/0.6),0_10px_24px_-10px_rgb(11_21_35/0.25)]"
                        >
                          {I === "google" ? (
                            <span className="scale-150">
                              <LogoGoogle />
                            </span>
                          ) : I ? (
                            <I className="text-k-tinta size-7" aria-hidden="true" />
                          ) : null}
                        </span>
                      ),
                    )}
                  </div>
                  <span className="mt-6 rounded-full bg-white px-4 py-1.5 text-sm font-medium shadow-sm">
                    {escena.chip[idioma === "es" ? 0 : 1]}
                  </span>
                  <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em]">{t.items[activo].titulo}</h3>
                  <p className="text-k-tinta-2 mt-2 max-w-sm text-center">{t.items[activo].cuerpo}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
