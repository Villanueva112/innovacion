## 3. Propuesta de proyecto de ingeniería de software

### 3.1 Descripción de la solución

#### 3.1.1 Qué hace el software
**Tsool Becas** *(del maya yucateco tsool: ordenar, alinear, poner en secuencia)* es una plataforma web *mobile-first* centralizada para el acceso a becas universitarias en el sureste de México, enfocada en cinco capacidades verificables:
1. **Buscador normalizado con evaluación regla por regla:** permite consultar convocatorias vigentes según entidad, tipo de plantel (público o privado), promedio, semestre y tipo de apoyo, sin registro obligatorio para explorar y mostrando qué criterios cumple el estudiante.
2. **Semáforo determinista de incompatibilidad:** cruza reglas oficiales de no duplicidad entre programas guardados (p. ej., SUBES federal frente a manutención estatal) mediante comparador lado a lado antes de postular, destacando apoyos sí acumulables (p. ej., transporte).
3. **Gestor y checklist documental reutilizable + impacto personal:** agrupa documentos base (CURP, INE, constancia vigente, kardex, comprobantes) compartidos entre varias convocatorias para evitar trámites e impresiones duplicadas, estimando hojas y traslados ahorrados.
4. **Calendario de alertas tempranas (.ics) y caducidad automática:** ordena postulaciones por días restantes (semáforo ≤ 7, 8–15 y > 15 días), permite exportar recordatorios estándar `.ics` (o activar avisos opt-in por correo 30, 15 y 7 días) y archiva automáticamente convocatorias vencidas.
5. **Trazabilidad oficial y curaduría sostenible:** cada ficha exhibe enlace directo al portal oficial emisor, fecha de última verificación humana y un botón de un clic (*"Reportar cambio"*) conectado a la cola de revisión administrativa. El sistema **no emplea motores de IA, NLP ni scraping autónomo** en producción, evitando alucinaciones en requisitos legales y sobrecostos operativos.

#### 3.1.2 Cómo funciona para el usuario
El estudiante ingresa en **Modo Invitado** (Figura 1), configura opcionalmente su estado, plantel y promedio, y obtiene un catálogo filtrado con fecha de verificación visible. Al seleccionar una beca, revisa requisitos traducidos a lenguaje sencillo y pulsa *"Agregar a Mis Postulaciones"*. El sistema valida compatibilidad contra sus becas activas, genera su checklist documental reutilizable con barras de progreso y activa el calendario de vencimientos antes de redirigirlo al portal oficial correspondiente para completar su registro (flujos completos en Anexo D).

![Vista principal del prototipo navegable](assets/imagenes/mockups/c1_inicio.png)

*Figura 1. Vista principal de la solución y flujo de mockup navegable (capturas completas en Anexos C y E).*

#### 3.1.3 Evidencia de Design Thinking
El diseño siguió las cinco etapas de *Design Thinking* (Anexo A), reconocidas por el Manual de Oslo (OECD & Eurostat, 2018, §4.15, §5.94–5.99) como capacidades formales de diseño para la innovación en servicios (Tabla 4).

#### Tabla 4. Resumen de las etapas de Design Thinking

| Etapa | Herramienta / Actividad ejecutada | Aporte directo al producto |
| :--- | :--- | :--- |
| **1. Empatizar** | Sesiones cualitativas en línea + Mapa de Empatía (Anexo G). | Reveló asimetría informativa, estrés financiero y uso improvisado de capturas/notas. |
| **2. Definir** | Dos arquetipos regionales, POV, *Customer Journey Map* y tres HMW. | Priorizó modo invitado sin fricción, diseño ligero móvil y guías claras de requisitos. |
| **3. Idear** | Lluvia de ideas, listado de atributos (Ortiz & Nagles, 2013) y matriz impacto/esfuerzo. | Seleccionó curaduría verificada + reglas deterministas; descartó IA/scraping por costo y riesgo. |
| **4. Prototipar** | Bocetos de baja fidelidad → Prototipo navegable **Tsool Becas** HTML/CSS/JS (Anexos C y E). | Validó navegación *mobile-first* (< 115 KB; ~109 KB reales) con 10 convocatorias de referencia. |
| **5. Evaluar** | Verificación heurística de Nielsen y recorrido de 10 casos de prueba (`CP-01` a `CP-10`) sobre el mockup. | Confirmó detección de incompatibilidad, reutilización documental y flujo de reporte comunitario. |

### 3.2 Innovación tecnológica

