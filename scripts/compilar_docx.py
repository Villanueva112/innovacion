#!/usr/bin/env python3
"""Compile modular Markdown proposal and annexes into formatted Word (.docx) deliverables."""

from __future__ import annotations

import re
from pathlib import Path
import yaml
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls

ROOT = Path(__file__).resolve().parent.parent
BLACK = RGBColor(0x00, 0x00, 0x00)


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


def configure_document(doc: Document) -> None:
    for section in doc.sections:
        section.top_margin = Cm(2.5)
        section.bottom_margin = Cm(2.5)
        section.left_margin = Cm(2.5)
        section.right_margin = Cm(2.5)
        add_footer_page_number(section)

    normal = doc.styles["Normal"]
    normal.font.name = "Arial"
    normal.font.size = Pt(11)
    normal.font.color.rgb = BLACK
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.line_spacing = 1.15

    for lvl, size in [(1, 14), (2, 12), (3, 11), (4, 11)]:
        st = doc.styles[f"Heading {lvl}"]
        st.font.name = "Arial"
        st.font.size = Pt(size)
        st.font.bold = True
        st.font.color.rgb = BLACK
        st.paragraph_format.space_before = Pt(10 if lvl <= 2 else 6)
        st.paragraph_format.space_after = Pt(4)

    # Ensure Word prompts/updates TOC & fields on open or Ctrl+A -> F9
    settings = doc.settings.element
    if settings.find(qn("w:updateFields")) is None:
        upd = OxmlElement("w:updateFields")
        upd.set(qn("w:val"), "true")
        settings.append(upd)


def add_footer_page_number(section) -> None:
    footer = section.footer
    p = footer.paragraphs[0] if footer.paragraphs else footer.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    r1 = p.add_run("Equipo Munin — Sureste Innova 2026   |   Página ")
    r1.font.name = "Arial"
    r1.font.size = Pt(9)
    r1.font.color.rgb = BLACK

    fld = OxmlElement("w:fldSimple")
    fld.set(qn("w:instr"), "PAGE")
    r_num = OxmlElement("w:r")
    t_num = OxmlElement("w:t")
    t_num.text = "1"
    r_num.append(t_num)
    fld.append(r_num)
    p._p.append(fld)


def add_toc_page(doc: Document, title_text: str = "ÍNDICE GENERAL") -> None:
    h = doc.add_paragraph()
    r = h.add_run(title_text)
    r.bold = True
    r.font.name = "Arial"
    r.font.size = Pt(13)
    r.font.color.rgb = BLACK

    p = doc.add_paragraph()
    run = p.add_run()
    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = ' TOC \\o "1-3" \\h \\z \\u '
    fld_sep = OxmlElement("w:fldChar")
    fld_sep.set(qn("w:fldCharType"), "separate")
    hint = OxmlElement("w:r")
    hint_t = OxmlElement("w:t")
    hint_t.text = "[En Word presiona Ctrl+A y luego F9 para actualizar este índice]"
    hint.append(hint_t)
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    run._r.extend([fld_begin, instr, fld_sep, hint._r if hasattr(hint, "_r") else hint, fld_end])
    doc.add_page_break()


def add_cover_page(doc: Document, cfg: dict, doc_title: str, subtitle: str) -> None:
    port = cfg["portada"]
    header_lines = [
        (port["institucion"], 13, True),
        (port["facultad_carrera"], 12, False),
        (f"Asignatura: {port['asignatura']}", 11, False),
    ]
    for text, size, bold in header_lines:
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_after = Pt(4)
        r = p.add_run(text)
        r.font.name = "Arial"
        r.font.size = Pt(size)
        r.font.bold = bold
        r.font.color.rgb = BLACK

    logo_path = ROOT / "assets" / "imagenes" / "logo_tsool.png"
    if logo_path.exists():
        p_logo = doc.add_paragraph()
        p_logo.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_logo.paragraph_format.space_before = Pt(8)
        p_logo.paragraph_format.space_after = Pt(8)
        p_logo.add_run().add_picture(str(logo_path), width=Cm(3.6))

    lines = [
        (doc_title, 16, True),
        (subtitle, 12, True),
        (cfg["proyecto"]["convocatoria"], 11, False),
        ("", 10, False),
        (cfg["equipo"]["nombre"], 12, True),
    ]
    for m in cfg["equipo"]["integrantes"]:
        lines.append((m["nombre"], 11, False))
    lines.extend([
        ("", 10, False),
        (f"Docente: {port['docente']}", 11, False),
        (f"{port['ciudad_estado']}, {port['fecha']}", 11, False),
    ])

    for text, size, bold in lines:
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_after = Pt(4)
        r = p.add_run(text)
        r.font.name = "Arial"
        r.font.size = Pt(size)
        r.font.bold = bold
        r.font.color.rgb = BLACK
    doc.add_page_break()


