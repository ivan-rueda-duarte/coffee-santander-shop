import { SeccionCatalogo } from "@/ui/componentes/catalogo/seccion-catalogo";
import { BloqueNegocios, ComoPedir, Historia, Portada } from "@/ui/componentes/layout/secciones-inicio";
import { SeccionMapa } from "@/ui/componentes/mapa/seccion-mapa";
import datosMapa from "@/data/mapa-santander.json";
import { cargarCatalogo, repositorioContenido } from "./_datos/catalogo";

export default async function Inicio() {
  const [catalogo, inicio, historia] = await Promise.all([cargarCatalogo(), repositorioContenido.inicio(), repositorioContenido.historia()]);
  return (
    <>
      <Portada catalogo={catalogo} contenido={inicio} />
      <SeccionMapa catalogo={catalogo} fuente={datosMapa.fuente} />
      <SeccionCatalogo cafes={catalogo.cafes} />
      <ComoPedir catalogo={catalogo} contenido={inicio} />
      {catalogo.negociosPublicado && <BloqueNegocios />}
      <Historia catalogo={catalogo} contenido={historia} />
    </>
  );
}
