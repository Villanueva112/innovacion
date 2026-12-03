## 4. Análisis de factibilidad técnica

### 4.1 Herramientas tecnológicas disponibles
La solución se apoya exclusivamente en tecnologías web estándar maduras y servicios en la nube de acceso inmediato, sin amarrarse a un proveedor único: estándares web abiertos (HTML5/CSS3/JS) para el cliente *mobile-first*, una plataforma de alojamiento estático con red de distribución de contenido (CDN) para entregar la interfaz velozmente, ejecución *serverless* bajo demanda para la API modular, un servicio gestionado de base de datos relacional SQL con autenticación opcional y un servicio de correo transaccional en la nube. No requiere licenciamiento propietario costoso, hardware especializado ni motores de inteligencia artificial en producción.

### 4.2 Revisión del estado de la técnica
El análisis comparativo del estado de la técnica (Anexo F) evidencia que la innovación en plataformas de becas no depende de algoritmos opacos ni de automatización invasiva sobre portales gubernamentales, los cuales suelen bloquear rastreadores (*scrapers*) o cambiar su estructura HTML cada ciclo escolar. La práctica técnica más robusta y sostenible para proyectos cívico-educativos regionales combina **normalización relacional de reglas de elegibilidad**, **curaduría humana asistida por validación comunitaria** y **caducidad automatizada basada en fecha**, garantizando fidelidad jurídica frente a las reglas de operación oficiales (Ortiz & Nagles, 2013, Cap. 4).

### 4.3 Requerimientos técnicos y recursos
- **Requerimientos operativos mínimos (Piloto Meses 1–3 en Yucatán):** dominio anual `.mx`/`.com` (~$300 MXN/año), plataforma de alojamiento estático con CDN y cómputo *serverless* en nivel inicial sin costo, servicio gestionado de base de datos relacional SQL en capa inicial (suficiente para almacenar el catálogo y atender decenas de miles de consultas mensuales) y equipo de cómputo estándar del equipo. Costo directo de cómputo/servicios *cloud*: **~$1 a $5 USD/mes (~$20 a $100 MXN)**; sumando el prorrateo de dominio y reserva operativa (Anexo H, Tabla H.5), el costo técnico fijo total es de **~$300 MXN/mes**.
- **Requerimientos a escala regional (Meses 4–12, cinco estados):** escalamiento a plan de pago estándar de base de datos SQL gestionada (~$25 USD/mes) y servicio de correo transaccional en la nube (~$10–$20 USD/mes), manteniendo el costo técnico de cómputo en **~$30 a $50 USD/mes (~$600 a $1,000 MXN)** y un costo técnico fijo total (con dominio y reserva operativa; Anexo H, Tabla H.5) de **~$1,400 a $1,800 MXN/mes**, sin servidores dedicados encendidos 24/7.
- **Requerimientos del usuario final:** cualquier teléfono inteligente o computadora con navegador web moderno y conectividad móvil básica (carga inicial < 300 KB).

### 4.4 Seguridad y protección de datos personales
El sistema incorpora **privacidad desde el diseño** en estricto apego a la **Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)**:
1. **Minimización de datos:** exploración completa en **Modo Invitado** sin registro; cuando el alumno solicita alertas, únicamente se almacena correo electrónico y filtros básicos (estado, tipo de plantel, promedio referencial). No se recopilan CURP, INE, domicilio, ingresos exactos ni archivos documentales sensibles en servidor.
2. **Aislamiento comercial ético:** prohibición arquitectónica de vender, ceder o cruzar perfiles socioeconómicos con redes publicitarias; los anuncios contextuales dependen del tema de la página y no del historial del estudiante.
3. **Seguridad básica:** cifrado HTTPS/TLS en tránsito, políticas de seguridad a nivel de fila (*Row-Level Security*) en la base de datos relacional SQL gestionada (p. ej., PostgreSQL) y verificación de dominio oficial antes de publicar cualquier enlace externo.

### 4.5 Riesgos técnicos y mitigación

#### Tabla 6. Riesgos técnicos y operativos

| Riesgo identificado | Probabilidad / Impacto | Estrategia de mitigación integrada en el diseño |
| :--- | :---: | :--- |
| **Desactualización de fechas o enlaces rotos en convocatorias** | Alta / Crítico | Caducidad automática diaria por `fecha_cierre`, calendario cíclico semestral (ene–feb y ago–sep) y botón comunitario de 1 clic (*"Reportar cambio"*) atendido en < 24 h. |
| **Picos de tráfico en cierres de SUBES o inicio de ciclo** | Media / Alto | Activos estáticos cacheados en CDN global y base de datos *serverless* con escalamiento automático sin saturación de servidor único. |
| **Enlaces apócrifos o suplantación en sugerencias externas** | Baja / Crítico | Moderación administrativa obligatoria con validación de dominios oficiales (`.gob.mx`, `.edu.mx`, fundaciones acreditadas) previa a publicación. |
| **Conectividad lenta o intermitente en municipios rurales** | Alta / Medio | Paquete web ligero < 300 KB, sin librerías pesadas, caché local de checklist en navegador y diseño *mobile-first*. |
| **Exceder límites iniciales de la nube gratuita** | Media / Bajo | Monitoreo de consumo mensual y activación de patrocinios privados/RSE desde el Mes 4 para cubrir el escalamiento al plan estándar (~$25 USD/mes). |

### 4.6 Conclusión de factibilidad
Con base en las herramientas disponibles, el costo marginal casi nulo de la arquitectura *serverless*, la ausencia de dependencias de IA costosas y las salvaguardas operativas de curaduría y privacidad, la solución es **técnica, operativa y legalmente factible** para iniciar piloto inmediato en Yucatán y escalar progresivamente a los cinco estados del sureste.
