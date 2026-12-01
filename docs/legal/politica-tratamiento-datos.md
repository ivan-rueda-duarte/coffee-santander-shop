> BORRADOR — Pendiente de revisión y aprobación por el abogado responsable. Versión 1.1 — 2026-12-01.

# Política de tratamiento de datos personales

Se publica en `/legal/privacidad/` con el rótulo «Versión 1.1 · vigente desde 2026-12-01». La casilla 2 (datos) del resumen del pedido enlaza aquí. Después del texto público van el **aviso de privacidad** (pie del formulario del pedido), los **textos de las casillas** del pedido, y el **aviso de privacidad** y la **casilla** del formulario de «Para negocios»; ninguno forma parte de la página.

**Fuente.** Versión 1.1: el «Texto para el consumidor» es el de `borradores/politica-tratamiento-datos-v1.1.md` (cambios C1 a C19 sobre la 1.0), validado por el abogado responsable el 2026-12-01 (preguntas A1 a A6; A4 = b: el correo sigue en Gmail gratuito y el §7 usa la frase de esa opción). Se pasó sin cambiar una palabra; solo se ajustó el formato que entiende el parser (`###`, `- ` y párrafos, sin negritas ni cursivas) y el §10 va con viñetas, como en la 1.0. Base: la versión 1.0, que reproduce D2 de «De Santander SAS — Textos legales v1.0 para publicación» (`docs/legal/paquete-abogado/`, 14/11/2026) con los añadidos de legal de LEG-167 (comuna en §3 y §7) y la corrección de LEG-169 (facturación en el servicio gratuito de la DIAN en §7). Esos añadidos y esa corrección siguen en la 1.1 sin cambio. Las propuestas sobre DiDi y Uber (LEG-168) no se aplicaron. Revisiones: `revisiones/2026-11-14-paquete-abogado-v1.md` (LEG-140 a LEG-166) y `revisiones/2026-12-01-negocios-b2b.md` (LEG-204 y siguientes). Sustituye la versión 1.0, que queda sin efecto.

**Valores entre llaves.** El numeral 13 trae `{fecha_politica_datos}` y `{version_politica_datos}`, como los escribió el abogado. El código los reemplaza al construir con `data/config.csv` (la fecha en letras, «1 de diciembre de 2026»; la versión, «1.1») y `npm run datos` falla si queda una llave en el texto publicado (LEG-142). Las llaves de las casillas y del aviso de privacidad se sustituyen igual; las del aviso de «Para negocios» (`{nit}`, `{correo_contacto}`, `{whatsapp con formato}`) salen de `config.csv`.

**Versión.** `version_politica_datos,1.1` y `fecha_politica_datos,2026-12-01` en `data/config.csv`; la casilla de datos, la línea de constancia del mensaje, la casilla y la constancia de «Para negocios» y la página leen esos valores. Los Términos, «Envíos, devoluciones, retracto y garantía» y la Información del vendedor siguen en la versión 1.0 (`version_terminos,1.0`). Publicar la 1.1 abre `/negocios/` (LEG-204). Revisión: `revisiones/2026-12-01-negocios-b2b.md` (LEG-204 a LEG-233).

---

## Texto para el consumidor

Novedades de la versión 1.1. Agregamos la página «Para negocios», donde un negocio puede pedir una cotización por WhatsApp o por correo. Los datos de esas solicitudes se usan solo para responderlas, cotizar, coordinar muestras y, si el negocio compra, atender el pedido; se conservan doce (12) meses si no hay compra (numerales 3, 5 y 6). Para los pedidos de la tienda no cambia nada: tus datos se siguen usando solo para lo que ya autorizaste.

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
- Los mensajes que nos mandas sobre la solicitud: responderla y hacerle seguimiento por el mismo canal. Después de enviarte la cotización te escribimos como máximo dos (2) veces para saber si tienes preguntas, en los días y horarios indicados para las promociones. Ese seguimiento no es publicidad. El formulario de «Para negocios» no incluye autorización para promociones, así que por él no te las enviamos.

Si decides comprar, antes de procesar la compra te enviamos el enlace a esta política y te pedimos que confirmes respondiendo ACEPTO, como en cualquier pedido. Desde ahí tus datos se tratan como los de cualquier pedido.

