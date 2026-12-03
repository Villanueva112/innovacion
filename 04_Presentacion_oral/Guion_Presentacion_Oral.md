# Guía de Exposición Oral y Reparto por Integrante — Tsool Becas

> **Proyecto:** Tsool Becas — Acceso a Becas Universitarias en el Sureste Mexicano  
> **Equipo:** Equipo Munin (Ingeniería de Software, Facultad de Matemáticas — UADY)  
> **Convocatoria:** *Sureste Innova: Ingeniería para el Desarrollo Sostenible (2026)*  
> **Fecha de defensa:** Lunes 7 de diciembre de 2026 (`30 %` de la calificación global)  
> **Duración planeada:** **11:30 min** de exposición (14 diapositivas) + **3:30 min** de colchón para preguntas del jurado (**límite total: 15:00 min**)  
> **Nota de diseño:** Ninguna diapositiva muestra etiquetas visibles con el nombre de quien habla; este documento y el panel oculto de *Notas del orador* del `.pptx` coordinan el orden de intervención.

---

## 1. Tabla Maestra de Reparto y Tiempos (5 Turnos Continuos)

| Slide | Título / Contenido | Ponente | Duración | Acumulado | Qué evalúa la rúbrica |
| :---: | :--- | :--- | :---: | :---: | :--- |
| **01** | Portada: Tsool Becas — Ordenar la información | **Capi Madera** | `0:25` | `0:25` | Identidad, claridad y enfoque regional |
| **02** | Problema en el Sureste y ODS 4.3 / 10.2 | **Capi Madera** | `1:00` | `1:25` | Datos reales (SEP/CONEVAL/ENDUTIH) y ODS |
| **03** | Brecha en Soluciones Actuales (*Benchmarking*) | **Capi Madera** | `0:50` | `2:15` | Análisis comparativo y diferenciación |
| **04** | Validación con Estudiantes (*Design Thinking*, `n = 24`) | **Braulio Cuevas** | `0:45` | `3:00` | Evidencia cualitativa y metodología centrada |
| **05** | La Solución en Acción: Flujos 1–3 (Escritorio + Móvil) | **Braulio Cuevas** | `0:55` | `3:55` | Prototipo funcional `< 300 KB` y LFPDPPP |
| **06** | El Diferenciador en Acción: Flujos 4–6 | **Braulio Cuevas** | `0:55` | `4:50` | Incompatibilidad, checklist reutilizable e `.ics` |
| **07** | Arquitectura *Serverless* y Stack Ultraligero | **Mauricio Dzay** | `0:55` | `5:45` | Fundamentos de ingeniería y escalabilidad |
| **08** | Factibilidad Técnica, Costos y Privacidad (LFPDPPP) | **Mauricio Dzay** | `0:45` | `6:30` | Viabilidad técnica, 0 % IA/scraping y ética |
| **09** | Innovación Tecnológica, PI (INDAUTOR/IMPI) y TRL 3–4 | **Mauricio Dzay** | `0:45` | `7:15` | Manual de Oslo, MARCIA-IMPI y honestidad TRL |
| **10** | Triple Impacto Sostenible (KPIs Año 1 — Yucatán) | **Jareth Moo** | `0:55` | `8:10` | Impacto medible social, económico y ambiental |
| **11** | Mercado Regional (TAM/SAM/SOM) y *Freemium Social* | **Jareth Moo** | `0:45` | `8:55` | Modelo de negocio 3 capas 100 % gratuito |
| **12** | Viabilidad Financiera y Síntesis FODA / CANVAS | **Jareth Moo** | `0:45` | `9:40` | Equilibrio Mes 4, costos vs. ingresos y estrategia |
| **13** | Plan de Proyecto y *Roadmap* (6 Meses: TRL 3–4 → TRL 7) | **Martín Pool** | `1:00` | `10:40` | Ejecución, hitos y escalamiento a 5 estados |
| **14** | Equipo Munin, Visión a 5 Años y Cierre | **Martín Pool** | `0:50` | `11:30` | Solidez del equipo y cierre memorable |
| — | **Colchón para Preguntas / Demo de Respaldo en Vivo** | **Todo el equipo** | `3:30` | `15:00` | Defensa técnica ante el jurado |

---

## 2. Guión Detallado por Turno y Diapositiva

