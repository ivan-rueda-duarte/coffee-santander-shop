# Especificación: página «Para negocios» (`/negocios/`)

Fecha: 2026-12-01 · Rama `feat/negocios-b2b` · Tamaño L (flujo nuevo con datos personales). Todos los textos son borrador y están marcados **[pendiente de legal]**: `legal-cumplimiento` redacta la microcopy en paralelo; aquí solo se fija dónde va y cuánto espacio ocupa.

## 1. Objetivo del usuario

Un hotel, una oficina, una cafetería o un restaurante quiere saber tres cosas: qué cafés puede pedir, cómo le llegan y cómo pide cotización. Sale de la página con un mensaje de WhatsApp (o un correo) ya escrito. No hay precios por volumen, mínimo ni planes: la página no los menciona ni los insinúa («desde», «ahorra», «a la medida»).

Restricciones de marca y datos que aplican a todo el texto: modelo C (se comercializan cafés de otras marcas); sin «directo del caficultor», «tostado en origen», «premium», «gourmet», «el mejor»; sin testimonios (D-34), sin sello SCA (ningún puntaje verificado), sin nombres de finca, sin logos de clientes. Se tutea en lo cercano pero esta página es comercial: **usted**.

## 2. Estructura y jerarquía (orden de página)

Cada sección: antetítulo (Antetitulo) → titular (Fraunces 700, una palabra de remate en itálica 400) → bajada → contenido. Ritmo de fondos alterno: monte → pergamino → tinte menta/arcilla → pergamino → monte → pergamino.

| # | Sección | Fondo | Id de ancla |
|---|---|---|---|
| 1 | Hero | monte-900 (`data-theme="dark"`) | `#inicio-negocios` |
| 2 | Tres beneficios | pergamino-50 | |
| 3 | Cuatro segmentos | menta-50 como tinte de la banda | `#segmentos` |
| 4 | Cafés disponibles | pergamino-50 | `#cafes` |
| 5 | Logística y envío | arcilla-50 como tinte de la banda | `#logistica` |
| 6 | Formulario de cotización | monte-900 (franja de cierre) o pergamino-0 en ficha; ver §2.6 | `#cotizar` |

Franja de marca (`Franja`) a sangre al borde inferior de la página, encima del pie solo si el pie no la trae ya (verificar en `pie.tsx`; una sola por pantalla).

### 2.1 Hero (monte)

- Antetítulo en oro: «PARA NEGOCIOS» **[pendiente de legal]**.
- Titular `display-l` (48/52 escritorio; 40/46 a 360 px con la clase `h1`): «Café de Santander *para su negocio*» no sirve: **«Café de Santander»** como titular comercial está prohibido (denominación de origen FNC). Propuesta: «Café de provincia *para su mesa*» **[pendiente de legal]**. Alternativa: «Cafés de Santander, *con su origen a la vista*» tampoco: usa «de Santander» como producto. Se queda la primera; el titular nombra «provincia», no «Café de Santander».
- Bajada `body-l`, máx. 2 líneas: qué hace la tienda (comercializa cafés de marcas de Santander, despacha desde Bucaramanga a todo Colombia) **[pendiente de legal]**.
- CTA principal: `BotonEnlace variante="oro" tamano="lg"` → `#cotizar` (sobre monte el CTA primario es oro con texto carbón, regla de marca). Enlace secundario `variante="sobreFoto"` solo si hay foto detrás; si no, enlace `enlace` con texto pergamino a `#cafes`.
- Foto: `Foto` con `/assets/fotografia/cafetal-montana.jpg` (existe y está en el manifiesto), proporción banner 12/5 en escritorio, 4/3 en celular, `prioridad`, `scrim` activo (velo rgba(20,24,14,.6) y texto pergamino). Texto no se superpone a la foto en celular: foto arriba, texto debajo sobre monte. En escritorio, dos columnas (texto 7/12, foto 5/12) con `Textura trama="oscuro"` solo en el fondo, nunca detrás del texto corrido. Hoja (`Hoja`) cortada en el borde, opcional, decorativa.
- Alt de la foto: describir el cafetal en la montaña; sin afirmar finca ni caficultor.

