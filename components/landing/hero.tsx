"use client";

import { ShieldCheck, Star, Zap } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { type CSSProperties, useRef } from "react";

import { CIFRAS } from "@/lib/landing/cifras";
import { numero } from "@/lib/landing/datos-ejemplo";
import type { Idioma, TextosLanding } from "@/lib/landing/textos";

import { BotonEnlace } from "./boton";
import { BotonEntrar } from "./boton-entrar";
import { Icono } from "./marca";
import { Colina, CordilleraLejana, CordilleraMedia } from "./montanas";
import { SALIDA } from "./movimiento";
import { PanelVivo } from "./panel-vivo";

const NUBES = [
  { top: "9%", left: "-4%", w: 520, h: 150, dur: 70, dx: 120 },
  { top: "22%", left: "62%", w: 620, h: 170, dur: 90, dx: -140 },
  { top: "4%", left: "38%", w: 360, h: 110, dur: 60, dx: 90 },
  { top: "34%", left: "12%", w: 420, h: 120, dur: 80, dx: 100 },
  { top: "30%", left: "80%", w: 380, h: 120, dur: 75, dx: -80 },
];

/**
 * Hero: el titular sobre el cielo y el panel escondido detrás de la cordillera. Al bajar, las
 * colinas se abren y el panel sube hasta quedar completo (sección 3, "Hero").
 */
