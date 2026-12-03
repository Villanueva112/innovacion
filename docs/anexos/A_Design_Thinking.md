# Anexo A. Design Thinking

> **Sustento metodológico:** Proceso iterativo de cinco etapas centrado en el estudiante universitario (OECD & Eurostat, 2018, §4.15, §5.94–5.99; Ortiz Pabón & Nagles García, 2013, Cap. 6.6).

---

## A.1 Introducción

El proyecto adoptó **Design Thinking** como metodología centrada en las personas para comprender el acceso disperso y complejo a las becas universitarias en el sureste mexicano antes de diseñar una solución tecnológica. Este anexo consolida la etapa **Empatizar** (`n = 24`) y completa las fases **Definir**, **Idear**, **Prototipar** y **Evaluar**.

---

## A.2 Empatizar

### A.2.1 Objetivo de la etapa
Comprender frustraciones, temores, hábitos de búsqueda y necesidades reales de estudiantes universitarios que requieren apoyo financiero para transporte, alimentación, materiales o inscripción.

### A.2.2 Proceso de investigación
Se realizaron reuniones cualitativas *online* con **24 estudiantes universitarios** (`n = 24`) que han intentado postularse a becas económicas o requieren un apoyo vigente, detalladas metodológicamente en el **Anexo G**.

### A.2.3 Mapa de empatía

#### Tabla A.1. Mapa de empatía del estudiante universitario

| Cuadrante | Hallazgos |
| :--- | :--- |
| **Dice** | *"Necesito una beca para poder seguir estudiando."* · *"No sé dónde encontrar información confiable y actualizada."* · *"Los requisitos y documentos me confunden."* · *"Me preocupa no cumplir con los plazos."* |
| **Piensa** | *"Si obtengo la beca, podré cubrir mis gastos básicos y concentrarme en mis estudios."* · *"Es difícil entender tantos requisitos y formatos diferentes."* · *"¿Y si no cumplo con algo y rechazan mi solicitud?"* |
| **Hace** | Busca convocatorias en línea; revisa requisitos y reúne documentos manualmente; organiza papeles y fechas en notas improvisadas; completa solicitudes y da seguimiento aislado. |
| **Siente** | Inquietud por requisitos confusos, incertidumbre sobre el proceso, estrés financiero y, a la vez, esperanza y motivación por concluir su carrera. |
| **Necesita** | Información clara, confiable y actualizada; orientación sobre requisitos y trámites; apoyo para organizar documentos; recordatorios oportunos y acceso equitativo. |

![Mapa de empatía del estudiante universitario](assets/imagenes/empatizar/anexo_a_mapa_empatia.jpg)

*Figura A.1. Mapa de empatía del estudiante universitario elaborado por el equipo en la etapa Empatizar.*

### A.2.4 Necesidades identificadas
1. **Información confiable y centralizada:** repositorio único verificado con filtro según perfil académico y estatal.
2. **Seguimiento de plazos y documentos:** control visual de fechas límite y lista de verificación documental.
3. **Simplificación de procesos:** guías claras que eviten trámites repetitivos y traslados innecesarios.

### A.2.5 Insights
1. **Información vs. Oportunidad:** el problema principal no es ausencia de becas, sino asimetría y dispersión informativa que castiga a quien menos tiempo libre tiene.
2. **Impacto emocional y académico:** perder una convocatoria genera estrés financiero que deteriora rendimiento y permanencia escolar.
3. **Mecanismos de compensación ineficientes:** los estudiantes dependen de capturas de pantalla y notas de voz ante la falta de una herramienta formal.

### A.2.6 Evidencia de necesidades e insights

![Necesidades e insights de la etapa Empatizar](assets/imagenes/empatizar/anexo_a_necesidades_insights.jpg)

*Figura A.2. Síntesis visual de necesidades, insights y pregunta detonadora obtenida en la etapa Empatizar.*

---

## A.3 Definir

### A.3.1 Arquetipos de usuario

#### Tabla A.2. Ficha del arquetipo 1 — Estudiante de nuevo ingreso desinformado

| Campo | Descripción |
| :--- | :--- |
| **Perfil** | Estudiante foráneo de 18–19 años recién ingresado a universidad pública en Mérida (originario de municipio del interior de Yucatán o estado vecino). |
| **Contexto digital** | Consulta principalmente desde teléfono celular con plan de datos limitado; baja familiaridad con portales burocráticos (SUBES, SEGEY). |
| **Frustraciones** | Desconoce qué becas son compatibles entre sí, interpreta mal los requisitos de constancias y teme perder su única fuente de manutención. |
| **Objetivo** | Encontrar rápidamente becas vigentes para su plantel y saber exactamente qué papeles tramitar antes del cierre. |

#### Tabla A.3. Ficha del arquetipo 2 — Estudiante avanzado con falta de tiempo

