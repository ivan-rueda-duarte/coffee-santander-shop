import { formatearTamano } from "../comun/contenido-neto";
import { TEXTOS_ENVIO_GRATIS } from "./envio-gratis";
import { EMPAQUE_G } from "./tipos";

// Textos generados del bloque de tarifas de /envios/ (revisión legal 2026-11-30, T1 y T2; LEG-196 y LEG-197).

/** Tamaño de bolsa con el que una o dos bolsas pagan el escalón de 5 kg y tres pasan a «por cotizar». */
export const GRAMOS_BOLSA_GRANDE = 2500;

/**
 * T1: cómo cuenta el peso y qué escalón paga cada pedido. La frase de la bolsa de 2,5 kg va solo si algún café
 * activo la vende (`tamanosVendidos`); la salvedad de las comunas, solo con el envío gratis vigente el día del build.
 */
export function textoEscalonesPeso(tamanosVendidos: readonly number[], envioGratisVigente: boolean): string {
  const [g250, g500, grande] = [250, 500, GRAMOS_BOLSA_GRANDE].map(formatearTamano);
  const ejemplos = tamanosVendidos.includes(GRAMOS_BOLSA_GRANDE)
    ? `una o dos bolsas de ${g250} o de ${g500} pagan el escalón de 1 kg; una o dos bolsas de ${grande} pagan el de 5 kg, y con tres bolsas de ${grande} el pedido pasa de 5 kg y el envío se cotiza.`
    : `una o dos bolsas de ${g250} o de ${g500} pagan el escalón de 1 kg.`;
  return (
    `El peso incluye las bolsas más ${EMPAQUE_G} g de empaque, y el escalón también lo cuenta: hasta 1 kg de café paga el escalón de 1 kg, hasta 2 kg el de 2 kg y hasta 5 kg el de 5 kg. Por ejemplo, ${ejemplos}` +
    (envioGratisVigente ? TEXTOS_ENVIO_GRATIS.salvedadTarifas : "")
  );
}

/** T2: «pedido mínimo sugerido» (informativo; LEG-164, decide el dueño si se conserva). */
export const TEXTO_PEDIDO_MINIMO = `Sugerimos pedir al menos 2 bolsas de ${formatearTamano(250)} o 1 de ${formatearTamano(500)}: una sola bolsa de ${formatearTamano(250)} paga el mismo escalón de envío que 1 kg de café. Es solo una recomendación; puedes pedir lo que quieras.`;
