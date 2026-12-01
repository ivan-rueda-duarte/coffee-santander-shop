import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { fechaEnLetras, leerConfig } from "./ayudas";

// Ronda QA 2026-12-01 — página «Para negocios» (docs/qa/2026-12-01-negocios-b2b.md).
// Complementa e2e/negocios.spec.ts (desarrollador) con lo que esa suite no cubre: texto letra por letra contra
// microcopy §11, expresiones prohibidas en página, inicio, pie y metadatos, almacenamiento completo (IndexedDB, Cache
// Storage, history.length), Enter en un campo, teclado, contraste calculado, reflujo a 320 px y zoom 200 %, movimiento
// reducido, sin JavaScript y los estados que dependen de datos (café agotado, sin cafés con NSA, promoción apagada o
// terminada, Política 1.1 publicada, basePath).
//
// Cómo correrla (ver el informe):
//   - Previsualización: NEGOCIOS_PREVISUALIZAR=si E2E_PUERTO=<p> (servidor de un build con NEGOCIOS_PREVISUALIZAR=si).
//   - Variantes de datos (copias de HEAD construidas aparte, nunca el CSV del repositorio):
//       E2E_NEG_AGOTADO_URL    Casa Martínez con todos sus tamaños agotados (previsualización)
//       E2E_NEG_SINNSA_URL     ningún café activo con NSA (previsualización)
//       E2E_NEG_NOPROMO_URL    envio_gratis_desde vacío (previsualización)
//       E2E_NEG_TERMINADA_URL  envio_gratis_terminada = 2026-11-30 (previsualización)
//       E2E_NEG_POLITICA11_URL version_politica_datos = 1.1, sin variable (compuerta abierta de verdad)
//       E2E_NEG_PAGES_URL      lo mismo con GITHUB_PAGES=true, servido bajo /coffee-santander-shop/
//   - Build normal (sin variable): solo corre el bloque de la compuerta cerrada.

const PREVISUALIZACION = process.env.NEGOCIOS_PREVISUALIZAR === "si";
const POLITICA_VIGENTE = Number.parseFloat(leerConfig("version_politica_datos")) >= 1.1;
const CERRADA = !PREVISUALIZACION && !POLITICA_VIGENTE;
/** La página existe en el build: previsualización local o Política de datos 1.1 publicada (compuerta abierta, LEG-204). */
const ABIERTA = PREVISUALIZACION || POLITICA_VIGENTE;
const RUTA = "/negocios/";
const WA = () => leerConfig("whatsapp");
const WA_FORMATO = () => WA().replace(/^(57)(\d{3})(\d{3})(\d{4})$/, "+$1 $2 $3 $4");
const POLITICA = () => `Política de tratamiento de datos versión ${leerConfig("version_politica_datos")} del ${fechaEnLetras(leerConfig("fecha_politica_datos"))}`;
const CONSTANCIA = () =>
  `Autorizo el tratamiento de mis datos para responder esta solicitud de cotización, hacerle seguimiento, coordinar la muestra si la pedí y, si compro, atender mi pedido, según la Política de tratamiento de datos v${leerConfig("version_politica_datos")} del ${fechaEnLetras(leerConfig("fecha_politica_datos"))}.`;

const normal = (t: string) => t.replace(/\s+/g, " ").trim();

async function textoDe(page: Page, selector = "main"): Promise<string> {
  return normal(await page.locator(selector).innerText());
}

