# Anexo B. Diagramas de Arquitectura

> **Enfoque arquitectónico:** Monolito modular *serverless* ligero + SPA/PWA *mobile-first* (< 300 KB iniciales), diseñado para conectividad intermitente en el sureste, curaduría verificada con caducidad automática, reglas deterministas de incompatibilidad y cumplimiento estricto de la LFPDPPP.

---

## B.1 Diagrama de contexto

El sistema interactúa con cuatro actores y dos sistemas externos principales sin automatizar *scraping* ni envíos en portales gubernamentales; todo registro se realiza directamente en la fuente oficial verificada.

```mermaid
flowchart LR
    EST["Estudiantes Universitarios (5 estados del sureste)"] -->|"Consulta becas, checklist y alertas"| PLAT["Plataforma Centralizada de Becas"]
    CUR["Equipo Curador / Administrador"] -->|"Verifica fuentes, publica fichas y atiende reportes"| PLAT
    ALI["Aliados Universitarios (UADY / públicas - no monetario)"] -->|"Envía convocatorias oficiales para revisión"| PLAT
    PAT["Patrocinadores Educativos / RSE (desde Mes 4)"] -->|"Espacios contextuales etiquetados"| PLAT
    PLAT -->|"Redirige a postulación oficial"| EXT["Portales Oficiales Externos (SUBES, SEGEY, SIIES, Fundaciones)"]
    PLAT -->|"Envía recordatorios escalonados"| MAIL["Servicio de Correo Transaccional"]
```

*Figura 1. Diagrama de contexto del sistema (C4 Nivel 1).*

---

## B.2 Diagrama de contenedores o componentes

```mermaid
flowchart TB
    CLI["Web App SPA/PWA Mobile-First (HTML/CSS/JS ligero, caché local)"] -->|"HTTPS / JSON"| API["API Modular Serverless (Edge / REST)"]
    subgraph CORE["Módulos del Núcleo de Aplicación"]
        M1["Catálogo y Filtros Normalizados"]
        M2["Motor Determinista de Elegibilidad e Incompatibilidad"]
        M3["Gestor de Checklist Documental Reutilizable"]
        M4["Motor de Alertas y Caducidad Automática"]
        M5["Panel de Curaduría y Reportes Comunitarios"]
        M6["Gestor de Anuncios Contextuales y Donaciones (sin rastreo)"]
    end
    API --> CORE
    CORE --> DB["Base de Datos Relacional (PostgreSQL / Supabase)"]
    CRON["Tarea Programada Diaria (Cron)"] -->|"Cierra becas vencidas y dispara avisos"| M4
    M4 --> MAIL["Proveedor SMTP / Correo"]
```

*Figura 2. Diagrama de contenedores y componentes (C4 Nivel 2).*

---

## B.3 Modelo de datos

El esquema relacional normaliza requisitos documentales y reglas de incompatibilidad entre convocatorias, evitando por diseño tablas de rastreo publicitario o venta de datos socioeconómicos (LFPDPPP).

```mermaid
erDiagram
    USUARIO ||--o{ POSTULACION_CHECKLIST : "gestiona"
    USUARIO ||--o{ ALERTA : "recibe"
    CONVOCATORIA ||--o{ CONVOCATORIA_DOCUMENTO : "exige"
    REQUISITO_DOCUMENTO ||--o{ CONVOCATORIA_DOCUMENTO : "se reutiliza en"
    CONVOCATORIA ||--o{ REGLA_INCOMPATIBILIDAD : "origina"
    CONVOCATORIA ||--o{ POSTULACION_CHECKLIST : "es seguida en"
    CONVOCATORIA ||--o{ ALERTA : "genera"
    CONVOCATORIA ||--o{ REPORTE_COMUNITARIO : "recibe"

    USUARIO {
        uuid id PK
        string email
        string estado_residencia
        string tipo_plantel
        decimal promedio_referencia
        boolean modo_invitado
    }
    CONVOCATORIA {
        uuid id PK
        string titulo
        string institucion_emisora
        string estado_cobertura
        string ambito
        string tipo_apoyo
        string url_fuente_oficial
        date fecha_cierre
        date fecha_verificacion
        string estado_vigencia
    }
    REQUISITO_DOCUMENTO {
        uuid id PK
        string nombre_documento
        string guia_tramite_breve
    }
    CONVOCATORIA_DOCUMENTO {
        uuid convocatoria_id FK
        uuid documento_id FK
        boolean obligatorio
    }
    REGLA_INCOMPATIBILIDAD {
        uuid id PK
        uuid convocatoria_origen_id FK
        uuid convocatoria_destino_id FK
        string tipo_relacion
        string nota_explicativa
    }
    POSTULACION_CHECKLIST {
        uuid id PK
        uuid usuario_id FK
        uuid convocatoria_id FK
        uuid documento_id FK
        boolean completado
        string estado_tramite
    }
    ALERTA {
        uuid id PK
        uuid usuario_id FK
        uuid convocatoria_id FK
        int dias_anticipacion
        boolean enviada
    }
    REPORTE_COMUNITARIO {
        uuid id PK
        uuid convocatoria_id FK
        string tipo_reporte
        string estado_revision
    }
    PATROCINIO_CONTEXTUAL {
        uuid id PK
        string aliado_educativo
        string categoria_contexto
        boolean activo
    }
```

