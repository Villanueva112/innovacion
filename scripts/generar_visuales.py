#!/usr/bin/env python3
"""Generate crisp SVG-to-PNG data charts and capture headless Chrome screenshots of mockups & Archify diagrams."""

from __future__ import annotations

import subprocess
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"


def chrome_screenshot(url: str, out_png: Path, width: int = 1440, height: int = 900, wait_ms: int = 1200) -> None:
    out_png.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        CHROME,
        "--headless=new",
        "--disable-gpu",
        f"--window-size={width},{height}",
        "--hide-scrollbars",
        f"--virtual-time-budget={wait_ms}",
        f"--screenshot={out_png}",
        url,
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=30)
    print(f"PNG OK: {out_png.relative_to(ROOT)} ({out_png.stat().st_size} bytes)")


def render_svg_to_png(svg_html: str, out_png: Path, width: int = 1100, height: int = 580) -> None:
    with tempfile.NamedTemporaryFile("w", suffix=".html", encoding="utf-8", delete=False) as tf:
        tf.write(svg_html)
        tmp = Path(tf.name)
    try:
        chrome_screenshot(tmp.as_uri(), out_png, width=width, height=height, wait_ms=500)
    finally:
        tmp.unlink(missing_ok=True)


def build_southeast_chart() -> str:
    # Verified data from SEP 2023-2024, CONEVAL 2025, INEGI 2024a (ENDUTIH)
    states = [
        ("Chiapas", 126.4, 65.96, 50.7),
        ("Tabasco", 109.0, 34.80, 71.7),
        ("Yucatán (Piloto)", 77.0, 26.30, 73.9),
        ("Quintana Roo", 55.4, 17.70, 82.3),
        ("Campeche", 54.1, 36.74, 71.5),
    ]
    bars = []
    start_x = 95
    group_w = 185
    base_y = 430
    scale_h = 2.9  # 100% -> 290px

    for idx, (name, mat_k, pov, net) in enumerate(states):
        gx = start_x + idx * group_w
        # Poverty bar
        ph = pov * scale_h
        py = base_y - ph
        bars.append(f'<rect x="{gx}" y="{py:.1f}" width="46" height="{ph:.1f}" rx="4" fill="#B45309"/>')
        bars.append(f'<text x="{gx+23}" y="{py-6:.1f}" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400E">{pov:.1f}%</text>')

        # Internet household bar
        nh = net * scale_h
        ny = base_y - nh
        bars.append(f'<rect x="{gx+54}" y="{ny:.1f}" width="46" height="{nh:.1f}" rx="4" fill="#0F4C5C"/>')
        bars.append(f'<text x="{gx+77}" y="{ny-6:.1f}" text-anchor="middle" font-size="13" font-weight="bold" fill="#0F4C5C">{net:.1f}%</text>')

        # Enrollment badge
        mh = (mat_k / 140.0) * 100 * scale_h
        my = base_y - mh
        bars.append(f'<rect x="{gx+108}" y="{my:.1f}" width="46" height="{mh:.1f}" rx="4" fill="#1B7F5C"/>')
        bars.append(f'<text x="{gx+131}" y="{my-6:.1f}" text-anchor="middle" font-size="13" font-weight="bold" fill="#1B7F5C">{mat_k:.0f}k</text>')

        bars.append(f'<text x="{gx+77}" y="{base_y+24}" text-anchor="middle" font-size="14" font-weight="bold" fill="#13222A">{name}</text>')

    grid_lines = []
    for pct in [0, 25, 50, 75, 100]:
        gy = base_y - pct * scale_h
        grid_lines.append(f'<line x1="75" y1="{gy:.1f}" x2="1030" y2="{gy:.1f}" stroke="#E2E8F0" stroke-width="1"/>')
        grid_lines.append(f'<text x="65" y="{gy+4:.1f}" text-anchor="end" font-size="12" fill="#4A5D68">{pct}%</text>')

    return f"""<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">
<style>body{{margin:0;background:#FFFFFF;font-family:Arial,sans-serif;}}</style></head>
<body>
<svg width="1100" height="540" viewBox="0 0 1100 540" xmlns="http://www.w3.org/2000/svg">
  <rect width="1100" height="540" fill="#FFFFFF"/>
  <text x="550" y="36" text-anchor="middle" font-size="20" font-weight="bold" fill="#0F4C5C">Contexto Regional del Sureste: Pobreza, Conectividad y Matrícula Superior (2023–2024)</text>
  <text x="550" y="58" text-anchor="middle" font-size="13" fill="#4A5D68">Fuentes oficiales: CONEVAL (2025), INEGI (2024a) y SEP / UQROO (2024). Matrícula expresada en miles (escala relativa máx. 140k).</text>
  {''.join(grid_lines)}
  <line x1="75" y1="{base_y}" x2="1030" y2="{base_y}" stroke="#64748B" stroke-width="1.5"/>
  {''.join(bars)}
  <rect x="210" y="485" width="16" height="16" rx="3" fill="#B45309"/>
  <text x="234" y="498" font-size="13" fill="#13222A">Pobreza multidimensional (%)</text>
  <rect x="440" y="485" width="16" height="16" rx="3" fill="#0F4C5C"/>
  <text x="464" y="498" font-size="13" fill="#13222A">Hogares con internet (%)</text>
  <rect x="655" y="485" width="16" height="16" rx="3" fill="#1B7F5C"/>
  <text x="679" y="498" font-size="13" fill="#13222A">Matrícula Ed. Superior (miles de alumnos)</text>
</svg></body></html>"""