Si escribes los datos de otra persona como contacto, debes contar con su autorización para dárnoslos. En nuestra primera respuesta le enviamos a esa persona el enlace a esta política, y si no está de acuerdo, suprimimos sus datos.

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
- En la página «Para negocios» marcas una casilla de autorización, sin marcar, antes de enviar la solicitud. El mensaje o el correo que envías incluye una línea con la versión de esta política. Si esa línea no llega, antes de cotizar te pedimos que confirmes respondiendo ACEPTO. Conservamos el mensaje o el correo como constancia de tu autorización.

### 6. Cuánto tiempo guardamos tus datos

- Conservamos los datos de tus pedidos, facturas, pagos, devoluciones, quejas, reclamos y solicitudes, junto con la constancia de tu autorización, durante diez (10) años contados desde la fecha del pedido o de la última actuación. Ese es el término en que la ley nos obliga a conservar los papeles y soportes del negocio (artículo 28 de la Ley 962 de 2005).
- Las solicitudes de cotización de la página «Para negocios» que no terminan en compra se conservan durante doce (12) meses. El plazo se cuenta desde el último mensaje que nos envíes sobre la solicitud o desde que te enviamos la cotización, lo que ocurra después. Si te enviamos una muestra, conservamos la guía y el soporte del despacho durante diez (10) años, porque son soportes del negocio. Si la solicitud termina en compra, se aplica el plazo de diez (10) años.
- La lista de contactos autorizados para promociones se conserva hasta que canceles o, si no cancelas, hasta veinticuatro (24) meses después de tu última compra. Al cancelar te borramos de la lista de inmediato y solo conservamos la constancia de la baja.
- Vencidos esos plazos, suprimimos los datos.

### 7. Con quién compartimos tus datos y en qué países

Para atender tu pedido o tu solicitud de cotización usamos servicios de otras empresas:

- WhatsApp LLC (Meta Platforms), aplicación WhatsApp Business: recibir tu pedido o tu solicitud de cotización y comunicarnos contigo. Trata los datos en Estados Unidos y también como responsable, conforme a las condiciones que aceptaste al usar WhatsApp.
- Google LLC: correo electrónico y documentos de la tienda. Estados Unidos.
- GitHub, Inc. (GitHub Pages): alojamiento del sitio; registra datos técnicos de tu visita, como la dirección IP. Estados Unidos. No recibe los datos del formulario.
- La transportadora con la que despachemos tu pedido: generar la guía y entregarte el pedido o la muestra que pediste (nombre, celular, dirección, municipio, barrio, código postal e indicaciones). Opera en Colombia. Te informamos cuál es junto con el número de guía.
- En Bucaramanga, Floridablanca, Piedecuesta y Girón, la plataforma de domicilios o el mensajero que haga la entrega, con los mismos datos. Te informamos cuál es antes del despacho. Si elegiste tu comuna, también la recibe.
- La Dirección de Impuestos y Aduanas Nacionales (DIAN): emitimos tu factura electrónica en su servicio gratuito de facturación, y la DIAN la recibe y la valida, como lo exige la ley. Colombia.
- Las autoridades, cuando la ley lo exija.

No vendemos ni alquilamos tus datos.

Datos fuera de Colombia. Estados Unidos figura en la lista de países con nivel adecuado de protección de la Superintendencia de Industria y Comercio (Circular Externa 005 de 2017). Si algún servicio de entrega trata tus datos en un país que no esté en esa lista, la casilla de autorización incluye tu consentimiento expreso para hacerlo, solo para atender tu pedido (artículo 26 de la Ley 1581 de 2012). Con las empresas que tratan datos por cuenta nuestra acordamos las condiciones de transmisión que exige el artículo 2.2.2.25.5.2 del Decreto 1074 de 2015, cuando el servicio lo permite; Google presta el correo con sus propias condiciones de privacidad.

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
- El enlace de WhatsApp lleva el texto del pedido o de la solicitud y por eso queda en el historial de tu navegador. Si usas un equipo compartido, borra el historial después de enviarlo. Si usas el botón de correo, el mensaje queda en los enviados de tu propio correo.

### 12. Cambios en esta política

Cuando cambiemos esta política publicaremos la nueva versión con su fecha. Si el cambio afecta las finalidades o los terceros con quienes compartimos tus datos, te lo avisaremos y, cuando la ley lo exija, te pediremos una nueva autorización.

### 13. Vigencia

Esta política rige desde el {fecha_politica_datos} (versión {version_politica_datos}). Las bases de datos estarán vigentes mientras se mantenga la finalidad del tratamiento y por los plazos del numeral 6.

