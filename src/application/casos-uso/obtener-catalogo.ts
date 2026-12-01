import { dimensionesVisibles, limitesCatalogo, type Dimension, type LimitesCatalogo } from "@/domain/catalogo/filtros";
import { provinciasConCafes, provinciasProximas, type Catalogo } from "@/domain/catalogo/catalogo";
import type { Provincia } from "@/domain/catalogo/tipos";
import type { CatalogoRepositorio } from "../puertos";

export interface VistaCatalogo extends Catalogo {
  /** Provincias con al menos un café: se pueden elegir. */
  provinciasActivas: Provincia[];
  /** Provincias sin cafés: se muestran como "Próximamente". */
  provinciasProximas: Provincia[];
  /** Controles de filtro que tienen sentido con los datos de hoy. */
  filtrosVisibles: Dimension[];
  limites: LimitesCatalogo;
  /**
   * Enlace del encabezado a /negocios/ (LEG-204): solo viene cuando la página existe en este build (Política de datos 1.1
   * publicada o previsualización local). Con la compuerta cerrada la clave ni se serializa, y ni la ruta ni su texto llegan al
   * navegador. Lo decide la capa app.
   */
  enlaceNegocios?: { href: string; texto: string };
}

export async function obtenerCatalogo(repo: CatalogoRepositorio): Promise<VistaCatalogo> {
  const catalogo = await repo.obtener();
  return {
    ...catalogo,
    provinciasActivas: provinciasConCafes(catalogo),
    provinciasProximas: provinciasProximas(catalogo),
    filtrosVisibles: [...dimensionesVisibles(catalogo.cafes)],
    limites: limitesCatalogo(catalogo.cafes),
  };
}
