# Anexo E. Prototipo

> **Nivel de madurez tecnológica declarado:** **TRL 3–4** (mockups navegables de alta fidelidad en entorno controlado, sin backend productivo ni base de datos en línea).

---

## E.1 Alcance del prototipo

El prototipo demuestra de extremo a extremo la experiencia del estudiante y la lógica central de diferenciación mediante un sitio web estático autocontenido (HTML/CSS/JS), sin requerir servidor ni conexión a internet.

### Tabla 1. Funciones del prototipo

| Función | Incluida | Observaciones |
| :--- | :---: | :--- |
| **Perfil del estudiante (Modo invitado y filtros)** | **Sí** | Configura estado, tipo de plantel, promedio y apoyo sin registro obligatorio (LFPDPPP). |
| **Becas compatibles y semáforo de incompatibilidad** | **Sí** | Catálogo con 10 convocatorias ilustrativas del sureste/nacionales y validación determinista al detectar apoyos incompatibles (ej. SUBES vs. SEGEY). |
| **Detalle, fuente verificada y checklist reutilizable** | **Sí** | Enlace a portal oficial, guía por documento, reutilización entre múltiples becas y barra de avance. |
| **Alertas de plazo, archivo automático y curaduría** | **Sí** | Semáforo por días restantes (≤7 / 8–15 / >15), sección de cerradas automáticas y cola simulada de *"Reportar cambio"*. |
| **Persistencia en BD real y envío real de correos** | **No** | Fuera de alcance en TRL 3–4 (estado en memoria del navegador; previsto para Fase TRL 5–6 con base relacional SQL gestionada y servicio de correo transaccional). |

---

## E.2 Capturas del prototipo en acción

Las capturas reales de las pantallas en funcionamiento se generaron directamente sobre `02_Anexos/E_Prototipo/mockup_navegable/index.html`, demostrando el catálogo filtrado por perfil y la alerta determinista de incompatibilidad:

![Prototipo en funcionamiento — Explorador filtrado](assets/imagenes/mockups/c3_becas.png)

*Figura 1. Prototipo navegable en funcionamiento: explorador de becas verificadas y espacio contextual ético.*

![Prototipo en acción — Detección de incompatibilidad](assets/imagenes/mockups/c4_detalle_incompatibilidad.png)

*Figura 2. Validación en vivo de incompatibilidad entre SUBES y beca estatal antes de tramitar documentos.*

---

## E.3 Enlaces

- **Prototipo navegable en repositorio:** `02_Anexos/E_Prototipo/mockup_navegable/index.html`
- **Versión en línea / repositorio Git:** `[Enlace al repositorio / GitHub Pages tras publicar con autorización]`
- **Video demostración (Video Pitch):** `[Enlace al Video Pitch — entrega 6 de diciembre de 2026]`

---

## E.4 Instrucciones de uso

1. Abrir el archivo `02_Anexos/E_Prototipo/mockup_navegable/index.html` con doble clic en cualquier navegador (Chrome, Edge, Firefox o navegador móvil).
2. En **Inicio**, pulsar **"Explorar sin cuenta (Modo Invitado)"** o ir a **Perfil** para elegir estado (ej. *Yucatán*), plantel *Pública* y promedio *86*.
3. En **Becas**, revisar las tarjetas filtradas y abrir **"Jóvenes Escribiendo el Futuro (SUBES)"**.
4. Pulsar **"Agregar a Mis Postulaciones"**: como *Beca Estatal de Manutención Yucatán* ya está guardada por defecto, se activará el **modal de alerta de incompatibilidad** explicando la regla de no duplicidad.
5. Agregar **"Apoyo Universitario de Transporte Mérida"** para comprobar compatibilidad acumulable y abrir la pestaña **Documentos** para ver los requisitos reutilizados y marcar casillas.
6. En **Detalle**, pulsar **"Reportar cambio o enlace caído"** y verificar que el reporte aparece en la pestaña **Alertas y Curaduría**.

---

## E.5 Pruebas realizadas

### Tabla 2. Casos de prueba (recorrido funcional sobre mockup TRL 3–4)

| Caso | Resultado esperado | Resultado obtenido | Estado |
| :--- | :--- | :--- | :---: |
| **CP-01:** Exploración en modo invitado | Acceder y filtrar becas sin crear cuenta | Navegación y filtros activos desde el primer clic | **Aprobado** |
| **CP-02:** Filtrado por perfil (Yucatán / Pública / 86) | Mostrar solo convocatorias compatibles con el perfil | Filtra correctamente SUBES, SEGEY, Transporte, Bécalos y Santander | **Aprobado** |
| **CP-03:** Detección de incompatibilidad | Alertar conflicto al combinar SUBES + SEGEY Manutención | Despliega modal con opción de reemplazar o conservar beca | **Aprobado** |
| **CP-04:** Reutilización en checklist documental | Contar documentos compartidos y actualizar barra de % | Muestra *"Reutilizado en N beca(s)"* y recalcula porcentaje al marcar | **Aprobado** |
| **CP-05:** Alertas y caducidad automática | Ordenar por días restantes y separar becas vencidas | Semáforo rojo/ámbar/verde y beca vencida en archivo cerrado | **Aprobado** |
| **CP-06:** Reporte comunitario a cola de curaduría | Registrar aviso de 1 clic en cola de revisión | Agrega registro *"Pendiente de revisión (< 24 h)"* en panel admin | **Aprobado** |

---

## E.6 Limitaciones conocidas

1. **Datos demostrativos locales:** las 10 convocatorias, montos y días restantes están precargados en código como referencia demostrativa y no consumen una API en tiempo real.
2. **Sin persistencia en servidor ni autenticación real:** al recargar la página el estado vuelve a sus valores iniciales; la cuenta opcional y el botón de donación simulan la experiencia visual prevista para TRL 5+.
3. **Sin envío real de correos:** las alertas 30/15/7 días se visualizan en pantalla sin servidor SMTP conectado.
4. **Sin verificación externa automatizada:** la etiqueta *"Fuente oficial verificada"* representa el flujo operativo de curaduría humana diseñado, no un conector automático contra portales externos.
