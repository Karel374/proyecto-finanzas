"use client";

import {
  ArrowLeftRight,
  Bell,
  Briefcase,
  Bus,
  ChartLine,
  ChartPie,
  Coffee,
  Download,
  HeartPulse,
  Lightbulb,
  LayoutDashboard,
  PiggyBank,
  Pill,
  Plus,
  Receipt,
  Search,
  Target,
  TrendingUp,
  Utensils,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { tasaAhorro } from "@/lib/calculos/ahorro";
import {
  CATEGORIAS,
  FLUJO,
  monto,
  MOVIMIENTOS_VIVOS,
  numero,
  type Periodo,
  RESUMEN,
} from "@/lib/landing/datos-ejemplo";
import type { Idioma, TextosLanding } from "@/lib/landing/textos";

import { Anillo, DEGRADADOS, GraficoArea } from "./graficos";
import { Palabra } from "./marca";
import { Contador, SALIDA } from "./movimiento";

const ICONOS_MENU: LucideIcon[] = [
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  ChartPie,
  Target,
  ChartLine,
  Lightbulb,
];
const ICONOS_MOV: Record<string, LucideIcon> = {
  cafe: Coffee,
  bus: Bus,
  freelance: Briefcase,
  almuerzo: Utensils,
  farmacia: Pill,
};
const CICLO_PERIODOS: Periodo[] = ["mes", "semana", "anio"];
const PASO_MS = 2200;

/** Reloj del panel: avanza solo mientras se ve y nunca con "reducir movimiento". */
function useReloj(activo: boolean) {
  const [tic, setTic] = useState(0);
  useEffect(() => {
    if (!activo) return;
    const id = window.setInterval(() => setTic((t) => t + 1), PASO_MS);
    return () => window.clearInterval(id);
  }, [activo]);
  return tic;
}

function Tarjeta({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`border-k-linea rounded-2xl border bg-white p-4 ${className}`}>{children}</div>;
}

/**
 * Panel de Kanomics con datos de ejemplo. Está vivo: las cifras cuentan, el cursor recorre el
 * gráfico, entran avisos y movimientos, y el período cambia solo.
 */
export function PanelVivo({ textos, idioma }: { textos: TextosLanding; idioma: Idioma }) {
  const t = textos.panel;
  const locale = idioma === "es" ? "es-EC" : "en-US";
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "0px 0px -15% 0px" });
  const reducir = useReducedMotion();
  const tic = useReloj(visible && !reducir);

  const periodo = CICLO_PERIODOS[Math.floor(tic / 6) % CICLO_PERIODOS.length];
  const serie = FLUJO[periodo];
  const cursor = tic % serie.ingresos.length;
  const avisoInicio = Math.floor(tic / 2) % t.listaAvisos.length;
  const avisos = [0, 1, 2].map((k) => {
    const i = (avisoInicio + k) % t.listaAvisos.length;
    return { ...t.listaAvisos[i], clave: Math.floor(tic / 2) - k, i };
  });
  const cuantosMov = Math.floor(tic / 3);
  const movimientos = [0, 1, 2].map((k) => {
    const n = cuantosMov - k;
    const m =
      MOVIMIENTOS_VIVOS[
        ((n % MOVIMIENTOS_VIVOS.length) + MOVIMIENTOS_VIVOS.length) % MOVIMIENTOS_VIVOS.length
      ];
    return { ...m, n };
  });
  const gastadoHoy =
    RESUMEN.gastadoHoy +
    MOVIMIENTOS_VIVOS.slice(0, cuantosMov % (MOVIMIENTOS_VIVOS.length + 1))
      .filter((m) => m.tipo === "GASTO")
      .reduce((a, m) => a + m.centavos, 0);
  const ahorro = tasaAhorro(RESUMEN.ingresosMes, RESUMEN.gastosMes) ?? 0;
  const totalGastos = CATEGORIAS.reduce((a, c) => a + c.centavos, 0);
  const valorCursor = serie.gastos[cursor];

  const kpis = [
    {
      etiqueta: t.kpis.balance,
      icono: Wallet,
      tono: "lima" as const,
      cambio: "+12,4 %",
      valor: RESUMEN.balanceMes / 100,
      pre: "$",
      dec: 2,
    },
    {
      etiqueta: t.kpis.hoy,
      icono: Receipt,
      tono: "gasto" as const,
      cambio: t.enVivo,
      valor: gastadoHoy / 100,
      pre: "$",
      dec: 2,
    },
    {
      etiqueta: t.kpis.ahorro,
      icono: PiggyBank,
      tono: "ingreso" as const,
      cambio: "+3,1",
      valor: ahorro,
      suf: " %",
      dec: 1,
    },
    {
      etiqueta: t.kpis.salud,
      icono: HeartPulse,
      tono: "info" as const,
      cambio: "+6",
      valor: RESUMEN.salud,
      suf: "/100",
      dec: 0,
    },
  ];

  return (
    <div
      ref={ref}
      className="grid gap-3 rounded-[28px] border border-white/70 bg-white/90 p-3 shadow-[0_2px_6px_rgb(11_21_35/0.06),0_40px_80px_-30px_rgb(27_44_65/0.45)] backdrop-blur-xl lg:grid-cols-[208px_1fr]"
    >
      {/* Menú lateral */}
      <aside className="bg-k-tinta hidden flex-col gap-1 rounded-[20px] p-4 text-white lg:flex">
        <div className="mb-5 px-2 pt-1">
          <Palabra variante="blanco" alto={18} />
        </div>
        {t.menu.map((item, i) => {
          const Icono = ICONOS_MENU[i];
          return (
            <span
              key={item}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.82rem] ${
                i === 0 ? "text-k-tinta bg-white font-medium" : "text-white/70"
              }`}
            >
              <Icono className="size-4" aria-hidden="true" />
              {item}
            </span>
          );
        })}
        <div className="mt-auto rounded-2xl bg-white/[0.06] p-3.5 ring-1 ring-white/10">
          <p className="text-[0.72rem] text-white/60">{textos.bento.metas.meta}</p>
          <p className="mt-1 text-sm font-semibold">64 %</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="k-bg-lima h-full w-[64%] rounded-full" />
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col gap-3">
        {/* Barra superior */}
        <div className="bg-k-fondo-2 flex items-center gap-3 rounded-2xl px-4 py-2.5">
          <p className="text-sm font-semibold">{t.titulo}</p>
          <div className="border-k-linea text-k-tinta-3 ml-auto hidden h-8 w-64 items-center gap-2 rounded-lg border bg-white px-3 text-[0.75rem] sm:flex">
            <Search className="size-3.5" aria-hidden="true" />
            {t.buscar}
          </div>
          <span className="relative ml-auto grid size-8 place-items-center rounded-full bg-white sm:ml-0">
            <Bell className="text-k-tinta-2 size-4" aria-hidden="true" />
            <span className="k-bg-gasto absolute -top-0.5 -right-0.5 grid size-4 place-items-center rounded-full text-[0.6rem] font-semibold text-white">
              {(tic % 3) + 1}
            </span>
          </span>
          <span className="k-bg-acero grid size-8 place-items-center rounded-full text-[0.7rem] font-semibold text-white">
            AR
          </span>
        </div>

        {/* Saludo */}
        <div className="flex flex-wrap items-end justify-between gap-3 px-1">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-semibold tracking-[-0.03em] sm:text-2xl">{t.saludo}</h3>
              <span className="k-rotulo bg-k-fondo-2 text-k-tinta-3 rounded-full px-2 py-0.5 text-[0.6rem]">
                {t.ejemplo}
              </span>
            </div>
            <p className="text-k-tinta-2 text-[0.82rem]">{t.resumen}</p>
          </div>
          <div className="flex gap-2">
            <span className="border-k-linea inline-flex h-8 items-center gap-1.5 rounded-full border bg-white px-3 text-[0.75rem] font-medium">
              <Download className="size-3.5" aria-hidden="true" />
              {t.exportar}
            </span>
            <span className="bg-k-tinta inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[0.75rem] font-medium text-white">
              <Plus className="size-3.5" aria-hidden="true" />
              {t.registrar}
            </span>
          </div>
        </div>

        {/* Tarjetas */}
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {kpis.map((k) => (
            <Tarjeta key={k.etiqueta}>
              <div className="flex items-start justify-between">
                <span className={`k-icono k-bg-${k.tono} size-9`}>
                  <k.icono className="relative z-10 size-4" aria-hidden="true" />
                </span>
                <span className="k-chip-ingreso inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.65rem] font-semibold">
                  {k.cambio === t.enVivo ? (
                    <span className="k-pulso k-bg-ingreso size-1.5 rounded-full" aria-hidden="true" />
                  ) : (
                    <TrendingUp className="size-3" aria-hidden="true" />
                  )}
                  {k.cambio}
                </span>
              </div>
              <p className="text-k-tinta-3 mt-4 text-[0.75rem]">{k.etiqueta}</p>
              <p className="mt-0.5 text-xl font-semibold tracking-[-0.03em] sm:text-2xl">
                <Contador valor={k.valor} decimales={k.dec} prefijo={k.pre} sufijo={k.suf} locale={locale} />
              </p>
            </Tarjeta>
          ))}
        </div>

        {/* Flujo y distribución */}
        <div className="grid gap-3 md:grid-cols-[1.7fr_1fr]">
          <Tarjeta className="flex flex-col">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold">{t.flujo}</p>
                <p className="text-k-tinta-3 text-[0.72rem]">{t.flujoNota}</p>
              </div>
              <div className="bg-k-fondo-2 flex gap-1 rounded-full p-1 text-[0.7rem]">
                {(["dia", "semana", "mes", "anio"] as Periodo[]).map((p) => (
                  <span key={p} className="relative px-2.5 py-1">
                    {p === periodo && (
                      <motion.span
                        layoutId="periodo-panel"
                        className="absolute inset-0 rounded-full bg-white shadow-sm"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <span className={`relative ${p === periodo ? "font-semibold" : "text-k-tinta-3"}`}>
                      {t.periodos[p]}
                    </span>
                  </span>
                ))}
              </div>
            </div>
            <div className="text-k-tinta-2 mt-2 flex items-center gap-4 text-[0.7rem]">
              {[
                { n: t.ingresos, tono: "ingreso" as const },
                { n: t.gastos, tono: "gasto" as const },
              ].map((l) => (
                <span key={l.n} className="inline-flex items-center gap-1.5">
                  <span className={`k-bg-${l.tono} size-2 rounded-full`} />
                  {l.n}
                </span>
              ))}
            </div>
            <div className="relative mt-2 h-40 sm:h-48">
              <GraficoArea
                className="size-full"
                cursor={cursor}
                series={[
                  { nombre: "ingresos", valores: serie.ingresos, tono: "ingreso" },
                  { nombre: "gastos", valores: serie.gastos, tono: "gasto" },
                ]}
              />
              <motion.div
                className="bg-k-tinta pointer-events-none absolute top-1 rounded-lg px-2 py-1 text-[0.68rem] font-medium whitespace-nowrap text-white shadow-lg"
                animate={{ left: `${(cursor / (serie.gastos.length - 1)) * 100}%` }}
                transition={{ duration: reducir ? 0 : 0.7, ease: SALIDA }}
                style={{ translateX: "-50%" }}
              >
                {monto(valorCursor, idioma)}
              </motion.div>
            </div>
          </Tarjeta>

          <Tarjeta className="flex flex-col">
            <p className="text-sm font-semibold">{t.distribucion}</p>
            <div className="mt-3 flex flex-1 flex-col items-center justify-center gap-4 sm:flex-row md:flex-col xl:flex-row">
              <Anillo
                segmentos={CATEGORIAS.map((c) => ({ valor: c.centavos, tono: c.tono }))}
                tam={150}
                grosor={22}
              >
                <div>
                  <p className="text-lg font-semibold tracking-[-0.03em]">
                    {monto(totalGastos, idioma, true)}
                  </p>
                  <p className="text-k-tinta-3 text-[0.65rem]">{t.total}</p>
                </div>
              </Anillo>
              <ul className="grid gap-1.5 text-[0.72rem]">
                {CATEGORIAS.map((c) => (
                  <li key={c.clave} className="flex items-center gap-2">
                    <span
                      className="size-2.5 rounded-full"
                      style={{
                        background: `linear-gradient(135deg, ${DEGRADADOS[c.tono][0]}, ${DEGRADADOS[c.tono][1]})`,
                      }}
                    />
                    <span className="text-k-tinta-2">{t.categorias[c.clave]}</span>
                    <span className="ml-auto pl-3 font-medium">
                      {numero((c.centavos / totalGastos) * 100, idioma)} %
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Tarjeta>
        </div>

        {/* Avisos y movimientos en vivo */}
        <div className="hidden gap-3 sm:grid sm:grid-cols-2">
          <Tarjeta>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold">{t.avisos}</p>
              <span className="text-k-tinta-3 inline-flex items-center gap-1.5 text-[0.68rem]">
                <span className="k-pulso k-bg-lima size-1.5 rounded-full" />
                {t.enVivo}
              </span>
            </div>
            <ul className="relative grid h-[9.5rem] content-start gap-2 overflow-hidden">
              <AnimatePresence initial={false} mode="popLayout">
                {avisos.map((a) => (
                  <motion.li
                    key={a.clave}
                    layout
                    initial={{ opacity: 0, y: -16, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ duration: 0.5, ease: SALIDA }}
                    className="bg-k-fondo-2 flex items-center gap-3 rounded-xl px-3 py-2"
                  >
                    <span
                      className={`k-icono size-7 ${["k-bg-gasto", "k-bg-info", "k-bg-alerta", "k-bg-ingreso", "k-bg-acero"][a.i]}`}
                    >
                      <Lightbulb className="relative z-10 size-3.5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[0.75rem] font-medium">{a.titulo}</span>
                      <span className="text-k-tinta-3 block truncate text-[0.66rem]">{a.porque}</span>
                    </span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </Tarjeta>
          <Tarjeta>
            <p className="mb-2 text-sm font-semibold">{t.nuevo}</p>
            <ul className="relative grid h-[9.5rem] content-start gap-2 overflow-hidden">
              <AnimatePresence initial={false} mode="popLayout">
                {movimientos.map((m) => {
                  const Icono = ICONOS_MOV[m.clave];
                  return (
                    <motion.li
                      key={m.n}
                      layout
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.5, ease: SALIDA }}
                      className="border-k-linea flex items-center gap-3 rounded-xl border px-3 py-2"
                    >
                      <span className="bg-k-fondo-2 grid size-7 place-items-center rounded-lg">
                        <Icono className="text-k-tinta-2 size-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-[0.75rem] font-medium">{t.movimientos[m.clave]}</span>
                      <span
                        className={`ml-auto rounded-full px-2 py-0.5 text-[0.7rem] font-semibold ${
                          m.tipo === "GASTO" ? "k-chip-gasto" : "k-chip-ingreso"
                        }`}
                      >
                        {m.tipo === "GASTO" ? "−" : "+"}
                        {monto(m.centavos, idioma)}
                      </span>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </Tarjeta>
        </div>
      </div>
    </div>
  );
}