Normas aplicables: Ley 1581 de 2012; Decreto 1074 de 2015 (Decreto 1377 de 2013 compilado); Ley 2300 de 2023; Ley 962 de 2005, art. 28.

---

## Aviso de privacidad

Va en el pie del formulario de datos de envío (D2 del paquete, «Aviso de privacidad (pie del formulario)»). Texto exacto; «/legal/privacidad/» se muestra como enlace a esa página:

> De Santander SAS (NIT 902.121.184-8, desantander.tienda@gmail.com, WhatsApp +57 300 112 9874) trata los datos de tu pedido para confirmarlo, cobrarlo, entregarlo, facturarlo y atender tu retracto, tus garantías y tus reclamos; y, solo si marcas las casillas aparte, para enviarte promociones por el canal que elijas. Los datos viajan en el mensaje que mandas por WhatsApp (Meta) y se comparten con la transportadora o el mensajero. Algunos servicios los tratan fuera de Colombia. Puedes conocer, corregir o borrar tus datos y retirar tu autorización. Lee la política en /legal/privacidad/.

## Textos de las casillas

Todas vienen sin marcar. Cada una enlaza a su documento y lee versión y fecha de `data/config.csv` (la fecha en letras: «17 de noviembre de 2026»). El símbolo «☐» representa la casilla; no se escribe.

**Casilla 1, términos (obligatoria; texto de D5 §6.3).**

> ☐ Leí y acepto los Términos y condiciones versión {version_terminos} del {fecha_terminos}.

**Casilla 2, datos (obligatoria).**

> ☐ Autorizo a De Santander SAS a tratar mis datos personales para gestionar mi pedido: confirmarlo, cobrarlo, coordinar la entrega con la transportadora o el mensajero y emitir la factura. Entiendo que el pedido se envía por WhatsApp (Meta) y que algunos servicios pueden tratar mis datos fuera de Colombia. Leí la Política de tratamiento de datos versión {version_politica_datos} del {fecha_politica_datos}.

**Casilla 3, promociones por WhatsApp (opcional; nunca bloquea el botón).**

> ☐ Quiero recibir novedades y promociones de De Santander SAS por WhatsApp, de lunes a viernes de 7:00 a. m. a 7:00 p. m. y sábados de 8:00 a. m. a 3:00 p. m. Puedo cancelarlo cuando quiera escribiendo «BAJA» al mismo chat. Es opcional y no afecta mi pedido.

**Casilla 4, promociones por correo (opcional; solo aparece si el cliente escribió su correo; nunca bloquea el botón).**

> ☐ Quiero recibir novedades y promociones de De Santander SAS por correo electrónico. Puedo cancelarlo cuando quiera con el enlace de cada correo o escribiendo a desantander.tienda@gmail.com. Es opcional y no afecta mi pedido.

**Errores (D5 §6.3).** Casilla 1: `Debes aceptar los términos para continuar.` Casilla 2: `Debes autorizar el tratamiento de tus datos para continuar.` Las casillas 3 y 4 no tienen error.

**Líneas del mensaje de WhatsApp (D5 §6.4).** Constancia, siempre: `Acepto los Términos v{version_terminos} y autorizo el tratamiento de mis datos según la Política v{version_politica_datos} del {fecha_politica_datos}.` Promociones, solo si marcó alguna casilla: `Autorizo recibir promociones por {WhatsApp|correo|WhatsApp y correo}.` La línea de aceptación complementa la constancia ACEPTO del chat, pero no la reemplaza.


## Aviso de privacidad del formulario de «Para negocios»

Va al pie del formulario de cotización, debajo de la casilla y encima de los botones (microcopy §11.7). `{nit}`, `{correo_contacto}` y `{whatsapp con formato}` salen de `data/config.csv`; «/legal/privacidad/» es un enlace:

> De Santander SAS (NIT {nit}, {correo_contacto}, WhatsApp {whatsapp con formato}) trata los datos de esta solicitud para responderla, enviarle la cotización, hacerle un seguimiento breve, coordinar la muestra si la pide y, si decide comprar, atender su pedido. No los usamos para promociones. Este sitio no guarda lo que usted escribe: los datos viajan solo en el mensaje que usted envía por WhatsApp (Meta) o desde su propio correo, y los conservamos en WhatsApp Business y en nuestro correo (Google), que los tratan fuera de Colombia. Si no hay compra, los borramos a los doce (12) meses. Puede conocer, corregir o borrar sus datos y retirar su autorización. Si escribe datos de otra persona, cuente con su autorización; le enviaremos a ella esta política. Lea la política en /legal/privacidad/.

