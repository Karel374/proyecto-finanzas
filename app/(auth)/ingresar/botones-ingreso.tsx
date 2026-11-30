"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

import { claseBoton, Flecha } from "@/components/landing/boton";
import { LogoGoogle } from "@/components/landing/boton-entrar";

/** Acepta solo rutas internas para no redirigir a otro sitio después de entrar. */
function destinoSeguro(): string {
  const destino = new URLSearchParams(window.location.search).get("callbackUrl");
  return destino && destino.startsWith("/") && !destino.startsWith("//") ? destino : "/panel";
}

export function BotonesIngreso({ google, desarrollo }: { google: boolean; desarrollo: boolean }) {
  const [entrando, setEntrando] = useState<string | null>(null);

  function entrar(proveedor: string) {
    setEntrando(proveedor);
    void signIn(proveedor, { callbackUrl: destinoSeguro() });
  }

  return (
    <div className="flex flex-col gap-3">
      {google && (
        <button
          type="button"
          disabled={entrando !== null}
          onClick={() => entrar("google")}
          className={`${claseBoton("tinta", "lg")} justify-between`}
        >
          <span className="grid size-6 place-items-center rounded-full bg-white">
            <LogoGoogle />
          </span>
          <span>{entrando === "google" ? "Entrando…" : "Entrar con Google"}</span>
          <Flecha />
        </button>
      )}
      {desarrollo && (
        <button
          type="button"
          disabled={entrando !== null}
          onClick={() => entrar("desarrollo")}
          className={claseBoton("blanco", "sinFlecha")}
        >
          {entrando === "desarrollo" ? "Entrando…" : "Entrar como desarrollador"}
        </button>
      )}
    </div>
  );
}
