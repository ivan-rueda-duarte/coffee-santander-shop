> BORRADOR — Pendiente de revisión y aprobación por el abogado responsable. Versión 0.3 — 2026-11-30 (adenda §10: PUM en el encabezado de grupo del catálogo y en el selector del carrito, LEG-202 y LEG-203; §7: decisiones del dueño P40 = a, P41 = b y encabezados sin precio).

# Revisión LEG-192 a LEG-201: presentación de 2,5 kg de Café Casa Martínez

**Pedido.** El dueño pidió el 2026-11-30 agregar a Café Casa Martínez (`data/catalogo.csv`, `nsa` = NSA-003219-2017, `marca`, `fabricante` y `titular_nsa` vacíos) una presentación de 2500 g a $210.000 (IVA del 5 % incluido, según `config.csv`). Hoy vende 250 g a $30.000 y 500 g a $47.000. La presentación se mostraría en la ficha, el carrito, el resumen, el mensaje de WhatsApp y el JSON-LD. Peso para el envío: 2500 g + 80 g de empaque. Una bolsa (2.580 g) paga el escalón de 5 kg. Dos bolsas (5.080 g) quedan justo en el límite de ese escalón. Tres bolsas (7.580 g) son «por cotizar».

**Fuentes (solo lectura).** `data/catalogo.csv`, `data/tarifas_envio.csv`; `src/app/envios/page.tsx` (líneas 66 y 145), `src/app/cafes/[slug]/page.tsx` (JSON-LD), `src/ui/componentes/ficha/bloque-compra.tsx`, `src/ui/componentes/catalogo/tarjeta-cafe.tsx`, `src/ui/componentes/layout/secciones-inicio.tsx` (línea 77), `src/domain/pedido/mensaje-whatsapp.ts` (línea 53), `src/domain/catalogo/tipos.ts` (`TAMANOS_GRAMOS = [250, 500, 1000]`); `docs/legal/*.md`; `docs/PENDIENTES.md`. El paquete del abogado (`paquete-abogado/*.docx`) no se pudo leer como texto en esta revisión (ver LEG-199).

**Normas consultadas en esta revisión (fuente y estado):**
- Res. 5109 de 2005 (MinProtección), art. 5, nums. 5.3.1, 5.3.2 b), 5.4.1 y 5.8: texto del normograma del INVIMA. No hay nota de modificación en esos numerales; solo el art. 4 fue modificado por la Res. 557 de 2022.
- Res. 2674 de 2013, art. 37 (modificado por el art. 1 de la Res. 3168 de 2015) y art. 41: texto del normograma del INVIMA. La NSA tiene vigencia de diez años. Los cambios de «presentaciones comerciales y marcas» siguen el trámite automático con revisión posterior. `VERIFICAR` el texto literal del parágrafo del art. 37 y el procedimiento del INVIMA para reportar la presentación.
- Circular Única de la SIC, Título VI, caps. 1, 2 y 4, según la Res. SIC 32209 de 2020 (reglamento técnico de etiquetado y control metrológico de preempacados): PDF de la sede electrónica de la SIC. Se consultaron los nums. 2.4.1.3, 2.4.1.4 b) y 2.5.1. El Anexo 1 («Unidades de medición y símbolos») no se pudo leer. `VERIFICAR` también si hay prórrogas o cambios de 2026 a la Res. 32209.
- Decreto 1074 de 2015, arts. 2.2.1.7.15.1 y 2.2.1.7.15.3: se citan según los considerandos de la Res. 32209 de 2020. `VERIFICAR` en SUIN-Juriscol.
- Circular Única de la SIC, Título II, num. 2.3.3 (Precio por Unidad de Medida, PUM), según la Circular Externa 011 de 2020 (D. O. 51.536, rige desde el 22 de junio de 2021). Se leyó en un normograma de una entidad pública, no en la sede de la SIC. `VERIFICAR` que sea el texto vigente.
- Ley 1480 de 2011, arts. 23, 24 (num. 1.2) y 26: citados como en revisiones anteriores y según la Circular 011 de 2020. Las sedes de la Secretaría del Senado y de SUIN no respondieron. `VERIFICAR`.

## 1. Contenido neto: cómo se expresa (pregunta 1)

**Lo que exige la norma.**
- El contenido neto de un alimento sólido se declara **en peso** y **en unidades del Sistema Internacional** (Res. 5109 de 2005, nums. 5.3.1 y 5.3.2 b). En la terminología metrológica, «peso» significa **masa**: Circular Única, Título VI, num. 2.4.1.4 b).
- La cantidad nominal se expresa en unidades SI, sus múltiplos y submúltiplos, de forma «clara, precisa, indeleble y visible» (Título VI, nums. 2.1 y 2.4.1.3 a; Decreto 1074 de 2015, art. 2.2.1.7.15.3).
- Están prohibidas las declaraciones ambiguas y expresiones como «peso aproximado» (Título VI, num. 2.5.1; Decreto 1074, art. 2.2.1.7.15.1).
- La obligación del rótulo es del fabricante o envasador y de quien pone la marca. **La tienda no rotula**, pero lo que publica en la ficha no puede contradecir el rótulo ni ser ambiguo (Ley 1480, arts. 23 y 24).

