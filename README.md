# Proyecto integrador, Equipo Munin

## Entregas

- Propuesta escrita en PDF: 4 de diciembre de 2026 (50%)
- Video pitch, máximo 3 minutos: 6 de diciembre (20%)
- Presentación oral, 15 minutos: 7 de diciembre (30%)

## Carpetas

- `01_Propuesta_escrita`: documento maestro y PDF final
- `02_Anexos`: un Word por anexo y su evidencia
- `03_Video_pitch`: guion, tomas y video final
- `04_Presentacion_oral`: diapositivas y demostración

## Forma de trabajo

- La autoría modular se redacta primero en Markdown bajo `docs/` y se compila de forma reproducible hacia `01_Propuesta_escrita/Propuesta_Final.docx` y `02_Anexos/*/Anexo_*.docx` con `scripts/compilar_docx.py`.
- El texto entre corchetes es una indicación: se sustituye o se borra antes de la entrega final.
- Al terminar, buscar `[` para confirmar que no quede ningún marcador pendiente.
- Para actualizar índices en Word: `Ctrl+A` y `F9`.
- Después de actualizar índices: `Ctrl+A`, Arial 11 y color negro automático, porque Word puede cambiarles el tipo de letra.

---

## Documentos Referenciados y Paquete de Entrega

### A. Entregables Oficiales Obligatorios (Convocatoria)
1. **Propuesta Final Escrita (PDF — 4 de diciembre, 50 %):**
   - `01_Propuesta_escrita/Propuesta_Final.pdf` *(compilado desde `01_Propuesta_escrita/Propuesta_Final.docx`, incluye cuerpo principal Secciones 1–7, Fuentes consultadas y Anexos A–I integrados)*.
2. **Video Pitch (≤ 3 min — 6 de diciembre, 20 %):**
   - Archivo de video final en `03_Video_pitch/` *(pendiente Fase 5: guion y producción)*.
3. **Presentación Oral (15 min — 7 de diciembre, 30 %):**
   - Diapositivas y demostración en vivo/respaldo en `04_Presentacion_oral/` *(pendiente Fase 5)*.

### B. Anexos Referenciados en la Propuesta (Integrados en PDF y Disponibles en Word)
- **Anexo A (Design Thinking):** `02_Anexos/A_Design_Thinking/Anexo_A_Design_Thinking.docx` + evidencia original `02_Anexos/A_Design_Thinking/1_Empatizar/Reporte_Etapa_Empatizar_Design_Thinking.pdf`
- **Anexo B (Diagramas de arquitectura):** `02_Anexos/B_Arquitectura/Anexo_B_Arquitectura.docx`
- **Anexo C (Mockups de alta fidelidad):** `02_Anexos/C_Mockups/Anexo_C_Mockups.docx`
- **Anexo D (Flujos de usuario):** `02_Anexos/D_Flujos_de_usuario/Anexo_D_Flujos_de_usuario.docx`
- **Anexo E (Prototipo):** `02_Anexos/E_Prototipo/Anexo_E_Prototipo.docx`
- **Anexo F (Propiedad industrial y estado de la técnica):** `02_Anexos/F_Propiedad_industrial/Anexo_F_Propiedad_industrial.docx`
- **Anexo G (Encuestas y entrevistas):** `02_Anexos/G_Encuestas_y_entrevistas/Anexo_G_Encuestas_y_entrevistas.docx`
- **Anexo H (Análisis de mercado):** `02_Anexos/H_Analisis_de_mercado/Anexo_H_Analisis_de_mercado.docx`
- **Anexo I (Declaración de uso de IA — mockups y diagramas técnicos):** `02_Anexos/I_Declaracion_de_IA/Anexo_I_Declaracion_de_IA.docx`

### C. Activos Interactivos y Visuales Referenciados (Repositorio / Demo / Respaldo)
Deben entregarse junto con el repositorio o enlace de demostración referenciado en los Anexos B, C, D y E:
- **Mockup navegable de alta fidelidad (HTML/CSS/JS autocontenido):** `02_Anexos/E_Prototipo/mockup_navegable/index.html`
- **Diagramas interactivos HTML (`archify`) y especificaciones JSON:**
  - `assets/diagramas_archify/architecture-plataforma/arquitectura_plataforma.html` *(Anexo B: B.1, B.2, B.5)*
  - `assets/diagramas_archify/erd-modelo-datos/modelo_datos_becas.html` *(Anexo B: B.3)*
  - `assets/diagramas_archify/sequence-compatibilidad/secuencia_compatibilidad.html` *(Anexo B: B.4)*
  - `assets/diagramas_archify/workflow-flujo-estudiante/flujo_estudiante.html` *(Anexo D: D.1–D.5)*
  - `assets/diagramas_archify/workflow-flujo-curaduria/flujo_curaduria.html` *(Anexo D: D.6)*
- **Imágenes exportadas e ilustración (PNG/JPG incrustadas en DOCX/PDF):**
  - `assets/imagenes/diagramas/` (5 PNGs de diagramas de arquitectura y flujos)
  - `assets/imagenes/mockups/` (6 capturas PNG del mockup navegable)
  - `assets/imagenes/graficas/` (2 gráficas PNG de indicadores regionales y proyección financiera)
  - `assets/imagenes/ilustraciones/anexo_a_contexto_estudiantes.jpg` (ilustración editorial del Anexo A)
- **Índice auditable de activos visuales:** `docs/trazabilidad_visual.md`

### D. Archivos Internos de Trabajo y Referencia (NO se entregan al jurado)
- `AGENTS.md`, `contexto/*.md` (guías compactas de la convocatoria, Empatizar, Manual de Oslo 2018 y Ortiz & Nagles 2013), `docs/` (borradores modulares y `config_proyecto.yaml`), `scripts/` (compilación y exportación), `.venv/`, `pendientes-munin.html` y los PDFs externos de libros (`Manual_Oslo_2018 (2).pdf`, `gestion-de-tecnologia-e-innovacion-ean-Ortiz.pdf`).