INLINE_PATTERN = re.compile(r"(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)")


def add_inline_runs(paragraph, text: str, base_size: int = 11, base_italic: bool = False) -> None:
    text = text.replace("<br>", "\n")
    parts = INLINE_PATTERN.split(text)
    for part in parts:
        if not part:
            continue
        bold = False
        italic = base_italic
        content = part
        m_link = re.fullmatch(r"\[([^\]]+)\]\(([^)]+)\)", part)
        if m_link:
            content = m_link.group(1)
        elif part.startswith("**") and part.endswith("**"):
            bold = True
            content = part[2:-2]
        elif part.startswith("*") and part.endswith("*"):
            italic = True
            content = part[1:-1]
        elif part.startswith("`") and part.endswith("`"):
            content = part[1:-1]
        r = paragraph.add_run(content)
        r.font.name = "Arial"
        r.font.size = Pt(base_size)
        r.font.bold = bold
        r.font.italic = italic
        r.font.color.rgb = BLACK


def style_table(table) -> None:
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl_pr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        '<w:top w:val="single" w:sz="4" w:space="0" w:color="999999"/>'
        '<w:left w:val="single" w:sz="4" w:space="0" w:color="999999"/>'
        '<w:bottom w:val="single" w:sz="4" w:space="0" w:color="999999"/>'
        '<w:right w:val="single" w:sz="4" w:space="0" w:color="999999"/>'
        '<w:insideH w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>'
        '<w:insideV w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>'
        "</w:tblBorders>"
    )
    tbl_pr.append(borders)


def render_table(doc: Document, table_lines: list[str]) -> None:
    rows = []
    for idx, line in enumerate(table_lines):
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if idx == 1 and all(re.fullmatch(r":?-+:?", c) for c in cells):
            continue
        rows.append(cells)
    if not rows:
        return
    cols = max(len(r) for r in rows)
    tbl = doc.add_table(rows=len(rows), cols=cols)
    style_table(tbl)

    for r_idx, row_vals in enumerate(rows):
        for c_idx in range(cols):
            cell = tbl.cell(r_idx, c_idx)
            val = row_vals[c_idx] if c_idx < len(row_vals) else ""
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.space_after = Pt(2)
            p.paragraph_format.line_spacing = 1.05
            if r_idx == 0:
                shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="EAEAEA"/>')
                cell._tc.get_or_add_tcPr().append(shading)
                r = p.add_run(re.sub(r"\*\*|\*|`|_+", "", val))
                r.font.name = "Arial"
                r.font.size = Pt(10)
                r.font.bold = True
                r.font.color.rgb = BLACK
            else:
                add_inline_runs(p, val, base_size=9.5)
    spacer = doc.add_paragraph()
    spacer.paragraph_format.space_after = Pt(4)