### 2.2 Tres beneficios

Tres tarjetas en `surface-raised` (pergamino-0), radio 20 px, sin sombra. Fila en escritorio (3 columnas), pila en 360 px. Cada una: filete de color (`BarraAcento`) + titular `h3` + 1-2 líneas `body`. Sin íconos de emoji; si se usa ícono, SVG de trazo de `marca/iconos` (no crear nuevos en esta fase).
Candidatos **[pendiente de legal]**, solo afirmaciones demostrables:
1. «Origen a la vista»: cada café dice provincia y municipio.
2. «Cotización por el chat»: se confirma disponibilidad y total con envío por WhatsApp.
3. «Despacho desde Bucaramanga a todo Colombia».
No usar «precio especial», «descuento», «mínimo», «plan», «exclusivo».

### 2.3 Cuatro segmentos

Tarjetas: Hoteles · Empresas y oficinas · Cafeterías · Restaurantes (nombres tomados de la decisión del dueño; texto pendiente). Cuadrícula 1 columna a 360 px, 2 columnas desde 640 px, 4 desde 1024 px.
- Tarjeta: tinte distinto por segmento sin dar significado de provincia (alternar menta-50, arcilla-50, crema-50, niebla-100), título Fraunces 700 en monte-900, una línea de uso (qué suele pedir ese segmento **sin cifras inventadas**) **[pendiente de legal]**, CTA `BotonEnlace variante="primario" tamano="sm"` «Cotizar para hoteles» → `#cotizar?segmento=hoteles` implementado como ancla `#cotizar` más preselección por cliente (ver §6; no se usa query en la URL de una exportación estática salvo con `useSearchParams` dentro de `<Suspense>`; ver alternativa en §6).
- Botón ≥ 44 px de alto, texto distinto por tarjeta (el nombre del segmento va en el texto visible, no solo en `aria-label`).
- Sin foto por segmento (no existen). Espacio de foto no reservado: la tarjeta funciona solo con texto. `TODO(dato)` de fotos de segmento no se abre; no hacen falta.

### 2.4 Cafés disponibles para negocios

Fuente: `data/catalogo.csv` (activos, no agotados). Hoy: Café Casa Martínez (250 g, 500 g, 2,5 kg; grano y molido) y Café Arreboles (250 g, 500 g; grano y molido). La lista sale del build, nunca escrita a mano.
- Tarjeta por café, reutilizando el estilo de `tarjeta-cafe.tsx` en versión sin botón «Agregar» y sin carrito: foto con `Foto` (3:4, velo cálido) de `public/fotos/cafes/<slug>/1.jpg`; antetítulo de origen en terracota «PINCHOTE · SANTANDER» (municipio y provincia desde datos); nombre en Fraunces; `DatosTecnicos` (altitud, variedad, proceso, tueste); notas de cata en itálica; **tamaños disponibles como `Pastilla variante="segmento"` o texto** y **precio por gramo** («Gramo a $X,XX», valor ya calculado por el dominio, LEG-194). No mostrar el precio de la bolsa de 250 g como «desde»; si se muestra precio por tamaño, usar la misma presentación que la ficha. Recomendación: **solo precio por gramo y la lista de tamaños**, y un enlace «Ver ficha» (`origen`) a `/cafes/<slug>/` con borde terracota.
- Casilla «De interés» por café dentro de la tarjeta **no**: la selección de cafés se hace en el formulario (§2.6) para tener un solo lugar de captura. Cada tarjeta lleva un enlace «Pedir cotización de este café» → `#cotizar` con ese café preseleccionado (mismo mecanismo que los segmentos).
- Sin sello SCA, sin puntaje, sin «finca». Sin fila sanitaria extra: la ficha ya la maneja; aquí se omite el NSA (Arreboles sigue sin NSA, riesgo aceptado por el dueño; esta página no agrega una exposición nueva pero **legal debe confirmar** que listar Arreboles en una página B2B es coherente con esa decisión).
- Grilla: 1 columna a 360 px, 2 columnas desde 768 px (hoy son 2; si crecen, 3 desde 1100 px). Estado vacío (ningún café activo): bloque de texto «Estamos actualizando los cafés. Escríbanos por WhatsApp.» **[pendiente de legal]** con el CTA de WhatsApp. Café agotado: `Pastilla variante="agotado"` con ícono y texto, sin el enlace de cotización.
- Marcado explícito de lo que el negocio puede pedir: «Hasta 20 bolsas por café y presentación en la tienda; para más, se coordina por el chat» solo si legal lo autoriza. No es un mínimo; no usar la palabra «mínimo».