export function Hero({ textos, idioma, google }: { textos: TextosLanding; idioma: Idioma; google: boolean }) {
  const t = textos.hero;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const tituloY = useTransform(p, [0, 0.4], [0, -220]);
  const tituloOpacidad = useTransform(p, [0, 0.28], [1, 0]);
  const panelY = useTransform(p, [0, 0.72], ["76vh", "7vh"]);
  const panelEscala = useTransform(p, [0, 0.72], [0.88, 1]);
  const lejanaY = useTransform(p, [0, 1], ["0%", "12%"]);
  const mediaY = useTransform(p, [0, 1], ["0%", "22%"]);
  const izquierdaX = useTransform(p, [0, 0.8], ["0%", "-24%"]);
  const derechaX = useTransform(p, [0, 0.8], ["0%", "24%"]);
  const colinasY = useTransform(p, [0, 0.8], ["0%", "26%"]);
  const cieloY = useTransform(p, [0, 1], ["0%", "-8%"]);

  const entrada = (retraso: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: retraso, ease: SALIDA },
  });

  const sellos = [
    {
      icono: Star,
      texto: `${numero(CIFRAS.valoracion.valor, idioma, 1)}/5 ${t.sellos[0]}`,
      color: "text-[#f5a524]",
    },
    { icono: ShieldCheck, texto: t.sellos[1], color: "text-[#3cc48a]" },
    { icono: Zap, texto: `${CIFRAS.segundosRegistro.valor} ${t.sellos[2]}`, color: "text-[#3d6391]" },
  ];

  return (
    <section ref={ref} id="inicio" className="relative h-[270vh] motion-reduce:h-auto">
      <div className="sticky top-0 h-svh overflow-hidden motion-reduce:relative motion-reduce:h-auto motion-reduce:pb-16">
        {/* Cielo */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 -top-[5%] h-[115%] motion-reduce:!transform-none"
          style={{
            y: cieloY,
            background:
              "radial-gradient(60% 45% at 78% 8%, rgb(255 255 255 / 0.85), transparent 70%), linear-gradient(180deg, #86a7cc 0%, #a9c1db 28%, #d1deeb 58%, #eef3f8 82%, #f5f7fa 100%)",
          }}
        />
        <div aria-hidden="true" className="absolute inset-0">
          {NUBES.map((n, i) => (
            <span
              key={i}
              className="k-nube"
              style={
                {
                  top: n.top,
                  left: n.left,
                  width: n.w,
                  height: n.h,
                  "--dur": `${n.dur}s`,
                  "--dx": `${n.dx}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* Cordillera detrás del panel */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[4vh] h-[40vh] motion-reduce:!transform-none"
          style={{ y: lejanaY }}
        >
          <CordilleraLejana className="size-full" />
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[28vh] motion-reduce:!transform-none"
          style={{ y: mediaY }}
        >
          <CordilleraMedia className="size-full" />
        </motion.div>

        {/* Titular */}
        <motion.div
          className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center px-4 pt-[15vh] text-center motion-reduce:!transform-none motion-reduce:!opacity-100 sm:px-6"
          style={{ y: tituloY, opacity: tituloOpacidad }}
        >
          <motion.p
            {...entrada(0)}
            className="text-k-tinta-2 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 py-1 pr-3.5 pl-1 text-[0.8rem] shadow-sm backdrop-blur-md"
          >
            <span className="k-bg-lima text-k-tinta rounded-full px-2 py-0.5 text-[0.7rem] font-semibold">
              {t.chip}
            </span>
            {t.chipTexto}
          </motion.p>
          <h1
            className="k-titular mt-6 text-[clamp(2.9rem,7.2vw,6.6rem)] leading-[0.95] font-semibold tracking-[-0.055em] lg:whitespace-nowrap"
            aria-label={`${t.titulo1} ${t.titulo2}`}
          >
            <motion.span aria-hidden="true" className="inline-block" {...entrada(0.1)}>
              {t.titulo1}
            </motion.span>{" "}
            <motion.span
              aria-hidden="true"
              className="inline-block align-[-0.08em]"
              initial={{ scale: 0.4, rotate: -30, opacity: 0 }}
              animate={{ scale: 1, rotate: -8, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.45, duration: 1.1, delay: 0.35 }}
            >
              <span className="k-flota inline-block drop-shadow-[0_18px_22px_rgb(27_44_65/0.35)]">
                <Icono acabado="medianoche" tam={128} className="h-[0.92em] w-[0.92em]" />
              </span>
            </motion.span>{" "}
            <motion.span aria-hidden="true" className="inline-block" {...entrada(0.2)}>
              {t.titulo2}
            </motion.span>
          </h1>
          <motion.p
            {...entrada(0.35)}
            className="text-k-tinta-2 mt-6 max-w-[38rem] text-[clamp(1rem,1.6vw,1.2rem)] leading-relaxed"
          >
            {t.bajada}
          </motion.p>
          <motion.div {...entrada(0.5)} className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <BotonEntrar google={google} textos={t} variante="acero" />
            <BotonEnlace href="#demo" variante="blanco" tam="lg" flecha={false}>
              {t.demo}
            </BotonEnlace>
          </motion.div>
          <motion.ul
            {...entrada(0.65)}
            className="text-k-tinta-2 mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.88rem]"
          >
            {sellos.map((s, i) => (
              <li key={s.texto} className="inline-flex items-center gap-2">
                {i > 0 && (
                  <span className="bg-k-tinta-3/30 mr-3 hidden h-4 w-px sm:block" aria-hidden="true" />
                )}
                <s.icono
                  className={`size-4 ${s.color}`}
                  fill={i === 0 ? "currentColor" : "none"}
                  aria-hidden="true"
                />
                {s.texto}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* El panel, detrás de las colinas */}
        <motion.div
          className="absolute inset-x-0 top-0 z-10 mx-auto w-[min(1180px,94vw)] origin-top motion-reduce:relative motion-reduce:mt-16 motion-reduce:!transform-none"
          style={{ y: panelY, scale: panelEscala }}
        >
          <PanelVivo textos={textos} idioma={idioma} />
        </motion.div>

        {/* Colinas de primer plano */}
        <div className="motion-reduce:hidden">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 z-20 h-[40vh] w-[58vw] min-w-[380px]"
            style={{ x: izquierdaX, y: colinasY }}
          >
            <Colina lado="izquierda" className="size-full" />
          </motion.div>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 z-20 h-[34vh] w-[56vw] min-w-[360px]"
            style={{ x: derechaX, y: colinasY }}
          >
            <Colina lado="derecha" className="size-full" />
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[14vh] bg-gradient-to-b from-transparent to-white"
          />
        </div>
      </div>
    </section>
  );
}
