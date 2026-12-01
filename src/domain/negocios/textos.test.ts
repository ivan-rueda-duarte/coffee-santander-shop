import { describe, expect, it } from "vitest";
import { REGLAS_ENVIO_PRUEBA } from "../pruebas/fixtures";
import * as t from "./textos";

/** Todos los textos de la página como una sola cadena (sin las constantes numéricas ni los metadatos de otras superficies). */
const PAGINA = [
  t.TEXTOS_HERO, t.bajadaHero("Bucaramanga"), t.BENEFICIOS, t.TITULOS_OCULTOS, t.TARJETAS_SEGMENTO, t.TEXTOS_CAFES,
  t.rotuloTamanos(["250 g"]), t.rotuloPresentacion(["Grano"]), t.textoSinCafes("+57 300 112 9874"), t.notaTopeBolsas(20),
  t.TEXTOS_MUESTRAS, t.TEXTOS_ENVIO_NEGOCIOS, t.textoEnvioCiudad("Bucaramanga"), t.textoPlazosNegocios(REGLAS_ENVIO_PRUEBA.plazos, "Bucaramanga"),
  t.textoPreciosIva(5), t.textoPreciosIva(null), t.TEXTOS_FORMULARIO, t.TEXTOS_ERRORES, t.TEXTOS_LISTO, t.textoCopiado("+57 300 112 9874", "a@b.co"),
  t.METADATOS_NEGOCIOS,
];
/** El bloque del inicio va en «tú» (§11.9); la página, en «usted». */
const TODOS = JSON.stringify([...PAGINA, t.TEXTOS_NAVEGACION_NEGOCIOS]);
const SOLO_PAGINA = JSON.stringify(PAGINA);

/** §11.12: expresiones prohibidas en la página, el inicio, el pie y los metadatos (con límites de palabra). */
const PROHIBIDAS = [
  "suministro constante", "suministro garantizado", "abastecimiento", "stock asegurado", "nunca se queda sin café", "precio mayorista",
  "precios especiales", "descuento", "plan", "suscripción", "a la medida", "pedido mínimo", "mínimo", "desde \\d+ bolsas", "exclusivo",
  "factura a nombre de su empresa", "NIT", "IVA descontable", "deducible", "crédito", "pago a 30 días", "entrega en 24 horas", "mismo día",
  "despacho inmediato", "tostamos", "tueste a pedido", "nuestro café", "nuestra marca", "marca blanca", "con su logo",
  "directo del caficultor", "de la finca a su negocio", "comercio justo", "trazabilidad total", "café de especialidad", "muestra gratis",
  "sin costo", "respuesta en minutos", "24/7", "premium", "gourmet", "el mejor", "exótico", "selecto", "ideal para espresso", "rinde",
];