### Bloque 1 · Contexto, Problema Regional y *Benchmarking* (Slides 01–03)
**Responsable:** **Capi Madera De Regil** (`0:00 – 2:15` · `2:15 min`)

#### Slide 01 — Portada (`0:00 – 0:25` · 25 s)
- **Qué señalar en pantalla:** El logotipo de **Tsool Becas** a la derecha y el significado de *tsool*.
- **Puntos clave de memoria:** Saludo al jurado · Significado de *tsool* (ordenar, alinear, poner en secuencia) · Plataforma web *mobile-first* `< 300 KB`, `100 %` gratuita y sin IA riesgosa.
- **Guión hablado:**
  > "Buenos días al jurado y asistentes. Somos el **Equipo Munin**, de Ingeniería de Software en la Facultad de Matemáticas de la UADY, y les presentamos **Tsool Becas** —del maya yucateco *tsool*: ordenar, alinear y poner en secuencia— una plataforma web *mobile-first* de menos de trescientos kilobytes diseñada para democratizar el acceso a becas universitarias en los cinco estados del sureste de México."

#### Slide 02 — El Problema en el Sureste y ODS 4.3 / 10.2 (`0:25 – 1:25` · 1:00 min)
- **Qué señalar en pantalla:** Primero los 3 KPIs superiores (`416,000+`, `~30,000`, `65.96 %`), luego la barra de Chiapas en la gráfica (`50.7 %` internet) y finalmente las dos tarjetas de ODS 4.3 y 10.2.
- **Puntos clave de memoria:** `416,000+` universitarios · `7.1 %` abandono anual (`~30,000` bajas) · Chiapas `65.96 %` pobreza y `50.7 %` hogares sin internet fijo · ODS 4.3 y 10.2.
- **Guión hablado:**
  > "En los cinco estados del sureste estudian más de **cuatrocientos dieciséis mil** universitarios, pero con la tasa de abandono superior de siete punto uno por ciento estimamos cerca de **treinta mil bajas anuales**. En entidades como Chiapas la pobreza multidimensional alcanza sesenta y cinco punto noventa y seis por ciento y más de la mitad de los hogares —cincuenta punto siete por ciento— carece de internet fijo. El problema no es que falten becas: es la dispersión operativa y la asimetría informativa que frenan directamente los **ODS cuatro punto tres** y **diez punto dos**."

#### Slide 03 — Brecha en Soluciones Actuales / *Benchmarking* (`1:25 – 2:15` · 50 s)
- **Qué señalar en pantalla:** Barrer de arriba hacia abajo las 4 filas con indicadores rojos/ámbar y detenerse en la fila verde inferior (**Tsool Becas**).
- **Puntos clave de memoria:** *Benchmarking* de 7 pasos (Ortiz & Nagles, 2013) · SUBES no cruza estatales/privadas · Directorios tienen enlaces rotos y rastreo · Tsool unifica todo en `~109 KB`.
- **Guión hablado:**
  > "Al evaluar las alternativas actuales mediante *benchmarking* tecnológico confirmamos una brecha clara: **SUBES** solo cubre programas federales y tiene reglas opacas; los portales estatales publican PDFs aislados; las fundaciones privadas operan desconectadas; y los directorios comerciales están saturados de anuncios con rastreo y enlaces caducos. Ninguno detecta incompatibilidades ni ofrece un expediente único. **Tsool Becas** resuelve esa brecha en menos de ciento nueve kilobytes. Para explicar cómo validamos esto directamente con los estudiantes, cedo la palabra a **Braulio**."
- **Frase de pase:** *"Para explicar cómo validamos esto directamente con los estudiantes, cedo la palabra a Braulio."*

---

### Bloque 2 · *Design Thinking* y La Solución en Capturas Reales (Slides 04–06)
**Responsable:** **Braulio Samuel Cuevas García** (`2:15 – 4:50` · `2:35 min`)

