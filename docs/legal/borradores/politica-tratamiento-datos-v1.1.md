> BORRADOR — Pendiente de revisión y aprobación por el abogado responsable. Versión 1.1 — 2026-12-01.

# Política de tratamiento de datos personales: propuesta de versión 1.1 (para el abogado)

**Este archivo no se publica.** El build solo lee `docs/legal/politica-tratamiento-datos.md` (`src/infrastructure/legal/legal-md.ts`, mapa de documentos por nombre de archivo); esta carpeta `borradores/` no la lee ningún cargador, prueba ni `npm run datos`. Mientras el abogado no valide este texto, el sitio sigue publicando la versión 1.0 y `/negocios/` sigue cerrada por la compuerta (LEG-204).

**Origen.** Revisión `revisiones/2026-12-01-negocios-b2b.md`, §2.1 (v0.1) y verificación de la v0.2 (LEG-204, LEG-218, LEG-222). Decisiones del dueño del 2026-12-01: P45 = a (botón de correo) y D-36 = doce (12) meses desde el último mensaje.

**Base.** «Texto para el consumidor» de `politica-tratamiento-datos.md` versión 1.0 (D2 del paquete del abogado, con los añadidos de legal de LEG-167 y LEG-169). Todo lo que no figura en la tabla de cambios queda **igual, letra por letra**.

**Cómo se publica cuando el abogado lo valide (un solo commit, un solo build):**
1. Legal reemplaza la sección «Texto para el consumidor» de `politica-tratamiento-datos.md` por la de este archivo, agrega las secciones «Aviso de privacidad del formulario de “Para negocios”» y «Casilla del formulario de “Para negocios”», sube el encabezado y la sección «Versión» a 1.1 y anota el cambio en `CAMBIOS.md`.
2. El desarrollador pone `version_politica_datos,1.1` y `fecha_politica_datos,<fecha real de publicación>` en `data/config.csv` en ese mismo commit. Con eso se abre la compuerta de `/negocios/` y cambian solos la casilla 2 del pedido, la constancia del mensaje del pedido y el rótulo de `/legal/privacidad/`.
3. Si el abogado ajusta el texto, legal actualiza este archivo antes del paso 1; no se publica una versión distinta de la validada.

## Cambios respecto de la versión 1.0

| # | Numeral | Cambio | Autor | Por qué |
|---|---|---|---|---|
| C1 | §2, viñeta 1 | «para armar el mensaje del pedido» → «para armar el mensaje del pedido o de la solicitud de cotización de la página «Para negocios»» | Legal | El formulario de cotización también arma un mensaje en el navegador. |
| C2 | §2, viñeta 2 | Reescrita: los datos llegan por WhatsApp o, desde «Para negocios», por el correo del propio cliente | Legal | La 1.0 dice «solo si tú mandas el mensaje por WhatsApp»; con el botón de correo dejaría de ser cierto (Ley 1581, art. 4 lit. e; art. 12). |
| C3 | §2, viñeta 3 | Frase final nueva: el formulario de «Para negocios» no se guarda en el navegador | Legal | Minimización y transparencia (LEG-214). |
| C4 | §3, bloque nuevo | «Solicitudes de cotización de negocios»: datos, finalidad de cada uno, seguimiento sin publicidad, datos de terceros | Legal | Finalidad nueva no informada (Ley 1581, arts. 4 lit. b y 12; Decreto 1377, art. 13 num. 2; LEG-204). |
| C5 | §5, viñeta nueva | Casilla de autorización del formulario de «Para negocios» y constancia en el mensaje o el correo | Legal | La 1.0 solo prevé la casilla del resumen del pedido. |
| C6 | §6, viñeta nueva | Doce (12) meses para solicitudes de cotización que no terminan en compra | Legal, plazo del dueño (D-36) | Limitación temporal (Decreto 1377, art. 11; LEG-218). |
| C7 | §7, viñeta de WhatsApp | «recibir tu pedido» → «recibir tu pedido o tu solicitud de cotización» | Legal | Coherencia con C4. |
| C8 | §7, viñeta de la transportadora | «entregarte el pedido» → «entregarte el pedido o la muestra que pediste» | Legal | Las muestras se despachan con la transportadora o el mensajero ya informados (LEG-209). |
| C9 | §11, viñeta 5 | «lleva el texto del pedido» → «lleva el texto del pedido o de la solicitud»; «después de enviar el pedido» → «después de enviarlo» | Legal | Coherencia con C1. |