*Figura 3. Modelo de datos entidad-relación normalizado.*

---

## B.4 Diagrama de secuencia

Flujo crítico desde la consulta filtrada hasta la detección determinista de incompatibilidad, guardado de checklist y programación de alerta:

```mermaid
sequenceDiagram
    actor E as "Estudiante"
    participant UI as "Web App PWA"
    participant API as "API Serverless"
    participant R as "Motor de Incompatibilidad"
    participant DB as "PostgreSQL"

    E->>UI: "Aplica filtros (Estado, Nivel, Promedio)"
    UI->>API: "GET /convocatorias?estado=Yucatan&vigencia=abierta"
    API->>DB: "Consulta convocatorias vigentes y fecha_verificacion"
    DB-->>UI: "Lista normalizada + anuncio contextual por página"
    E->>UI: "Selecciona beca e intenta agregar a Mis Postulaciones"
    UI->>API: "POST /postulaciones/validar-compatibilidad"
    API->>R: "Cruza REGLA_INCOMPATIBILIDAD contra becas activas del usuario"
    R-->>UI: "Resultado: Compatible o Alerta de incompatibilidad + motivo"
    E->>UI: "Confirma guardado y activa recordatorios"
    API->>DB: "Crea POSTULACION_CHECKLIST (reutiliza docs) y ALERTA (30/15/7 d)"
    E->>UI: "Abre enlace a Fuente Oficial Verificada para postular"
```

*Figura 4. Diagrama de secuencia de búsqueda, validación de compatibilidad y alerta.*

---

## B.5 Diagrama de despliegue

```mermaid
flowchart LR
    CDN["Cloudflare Pages / Vercel CDN (Activos estáticos < 300 KB)"] -->|"Sirve SPA/PWA"| NAV["Navegador Móvil / Escritorio"]
    NAV -->|"HTTPS API"| EDGE["Funciones Serverless (Edge/Node)"]
    EDGE --> PG["Supabase PostgreSQL (BD + Auth opcional)"]
    CRON["Cron Diario Automatizado"] -->|"Expira becas vencidas"| EDGE
    EDGE --> SMTP["Resend / SMTP (Alertas por correo)"]
```

*Figura 5. Diagrama de despliegue serverless de costo operativo mínimo (~$1–$5 USD/mes en piloto; ~$30–$50 USD/mes regional).*

---

## B.6 Decisiones de arquitectura

#### Tabla 1. Decisiones de arquitectura (ADRs)

| Decisión | Alternativas consideradas | Justificación técnica y sostenible |
| :--- | :--- | :--- |
| **Monolito modular serverless** | Microservicios distribuidos / VPS 24/7 | Reduce costo fijo inicial a ~$1–$5 USD/mes, elimina mantenimiento de servidores y escala automáticamente en picos semestrales. |
| **Curaduría verificada + caducidad automática por fecha** | Scraping autónomo + extracción con IA/LLM | Garantiza 100 % de fidelidad jurídica con cero alucinaciones, cero costos de tokens y cierre automático inmediato al vencer plazos. |
| **Motor determinista de incompatibilidad en BD** | Texto libre sin relación entre becas | Evita que el estudiante pierda una beca federal/estatal por postular a dos apoyos incompatibles para el mismo fin. |
| **SPA/PWA *mobile-first* ultraligera (< 300 KB)** | App nativa pesada o sitio con librerías pesadas | Responde a ENDUTIH 2024 (Chiapas 50.7 % internet en hogares): carga rápido en datos móviles y reduce huella energética. |
| **Modo invitado + datos mínimos (LFPDPPP)** | Registro obligatorio y perfilado comercial | Elimina fricción de entrada y prohíbe almacenar o vender datos socioeconómicos a anunciantes. |
| **Publicidad contextual + patrocinio directo separado** | AdTech conductual con cookies de terceros | Cumple privacidad desde el diseño y permite monetizar éticamente sin rastrear al estudiante. |
