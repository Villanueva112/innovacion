# Trazabilidad de Activos Visuales y Diagramas — Equipo Munin

> **Propósito:** Registro auditable de cada diagrama interactivo (`archify`), captura de mockup navegable, gráfica cuantitativa e ilustración editorial generada y guardada de forma independiente en `assets/`, indicando su origen técnico y en qué secciones/anexos se integra.

---

## 1. Diagramas Interactivos (`archify`) y Exportaciones PNG

| Activo visual (PNG incrustado) | Fuente JSON y HTML interactivo (`archify`) | Método de generación y validación | Ubicación en documento |
| :--- | :--- | :--- | :--- |
| [anexo_b_arquitectura.png](../assets/imagenes/diagramas/anexo_b_arquitectura.png) | [candidate.json](../assets/diagramas_archify/architecture-plataforma/candidate.json) · [arquitectura_plataforma.html](../assets/diagramas_archify/architecture-plataforma/arquitectura_plataforma.html) | `archify` (`architecture`, perfil `showcase`, 9/9 checks ok, 0 errores/warnings) + captura Chromium | Anexo B (B.1, B.2, B.5) y Propuesta Secc. 3.3 (Fig. 2) |
| [anexo_b_erd.png](../assets/imagenes/diagramas/anexo_b_erd.png) | [candidate.json](../assets/diagramas_archify/erd-modelo-datos/candidate.json) · [modelo_datos_becas.html](../assets/diagramas_archify/erd-modelo-datos/modelo_datos_becas.html) | `archify` (`erd`, perfil `standard`, 9 tablas, 0 errores) + captura Chromium | Anexo B (B.3) |
| [anexo_b_secuencia.png](../assets/imagenes/diagramas/anexo_b_secuencia.png) | [candidate.json](../assets/diagramas_archify/sequence-compatibilidad/candidate.json) · [secuencia_compatibilidad.html](../assets/diagramas_archify/sequence-compatibilidad/secuencia_compatibilidad.html) | `archify` (`sequence`, perfil `showcase`, 0 errores/warnings) + captura Chromium | Anexo B (B.4) |
| [anexo_d_flujo_estudiante.png](../assets/imagenes/diagramas/anexo_d_flujo_estudiante.png) | [candidate.json](../assets/diagramas_archify/workflow-flujo-estudiante/candidate.json) · [flujo_estudiante.html](../assets/diagramas_archify/workflow-flujo-estudiante/flujo_estudiante.html) | `archify` (`workflow` v2, perfil `showcase`, 0 errores/warnings) + captura Chromium | Anexo D (D.1–D.5) |
| [anexo_d_flujo_curaduria.png](../assets/imagenes/diagramas/anexo_d_flujo_curaduria.png) | [candidate.json](../assets/diagramas_archify/workflow-flujo-curaduria/candidate.json) · [flujo_curaduria.html](../assets/diagramas_archify/workflow-flujo-curaduria/flujo_curaduria.html) | `archify` (`workflow` v2, perfil `showcase`, 0 errores/warnings) + captura Chromium | Anexo D (D.6) |

---

## 2. Capturas del Mockup Navegable de Alta Fidelidad

| Imagen PNG | Ruta de origen | Pantalla representada | Ubicación en documento |
| :--- | :--- | :--- | :--- |
| [c1_inicio.png](../assets/imagenes/mockups/c1_inicio.png) | `index.html#inicio` | Inicio, modo invitado y bloque de donación voluntaria | Anexo C (C.2.1) y Propuesta Secc. 3.1 (Fig. 1) |
| [c2_perfil.png](../assets/imagenes/mockups/c2_perfil.png) | `index.html#perfil` | Filtros mínimos de perfil (LFPDPPP) | Anexo C (C.2.2) |
| [c3_becas.png](../assets/imagenes/mockups/c3_becas.png) | `index.html#becas` | Explorador de becas verificadas + anuncio contextual ético | Anexo C (C.2.3) y Anexo E (Fig. 1) |
| [c4_detalle_incompatibilidad.png](../assets/imagenes/mockups/c4_detalle_incompatibilidad.png) | `index.html#incompatibilidad` | Ficha oficial + modal de alerta de incompatibilidad | Anexo C (C.2.4) y Anexo E (Fig. 2) |
| [c5_documentos.png](../assets/imagenes/mockups/c5_documentos.png) | `index.html#documentos` | Checklist documental reutilizable con barra de progreso | Anexo C (C.2.5) |
| [c6_alertas_curaduria.png](../assets/imagenes/mockups/c6_alertas_curaduria.png) | `index.html#alertas` | Semáforo de plazos, archivo vencido y cola de curaduría | Anexo C (C.2.6) |

---

## 3. Gráficas Cuantitativas e Ilustración Editorial

| Imagen | Origen / Generador | Datos o propósito | Ubicación en documento |
| :--- | :--- | :--- | :--- |
| [grafica_sureste_indicadores.png](../assets/imagenes/graficas/grafica_sureste_indicadores.png) | [generar_visuales.py](../scripts/generar_visuales.py) (SVG → PNG) | Matrícula superior (SEP 2023–2024), pobreza (CONEVAL 2024) e internet en hogares (ENDUTIH 2024) en los 5 estados | Anexo G (Fig. 1) y Propuesta Secc. 2.2 |
| [grafica_modelo_financiero.png](../assets/imagenes/graficas/grafica_modelo_financiero.png) | [generar_visuales.py](../scripts/generar_visuales.py) (SVG → PNG) | Comparativa mensual de costos *serverless* vs. modelo de 3 capas (Piloto vs. Escala Sureste) | Anexo H (Fig. 1) y Propuesta Secc. 5.3 |
| [anexo_a_contexto_estudiantes.jpg](../assets/imagenes/ilustraciones/anexo_a_contexto_estudiantes.jpg) | Subagente `image-generator` (vectorial editorial sin texto) | Representación visual del contexto estudiantil *mobile-first* del sureste (Anexo A) | Anexo A (A.1) |