**Sin cambio:** §1, §4, §8, §9, §10, §12 y §13 (las llaves toman `1.1` y la fecha de `config.csv`). El aviso de privacidad del pedido y las casillas 1 a 4 del pedido tampoco cambian de texto; solo cambian la versión y la fecha que leen.

**Preguntas para el abogado.**
- A1. ¿Basta publicar la 1.1 con su fecha para comunicar el cambio (D2 §12; Decreto 1377, art. 5, comunicación «antes de o a más tardar al momento» de aplicar la política)? Legal entiende que sí: la finalidad nueva solo se aplica a quien llena el formulario de negocios y la autoriza ahí; los datos de los clientes actuales no se usan para ella.
- A2. ¿Valida los doce (12) meses de C6 y su cómputo «desde el último mensaje»?
- A3. ¿Valida C4, último párrafo («Si escribes los datos de otra persona, debes contar con su autorización…»), como forma de cubrir los datos de la persona de contacto que escribe un tercero?

---

## Texto para el consumidor

### 1. Quién trata tus datos
El responsable del tratamiento es De Santander SAS, NIT 902.121.184-8, con domicilio en Bucaramanga, Santander, y dirección en la calle 37 n.° 23-77, apartamento 702, de Bucaramanga. Correo: desantander.tienda@gmail.com. WhatsApp y teléfono: +57 300 112 9874. Las consultas y los reclamos sobre datos personales los atiende el área comercial, en desantander.tienda@gmail.com y en el mismo WhatsApp. Los fabricantes de los cafés que vendemos no reciben tus datos.

### 2. Qué hace y qué no hace este sitio con tus datos
- El sitio web no almacena tus datos personales. No tiene base de datos ni servidor propio. Lo que escribes en el formulario se usa en tu navegador para armar el mensaje del pedido o de la solicitud de cotización de la página «Para negocios».
- Tus datos nos llegan solo si tú mandas el mensaje por WhatsApp o, desde la página «Para negocios», si eliges enviarlo por correo desde tu propia cuenta. De Santander los conserva en la aplicación WhatsApp Business y en su correo electrónico.
- En tu navegador (almacenamiento local) se guarda solo el carrito: los cafés, tamaños, presentaciones y cantidades. Tu nombre, celular, documento, dirección y correo no se guardan allí. Puedes borrarlo vaciando el carrito o los datos del sitio en tu navegador. Lo que escribes en el formulario de «Para negocios» no se guarda en tu navegador.
- El sitio no usa herramientas de analítica ni de publicidad, ni cookies de seguimiento. Si algún día las usa, esta política se actualizará antes.
- El servicio que aloja el sitio (GitHub Pages) registra tu dirección IP por seguridad (numeral 7).

### 3. Qué datos tratamos y para qué
Cuando mandas el mensaje del pedido por WhatsApp recibimos los datos que escribiste y los usamos solo para lo que se indica:
- Nombre completo (obligatorio): saber a quién vendemos y a quién entregamos, y ponerlo en la guía de envío.
- Celular (obligatorio): confirmar el pedido y el pago por WhatsApp y coordinar la entrega. La transportadora o el mensajero lo usan para contactarte al entregar.
- Departamento, municipio y dirección (obligatorios): calcular el envío, generar la guía y entregar el pedido.
- Barrio, código postal e indicaciones (opcionales): ayudar a ubicar tu dirección.
- Comuna (opcional, solo si el envío es a Bucaramanga): saber si tu pedido tiene envío gratis y verificar que tu dirección esté en esa comuna. Solo te preguntamos por las comunas donde el envío es gratis. Si no la eliges, tu pedido sigue igual y se aplica la regla normal de envío de la zona 1.
- Correo (opcional): enviarte información de tu pedido y la factura electrónica.
- Tipo y número de documento (opcionales): emitir la factura electrónica a tu nombre. Si no lo escribes, la factura se emite igual, sin tu nombre, y tu pedido no cambia.
- Comprobante de transferencia o de Bre-B: verificar tu pago. No pedimos ni recibimos datos de tarjetas ni claves.
- Datos de la cuenta o llave Bre-B a la que pidas una devolución: devolverte el dinero por retracto, por garantía, por incumplimiento del plazo o por un problema con tu pago.
- Los mensajes que nos mandas por el chat o por correo: atender el pedido, la entrega, el retracto, la garantía y tus quejas, reclamos y solicitudes.
- Tus quejas, reclamos y solicitudes (radicado, fecha y hora, canal, nombre, contacto, pedido, lo que pides y nuestra respuesta): darte el radicado, responderte en plazo y llevar el registro que exige la ley.

