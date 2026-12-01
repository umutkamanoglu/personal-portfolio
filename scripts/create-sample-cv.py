"""Regenerate the explicitly marked sample CVs using bundled reportlab."""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
pdfmetrics.registerFont(TTFont("Body", str(ROOT / "public/fonts/instrument-sans.ttf")))

COPY = {
    "tr": {
        "sample": "Örnek CV - tasarım önizlemesi",
        "role": "Fullstack geliştirici",
        "intro": ["Bu dosya portfolyo tasarımını göstermek için hazırlanmıştır.",
                  "Mesleki deneyim, eğitim ve projeler daha sonra eklenecektir."],
        "skills": "Örnek teknoloji listesi",
        "projects": "Örnek proje konseptleri",
        "items": ["Atlas - Proje ve görev çalışma alanı",
                  "Forma - Dijital mağaza deneyimi",
                  "Orbit - Servis izleme arayüzü"],
        "contact": "Örnek iletişim",
        "note": "Gerçek başvurularda kullanmadan önce içeriği güncelleyin.",
    },
    "en": {
        "sample": "Sample CV - design preview",
        "role": "Fullstack developer",
        "intro": ["This file is an illustrative preview for the portfolio design.",
                  "Professional experience, education and projects will be added later."],
        "skills": "Sample technology list",
        "projects": "Illustrative project concepts",
        "items": ["Atlas - Project and task workspace",
                  "Forma - Digital storefront experience",
                  "Orbit - Service monitoring interface"],
        "contact": "Sample contact details",
        "note": "Replace the sample content before using this CV for applications.",
    },
}

for locale, copy in COPY.items():
    output = ROOT / f"public/cv/umut-demo-{locale}.pdf"
    pdf = canvas.Canvas(str(output), pagesize=A4)
    pdf.setTitle(f"Umut Kamanoğlu - {copy['sample']}")
    pdf.setAuthor("Umut Kamanoğlu")
    pdf.setFillColor(HexColor("#555555"))
    pdf.setFont("Body", 10)
    pdf.drawString(56, 785, copy["sample"])
    pdf.setFillColor(HexColor("#151515"))
    pdf.setFont("Body", 32)
    pdf.drawString(56, 724, "Umut Kamanoğlu")
    pdf.setFont("Body", 16)
    pdf.drawString(56, 694, copy["role"])
    pdf.setStrokeColor(HexColor("#cccccc"))
    pdf.line(56, 664, 539, 664)
    pdf.setFont("Body", 11)
    for index, line in enumerate(copy["intro"]):
        pdf.drawString(56, 628 - index * 20, line)
    for y, heading, lines in [
        (548, copy["skills"], ["React, Next.js, TypeScript, CSS", "Node.js, NestJS, PostgreSQL, Redis", "Git, Docker, CI/CD"]),
        (410, copy["projects"], copy["items"]),
        (272, copy["contact"], ["hello@umut.example", "github.com/umutkamanoglu"]),
    ]:
        pdf.setFont("Body", 14)
        pdf.drawString(56, y, heading)
        pdf.setFont("Body", 11)
        for index, line in enumerate(lines):
            pdf.drawString(56, y - 32 - index * 22, line)
    pdf.setFont("Body", 9)
    pdf.setFillColor(HexColor("#666666"))
    pdf.drawString(56, 64, copy["note"])
    pdf.showPage()
    pdf.save()
    print(output)