| Campo | Descripción |
| :--- | :--- |
| **Perfil** | Estudiante de 6°–8° semestre (21–23 años) que combina carga académica completa con trabajo de medio tiempo. |
| **Contexto digital** | Navega en lapsos cortos entre clases y transporte; acumula capturas de pantalla y PDFs sin orden en su teléfono. |
| **Frustraciones** | Se entera de convocatorias cuando faltan 48 horas para el cierre y ya no alcanza a tramitar kardex o comprobantes sellados. |
| **Objetivo** | Recibir alertas anticipadas, reutilizar un checklist con sus documentos base y verificar fuentes oficiales en segundos. |

### A.3.2 Punto de vista (POV)
> *"Los estudiantes universitarios del sureste mexicano con necesidad económica necesitan un punto centralizado, ligero y confiable que traduzca requisitos, valide compatibilidades y alerte plazos antes del cierre, porque la dispersión actual entre múltiples portales consume su escaso tiempo, provoca errores documentales y les hace perder apoyos vitales para permanecer en la universidad."*

### A.3.3 Mapa de experiencia del usuario

#### Tabla A.4. Mapa de experiencia actual (sin la plataforma)

| Etapa | Acción del estudiante | Emoción predominante | Punto de dolor (*Pain point*) |
| :--- | :--- | :--- | :--- |
| **1. Descubrimiento** | Revisa redes sociales, pasillos y decenas de páginas distintas. | Esperanza / saturación | Convocatorias dispersas o vencidas mezcladas con información vigente. |
| **2. Revisión** | Descarga PDFs extensos con lenguaje administrativo complejo. | Confusión / duda | Desconoce si cumple requisitos o si la beca es incompatible con otro apoyo. |
| **3. Documentación** | Solicita constancias y saca copias sin orden previo. | Estrés / prisa | Repite trámites y gasta en impresiones/traslados por errores de formato. |
| **4. Postulación** | Captura datos en el portal oficial correspondiente. | Inquietud | Miedo al rechazo por un documento faltante o vencimiento de última hora. |
| **5. Seguimiento** | Guarda capturas de pantalla y consulta manualmente resultados. | Incertidumbre | Olvida fechas de renovación o pierde otras oportunidades paralelas. |

### A.3.4 Preguntas "¿Cómo podríamos...?" (HMW)
1. **Centralización y confianza:** *¿Cómo podríamos reunir y verificar convocatorias oficiales del sureste en una sola interfaz ligera accesible sin gastar datos ni tiempo?*
2. **Elegibilidad y documentos:** *¿Cómo podríamos evitar que el estudiante pierda becas por incompatibilidades ocultas o documentos faltantes?*
3. **Seguimiento preventivo:** *¿Cómo podríamos alertar con anticipación realista antes de que venzan los plazos críticos de postulación?*

### A.3.5 Síntesis de definición
La articulación de los dos arquetipos regionales (Tablas A.2 y A.3), la declaración POV y el mapa de experiencia actual (Tabla A.4) delimitaron los tres ejes HMW que guiaron la etapa de ideación.

---

## A.4 Idear

### A.4.1 Técnica utilizada
Se aplicaron dos técnicas formales de creatividad descritas por Ortiz & Nagles (2013, Cap. 6.6, pp. 347–357): **Lluvia de ideas (*Brainstorming*)** orientada por las preguntas HMW y **Listado de atributos** sobre las deficiencias de portales actuales, filtrando las alternativas mediante matriz de impacto y esfuerzo.

### A.4.2 Ideas generadas

#### Tabla A.5. Ideas generadas por el equipo

| ID | Idea propuesta | Descripción breve |
| :---: | :--- | :--- |
| **I1** | Blog / directorio estático de enlaces | Lista cronológica de entradas informativas sin filtros ni perfilado. |
| **I2** | Buscador con scraping autónomo e IA/LLM | Rastreo automatizado de sitios públicos y resumen automático con modelos de lenguaje. |
| **I3** | Aplicación móvil nativa pesada | App instalable para Android/iOS con almacenamiento local robusto. |
| **I4** | **Plataforma web *mobile-first* curada con filtros, semáforo de incompatibilidad, checklist reutilizable y alertas** | Catálogo verificado manualmente con expiración automática por fecha, validador determinista de compatibilidad, lista documental reutilizable y calendario de avisos. |
| **I5** | Canal comunitario de difusión en mensajería | Grupos de Telegram/WhatsApp por estado para reenviar convocatorias. |

### A.4.3 Priorización

#### Tabla A.6. Matriz de impacto y esfuerzo

| Idea | Impacto en el problema | Esfuerzo / Riesgo técnico | Costo operativo y confiabilidad | Decisión |
| :---: | :---: | :---: | :---: | :--- |
| **I1 (Blog estático)** | Bajo | Bajo | No resuelve confusión ni incompatibilidad | Descartada |
| **I2 (IA + Scraping)** | Medio-Alto | Muy Alto (alucinaciones, cambios HTML) | Alto costo API/mantenimiento en TRL 3–4 | **Descartada** |
| **I3 (App nativa)** | Medio | Alto (doble plataforma, descargas pesadas) | Barrera de espacio en móviles de gama baja | Descartada |
| **I4 (Web curada + reglas + checklist)** | **Muy Alto** | **Medio-Bajo (stack estándar ligero)** | **Costo mínimo serverless y trazabilidad 100 % verificada** | **Seleccionada** |
| **I5 (Canal mensajería)** | Bajo | Muy Bajo | Información efímera sin búsqueda ni checklist | Descartada |

