import { describe, expect, it } from "vitest";
import { OPCION_OTRA_COMUNA } from "../envio/envio-gratis";
import { PROMOCION_PRUEBA } from "../pruebas/fixtures";
import type { OpcionCafe } from "./cafes";
import { COTIZACION_VACIA, validarCotizacion, type ValoresCotizacion } from "./cotizacion";
import { TEXTOS_ERRORES } from "./textos";

const CAFES: OpcionCafe[] = [
  { slug: "cafe-a", nombre: "Café A", disponible: true },
  { slug: "cafe-b", nombre: "Café B", disponible: true },
  { slug: "cafe-agotado", nombre: "Café Agotado", disponible: false },
];
const SIN_PROMO = { cafes: CAFES, envioGratis: null };
const CON_PROMO = { cafes: CAFES, envioGratis: PROMOCION_PRUEBA };

const VALIDO: ValoresCotizacion = {
  negocio: "  Hotel   El Cañón ",
  segmento: "hotel",
  nombre: "Ana Pérez",
  celular: "300 123 4567",
  correo: "",
  departamento: "Santander",
  municipio: "Bucaramanga",
  comuna: "",
  cafes: ["cafe-b", "cafe-a"],
  recomendar: false,
  presentacion: "ambos",
  volumen: "10 bolsas\nde 500 g al mes",
  frecuencia: "mes",
  muestra: false,
  autorizacion: true,
};

const con = (cambios: Partial<ValoresCotizacion>): ValoresCotizacion => ({ ...VALIDO, ...cambios });
const errores = (v: ValoresCotizacion, o = SIN_PROMO) => {
  const r = validarCotizacion(v, o);
  if (r.ok) throw new Error("se esperaba un error");
  return r.errores;
};

