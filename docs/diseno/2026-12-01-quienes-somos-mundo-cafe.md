# Propuesta: `/quienes-somos/` y `/mundo-cafe/`

Fecha: 2026-12-01. Rama `contenido-quienes-somos`. Solo propuesta: sin código ni commit. Todo texto está sujeto a revisión de `legal-cumplimiento` (rotulado, origen, historia, enlace a WhatsApp) y a la aprobación del dueño. Tutea (contenido de consumidor). Sin emojis.

## 1. Estructura

### 1.1 `/quienes-somos/` (objetivo: saber quién vende el café y por qué confiar)

Orden, 360 px (una columna, `px-5`, secciones `py-12`) y escritorio (`max-w-6xl`, `md:px-8`):

1. Hero claro (pergamino, `data-theme="light"`): antetítulo, H1 con remate, bajada. Sin foto (no hay foto con autoría confirmada). Escritorio: texto a 7 columnas, hoja de marca (`Hoja`) a la derecha.
2. Historia (tema oscuro, mismo patrón que `Historia` del inicio): 3 párrafos. Escritorio: texto a la izquierda; a la derecha, espacio diseñado para la foto, con `TODO(dato)` mientras no haya foto con autor y permiso.
3. Misión y visión: dos tarjetas (tinte `menta-50` y `arcilla-50`). 360 px apiladas; escritorio 2 columnas.
4. Valores: 5 ítems numerados con `BarraAcento` (patrón de «Cómo pedir»). 360 px lista; escritorio grilla de 3 + 2.
5. ADN de marca: 4 rasgos (definición corta) y dos listas «Lo que hacemos» / «Lo que no hacemos» (modelo C, honestidad explícita).
6. Cierre: CTA principal verde «Ver los cafés» (`/#catalogo`); debajo, enlace secundario de consulta por WhatsApp y su línea aclaratoria.

### 1.2 `/mundo-cafe/` (objetivo: elegir mejor y preparar bien lo que compró)

1. Hero claro: antetítulo, H1 con remate, bajada. Índice de anclas (Datos · Tips · Preparaciones) como fila de enlaces de 44 px; en 360 px se desplaza en horizontal (patrón de la tira de navegación).
2. Datos del café santandereano: 3 cifras con filete (patrón «Cifra»: filete de color + número 800 + línea de contexto + fuente y fecha) y un bloque «Hoy en la tienda» generado desde el CSV. Nota de fuentes al pie (jerarquía de marca).
3. Tips: 3 tarjetas (molienda, agua, conservación), `arenisca-200`/`crema-50`. 360 px apiladas.
4. Preparaciones: 5 tarjetas. Cada una: nombre (H3 Fraunces), 3 datos técnicos en gris (proporción · tiempo · molienda, nivel 1 de etiqueta, sin relleno), lista ordenada de pasos (≤ 6). Sin acordeón (son ≤ 6 pasos): todo visible, una columna en 360 px y grilla de 2 columnas en escritorio; así no hay JS ni estados de foco extra.
5. Cierre: igual al de `/quienes-somos/`.

Estados: no hay vacío ni carga (contenido estático). El bloque «Hoy en la tienda» se oculta si no hay cafés activos. Sin cafés agotados: no se muestra disponibilidad aquí.

### 1.3 Componentes y tokens (reutilizar)

- `src/ui/componentes/layout/secciones-inicio.tsx`: `Titular` (remate en itálica) y el patrón de `Historia` y `ComoPedir`.
- `src/ui/componentes/marca/etiquetas.tsx`: `Antetitulo`, `BarraAcento`.
- `src/ui/componentes/marca/superficies.tsx`: `Textura`, `Hoja`, `Franja`, `Foto`.
- `src/ui/componentes/marca/boton.tsx`: `BotonEnlace` (`primario` para «Ver los cafés»; `enlace` o enlace subrayado para WhatsApp).
- `src/ui/componentes/layout/migas.tsx` si el resto de páginas internas lo usa.
- Tokens de `src/styles/marca.css`: `monte-900`, `pergamino-50`, `menta-50`, `arcilla-50`, `arenisca-200`, `crema-50`, `chicamocha-600` (antetítulos de origen sobre claro), `oro-500` solo sobre oscuro.
- Nuevo (solo presentación, opcional): `TarjetaPreparacion` y `Cifra`. `Cifra` ya está definida en la marca; si no existe como componente, crear uno pequeño. No hace falta nada más.
- Foco, teclado y movimiento: enlaces con el contorno global; ninguna animación nueva (si el `<details>` anima, bajo `prefers-reduced-motion: reduce` no).

### 1.4 Navegación

