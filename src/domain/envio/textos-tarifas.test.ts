import { describe, expect, it } from "vitest";
import { TEXTOS_ENVIO_GRATIS } from "./envio-gratis";
import { GRAMOS_BOLSA_GRANDE, TEXTO_PEDIDO_MINIMO, textoEscalonesPeso } from "./textos-tarifas";

// /envios/, bloque de tarifas: T1 y T2 de la revisión legal 2026-11-30 (LEG-196, LEG-197).
const sinNbsp = (t: string) => t.replaceAll(" ", " ");
const INICIO = "El peso incluye las bolsas más 80 g de empaque, y el escalón también lo cuenta: hasta 1 kg de café paga el escalón de 1 kg, hasta 2 kg el de 2 kg y hasta 5 kg el de 5 kg. Por ejemplo, una o dos bolsas de 250 g o de 500 g pagan el escalón de 1 kg";
const CON_GRANDE = "; una o dos bolsas de 2,5 kg pagan el de 5 kg, y con tres bolsas de 2,5 kg el pedido pasa de 5 kg y el envío se cotiza.";

describe("textoEscalonesPeso (T1)", () => {
  it("sin la bolsa de 2,5 kg ni promoción: termina en «… pagan el escalón de 1 kg.»", () => {
    expect(sinNbsp(textoEscalonesPeso([250, 500], false))).toBe(`${INICIO}.`);
  });
  it("con la bolsa de 2,5 kg en algún café activo agrega la frase de 5 kg y «se cotiza»", () => {
    expect(GRAMOS_BOLSA_GRANDE).toBe(2500);
    expect(sinNbsp(textoEscalonesPeso([250, 500, 2500], false))).toBe(`${INICIO}${CON_GRANDE}`);
  });
  it("con la promoción vigente agrega la salvedad de las comunas al final, con y sin la bolsa grande", () => {
    expect(sinNbsp(textoEscalonesPeso([250, 2500], true))).toBe(`${INICIO}${CON_GRANDE} Salvo en las siete comunas de Bucaramanga con envío gratis.`);
    expect(textoEscalonesPeso([250], true).endsWith(`pagan el escalón de 1 kg.${TEXTOS_ENVIO_GRATIS.salvedadTarifas}`)).toBe(true);
  });
  it("ya no dice «Una bolsa suelta» (LEG-196) y escribe 2,5 kg, nunca 2500 g ni 2.500 g", () => {
    const t = textoEscalonesPeso([2500], true);
    expect(t).not.toMatch(/bolsa suelta/i);
    expect(t).not.toMatch(/2\.?500\s?g/);
    expect(t).toContain("2,5 kg");
  });
});

describe("TEXTO_PEDIDO_MINIMO (T2)", () => {
  it("es el texto de legal, sin «bolsa suelta»", () => {
    expect(sinNbsp(TEXTO_PEDIDO_MINIMO)).toBe(
      "Sugerimos pedir al menos 2 bolsas de 250 g o 1 de 500 g: una sola bolsa de 250 g paga el mismo escalón de envío que 1 kg de café. Es solo una recomendación; puedes pedir lo que quieras.",
    );
  });
});
