import { describe, expect, it } from "vitest";
import { LIMITE_MENSAJE } from "../pedido/mensaje-whatsapp";
import type { DatosCotizacion } from "./cotizacion";
import { construirCorreoCotizacion, construirMensajeCotizacion, enlaceWhatsappCotizacion, largoMaximoMensaje, lineaConstanciaCotizacion, type ContextoCotizacion } from "./mensaje-cotizacion";
import { LIMITE_CORREO } from "./textos";

const CTX: ContextoCotizacion = { nombreTienda: "De Santander", legal: { versionPoliticaDatos: "1.1", fechaPoliticaDatos: "2026-12-01" } };

const DATOS: DatosCotizacion = {
  negocio: "Hotel El Cañón",
  segmento: "hotel",
  nombre: "Ana Pérez",
  celular: "3001234567",
  correo: "ana@hotel.co",
  departamento: "Santander",
  municipio: "Bucaramanga",
  comuna: "Mutis",
  cafes: ["Café Casa Martínez"],
  recomendar: false,
  presentacion: "ambos",
  volumen: "10 bolsas de 500 g al mes",
  frecuencia: "mes",
  muestra: true,
};

describe("mensaje de WhatsApp (microcopy §11.8)", () => {
  it("con todos los campos opcionales, es la plantilla letra por letra", () => {
    expect(construirMensajeCotizacion(DATOS, CTX)).toBe(
      [
        "¡Hola, De Santander! Les escribo desde la página Para negocios. Envío una solicitud de cotización; todavía no es un pedido.",
        "",
        "Negocio: Hotel El Cañón",
        "Tipo de negocio: Hotel",
        "Contacto: Ana Pérez",
        "Celular: 300 123 4567",
        "Correo: ana@hotel.co",
        "Entrega en: Bucaramanga (Santander)",
        "Comuna: Mutis",
        "Cafés de interés: Café Casa Martínez",
        "Presentación: Grano entero y molido",
        "Volumen estimado: 10 bolsas de 500 g al mes",
        "Frecuencia: Cada mes",
        "Muestra: quiero una muestra; espero las condiciones.",
        "",
        "Autorizo el tratamiento de mis datos para responder esta solicitud de cotización, hacerle seguimiento, coordinar la muestra si la pedí y, si compro, atender mi pedido, según la Política de tratamiento de datos v1.1 del 1 de diciembre de 2026.",
      ].join("\n"),
    );
  });

  it("omite las líneas opcionales que no aplican: correo, comuna y muestra", () => {
    const texto = construirMensajeCotizacion({ ...DATOS, correo: undefined, comuna: undefined, muestra: false }, CTX);
    expect(texto).not.toMatch(/^Correo:/m);
    expect(texto).not.toMatch(/^Comuna:/m);
    expect(texto).not.toMatch(/^Muestra:/m);
  });

  it("no lleva número de pedido DS ni emojis ni precios", () => {
    const texto = construirMensajeCotizacion(DATOS, CTX);
    expect(texto).not.toMatch(/DS-/);
    expect(texto).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(texto).not.toMatch(/\$|envío gratis/i);
  });

  it("cafés: varios, «recomienden» solo y combinados", () => {
    expect(construirMensajeCotizacion({ ...DATOS, cafes: ["Café A", "Café B"] }, CTX)).toContain("Cafés de interés: Café A; Café B\n");
    expect(construirMensajeCotizacion({ ...DATOS, cafes: [], recomendar: true }, CTX)).toContain("Cafés de interés: Quiero que me recomienden\n");
    expect(construirMensajeCotizacion({ ...DATOS, cafes: ["Café A", "Café B"], recomendar: true }, CTX)).toContain("Cafés de interés: Café A; Café B. También quiero que me recomienden.\n");
  });

  it("las cuatro presentaciones y las cinco frecuencias", () => {
    const pres = { grano: "Grano entero", molido: "Molido", ambos: "Grano entero y molido", "no-se": "Aún no lo sé" } as const;
    for (const [id, texto] of Object.entries(pres)) {
      expect(construirMensajeCotizacion({ ...DATOS, presentacion: id as keyof typeof pres }, CTX)).toContain(`Presentación: ${texto}\n`);
    }
    const frec = { "una-vez": "Una sola vez", semana: "Cada semana", quincena: "Cada 15 días", mes: "Cada mes", "no-se": "Aún no lo sé" } as const;
    for (const [id, texto] of Object.entries(frec)) {
      expect(construirMensajeCotizacion({ ...DATOS, frecuencia: id as keyof typeof frec }, CTX)).toContain(`Frecuencia: ${texto}\n`);
    }
  });

  it("la constancia usa la versión y la fecha de la Política de data/config.csv", () => {
    expect(lineaConstanciaCotizacion({ versionPoliticaDatos: "1.2", fechaPoliticaDatos: "2027-02-03" })).toBe(
      "Autorizo el tratamiento de mis datos para responder esta solicitud de cotización, hacerle seguimiento, coordinar la muestra si la pedí y, si compro, atender mi pedido, según la Política de tratamiento de datos v1.2 del 3 de febrero de 2027.",
    );
  });

  it("el enlace de WhatsApp lleva el texto codificado y no abre con un número inválido", () => {
    const texto = construirMensajeCotizacion(DATOS, CTX);
    const enlace = enlaceWhatsappCotizacion("573001129874", texto);
    expect(enlace.startsWith("https://wa.me/573001129874?text=")).toBe(true);
    expect(decodeURIComponent(enlace.split("?text=")[1])).toBe(texto);
    expect(() => enlaceWhatsappCotizacion("+57 300", texto)).toThrow(RangeError);
  });
});