**Lo que se recomienda (regla de legal para todo el sitio).** Diseño la aplica tal cual. Si su propuesta difiere, gana esta regla en lo que toca a la cifra y la unidad. La forma visual es de diseño.

| # | Regla |
|---|---|
| R1 | La cifra es la **cantidad nominal declarada en la bolsa**. Sin el rótulo de la bolsa de 2,5 kg (TODO(dato) D-31) no se publica esa presentación. |
| R2 | Solo los símbolos SI `g` y `kg`: en minúscula, sin punto, sin plural («2,5 kg», nunca «2,5 Kg», «2,5 kgs.» ni «2,5 kilos»). Entre la cifra y el símbolo va un espacio no separable (U+00A0). |
| R3 | Por debajo de 1000 g, en gramos: `250 g`, `500 g`. Desde 1000 g, en kilogramos, con **coma decimal** y sin ceros sobrantes: `1 kg`, `2,5 kg`. Es una sola forma en todo el sitio. |
| R4 | **Nunca punto en una cantidad:** `2.500 g` queda prohibido. La regla de marca «miles con punto» vale para los pesos colombianos ($210.000), no para magnitudes. En el SI el punto y la coma son signos decimales, así que «2.500 g» puede leerse «dos coma cinco gramos» (num. 2.5.1, declaración ambigua). `2500 g` es SI válido, pero no se usa en la interfaz para cumplir R3. |
| R5 | La misma forma en la píldora de tamaño de la ficha, «Tamaños» de la tarjeta, carrito y «Tu pedido», resumen, mensaje de WhatsApp, avisos («… ya no se vende en 2,5 kg»), `aria-label`, anuncios para lectores de pantalla, «Cómo pedir» y el `name` de la `Offer` del JSON-LD. |
| R6 | Nunca `≈`, «aprox.» ni «aproximadamente» junto a un contenido neto (Título VI, num. 2.5.1). El `≈` de la marca es para cifras de contexto, no para el producto. |
| R7 | El rótulo del selector sigue siendo «Tamaño». Si diseño agrega una fila de datos, se rotula `Contenido neto: 2,5 kg`, nunca «Peso: 2,5 kg aprox.». |

Fórmula para el desarrollador: `g < 1000 → "{g} g"`; `g ≥ 1000 → "{g/1000 con coma decimal, sin ceros finales} kg"`. Ejemplos: 250 → `250 g`; 1000 → `1 kg`; 2500 → `2,5 kg`.

## 2. Notificación sanitaria NSA-003219-2017 y la bolsa de 2,5 kg (pregunta 2)

**Lo que exige la norma.**
- Todo alimento que se expende al consumidor necesita registro, permiso o notificación sanitaria según su riesgo (Res. 2674 de 2013, art. 37, mod. Res. 3168 de 2015).
- El rótulo lleva el número (Res. 5109 de 2005, num. 5.8).
- La NSA dura diez años y se renueva pidiéndolo antes del vencimiento (art. 41).
- Los cambios de **presentaciones comerciales** y marcas se tramitan ante el INVIMA por el procedimiento automático con revisión posterior (art. 37, mod. Res. 3168 de 2015; `VERIFICAR` el texto literal y el trámite vigente del INVIMA). Lo hace **el titular** de la NSA, no la tienda.

**Lo que no consta.** En el repositorio no hay titular, fabricante, presentaciones amparadas ni fecha de vencimiento de la NSA-003219-2017 (D-11; LEG-059). Legal **no puede afirmar** que la NSA cubra la bolsa de 2,5 kg. Tampoco sabe si esa bolsa existe en grano y en molido ni qué dice su rótulo.

**Qué debe verificar el dueño antes de publicar (D-30 a D-32):**
1. **La bolsa física.** Que exista una bolsa de 2,5 kg de esta marca. Debe guardar foto del frente y del reverso, con fecha, que muestre:
   - marca;
   - «FABRICADO POR» o «ENVASADO POR» con razón social y dirección;
   - contenido neto tal como está impreso;
   - número de NSA impreso;
   - si es grano, molido o ambos;
   - cualquier leyenda del tipo «uso institucional», «exclusivo para la industria gastronómica» o «no apto para la venta al detal».
2. **La consulta pública del INVIMA** (consulta de registros sanitarios) del número NSA-003219-2017. Guardar captura con fecha de:
   - estado (vigente);
   - fecha de vencimiento: si se expidió en 2017, vence en 2027 y la renovación debe pedirse antes;
   - titular y fabricante;
   - presentaciones comerciales y marcas que ampara: ¿figura una de 2,5 kg o 2500 g?