- Encabezado (`ENLACES` de `encabezado.tsx`): hoy 5 destinos + «Negocios» (detrás de `enlaceNegocios`, no se toca). Añadir «Mundo café» (`/mundo-cafe/`) después de «Historia». «Quiénes somos» no entra al encabezado: con 7 destinos, la barra de escritorio a 768 px se acerca al límite y la tira del celular se hace larga. Opción B: añadir los dos y verificar a 768 px; si no cabe, subir el punto de corte.
- Pie: en la columna «Información legal» o, mejor, una columna/ítem nuevo «La tienda» con «Quiénes somos» y «Mundo café» (el pie ya tiene el patrón `dt`/`dd` de «Negocios»).
- Inicio: en la sección `Historia`, un enlace «Conoce quiénes somos» (`/quienes-somos/`) bajo los párrafos, sin quitar el ancla `#historia` ni el CTA. No se añade bloque nuevo para «Mundo café» en el inicio; opcional: enlace en «Cómo pedir» («¿Cómo prepararlo? Mundo café»).
- Metadatos: `title` sin sufijo (el layout decide si agrega « | De Santander»); `description` ≤ 160 caracteres. Añadir ambas rutas a `sitemap.ts`.

### 1.5 Botón hacia WhatsApp

- CTA principal verde: «Ver los cafés» → `/#catalogo`. El pedido formal sale del carrito con las casillas de términos y datos (LEG-171); un enlace directo a WhatsApp desde estas páginas no es un pedido ni recoge consentimientos.
- Secundario: «Escríbenos por WhatsApp» → `https://wa.me/573001129874?text=<texto codificado>` (el número sale de `whatsapp` en `config.csv`, nunca escrito a mano). Texto prellenado en `quienes-somos`: «Hola, De Santander. Tengo una pregunta sobre la tienda.» En `mundo-cafe`: «Hola, De Santander. Tengo una pregunta sobre cómo preparar mi café.» Sin nombre, sin ciudad, sin datos personales.
- Línea de aclaración bajo el enlace: «Es para preguntas. Para pedir, arma tu pedido en la tienda.»
- Alternativa: dejar solo el enlace sin texto prellenado, igual que el del inicio (`https://wa.me/{whatsapp}`). El texto prellenado es útil para saber de qué página viene la consulta; pero el mensaje sale de `src/domain/pedido/` en el resto del sitio y podría exigir revisión de legal (disparador «mensaje de WhatsApp»). Decisión pendiente.

## 2. Textos completos

### 2.1 `/quienes-somos/`

