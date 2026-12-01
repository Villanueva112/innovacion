# Reglas del Proyecto — Equipo Munin (Sureste Innova 2026)

Este repositorio contiene los entregables del proyecto integrador **Acceso a Becas Universitarias** para la convocatoria *Sureste Innova: Ingeniería para el Desarrollo Sostenible* (entregas: 4, 6 y 7 de diciembre de 2026).

## 1. Gestión Eficiente de Contexto
- **Usa Markdown primero:** Consulta `contexto/ProyectoIntegrador2026.md`, `contexto/Reporte_Etapa_Empatizar.md`, `contexto/ref_manual_oslo_2018.md` y `contexto/ref_ortiz_nagles_2013.md` antes de abrir los PDFs originales.
- **No leas los libros PDF completos:** Los manuales externos (258 y 406 págs.) solo se consultan puntualmente si se necesita verificar una cita específica.
- **Comunicación sin saturación:** Redacción técnica ejecutiva, directa, sin relleno ni repeticiones entre secciones. Usa tablas y listas cuando comuniquen mejor que párrafos largos.

## 2. Prioridades de Rúbrica y Límites de Extensión
Concentra el esfuerzo proporcionalmente al peso real de evaluación:
- **Propuesta Escrita (50% global):**
  - Contribución al Desarrollo Sostenible (**30%**), Ingeniería de Software + Prototipo (**30%**), Innovación Tecnológica + PI/TRL (**20%**), Viabilidad y Modelo de Negocio (**10%**), Calidad de Presentación/Estructura (**10%**).
- **Video Pitch ≤ 3 min (20% global):** Problema/valor (25%), Claridad/estructura (20%), Viabilidad/impacto (20%), Creatividad/innovación (20%), Calidad del pitch (15%).
- **Presentación Oral 15 min (30% global).**

Respeta estrictamente las extensiones de [ProyectoIntegrador2026.md](contexto/ProyectoIntegrador2026.md) (~350–450 palabras efectivas por página con tablas/figuras):
- Resumen Ejecutivo: **1 pág.** (redactar al final)
- Problema y Desarrollo Sostenible: **1–2 págs.**
- Propuesta de Ingeniería de Software: **3–4 págs.**
- Análisis de Factibilidad Técnica: **2 págs.**
- Impacto Sostenible y Mercado: **2–3 págs.**
- Plan de Proyecto y Roadmap: **1 pág.**
- Equipo (incluyendo tareas de cada miembro): **1 pág.**

## 3. Definición Técnica Cerrada del Producto
- **Qué SÍ es el software:** Plataforma web centralizada (*mobile-first*) con **buscador y filtros avanzados por perfil**, **gestor/checklist documental**, **calendario de alertas tempranas** y **trazabilidad a fuentes oficiales verificadas**, alimentada mediante **curaduría administrativa manual o semi-automatizada con revisión humana**.
- **Qué NO es el software:** **Prohibido** atribuirle al producto motores de IA, NLP, LLM o scraping autónomo sin supervisión. Mantener coherencia total en propuesta, arquitectura, flujos, mockups y pitch.
- **Alcance del prototipo y TRL:** Mockups navegables de alta fidelidad (HTML/CSS/JS estático autocontenido sin backend real). Nivel de madurez tecnológica declarado de forma honesta y defendible: **TRL 3–4**.
- **Alcance geográfico:** Arquitectura y catálogo diseñados para los **5 estados del sureste** (Yucatán, Campeche, Quintana Roo, Tabasco, Chiapas), iniciando con **piloto en Yucatán**.

## 4. Modelo de Negocio y Privacidad (LFPDPPP)
- **Modelo:** Freemium social **100% gratuito para estudiantes**, financiado mediante:
  1. Anuncios contextuales no intrusivos (sin rastreo invasivo).
  2. Patrocinios educativos/institucionales (universidades, librerías, cursos).
  3. Donaciones voluntarias (estilo Wikipedia/Ko-fi).
- **Sostenibilidad operativa:** Arquitectura ligera/serverless de bajo costo fijo para alcanzar punto de equilibrio con tráfico regional realista.
- **Ética y protección de datos:** Cumplimiento estricto de la LFPDPPP (México); **prohibido** vender, ceder o usar datos socioeconómicos/académicos de estudiantes para perfilado publicitario.

## 5. Integridad Empírica y Citas (APA 7ª ed.)
- **Cero datos inventados:** No fabricar encuestas cuantitativas ficticias. Cumplir el requisito de *"encuestas o entrevistas"* formalizando las entrevistas cualitativas reales de la etapa Empatizar (`Anexo G`) + datos oficiales verificables de la región sureste (INEGI, SEP, ANUIES, CONEVAL).
- **Sustento teórico:** Citar `OECD & Eurostat (2018)` y `Ortiz Pabón & Nagles García (2013)` en innovación, vigilancia tecnológica, PI, benchmarking, RoadMapping e indicadores.
- **Propiedad Industrial:** Software y bases de datos curadas se protegen por **Derechos de Autor (INDAUTOR)** y signo distintivo por **Marca (IMPI)**; no afirmar patentabilidad de software puro.
- **Impacto triple obligatorio:** Documentar métricas/KPIs claros en lo **social**, **económico** y **ambiental** (ej. ahorro de traslados físicos y reducción de impresiones/papel duplicado).

## 6. Transparencia de Uso de IA
- En el **Anexo I (Declaración de uso de IA)** se registrará **únicamente** el uso de herramientas de IA empleadas para la generación o diseño de **mockups** y **diagramas técnicos de arquitectura y flujos**, indicando: herramienta, propósito específico, integrante responsable y revisión humana realizada.

## 7. Flujo Documental y Control de Versiones
- **Autoría modular:** Redactar primero en Markdown bajo `docs/` y compilar de forma reproducible hacia `01_Propuesta_escrita/Propuesta_Final.docx` y `02_Anexos/*/Anexo_*.docx`.
- **Formato Word exigido:** Tipografía **Arial 11**, color **negro automático**, cero corchetes `[...]` sin sustituir antes de entregar, e índices actualizables (`Ctrl+A` + `F9`).
- **Git:** Commits atómicos con Conventional Commits (`docs:`, `feat:`, `fix:`, `chore:`). Nunca subir los libros PDF externos ni ejecutar `git push` sin autorización explícita del usuario.