3. **Si la presentación no figura:** pedir al titular, por escrito, que confirme que la reportó al INVIMA (con radicado y fecha) o que la reportará. Mientras tanto, **no publicar la presentación**.
4. **Si el rótulo dice «uso institucional» o «exclusivo para industria o gastronomía»:** ese producto está pensado para un canal que el art. 37 trata distinto (alimentos de uso exclusivo de la industria y el sector gastronómico). No se vende al consumidor final en la tienda sin concepto de un asesor sanitario. `VERIFICAR` con asesor sanitario.

## 3. Precio por unidad de medida (pregunta 3)

**Lo que exige la norma.** La SIC desarrolla el art. 26 de la Ley 1480 en el num. 2.3.3 del Título II de la Circular Única (Circular Externa 011 de 2020):
- **Ámbito.** Aplica a productores, proveedores, expendedores y comercializadores de productos preempacados en todo el país, incluidas las **ventas a distancia**, que el num. 2.3.3.2 define como las realizadas «sin que el consumidor tenga contacto directo con el producto», por ejemplo por comercio electrónico. Solo exceptúa los empaques de 50 g o menos y otras categorías ajenas al café.
- **Cómo se escribe.** Se usa la misma unidad SI para todos los productos de la misma categoría (2.3.3.3 b). Va **contiguo** al precio total, con caracteres de al menos el 50 % de la altura de los del precio (2.3.3.3 d), en números arábigos, «con dos cifras decimales truncadas», con el signo $ y precedido de la unidad. Ejemplo de la norma: «Gramo a $4,25» (2.3.3.3 h).

**Conclusión.** El PUM **es obligatorio para todas las presentaciones de todos los cafés**, no solo para la de 2,5 kg. Hoy no se muestra en ninguna. Es un incumplimiento **anterior** a este cambio (LEG-194). Con la bolsa grande se vuelve más visible, porque el cliente compara $120,00 frente a $84,00 por gramo.

**Regla para el sitio:**
- Unidad única para todo el café: **gramo**. Texto: `Gramo a ${valor}`.
- Valor = precio de la bolsa ÷ gramos, **truncado** (no redondeado) a dos decimales, con coma decimal y punto de miles si llegara a 1.000. Se calcula en enteros: `floor(precio_cop × 100 / gramos)` centavos, para evitar errores de coma flotante.
- Valores con los precios actuales del CSV:

| Café | Tamaño | Precio | PUM |
|---|---|---|---|
| Café Casa Martínez | 250 g | $30.000 | `Gramo a $120,00` |
| Café Casa Martínez | 500 g | $47.000 | `Gramo a $94,00` |
| Café Casa Martínez | 2,5 kg | $210.000 | `Gramo a $84,00` |
| Café Arreboles | 250 g | $23.000 | `Gramo a $92,00` |
| Café Arreboles | 500 g | $40.000 | `Gramo a $80,00` |

**Dónde va (lo exige la norma):** junto a cada precio de una presentación que se ofrece:
- en la ficha, dentro o justo debajo de cada píldora de «Tamaño» que muestra precio, incluidas las agotadas que conservan el precio (LEG-184);
- en la tarjeta del catálogo, junto a «desde {$}»: el PUM de **esa misma** presentación.

En ambos casos, con letra de al menos la mitad de la altura del precio.

**Dónde no hace falta (se recomienda no ponerlo):** el total que cambia con la cantidad en la ficha, el carrito, el resumen y el mensaje de WhatsApp. Ahí el precio ya se eligió y el PUM no ayuda a comparar. El mensaje tiene límite de caracteres.

**Prohibido junto al PUM:** «ahorra», «precio mayorista», «más barato» o porcentajes de ahorro, salvo cálculo exacto y verificable (Ley 1480, arts. 29 y 30). El PUM solo informa.

## 4. Textos legales y páginas que dejan de ser ciertos (pregunta 4)

- **D1 a D4** (`terminos-y-condiciones.md`, `politica-tratamiento-datos.md`, `envios-devoluciones-retracto.md`, `informacion-vendedor.md`) **no enumeran tamaños**. D1 §3 dice «en las presentaciones que ves en cada ficha». D2 §2 dice que el carrito guarda «tamaños». D3 habla de peso y escalones en general. **No cambian.**
- **D3, numeral 13 (envío gratis en comunas):** sigue siendo cierto, pero ahora pesa mucho más. Ver LEG-198.
- **`/envios/`, línea 66** (bloque generado por el código, no texto de D3): «Una bolsa suelta, dos de 250 g o dos de 500 g pagan el escalón de 1 kg» deja de ser cierto. Una bolsa de 2,5 kg paga el de 5 kg (LEG-196).
- **`/envios/`, línea 145** («pedido mínimo sugerido»): «una bolsa suelta paga el envío del escalón de 1 kg» deja de ser cierto (LEG-197).
- **«Cómo pedir», paso 1** (`secciones-inicio.tsx`, línea 77): con la lista de tamaños generada diría «Cada café viene en bolsa de 250 g, 500 g o 2500 g». Es falso para Café Arreboles y viola R3 y R4 (LEG-199).
- **`microcopy-legal.md`:** §5.5 tiene `{250 | 500} g` y §2 «Cómo pedir» paso 1. Se corrigen en la v1.13 (nueva §10).