### 2.5 Logística y envío

Reutiliza datos de `/envios/` generados de los CSV; **no se reescribe ninguna tarifa en esta página**.
- Tres bloques en fila (apilados a 360 px), cada uno con «cifra»: filete de color + número 800 + línea de contexto:
  1. «Bucaramanga» · despacho desde la ciudad (`ciudad_despacho` de `config.csv`).
  2. Plazos por zona: **vincular a `/envios/#plazos`** con un resumen de una línea que sale de `plazos_envio.csv` (máximo publicado de zona 1 y de zona 4). No repetir la tabla.
  3. Envío gratis en siete comunas de Bucaramanga: bloque visible solo si la promoción está vigente (misma condición que usa el sitio hoy; el estado «programada»/«terminada» ya existe y se reutiliza). Texto y enlace `/envios/#envio-gratis` reutilizados de `secciones-inicio.tsx` (`ANCLA_ENVIO_GRATIS`). Sin tope de peso (P40 = a). **No decir que es una ventaja de negocios**: aplica igual.
- «Zona 5 y más de 5 kg: el envío se cotiza por el chat»: texto fijo de legal, enlace a `/envios/`.
- Pago: «transferencia bancaria o Bre-B» (de `medios_pago`), después de aceptar el total en el chat. Factura: **no prometer** facturación a nombre del negocio hasta D-35.
- Texto de IVA («Precios con IVA del 5 % incluido…») igual que en ficha, solo si la página muestra algún precio (precio por gramo). Sin `iva_tarifa`, «con todos los impuestos incluidos». Reutilizar el componente/función existente.

### 2.6 Formulario de cotización

Contenedor: tarjeta `surface-raised` (pergamino-0), radio 20 px, max-width 720 px centrado, sobre fondo monte-900 en escritorio (efecto «ficha pergamino sobre monte») y a sangre sobre pergamino en 360 px (sin fondo oscuro, para no perder contraste ni espacio). `Textura trama` no se usa detrás del formulario.
Titular `h2`: «Pida su *cotización*» **[pendiente de legal]**. Bajada de dos líneas: respuesta por el chat; no se guarda nada en el navegador.

Campos (una columna; dos columnas desde 768 px solo para pares cortos). Etiqueta visible siempre arriba (nunca solo placeholder), texto de ayuda en `caption` (12 px, `ink-muted` ≥ 4,5:1), altura de control ≥ 48 px, fuente 16 px (evita zoom en iOS).

