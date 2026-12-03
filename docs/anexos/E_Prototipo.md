# Anexo E. Prototipo

> **Nivel de madurez tecnológica declarado:** **TRL 3–4** (prototipo web navegable de alta fidelidad de **Tsool Becas** en entorno controlado, 100 % determinista, sin backend productivo ni base de datos en línea).

---

## E.1 Alcance del prototipo

El prototipo demuestra de extremo a extremo la experiencia del estudiante y la lógica central de diferenciación de **Tsool Becas** mediante una aplicación web estática autocontenida (HTML5/CSS3/JS moderno < 115 KB; ~109 KB reales), sin requerir servidor ni conexión a internet para su operación.

### Tabla E.1. Funciones del prototipo

| Función | Incluida | Observaciones |
| :--- | :---: | :--- |
| **Perfil del estudiante (Modo invitado + `localStorage`)** | **Sí** | Configura alias, estado, plantel, promedio, semestre, apoyo y necesidad económica sin cuenta obligatoria (LFPDPPP); persiste localmente en el navegador con reinicio seguro. |
| **Evaluación regla por regla, chips rápidos y comparador** | **Sí** | Catálogo con 10 convocatorias de los 5 estados del sureste/nacionales, píldora de perfil activo, chips de 1 clic (*Compatibles*, *Urgentes*, *Acumulables*), atajo `/` en buscador y comparador lado a lado (SUBES vs. SEGEY/SEDUC/SEQ). |
| **Checklist reutilizable, apoyos acumulables e impacto** | **Sí** | Guías prácticas desplegables, conteo *"Reutilizado en N beca(s)"*, botón **"Copiar para WhatsApp"**, resumen económico de apoyos acumulables sin conflicto y estimador de hojas/traslados evitados. |
| **Alertas con pestañas segmentadas, `.ics` y curaduría** | **Sí** | Pestañas deslizantes (*Calendario*, *Cerradas*, *Curaduría*), semáforo por días restantes (≤ 7 / 8–15 / > 15), descarga `.ics` (RFC 5545) y cola comunitaria *"Reportar cambio"*. |
| **Logotipo oficial y tema Claro/Oscuro (`light-dark()`)** | **Sí** | Paleta armonizada al logotipo oficial (*Caliza, Jade, Petróleo y Ocre*) con selector accesible y respeto a `prefers-color-scheme` y `prefers-reduced-motion`. |
| **Persistencia en BD remota y envío real de correos** | **No** | Fuera de alcance en TRL 3–4 (estado almacenado solo localmente en el navegador; previsto para Fase TRL 5–6 con base relacional SQL gestionada y servicio SMTP transaccional). |

---

## E.2 Capturas del prototipo en acción

Las capturas reales de las pantallas en funcionamiento se generaron directamente sobre el prototipo web autocontenido de **Tsool Becas**, demostrando el explorador filtrado por perfil y el comparador determinista de incompatibilidad:

![Prototipo en funcionamiento — Explorador filtrado](assets/imagenes/mockups/c3_becas.png)

*Figura E.1. Prototipo navegable de Tsool Becas en funcionamiento: explorador de becas verificadas y espacio contextual ético.*

![Prototipo en acción — Comparador de incompatibilidad](assets/imagenes/mockups/c4_detalle_incompatibilidad.png)

*Figura E.2. Comparador lado a lado en vivo ante incompatibilidad entre SUBES y beca estatal antes de tramitar documentos.*

---

## E.3 Demostración y evidencia audiovisual

- **Video demostración (Video Pitch):** https://youtu.be/5Rs2Grj-T6I
- **Modalidad del prototipo:** Aplicación web estática autocontenida (HTML5/CSS3/JS, ~109 KB, sin dependencias externas ni conexión obligatoria), documentada integralmente mediante las capturas de los Anexos C y E y demostrada en vivo durante la presentación oral.

---

## E.4 Instrucciones de uso