## Casilla del formulario de «Para negocios»

Obligatoria, sin marcar, con enlace a `/legal/privacidad/`. La versión y la fecha (en letras) salen de `data/config.csv`:

> ☐ Autorizo a De Santander SAS a tratar los datos que escribí en este formulario para responder mi solicitud de cotización, enviarme la cotización, hacerle seguimiento, coordinar la muestra si la pedí y, si decido comprar, atender mi pedido, por WhatsApp o por correo. Entiendo que la solicitud viaja por WhatsApp (Meta) o por mi correo, y que algunos servicios tratan los datos fuera de Colombia. Leí la Política de tratamiento de datos versión {version_politica_datos} del {fecha_politica_datos}.

**Error:** Para enviar su solicitud, autorice el tratamiento de sus datos.

**Constancia en el mensaje y en el correo (última línea):**

> Autorizo el tratamiento de mis datos para responder esta solicitud de cotización, hacerle seguimiento, coordinar la muestra si la pedí y, si compro, atender mi pedido, según la Política de tratamiento de datos v{version_politica_datos} del {fecha_politica_datos}.

---

## Notas para el abogado

Estas notas no se publican. Análisis completo en `revisiones/2026-11-14-paquete-abogado-v1.md`.

- **Versión 1.1 (2026-12-01).** Validada por el abogado responsable el 2026-12-01 (A1 a A6, con A4 = b). La publicación abre `/negocios/` (LEG-204). Análisis en `revisiones/2026-12-01-negocios-b2b.md`. Propuestas para la próxima versión, que no se aplican ahora: LEG-227 («hacer seguimiento a mi solicitud» y «a esta solicitud» en la casilla y la constancia, para evitar la doble lectura de «hacerle seguimiento»); LEG-228 (la nota «Novedades de la versión 1.1» incluye el seguimiento breve entre las finalidades); LEG-229 (el aviso de «Para negocios» agrega «salvo los soportes de una muestra enviada» a los doce meses). Se recomienda conservar la constancia escrita de la validación (A1 a A6).
- **Hechos que D2 afirma y que el dueño debe confirmar antes del 17/11 (numeral 8.3 del paquete).** §11, verificación en dos pasos (confirmación 1; D-7); §7, condiciones de transmisión acordadas con transportadoras, plataforma de domicilios y facturación (confirmación 2: **confirmada por el dueño el 2026-11-14**; conservar la evidencia); §1, dirección y correo frente al certificado (confirmación 3; D-1); §6, plazo de 24 meses de la lista de promociones (confirmación 4). Mientras no consten, D2 publica afirmaciones no acreditadas (Ley 1581 de 2012, art. 4 lit. a y art. 12) (LEG-156).
- **§2, almacenamiento local.** Hoy el código guarda en el navegador la forma de pago y el municipio (`src/domain/pedido/persistencia.ts`). D2 dice que solo se guarda el carrito: hay que cambiar el código antes de publicar (LEG-149).
- **§7, encargados (actualizado el 2026-11-14 con datos del dueño; LEG-168 a LEG-170).** Zona 1: DiDi o Uber según el caso; D2 los describe en forma genérica y la transferencia fuera de la lista de la SIC se apoya en la casilla de datos (art. 26 lit. a). Se recomienda nombrarlos (propuesta C4 a C6). Facturación: servicio gratuito de la DIAN (corrección C3 aplicada). Condiciones de transmisión aceptadas con transportadoras, plataformas y facturación: confirmado por el dueño (8.3, confirmación 2). Sigue abierto si se usa un agregador de guías: si sí, es un encargado que D2 no informa (LEG-157). Sanity no figura: es correcto mientras el proyecto de Sanity no exista o no sirva contenido al visitante (LEG-158).
- **§3, promociones.** Los horarios coinciden con el art. 3 de la Ley 2300 de 2023, que el art. 5 extiende a los contactos comerciales y publicitarios (fuentes secundarias; VERIFICAR la letra oficial). «No más de un mensaje al día» es un compromiso propio; VERIFICAR si la ley fija además un límite semanal aplicable a la publicidad (LEG-160).
- **Casilla 4.** Promete «el enlace de cada correo». Si los correos salen de Gmail sin enlace de baja, la promesa sería falsa: el dueño debe incluir ese enlace en cada correo (LEG-160).