## 5. Hallazgos

| # | Severidad | Ubicación | Texto o práctica | Riesgo y norma | Corrección propuesta |
|---|---|---|---|---|---|
| LEG-192 | **Bloqueante** (para publicar la presentación de 2,5 kg) | `data/catalogo.csv`, Café Casa Martínez | Se agregaría la presentación de 2500 g con `nsa` = NSA-003219-2017 sin titular ni fabricante, y sin constancia de que la NSA ampare esa presentación ni de cómo es el rótulo de la bolsa. | Ofrecer una presentación que podría no estar amparada por la notificación ni rotulada como se publica (Res. 2674 de 2013, arts. 37 y 41; Res. 5109 de 2005, nums. 5.3, 5.4.1 y 5.8; Ley 1480, arts. 23 y 24). | No publicar la presentación hasta cerrar D-31 (rótulo) y D-32 (consulta del INVIMA). Si la presentación no figura, se necesita el reporte del titular. Si el dueño publica sin ellos, es una nueva aceptación de riesgo (P41) que debe constar por escrito, como la de Café Arreboles. |
| LEG-193 | Alta | Modelo de datos: `moliendas` por café, no por presentación | La ficha deja elegir «Molido» con cualquier tamaño. Si la bolsa de 2,5 kg solo existe en grano (o solo en molido), el sitio ofrecería un producto que no existe. | Información no veraz y oferta que no se puede cumplir (Ley 1480, arts. 23 y 30). | Con D-30: si la bolsa de 2,5 kg existe en las dos presentaciones, no hay cambio. Si existe en una sola, el sitio debe impedir la combinación inexistente: presentaciones por tamaño en el CSV, o tamaño deshabilitado con esa presentación y la ayuda `En 2,5 kg solo viene en {grano entero | molido}.` Sin una de esas dos soluciones, no se publica. |
| LEG-194 | Alta (anterior al cambio; afecta a todas las presentaciones) | Ficha (píldoras de «Tamaño»), tarjeta del catálogo («desde $») | Ningún precio muestra el precio por unidad de medida. | Circular Única SIC, Título II, num. 2.3.3 (CE 011 de 2020), que aplica a ventas a distancia; Ley 1480, art. 26. | `Gramo a ${valor}` contiguo a cada precio de presentación, truncado a dos decimales y con letra de al menos el 50 % de la altura del precio (§3 de esta revisión; microcopy v1.13 §10.2). |
| LEG-195 | Media | `${p.gramos} g` en ficha, tarjeta, carrito, mensaje, avisos, `aria-label` y JSON-LD | Con 2500 saldría `2500 g`. El diseñador propone un formato en paralelo; si se aplicara la regla de marca «miles con punto», saldría `2.500 g`. | `2.500 g` es una declaración ambigua de cantidad (Circular Única, Título VI, nums. 2.4.1.3 y 2.5.1; Res. 5109, num. 5.3.1). Varias formas en el sitio no cumplen la exigencia de información clara (Ley 1480, art. 23). | Un solo formateador con R1 a R7: `250 g`, `500 g`, `1 kg`, `2,5 kg`. Nunca `2.500 g`. |
| LEG-196 | Media | `src/app/envios/page.tsx:66` | `Una bolsa suelta, dos de 250 g o dos de 500 g pagan el escalón de 1 kg.` | Con 2,5 kg, «una bolsa suelta» paga el escalón de 5 kg: información inexacta sobre el costo del envío (Ley 1480, arts. 23 y 50). | Texto exacto en §6, T1. |
| LEG-197 | Baja | `src/app/envios/page.tsx:145` (`pedido-minimo`; LEG-164, decide el dueño si se conserva) | `… una bolsa suelta paga el envío del escalón de 1 kg.` | Ídem. | Texto exacto en §6, T2, o retirar el párrafo (LEG-164). |
| LEG-198 | Alta (decisión del dueño) | D3 numeral 13; `comunas_envio_gratis.csv`; tope de 20 bolsas por café y presentación | Envío gratis «con cualquier peso» y plazo máximo de 1 día hábil en siete comunas. Con 2,5 kg, una sola línea puede llegar a 50 kg (20 bolsas). | La promoción publicada obliga en sus términos (Ley 1480, arts. 29, 30 y 33). El plazo máximo publicado obliga (D3 §6 y num. 13; art. 50 lit. h, `VERIFICAR`). D-19 no confirmó que el mensajero o DiDi cumplan 1 día hábil con más de 5 kg. | Decisión P40, en §7. Sin cambio, el sitio cumple los documentos, pero el dueño asume el envío de pedidos grandes sin costo y en 1 día hábil. |
| LEG-199 | Baja | `secciones-inicio.tsx:77` («Cómo pedir», paso 1); `microcopy-legal.md` §2 y §5.5 | `Cada café viene en bolsa de 250 g, 500 g o 2500 g…` (generado). La plantilla dice `{250 \| 500} g`. | Falso para Café Arreboles, que no tiene 2,5 kg (Ley 1480, art. 23). Viola R3 y R4. | Texto exacto en §6, T3. Microcopy v1.13 §10.3 corrige la plantilla. `VERIFICAR`: si el paso 1 está en D5 §6.1 del paquete (el `.docx` no se pudo leer), el ajuste se informa al abogado. |
| LEG-200 | Informativa | JSON-LD de `/cafes/<slug>/` | `offers[].name` = `2500 g`. | Ninguna norma exige un formato en metadatos, pero deben coincidir con la ficha (Ley 1480, art. 23). | `name` con el formateador (`2,5 kg`). Sin `aggregateRating`, sin «oferta» ni `priceValidUntil` inventados. Se permite, sin exigirlo, `"weight": {"@type": "QuantitativeValue", "value": 2500, "unitCode": "GRM"}`. |
| LEG-201 | Informativa | Validación del abogado | — | — | Ver §8. |

