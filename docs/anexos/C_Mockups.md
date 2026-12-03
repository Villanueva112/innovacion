# Anexo C. Mockups de Alta Fidelidad

> **Principios de diseño:** Interfaz cívica *mobile-first* ultraligera (< 95 KB autocontenida, sin *frameworks* ni dependencias bloqueantes), contraste accesible WCAG 2.1 AA en tema claro y oscuro nativo (`light-dark()`), lenguaje claro sin jerga burocrática y separación ética entre contenido verificado, anuncio contextual y donaciones voluntarias.

---

## C.1 Guía visual

- **Identidad del producto:** **Tsool Becas** *(del maya yucateco tsool: ordenar, alinear, poner en secuencia)*, representada por un monograma geométrico vectorial de barras escalonadas en orden descendente.
- **Tipografía:** Jerarquía editorial con **Instrument Serif** (itálica acentuada en titulares clave), **Manrope** (cuerpo e interfaz) e **IBM Plex Mono** con `tabular-nums` (montos, promedios, fechas y conteos), respaldada por fallbacks nativos del sistema (`Georgia`, `system-ui`, `Consolas`) para garantizar operación inmediata incluso sin conexión.
- **Estándares web modernos aplicados:** Elementos `<dialog>` nativos (`showModal()` y `overscroll-behavior: contain`), `Popover API` para avisos de privacidad/transparencia, `View Transitions API` respetando `prefers-reduced-motion`, Container Queries (`@container`), `:has()` y barra de progreso nativa `<progress>`.

### Paleta cromática accesible "Caliza, Jade y Tinta Abisal" (WCAG AA ≥ 4.5:1)

| Rol visual | Modo Claro (*Default*) | Modo Oscuro (*Abisal*) | Uso en interfaz |
| :--- | :--- | :--- | :--- |
| **Fondo / Superficie** | `#F7F5F0` / `#FFFFFF` | `#07171B` / `#0D2329` | Lienzo caliza cálido y tarjetas limpias con borde *hairline* |
| **Texto principal / secundario** | `#0B1F24` / `#465B61` | `#F0F2E8` / `#9DB5B2` | Máxima legibilidad en pantallas pequeñas bajo luz solar o nocturna |
| **Acento principal (Jade)** | `#0F6E56` / `#E3F3ED` | `#7CE6C2` / `rgba(124,230,194,0.15)` | Botones primarios, estado *"Abierta"*, sello de *"Fuente verificada"* |
| **Alerta preventiva (Ámbar)** | `#9A3412` / `#FEF3C7` | `#FBBF24` / `rgba(251,191,36,0.15)` | Semáforo 8–15 días, verificación de vigencia documental y *"Revisar"* |
| **Peligro / Incompatibilidad** | `#991B1B` / `#FEE2E2` | `#FCA5A5` / `rgba(250,128,91,0.18)` | Comparador de incompatibilidad entre becas, cierre ≤ 7 días o *"Cerrada"* |

---

## C.2 Pantallas

### C.2.1 Inicio y Ruta Tsool
Presenta la propuesta de valor editorial, métricas vivas en tiempo real (compatibles, guardadas, % documental, próximo cierre), la **Ruta Tsool de 4 etapas** (*Perfil → Compatibilidad → Checklist → Alertas*), recomendaciones personalizadas, próximos cierres, acceso en **Modo Invitado** sin registro obligatorio, bloque de **Sostenibilidad social** (donaciones voluntarias) y diálogo opcional de correo para alertas (LFPDPPP).

![Pantalla Inicio y Modo Invitado](assets/imagenes/mockups/c1_inicio.png)

*Figura 1. Pantalla: inicio, resumen vivo y Ruta Tsool (`index.html#inicio`).*

### C.2.2 Perfil del estudiante
Formulario mínimo de elegibilidad sin datos sensibles: alias, estado del sureste, tipo de plantel (público/privado), promedio aproximado (con equivalencia visual 0–10), semestre actual, apoyo prioritario y criterio socioeconómico, persistido localmente en `localStorage` con confirmación segura para reiniciar la demostración.