| Campo | Tipo | Obligatorio | Notas |
|---|---|---|---|
| Nombre del negocio | texto | sí | `autocomplete="organization"` |
| Segmento | grupo de radios en forma de píldoras (4) | sí | Preseleccionado desde las tarjetas; `fieldset`+`legend`; se puede cambiar |
| Su nombre | texto | sí | `autocomplete="name"` |
| Celular | `tel`, `inputmode="tel"` | sí | `autocomplete="tel"` |
| Correo | `email` | **opcional** | `autocomplete="email"`; solo se usa para el botón de correo |
| Municipio | lista con búsqueda (la misma de envío si existe) | sí | |
| Comuna | lista | solo si municipio = Bucaramanga | Aparece/desaparece sin animación de altura en `reduced-motion`; mismo comportamiento y textos de la lista del pedido (no guardar) |
| Cafés de interés | casillas (una por café activo, desde el CSV) + «Quiero que me recomienden» | al menos una opción | `fieldset`+`legend` |
| Grano o molido | radios: Grano · Molido · Ambos | sí | Rótulo oficial «Presentación» del sitio |
| Volumen mensual estimado | texto libre (`textarea` corto o `input`) | sí | Ayuda: «Con sus palabras, por ejemplo cuántas bolsas y de qué tamaño.» **[pendiente de legal]**. Sin unidades forzadas ni mínimo; sin validar números |
| Frecuencia | radios: Una vez · Cada semana · Cada 2 semanas · Cada mes · No lo sé | sí | Nombres de frecuencia del dueño pendientes; lista cerrada para mensaje claro |
| Quiero una muestra | casilla | no | Ayuda: «Las condiciones de las muestras se confirman por el chat.» (D-33; no prometer gratis, tamaño ni quién paga el envío) |
| Autorización de datos | casilla, **sin marcar** | sí | Texto de legal; enlace a la Política de tratamiento de datos |
| Aviso de privacidad | texto `caption` al pie, arriba de los botones | n/a | Mismo patrón del checkout (legal) |

No se pide NIT ni razón social (D-35). No se piden dirección, documento ni correo de facturación. No se guarda ningún campo en `localStorage`, `sessionStorage`, URL ni analítica.

Casillas promocionales: **ninguna** en este formulario salvo que legal lo pida.

Botones (al pie, apilados a 360 px, en fila desde 640 px):
1. «Pedir cotización por WhatsApp», `BotonEnlace`/`Boton variante="primario" tamano="lg"` (verde bosque; **sobre pergamino-0** es monte-900 con texto pergamino). Primero en el DOM y en visual.
2. «Pedir cotización por correo», `variante="secundario"` (borde, sin relleno de oro ni terracota). Abre `mailto:` a `correo_contacto`.
Ambos habilitados siempre; al pulsar con campos obligatorios vacíos o la casilla de datos sin marcar, **no** se abre nada: aparece el resumen de errores (ver estados). No se deshabilita el botón (un botón deshabilitado sin explicación fracasa con teclado y lectores). Esto contradice el patrón anterior «botón deshabilitado hasta marcar casillas» del checkout 2026-11-06, que ya fue sustituido por «Enviar por WhatsApp» con validación en el clic (2026-11-18): se sigue el patrón vigente.

#### Estados