## 6. Textos exactos

| # | Dónde | Texto |
|---|---|---|
| T1 | `/envios/`, párrafo del bloque de tarifas (reemplaza la línea 66) | `El peso incluye las bolsas más {EMPAQUE_G} g de empaque, y el escalón también lo cuenta: hasta 1 kg de café paga el escalón de 1 kg, hasta 2 kg el de 2 kg y hasta 5 kg el de 5 kg. Por ejemplo, una o dos bolsas de 250 g o de 500 g pagan el escalón de 1 kg; una o dos bolsas de 2,5 kg pagan el de 5 kg, y con tres bolsas de 2,5 kg el pedido pasa de 5 kg y el envío se cotiza.` Con la promoción de envío gratis vigente se agrega al final: ` Salvo en las siete comunas de Bucaramanga con envío gratis.` La frase «una o dos bolsas de 2,5 kg…» va **solo mientras algún café activo tenga esa presentación**; si no, la oración termina en `… pagan el escalón de 1 kg.` |
| T2 | `/envios/`, `pedido-minimo` (reemplaza la línea 145, si el dueño lo conserva) | `Sugerimos pedir al menos 2 bolsas de 250 g o 1 de 500 g: una sola bolsa de 250 g paga el mismo escalón de envío que 1 kg de café. Es solo una recomendación; puedes pedir lo que quieras.` |
| T3 | «Cómo pedir», paso 1 (`secciones-inicio.tsx`) | `Los cafés vienen en bolsas de {tamaños}, en grano o molido, según el café y tal como los empaca su fabricante. Los tamaños, la presentación y el precio de cada café están en su tarjeta y en su ficha.` `{tamaños}` = tamaños de los cafés activos, de menor a mayor, con el formateador de R3, unidos con comas y «o» antes del último. Hoy: `250 g, 500 g o 2,5 kg`. |
| T4 | Ficha y tarjeta, junto a cada precio de presentación | `Gramo a ${valor}` (§3) |
| T5 | Ficha, ayuda si una presentación no existe en un tamaño (LEG-193) | `En {tamaño} solo viene en {grano entero \| molido}.` |
| T6 | Mensaje de WhatsApp, línea de producto | `• {Café} ({provincia}) — {Grano entero \| Molido} — {tamaño} × {cantidad} = {$ valor}`, con `{tamaño}` según R3 (p. ej. `— Grano entero — 2,5 kg × 1 = $210.000`). Mismo orden y separadores que el mensaje actual; solo cambia la cantidad. |

## 7. Decisiones que requiere el cliente

- **P40 (LEG-198): envío gratis en comunas con bolsas de 2,5 kg.**
  - (a) Se mantiene «con cualquier peso». No cambian los documentos. El dueño asume el costo y el plazo de 1 día hábil para pedidos de hasta 50 kg por línea. Requiere confirmar D-19 con el mensajero o DiDi.
  - (b) Se fija un tope de peso para el envío gratis (por ejemplo, 5 kg). Requiere una versión nueva de D1 y D3 (numeral 13 y salvedades), microcopy §8, código y `config.csv`, **con validación del abogado** y publicación el mismo día. Los pedidos ya enviados con «envío gratis» se respetan.
  - (c) Se limita a 2 bolsas la cantidad máxima de la presentación de 2,5 kg en el carrito. Los documentos no fijan el tope de 20 bolsas, así que no cambian. Los pedidos mayores se coordinan por WhatsApp, como dice `PRODUCT.md`. Mitiga el riesgo sin versión nueva.
  - Recomendación de legal: (c) si la capacidad del mensajero es la duda; (b) si el costo es la duda.
