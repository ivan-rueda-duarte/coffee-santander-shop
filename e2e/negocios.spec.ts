import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { estadoEnvioGratisE2E, fechaEnLetras, leerConfig } from "./ayudas";

// Página «Para negocios» (docs/diseno/2026-12-01-negocios-b2b.md; microcopy §11). Corre cuando la página está en el build:
//   - con la previsualización (npm run e2e:negocios, NEGOCIOS_PREVISUALIZAR=si), o
//   - con la Política de datos 1.1 publicada (version_politica_datos ≥ 1.1 en config.csv; LEG-204), en el build normal.
// Con la Política anterior a la 1.1 y sin previsualización el build no la contiene (ver negocios-cerrado.spec.ts).
const PREVISUALIZACION = process.env.NEGOCIOS_PREVISUALIZAR === "si";
const POLITICA_VIGENTE = Number.parseFloat(leerConfig("version_politica_datos")) >= 1.1;
const ABIERTA = PREVISUALIZACION || POLITICA_VIGENTE;

const CONSTANCIA = () =>
  `Autorizo el tratamiento de mis datos para responder esta solicitud de cotización, hacerle seguimiento, coordinar la muestra si la pedí y, si compro, atender mi pedido, según la Política de tratamiento de datos v${leerConfig("version_politica_datos")} del ${fechaEnLetras(leerConfig("fecha_politica_datos"))}.`;

async function violacionesGraves(page: Page) {
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  return r.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
}

/** Llena el formulario con datos válidos (sin marcar la autorización). */
async function llenar(page: Page, opciones: { correo?: string; municipio?: string; departamento?: string } = {}) {
  await page.getByLabel("Nombre del negocio").fill("Hotel El Cañón");
  await page.getByText("Hotel", { exact: true }).click();
  await page.getByLabel("Su nombre").fill("Ana Pérez");
  await page.getByLabel("Celular").fill("300 123 4567");
  if (opciones.correo) await page.getByLabel(/^Correo/).fill(opciones.correo);
  await page.getByLabel("Departamento").selectOption(opciones.departamento ?? "Santander");
  await page.getByLabel("Municipio de entrega").selectOption(opciones.municipio ?? "Bucaramanga");
  await page.getByLabel("Café Casa Martínez").check();
  await page.getByText("Los dos", { exact: true }).click();
  await page.getByLabel("Volumen estimado").fill("10 bolsas de 500 g\nal mes");
  await page.getByText("Cada mes", { exact: true }).click();
}

/** Intercepta el clic en el enlace `mailto:` que arma el sitio (no hay programa de correo en la prueba). */
async function capturarMailto(page: Page) {
  await page.addInitScript(() => {
    document.addEventListener(
      "click",
      (e) => {
        const a = (e.target as Element | null)?.closest?.("a");
        if (a && a.href.startsWith("mailto:")) {
          (window as unknown as { __mailto: string[] }).__mailto = [...((window as unknown as { __mailto?: string[] }).__mailto ?? []), a.href];
          e.preventDefault();
        }
      },
      true,
    );
  });
}
const mailtos = (page: Page) => page.evaluate(() => (window as unknown as { __mailto?: string[] }).__mailto ?? []);