#### 3.2.1 Componente tecnológico clave
Conforme al **Manual de Oslo (OECD & Eurostat, 2018, §3.30–3.49)**, el proyecto materializa una **innovación conjunta de producto (servicio digital y *knowledge-capturing product*) y de proceso de negocio** en sistemas de información y distribución de servicios públicos. Frente a directorios estáticos convencionales, su núcleo diferenciador radica en la combinación de: (a) **taxonomía relacional normalizada de elegibilidad e incompatibilidad** entre esquemas federales, estatales y privados; (b) **reutilización transversal de requisitos documentales**; (c) **arquitectura estática/*serverless* ultraligera** (< 300 KB por carga) adaptada a la brecha de conectividad del sureste (INEGI, 2024a); y (d) **ciclo de vigencia verificada** con expiración automática por fecha.

#### 3.2.2 Resultados de búsquedas de patentes, diseños, marcas y artículos
Mediante vigilancia tecnológica estructurada en cuatro frentes (Ortiz & Nagles, 2013, Tabla 4.3, p. 242; detalles en Anexo F), se analizaron bases internacionales y nacionales:
- **Patentes (Google Patents / Espacenet):** Se identificaron antecedentes estadounidenses como `US10068304B1` (motor genérico de emparejamiento), `US20160125561A1 / US11393061B2` (familia Scholly, buscador comercial estadounidense por suscripción) y `US6345278B1` (motor universal de formularios). Ninguno posee validez territorial en México ni modela reglas de incompatibilidad del ecosistema SUBES/estatal del sureste.
- **Diseños industriales y marcas (IMPI):** Los diseños puramente funcionales en interfaces web no son registrables como diseño industrial (Ortiz & Nagles, 2013, p. 265). Tras evaluar denominaciones previas (`BecaSur`, `RutaBeca` y `KaanBeca`), se seleccionó **Tsool Becas** y se realizó búsqueda oficial en **MARCIA-IMPI** (02-dic-2026) en **Clases Niza 41 y 42**: la consulta por `"Tsool Becas"` arrojó 0 colisiones idénticas (los 4,342 registros corresponden al término genérico *"Becas"*) y la consulta por `"Tsool"` mostró cero registros con raíz `Tsool` en Clase 41, identificando únicamente antecedentes fonéticos en Clase 42 (`TXOOL` Reg. 1785249 y `TSOOLIK` Exp. 3683517 en trámite), por lo que se recomienda registro como **marca mixta** (logotipo + denominación) priorizando Clases 41 y 42 (Anexo F).
- **Artículos científicos (SciELO / Redalyc):** La literatura mexicana confirma que el abandono universitario responde a presión económica e insuficiencia de orientación administrativa oportuna, especialmente en el sureste mexicano, y que las becas pierden eficacia sin acompañamiento accesible (De Vries et al., 2011; Cuéllar Martínez, 2011; Heffington et al., 2024).
- **Estrategia de protección:** Al no ser patentable el software puro ni las formas de presentar información (LFPPI México; Ortiz & Nagles, 2013, Tabla 4.7), la protección integral se articula mediante **Derechos de Autor (INDAUTOR)** sobre código fuente y base de datos curada, y **Registro de Marca (IMPI)** (OECD & Eurostat, 2018, Tabla 5.1).

#### 3.2.3 Nivel de madurez tecnológica
El proyecto se ubica honestamente en **TRL 3–4**: cuenta con validación del problema regional, modelo de datos relacional normalizado, diagramas de arquitectura C4, flujos de usuario y **mockups navegables de alta fidelidad** validados mediante casos de prueba en entorno controlado (Anexo E), correspondiendo a una actividad de innovación pre-implementación comercial (OECD & Eurostat, 2018, §3.69).

### 3.3 Arquitectura y metodología

#### 3.3.1 Arquitectura de software
Se adopta una arquitectura de **monolito modular *serverless*** desacoplada en dos capas ligeras (Figura 2; detalle completo en Anexo B): una aplicación web SPA/PWA servida desde red de distribución de contenido (CDN) y una API *serverless* modular compuesta por seis módulos cohesivos (catálogo y filtros, motor determinista de compatibilidad, gestor de checklist, alertas y caducidad automática por *cron* diario, panel de curaduría/reportes y gestor de espacios contextuales sin rastreo), respaldados por una base de datos relacional SQL gestionada.

![Arquitectura general de la solución](assets/imagenes/diagramas/anexo_b_arquitectura.png)

*Figura 2. Arquitectura general de la solución (diagramas C4, ER, secuencia y flujo detallados en los Anexos B y D).*

#### 3.3.2 Stack tecnológico

#### Tabla 5. Stack tecnológico seleccionado

| Capa | Tecnología propuesta | Servicio que brinda y justificación técnica/financiera |
| :--- | :--- | :--- |
| **Frontend (SPA/PWA)** | Aplicación web estándar ligera (HTML5, CSS3 y JS modular) | Se apoya en tecnologías web abiertas para ofrecer una interfaz *mobile-first* < 300 KB, rápida en redes móviles de baja conectividad (INEGI, 2024a) y sin atadura a un *framework* específico. |
| **Backend / API** | Monolito modular en ejecución *serverless* (API REST JSON) | Plataforma de cómputo bajo demanda que ejecuta únicamente las peticiones activas, evitando servidores ociosos 24/7 y escalando automáticamente en picos semestrales. |
| **Base de datos y Auth** | Servicio gestionado de base de datos relacional SQL en la nube | Brinda persistencia estructurada, integridad referencial para reglas de incompatibilidad/checklist y autenticación opcional sin administrar motores propios en etapa inicial. |
| **Despliegue y Cron** | Plataforma de alojamiento web estático con CDN y programador de tareas | Sirve archivos estáticos desde nodos cercanos al usuario con costo inicial mínimo y ejecuta diariamente la caducidad automática de becas vencidas. |
| **Alertas por correo** | Servicio de mensajería transaccional en la nube (SMTP/API) | Gestiona la entrega confiable de recordatorios escalonados (30, 15 y 7 días) con consentimiento explícito del estudiante (LFPDPPP). |

#### 3.3.3 Metodología de desarrollo
Para la evolución hacia producto mínimo viable (TRL 5–7) se adopta **Scrum ligero** combinado con tablero **Kanban** para la curaduría continua: iteraciones (*sprints*) de dos semanas orientadas a entregables incrementales, pruebas de usabilidad y validación semestral de convocatorias, con cinco frentes de responsabilidad claramente asignados dentro del equipo.
