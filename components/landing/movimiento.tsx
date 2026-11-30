"use client";

import Lenis from "lenis";
import { animate, motion, MotionConfig, useInView, useReducedMotion } from "motion/react";
import { Fragment, type ReactNode, useEffect, useRef, useState } from "react";

/** Curva de salida de toda la landing: rápida al empezar, suave al llegar. */
export const SALIDA = [0.22, 1, 0.36, 1] as const;

/** Instancia activa de Lenis, para mover el scroll desde los componentes. */
let lenisActivo: Lenis | null = null;

/** Lleva el scroll a una altura, suave si Lenis está activo. */
export function irA(y: number) {
  if (lenisActivo) lenisActivo.scrollTo(y, { duration: 1.2 });
  else window.scrollTo({ top: y });
}

/** Motion respeta "reducir movimiento": sin desplazamientos, solo cambios de opacidad. */
export function ConfigMovimiento({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Scroll suave con Lenis. Con "reducir movimiento" no se activa. */
export function ScrollSuave() {
  const reducir = useReducedMotion();
  useEffect(() => {
    if (reducir) return;
    const lenis = new Lenis({ anchors: { offset: -80 }, lerp: 0.1 });
    lenisActivo = lenis;
    let cuadro = 0;
    const bucle = (t: number) => {
      lenis.raf(t);
      cuadro = requestAnimationFrame(bucle);
    };
    cuadro = requestAnimationFrame(bucle);
    return () => {
      cancelAnimationFrame(cuadro);
      lenis.destroy();
      lenisActivo = null;
    };
  }, [reducir]);
  return null;
}

/** Aparición al entrar en pantalla: sube un poco y se aclara. */
export function Aparecer({
  children,
  retraso = 0,
  className = "",
  y = 28,
}: {
  children: ReactNode;
  retraso?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={`motion-reduce:!transform-none motion-reduce:!opacity-100 ${className}`}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.9, delay: retraso, ease: SALIDA }}
    >
      {children}
    </motion.div>
  );
}

/** Titular que entra palabra por palabra. El texto completo queda para lectores de pantalla. */
export function TitularAnimado({
  texto,
  como: Etiqueta = "h2",
  className = "",
}: {
  texto: string;
  como?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const palabras = texto.split(" ");
  return (
    <Etiqueta className={`k-titular ${className}`} aria-label={texto}>
      {palabras.map((palabra, i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.1em] align-top">
            <motion.span
              className="inline-block motion-reduce:!transform-none"
              initial={{ y: "105%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.85, delay: i * 0.06, ease: SALIDA }}
            >
              {palabra}
            </motion.span>
          </span>
          {i < palabras.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Etiqueta>
  );
}

/** Contador que sube hasta su valor la primera vez que se ve. */
export function Contador({
  valor,
  decimales = 0,
  prefijo = "",
  sufijo = "",
  locale,
  className = "",
}: {
  valor: number;
  decimales?: number;
  prefijo?: string;
  sufijo?: string;
  locale: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visto = useInView(ref, { once: true, margin: "-10% 0px" });
  const reducir = useReducedMotion();
  const formato = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  });
  const [mostrado, setMostrado] = useState(valor);
  // Desde dónde sigue contando: 0 la primera vez, luego el último valor mostrado.
  const desde = useRef(0);

  useEffect(() => {
    if (!visto || reducir) return;
    const control = animate(desde.current, valor, {
      duration: desde.current === 0 ? 1.6 : 0.8,
      ease: SALIDA,
      onUpdate: (v) => {
        desde.current = v;
        setMostrado(v);
      },
    });
    return () => control.stop();
  }, [visto, reducir, valor]);

  return (
    <span ref={ref} className={`k-cifra ${className}`}>
      {prefijo}
      {/* Con "reducir movimiento" o antes de verse, el valor final, sin animar. */}
      {formato.format(visto && !reducir ? mostrado : valor)}
      {sufijo}
    </span>
  );
}
