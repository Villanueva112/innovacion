# Análisis Estratégico Profundo: Valor, Viabilidad y Monetización

> **Propósito:** Memo crítico para alinear nuestras decisiones con el **80 % del puntaje de la rúbrica escrita** (Desarrollo Sostenible 30 %, Ingeniería de Software 30 %, Innovación/PI/TRL 20 %) más Viabilidad/Modelo de Negocio (10 %).

---

## 1. ¿Vale la pena el proyecto? Sí, por tres brechas regionales reales

El problema en el sureste **no es falta de becas**, sino una **asimetría informativa y administrativa** que castiga exactamente al estudiante con menos margen:

1. **Paradoja socioeconómica:** En los 5 estados del sureste hay más de **416,000 universitarios**, pero la pobreza multidimensional alcanza **65.96 % en Chiapas**, **36.74 % en Campeche**, **34.8 % en Tabasco** y **26.3 % en Yucatán** (CONEVAL, 2024). A tasa nacional de abandono superior (7.1 %; SEP 2024), cerca de **30,000 estudiantes al año** truncan su carrera, concentrándose más de un tercio de la deserción en los dos deciles más pobres (ENIGH).
2. **Costo de oportunidad del tiempo:** Quien estudia y trabaja o viaja desde municipios fuera de la capital no tiene horas libres para revisar 12 portales/PDFs distintos cada semana. Como arrojó nuestra etapa *Empatizar*, el estudiante termina usando notas de voz y capturas de pantalla hasta que descubre la convocatoria con el plazo vencido.
3. **Reglas ocultas de incompatibilidad y conectividad:** Muchas becas federales y estatales cancelan el apoyo si se detecta duplicidad para el mismo fin, y en estados como Chiapas solo **50.7 %** de los hogares tiene internet fijo (ENDUTIH 2024), lo que obliga a consultar desde celular con datos limitados.

**Conclusión:** Centralizar no es un capricho estético; es reducir una barrera de acceso que hoy cuesta permanencia universitaria.

---

## 2. Riesgo de objeción del jurado ("¿Un buscador ya existe?") y cómo neutralizarlo

Si presentamos *"un blog o directorio de becas"*, perderemos puntos en **Innovación (20 %)**. Al descartar acertadamente la IA/NLP (evitando promesas infladas y costos de tokens/mantenimiento difíciles de justificar en TRL 3–4), nuestro diferenciador debe ser **ingeniería de información + diseño centrado en el estudiante del sureste**:

| Qué hacen los portales actuales (Becas-México, Universia, PDFs) | Qué hace nuestra plataforma (Diferenciador real y defendible) |
| :--- | :--- |
| Artículos largos sin estructura homogénea. | **Taxonomía normalizada de elegibilidad:** filtros por estado, institución/tipo de plantel, promedio, semestre, modalidad y tipo de gasto cubierto. |
| No advierten si dos becas se anulan entre sí. | **Semáforo de compatibilidad:** alerta clara cuando una beca pública federal/estatal es incompatible con otra o si sí es acumulable (ej. manutención + transporte/excelencia). |
| El alumno pierde días reuniendo papeles desde cero. | **Checklist documental reutilizable:** documentos base (CURP, INE, kardex, comprobante) vinculados a múltiples convocatorias para no repetir trámites. |
| Enlaces rotos o convocatorias pasadas mezcladas. | **Trazabilidad oficial y vigencia estricta:** cada ficha muestra enlace directo a la fuente oficial, fecha de última verificación humana y estado real (*Abierta / Próxima / Cerrada*). |
| Páginas pesadas llenas de banners invasivos. | **Arquitectura *mobile-first* de bajo consumo (< 300 KB)** pensada para redes móviles de zonas rurales/periféricas. |

Esto encaja exactamente en la definición del **Manual de Oslo (2018, §3.30–3.49)**: innovación conjunta de **servicio digital (*knowledge-capturing product*)** e **innovación de proceso** en gestión/estructuración de información pública con enfoque social.

---

## 3. ¿Es viable técnica y operativamente? (La trampa oculta y su solución)

### Viabilidad Técnica: Muy Alta
Una aplicación web estática/SPA ligera alojada en una plataforma con red de distribución de contenido (CDN), acoplada a una API *serverless* y a un servicio gestionado de base de datos relacional SQL en la nube en planes iniciales gratuitos o de bajo consumo, cuesta **~$1 a $5 USD/mes en piloto** y **~$30 a $50 USD/mes** a escala de 5 estados (hasta decenas de miles de usuarios mensuales). No hay deuda técnica compleja ni dependencia de GPUs o APIs de IA de pago.