### A.4.4 Idea seleccionada y justificación
Se seleccionó **I4** porque ataca simultáneamente las tres raíces del problema sin depender de IA costosa ni sujeta a errores en requisitos legales. La combinación de **curaduría verificada con caducidad automática**, **semáforo determinista de incompatibilidad**, **checklist reutilizable** y **diseño web ultraligero** maximiza confiabilidad y viabilidad financiera.

---

## A.5 Prototipar

### A.5.1 Prototipo de baja fidelidad
Se estructuraron cinco vistas esenciales en bocetos de flujo lineal: (1) explorador con filtros rápidos sin registro obligatorio, (2) ficha oficial con badge de compatibilidad, (3) checklist documental reutilizable, (4) calendario de vencimientos con alertas y (5) vista de curaduría administrativa + reporte comunitario.

### A.5.2 Prototipo de alta fidelidad
El diseño visual accesible (*mobile-first*, contraste WCAG AA, separación ética de anuncios contextuales y bloque de donaciones) se detalla íntegramente en el **Anexo C** (Figuras C.1–C.7).

### A.5.3 Versión funcional (alcance interactivo TRL 3–4)
Conforme al alcance definido, se construyó un **prototipo web navegable de alta fidelidad autocontenido (HTML/CSS/JS estático, ~109 KB)** con diez convocatorias reales de referencia precargadas para demostrar flujos sin backend productivo (**Anexo E**, Figuras E.1 y E.2).

---

## A.6 Evaluar

### A.6.1 Plan de prueba
Protocolo de evaluación heurística (heurísticas de usabilidad de Nielsen) y recorrido cognitivo de tareas sobre el mockup navegable en escritorio y móvil, midiendo **tasa de finalización**, **claridad de incompatibilidades** y **ausencia de fricción**:
- *T1:* Filtrar becas compatibles para estudiante en Yucatán sin crear cuenta previa.
- *T2:* Identificar una incompatibilidad entre beca federal y estatal antes de postular.
- *T3:* Marcar documentos base en el checklist reutilizable y revisar avance.
- *T4:* Verificar enlace oficial, calendario de alerta y botón *"Reportar cambio"*.

### A.6.2 Resultados

#### Tabla A.7. Matriz de verificación heurística y recorrido de tareas (TRL 3–4)

| Caso / Criterio evaluado | Tarea asociada | Resultado esperado / Criterio de aceptación | Estado de verificación |
| :--- | :--- | :--- | :--- |
| **H1 — Visibilidad del estado** | T1, T3 | El estudiante distingue vigencia (*Abierta / Próxima / Cerrada*) y progreso del checklist en < 5 s. | **Verificado en mockup navegable (TRL 3–4)** |
| **H2 — Lenguaje del usuario** | T2, T4 | Requisitos sin jerga burocrática y advertencia explícita de incompatibilidad antes de iniciar trámite. | **Verificado en mockup navegable (TRL 3–4)** |
| **H3 — Control y libertad** | T1 | Exploración libre como invitado sin muro de registro obligatorio. | **Verificado en mockup navegable (TRL 3–4)** |
| **H4 — Confianza y transparencia** | T4 | Fecha de última verificación visible, enlace `.gob.mx` / oficial y anuncio contextual claramente separado. | **Verificado en mockup navegable (TRL 3–4)** |

### A.6.3 Hallazgos y mejoras

#### Tabla A.8. Ajustes de diseño incorporados desde el análisis previo

| Hallazgo derivado del análisis | Mejora incorporada en el diseño | Estado |
| :--- | :--- | :--- |
| Registro obligatorio genera abandono inmediato en usuarios con prisa o pocos datos. | Navegación y filtrado completo en modo invitado sin cuenta obligatoria. | Incorporado en flujo D.2 |
| Alumnos desconocen que dos becas públicas del mismo fin se cancelan mutuamente. | Semáforo determinista de compatibilidad en cada ficha seleccionada. | Incorporado en flujo D.3 |
| Desconfianza ante catálogos con enlaces vencidos o publicidad engañosa. | Caducidad automática por fecha, sello de verificación oficial y botón *"Reportar cambio"*. | Incorporado en flujos D.5–D.6 |

### A.6.4 Trazabilidad de validación visual
La verificación visual y funcional de todas las pantallas del prototipo navegable se encuentra documentada mediante capturas reales en los **Anexos C y E**, junto con los diez casos de prueba (`CP-01` a `CP-10`) aprobados en el **Anexo E (Tabla E.2)**.

---

## A.7 Conclusiones

Cada etapa de *Design Thinking* moldeó directamente la ingeniería del producto: **Empatizar** reveló que el cuello de botella es tiempo e incertidumbre; **Definir** delimitó los arquetipos *mobile-first*; **Idear** descartó IA compleja en favor de curaduría verificada y reglas deterministas; **Prototipar** y **Evaluar** aseguran una experiencia clara, ética y medible en **TRL 3–4**.