Solicitudes de cotización de negocios (página «Para negocios»). Si nos mandas una solicitud de cotización por WhatsApp o por correo, usamos los datos que escribiste así:
- Nombre del negocio y tipo de negocio (obligatorios): saber para quién es la cotización.
- Nombre de la persona de contacto y celular (obligatorios): responder la solicitud y enviarte la cotización por WhatsApp.
- Correo (opcional): responderte por correo si así lo prefieres.
- Departamento y municipio de entrega y, en Bucaramanga, la comuna (opcional): calcular el envío y el plazo, y saber si aplica el envío gratis.
- Cafés de interés, presentación, volumen estimado, frecuencia y si quieres una muestra: preparar la cotización y, si la pides, coordinar la muestra.
- Los mensajes que nos mandas sobre la solicitud: responderla y hacerle seguimiento por el mismo canal. Ese seguimiento no es publicidad. Si no autorizas aparte promociones, no te las enviamos.

Si después compras, tus datos se tratan como los de cualquier pedido. Si escribes los datos de otra persona, debes contar con su autorización para dárnoslos.

También usamos tus datos para cumplir obligaciones legales contables, tributarias y de protección al consumidor, y para responder a las autoridades que los pidan conforme a la ley.

Novedades y promociones (solo si tú lo autorizas):
- Si marcas la casilla de promociones por WhatsApp, por correo o por los dos, usamos tu celular o tu correo para enviarte novedades y promociones de la tienda.
- Es opcional: las casillas vienen sin marcar y tu pedido es igual las marques o no.
- Te escribimos solo por el canal que autorizaste, de lunes a viernes de 7:00 a. m. a 7:00 p. m. y los sábados de 8:00 a. m. a 3:00 p. m., nunca en domingos ni festivos, y no más de un mensaje al día.
- Puedes cancelar cuando quieras, sin costo, escribiendo «BAJA» por el mismo canal o pidiéndolo de cualquier forma. Te confirmamos la baja y no te volvemos a escribir por ese canal.
- Anotamos tu número o correo, la fecha, el canal y la versión de esta política en una lista privada de contactos autorizados. No usamos esa lista para nada más ni la compartimos.

### 4. Datos que no necesitas darnos
- Los campos marcados como «opcional» no son obligatorios.
- No pedimos datos sensibles, como los de salud, origen étnico, creencias, orientación sexual o datos biométricos. Te pedimos no escribirlos en las indicaciones ni en el chat.
- Si eres menor de edad, pide a un adulto responsable que haga el pedido.

### 5. Cómo nos das la autorización
- En el resumen del pedido marcas la casilla de autorización de datos. Viene sin marcar y es distinta de la de los términos y condiciones.
- El mensaje que envías por WhatsApp incluye una línea que dice que autorizaste el tratamiento según esta política, con su versión.
- Antes de procesar tu pedido te pedimos en el chat que confirmes respondiendo ACEPTO. Conservamos esa conversación como constancia de tu autorización.
- La autorización para promociones se da en casillas aparte, una por canal, también sin marcar. Si marcas alguna, el mensaje lo dice; si no, no te enviamos promociones.
- En la página «Para negocios» marcas una casilla de autorización, sin marcar, antes de enviar la solicitud. El mensaje o el correo que envías incluye una línea con la versión de esta política.

