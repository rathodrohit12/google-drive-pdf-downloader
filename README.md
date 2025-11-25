# Download Google Drive PDF (as Images → PDF)

This project provides a JavaScript browser script that captures image-based pages from a Google Drive PDF preview and reconstructs them into a high-quality downloadable PDF using jsPDF.

It works by detecting blob image URLs (rendered by Google Drive preview), converting them using a high-resolution canvas, and exporting them as a single PDF.

---
⚠️ Disclaimer

- This script is intended only for personal use to download documents you already have access rights to.
- Do NOT use it to bypass copyright or DRM restrictions.
- You are responsible for complying with Google Drive’s terms of service.

---

🚀 Features

- Detects Google Drive PDF preview image blobs automatically
- Converts each page to high-resolution JPEG (scale factor 8×)
- Generates a clean A4 PDF with correct aspect ratio
- Automatically downloads the final download.pdf
- Uses Trusted Types Policy to load jsPDF safely
- Produces maximum-quality output (image/jpeg, quality = 1.0)# google-drive-pdf-downloader