async function violacionesGraves(page: Page) {
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  return r.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 4).map((n) => n.target.join(" ")).join(" | ")}`);
}

/**
 * Contraste calculado de todo texto visible: color del texto contra el fondo efectivo (capas de fondo semitransparentes
 * compuestas hacia arriba). Cualquier formato de color (oklch, color-mix) se convierte con un canvas. Umbral 4,5:1, o 3:1
 * para texto grande (≥ 24 px, o ≥ 18,66 px en negrita).
 */
async function textosBajoContraste(page: Page, raiz = "main") {
  return page.evaluate((sel) => {
    const lienzo = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
    const rgba = (c: string): [number, number, number, number] => {
      lienzo.clearRect(0, 0, 1, 1);
      lienzo.fillStyle = "#000";
      lienzo.fillStyle = c;
      lienzo.fillRect(0, 0, 1, 1);
      const d = lienzo.getImageData(0, 0, 1, 1).data;
      const alfa = c === "transparent" ? 0 : d[3] / 255;
      if (alfa === 0) return [0, 0, 0, 0];
      return [d[0] / alfa, d[1] / alfa, d[2] / alfa, alfa].map((v, i) => (i < 3 ? Math.min(255, v) : v)) as [number, number, number, number];
    };
    const sobre = (a: [number, number, number, number], b: [number, number, number]): [number, number, number] => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3])) as [number, number, number];
    const fondo = (el: Element | null): [number, number, number] => {
      const capas: [number, number, number, number][] = [];
      for (let e = el; e; e = e.parentElement) {
        const c = rgba(getComputedStyle(e).backgroundColor);
        if (c[3] > 0) capas.push(c);
        if (c[3] >= 1) break;
      }
      let res: [number, number, number] = [255, 255, 255];
      for (const c of capas.reverse()) res = sobre(c, res);
      return res;
    };
    const lum = ([r, g, b]: number[]) => {
      const f = (v: number) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const fallos: string[] = [];
    const base = document.querySelector(sel);
    if (!base) return ["sin raíz " + sel];
    const recorrer = document.createTreeWalker(base, NodeFilter.SHOW_TEXT);
    const vistos = new Set<Element>();
    for (let n = recorrer.nextNode(); n; n = recorrer.nextNode()) {
      const el = n.parentElement;
      if (!el || vistos.has(el) || !n.textContent?.trim()) continue;
      vistos.add(el);
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      if (r.width < 2 || r.height < 2 || cs.visibility === "hidden" || Number(cs.opacity) === 0) continue;
      if (el.closest("[aria-hidden=true], .sr-only, noscript, [inert]") || el.closest("option, select")) continue;
      // Texto que el navegador pinta transparente a propósito (el select superpuesto, QA-002) o deshabilitado (exento en WCAG).
      if (el.closest(":disabled, [aria-disabled=true]")) continue;
      const tinta = rgba(cs.color);
      if (tinta[3] === 0) continue;
      const bg = fondo(el);
      const fg = sobre(tinta, bg);
      const l1 = lum(fg);
      const l2 = lum(bg);
      const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      const tam = Number.parseFloat(cs.fontSize);
      const grande = tam >= 24 || (tam >= 18.66 && Number(cs.fontWeight) >= 700);
      if (ratio < (grande ? 3 : 4.5)) fallos.push(`${ratio.toFixed(2)}:1 «${n.textContent.trim().slice(0, 50)}» (${cs.color} sobre rgb(${bg.map(Math.round).join(",")}))`);
    }
    return fallos;
  }, raiz);
}

async function llenar(page: Page, o: { correo?: string; municipio?: string; departamento?: string; cafe?: boolean; recomendar?: boolean; muestra?: boolean } = {}) {
  await page.getByLabel("Nombre del negocio").fill("Cafetería La Mesa");
  await page.locator("label.ds-pildora", { hasText: /^Cafetería$/ }).click();
  await page.getByLabel("Su nombre").fill("Luis Gómez");
  await page.getByLabel("Celular").fill("3157654321");
  if (o.correo) await page.getByLabel(/^Correo/).fill(o.correo);
  await page.getByLabel("Departamento").selectOption(o.departamento ?? "Santander");
  await page.getByLabel("Municipio de entrega").selectOption(o.municipio ?? "Bucaramanga");
  if (o.cafe ?? true) await page.getByLabel("Café Casa Martínez").check();
  if (o.recomendar) await page.getByLabel("Quiero que me recomienden").check();
  await page.locator("label.ds-pildora", { hasText: /^Molido$/ }).click();
  await page.getByLabel("Volumen estimado").fill("6 bolsas de 1 kg");
  await page.locator("label.ds-pildora", { hasText: /^Cada 15 días$/ }).click();
  if (o.muestra) await page.getByLabel("Quiero una muestra").check();
}

async function capturarMailto(page: Page) {
  await page.addInitScript(() => {
    document.addEventListener(
      "click",
      (e) => {
        const a = (e.target as Element | null)?.closest?.("a");
        if (a && a.href.startsWith("mailto:")) {
          const w = window as unknown as { __mailto?: string[] };
          w.__mailto = [...(w.__mailto ?? []), a.href];
          e.preventDefault();
        }
      },
      true,
    );
  });
}

const simularWhatsapp = (page: Page) => page.context().route(/^https:\/\/(api\.)?wa\.me\//, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<title>WhatsApp</title>" }));

async function textoWhatsapp(page: Page): Promise<string> {
  const [popup] = await Promise.all([page.waitForEvent("popup"), page.getByRole("button", { name: "Enviar por WhatsApp" }).click()]);
  await popup.waitForURL(/wa\.me\//);
  const u = new URL(popup.url());
  await popup.close();
  expect(u.pathname).toBe(`/${WA()}`);
  return u.searchParams.get("text") ?? "";
}

// ---------------------------------------------------------------------------------------------------------------------
// 1. Previsualización con los datos del repositorio
// ---------------------------------------------------------------------------------------------------------------------
test.describe("QA 2026-12-01 · /negocios/", () => {
  test.skip(!ABIERTA, "Solo con NEGOCIOS_PREVISUALIZAR=si o con la Política de datos 1.1 publicada (version_politica_datos ≥ 1.1)");

  test("§11.1 a §11.6: cada texto de la página, letra por letra", async ({ page }) => {
    await page.goto(RUTA);
    const t = await textoDe(page);
    const ciudad = leerConfig("ciudad_despacho");
    const esperados = [
      // §11.1 (el antetítulo se escribe en minúscula y la hoja de estilos lo pone en mayúsculas)
      "Café santandereano para su negocio",
      `Para hoteles, empresas y oficinas, cafeterías y restaurantes. Vendemos cafés de marcas de Santander, en bolsas cerradas de fábrica, y despachamos desde ${ciudad}. Pida su cotización por WhatsApp.`,
      "Pedir cotización",
      "Ver los cafés",
      // §11.2
      "Origen a la vista",
      "Cada café dice de qué provincia y municipio de Santander viene. En su ficha están los demás datos que publicamos, con respaldo del rótulo o del fabricante.",
      "Bolsas cerradas de fábrica",
      "Le entregamos cada café en su bolsa cerrada, tal como la empaca su fabricante, en grano o molido según el café. No reempacamos ni molemos a pedido.",
      "Cotización por el chat",
      "Le confirmamos por WhatsApp la disponibilidad, el envío y el total antes de que pague. Pedir una cotización no lo compromete a comprar.",
      // §11.3
      "Hoteles",
      "Para el desayuno, el restaurante del hotel o las habitaciones. Cuéntenos cuánto café usa y le preparamos la cotización.",
      "Cotizar para hoteles",
      "Empresas y oficinas",
      "Para la cafetera de la oficina, las reuniones o un detalle para su equipo o sus clientes.",
      "Cotizar para empresas",
      "Cafeterías",
      "Para preparar en su barra. El café molido viene molido de fábrica; si muele en su local, elija grano.",
      "Cotizar para cafeterías",
      "Restaurantes",
      "Para el café de la carta y la sobremesa.",
      "Cotizar para restaurantes",
      "Los cafés que puede pedir",
      "Son los cafés de la tienda, con la marca de su fabricante. Elija en el formulario los que le interesan.",
      "Ver precios en la ficha",
      "Cotizar este café",
      `En la tienda puede pedir hasta ${leerConfig("max_cantidad")} bolsas por café y presentación. Para cantidades mayores, coordinamos el pedido por WhatsApp.`,
      // §11.4
      "¿Quiere probar antes? Pida una muestra en el formulario. Las muestras son bolsas cerradas, tal como las empaca el fabricante. Las condiciones se las confirmamos por el chat antes de enviarla.",
      "Quiero una muestra",
      "Le confirmamos por el chat qué café y qué tamaño podemos enviarle, si tiene costo y quién paga el envío.",
      // §11.5
      "Así le llega",
      "Esta página no usa el carrito: su solicitud sale por WhatsApp o por correo. Si prefiere comprar de una vez, agregue los cafés al carrito desde el catálogo.",
      `Despachamos desde ${ciudad} a todo Colombia. El envío se calcula por zona y peso, como en cualquier pedido.`,
      `Hasta 3 días hábiles en ${ciudad} y su área metropolitana, y hasta 10 días hábiles en el resto del país, contados desde el día hábil siguiente al pago.`,
      "Ver plazos por zona",
      "Si su pedido pesa más de 5 kg o va a un destino de zona 5, el envío y el plazo se cotizan: se los confirmamos por WhatsApp antes de que pague, y el plazo no pasa de 30 días calendario.",
      "Paga por transferencia bancaria o Bre-B después de aceptar el total en el chat, y despachamos cuando recibimos el pago. No recibimos efectivo ni pagos contraentrega.",
      `Los precios son los publicados en cada ficha, con IVA del ${leerConfig("iva_tarifa")} % incluido.`,
      "En cada compra emitimos factura electrónica.",
      "Si necesita café cada cierto tiempo, díganos la frecuencia. Le confirmamos la disponibilidad antes de cada pedido.",
      "Sus compras se rigen por los Términos y condiciones y por Envíos, devoluciones, retracto y garantía.",
      // §11.6
      "Pida su cotización",
      "Llene sus datos y envíe la solicitud por WhatsApp o por correo. No es un pedido ni lo compromete a comprar. Le respondemos de lunes a viernes, de 7:00 a. m. a 5:00 p. m., con la disponibilidad, el precio y el envío.",
      "Todos los campos son obligatorios, salvo los marcados «opcional».",
      "Nombre del negocio",
      "Tipo de negocio",
      "Hotel",
      "Empresa u oficina",
      "Cafetería",
      "Restaurante",
      "Otro",
      "Su nombre",
      "Le respondemos por WhatsApp a este número.",
      "Correo (opcional)",
      "Solo si prefiere que le respondamos por correo.",
      "Municipio de entrega",
      "Cafés de interés",
      "Elija uno o varios.",
      "Quiero que me recomienden",
      "El molido viene molido de fábrica; no molemos a pedido.",
      "Grano entero",
      "Los dos",
      "Aún no lo sé",
      "Volumen estimado",
      "Con sus palabras: cuántas bolsas y de qué tamaño, por ejemplo «10 bolsas de 500 g al mes».",
      "Una sola vez",
      "Cada semana",
      "Cada 15 días",
      "Cada mes",
      "Enviar por WhatsApp",
      "Enviar por correo",
      // §11.7, con casilla, aviso y constancia de la Política 1.1 validada (C17)
      `Autorizo a ${leerConfig("razon_social")} a tratar los datos que escribí en este formulario para responder mi solicitud de cotización, enviarme la cotización, hacerle seguimiento, coordinar la muestra si la pedí y, si decido comprar, atender mi pedido, por WhatsApp o por correo. Entiendo que la solicitud viaja por WhatsApp (Meta) o por mi correo, y que algunos servicios tratan los datos fuera de Colombia. Leí la ${POLITICA()}.`,
      `${leerConfig("razon_social")} (NIT ${leerConfig("nit")}, ${leerConfig("correo_contacto")}, WhatsApp ${WA_FORMATO()}) trata los datos de esta solicitud para responderla, enviarle la cotización, hacerle un seguimiento breve, coordinar la muestra si la pide y, si decide comprar, atender su pedido. No los usamos para promociones. Este sitio no guarda lo que usted escribe: los datos viajan solo en el mensaje que usted envía por WhatsApp (Meta) o desde su propio correo, y los conservamos en WhatsApp Business y en nuestro correo (Google), que los tratan fuera de Colombia. Si no hay compra, los borramos a los doce (12) meses. Puede conocer, corregir o borrar sus datos y retirar su autorización. Si escribe datos de otra persona, cuente con su autorización; le enviaremos a ella esta política. Lea la política en /legal/privacidad/.`,
    ];
    const faltan = esperados.filter((e) => !t.includes(e));
    expect(faltan, "textos de §11 que no aparecen tal cual").toEqual([]);
    // Antetítulos (visibles en mayúsculas por CSS)
    for (const a of ["PARA NEGOCIOS", "LOS CAFÉS", "ENVÍO Y PAGO", "COTIZACIÓN"]) expect(t).toContain(a);
    // Un solo h1 y el texto alternativo de la foto (§11.1, LEG-104)
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('main img[alt="Cafetal en una ladera de montaña."]')).toHaveCount(1);
    // Enlaces del bloque de documentos y de anclas del hero
    await expect(page.locator("#logistica").getByRole("link", { name: "Términos y condiciones", exact: true })).toHaveAttribute("href", "/legal/terminos/");
    await expect(page.locator("#logistica").getByRole("link", { name: "Envíos, devoluciones, retracto y garantía" })).toHaveAttribute("href", "/envios/");
    await expect(page.getByRole("link", { name: "Pedir cotización" })).toHaveAttribute("href", "#cotizar");
    await expect(page.getByRole("link", { name: "Ver los cafés" })).toHaveAttribute("href", "#cafes");
  });

  test("§11.7: cada mensaje de error, letra por letra, y el foco en el resumen", async ({ page }) => {
    await page.goto(RUTA);
    await page.getByLabel(/^Correo/).fill("no-es-correo");
    await page.getByRole("button", { name: "Enviar por WhatsApp" }).click();
    const resumen = page.getByTestId("resumen-errores");
    await expect(resumen).toBeFocused();
    const t = normal(await resumen.innerText());
    for (const e of [
      "Revise estos datos para enviar su solicitud:",
      "Escriba el nombre del negocio.",
      "Elija el tipo de negocio.",
      "Escriba su nombre.",
      "Escriba un celular colombiano de 10 dígitos, por ejemplo 300 123 4567.",
      "Revise el correo o déjelo en blanco.",
      "Elija el municipio de entrega.",
      "Elija al menos un café o «Quiero que me recomienden».",
      "Elija la presentación.",
      "Cuéntenos el volumen estimado.",
      "Elija la frecuencia.",
      "Para enviar su solicitud, autorice el tratamiento de sus datos.",
    ]) expect(t).toContain(e);
    // Cada enlace del resumen lleva el foco a su campo
    await resumen.getByRole("link", { name: "Cuéntenos el volumen estimado." }).click();
    await expect(page.getByLabel("Volumen estimado")).toBeFocused();
    await resumen.getByRole("link", { name: "Para enviar su solicitud, autorice el tratamiento de sus datos." }).click();
    await expect(page.locator("#autorizacion")).toBeFocused();
    // Celular inválido: misma regla del paso Envío (^3\d{9}$)
    await page.getByLabel("Celular").fill("2001234567");
    await page.getByRole("button", { name: "Enviar por correo" }).click();
    await expect(page.locator("#celular-error")).toHaveText("Escriba un celular colombiano de 10 dígitos, por ejemplo 300 123 4567.");
    await expect(page.getByLabel("Celular")).toHaveAttribute("aria-invalid", "true");
  });

  test("§11.8: correo completo, letra por letra, con todas las líneas opcionales", async ({ page }) => {
    await capturarMailto(page);
    await page.goto(RUTA);
    await llenar(page, { correo: "luis@lamesa.co", recomendar: true, muestra: true });
    await page.getByLabel(/^Comuna/).selectOption("Cabecera del Llano");
    await page.locator("#autorizacion").check();
    await page.getByRole("button", { name: "Enviar por correo" }).click();
    const [enlace] = await page.evaluate(() => (window as unknown as { __mailto?: string[] }).__mailto ?? []);
    const [destino, query] = enlace.split("?");
    expect(destino).toBe(`mailto:${leerConfig("correo_contacto")}`);
    expect(query.startsWith("subject=")).toBe(true);
    const asunto = decodeURIComponent(query.slice("subject=".length, query.indexOf("&body=")));
    const cuerpoCrudo = query.slice(query.indexOf("&body=") + 6);
    expect(cuerpoCrudo).not.toMatch(/(?<!%0D)%0A/); // todo salto es %0D%0A
    expect(asunto).toBe("Solicitud de cotización para negocios: Cafetería La Mesa");
    expect(decodeURIComponent(cuerpoCrudo)).toBe(
      [
        "Hola, De Santander:",
        "",
        "Les escribo desde la página Para negocios. Envío una solicitud de cotización; todavía no es un pedido.",
        "",
        "Negocio: Cafetería La Mesa",
        "Tipo de negocio: Cafetería",
        "Contacto: Luis Gómez",
        "Celular: 315 765 4321",
        "Correo: luis@lamesa.co",
        "Entrega en: Bucaramanga (Santander)",
        "Comuna: Cabecera del Llano",
        "Cafés de interés: Café Casa Martínez. También quiero que me recomienden.",
        "Presentación: Molido",
        "Volumen estimado: 6 bolsas de 1 kg",
        "Frecuencia: Cada 15 días",
        "Muestra: quiero una muestra; espero las condiciones.",
        "",
        CONSTANCIA(),
      ].join("\r\n"),
    );
    expect(decodeURIComponent(cuerpoCrudo)).not.toMatch(/DS-|gratis|\$/);
  });

  test("LEG-230: el desplegable de la comuna habla de «usted», sin salir de la descripción accesible del campo", async ({ page }) => {
    await page.goto(RUTA);
    await page.getByLabel("Departamento").selectOption("Santander");
    await page.getByLabel("Municipio de entrega").selectOption("Bucaramanga");
    const desplegable = page.getByTestId("como-consultar-comuna");
    await expect(desplegable.locator("summary")).toHaveText("¿Cómo sé en qué comuna queda la dirección?");
    await desplegable.locator("summary").click();
    await expect(desplegable).toContainText("Escríbanos la dirección de entrega por WhatsApp y le decimos en qué comuna queda.");
    await expect(desplegable).not.toContainText("Cómo consulto");
    await expect(page.locator("#comuna-ayuda")).not.toContainText("comuna queda");
  });

  test("§11.8: WhatsApp solo con «Quiero que me recomienden», «Otro», sin correo y con «Otra comuna o no la sé»", async ({ page }) => {
    await simularWhatsapp(page);
    await page.goto(RUTA);
    await llenar(page, { cafe: false, recomendar: true });
    await page.locator("label.ds-pildora", { hasText: /^Otro$/ }).click();
    await page.getByLabel(/^Comuna/).selectOption("Otra comuna o no la sé");
    await page.locator("#autorizacion").check();
    const texto = await textoWhatsapp(page);
    expect(texto).toBe(
      [
        "¡Hola, De Santander! Les escribo desde la página Para negocios. Envío una solicitud de cotización; todavía no es un pedido.",
        "",
        "Negocio: Cafetería La Mesa",
        "Tipo de negocio: Otro",
        "Contacto: Luis Gómez",
        "Celular: 315 765 4321",
        "Entrega en: Bucaramanga (Santander)",
        "Cafés de interés: Quiero que me recomienden",
        "Presentación: Molido",
        "Volumen estimado: 6 bolsas de 1 kg",
        "Frecuencia: Cada 15 días",
        "",
        CONSTANCIA(),
      ].join("\n"),
    );
  });

  test("privacidad: nada del formulario en URL, historial, almacenamiento, cookies, IndexedDB, Cache Storage ni red; Enter no envía", async ({ page }) => {
    const peticiones: string[] = [];
    await simularWhatsapp(page);
    await page.goto(RUTA);
    await page.waitForLoadState("networkidle");
    const largoHistorial = await page.evaluate(() => history.length);
    page.on("request", (r) => peticiones.push(`${r.method()} ${r.url()} ${r.postData() ?? ""}`));
    await page.evaluate(() => {
      const w = window as unknown as { __beacons: string[] };
      w.__beacons = [];
      const original = navigator.sendBeacon?.bind(navigator);
      navigator.sendBeacon = (url: string | URL, data?: BodyInit | null) => {
        w.__beacons.push(String(url));
        return original ? original(url, data) : true;
      };
    });
    // Tarjetas: preseleccionan sin tocar la URL
    await page.getByRole("button", { name: "Cotizar para restaurantes" }).click();
    await page.getByRole("button", { name: "Cotizar este café" }).first().click();
    expect(page.url()).toMatch(/\/negocios\/$/);
    await llenar(page, { correo: "luis@lamesa.co", muestra: true });
    // Enter en un campo de texto no envía nada ni cambia la URL (el formulario no tiene botón de envío)
    await page.getByLabel("Nombre del negocio").press("Enter");
    await page.getByLabel("Su nombre").press("Enter");
    expect(page.url()).toMatch(/\/negocios\/$/);
    await expect(page.getByTestId("resumen-errores")).toHaveCount(0);
    await page.locator("#autorizacion").check();
    await textoWhatsapp(page);
    await page.getByTestId("solicitud-lista").locator("summary").click();
    await page.getByRole("button", { name: "Editar mis datos" }).click();
    await expect(page.getByLabel("Nombre del negocio")).toBeFocused();

    expect(page.url()).toMatch(/\/negocios\/$/);
    const estado = await page.evaluate(async () => {
      const idb = indexedDB.databases ? (await indexedDB.databases()).map((d) => d.name) : [];
      const cachesKeys = "caches" in window ? await caches.keys() : [];
      return {
        local: JSON.stringify({ ...localStorage }),
        session: JSON.stringify({ ...sessionStorage }),
        historia: JSON.stringify(history.state ?? null),
        largo: history.length,
        cookies: document.cookie,
        idb,
        cachesKeys,
        beacons: (window as unknown as { __beacons: string[] }).__beacons,
      };
    });
    const datos = /La Mesa|Luis|G[oó]mez|315|765 ?4321|lamesa|6 bolsas/;
    expect(estado.local).not.toMatch(datos);
    expect(estado.session).not.toMatch(datos);
    expect(estado.historia).not.toMatch(datos);
    expect(estado.cookies).not.toMatch(datos);
    expect(estado.largo).toBe(largoHistorial);
    expect(estado.idb).toEqual([]);
    expect(estado.cachesKeys).toEqual([]);
    expect(estado.beacons).toEqual([]);
    const conDatos = peticiones.filter((p) => !p.includes("wa.me") && datos.test(decodeURIComponent(p)));
    expect(conDatos).toEqual([]);
    expect(peticiones.filter((p) => !p.startsWith("GET ") && !p.startsWith("HEAD "))).toEqual([]);
    // Todo <button> de la página es type="button" (ninguno puede enviar el formulario)
    expect(await page.locator("main button:not([type=button])").count()).toBe(0);
  });

  test("expresiones prohibidas (§11.12 y marca v4.1) en la página, los metadatos, el bloque del inicio y el pie", async ({ page }) => {
    await page.goto(RUTA);
    // Frases que §11 exige y que contienen una palabra de la lista: se retiran antes de buscar.
    const exigidas = [
      "No recibimos efectivo ni pagos contraentrega.",
      `(NIT ${leerConfig("nit")},`,
    ];
    const meta = await page.evaluate(() =>
      [document.title, ...Array.from(document.querySelectorAll("meta[name=description], meta[property^='og:'], meta[name^='twitter:']")).map((m) => m.getAttribute("content") ?? "")].join(" \n "),
    );
    let pagina = `${await textoDe(page)} \n ${meta}`;
    for (const e of exigidas) pagina = pagina.replaceAll(e, "");
    await page.goto("/");
    const inicio = normal(await page.getByTestId("bloque-negocios-inicio").innerText());
    const pie = normal(await page.locator("footer").innerText()).replaceAll(`NIT ${leerConfig("nit")}`, "");
    const prohibidas = [
      /suministro constante/i, /suministro garantizado/i, /abastecimiento/i, /stock asegurado/i, /nunca se queda sin caf/i, /precio mayorista/i,
      /precios especiales/i, /descuento/i, /\bplan(es)?\b/i, /suscripci/i, /a la medida/i, /pedido m[ií]nimo/i, /m[ií]nimo/i, /desde \d+ bolsas/i,
      /exclusiv/i, /factura a nombre/i, /\bNIT\b/, /IVA descontable/i, /deducible/i, /cr[eé]dito/i, /pago a 30 d[ií]as/i, /contraentrega/i,
      /24 horas/i, /mismo d[ií]a/i, /despacho inmediato/i, /molemos(?! a pedido)/i, /tostamos/i, /tueste a pedido/i, /nuestro caf[eé]/i,
      /nuestra marca/i, /marca blanca/i, /con su logo/i, /directo del caficultor/i, /de la finca a su negocio/i, /comercio justo/i,
      /trazabilidad total/i, /caf[eé] de especialidad/i, /muestras? gratis/i, /sin costo/i, /respuesta en minutos/i, /24\/7/, /Caf[eé] de Santander/,
      /premium/i, /gourmet/i, /el mejor/i, /ex[oó]tic/i, /m[aá]gic/i, /selecto/i, /ideal para espresso/i, /\brinde\b/i, /testimonio/i, /\bclientes conf/i,
    ];
    const hallazgos: string[] = [];
    for (const [donde, texto] of [["página+metadatos", pagina], ["inicio", inicio], ["pie (con NIT del vendedor retirado)", pie]] as const) {
      for (const re of prohibidas) {
        const m = texto.match(re);
        if (m) hallazgos.push(`${donde}: «${texto.slice(Math.max(0, (m.index ?? 0) - 40), (m.index ?? 0) + 40)}» (${re})`);
      }
    }
    // «No reempacamos ni molemos a pedido» y «no molemos a pedido» son textos de §11: la regla /molemos(?! a pedido)/ los admite.
    expect(hallazgos).toEqual([]);
  });

  test("JSON-LD: ningún Product, Offer, Service, priceRange, aggregateRating, review ni OfferShippingDetails", async ({ page }) => {
    await page.goto(RUTA);
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ld.join("\n")).not.toMatch(/"(Product|Offer|AggregateOffer|Service|OfferShippingDetails)"|priceRange|aggregateRating|"review"/);
    // noindex solo en la previsualización con la Política anterior a la 1.1; publicada, la página se indexa.
    if (PREVISUALIZACION && !POLITICA_VIGENTE) await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    else await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    expect(await page.title()).toBe("Café para negocios | De Santander");
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "Café para negocios");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      "Cotice café santandereano para su hotel, oficina, cafetería o restaurante. Cafés de marcas de Santander, en grano o molido, con despacho desde Bucaramanga.",
    );
  });

  test("P44 a: Arreboles no aparece en ningún texto visible de la página", async ({ page }) => {
    await page.goto(RUTA);
    expect(await textoDe(page)).not.toMatch(/Arreboles/);
    await expect(page.locator('main a[href*="cafe-arreboles"]')).toHaveCount(0);
  });

  test("teclado: tarjeta → Enter → foco en el titular del formulario; flechas en las píldoras; Espacio en casillas; foco visible", async ({ page }) => {
    await page.goto(RUTA);
    const boton = page.getByRole("button", { name: "Cotizar para empresas" });
    await boton.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#titulo-cotizar")).toBeFocused();
    await expect(page.locator("#segmento-empresa")).toBeChecked();
    await expect(page.getByTestId("anuncio-preseleccion")).toHaveText("Tipo de negocio: Empresa u oficina");
    // El siguiente Tab llega al primer campo
    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Nombre del negocio")).toBeFocused();
    await page.keyboard.type("Oficina Norte");
    await page.keyboard.press("Tab");
    await expect(page.locator("#segmento-empresa")).toBeFocused();
    const contorno = await page.locator("label.ds-pildora", { has: page.locator("#segmento-empresa") }).evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(contorno).not.toBe("none");
    await page.keyboard.press("ArrowRight");
    await expect(page.locator("#segmento-cafeteria")).toBeChecked();
    // Casilla con Espacio
    await page.locator("#muestra").focus();
    await page.keyboard.press("Space");
    await expect(page.locator("#muestra")).toBeChecked();
    // El botón de WhatsApp se activa con Enter y con Espacio (lleva al resumen de errores: faltan datos)
    await page.getByRole("button", { name: "Enviar por WhatsApp" }).focus();
    await page.keyboard.press("Space");
    await expect(page.getByTestId("resumen-errores")).toBeFocused();
  });

  for (const ancho of [360, 1280]) {
    test(`contraste calculado ≥ 4,5:1 en todo texto de la página a ${ancho} px (reposo, errores, comuna y «Solicitud lista»)`, async ({ page }) => {
      await page.setViewportSize({ width: ancho, height: 900 });
      await simularWhatsapp(page);
      await page.goto(RUTA);
      const fallos = [...(await textosBajoContraste(page))];
      await page.getByRole("button", { name: "Enviar por WhatsApp" }).click();
      fallos.push(...(await textosBajoContraste(page, "#cotizar")));
      await llenar(page);
      await page.getByLabel(/^Comuna/).selectOption("Mutis");
      await page.getByTestId("como-consultar-comuna").locator("summary").click();
      await page.locator("#autorizacion").check();
      await textoWhatsapp(page);
      await page.getByTestId("solicitud-lista").locator("summary").click();
      fallos.push(...(await textosBajoContraste(page, "#cotizar")));
      expect([...new Set(fallos)]).toEqual([]);
    });

    test(`axe a ${ancho} px con comuna, ayuda de comuna abierta y «Ver el mensaje» abierto`, async ({ page }) => {
      await page.setViewportSize({ width: ancho, height: 900 });
      await simularWhatsapp(page);
      await page.goto(RUTA);
      await llenar(page, { correo: "luis@lamesa.co", recomendar: true, muestra: true });
      await page.getByLabel(/^Comuna/).selectOption("Mutis");
      await page.getByTestId("como-consultar-comuna").locator("summary").click();
      expect(await violacionesGraves(page)).toEqual([]);
      await page.locator("#autorizacion").check();
      await textoWhatsapp(page);
      await page.getByTestId("solicitud-lista").locator("summary").click();
      expect(await violacionesGraves(page)).toEqual([]);
    });
  }

  for (const [ancho, alto, nombre] of [
    [320, 640, "320 px"],
    [640, 400, "zoom 200 % de 1280 × 800"],
    [768, 1024, "768 px"],
    [1024, 768, "1024 px"],
    [1440, 900, "1440 px"],
  ] as const) {
    test(`reflujo a ${nombre}: sin desborde horizontal en la página ni en el formulario con errores y lista`, async ({ page }) => {
      await page.setViewportSize({ width: ancho, height: alto });
      await simularWhatsapp(page);
      await page.goto(RUTA);
      const desborde = async () =>
        page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          const fuera = Array.from(document.querySelectorAll("main *"))
            .filter((el) => {
              const r = el.getBoundingClientRect();
              // Lo decorativo recortado por un contenedor con overflow oculto (la hoja del hero) no desborda.
              const recortado = (() => {
                for (let a = el.parentElement; a; a = a.parentElement) if (/hidden|clip/.test(getComputedStyle(a).overflowX) && a.getBoundingClientRect().right <= vw + 1) return true;
                return false;
              })();
              return r.width > 0 && r.right > vw + 1 && !recortado && !el.closest("[class*=overflow-x-auto], .sr-only, pre");
            })
            .slice(0, 5)
            .map((el) => `${el.tagName}.${String(el.getAttribute("class") ?? "").slice(0, 40)}`);
          return { doc: document.documentElement.scrollWidth - vw, fuera };
        });
      expect(await desborde()).toEqual({ doc: 0, fuera: [] });
      await page.getByRole("button", { name: "Enviar por WhatsApp" }).click();
      expect(await desborde()).toEqual({ doc: 0, fuera: [] });
      await llenar(page, { correo: "una.direccion.de.correo.bastante.larga@ejemplo-de-negocio.com.co" });
      await page.locator("#autorizacion").check();
      await textoWhatsapp(page);
      await page.getByTestId("solicitud-lista").locator("summary").click();
      expect(await desborde()).toEqual({ doc: 0, fuera: [] });
      // Objetivos táctiles ≥ 44 px en celular (diseño §3)
      if (ancho <= 360) {
        const pequenos = await page.evaluate(() =>
          Array.from(document.querySelectorAll("main button, main a[href], main label.ds-pildora"))
            .filter((el) => {
              const r = el.getBoundingClientRect();
              return r.width > 0 && r.height > 0 && r.height < 44 && !el.closest("p, li.list-disc, [data-testid=resumen-errores], .caption");
            })
            .map((el) => `${el.tagName} «${(el.textContent ?? "").trim().slice(0, 30)}» ${Math.round(el.getBoundingClientRect().height)} px`),
        );
        expect(pequenos).toEqual([]);
      }
    });
  }

  test("prefers-reduced-motion: sin desplazamiento suave ni transiciones al preseleccionar, al mostrar la comuna y «Solicitud lista»", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 360, height: 740 }, locale: "es-CO" });
    const page = await ctx.newPage();
    await page.context().route(/^https:\/\/(api\.)?wa\.me\//, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "x" }));
    await page.goto(RUTA);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).not.toBe("smooth");
    // El salto al formulario es inmediato: en el mismo cuadro ya está arriba
    const y = await page.evaluate(() => {
      (document.querySelector("#segmentos button") as HTMLButtonElement).click();
      return { y: window.scrollY, top: document.getElementById("titulo-cotizar")!.getBoundingClientRect().top };
    });
    expect(y.y).toBeGreaterThan(0);
    expect(Math.abs(y.top)).toBeLessThan(140);
    await page.getByLabel("Departamento").selectOption("Santander");
    await page.getByLabel("Municipio de entrega").selectOption("Bucaramanga");
    // La hoja global de movimiento reducido deja 0,01 ms (1e-05 s): equivale a sin transición.
    const duracion = (el: Element) => Math.max(...getComputedStyle(el).transitionDuration.split(",").map((d) => Number.parseFloat(d) * (d.trim().endsWith("ms") ? 0.001 : 1)));
    expect(await page.getByTestId("campo-comuna").evaluate(duracion)).toBeLessThan(0.001);
    await llenar(page);
    await page.locator("#autorizacion").check();
    const [popup] = await Promise.all([page.waitForEvent("popup"), page.getByRole("button", { name: "Enviar por WhatsApp" }).click()]);
    await popup.close();
    expect(await page.getByTestId("solicitud-lista").evaluate(duracion)).toBeLessThan(0.001);
    const animados = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length);
    expect(animados).toBe(0);
    await ctx.close();
  });

  test("sin JavaScript: ningún <form> visible, enlaces directos, aviso de privacidad, y ningún botón visible que no haga nada", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, locale: "es-CO" });
    const page = await ctx.newPage();
    await page.goto(RUTA);
    await expect(page.locator("main form:visible")).toHaveCount(0);
    const sin = page.getByTestId("sin-javascript-negocios");
    await expect(sin).toBeVisible();
    await expect(sin.locator("a[href^='https://wa.me/']")).toHaveAttribute("href", `https://wa.me/${WA()}`);
    await expect(sin).toContainText("Lea la política en /legal/privacidad/.");
    // Las anclas del hero siguen sirviendo
    await expect(page.getByRole("link", { name: "Pedir cotización" })).toHaveAttribute("href", "#cotizar");
    // LEG-233: el <noscript> lleva el aviso de privacidad de la versión vigente (texto de `avisoPrivacidadCotizacion`).
    await expect(sin).toContainText(`${leerConfig("razon_social")} (NIT ${leerConfig("nit")}, ${leerConfig("correo_contacto")}, WhatsApp ${WA_FORMATO()}) trata los datos de esta solicitud para responderla, enviarle la cotización, hacerle un seguimiento breve, coordinar la muestra si la pide y, si decide comprar, atender su pedido.`);
    await expect(sin).toContainText("Si no hay compra, los borramos a los doce (12) meses.");
    await expect(sin.getByRole("link", { name: "/legal/privacidad/" })).toHaveAttribute("href", "/legal/privacidad/");
    // LEG-233: «Ver precios en la ficha» sigue visible sin JavaScript (un enlace por café, hacia su ficha).
    const precios = page.getByRole("link", { name: "Ver precios en la ficha" });
    expect(await precios.count()).toBeGreaterThan(0);
    for (const enlace of await precios.all()) {
      await expect(enlace).toBeVisible();
      await expect(enlace).toHaveAttribute("href", /\/cafes\/[a-z0-9-]+\/$/);
    }
    // Un <button> visible sin JavaScript no hace nada: debería ser un enlace (p. ej. a #cotizar) o no mostrarse.
    const muertos = await page.locator("main button:visible").allInnerTexts();
    expect(muertos.map(normal), "botones visibles sin JavaScript que no responden").toEqual([]);
    await ctx.close();
  });
});