### 6. Cuánto tiempo guardamos tus datos
- Conservamos los datos de tus pedidos, facturas, pagos, devoluciones, quejas, reclamos y solicitudes, junto con la constancia de tu autorización, durante diez (10) años contados desde la fecha del pedido o de la última actuación. Ese es el término en que la ley nos obliga a conservar los papeles y soportes del negocio (artículo 28 de la Ley 962 de 2005).
- Las solicitudes de cotización que no terminan en compra se conservan durante doce (12) meses contados desde el último mensaje sobre ellas. Si terminan en compra, se aplica el plazo de diez (10) años.
- La lista de contactos autorizados para promociones se conserva hasta que canceles o, si no cancelas, hasta veinticuatro (24) meses después de tu última compra. Al cancelar te borramos de la lista de inmediato y solo conservamos la constancia de la baja.
- Vencidos esos plazos, suprimimos los datos.

### 7. Con quién compartimos tus datos y en qué países
Para atender tu pedido usamos servicios de otras empresas:
- WhatsApp LLC (Meta Platforms), aplicación WhatsApp Business: recibir tu pedido o tu solicitud de cotización y comunicarnos contigo. Trata los datos en Estados Unidos y también como responsable, conforme a las condiciones que aceptaste al usar WhatsApp.
- Google LLC: correo electrónico y documentos de la tienda. Estados Unidos.
- GitHub, Inc. (GitHub Pages): alojamiento del sitio; registra datos técnicos de tu visita, como la dirección IP. Estados Unidos. No recibe los datos del formulario.
- La transportadora con la que despachemos tu pedido: generar la guía y entregarte el pedido o la muestra que pediste (nombre, celular, dirección, municipio, barrio, código postal e indicaciones). Opera en Colombia. Te informamos cuál es junto con el número de guía.
- En Bucaramanga, Floridablanca, Piedecuesta y Girón, la plataforma de domicilios o el mensajero que haga la entrega, con los mismos datos. Te informamos cuál es antes del despacho. Si elegiste tu comuna, también la recibe.
- La Dirección de Impuestos y Aduanas Nacionales (DIAN): emitimos tu factura electrónica en su servicio gratuito de facturación, y la DIAN la recibe y la valida, como lo exige la ley. Colombia.
- Las autoridades, cuando la ley lo exija.

No vendemos ni alquilamos tus datos.

Datos fuera de Colombia. Estados Unidos figura en la lista de países con nivel adecuado de protección de la Superintendencia de Industria y Comercio (Circular Externa 005 de 2017). Si algún servicio de entrega trata tus datos en un país que no esté en esa lista, la casilla de autorización incluye tu consentimiento expreso para hacerlo, solo para atender tu pedido (artículo 26 de la Ley 1581 de 2012). Con las empresas que tratan datos por cuenta nuestra acordamos las condiciones de transmisión que exige el artículo 2.2.2.25.5.2 del Decreto 1074 de 2015.

### 8. Tus derechos
Como titular de tus datos puedes:
- conocer, actualizar y corregir tus datos;
- pedir prueba de la autorización que nos diste;
- saber, si lo pides, para qué hemos usado tus datos;
- retirar la autorización o pedir que borremos tus datos, salvo cuando la ley o un contrato vigente nos obliguen a conservarlos (por ejemplo, la factura);
- dejar de recibir promociones en cualquier momento, escribiendo «BAJA», sin que eso afecte tus pedidos;
- consultar gratis tus datos;
- presentar una queja ante la Superintendencia de Industria y Comercio, después de hacer tu consulta o reclamo ante nosotros.

### 9. Cómo hacer una consulta
- Escríbenos por WhatsApp al +57 300 112 9874 o al correo desantander.tienda@gmail.com. Dinos tu nombre, cómo te contactamos y qué quieres saber.
- Te respondemos en máximo diez (10) días hábiles desde que recibimos la consulta. Si no podemos en ese plazo, te decimos por qué y cuándo responderemos, que no será más de cinco (5) días hábiles después.

