# Anexo I. Declaración de Uso de Inteligencia Artificial

---

## I.1 Declaración

En cumplimiento con las bases de la convocatoria *Sureste Innova: Ingeniería para el Desarrollo Sostenible*, el **Equipo Munin** declara de manera transparente el uso de herramientas de inteligencia artificial empleado **únicamente para la generación y diseño de los mockups navegables de alta fidelidad y de los diagramas técnicos de arquitectura y flujos** (`02_Anexos/E_Prototipo/mockup_navegable/index.html`, `assets/diagramas_archify/` y `assets/imagenes/diagramas/`, documentados en los Anexos B, C, D y E). Asimismo, se deja constancia expresa de que **el producto de software propuesto no incorpora motores de IA, NLP ni scraping autónomo** en su funcionamiento.

El equipo revisó, corrigió y validó íntegramente el código, los diagramas, la accesibilidad y el contenido generado, asumiendo total responsabilidad sobre el entregable final.

---

## I.2 Herramientas utilizadas

### Tabla 1. Uso de herramientas de inteligencia artificial

| Herramienta | Propósito específico | Producto / Sección | Integrantes responsables |
| :--- | :--- | :--- | :--- |
| **Asistente de diseño visual con IA (Google Stitch)** | Exploración inicial de composición visual, jerarquía editorial y distribución de componentes para las pantallas de Inicio, Explorador con comparador de incompatibilidad y Checklist documental de **Tsool Becas**. | `contexto/referencias_diseno/stitch/` (referencia visual previa a la maquetación manual final) | **Cuevas García Braulio Samuel** (Frente A — Diseño UX/UI) y **Dzay Villanueva Mauricio** (Frente B — Prototipo e Ingeniería) |
| **Asistente de programación con IA (Gemini / Antigravity)** | Apoyo en maquetación HTML/CSS/JS estática autocontenida del prototipo navegable final de **Tsool Becas** (estándares web modernos, `<dialog>`, tema claro/oscuro, simulación de filtros, incompatibilidades, checklist y exportación `.ics`). | `02_Anexos/E_Prototipo/mockup_navegable/index.html` y capturas en `assets/imagenes/mockups/` (Anexos C y E) | **Cuevas García Braulio Samuel** (Frente A — Diseño UX/UI) y **Dzay Villanueva Mauricio** (Frente B — Prototipo e Ingeniería) |
| **Asistente de diagramación técnica con IA (Gemini / Antigravity + Archify)** | Apoyo en estructuración de esquemas JSON validados y renderizado HTML/SVG interactivo para arquitectura *serverless*, modelo relacional SQL, diagrama de secuencia y flujos de usuario/curaduría. | `assets/diagramas_archify/` y exportaciones PNG en `assets/imagenes/diagramas/` (Anexos B y D) | **Dzay Villanueva Mauricio** (Frente B — Arquitectura) y **Cuevas García Braulio Samuel** (Frente A — Flujos de usuario) |

---

## I.3 Revisión humana

Todo elemento generado para los mockups y diagramas técnicos fue verificado manualmente por los responsables del equipo mediante:
1. **Validación de arquitectura y alcance:** eliminación de dependencias externas/frameworks pesados en el mockup (< 95 KB) y ajuste de diagramas para mantener enfoque agnóstico a proveedor (sin marcas comerciales acopladas) y coherencia estricta con TRL 3–4.
2. **Auditoría de diagramas, esquema SQL y lógica:** revisión de cardinalidades PK/FK en el modelo relacional, validación de reglas deterministas de incompatibilidad en el diagrama de secuencia, contraste de flujos de curaduría contra `AGENTS.md` y verificación automatizada de cero solapamientos visuales.
3. **Revisión de accesibilidad y ética (LFPDPPP):** contraste cromático WCAG AA, sintaxis JavaScript sin errores, ausencia de rastreadores publicitarios y separación clara entre fichas verificadas, anuncio contextual y bloque de donaciones.

---

## I.4 Conformidad del equipo

### Tabla 2. Conformidad de los integrantes

| Integrante | Rol / Frente | Firma | Fecha |
| :--- | :--- | :--- | :--- |
| **Cuevas García Braulio Samuel** | Frente A — Experiencia y diseño | *[Firma]* | Diciembre de 2026 |
| **Dzay Villanueva Mauricio** | Frente B — Ingeniería y prototipo | *[Firma]* | Diciembre de 2026 |
| **Madera De Regil Capi** | Frente C — Investigación y PI | *[Firma]* | Diciembre de 2026 |
| **Moo Pan Jareth Jaziel** | Frente D — Impacto y negocio | *[Firma]* | Diciembre de 2026 |
| **Pool Chuc Martín Jesús** | Frente E — Integración y pitch | *[Firma]* | Diciembre de 2026 |
