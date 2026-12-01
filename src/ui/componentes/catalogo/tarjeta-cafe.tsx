import Link from "next/link";
import { ETIQUETA_PROCESO, ETIQUETA_TUESTE, estaDisponible, grupoDeTueste, mostrarSelloSca, presentacionDesde, type Cafe } from "@/domain/catalogo/tipos";
import { formatearCOP, formatearMiles } from "@/domain/comun/dinero";
import { formatearPum } from "@/domain/comun/precio-unidad";
import { formatearTamano } from "@/domain/comun/contenido-neto";
import { nombresDeVariedades } from "@/domain/marca/variedad";
import { BotonAgregar } from "../carrito/boton-agregar";
import { BarraAcento, Pastilla, SelloSCA } from "../marca/etiquetas";
import { BolsaIlustrada, Foto } from "../marca/superficies";

/** `sizes` de la foto: una columna en celular, dos desde sm y ≈360 px desde lg (rejillas de 2–3 columnas en max-w-6xl). */
const TAMANOS_TARJETA = "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw";

/** Tarjeta de café (page_style/components/ProductCard): ilustración 3:4, pastilla de provincia, sello SCA verificado, datos en silencio y un solo botón. */
export function TarjetaCafe({ cafe }: { cafe: Cafe }) {
  const desde = presentacionDesde(cafe);
  const datos: [string, string][] = [
    // Modelo C (microcopy §3): la marca de la bolsa, solo cuando existe el dato.
    ["Marca", cafe.marca ?? ""],
    ["Altitud", cafe.alturaMsnm ? `${formatearMiles(cafe.alturaMsnm)} m` : ""],
    ["Variedad", nombresDeVariedades(cafe.variedades)],
    ["Proceso", ETIQUETA_PROCESO[cafe.proceso]],
    ["Tamaños", cafe.presentaciones.map((p) => formatearTamano(p.gramos)).join(" · ")],
  ];
  return (
    <article className="ds-card relative h-full">
      <div className="ds-card__media">
        {cafe.fotos[0] ? (
          <Foto src={cafe.fotos[0]} alt={cafe.fotoDescripcion ?? cafe.nombre} ancho={600} alto={800} tamanos={TAMANOS_TARJETA} redondeada={false} className="absolute inset-0 h-full" />
        ) : (
          <BolsaIlustrada tueste={grupoDeTueste(cafe.tueste)} nombre={cafe.nombre} />
        )}
        {cafe.provincia && <Pastilla variante="region">{cafe.provincia}</Pastilla>}
        {mostrarSelloSca(cafe) && <SelloSCA puntaje={cafe.puntajeSca!} tamano="sm" />}
      </div>
      <div className="ds-card__body">
        <p className="ds-card__origin">{cafe.municipio}</p>
        <h3 className="ds-card__title">
          <Link href={`/cafes/${cafe.slug}/`} className="after:absolute after:inset-0 hover:underline focus-visible:underline">
            {cafe.nombre}
          </Link>
        </h3>
        {cafe.notasCata.length > 0 && <p className="ds-card__notes">{cafe.notasCata.join(", ")}</p>}
        <p className="ds-card__roast">
          <BarraAcento color="terracota" />
          Tueste {ETIQUETA_TUESTE[cafe.tueste].toLowerCase()}
        </p>
        <dl className="ds-card__meta">
          {datos.filter(([, v]) => v).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="ds-card__foot relative z-10">
          {/* PUM bajo «desde», de esa misma presentación (diseño 2026-11-30, precio por gramo §3; LEG-194). */}
          <p className="ds-card__price tabular-nums">
            {desde !== null ? (
              <>
                <span className="sr-only">Desde </span>
                {formatearCOP(desde.precioCop)}
                <small aria-hidden="true">desde</small>
                <small className="whitespace-nowrap" data-testid="pum">{formatearPum(desde.precioCop, desde.gramos)}</small>
              </>
            ) : (
              "Consultar"
            )}
          </p>
          {estaDisponible(cafe) ? <BotonAgregar cafe={cafe} /> : <Pastilla variante="agotado">Agotado</Pastilla>}
        </div>
      </div>
    </article>
  );
}
