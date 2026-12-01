# De Santander v2: tienda web

Tienda de café de especialidad de Santander, Colombia. La v1 (HTML/CSS/JS sin framework) vive en `legacy/` y es la referencia de paridad: `docs/INVENTARIO-V1.md`. La v2 es Next.js con exportación estática.

@docs/marca-v4.1.md
@PRODUCT.md

## Stack y comandos

Next.js 16 (App Router, `output: 'export'`), TypeScript estricto, Tailwind v4 (config en CSS), Vitest, Playwright. Contenido editorial en Sanity. Datos de comercio en archivos CSV editados a mano.

- `npm run dev`: desarrollo local.
- `npm run build`: genera el sitio estático en `out/`.
- `npm start`: sirve `out/` (equivale a lo que verá GitHub Pages).
- `npm run lint`, `npm run typecheck`, `npm test`, `npm run e2e`.
- `npm run datos`: valida los CSV (columnas, tipos, referencias) y, si Sanity está configurado, que sus slugs existan en los CSV. Corre solo antes de `build`.
- `cd studio && npm run dev`: Sanity Studio local. Guía en `docs/SANITY.md`; no ejecutes `sanity login/init/deploy` sin que lo pidan.
- `npm run mapa -- <geojson>`: regenera `src/data/mapa-santander.json` desde el GeoJSON del DANE (`tools/build_mapa.py`). Las instrucciones para editar los CSV están en `data/LEEME.md`.

Lee `node_modules/next/dist/docs/` antes de usar una API de Next que no conozcas: esta versión cambió respecto a lo que suele recordarse (ver `AGENTS.md`).

## Restricción de hosting: GitHub Pages es solo estático

- No hay API Routes, Server Actions, middleware, ISR ni `next/image` optimizado. No actives `cacheComponents` (exige runtime Node).
- `next.config.ts`: `output: 'export'`, `trailingSlash`, `images.unoptimized`. El `basePath` solo se aplica con `GITHUB_PAGES=true`. Para rutas de `public/` usa el helper `asset()`.
- Los Server Components corren en el build. Rutas dinámicas: `generateStaticParams` y `dynamicParams = false`.
- Todo `useSearchParams` va dentro de `<Suspense>`.
- `sitemap.ts` y `robots.ts` llevan `export const dynamic = 'force-static'`.
- No hay base de datos ni función de servidor: el pedido sale directo por WhatsApp (enlace `wa.me`). No guardes pedidos ni datos personales en ningún servicio.

## Dónde vive cada dato

- **CSV en `data/` (comercio, fuente de verdad):** provincias, municipios, cafés, presentaciones y precios, disponibilidad, configuración de la tienda (WhatsApp, ciudad de despacho, formas de pago, máximo por línea). Se editan a mano; el build los valida y falla con un mensaje claro si algo no cuadra.
- **Sanity (editorial):** historia de cada café y provincia, fotos, textos de inicio, "Cómo pedir", "Historia" y páginas legales. Se enlaza con los CSV por `slug`.
- Si un campo existe en ambos lados, gana el CSV y el build falla si el `slug` no coincide.
- Cambiar un CSV exige reconstruir y desplegar el sitio.

## Arquitectura (capas)

```
src/domain/          TS puro: catálogo (filtros, url, perfiles), pedido (carrito, totales, mensaje WhatsApp, envío), común (dinero COP, slug)
src/application/     puertos (CatalogoRepositorio, ContenidoRepositorio, CarritoAlmacen) y casos de uso
src/infrastructure/  lector de CSV, cliente Sanity, carrito en localStorage
src/ui/              componentes (marca, catalogo, mapa, ficha, carrito, checkout, layout) y hooks
src/app/             rutas
data/                CSV de comercio
tools/               scripts (mapa, validación de datos)
studio/              Sanity Studio
```

