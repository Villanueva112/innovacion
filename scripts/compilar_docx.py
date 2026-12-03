#!/usr/bin/env python3
"""Compile modular Markdown proposal and annexes into formatted Word (.docx) deliverables."""

from __future__ import annotations

import re
import struct
from pathlib import Path
import yaml
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.style import WD_STYLE_TYPE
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


def get_image_size(path: Path) -> tuple[int, int] | None:
    """Read pixel dimensions (width, height) of PNG or JPEG without external dependencies."""
    data = path.read_bytes()
    if data[:8] == b"\x89PNG\r\n\x1a\n" and len(data) >= 24:
        w, h = struct.unpack(">II", data[16:24])
        return (w, h)
    if data[:2] == b"\xff\xd8":
        i = 2
        n = len(data)
        while i + 4 <= n:
            if data[i] != 0xFF:
                i += 1
                continue
            while i < n and data[i] == 0xFF:
                i += 1
            if i >= n:
                break
            marker = data[i]
            i += 1
            if marker in (0xD8, 0xD9, 0x01) or (0xD0 <= marker <= 0xD7):
                continue
            if i + 2 > n:
                break
            seg_len = struct.unpack(">H", data[i : i + 2])[0]
            if marker in (
                0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7,
                0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF,
            ):
                if i + 7 <= n:
                    h, w = struct.unpack(">HH", data[i + 3 : i + 7])
                    return (w, h)
                break
            i += seg_len
    return None


def ensure_paragraph_style(
    doc: Document,
    name: str,
    size_pt: float,
    bold: bool = False,
    italic: bool = False,
    space_before: float = 0,
    space_after: float = 4,
    keep_with_next: bool = False,
    align: WD_ALIGN_PARAGRAPH | None = None,
    left_indent_cm: float = 0.0,
) -> None:
    if name in [s.name for s in doc.styles]:
        st = doc.styles[name]
    else:
        st = doc.styles.add_style(name, WD_STYLE_TYPE.PARAGRAPH)
    st.font.name = "Arial"
    st.font.size = Pt(size_pt)
    st.font.bold = bold
    st.font.italic = italic
    st.font.color.rgb = BLACK
    st.paragraph_format.space_before = Pt(space_before)
    st.paragraph_format.space_after = Pt(space_after)
    st.paragraph_format.keep_with_next = keep_with_next
    if align is not None:
        st.paragraph_format.alignment = align
    if left_indent_cm:
        st.paragraph_format.left_indent = Cm(left_indent_cm)


def configure_document(doc: Document) -> None:
    for section in doc.sections:
        section.top_margin = Cm(2.2)
        section.bottom_margin = Cm(2.2)
        section.left_margin = Cm(2.4)
        section.right_margin = Cm(2.4)
        section.different_first_page_header_footer = True
        add_footer_page_number(section)

    normal = doc.styles["Normal"]
    normal.font.name = "Arial"
    normal.font.size = Pt(11)
    normal.font.color.rgb = BLACK
    normal.paragraph_format.space_after = Pt(5)
    normal.paragraph_format.line_spacing = 1.15

    for lvl, size in [(1, 14), (2, 12), (3, 11), (4, 11)]:
        st = doc.styles[f"Heading {lvl}"]
        st.font.name = "Arial"
        st.font.size = Pt(size)
        st.font.bold = True
        st.font.color.rgb = BLACK
        st.paragraph_format.space_before = Pt(9 if lvl <= 2 else 6)
        st.paragraph_format.space_after = Pt(4)
        st.paragraph_format.keep_with_next = True

    ensure_paragraph_style(
        doc,
        "CaptionTabla",
        size_pt=10,
        bold=True,
        italic=False,
        space_before=6,
        space_after=3,
        keep_with_next=True,
    )
    ensure_paragraph_style(
        doc,
        "CaptionFigura",
        size_pt=9.5,
        bold=False,
        italic=True,
        space_before=2,
        space_after=6,
        keep_with_next=False,
        align=WD_ALIGN_PARAGRAPH.CENTER,
    )
    ensure_paragraph_style(doc, "TOC 1", size_pt=10.5, bold=True, space_before=3, space_after=2)
    ensure_paragraph_style(doc, "TOC 2", size_pt=10, bold=False, space_before=1, space_after=1, left_indent_cm=0.45)
    ensure_paragraph_style(doc, "TOC 3", size_pt=9.5, bold=False, space_before=0, space_after=1, left_indent_cm=0.9)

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
    r_pr = OxmlElement("w:rPr")
    r_fonts = OxmlElement("w:rFonts")
    r_fonts.set(qn("w:ascii"), "Arial")
    r_fonts.set(qn("w:hAnsi"), "Arial")
    r_sz = OxmlElement("w:sz")
    r_sz.set(qn("w:val"), "18")
    r_col = OxmlElement("w:color")
    r_col.set(qn("w:val"), "000000")
    r_pr.extend([r_fonts, r_sz, r_col])
    r_num.append(r_pr)
    t_num = OxmlElement("w:t")
    t_num.text = "1"
    r_num.append(t_num)
    fld.append(r_num)
    p._p.append(fld)