| Sección | Texto | Pendientes [CONFIRMAR] |
|---|---|---|
| Metadatos, title | Quiénes somos | |
| Metadatos, description | De Santander es una tienda de café de origen santandereano. Conoce nuestra historia, misión, visión y valores. | |
| Hero, antetítulo | Quiénes somos | |
| Hero, H1 | Una tienda con *raíces* en Santander | |
| Hero, bajada | Reunimos cafés de marcas de Santander y te contamos de dónde viene cada uno. Esta es la tienda que está detrás. | |
| Historia, antetítulo / H2 | Nuestra historia / Santander *en cada taza* | |
| Historia, párrafo 1 (variante B, §2) | De Santander es una tienda de café de origen santandereano. Reunimos cafés de marcas de nuestra tierra, cada uno tal como lo empaca su fabricante. | |
| Historia, párrafo 2 (variante B, §2; ciudad desde `config.csv`) | Desde Bucaramanga los enviamos a todo Colombia. En cada café te contamos de dónde viene: la provincia, el municipio, la altitud, la variedad y el proceso. | Regla de la lista: solo los datos que traen todos los cafés activos |
| Historia, párrafo 3 | No cultivamos, tostamos, molemos ni empacamos el café: de eso se encargan las marcas y sus fabricantes. Nosotros lo reunimos, te mostramos su origen y lo enviamos. | Legal: aprobar |
| Historia, párrafo 4 | [CONFIRMAR: cómo y por qué nació la tienda] | [CONFIRMAR: año de fundación, quién la fundó y motivo; solo si el dueño lo aprueba] |
| Historia, foto | Espacio diseñado, sin foto | TODO(dato): foto con autor, lugar y permiso |
| Misión, antetítulo / texto | Misión / Acercar el café de Santander a todo Colombia, mostrando de qué provincia y municipio viene cada uno, para que elijas sabiendo qué vas a encontrar. | [CONFIRMAR: aprobación del dueño] |
| Visión, antetítulo / texto | Visión / Que cualquier persona en Colombia, en su casa o en su negocio, encuentre café santandereano con su origen claro. | [CONFIRMAR: aprobación del dueño; sin plazo ni meta] |
| Valores, antetítulo / H2 | Valores / Lo que nos *guía* | |
| Valor 1 | Origen claro. Cada café dice su provincia y su municipio. Si no tenemos un dato, lo decimos. | [CONFIRMAR: aprobación del dueño] |
| Valor 2 | Honestidad. Contamos solo lo que podemos demostrar. Somos una tienda, no una finca ni un tostadero, y cada bolsa lleva el nombre de quien la hace. | ídem |
| Valor 3 | Cercanía. Te hablamos claro y de tú. Si tienes una duda, escríbenos. | ídem |
| Valor 4 | Orgullo sin folclor. Santander tiene mucho que mostrar y lo mostramos con datos, no con adjetivos. | ídem |
| Valor 5 | Compra sin fricción. Elegir, pedir y recibir debe ser fácil, también desde el celular y con una mano. | ídem |
| ADN, antetítulo / H2 | ADN de marca / Cómo somos *y cómo hablamos* | |
| ADN, introducción | Somos exploradores con raíces: nos mueve conocer las provincias de Santander y contarte de cuál viene cada café. | |
| ADN, rasgos | Claro y concreto: nombramos provincia, municipio, altitud, variedad y proceso. Cercano: te tuteamos; con los negocios hablamos de usted. Didáctico: explicamos sin complicar. Honesto: nada que no podamos demostrar. | |
| ADN, «Lo que hacemos» | Reunimos cafés de marcas de Santander. Mostramos el origen de cada uno. Despachamos desde Bucaramanga a todo Colombia. Cerramos la compra por WhatsApp, con el total y el envío confirmados. | Legal: aprobar |
| ADN, «Lo que no hacemos» | No cultivamos, tostamos, molemos ni empacamos. No publicamos datos que no podamos respaldar. | |
| Cierre, botón principal | Ver los cafés (a `/#catalogo`) | |
| Cierre, enlace secundario | Escríbenos por WhatsApp (texto prellenado: «Hola, De Santander. Tengo una pregunta sobre la tienda.») | Legal: enlace con texto prellenado |
| Cierre, aclaración | Es para preguntas. Para pedir, arma tu pedido en la tienda. | |

### 2.2 `/mundo-cafe/`

