# Ronda QA — Página «Para negocios» (`/negocios/`, cambio L) — 2026-12-01

Rama `feat/negocios-b2b`, commits `91af113..332cabc` (HEAD `332cabc`). Chromium de Playwright, Linux. Sin push.

Referencias: `PRODUCT.md` (decisión del 2026-12-01 y su actualización, P42 a P46 = a), `docs/diseno/2026-12-01-negocios-b2b.md`, `docs/legal/revisiones/2026-12-01-negocios-b2b.md` («Puntos para que QA verifique»), `docs/legal/microcopy-legal.md` §11 (v1.14), `docs/PENDIENTES.md` (compuerta LEG-204).

## Cómo se probaron los estados que dependen de datos

No se tocó ningún CSV ni documento del repositorio. Se construyó una **copia de HEAD** (`git archive`, con su propio `node_modules`) en el scratchpad y, en ella, una variante por estado; cada `out/` se sirvió con `npx serve` en su puerto:

| Puerto | Variante | Cambio en la copia | Variable |
|---|---|---|---|
| 4741 | preview | ninguno | `NEGOCIOS_PREVISUALIZAR=si` |
| 4742 | agotado | Casa Martínez `agotados = 250\|500\|2500` | ídem |
| 4743 | sinnsa | Casa Martínez sin `nsa` (ningún café activo con NSA) | ídem |
| 4744 | nopromo | `envio_gratis_desde` vacío | ídem |
| 4745 | terminada | `envio_gratis_terminada,2026-11-30` | ídem |
| 4746 | politica11 | `version_politica_datos,1.1` y rótulo «Versión 1.1» en `politica-tratamiento-datos.md` (simula la publicación de legal) | ninguna |
| 4747 | pages-politica11 | lo mismo con `GITHUB_PAGES=true`, servido bajo `/coffee-santander-shop/` | ninguna |

## Comandos ejecutados y resultado

| Comando | Resultado |
|---|---|
| `npm run lint` · `npm run typecheck` | pasan |
| `npx vitest run --coverage` | **796 de 796** (53 archivos). Cobertura de `src/domain/`: 99,74 % sentencias, 96,82 % ramas; `negocios/` 100 % / 98,82 % |
| `E2E_PUERTO=4720 npx playwright test` (build normal, suite completa) | **672 pasan, 7 fallan, 93 omitidas** (5,8 min). Fallan **solo los 7 previos**: QA-038 ×3, QA-039 ×2, QA-040 ×2 (criterios de cierre de defectos abiertos, ya fallaban en `91af113`). **QA-018 pasa** a 360 y 1440 px (`qa-2026-11-18-ux-media.spec.ts` › «QA-018 · JS inicial de inicio … ≤ 150 KiB»). `negocios-cerrado.spec.ts`: 4 de 4. Toda la regresión del pedido (Envío, comuna, documento, código postal, select superpuesto, tres pasos, vaciar el pedido) pasa tras el refactor a `ui/componentes/formularios/campos.tsx` |
| `npm run e2e:negocios` (oficial del desarrollador, puerto 4174) | **20 de 20** |
| `NEGOCIOS_PREVISUALIZAR=si E2E_PUERTO=4741 E2E_NEG_*_URL=… npx playwright test e2e/qa-2026-12-01-negocios.spec.ts e2e/negocios.spec.ts` | **44 pasan, 2 fallan, 1 omitida**. Fallan las dos pruebas de criterio de cierre de **QA-042** y **QA-043** (a propósito). La omitida es la de la compuerta cerrada, que corre en el build normal |
| `E2E_PUERTO=4720 npx playwright test e2e/qa-2026-12-01-negocios.spec.ts` (build normal) | compuerta cerrada: **1 de 1** (ningún texto propio de la página en `out/`) |
| Build `GITHUB_PAGES=true NEGOCIOS_PREVISUALIZAR=si npm run build` y `… npx next build` | **fallan los dos** con «NEGOCIOS_PREVISUALIZAR=si no se puede usar en el despliegue (GITHUB_PAGES=true)… (LEG-204)». Correcto |
| Build con `version_politica_datos,1.1` sin cambiar el documento | **falla** `npm run datos`: «politica-tratamiento-datos.md: declara la versión «1.0» y data/config.csv dice «1.1»». Correcto: la compuerta no se abre solo cambiando el CSV |
| `grep -riE "gourmet\|premium\|exótic\|mágic\|el mejor\|Café de Santander"` en `out-preview/negocios/index.html` | 0 coincidencias |
| `grep -rEi "service_role\|SANITY_API_TOKEN\|sk[A-Za-z0-9]{20,}"` en los `out/` de previsualización y de 1.1 | 0 |

