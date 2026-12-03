# Anexo H. Análisis de Mercado

> **Sustento estratégico:** Evaluación de viabilidad bajo esquema *Freemium Social de 3 Capas* (100 % gratuito para estudiantes), diferenciando aliados institucionales públicos no monetarios (UADY, SEGEY) de patrocinadores privados/RSE a partir del Mes 4 tras demostrar tracción en Mérida/Yucatán.

---

## H.1 Análisis FODA

### Tabla H.1. Matriz FODA (Factores internos)

| Fortalezas | Debilidades |
| :--- | :--- |
| **F1.** Equipo de Ingeniería de Software (UADY-FMAT) con capacidad para construir y operar plataforma ligera de costo casi nulo. | **D1.** Producto en madurez TRL 3–4 que requiere fase piloto para consolidar tracción orgánica. |
| **F2.** Diferenciación clara: semáforo determinista de incompatibilidad, checklist documental reutilizable y sello de fuente oficial verificada. | **D2.** Dependencia de curaduría humana para validar cambios en convocatorias y evitar enlaces vencidos. |
| **F3.** Diseño *mobile-first* (< 300 KB) optimizado para estudiantes con conectividad limitada y cumplimiento estricto de LFPDPPP (cero venta de datos). | **D3.** Ingreso inicial por CPM educativo de AdSense en México ($0.50–$2.00 USD) insuficiente por sí solo para sostener operación ampliada. |

### Tabla H.2. Matriz FODA (Factores externos)

| Oportunidades | Amenazas |
| :--- | :--- |
| **O1.** Mercado regional superior a **416,000 universitarios** en 5 estados del sureste (SEP, 2024; ANUIES, 2024) con alta sensibilidad económica (CONEVAL, 2025: 17.7 %–65.96 %). | **A1.** Portales gubernamentales podrían modernizar o centralizar sus propios buscadores en el mediano plazo. |
| **O2.** Universidades públicas y áreas de servicio social interesadas en difundir becas sin costo (aliados no monetarios). | **A2.** Desconfianza estudiantil ante sitios con publicidad engañosa o convocatorias caducadas. |
| **O3.** Presupuestos de pauta y RSE de universidades privadas, escuelas de idiomas/certificaciones y empresas regionales interesadas en audiencia universitaria verificada. | **A3.** Estacionalidad pronunciada de visitas fuera de los picos semestrales (enero–febrero y agosto–septiembre). |

### H.1.1 Estrategias
- **FO (Ofensiva):** Aprovechar la arquitectura *serverless* de bajo costo (F1) y la red de aliados universitarios públicos (O2) para captar los primeros miles de usuarios en Mérida durante el pico de convocatorias sin gastar en pauta.
- **FA (Defensiva):** Mitigar la desconfianza (A2) mostrando fecha de verificación, enlace directo a fuente oficial y caducidad automática por fecha (F2).
- **DO (Reorientación):** Superar la limitación de CPM bajo (D3) activando desde el Mes 4 patrocinios directos de escuelas de idiomas, certificaciones y empresas con RSE (O3) tras comprobar audiencia real en el piloto.
- **DA (Supervivencia):** Reducir carga manual (D2) mediante calendario cíclico semestral y botón comunitario *"Reportar cambio"* validado en < 24 h.

---

## H.2 Modelo CANVAS

### Tabla H.3. Modelo CANVAS

| Bloque | Descripción |
| :--- | :--- |
| **Segmentos de clientes** | **Beneficiarios (gratuito):** ~416,000+ universitarios de los 5 estados del sureste (piloto en Yucatán: ~75,000–79,000). **Pagadores/sostenedores:** anunciantes contextuales, patrocinadores educativos privados/RSE (desde Mes 4) y donantes voluntarios. |
| **Propuesta de valor** | Centralizar convocatorias oficiales verificadas con filtros por perfil, semáforo de incompatibilidad entre becas, checklist documental reutilizable y alertas tempranas, 100 % gratis y sin venta de datos (LFPDPPP). |
| **Canales** | Web app *mobile-first* ligera, difusión orgánica en facultades/grupos universitarios (aliados públicos no monetarios), SEO local y recordatorios por correo electrónico (opt-in). |
| **Relación con clientes** | Autoservicio sin registro obligatorio (modo invitado), transparencia total de fuentes oficiales y retroalimentación comunitaria de 1 clic (*"Reportar cambio"*). |
| **Fuentes de ingresos** | **Capa 1 (Día 1):** Anuncios contextuales no intrusivos sin rastreo. **Capa 2 (Mes 4+):** Patrocinios fijos de instituciones privadas, cursos y empresas RSE. **Capa 3:** Donaciones voluntarias (modelo Wikipedia/Ko-fi) y fondos de impacto social. |
| **Recursos clave** | Base de datos curada y taxonomía normalizada de incompatibilidades, arquitectura *serverless* (CDN + base de datos relacional SQL gestionada), talento técnico del Equipo Munin y red de aliados universitarios. |
| **Actividades clave** | Vigilancia y verificación oficial de convocatorias, actualización en picos semestrales, moderación de reportes comunitarios y gestión ética de patrocinios. |
| **Socios clave** | **Aliados no monetarios:** universidades públicas (ej. UADY) y áreas de becas/servicio social. **Patrocinadores (Mes 4+):** escuelas de idiomas, certificaciones, universidades privadas y empresas con RSE. |
| **Estructura de costos** | Dominio anual, hosting *serverless*/CDN, base de datos gestionada, correo transaccional, horas de curaduría verificada y trámites de propiedad intelectual (INDAUTOR/IMPI). |

