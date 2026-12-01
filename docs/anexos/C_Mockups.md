# Anexo C. Mockups de Alta Fidelidad

> **Principios de diseño:** Interfaz *mobile-first* ligera (< 70 KB autocontenida, sin dependencias externas), contraste accesible WCAG 2.1 AA, lenguaje claro sin jerga burocrática y separación ética entre contenido verificado, anuncio contextual y donaciones voluntarias.

---

## C.1 Guía visual

- **Identidad del producto:** Parametrizada como `[PENDIENTE_NOMBRE_COMERCIAL]` *(etiqueta temporal en el prototipo: "Becas Sureste (Munin)", actualizable en una sola constante cuando el equipo elija el nombre final)*.
- **Tipografía:** Pila de fuentes nativas del sistema (`system-ui, -apple-system, "Segoe UI", Arial, sans-serif`) para garantizar carga instantánea con consumo mínimo de datos móviles (alineado a ENDUTIH 2024).

### Paleta cromática accesible (WCAG AA ≥ 4.5:1)

| Rol visual | Color / Hex | Uso en interfaz |
| :--- | :--- | :--- |
| **Primario** | `#0F4C5C` | Encabezado superior, títulos principales, foco de navegación |
| **Acento / Éxito** | `#1B7F5C` / `#E6F4EF` | Botones de acción principal, estado *"Abierta"*, sello de *"Fuente verificada"* |
| **Fondo / Superficie** | `#F6F8FA` / `#FFFFFF` | Lienzo general y tarjetas limpias con borde `#D8E2E7` |
| **Texto principal / secundario** | `#13222A` / `#4A5D68` | Máxima legibilidad en pantallas pequeñas bajo luz solar |
| **Alerta preventiva / Próxima** | `#92400E` / `#FEF3C7` | Semáforo ámbar (8–15 días), verificación de vigencia documental |
| **Peligro / Incompatibilidad** | `#991B1B` / `#FEE2E2` | Alerta de incompatibilidad entre becas, cierre ≤ 7 días o *"Cerrada"* |

---

## C.2 Pantallas

### C.2.1 Inicio y registro
Presenta la propuesta de valor, métricas de cobertura (5 estados, 0 % venta de datos, 100 % verificado), acceso inmediato mediante **Modo Invitado** sin registro obligatorio, bloque transparente de **donaciones voluntarias** y modal opcional de correo para alertas (aviso LFPDPPP explícito).

![Pantalla Inicio y Modo Invitado](assets/imagenes/mockups/c1_inicio.png)

*Figura 1. Pantalla: inicio y registro (`index.html#inicio`).*

### C.2.2 Perfil del estudiante
Formulario mínimo de elegibilidad sin datos sensibles: estado del sureste, tipo de plantel (público/privado), promedio aproximado y tipo de apoyo prioritario, guardado localmente en el navegador.

![Pantalla Perfil del Estudiante](assets/imagenes/mockups/c2_perfil.png)

*Figura 2. Pantalla: perfil del estudiante (`index.html#perfil`).*

### C.2.3 Becas compatibles
Buscador por texto y filtros combinados (estado, apoyo, vigencia) con tarjetas de resumen, distintivo de *"Posible incompatibilidad"* frente a becas ya guardadas, fecha de última verificación humana y un bloque claramente etiquetado como **Anuncio contextual educativo sin rastreo personal**.

![Pantalla Explorador de Becas Verificadas](assets/imagenes/mockups/c3_becas.png)

*Figura 3. Pantalla: becas compatibles (`index.html#becas`).*

### C.2.4 Detalle de la beca
Ficha estructurada con requisitos en lenguaje sencillo, lista de documentos solicitados, enlace externo a la fuente oficial verificada, **semáforo determinista de compatibilidad** al pulsar *"Agregar a mis postulaciones"* y botón de 1 clic *"Reportar cambio o enlace caído"*.

![Pantalla Detalle y Alerta de Incompatibilidad](assets/imagenes/mockups/c4_detalle_incompatibilidad.png)

*Figura 4. Pantalla: detalle de la beca y alerta de incompatibilidad (`index.html#incompatibilidad`).*

### C.2.5 Lista de documentos
**Checklist documental reutilizable:** agrupa documentos base (CURP, INE, constancia, kardex, comprobantes) compartidos entre varias convocatorias guardadas, muestra etiquetas de *"Reutilizado en N beca(s)"*, alertas de vigencia reciente y barra de progreso en tiempo real.

![Pantalla Checklist Documental Reutilizable](assets/imagenes/mockups/c5_documentos.png)

*Figura 5. Pantalla: lista de documentos (`index.html#documentos`).*

### C.2.6 Alertas y seguimiento
Calendario ordenado por días restantes con semáforo rojo/ámbar/verde, sección automática de **convocatorias cerradas/archivo próximo ciclo** y panel de **Curaduría sostenible** que recibe los reportes comunitarios.

![Pantalla Alertas y Panel de Curaduría](assets/imagenes/mockups/c6_alertas_curaduria.png)

*Figura 6. Pantalla: alertas y seguimiento (`index.html#alertas`).*

---

## C.3 Accesibilidad

1. **Contraste y tipografía:** relación de contraste ≥ 4.5:1 sobre fondos claros y texto base de 16 px legible sin hacer zoom.
2. **Interacción móvil (*mobile-first*):** botones y campos de formulario con altura mínima de 44 px y barra de navegación inferior fija en pantallas ≤ 768 px.
3. **Semántica y navegación por teclado:** etiquetas `<label>` vinculadas, roles `dialog` / `aria-modal` en modales, atributos `aria-label` e indicador de foco visible (`outline`).
4. **Economía de datos:** archivo HTML único autocontenido (< 35 KB), viable incluso en conexiones móviles intermitentes.

---

## C.4 Enlace al diseño navegable

- **Archivo navegable local en el repositorio:** [02_Anexos/E_Prototipo/mockup_navegable/index.html](../E_Prototipo/mockup_navegable/index.html) *(abre directamente en cualquier navegador moderno sin servidor ni internet).*
