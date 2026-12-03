#!/usr/bin/env python3
"""Generate a clean Arial-11 black-text PDF preview of Propuesta_Final via headless Chrome."""

from __future__ import annotations

import html
import re
import subprocess
import tempfile
from pathlib import Path
import yaml

ROOT = Path(__file__).resolve().parent.parent

ANNEX_FILES = [
    ("A", "Design Thinking", "docs/anexos/A_Design_Thinking.md"),
    ("B", "Diagramas de arquitectura", "docs/anexos/B_Arquitectura.md"),
    ("C", "Mockups de alta fidelidad", "docs/anexos/C_Mockups.md"),
    ("D", "Flujos de usuario", "docs/anexos/D_Flujos_de_usuario.md"),
    ("E", "Prototipo", "docs/anexos/E_Prototipo.md"),
    ("F", "Propiedad industrial y estado de la técnica", "docs/anexos/F_Propiedad_industrial.md"),
    ("G", "Encuestas y entrevistas", "docs/anexos/G_Encuestas_y_entrevistas.md"),
    ("H", "Análisis de mercado", "docs/anexos/H_Analisis_de_mercado.md"),
    ("I", "Declaración de uso de IA", "docs/anexos/I_Declaracion_de_IA.md"),
]

PROPOSAL_FILES = [
    "docs/propuesta/01_resumen_ejecutivo.md",
    "docs/propuesta/02_problema_y_ods.md",
    "docs/propuesta/03_ingenieria_software.md",
    "docs/propuesta/04_factibilidad_tecnica.md",
    "docs/propuesta/05_impacto_y_mercado.md",
    "docs/propuesta/06_roadmap.md",
    "docs/propuesta/07_equipo.md",
    "docs/propuesta/08_fuentes.md",
]


def load_config() -> dict:
    with open(ROOT / "docs" / "config_proyecto.yaml", "r", encoding="utf-8") as f:
        return yaml.safe_load(f)


def apply_config_vars(text: str, cfg: dict) -> str:
    nombre_com = cfg["proyecto"]["nombre_comercial"]
    docente = cfg["portada"]["docente"]
    n_ent = cfg["evidencia_cualitativa"]["num_entrevistados_empatizar"]
    if not nombre_com.startswith("["):
        text = text.replace("`[PENDIENTE_NOMBRE_COMERCIAL]`", nombre_com)
        text = text.replace("[PENDIENTE_NOMBRE_COMERCIAL]", nombre_com)
    if not docente.startswith("["):
        text = text.replace("[Nombre del docente]", docente)
    if not str(n_ent).startswith("["):
        text = text.replace("`[PENDIENTE_N_ENTREVISTADOS]`", str(n_ent))
        text = text.replace("[PENDIENTE_N_ENTREVISTADOS]", str(n_ent))
    return text


def inline_md(text: str) -> str:
    text = text.replace("<br>", " \n ")
    escaped = html.escape(text)
    escaped = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r"\1", escaped)
    escaped = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", escaped)
    escaped = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", escaped)
    escaped = re.sub(r"`([^`]+)`", r"<span>\1</span>", escaped)
    return escaped.replace("\n", "<br>")