def add_toc_block(
    doc: Document,
    title_text: str,
    instr_text: str,
    hint_text: str,
    page_break_after: bool = True,
) -> None:
    h = doc.add_paragraph()
    h.paragraph_format.space_before = Pt(6)
    h.paragraph_format.space_after = Pt(4)
    h.paragraph_format.keep_with_next = True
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
    instr.text = instr_text
    fld_sep = OxmlElement("w:fldChar")
    fld_sep.set(qn("w:fldCharType"), "separate")
    hint = OxmlElement("w:r")
    hint_t = OxmlElement("w:t")
    hint_t.text = hint_text
    hint.append(hint_t)
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    run._r.extend([fld_begin, instr, fld_sep, hint, fld_end])
    if page_break_after:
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
        p_logo.paragraph_format.space_before = Pt(10)
        p_logo.paragraph_format.space_after = Pt(10)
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


def tokenize_inline(text: str, base_bold: bool = False, base_italic: bool = False) -> list[tuple[str, bool, bool]]:
    """Parse Markdown inline links, nested bold/italic, and inline code cleanly."""
    text = text.replace("<br>", "\n")
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r"\1", text)

    spans: list[tuple[str, bool, bool]] = []
    buf: list[str] = []
    bold = base_bold
    italic = base_italic
    i = 0
    n = len(text)

    def flush() -> None:
        if buf:
            spans.append(("".join(buf), bold, italic))
            buf.clear()

    while i < n:
        ch = text[i]
        if ch == "`":
            end = text.find("`", i + 1)
            if end != -1:
                flush()
                spans.append((text[i + 1 : end], bold, italic))
                i = end + 1
                continue
        if ch == "*":
            if text.startswith("***", i) and bold and italic:
                flush()
                italic = False
                bold = False
                i += 3
                continue
            if text.startswith("**", i):
                if bold:
                    flush()
                    bold = False
                    i += 2
                    continue
                if text.find("**", i + 2) != -1:
                    flush()
                    bold = True
                    i += 2
                    continue
            if italic:
                flush()
                italic = False
                i += 1
                continue
            if text.find("*", i + 1) != -1:
                flush()
                italic = True
                i += 1
                continue
        buf.append(ch)
        i += 1
    flush()
    return spans


def add_inline_runs(
    paragraph,
    text: str,
    base_size: float = 11,
    base_bold: bool = False,
    base_italic: bool = False,
) -> None:
    for content, is_bold, is_italic in tokenize_inline(text, base_bold=base_bold, base_italic=base_italic):
        if not content:
            continue
        r = paragraph.add_run(content)
        r.font.name = "Arial"
        r.font.size = Pt(base_size)
        r.font.bold = is_bold
        r.font.italic = is_italic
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