- **P41 (LEG-192): ¿se publica la presentación antes de cerrar D-31 y D-32?**
  - (a) No; se publica cuando consten el rótulo y la consulta del INVIMA. Es lo que recomienda legal.
  - (b) Sí, con aceptación escrita del riesgo, como en Café Arreboles. El lanzamiento de esa presentación queda **No conforme**.

**Decisiones del dueño (2026-11-30), mensaje textual:** «1. aceptado el riesgo / 2. no hay tope de peso / 3. quitalos, no hables de precio en las provincias / 4. subelo a una rama y luego a main»
- **P41 = (b).** El dueño acepta por escrito el riesgo de publicar la bolsa de 2,5 kg de Café Casa Martínez ($210.000) sin el rótulo (D-31) ni la consulta del INVIMA (D-32), contra la recomendación de legal. LEG-192 sigue **abierto como Bloqueante con riesgo aceptado** (igual que Café Arreboles, LEG-024/066/089/146); D-31 y D-32 siguen abiertos. El lanzamiento de esa presentación queda No conforme.
- **P40 = (a).** Envío gratis en las siete comunas sin tope de peso: no cambian los documentos ni el código. El dueño asume el costo y el plazo máximo de 1 día hábil con pedidos grandes; sigue pendiente confirmar D-19 con el mensajero o DiDi para más de 5 kg.
- **Encabezados de provincia:** se retira «· desde $X» (opción b del §10, conforme). En las provincias no se muestra ningún precio; el precio y el PUM quedan en cada tarjeta y en la ficha.

## 8. ¿Validación del abogado? (pregunta 5)

**No es necesaria para agregar la presentación**, si el dueño elige P40 (a) o (c). D1 a D4 no cambian ni enumeran tamaños. T1, T2 y T6 son textos de interfaz que corrigen datos. T4 (PUM) es una exigencia de la SIC sin contenido contractual. **Se le informa antes de publicar** (recomendado, no bloquea), en especial:
1. que el PUM se agrega a todo el catálogo;
2. el ajuste del paso 1 de «Cómo pedir», si ese texto viene de D5 §6.1 (`VERIFICAR`).

**Sí es necesaria** si el dueño elige P40 (b), porque cambia D1 y D3. El concepto sobre la NSA y una eventual leyenda de «uso institucional» no es del abogado de consumo: es de un asesor sanitario.

## 9. Dictamen

**No conforme** para publicar la presentación de 2,5 kg mientras sigan abiertos LEG-192 (Bloqueante: rótulo y alcance de la NSA) y LEG-193 (presentación inexistente, si aplica). Con D-30 a D-32 cerrados y LEG-193 a LEG-199 implementados: **Conforme con observaciones**, en espera de P40. LEG-194 (PUM) es Alta e independiente de este cambio: el sitio actual ya lo incumple. Siguen abiertos, sin relación con este cambio, Café Arreboles sin NSA (LEG-024/066/089/146, riesgo aceptado por el dueño) y D-11 (marca, fabricante y titular de Casa Martínez).

## Entrega para desarrollador-fullstack

1. **No agregar la presentación al CSV** hasta que el dueño cierre D-30 a D-32 o decida P41 (b) por escrito.
2. **Formateador único de contenido neto** en `src/domain/` (p. ej. `formatearContenido(gramos)`), con R2 y R3: `250 g`, `500 g`, `1 kg`, `2,5 kg`, con espacio no separable. Reemplaza todos los `${…gramos} g` visibles o leídos por lectores de pantalla:
   - `bloque-compra.tsx`, líneas 87, 114 y 121;
   - `tarjeta-cafe.tsx`, línea 21;
   - `linea-pedido.tsx`, líneas 39, 57, 76 y 110;
   - `carrito-provider.tsx`, líneas 118 y 163;
   - `flujo.ts`, línea 54;
   - `mensaje-whatsapp.ts`, línea 53 (T6);
   - `preparar-pedido.ts`, líneas 59 y 60;
   - `cafes/[slug]/page.tsx`, línea 57 (JSON-LD).

   La clave interna (`gramos`, `precio_2500g`, clave del carrito) no cambia. Nunca `toLocaleString` sobre los gramos (daría `2.500`).