### Viabilidad Operativa: El riesgo real NO es el servidor, es la *curaduría*
El punto débil de cualquier catálogo curado manualmente es que las fechas caduquen y el usuario pierda la confianza. Para que el jurado vea madurez operativa real, el diseño contempla **4 mecanismos de sostenibilidad operativa**:
1. **Caducidad automática por fecha:** El sistema nunca muestra como "activa" una beca cuya fecha límite expiró; pasa automáticamente a historial (*"Cerrada — ciclo estimado próximo año"*).
2. **Calendario cíclico predecible:** ~80 % de las convocatorias universitarias se concentran en dos ventanas (enero–febrero y agosto–septiembre), permitiendo planificar la carga de actualización por picos semestrales.
3. **Cola de revisión comunitaria (*"Reportar cambio o enlace caído"*):** Un botón de 1 clic en cada ficha permite a estudiantes o tutores reportar actualizaciones; un administrador verifica en la fuente oficial en < 24 h antes de publicar.
4. **Alianzas universitarias de servicio social / difusión:** Departamentos de becas de universidades (iniciando piloto en Yucatán) pueden enviar sus convocatorias mediante un formulario estructurado de alta previa verificación.

---

## 4. ¿Es viable monetizar con donaciones + ads? (Matemática honesta)

**Verdad financiera cruda:** Si dependiéramos *solo* de Google AdSense estándar, el proyecto cubriría servidores pero **no** pagaría operación ni crecimiento:
- En México, el CPM educativo en AdSense ronda **$0.50 – $2.00 USD** por cada 1,000 impresiones (conservador: **$1.20 USD**).
- Con 5,000 estudiantes activos en el piloto (~25,000 vistas/mes), AdSense deja **~$30 USD/mes (~$600 MXN)** — suficiente para pagar dominio y hosting serverless (~$100–$300 MXN/mes), pero insuficiente para horas de curaduría o expansión a 5 estados.

**Por eso la arquitectura financiera correcta es un Freemium Social de 3 Capas (100 % gratuito para el estudiante):**

| Capa de ingreso | Rol financiero | Compatibilidad ética y LFPDPPP |
| :--- | :--- | :--- |
| **1. Anuncios contextuales no intrusivos** | Cubre infraestructura fija (dominio, hosting, CDN, correo de alertas) desde el piloto. | Basados en el *contexto de la página* (ej. cursos de idiomas, librerías, útiles), **cero rastreo conductual** ni perfilado de datos socioeconómicos. |
| **2. Patrocinios educativos / RSE privados** *(Motor principal desde Mes 4)* | Financia curaduría, verificación y expansión regional tras validar tracción en Mérida/Yucatán. Con 3–5 patrocinadores privados ($2,000–$4,000 MXN/mes c/u) se alcanzan **$8,000–$18,000 MXN/mes**, logrando punto de equilibrio operativo. | Patrocinios etiquetados (*"Aliado educativo"*) de universidades privadas, escuelas de idiomas/certificaciones o empresas con RSE. Las **universidades públicas y dependencias (ej. UADY, SEGEY)** actúan como **aliados no monetarios** (difusión y servicio social). |
| **3. Donaciones voluntarias (modelo Wikipedia / Ko-fi)** | Respalda mejoras de accesibilidad, fondo comunitario y postulación a convocatorias de impacto social/ONG. | 100 % opcional, nunca bloquea funciones, alineado al **Manual de Oslo (2018, Tabla 7.3)** sobre financiamiento filantrópico para innovación social. |

**Escudo ético ante el jurado:** Nunca se venden bases de datos de estudiantes, nunca se cobran comisiones sobre becas otorgadas y nunca se oculta una beca pública para favorecer a un patrocinador.

---

## 5. Resumen Ejecutivo de Defensa en Rúbrica

- **Desarrollo Sostenible (30 %):** Problema cuantificado en 5 estados + ODS 4.3 y 10.2 + impacto triple medible (incluyendo ahorro de papel y traslados físicos).
- **Ingeniería de Software (30 %):** Design Thinking completo (5 etapas), arquitectura C4 + modelo de datos normalizado con reglas de compatibilidad, LFPDPPP desde el diseño y mockups navegables de alta fidelidad.
- **Innovación + PI + TRL (20 %):** Vigilancia tecnológica real (patentes US + IMPI + SciELO), protección realista en México (INDAUTOR + Marca IMPI, sin afirmar patentes imposibles de software) y declaración honesta de **TRL 3–4**.
- **Modelo de Negocio (10 %):** Costo marginal casi nulo (serverless) + 3 capas de ingreso que resuelven la limitación real del CPM educativo en México.