![Pantalla Perfil del Estudiante](assets/imagenes/mockups/c2_perfil.png)

*Figura 2. Pantalla: perfil del estudiante (`index.html#perfil`).*

### C.2.3 Explorador de becas verificadas
Buscador por texto y filtros combinados (estado, apoyo, vigencia y filtro *"Mostrar solo compatibles con mi perfil"*), tarjetas responsivas (`@container`) con desglose de reglas cumplidas, fecha de última verificación humana, distintivo de *"Incompatibilidad"* y un bloque claramente etiquetado como **Anuncio contextual educativo · Sin rastreo personal**.

![Pantalla Explorador de Becas Verificadas](assets/imagenes/mockups/c3_becas.png)

*Figura 3. Pantalla: explorador de becas verificadas (`index.html#becas`).*

### C.2.4 Detalle de la beca y comparador de incompatibilidad
Ficha estructurada con evaluación transparente **regla por regla** (`✓ Cumples / — Revisar`), requisitos en lenguaje sencillo, estado de documentos, enlace externo a la fuente oficial verificada, botón de 1 clic *"Reportar cambio o enlace caído"* y **diálogo modal `<dialog>` comparador lado a lado** al intentar combinar becas incompatibles (ej. SUBES vs. SEGEY Manutención).

![Pantalla Detalle y Alerta de Incompatibilidad](assets/imagenes/mockups/c4_detalle_incompatibilidad.png)

*Figura 4. Pantalla: comparador determinista de incompatibilidad (`index.html#incompatibilidad`).*

### C.2.5 Checklist documental reutilizable e impacto ambiental
**Checklist documental reutilizable:** agrupa documentos base (CURP, INE, constancia, kardex, comprobantes) compartidos entre convocatorias guardadas, muestra etiquetas de *"Reutilizado en N beca(s)"*, guías prácticas desplegables (`<details>`), barra nativa `<progress>` y tarjeta lateral de **Impacto ambiental personal** (hojas impresas y traslados ahorrados).

![Pantalla Checklist Documental Reutilizable](assets/imagenes/mockups/c5_documentos.png)

*Figura 5. Pantalla: checklist documental reutilizable e impacto personal (`index.html#documentos`).*

### C.2.6 Alertas, exportación .ics y curaduría sostenible
Calendario ordenado por días restantes con semáforo rojo/ámbar/verde, botón de descarga directa de eventos **`tsool-becas-alertas.ics`** (RFC 5545), archivo automático de **convocatorias cerradas** y **Cola de curaduría humana** que recibe los reportes comunitarios.

![Pantalla Alertas y Panel de Curaduría](assets/imagenes/mockups/c6_alertas_curaduria.png)

*Figura 6. Pantalla: calendario de alertas, exportación .ics y cola de curaduría (`index.html#alertas`).*

---

## C.3 Accesibilidad y economía de datos

1. **Contraste y tipografía:** relación de contraste ≥ 4.5:1 tanto en modo claro como oscuro, texto base de 16 px y cifras tabulares (`tabular-nums`).
2. **Interacción móvil (*mobile-first*):** controles con altura mínima de 44 px y barra flotante inferior translúcida en pantallas ≤ 768 px.
3. **Semántica nativa:** uso de `<dialog>` modal (`showModal()`), `popover="auto"`, `<progress>`, `<details>`, regiones `aria-live="polite"`, enfoque programático entre vistas y soporte estricto para `prefers-reduced-motion`.
4. **Economía de datos:** archivo HTML único autocontenido (< 95 KB) funcional con doble clic incluso sin conexión a internet.

---

## C.4 Enlace al diseño navegable

- **Archivo navegable local en el repositorio:** [02_Anexos/E_Prototipo/mockup_navegable/index.html](../E_Prototipo/mockup_navegable/index.html) *(abre directamente en cualquier navegador moderno sin servidor ni internet).*