3. **Tamaño 2500 en el modelo:** `TAMANOS_GRAMOS` y la columna `precio_2500g` de `catalogo.csv` (validación de `npm run datos`). Columnas o reglas de presentación por tamaño si D-30 lo exige (LEG-193, T5).
4. **PUM (LEG-194), en todos los cafés:** `Gramo a ${valor}` contiguo a cada precio de presentación en la ficha (píldoras, también las agotadas con precio) y en la tarjeta (de la presentación de «desde»). Cálculo entero truncado: `Math.floor(precioCop * 100 / gramos)` centavos, con coma decimal y dos decimales. Letra de al menos el 50 % de la altura del precio. Ni en el carrito, ni en el resumen, ni en el mensaje.
5. **`/envios/`:** línea 66 → T1 (frase de 2,5 kg condicionada a que exista la presentación; salvedad del envío gratis solo con la promoción vigente); línea 145 → T2 (si el dueño conserva el párrafo).
6. **«Cómo pedir», paso 1** → T3, con la lista del formateador.
7. Si P40 = (c): tope de 2 bolsas para la presentación de 2,5 kg (configurable). El aviso al llegar al tope ya existe; legal no exige texto nuevo.

## Para disenador-marca

- La cifra y la unidad siguen R1 a R7 (`2,5 kg`, nunca `2.500 g` ni `2500 g` en la interfaz). La forma visual es de diseño.
- El PUM va **contiguo** al precio de cada píldora y de la tarjeta, con letra de al menos el 50 % de la altura del precio y contraste de al menos 4,5:1. Es dato técnico de nivel 1 (gris, sin relleno). No es una pastilla de oferta: nunca en oro ni en grana, sin «ahorra».
- Si se agrega la fila `Contenido neto`, va en los datos técnicos.

## Puntos para que QA verifique

- Ningún texto, `aria-label`, mensaje de WhatsApp ni JSON-LD contiene `2.500 g` ni `2500 g`. Todos dicen `2,5 kg`. `250 g` y `500 g` no cambian.
- Cada píldora de tamaño con precio y cada «desde» de tarjeta muestran `Gramo a $…` con dos decimales truncados: Casa Martínez $120,00, $94,00 y $84,00; Arreboles $92,00 y $80,00. Letra de al menos el 50 % de la altura del precio.
- Con una bolsa de 2,5 kg a zona 1 Bucaramanga, el envío es el escalón de 5 kg ($15.400). Con dos, también. Con tres, «por cotizar» (y $0 en una comuna de la lista con la promoción vigente).
- `/envios/` muestra T1 (y T2 si se conserva). «Cómo pedir» muestra T3 con `250 g, 500 g o 2,5 kg`.
- Si la bolsa de 2,5 kg solo existe en una presentación, la ficha no permite agregar la otra (T5).
- El mensaje de WhatsApp con 2,5 kg cumple T6 y el límite de 2.000 caracteres.

## Normas marcadas VERIFICAR

- Res. 2674 de 2013, art. 37 (texto literal tras la Res. 3168 de 2015) y procedimiento del INVIMA para reportar presentaciones comerciales.
- Circular Única de la SIC, Título VI, Anexo 1 (no leído) y vigencia o prórrogas de la Res. 32209 de 2020 en 2026.
- Decreto 1074 de 2015, arts. 2.2.1.7.15.1 y 2.2.1.7.15.3 (citados según la Res. 32209).
- Circular Única, Título II, num. 2.3.3, en su texto vigente en la sede de la SIC.
- Ley 1480 de 2011, arts. 23, 24, 26, 29, 30, 33 y 50 lit. h (sedes oficiales sin respuesta en esta revisión).
- Si el paso 1 de «Cómo pedir» es texto de D5 §6.1.

## 10. Adenda v0.2 (2026-11-30): ¿dónde más va el PUM?

**Contexto.** El dueño decidió implementar ya el PUM (LEG-194) en la ficha y la tarjeta. Diseño (`docs/diseno/2026-11-30-precio-por-gramo.md` §4) pregunta por dos lugares que el §3 no nombra. Las normas son las mismas del §3 (Circular Única SIC, Título II, num. 2.3.3, `VERIFICAR` texto vigente; Ley 1480, art. 26, `VERIFICAR`). No se consultaron fuentes nuevas.

### 10.1 Encabezado de grupo por provincia: «N cafés · desde $X» (`explorador.tsx:159`)

**Dictamen: no lleva PUM.** Se conserva sin cambios de texto.

Razones:
1. **No es el precio de un producto identificado.** El num. 2.3.3 pide el PUM junto al precio de venta de un producto preempacado concreto, para comparar productos. «desde $X» resume el precio mínimo de varios cafés distintos. No dice qué café ni qué tamaño. Un «Gramo a $…» ahí no permite comparar nada.
2. **Un PUM ahí podría inducir a error.** El precio más bajo del grupo no es el PUM más bajo del grupo. Ejemplo: en Casa Martínez la bolsa de 250 g ($30.000) es la más barata, pero su PUM ($120,00) es el más alto; el de 2,5 kg es $84,00. Poner «Gramo a $120,00» bajo «desde $30.000» sugiere un precio por gramo que no es el mínimo ni el de ningún producto que el encabezado nombre (Ley 1480, arts. 23 y 29, `VERIFICAR`).
3. **El PUM está a un paso.** Cada tarjeta del grupo, justo debajo, muestra su precio con su PUM (LEG-194).

