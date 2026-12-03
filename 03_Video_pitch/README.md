# Video Pitch — Tsool Becas (Equipo Munin)

> **Entrega:** Domingo 6 de diciembre de 2026 (`20%` global)  
> **Duración máxima:** `3:00 min` (`180s`, meta **2:52 min** / `5160 frames @ 30fps`)

---

## Estructura de Producción (2 Fases)

1. **Guión maestro y guía de grabación:** [guion_video_pitch.md](./guion_video_pitch.md)
2. **Teleprompter Tsool (abre en navegador con doble clic):** [teleprompter_tsool.html](./teleprompter_tsool.html)
3. **Carpeta para tu grabación de cámara + voz:** `03_Video_pitch/tomas/presentador.mp4`
4. **Automatización (Playwright + FFmpeg):**
   - `scripts/grabar_prototipo.mjs` — Graba los 6 flujos de `02_Anexos/E_Prototipo/mockup_navegable/index.html` en Desktop (`1440×900`) y Mobile (`390×844`).
   - `scripts/preparar_audio.mjs` — Limpia y nivela voz (`-16 LUFS`) con FFmpeg y genera cama musical/SFX libres de derechos.
5. **Proyecto de edición:** `03_Video_pitch/remotion/` (1920×1080 @ 30fps, H.264, paleta oficial Abisal/Caliza + Clash Display / Geist / Geist Mono).

---

## Comandos del Pipeline (Fase 2)

Una vez que guardes tu grabación en `03_Video_pitch/tomas/presentador.mp4`:

```powershell
# 1. Procesar voz y nivelar audio (-16 LUFS) + obtener duración exacta
node 03_Video_pitch/scripts/preparar_audio.mjs --process-presenter 03_Video_pitch/tomas/presentador.mp4

# 2. Grabar el prototipo navegable (Desktop + Mobile) calibrado a timeline.json
node 03_Video_pitch/scripts/grabar_prototipo.mjs

# 3. Previsualizar en vivo (opcional)
pnpm --dir 03_Video_pitch/remotion studio

# 4. Renderizar Video Pitch final Full HD 1080p (≤ 180s)
pnpm --dir 03_Video_pitch/remotion render
```

El archivo final se exportará en `03_Video_pitch/Tsool_Becas_Video_Pitch_Final.mp4`.