- `domain` no importa nada de fuera de `domain`; `application` solo importa `domain`; `ui` no importa `infrastructure`. ESLint lo hace cumplir (`no-restricted-imports`).
- Server Components por defecto. `'use client'` solo en explorador de catálogo, mapa, selector de presentación/molienda, carrito, formularios y diálogos.
- La URL es la única fuente de verdad de los filtros. El mapa no tiene estado propio.
- TypeScript `strict`, sin `any`.

## Marca y diseño

- La marca v4.1 es norma (ver `docs/marca-v4.1.md`). Tokens en `src/styles/marca.css`; nombres de Tailwind iguales a los de la marca (`bg-monte-900`, `text-chicamocha-600`).
- CTA principal en verde bosque. Terracota solo para origen y tueste. Oro y grana nunca como texto sobre claro.
- Sello SCA solo con puntaje real verificado y ≥ 80.
- Contraste ≥ 4,5:1, verificado con axe. Respeta `prefers-reduced-motion`.
- Para trabajo de interfaz usa la skill `impeccable`; la skill `last30days` no aplica.

## No inventar datos

Nunca inventes NIT, razón social, fincas, puntajes, registros INVIMA, textos legales, fotos ni testimonios. Si falta un dato, déjalo como `TODO(dato):` en `docs/PENDIENTES.md` y no lo muestres en la interfaz. Los textos de la v1 sin respaldo (ver `docs/INVENTARIO-V1.md`, punto 24) no se usan como respaldo.

## Reglas de trabajo

- Rama `v2-nextjs`. Commits pequeños por fase, en español (`feat(catalogo): …`).
- Nada que toque servicios remotos (push, despliegue, secretos, Sanity) sin pedir confirmación.
- Si algo contradice el código o los documentos, detente y pregunta.
- Al cerrar cada fase: resumen de 5 líneas, qué quedó pendiente y la siguiente fase. Espera "sigue".

## Hooks de Claude Code

Configurados en `.claude/settings.json`, con los scripts en `.claude/hooks/`. También aplican a los subagentes.

- `proteger-archivos.mjs` (antes de leer o editar): bloquea `.env*` (salvo `.env.example`), `package-lock.json`, `out/`, `.next/`, `node_modules/`, `src/data/mapa-santander.json` (se regenera con `npm run mapa`) y `legacy/`. Pide confirmación para `docs/marca-v4.1.md` y `page_style/`.
- `vigilar-bash.mjs` (antes de cada comando): bloquea `rm -rf` amplio, push forzado, `git reset --hard`, `git clean -f`, `git checkout .` / `git restore .` y la lectura de archivos `.env` desde la terminal (`process.env` sí se permite). Pide confirmación para `git push`, `gh pr create|merge`, `gh workflow run`, `gh api` con escritura, `sanity login|init|deploy|dataset…` y `npm publish`. El hook revisa el texto del comando: un ejemplo dentro de un heredoc o de un `echo` también se bloquea; pon esos casos en un archivo.
- `formatear.mjs` (después de editar): pasa `eslint --fix` y, si ESLint deja errores, hay que corregirlos antes de seguir. Prettier solo se aplica a archivos nuevos o que en `HEAD` ya tenían su formato, para no mezclar el cambio con un reformateo completo; `docs/legal/` está en `.prettierignore` porque se publica letra por letra.
- Un bloqueo de un hook es una decisión del dueño: no se esquiva con otro comando ni con otra herramienta. Explica el bloqueo y pregunta.

## Tamaño del cambio y agentes que intervienen

Antes de lanzar agentes, clasifica el cambio. Un cambio pequeño no pasa por la ronda completa de cuatro agentes ni por toda la suite e2e.

| Tamaño | Ejemplos | Diseño | Desarrollo | QA | Legal |
|---|---|---|---|---|---|
| **S** (dato o texto) | precio o disponibilidad de una presentación existente, existencia, texto no legal, foto; en `data/*.csv` o contenido | no | la sesión principal, sin subagente | ronda acotada | solo con disparador legal |
| **M** (interfaz o función acotada) | un componente, un filtro, un ajuste de una pantalla | solo si cambia la apariencia | `desarrollador-fullstack` | ronda acotada | solo con disparador legal |
| **L** (flujo crítico o lanzamiento) | checkout o pedido, consentimientos, textos legales, flujo nuevo, antes de un lanzamiento | sí | sí | ronda completa | sí (revisión y dictamen) |