def render_table(doc: Document, table_lines: list[str], compact: bool = False) -> None:
    rows = []
    for idx, line in enumerate(table_lines):
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if idx == 1 and all(re.fullmatch(r":?-+:?", c) for c in cells):
            continue
        rows.append(cells)
    if not rows:
        return
    cols = max(len(r) for r in rows)

    # Compute proportional column widths (total printable width = 16.2 cm)
    total_cm = 16.2
    max_lens = [1] * cols
    max_word_lens = [1] * cols
    for r in rows:
        for c_idx in range(cols):
            val = re.sub(r"\*\*|\*|`|<br>|\[([^\]]+)\]\([^)]+\)", r"\1", r[c_idx] if c_idx < len(r) else "")
            seg_len = max([len(s) for s in val.splitlines()] or [1])
            eff_len = max(6, min(90, int(seg_len ** 0.75)))
            if eff_len > max_lens[c_idx]:
                max_lens[c_idx] = eff_len
            longest_w = max([len(w) for w in re.split(r"\s+", val) if w] or [1])
            if longest_w > max_word_lens[c_idx]:
                max_word_lens[c_idx] = longest_w
    total_weight = sum(max_lens) or cols
    min_floor = 2.6 if cols <= 3 else 2.0
    col_widths_cm = [
        max(min_floor, min(3.8, max_word_lens[c] * 0.21 + 0.55), total_cm * (max_lens[c] / total_weight))
        for c in range(cols)
    ]
    scale_w = total_cm / sum(col_widths_cm)
    col_widths_cm = [w * scale_w for w in col_widths_cm]

    tbl = doc.add_table(rows=len(rows), cols=cols)
    tbl.autofit = False
    for c_idx in range(cols):
        tbl.columns[c_idx].width = Cm(col_widths_cm[c_idx])
    style_table(tbl)

    for r_idx, row_vals in enumerate(rows):
        row = tbl.rows[r_idx]
        tr_pr = row._tr.get_or_add_trPr()
        tr_pr.append(OxmlElement("w:cantSplit"))
        if r_idx == 0:
            tr_pr.append(OxmlElement("w:tblHeader"))

        for c_idx in range(cols):
            cell = tbl.cell(r_idx, c_idx)
            cell.width = Cm(col_widths_cm[c_idx])
            val = row_vals[c_idx] if c_idx < len(row_vals) else ""
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(1 if compact else 1.5)
            p.paragraph_format.space_after = Pt(1 if compact else 1.5)
            p.paragraph_format.line_spacing = 1.03 if compact else 1.05
            if r_idx == 0:
                shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="EAEAEA"/>')
                cell._tc.get_or_add_tcPr().append(shading)
                add_inline_runs(p, re.sub(r"\*\*|\*|`|_+", "", val), base_size=9 if compact else 10, base_bold=True)
            else:
                add_inline_runs(p, val, base_size=8.5 if compact else 9.5)
    spacer = doc.add_paragraph()
    spacer.paragraph_format.space_before = Pt(0)
    spacer.paragraph_format.space_after = Pt(2 if compact else 3)
    spacer.paragraph_format.line_spacing = 1.0


def add_scaled_picture(paragraph, img_path: Path, max_w_cm: float, max_h_cm: float) -> None:
    dims = get_image_size(img_path)
    if dims and dims[0] > 0 and dims[1] > 0:
        w_px, h_px = dims
        scale = min(max_w_cm / w_px, max_h_cm / h_px)
        width_cm = w_px * scale
    else:
        width_cm = max_w_cm
    paragraph.add_run().add_picture(str(img_path), width=Cm(width_cm))