// ---------------------------------------------------------------------------------------------------------------------
// 2. Estados que dependen de los datos (copias de HEAD con un CSV distinto, construidas y servidas aparte)
// ---------------------------------------------------------------------------------------------------------------------
const AGOTADO = process.env.E2E_NEG_AGOTADO_URL;
test.describe("QA 2026-12-01 · café agotado (Casa Martínez sin tamaños disponibles)", () => {
  test.skip(!AGOTADO, "Define E2E_NEG_AGOTADO_URL");
  test("tarjeta con «Agotado» y sin «Cotizar este café»; casilla deshabilitada con su pastilla; solo «Quiero que me recomienden»; axe y contraste", async ({ page }) => {
    await page.context().route(/^https:\/\/(api\.)?wa\.me\//, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "x" }));
    for (const ancho of [360, 1280]) {
      await page.setViewportSize({ width: ancho, height: 900 });
      await page.goto(`${AGOTADO}${RUTA}`);
      const tarjeta = page.getByTestId("tarjeta-cafe-negocios").filter({ hasText: "Café Casa Martínez" });
      await expect(tarjeta).toContainText("Agotado");
      await expect(tarjeta.getByRole("button", { name: "Cotizar este café" })).toHaveCount(0);
      await expect(tarjeta.getByRole("link", { name: "Ver precios en la ficha" })).toHaveAttribute("href", "/cafes/cafe-casa-martinez/");
      const casilla = page.getByLabel("Café Casa Martínez");
      await expect(casilla).toBeDisabled();
      await expect(page.getByTestId("grupo-cafes")).toContainText("Agotado");
      expect(await violacionesGraves(page)).toEqual([]);
      expect(await textosBajoContraste(page)).toEqual([]);
    }
    // Con el único café agotado, el resumen de errores lleva a «Quiero que me recomienden»
    await page.getByRole("button", { name: "Enviar por WhatsApp" }).click();
    await page.getByTestId("resumen-errores").getByRole("link", { name: "Elija al menos un café o «Quiero que me recomienden»." }).click();
    await expect(page.getByLabel("Quiero que me recomienden")).toBeFocused();
  });
});

const SINNSA = process.env.E2E_NEG_SINNSA_URL;
test.describe("QA 2026-12-01 · ningún café activo con NSA", () => {
  test.skip(!SINNSA, "Define E2E_NEG_SINNSA_URL");
  test("texto de §11.3 «sin cafés», sin tarjetas ni nota de tope, y el formulario solo ofrece «Quiero que me recomienden»", async ({ page }) => {
    await page.context().route(/^https:\/\/(api\.)?wa\.me\//, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "x" }));
    await page.goto(`${SINNSA}${RUTA}`);
    await expect(page.getByTestId("tarjeta-cafe-negocios")).toHaveCount(0);
    const sin = page.getByTestId("sin-cafes-negocios");
    await expect(sin).toHaveText(`En este momento no hay cafés disponibles. Escríbanos por WhatsApp al ${WA_FORMATO()} y le contamos.`);
    await expect(sin.getByRole("link")).toHaveAttribute("href", `https://wa.me/${WA()}`);
    expect(await textoDe(page)).not.toMatch(/Arreboles|Casa Martínez|bolsas por café y presentación/);
    await expect(page.getByTestId("grupo-cafes").locator("input[type=checkbox]")).toHaveCount(1);
    await llenar(page, { cafe: false, recomendar: true });
    await page.locator("#autorizacion").check();
    const [popup] = await Promise.all([page.waitForEvent("popup"), page.getByRole("button", { name: "Enviar por WhatsApp" }).click()]);
    await popup.waitForURL(/wa\.me\//);
    expect(new URL(popup.url()).searchParams.get("text")).toContain("Cafés de interés: Quiero que me recomienden\n");
    await popup.close();
    for (const ancho of [360, 1280]) {
      await page.setViewportSize({ width: ancho, height: 900 });
      expect(await violacionesGraves(page)).toEqual([]);
      expect(await textosBajoContraste(page)).toEqual([]);
    }
  });
});

const NOPROMO = process.env.E2E_NEG_NOPROMO_URL;
test.describe("QA 2026-12-01 · promoción de envío gratis apagada", () => {
  test.skip(!NOPROMO, "Define E2E_NEG_NOPROMO_URL");
  test("sin campo «Comuna» con Bucaramanga, sin bloque de envío gratis, salvedad sin «Salvo…» y mensaje sin comuna", async ({ page }) => {
    await page.context().route(/^https:\/\/(api\.)?wa\.me\//, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "x" }));
    await page.goto(`${NOPROMO}${RUTA}`);
    await expect(page.getByTestId("envio-gratis-negocios")).toHaveCount(0);
    await expect(page.getByTestId("salvedad-volumen")).toHaveText(
      "Si su pedido pesa más de 5 kg o va a un destino de zona 5, el envío y el plazo se cotizan: se los confirmamos por WhatsApp antes de que pague, y el plazo no pasa de 30 días calendario.",
    );
    expect(await textoDe(page)).not.toMatch(/gratis/i);
    await llenar(page);
    await expect(page.getByTestId("campo-comuna")).toHaveCount(0);
    await page.locator("#autorizacion").check();
    const [popup] = await Promise.all([page.waitForEvent("popup"), page.getByRole("button", { name: "Enviar por WhatsApp" }).click()]);
    await popup.waitForURL(/wa\.me\//);
    expect(new URL(popup.url()).searchParams.get("text")).not.toMatch(/Comuna:/);
    await popup.close();
  });
});

const TERMINADA = process.env.E2E_NEG_TERMINADA_URL;
test.describe("QA 2026-12-01 · promoción terminada (envio_gratis_terminada = 2026-11-30)", () => {
  test.skip(!TERMINADA, "Define E2E_NEG_TERMINADA_URL");
  test("el bloque muestra el aviso de §8.6.1 letra por letra y no «Envío gratis…»; sin comuna; salvedad sin «Salvo…»", async ({ page }) => {
    await page.goto(`${TERMINADA}${RUTA}`);
    const bloque = page.getByTestId("envio-gratis-negocios");
    await expect(bloque).toContainText(
      "El envío gratis en siete comunas de Bucaramanga terminó el 30 de noviembre de 2026. Si tu pedido por WhatsApp ya decía «envío gratis», lo respetamos con las mismas condiciones.",
    );
    // Revisión legal, «Puntos para que QA verifique»: con la promoción terminada, el bloque NO muestra «Envío gratis…».
    // La cifra del bloque (número 800 de la tarjeta) no puede anunciar «Envío gratis» encima del aviso de que terminó.
    expect(normal(await bloque.innerText())).not.toMatch(/^Envío gratis/);
    await expect(page.getByTestId("salvedad-volumen")).not.toContainText("Salvo en las siete comunas");
    await page.getByLabel("Departamento").selectOption("Santander");
    await page.getByLabel("Municipio de entrega").selectOption("Bucaramanga");
    await expect(page.getByTestId("campo-comuna")).toHaveCount(0);
    await bloque.getByRole("link", { name: "Ver condiciones" }).click();
    await expect(page).toHaveURL(/\/envios\/#envio-gratis$/);
    await expect(page.locator("#envio-gratis")).toHaveCount(1);
  });
});

const POLITICA11 = process.env.E2E_NEG_POLITICA11_URL;
test.describe("QA 2026-12-01 · compuerta abierta de verdad (version_politica_datos = 1.1, sin variable)", () => {
  test.skip(!POLITICA11, "Define E2E_NEG_POLITICA11_URL");
  test("indexable, en el sitemap y enlazada desde encabezado, pie e inicio; el pedido usa la v1.1", async ({ page, request }) => {
    await page.goto(`${POLITICA11}${RUTA}`);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator("label", { has: page.locator("#autorizacion") })).toContainText("Política de tratamiento de datos versión 1.1 del");
    const mapa = await (await request.get(`${POLITICA11}/sitemap.xml`)).text();
    expect(mapa).toContain("/negocios/</loc>");
    await page.goto(`${POLITICA11}/`);
    await expect(page.getByTestId("bloque-negocios-inicio")).toBeVisible();
    await expect(page.locator("header").getByRole("link", { name: "Negocios" }).first()).toHaveAttribute("href", "/negocios/");
    await expect(page.locator("footer").getByRole("link", { name: "Para negocios" })).toHaveAttribute("href", "/negocios/");
    await page.goto(`${POLITICA11}/legal/privacidad/`);
    await expect(page.locator("main")).toContainText("Versión 1.1");
  });
});

const PAGES = process.env.E2E_NEG_PAGES_URL;
test.describe("QA 2026-12-01 · basePath de GitHub Pages con la compuerta abierta", () => {
  test.skip(!PAGES, "Define E2E_NEG_PAGES_URL (build GITHUB_PAGES=true servido bajo /coffee-santander-shop/)");
  test("todo enlace, imagen y recurso de /negocios/ y del bloque del inicio lleva el prefijo y responde", async ({ page, request }) => {
    const REPO = "/coffee-santander-shop";
    const fallidos: string[] = [];
    page.on("response", (r) => {
      if (r.status() >= 400 && r.url().startsWith(PAGES!)) fallidos.push(`${r.status()} ${r.url()}`);
    });
    await page.goto(`${PAGES}${REPO}${RUTA}`);
    await page.waitForLoadState("networkidle");
    const rutas = await page.evaluate(() =>
      [...Array.from(document.querySelectorAll("a[href]")).map((a) => a.getAttribute("href")!), ...Array.from(document.querySelectorAll("img[src]")).map((i) => i.getAttribute("src")!)].filter((h) => h.startsWith("/")),
    );
    expect(rutas.filter((h) => !h.startsWith(`${REPO}/`))).toEqual([]);
    for (const h of [...new Set(rutas)].filter((x) => !x.includes("#"))) {
      const r = await request.get(`${PAGES}${h}`);
      if (!r.ok()) fallidos.push(`${r.status()} ${h}`);
    }
    await page.goto(`${PAGES}${REPO}/`);
    await expect(page.getByTestId("bloque-negocios-inicio").getByRole("link")).toHaveAttribute("href", `${REPO}/negocios/`);
    expect(fallidos).toEqual([]);
  });
});

// ---------------------------------------------------------------------------------------------------------------------
// 3. Compuerta cerrada en el build normal: ni la ruta ni sus textos llegan a out/
// ---------------------------------------------------------------------------------------------------------------------
test.describe("QA 2026-12-01 · compuerta cerrada: ningún texto de la página en out/", () => {
  test.skip(!CERRADA || !existsSync("out"), "Solo en el build normal (Política < 1.1, sin NEGOCIOS_PREVISUALIZAR)");
  test("ningún archivo de out/ lleva textos propios de /negocios/ (titular, formulario, constancia, aviso o metadatos)", () => {
    const marcas = [
      "para su negocio",
      "Pida su",
      "solicitud de cotización",
      "Solicitud lista",
      "Cotizar para hoteles",
      "Café para negocios",
      "Quiero que me recomienden",
      "Les escribo desde la página",
      "Para negocios",
      "Ver Para negocios",
      "Compras café para un negocio",
    ];
    const hallados: string[] = [];
    const recorrer = (dir: string) => {
      for (const nombre of readdirSync(dir)) {
        const ruta = join(dir, nombre);
        if (statSync(ruta).isDirectory()) recorrer(ruta);
        else if (/\.(html|txt|xml|js|json|css)$/.test(nombre)) {
          const t = readFileSync(ruta, "utf8");
          for (const m of marcas) if (t.includes(m)) hallados.push(`${ruta}: ${m}`);
        }
      }
    };
    recorrer("out");
    expect(hallados).toEqual([]);
  });
});