**Disparadores legales.** Si el cambio toca cualquiera de estos puntos, interviene `legal-cumplimiento`, sea S, M o L:
- `docs/legal/**`, `src/domain/legal/**` o el texto de casillas, consentimientos y aviso de privacidad.
- Datos del vendedor (`razon_social`, `nit`, `domicilio`, `direccion_notificacion`, correos, `matricula_mercantil`, `representante_legal` en `data/config.csv`) o el pie.
- `version_*`, `fecha_*`, `iva_tarifa` o `medios_pago` en `config.csv`; la forma de mostrar precios e impuestos.
- Una presentación o tamaño nuevo, o un cambio en la forma de mostrar el precio o el precio por unidad de medida (PUM).
- Envíos, plazos, tarifas, devoluciones, retracto o garantía (`tarifas_envio.csv`, `zonas_envio.csv`, `plazos_envio.csv`, `/envios/`).
- Datos personales: campos del formulario, `localStorage`, analítica, mensaje de WhatsApp (`src/domain/pedido/`).
- Promociones o envío gratis (`envio_gratis_*`, `comunas_envio_gratis.csv`).
- Rotulado y afirmaciones: `marca`, `fabricante`, `fabricante_expresion`, `nsa`, `titular_nsa`, puntaje SCA, origen, altitud, notas de cata, historias, metadatos y JSON-LD; activar un café (`activo`).

Cambiar solo el precio de una presentación que ya existe no dispara legal, salvo que cambie la forma de mostrarlo.

**En paralelo.** Lo que no depende entre sí se lanza en el mismo mensaje: diseño y legal al inicio; QA y la verificación legal al final.

**Rondas completas.** La revisión legal integral y la ronda completa de `qa-pruebas` se mantienen antes de cada lanzamiento y en todo cambio L; no en cada S o M.

## Agentes del proyecto

Definiciones en `agents/` (fuente editable, copiadas a `.claude/agents/`); guía de uso y flujo en `agents/AGENTES-README.md`.

- Diseño y marca: `disenador-marca`. Toda pantalla nueva o cambio visual pasa primero por él (un cambio de dato o de texto sin cambio de apariencia, no). Especificaciones en `docs/diseno/`.
- Experiencia de uso: `ux-cafe`. Revisa el recorrido de compra, la fricción, la accesibilidad de interacción y el rendimiento percibido; entrega informes en `docs/diseno/` y no edita código. Es opcional: lo visual lo sigue decidiendo `disenador-marca`.
- Código: `desarrollador-fullstack`. Sigue docs/PROMPT-V2.md; pide confirmación antes de cualquier acción remota.
- Pruebas: `qa-pruebas`. Se ejecuta después de cada cambio (ronda acotada en S y M, completa en L y antes de lanzar); no corrige código de producción.
- Legal: `legal-cumplimiento`. Redacta los documentos legales en docs/legal/ y revisa todo el contenido del sitio con dictamen (LEG-### en docs/legal/revisiones/); nada legal se publica sin aprobación del abogado responsable.
- Ciclo de defectos: qa-pruebas reporta → desarrollador-fullstack corrige y marca "Corregido — pendiente verificación" → qa-pruebas verifica y cierra.
- Ningún agente inventa datos de negocio: usan TODO(dato) en docs/PENDIENTES.md.
- Defectos con ID QA-### en docs/qa/; los commits que los corrigen citan el ID.
- `docs/PROMPT-V2.md` aún menciona Supabase y `crear-pedido`: está desactualizado. Manda este documento: los datos de comercio van en CSV y el pedido sale por WhatsApp sin base de datos.
