# Anexo D. Flujos de Usuario

> **Alcance:** Flujos principales centrados en el estudiante (exploración en modo invitado, búsqueda con semáforo de incompatibilidad, checklist documental reutilizable y alertas) más el flujo operativo de curaduría sostenible y caducidad automática.

---

## D.1 Mapa general de navegación y flujos del estudiante (D.2 – D.5)

El recorrido principal unifica los flujos de **registro opcional / modo invitado (D.2)**, **búsqueda filtrada y detección de incompatibilidades (D.3)**, **preparación documental reutilizable (D.4)** y **seguimiento con alertas tempranas 30/15/7 días (D.5)**:

1. **D.2 Perfil sin fricción:** el estudiante accede directamente en *Modo Invitado* (filtros guardados localmente) o registra únicamente su correo electrónico si desea recibir recordatorios (LFPDPPP).
2. **D.3 Búsqueda y semáforo de incompatibilidad:** filtra por estado, plantel, promedio y tipo de apoyo; al pulsar *"Agregar"*, el sistema valida compatibilidad contra becas ya guardadas y advierte conflictos antes de iniciar trámites.
3. **D.4 Checklist reutilizable:** los documentos base (CURP, INE, constancia vigente, kardex) ya marcados en una beca se reutilizan automáticamente en las demás, mostrando barra de progreso y alertas de vigencia.
4. **D.5 Alertas y archivo automático:** ordena postulaciones con semáforo rojo/ámbar/verde (≤ 7, 8–15 y > 15 días) y retira automáticamente del catálogo activo toda beca cuya `fecha_cierre` haya vencido.

![Flujo del Estudiante: Búsqueda, Compatibilidad, Checklist y Alertas](assets/imagenes/diagramas/anexo_d_flujo_estudiante.png)

*Figura 1 a Figura 5. Mapa de navegación y flujos del estudiante (D.1–D.5) — versión interactiva en [flujo_estudiante.html](assets/diagramas_archify/workflow-flujo-estudiante/flujo_estudiante.html).*

---

## D.6 Flujo: publicación y verificación de convocatorias

Para garantizar confianza sin *scraping* autónomo, toda convocatoria ingresada por curadores, enviada por aliados universitarios públicos o reportada en un clic por la comunidad (*"Reportar cambio"*) pasa por validación humana obligatoria frente al dominio oficial emisor (`.gob.mx`, `.edu.mx` o fundación acreditada) antes de publicarse con sello y fecha de verificación, y expira automáticamente al concluir su plazo.

![Flujo Operativo de Curaduría Verificada y Caducidad Automática](assets/imagenes/diagramas/anexo_d_flujo_curaduria.png)

*Figura 6. Flujo de publicación, reporte comunitario, verificación oficial y caducidad automática — versión interactiva en [flujo_curaduria.html](assets/diagramas_archify/workflow-flujo-curaduria/flujo_curaduria.html).*
