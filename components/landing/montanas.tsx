/**
 * Cordillera del hero (sección 3): capas en SVG propio con perspectiva atmosférica.
 * Las lejanas son más claras y azuladas; el volcán nevado es un guiño a los Andes.
 */

export function CordilleraLejana({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 500" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cl-roca" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b8c8d9" />
          <stop offset="0.6" stopColor="#d6e0ea" />
          <stop offset="1" stopColor="#e9eff5" />
        </linearGradient>
        <linearGradient id="cl-nieve" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dfe8f1" />
        </linearGradient>
        <linearGradient id="cl-sombra" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8fa3b7" stopOpacity="0" />
          <stop offset="1" stopColor="#8fa3b7" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <path
        d="M0 500V300C90 285 170 262 250 270C330 278 390 240 470 236C540 232 600 250 660 240L760 160C772 150 786 146 800 146C814 146 826 150 838 160L930 238C1000 246 1070 228 1150 236C1240 245 1320 222 1400 230C1480 238 1550 262 1600 268V500Z"
        fill="url(#cl-roca)"
      />
      {/* Ladera en sombra del volcán */}
      <path d="M800 146C814 146 826 150 838 160L930 238C900 250 860 262 800 270Z" fill="url(#cl-sombra)" />
      <path
        d="M760 160C772 150 786 146 800 146C814 146 826 150 838 160L860 179C848 173 840 184 828 176C818 188 808 177 798 186C788 176 778 185 768 177C760 181 750 178 740 177Z"
        fill="url(#cl-nieve)"
      />
    </svg>
  );
}

export function CordilleraMedia({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 500" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cm-roca" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#97adc4" />
          <stop offset="1" stopColor="#d2dde8" />
        </linearGradient>
      </defs>
      <path
        d="M0 500V350C120 330 220 300 330 318C430 334 500 290 600 300C700 310 760 345 860 336C960 327 1040 296 1150 306C1260 316 1330 350 1440 336C1520 326 1570 312 1600 316V500Z"
        fill="url(#cm-roca)"
      />
      <path
        d="M0 350C120 330 220 300 330 318C430 334 500 290 600 300C700 310 760 345 860 336C960 327 1040 296 1150 306C1260 316 1330 350 1440 336C1520 326 1570 312 1600 316"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.55"
        strokeWidth="2"
      />
    </svg>
  );
}

const COLINAS = {
  izquierda: "M0 600V170C70 150 150 158 230 196C330 244 420 320 520 382C620 444 740 520 900 600Z",
  derecha: "M0 600V230C90 205 180 214 270 250C370 290 450 350 560 410C660 466 770 530 900 600Z",
};

/** Colina de primer plano: tapa los bordes del panel y se abre con el scroll. */
export function Colina({ lado, className = "" }: { lado: "izquierda" | "derecha"; className?: string }) {
  const d = COLINAS[lado];
  const borde = d.replace(/^M0 600V/, "M0 ").replace(/Z$/, "");
  const id = `colina-${lado}`;
  return (
    <svg
      viewBox="0 0 900 600"
      preserveAspectRatio={lado === "izquierda" ? "xMinYMax slice" : "xMaxYMax slice"}
      className={`${lado === "derecha" ? "-scale-x-100" : ""} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-a`} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#9fb4c9" />
          <stop offset="0.55" stopColor="#6f8aa7" />
          <stop offset="1" stopColor="#4c6886" />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f7b99" stopOpacity="0.9" />
          <stop offset="1" stopColor="#3a5573" />
        </linearGradient>
        <filter id={`${id}-f`} x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>
      <path d={d} fill={`url(#${id}-a)`} />
      {/* Luz de borde: el sol roza la cresta. */}
      <path
        d={borde}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.7"
        strokeWidth="5"
        filter={`url(#${id}-f)`}
      />
      <path d={borde} fill="none" stroke="#eaf1f8" strokeOpacity="0.9" strokeWidth="1.5" />
      {/* Ladera interior más oscura para dar volumen. */}
      <path
        d="M0 600V360C120 336 240 372 360 436C470 494 580 548 680 600Z"
        fill={`url(#${id}-b)`}
        opacity="0.85"
      />
      {/* Escarcha: pequeñas vetas claras. */}
      <g stroke="#fff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round">
        <path d="M120 240l40 30M200 270l60 34M300 320l44 30M90 300l70 40M380 380l50 30" />
      </g>
    </svg>
  );
}