def render_markdown(doc: Document, md_text: str, heading_offset: int = 0, skip_h1: bool = False) -> None:
    lines = md_text.splitlines()
    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if not stripped or stripped == "---":
            i += 1
            continue

        # Fenced code / Mermaid block
        if stripped.startswith("```"):
            lang = stripped[3:].strip()
            block = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                block.append(lines[i])
                i += 1
            i += 1
            p_title = doc.add_paragraph()
            p_title.paragraph_format.space_before = Pt(4)
            p_title.paragraph_format.space_after = Pt(2)
            rt = p_title.add_run(
                "Diagrama técnico (esquema estructural):" if lang.lower() == "mermaid" else f"Bloque {lang}:"
            )
            rt.font.name = "Arial"
            rt.font.size = Pt(9.5)
            rt.font.bold = True
            rt.font.color.rgb = BLACK
            clean_lines = []
            for bl in block:
                s = bl.strip()
                if not s or s.startswith(("flowchart ", "sequenceDiagram", "erDiagram", "subgraph ", "end")):
                    continue
                s = re.sub(r'\w+\["([^"]+)"\]', r'\1', s)
                s = re.sub(r'\w+\{"([^"]+)"\}', r'¿\1?', s)
                s = s.replace('-->|"', ' → (').replace('"|', ') → ')
                s = s.replace('-->', ' → ').replace('->>', ' → ').replace('-->>', ' ⇢ ')
                s = s.replace('||--o{', ' (1:N) ')
                clean_lines.append("• " + s.replace('"', '').strip())
            p_code = doc.add_paragraph()
            p_code.paragraph_format.left_indent = Cm(0.5)
            p_code.paragraph_format.space_after = Pt(6)
            rc = p_code.add_run("\n".join(clean_lines))
            rc.font.name = "Arial"
            rc.font.size = Pt(9)
            rc.font.color.rgb = BLACK
            continue

        # Image block ![alt](rel_path)
        m_img = re.match(r"^!\[([^\]]*)\]\(([^)]+)\)$", stripped)
        if m_img:
            img_rel = m_img.group(2).strip()
            img_path = ROOT / img_rel
            if img_path.exists():
                p_img = doc.add_paragraph()
                p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
                p_img.paragraph_format.space_before = Pt(4)
                p_img.paragraph_format.space_after = Pt(4)
                p_img.add_run().add_picture(str(img_path), width=Cm(15.2))
            i += 1
            continue

        # Table block
        if stripped.startswith("|") and "|" in stripped[1:]:
            tbl_lines = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                tbl_lines.append(lines[i])
                i += 1
            render_table(doc, tbl_lines)
            continue

        # Headings
        m_head = re.match(r"^(#{1,4})\s+(.*)$", stripped)
        if m_head:
            lvl = len(m_head.group(1))
            txt = m_head.group(2).strip()
            if skip_h1 and lvl == 1:
                i += 1
                continue
            target_lvl = max(1, min(4, lvl + heading_offset))
            h = doc.add_heading(level=target_lvl)
            h.text = ""
            add_inline_runs(h, txt, base_size=14 if target_lvl == 1 else (12 if target_lvl == 2 else 11))
            for run in h.runs:
                run.font.bold = True
            i += 1
            continue

        # Blockquote
        if stripped.startswith(">"):
            q_lines = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                q_lines.append(lines[i].strip().lstrip(">").strip())
                i += 1
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Cm(0.6)
            add_inline_runs(p, " ".join(q_lines), base_size=10.5, base_italic=True)
            continue

        # Bullet or numbered list
        m_ul = re.match(r"^[-*]\s+(.*)$", stripped)
        m_ol = re.match(r"^(\d+\.)\s+(.*)$", stripped)
        if m_ul or m_ol:
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Cm(0.6)
            p.paragraph_format.space_after = Pt(3)
            if m_ul:
                add_inline_runs(p, "• " + m_ul.group(1), base_size=11)
            else:
                add_inline_runs(p, m_ol.group(1) + " " + m_ol.group(2), base_size=11)
            i += 1
            continue

        # Caption italic line (*Figura ...* / *Tabla ...* / *Fuente: ...*)
        if stripped.startswith("*") and stripped.endswith("*") and not stripped.startswith("**"):
            p = doc.add_paragraph()
            p.paragraph_format.space_after = Pt(6)
            add_inline_runs(p, stripped, base_size=10)
            i += 1
            continue

        # Normal paragraph
        para_lines = [stripped]
        i += 1
        while i < len(lines):
            nxt = lines[i].strip()
            if (
                not nxt
                or nxt == "---"
                or nxt.startswith("#")
                or nxt.startswith("|")
                or nxt.startswith(">")
                or nxt.startswith("```")
                or re.match(r"^[-*]\s+", nxt)
                or re.match(r"^\d+\.\s+", nxt)
            ):
                break
            para_lines.append(nxt)
            i += 1
        p = doc.add_paragraph()
        add_inline_runs(p, " ".join(para_lines), base_size=11)