describe("textos de /negocios/ (microcopy §11.12)", () => {
  it.each(PROHIBIDAS)("no contiene «%s»", (expresion) => {
    expect(new RegExp(`(?<![\\p{L}])${expresion}(?![\\p{L}])`, "iu").test(TODOS)).toBe(false);
  });

  it("«molemos» solo aparece en la negación de la página: «No reempacamos ni molemos a pedido» y «no molemos a pedido» (§11.2, §11.6)", () => {
    // §11.12 prohíbe afirmar que se muele; los textos de §11.2 y §11.6 lo niegan y son letra de legal.
    expect([...TODOS.matchAll(/molemos/gi)].length).toBe(2);
    expect(TODOS).toContain("No reempacamos ni molemos a pedido.");
    expect(TODOS).toContain("no molemos a pedido");
  });

  it("no usa «Café de Santander» como nombre de producto ni como titular", () => {
    expect(TODOS).not.toMatch(/Café de Santander/);
    expect(`${t.TEXTOS_HERO.titular} ${t.TEXTOS_HERO.remate}`).toBe("Café santandereano para su negocio");
  });

  it("no muestra precios ni PUM (P46 a, LEG-207)", () => {
    expect(TODOS).not.toMatch(/\$|Gramo a/);
  });

  it("la cifra del envío no se titula «Envío gratis» ni vigente ni terminada (LEG-220, QA-042)", () => {
    expect(t.TEXTOS_ENVIO_NEGOCIOS.tituloEnvioGratis).toBe("Siete comunas");
    expect(t.TEXTOS_ENVIO_NEGOCIOS.tituloEnvioGratisTerminado).toBe("Promoción terminada");
    for (const titulo of [t.TEXTOS_ENVIO_NEGOCIOS.tituloEnvioGratis, t.TEXTOS_ENVIO_NEGOCIOS.tituloEnvioGratisTerminado]) expect(titulo).not.toMatch(/gratis/i);
  });

  it("las listas, el aviso del portapapeles y los errores del celular van en «usted» (LEG-223, LEG-224)", () => {
    expect(t.TEXTOS_FORMULARIO.elijaDepartamento).toBe("Elija el departamento");
    expect(t.TEXTOS_FORMULARIO.elijaMunicipio).toBe("Elija el municipio");
    expect(t.textoCopiadoFallido("+57 300 112 9874", "tienda@correo.co")).toBe(
      "No pudimos copiar el mensaje. Lo dejamos abierto y seleccionado en «Ver el mensaje»: cópielo y péguelo en un chat con el +57 300 112 9874 o en un correo a tienda@correo.co.",
    );
  });

  it("ningún texto de la página (sin el bloque del inicio) queda en «tú»", () => {
    expect(SOLO_PAGINA).not.toMatch(/(?<![\p{L}])(Elige|Escribe|Escríbenos|tu|tus|puedes|quieres|necesitas)(?![\p{L}])/iu);
  });

  it("no usa emojis", () => {
    expect(TODOS).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});

describe("textos con variables", () => {
  it("bajada del hero", () => {
    expect(t.bajadaHero("Bucaramanga")).toBe(
      "Para hoteles, empresas y oficinas, cafeterías y restaurantes. Vendemos cafés de marcas de Santander, en bolsas cerradas de fábrica, y despachamos desde Bucaramanga. Pida su cotización por WhatsApp.",
    );
  });
  it("plazos: máximos de las zonas 1 y 4 del CSV", () => {
    expect(t.textoPlazosNegocios(REGLAS_ENVIO_PRUEBA.plazos, "Bucaramanga")).toBe(
      "Hasta 3 días hábiles en Bucaramanga y su área metropolitana, y hasta 10 días hábiles en el resto del país, contados desde el día hábil siguiente al pago.",
    );
    expect(t.textoPlazosNegocios([], "Bucaramanga")).toBeNull();
  });
  it("IVA: con tarifa o con todos los impuestos", () => {
    expect(t.textoPreciosIva(5)).toBe("Los precios son los publicados en cada ficha, con IVA del 5 % incluido.");
    expect(t.textoPreciosIva(null)).toBe("Los precios son los publicados en cada ficha, con todos los impuestos incluidos.");
  });
  it("tope de bolsas sin la palabra «mínimo»", () => {
    expect(t.notaTopeBolsas(20)).toBe("En la tienda puede pedir hasta 20 bolsas por café y presentación. Para cantidades mayores, coordinamos el pedido por WhatsApp.");
  });
  it("texto de copiado", () => {
    expect(t.textoCopiado("+57 300 112 9874", "a@b.co")).toBe("Mensaje copiado. Péguelo en un chat con el +57 300 112 9874 o en un correo a a@b.co.");
  });
  it("sin cafés", () => {
    expect(t.textoSinCafes("+57 300 112 9874").join("")).toBe("En este momento no hay cafés disponibles. Escríbanos por WhatsApp al +57 300 112 9874 y le contamos.");
  });
});

describe("ancla de los plazos", () => {
  it("es la del numeral 6 de D3 que ya usa la ficha", () => {
    expect(t.ANCLA_PLAZOS_ENVIOS).toBe("6-plazos-de-entrega");
  });
});