def build_financial_chart() -> str:
    # Conservative monthly MXN comparison (Annex H Table 5 midpoints)
    # Pilot (Meses 1-3): Cost ~300 | Ads ~500 | Sponsors 0 | Donations ~200 (Total Rev ~700)
    # Regional Scale (Meses 4-12): Cost ~1600 | Ads ~2250 | Sponsors ~11000 | Donations ~1150 (Total Rev ~14400)
    scale_y = 0.021  # 15000 MXN -> 315px
    base_y = 420
    grid = []
    for val in [0, 3000, 6000, 9000, 12000, 15000]:
        gy = base_y - val * scale_y
        grid.append(f'<line x1="95" y1="{gy:.1f}" x2="1010" y2="{gy:.1f}" stroke="#E2E8F0" stroke-width="1"/>')
        grid.append(f'<text x="85" y="{gy+4:.1f}" text-anchor="end" font-size="12" fill="#4A5D68">${val:,}</text>')

    items = [
        # Pilot
        (170, 300, "#991B1B", "$300", ("Costo fijo", "técnico")),
        (310, 700, "#1B7F5C", "$700", ("Ingresos", "(Ads + Donac.)")),
        # Scale
        (555, 1600, "#991B1B", "$1,600", ("Costo técnico", "escala")),
        (680, 2250, "#0F4C5C", "$2,250", ("Ads", "contextuales")),
        (805, 11000, "#1B7F5C", "$11,000", ("Patrocinios", "privados / RSE")),
        (930, 1150, "#0E7490", "$1,150", ("Donaciones", "voluntarias")),
    ]
    bars = []
    for x, val, color, label_top, (sub1, sub2) in items:
        h = max(8, val * scale_y)
        y = base_y - h
        bars.append(f'<rect x="{x}" y="{y:.1f}" width="68" height="{h:.1f}" rx="4" fill="{color}"/>')
        bars.append(f'<text x="{x+34}" y="{y-7:.1f}" text-anchor="middle" font-size="13" font-weight="bold" fill="{color}">{label_top}</text>')
        bars.append(
            f'<text x="{x+34}" y="{base_y+19}" text-anchor="middle" font-size="11.5" fill="#13222A">'
            f'<tspan x="{x+34}" dy="0">{sub1}</tspan>'
            f'<tspan x="{x+34}" dy="14">{sub2}</tspan>'
            f'</text>'
        )

    return f"""<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">
<style>body{{margin:0;background:#FFFFFF;font-family:Arial,sans-serif;}}</style></head>
<body>
<svg width="1100" height="535" viewBox="0 0 1100 535" xmlns="http://www.w3.org/2000/svg">
  <rect width="1100" height="535" fill="#FFFFFF"/>
  <text x="550" y="36" text-anchor="middle" font-size="20" font-weight="bold" fill="#0F4C5C">Sostenibilidad Financiera Mensual: Costos Serverless vs. Modelo de 3 Capas (MXN)</text>
  <text x="550" y="58" text-anchor="middle" font-size="13" fill="#4A5D68">Valores centrales de proyección conservadora (Anexo H, Tabla H.5). Acceso 100 % gratuito para estudiantes.</text>
  {''.join(grid)}
  <line x1="95" y1="{base_y}" x2="1025" y2="{base_y}" stroke="#64748B" stroke-width="1.5"/>
  <line x1="495" y1="85" x2="495" y2="{base_y}" stroke="#CBD5E1" stroke-dasharray="6,6" stroke-width="1.5"/>
  <text x="275" y="95" text-anchor="middle" font-size="15" font-weight="bold" fill="#0F4C5C">Piloto Yucatán (Meses 1–3)</text>
  <text x="775" y="95" text-anchor="middle" font-size="15" font-weight="bold" fill="#0F4C5C">Escala Sureste 5 Estados (Meses 4–12)</text>
  {''.join(bars)}
  <text x="550" y="498" text-anchor="middle" font-size="13" font-weight="bold" fill="#1B7F5C">Superávit operativo estimado en Escala Regional (~$12,800 MXN/mes) para curaduría verificada y mejora continua</text>
</svg></body></html>"""