test.describe("/negocios/", () => {
  test.skip(!ABIERTA, "Solo con NEGOCIOS_PREVISUALIZAR=si (npm run e2e:negocios) o con la Política de datos 1.1 publicada");

  test("estructura, textos de legal y navegación", async ({ page }) => {
    const r = await page.goto("/negocios/");
    expect(r?.status()).toBe(200);
    await expect(page).toHaveTitle("Café para negocios | De Santander");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Café santandereano para su negocio");
    await expect(page.getByRole("link", { name: "Pedir cotización" })).toHaveAttribute("href", "#cotizar");
    await expect(page.getByRole("link", { name: "Ver los cafés" })).toHaveAttribute("href", "#cafes");
    for (const t of ["Origen a la vista", "Bolsas cerradas de fábrica", "Cotización por el chat", "Hoteles", "Empresas y oficinas", "Cafeterías", "Restaurantes"]) {
      await expect(page.getByRole("heading", { name: t })).toBeVisible();
    }
    // Navegación: encabezado con aria-current, pie con el enlace.
    await expect(page.getByRole("navigation", { name: "Principal" }).first().getByRole("link", { name: "Negocios" })).toHaveAttribute("aria-current", "page");
    await expect(page.locator("footer").getByRole("link", { name: "Para negocios" })).toHaveAttribute("href", "/negocios/");
    // Previsualización con la Política 1.0: noindex. Con la 1.1 publicada la página se indexa.
    if (PREVISUALIZACION && !POLITICA_VIGENTE) await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    else await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  });

  test("P44 a y P46 a: solo cafés con NSA, sin precios ni «Gramo a»", async ({ page }) => {
    await page.goto("/negocios/");
    const tarjetas = page.getByTestId("tarjeta-cafe-negocios");
    await expect(tarjetas).toHaveCount(1);
    await expect(tarjetas.first()).toContainText("Café Casa Martínez");
    await expect(page.getByText("Café Arreboles")).toHaveCount(0);
    await expect(page.getByLabel("Café Arreboles")).toHaveCount(0);
    await expect(tarjetas.first().getByRole("link", { name: "Ver precios en la ficha" })).toHaveAttribute("href", "/cafes/cafe-casa-martinez/");
    const texto = await page.locator("main").innerText();
    expect(texto).not.toMatch(/\$|Gramo a/);
    await expect(tarjetas.first()).toContainText("Tamaños: 250 g · 500 g · 2,5 kg");
    await expect(tarjetas.first()).toContainText("Presentación: Grano · Molido");
  });

  test("ninguna expresión prohibida de §11.12 en la página", async ({ page }) => {
    await page.goto("/negocios/");
    // El aviso de privacidad (texto de legal) nombra el NIT y las casillas citan la política: se excluyen del formulario.
    const texto = (await page.locator("main").innerText()).replace(/De Santander SAS \(NIT[\s\S]*?\/legal\/privacidad\//, "");
    for (const p of ["suministro", "abastecimiento", "mayorista", "descuento", "pedido mínimo", "mínimo", "exclusivo", "crédito", "contraentrega", "premium", "gourmet", "el mejor", "exótico", "directo del caficultor", "café de especialidad", "muestra gratis", "Café de Santander"]) {
      // «contraentrega» solo aparece en la negación del pago («No recibimos efectivo ni pagos contraentrega»).
      const permitida = p === "contraentrega" ? 1 : 0;
      expect(texto.toLowerCase().split(p.toLowerCase()).length - 1, p).toBe(permitida);
    }
    expect(texto).not.toMatch(/\p{Emoji_Presentation}/u);
    await expect(page.getByTestId("salvedad-volumen")).toContainText("el plazo no pasa de 30 días calendario");
  });

  test("las tarjetas de segmento preseleccionan el tipo y llevan el foco al formulario, sin tocar la URL", async ({ page }) => {
    await page.goto("/negocios/");
    const url = page.url();
    await page.getByRole("button", { name: "Cotizar para cafeterías" }).click();
    await expect(page.getByLabel("Cafetería")).toBeChecked();
    await expect(page.locator("#titulo-cotizar")).toBeFocused();
    await expect(page.getByTestId("anuncio-preseleccion")).toHaveText("Tipo de negocio: Cafetería");
    expect(page.url()).toBe(url);
    // Se puede cambiar.
    await page.getByText("Restaurante", { exact: true }).click();
    await expect(page.getByLabel("Restaurante")).toBeChecked();
  });

  test("«Cotizar este café» marca el café en el formulario", async ({ page }) => {
    await page.goto("/negocios/");
    await page.getByRole("button", { name: "Cotizar este café" }).click();
    await expect(page.getByLabel("Café Casa Martínez")).toBeChecked();
    await expect(page.locator("#titulo-cotizar")).toBeFocused();
  });

  test("con datos incompletos no se abre nada y aparece el resumen de errores con foco", async ({ page }) => {
    await page.goto("/negocios/");
    const abiertas: string[] = [];
    page.on("popup", (p) => abiertas.push(p.url()));
    await capturarMailto(page);
    await page.goto("/negocios/");
    await page.getByRole("button", { name: "Enviar por WhatsApp" }).click();
    const resumen = page.getByTestId("resumen-errores");
    await expect(resumen).toBeFocused();
    await expect(resumen).toContainText("Revise estos datos para enviar su solicitud:");
    for (const e of ["Escriba el nombre del negocio.", "Elija el tipo de negocio.", "Escriba su nombre.", "Elija el municipio de entrega.", "Elija al menos un café o «Quiero que me recomienden».", "Elija la presentación.", "Cuéntenos el volumen estimado.", "Elija la frecuencia.", "Para enviar su solicitud, autorice el tratamiento de sus datos."]) {
      await expect(resumen).toContainText(e);
    }
    await page.getByRole("button", { name: "Enviar por correo" }).click();
    await page.waitForTimeout(300);
    expect(abiertas).toEqual([]);
    expect(await mailtos(page)).toEqual([]);
    // Un enlace del resumen lleva al campo.
    await resumen.getByRole("link", { name: "Escriba el nombre del negocio." }).click();
    await expect(page.getByLabel("Nombre del negocio")).toBeFocused();
    expect(page.url()).not.toContain("?");
  });

  test("sin la casilla de autorización no se abre nada aunque todo lo demás esté completo", async ({ page }) => {
    await page.goto("/negocios/");
    const abiertas: string[] = [];
    page.on("popup", (p) => abiertas.push(p.url()));
    await llenar(page);
    await expect(page.getByTestId("grupo-cafes")).toBeVisible();
    await expect(page.locator("#autorizacion")).not.toBeChecked();
    await page.getByRole("button", { name: "Enviar por WhatsApp" }).click();
    await expect(page.getByTestId("resumen-errores")).toContainText("Para enviar su solicitud, autorice el tratamiento de sus datos.");
    await page.waitForTimeout(300);
    expect(abiertas).toEqual([]);
  });

  test("WhatsApp: abre wa.me en el mismo clic con el mensaje de §11.8, sin datos en la URL ni en el navegador, y se pierde al recargar", async ({ page }) => {
    // Ninguna petición lleva datos del formulario ni usa un método que envíe cuerpo (los prefetch de enlaces del sitio no cuentan).
    const peticiones: { url: string; metodo: string; cuerpo: string }[] = [];
    page.on("request", (r) => peticiones.push({ url: r.url(), metodo: r.method(), cuerpo: r.postData() ?? "" }));
    await page.context().route(/^https:\/\/(api\.)?wa\.me\//, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<title>WhatsApp</title>" }));
    await page.goto("/negocios/");
    await llenar(page, { correo: "ana@hotel.co" });
    await page.locator("#autorizacion").check();
    const [popup] = await Promise.all([page.waitForEvent("popup"), page.getByRole("button", { name: "Enviar por WhatsApp" }).click()]);
    await popup.waitForURL(/wa\.me\//);
    const enlace = new URL(popup.url());
    expect(enlace.pathname).toBe(`/${leerConfig("whatsapp")}`);
    const texto = enlace.searchParams.get("text") ?? "";
    await popup.close();
    expect(texto).toBe(
      [
        "¡Hola, De Santander! Les escribo desde la página Para negocios. Envío una solicitud de cotización; todavía no es un pedido.",
        "",
        "Negocio: Hotel El Cañón",
        "Tipo de negocio: Hotel",
        "Contacto: Ana Pérez",
        "Celular: 300 123 4567",
        "Correo: ana@hotel.co",
        "Entrega en: Bucaramanga (Santander)",
        "Cafés de interés: Café Casa Martínez",
        "Presentación: Grano entero y molido",
        "Volumen estimado: 10 bolsas de 500 g al mes",
        "Frecuencia: Cada mes",
        "",
        CONSTANCIA(),
      ].join("\n"),
    );
    expect(texto).not.toMatch(/DS-/);
    expect(texto.length).toBeLessThan(2000);

    // Bloque «Solicitud lista».
    const listo = page.getByTestId("solicitud-lista");
    await expect(listo).toContainText("Solicitud lista");
    await expect(listo).toContainText("Se abrió WhatsApp con su solicitud escrita. Nos llega solo cuando usted envía ese mensaje.");
    // El formulario no se vacía solo.
    await expect(page.getByLabel("Nombre del negocio")).toHaveValue("Hotel El Cañón");

    // Privacidad: sin datos en la URL, en el almacenamiento ni en peticiones nuevas.
    expect(page.url()).not.toMatch(/\?|Hotel|300/);
    const almacenado = await page.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }) + JSON.stringify(history.state ?? null) + document.cookie);
    expect(almacenado).not.toMatch(/Hotel|Ana|300|ana@/);
    expect(peticiones.filter((p) => !["GET", "HEAD"].includes(p.metodo) || p.cuerpo !== "")).toEqual([]);
    expect(peticiones.filter((p) => /Hotel|Ana P|3001234567|300 123|ana@hotel/.test(decodeURIComponent(p.url)) && !p.url.includes("wa.me"))).toEqual([]);

    // «Volver a abrir» reabre el mismo enlace; «Copiar mensaje» da su aviso.
    const [otra] = await Promise.all([page.waitForEvent("popup"), listo.getByRole("button", { name: "Volver a abrir" }).click()]);
    await otra.waitForURL(/wa\.me\//);
    expect(new URL(otra.url()).searchParams.get("text")).toBe(texto);
    await otra.close();
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    await listo.getByRole("button", { name: "Copiar mensaje" }).click();
    await expect(page.getByTestId("mensaje-copiado")).toHaveText(`Mensaje copiado. Péguelo en un chat con el +57 300 112 9874 o en un correo a ${leerConfig("correo_contacto")}.`);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(texto);

    // Un cambio retira el bloque (la copia ya no coincidiría).
    await page.getByLabel("Su nombre").fill("Ana María Pérez");
    await expect(listo).toHaveCount(0);
    await page.getByRole("button", { name: "Enviar por WhatsApp" }).click().catch(() => undefined);

    // Al recargar, el formulario está vacío.
    await page.reload();
    await expect(page.getByLabel("Nombre del negocio")).toHaveValue("");
    await expect(page.locator("#autorizacion")).not.toBeChecked();
  });

  test("correo: arma el mailto de §11.8 a correo_contacto con saltos %0D%0A", async ({ page }) => {
    await capturarMailto(page);
    await page.goto("/negocios/");
    await llenar(page);
    await page.locator("#autorizacion").check();
    await page.getByRole("button", { name: "Enviar por correo" }).click();
    const [enlace] = await mailtos(page);
    expect(enlace.startsWith(`mailto:${leerConfig("correo_contacto")}?subject=`)).toBe(true);
    expect(enlace).toContain("%0D%0A");
    const asunto = decodeURIComponent(enlace.split("subject=")[1].split("&body=")[0]);
    expect(asunto).toBe("Solicitud de cotización para negocios: Hotel El Cañón");
    const cuerpo = decodeURIComponent(enlace.split("&body=")[1]);
    expect(cuerpo.startsWith("Hola, De Santander:\r\n\r\nLes escribo desde la página Para negocios. Envío una solicitud de cotización; todavía no es un pedido.\r\n\r\nNegocio: Hotel El Cañón")).toBe(true);
    expect(cuerpo.endsWith(CONSTANCIA())).toBe(true);
    await expect(page.getByTestId("solicitud-lista")).toContainText("Se abrió su correo con la solicitud escrita. Nos llega solo cuando usted envía ese correo.");
  });

  test("un correo mal escrito se rechaza; «Empezar de nuevo» vacía todo, también la casilla", async ({ page }) => {
    await page.context().route(/^https:\/\/(api\.)?wa\.me\//, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "x" }));
    await page.goto("/negocios/");
    await llenar(page, { correo: "sin-arroba" });
    await page.locator("#autorizacion").check();
    await page.getByRole("button", { name: "Enviar por WhatsApp" }).click();
    await expect(page.getByTestId("resumen-errores")).toContainText("Revise el correo o déjelo en blanco.");
    await page.getByLabel(/^Correo/).fill("");
    const [popup] = await Promise.all([page.waitForEvent("popup"), page.getByRole("button", { name: "Enviar por WhatsApp" }).click()]);
    await popup.close();
    await page.getByRole("button", { name: "Empezar de nuevo" }).click();
    await expect(page.getByLabel("Nombre del negocio")).toHaveValue("");
    await expect(page.locator("#autorizacion")).not.toBeChecked();
    await expect(page.getByLabel("Casa Martínez")).not.toBeChecked();
    await expect(page.getByTestId("solicitud-lista")).toHaveCount(0);
  });

  test("la casilla de autorización y el aviso de privacidad llevan el texto de legal con la versión de config.csv", async ({ page }) => {
    await page.goto("/negocios/");
    const politica = `Política de tratamiento de datos versión ${leerConfig("version_politica_datos")} del ${fechaEnLetras(leerConfig("fecha_politica_datos"))}`;
    await expect(page.locator("label", { has: page.locator("#autorizacion") })).toContainText(
      `Autorizo a ${leerConfig("razon_social")} a tratar los datos que escribí en este formulario para responder mi solicitud de cotización, enviarme la cotización, hacerle seguimiento, coordinar la muestra si la pedí y, si decido comprar, atender mi pedido, por WhatsApp o por correo. Entiendo que la solicitud viaja por WhatsApp (Meta) o por mi correo, y que algunos servicios tratan los datos fuera de Colombia. Leí la ${politica}.`,
    );
    await expect(page.locator("#autorizacion")).not.toBeChecked();
    const aviso = page.getByTestId("aviso-privacidad-cotizacion");
    await expect(aviso).toContainText(`${leerConfig("razon_social")} (NIT ${leerConfig("nit")}, ${leerConfig("correo_contacto")}, WhatsApp +57 300 112 9874) trata los datos de esta solicitud`);
    await expect(aviso.getByRole("link", { name: "/legal/privacidad/" })).toHaveAttribute("href", "/legal/privacidad/");
    await expect(page.locator("form")).not.toHaveAttribute("action", /.*/);
    await expect(page.locator("form")).not.toHaveAttribute("method", /.*/);
    await expect(page.locator("form button:not([type=button])")).toHaveCount(0);
  });

  test("comuna: solo con Bucaramanga y la promoción vigente; se vacía al cambiar de municipio y no sale si no es de la lista", async ({ page }) => {
    const vigente = estadoEnvioGratisE2E().tipo === "vigente";
    await page.goto("/negocios/");
    await page.getByLabel("Departamento").selectOption("Santander");
    await page.getByLabel("Municipio de entrega").selectOption("Girón");
    await expect(page.getByTestId("campo-comuna")).toHaveCount(0);
    await page.getByLabel("Municipio de entrega").selectOption("Bucaramanga");
    if (!vigente) {
      await expect(page.getByTestId("campo-comuna")).toHaveCount(0);
      return;
    }
    await expect(page.getByTestId("campo-comuna")).toBeVisible();
    await page.getByLabel(/^Comuna/).selectOption("Mutis");
    await page.getByLabel("Municipio de entrega").selectOption("Girón");
    await expect(page.getByTestId("campo-comuna")).toHaveCount(0);
    await page.getByLabel("Municipio de entrega").selectOption("Bucaramanga");
    await expect(page.getByLabel(/^Comuna/)).toHaveValue("");
    // Con una comuna elegida, el mensaje la lleva y no dice «envío gratis».
    await page.context().route(/^https:\/\/(api\.)?wa\.me\//, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "x" }));
    await llenar(page);
    await page.getByLabel(/^Comuna/).selectOption("Mutis");
    await page.locator("#autorizacion").check();
    const [popup] = await Promise.all([page.waitForEvent("popup"), page.getByRole("button", { name: "Enviar por WhatsApp" }).click()]);
    await popup.waitForURL(/wa\.me\//);
    const texto = new URL(popup.url()).searchParams.get("text") ?? "";
    expect(texto).toContain("Entrega en: Bucaramanga (Santander)\nComuna: Mutis\n");
    expect(texto).not.toMatch(/gratis|\$/i);
  });

  test("LEG-223: listas y ayuda de la comuna en «usted» solo en /negocios/", async ({ page }) => {
    await page.goto("/negocios/");
    await expect(page.getByLabel("Departamento")).toContainText("Elija el departamento");
    await expect(page.getByLabel("Municipio de entrega")).toBeDisabled();
    await expect(page.getByTestId("formulario-cotizacion")).toContainText("Elija el departamento");
    await page.getByLabel("Departamento").selectOption("Santander");
    await expect(page.getByLabel("Municipio de entrega").locator("option").first()).toHaveText("Elija el municipio");
    if (estadoEnvioGratisE2E().tipo !== "vigente") return;
    await page.getByLabel("Municipio de entrega").selectOption("Bucaramanga");
    const comuna = page.getByTestId("campo-comuna");
    await expect(comuna.locator("option").first()).toHaveText("Elija la comuna");
    await expect(comuna).toContainText("Envío gratis si la dirección de entrega está en ");
    await expect(comuna).toContainText("Si no elige una de ellas, se aplica la tarifa normal. Verificamos la dirección por el chat antes de que acepte el total.");
    await page.getByLabel(/^Comuna/).selectOption("Mutis");
    await expect(comuna).toContainText("El envío es gratis si la dirección de entrega está en Mutis. Lo verificamos por el chat antes de que acepte el total.");
    // Las ayudas del paso Envío del pedido no cambian: siguen en «tú» (el pedido tiene su propia prueba).
    expect(await comuna.innerText()).not.toMatch(/\btu\b|\beliges\b/i);
  });

  test("LEG-224: si falla el portapapeles se dice y el mensaje queda abierto y seleccionado", async ({ page }) => {
    await page.context().route(/^https:\/\/(api\.)?wa\.me\//, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "x" }));
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.reject(new Error("sin permiso")) }, configurable: true });
    });
    await page.goto("/negocios/");
    await llenar(page);
    await page.locator("#autorizacion").check();
    const [popup] = await Promise.all([page.waitForEvent("popup"), page.getByRole("button", { name: "Enviar por WhatsApp" }).click()]);
    await popup.close();
    const listo = page.getByTestId("solicitud-lista");
    await listo.getByRole("button", { name: "Copiar mensaje" }).click();
    await expect(page.getByTestId("copia-fallida")).toHaveText(
      `No pudimos copiar el mensaje. Lo dejamos abierto y seleccionado en «Ver el mensaje»: cópielo y péguelo en un chat con el +57 300 112 9874 o en un correo a ${leerConfig("correo_contacto")}.`,
    );
    await expect(page.getByTestId("copia-fallida")).toHaveAttribute("role", "status");
    await expect(page.locator("#mensaje-cotizacion")).toBeVisible();
    expect(await page.evaluate(() => window.getSelection()?.toString().startsWith("¡Hola, "))).toBe(true);
    await expect(page.getByTestId("mensaje-copiado")).toHaveCount(0);
  });

  test("bloque de envío gratis solo con la promoción vigente; la terminada muestra su aviso", async ({ page }) => {
    const estado = estadoEnvioGratisE2E();
    await page.goto("/negocios/");
    const bloque = page.getByTestId("envio-gratis-negocios");
    if (estado.tipo === "vigente") {
      await expect(bloque).toContainText("Envío gratis en siete comunas de Bucaramanga, con cualquier peso, si verificamos por el chat que la dirección está en una de ellas.");
      await expect(page.getByTestId("salvedad-volumen")).toContainText("Salvo en las siete comunas de Bucaramanga con envío gratis.");
      await expect(bloque.getByRole("link", { name: "Ver condiciones" })).toHaveAttribute("href", "/envios/#envio-gratis");
      // LEG-220: la cifra no se titula «Envío gratis»; la condición no va en letra menor que el anuncio.
      await expect(bloque.locator(".ds-stat__num")).toHaveText("Siete comunas");
    } else if (estado.tipo === "terminada" && estado.avisoVisible) {
      await expect(bloque).toContainText("terminó el");
      await expect(bloque.locator(".ds-stat__num")).toHaveText("Promoción terminada");
      await expect(bloque).not.toContainText("Envío gratis en siete comunas de Bucaramanga, con cualquier peso");
    } else {
      await expect(bloque).toHaveCount(0);
      await expect(page.getByTestId("salvedad-volumen")).not.toContainText("Salvo en las siete comunas");
    }
  });

  test("la cifra de plazos sale de plazos_envio.csv y enlaza al numeral 6 de /envios/", async ({ page }) => {
    await page.goto("/negocios/");
    await expect(page.locator("#logistica")).toContainText("Hasta 3 días hábiles en Bucaramanga y su área metropolitana, y hasta 10 días hábiles en el resto del país, contados desde el día hábil siguiente al pago.");
    await expect(page.locator("#logistica").getByRole("link", { name: "Ver plazos por zona" })).toHaveAttribute("href", "/envios/#6-plazos-de-entrega");
    await page.goto("/envios/");
    await expect(page.locator(`[id="6-plazos-de-entrega"]`)).toHaveCount(1);
  });

  test("inicio: bloque breve hacia /negocios/ y enlace del encabezado en celular", async ({ page }) => {
    await page.goto("/");
    const bloque = page.getByTestId("bloque-negocios-inicio");
    await expect(bloque).toContainText("¿Compras café para un negocio?");
    await expect(bloque).toContainText("Pide una cotización para tu hotel, oficina, cafetería o restaurante.");
    await bloque.getByRole("link", { name: "Ver Para negocios" }).click();
    await expect(page).toHaveURL(/\/negocios\/$/);
    await page.setViewportSize({ width: 360, height: 800 });
    await expect(page.getByTestId("tira-navegacion").getByRole("link", { name: "Negocios" })).toHaveAttribute("aria-current", "page");
  });

  test("el sitio con JavaScript desactivado muestra los enlaces directos y ningún formulario", async ({ browser }) => {
    const contexto = await browser.newContext({ javaScriptEnabled: false, locale: "es-CO" });
    const page = await contexto.newPage();
    await page.goto("/negocios/");
    const sin = page.getByTestId("sin-javascript-negocios");
    await expect(sin.getByRole("link", { name: /WhatsApp/ })).toHaveAttribute("href", `https://wa.me/${leerConfig("whatsapp")}`);
    await expect(sin.getByRole("link", { name: leerConfig("correo_contacto") })).toHaveAttribute("href", `mailto:${leerConfig("correo_contacto")}`);
    await expect(sin.locator("form")).toHaveCount(0);
    await expect(page.getByTestId("formulario-cotizacion")).toBeHidden();
    await contexto.close();
  });

  for (const ancho of [360, 1280]) {
    test(`axe sin violaciones serias a ${ancho} px (reposo, errores y «Solicitud lista»)`, async ({ page }) => {
      await page.setViewportSize({ width: ancho, height: 900 });
      await page.context().route(/^https:\/\/(api\.)?wa\.me\//, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "x" }));
      await page.goto("/negocios/");
      expect(await violacionesGraves(page)).toEqual([]);
      await page.getByRole("button", { name: "Enviar por WhatsApp" }).click();
      await expect(page.getByTestId("resumen-errores")).toBeVisible();
      expect(await violacionesGraves(page)).toEqual([]);
      await llenar(page);
      await page.locator("#autorizacion").check();
      const [popup] = await Promise.all([page.waitForEvent("popup"), page.getByRole("button", { name: "Enviar por WhatsApp" }).click()]);
      await popup.close();
      await expect(page.getByTestId("solicitud-lista")).toBeVisible();
      expect(await violacionesGraves(page)).toEqual([]);
    });

    test(`sin scroll horizontal a ${ancho} px`, async ({ page }) => {
      await page.setViewportSize({ width: ancho, height: 900 });
      await page.goto("/negocios/");
      const desborde = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(desborde).toBeLessThanOrEqual(0);
    });
  }
});
