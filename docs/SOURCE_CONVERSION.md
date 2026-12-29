# 复习资料转换说明

原始文件保留在 docs/sources/，转换产物输出到 docs/converted/，不会覆盖或删除原件。

## 运行

    python -m pip install pymupdf python-pptx python-docx beautifulsoup4 lxml
    python tools/convert_sources.py

扫描版 PDF 可选安装 pytesseract 和 pillow，并在运行环境安装 Tesseract 与 chi_sim 语言包。OCR 结果会标记为待核验，不应未经校对直接作为标准答案。

## 输出

每个源文件生成一份 Markdown 和一份 JSON：
- PDF：按页输出，保留页码。
- PPTX：按幻灯片输出，尽量保留文本框、表格与图表数据。
- DOCX：保留段落和表格。
- HTML：提取标题、段落、列表、代码块、表格。
- manifest.json：源文件、产物、页/幻灯片数量及提取警告索引。

图片、复杂公式、SmartArt、嵌入对象和扫描件仍可能需要人工核对。转换是检索副本，不替代原始文件。