1. Abrir el prototipo web autocontenido de **Tsool Becas** en cualquier navegador moderno (Chrome, Edge, Firefox, Safari o navegador móvil).
2. En **Inicio**, revisar el resumen vivo y la **Ruta Tsool**, y pulsar **"Explorar sin cuenta (Modo Invitado)"** o ir a **Perfil** para ajustar estado (ej. *Yucatán*), plantel *Pública*, promedio *86* y semestre *4*.
3. En **Explorar**, filtrar convocatorias (o activar *"Mostrar solo becas compatibles con mi perfil"*) y abrir **"Jóvenes Escribiendo el Futuro (SUBES)"** para revisar la tabla de evaluación regla por regla.
4. Pulsar **"Comparar"** o **"Agregar a Mis Postulaciones"**: como *Beca Estatal de Manutención Yucatán* viene guardada por defecto, se abrirá el **comparador modal de incompatibilidad** explicando la regla de no duplicidad.
5. Agregar **"Apoyo Universitario de Transporte Mérida"** para comprobar compatibilidad acumulable y abrir **Documentos** para ver requisitos reutilizados, marcar casillas y observar el **Impacto ambiental personal**.
6. En **Detalle**, pulsar **"Reportar cambio o enlace caído"** y abrir **Alertas y Curaduría** para ver el reporte en la cola de revisión y probar **"Exportar alertas (.ics)"**.

---

## E.5 Pruebas realizadas

### Tabla E.2. Casos de prueba (recorrido funcional sobre mockup TRL 3–4)

| Caso | Resultado esperado | Resultado obtenido | Estado |
| :--- | :--- | :--- | :---: |
| **CP-01:** Exploración en modo invitado | Acceder y filtrar becas sin crear cuenta | Navegación y filtros activos desde el primer clic | **Aprobado** |
| **CP-02:** Filtrado y evaluación regla por regla | Calcular compatibilidad por estado, plantel, promedio, semestre y necesidad | Etiqueta `Compatible N/5` y desglose por criterio en ficha | **Aprobado** |
| **CP-03:** Detección y comparador de incompatibilidad | Alertar conflicto al combinar SUBES + SEGEY Manutención | Despliega `<dialog>` comparador con reemplazo o conservación | **Aprobado** |
| **CP-04:** Reutilización documental e impacto personal | Contar documentos compartidos, actualizar `<progress>` y estimar hojas/traslados | Recalcula porcentaje, *"Reutilizado en N beca(s)"* y ahorro ambiental | **Aprobado** |
| **CP-05:** Alertas y caducidad automática | Ordenar por días restantes y separar becas vencidas | Semáforo rojo/ámbar/verde y beca vencida en archivo cerrado | **Aprobado** |
| **CP-06:** Reporte comunitario a cola de curaduría | Registrar aviso de 1 clic en cola de revisión | Agrega registro *"Pendiente de revisión (< 24 h)"* con fecha | **Aprobado** |
| **CP-07:** Exportación real de calendario `.ics` | Generar archivo RFC 5545 con recordatorio `VALARM` | Descarga `tsool-becas-alertas.ics` válido para calendarios | **Aprobado** |
| **CP-08:** Persistencia local y tema Claro/Oscuro | Conservar cambios al recargar y conmutar tema accesible | Estado persistido en `localStorage` y contraste WCAG AA en ambos temas | **Aprobado** |
| **CP-09:** Resumen de apoyos acumulables | Calcular monto estimado sin conflicto al combinar becas compatibles | Muestra total mensual estimado y sello *"Sin conflictos"* al sumar Transporte + Manutención | **Aprobado** |
| **CP-10:** Copiar para WhatsApp y pestañas segmentadas | Copiar requisitos/checklist y navegar entre pestañas de Alertas | Copia formato listo para mensajería y cambia vistas con píldora deslizante | **Aprobado** |

---

## E.6 Limitaciones conocidas

1. **Datos demostrativos locales:** las 10 convocatorias y montos están precargados en código como referencia ilustrativa y no consumen una API en tiempo real.
2. **Persistencia exclusivamente local:** los cambios del usuario se almacenan en `localStorage` del navegador actual, sin sincronización entre dispositivos ni base de datos remota (TRL 5+).
3. **Sin envío real de correos:** las alertas 30/15/7 días se visualizan en pantalla y se exportan vía `.ics` local sin servidor SMTP conectado.
4. **Sin verificación externa automatizada:** la etiqueta *"Fuente oficial verificada"* representa el flujo operativo de curaduría humana diseñado, no un conector automático contra portales externos.