| Sección | Texto | Pendientes [CONFIRMAR] |
|---|---|---|
| Metadatos, title | Mundo café: datos, tips y preparaciones | |
| Metadatos, description | Datos del café de Santander, tips de molienda, agua y conservación, y cinco formas de prepararlo: V60, prensa francesa, cafetera de goteo, moka y chorreador. | |
| Hero, antetítulo / H1 | Mundo café / Conoce el café, *prepáralo mejor* | |
| Hero, bajada | Datos de Santander, tips para aprovechar lo que compras y cinco formas de prepararlo en casa. | |
| Índice | Datos · Tips · Preparaciones | |
| Datos, antetítulo / H2 | Datos de Santander / El café santandereano *en cifras* | |
| Cifra 1 | 7 provincias. Santander se organiza en siete provincias: Comunera, García Rovira, Guanentá, Metropolitana, Soto Norte, Vélez y Yariguíes. Fuente: Ordenanza 009 de 2019, Asamblea de Santander. | No afirmar cuántos municipios tiene cada una (asignaciones por indicación del usuario) |
| Cifra 2 | 87 municipios. Cada café de la tienda se ubica en su municipio, con su código DIVIPOLA. Fuente: DANE, DIVIPOLA. | [CONFIRMAR: fecha de consulta de DIVIPOLA] |
| Cifras del café | [CONFIRMAR: hectáreas, familias caficultoras, producción o puesto nacional, con fuente y fecha] | Si no hay fuente, no se muestra |
| Hoy en la tienda (generado de los CSV) | Hoy en la tienda: Café Casa Martínez, Pinchote (Guanentá), 1.615 msnm, Castillo®, proceso lavado. Café Arreboles, Tona (Soto Norte), 1.700 msnm, Castillo®, proceso lavado. | [CONFIRMAR: soporte de altitud y variedad]; legal decide si se nombra Arreboles (sin NSA) |
| Cómo leer una ficha, antetítulo / H3 | Glosario / Cómo leer la ficha de un café | |
| Glosario | Provincia: el grupo de municipios al que pertenece el café; con ella ordenamos la tienda. Municipio: el lugar de Santander de donde viene. Altitud: los metros sobre el nivel del mar (msnm) del origen; es un dato, no promete un sabor. Variedad: la planta de café de la que viene el grano. Proceso: lo que se hace con la cereza para sacar el grano; «lavado» significa que el grano se lava antes de secarse. Tueste: qué tan oscuro está el grano (claro, medio u oscuro); lo define el fabricante. | |
| Nota de fuentes | Fuentes: Ordenanza 009 de 2019 (Asamblea de Santander); DANE, DIVIPOLA y Marco Geoestadístico Nacional 2018; catálogo de la tienda. | |
| Tips, antetítulo / H2 | Tips / Tres cosas que *cambian la taza* | |
| Tip molienda | Molienda. La molienda decide cuánto tarda el agua en pasar: más fina, más contacto; más gruesa, menos. Si la taza sale seca o muy amarga, muele más grueso; si sale aguada, más fino. Si compras grano, muélelo justo antes de prepararlo. Si compras molido, ya viene molido por su fabricante: mira en la bolsa para qué método sirve o escríbenos. | |
| Tip agua | Agua. Usa agua limpia y sin sabor fuerte. Para métodos de filtro, entre ≈ 92 y 96 °C: hierve y espera ≈ 30 segundos. Pesa el café y mide el agua. Como punto de partida, ≈ 1 g de café por cada 16 ml de agua; ajusta a tu gusto. | |
| Tip conservación | Conservación. Guarda el café en su bolsa bien cerrada o en un frasco hermético, lejos de la luz, el calor y la humedad. No lo guardes en la nevera. Compra lo que vayas a consumir en unas semanas. | |
| Preparaciones, antetítulo / H2 | Preparaciones / Cinco formas *de prepararlo* | |
| Preparaciones, nota | Las medidas son un punto de partida. Cambia una sola cosa a la vez y ajusta a tu gusto. | |
| V60 | Datos: ≈ 15 g de café : 240 ml de agua (≈ 1:16) · ≈ 3 min · molienda media-fina. Pasos: 1) Pon el filtro en el cono y enjuágalo con agua caliente; descarta esa agua. 2) Agrega 15 g de café y nivela. 3) Vierte ≈ 40 ml y espera ≈ 30 segundos. 4) Sigue vertiendo en círculos hasta 240 ml, sin tocar el papel. 5) Deja que termine de gotear, cerca de 3 minutos en total. 6) Revuelve la jarra y sirve. Si tardó mucho, muele más grueso; si fue muy rápido, más fino. | |
| Prensa francesa | Datos: 30 g : 500 ml (≈ 1:16,7) · ≈ 5 min · molienda gruesa. Pasos: 1) Calienta la jarra con un poco de agua caliente y desecha. 2) Agrega 30 g de café. 3) Vierte 500 ml de agua caliente y moja todo el café; pon la tapa sin bajar el émbolo. 4) Espera ≈ 4 minutos. 5) Baja el émbolo despacio hasta el fondo. 6) Sirve de una vez para que no siga extrayendo. | |
| Cafetera de goteo (greca eléctrica) | Datos: 30 g : 500 ml (≈ 1:16,7) · ≈ 6 min, según el equipo · molienda media. Pasos: 1) Pon un filtro limpio en la canasta. 2) Agrega 30 g de café. 3) Llena el depósito con 500 ml de agua limpia. 4) Enciende y espera a que termine el ciclo. 5) Retira la jarra pronto: sobre la plancha caliente el café se amarga. 6) Revuelve y sirve. | [CONFIRMAR: nombre que usa el dueño para «greca»] |
| Moka | Datos: ≈ 15 g : ≈ 150 ml (≈ 1:10), en una moka de 3 tazas · ≈ 5 min · molienda media-fina, más gruesa que para espresso. Pasos: 1) Llena la base con agua caliente hasta debajo de la válvula. 2) Llena la canasta con café y nivela sin apretar. 3) Enrosca la parte de arriba con cuidado: la base está caliente. 4) Pon la moka a fuego bajo con la tapa abierta. 5) Cuando empiece a salir café y burbujee, retírala del fuego. 6) Sirve de inmediato. | |
| Chorreador (colador de tela) | Datos: 15 g : 250 ml (≈ 1:16,7) · ≈ 4 min · molienda media. Pasos: 1) Escalda el colador de tela con agua caliente y escúrrelo. 2) Pon 15 g de café. 3) Vierte un poco de agua caliente para humedecer y espera ≈ 30 segundos. 4) Agrega el resto, poco a poco, hasta 250 ml. 5) Cuando termine de gotear, retira el colador. 6) Sirve. Lava el colador solo con agua caliente. | [CONFIRMAR: si el dueño quiere esta quinta preparación] |
| Cierre, H2 | ¿Ya sabes *qué café llevar*? | |
| Cierre, botón principal | Ver los cafés (a `/#catalogo`) | |
| Cierre, enlace secundario | Escríbenos por WhatsApp (texto prellenado: «Hola, De Santander. Tengo una pregunta sobre cómo preparar mi café.») | Legal: enlace con texto prellenado |
| Cierre, aclaración | Es para preguntas. Para pedir, arma tu pedido en la tienda. | |