### 10. Cómo hacer un reclamo
Si quieres corregir, actualizar o borrar tus datos, retirar la autorización o crees que no cumplimos la ley:
- Escríbenos por WhatsApp o al correo. Incluye tu nombre y documento de identidad, qué pides y por qué, cómo te contactamos y los documentos que quieras aportar.
- Por el mismo canal te damos un número de radicado, con la fecha y la hora.
- Si falta información, te la pedimos dentro de los cinco (5) días siguientes. Si pasan dos (2) meses sin que la envíes, entendemos que desististe.
- Cuando el reclamo esté completo, lo marcamos como «reclamo en trámite» en máximo dos (2) días hábiles.
- Te respondemos en máximo quince (15) días hábiles desde el día siguiente a recibirlo. Si no podemos en ese plazo, te decimos por qué y cuándo responderemos, que no será más de ocho (8) días hábiles después.

### 11. Cómo cuidamos tus datos
- El sitio no guarda tus datos y no tiene analítica.
- Solo las personas que atienden pedidos en De Santander ven el chat y los correos.
- Los teléfonos y las cuentas de la tienda tienen clave y verificación en dos pasos.
- A la transportadora y al mensajero solo les damos los datos que necesitan para entregar.
- El enlace de WhatsApp lleva el texto del pedido o de la solicitud y por eso queda en el historial de tu navegador. Si usas un equipo compartido, borra el historial después de enviarlo.

### 12. Cambios en esta política
Cuando cambiemos esta política publicaremos la nueva versión con su fecha. Si el cambio afecta las finalidades o los terceros con quienes compartimos tus datos, te lo avisaremos y, cuando la ley lo exija, te pediremos una nueva autorización.

### 13. Vigencia
Esta política rige desde el {fecha_politica_datos} (versión {version_politica_datos}). Las bases de datos estarán vigentes mientras se mantenga la finalidad del tratamiento y por los plazos del numeral 6.

Normas aplicables: Ley 1581 de 2012; Decreto 1074 de 2015 (Decreto 1377 de 2013 compilado); Ley 2300 de 2023; Ley 962 de 2005, art. 28.

---

## Aviso de privacidad del formulario de «Para negocios»

Va al pie del formulario de cotización, debajo de la casilla y encima de los botones (microcopy §11.7). `{nit}`, `{correo_contacto}` y `{whatsapp con formato}` salen de `data/config.csv`; «/legal/privacidad/» es un enlace:

> De Santander SAS (NIT {nit}, {correo_contacto}, WhatsApp {whatsapp con formato}) trata los datos de esta solicitud para responderla, enviarle la cotización, coordinar la muestra si la pide y, si decide comprar, atender su pedido. No los usamos para promociones. Este sitio no guarda lo que usted escribe: los datos viajan solo en el mensaje que usted envía por WhatsApp (Meta) o desde su propio correo, y los conservamos en WhatsApp Business y en nuestro correo (Google), que los tratan fuera de Colombia. Puede conocer, corregir o borrar sus datos y retirar su autorización. Si escribe datos de otra persona, cuente con su autorización. Lea la política en /legal/privacidad/.

## Casilla del formulario de «Para negocios»

Obligatoria, sin marcar, con enlace a `/legal/privacidad/`; versión y fecha (en letras) de `data/config.csv`:

> ☐ Autorizo a De Santander SAS a tratar los datos que escribí en este formulario para responder mi solicitud de cotización, enviarme la cotización y, si la pedí, coordinar la muestra, por WhatsApp o por correo. Entiendo que la solicitud viaja por WhatsApp (Meta) o por mi correo, y que algunos servicios tratan los datos fuera de Colombia. Leí la Política de tratamiento de datos versión {version_politica_datos} del {fecha_politica_datos}.

Error: `Para enviar su solicitud, autorice el tratamiento de sus datos.`

Constancia en el mensaje y en el correo (última línea): `Autorizo el tratamiento de mis datos para responder esta solicitud, según la Política de tratamiento de datos v{version_politica_datos} del {fecha_politica_datos}.`