Veredicto: **APTO CON OBSERVACIONES para merge.** No hay defectos Bloqueantes ni Altos. Se abren QA-042 (Media) y QA-043 (Baja). **Publicar `/negocios/` depende además de LEG-204:** la Política de datos 1.1 validada por el abogado y publicada en el mismo build, con `version_politica_datos,1.1` en `config.csv`. Mientras tanto, el build normal no contiene nada de la página (verificado).

## Verificación punto por punto

1. **Suite completa en el build normal:** solo los 7 fallos previos (QA-038, 039, 040). QA-018 pasa (ver tabla).
2. **Compuerta.**
   - Sin la variable: no hay `out/negocios/`, `/negocios/` responde 404, no hay enlaces en encabezado, pie ni inicio, el sitemap no la lista, y ningún archivo de `out/` (html, txt, xml, js, json, css) contiene textos propios de la página («para su negocio», «Pida su», «solicitud de cotización», «Solicitud lista», «Cotizar para hoteles», «Café para negocios», «Para negocios», «Les escribo desde la página»…). En el JS queda solo el nombre de la propiedad `enlaceNegocios` del encabezado, sin ruta ni texto.
   - Con la variable: `<meta name="robots" content="noindex, nofollow">` y fuera del sitemap (con `NEXT_PUBLIC_SITE_URL` definido).
   - Con `GITHUB_PAGES=true` y la variable: el build falla (ver tabla).
   - Con la Política 1.1 de verdad (variante 4746): sin `robots`, en el sitemap (`https://ejemplo.test/negocios/`), canónica propia, enlaces en encabezado, pie e inicio, casilla con «versión 1.1» y `/legal/privacidad/` con «Versión 1.1». Con basePath (4747): todos los enlaces e imágenes de `/negocios/` y del bloque del inicio llevan `/coffee-santander-shop/` y responden 200.
