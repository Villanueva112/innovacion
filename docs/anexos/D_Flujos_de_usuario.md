# Anexo D. Flujos de Usuario

> **Alcance:** Flujos principales centrados en el estudiante (exploración sin registro obligatorio, búsqueda con validación de incompatibilidad, checklist reutilizable y alertas) más el flujo administrativo de curaduría sostenible.

---

## D.1 Mapa general de navegación

```mermaid
flowchart TD
    HOME["Inicio / Buscador de Becas (Modo Invitado)"] --> FIL["Catálogo Filtrado (Estado, Plantel, Promedio, Apoyo)"]
    FIL --> FICHA["Ficha Oficial Verificada + Semáforo de Compatibilidad"]
    HOME --> CAL["Calendario y Alertas (30 / 15 / 7 días)"]
    HOME --> APO["Transparencia y Donaciones Voluntarias"]
    FICHA -->|"Guardar para seguimiento"| AUTH["Cuenta Opcional (Correo) o Almacenamiento Local"]
    AUTH --> CHECK["Gestor de Checklist Documental Reutilizable"]
    FICHA -->|"Enlace externo"| OFICIAL["Portal Oficial de la Convocatoria"]
    FICHA -->|"Botón 1 clic"| REP["Reportar Cambio / Enlace Caído"]
    ADMIN["Panel de Curaduría (Admin)"] --> REV["Cola de Reportes y Altas Universitarias"]
    ADMIN --> PUB["Publicación con Sello de Fuente Verificada"]
```

*Figura 1. Mapa general de navegación.*

---

## D.2 Flujo: registro y creación del perfil

- **Actor:** Estudiante universitario.
- **Inicio:** Ingreso a la plataforma web desde móvil o escritorio.
- **Pasos:** (1) El sistema permite **explorar y filtrar de inmediato en modo invitado** sin muro de registro; (2) opcionalmente, el estudiante selecciona entidad, tipo de plantel (público/privado), semestre y promedio aproximado; (3) si desea alertas por correo o sincronizar su checklist entre dispositivos, registra únicamente correo electrónico y contraseña.
- **Excepciones:** Si omite registro, el perfil y checklist temporal se guardan localmente en el navegador; si ingresa correo inválido, se solicita corrección sin perder filtros aplicados.
- **Resultado:** Perfil académico mínimo configurado en cumplimiento estricto de la LFPDPPP.

```mermaid
flowchart TD
    A["Ingresa a la plataforma"] --> B{"¿Desea crear cuenta?"}
    B -->|"No (Modo Invitado)"| C["Configura filtros locales en navegador"]
    B -->|"Sí (para alertas por correo)"| D["Captura correo y estado/plantel"]
    D --> E{"¿Correo válido?"}
    E -->|"No"| D
    E -->|"Sí"| F["Guarda perfil mínimo (LFPDPPP)"]
    C --> G["Accede a catálogo filtrado"]
    F --> G
```

*Figura 2. Flujo de registro y creación del perfil.*

---

## D.3 Flujo: búsqueda y selección de una beca

- **Actor:** Estudiante universitario.
- **Inicio:** Vista del buscador centralizado.
- **Pasos:** (1) Aplica filtros combinados (estado, modalidad, promedio mínimo, tipo de apoyo: manutención, transporte, colegiatura); (2) selecciona una convocatoria vigente con sello de fecha de verificación; (3) revisa requisitos en lenguaje claro y enlace a la fuente oficial; (4) al pulsar *"Agregar a mi lista"*, el **motor determinista de compatibilidad** cruza la beca contra las becas ya guardadas por el estudiante.
- **Excepciones:** Si existe regla de incompatibilidad (ej. dos becas públicas federales/estatales para el mismo fin), el sistema despliega advertencia explícita explicando el motivo antes de confirmar; si no hay resultados con los filtros actuales, sugiere relajar un criterio o consultar becas próximas.
- **Resultado:** Beca compatible agregada al seguimiento con certeza de requisitos y fuente oficial.

```mermaid
flowchart TD
    A["Aplica filtros por perfil"] --> B{"¿Hay convocatorias vigentes?"}
    B -->|"No"| C["Sugiere ampliar filtros o ver Próximas"]
    B -->|"Sí"| D["Muestra tarjetas con fecha de cierre y fuente"]
    D --> E["Abre ficha y pulsa Agregar"]
    E --> F{"¿Compatible con becas ya guardadas?"}
    F -->|"Incompatibilidad detectada"| G["Muestra alerta de duplicidad y motivo"]
    G --> H{"¿Reemplazar o conservar actual?"}
    F -->|"Compatible"| I["Agrega a Mis Postulaciones"]
    H -->|"Confirmar cambio"| I
```