- **Vacío (inicial):** sin errores, sin marcar nada, botón de segmento preseleccionado si se llegó desde una tarjeta, anunciado con `aria-live="polite"` («Segmento: Hoteles»). Los dos botones se ven activos.
- **Error:** al pulsar un botón con datos incompletos: resumen arriba del formulario (`role="alert"` o foco programático al encabezado del resumen) que lista cada error con enlace al campo; cada campo con error muestra mensaje debajo en `danger` sobre claro (#b8162c sobre pergamino-0 cumple ≥ 4,5:1, pero **nunca solo color**: ícono + texto + borde 2 px). `aria-invalid="true"` y `aria-describedby`. Celular inválido, correo con formato inválido (solo si lo llenó), casilla de datos sin marcar son errores específicos. Textos **[pendiente de legal]**/**de UX**.
- **Listo:** tras un clic válido se abre `wa.me` (o `mailto:`) en el mismo clic, como el pedido (los navegadores bloquean ventanas abiertas sin gesto). Debajo del formulario aparece bloque «Mensaje listo» (`role="status"`): confirmación, «¿No se abrió WhatsApp?» con «Copiar mensaje» (`variante="origen"`), «Volver a abrir» y «Editar mis datos». El mensaje copiado vive solo en memoria; se pierde al recargar. El formulario **no se vacía** automáticamente (es una cotización, no un pedido): se vacía solo con «Empezar de nuevo». Sin pantalla intermedia.
- **Cargando:** no hay: todo es local. Ninguna rueda de carga.
- **Café agotado o sin cafés activos:** las casillas de cafés solo incluyen activos; si hay uno agotado va deshabilitado con la pastilla «Agotado» y texto, no solo opacidad. Si no hay ninguno, solo «Quiero que me recomienden» queda y se muestra un aviso.
- **JavaScript desactivado:** el formulario es cliente (`'use client'`); sin JS se muestra un bloque `<noscript>` con el enlace directo de WhatsApp y el correo, sin datos precargados.

Contenido del mensaje de WhatsApp y del correo: lo redacta `legal-cumplimiento` (es un mensaje con datos personales: disparador legal). Diseño exige: primera línea que identifique «Cotización para negocios», un campo por línea, sin emojis, sin número de pedido DS, con la constancia de autorización de datos al final, máximo ~20 líneas.

## 3. Versión 360 px (celular primero)

- Márgenes laterales 20 px (`px-5`), una columna, ritmo vertical `space-8` (64 px) entre secciones, `space-5` (24 px) dentro.
- Hero: foto arriba (4:3, 0 margen lateral con radio solo abajo en su caso, o con radio 20 y margen), texto debajo; CTA a ancho completo.
- Barra de acción pegajosa **no**: ocuparía espacio. El CTA «Cotizar» ya está en el hero y en cada tarjeta; el encabezado tiene el botón Pedido de la tienda que **no se confunde** con este flujo (aclarar en la tarjeta de logística: «Esta página no usa el carrito»). **Decisión:** la página no usa carrito.
- Segmentos y cafés: tarjetas a ancho completo, una por fila, objetivos táctiles ≥ 44 px, separación ≥ 8 px entre objetivos.
- Formulario: etiquetas arriba, controles a ancho completo, grupos de radios como píldoras apiladas o en dos columnas si el texto cabe sin recortar; botones apilados, WhatsApp primero (alcanzable con el pulgar).
- Sin scroll horizontal; sin texto a menos de 16 px en controles; comprobar a 320 px con zoom 200 %.

## 4. Escritorio (≥ 1024 px)

- Contenedor `max-w-6xl`, `px-8`. Hero en dos columnas; beneficios en tres; segmentos en cuatro; cafés en dos (o tres); logística en tres cifras; formulario centrado a 720 px, con una columna de apoyo opcional a la izquierda (vacía por defecto: no inventar contenido).
- Tamaños de titular: `display-l` 48/52 hero, `h2` 32/38 secciones; `h3` 24/30 en tarjetas. En 360 px el hero baja a `h1` 40/46.

## 5. Tokens y componentes

- Colores: fondos `surface`/`surface-raised`/`monte-900`; tintes `menta-50`, `arcilla-50`, `crema-50`, `niebla-100`; texto `ink`, `ink-muted`, `ink-title`; antetítulo `text-eyebrow` (terracota sobre claro, oro sobre monte vía `data-theme="dark"`); error `danger`; foco `--focus` (terracota sobre claro, oro sobre oscuro). Proporción 60/30/10 en la página completa; **sin oro ni grana como texto sobre claro**.
- Terracota: solo antetítulo de origen en tarjeta de café, notas de tueste y botón `origen` (enlace con borde). Nunca relleno de botón.
- Reutilizar: `BotonEnlace`/`Boton` (variantes `oro` en hero, `primario` en lo demás, `origen` y `secundario` donde se indica), `Pastilla` (`segmento`, `agotado`), `DatosTecnicos`, `Antetitulo`, `BarraAcento`, `Textura`, `Foto`, `Hoja`, `Franja`. Estilos de campos, casillas y alertas: los de `flujo-pedido.tsx` y `src/styles/componentes.css` (`ds-*`); si falta una clase para radios en píldora, añadirla a `componentes.css` con tokens (no inline).
- Nuevos componentes necesarios (los implementa el desarrollador; sin props públicas existentes alteradas): `SeccionNegocios` (envoltorio con antetítulo/titular/bajada), `TarjetaSegmento`, `TarjetaCafeNegocios` (versión sin carrito de la tarjeta), `FormularioCotizacion` (cliente).
- Fraunces 700 en titulares con remate en itálica 400; Montserrat en todo lo demás; sin Roboto. ¿¡ obligatorios; miles con punto; «provincia» y «puntaje SCA» como términos.
- Prohibido: sombras, emojis, bandera o escudo completos, sello SCA, mockups sobre fondo blanco.

## 6. Preselección de segmento y café (interacción)

La exportación estática no recibe parámetros de servidor. Opciones de menor a mayor costo; **recomendada la A**:
- **A (sin URL):** las tarjetas son botones de cliente que fijan el estado del formulario (contexto de la página) y llevan el foco al `fieldset` de segmento (`scrollIntoView` instantáneo; sin `smooth`). Sin parámetros en la URL ni almacenamiento.
- **B (con URL):** `#cotizar` más `?segmento=hoteles&cafe=cafe-casa-martinez` con `useSearchParams` dentro de `<Suspense>`; se puede compartir el enlace, pero escribe datos no personales en la URL (no hay datos personales: solo segmento y café). Aceptable; decide el desarrollador. Para el inicio y el pie conviene B porque enlazan desde otras páginas.
Con A y B: el foco se mueve al titular de la sección del formulario (con `tabindex="-1"`) para que lector de pantalla anuncie el destino; no al primer campo (evita saltar teclado móvil).

## 7. Navegación, inicio y pie

- **Encabezado** (`encabezado.tsx`): añadir `{ href: "/negocios/", texto: "Negocios" }` a `ENLACES`, **entre «Cómo pedir» e «Historia»**? Mejor **después de «Envíos»** (último), porque los demás destinos son del consumidor y este es una audiencia aparte; con seis enlaces la tira de celular mantiene su fundido a la derecha y `scroll-px-6`. `aria-current="page"` ya lo resuelve `actual()`. No resaltar con color propio ni con insignia «Nuevo».
- **Inicio** (`secciones-inicio.tsx`): bloque breve «¿Compra para un negocio?» tras «Cómo pedir» y antes de «Historia»: fondo tinte arcilla-50, una línea de titular `h3`, una línea de apoyo, `BotonEnlace variante="origen"` «Ver Para negocios» → `/negocios/`. No es un CTA primario (el CTA primario del inicio sigue siendo el catálogo). Sin foto. Texto **[pendiente de legal]**.
- **Pie** (`pie.tsx`): un enlace «Para negocios» en la lista de enlaces junto a «Envíos» (objetivo ≥ 44 px, `inline-flex min-h-11`). El pie ya muestra WhatsApp y correo; no duplicar.
- **Metadatos**: título y descripción sin «premium/gourmet/mejor»; sin JSON-LD de oferta ni `brand` (disparador legal de rotulado). Sitemap: añadir `/negocios/`.

## 8. Accesibilidad, contraste y movimiento

- Contraste ≥ 4,5:1 (texto normal) y ≥ 3:1 (bordes de control, foco, íconos informativos). Combinaciones aprobadas: pergamino-50 sobre monte-900; carbón-900 sobre oro-500 (botón oro, solo sobre oscuro); monte-900 sobre pergamino-50/0; `ink-muted` #5f554c sobre pergamino-50; chicamocha-600 sobre pergamino-50 (antetítulo); chicamocha-300 sobre monte. **No aprobado:** oro/grana/hoja-400 como texto sobre claro; `piedra-500` #6b6158 sobre `surface-sunken` (verificar con axe, límite).
- Foco visible: contorno 2-3 px `--focus` con desplazamiento 2 px en todos los controles; contraste 3:1 con el fondo adyacente; en la tira de celular se mantiene el contorno hacia dentro.
- Teclado: orden DOM = orden visual; el hero tiene un único `h1`; secciones con `aria-labelledby` del titular; enlaces «Saltar al formulario» no hace falta (el CTA del hero cumple). Grupos de radios y casillas con `fieldset`/`legend`; errores con `aria-describedby`; el resumen de errores recibe foco al aparecer.
- Movimiento: solo transiciones de color/borde de 150 ms en botones y entrada de «Mensaje listo» con opacidad. **Toda animación y el desplazamiento suave se desactivan con `prefers-reduced-motion: reduce`**; no hay parallax ni autoplay.
- Imágenes: alt descriptivo y sin datos inventados; las decorativas (`Hoja`, texturas) con `aria-hidden`.
- Idioma `es-CO`, números con punto de miles, `tabular-nums` para cifras.

## 9. Conflictos con la marca o los datos (resumen)

1. **`public/email/` no existe** en el repositorio; las fotos disponibles son `public/assets/fotografia/cafetal-montana.jpg` y `chicamocha-canon.jpg` y las de cada café en `public/fotos/cafes/<slug>/`. La portada para oficinas no hay: no se usa.
2. **Titular del hero:** «Café de Santander» como titular comercial está prohibido por la marca; el borrador usa «provincia».
3. **Hero sobre monte:** el CTA principal pasa a **oro con texto carbón** (regla de marca para fondos oscuros), no verde. El resto de la página usa verde bosque.
4. **Muestras (D-33):** sin condiciones, la casilla no puede prometer gratuidad, tamaño ni envío; solo «se confirma por el chat».
5. **Facturación (D-35):** el formulario no pide NIT; la página no dice que se factura a nombre del negocio.
6. **Café Arreboles sin NSA:** aparece en la página B2B; legal debe confirmar que no hay una exposición nueva distinta a la ya aceptada por el dueño.
7. **Volumen:** PRODUCT.md dice hasta 20 bolsas por café y presentación en la tienda; la página B2B no menciona ese tope salvo que legal lo autorice, y nunca como «mínimo». El campo de volumen es texto libre.
8. **Datos personales:** el mensaje de WhatsApp y el correo contienen datos de contacto de un tercero: disparador legal (texto de casilla, aviso, constancia). El correo por `mailto:` pasa por el cliente de correo del usuario y no por la tienda: aclararlo en el aviso.
9. **Casilla de datos y botón:** se sigue la validación en el clic (patrón vigente desde 2026-11-18), no el botón deshabilitado.
10. **Sin testimonios (D-34) y sin fotos de segmentos:** no se reserva espacio con marcador falso; la página funciona sin ellos.

## 10. Pendientes de datos

No se abren nuevos `TODO(dato)`: D-33 (muestras), D-34 (testimonios) y D-35 (facturación) ya están en `docs/PENDIENTES.md`. Falta, para el desarrollador y legal: lista cerrada de frecuencias y texto del mensaje (microcopy), foto de portada de negocios (se usa `cafetal-montana.jpg`; si el dueño aporta una real, reemplazar).

## 11. Entrega para `desarrollador-fullstack`

1. Crear `src/app/negocios/page.tsx` (Server Component, estática) con las seis secciones; los cafés salen del repositorio de catálogo (activos, no agotados).
2. `FormularioCotizacion` cliente: estados vacío/error/listo, validación en el clic, generación del enlace `wa.me` y `mailto:` con el texto de legal (en `src/domain`), «Copiar mensaje» en memoria, sin `localStorage`, sin analítica.
3. Preselección de segmento y café (§6), `Suspense` si se usa query.
4. Encabezado (`ENLACES`), inicio (bloque breve), pie (enlace), sitemap, metadatos.
5. Clases nuevas solo en `src/styles/componentes.css` con tokens.

## 12. Entrega para `qa-pruebas`

- axe a 360 y 1280 px (todas las secciones y los tres estados del formulario); contraste de `danger`, `ink-muted` y foco.
- Responsive a 320/360/768/1024/1440, sin scroll horizontal; zoom 200 %.
- Teclado: recorrido completo, foco en el resumen de errores, foco al formulario desde tarjetas.
- `prefers-reduced-motion`, sin JS (`noscript`), con Arreboles agotado y con ningún café activo.
- Marca: sin «gourmet/premium/exótico/mágico/el mejor/Café de Santander», sin sello SCA, sin emojis, sin sombras.
- Privacidad: ningún campo en `localStorage`/`sessionStorage`/URL; sin peticiones de red al enviar.

## 13. Decisiones de revisión en `fix/negocios-correcciones` (2026-12-01)

Revisión sobre el código ya construido; no se editó código.

1. **`data-theme="light"` en `BloqueNegocios`: se ratifica.** Es el mismo recurso que ya usa el encabezado. El bloque es un tinte cálido fijo (arcilla-50, material «cálido» de la marca) y no debe invertirse con el tema; texto `ink` sobre arcilla-50 supera 4,5:1. Alternativa descartada: tokens propios por tema, que añaden variables sin que nadie las pida. Condición: el botón `variante="origen"` (enlace con borde terracota) también queda dentro del scope claro, así que su borde y texto se leen bien.
2. **Titular del hero y botones de legal: se ratifica.** «Café santandereano *para su negocio*» cumple la marca (nombra lo santandereano, «usted» en lo comercial, remate en itálica 400) y resuelve el conflicto 2 de §9 mejor que mi borrador. «Enviar por WhatsApp» y «Enviar por correo» son iguales a «Enviar por WhatsApp» del pedido: un solo verbo para la misma acción en toda la tienda. Se mantiene en el hero el CTA oro con texto carbón (§9.3) y en el formulario el verde bosque.
3. **Banda de segmentos en `surface-sunken`: se ratifica**, con una verificación pendiente: `piedra-500` sobre `surface-sunken` quedó marcado como límite en §8; si algún texto secundario de la banda usa ese par, debe pasar a `ink-muted`. QA lo confirma con axe. **Formulario sobre monte-900 a 360 px: se ratifica.** Mantiene una sola lectura (oscuro → claro → oscuro) y evita un cuarto tinte; los campos conservan el fondo pergamino-0 y los bordes de 3:1. Cuidar que el padding lateral sea 20 px (`px-5`) para no perder ancho útil.
4. **Columna «Negocios» propia en el pie: se ratifica.** Mejora mi §7 (enlace suelto junto a «Envíos»): la audiencia es distinta y el `dt` «Negocios» la nombra. Con la compuerta cerrada la columna no se renderiza, que es lo correcto. Pedir a QA que confirme el objetivo de 44 px (ya tiene `min-h-11`).
5. **O-1, dos llamados seguidos en el inicio: se queda el bloque nuevo y se reduce el párrafo de «Cómo pedir».** El bloque lleva a /negocios/ (cotización estructurada) y es el destino correcto para negocios. El párrafo conserva solo el caso de más de {maxCantidad} bolsas, que es el único que legal manda cerrar por el chat. Con `catalogo.enlaceNegocios` presente, el texto pasa a «¿Necesitas más de 20 bolsas de un café? Escríbenos por WhatsApp y armamos el pedido contigo.» (sin «tu negocio»). Sin /negocios/ publicada, el texto actual se mantiene. Diferenciación visual ya existe: caja gris pequeña dentro de la sección frente a banda arcilla a sangre. Requiere visto bueno de legal sobre el texto (toca el alcance de D1 §1) y un cambio en `secciones-inicio.tsx` que es del desarrollador.
6. **QA-043, botones «Cotizar…» ocultos sin JavaScript: se ratifica para hoy.** El `noscript` del formulario trae WhatsApp y correo, así que no hay camino muerto. Mejora propuesta: que el servidor pinte un `<a href="#cotizar">` y el cliente lo reemplace por el botón con preselección (mejora progresiva), para que sin JS la tarjeta lleve al bloque `noscript`.

**Clasificación**
- Ratificados (1, 2, 3, 4, 6 para hoy): sin cambios; no bloquean.
- Cambios: (5) texto del párrafo del inicio, requiere legal; **no bloquea el despliegue de hoy**, rama posterior; (6) enlace `#cotizar` como mejora progresiva, **no bloquea**, rama posterior.
- Verificación para QA: par `piedra-500` / `surface-sunken` en la banda de segmentos (solo bloquea si axe lo marca por debajo de 4,5:1).