---

## H.3 Análisis PESTEL

### Tabla H.4. Análisis PESTEL

| Factor | Situación observada | Efecto en el proyecto |
| :--- | :--- | :--- |
| **Político** | Coexistencia de becas federales (SUBES), estatales (SEGEY/SIIES/SEDUC/SEQ) y municipales con reglas distintas de compatibilidad. | Justifica la necesidad de un catálogo unificado con validador de incompatibilidad y trazabilidad oficial. |
| **Económico** | Pobreza multidimensional en el sureste entre 17.7 % y 65.96 % (CONEVAL, 2025); CPM educativo de AdSense moderado ($0.50–$2.00 USD). | Obliga a gratuidad total para alumnos, infraestructura de costo mínimo y diversificación hacia patrocinios directos desde el Mes 4. |
| **Social** | ~30,000 abandonos universitarios estimados al año en la región (INEGI, 2024b); estudiantes de primera generación con escasa orientación administrativa. | Alta demanda de lenguaje claro, guías de documentos paso a paso y acceso sin barreras. |
| **Tecnológico** | Brecha de internet en hogares (50.7 % en Chiapas a 82.3 % en Q. Roo; INEGI, 2024a) y predominio de acceso vía celular. | Exige interfaz *mobile-first* < 300 KB sobre infraestructura *serverless* económica. |
| **Ecológico** | Trámites confusos generan impresiones/copias duplicadas y traslados físicos innecesarios a oficinas de becas. | Permite cuantificar ahorro directo en papel y emisiones evitadas de transporte urbano/foráneo. |
| **Legal** | Marco mexicano: LFPDPPP (datos personales), LFDA/INDAUTOR (software y bases de datos) y LFPPI/IMPI (marcas). | Exige diseño sin rastreo conductual ni venta de perfiles y protección mediante Derechos de Autor + Marca. |

---

## H.4 Estimación de costos e ingresos

*(Tipo de cambio de referencia conservador: $20 MXN = $1 USD; proyecciones ilustrativas basadas en tarifas estándar de plataformas de alojamiento estático con CDN, bases relacionales SQL gestionadas en la nube y rangos promedio de publicidad contextual en México).*

### Tabla H.5. Proyección inicial por etapas (Piloto vs. Escala Regional)

| Concepto | Piloto Meses 1–3 (Yucatán) | Escala Meses 4–12 (5 estados) | Supuesto y fuente |
| :--- | :---: | :---: | :--- |
| **Costo: Hosting web estático y CDN** | $0 MXN | $0 – $400 MXN | Plataforma de despliegue web estático con CDN global en nivel inicial sin costo; escalamiento ligero en picos. |
| **Costo: Base de datos SQL y correo** | $0 – $200 MXN | $500 – $900 MXN | Servicio gestionado de BD relacional SQL en nivel inicial (hasta ~50k usuarios/mes) → plan de pago estándar + servicio de correo transaccional. |
| **Costo: Dominio y reserva operativa** | $300 MXN | $500 MXN | Prorrateo anual de dominio `.mx`/`.com` (~$300 MXN/año) y mantenimiento menor. |
| **Total costos técnicos fijos/mes** | **~$300 MXN** | **~$1,400 – $1,800 MXN** | Infraestructura *serverless* sin servidores dedicados 24/7. |
| **Ingreso: Anuncios contextuales** | $400 – $600 MXN | $1,500 – $3,000 MXN | Piloto ~5k alumnos (~25k vistas × $1.20 USD CPM) → Escala ~25k–50k alumnos. |
| **Ingreso: Patrocinios privados/RSE** | $0 MXN | $8,000 – $14,000 MXN | Activado en Mes 4 tras tracción: 3–4 aliados privados ($2,500–$3,500 MXN/mes c/u). |
| **Ingreso: Donaciones voluntarias** | $100 – $300 MXN | $800 – $1,500 MXN | Aportación voluntaria estimada (~1–2 % de usuarios recurrentes o egresados). |
| **Total ingresos estimados/mes** | **~$500 – $900 MXN** | **~$10,300 – $18,500 MXN** | **Cubre 100 % de infraestructura desde el piloto y financia curaduría desde el Mes 4.** |

![Gráfica comparativa de costos serverless e ingresos de 3 capas](assets/imagenes/graficas/grafica_modelo_financiero.png)

*Figura H.1. Proyección mensual de costos serverless frente al modelo de ingresos de 3 capas (MXN).*