#### Slide 04 — Validación con Estudiantes (*Design Thinking*, `n = 24`) (`2:15 – 3:00` · 45 s)
- **Qué señalar en pantalla:** La ruta superior de 5 etapas y el **Mapa de Empatía** real a la derecha.
- **Puntos clave de memoria:** 5 etapas completas · `n = 24` entrevistas cualitativas reales (Anexo G) · 3 hallazgos (dispersión, estrés/miedo al rechazo, notas/capturas improvisadas) · 10 casos de prueba (`CP-01` a `CP-10`).
- **Guión hablado:**
  > "Gracias, Capi. Aplicamos las cinco etapas de *Design Thinking* partiendo de **veinticuatro reuniones cualitativas** con universitarios de la región, documentadas en este Mapa de Empatía. Confirmamos tres dolores concretos: convocatorias dispersas en redes y PDFs, miedo a ser rechazados por requisitos confusos, y jóvenes intentando llevar su control con capturas de pantalla y notas sueltas. Con esa evidencia definimos arquetipos, descartamos dependencias pesadas y evaluamos nuestro prototipo con diez casos de prueba."

#### Slide 05 — La Solución: Flujos 1 a 3 en Acción (`3:00 – 3:55` · 55 s)
- **Qué señalar en pantalla:** Primero la vista móvil superpuesta (Flujo 1 Modo Invitado) y después la pantalla de escritorio del Explorador con los filtros activos.
- **Puntos clave de memoria:** `< 115 KB` autocontenido · Flujo 1: Modo Invitado sin cuenta · Flujo 2: Perfil mínimo LFPDPPP · Flujo 3: Evaluación regla por regla + verificación humana visible.
- **Guión hablado:**
  > "Aquí vemos nuestro prototipo navegable real en escritorio y móvil, que pesa menos de ciento quince kilobytes y funciona incluso con conectividad intermitente. En los primeros tres flujos: primero, el estudiante entra en **Modo Invitado** sin crear cuenta; segundo, configura un **perfil mínimo** con estado, plantel y promedio sin entregar CURP ni datos sensibles; y tercero, filtra becas con **evaluación transparente regla por regla** y fecha de última verificación humana."

#### Slide 06 — El Diferenciador en Acción: Flujos 4 a 6 (`3:55 – 4:50` · 55 s)
- **Qué señalar en pantalla:** Avanzar de izquierda a derecha por las 3 capturas reales: modal rojo/ocre (`SUBES` vs `SEGEY`), barra de progreso del checklist y pestañas de alertas/curaduría.
- **Puntos clave de memoria:** Flujo 4: Semáforo determinista de incompatibilidad (`$5,800` vs `$2,500`) + acumulables · Flujo 5: Checklist reutilizable + ahorro ambiental · Flujo 6: `.ics` + archivo automático + reporte en 1 clic.
- **Guión hablado:**
  > "Y aquí está el corazón diferenciador en los flujos cuatro a seis: cuatro, un **semáforo determinista de incompatibilidad** que alerta antes de postular si dos becas se anulan entre sí —como SUBES frente a manutención estatal— y resalta apoyos sí acumulables como transporte; cinco, un **checklist documental reutilizable** donde marcas un documento una sola vez y ves el ahorro en hojas y traslados; y seis, alertas descargables en calendario **punto ics**, archivo automático de convocatorias cerradas y botón de reporte a curaduría en un clic. Le cedo la palabra a **Mauricio** para detallar la arquitectura que sostiene esto."
- **Frase de pase:** *"Le cedo la palabra a Mauricio para detallar la arquitectura que sostiene esto."*

---

### Bloque 3 · Ingeniería, Factibilidad, LFPDPPP, Innovación y PI (Slides 07–09)
**Responsable:** **Mauricio Dzay Villanueva** (`4:50 – 7:15` · `2:25 min`)

#### Slide 07 — Arquitectura *Serverless* y Stack Ultraligero (`4:50 – 5:45` · 55 s)
- **Qué señalar en pantalla:** El flujo izquierdo → centro → derecha en el diagrama de arquitectura (Estudiantes → CDN `< 300 KB` → Monolito Modular Serverless → SQL + Cron → Portales Oficiales).
- **Puntos clave de memoria:** Monolito modular *serverless* · Agnóstico a proveedor · `< 300 KB` estático en CDN · 6 módulos cohesivos + SQL relacional + Cron diario · Scrum ligero + Kanban.
- **Guión hablado:**
  > "Gracias, Braulio. Diseñamos un **monolito modular *serverless*** agnóstico a proveedor para evitar complejidad prematura de microservicios y servidores ociosos veinticuatro siete. La interfaz estática se sirve desde CDN en menos de trescientos kilobytes; la API REST ejecuta seis módulos cohesivos bajo demanda sobre una base relacional SQL que garantiza integridad en reglas de incompatibilidad, mientras un programador diario archiva convocatorias vencidas. Para su desarrollo hacia producto mínimo viable aplicamos Scrum ligero en sprints de dos semanas combinado con Kanban para curaduría."

