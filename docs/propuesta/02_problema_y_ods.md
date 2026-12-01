## 2. Problema y su vínculo con el desarrollo sostenible

### 2.1 Descripción del problema
En la región sureste de México existen múltiples programas públicos y privados de becas universitarias; sin embargo, los estudiantes en situación vulnerable enfrentan una barrera crítica de acceso derivada de la **asimetría informativa y dispersión operativa**. Cada organismo publica convocatorias en portales aislados, redes sociales o documentos PDF con calendarios, formatos y reglas cambiantes cada ciclo escolar.

Durante la etapa *Empatizar* de *Design Thinking* (Anexo G), los estudiantes entrevistados señalaron que organizar requisitos y fechas mediante notas de voz o capturas de pantalla consume su escaso tiempo libre, genera sobrecarga cognitiva y provoca el descubrimiento tardío de convocatorias o errores documentales que derivan en rechazo. El problema no es únicamente la oferta financiera disponible, sino la fricción que impide convertir dicha oferta en postulaciones efectivas y oportunas.

### 2.2 Datos del problema en el sureste de México
A nivel nacional, la Secretaría de Educación Pública (SEP, 2024) reportó en el ciclo 2023–2024 una tasa de abandono escolar en educación superior de **7.1 %** anual (con serie reciente entre 7.1 % y 8.8 %), y una trayectoria en la que solo **34 de cada 100** alumnos que ingresan a primaria concluyen una licenciatura. Análisis de la ENIGH confirman que la mayor concentración de jóvenes fuera del sistema escolar se ubica en el nivel superior, perteneciendo **más de una tercera parte** de quienes abandonan a los **dos deciles de ingreso más bajos** (CIEP, 2024).

En los cinco estados del sureste se concentran más de **416,000 estudiantes universitarios** (SEP, 2024). Aplicando la tasa nacional de abandono superior, se estima que cerca de **30,000 jóvenes** interrumpen sus estudios cada año en la región, en contextos de elevada vulnerabilidad económica y brecha de conectividad fija (Tabla 1).

#### Tabla 1. Datos del problema en la región (ciclo 2023–2024)

| Entidad | Matrícula superior | Pobreza multidimensional (CONEVAL 2024) | Hogares con internet (ENDUTIH 2024) | Implicación operativa |
| :--- | :---: | :---: | :---: | :--- |
| **Chiapas** | ~126,432 | **65.96 %** (1° nacional) | **50.7 %** (rezago nacional) | Exige plataforma web ultraligera *mobile-first*. |
| **Tabasco** | ~105,000–113,000 | 34.8 % | 71.7 % | Alta matrícula pública sensible a manutención. |
| **Yucatán *(Piloto)*** | ~75,000–79,000 | 26.3 % | 73.9 % | Alta movilidad a Mérida y dispersión estatal/municipal. |
| **Quintana Roo** | 55,383 | 17.7 % | 82.3 % | Presión de abandono por empleo turístico temprano. |
| **Campeche** | ~54,090 | 36.74 % | 71.5 % | Alta dependencia de becas federales y estatales. |

*Fuente: Elaboración propia con datos de SEP (2024), UQROO/SEP (2024), CONEVAL (2025) e INEGI ENDUTIH (2024).*

### 2.3 Vínculo con los Objetivos de Desarrollo Sostenible
El proyecto se inserta en el área temática de **Inclusión Social y Bienestar Comunitario** y contribuye de forma directa a dos Objetivos de Desarrollo Sostenible (Tabla 2).

#### Tabla 2. Relación con los ODS

| ODS | Meta específica | Contribución verificable del software |
| :--- | :--- | :--- |
| **ODS 4: Educación de calidad** | **Meta 4.3:** Asegurar el acceso igualitario de hombres y mujeres a formación técnica, profesional y superior de calidad. | Reduce la pérdida de becas de manutención, transporte y colegiatura mediante centralización verificada, checklist documental y alertas previas al cierre. |
| **ODS 10: Reducción de las desigualdades** | **Meta 10.2:** Potenciar la inclusión social y económica de todas las personas sin distinción de origen o condición económica. | Nivela el acceso informativo para estudiantes de primera generación y municipios foráneos mediante diseño accesible de bajo consumo de datos y gratuidad total. |

### 2.4 Soluciones existentes y sus deficiencias
Siguiendo el método sistemático de *benchmarking* tecnológico en siete pasos propuesto por Ortiz Pabón & Nagles García (2013, p. 292), se evaluaron las principales alternativas vigentes desde una perspectiva técnica y de sostenibilidad (Tabla 3).

#### Tabla 3. Comparación de soluciones existentes

| Solución existente | Alcance | Deficiencia técnica | Deficiencia de sostenibilidad / inclusión |
| :--- | :--- | :--- | :--- |
| **SUBES (CNBBBJ)** | Federal (Jóvenes Escribiendo el Futuro) | No integra becas estatales ni privadas; experiencia móvil limitada; sin checklist ni alertas multi-programa. | Cobertura focalizada por plantel; reglas de incompatibilidad poco claras para el solicitante. |
| **Portales estatales (SEGEY / SIIES / IBECEY)** | Estatal (Yucatán y pares) | Convocatorias dispersas en comunicados y PDFs estáticos sin filtros por perfil ni compatibilidad. | Obliga a revisión manual periódica o traslados presenciales para aclarar dudas. |
| **Fundaciones (Bécalos, Telmex, Santander)** | Privado nacional | Ecosistemas cerrados independientes con calendarios y requisitos inconexos. | Baja visibilidad oportuna entre estudiantes de primer ingreso o zonas rurales. |
| **Directorios web (Becas-México, Universia)** | Informativo general | Artículos estáticos saturados de publicidad, sin trazabilidad vigente ni gestor documental. | Mezcla información caduca, baja especificidad regional y rastreo publicitario comercial. |
| **Propuesta Equipo Munin (`[PENDIENTE_NOMBRE_COMERCIAL]`)** | **Sureste (piloto Yucatán)** | **Buscador normalizado + semáforo de incompatibilidad + checklist reutilizable + alertas + caducidad automática.** | **100 % gratuita para estudiantes, sin venta de datos (LFPDPPP) y consumo < 300 KB.** |
