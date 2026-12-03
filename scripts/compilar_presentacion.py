#!/usr/bin/env python3
"""Compile Guion_Presentacion_Oral.docx (Arial 11) and Presentacion_Tsool_Becas.pptx (with speaker notes)."""

from __future__ import annotations

import re
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Cm, Pt, RGBColor
from pptx import Presentation
from pptx.util import Inches

ROOT = Path(__file__).resolve().parent.parent
ORAL_DIR = ROOT / "04_Presentacion_oral"
MD_PATH = ORAL_DIR / "Guion_Presentacion_Oral.md"
DOCX_PATH = ORAL_DIR / "Guion_Presentacion_Oral.docx"
PPTX_PATH = ORAL_DIR / "Presentacion_Tsool_Becas.pptx"
PNG_DIR = ORAL_DIR / "slides_png"

BLACK = RGBColor(0x00, 0x00, 0x00)

SLIDE_NOTES = [
    ("01 · Portada", "Capi Madera", "0:25", [
        "Saludo al jurado: Equipo Munin, Ing. de Software, Facultad de Matemáticas UADY.",
        "Significado de Tsool (maya yucateco: ordenar, alinear, poner en secuencia).",
        "Web mobile-first < 300 KB, 100 % gratuita, 0 % IA/scraping, piloto Yucatán → 5 estados."
    ], "Avanzar a Slide 02 (El problema en el sureste)."),
    ("02 · El Problema y ODS", "Capi Madera", "1:00", [
        "Señalar KPIs: 416,000+ universitarios en el sureste; ~30,000 bajas anuales (7.1 % SEP/INEGI).",
        "Señalar Chiapas en la gráfica: 65.96 % pobreza (CONEVAL 2025) y 50.7 % sin internet fijo (ENDUTIH 2024).",
        "Conectar con ODS 4.3 (educación superior equitativa) y ODS 10.2 (reducción de desigualdades)."
    ], "Avanzar a Slide 03 (Benchmarking)."),
    ("03 · Benchmarking", "Capi Madera", "0:50", [
        "Metodología: Benchmarking en 7 pasos (Ortiz & Nagles, 2013, p. 292).",
        "Brechas: SUBES solo federal; estatales en PDFs; privadas aisladas; directorios con enlaces rotos y rastreo.",
        "Tsool Becas unifica Fed+Est+Priv con semáforo, checklist y .ics en ~109 KB."
    ], "PASE A BRAULIO: «Para explicar cómo validamos esto directamente con los estudiantes, cedo la palabra a Braulio.»"),
    ("04 · Design Thinking (n=24)", "Braulio Cuevas", "0:45", [
        "5 etapas completas de Design Thinking partiendo de n = 24 entrevistas cualitativas reales (Anexo G).",
        "3 hallazgos: dispersión en portales/PDFs, estrés por jerga y rechazo, control improvisado con capturas/notas.",
        "Validado con heurísticas de Nielsen y 10 casos de prueba (CP-01 a CP-10)."
    ], "Avanzar a Slide 05 (Flujos 1–3)."),
    ("05 · Solución: Flujos 1–3", "Braulio Cuevas", "0:55", [
        "Señalar vista móvil (Modo Invitado) y vista escritorio (#becas) reales del prototipo (< 115 KB).",
        "Flujo 1: Modo Invitado sin cuenta obligatoria.",
        "Flujo 2: Perfil mínimo LFPDPPP (cero CURP/INE). Flujo 3: Filtros y evaluación regla por regla."
    ], "Avanzar a Slide 06 (Flujos 4–6)."),
    ("06 · Diferenciador: Flujos 4–6", "Braulio Cuevas", "0:55", [
        "Flujo 4 (rojo/ocre): Semáforo determinista de incompatibilidad (SUBES $5,800 vs. SEGEY $2,500) + acumulables.",
        "Flujo 5 (jade): Checklist documental reutilizable + medidor en vivo de hojas y traslados ahorrados.",
        "Flujo 6 (ocre): Alertas .ics, archivo automático de vencidas y reporte en 1 clic a curaduría humana."
    ], "PASE A MAURICIO: «Le cedo la palabra a Mauricio para detallar la arquitectura que sostiene esto.»"),
    ("07 · Arquitectura Serverless", "Mauricio Dzay", "0:55", [
        "Monolito modular serverless agnóstico a proveedor (evita microservicios prematuros y servidores 24/7).",
        "Frontend SPA/PWA < 300 KB en CDN; API REST de 6 módulos; SQL relacional + RLS; Cron diario de caducidad.",
        "Metodología: Scrum ligero (sprints de 2 semanas) + tablero Kanban para curaduría continua."
    ], "Avanzar a Slide 08 (Factibilidad y LFPDPPP)."),
    ("08 · Factibilidad y LFPDPPP", "Mauricio Dzay", "0:45", [
        "Costos: ~$300 MXN/mes piloto Yucatán; ~$1,400–$1,800 MXN/mes escala 5 estados.",
        "Decisión clave: 0 % IA y 0 % scraping autónomo (cero alucinaciones legales y cero bloqueos de portales).",
        "Escudo LFPDPPP: Modo Invitado, cero CURP/INE en servidor, HTTPS + RLS y prohibición de vender datos."
    ], "Avanzar a Slide 09 (Innovación, PI y TRL)."),
    ("09 · Innovación, PI y TRL 3–4", "Mauricio Dzay", "0:45", [
        "Manual de Oslo (2018): innovación conjunta de servicio digital y proceso de información.",
        "Patentes EE. UU. (US10068304B1, Scholly) sin cobertura en MX ni reglas SUBES → protección dual INDAUTOR + Marca Mixta IMPI (Clases 41 y 42).",
        "Evidencia real MARCIA-IMPI (02-dic-2026): 0 colisiones idénticas para 'Tsool Becas'. Madurez honesta TRL 3–4."
    ], "PASE A JARETH: «Ahora Jareth presentará el impacto sostenible y el modelo de negocio.»"),
    ("10 · Triple Impacto (KPIs)", "Jareth Moo", "0:55", [
        "Métricas Año 1 Piloto Yucatán (Manual de Oslo Cap. 8 + ODS 4.3 y 10.2).",
        "Social: ≥ 2,500 estudiantes activos y ≥ 80 % claridad percibida.",
        "Económico: -50 % tiempo de búsqueda y ≥ 1,000 checklists. Ambiental: ≥ 10,000 hojas y ≥ 2,000 traslados evitados."
    ], "Avanzar a Slide 11 (Mercado y Freemium Social)."),
    ("11 · Mercado y Freemium Social", "Jareth Moo", "0:45", [
        "TAM 416k–428k (5 estados) → SAM (pobreza 17.7–65.96 %) → SOM 75k–79k (Yucatán).",
        "100 % gratis para estudiantes mediante 3 capas: (1) Ads contextuales sin rastreo Día 1, (2) Patrocinios privados/RSE Mes 4+, (3) Donaciones voluntarias.",
        "Universidades públicas (UADY) participan como aliados no monetarios."
    ], "Avanzar a Slide 12 (Viabilidad Financiera y FODA/CANVAS)."),
    ("12 · Finanzas y FODA/CANVAS", "Jareth Moo", "0:45", [
        "Señalar gráfica: costo técnico ~$300 piloto / ~$1,600 escala vs. equilibrio en Mes 4 ($8k–$14k MXN/mes con 3–4 aliados).",
        "Superávit proyectado ~$12,800 MXN/mes para sostener curaduría humana verificada y mejora continua.",
        "Síntesis FODA y CANVAS: beneficiario (alumnos gratis) vs. pagador (ads contextuales, RSE, donantes)."
    ], "PASE A MARTÍN: «Para cerrar con nuestra ruta de ejecución y equipo, cedo la palabra a Martín.»"),
    ("13 · Plan y Roadmap (6 Meses)", "Martín Pool", "1:00", [
        "RoadMapping tecnológico (Ortiz & Nagles, 2013): Mes 1 IMPI/INDAUTOR/SQL → Mes 2 MVP Yucatán → Mes 3 Piloto UADY (TRL 6).",
        "Mes 4: Ads + 2–3 patrocinios RSE = punto de equilibrio sin cobrar al estudiante.",
        "Mes 5: Campeche y Q. Roo → Mes 6: Tabasco y Chiapas, cobertura completa 5 estados (TRL 7)."
    ], "Avanzar a Slide 14 (Equipo Munin y Cierre)."),
    ("14 · Equipo Munin y Cierre", "Martín Pool", "0:50", [
        "Presentar los 5 frentes complementarios del Equipo Munin (UADY, Ingeniería de Software).",
        "Visión a 5 años: que ningún joven del sureste pierda una beca por desinformación.",
        "Frase de cierre: «Ordenar la información es abrir el futuro.» Señalar QR al Video Pitch e indicar disponibilidad para preguntas / demo."
    ], "Abrir ronda de preguntas (y Plan B demo HTML si el jurado lo solicita).")
]


