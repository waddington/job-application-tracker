# Job Application Tracker: glosario de español (es)

*The Spanish glossary and style rules every translation of this app follows (written in Spanish for its translators;
the table's first column is the English). The target is neutral Latin American Spanish (`es-419`) that also reads well
in Spain. How it's used, and what Spanish needs beyond the strings: `docs/rfc/es.md`. To suggest a better term, open an
issue or a pull request.*

Este documento es la referencia para traducir la interfaz de Job Application Tracker al español. Todas las
traducciones siguen este glosario y las reglas de estilo de abajo, para que un mismo concepto se diga de una sola
manera en todas las pantallas. El texto original en inglés está en `frontend/src/locales/en/*.ts`, y los comentarios
del código explican dónde aparece cada texto. Lee el comentario antes de traducir y consulta
`docs/guide/using-the-app.md` para entender qué hace cada función.

El público son ingenieros e ingenieras de software que buscan trabajo en Latinoamérica o en España y usan la app para
llevar el control de su búsqueda. Es una herramienta personal que corre en su propio equipo, no un servicio de atención
al cliente.

## Variante de español

**Español neutro latinoamericano (`es-419`) que también se lea bien en España.** Una sola traducción (`locales/es/`)
sirve para las dos opciones del menú de idioma, *Español (Latinoamérica)* y *Español (España)*; solo cambian los
formatos de números y fechas, que pone el código.
- Nada de *vosotros* ni de modismos regionales (*chamba*, *curro*, *laburo*, *pega*, *vale*, *ahorita*).
- Si existe una palabra que se entiende igual en todas partes, usa esa: *este equipo* en vez de *esta computadora* o
  *este ordenador*, *archivo* (no *fichero*), *enlace*.
- Si las regiones difieren y no hay término común, elige el latinoamericano. La tabla anota la alternativa de España
  cuando la hay (*postulación* / *candidatura*, *agregar* / *añadir*, *computadora* / *ordenador*).

## Estilo

**Tutea al usuario: *tú*, nunca *usted*.** Es una herramienta que la persona usa para sí misma, y las herramientas
modernas para desarrolladores (GitHub, VS Code, Notion) tutean. *Usted* suena a atención al cliente y no encaja con el
tono directo del original. Imperativos de *tú*: *escribe*, *elige*, *presiona*. Nunca *vos* (*escribí*) ni *usted*
(*escriba*). Sin mezclar en ningún texto.

**Tono.** Breve, natural y cercano, como una herramienta de desarrollo bien hecha. No traduzcas palabra por palabra:
reescribe la idea como la diría alguien que habla español. Sin "por favor" de relleno (*Escribe la empresa*, no *Por
favor, ingrese la empresa*). Sin signos de exclamación, salvo que el original los tenga (`Coming soon!`). Evita la voz
pasiva perifrástica calcada del inglés (*fue eliminado por*): usa activa o pasiva refleja (*se eliminó*).

**Botones y acciones de menú: en infinitivo**, como es convención en las interfaces en español: *Guardar*, *Eliminar*,
*Agregar postulación*, *Marcar como hecho*. Máximo unas 3 palabras. Sin punto final. Equivalencias fijas de los verbos
del inglés:
- Add: Agregar (España: Añadir; usa *Agregar*)
- New (crear un elemento nuevo): Agregar (*New application* → *Agregar postulación*, *New person* → *Agregar persona*)
- Create: Crear
- Edit: Editar
- Save: Guardar
- Cancel: Cancelar
- Delete: Eliminar (borra los datos para siempre). Excepción: las agencias, que al eliminarse se conservan, se muestran
  como "(eliminada)" donde están vinculadas y se pueden restaurar.
- Restore: Restaurar (deshace la eliminación de una agencia)
- Remove: Quitar (solo deshace un vínculo; los datos siguen ahí). *Eliminar* y *Quitar* nunca se intercambian.
- Archive: Archivar (oculta sin borrar; se puede desarchivar). Distinto de *Eliminar* y de *Quitar*.
- Undo: Deshacer
- Open: Abrir
- Log (registrar una actividad): Registrar
- Merge: Combinar
- Upload: Subir

Los títulos, encabezados y etiquetas de campos van en sustantivo o frase nominal (*Fecha de envío*, *Próximas
entrevistas*), no en infinitivo.

**Mayúsculas: solo la primera palabra** (y los nombres propios). Nunca *Title Case*: *Agregar postulación*, no
*Agregar Postulación*; *Personas y empresas*, no *Personas y Empresas*. Los meses, los días de la semana y los nombres
de idiomas van en minúscula dentro de una frase (*español*), y después de dos puntos sigue minúscula, salvo que lo que
viene sea un nombre propio o una etiqueta de la interfaz que empieza con mayúscula.

**Género.**
- El usuario puede ser hombre o mujer: **nunca concuerdes un adjetivo o participio con el usuario.** Reformula: no
  *¿Estás seguro?* sino *¿Quieres eliminar…?*; no *Bienvenido* sino *Hola*; no *Estás al día* sino *Todo al día*.
- Para personas en general prefiere palabras invariables o neutras cuando suenan naturales: *persona*, *contacto*,
  *responsable de contratación*, *referente*, *quien te refirió*.
- Cuando hace falta un sustantivo de oficio sin forma neutra natural (*reclutador*, *entrevistador*), usa el
  **masculino genérico**: *reclutador*, *reclutadores*, *entrevistador*. No uses desdoblamientos (*reclutador/a*,
  *reclutadores y reclutadoras*) ni formas como *reclutador@*, *reclutadorx* o *reclutadore*: alargan la interfaz y
  no se leen bien con lector de pantalla.
- Las etapas y estados de una postulación concuerdan con **postulación** (femenino): *Aceptada*, *Rechazada*,
  *Retirada*, *Cerrada*. Los de un puesto concuerdan con **puesto** (masculino): *Descartado*.

**Texto para lectores de pantalla** (claves cuyo comentario dice "read out by screen readers", o que terminan en
`…Label`). Los anuncios y las instrucciones son oraciones completas y naturales con punto final, por ejemplo
`"{{card}} movida a {{column}}."`. Los nombres de botones, enlaces y regiones son frases nominales o acciones sin punto
(*Descartar: {{role}}*), como en inglés. Los nombres de columna (`{{column}}`, `{{title}}`) no van entre comillas en
estos textos; en textos visibles sí (ver *Comillas*). Las etiquetas de una acción sobre un elemento siguen el patrón
"Acción: {{label}}"
(`Más acciones: {{label}}`), no "Acciones de {{label}}", porque `{{label}}` puede ser largo o tener dos puntos.
Las instrucciones de teclado usan *presiona* (España: *pulsa*): *Presiona Espacio para soltar*.

## Puntuación

- **Signos de apertura siempre:** *¿Eliminar esta nota?*, *¡Próximamente!*. Nunca solo el de cierre.
- **Comillas: usa las comillas inglesas tipográficas “…”**, no las latinas «…» ni las rectas "…". Son las habituales
  en las interfaces latinoamericanas, la RAE las admite, y no chocan con las comillas rectas que delimitan los
  textos en el código (no hace falta escapar nada). Las comillas simples ‘…’ solo para una cita dentro de otra.
  También van entre “…” los nombres de grupos, botones y marcas que se citan en una frase visible (*en “Te toca”*, *como
  “Sin movimiento”*) y los valores de código (*“http”*). Los nombres de páginas (*Hoy*, *Cronología*) van sin comillas.
- **Puntos suspensivos:** donde el inglés usa el carácter único "…", usa también "…" (*Mover a…*, *Buscar empresas,
  puestos, reclutadores…*). Sin espacio antes.
- **Dos puntos:** sin espacio antes y con un espacio después, como en inglés: `"<b>Canal:</b> <route/>"`.
- **Separadores** (claves cuyo comentario dice *separator*, o cuyo valor es algo como `" · "`): se dejan igual que en
  inglés, espacios incluidos. `" · "`, `"; "`, `", "`, `"<line/> · <person/>"`, `"{{from}}–{{to}}"`, `"→"` no se
  traducen. `listJoiner`, `listSeparator` y `validation.fieldSeparator` siguen siendo `", "`; `twoSentences` sigue
  siendo `"{{first}} {{second}}"`.
- `→`, `×` y `%` se dejan igual. Si el inglés pega `×` a un número de veces ("sent {{times}}×"), escribe *veces*
  (*reprogramada {{times}} veces*), salvo que el número pueda ser 1 y no haya forma `_one`: entonces *envíos:
  {{times}}*. No agregues espacio antes de `%`: el código formatea los números.
- **Ejemplos de formato de entrada** (por ejemplo `python, fintech, remote…` en el campo de etiquetas): mantén las
  comas, porque el campo separa por comas. Las palabras se pueden traducir: `python, fintech, remoto…`.

## Marcadores y etiquetas

- `{{placeholder}}` se copia tal cual, sin cambiar el nombre. Puedes moverlo para que la frase suene natural.
- `<b>…</b>`, `<guide>…</guide>`, `<1>…</1>` se conservan; solo se traduce el texto entre ellas.
- `<person/>`, `<agency/>`, `<route/>` y demás etiquetas que se cierran solas son enlaces o contenido que inserta la
  app: se conservan y se pueden mover.
- Los datos del usuario (empresas, personas, puestos, etapas personalizadas, etiquetas) no se traducen ni se escriben
  en el texto traducido.
- **Sin artículo delante de nombres que pone la app:** *en {{company}}*, *de {{company}}*, *con {{name}}*, no *la
  {{company}}*: no sabemos su género ni su número.
- **Etapas dentro de una frase:** `{{stage}}`, `{{what}}`, `{{to}}` y similares, que se muestran como nombre de etapa,
  van entre comillas “” en medio de una frase: *Mover a “{{stage}}”*, *Marcar {{company}} como “{{stage}}”*. En
  etiquetas cortas hechas solo de marcadores y separadores (`{{stage}} · ronda {{round}}`, `{{from}} → {{to}}`) se
  dejan sin comillas.

## Plurales

El español tiene las formas `_one`, `_many` y `_other`. Traduce las tres. `_many` se usa para números redondos grandes
("1 millón de días") y casi siempre repite el texto de `_other`. Haz concordar todo con el número: `"{{count}} día"` /
`"{{count}} días"`, `"{{count}} postulación activa"` / `"{{count}} postulaciones activas"`. Si `_one` en inglés no
lleva `{{count}}` (*a day*), puedes escribir *un día* o *1 día*, lo que suene más natural en esa pantalla.

## Fechas, horas y montos

`{{date}}`, `{{when}}`, `{{at}}`, `{{amount}}`, `{{rate}}` y `{{size}}` los formatea la app según la variante elegida
(por ejemplo "12 de oct de 2026", "$85,000" o "85.000 €"). **No agregues "de", nombres de mes, símbolos de moneda
ni separadores de miles**; traduce solo el texto alrededor. Como las fechas empiezan con un número, usa *el*:
`"Applied on {{date}}"` → `"Enviada el {{date}}"`, `"Reply by {{date}}"` → `"Responder antes del {{date}}"`. Los
montos: no pongas *unos* ni *unas* delante de `{{amount}}`, porque la moneda puede ser femenina (*libras*): "about
{{amount}}" → *cerca de {{amount}}*. `"{{rate}} a day"` → `"{{rate}} al día"`, `"{{amount}} a year"` →
`"{{amount}} al año"`. El salario se registra anual (no se modelan las 14 pagas de España ni el aguinaldo de México); no lo menciones en la interfaz salvo
que el inglés lo haga.

**Tiempo relativo** (`common.time`): *hoy*, *ayer*, *mañana*, *hace {{count}} días*, *en {{count}} días*, *hace
{{count}} semanas*, *hace {{count}} meses*, *vence hoy*, *vencido hace {{count}} días*, *desde hace {{count}} días*,
*desde hoy*. En minúscula, porque van dentro de otras frases.

**Mayúsculas por CSS.** Algunos títulos y marcas se pasan a mayúsculas con CSS. No lo compenses en la traducción.

**Comandos y código.** Los comandos entre comillas invertidas (`jat init`, `uv run jat serve`), nombres de archivo,
`config.toml`, `schema`, `git`, `API` y `Markdown` se dejan como están.

**Nombres de ejemplo.** Los nombres ficticios de empresas y personas (Contoso, Northwind Talent, Riley Chen, Alex
Morgan) se dejan en inglés. Las frases de ejemplo sí se traducen.

**Palabras que se quedan en inglés**, porque así las dicen los desarrolladores hispanohablantes: *Markdown*, *API*,
*git*, *schema*, *IR35*, *CV*, *feedback*, *fintech*, *pair programming*, *ghosting*, *local-first*, *stack*. El resto
se traduce. En particular, *offer* es *oferta*, *take-home* se traduce (ver la tabla) y no se escribe *JD*.

**Longitud.** El español ocupa cerca de un 25 % más que el inglés. Entre dos traducciones correctas, elige la más
corta, sobre todo en botones, columnas del tablero, pestañas y menús.

## Glosario

| English | Español | Notas |
|---|---|---|
| Job Application Tracker | Job Application Tracker | Nombre del producto: no se traduce. Para describirlo en una frase: *tu seguimiento de postulaciones* |
| application | postulación | La ficha de una búsqueda en una empresa. España: *candidatura*. *New application* → *Agregar postulación*; la página *Applications* → *Postulaciones* |
| apply / applied (verb) | postularse / te postulaste | España: *presentar candidatura*. *Applied on* (campo) → *Fecha de envío*; *How did you apply?* → *¿Cómo te postulaste?* No uses *aplicar* (anglicismo) |
| role | puesto | Un puesto en una empresa; puede existir antes de postularse. La página *Roles* → *Puestos*. No *rol* (eso es *As*, abajo) ni *vacante* |
| job title (of a role or an application) | nombre del puesto | El de un contacto es su *cargo* |
| job title (of a person) | cargo | El de un reclutador o entrevistador en su empresa o agencia |
| mobile (phone) | celular | En España, *móvil* |
| job ad / job ad link | anuncio del puesto / enlace al anuncio | Nunca *oferta de empleo*: *oferta* es la oferta que te hacen (offer) |
| job description | descripción del puesto | No *JD* |
| company | empresa | No *compañía* |
| agency | agencia | Agencia de reclutamiento. Eliminada: *(eliminada)* |
| recruiter | reclutador | Masculino genérico; incluye a los de agencia y a los internos. La página *Recruiters* → *Reclutadores*. España también dice *headhunter*; usa *reclutador* |
| Recruiter (agency) (relation) | Reclutador de agencia | Relación de un contacto con una postulación |
| Internal recruiter / talent | Reclutador interno / Talento | |
| in-house recruiter | reclutador interno | |
| hiring manager | responsable de contratación | Invariable en género. No *gerente de contratación* (en España *gerente* suena a dirección general) |
| interviewer | entrevistador | Masculino genérico |
| referrer | referente | Invariable. En frases: *quien te refirió* |
| person / people / contact | persona / personas / contacto | Grupo del menú *People and companies* → *Personas y empresas*; *New person* → *Agregar persona*; *Unknown contact* → *Contacto desconocido*; sin empresa: *Empresa desconocida* (no un "?" suelto) |
| route | canal | Cómo llegó la postulación. *Any route* → *Cualquier canal*. En los filtros estrechos de Postulaciones: *Canal: todos* y *Agencia: todas* |
| Direct (route label) | Directo | Etiqueta corta de listas y tarjetas (concuerda con *canal*) |
| Directly / Applied directly | Directamente / Postulación directa | En formularios y frases. *Directly, via <person/> at <company/>* → *Directamente, con <person/>, de <company/>, como contacto* |
| Through a recruiter / Through an agency | A través de un reclutador / A través de una agencia | *Through <person/> at <agency/>* → *A través de <person/>, de <agency/>* |
| Recruiter / Agency (route label) | Reclutador / Agencia | Valores del canal en filtros y listas |
| Referral | Referido | España: *Recomendación*. Usa *Referido* en listas y filtros, y *Por referido* como respuesta a *¿Cómo te postulaste?* |
| stage | etapa | *All stages* → *Todas las etapas*; *Show closed stages* → *Mostrar etapas cerradas* |
| closed (stage) | cerrada | Concuerda con *postulación* |
| active | activa | *Active applications by stage* → *Postulaciones activas por etapa* |
| Interested (stage, role action) | Me interesa | Invariable; no *Interesado* (marcaría el género del usuario) |
| Applied (stage, role status) | Postulación enviada | No *Aplicado*. No se acorta: las insignias largas pasan a otra línea |
| Screen (stage) | Filtro | El primer contacto o llamada de filtro |
| Interviewing (stage) | Entrevistas | |
| Final (stage) | Final | La ronda final |
| Offer (stage) | Oferta | |
| Accepted | Aceptada | La oferta que aceptaste |
| Declined | Declinada | Tú rechazaste la oferta. Debe distinguirse de *Rejected* |
| Rejected | Rechazada | La empresa te rechazó |
| Withdrawn | Retirada | Tú retiraste la postulación |
| Ghosted | Ghosting | Se deja en inglés, como lo dicen los desarrolladores en ambas regiones. Para una persona: *(hizo ghosting)*; *Not a ghost* → *No hubo ghosting*. No *Desaparecido* (connotación grave en Latinoamérica) ni *Sin respuesta* (choca con *Esperando respuesta*) |
| Not interested (person mark) | Sin interés | |
| round | ronda | Con número: *Ronda {{round}}* (*Ronda {{round}} · {{what}}*). *Add round {{round}}* → *Agregar ronda {{round}}* |
| No round yet | Sin rondas aún | |
| interview | entrevista | |
| interview kinds: Technical / Coding task / System design / Pairing / Behavioural / Onsite / Hiring manager | Técnica / Ejercicio de código / Diseño de sistemas / Pair programming / Conductual / En la oficina / Con responsable de contratación | *Screen* y *Final* como las etapas (*Filtro*, *Final*). *Onsite* (tipo) es distinto de *In person* (formato) |
| format: Video call / Phone / In person / Take-home | Videollamada / Teléfono / Presencial / Para hacer en casa | *Take-home* se traduce: *take-home* casi no se usa en español, y *prueba técnica* se confundiría con *Técnica* y *Ejercicio de código*. En frases: *prueba para hacer en casa* |
| call | llamada | *Calls and meetings* → *Llamadas y reuniones*; *Book a call* → *Programar llamada* (LatAm también *agendar*; *programar* se entiende en todas partes); *Log call* → *Registrar llamada* |
| meeting | reunión | |
| a call's notes (its "How did it go?" text) | observaciones | No *notas* (esa es la función de notas en Markdown). *Delete this call and its notes?* → *¿Eliminar esta llamada y sus observaciones?* |
| Join link / Meeting link | Enlace para unirse / Enlace de la reunión | *link* → *enlace* siempre |
| booked / not booked yet | programada / sin programar | |
| Happened / Didn't happen | Se hizo / No se hizo | También el botón *Done* de una ronda en Hoy. El estado de la ronda sigue siendo *Hecha* |
| Reschedule / Rescheduled | Reprogramar / Reprogramada | |
| Needs a new time | Falta nueva fecha | |
| who needed the change: you / they / you both / not down to either of you | Por tu parte / Por la otra parte / Por ambas partes / Por ninguna de las partes | Para reprogramaciones y *Needs a new time*. No *Tú necesitabas…*: suena a reproche. Como opción que elige la persona (*Me*): *Por mi parte*. Dentro de una frase se nombra el cambio: *falta nueva fecha (el cambio fue por tu parte)*, porque *falta nueva fecha (por tu parte)* se lee como que aún la debes; *neither* → *el cambio no se debió a ninguna de las partes* |
| No figures yet (an offer without pay) | Sin cifras aún | |
| Set new time (button) | Fijar nueva fecha | Usa la misma expresión cuando otro texto mencione este botón |
| version label (a version's name, e.g. v3 (fintech)) | nombre de la versión | No *etiqueta* (eso es *tag*). El campo *Version* sigue siendo *Versión* |
| Record as sent (a document version) | Marcar como enviado | En botón, título del diálogo y ayudas |
| general note (attached to nothing) | nota general | En la ayuda del editor y en el filtro de *Notas* (*Solo notas generales*) |
| Write / Preview (Markdown editor tabs) | Escribir / Vista previa | *Write* no es *Editar*, que es para botones y títulos de edición |
| Debrief | Conclusiones | Notas que escribes después de una entrevista |
| Prep | Preparación | |
| Questions asked | Preguntas que te hicieron | |
| Awaiting outcome | Esperando resultado | |
| How did it go? | ¿Cómo te fue? | Sirve tras llamadas, reuniones y entrevistas, y como encabezado en *Hoy*. La ayuda de *Conclusiones* habla de cómo fue la entrevista, no de si la pasaste |
| offer | oferta | *Add offer* → *Agregar oferta* |
| Deciding (offer status) | Decidiendo | |
| revised offer | oferta revisada | |
| Earlier offer (replaced by a revised one) | Oferta anterior | |
| Received (the date an offer came in) | Fecha de recepción | Mismo patrón que *Fecha de envío* |
| Length (a contract's or fixed term's) | Duración | En el formulario *Duración (meses)*; el valor *{{count}} meses* |
| Notes (an offer's own text field) | Observaciones | No *notas* (función de notas en Markdown) |
| Offers to answer | Ofertas por responder | |
| Reply by | Plazo para responder | *Reply by {{date}}* → *Responder antes del {{date}}*. *Reply was due {{date}}* → *El plazo venció el {{date}}* |
| salary / base salary / day rate | salario / salario base / tarifa diaria | *{{rate}} a day* → *{{rate}} al día*; *{{amount}} a year* → *{{amount}} al año*. No *sueldo* (más coloquial) |
| pay (what a job pays: a salary or a day rate) | remuneración | No *pago* (un pago es una transferencia) |
| bonus / equity / employer pension / holiday / benefits | bono / acciones / aporte del empleador a la pensión / vacaciones / beneficios | España: *bonus*, *aportación a la pensión*. México: *prestaciones* para *benefits*; usa *beneficios* |
| Worth a year | Valor anual | |
| Start date | Fecha de inicio | |
| Permanent / Contract / Fixed term | Indefinido / Independiente / Plazo fijo | *Contract* es trabajo como contratista por tarifa diaria (España: *autónomo*). *Fixed term* es contrato a plazo fijo (España: *temporal*) |
| IR35 / Outside / Inside | IR35 / Fuera de IR35 / Dentro de IR35 | Norma fiscal británica: no se traduce. Bajo una etiqueta que ya dice IR35, solo *Fuera / Dentro / Desconocido*. La opción *Not sure* → *No lo sé* (no *No estoy seguro*, que marca género) |
| Remote / Hybrid / In office | Remoto / Híbrido / Presencial | En minúscula donde el inglés va en minúscula (`line.workModes`) |
| track | llevar el control | Registrar la búsqueda. No *seguimiento* (eso es *follow up*) |
| follow up | seguimiento / dar seguimiento | España: *hacer seguimiento*. *Follow up on {{date}}* → *Seguimiento el {{date}}*; *Remind me to follow up* → *Recordarme dar seguimiento*. En el grupo de seguimientos, *due {{date}}* también es *Seguimiento el {{date}}*: es una fecha prevista, no un vencimiento. Como título de grupo en Hoy: *Seguimientos*. El botón que fija la fecha: *Programar seguimiento…* |
| chase / chased | insistir / insististe | Volver a escribir cuando no responden. *time to chase* → *hora de insistir*; *{{count}} to chase* → *{{count}} por insistir*; *chased on {{date}}* → *insististe el {{date}}*. Botón *Chased* → *Ya insistí* (*Insistí* solo también es imperativo de *vos*) |
| Needs chasing | Hay que insistir | Filtro y marca; distinto de *seguimiento* |
| Snooze / Snoozed until | Posponer / Pospuesta hasta | Lo que se pospone es la postulación |
| Gone quiet / stale | Sin movimiento | |
| reply to read / Replies to read | respuesta por leer / Respuestas por leer | Marca en listas y tarjetas |
| They've replied | Te respondieron | |
| Read it | Ya la leí | |
| I've replied, waiting | Ya respondí, esperando | |
| Heard back | Hubo respuesta | Distinto de *They've replied* (*Te respondieron*), que es la marca de respuesta por leer |
| Waiting to hear back | Esperando respuesta | |
| Waiting on them | Les toca a ellos | Grupo de *Hoy*; pareja de *Te toca* |
| Usually replies within {{count}} working days | Suele responder en {{count}} días hábiles | España dice *laborables*; *hábiles* se entiende en ambas |
| archived / archive | archivada / archivar | Ocultar sin borrar |
| Delete vs Remove vs Archive | Eliminar / Quitar / Archivar | *Eliminar* borra para siempre; *Quitar* solo deshace un vínculo; *Archivar* oculta y se puede deshacer |
| Merge | Combinar | Unir dos personas o empresas duplicadas. *Merge into {{name}}* → *Combinar en la ficha de {{name}}*, no *con*: la otra ficha se elimina y el texto debe decir cuál queda |
| Favourite / star | favorito | *Mark as a favourite* → *Marcar como favorito* |
| Pass (on a role) / Passed | Descartar / Descartado | Distinto de *Retirada*. *Reconsider* → *Reconsiderar* |
| pitch / pitched (a recruiter putting a role to you) | proponer / propuesto | *{{person}} pitched {{role}} at {{company}}* → *{{person}} te propuso {{role}} en {{company}}*; *Roles pitched or passed* → *Puestos propuestos o descartados*; *Roles through <agency>* → *Puestos propuestos por {{name}}*; *from {{person}}* (bajo un puesto) → *propuesto por {{person}}*, no *de {{person}}* |
| the role's person (who told you about it) | el contacto del puesto | No *la persona del puesto*: parece quien lo ocupa |
| on the role (a change made on the role's record) | (cambio hecho en el puesto) | En la cronología de una postulación |
| brief | el enunciado de una prueba / un resumen que te hayan enviado | De una prueba técnica / de un puesto. Nunca *un enunciado* a secas |
| To decide / Roles to decide | Por decidir / Puestos por decidir | |
| board | tablero | *A column per interview round* → *Una columna por ronda de entrevistas* |
| list | lista | |
| column | columna | Lector de pantalla: *{{title}} column* → *columna {{title}}* |
| card | tarjeta | |
| quick view | vista rápida | El panel lateral |
| Open full page | Abrir página completa | |
| Move to… / Undo last move / Usual next | Mover a… / Deshacer último movimiento / Siguiente habitual | |
| timeline | cronología | Nombre de la página y de la tarjeta. Más corto que *línea de tiempo* y se entiende en ambas regiones |
| Lanes (timeline view) | Carriles | |
| Log activity | Registrar actividad | Tipos: llamada, correo, mensaje, nota |
| email / message | correo / mensaje | *correo electrónico* solo en etiquetas de campo donde haga falta. *Log email* → *Registrar correo* |
| to-do | pendiente | *Add a to-do* → *Agregar pendiente*; *tick off* → *marcar como hecho*. España diría *tarea*; *pendiente* se entiende en ambas |
| note | nota | Las notas en Markdown |
| document | documento | *Documents sent* → *Documentos enviados* |
| CV | CV | Se entiende en todas partes. En Colombia *hoja de vida*, en otros países *currículum*; usa *CV* |
| cover letter | carta de presentación | |
| version | versión | *v{{number}}* se deja igual |
| file / upload / link | archivo / subir / enlace | No *fichero* ni *link* |
| export / import | exportar / importar | |
| tag | etiqueta | |
| Today (page, nav) | Hoy | Igual que el *hoy* relativo, pero con mayúscula como nombre de página |
| Your move | Te toca | Grupo de *Hoy* |
| Coming up | Próximos | Grupo y estado de una ronda. No *Próximamente* (eso es *Coming soon*) |
| Recent activity / Last activity | Actividad reciente / Última actividad | |
| At a glance | Resumen | |
| Key dates | Fechas clave | |
| Needs attention / All caught up | Requiere atención / Todo al día | |
| Due {{when}} / overdue | Vence {{when}} / vencido | Fecha límite. Con fecha: *Vence el {{date}}* |
| Insights | Análisis | Nombre de la página |
| Review (the menu heading over Insights and Timeline) | Retrospectiva | Mirar hacia atrás en la búsqueda, no *revisar* algo pendiente |
| this machine / this computer | este equipo | Neutro en ambas regiones (LatAm *computadora*, España *ordenador*) |
| for {{count}} days (how long a state has lasted) / since today | desde hace {{count}} días / desde hoy | |
| Rejection feedback | Feedback del rechazo | *feedback* se usa así en el sector, en ambas regiones |
| Details | Detalles | |
| Search / Search everything | Buscar / Buscar en todo | |
| How it works | Cómo funciona | |
| Getting started | Primeros pasos | |
| Local-first | Local-first | Se deja en inglés. En frase: *tus datos se quedan en este equipo* |
| Download a backup | Descargar copia de seguridad | LatAm también dice *respaldo*; *copia de seguridad* es lo que usan Windows y macOS en ambas regiones |
| Connected / API offline | Conectado / API sin conexión | |
| Language / dark mode / light mode | Idioma / modo oscuro / modo claro | Las variantes del menú: *Español (Latinoamérica)*, *Español (España)* |
| (draft) | (borrador) | |
| Coming soon | Próximamente | |
| Optional / (optional) | Opcional / (opcional) | |
| Not yet / Not set / No date | Todavía no / Sin definir / Sin fecha | En un campo de fecha vacío, nombra lo que falta: el de *Fecha de envío* dice *Aún sin enviar* |
| move along (a card advancing through rounds) | avanzar | *avanza con ella* |
| View (List/Board switch) | Vista | El control que alterna *Lista* y *Tablero* |
| Picked up / drop (keyboard drag-and-drop) | tomada / soltar | Lector de pantalla: *Tomaste {{card}}.*, *Presiona Espacio para soltarla.*, *Soltaste {{card}}.* |
| Sent on | Fecha de envío | En una línea con fecha: *enviado el {{date}}*; si el género del documento varía, *se envió el {{date}}* |
| As (relation of a contact to an application) | Rol | Etiqueta del selector de relación (*Entrevistador*, *Responsable de contratación*, *Reclutador de agencia*…). Por eso *role* (el trabajo) es *puesto* y nunca *rol* |
| The whole picture (Insights tab and section) | Panorama completo | Pestaña y título de sección de *Análisis*. No *Resumen* (eso es *At a glance*) |
| Sankey diagram | diagrama de Sankey | Lector de pantalla: *Diagrama de Sankey de {{count}} postulaciones…* |
| flow (a band in a Sankey diagram) | flujo | *Pasa el cursor sobre una etapa o un flujo para ver los números* |
| rejection (counted) | rechazo | *{{count}} rechazos en total*. La etapa sigue siendo *Rechazada* |
| Screen or interview (Insights measure) | Filtro o entrevista | Columna, medida y textos de ayuda, a partir de la etapa *Filtro* |
| How sure (confidence range for a rate) | Confianza | Columna y ayuda. El intervalo, con el espaciado del inglés: *probablemente entre {{low}}% y {{high}}% (intervalo del 95%)* |
| snapshot (automatic git backup of the data folder) | instantánea | Errores de respaldo: *Falló la instantánea*, *Instantáneas desactivadas*. Distinto de *Descargar copia de seguridad* |
| data repo (the data folder as a git repository) | repositorio de datos | *el historial de git de tu repositorio de datos*. La carpeta en sí: *carpeta de datos* |
| data folder / data directory | carpeta de datos | |