def md_to_html(md_text: str) -> str:
    lines = md_text.splitlines()
    out: list[str] = []
    i = 0
    while i < len(lines):
        s = lines[i].strip()
        if not s or s == "---":
            i += 1
            continue
        if s.startswith("```"):
            lang = s[3:].strip()
            block = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                block.append(lines[i])
                i += 1
            i += 1
            clean_lines = []
            for bl in block:
                x = bl.strip()
                if not x or x.startswith(("flowchart ", "sequenceDiagram", "erDiagram", "subgraph ", "end")):
                    continue
                x = re.sub(r'\w+\["([^"]+)"\]', r"\1", x)
                x = re.sub(r'\w+\{"([^"]+)"\}', r"¿\1?", x)
                x = x.replace('-->|"', " → (").replace('"|', ") → ")
                x = x.replace("-->", " → ").replace("->>", " → ").replace("-->>", " ⇢ ")
                x = x.replace("||--o{", " (1:N) ")
                clean_lines.append("• " + html.escape(x.replace('"', "").strip()))
            title = "Diagrama técnico (esquema estructural):" if lang.lower() == "mermaid" else f"Bloque {html.escape(lang)}:"
            out.append(f'<div class="diagram-box"><strong>{title}</strong><br>' + "<br>".join(clean_lines) + "</div>")
            continue
        m_img = re.match(r"^!\[([^\]]*)\]\(([^)]+)\)$", s)
        if m_img:
            alt = html.escape(m_img.group(1).strip())
            img_path = ROOT / m_img.group(2).strip()
            if img_path.exists():
                out.append(
                    f'<figure style="margin:6pt 0 8pt;text-align:center;page-break-inside:avoid;">'
                    f'<img src="{img_path.as_uri()}" alt="{alt}" style="max-width:100%;max-height:11cm;object-fit:contain;border:1px solid #E2E8F0;border-radius:4pt;">'
                    f'</figure>'
                )
            i += 1
            continue
        if s.startswith("|") and "|" in s[1:]:
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                if not (len(rows) == 1 and all(re.fullmatch(r":?-+:?", c) for c in cells)):
                    rows.append(cells)
                i += 1
            if rows:
                out.append("<table><thead><tr>" + "".join(f"<th>{inline_md(c)}</th>" for c in rows[0]) + "</tr></thead><tbody>")
                for r in rows[1:]:
                    out.append("<tr>" + "".join(f"<td>{inline_md(c)}</td>" for c in r) + "</tr>")
                out.append("</tbody></table>")
            continue
        m_h = re.match(r"^(#{1,4})\s+(.*)$", s)
        if m_h:
            lvl = len(m_h.group(1))
            out.append(f"<h{lvl}>{inline_md(m_h.group(2).strip())}</h{lvl}>")
            i += 1
            continue
        if s.startswith(">"):
            q = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                q.append(lines[i].strip().lstrip(">").strip())
                i += 1
            out.append(f"<blockquote>{inline_md(' '.join(q))}</blockquote>")
            continue
        if re.match(r"^[-*]\s+", s):
            items = []
            while i < len(lines) and re.match(r"^[-*]\s+", lines[i].strip()):
                items.append(f"<li>{inline_md(re.sub(r'^[-*]\\s+', '', lines[i].strip()))}</li>")
                i += 1
            out.append("<ul>" + "".join(items) + "</ul>")
            continue
        if re.match(r"^\d+\.\s+", s):
            items = []
            while i < len(lines) and re.match(r"^\d+\.\s+", lines[i].strip()):
                items.append(f"<li>{inline_md(re.sub(r'^\\d+\\.\\s+', '', lines[i].strip()))}</li>")
                i += 1
            out.append("<ol>" + "".join(items) + "</ol>")
            continue
        para = [s]
        i += 1
        while i < len(lines):
            nxt = lines[i].strip()
            if (
                not nxt or nxt == "---" or nxt.startswith(("#", "|", ">", "```"))
                or re.match(r"^[-*]\s+", nxt) or re.match(r"^\d+\.\s+", nxt)
            ):
                break
            para.append(nxt)
            i += 1
        out.append(f"<p>{inline_md(' '.join(para))}</p>")
    return "\n".join(out)


