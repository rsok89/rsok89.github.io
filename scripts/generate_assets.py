#!/usr/bin/env python3
"""
Generate synced public/Randy-Sok-Resume.pdf and public/og-card.png
directly from src/data/resumeData.ts so web and PDF never drift out of sync.
"""

import json
import os
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"


def load_resume_data() -> dict:
    """Use Node's native TypeScript execution to read RESUME_DATA cleanly."""
    node_code = (
        "import { RESUME_DATA } from './src/data/resumeData.ts';"
        "console.log(JSON.stringify(RESUME_DATA));"
    )
    out = subprocess.check_output(
        ["node", "--experimental-strip-types", "--input-type=module", "-e", node_code],
        cwd=str(ROOT),
        text=True,
    )
    return json.loads(out)


def find_font(candidates: list[str]) -> str | None:
    for path in candidates:
        if os.path.exists(path):
            return path
    return None


def generate_og_card(data: dict) -> None:
    W, H = 1200, 630
    bg = (245, 243, 239)        # #F5F3EF warm cream
    forest = (24, 37, 29)       # #18251D forest green
    sage = (98, 132, 103)       # #628467 sage
    muted = (92, 112, 99)       # #5C7063 muted
    border = (222, 219, 211)    # #DEDBD3 border
    terracotta = (204, 89, 51)  # #CC5933 terracotta

    img = Image.new("RGB", (W, H), bg)
    draw = ImageDraw.Draw(img)

    # Top subtle forest-green bar + terracotta accent
    draw.rectangle([0, 0, W, 12], fill=forest)
    draw.rectangle([0, 12, 220, 16], fill=terracotta)

    serif_path = find_font([
        "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
    ])
    sans_path = find_font([
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ])
    sans_bold_path = find_font([
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ])
    mono_path = find_font([
        "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    ])

    f_brand = ImageFont.truetype(serif_path, 38) if serif_path else ImageFont.load_default()
    f_name = ImageFont.truetype(serif_path, 86) if serif_path else ImageFont.load_default()
    f_role = ImageFont.truetype(sans_bold_path or sans_path, 30) if sans_path else ImageFont.load_default()
    f_sub = ImageFont.truetype(sans_path, 23) if sans_path else ImageFont.load_default()
    f_mono = ImageFont.truetype(mono_path, 20) if mono_path else ImageFont.load_default()

    # Brand mark top-left
    draw.text((88, 64), data["brand"], font=f_brand, fill=forest)
    draw.text((156, 75), "EXECUTIVE RESUME & PORTFOLIO", font=f_mono, fill=muted)

    # Headshot on right inside rounded frame
    headshot_path = PUBLIC / "randy-sok-headshot.png"
    if headshot_path.exists():
        hs = Image.open(headshot_path).convert("RGB")
        hs = ImageOps.fit(hs, (280, 280), centering=(0.5, 0.35))
        mask = Image.new("L", (280, 280), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, 280, 280], radius=32, fill=255)

        # Subtle border plate behind headshot
        draw.rounded_rectangle([832, 138, 1128, 434], radius=38, fill=(255, 255, 255), outline=border, width=2)
        img.paste(hs, (840, 146), mask)

    # Name & Role on left
    draw.text((88, 165), data["name"], font=f_name, fill=forest)
    draw.text((88, 276), "Sr. Principal, Product Strategy", font=f_role, fill=sage)
    draw.text((88, 316), "Agentic Data Cloud · Google", font=f_role, fill=sage)

    # Divider line
    draw.line([(88, 388), (770, 388)], fill=border, width=2)

    # 3 compact highlight pills/columns
    draw.text((88, 412), "15+ years driving Cloud, SaaS & GenAI strategy, GTM", font=f_sub, fill=muted)
    draw.text((88, 444), "frameworks, and analytics infrastructure at scale.", font=f_sub, fill=muted)

    # Bottom bar
    draw.rectangle([0, H - 72, W, H], fill=forest)
    draw.text((88, H - 48), "rsok89.github.io", font=f_mono, fill=bg)
    draw.text((W - 400, H - 48), "randysok@gmail.com  ·  LinkedIn", font=f_mono, fill=(195, 206, 198))

    out_path = PUBLIC / "og-card.png"
    img.save(out_path, format="PNG", optimize=True)
    print(f"Generated {out_path} ({out_path.stat().st_size:,} bytes)")


def generate_pdf(data: dict) -> None:
    serif_reg = find_font(["/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf"])
    sans_reg = find_font(["/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"])
    sans_bold = find_font(["/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"])
    mono_reg = find_font(["/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf"])

    if serif_reg:
        pdfmetrics.registerFont(TTFont("LibSerif", serif_reg))
    if sans_reg:
        pdfmetrics.registerFont(TTFont("LibSans", sans_reg))
    if sans_bold:
        pdfmetrics.registerFont(TTFont("LibSansBold", sans_bold))
    if mono_reg:
        pdfmetrics.registerFont(TTFont("LibMono", mono_reg))

    FONT_SERIF = "LibSerif" if serif_reg else "Times-Roman"
    FONT_SANS = "LibSans" if sans_reg else "Helvetica"
    FONT_SANS_BOLD = "LibSansBold" if sans_bold else "Helvetica-Bold"
    FONT_MONO = "LibMono" if mono_reg else "Courier"

    FOREST = colors.HexColor("#18251D")
    SAGE = colors.HexColor("#54765A")
    MUTED = colors.HexColor("#5C7063")
    BODY = colors.HexColor("#2B3830")
    BORDER = colors.HexColor("#D8D4CA")
    TERRACOTTA = colors.HexColor("#CC5933")

    out_path = PUBLIC / data["pdfFilename"]
    doc = SimpleDocTemplate(
        str(out_path),
        pagesize=letter,
        leftMargin=0.62 * inch,
        rightMargin=0.62 * inch,
        topMargin=0.52 * inch,
        bottomMargin=0.52 * inch,
        title=f'{data["name"]} — {data["headline"]}',
        author=data["name"],
    )

    styles = getSampleStyleSheet()
    s_name = ParagraphStyle(
        "Name", parent=styles["Normal"], fontName=FONT_SERIF, fontSize=26, leading=28, textColor=FOREST
    )
    s_headline = ParagraphStyle(
        "Headline", parent=styles["Normal"], fontName=FONT_SANS_BOLD, fontSize=11, leading=14, textColor=SAGE, spaceBefore=2
    )
    s_contact = ParagraphStyle(
        "Contact", parent=styles["Normal"], fontName=FONT_MONO, fontSize=8.2, leading=11, textColor=MUTED, spaceBefore=5
    )
    s_summary = ParagraphStyle(
        "Summary", parent=styles["Normal"], fontName=FONT_SANS, fontSize=9.3, leading=13.5, textColor=BODY, spaceBefore=8, spaceAfter=8
    )
    s_section = ParagraphStyle(
        "Section", parent=styles["Normal"], fontName=FONT_SERIF, fontSize=14, leading=16, textColor=FOREST, spaceBefore=8, spaceAfter=3
    )
    s_company = ParagraphStyle(
        "Company", parent=styles["Normal"], fontName=FONT_SANS_BOLD, fontSize=10.5, leading=13, textColor=FOREST
    )
    s_role_title = ParagraphStyle(
        "RoleTitle", parent=styles["Normal"], fontName=FONT_SANS_BOLD, fontSize=9.5, leading=12.5, textColor=SAGE
    )
    s_dates = ParagraphStyle(
        "Dates", parent=styles["Normal"], fontName=FONT_MONO, fontSize=8, leading=11, textColor=MUTED, alignment=2
    )
    s_bullet = ParagraphStyle(
        "Bullet", parent=styles["Normal"], fontName=FONT_SANS, fontSize=8.9, leading=12.6, textColor=BODY, leftIndent=11, firstLineIndent=-11, spaceAfter=3.2
    )
    s_eyebrow = ParagraphStyle(
        "Eyebrow", parent=styles["Normal"], fontName=FONT_MONO, fontSize=7.8, leading=10, textColor=MUTED, spaceBefore=6, spaceAfter=3
    )

    story = []

    # Header
    story.append(Paragraph(data["name"], s_name))
    story.append(Paragraph(data["headline"], s_headline))
    c = data["contact"]
    contact_line = f'{c["phoneDisplay"]}  ·  {c["email"]}  ·  linkedin.com/in/rs89  ·  rsok89.github.io'
    story.append(Paragraph(contact_line, s_contact))
    story.append(Spacer(1, 4))
    story.append(HRFlowable(width="100%", thickness=0.8, color=BORDER))
    story.append(Paragraph(data["summary"], s_summary))

    # Work Experience
    story.append(Paragraph("Work Experience", s_section))
    story.append(HRFlowable(width="100%", thickness=0.6, color=BORDER))
    story.append(Spacer(1, 5))

    # Google
    company_row = Table(
        [[Paragraph(data["featuredCompany"]["name"], s_company), Paragraph(data["featuredCompany"]["meta"], s_dates)]],
        colWidths=[4.7 * inch, 2.56 * inch],
    )
    company_row.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 4)]))
    story.append(company_row)

    for role in data["featuredCompany"]["roles"]:
        role_hdr = Table(
            [[
                Paragraph(f'<b>{role["department"]}</b> — <font color="#54765A">{role["title"]}</font>', s_role_title),
                Paragraph(role["dates"], s_dates),
            ]],
            colWidths=[5.55 * inch, 1.71 * inch],
        )
        role_hdr.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 3), ("BOTTOMPADDING", (0, 0), (-1, -1), 3)]))
        story.append(role_hdr)

        for b in role["bullets"]:
            label_html = f'<font name="{FONT_SANS_BOLD}" color="#18251D">{b["label"]}</font> ' if b.get("label") else ""
            text_safe = b["text"].replace("&", "&amp;")
            story.append(Paragraph(f'<font color="#CC5933">→</font>  {label_html}{text_safe}', s_bullet))
        story.append(Spacer(1, 4))

    # Earlier Career
    story.append(Paragraph(f'EARLIER CAREER  ·  {data["earlierCareerSpan"]}', s_eyebrow))
    for item in data["earlierCareer"]:
        block = []
        hdr = Table(
            [[
                Paragraph(f'<font name="{FONT_SANS_BOLD}" color="#18251D">{item["company"]}</font> · <font color="#5C7063">{item["title"]}</font>', s_role_title),
                Paragraph(item["dates"], s_dates),
            ]],
            colWidths=[5.45 * inch, 1.81 * inch],
        )
        hdr.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 2), ("BOTTOMPADDING", (0, 0), (-1, -1), 2)]))
        block.append(hdr)
        for text in item["bullets"]:
            text_safe = text.replace("&", "&amp;")
            block.append(Paragraph(f'<font color="#CC5933">→</font>  {text_safe}', s_bullet))
        block.append(Spacer(1, 2))
        story.append(KeepTogether(block))

    # Education & Off the Clock
    story.append(Paragraph("Discipline &amp; Foundation", s_section))
    story.append(HRFlowable(width="100%", thickness=0.6, color=BORDER))
    story.append(Spacer(1, 5))

    edu_left = [
        Paragraph("EDUCATION &amp; CERTIFICATIONS", s_eyebrow),
        Paragraph(f'<font name="{FONT_SANS_BOLD}" color="#18251D">{data["education"]["degree"]}</font>', s_bullet),
        Paragraph(f'<font name="{FONT_SANS_BOLD}" color="#18251D">Certifications:</font> {data["education"]["certifications"]}', s_bullet),
    ]
    off_items = " · ".join(
        f'{x["title"]} ({x["subtitle"]})' if x.get("subtitle") else x["title"]
        for x in data["offTheClock"]
    )
    edu_left.append(Paragraph("OFF THE CLOCK", s_eyebrow))
    edu_left.append(Paragraph(off_items, s_bullet))
    story.append(KeepTogether(edu_left))

    doc.build(story)
    print(f"Generated {out_path} ({out_path.stat().st_size:,} bytes)")


if __name__ == "__main__":
    resume_data = load_resume_data()
    generate_og_card(resume_data)
    generate_pdf(resume_data)