3. **Textos.** Todos los de §11.1 a §11.7 están en la página letra por letra (prueba con 70 textos, incluidos la casilla y el aviso de privacidad con los datos de `config.csv`), y los 12 errores de §11.7. Metadatos de §11.9 exactos. Sin JSON-LD propio. No aparece ninguna expresión de §11.12 ni de la marca v4.1 en la página, los metadatos, el bloque del inicio ni el pie. Se excluyen dos frases que §11 exige: «No recibimos efectivo ni pagos contraentrega.» y el NIT del vendedor en el aviso y en el pie. Sin «$» ni «Gramo a» (P46 = a). Arreboles no aparece en tarjetas, casillas ni en ningún texto visible (P44 = a).
4. **Mensaje y correo.** WhatsApp y `mailto:` comparados completos contra §11.8: líneas opcionales omitidas, «Otro», solo «Quiero que me recomienden», café + «También quiero que me recomienden.», comuna, «Otra comuna o no la sé» (sin línea), muestra, constancia con la versión y la fecha de `config.csv`. Sin «DS-», «gratis» ni «$». El correo usa `%0D%0A` en todos los saltos. No queda nada del formulario en la URL, en `history.state` ni en `history.length`, ni en `localStorage`, `sessionStorage`, cookies, IndexedDB, Cache Storage o `sendBeacon`. Tampoco viaja en ninguna petición: todas son GET sin datos, salvo `wa.me`. Enter en un campo no envía nada. Todos los `<button>` de `main` son `type="button"`. El `<form>` no tiene `action` ni `method`.
5. **Comuna.** Solo con Bucaramanga y la promoción vigente; se vacía al cambiar de municipio. Con la promoción apagada (4744) o terminada (4745), no aparece con Bucaramanga y el mensaje no lleva «Comuna:».
6. **Accesibilidad.**
   - axe (wcag2a/aa, 21a/aa, 22aa) sin violaciones serias ni críticas a 360 y 1280 px en reposo, con errores, con comuna y su ayuda abierta, en «Solicitud lista» con «Ver el mensaje» abierto, con café agotado y sin cafés.
   - Contraste calculado de **todo** texto visible ≥ 4,5:1 (3:1 en texto grande) en los mismos estados. Incluye `ink-muted` sobre `surface-sunken` (#5f554c sobre #efe4d1) y el texto sobre los cuatro tintes de tarjeta (menta-50, arcilla-50, crema-50, niebla-100).
   - Teclado: tarjeta → Enter → foco en «Pida su cotización»; Tab al primer campo; flechas en las píldoras con contorno de foco visible; Espacio en casillas y en el botón; foco en el resumen de errores; cada enlace del resumen lleva a su campo.
   - Reflujo a 320, 640 (zoom 200 % de 1280), 768, 1024 y 1440 px sin desborde horizontal en reposo, con errores ni en «Solicitud lista». Objetivos ≥ 44 px a 320 y 360 px.
   - Movimiento reducido: sin desplazamiento suave, transiciones de la comuna y de «Solicitud lista» en 0,01 ms y sin animaciones en curso.
   - Sin JavaScript: `<noscript>` sin `<form>`, con los enlaces directos y el aviso. Los botones de las tarjetas quedan visibles pero no hacen nada (**QA-043**).
7. **Café agotado:** pastilla «Agotado», sin «Cotizar este café», casilla deshabilitada con su pastilla, el resumen lleva a «Quiero que me recomienden». **Ningún café con NSA:** texto de §11.3 exacto con enlace `wa.me`, sin tarjetas ni nota de tope, solo «Quiero que me recomienden», mensaje correcto.
8. **Regresión del checkout:** toda la suite del pedido pasa (punto 1).

## Defectos

| ID | Severidad | Área | Título | Responsable | Estado |
|---|---|---|---|---|---|
| QA-042 | Media | Legal visible / promoción | Con la promoción terminada, el bloque de envío de `/negocios/` sigue encabezado por la cifra «Envío gratis» | desarrollador-fullstack (texto: legal-cumplimiento) | **Cerrado** (2026-12-01, `f48350e`) |
| QA-043 | Baja | Mejora progresiva / accesibilidad | Sin JavaScript, las tarjetas muestran cinco botones «Cotizar…» que no hacen nada | desarrollador-fullstack (diseño decide la forma) | **Cerrado** (2026-12-01, `f48350e`) |

Siguen abiertos de rondas anteriores, sin relación con este cambio: QA-038, QA-039, QA-040.

### QA-042 — Con la promoción terminada, la cifra del bloque sigue diciendo «Envío gratis»
- Severidad: Media (no afecta hoy: la promoción está vigente; afecta el día en que el dueño la termine).
- Entorno: Chromium, 1280 × 900 y 360 × 740, rama `feat/negocios-b2b`, commit `332cabc`; copia con `envio_gratis_terminada,2026-11-30` y previsualización (puerto 4745).
- Pasos para reproducir: 1. Construir con `envio_gratis_terminada` dentro de los 30 días del aviso. 2. Abrir `/negocios/#logistica`.
- Resultado esperado: microcopy §11.5, «Cifra 3, promoción terminada: el aviso de §8.6.1, letra por letra». La revisión legal, en «Puntos para que QA verifique», dice: «Con la promoción terminada, el bloque muestra el aviso de §8.6.1 y no «Envío gratis…»».
- Resultado obtenido: el número 800 de la cifra (`ds-stat__num`, `TEXTOS_ENVIO_GRATIS.etiqueta`) dice **«Envío gratis»** en grande, y debajo, en letra pequeña, «El envío gratis en siete comunas de Bucaramanga terminó el 30 de noviembre de 2026…». Leída de lejos, la tarjeta anuncia una promoción que ya terminó (Ley 1480, art. 33; LEG-212). En `secciones-negocios.tsx`, `LogisticaNegocios` pinta la misma etiqueta en los dos estados.
- Evidencia: `docs/qa/capturas/2026-12-01-QA-042-terminada-1280.png`. La prueba es `e2e/qa-2026-12-01-negocios.spec.ts` › «promoción terminada… no «Envío gratis…»», con `E2E_NEG_TERMINADA_URL`. Traza en `test-results/qa-2026-12-01-negocios-QA--53d7c-omuna-salvedad-sin-«Salvo…»-chromium/trace.zip`.
- Responsable sugerido: desarrollador-fullstack. En el estado terminado, la cifra no debe decir «Envío gratis»: se quita, o se usa la que legal y diseño definan. Este punto está ligado a la desviación «cifra Envío gratis», que legal debe confirmar.
- **Estado: Cerrado (2026-12-01).** Verificado: la prueba de cierre con la variante terminada pasa; la cifra dice «Promoción terminada» y con la promoción vigente «Siete comunas». Commit `cb01d5e` (rama `fix/negocios-correcciones`; también LEG-220). Causa raíz: `LogisticaNegocios` reutilizaba `TEXTOS_ENVIO_GRATIS.etiqueta` como cifra grande en los dos estados. Ahora la cifra dice «Siete comunas» (vigente) o «Promoción terminada» (terminada), textos de la microcopy v1.15 §11.5 en `TEXTOS_ENVIO_NEGOCIOS`. Para verificar: la prueba de cierre con `E2E_NEG_TERMINADA_URL`, y que con la promoción vigente la cifra ya no diga «Envío gratis» (también la prueba «bloque de envío gratis…» de `e2e/negocios.spec.ts`).

### QA-043 — Sin JavaScript, los botones de las tarjetas no hacen nada
- Severidad: Baja.
- Entorno: Chromium con `javaScriptEnabled: false`, 360 × 740, commit `332cabc`, previsualización.
- Pasos para reproducir: 1. Desactivar JavaScript. 2. Abrir `/negocios/`. 3. Pulsar «Cotizar para hoteles» o «Cotizar este café».
- Resultado esperado: sin JavaScript, cada control visible hace algo. Las tarjetas podrían ser enlaces a `#cotizar`, que lleva al bloque `<noscript>` con WhatsApp y correo, y el script puede mejorarlos después. Otra opción es ocultarlas con `noscript:hidden`, como el formulario. Diseño §2.6 solo prevé el bloque `<noscript>`.
- Resultado obtenido: quedan visibles 5 `<button>` que no responden («Cotizar para hoteles», «… empresas», «… cafeterías», «… restaurantes», «Cotizar este café»). El usuario sin JavaScript pulsa y no pasa nada.
- Evidencia: `docs/qa/capturas/2026-12-01-QA-043-sin-js-360.png`. La prueba es `e2e/qa-2026-12-01-negocios.spec.ts` › «sin JavaScript: … ningún botón visible que no haga nada».
- Responsable sugerido: desarrollador-fullstack, con diseño para elegir entre enlace y ocultar.
- **Estado: Cerrado (2026-12-01).** Verificado: la prueba «sin JavaScript…» pasa (ningún botón visible que no haga nada). Commit `f11c046` (rama `fix/negocios-correcciones`). Causa raíz: los cinco botones dependen de React para preseleccionar el formulario y se pintaban también sin script. Se ocultan con `noscript:hidden!` (el `!` es necesario: `.ds-btn` define `display` fuera de una capa y vencería a la utilidad). Se eligió ocultar y no enlazar a `#cotizar` porque cambiar el rol de `button` a `link` rompería las pruebas que buscan `getByRole("button", { name: "Cotizar…" })` (dos de `negocios.spec.ts`, tres de este informe) y quitaría la activación con Espacio. Sin JavaScript siguen disponibles «Pedir cotización» (ancla a `#cotizar`) y el bloque `<noscript>` con WhatsApp y correo. Si diseño prefiere enlaces, se cambia a `BotonEnlace` y se actualizan esas pruebas. Para verificar: la prueba de cierre «sin JavaScript…».

## Desviaciones reportadas por el desarrollador (para confirmar por legal o diseño; QA no las trata como defectos)

| # | Desviación | Lo que verificó QA | Confirma |
|---|---|---|---|
| D1 | «Ver plazos por zona» enlaza a `/envios/#6-plazos-de-entrega` y no a `#plazos` (§11.5) | `#plazos` no existe en `/envios/`. `#6-plazos-de-entrega` sí existe y es el ancla que usa la ficha. Funciona | legal (corregir §11.5) |
| D2 | El campo «Comuna» va en tuteo (§8.2: «Elige tu comuna», «Si no eliges…», «pagas la tarifa normal», «Escríbenos tu dirección…») en una página de «usted» | Confirmado. **Además**, el selector heredado del paso Envío dice «Elige el departamento» y «Elige el municipio», y el error de celular dice «Escribe un celular…». §11.6 y §11.7 piden «el mismo selector» y «el mismo texto», así que es conforme a la letra, pero mezcla «tú» y «usted». La frase «pagas la tarifa normal» supone una compra, no una cotización | legal (variante en «usted» o aceptar) |
| D3 | Títulos solo para lectores de pantalla «Beneficios» y «Tipos de negocio» (§11 no les da texto) | Son neutros y no afirman nada. axe pasa | legal / diseño |
| D4 | Desplegable «Ver el mensaje» en «Solicitud lista» (no está en §11.11) | Muestra el mismo texto del mensaje y es el respaldo cuando el portapapeles falla. Vive solo en memoria. axe y contraste pasan | legal / diseño |
| D5 | Cifra «Envío gratis» como número de la tercera tarjeta (§11.5 no la da) | Con la promoción vigente es conforme con el texto de al lado. Con la promoción terminada es **QA-042** | legal / diseño |
| D6 | Pie: columna propia «Negocios» con el enlace «Para negocios» (diseño §7 la pedía junto a «Envíos») | Objetivo de 44 px, solo con la compuerta abierta | diseño |
| D7 | Banda de segmentos en `surface-sunken` (diseño §2: menta-50) y formulario en banda monte-900 también a 360 px (diseño §2.6: a sangre sobre pergamino en celular) | Contraste calculado ≥ 4,5:1 y axe sin violaciones en los dos anchos. La ficha del formulario es pergamino dentro de monte. Ver `2026-12-01-negocios-360.png` | diseño |

Observación adicional para diseño (O-1): en el inicio, el bloque nuevo «¿Compras café para un negocio? / Ver Para negocios» va justo después del párrafo que ya existía en «Cómo pedir»: «¿Compras para tu negocio o necesitas más de 20 bolsas de un café? Escríbenos por WhatsApp…». Quedan dos llamados casi iguales, uno detrás del otro, con destinos distintos (WhatsApp y `/negocios/`). Captura: `docs/qa/capturas/2026-12-01-inicio-dos-llamados-360.png`. Sugerencia: con la compuerta abierta, ese párrafo podría remitir a la página o retirarse. Decide diseño con legal.

Observación O-2: el aviso «correo demasiado largo» (§11.8, más de 1.800 caracteres) no se puede alcanzar desde la interfaz. Con los topes de los campos (negocio 80, nombre 80, correo 120, volumen 300), el cuerpo más largo ronda los 1.100 caracteres. No es un defecto: es una salvaguarda.

## Paridad v1

No aplica: `/negocios/` no existe en la v1 (`docs/INVENTARIO-V1.md`). La página de inicio, el catálogo, la ficha y el pedido mantienen la paridad de rondas anteriores (suite completa sin regresiones).

## Cobertura

- Unitarias: `src/domain/negocios/` 100 % de sentencias y 98,82 % de ramas. Cubren el mensaje, el correo, la validación, la compuerta, los cafés con NSA y los textos.
- e2e nuevas: `e2e/qa-2026-12-01-negocios.spec.ts` (27 pruebas) se suman a `e2e/negocios.spec.ts` (20) y `e2e/negocios-cerrado.spec.ts` (4). Las variantes de datos solo corren con `E2E_NEG_AGOTADO_URL`, `E2E_NEG_SINNSA_URL`, `E2E_NEG_NOPROMO_URL`, `E2E_NEG_TERMINADA_URL`, `E2E_NEG_POLITICA11_URL` y `E2E_NEG_PAGES_URL`. Se omiten en la suite normal.
- Sin probar: Firefox y WebKit (el proyecto solo configura Chromium); lectores de pantalla reales; Lighthouse de `/negocios/`, que no se mide mientras la página no se publique (noindex).


## Verificación de la rama `fix/negocios-correcciones` (ronda acotada, 2026-12-01, HEAD `f48350e`)

Variantes construidas en una copia de HEAD (sin tocar los CSV del repositorio), con `NEXT_PUBLIC_SITE_URL` de prueba donde se revisó el sitemap.

| Comprobación | Resultado |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` | Pasan; 54 archivos, **817 pruebas** |
| Build normal | Sin `out/negocios/` (verificado en el `out/` y por `negocios-cerrado.spec.ts`, 4 de 4) |
| `NEGOCIOS_PREVISUALIZAR=si` + `DESPLIEGUE=si`, y + `GITHUB_PAGES=true` | **Fallan** el build con «no se puede usar en el despliegue… (LEG-204, LEG-221)». El error sale como excepción con traza larga, pero el mensaje es claro |
| `tools/comprobar-salida-negocios.ts` | `out` normal con 1.0: pasa («no está en el sitio exportado»). `out` de previsualización o con `/negocios/` y config 1.0: **falla** (exit 1, «anterior a 1.1»). Con config 1.1: pasa. Está en `deploy.yml` tras `npm run build` y antes de subir el artefacto |
| Política 1.1 sin las frases | `npm run datos` **falla** y lista las tres; quitando solo una, falla nombrando esa. Con las tres: construye y publica `/negocios/` (sitemap la lista, sin `noindex`) |
| Textos contra `docs/legal/borradores/politica-tratamiento-datos-v1.1.md` | Aviso y casilla: iguales letra por letra en el HTML construido. Error de autorización y constancia: iguales a `textos.ts` y `mensaje-cotizacion.ts`. Aviso del portapapeles: igual a `microcopy-legal.md` §11.11 (v1.15) |
| «Usted» en `/negocios/` y «tú» en el pedido | Las pruebas LEG-223 y LEG-224 de `e2e/negocios.spec.ts` pasan; la comuna no contiene «tu/eliges» y las ayudas del paso Envío no cambiaron |
| Cambios del desarrollador en las specs de QA | Solo sustituyen textos esperados por los del borrador validado (casilla, aviso, constancia, error de celular). No se quitaron aserciones |
| `npm run e2e:negocios` (build de previsualización) | 22 de 22 |
| `e2e/qa-2026-12-01-negocios.spec.ts` + `negocios.spec.ts` con las variantes (agotado, sin NSA, sin promoción, terminada, 1.1, basePath de Pages) | **48 pasan**, 0 fallan (2 omitidas son las de la compuerta cerrada) |
| axe a 360 y 1280 px en `/negocios/` (reposo, errores, «Solicitud lista», comuna) | Sin violaciones serias ni críticas |
| `E2E_PUERTO=4720 npx playwright test` (suite completa, build normal) | **680 pasan, 7 fallan, 121 omitidas** (5,3 min). Fallan exactamente los defectos previos: QA-038 ×3 (`qa-2026-11-19-verificacion-qa-036-037.spec.ts:459`), QA-039 ×2 (`:501`), QA-040 ×2 (`qa-2026-11-30-presentacion-2500g-pum.spec.ts:498`). Ninguno nuevo |

Defectos nuevos: ninguno. Capturas regeneradas por la suite restauradas con `git checkout`.
Veredicto de la rama: **APTO** para publicar la Política 1.1 en lo que toca a QA, sin defectos Bloqueantes ni Altos nuevos; siguen abiertos QA-038, QA-039 y QA-040 (de rondas anteriores). Falta de legal: la fecha real de publicación en `config.csv` y los cambios sin commit de `docs/legal/` que estaban en curso.


## Build de publicación de la Política 1.1 (§P3, 2026-12-01, HEAD `db559b9`)

`config.csv` con `version_politica_datos,1.1` y `fecha_politica_datos,2026-12-01`; `NEXT_PUBLIC_SITE_URL` definido; `npm run build` normal.

| Punto | Resultado |
|---|---|
| `npm run datos` | Sin errores; «Para negocios: se publica (version_politica_datos 1.1)». Los 4 avisos son los de siempre (NSA, SCA, perfil «Afrutado») |
| `npm run lint`, `typecheck`, `test` | Pasan |
| `tools/comprobar-salida-negocios.ts` sobre el `out/` | Pasa («se despliega») |
| `/negocios/` | Existe en `out/`, sin `noindex` (ni meta robots), en `sitemap.xml`; enlaces «Negocios» en encabezado y tira, «Para negocios» en el pie, y «Ver Para negocios» en el inicio |
| `/legal/privacidad/` | Rótulo «Versión 1.1 · vigente desde el 1 de diciembre de 2026». «Novedades de la versión 1.1…» es el primer párrafo, antes de §1. Sin `{`, `}` ni `**` |
| Texto público vs. borrador validado | Comparación palabra por palabra del HTML contra «Texto para el consumidor» del borrador: solo difieren las llaves sustituidas y el formato |
| Casilla 2 y constancia del pedido | Casilla «versión 1.1 del 1 de diciembre de 2026»; constancia «Política v1.1 del 1 de diciembre de 2026»; Términos en 1.0 (`config.csv` y casilla 1). `rg` de «datos versión 1.0 / Política v1.0 / (versión 1.0)» solo encuentra fixtures de pruebas unitarias que no leen `config.csv` |
| Muestras | `/negocios/` no contiene «sin costo» ni «de cortesía». «Gratis» aparece solo en el envío gratis por comunas |

### Cambios del desarrollador en pruebas existentes

Revisé el diff completo (`f3142c2~1..HEAD`) de `ayudas.ts`, `movil.spec.ts`, `qa-2026-11-18-ux-media`, `qa-2026-11-18-cierre-media`, `qa-2026-11-14-paquete-abogado`, `paquete-legal-v1`, `qa-2026-11-19-verificacion-qa-029` y `envio-gratis-comunas`.
- `NEGOCIOS_ABIERTA` y `DESTINOS_NAVEGACION` salen de la misma condición del sitio (`version_politica_datos` >= 1.1 o previsualización). Sustituyen listas fijas de cinco destinos por la lista con «Negocios»; la aserción sigue siendo de igualdad exacta del orden.
- QA-029 conserva su intención: enlaces en 600 y de 44 px, y que haya más contenido que asoma bajo el fundido. Ahora comprueba que el último destino es «Negocios» y que «Envíos» sigue empezando dentro de la tira y terminando bajo el fundido. La prueba «sale entero del fundido» de `ux-media` usa `.at(-1)`, así que ahora mide «Negocios» (más estricto, pasa).
- La versión y la fecha de la Política salen ahora de `config.csv` (`leerConfig`) en las pruebas de textos; antes eran literales. Esto debilita en parte la independencia del texto (la versión ya no está copiada a mano), pero el resto de cada texto sigue literal y los Términos siguen fijos en 1.0. No se quitó ninguna aserción; se añadió una (LEG-230 en el pedido, `envio-gratis-comunas`) y una de «Negocios» en el orden de secciones del inicio.
- Observación menor: `qa-2026-11-18-cierre-media` espera una sección sin `id` entre «Cómo pedir» e «Historia» (`""`). Es frágil si alguien le pone `id` al bloque, pero no es un defecto.

### QA-018, axe, contraste y objetivo táctil

Nueva prueba `e2e/qa-2026-12-01-publicacion-politica11.spec.ts` (8 pruebas, pasan).
- **QA-018:** JS inicial de `/` ≤ 150 KiB a 360 y 1440 px: pasa tras `prefetch={false}`.
- **axe** serias y críticas, a 360 y 1280 px, en `/`, `/negocios/` y `/legal/privacidad/` (el bloque «¿Compras café para un negocio?» del inicio lleva `data-theme="light"`; los bloques oscuros reales, como el pie, entran en el análisis): 0 violaciones.
- **Tema oscuro:** el sitio es solo claro (`<html data-theme="light">`); `dark` solo existe en bloques (portada, pie, formulario). Forzar `dark` en toda la página no es un estado alcanzable y da ratio 1:1 en las tarjetas de tinte fijo (arcilla, niebla) y falla el logotipo del encabezado, que es claro. No lo reporto como defecto; lo anoto como límite de la prueba y no dejé esa variante en el spec.
- **Banda de segmentos de `/negocios/`:** no hay texto directamente sobre `surface-sunken`: el h2 es `sr-only` y todo el texto va dentro de tarjetas de tinte (`TINTES`) con `text-ink` y `text-ink-title`. Todo el texto de la banda mide ≥ 4,5:1 (3:1 el grande) en claro. Pares calculados para la decisión de diseño: piedra-500 `#6b6158` / `#efe4d1` = **4,80:1** (pasa); `ink-muted` `#5f554c` / `#efe4d1` = 5,77:1; `ink-muted` oscuro `#cfe0d5` / `#07301c` = 10,55:1; piedra-500 sobre el `surface-sunken` oscuro = 2,40:1, que no se usa (el texto muted en oscuro usa `ink-muted`). Si diseño quiere piedra-500 en una banda oscura, fallaría.
- **Objetivo táctil del pie** a 360 px: el enlace «Para negocios» mide ≥ 44 × 44 px (pasa).

### Suite completa

`npx playwright test` (build normal, 6 workers) dos veces seguidas: **727 pasan, 84 omitidas, 0 fallan** en las dos (las QA-038 ×3, QA-039 ×2 y QA-040 ×2 están marcadas `test.fail` y cuentan como pasadas). La falla intermitente de «Nombre completo» en `/pedido/` (`vaciar-pedido`) **no reapareció** en 2 corridas; queda sin reproducir, no abro QA-###. Capturas de `docs/qa/capturas` restauradas.

Defectos nuevos: ninguno. Abiertos de rondas anteriores: QA-038, QA-039, QA-040.
Veredicto: **APTO** para el PR a main y el despliegue de hoy desde QA.