**Condiciones (lo que sí exige la norma de información veraz, Ley 1480, art. 23):**
- El «desde $X» del encabezado debe ser igual al menor «desde» de las tarjetas que se ven en ese grupo, con los mismos filtros y la misma regla (`precioDesde`). Hoy lo es, porque usa la misma función sobre los mismos cafés.
- Si ningún café del grupo tiene precio, el encabezado no debe mostrar «desde». Hoy `Math.min` devolvería `Infinity` y `formatearCOP(Infinity)` saldría en pantalla. El desarrollador debe comprobarlo. En ese caso se muestra solo `{N cafés}`.

**Alternativa del dueño (no la exige la norma):** quitar «· desde $X» del encabezado. También es conforme.

### 10.2 Selector de tamaño del carrito: «250 g · $30.000» (`linea-pedido.tsx:58`) y «$X c/u» (línea 33)

**Dictamen: quedan sin PUM.** Se confirma el §3 («Dónde no hace falta»).

Razones:
1. El carrito no es el lugar donde se exhibe la oferta. Es un control para editar una línea que el cliente ya eligió en la ficha o en la tarjeta, donde vio el precio con su PUM.
2. El pedido no se forma en el carrito. Se forma en el chat, cuando el cliente acepta el total (D1). Antes de eso, el cliente ya recibió el PUM con la oferta.
3. Dentro de un `<option>` no se puede dar al PUM una jerarquía visual menor. Agregarlo alarga cada opción en el cajón de 360 px.

**Nota de riesgo (bajo).** Una lectura estricta del num. 2.3.3 podría decir que todo precio de una presentación mostrado al consumidor lleva PUM. Si el abogado prefiere esa lectura, el texto exacto de cada opción sería `250 g · $30.000 · Gramo a $120,00`, con el mismo cálculo del §3 y en la misma letra que el resto de la opción. El «$X c/u» de la línea 33 tampoco lo llevaría con esa lectura, porque acompaña una línea ya elegida y no una oferta. Se informa al abogado junto con el punto 1 del §8. No bloquea.

### 10.3 Hallazgos de la adenda

| # | Severidad | Ubicación | Texto o práctica | Riesgo y norma | Corrección propuesta |
|---|---|---|---|---|---|
| LEG-202 | Informativa (Baja si aparece `Infinity`) | `src/ui/componentes/catalogo/explorador.tsx:159` | `{N cafés} · desde {$X}` sin PUM | Sin PUM: conforme (§10.1). Si ningún café tiene precio, podría mostrar `$∞` o similar: información no veraz o confusa (Ley 1480, art. 23). | Sin PUM. Omitir «· desde …» si el mínimo no es un número finito. |
| LEG-203 | Informativa | `src/ui/componentes/carrito/linea-pedido.tsx:33 y 58` | `250 g · $30.000` y `$X c/u` sin PUM | Conforme (§10.2). Hay una lectura estricta posible del num. 2.3.3, de riesgo bajo, que se informa al abogado. | Sin cambio. Si el abogado lo pide: `{tamaño} · {$precio} · Gramo a ${valor}`. |

**Dictamen de la adenda: Conforme** en los dos puntos, con la condición de LEG-202. No cambia el dictamen del §9.

**Entrega para desarrollador-fullstack (adenda):**
1. `explorador.tsx:159`: no agregar PUM. Si el mínimo de `precioDesde` del grupo no es finito, mostrar solo `{textoContador(…)}`, sin «· desde».
2. `linea-pedido.tsx`: sin cambio.

**Para disenador-marca:** el §4 de `2026-11-30-precio-por-gramo.md` se resuelve así: encabezado de grupo y carrito sin PUM. No hay que especificar nada nuevo.

**Para qa-pruebas:** el encabezado de cada grupo no contiene «Gramo a». Con un dato de prueba en el que ningún café del grupo tiene precio, el encabezado no muestra «desde» ni `∞`. El carrito no contiene «Gramo a».

**Fuentes web consultadas:** [Res. 5109 de 2005 (normograma INVIMA)](https://normograma.invima.gov.co/compilacion/docs/resolucion_minproteccion_5109_2005.htm); [Res. 2674 de 2013 (normograma INVIMA)](https://normograma.invima.gov.co/compilacion/docs/resolucion_minsaludps_2674_2013.htm); [Res. SIC 32209 de 2020](https://sedeelectronica.sic.gov.co/sites/default/files/normatividad/072020/32209.pdf); [Circular Externa SIC 011 de 2020](https://normas.cra.gov.co/Gestor/docs/circular_superindustria_0011_2020.htm).