describe("correo (microcopy §11.8)", () => {
  const correo = construirCorreoCotizacion(DATOS, CTX, "tienda@correo.co");

  it("el asunto nombra el negocio", () => {
    expect(correo.asunto).toBe("Solicitud de cotización para negocios: Hotel El Cañón");
  });

  it("el cuerpo cambia solo el saludo y el resto es el del mensaje de WhatsApp", () => {
    const whatsapp = construirMensajeCotizacion(DATOS, CTX).split("\n");
    const cuerpo = correo.cuerpo.split("\n");
    expect(cuerpo.slice(0, 4)).toEqual(["Hola, De Santander:", "", "Les escribo desde la página Para negocios. Envío una solicitud de cotización; todavía no es un pedido.", ""]);
    expect(cuerpo.slice(4)).toEqual(whatsapp.slice(2));
  });

  it("el enlace es un mailto al correo de la tienda con saltos %0D%0A y sin datos sin codificar", () => {
    expect(correo.enlace.startsWith("mailto:tienda@correo.co?subject=")).toBe(true);
    expect(correo.enlace).toContain("%0D%0A");
    expect(correo.enlace).not.toMatch(/\s/);
    const [, body] = correo.enlace.split("&body=");
    expect(decodeURIComponent(body)).toBe(correo.cuerpo.replace(/\n/g, "\r\n"));
    expect(decodeURIComponent(correo.enlace.split("subject=")[1].split("&body=")[0])).toBe(correo.asunto);
  });

  it("avisa cuando el cuerpo pasa de 1.800 caracteres en lugar de recortarlo", () => {
    expect(correo.demasiadoLargo).toBe(false);
    const largo = construirCorreoCotizacion({ ...DATOS, volumen: "v".repeat(LIMITE_CORREO) }, CTX, "tienda@correo.co");
    expect(largo.demasiadoLargo).toBe(true);
    expect(largo.cuerpo.length).toBeGreaterThan(LIMITE_CORREO);
  });
});

describe("límite del mensaje de WhatsApp", () => {
  it("el peor caso con los cafés de hoy cabe en 2.000 caracteres", () => {
    expect(largoMaximoMensaje(["Café Casa Martínez"], CTX, "Ciudadela Real de Minas")).toBeLessThan(LIMITE_MENSAJE);
  });

  it("con muchos cafés el peor caso lo detecta", () => {
    const veinte = Array.from({ length: 20 }, (_, i) => `Café con un nombre bastante largo número ${i}`);
    expect(largoMaximoMensaje(veinte, CTX)).toBeGreaterThan(LIMITE_MENSAJE);
  });
});
