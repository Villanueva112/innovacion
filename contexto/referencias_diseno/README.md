# Referencias de Diseño — `sitereel.ai` para **Tsool Becas**

Este directorio conserva los 6 *prompts* públicos de referencia consultados en `sitereel.ai` para construir el sistema visual de **Tsool Becas** (*del maya yucateco tsool: ordenar, alinear, poner en secuencia*), adaptado a una herramienta cívica estudiantil *mobile-first* y ligera (TRL 3–4).

## Matriz de Adopción de Patrones

| Referencia | Qué aporta al producto | Aplicación concreta en **Tsool Becas** |
| :--- | :--- | :--- |
| **Orrivale** | Claridad diurna luminosa, cápsulas flotantes translúcidas (`backdrop-filter: blur(14px)`), bordes hairline y tactilidad sutil. | Modo claro predeterminado en caliza (`#F7F5F0`), barra móvil flotante tipo cápsula (`≤ 768 px`) y superficies limpias con micro-separadores. |
| **Nival (Offworld)** | Contraste editorial entre voz tipográfica expresiva, sans geométrica y etiquetas técnicas en monospace; transición limpia entre bandas. | Jerarquía editorial clara (`Instrument Serif` itálica en énfasis clave + `Manrope` en lectura/controles + `IBM Plex Mono` para datos) y contraste neto de secciones. |
| **Sonotype** | Calma acústica, paleta profunda abisal/menta (`#021924` / `#c0ecd9`), énfasis tipográfico en cursiva acentuada. | Modo oscuro opcional nativo (`light-dark()`) en tinta abisal (`#07171B`) con acento menta (`#7CE6C2`) y transiciones suaves entre vistas. |
| **Dustline (DUSTLINE 300)** | Ruta interactiva por *checkpoints*/etapas, precisión técnica tabular (`tabular-nums`) y tablas/listas comparativas de lectura instantánea. | **Ruta Tsool de 4 etapas** (`Perfil → Compatibilidad → Checklist → Alertas`), montos/promedios/fechas alineados en `tabular-nums` y desglose regla por regla. |
| **Signalhouse** | Inteligencia cívica serena: traduce datos públicos complejos en jerarquías ordenadas sin ruido visual ni adornos innecesarios. | Traducción de reglas burocráticas y compatibilidades SUBES/estatales a lenguaje claro, con líneas hairline y cero relleno decorativo. |
| **Pelagic** | Sobriedad de instrumento científico, divisores sutiles y rechazo explícito a plantillas genéricas SaaS saturadas de ruido. | Cero ruido comercial invasivo: separación ética estricta entre catálogo verificado, anuncio contextual único (sin rastreo) y sostenibilidad social. |

## Archivos Guardados
- [dustline.md](dustline.md)
- [nival-offworld.md](nival-offworld.md)
- [pelagic.md](pelagic.md)
- [signal-house.md](signal-house.md)
- [sonotype.md](sonotype.md)
- [orrivale.md](orrivale.md)
