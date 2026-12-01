# Anexo B. Diagramas de Arquitectura

> **Enfoque arquitectónico:** Monolito modular *serverless* ligero + aplicación web SPA/PWA *mobile-first* (< 300 KB iniciales), agnóstico a proveedor de nube, diseñado para conectividad intermitente en el sureste, curaduría verificada con caducidad automática, reglas deterministas de incompatibilidad y cumplimiento estricto de la LFPDPPP.

---

## B.1 Diagrama de contexto y B.2 Diagrama de contenedores o componentes

El sistema interactúa con estudiantes, curadores, aliados universitarios públicos (difusión no monetaria) y patrocinadores educativos/RSE privados (desde el Mes 4), apoyándose en servicios en la nube desacoplados: alojamiento web estático con red de distribución de contenido (CDN), ejecución *serverless* bajo demanda para el monolito modular, servicio gestionado de base de datos relacional SQL, programador diario de caducidad y servicio de correo transaccional en la nube. Todo registro final de becas se realiza directamente en los portales oficiales externos sin automatizar *scraping*.

![Arquitectura Modular Serverless de la Plataforma](assets/imagenes/diagramas/anexo_b_arquitectura.png)

*Figura 1 y Figura 2. Diagrama de contexto y contenedores del sistema — versión interactiva en [arquitectura_plataforma.html](assets/diagramas_archify/architecture-plataforma/arquitectura_plataforma.html).*

---

## B.3 Modelo de datos

El esquema relacional normalizado modela convocatorias, requisitos documentales reutilizables, reglas explícitas de incompatibilidad, checklists, alertas y reportes comunitarios, evitando por diseño cualquier tabla de rastreo publicitario o venta de datos socioeconómicos (LFPDPPP).

![Modelo Relacional Normalizado](assets/imagenes/diagramas/anexo_b_erd.png)

*Figura 3. Modelo de datos entidad-relación normalizado — versión interactiva en [modelo_datos_becas.html](assets/diagramas_archify/erd-modelo-datos/modelo_datos_becas.html).*

---

## B.4 Diagrama de secuencia

Secuencia crítica desde la consulta filtrada en modo invitado o cuenta hasta la validación determinista de incompatibilidades, guardado de checklist documental reutilizable y apertura de la fuente oficial verificada.

![Secuencia de búsqueda, compatibilidad y alerta](assets/imagenes/diagramas/anexo_b_secuencia.png)

*Figura 4. Diagrama de secuencia de búsqueda, validación de compatibilidad y alerta — versión interactiva en [secuencia_compatibilidad.html](assets/diagramas_archify/sequence-compatibilidad/secuencia_compatibilidad.html).*

---

## B.5 Diagrama de despliegue

La topología de despliegue distribuye activos estáticos (< 300 KB) mediante una plataforma de alojamiento web con CDN global, conecta peticiones JSON hacia funciones *serverless* sin servidores dedicados 24/7, persiste datos en un servicio SQL gestionado con seguridad a nivel de fila y ejecuta un programador diario (*cron*) que cierra convocatorias vencidas y dispara alertas por servicio SMTP/API en la nube (costo operativo estimado: **~$1–$5 USD/mes** en piloto y **~$30–$50 USD/mes** a escala de 5 estados; ver detalle visual en la Figura 1).

*Figura 5. Topología de despliegue serverless agnóstica a proveedor (integrada en el mapa de arquitectura de la Figura 1).*

---

## B.6 Decisiones de arquitectura

#### Tabla 1. Decisiones de arquitectura (ADRs)

| Decisión | Alternativas consideradas | Justificación técnica y sostenible |
| :--- | :--- | :--- |
| **Monolito modular *serverless* agnóstico a proveedor** | Microservicios distribuidos o VPS encendido 24/7 | Ejecuta lógica bajo demanda con costo fijo inicial de ~$1–$5 USD/mes, evita administración de servidores y permite migrar entre proveedores estándar. |
| **Curaduría verificada + caducidad automática por fecha** | *Scraping* autónomo + extracción con IA/LLM | Garantiza 100 % de fidelidad jurídica con cero alucinaciones, cero costos de tokens y cierre automático inmediato al vencer plazos. |
| **Motor determinista de incompatibilidad en BD SQL** | Texto libre sin relación entre convocatorias | Evita que el estudiante pierda una beca federal o estatal por postular simultáneamente a dos apoyos incompatibles para el mismo fin. |
| **Web SPA/PWA *mobile-first* con HTML5/CSS3/JS estándar (< 300 KB)** | App nativa pesada o *framework* monolítico pesado | Responde a ENDUTIH 2024 (Chiapas 50.7 % internet en hogares): carga veloz en redes móviles rurales y sin atadura a un *framework*. |
| **Modo invitado + datos mínimos (LFPDPPP)** | Registro obligatorio y perfilado comercial | Elimina fricción de entrada y prohíbe almacenar documentos sensibles o vender datos socioeconómicos a anunciantes. |
| **Publicidad contextual + patrocinio directo separado** | *AdTech* conductual con *cookies* de terceros | Cumple privacidad desde el diseño y permite monetizar éticamente sin rastrear al estudiante. |