#### Slide 08 — Factibilidad Técnica, Costos y Privacidad LFPDPPP (`5:45 – 6:30` · 45 s)
- **Qué señalar en pantalla:** Arriba los costos (`~$300` vs `~$1,400–1,800`), el banner oscuro de `0 % IA / 0 % Scraping`, y luego el escudo derecho LFPDPPP.
- **Puntos clave de memoria:** Piloto `~$300 MXN/mes` · Escala 5 estados `~$1,400–$1,800 MXN/mes` · **0 % IA y 0 % scraping autónomo** (cero alucinaciones y cero bloqueos) · Escudo LFPDPPP (cero CURP/INE en servidor, RLS, cero venta de datos).
- **Guión hablado:**
  > "En factibilidad técnica, operar el piloto en Yucatán cuesta alrededor de **trescientos pesos mensuales**, y escalar a los cinco estados entre **mil cuatrocientos y mil ochocientos pesos al mes**. Además, tomamos una decisión deliberada de ingeniería: **cero inteligencia artificial y cero scraping autónomo** en producción, eliminando alucinaciones sobre requisitos legales y bloqueos de portales oficiales. Todo opera bajo **privacidad desde el diseño conforme a la LFPDPPP**: sin CURP ni INE en servidor, cifrado HTTPS, seguridad a nivel de fila y cero venta de datos."

#### Slide 09 — Innovación Tecnológica, Propiedad Intelectual y TRL 3–4 (`6:30 – 7:15` · 45 s)
- **Qué señalar en pantalla:** El termómetro `TRL 3–4` abajo a la izquierda y la captura oficial de MARCIA-IMPI a la derecha.
- **Puntos clave de memoria:** Manual de Oslo (servicio + proceso) · Patentes EE. UU. (`US10068304B1`, Scholly) sin validez en MX · Protección dual: **INDAUTOR + Marca Mixta IMPI (Clases 41 y 42)** · Búsqueda MARCIA-IMPI (`0` colisiones idénticas) · **TRL 3–4** honesto.
- **Guión hablado:**
  > "Conforme al Manual de Oslo, innovamos en servicio y proceso mediante taxonomía relacional determinista. En vigilancia de patentes revisamos antecedentes estadounidenses como *Scholly*, sin cobertura en México ni reglas SUBES; y como en México el software puro no es patentable, articulamos protección dual con **Derechos de Autor en INDAUTOR** y registro de **Marca Mixta ante el IMPI** en Clases cuarenta y uno y cuarenta y dos —donde nuestra búsqueda real en MARCIA arrojó cero colisiones idénticas para *Tsool Becas*— ubicándonos honestamente en madurez **TRL tres a cuatro**. Ahora **Jareth** presentará el impacto sostenible y el modelo de negocio."
- **Frase de pase:** *"Ahora Jareth presentará el impacto sostenible y el modelo de negocio."*

---

### Bloque 4 · Triple Impacto, Mercado y Viabilidad Financiera (Slides 10–12)
**Responsable:** **Jareth Jaziel Moo Pan** (`7:15 – 9:40` · `2:25 min`)

#### Slide 10 — Triple Impacto Sostenible / KPIs Año 1 (`7:15 – 8:10` · 55 s)
- **Qué señalar en pantalla:** Recorrer de izquierda a derecha las tres columnas: Social (`≥ 2,500`, `≥ 80 %`), Económica (`-50 %`, `≥ 1,000`), Ambiental (`≥ 10,000`, `≥ 2,000`).
- **Puntos clave de memoria:** Metas verificables Año 1 en Yucatán · Social (`≥ 2,500` alumnos, `≥ 80 %` claridad) · Económico (`-50 %` tiempo, `≥ 1,000` checklists) · Ambiental (`≥ 10,000` hojas y `≥ 2,000` traslados evitados).
- **Guión hablado:**
  > "Gracias, Mauricio. Siguiendo los criterios de medición del Manual de Oslo, proyectamos seis indicadores verificables para el primer año piloto en Yucatán. En lo **social**, alcanzar al menos **dos mil quinientos estudiantes activos** con ochenta por ciento de claridad percibida; en lo **económico**, reducir **cincuenta por ciento** el tiempo de búsqueda y completar al menos **mil postulaciones**; y en lo **ambiental**, evitar **diez mil hojas** de impresiones duplicadas y **dos mil traslados físicos** informativos innecesarios."

