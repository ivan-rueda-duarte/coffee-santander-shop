import { describe, expect, it } from "vitest";
import { errorPoliticaSinNegocios, FRASES_POLITICA_NEGOCIOS, frasesFaltantesPoliticaNegocios } from "./politica-negocios";

const parrafo = (texto: string) => ({ tipo: "parrafo" as const, texto });
const item = (texto: string) => ({ tipo: "item" as const, texto, numerada: false });

describe("finalidad de cotización en la política pública (LEG-222)", () => {
  const completa = [
    parrafo("**Solicitudes de cotización de negocios (página «Para negocios»).** Si nos mandas una solicitud…"),
    item("En la página «Para negocios» marcas una casilla de autorización, sin marcar, antes de enviar la solicitud."),
    item("Las solicitudes de cotización de la página «Para negocios»   que no terminan en compra se conservan durante doce (12) meses."),
  ];

  it("con las tres frases no falta ninguna (aunque cambien los espacios o el formato)", () => {
    expect(frasesFaltantesPoliticaNegocios(completa)).toEqual([]);
  });

  it("una política sin el bloque las echa de menos todas", () => {
    expect(frasesFaltantesPoliticaNegocios([parrafo("Los pedidos de la tienda…")])).toEqual([...FRASES_POLITICA_NEGOCIOS]);
  });

  it("la frase de la v0.2 («Las solicitudes de cotización que no terminan en compra») ya no basta: C13 la cambió", () => {
    const vieja = [completa[0], completa[1], item("Las solicitudes de cotización que no terminan en compra se conservan durante doce (12) meses.")];
    expect(frasesFaltantesPoliticaNegocios(vieja)).toEqual([FRASES_POLITICA_NEGOCIOS[1]]);
  });

  it("el mensaje nombra la versión, el ID y lo que falta; sin faltas no hay error", () => {
    expect(errorPoliticaSinNegocios("1.1", [])).toBeNull();
    const e = errorPoliticaSinNegocios("1.1", [FRASES_POLITICA_NEGOCIOS[2]])!;
    expect(e).toMatch(/Política de tratamiento de datos 1\.1 no trae la finalidad de las solicitudes de cotización \(LEG-204, LEG-222\)/);
    expect(e).toContain(FRASES_POLITICA_NEGOCIOS[2]);
  });
});