def main() -> None:
    cfg = load_config()
    port = cfg["portada"]
    members_html = "<br>".join(html.escape(m["nombre"]) for m in cfg["equipo"]["integrantes"])

    logo_path = ROOT / "assets" / "imagenes" / "logo_tsool.png"
    logo_html = (
        f'<img src="{logo_path.as_uri()}" alt="Logo Tsool Becas" '
        'style="width:3.6cm;height:3.6cm;object-fit:contain;margin:0 auto 10pt;display:block;">'
        if logo_path.exists() else ""
    )

    cover_html = f"""
    <div class="cover page-break">
      <p style="font-size:13pt;font-weight:bold;">{html.escape(port['institucion'])}</p>
      <p style="font-size:12pt;">{html.escape(port['facultad_carrera'])}</p>
      <p>Asignatura: {html.escape(port['asignatura'])}</p>
      <div style="height:28pt;"></div>
      {logo_html}
      <p style="font-size:16pt;font-weight:bold;">{html.escape(cfg['proyecto']['nombre_comercial'])}</p>
      <p style="font-size:12pt;font-weight:bold;">{html.escape(cfg['proyecto']['titulo_convocatoria'])}</p>
      <p>{html.escape(cfg['proyecto']['convocatoria'])}</p>
      <div style="height:36pt;"></div>
      <p style="font-size:12pt;font-weight:bold;">{html.escape(cfg['equipo']['nombre'])}</p>
      <p>{members_html}</p>
      <div style="height:36pt;"></div>
      <p>Docente: {html.escape(port['docente'])}</p>
      <p>{html.escape(port['ciudad_estado'])}, {html.escape(port['fecha'])}</p>
    </div>
    """

    sections_html = []
    for rel in PROPOSAL_FILES:
        raw = apply_config_vars((ROOT / rel).read_text(encoding="utf-8"), cfg)
        sections_html.append(f'<section class="page-break">{md_to_html(raw)}</section>')

    annex_html = ['<section><h1>Anexos</h1>']
    for _, _, rel in ANNEX_FILES:
        raw = apply_config_vars((ROOT / rel).read_text(encoding="utf-8"), cfg)
        annex_html.append(f'<div class="page-break">{md_to_html(raw)}</div>')
    annex_html.append("</section>")

    full_html = f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<style>
@page {{ size: letter; margin: 2.5cm; }}
body {{ font-family: Arial, sans-serif; font-size: 11pt; color: #000000; line-height: 1.25; }}
.cover {{ text-align: center; padding-top: 2cm; }}
.page-break {{ page-break-after: always; }}
h1 {{ font-size: 14pt; margin: 10pt 0 6pt; }}
h2 {{ font-size: 13pt; margin: 12pt 0 6pt; }}
h3 {{ font-size: 11.5pt; margin: 8pt 0 4pt; }}
h4 {{ font-size: 11pt; margin: 8pt 0 4pt; }}
p {{ margin: 0 0 6pt; text-align: justify; }}
ul, ol {{ margin: 0 0 6pt 18pt; padding: 0; }}
li {{ margin-bottom: 3pt; }}
blockquote {{ margin: 4pt 0 8pt 16pt; font-style: italic; }}
table {{ width: 100%; border-collapse: collapse; margin: 6pt 0 10pt; font-size: 9.5pt; }}
th, td {{ border: 1px solid #999999; padding: 4pt 6pt; text-align: left; vertical-align: top; }}
th {{ background: #EAEAEA; font-weight: bold; }}
.diagram-box {{ border: 1px solid #CCCCCC; padding: 6pt 8pt; margin: 6pt 0 8pt; font-size: 9pt; }}
</style>
</head>
<body>
{cover_html}
{''.join(sections_html)}
{''.join(annex_html)}
</body>
</html>"""

    pdf_out = ROOT / "01_Propuesta_escrita" / "Propuesta_Final.pdf"
    chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
    with tempfile.NamedTemporaryFile("w", suffix=".html", encoding="utf-8", delete=False) as tf:
        tf.write(full_html)
        tmp_html = Path(tf.name)
    try:
        subprocess.run(
            [
                chrome,
                "--headless=new",
                "--disable-gpu",
                f"--print-to-pdf={pdf_out}",
                "--no-pdf-header-footer",
                tmp_html.as_uri(),
            ],
            check=True,
            timeout=30,
        )
    finally:
        tmp_html.unlink(missing_ok=True)
    print(f"PDF OK: {pdf_out}")


if __name__ == "__main__":
    main()