def main() -> None:
    # 1. Archify diagram PNGs
    archify_htmls = [
        ("assets/diagramas_archify/architecture-plataforma/arquitectura_plataforma.html", "assets/imagenes/diagramas/anexo_b_arquitectura.png", 1440, 820),
        ("assets/diagramas_archify/erd-modelo-datos/modelo_datos_becas.html", "assets/imagenes/diagramas/anexo_b_erd.png", 1440, 960),
        ("assets/diagramas_archify/sequence-compatibilidad/secuencia_compatibilidad.html", "assets/imagenes/diagramas/anexo_b_secuencia.png", 1440, 820),
        ("assets/diagramas_archify/workflow-flujo-estudiante/flujo_estudiante.html", "assets/imagenes/diagramas/anexo_d_flujo_estudiante.png", 1440, 820),
        ("assets/diagramas_archify/workflow-flujo-curaduria/flujo_curaduria.html", "assets/imagenes/diagramas/anexo_d_flujo_curaduria.png", 1440, 820),
    ]
    for rel_html, rel_png, w, h in archify_htmls:
        chrome_screenshot((ROOT / rel_html).as_uri() + "?theme=light", ROOT / rel_png, width=w, height=h, wait_ms=1400)

    # 2. Mockup screen PNGs
    mockup_base = (ROOT / "02_Anexos/E_Prototipo/mockup_navegable/index.html").as_uri()
    mockups = [
        ("?theme=light#inicio", "assets/imagenes/mockups/c1_inicio.png", 1280, 900),
        ("?theme=light#perfil", "assets/imagenes/mockups/c2_perfil.png", 1280, 780),
        ("?theme=light#becas", "assets/imagenes/mockups/c3_becas.png", 1280, 940),
        ("?theme=light#incompatibilidad", "assets/imagenes/mockups/c4_detalle_incompatibilidad.png", 1280, 880),
        ("?theme=light#documentos", "assets/imagenes/mockups/c5_documentos.png", 1280, 860),
        ("?theme=light#alertas", "assets/imagenes/mockups/c6_alertas_curaduria.png", 1280, 940),
    ]
    for hsh, rel_png, w, ht in mockups:
        chrome_screenshot(mockup_base + hsh, ROOT / rel_png, width=w, height=ht, wait_ms=1600)

    # 3. Data charts
    render_svg_to_png(build_southeast_chart(), ROOT / "assets/imagenes/graficas/grafica_sureste_indicadores.png", 1100, 540)
    render_svg_to_png(build_financial_chart(), ROOT / "assets/imagenes/graficas/grafica_modelo_financiero.png", 1100, 535)


if __name__ == "__main__":
    main()
