import Image from "next/image";

/** La palabra `kanomics` (sección 3). Nunca va pegada al ícono. */
export function Palabra({
  variante = "tinta",
  alto = 22,
  className = "",
}: {
  variante?: "tinta" | "blanco" | "plata";
  alto?: number;
  className?: string;
}) {
  const archivo = variante === "tinta" ? "palabra" : `palabra-${variante}`;
  // Proporción del archivo: 461 × 84,5.
  return (
    <Image
      src={`/marca/${archivo}.svg`}
      alt="Kanomics"
      width={Math.round(alto * 5.46)}
      height={alto}
      unoptimized
      priority
      className={className}
    />
  );
}

export type AcabadoIcono = "original" | "plata" | "medianoche" | "holograma" | "neon" | "tinta";

/** El ícono de la k en uno de sus acabados. */
export function Icono({
  acabado = "medianoche",
  tam = 48,
  className = "",
  decorativo = true,
}: {
  acabado?: AcabadoIcono;
  tam?: number;
  className?: string;
  decorativo?: boolean;
}) {
  return (
    <Image
      src={`/marca/icono-${acabado}.svg`}
      alt={decorativo ? "" : "Kanomics"}
      width={tam}
      height={tam}
      unoptimized
      className={className}
    />
  );
}