Reglas aplicadas:

- Historia: párrafos 1 y 2 de la variante B de `microcopy-legal.md` §2, letra por letra («Desde Bucaramanga…» sale de `ciudad_despacho`). Lo demás va como `[CONFIRMAR]`.
- Datos: solo Ordenanza 009 de 2019 (7 provincias), DIVIPOLA/DANE (87 municipios), MGN 2018 del DANE y los CSV. Todo lo demás, `[CONFIRMAR: cifra, fuente y fecha]`.
- Preparaciones: guía general; las medidas son punto de partida y se ajustan al gusto y al equipo (se dice en el texto).

## 3. Decisiones y conflictos

1. El documento de Instagram no se adopta en nada de lo que usa «Café De Santander», emojis, «tostión especializada», «cultivados en Santander» ni «fincas». Solo se toma el tono y las dos audiencias (detalle y negocios; negocios tiene su página).
2. «Greca» en Colombia suele nombrar la cafetera italiana (moka) y, en otras casas, la de goteo eléctrica. El encargo las separa. Se propone: «Cafetera de goteo (greca eléctrica)», «Moka» y, como quinta, «Chorreador». Confirmar el uso con el dueño.
3. Las tres provincias con descripción en `provincias.csv` (Comunera, García Rovira, Guanentá) traen frases históricas y de taza sin fuente («Cuna de la Revolución de los Comuneros de 1781», «cafés suaves…»). No se reutilizan aquí.
4. Tres municipios (Cimitarra, Onzaga, Piedecuesta) se asignaron a una provincia por indicación del usuario y cuatro aparecen en dos provincias en la ordenanza. Por eso la página no afirma cuántos municipios tiene cada provincia, solo el total (87) y las 7 provincias.
5. Misión, visión y valores son declaraciones de la empresa: no hay fuente en el repositorio. Se proponen como borrador `[CONFIRMAR: aprobación del dueño]`.
6. Disparadores legales: historia, rotulado y afirmaciones de origen (altitud, variedad, proceso), y el enlace a WhatsApp. Pasa por `legal-cumplimiento` antes de publicar; es un cambio L por sus textos.
7. Altitud y variedad de cada café vienen del CSV pero PRODUCT.md avisa que los datos del catálogo original no se verificaron uno por uno: `[CONFIRMAR]` el soporte antes de publicar el bloque «Hoy en la tienda». Café Arreboles está activo sin NSA (decisión del dueño); la página no lo oculta, pero legal debe decir si se nombra.
8. Las notas de cata solo se citan tal como están en el CSV (Casa Martínez: caramelo, miel, chocolate; Arreboles: afrutado, chocolate), y se generan del CSV, no se escriben a mano. La propuesta no las usa en los tips.
9. No hay foto con autoría confirmada: el hero va sin foto y la historia deja el espacio de la foto con `TODO(dato)`.
10. Sello SCA: ninguna pantalla lo usa.

## 4. TODO(dato) para `docs/PENDIENTES.md`

- Año de fundación y motivo de la tienda; quién la fundó (si se nombra).
- Misión, visión y valores aprobados por el dueño.
- Foto para «Quiénes somos» con autor, lugar y permiso.
- Cifras del café de Santander (hectáreas, familias, producción, puesto nacional) con fuente y fecha, si el dueño las quiere.
- Soporte de altitud y variedad de cada café activo.
- Uso en Colombia de «greca» y orden de las preparaciones.
- Aprobación de legal para el enlace a WhatsApp con texto prellenado.

## 5. Entrega

- `desarrollador-fullstack`: crear las rutas con `generateStaticParams` no necesario (páginas fijas); metadatos; bloque «Hoy en la tienda» generado desde el catálogo; `wa.me` desde `config.csv`; enlaces de encabezado, pie e inicio; sitemap; pruebas de que ninguna ruta usa «Café de Santander» ni términos vetados.
- `qa-pruebas`: contraste con axe en tema claro y oscuro, 360 px sin desborde horizontal, foco visible en el índice de anclas y en los `<details>`, `prefers-reduced-motion`, que el enlace de WhatsApp use el número de `config.csv`, y que el texto de historia coincida con la variante B de microcopy §2.
- `legal-cumplimiento`: dictamen de todos los textos y del enlace de WhatsApp.
