import Link from "next/link";
import type { ReactNode } from "react";

export type VarianteBoton = "tinta" | "acero" | "blanco" | "lima";

const TAMANOS = {
  md: "h-12 pl-5 pr-2 text-[0.95rem]",
  lg: "h-14 pl-7 pr-2.5 text-base",
  sinFlecha: "h-12 px-6 text-[0.95rem]",
} as const;

/** Clases de un botón estilo Apple (sección 3, "Botones"). */
export function claseBoton(variante: VarianteBoton, tam: keyof typeof TAMANOS = "md"): string {
  return `k-boton k-boton-${variante} ${TAMANOS[tam]}`;
}

/** Flecha dentro de un círculo, que se desliza al pasar el mouse. */
export function Flecha() {
  return (
    <span className="k-boton-flecha" aria-hidden="true">
      <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 8h9.5M8.5 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Enlace con forma de botón. Las anclas internas (#) se suavizan con Lenis. */
export function BotonEnlace({
  href,
  variante = "tinta",
  tam = "md",
  flecha = true,
  className = "",
  children,
}: {
  href: string;
  variante?: VarianteBoton;
  tam?: "md" | "lg";
  flecha?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const clase = `${claseBoton(variante, flecha ? tam : "sinFlecha")} ${className}`;
  const contenido = (
    <>
      <span>{children}</span>
      {flecha && <Flecha />}
    </>
  );
  return href.startsWith("#") ? (
    <a href={href} className={clase}>
      {contenido}
    </a>
  ) : (
    <Link href={href} className={clase}>
      {contenido}
    </Link>
  );
}