def set_cell_shading(cell, fill_hex: str) -> None:
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def set_table_borders(table) -> None:
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        '<w:top w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>'
        '<w:bottom w:val="single" w:sz="6" w:space="0" w:color="666666"/>'
        '<w:insideH w:val="single" w:sz="4" w:space="0" w:color="DDDDDD"/>'
        '<w:left w:val="none"/><w:right w:val="none"/><w:insideV w:val="none"/>'
        "</w:tblBorders>"
    )
    tblPr.append(borders)


def add_inline_formatted(p, text: str, base_size: float = 11.0, base_bold: bool = False) -> None:
    """Parse simple **bold**, *italic*, and `code` runs in Arial 11 black."""
    tokens = re.split(r"(\*\*.*?\*\*|\*[^*]+?\*|`[^`]+?`)", text)
    for tok in tokens:
        if not tok:
            continue
        is_bold = base_bold
        is_italic = False
        content = tok
        if tok.startswith("**") and tok.endswith("**"):
            content = tok[2:-2]
            is_bold = True
        elif tok.startswith("*") and tok.endswith("*"):
            content = tok[1:-1]
            is_italic = True
        elif tok.startswith("`") and tok.endswith("`"):
            content = tok[1:-1]
        run = p.add_run(content)
        run.font.name = "Arial"
        run.font.size = Pt(base_size)
        run.font.color.rgb = BLACK
        run.bold = is_bold
        run.italic = is_italic


