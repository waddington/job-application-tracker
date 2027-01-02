<div align="center">

<img src="docs/screenshots/es/readme-hero.svg" width="100%" alt="Job Application Tracker: postulaciones, entrevistas y reclutadores, en orden. Un reclutador te propuso un puesto, te postulaste y se programó una entrevista. Una app para tu búsqueda de trabajo que corre en tu propio equipo. Sin IA. Sin nube. Sin cuenta. Sin rastreo.">

# 🎯 Job Application Tracker

[English](README.md) · [简体中文](README.zh-CN.md) · Español · [Русский](README.ru.md)

**Lleva el control de tus postulaciones de trabajo en tu propio equipo. Hecho para quienes desarrollan software.<br>
Sin IA. Sin nube. Sin cuenta. Sin rastreo.**

💻 Corre en **Windows**, **macOS** y **Linux**

Tablero Kanban, CRM de reclutadores, rondas de entrevistas, recordatorios de seguimiento, ofertas lado a lado y un
diagrama de Sankey de toda tu búsqueda. Tus datos viven en una carpeta de tu propio disco, con copias de seguridad
automáticas en git si las quieres.

[![Sitio web](https://img.shields.io/badge/sitio%20web-waddington.github.io-d9480f)](https://waddington.github.io/job-application-tracker/)
[![Licencia: Apache 2.0](https://img.shields.io/badge/Licencia-Apache_2.0-blue.svg)](LICENSE)
![Estado: en uso diario](https://img.shields.io/badge/estado-en%20uso%20diario-brightgreen)
![Cuenta: ninguna](https://img.shields.io/badge/cuenta-ninguna-brightgreen)
![Telemetría: ninguna](https://img.shields.io/badge/telemetr%C3%ADa-ninguna-brightgreen)
![IA: ninguna](https://img.shields.io/badge/IA-ninguna-brightgreen)
![Linux, macOS y Windows](https://img.shields.io/badge/corre%20en-Linux%20%7C%20macOS%20%7C%20Windows-555)

🔒 Corre en localhost · 🗂️ SQLite + JSONL y Markdown en texto plano · 🔁 Instantáneas automáticas en git · 📦 Apache-2.0

**[🌐 Sitio web (en inglés)](https://waddington.github.io/job-application-tracker/) · [📖 Guía de uso (en inglés)](docs/guide/README.md) · [🚀 Primeros pasos](#-primeros-pasos) · [🤝 Contribuir](CONTRIBUTING.md)**

⭐ **Si prefieres que tu búsqueda de trabajo no viva en la nube de alguien más, dale una estrella al repo. Ayuda a que
otras personas lo encuentren.**

</div>

---

## ¿Qué es?

**Job Application Tracker** es una app web de código abierto que corre en tu propio equipo y sirve para organizar tu
búsqueda de trabajo. Guarda tus datos en una carpeta que controlas tú. Está pensada para cómo se contrata de verdad en
tecnología:

- 🧑‍💼 **Los reclutadores te envían varios puestos.** Registra a cada reclutador y agencia, sus datos de contacto y tus
  llamadas con ellos. Anota los puestos que te proponen y luego postúlate, márcalos como de interés o descártalos, y
  ve todos los puestos en los que te presentaron.
- 🔀 **Los procesos tienen muchas etapas y son desordenados.** Filtro → entrevista técnica → prueba para hacer en casa →
  final → oferta. Las etapas se pueden configurar y cada cambio queda con su fecha y hora.
- 📝 **Los detalles están por todas partes.** Notas de llamadas, entrevistas y puestos, enlaces a Google Docs, PDF,
  correos exportados y el CV y la carta de presentación exactos que enviaste: todo en un solo lugar.
- ⏰ **De pronto, silencio.** La página de inicio, *Hoy*, lo ordena todo según lo que te toca hacer: *Te toca*
  (respuestas por leer, seguimientos, tus pendientes), lo que viene y de quién esperas respuesta, incluidas las
  postulaciones estancadas. Una *cronología* muestra todo lo que pasó, con cada empresa y persona.
- 📊 **Quieres saber qué está funcionando.** Un diagrama de Sankey muestra a dónde van tus postulaciones, con la
  conversión y el tiempo de cada etapa, los resultados directos frente a los de reclutadores y los números de cada
  reclutador y agencia.

<img src="docs/screenshots/es/readme-stages.svg" width="100%" alt="Cómo avanza una postulación: Me interesa, Postulación enviada, Filtro, Entrevistas, Final, Oferta, Aceptada; o termina rechazada, retirada, con la oferta declinada o en ghosting. De cualquier etapa a cualquier otra, cada movimiento con fecha y hora, y se puede deshacer.">

## 🔒 Tuyo, y solo tuyo

- **Sin IA.** Nada lee, resume, califica ni sube tus notas, CV o correos.
- **Sin nube ni cuenta.** Corre en `localhost`. No tenemos ningún servidor al que vayan tus datos ni hay que
  registrarse en nada.
- **Sin rastreo.** Sin telemetría ni analíticas. La app nunca envía correos, nunca contacta a nadie y nunca se conecta
  a la web.
- **Tus archivos, en formatos abiertos.** Una carpeta fuera del código: una base de datos SQLite más una exportación en
  texto plano (JSON Lines y notas en Markdown) que puedes leer sin la app.
- **Copias de seguridad sencillas.** Convierte la carpeta en un repositorio git y cada cambio se guarda solo en una
  instantánea; `jat push` la envía a tu propio remoto privado. O descarga una copia de seguridad desde la app, o usa
  `jat archive`, para tener un solo zip.
- **Sin scraping.** Lleva el control de las postulaciones que haces *tú*; no es un buscador de empleo.

<img src="docs/screenshots/es/readme-data.svg" width="100%" alt="Dónde viven tus datos: tu navegador habla con la app en 127.0.0.1, que lo guarda todo en tu carpeta (tracker.sqlite3, export/*.jsonl, notes/*.md, files/), todo en tu equipo; jat push lo copia a tu remoto privado, solo si tú quieres.">

## 📸 Capturas de pantalla

*Todos los nombres y empresas son datos de demostración inventados (`scripts/seed_demo.py --lang es`).*

![Un recorrido rápido: la página de inicio, a quién insistirle, el tablero Kanban, un reclutador con sus llamadas y los puestos que propuso, la página de un puesto, ofertas lado a lado, el diagrama de Sankey, la cronología y la búsqueda](docs/screenshots/es/demo.gif)

**Hoy, la página de inicio:** lo que te toca, lo que viene y de quién esperas respuesta.

![Hoy: postulaciones activas, entrevistas y ofertas en una línea con las etapas; lo que te toca, con respuestas por leer, ofertas, una llamada por marcar y pendientes; lo que viene; y de quién esperas respuesta](docs/screenshots/es/overview.png)

<table>
<tr>
<td width="50%"><b>Tablero</b>: arrastra entre etapas y ve qué quedó sin movimiento<br><img src="docs/screenshots/es/board.png" width="100%" alt="Tablero Kanban de postulaciones por etapa, con la ronda de entrevistas de cada una"></td>
<td width="50%"><b>Análisis</b>: toda tu búsqueda en una sola imagen<br><img src="docs/screenshots/es/insights.png" width="100%" alt="Diagrama de Sankey de toda una búsqueda de trabajo: puestos de reclutadores, por referido o encontrados por cuenta propia, que pasan por las etapas hasta una oferta, un rechazo, una retirada o el ghosting, o que siguen en espera"></td>
</tr>
</table>

<details>
<summary><b>Más capturas</b>: de quién esperas respuesta, la página de un reclutador, puestos, la cronología, una postulación, análisis, comparación de CV, ofertas y búsqueda</summary>

**De quién esperas respuesta.** A quién le respondiste y de quién esperas algo (en rojo cuando pasó más tiempo del que
permite la etapa, con lo que suele tardar cada persona), y las postulaciones sin movimiento. Anota que
respondieron, da seguimiento, pospón o marca como ghosting en un clic.

![De quién esperas respuesta: tres personas, una en rojo porque ya es hora de insistir y un reclutador que tarda más de lo habitual, y dos postulaciones sin movimiento; la tarjeta bajo el cursor muestra sus botones](docs/screenshots/es/next-actions.png)

**Reclutadores, sus llamadas y los puestos que proponen.** Programa una llamada con sus temas, anota cómo te fue, agrega
los puestos que mencionaron y luego postúlate, márcalos como de interés o descártalos. Cada persona tiene una página
así, y su botón de **cronología** muestra sus llamadas, propuestas, postulaciones y notas a lo largo del tiempo.

![La página de un reclutador: cómo van las cosas y cuánto suele tardar en responder, los botones de cronología, editar y combinar, una videollamada programada con sus temas, una llamada pasada con los tres puestos que surgieron y los puestos que mencionó](docs/screenshots/es/person.png)

**Puestos por decidir.** Todo a lo que podrías postularte, antes de hacerlo. Al postularte se crea la postulación a
través de quien te propuso el puesto; marcarlo como de interés lo sigue sin postularte aún; descartarlo guarda tu
motivo. Cada puesto tiene su propia página: suelta ahí la descripción del puesto y lo acompañará hasta tu postulación.

![Puestos por decidir: tres puestos propuestos con su origen, la remuneración cuando se sabe y botones para postularte, marcar interés o descartar](docs/screenshots/es/roles.png)

![La página de un puesto: remuneración y condiciones, el reclutador y la llamada de donde vino, notas, pendientes, archivos y enlaces](docs/screenshots/es/role.png)

**Cronología de todo.** Llamadas, puestos propuestos y descartados, cambios de etapa, mensajes, entrevistas, ofertas y
notas, en una lista por día o en carriles a lo largo del tiempo: una fila por puesto, para leer cada uno desde la
llamada en que surgió hasta su desenlace.

![La cronología en carriles: una fila por puesto, con puntos para llamadas, propuestas, cambios de etapa, entrevistas y ofertas](docs/screenshots/es/timeline.png)

**Todo sobre una postulación en un solo lugar.** Un resumen dice qué necesita y hace cuánto pasaron las cosas (12 días
sin actividad, enviada hace 3 semanas). Debajo: las rondas de entrevistas con tus propias palabras (“Ronda 3 · Prueba de
diseño de sistemas”), la versión del CV que enviaste, notas en Markdown, enlaces, archivos y correos exportados, y todo
el historial con fecha y hora.

![La página de una postulación: un resumen (lo que viene y las fechas clave), y luego las rondas de entrevistas, el CV enviado, notas, enlaces y archivos](docs/screenshots/es/application.png)

**Conversión, tiempo en cada etapa, directo o con reclutador, y resultados por reclutador.** En qué etapas te atascas,
si te va mejor con agencias o postulándote directo, y qué reclutadores envían puestos que llegan a algo.

![Conversión y tiempo mediano etapa por etapa, resultados directos o con reclutador y resultados por reclutador](docs/screenshots/es/insights-stats.png)

**Conversaciones con reclutadores: lo que pasa antes de una postulación.** Las llamadas hechas, los puestos que propuso
cada reclutador, a cuáles te postulaste o cuáles descartaste (y por qué), y a dónde llegaron las postulaciones, en
números, en un diagrama de Sankey y en una tabla por persona o agencia.

![Conversaciones con reclutadores: llamadas hechas, puestos propuestos, a cuáles te postulaste y cuáles descartaste, un diagrama de Sankey de a dónde van los puestos propuestos, quién los propone y por qué los descartaste](docs/screenshots/es/conversations.png)

**¿Qué CV funciona mejor?** Una prueba A/B de tus versiones de CV y carta de presentación: con cuántas hubo respuesta,
cuántas llegaron a un filtro, una entrevista o una oferta, y qué tan seguro es cada número. Elige dos para comparar y te
dice si la diferencia probablemente es real o podría ser azar. ¿Adjuntaste tu CV como archivo suelto a postulaciones,
puestos o reclutadores? Detecta los que son idénticos y convierte cada uno en una versión.

![CV comparados: las postulaciones enviadas con cada versión, las que tuvieron respuesta, los filtros o entrevistas con un intervalo del 95%, las ofertas y el tiempo típico de respuesta, y una comparación de dos versiones que dice si la diferencia podría ser azar](docs/screenshots/es/cv-insights.png)

<table>
<tr>
<td width="50%"><b>Lista de postulaciones</b> con filtros por canal, etapa, ronda y tiempo sin actividad<br><img src="docs/screenshots/es/list.png" width="100%" alt="Lista de postulaciones con filtros"></td>
<td width="50%"><b>CRM de reclutadores</b>: agencias, reclutadores y todas las formas de contactarlos<br><img src="docs/screenshots/es/recruiters.png" width="100%" alt="Reclutadores en tarjetas, de la A a la Z, con su agencia y sus datos de contacto"></td>
</tr>
<tr>
<td width="50%"><b>Versiones de CV y carta de presentación</b>, y a dónde enviaste cada una<br><img src="docs/screenshots/es/documents.png" width="100%" alt="Documentos en tarjetas: un CV con dos versiones, una carta de presentación, un portafolio y los archivos de CV que adjuntaste"></td>
<td width="50%"><b>Ofertas lado a lado</b>: un paquete salarial frente a una tarifa diaria por contrato, con el valor anual primero<br><img src="docs/screenshots/es/offers.png" width="100%" alt="Dos ofertas comparadas: un paquete salarial por contrato indefinido y una tarifa diaria por contrato"></td>
</tr>
<tr>
<td width="50%"><b>Búsqueda en todo</b> (presiona <kbd>/</kbd>): postulaciones, personas, notas, conclusiones, llamadas y correos<br><img src="docs/screenshots/es/search.png" width="100%" alt="Resultados de búsqueda de Lucía: una persona, una nota, entradas de la cronología, postulaciones y un enlace"></td>
<td width="50%"></td>
</tr>
</table>

</details>

## ✨ Funciones

Versión 1.0: lista y en uso diario en una búsqueda de trabajo real. Consulta los [cambios](CHANGELOG.md), las
[versiones publicadas](https://github.com/waddington/job-application-tracker/releases) y la
[guía de uso](docs/guide/README.md) (todo en inglés).

- 📋 **Control y seguimiento:** cada postulación en una lista o un tablero, y a quién insistirle hoy.
- 💻 **Entrevistas:** rondas, pruebas para hacer en casa, preparación y conclusiones, en un calendario.
- 🧑‍💼 **Reclutadores y personas:** llamadas, los puestos que propusieron y cuánto tardan en responder.
- 📝 **Notas y archivos:** notas en Markdown, enlaces, correos y cada versión del CV que enviaste.
- 📊 **Análisis:** a dónde va tu búsqueda, qué CV funciona y qué reclutadores cumplen.
- 💷 **Ofertas:** salarios y tarifas diarias lado a lado, con lo que vale cada una al año.
- 🔒 **Privado y con respaldo:** tu propia carpeta, instantáneas en git y un zip en un clic.
- 🌐 **En tu idioma:** español, inglés, Русский y 简体中文.

<details>
<summary><b>Todas las funciones</b>, en detalle</summary>

| | Función |
|---|---|
| 📋 | **Lista de postulaciones** con búsqueda (empresa, puesto, reclutador) y filtros (etapa, canal, agencia, “Hay que insistir”, archivadas) |
| 🗂️ | **Tablero Kanban**: arrastra postulaciones entre cualquier etapa y otra, con las siguientes etapas habituales resaltadas |
| 🔁 | **Flujo flexible**: pasa de cualquier etapa a cualquier otra (o activa transiciones permitidas al estilo de Jira), con todo el historial con fecha y hora, y se puede deshacer |
| 💬 | **Feedback del rechazo**: al mover a Rechazada te pregunta qué te dijeron (opcional); queda en la postulación tal como lo escribiste y se puede editar después, y todo está reunido en la pestaña *Rechazos* de Análisis, lo más reciente primero, junto con la ronda tras la que llegó cada rechazo (por ejemplo, 4 de 6 tras un ejercicio de código) |
| 🧑‍💼 | **CRM de reclutadores**: agencias, reclutadores, varios datos de contacto y todos los puestos que enviaron |
| 🪪 | **Páginas de personas**: una página por persona (reclutador de agencia o interno, responsable de contratación…) con sus datos de contacto, llamadas, los puestos que mencionó, notas y todas las postulaciones en las que participa; una sola persona por dirección de correo y perfil de LinkedIn, y puedes **combinar** dos registros de la misma persona en un clic |
| 🗑️ | **Cambia el nombre o elimina** empresas, puestos, agencias, personas y postulaciones (o archívalos) |
| ⚠️ | **Aviso de postulación duplicada**: entérate antes de que dos agencias te presenten al mismo puesto |
| 📝 | **Notas en Markdown** en postulaciones, empresas, agencias y personas, además de notas generales: archivos `.md` reales que puedes editar donde quieras |
| 🔗 | **Enlaces** en postulaciones, empresas y agencias: anuncios, Google Docs, repositorios de ejercicios, con iconos y títulos predeterminados |
| 📎 | **Archivos y correos**: suelta PDF, imágenes o correos exportados (`.eml`) en una postulación, un puesto, una empresa, una agencia o una persona; los correos entran en la cronología a la hora en que se enviaron |
| 📄 | **Versiones de CV y carta de presentación**: cada versión adaptada con su archivo, cuál recibió cada postulación y dónde se usó |
| 💻 | **Rondas de entrevistas y ejercicios de código**: rondas numeradas con tus propias palabras (“Ronda 2 · Prueba de diseño de sistemas”) que se ven en el tablero, con horarios, entrevistadores, preparación, conclusiones, preguntas que te hicieron e instrucciones del ejercicio; márcalas como hechas (te pide las conclusiones) o como no ocurridas desde la postulación, Entrevistas u Hoy; reprográmalas desde la postulación, la vista rápida, Hoy o Entrevistas, y las cronologías muestran la fecha anterior y la nueva de cada cambio, por parte de quién fue y por qué, con los días de retraso en la ronda y los recuentos en Análisis; si aún no hay nueva fecha, márcalo y se crea un pendiente para programarla que se completa solo cuando la pones; y un **calendario de entrevistas**, por mes o con todo un año en puntos, con las rondas del día elegido al lado y las cifras de cada período |
| 🏠 | **Hoy** (la página de inicio): *Te toca* (respuestas por leer, ofertas por responder, cómo te fue, rondas a las que les falta nueva fecha, pendientes, seguimientos, puestos por decidir), *Próximos* y *Les toca a ellos* (esperando respuesta, sin movimiento), bajo los números y las etapas; una explicación numerada de cómo funciona y el botón para agregar una postulación en todas las páginas |
| 🕰️ | **Cronología** de todo: llamadas, puestos propuestos y descartados, postulaciones, entrevistas y ofertas, por día o en carriles (una fila por puesto, persona, empresa o agencia), con filtros por período, tipo o de quién se trata; cada persona, empresa y agencia tiene un botón que la abre filtrada |
| 👀 | **Resumen** en cada postulación: qué necesita tu atención (y desde hace cuánto), lo que viene y las fechas clave, como “hace 3 semanas” |
| ✅ | **Pendientes** con tus propias palabras (“me escribieron, responder”), sueltos o sobre una persona, empresa, agencia, puesto o postulación, con fecha opcional; se ven en Hoy y en la página de la que tratan, y se marcan como hechos (se puede deshacer) |
| 🤔 | **Puestos por decidir**: agrega los puestos que un reclutador menciona en una llamada y luego postúlate (crea la postulación a través de esa persona), márcalos como de interés (se siguen, sin postularte aún) o descártalos con un motivo; cada puesto tiene su propia página con pendientes, notas, enlaces y archivos (como la descripción del puesto, que pasa a la postulación) |
| 📞 | **Llamadas y reuniones** con personas, fuera de cualquier postulación: programa una charla con un reclutador y sus temas, y luego anota cómo te fue; reprográmala indicando por parte de quién fue el cambio y por qué, o marca que le falta nueva fecha, con un pendiente para programarla; aparece en Hoy y en la cronología |
| 📨 | **Esperando respuesta**: marca que ya respondiste y ve a quién insistirle; cuando te respondan, pasa arriba en Hoy; anota que insististe, que hubo ghosting o que no te interesa en un clic, con un fantasma junto a quien te hizo ghosting; marca con estrella a tus reclutadores favoritos; ve cuántos días hábiles *suele* tardar cada persona en responder |
| 😴 | **Seguimiento en un clic**: pon un recordatorio, pospón o marca como ghosting directamente desde Hoy |
| 📊 | **Diagrama de Sankey** de tu embudo: postulaciones → filtros → entrevistas → ofertas, con filtros por período y canal y los números al pasar el cursor; activa las rondas de entrevistas para ver Ronda 1 → Ronda 2 → Rechazada |
| 📈 | **Análisis**: el panorama completo (cada puesto, desde su origen hasta lo que sigue esperando en cada etapa), la conversión y el tiempo mediano por etapa, resultados directos o con reclutador y actividad semanal |
| 🗣️ | **Conversaciones con reclutadores** en Análisis: llamadas hechas, puestos propuestos, a cuáles te postulaste y cuáles descartaste (con tus motivos), a dónde fueron los puestos propuestos y tiempo para decidir, por persona y por agencia |
| 🧪 | **Qué CV funciona mejor**: una prueba A/B de tus versiones de CV y carta de presentación (respuestas, filtros o entrevistas, ofertas, qué tan seguro es cada número y si una diferencia probablemente es real); los archivos de CV adjuntos a postulaciones, puestos o reclutadores se convierten en versiones en un clic |
| 🏅 | **Resultados por reclutador**: puestos enviados, tasa de entrevistas, cómo terminaron, tiempo hasta la primera novedad y último contacto, por reclutador y por agencia |
| 💷 | **Comparación de ofertas**: salario, bono, acciones, pensión y vacaciones, o tarifa diaria, IR35 y duración en los contratos, lado a lado y con su valor anual; las respuestas pendientes se ven en Hoy |
| 🔎 | **Búsqueda en todo**: un solo cuadro (presiona <kbd>/</kbd>) encuentra postulaciones, personas con sus correos y teléfonos, conclusiones de entrevistas, llamadas y reuniones, ofertas, entradas de la cronología, notas en Markdown, CV, archivos, correos y enlaces |
| 🌐 | **Úsala en tu idioma**: español, inglés, Русский (ruso) y 简体中文 (chino simplificado), desde el menú de idioma o según el idioma de tu navegador, con fechas y números a la manera local; tus propios datos quedan como los escribiste (consulta [Idiomas](#-idiomas)) |
| 💾 | **Copias de seguridad incluidas**: instantáneas automáticas en git de tu carpeta privada de datos, exportación legible en JSON Lines, un zip de todo en un clic (o `jat archive`) y restauración con un solo comando |

</details>

El plan completo está en los [requisitos del producto](docs/prd/tracker.md) (en inglés). Está prevista una instalación
con un solo comando.

## 🌐 Idiomas

La interfaz de la app está en **español**, **inglés**, **Русский** (ruso) y **简体中文** (chino simplificado): sus
páginas, botones, mensajes y fechas. Usa el idioma de tu navegador, y el menú de idioma del encabezado lo cambia (recuerda lo que eliges). En
español puedes elegir entre los formatos de números y montos de Latinoamérica y los de España. Los datos que escribes
quedan tal como los escribiste.

<img src="docs/screenshots/language-menu.png" alt="El menú de idioma del encabezado, abierto, con los idiomas de la app y un enlace para agregar otro" width="420">

**Vienen más idiomas en camino.** Las traducciones están hechas con IA, así que si algo suena mal en
tu idioma, [abre un issue](https://github.com/waddington/job-application-tracker/issues) o un pull request. Para agregar
un idioma, consulta [cómo agregar un idioma](docs/guide/adding-a-language.md) (en inglés).

## 🤔 ¿Por qué no una hoja de cálculo, Notion, Huntr o Teal?

| | Hoja de cálculo o Notion | Servicios en la nube (Huntr, Teal, …) | **Job Application Tracker** |
|---|---|---|---|
| Tus datos se quedan en tu equipo | A veces | ❌ | ✅ |
| Sin funciones de IA | Depende | ❌ | ✅ |
| Sin cuenta ni registro | Depende | ❌ | ✅ |
| Sin rastreo ni analíticas | Depende | ❌ | ✅ |
| Funciona sin conexión | A veces | ❌ | ✅ |
| Exportación que puedes leer y comparar | CSV | En parte | ✅ JSON Lines + Markdown, en git |
| Reclutadores con varios puestos | A mano | En parte | ✅ Desde el diseño |
| Flujo de etapas e historial de verdad | ❌ | En parte | ✅ |
| Notas, archivos, correos y versiones del CV por postulación | Desordenado | En parte | ✅ |
| “¿A quién le insisto hoy?” | ❌ | En parte | ✅ |
| Gratis y de código abierto | ✅ | ❌ | ✅ Apache-2.0 |

## 🚀 Primeros pasos

> 📖 **La [guía de uso](docs/guide/README.md)** (en inglés) explica con más detalle todo lo de abajo: dónde viven tus
> datos y cómo los encuentra la app, copias de seguridad y restauración, cómo usarla en un segundo equipo, cómo
> personalizar las etapas, todos los comandos y la solución de problemas.

Corre en **Windows, Linux o macOS**. Necesitas [git](https://git-scm.com/), Python 3.12 a 3.14 con
[uv](https://docs.astral.sh/uv/), y Node.js 22.12+ con [pnpm](https://pnpm.io/) para compilar la interfaz web. Con eso
instalado, la configuración toma unos diez minutos.

```bash
git clone https://github.com/waddington/job-application-tracker.git
cd job-application-tracker
uv sync
pnpm --dir frontend install
pnpm --dir frontend build
```

**Pruébala con datos de demostración** (empresas y personas inventadas, en español):

En Linux y macOS:

```bash
uv run python scripts/seed_demo.py --lang es /tmp/jat-demo-es    # necesita una carpeta nueva o vacía
uv run jat --data-dir /tmp/jat-demo-es serve                    # → http://127.0.0.1:8770
```

En Windows (PowerShell):

```powershell
uv run python scripts/seed_demo.py --lang es "$env:TEMP\jat-demo-es"
uv run jat --data-dir "$env:TEMP\jat-demo-es" serve
```

**Úsala de verdad.** Tus datos viven en su propia carpeta, fuera del código. Conviértela en un repositorio git privado y
la app guardará una instantánea legible después de cada tanda de cambios.

En Linux y macOS:

```bash
mkdir -p ~/job-search-data && git -C ~/job-search-data init
git -C ~/job-search-data remote add origin <your-private-repo-url>   # opcional, para jat push
cp .env.example .env        # luego pon JAT_DATA_DIR=~/job-search-data (o usa --data-dir cada vez)
uv run jat init
uv run jat serve            # → http://127.0.0.1:8770 (sigue en marcha)
```

En Windows (PowerShell):

```powershell
New-Item -ItemType Directory "$HOME\job-search-data"; git -C "$HOME\job-search-data" init
git -C "$HOME\job-search-data" remote add origin <your-private-repo-url>   # opcional, para jat push
Copy-Item .env.example .env
# Edita .env y pon en JAT_DATA_DIR tu carpeta de datos, p. ej., C:\Users\<you>\job-search-data
uv run jat init
uv run jat serve            # → http://127.0.0.1:8770 (sigue en marcha)
```

En Windows, mantén la carpeta de datos fuera de OneDrive (p. ej., `C:\Users\<you>\job-search-data`) para evitar que la
sincronización bloquee archivos.

Después, desde otra terminal, `uv run jat push` envía las instantáneas a tu remoto privado (nunca a la fuerza). Git
necesita tu nombre y tu correo para hacer commits
([cómo](docs/guide/your-data.md#snapshots-automatic-local-history)). Ejecuta `jat` desde la raíz del repositorio, donde
lee `.env`. No hay una página de ajustes para la ubicación de los datos: es `--data-dir` o `JAT_DATA_DIR`
([detalles](docs/guide/your-data.md#how-the-app-finds-your-data)).

De forma predeterminada, el servidor solo escucha en `127.0.0.1`. `uv run jat --help` muestra los demás comandos
(`archive`, `export`, `restore`, `snapshot`, `migrate`, `info`).

## ❓ Preguntas frecuentes

**¿Es gratis?** Sí. Es de código abierto, con licencia Apache-2.0.

**¿Dónde se guardan mis datos?** En una sola carpeta de tu propio equipo que eliges tú, separada del código. Nada se sube
a ningún lado.

**¿Usa IA?** No. Nada en la app llama a un servicio de IA ni envía tus datos a ningún lado.

**¿Funciona en Windows?** Sí: funciona en Windows, Linux y macOS, incluidas las instantáneas en git y `jat push`.

**¿Extrae datos de LinkedIn o de portales de empleo?** No. Por diseño, lleva el control de las postulaciones que haces tú
y no busca empleos.

**¿Sirve para trabajos que no son de software?** Sí. Está pensada para la contratación en tecnología (reclutadores,
entrevistas de código, pruebas para hacer en casa), pero las etapas se pueden configurar
([cómo personalizarla](docs/guide/customising.md)).

**¿En qué formato están mis datos?** En una base de datos SQLite, por velocidad, más una exportación en texto plano (un
archivo JSON Lines por tabla) que se guarda con commits en tu repositorio de datos. Puedes leerla, comparar cambios y
reconstruir la base de datos a partir de ella con `jat restore`.

**¿Cómo hago una copia de seguridad?** Es automático si la carpeta de datos es un repositorio git: cada cambio queda en
una instantánea y `jat push` la envía a tu remoto privado. También puedes presionar *Descargar copia de seguridad* en la
barra lateral (en el teléfono, en *Más*) o ejecutar `jat archive` para tener un solo zip con tus datos, notas y archivos, para
guardarlo donde quieras.
Descomprímelo y ejecuta `jat init` en esa carpeta para recuperarlo todo. Consulta
[Tus datos](docs/guide/your-data.md).

**¿Puedo usarla en dos equipos?** Sí, en uno a la vez: clona tu repositorio privado de datos en el segundo equipo, apunta
`JAT_DATA_DIR` ahí y ejecuta `jat init`. Al cambiar de equipo, haz push en uno y luego pull y `jat restore --force` en el
otro. [Paso a paso](docs/guide/your-data.md#using-it-on-a-second-computer).

**¿Tengo que agregar la empresa y el reclutador antes de una postulación?** No. Presiona **Agregar postulación** (arriba a
la derecha, en todas las páginas) y escribe la empresa, el puesto, la agencia y el reclutador: lo que sea nuevo se crea
solo. El botón **?** explica el uso diario.

**Un reclutador me llamó para hablar del mercado, no de un puesto en particular. ¿Dónde lo registro?** En su página:
usa **Programar llamada** (o registra una que ya ocurrió). Cuando la marques como *Se hizo*, usa **Agregar puestos de esta
llamada** con cada puesto que haya mencionado. Cada uno espera en *Puestos* hasta que decidas: postularte, marcarlo como
de interés o descartarlo.

**¿Puedo llevar el control de la ronda en la que voy?** Sí. Cada postulación tiene rondas numeradas con tu propia
descripción (“Ronda 2 · Charla con responsable de ingeniería”, “Ronda 3 · Prueba de diseño de sistemas”), y el tablero
muestra la actual.

**¿Funciona sin conexión?** Sí. Es una app web local sin servicios externos; solo `jat push`, cuando lo ejecutas, se
conecta con tu propio remoto de git.

**¿Es multiusuario?** No. Es una herramienta personal para una sola persona que busca trabajo, y corre en localhost.

## 🤝 Contribuir

Los issues, las ideas y los PR son bienvenidos: [CONTRIBUTING.md](CONTRIBUTING.md) (en inglés) explica cómo preparar el
entorno de desarrollo, las verificaciones y el sitio web. [Informa de un error](https://github.com/waddington/job-application-tracker/issues/new?template=bug_report.yml)
o [sugiere una función](https://github.com/waddington/job-application-tracker/issues/new?template=feature_request.yml).
[`docs/planning/README.md`](docs/planning/README.md) explica cómo se planifica el trabajo. Usa datos inventados en los
issues, las pruebas y las capturas de pantalla.

Si te parece útil, **⭐ dale una estrella al repo**. Ayuda a que otras personas que buscan trabajo lo encuentren.

## 📜 Licencia

[Apache-2.0](LICENSE) © 2026 Kai Waddington. Si redistribuyes este proyecto o creas algo a partir de él, conserva el
archivo [NOTICE](NOTICE), que da crédito al autor original.