ANNEX_FILES = [
    ("A", "Design Thinking", "docs/anexos/A_Design_Thinking.md", "02_Anexos/A_Design_Thinking/Anexo_A_Design_Thinking.docx"),
    ("B", "Diagramas de arquitectura", "docs/anexos/B_Arquitectura.md", "02_Anexos/B_Arquitectura/Anexo_B_Arquitectura.docx"),
    ("C", "Mockups de alta fidelidad", "docs/anexos/C_Mockups.md", "02_Anexos/C_Mockups/Anexo_C_Mockups.docx"),
    ("D", "Flujos de usuario", "docs/anexos/D_Flujos_de_usuario.md", "02_Anexos/D_Flujos_de_usuario/Anexo_D_Flujos_de_usuario.docx"),
    ("E", "Prototipo", "docs/anexos/E_Prototipo.md", "02_Anexos/E_Prototipo/Anexo_E_Prototipo.docx"),
    ("F", "Propiedad industrial y estado de la técnica", "docs/anexos/F_Propiedad_industrial.md", "02_Anexos/F_Propiedad_industrial/Anexo_F_Propiedad_industrial.docx"),
    ("G", "Encuestas y entrevistas", "docs/anexos/G_Encuestas_y_entrevistas.md", "02_Anexos/G_Encuestas_y_entrevistas/Anexo_G_Encuestas_y_entrevistas.docx"),
    ("H", "Análisis de mercado", "docs/anexos/H_Analisis_de_mercado.md", "02_Anexos/H_Analisis_de_mercado/Anexo_H_Analisis_de_mercado.docx"),
    ("I", "Declaración de uso de IA", "docs/anexos/I_Declaracion_de_IA.md", "02_Anexos/I_Declaracion_de_IA/Anexo_I_Declaracion_de_IA.docx"),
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


def main() -> None:
    cfg = load_config()

    # 1. Compile individual Annexes A-I
    for letter, title, md_rel, out_rel in ANNEX_FILES:
        doc = Document()
        configure_document(doc)
        add_cover_page(doc, cfg, f"ANEXO {letter}", title)
        add_toc_page(doc)
        raw = (ROOT / md_rel).read_text(encoding="utf-8")
        render_markdown(doc, apply_config_vars(raw, cfg), heading_offset=-1, skip_h1=True)
        out_path = ROOT / out_rel
        out_path.parent.mkdir(parents=True, exist_ok=True)
        doc.save(out_path)
        print(f"OK Anexo {letter}: {out_rel}")

    # 2. Compile Master Proposal (Propuesta_Final.docx)
    master = Document()
    configure_document(master)
    nombre_com = cfg["proyecto"]["nombre_comercial"]
    add_cover_page(
        master,
        cfg,
        nombre_com,
        cfg["proyecto"]["titulo_convocatoria"],
    )
    add_toc_page(master)

    for rel in PROPOSAL_FILES:
        raw = (ROOT / rel).read_text(encoding="utf-8")
        render_markdown(master, apply_config_vars(raw, cfg), heading_offset=-1, skip_h1=False)
        master.add_page_break()

    h_anx = master.add_heading("Anexos", level=1)
    for run in h_anx.runs:
        run.font.bold = True

    for letter, title, md_rel, _ in ANNEX_FILES:
        raw = (ROOT / md_rel).read_text(encoding="utf-8")
        render_markdown(master, apply_config_vars(raw, cfg), heading_offset=0, skip_h1=False)
        master.add_page_break()

    master_out = ROOT / "01_Propuesta_escrita" / "Propuesta_Final.docx"
    master.save(master_out)
    print(f"OK Master: {master_out.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