def build_docx() -> None:
    doc = Document()
    for sec in doc.sections:
        sec.top_margin = Cm(2.0)
        sec.bottom_margin = Cm(2.0)
        sec.left_margin = Cm(2.2)
        sec.right_margin = Cm(2.2)

    normal = doc.styles["Normal"]
    normal.font.name = "Arial"
    normal.font.size = Pt(11)
    normal.font.color.rgb = BLACK

    lines = MD_PATH.read_text(encoding="utf-8").splitlines()
    i = 0
    while i < len(lines):
        line = lines[i].rstrip()

        if not line.strip() or line.strip() == "---":
            i += 1
            continue

        # Table block
        if line.strip().startswith("|"):
            tbl_lines = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                tbl_lines.append(lines[i].strip())
                i += 1
            if len(tbl_lines) >= 3:
                rows_raw = []
                for idx, row_line in enumerate(tbl_lines):
                    if idx == 1 and re.fullmatch(r"[\|\s:\-]+", row_line):
                        continue
                    cells = [c.strip() for c in row_line.strip("|").split("|")]
                    rows_raw.append(cells)
                if rows_raw:
                    n_cols = len(rows_raw[0])
                    table = doc.add_table(rows=len(rows_raw), cols=n_cols)
                    table.alignment = WD_TABLE_ALIGNMENT.CENTER
                    set_table_borders(table)
                    for r_idx, r_data in enumerate(rows_raw):
                        for c_idx in range(min(n_cols, len(r_data))):
                            cell = table.cell(r_idx, c_idx)
                            p = cell.paragraphs[0]
                            p.paragraph_format.space_before = Pt(2)
                            p.paragraph_format.space_after = Pt(2)
                            if r_idx == 0:
                                set_cell_shading(cell, "E6ECE9")
                                add_inline_formatted(p, r_data[c_idx], base_size=10.0, base_bold=True)
                            else:
                                add_inline_formatted(p, r_data[c_idx], base_size=10.0, base_bold=False)
                    sp = doc.add_paragraph()
                    sp.paragraph_format.space_before = Pt(0)
                    sp.paragraph_format.space_after = Pt(4)
            continue

        # Headings
        if line.startswith("# "):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(4)
            p.paragraph_format.space_after = Pt(6)
            add_inline_formatted(p, line[2:].strip(), base_size=15.0, base_bold=True)
            i += 1
            continue
        if line.startswith("## "):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(10)
            p.paragraph_format.space_after = Pt(4)
            p.paragraph_format.keep_with_next = True
            add_inline_formatted(p, line[3:].strip(), base_size=13.0, base_bold=True)
            i += 1
            continue
        if line.startswith("### "):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(8)
            p.paragraph_format.space_after = Pt(3)
            p.paragraph_format.keep_with_next = True
            add_inline_formatted(p, line[4:].strip(), base_size=11.5, base_bold=True)
            i += 1
            continue
        if line.startswith("#### "):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(6)
            p.paragraph_format.space_after = Pt(2)
            p.paragraph_format.keep_with_next = True
            add_inline_formatted(p, line[5:].strip(), base_size=11.0, base_bold=True)
            i += 1
            continue

        # Blockquote
        if line.startswith(">"):
            clean = line.lstrip(">").strip()
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Cm(0.7)
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.space_after = Pt(3)
            add_inline_formatted(p, clean, base_size=11.0)
            i += 1
            continue

        # Bullet / Numbered list
        m_num = re.match(r"^(\d+)\.\s+(.*)$", line)
        if line.startswith("- ") or m_num:
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Cm(0.6)
            p.paragraph_format.space_before = Pt(1)
            p.paragraph_format.space_after = Pt(3)
            prefix = "•  " if line.startswith("- ") else f"{m_num.group(1)}.  "
            body = line[2:].strip() if line.startswith("- ") else m_num.group(2).strip()
            add_inline_formatted(p, prefix + body, base_size=11.0)
            i += 1
            continue

        # Normal paragraph
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(2)
        p.paragraph_format.space_after = Pt(4)
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        add_inline_formatted(p, line.strip(), base_size=11.0)
        i += 1

    doc.save(DOCX_PATH)
    print("DOCX generado:", DOCX_PATH)


def build_pptx() -> None:
    prs = Presentation()
    prs.slide_width = Inches(13.333333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    pngs = sorted(PNG_DIR.glob("slide_*.png"))
    if len(pngs) != 14:
        raise RuntimeError(f"Se esperaban 14 PNGs en {PNG_DIR}, encontrados: {len(pngs)}")

    for idx, img_path in enumerate(pngs):
        slide = prs.slides.add_slide(blank_layout)
        slide.shapes.add_picture(str(img_path), Inches(0), Inches(0), width=prs.slide_width, height=prs.slide_height)

        title, speaker, dur, bullets, transition = SLIDE_NOTES[idx]
        notes_text = (
            f"SLIDE {title}\n"
            f"PONENTE: {speaker}  |  DURACIÓN OBJETIVO: {dur}\n\n"
            f"PUNTOS CLAVE:\n"
            + "\n".join(f"• {b}" for b in bullets)
            + f"\n\nTRANSICIÓN: {transition}"
        )
        notes_slide = slide.notes_slide
        notes_slide.notes_text_frame.text = notes_text

    prs.save(PPTX_PATH)
    print("PPTX generado:", PPTX_PATH, "Slides:", len(prs.slides))


if __name__ == "__main__":
    build_docx()
    build_pptx()
