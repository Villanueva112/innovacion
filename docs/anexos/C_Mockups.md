# Anexo C. Mockups de Alta Fidelidad

> **Principios de diseño:** Interfaz cívica *mobile-first* ultraligera (< 115 KB autocontenida, sin *frameworks* ni dependencias bloqueantes), contraste accesible WCAG 2.1 AA en tema claro y oscuro nativo (`light-dark()`), baja carga cognitiva (máximo 2 señales visuales primarias por tarjeta, píldora deslizante de navegación y pestañas segmentadas) y separación ética entre contenido verificado, anuncio contextual y donaciones voluntarias.

---

## C.1 Guía visual

- **Identidad del producto y logotipo oficial:** **Tsool Becas** *(del maya yucateco tsool: ordenar, alinear, poner en secuencia)*, representada por su isotipo oficial de pirámide maya escalonada en jade, punto ocre dorado y tres barras horizontales en petróleo (incrustado de forma autocontenida en la barra superior y `favicon`).
- **Tipografía:** Jerarquía arquitectónica con **Clash Display** (`500/600/700`) en titulares `h1`/`h2`, **Geist** (`400–700`) en lectura e interfaz y **Geist Mono** con `tabular-nums` en montos, fechas y conteos (descartando fuentes lúdicas/pixeladas como *Monocraft* para preservar legibilidad y rigor institucional), respaldada por fallbacks nativos del sistema para operación *offline*.
- **Estándares web modernos aplicados:** Elementos `<dialog>` nativos (`showModal()` y `overscroll-behavior: contain`), `Popover API` para avisos de privacidad/transparencia, `View Transitions API` respetando `prefers-reduced-motion`, Container Queries (`@container`), `:has()` y barra de progreso nativa `<progress>`.

![Logotipo oficial de Tsool Becas](assets/imagenes/logo_tsool.png)

*Figura C.1. Logotipo oficial de Tsool Becas (base para registro de Marca Mixta ante IMPI).*

#### Tabla C.1. Paleta cromática accesible armonizada con el logotipo (WCAG AA ≥ 4.5:1)

| Rol visual | Modo Claro (*Default*) | Modo Oscuro (*Abisal*) | Uso en interfaz |
| :--- | :--- | :--- | :--- |
| **Fondo / Superficie** | `#F5F1E6` / `#FFFFFF` | `#07171B` / `#0D2329` | Lienzo caliza del logotipo y tarjetas limpias con borde *hairline* |
| **Texto principal / secundario** | `#0E3238` / `#446066` | `#F2EFE6` / `#9CB4B3` | Máxima legibilidad en pantallas pequeñas bajo luz solar o nocturna |
| **Acento principal (Jade)** | `#1F634D` / `#E2F1EB` | `#7CE6C2` / `rgba(124,230,194,0.15)` | Botones primarios, indicador deslizante, estado *"Abierta"* y sello oficial |
| **Alerta preventiva (Ocre)** | `#9A6310` / `#FBF1DC` (`#D4932A`) | `#E5A93C` / `rgba(229,169,60,0.16)` | Semáforo 8–15 días, verificación documental y punto distintivo |
| **Peligro / Incompatibilidad** | `#991B1B` / `#FEE2E2` | `#FCA5A5` / `rgba(250,128,91,0.18)` | Comparador de incompatibilidad entre becas, cierre ≤ 7 días o *"Cerrada"* |

---

## C.2 Pantallas

### C.2.1 Inicio y Ruta Tsool
Presenta la propuesta de valor editorial, métricas vivas en tiempo real (compatibles, guardadas, % documental, próximo cierre), la **Ruta Tsool de 4 etapas** (*Perfil → Compatibilidad → Checklist → Alertas*), recomendaciones personalizadas, próximos cierres, acceso en **Modo Invitado** sin registro obligatorio, bloque de **Sostenibilidad social** (donaciones voluntarias) y diálogo opcional de correo para alertas (LFPDPPP).

![Pantalla Inicio y Modo Invitado](assets/imagenes/mockups/c1_inicio.png)

*Figura C.2. Pantalla de inicio, resumen vivo y Ruta Tsool (vista `#inicio`).*

