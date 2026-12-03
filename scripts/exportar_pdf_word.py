#!/usr/bin/env python3
"""Update Word TOCs/fields via COM and export Propuesta_Final.pdf with bookmarks."""

from __future__ import annotations

import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCX_PATH = ROOT / "01_Propuesta_escrita" / "Propuesta_Final.docx"
PDF_PATH = ROOT / "01_Propuesta_escrita" / "Propuesta_Final.pdf"


def main() -> None:
    if not DOCX_PATH.exists():
        raise FileNotFoundError(f"Missing DOCX: {DOCX_PATH}")

    ps_script = f"""
$ErrorActionPreference = 'Stop'
$word = $null
$doc = $null
try {{
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
    $word.DisplayAlerts = 0
    $doc = $word.Documents.Open("{DOCX_PATH}", $false, $false)
    # Register custom caption styles explicitly for Tables (TOC 2) and Figures (TOC 3)
    if ($doc.TablesOfContents.Count -ge 2) {{
        try {{ $doc.TablesOfContents.Item(2).HeadingStyles.Add("CaptionTabla", 1) | Out-Null }} catch {{}}
    }}
    if ($doc.TablesOfContents.Count -ge 3) {{
        try {{ $doc.TablesOfContents.Item(3).HeadingStyles.Add("CaptionFigura", 1) | Out-Null }} catch {{}}
    }}
    # Update all TOCs and fields twice so page numbers stabilize after TOC expansion
    for ($pass = 1; $pass -le 2; $pass++) {{
        foreach ($toc in $doc.TablesOfContents) {{
            $toc.Update() | Out-Null
        }}
        $doc.Fields.Update() | Out-Null
        $doc.Repaginate()
    }}
    $doc.Save()
    # ExportFormat: 17 = wdExportFormatPDF, OptimizeFor: 0 = Print, CreateBookmarks: 1 = HeadingBookmarks
    $doc.ExportAsFixedFormat("{PDF_PATH}", 17, $false, 0, 0, 1, 1, 0, $true, $true, 1, $true, $true, $false)
    Write-Output "PDF_EXPORT_OK"
}} finally {{
    if ($doc -ne $null) {{ $doc.Close($false) }}
    if ($word -ne $null) {{ $word.Quit() }}
    [System.GC]::Collect()
    [System.GC]::WaitForPendingFinalizers()
}}
"""
    res = subprocess.run(
        ["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", ps_script],
        capture_output=True,
        text=True,
        timeout=120,
    )
    if res.returncode != 0:
        raise RuntimeError(f"Word COM export failed:\nSTDOUT:\n{res.stdout}\nSTDERR:\n{res.stderr}")
    print(res.stdout.strip())
    print(f"PDF size: {PDF_PATH.stat().st_size} bytes")


if __name__ == "__main__":
    main()