def render_markdown(
    doc: Document,
    md_text: str,
    heading_offset: int = 0,
    skip_h1: bool = False,
    img_max_w_cm: float = 14.5,
    img_max_h_cm: float = 8.5,
    compact_tables: bool = False,
    page_break_on_first_heading: bool = False,
) -> None:
    lines = md_text.splitlines()
    i = 0
    first_heading_seen = False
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
                p_img.paragraph_format.space_before = Pt(3)
                p_img.paragraph_format.space_after = Pt(2)
                p_img.paragraph_format.keep_with_next = True
                if "logo_tsool" in img_rel:
                    add_scaled_picture(p_img, img_path, max_w_cm=3.8, max_h_cm=3.8)
                else:
                    add_scaled_picture(p_img, img_path, max_w_cm=img_max_w_cm, max_h_cm=img_max_h_cm)
            i += 1
            continue

        # Table block
        if stripped.startswith("|") and "|" in stripped[1:]:
            tbl_lines = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                tbl_lines.append(lines[i])
                i += 1
            render_table(doc, tbl_lines, compact=compact_tables)
            continue

        # Headings (intercept Table captions so they appear in Index of Tables instead of General TOC)
        m_head = re.match(r"^(#{1,4})\s+(.*)$", stripped)
        if m_head:
            lvl = len(m_head.group(1))
            txt = m_head.group(2).strip()
            if re.match(r"^Tabla\s+[A-Z0-9.]+\.", txt):
                p_tbl = doc.add_paragraph(style="CaptionTabla")
                add_inline_runs(p_tbl, txt, base_size=10, base_bold=True)
                i += 1
                continue
            if skip_h1 and lvl == 1:
                i += 1
                continue
            target_lvl = max(1, min(4, lvl + heading_offset))
            h = doc.add_heading(level=target_lvl)
            h.text = ""
            if page_break_on_first_heading and not first_heading_seen:
                h.paragraph_format.page_break_before = True
                first_heading_seen = True
            add_inline_runs(
                h,
                txt,
                base_size=14 if target_lvl == 1 else (12 if target_lvl == 2 else 11),
                base_bold=True,
            )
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
            add_inline_runs(p, " ".join(q_lines), base_size=10.5, base_italic=False)
            continue

        # Bullet or numbered list
        m_ul = re.match(r"^[-*]\s+(.*)$", stripped)
        m_ol = re.match(r"^(\d+\.)\s+(.*)$", stripped)
        if m_ul or m_ol:
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Cm(0.55)
            p.paragraph_format.space_after = Pt(2.5)
            if m_ul:
                add_inline_runs(p, "• " + m_ul.group(1), base_size=11)
            else:
                add_inline_runs(p, m_ol.group(1) + " " + m_ol.group(2), base_size=11)
            i += 1
            continue

        # Caption italic line (*Figura ...* / *Fuente: ...*)
        if stripped.startswith("*") and stripped.endswith("*") and not stripped.startswith("**"):
            inner = stripped[1:-1].strip()
            if re.match(r"^Figura\s+[A-Z0-9.]+\.", inner):
                p = doc.add_paragraph(style="CaptionFigura")
                add_inline_runs(p, inner, base_size=9.5, base_italic=True)
            else:
                p = doc.add_paragraph()
                p.paragraph_format.space_after = Pt(5)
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
        add_toc_block(
            doc,
            "ÍNDICE GENERAL",
            ' TOC \\o "1-3" \\h \\z \\u ',
            "Actualizando índice...",
            page_break_after=True,
        )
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
    add_toc_block(
        master,
        "ÍNDICE GENERAL",
        ' TOC \\o "1-3" \\h \\z \\u ',
        "Actualizando índice general...",
        page_break_after=True,
    )
    add_toc_block(
        master,
        "ÍNDICE DE TABLAS",
        ' TOC \\t "CaptionTabla,1" \\h \\z ',
        "Actualizando índice de tablas...",
        page_break_after=False,
    )
    add_toc_block(
        master,
        "ÍNDICE DE FIGURAS",
        ' TOC \\t "CaptionFigura,1" \\h \\z ',
        "Actualizando índice de figuras...",
        page_break_after=False,
    )

    for rel in PROPOSAL_FILES:
        raw = (ROOT / rel).read_text(encoding="utf-8")
        is_sec3 = "03_ingenieria_software" in rel
        is_sec6 = "06_roadmap" in rel
        render_markdown(
            master,
            apply_config_vars(raw, cfg),
            heading_offset=-1,
            skip_h1=False,
            img_max_w_cm=13.2 if is_sec3 else 14.0,
            img_max_h_cm=5.2 if is_sec3 else 6.8,
            compact_tables=(is_sec3 or is_sec6),
            page_break_on_first_heading=True,
        )

    h_anx = master.add_heading("Anexos", level=1)
    h_anx.paragraph_format.page_break_before = True
    for run in h_anx.runs:
        run.font.bold = True

    for idx, (letter, title, md_rel, _) in enumerate(ANNEX_FILES):
        raw = (ROOT / md_rel).read_text(encoding="utf-8")
        render_markdown(
            master,
            apply_config_vars(raw, cfg),
            heading_offset=1,
            skip_h1=False,
            img_max_w_cm=15.0,
            img_max_h_cm=8.4 if letter in ("H", "I") else 9.0,
            compact_tables=(letter in ("H", "I")),
            page_break_on_first_heading=(idx > 0),
        )

    master_out = ROOT / "01_Propuesta_escrita" / "Propuesta_Final.docx"
    master.save(master_out)
    print(f"OK Master: {master_out.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