#### Slide 11 — Mercado Regional y Modelo *Freemium Social* de 3 Capas (`8:10 – 8:55` · 45 s)
- **Qué señalar en pantalla:** El embudo TAM → SAM → SOM a la izquierda y las 3 capas apiladas a la derecha, enfatizando el bloque oscuro de aliados públicos y la barra inferior LFPDPPP.
- **Puntos clave de memoria:** TAM `416k–428k`, SOM Yucatán `75k–79k` · **100 % gratis para estudiantes** · Capa 1: Ads contextuales sin cookies (Día 1) · Capa 2: Patrocinios privados/RSE (Mes 4+) · Capa 3: Donaciones voluntarias · Universidades públicas como aliados no monetarios.
- **Guión hablado:**
  > "Nuestro mercado potencial abarca más de cuatrocientos dieciséis mil universitarios en el sureste, iniciando piloto en los setenta y cinco a setenta y nueve mil estudiantes de Yucatán. El acceso es **cien por ciento gratuito para el estudiante** mediante un modelo **Freemium Social de tres capas**: desde el día uno, anuncios educativos contextuales sin rastreo cubren el servidor; desde el mes cuatro, patrocinios privados y de responsabilidad social financian la curaduría y expansión; y se complementa con donaciones voluntarias, manteniendo a universidades públicas como la UADY como aliados no monetarios."

#### Slide 12 — Viabilidad Financiera y Síntesis FODA / CANVAS (`8:55 – 9:40` · 45 s)
- **Qué señalar en pantalla:** La gráfica comparativa Piloto vs. Escala Sureste (barra verde de `$11,000` de patrocinios vs. barra roja de `$1,600` de costo técnico) y las 4 tarjetas inferiores FODA/CANVAS.
- **Puntos clave de memoria:** Equilibrio en **Mes 4** (`3–4` aliados = `$8k–$14k MXN/mes`) · Superávit operativo `~$12,800 MXN/mes` para curaduría · Síntesis FODA y CANVAS (beneficiario vs. pagador).
- **Guión hablado:**
  > "En la proyección financiera conservadora, la barra roja muestra costos técnicos mínimos de trescientos pesos en piloto y mil seiscientos en escala regional, frente a ingresos que alcanzan el **punto de equilibrio en el mes cuatro** con apenas tres o cuatro aliados educativos, generando un superávit cercano a doce mil ochocientos pesos mensuales para sostener la curaduría humana continua sin comprometer nunca los datos del alumnado. Para cerrar con nuestra ruta de ejecución y equipo, cedo la palabra a **Martín**."
- **Frase de pase:** *"Para cerrar con nuestra ruta de ejecución y equipo, cedo la palabra a Martín."*

---

### Bloque 5 · *Roadmap*, Equipo Munin y Cierre (Slides 13–14)
**Responsable:** **Martín Jesús Pool Chuc** (`9:40 – 11:30` · `1:50 min`)

#### Slide 13 — Plan de Proyecto y *Roadmap* a 6 Meses (`9:40 – 10:40` · 1:00 min)
- **Qué señalar en pantalla:** Recorrer los nodos 1 a 6 sobre la línea superior y destacar el Mes 4 (Equilibrio) y el Mes 6 (`TRL 7`).
- **Puntos clave de memoria:** *RoadMapping* (Ortiz & Nagles, 2013) · Mes 1 Legal/SQL → Mes 2 MVP Yucatán → Mes 3 Piloto UADY → Mes 4 Equilibrio RSE → Mes 5 Campeche/Q. Roo → Mes 6 Tabasco/Chiapas (`TRL 7`).
- **Guión hablado:**
  > "Gracias, Jareth. Nuestro *Roadmap* a seis meses articula madurez tecnológica, adopción y sostenibilidad: en el **mes uno** ingresamos registro de marca ante el IMPI, INDAUTOR y base SQL; en el **mes dos** cerramos el MVP con más de veinticinco becas reales de Yucatán; en el **mes tres** lanzamos el piloto en facultades de Mérida alcanzando TRL seis; en el **mes cuatro** activamos patrocinios RSE logrando autosostenibilidad; y en los **meses cinco y seis** escalamos a Campeche, Quintana Roo, Tabasco y Chiapas para operar en los cinco estados en **TRL siete**."

