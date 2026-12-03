## 2. Problema y su vínculo con el desarrollo sostenible

### 2.1 Descripción del problema
En el sureste de México existen múltiples becas universitarias, pero los estudiantes vulnerables enfrentan **asimetría informativa y dispersión operativa**: cada organismo publica en portales aislados, redes sociales o PDFs con calendarios y reglas cambiantes. En la etapa *Empatizar* (`n = 24`, Anexo G), los entrevistados confirmaron que gestionar requisitos con notas o capturas consume su escaso tiempo y provoca postulaciones tardías o rechazos evitables.

### 2.2 Datos del problema en el sureste de México
La SEP (2024) reportó en 2023–2024 un abandono escolar en educación superior de **7.1 %** anual (serie 7.1 %–8.8 %; INEGI, 2024b), y solo **34 de cada 100** alumnos de primaria concluyen licenciatura. Con base en la ENIGH, más de un tercio de quienes abandonan pertenece a los **dos deciles más pobres** (CIEP, 2024). En los cinco estados del sureste estudian más de **416,000 universitarios** (SEP, 2024; ANUIES, 2024), estimándose ~**30,000 bajas anuales** en contextos de alta pobreza y brecha de conectividad (Tabla 1).

#### Tabla 1. Datos del problema en la región (ciclo 2023–2024)

| Entidad | Matrícula superior | Pobreza (CONEVAL 2025) | Internet en hogar (INEGI 2024a) | Implicación operativa |
| :--- | :---: | :---: | :---: | :--- |
| **Chiapas** | ~126,432 | **65.96 %** (1° nac.) | **50.7 %** | Exige web ultraligera *mobile-first*. |
| **Tabasco** | ~105,000–113,000 | 34.8 % | 71.7 % | Alta matrícula pública sensible a manutención. |
| **Yucatán *(Piloto)*** | ~75,000–79,000 | 26.3 % | 73.9 % | Alta movilidad a Mérida y dispersión local. |
| **Quintana Roo** | 55,383 | 17.7 % | 82.3 % | Abandono por empleo turístico temprano. |
| **Campeche** | ~54,090 | 36.74 % | 71.5 % | Alta dependencia de becas públicas. |

*Fuente: Elaboración propia con datos de SEP (2024), ANUIES (2024), UQROO/SEP (2024), CONEVAL (2025) e INEGI (2024a).*

### 2.3 Vínculo con los Objetivos de Desarrollo Sostenible
El proyecto pertenece al área de **Inclusión Social y Bienestar Comunitario** y atiende directamente dos ODS (Tabla 2).

#### Tabla 2. Relación con los ODS

| ODS | Meta específica | Contribución verificable del software |
| :--- | :--- | :--- |
| **ODS 4: Educación de calidad** | **Meta 4.3:** Acceso igualitario a formación técnica, profesional y superior. | Evita pérdida de becas de manutención, transporte y colegiatura mediante centralización, checklist y alertas. |
| **ODS 10: Reducción de las desigualdades** | **Meta 10.2:** Inclusión social y económica sin distinción de origen o ingreso. | Nivela el acceso para estudiantes de primera generación y municipios foráneos con web gratuita y ligera. |

### 2.4 Soluciones existentes y sus deficiencias
Aplicando *benchmarking* tecnológico en siete pasos (Ortiz & Nagles, 2013, p. 292), se compararon las alternativas actuales (Tabla 3).

#### Tabla 3. Comparación de soluciones existentes

| Solución existente | Alcance | Deficiencia técnica | Deficiencia de sostenibilidad / inclusión |
| :--- | :--- | :--- | :--- |
| **SUBES (CNBBBJ)** | Federal | No integra becas estatales/privadas; sin checklist ni alertas multi-programa. | Cobertura focalizada por plantel; reglas de incompatibilidad opacas. |
| **SEGEY / SIIES / IBECEY** | Estatal | PDFs y comunicados dispersos sin filtros combinados ni compatibilidad. | Exige revisión manual constante o traslados presenciales. |
| **Bécalos / Telmex / Santander** | Privado | Portales aislados con calendarios y requisitos inconexos. | Baja visibilidad oportuna en zonas rurales o primer ingreso. |
| **Becas-México / Universia** | Directorios | Artículos estáticos con alta publicidad, sin checklist ni vigencia estricta. | Enlaces caducos, poca especificidad sureste y rastreo comercial. |
| **Tsool Becas (Equipo Munin)** | **Sureste** | **Buscador + evaluación regla por regla + incompatibilidad + checklist + alertas.** | **100 % gratis, sin venta de datos (LFPDPPP) y carga < 300 KB.** |
