import { describe, expect, it } from "vitest";
import { avisoPrivacidadCotizacion, casillaCotizacion } from "./consentimientos";

const LEGAL = { versionPoliticaDatos: "1.1", fechaPoliticaDatos: "2026-12-01" };

describe("casilla de autorización de «Para negocios» (microcopy §11.7)", () => {
  it("es el texto de legal, con versión y fecha de la Política de config.csv", () => {
    const [antes, enlace, despues] = casillaCotizacion(LEGAL, "De Santander SAS");
    expect(antes + enlace + despues).toBe(
      "Autorizo a De Santander SAS a tratar los datos que escribí en este formulario para responder mi solicitud de cotización, enviarme la cotización y, si la pedí, coordinar la muestra, por WhatsApp o por correo. Entiendo que la solicitud viaja por WhatsApp (Meta) o por mi correo, y que algunos servicios tratan los datos fuera de Colombia. Leí la Política de tratamiento de datos versión 1.1 del 1 de diciembre de 2026.",
    );
    expect(enlace).toBe("Política de tratamiento de datos versión 1.1 del 1 de diciembre de 2026");
  });
});

describe("aviso de privacidad de «Para negocios» (microcopy §11.7)", () => {
  const vendedor = { razonSocial: "De Santander SAS", nit: "902.121.184-8", correoContacto: "tienda@correo.co" };

  it("nombra al vendedor, no promete promociones y termina en la ruta de la política", () => {
    const aviso = avisoPrivacidadCotizacion(vendedor, "+57 300 112 9874");
    expect(aviso).not.toBeNull();
    const [antes, ruta, despues] = aviso!;
    expect(antes.startsWith("De Santander SAS (NIT 902.121.184-8, tienda@correo.co, WhatsApp +57 300 112 9874) trata los datos de esta solicitud")).toBe(true);
    expect(antes).toContain("No los usamos para promociones.");
    expect(antes).toContain("o desde su propio correo");
    expect(antes.endsWith("Lea la política en ")).toBe(true);
    expect(ruta).toBe("/legal/privacidad/");
    expect(despues).toBe(".");
  });

  it("no se publica incompleto: sin razón social, NIT o correo no hay aviso", () => {
    expect(avisoPrivacidadCotizacion({ ...vendedor, nit: null }, "x")).toBeNull();
    expect(avisoPrivacidadCotizacion({ ...vendedor, razonSocial: null }, "x")).toBeNull();
    expect(avisoPrivacidadCotizacion({ ...vendedor, correoContacto: null }, "x")).toBeNull();
  });
});
