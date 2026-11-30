import { proveedoresActivos } from "@/lib/auth/opciones";
import { type Idioma, TEXTOS } from "@/lib/landing/textos";

import { DemoInteractivo } from "./demo-interactivo";
import { Hero } from "./hero";
import { ConfigMovimiento, ScrollSuave } from "./movimiento";
import { Navegacion } from "./navegacion";
import { Pasos } from "./pasos";
import { Recorrido } from "./recorrido";
import {
  Bento,
  Cierre,
  Cifras,
  Cinta,
  Faq,
  Ficha,
  Pais,
  ParaQuien,
  Pie,
  Precio,
  Privacidad,
  TresPreguntas,
} from "./secciones";

/**
 * Landing de Kanomics (sección 3, "Landing pública"): muestra el producto real, con el panel
 * detrás de la cordillera, recorrido fijo, panel interactivo y cifras del producto.
 */
export function Landing({ idioma }: { idioma: Idioma }) {
  const textos = TEXTOS[idioma];
  // En el build de producción, sin claves de Google, la acción lleva a /ingresar.
  const google = proveedoresActivos().google;
  const props = { textos, idioma };

  return (
    <ConfigMovimiento>
      <div lang={idioma} className="relative overflow-x-clip">
        <a
          href="#contenido"
          className="bg-k-tinta fixed top-3 left-3 z-[60] -translate-y-24 rounded-full px-4 py-2 text-sm text-white focus:translate-y-0"
        >
          {textos.nav.saltar}
        </a>
        <ScrollSuave />
        <Navegacion textos={textos} />
        <main id="contenido">
          <Hero {...props} google={google} />
          <Cinta {...props} />
          <TresPreguntas {...props} />
          <Bento {...props} />
          <Recorrido {...props} />
          <DemoInteractivo {...props} />
          <Pasos {...props} />
          <Cifras {...props} />
          <Privacidad {...props} />
          <ParaQuien {...props} />
          <Pais {...props} />
          <Precio {...props} google={google} />
          <Ficha {...props} />
          <Faq {...props} />
          <Cierre {...props} google={google} />
        </main>
        <Pie {...props} />
      </div>
    </ConfigMovimiento>
  );
}
