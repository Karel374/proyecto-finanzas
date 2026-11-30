"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

import type { TextosLanding } from "@/lib/landing/textos";

import { BotonEnlace } from "./boton";
import { Palabra } from "./marca";
import { SALIDA } from "./movimiento";

/**
 * Navegación flotante en píldora. Al bajar se compacta, y un fondo suave se desliza bajo el enlace
 * de la sección que se está viendo.
 */
export function Navegacion({ textos }: { textos: TextosLanding }) {
  const t = textos.nav;
  const enlaces = [
    { id: "producto", texto: t.producto },
    { id: "como-funciona", texto: t.comoFunciona },
    { id: "precio", texto: t.precio },
    { id: "preguntas", texto: t.preguntas },
  ];
  const { scrollY } = useScroll();
  const [compacta, setCompacta] = useState(false);
  const [activa, setActiva] = useState<string | null>(null);
  const [abierto, setAbierto] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setCompacta(y > 40));

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActiva(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["inicio", "producto", "como-funciona", "precio", "preguntas"]) {
      const el = document.getElementById(id);
      if (el) observador.observe(el);
    }
    return () => observador.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5">
      <motion.nav
        aria-label="Principal"
        initial={false}
        animate={{ maxWidth: compacta ? 940 : 1080 }}
        transition={{ duration: 0.5, ease: SALIDA }}
        className={`mx-auto flex h-16 items-center gap-2 rounded-full border pr-2 pl-5 backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-500 ${
          compacta
            ? "border-white/80 bg-white/85 shadow-[0_10px_40px_-12px_rgb(11_21_35/0.28)]"
            : "border-white/70 bg-white/65 shadow-[0_4px_24px_-12px_rgb(11_21_35/0.18)]"
        }`}
      >
        <Link href="#inicio" className="mr-4 shrink-0 rounded-md" aria-label="Kanomics">
          <Palabra alto={20} />
        </Link>

        <ul className="mx-auto hidden items-center gap-1 md:flex">
          {enlaces.map((e) => (
            <li key={e.id}>
              <a
                href={`#${e.id}`}
                className="text-k-tinta-2 hover:text-k-tinta relative block rounded-full px-4 py-2 text-[0.92rem] transition-colors"
              >
                {activa === e.id && (
                  <motion.span
                    layoutId="nav-activa"
                    className="bg-k-fondo-3 absolute inset-0 rounded-full"
                    transition={{ type: "spring", bounce: 0.18, duration: 0.55 }}
                  />
                )}
                <span className={`relative ${activa === e.id ? "text-k-tinta font-medium" : ""}`}>
                  {e.texto}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <Link
          href={t.otroIdiomaHref}
          hrefLang={t.otroIdioma.toLowerCase()}
          aria-label={t.otroIdiomaNombre}
          className="text-k-tinta-2 hover:text-k-tinta ml-auto rounded-full px-3 py-2 text-[0.8rem] font-semibold md:ml-0"
        >
          {t.otroIdioma}
        </Link>
        <BotonEnlace href="/ingresar" variante="tinta" className="hidden sm:inline-flex">
          {t.entrar}
        </BotonEnlace>
        <button
          type="button"
          onClick={() => setAbierto((a) => !a)}
          aria-expanded={abierto}
          aria-label={abierto ? t.cerrar : t.menu}
          className="bg-k-tinta grid size-11 place-items-center rounded-full text-white md:hidden"
        >
          {abierto ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </motion.nav>

      <AnimatePresence>
        {abierto && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: SALIDA }}
            className="border-k-linea mx-auto mt-2 max-w-[1080px] origin-top rounded-3xl border bg-white p-3 shadow-xl md:hidden"
          >
            <ul className="grid">
              {enlaces.map((e) => (
                <li key={e.id}>
                  <a
                    href={`#${e.id}`}
                    onClick={() => setAbierto(false)}
                    className="hover:bg-k-fondo-2 block rounded-2xl px-4 py-3 text-base font-medium"
                  >
                    {e.texto}
                  </a>
                </li>
              ))}
            </ul>
            <BotonEnlace href="/ingresar" variante="tinta" className="mt-2 w-full justify-between">
              {t.entrar}
            </BotonEnlace>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