*Figura 3. Flujo de búsqueda, filtrado y validación de compatibilidad.*

---

## D.4 Flujo: preparación de documentos

- **Actor:** Estudiante universitario.
- **Inicio:** Módulo *Checklist Documental*.
- **Pasos:** (1) El sistema genera la lista de requisitos de la beca seleccionada vinculándola al catálogo normalizado de documentos base (CURP, INE, constancia de estudios/kardex, comprobante de domicilio e ingresos); (2) documentos previamente marcados como *"Listo"* en otra beca se pre-marcan automáticamente; (3) el estudiante consulta la guía breve de cada requisito y actualiza su progreso visual.
- **Excepciones:** Si una convocatoria exige vigencia reciente (ej. constancia < 30 días), el sistema muestra etiqueta de *"Verificar vigencia"* para evitar rechazos.
- **Resultado:** Expediente completo y verificado sin trámites ni impresiones duplicadas antes de abrir el portal oficial.

```mermaid
flowchart TD
    A["Abre Checklist de la beca"] --> B["Cruza requisitos con documentos base del usuario"]
    B --> C{"¿Documento ya marcado como Listo?"}
    C -->|"Sí"| D["Pre-marca reutilizable y valida vigencia"]
    C -->|"No"| E["Muestra guía breve de trámite"]
    E --> F["Usuario marca avance (En trámite / Listo)"]
    D --> G["Actualiza barra de progreso"]
    F --> G
    G --> H{"¿100% documentos listos?"}
    H -->|"Sí"| I["Habilita acceso directo a Fuente Oficial para postular"]
    H -->|"No"| E
```

*Figura 4. Flujo de preparación documental reutilizable.*

---

## D.5 Flujo: seguimiento y alertas

- **Actor:** Estudiante y tarea programada del sistema (*Cron*).
- **Inicio:** Beca guardada en seguimiento o calendario.
- **Pasos:** (1) El calendario ordena postulaciones por proximidad de cierre usando semáforo visual (verde > 15 días, ámbar 8–15 días, rojo ≤ 7 días); (2) si el usuario habilitó cuenta/correo, recibe recordatorios automáticos a 30, 15 y 7 días antes del cierre; (3) al pasar la `fecha_cierre`, el sistema cambia automáticamente el estado a *"Cerrada — ciclo estimado próximo año"* para no mostrar convocatorias caducas como activas.
- **Excepciones:** Si la fuente oficial amplía prórroga y se verifica actualización, se reactiva la alerta con la nueva fecha.
- **Resultado:** Cero oportunidades perdidas por olvido y catálogo siempre vigente.

```mermaid
flowchart TD
    A["Beca guardada en Calendario"] --> B["Calcula días restantes y semáforo"]
    B --> C{"¿Faltan 30, 15 o 7 días?"}
    C -->|"Sí y usuario opt-in"| D["Envía alerta por correo"]
    B --> E{"¿Fecha actual > fecha_cierre?"}
    E -->|"No"| F["Permanece como Abierta en catálogo"]
    E -->|"Sí"| G["Pasa automáticamente a Cerrada / Archivo próximo ciclo"]
```

*Figura 5. Flujo de seguimiento, alertas escalonadas y caducidad automática.*

---

## D.6 Flujo: publicación y verificación de convocatorias

- **Actor:** Curador/Administrador, Aliado Universitario (envío) y Estudiante (reporte comunitario).
- **Inicio:** Nueva convocatoria oficial, ventana cíclica semestral o reporte de 1 clic *"Reportar cambio / enlace caído"*.
- **Pasos:** (1) Un aliado universitario o curador carga ficha estructurada (requisitos, documentos base, reglas de incompatibilidad, fecha de cierre y URL oficial); o bien un estudiante envía un reporte comunitario; (2) el curador contrasta directamente contra el portal o diario oficial emisor; (3) una vez validado, registra `fecha_verificacion` y publica.
- **Excepciones:** Si la fuente no puede verificarse en un dominio oficial o institucional legítimo, la ficha se rechaza y no se publica.
- **Resultado:** Información confiable, trazable y sostenible operativamente.

```mermaid
flowchart TD
    A["Origen: Curador / Aliado Universitario / Reporte 1-clic"] --> B["Ingresa a cola de revisión administrativa"]
    B --> C["Curador verifica datos en fuente oficial (.gob.mx / .edu.mx)"]
    C --> D{"¿Fuente y vigencia confirmadas?"}
    D -->|"No"| E["Rechaza o marca como No verificada / Cerrada"]
    D -->|"Sí"| F["Normaliza requisitos, incompatibilidades y fecha_verificacion"]
    F --> G["Publica ficha con sello de Fuente Oficial Verificada"]
```

*Figura 6. Flujo de publicación, reporte comunitario y verificación oficial.*
