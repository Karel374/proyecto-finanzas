"use client";

import { motion, useReducedMotion } from "motion/react";
import { type ReactNode, useId } from "react";

import type { Tono } from "@/lib/landing/datos-ejemplo";

import { SALIDA } from "./movimiento";

/** Degradado de cada tono (sección 3): nunca colores enteros. */
export const DEGRADADOS: Record<Tono, [string, string]> = {
  lima: ["#ecff8a", "#86d92f"],
  ingreso: ["#8fe8c0", "#3cc48a"],
  gasto: ["#ffa3ae", "#f2607a"],
  alerta: ["#ffc98a", "#ff9a4a"],
  info: ["#7fddf0", "#3ba7e8"],
  acero: ["#c3cfdc", "#8fa3b7"],
};

/** Curva suave que pasa por todos los puntos (Catmull-Rom a Bézier). */
function curva(puntos: [number, number][]): string {
  if (puntos.length < 2) return "";
  let d = `M${puntos[0][0]},${puntos[0][1]}`;
  for (let i = 0; i < puntos.length - 1; i++) {
    const p0 = puntos[i - 1] ?? puntos[i];
    const p1 = puntos[i];
    const p2 = puntos[i + 1];
    const p3 = puntos[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

export interface SerieArea {
  valores: number[];
  tono: Tono;
  nombre: string;
}

/** Puntos de una serie dentro del lienzo, con el máximo común a todas. */
export function puntosDe(valores: number[], maximo: number, ancho: number, alto: number, margen = 8) {
  const paso = valores.length > 1 ? ancho / (valores.length - 1) : 0;
  return valores.map(
    (v, i) => [i * paso, margen + (alto - 2 * margen) * (1 - v / (maximo || 1))] as [number, number],
  );
}

/** Gráfico de área: las líneas se dibujan al aparecer y el relleno cae en degradado. */
export function GraficoArea({
  series,
  ancho = 600,
  alto = 200,
  cursor,
  children,
  className = "",
}: {
  series: SerieArea[];
  ancho?: number;
  alto?: number;
  /** Índice del punto marcado por el cursor. */
  cursor?: number;
  children?: ReactNode;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const reducir = useReducedMotion();
  const maximo = Math.max(...series.flatMap((s) => s.valores)) * 1.08;
  const n = series[0]?.valores.length ?? 0;
  const xCursor = cursor !== undefined && n > 1 ? (cursor * ancho) / (n - 1) : null;

  return (
    <svg
      viewBox={`0 0 ${ancho} ${alto}`}
      className={className}
      preserveAspectRatio="none"
      role="presentation"
    >
      <defs>
        {series.map((s, i) => (
          <linearGradient key={i} id={`${id}-r${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={DEGRADADOS[s.tono][1]} stopOpacity="0.28" />
            <stop offset="1" stopColor={DEGRADADOS[s.tono][0]} stopOpacity="0" />
          </linearGradient>
        ))}
        {series.map((s, i) => (
          <linearGradient key={`l${i}`} id={`${id}-l${i}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={DEGRADADOS[s.tono][0]} />
            <stop offset="1" stopColor={DEGRADADOS[s.tono][1]} />
          </linearGradient>
        ))}
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={ancho} y1={alto * f} y2={alto * f} stroke="#e5eaf0" strokeDasharray="3 5" />
      ))}
      {xCursor !== null && (
        <motion.rect
          y="0"
          width="34"
          height={alto}
          rx="10"
          animate={{ x: xCursor - 17 }}
          transition={{ duration: reducir ? 0 : 0.7, ease: SALIDA }}
          style={{ fill: "rgb(182 242 74 / 0.22)" }}
        />
      )}
      {series.map((s, i) => {
        const pts = puntosDe(s.valores, maximo, ancho, alto);
        const linea = curva(pts);
        const area = `${linea} L${ancho},${alto} L0,${alto} Z`;
        return (
          <g key={`${s.nombre}-${s.valores.join(",")}`}>
            <motion.path
              d={area}
              fill={`url(#${id}-r${i})`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            />
            <motion.path
              d={linea}
              fill="none"
              stroke={`url(#${id}-l${i})`}
              strokeWidth="2.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease: SALIDA, delay: i * 0.15 }}
            />
          </g>
        );
      })}
      {children}
    </svg>
  );
}

export interface Segmento {
  valor: number;
  tono: Tono;
}

/** Anillo con arcos en degradado y una separación blanca entre ellos. */
export function Anillo({
  segmentos,
  tam = 180,
  grosor = 26,
  children,
}: {
  segmentos: Segmento[];
  tam?: number;
  grosor?: number;
  children?: ReactNode;
}) {
  const id = useId().replace(/:/g, "");
  const reducir = useReducedMotion();
  const r = (tam - grosor) / 2;
  const c = 2 * Math.PI * r;
  const total = segmentos.reduce((a, s) => a + s.valor, 0) || 1;
  const hueco = 3;
  const inicios = segmentos.map((_, i) =>
    segmentos.slice(0, i).reduce((a, s) => a + (s.valor / total) * c, 0),
  );

  return (
    <div className="relative" style={{ width: tam, height: tam }}>
      <svg viewBox={`0 0 ${tam} ${tam}`} className="size-full -rotate-90" role="presentation">
        <defs>
          {segmentos.map((s, i) => (
            <linearGradient key={i} id={`${id}-a${i}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={DEGRADADOS[s.tono][0]} />
              <stop offset="1" stopColor={DEGRADADOS[s.tono][1]} />
            </linearGradient>
          ))}
        </defs>
        <circle cx={tam / 2} cy={tam / 2} r={r} fill="none" stroke="#f1f4f8" strokeWidth={grosor} />
        {segmentos.map((s, i) => {
          const largo = Math.max(0, (s.valor / total) * c - hueco);
          const inicio = inicios[i];
          return (
            <motion.circle
              key={i}
              cx={tam / 2}
              cy={tam / 2}
              r={r}
              fill="none"
              stroke={`url(#${id}-a${i})`}
              strokeWidth={grosor}
              strokeLinecap="butt"
              initial={{ strokeDasharray: `0 ${c}`, strokeDashoffset: -inicio }}
              animate={{ strokeDasharray: `${largo} ${c}`, strokeDashoffset: -inicio }}
              transition={{ duration: reducir ? 0 : 1.1, ease: SALIDA, delay: reducir ? 0 : i * 0.08 }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}