#### Slide 14 — Equipo Munin, Visión a 5 Años y Cierre (`10:40 – 11:30` · 50 s)
- **Qué señalar en pantalla:** Barrer las 5 tarjetas del Equipo Munin, luego el lema en jade y el código QR hacia el Video Pitch.
- **Puntos clave de memoria:** 5 integrantes UADY con frentes complementarios · Visión a 5 años · Frase cierre: *"Ordenar la información es abrir el futuro"* · Prototipo listo para demo en vivo.
- **Guión hablado:**
  > "Somos el **Equipo Munin**, cinco estudiantes de Ingeniería de Software de la UADY con frentes complementarios en investigación, experiencia de usuario, arquitectura, negocio e integración. Nuestra visión a cinco años es clara: que ningún joven universitario del sureste pierda una beca por desinformación o barreras administrativas. Porque **ordenar la información es abrir el futuro**. Muchas gracias; tenemos nuestro prototipo navegable listo y quedamos atentos a sus preguntas."

---

## 3. Protocolo Plan B — Demostración Interactiva en Vivo (60 s)

Si durante la ronda de preguntas el jurado pide ver funcionando el software real, abrir en navegador local **`02_Anexos/E_Prototipo/mockup_navegable/index.html`** (no requiere servidor ni internet) y ejecutar este recorrido de 60 segundos (**Responsables sugeridos: Mauricio o Braulio**):

1. **`0:00 – 0:12` Inicio (`#inicio`) y Modo Invitado:** Mostrar la carga instantánea (`~109 KB`), la Ruta Tsool y el botón *"Explorar sin cuenta"*.
2. **`0:12 – 0:25` Perfil mínimo (`#perfil`) y Explorador (`#becas`):** Activar el chip **"Compatibles conmigo"** y señalar la etiqueta de última verificación humana y el anuncio contextual claramente separado.
3. **`0:25 – 0:42` Semáforo de Incompatibilidad:** Pulsar **"Comparar"** o intentar guardar *Jóvenes Escribiendo el Futuro (SUBES)* teniendo guardada *Manutención Yucatán (SEGEY)* para abrir en vivo el `<dialog>` comparador lado a lado.
4. **`0:42 – 0:54` Checklist (`#documentos`):** Marcar un documento, mostrar cómo avanza la barra `<progress>` y sube el medidor de hojas/traslados evitados.
5. **`0:54 – 1:00` Alertas (`.ics`) y Curaduría (`#alertas`):** Mostrar el semáforo de días restantes, el botón *"Exportar alertas (.ics)"* y la pestaña *"Curaduría humana"*.

---

## 4. Banco de 12 Preguntas Probables del Jurado y Respuestas Listas