describe("validarCotizacion (microcopy §11.6 y §11.7)", () => {
  it("acepta un formulario completo y lo normaliza a una línea por campo", () => {
    const r = validarCotizacion(VALIDO, SIN_PROMO);
    expect(r).toMatchObject({ ok: true, datos: { negocio: "Hotel El Cañón", celular: "3001234567", volumen: "10 bolsas de 500 g al mes", correo: undefined, comuna: undefined } });
  });

  it("los cafés salen en el orden de la lista, no en el de las casillas", () => {
    const r = validarCotizacion(VALIDO, SIN_PROMO);
    expect(r.ok && r.datos.cafes).toEqual(["Café A", "Café B"]);
  });

  it("cada campo obligatorio vacío da su texto exacto", () => {
    expect(errores(COTIZACION_VACIA)).toEqual({
      negocio: TEXTOS_ERRORES.negocio,
      segmento: TEXTOS_ERRORES.segmento,
      nombre: TEXTOS_ERRORES.nombre,
      celular: TEXTOS_ERRORES.celular,
      municipio: TEXTOS_ERRORES.municipio,
      cafes: TEXTOS_ERRORES.cafes,
      presentacion: TEXTOS_ERRORES.presentacion,
      volumen: TEXTOS_ERRORES.volumen,
      frecuencia: TEXTOS_ERRORES.frecuencia,
      autorizacion: TEXTOS_ERRORES.autorizacion,
    });
  });

  it("el texto de los errores es el del microcopy §11.7, letra por letra", () => {
    expect(TEXTOS_ERRORES).toMatchObject({
      titulo: "Revise estos datos para enviar su solicitud:",
      negocio: "Escriba el nombre del negocio.",
      segmento: "Elija el tipo de negocio.",
      nombre: "Escriba su nombre.",
      correo: "Revise el correo o déjelo en blanco.",
      municipio: "Elija el municipio de entrega.",
      cafes: "Elija al menos un café o «Quiero que me recomienden».",
      presentacion: "Elija la presentación.",
      volumen: "Cuéntenos el volumen estimado.",
      frecuencia: "Elija la frecuencia.",
      autorizacion: "Para enviar su solicitud, autorice el tratamiento de sus datos.",
    });
  });

  it("sin la casilla de autorización no hay datos aunque todo lo demás esté bien", () => {
    expect(errores(con({ autorizacion: false }))).toEqual({ autorizacion: TEXTOS_ERRORES.autorizacion });
  });

  it("los errores del celular van en «usted» (LEG-223) y no cambian la regla del pedido", () => {
    expect(TEXTOS_ERRORES.celular).toBe("Escriba un celular colombiano de 10 dígitos, por ejemplo 300 123 4567.");
    expect(errores(con({ celular: "" })).celular).toBe(TEXTOS_ERRORES.celular);
    expect(errores(con({ celular: "2001234567" })).celular).toBe(TEXTOS_ERRORES.celular);
  });

  it("el celular usa la misma regla del pedido", () => {
    expect(errores(con({ celular: "12345" })).celular).toMatch(/celular colombiano de 10 dígitos/);
    expect(validarCotizacion(con({ celular: "+57 (300) 123-4567" }), SIN_PROMO).ok).toBe(true);
  });

  it("el correo es opcional, pero si se escribe debe ser válido", () => {
    expect(validarCotizacion(con({ correo: "" }), SIN_PROMO).ok).toBe(true);
    expect(errores(con({ correo: "sin-arroba" })).correo).toBe(TEXTOS_ERRORES.correo);
    const r = validarCotizacion(con({ correo: " ana@hotel.co " }), SIN_PROMO);
    expect(r.ok && r.datos.correo).toBe("ana@hotel.co");
  });

  it("sin departamento o sin municipio, el error es el del municipio", () => {
    expect(errores(con({ departamento: "", municipio: "" })).municipio).toBe(TEXTOS_ERRORES.municipio);
    expect(errores(con({ municipio: "" })).municipio).toBe(TEXTOS_ERRORES.municipio);
  });

  it("basta «Quiero que me recomienden» sin ningún café", () => {
    expect(validarCotizacion(con({ cafes: [], recomendar: true }), SIN_PROMO).ok).toBe(true);
  });

  it("un café agotado o que no está en la lista no cuenta", () => {
    expect(errores(con({ cafes: ["cafe-agotado", "otro-cafe"] })).cafes).toBe(TEXTOS_ERRORES.cafes);
    const r = validarCotizacion(con({ cafes: ["cafe-a", "cafe-agotado", "otro-cafe"] }), SIN_PROMO);
    expect(r.ok && r.datos.cafes).toEqual(["Café A"]);
  });

  it("rechaza valores de listas cerradas que no existen", () => {
    const e = errores(con({ segmento: "banco", presentacion: "tostado", frecuencia: "a diario" }));
    expect(e).toMatchObject({ segmento: TEXTOS_ERRORES.segmento, presentacion: TEXTOS_ERRORES.presentacion, frecuencia: TEXTOS_ERRORES.frecuencia });
  });

  it("el volumen de solo espacios cuenta como vacío y el de más de 300 caracteres se rechaza", () => {
    expect(errores(con({ volumen: "   \n  " })).volumen).toBe(TEXTOS_ERRORES.volumen);
    expect(errores(con({ volumen: "x".repeat(301) })).volumen).toBe("Máximo 300 caracteres.");
    expect(validarCotizacion(con({ volumen: "x".repeat(300) }), SIN_PROMO).ok).toBe(true);
  });

  it("limita el largo del negocio y del nombre", () => {
    expect(errores(con({ negocio: "n".repeat(81) })).negocio).toBe("Máximo 80 caracteres.");
    expect(errores(con({ nombre: "n".repeat(81) })).nombre).toBe("Máximo 80 caracteres.");
  });
});

describe("comuna (solo con Bucaramanga y la promoción vigente)", () => {
  it("se conserva una comuna de la lista en Bucaramanga", () => {
    const r = validarCotizacion(con({ comuna: "Mutis" }), CON_PROMO);
    expect(r.ok && r.datos.comuna).toBe("Mutis");
  });
  it("«Otra comuna o no la sé» queda vacía", () => {
    const r = validarCotizacion(con({ comuna: OPCION_OTRA_COMUNA }), CON_PROMO);
    expect(r.ok && r.datos.comuna).toBeUndefined();
  });
  it("con otro municipio la comuna se descarta", () => {
    const r = validarCotizacion(con({ municipio: "Girón", comuna: "Mutis" }), CON_PROMO);
    expect(r.ok && r.datos.comuna).toBeUndefined();
  });
  it("sin promoción vigente la comuna se descarta", () => {
    const r = validarCotizacion(con({ comuna: "Mutis" }), SIN_PROMO);
    expect(r.ok && r.datos.comuna).toBeUndefined();
  });
  it("una comuna que no es de la lista se descarta", () => {
    const r = validarCotizacion(con({ comuna: "Provenza" }), CON_PROMO);
    expect(r.ok && r.datos.comuna).toBeUndefined();
  });
});
