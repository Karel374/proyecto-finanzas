import {
  ArrowUpRight,
  Briefcase,
  CalendarDays,
  ChartColumn,
  ChartLine,
  ChartPie,
  Check,
  CodeXml,
  Database,
  EyeOff,
  GraduationCap,
  HandCoins,
  Landmark,
  Laptop,
  Lightbulb,
  Lock,
  Percent,
  PiggyBank,
  Receipt,
  Repeat,
  Rocket,
  ShieldCheck,
  Target,
  TrendingDown,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { CIFRAS, type ClaveCifra } from "@/lib/landing/cifras";
import { monto } from "@/lib/landing/datos-ejemplo";
import { type Idioma, REPOSITORIO, type TextosLanding } from "@/lib/landing/textos";

import { BotonEnlace } from "./boton";
import { BotonEntrar } from "./boton-entrar";
import { Acordeon, RegistroTecleado } from "./interactivos";
import { Icono, Palabra } from "./marca";
import { Aparecer, Contador, TitularAnimado } from "./movimiento";

type Props = { textos: TextosLanding; idioma: Idioma };

const TONOS = ["k-bg-lima", "k-bg-info", "k-bg-ingreso", "k-bg-alerta", "k-bg-gasto", "k-bg-acero"];
const ICONOS_CINTA: LucideIcon[] = [
  ChartPie,
  Target,
  TrendingDown,
  Landmark,
  ChartLine,
  Percent,
  Repeat,
  ChartColumn,
  CalendarDays,
  HandCoins,
  Rocket,
  Briefcase,
];

function Encabezado({
  rotulo,
  titulo,
  bajada,
  centro = false,
}: {
  rotulo: string;
  titulo: string;
  bajada?: string;
  centro?: boolean;
}) {
  return (
    <div className={centro ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="k-rotulo text-k-tinta-3">{rotulo}</p>
      <TitularAnimado texto={titulo} className="mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)]" />
      {bajada && <p className="text-k-tinta-2 mt-4 text-lg">{bajada}</p>}
    </div>
  );
}

/** Cinta de funciones: dos filas que se desplazan en sentidos opuestos. */
export function Cinta({ textos }: Props) {
  const items = textos.cinta.map((texto, i) => ({
    texto,
    Icono: ICONOS_CINTA[i],
    tono: TONOS[i % TONOS.length],
  }));
  const filas = [items.slice(0, 6), items.slice(6)];
  return (
    <section aria-label={textos.bento.rotulo} className="k-cinta grid gap-3 overflow-hidden py-6">
      {filas.map((fila, f) => (
        <div key={f} className="k-cinta-pista gap-3" data-reversa={f === 1 ? "" : undefined}>
          {[...fila, ...fila, ...fila, ...fila].map((it, i) => (
            <span
              key={i}
              aria-hidden={i >= fila.length ? "true" : undefined}
              className="border-k-linea inline-flex shrink-0 items-center gap-3 rounded-full border bg-white py-2 pr-5 pl-2 text-[0.95rem] font-medium shadow-[var(--k-sombra-tarjeta)]"
            >
              <span className={`k-icono size-9 rounded-full ${it.tono}`}>
                <it.Icono className="relative z-10 size-4" aria-hidden="true" />
              </span>
              {it.texto}
            </span>
          ))}
        </div>
      ))}
    </section>
  );
}

/** Las tres preguntas, cada una con su mini panel. */
export function TresPreguntas({ textos, idioma }: Props) {
  const t = textos.preguntas;
  return (
    <section aria-label={t.titulo} className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Encabezado rotulo={t.rotulo} titulo={t.titulo} centro />
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        <Aparecer className="k-tarjeta flex flex-col p-6">
          <h3 className="text-xl font-semibold tracking-[-0.02em]">{t.items[0].pregunta}</h3>
          <p className="text-k-tinta-2 mt-2">{t.items[0].respuesta}</p>
          <div className="bg-k-fondo-2 mt-auto rounded-2xl p-5 pt-4">
            <p className="text-k-tinta-3 text-xs">{t.quedan}</p>
            <p className="text-4xl font-semibold tracking-[-0.04em]">
              <Contador
                valor={384.25}
                decimales={2}
                prefijo="$"
                locale={idioma === "es" ? "es-EC" : "en-US"}
              />
            </p>
            <p className="text-k-tinta-3 text-xs">{t.diasRestantes}</p>
            <div className="bg-k-fondo-3 mt-3 h-2 overflow-hidden rounded-full">
              <div className="k-bg-ingreso h-full w-[68%] rounded-full" />
            </div>
          </div>
        </Aparecer>
        <Aparecer retraso={0.1} className="k-tarjeta flex flex-col p-6">
          <h3 className="text-xl font-semibold tracking-[-0.02em]">{t.items[1].pregunta}</h3>
          <p className="text-k-tinta-2 mt-2">{t.items[1].respuesta}</p>
          <div className="bg-k-fondo-2 mt-6 grid gap-2.5 rounded-2xl p-5">
            {[
              ["vivienda", 36, "k-bg-info"],
              ["comida", 27, "k-bg-ingreso"],
              ["transporte", 15, "k-bg-alerta"],
              ["ocio", 12, "k-bg-gasto"],
            ].map(([clave, pct, tono]) => (
              <div key={clave} className="grid grid-cols-[5.5rem_1fr_2.5rem] items-center gap-3 text-xs">
                <span className="text-k-tinta-2">{textos.panel.categorias[clave as string]}</span>
                <span className="h-2.5 overflow-hidden rounded-full bg-white">
                  <span
                    className={`block h-full rounded-full ${tono}`}
                    style={{ width: `${(Number(pct) / 36) * 100}%` }}
                  />
                </span>
                <span className="text-right font-medium">{pct} %</span>
              </div>
            ))}
          </div>
        </Aparecer>
        <Aparecer retraso={0.2} className="k-tarjeta flex flex-col p-6">
          <h3 className="text-xl font-semibold tracking-[-0.02em]">{t.items[2].pregunta}</h3>
          <p className="text-k-tinta-2 mt-2">{t.items[2].respuesta}</p>
          <div className="bg-k-tinta mt-auto flex items-center gap-3 rounded-2xl p-4 text-white">
            <span className="k-icono k-bg-lima size-10 shrink-0">
              <Lightbulb className="text-k-tinta relative z-10 size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold">{t.consejo}</span>
              <span className="text-k-lima block text-xs">{t.consejoPorque}</span>
            </span>
          </div>
        </Aparecer>
      </div>
    </section>
  );
}

/** Rejilla de funciones (bento). */
export function Bento({ textos, idioma }: Props) {
  const b = textos.bento;
  return (
    <section
      id="producto"
      aria-label={b.titulo}
      className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24 sm:px-6"
    >
      <Encabezado rotulo={b.rotulo} titulo={b.titulo} bajada={b.bajada} />
      <div className="mt-14 grid gap-5 md:grid-cols-6">
        <Aparecer className="k-tarjeta p-6 md:col-span-3 lg:col-span-2">
          <h3 className="text-xl font-semibold">{b.cuentas.titulo}</h3>
          <p className="text-k-tinta-2 mt-1">{b.cuentas.cuerpo}</p>
          <ul className="mt-5 grid gap-2">
            {b.cuentas.filas.map(([nombre, centavos], i) => (
              <li
                key={nombre}
                className="border-k-linea flex items-center gap-3 rounded-xl border px-3 py-2.5"
              >
                <span className={`k-icono size-8 ${["k-bg-info", "k-bg-ingreso", "k-bg-gasto"][i]}`}>
                  <Wallet className="relative z-10 size-3.5" aria-hidden="true" />
                </span>
                <span className="text-sm">{nombre}</span>
                <span className={`ml-auto text-sm font-semibold ${centavos < 0 ? "text-k-gasto" : ""}`}>
                  {monto(centavos * 10, idioma)}
                </span>
              </li>
            ))}
          </ul>
        </Aparecer>
        <Aparecer retraso={0.08} className="k-tarjeta p-6 md:col-span-3 lg:col-span-2">
          <h3 className="text-xl font-semibold">{b.registro.titulo}</h3>
          <p className="text-k-tinta-2 mt-1">{b.registro.cuerpo}</p>
          <RegistroTecleado textos={textos} />
        </Aparecer>
        <Aparecer
          retraso={0.16}
          className="bg-k-tinta relative overflow-hidden rounded-3xl p-6 text-white md:col-span-6 lg:col-span-2"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full bg-[radial-gradient(closest-side,rgb(182_242_74/0.3),transparent)]"
          />
          <h3 className="relative text-xl font-semibold">{b.recomendacion.titulo}</h3>
          <p className="relative mt-1 text-white/70">{b.recomendacion.cuerpo}</p>
          <div className="relative mt-6 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10 backdrop-blur">
            <p className="flex items-center gap-2 font-semibold">
              <span className="k-pulso k-bg-gasto size-2 rounded-full" aria-hidden="true" />
              {b.recomendacion.aviso}
            </p>
            <p className="mt-2 text-sm text-white/70">{b.recomendacion.porque}</p>
          </div>
        </Aparecer>
        <Aparecer className="k-tarjeta p-6 md:col-span-3">
          <h3 className="text-xl font-semibold">{b.presupuestos.titulo}</h3>
          <p className="text-k-tinta-2 mt-1">{b.presupuestos.cuerpo}</p>
          <div className="mt-5 grid gap-4">
            {b.presupuestos.filas.map(([nombre, pct]) => {
              const tono = pct >= 100 ? "gasto" : pct >= 80 ? "alerta" : "ingreso";
              return (
                <div key={nombre}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span>{nombre}</span>
                    <span className={`k-chip-${tono} rounded-full px-2 text-xs leading-5 font-semibold`}>
                      {pct} %
                    </span>
                  </div>
                  <div className="bg-k-fondo-3 h-2.5 overflow-hidden rounded-full">
                    <div
                      className={`k-bg-${tono} h-full rounded-full`}
                      style={{ width: `${Math.min(pct, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Aparecer>
        <Aparecer retraso={0.08} className="k-tarjeta p-6 md:col-span-3 lg:col-span-1">
          <h3 className="text-xl font-semibold">{b.metas.titulo}</h3>
          <p className="text-k-tinta-2 mt-1 text-sm">{b.metas.cuerpo}</p>
          <div className="mt-5 flex flex-col items-center">
            <svg viewBox="0 0 80 80" className="size-28 -rotate-90" aria-hidden="true">
              <defs>
                <linearGradient id="bento-meta" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ecff8a" />
                  <stop offset="1" stopColor="#86d92f" />
                </linearGradient>
              </defs>
              <circle cx="40" cy="40" r="32" fill="none" stroke="#e5eaf0" strokeWidth="9" />
              <circle
                cx="40"
                cy="40"
                r="32"
                fill="none"
                stroke="url(#bento-meta)"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 32 * 0.64} ${2 * Math.PI * 32}`}
              />
            </svg>
            <p className="-mt-[4.6rem] mb-12 text-xl font-semibold">64 %</p>
            <p className="text-k-tinta-3 text-center text-xs">
              {monto(192_000, idioma, true)} {b.metas.de} {monto(300_000, idioma, true)}
            </p>
          </div>
        </Aparecer>
        <Aparecer retraso={0.16} className="k-tarjeta p-6 md:col-span-6 lg:col-span-2">
          <h3 className="text-xl font-semibold">{b.deudas.titulo}</h3>
          <p className="text-k-tinta-2 mt-1">{b.deudas.cuerpo}</p>
          <div className="mt-5 grid gap-3">
            {[
              { n: b.deudas.avalancha, meses: 14, ancho: "64%", tono: "k-bg-ingreso" },
              { n: b.deudas.bola, meses: 16, ancho: "73%", tono: "k-bg-info" },
            ].map((d) => (
              <div key={d.n} className="bg-k-fondo-2 rounded-xl p-3">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{d.n}</span>
                  <span className="text-k-tinta-2">
                    {b.deudas.salida} <strong className="text-k-tinta">{d.meses}</strong> {b.deudas.meses}
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
                  <div className={`h-full rounded-full ${d.tono}`} style={{ width: d.ancho }} />
                </div>
              </div>
            ))}
          </div>
        </Aparecer>
      </div>
    </section>
  );
}

/** Cifras del producto con contadores (las provisionales viven en lib/landing/cifras.ts). */
export function Cifras({ textos, idioma }: Props) {
  const t = textos.cifras;
  const claves: ClaveCifra[] = [
    "segundosRegistro",
    "reglas",
    "graficos",
    "ahorroExtra",
    "valoracion",
    "costo",
  ];
  const locale = idioma === "es" ? "es-EC" : "en-US";
  return (
    <section aria-label={t.titulo} className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Encabezado rotulo={t.rotulo} titulo={t.titulo} />
      <dl className="border-k-linea mt-14 grid grid-cols-2 border-t md:grid-cols-3">
        {claves.map((clave, i) => {
          const c = CIFRAS[clave];
          return (
            <Aparecer
              key={clave}
              retraso={(i % 3) * 0.08}
              className="border-k-linea flex flex-col-reverse border-b py-8 pr-6 md:[&:not(:nth-child(3n))]:border-r md:[&:not(:nth-child(3n+1))]:pl-8"
            >
              <dt className="text-k-tinta-2 mt-2">{t.items[clave]}</dt>
              <dd className="text-[clamp(2.8rem,5.5vw,4.5rem)] leading-none font-semibold tracking-[-0.05em]">
                <Contador
                  valor={c.valor}
                  decimales={"decimales" in c ? c.decimales : 0}
                  prefijo={"prefijo" in c ? c.prefijo : ""}
                  sufijo={"sufijo" in c ? c.sufijo : ""}
                  locale={locale}
                />
              </dd>
            </Aparecer>
          );
        })}
      </dl>
    </section>
  );
}

/** Privacidad: banda oscura con el ícono de neón. */
export function Privacidad({ textos }: Props) {
  const t = textos.privacidad;
  const iconos: LucideIcon[] = [Database, EyeOff, Lock, CodeXml];
  return (
    <section aria-label={t.titulo} className="px-3 sm:px-5">
      <div className="bg-k-tinta relative mx-auto max-w-7xl overflow-hidden rounded-[40px] px-6 py-24 text-white sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(143_163_183/0.28),transparent)]"
        />
        <div className="relative grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Icono acabado="neon" tam={104} className="drop-shadow-[0_0_40px_rgb(182_242_74/0.35)]" />
            <p className="k-rotulo mt-8 text-white/50">{t.rotulo}</p>
            <TitularAnimado texto={t.titulo} className="mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)]" />
            <p className="mt-4 max-w-md text-lg text-white/70">{t.bajada}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {t.items.map((item, i) => {
              const I = iconos[i];
              return (
                <Aparecer
                  key={item.titulo}
                  retraso={i * 0.08}
                  className="rounded-3xl bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur transition-colors hover:bg-white/[0.08]"
                >
                  <span className="bg-k-lima/15 text-k-lima ring-k-lima/30 grid size-11 place-items-center rounded-2xl ring-1">
                    <I className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{item.titulo}</h3>
                  <p className="mt-1.5 text-white/65">{item.cuerpo}</p>
                </Aparecer>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Para quién: cuatro perfiles con su dato. */
export function ParaQuien({ textos }: Props) {
  const t = textos.paraQuien;
  const iconos: LucideIcon[] = [GraduationCap, Laptop, PiggyBank, TrendingDown];
  return (
    <section aria-label={t.titulo} className="mx-auto max-w-6xl px-4 py-28 sm:px-6">
      <Encabezado rotulo={t.rotulo} titulo={t.titulo} />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.items.map((item, i) => {
          const I = iconos[i];
          return (
            <Aparecer
              key={item.titulo}
              retraso={i * 0.08}
              className="k-tarjeta group flex flex-col p-6 transition-transform duration-500 hover:-translate-y-1"
            >
              <span className={`k-icono size-12 ${TONOS[i]}`}>
                <I className={`relative z-10 size-5 ${i === 0 ? "text-k-tinta" : ""}`} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-lg font-semibold">{item.titulo}</h3>
              <p className="text-k-tinta-2 mt-1">{item.cuerpo}</p>
              <p className="border-k-linea mt-8 border-t pt-5">
                <span className="block text-3xl font-semibold tracking-[-0.04em]">{item.dato}</span>
                <span className="text-k-tinta-3 text-sm">{item.datoTexto}</span>
              </p>
            </Aparecer>
          );
        })}
      </div>
    </section>
  );
}

/** Dónde funciona: el paquete Ecuador. */
export function Pais({ textos }: Props) {
  const t = textos.pais;
  return (
    <section
      aria-label={t.titulo}
      className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2"
    >
      <Encabezado rotulo={t.rotulo} titulo={t.titulo} bajada={t.cuerpo} />
      <Aparecer className="k-tarjeta p-2.5">
        <div className="bg-k-fondo-2 rounded-[20px] p-6">
          <div className="flex items-center gap-3">
            <span
              className="grid size-11 place-items-center overflow-hidden rounded-full shadow-sm"
              aria-hidden="true"
            >
              <svg viewBox="0 0 3 2" className="h-full w-[150%]">
                <rect width="3" height="1" fill="#ffd100" />
                <rect y="1" width="3" height="0.5" fill="#0072ce" />
                <rect y="1.5" width="3" height="0.5" fill="#ef3340" />
              </svg>
            </span>
            <p className="text-xl font-semibold">{t.ecuador}</p>
            <span className="k-chip-ingreso ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
              <span className="k-pulso k-bg-ingreso size-1.5 rounded-full" aria-hidden="true" />
              {t.activo}
            </span>
          </div>
          <dl className="mt-6 grid gap-2">
            {t.datos.map(([e, v]) => (
              <div key={e} className="flex justify-between rounded-xl bg-white px-4 py-3 text-sm">
                <dt className="text-k-tinta-3">{e}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-wrap items-center gap-2 px-4 py-4">
          <span className="text-k-tinta-3 text-sm">{t.proximamente}:</span>
          {t.otros.map((p) => (
            <span
              key={p}
              className="border-k-linea-fuerte text-k-tinta-2 rounded-full border border-dashed px-3 py-1 text-sm"
            >
              {p}
            </span>
          ))}
        </div>
      </Aparecer>
    </section>
  );
}

/** Precio: una sola tarjeta, $0. */
export function Precio({ textos, google }: Props & { google: boolean }) {
  const t = textos.precio;
  return (
    <section id="precio" aria-label={t.titulo} className="mx-auto max-w-6xl scroll-mt-28 px-4 py-24 sm:px-6">
      <Encabezado rotulo={t.rotulo} titulo={t.titulo} centro />
      <Aparecer className="mx-auto mt-14 max-w-xl">
        <div className="border-k-linea relative overflow-hidden rounded-[36px] border bg-white p-2.5 shadow-[var(--k-sombra-flotante)]">
          <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#f5f7fa,#e6ecf3)] p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(182_242_74/0.45),transparent)]"
            />
            <div className="relative flex items-center gap-3">
              <Icono acabado="original" tam={44} />
              <p className="text-lg font-semibold">{t.plan}</p>
            </div>
            <p className="relative mt-8 flex items-end gap-2">
              <span className="text-[5.5rem] leading-none font-semibold tracking-[-0.06em]">$0</span>
              <span className="text-k-tinta-2 mb-3">/ {t.periodo}</span>
            </p>
          </div>
          <ul className="grid gap-3 px-6 pt-7 pb-4 sm:grid-cols-2">
            {t.incluye.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[0.95rem]">
                <span className="k-bg-lima mt-0.5 grid size-5 shrink-0 place-items-center rounded-full">
                  <Check className="text-k-tinta size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="px-6 pt-3 pb-6">
            <BotonEntrar
              google={google}
              textos={textos.hero}
              variante="tinta"
              className="w-full justify-between"
            />
            <p className="text-k-tinta-3 mt-3 text-center text-sm">{t.nota}</p>
          </div>
        </div>
      </Aparecer>
    </section>
  );
}

/** Ficha técnica para reclutadores. */
export function Ficha({ textos }: Props) {
  const t = textos.ficha;
  return (
    <section
      aria-label={t.titulo}
      className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.3fr]"
    >
      <div>
        <Encabezado rotulo={t.rotulo} titulo={t.titulo} />
        <p className="text-k-tinta-2 mt-6">{t.creador}</p>
        <BotonEnlace href={REPOSITORIO} variante="blanco" className="mt-6">
          {t.codigo}
        </BotonEnlace>
      </div>
      <Aparecer>
        <dl className="border-k-linea border-t">
          {t.filas.map(([e, v]) => (
            <div
              key={e}
              className="border-k-linea grid grid-cols-[7rem_1fr] gap-4 border-b py-4 sm:grid-cols-[9rem_1fr]"
            >
              <dt className="k-rotulo text-k-tinta-3 pt-0.5">{e}</dt>
              <dd className="font-[family-name:var(--font-geist-mono)] text-[0.9rem]">{v}</dd>
            </div>
          ))}
        </dl>
      </Aparecer>
    </section>
  );
}

/** Preguntas frecuentes. */
export function Faq({ textos }: Props) {
  const t = textos.faq;
  return (
    <section
      id="preguntas"
      aria-label={t.titulo}
      className="mx-auto grid max-w-6xl scroll-mt-28 gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.5fr]"
    >
      <Encabezado rotulo={t.rotulo} titulo={t.titulo} />
      <Acordeon items={t.items} />
    </section>
  );
}

/** Cierre: banda tinta con brillo lima y la acción principal. */
export function Cierre({ textos, google }: Props & { google: boolean }) {
  const t = textos.cierre;
  return (
    <section aria-label={t.titulo} className="px-3 pt-10 sm:px-5">
      <div className="bg-k-tinta relative mx-auto max-w-7xl overflow-hidden rounded-[40px] px-6 py-24 text-center text-white sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(182_242_74/0.38),rgb(182_242_74/0.08)_55%,transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] [mask-image:radial-gradient(closest-side,#000,transparent)] bg-[size:56px_56px]"
        />
        <div className="relative flex flex-col items-center">
          <span className="k-flota inline-block">
            <Icono acabado="original" tam={88} className="drop-shadow-[0_20px_40px_rgb(182_242_74/0.35)]" />
          </span>
          <TitularAnimado texto={t.titulo} className="mt-8 text-[clamp(2.6rem,6vw,5rem)]" />
          <p className="mt-4 max-w-md text-lg text-white/70">{t.bajada}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <BotonEntrar google={google} textos={textos.hero} variante="lima" />
            <BotonEnlace href="#demo" variante="blanco" tam="lg" flecha={false}>
              {textos.hero.demo}
            </BotonEnlace>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Pie con la palabra gigante recortada en el borde. */
export function Pie({ textos }: Props) {
  const t = textos.pie;
  const n = textos.nav;
  return (
    <footer className="border-k-linea relative mt-24 overflow-hidden border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Palabra alto={26} />
          <p className="text-k-tinta-2 mt-4 max-w-xs">{t.lema}</p>
        </div>
        <nav aria-label={t.producto}>
          <p className="k-rotulo text-k-tinta-3">{t.producto}</p>
          <ul className="mt-4 grid gap-2.5">
            {[
              ["#producto", n.producto],
              ["#como-funciona", n.comoFunciona],
              ["#precio", n.precio],
              ["#preguntas", n.preguntas],
            ].map(([href, texto]) => (
              <li key={href}>
                <a href={href} className="text-k-tinta-2 hover:text-k-tinta">
                  {texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.recursos}>
          <p className="k-rotulo text-k-tinta-3">{t.recursos}</p>
          <ul className="mt-4 grid gap-2.5">
            <li>
              <a
                href={REPOSITORIO}
                className="text-k-tinta-2 hover:text-k-tinta inline-flex items-center gap-1"
              >
                {t.codigo} <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={n.otroIdiomaHref}
                hrefLang={n.otroIdioma.toLowerCase()}
                className="text-k-tinta-2 hover:text-k-tinta"
              >
                {n.otroIdiomaNombre}
              </a>
            </li>
            <li className="text-k-tinta-2 inline-flex items-center gap-2">
              <ShieldCheck className="size-4" aria-hidden="true" />
              {t.hecho}
            </li>
          </ul>
        </nav>
      </div>
      <div className="text-k-tinta-3 mx-auto mt-12 flex max-w-6xl justify-between px-4 text-sm sm:px-6">
        <span>© 2026 {t.derechos}</span>
        <span className="inline-flex items-center gap-1.5">
          <Receipt className="size-3.5" aria-hidden="true" />
          v1.2
        </span>
      </div>
      <div aria-hidden="true" className="mt-8 -mb-[7vw] px-2 opacity-[0.07]">
        <Palabra alto={300} className="h-auto w-full" />
      </div>
    </footer>
  );
}