| # | Pregunta probable del jurado | Responde | Respuesta concreta y defendible |
| :---: | :--- | :--- | :--- |
| **1** | **¿Por qué no usan Inteligencia Artificial o scraping automático para recolectar becas?** | **Mauricio** | Porque en requisitos legales y fechas de becas una alucinación de IA causa el rechazo del alumno, y el *scraping* sobre portales gubernamentales falla cuando cambian su HTML o bloquean bots, además de encarecer cómputo. Reglas deterministas + curaduría humana con caducidad automática dan `100 %` fidelidad a costo mínimo (`~$300 MXN/mes`). |
| **2** | **¿Cómo garantizan que no haya becas vencidas o enlaces rotos en la plataforma?** | **Mauricio** | Con triple barrera: (1) `cron` diario que archiva automáticamente al pasar `fecha_cierre`, (2) calendario cíclico semestral (ene–feb y ago–sep) con enlaces públicos en facultades, y (3) botón comunitario *"Reportar cambio"* en 1 clic atendido en `< 24 h`. |
| **3** | **¿Qué pasa si los datos del alumno se filtran o venden a anunciantes?** | **Mauricio** | Por diseño arquitectónico **no almacenamos datos sensibles** (cero CURP, INE, domicilio o ingresos en servidor). El modo por defecto es invitado en `localStorage`, usamos HTTPS + *Row-Level Security* en SQL, y los anuncios son 100 % contextuales por página sin *cookies* de rastreo (LFPDPPP). |
| **4** | **¿Cómo se sostiene económicamente si es 100 % gratuita para los estudiantes?** | **Jareth** | Con nuestro modelo **Freemium Social de 3 Capas**: desde el Día 1, anuncios contextuales educativos cubren los `~$300 MXN/mes` del servidor; desde el Mes 4, `3–4` patrocinios privados/RSE (`$2,500–$3,500 MXN/mes` c/u) financian curaduría y escala, complementados con donaciones voluntarias. |
| **5** | **¿Las universidades públicas como la UADY pagarían por estar en la plataforma?** | **Jareth** | **No.** Las universidades públicas (UADY) y dependencias estatales participan como **aliados no monetarios** en difusión y verificación oficial. Los patrocinios pagados son exclusivamente de instituciones privadas, academias de idiomas y empresas con mandato RSE. |
| **6** | **¿Cuál es su nivel de madurez real (TRL) y por qué no dicen TRL 6 o 7?** | **Capi** | Declaramos **TRL 3–4** con total honestidad técnica: ya validamos el problema regional, diseñamos el modelo relacional, arquitectura C4 y prototipo navegable probado (`CP-01` a `CP-10`), pero aún no está desplegado en entorno productivo real con backend conectado (eso ocurre en los Meses 1–3 del Roadmap). |
| **7** | **Si el software no se puede patentar en México, ¿cómo protegen su innovación?** | **Capi** | Con estrategia legal dual prevista en la LFPPI y el Manual de Oslo: **Derechos de Autor (INDAUTOR)** para el código fuente y la base de datos curada, más registro de **Marca Mixta (IMPI)** en Clases Niza 41 y 42. |
| **8** | **¿Qué encontraron exactamente en su búsqueda en MARCIA-IMPI? ¿Hay riesgos de marca?** | **Capi** | El 2 de diciembre de 2026 consultamos MARCIA en Clases 41 y 42: `"Tsool Becas"` tuvo **0 colisiones idénticas** y `"Tsool"` tuvo 0 registros en Clase 41. En Clase 42 hay dos antecedentes fonéticos (`TXOOL` y `TSOOLIK`), que mitigamos registrando **Marca Mixta** (denominación + isotipo maya distintivo). |
| **9** | **¿Cómo validaron realmente el problema si no levantaron una encuesta masiva cuantitativa?** | **Braulio** | Para no inventar cifras ficticias, formalizamos las **24 entrevistas cualitativas reales** de la etapa *Empatizar* (Anexo G) y las triangulamos con estadística oficial verificable de **SEP (2024), CONEVAL (2025) e INEGI ENDUTIH (2024)**. |
| **10** | **¿Cómo funciona exactamente en zonas rurales con mala conectividad (ej. Chiapas)?** | **Braulio** | Eliminamos *frameworks* pesados y recursos bloqueantes: el paquete web inicial pesa menos de **300 KB** (`~109 KB` en el prototipo), utiliza semántica HTML nativa y persiste el checklist localmente en el navegador para operar incluso ante cortes breves de señal. |
| **11** | **¿Cómo sustentan las métricas ambientales (`10,000` hojas y `2,000` traslados)?** | **Jareth** | Es una estimación conservadora vinculada al piloto anual en Yucatán (`≥ 2,500` alumnos y `≥ 1,000` checklists): consolidar expedientes y validar compatibilidad previa evita imprimir juegos de `8–10` hojas por trámites incompatibles o vencidos (`≥ 10,000` hojas) y evita visitas presenciales meramente informativas (`≥ 2,000` traslados). |
| **12** | **¿Qué impide que un gigante o el gobierno (ej. SUBES) lance algo igual mañana?** | **Martín** | SUBES por mandato solo gestiona becas federales. Nuestra ventaja competitiva es la **integración transversal multi-fuente** (federal + estatal + privada), la detección de incompatibilidad entre sistemas distintos, el checklist único y la agilidad comunitaria de curaduría regional en los 5 estados. |