### C.2.2 Perfil del estudiante
Formulario mínimo de elegibilidad sin datos sensibles: alias, estado del sureste, tipo de plantel (público/privado), promedio aproximado (con equivalencia visual 0–10), semestre actual, apoyo prioritario y criterio socioeconómico, persistido localmente en `localStorage` con confirmación segura para reiniciar la demostración.

![Pantalla Perfil del Estudiante](assets/imagenes/mockups/c2_perfil.png)

*Figura C.3. Pantalla de perfil del estudiante (vista `#perfil`).*

### C.2.3 Explorador de becas verificadas
Buscador por texto y filtros combinados (estado, apoyo, vigencia y filtro *"Mostrar solo compatibles con mi perfil"*), tarjetas responsivas (`@container`) con desglose de reglas cumplidas, fecha de última verificación humana, distintivo de *"Incompatibilidad"* y un bloque claramente etiquetado como **Anuncio contextual educativo · Sin rastreo personal**.

![Pantalla Explorador de Becas Verificadas](assets/imagenes/mockups/c3_becas.png)

*Figura C.4. Pantalla del explorador de becas verificadas (vista `#becas`).*

### C.2.4 Detalle de la beca y comparador de incompatibilidad
Ficha estructurada con evaluación transparente **regla por regla** (`✓ Cumples / — Revisar`), requisitos en lenguaje sencillo, estado de documentos, enlace externo a la fuente oficial verificada, botón de 1 clic *"Reportar cambio o enlace caído"* y **diálogo modal `<dialog>` comparador lado a lado** al intentar combinar becas incompatibles (ej. SUBES vs. SEGEY Manutención).

![Pantalla Detalle y Alerta de Incompatibilidad](assets/imagenes/mockups/c4_detalle_incompatibilidad.png)

*Figura C.5. Pantalla del comparador determinista de incompatibilidad (vista `#incompatibilidad`).*

### C.2.5 Checklist documental reutilizable e impacto ambiental
**Checklist documental reutilizable:** agrupa documentos base (CURP, INE, constancia, kardex, comprobantes) compartidos entre convocatorias guardadas, muestra etiquetas de *"Reutilizado en N beca(s)"*, guías prácticas desplegables (`<details>`), barra nativa `<progress>` y tarjeta lateral de **Impacto ambiental personal** (hojas impresas y traslados ahorrados).

![Pantalla Checklist Documental Reutilizable](assets/imagenes/mockups/c5_documentos.png)

*Figura C.6. Pantalla del checklist documental reutilizable e impacto personal (vista `#documentos`).*

### C.2.6 Alertas, exportación .ics y curaduría sostenible
Calendario ordenado por días restantes con semáforo rojo/ámbar/verde, botón de descarga directa de eventos **`tsool-becas-alertas.ics`** (RFC 5545), archivo automático de **convocatorias cerradas** y **Cola de curaduría humana** que recibe los reportes comunitarios.

![Pantalla Alertas y Panel de Curaduría](assets/imagenes/mockups/c6_alertas_curaduria.png)

*Figura C.7. Pantalla del calendario de alertas, exportación .ics y cola de curaduría (vista `#alertas`).*

---

## C.3 Accesibilidad y economía de datos

1. **Contraste y tipografía:** relación de contraste ≥ 4.5:1 tanto en modo claro como oscuro, texto base de 16 px y cifras tabulares (`tabular-nums`).
2. **Interacción móvil (*mobile-first*):** controles con altura mínima de 44 px y barra flotante inferior translúcida en pantallas ≤ 768 px.
3. **Semántica nativa:** uso de `<dialog>` modal (`showModal()`), `popover="auto"`, `<progress>`, `<details>`, regiones `aria-live="polite"`, enfoque programático entre vistas y soporte estricto para `prefers-reduced-motion`.
4. **Economía de datos:** aplicación web estática autocontenida (< 115 KB; ~109 KB reales) funcional incluso sin conexión a internet.

---

## C.4 Demostración del diseño navegable

- **Modalidad de verificación:** El prototipo navegable de alta fidelidad de **Tsool Becas** se construyó como un paquete web autocontenido sin servidor ni dependencias externas; su funcionamiento interactivo se documenta en las capturas de este anexo y del **Anexo E**, en el **Video Pitch** (`https://youtu.be/5Rs2Grj-T6I`) y durante la demostración en vivo de la presentación oral.
