#!/usr/bin/env python3
"""Convert PDF/PPTX/DOCX/HTML sources into page-aware Markdown and JSON.

Install: python -m pip install pymupdf python-pptx python-docx beautifulsoup4 lxml
Optional OCR: python -m pip install pytesseract pillow, plus the Tesseract binary
and Chinese language pack. Run from repository root: python tools/convert_sources.py
Original files are never modified. Outputs go to docs/converted/.
"""
from __future__ import annotations
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "docs" / "sources"
OUTPUT = ROOT / "docs" / "converted"
SUPPORTED = {".pdf", ".pptx", ".docx", ".html", ".htm"}

def clean(text):
    text = (text or "").replace("\x00", "")
    text = re.sub(r"[ \t]+\n", "\n", text)
    return re.sub(r"\n{3,}", "\n\n", text).strip()

def convert_pdf(path):
    import fitz
    doc = fitz.open(path)
    pages = []
    for i, page in enumerate(doc, 1):
        value = clean(page.get_text("text", sort=True))
        method = "text"
        if not value:
            method = "ocr-needed"
            try:
                import pytesseract
                from PIL import Image
                import io
                pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
                value = clean(pytesseract.image_to_string(Image.open(io.BytesIO(pix.tobytes("png"))), lang="chi_sim+eng"))
                method = "ocr" if value else "ocr-empty"
            except ImportError:
                pass
            except Exception as exc:
                method, value = "ocr-error", "[OCR failed: " + str(exc) + "]"
        pages.append({"page": i, "text": value, "extraction": method})
    return pages

def convert_pptx(path):
    from pptx import Presentation
    prs, pages = Presentation(path), []
    for i, slide in enumerate(prs.slides, 1):
        blocks = []
        for shape in slide.shapes:
            if getattr(shape, "has_text_frame", False):
                value = clean("\n".join(p.text for p in shape.text_frame.paragraphs))
                if value: blocks.append(value)
            if getattr(shape, "has_table", False):
                for row in shape.table.rows:
                    blocks.append("| " + " | ".join(clean(cell.text) for cell in row.cells) + " |")
            if getattr(shape, "has_chart", False):
                try:
                    blocks.append("[图表] " + "; ".join(str(series.name) + ": " + ", ".join(str(v) for v in series.values) for series in shape.chart.series))
                except Exception:
                    blocks.append("[图表：请人工核对原始幻灯片]")
        pages.append({"slide": i, "text": clean("\n\n".join(blocks)), "extraction": "text"})
    return pages

def convert_docx(path):
    from docx import Document
    doc, blocks = Document(path), []
    for p in doc.paragraphs:
        value = clean(p.text)
        if value: blocks.append({"kind":"paragraph", "text":value, "style":p.style.name if p.style else ""})
    for i, table in enumerate(doc.tables, 1):
        rows = [[clean(cell.text) for cell in row.cells] for row in table.rows]
        blocks.append({"kind":"table", "index":i, "rows":rows})
    parts = [b["text"] if b["kind"] == "paragraph" else "\n".join("| " + " | ".join(r) + " |" for r in b["rows"]) for b in blocks]
    return [{"section":"document", "blocks":blocks, "text":"\n\n".join(parts)}]

def convert_html(path):
    from bs4 import BeautifulSoup
    soup = BeautifulSoup(path.read_text(encoding="utf-8", errors="replace"), "lxml")
    for node in soup(["script", "style", "noscript"]): node.decompose()
    blocks = []
    for node in soup.select("h1,h2,h3,h4,p,li,pre,table,blockquote"):
        if node.name == "table":
            rows = []
            for tr in node.select("tr"):
                cells = [clean(c.get_text(" ", strip=True)) for c in tr.select("th,td")]
                if cells: rows.append("| " + " | ".join(cells) + " |")
            value = "\n".join(rows)
        else: value = clean(node.get_text("\n", strip=True))
        if value: blocks.append({"kind":node.name, "text":value})
    return [{"section":"html", "blocks":blocks, "text":"\n\n".join(b["text"] for b in blocks)}]

def markdown(path, units):
    out = ["# " + path.name, "", "> 原始文件：docs/sources/" + path.name, ""]
    for unit in units:
        heading = ("## PDF 第 " + str(unit["page"]) + " 页") if "page" in unit else (("## PPT 第 " + str(unit["slide"]) + " 页") if "slide" in unit else "## 文档内容")
        out.extend([heading, "", unit.get("text", ""), ""])
        if str(unit.get("extraction","")).startswith("ocr-"):
            out.extend(["> [!WARNING] 提取状态：" + unit["extraction"] + "；请对照原始页面人工检查。", ""])
    return "\n".join(out).rstrip() + "\n"

def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    files = sorted(p for p in SOURCE.rglob("*") if p.is_file() and p.suffix.lower() in SUPPORTED)
    if not files:
        print("No supported source files found in " + str(SOURCE), file=sys.stderr); return 1
    manifest = []
    for path in files:
        try:
            ext = path.suffix.lower()
            units = convert_pdf(path) if ext == ".pdf" else convert_pptx(path) if ext == ".pptx" else convert_docx(path) if ext == ".docx" else convert_html(path)
            stem = re.sub(r"[^\w.-]+", "_", path.stem, flags=re.UNICODE)
            md, js = OUTPUT / (stem + ".md"), OUTPUT / (stem + ".json")
            md.write_text(markdown(path, units), encoding="utf-8")
            js.write_text(json.dumps({"source":str(path.relative_to(ROOT)), "format":ext[1:], "units":units}, ensure_ascii=False, indent=2), encoding="utf-8")
            warnings = sum(1 for u in units if str(u.get("extraction","")).startswith("ocr-"))
            manifest.append({"source":str(path.relative_to(ROOT)), "markdown":str(md.relative_to(ROOT)), "json":str(js.relative_to(ROOT)), "units":len(units), "warnings":warnings})
            print("[OK] " + path.name + ": " + str(len(units)) + " units; warnings=" + str(warnings))
        except Exception as exc:
            manifest.append({"source":str(path.relative_to(ROOT)), "error":str(exc)})
            print("[ERROR] " + path.name + ": " + str(exc), file=sys.stderr)
    (OUTPUT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    return 1 if any("error" in x for x in manifest) else 0

if __name__ == "__main__":
    raise SystemExit(main())
