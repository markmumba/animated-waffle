#!/usr/bin/env python3
"""
Import nudipu.org content from a WordPress export (WXR) into the website's mock
CMS data, so pages can be built on real content before Payload exists.

    python3 -I scripts/import-wordpress.py ~/Downloads/nudipu.WordPress.YYYY-MM-DD.xml

Writes src/mocks/cms/wp/*.json and src/mocks/cms/wp/REPORT.md.

PRIVACY. The export also holds job applications (post type
awsm_job_application), applicants' CVs (uploads/awsm-job-openings/) and
comments with commenters' emails. This script never reads them: it only looks
at published posts and at document attachments outside awsm-job-openings, and
it ignores <wp:comment>. Keep the export file itself out of git.

Topics and document types are guessed from keywords. Staff should check them
when the content moves into Payload.
"""

from __future__ import annotations

import html
import json
import re
import sys
import unicodedata
from collections import Counter, defaultdict
from datetime import date, datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote
import xml.etree.ElementTree as ET

NS = {
    "wp": "http://wordpress.org/export/1.2/",
    "content": "http://purl.org/rss/1.0/modules/content/",
    "excerpt": "http://wordpress.org/export/1.2/excerpt/",
}
UPLOADS = "https://nudipu.org/wp-content/uploads/"
OUT = Path(__file__).resolve().parent.parent / "src" / "mocks" / "cms" / "wp"

# Never touch these, whatever else changes in this script.
PRIVATE_POST_TYPES = {"awsm_job_application"}
PRIVATE_UPLOAD_DIRS = ("awsm-job-openings/",)

report: dict[str, list[str]] = defaultdict(list)


def text(item: ET.Element, key: str) -> str:
    return item.findtext(key, namespaces=NS) or ""


def meta(item: ET.Element) -> dict[str, str]:
    return {
        m.findtext("wp:meta_key", namespaces=NS) or "": m.findtext("wp:meta_value", namespaces=NS) or ""
        for m in item.findall("wp:postmeta", NS)
    }


def is_private_url(url: str) -> bool:
    return any(d in url for d in PRIVATE_UPLOAD_DIRS)


# ---------- Titles ----------

ACRONYMS = {
    "NUDIPU", "PWD", "PWDS", "GADIP", "II", "BMZ", "TOR", "TORS", "NFA", "NAD", "ICT", "UNICEF", "CRPD", "SNE",
    "PDM", "RDE", "GDS", "ECO", "HROD", "CEO", "UGX", "Q1", "Q2", "Q3", "Q4", "AML", "AFCML", "NOPDS", "OPDS",
    "UNAPD", "NUWODU", "EAT", "DIDRR", "CHANCE", "RISE", "FY", "NGO", "UN", "GBV", "IDD", "SP", "DAA", "LNFOD",
}
PROPER = {"uganda": "Uganda", "kampala": "Kampala", "africa": "Africa", "january": "January", "february": "February",
          "march": "March", "april": "April", "may": "May", "june": "June", "july": "July", "august": "August",
          "september": "September", "october": "October", "november": "November", "december": "December",
          "braille": "Braille", "danish": "Danish", "royal": "Royal", "embassy": "Embassy"}


def tidy_title(raw: str) -> str:
    """Clean file-name noise, and turn ALL-CAPS titles into sentence case."""
    t = html.unescape(raw).replace("_", " ")
    t = re.sub(r"\.docx?\b.*$", "", t)  # "Report.docx_Reviewed_SC.docx_AM 2"
    t = re.sub(r"(\s*\(\d+\))+", "", t)  # "(1) (2)"
    t = re.sub(r"[-\s]+\d{1,2}\.\d{1,2}\.\d{2,4}$", "", t)  # "Report- 05.6.2026"
    t = re.sub(r"[-\s]+(\d|copy|final|edited|compressed|proof)$", "", t, flags=re.I)
    t = re.sub(r"(?<=\w)-(?=\w)", " ", t) if " " not in t else t  # "NUDIPU-Annual-Report" file names
    t = re.sub(r"\s+", " ", t).strip(" .-")
    letters = [c for c in t if c.isalpha()]
    if letters and sum(c.isupper() for c in letters) / len(letters) > 0.7:
        words = []
        for i, w in enumerate(t.split(" ")):
            core = re.sub(r"[^\w]", "", w).upper()
            if core in ACRONYMS:
                words.append(w.upper())
            elif w.lower() in PROPER:
                words.append(PROPER[w.lower()])
            else:
                words.append(w.capitalize() if i == 0 else w.lower())
        t = " ".join(words)
    return t[:1].upper() + t[1:]


def key_title(t: str) -> str:
    t = unicodedata.normalize("NFKD", t).lower()
    t = re.sub(r"\b(final|copy|revised|full document|for publication|edited|compressed)\b", "", t)
    return re.sub(r"[^a-z0-9]+", "", t)


# ---------- Rich text ----------

class Blocks(HTMLParser):
    """Turns post HTML into simple blocks: paragraphs, headings, lists, quotes,
    images. Inline text keeps only bold, italic and links. Anything else
    (scripts, styles, embeds, tables) is dropped, and embedded PDFs are noted."""

    SKIP = {"style", "script", "svg", "canvas", "table", "object", "noscript", "button", "form"}

    def __init__(self, media_by_id: dict[str, dict], media_by_url: dict[str, dict]):
        super().__init__(convert_charrefs=True)
        self.media_by_id, self.media_by_url = media_by_id, media_by_url
        self.blocks: list[dict] = []
        self.cur: dict | None = None
        self.skip: list[str] = []
        self.bold = self.ital = 0
        self.href: str | None = None
        self.quote = 0
        self.lists: list[dict] = []
        self.figure_img: dict | None = None
        self.embedded: list[str] = []
        self.dropped_images = 0

    # text containers
    def start(self, kind: str):
        self.cur = {"type": kind, "runs": []}
        if kind == "li":
            self.lists[-1]["items"].append(self.cur["runs"])
        elif kind == "caption":
            pass
        else:
            self.blocks.append(self.cur)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("iframe", "embed") or (tag == "object" and a.get("data")):
            src = a.get("src") or a.get("data") or ""
            if ".pdf" in src.lower():
                self.embedded.append(src)
        if self.skip:
            if tag in self.SKIP:
                self.skip.append(tag)
            return
        if tag in self.SKIP:
            self.skip.append(tag)
            return
        if tag == "p" and not self.lists:
            self.start("quote" if self.quote else "p")
        elif tag in ("h1", "h2"):
            self.start("h2")
        elif tag in ("h3", "h4", "h5", "h6"):
            self.start("h3")
        elif tag in ("ul", "ol"):
            block = {"type": "list", "ordered": tag == "ol", "items": []}
            if not self.lists:
                self.blocks.append(block)
            self.lists.append(block)
            self.cur = None
        elif tag == "li" and self.lists:
            self.start("li")
        elif tag == "blockquote":
            self.quote += 1
        elif tag == "figcaption":
            self.cur = {"type": "caption", "runs": []}
        elif tag == "img":
            self.image(a)
        elif tag in ("strong", "b"):
            self.bold += 1
        elif tag in ("em", "i"):
            self.ital += 1
        elif tag == "a":
            href = a.get("href", "")
            self.href = href if re.match(r"^(https?:|mailto:)", href) and not is_private_url(href) else None
        elif tag == "br":
            self.add("\n")

    def handle_endtag(self, tag):
        if self.skip:
            if tag == self.skip[-1]:
                self.skip.pop()
            return
        if tag in ("p", "h1", "h2", "h3", "h4", "h5", "h6", "li"):
            self.cur = None
        elif tag in ("ul", "ol") and self.lists:
            self.lists.pop()
        elif tag == "blockquote":
            self.quote = max(0, self.quote - 1)
        elif tag == "figcaption":
            if self.cur and self.figure_img is not None:
                cap = "".join(r["t"] for r in self.cur["runs"]).strip()
                if cap:
                    self.figure_img["caption"] = cap
            self.cur = None
        elif tag == "figure":
            self.figure_img = None
        elif tag in ("strong", "b"):
            self.bold = max(0, self.bold - 1)
        elif tag in ("em", "i"):
            self.ital = max(0, self.ital - 1)
        elif tag == "a":
            self.href = None

    def image(self, a: dict):
        m = re.search(r"wp-image-(\d+)", a.get("class", ""))
        media = self.media_by_id.get(m.group(1)) if m else None
        if media is None:
            full = re.sub(r"-\d+x\d+(?=\.\w+$)", "", a.get("src", ""))
            media = self.media_by_url.get(full)
        if media is None:
            self.dropped_images += 1
            return
        block = {"type": "image", **media}
        if a.get("alt"):
            block["alt"] = a["alt"]
        self.blocks.append(block)
        self.figure_img = block
        self.cur = None

    def add(self, s: str):
        if self.cur is None:
            if not s.strip():
                return
            self.start("quote" if self.quote else "p")
        run: dict = {"t": s}
        if self.bold:
            run["b"] = 1
        if self.ital:
            run["i"] = 1
        if self.href:
            run["href"] = self.href
        runs = self.cur["runs"]
        if runs and {k: v for k, v in runs[-1].items() if k != "t"} == {k: v for k, v in run.items() if k != "t"}:
            runs[-1]["t"] += s
        else:
            runs.append(run)

    def handle_data(self, data):
        if self.skip:
            return
        self.add(re.sub(r"\s+", " ", data))


NOISE = re.compile(r"^(powered by embedpress\s*)+$|^&nbsp;$|^download( the)? document", re.I)


def clean_runs(runs: list[dict]) -> list[dict]:
    out = [dict(r) for r in runs if r["t"]]
    if out:
        out[0]["t"] = out[0]["t"].lstrip()
        out[-1]["t"] = out[-1]["t"].rstrip()
    out = [r for r in out if r["t"]]
    plain = "".join(r["t"] for r in out).strip()
    if not plain or NOISE.match(plain):
        return []
    for r in out:
        r["t"] = re.sub(r"Powered By EmbedPress", "", r["t"])
    return [r for r in out if r["t"]]


def parse_body(html_src: str, media_by_id, media_by_url) -> tuple[list[dict], list[str], int]:
    p = Blocks(media_by_id, media_by_url)
    p.feed(re.sub(r"<!--.*?-->", "", html_src, flags=re.S))
    blocks = []
    for b in p.blocks:
        if b["type"] == "list":
            items = [clean_runs(i) for i in b["items"]]
            items = [i for i in items if i]
            if items:
                blocks.append({"type": "list", "ordered": b["ordered"], "items": items})
        elif b["type"] == "image":
            blocks.append(b)
        else:
            runs = clean_runs(b["runs"])
            if runs:
                blocks.append({"type": b["type"], "runs": runs})
    return blocks, p.embedded, p.dropped_images


def plain(blocks: list[dict]) -> str:
    parts = []
    for b in blocks:
        if "runs" in b:
            parts.append("".join(r["t"] for r in b["runs"]))
        elif b["type"] == "list":
            parts.extend("".join(r["t"] for r in i) for i in b["items"])
    return " ".join(parts)


def summary(blocks: list[dict], limit: int = 38) -> str:
    skip = re.compile(r"for more details|check (in )?the documents|click (the|here)|download", re.I)
    first = next((b for b in blocks if b["type"] == "p" and len(plain([b]).split()) > 8 and not skip.search(plain([b]))), None)
    if not first:
        return ""
    sentences = re.split(r"(?<=[.!?])\s+", plain([first]).strip())
    out = ""
    for s in sentences:
        if out and len((out + " " + s).split()) > limit:
            break
        out = (out + " " + s).strip()
    words = out.split()
    if len(words) > limit + 12:
        out = " ".join(words[:limit]).rstrip(",;:") + "…"
    return out


# ---------- Topics and types ----------

TOPICS = [
    ("Justice", r"\bprison|court|justice|bench|judicial|police|legal aid"),
    ("Climate", r"climate|disaster|didrr|environment"),
    ("Education", r"educat|school|learner|teacher|university|braille|sign language"),
    ("Health", r"health|rehabilitat|assistive|vaccin|hiv|medical|wheelchair"),
    ("Livelihoods", r"savings|isave|economic|livelihood|enterprise|employ|business|grant|financ|social protection"),
    ("Youth", r"\byouth|young people|we can work"),
]


def topic(title: str, body: str) -> str:
    title_l, body_l = title.lower(), body.lower()
    for name, pat in TOPICS:
        if re.search(pat, title_l):
            return name
    scores = {name: len(re.findall(pat, body_l)) for name, pat in TOPICS}
    best = max(scores, key=scores.get)
    return best if scores[best] >= 3 else "Advocacy"


def opp_type(title: str, body: str) -> str:
    t = (title + " " + body[:400]).lower()
    if re.search(r"\bbid|tender|service providers|procure|supply", t) and not re.search(r"\bterms of reference|\btor", title.lower()):
        return "Tender"
    if re.search(r"grant", title.lower()):
        return "Grant"
    if re.search(r"terms of reference|\btors?\b|consultan|evaluation|assessment|study|call to develop", t):
        return "Consultancy"
    if re.search(r"\binternships?\b|\binterns?\b", t):
        return "Internship"
    if re.search(r"scholarship", t):
        return "Scholarship"
    return "Job"


# Document rules, checked in order. A title that matches no rule goes to the
# review list in REPORT.md and is not published.
EXCLUDE_DOCS = re.compile(
    r"advert|\bbid\b|bid advert|\btors?\b|terms of reference|template|call for|application|specifications|"
    r"attendance|caption|logos|picture gallery|sample|invitation|budget|proposal",
    re.I,
)
DOC_TYPES = [
    ("Newsletter", r"newsletter|quarterly publication|quarter.*publication|publication.*2024|wrap up"),
    ("Annual report", r"annual report|anual report"),
    ("Press release", r"press|statement|on vaccination|^on-vaccination"),
    ("Policy and plan", r"policy|strategic plan|compendium|commitments|crpd|convention"),
    ("Guide", r"guideline|guide|toolkit|brief"),
    ("Research", r"survey|report|assessment|research|census|rights in uganda|study"),
    ("Publication", r"magazine|brochure|article|comemoration|commemoration"),
]
# Clean titles for documents whose file names say little.
DOC_TITLES = {
    "crpd english": "UN Convention on the Rights of Persons with Disabilities (CRPD)",
    "nudipu strategic plan": "NUDIPU Strategic Plan",
    "nudipu strategic plan 2025 full document": "NUDIPU Strategic Plan 2025",
    "final copy of the compendium": "Compendium of laws and policies on disability in Uganda",
    "final 2025 gds commitments": "2025 Global Disability Summit commitments",
    "nudipu magazine 2025 a4": "NUDIPU Magazine 2025",
    "revised copy of the brochure about nudipu": "About NUDIPU: brochure",
    "a report on the comemoration of nudipu at 35": "NUDIPU at 35: commemoration report",
    "article of nudipu at35": "NUDIPU at 35",
    "disability rights in uganda dec 2019": "Disability rights in Uganda, December 2019",
    "nudipu anual report 2021": "NUDIPU Annual Report 2021",
    "nudipu annual report july": "NUDIPU Annual Report 2025",
    "nudipu annual report 2026": "NUDIPU Annual Report 2026",
    "national population and housing census 2024 final report volume 1 main": "National Population and Housing Census 2024, final report, volume 1",
    "guidelines disability inclusive gbv prevention and response bfdw": "Guidelines on disability-inclusive GBV prevention and response",
    "final report for the assessment of rehabilitation facilities": "Assessment of rehabilitation facilities: final report",
    "we can work program brief 2024": "We Can Work programme brief 2024",
    "we can work program brief 2024 final updated 04 24": "We Can Work programme brief 2024",
    "2026 nudipu rapid survey final report": "2026 NUDIPU rapid survey: final report",
    "press release on idd": "Press release on the International Day of Persons with Disabilities",
    "press statement on prioritisation of persons with disabilities in the vaccination against": "Statement on prioritising persons with disabilities in COVID-19 vaccination",
    "on vaccination": "Statement on vaccination of persons with disabilities",
    "anti fraud policy and risk management": "Anti-fraud policy and risk management",
}
# Unclear or internal files: never published, listed in the report.
DOC_SKIP = {"nudipu revised 2", "with support from the royal danish embassy", "gip03351 unicef gdir full report proof",
            "chance", "national union of disabled persons of uganda in partnership with humanity inclusion"}

THEMES = [
    ("Inclusive education", r"educat|school|learner|sne"),
    ("Health and rehabilitation", r"health|rehabilitat|assistive|vaccin|gbv"),
    ("Livelihoods", r"livelihood|economic|savings|we can work|employ"),
    ("Governance and rights", r"rights|policy|plan|compendium|crpd|census|commitments|fraud"),
]


def norm_name(t: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9]+", " ", t.lower())).strip()


# ---------- Dates ----------

MONTHS = {m.lower(): i for i, m in enumerate(
    ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], 1)}
MON = "(" + "|".join(list(MONTHS) + [m[:3] for m in MONTHS]) + r")\.?"


def find_deadline(body: str, posted: date) -> date | None:
    """Find the closing date in an advert. Looks near words like 'deadline' first."""
    windows = [m.end() for m in re.finditer(r"deadline|no later than|closing date|submitted (?:by|before)|on or before|latest by|by\b", body, re.I)]
    candidates: list[date] = []
    for start in windows or [0]:
        chunk = body[start:start + 160]
        for m in re.finditer(r"(\d{1,2})(?:st|nd|rd|th)?\s*[/.-]\s*(\d{1,2})\s*[/.-]\s*(\d{4})", chunk):
            d, mo, y = map(int, m.groups())
            candidates.append(safe_date(y, mo, d))
        for m in re.finditer(r"(\d{1,2})(?:st|nd|rd|th)?\s+(?:of\s+)?" + MON + r",?\s*(\d{4})?", chunk, re.I):
            candidates.append(with_year(m.group(3), m.group(2), int(m.group(1)), posted))
        for m in re.finditer(MON + r"\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(\d{4})?", chunk, re.I):
            candidates.append(with_year(m.group(3), m.group(1), int(m.group(2)), posted))
        candidates = [c for c in candidates if c and c >= posted]
        if candidates:
            return min(candidates)
    return None


def safe_date(y: int, m: int, d: int) -> date | None:
    try:
        return date(y, m, d)
    except ValueError:
        return None


def with_year(year: str | None, month: str, day: int, posted: date) -> date | None:
    mo = MONTHS.get(month.lower()) or next((v for k, v in MONTHS.items() if k.startswith(month.lower()[:3])), None)
    if not mo:
        return None
    if year:
        return safe_date(int(year), mo, day)
    d = safe_date(posted.year, mo, day)
    return safe_date(posted.year + 1, mo, day) if d and d < posted else d


QUARTERS = {"one": 1, "1": 1, "first": 1, "two": 2, "2": 2, "second": 2, "three": 3, "3": 3, "third": 3, "four": 4, "4": 4, "fourth": 4, "last": 4}


def newsletter_label(title: str, posted: str) -> str:
    """'QUARTER THREE NUDIPU NEWSLETTER 2026' -> 'Quarter 3, 2026'. The year falls back to the posting date."""
    t = title.lower()
    q = re.search(r"(?:quarter|q|volume|issue|edition)\s*(one|two|three|four|first|second|third|fourth|last|[1-4])\b", t)
    y = re.search(r"\b(20\d\d)\b", t)
    year = int(y.group(1)) if y else int(posted[:4]) - (1 if q and QUARTERS[q.group(1)] == 4 and posted[5:7] <= "03" else 0)
    return f"Quarter {QUARTERS[q.group(1)]}, {year}" if q else title


# ---------- Main ----------

def main(path: str):
    root = ET.parse(path).getroot()
    items = root.find("channel").findall("item")

    # Media: images and documents, never from the applicants' folder.
    media_by_id: dict[str, dict] = {}
    media_by_url: dict[str, dict] = {}
    docs_by_parent: dict[str, list[dict]] = defaultdict(list)
    doc_items: list[dict] = []
    for it in items:
        if text(it, "wp:post_type") != "attachment":
            continue
        url = text(it, "wp:attachment_url")
        if is_private_url(url) or not url.startswith(UPLOADS):
            continue
        rel = unquote(url[len(UPLOADS):])
        ext = rel.rsplit(".", 1)[-1].lower()
        m = meta(it)
        if ext in ("jpg", "jpeg", "png", "webp", "gif"):
            dims = re.search(r's:5:"width";i:(\d+);s:6:"height";i:(\d+)', m.get("_wp_attachment_metadata", ""))
            if not dims:
                continue
            media = {"src": rel, "width": int(dims.group(1)), "height": int(dims.group(2)), "alt": m.get("_wp_attachment_image_alt", "").strip()}
            media_by_id[text(it, "wp:post_id")] = media
            media_by_url[url] = media
        elif ext in ("pdf", "doc", "docx"):
            doc = {"id": text(it, "wp:post_id"), "parent": text(it, "wp:post_parent"), "rawTitle": text(it, "title"),
                   "file": rel, "format": "PDF" if ext == "pdf" else "Word", "date": text(it, "wp:post_date")[:10]}
            doc_items.append(doc)
            docs_by_parent[doc["parent"]].append(doc)

    posts = [it for it in items if text(it, "wp:post_type") == "post" and text(it, "wp:status") == "publish"]
    assert not any(text(it, "wp:post_type") in PRIVATE_POST_TYPES for it in posts)

    def cats(it):
        return [c.text or "" for c in it.findall("category") if c.get("domain") == "category"]

    def base(it) -> dict:
        blocks, embedded, dropped = parse_body(text(it, "content:encoded"), media_by_id, media_by_url)
        if dropped:
            report["images not found (dropped from body)"].append(f"{text(it, 'title')}: {dropped}")
        m = meta(it)
        image = media_by_id.get(m.get("_thumbnail_id", ""))
        slug = unquote(text(it, "wp:post_name"))
        return {
            "id": int(text(it, "wp:post_id")),
            "slug": slug,
            "title": tidy_title(text(it, "title")),
            "date": text(it, "wp:post_date")[:10],
            "image": image,
            "blocks": blocks,
            "_embedded": [unquote(u.split("/uploads/")[-1]) for u in embedded if "/uploads/" in u and not is_private_url(u)],
            "_wp_url": f"https://nudipu.org/{slug}/",
        }

    # News: the "blog" category.
    news = []
    for it in posts:
        c = cats(it)
        if "blog" not in c and not (c == ["Uncategorized"] and "job" not in text(it, "title").lower()):
            continue
        n = base(it)
        body = plain(n["blocks"])
        n["topic"] = topic(n["title"], body)
        n["summary"] = summary(n["blocks"])
        n["readMinutes"] = max(1, round(len(body.split()) / 200))
        if not n["image"]:
            report["news without a featured image"].append(n["title"])
        elif not n["image"]["alt"]:
            report["news photos without alt text (needs writing in the CMS)"].append(n["title"])
        n.pop("_embedded")
        news.append(n)
    news.sort(key=lambda n: n["date"], reverse=True)

    # Opportunities: the "Jobs" category, plus job adverts left uncategorised.
    opps = []
    for it in posts:
        c = cats(it)
        title_l = text(it, "title").lower()
        if "Jobs" not in c and not (not c and re.search(r"advert|position|job", title_l)):
            continue
        o = base(it)
        body = plain(o["blocks"])
        posted = datetime.strptime(o["date"], "%Y-%m-%d").date()
        deadline = find_deadline(body, posted)
        links = [r["href"] for b in o["blocks"] for r in (b.get("runs") or [x for i in b.get("items", []) for x in i]) if r.get("href", "").startswith("http")]
        apply = next((l for l in links if re.search(r"hr\.nudipu|jobs/detail|job-details|apply", l)), None)
        files = {d["file"]: d for d in docs_by_parent.get(str(o["id"]), [])}
        for f in o.pop("_embedded"):
            files.setdefault(f, {"file": f, "format": "PDF" if f.lower().endswith(".pdf") else "Word", "rawTitle": Path(f).stem})
        o.update({
            "type": opp_type(o["title"], body),
            "summary": summary(o["blocks"], 30),
            "deadline": deadline.isoformat() if deadline else None,
            "applyHref": apply,
            "documents": list({(key_title(tidy_title(d["rawTitle"])), d["format"]): {"title": tidy_title(d["rawTitle"]), "file": d["file"], "format": d["format"]} for d in files.values()}.values()),
        })
        if not deadline:
            report["opportunities with no deadline found (check the advert)"].append(f"{o['date']} {o['title']}")
        opps.append(o)
    opps.sort(key=lambda o: o["date"], reverse=True)

    # Newsletters: the "Newsletter" category; the PDF is attached or embedded.
    newsletters = []
    for it in posts:
        if "Newsletter" not in cats(it):
            continue
        n = base(it)
        pdfs = [d["file"] for d in docs_by_parent.get(str(n["id"]), []) if d["format"] == "PDF"] + [
            f for f in n["_embedded"] if f.lower().endswith(".pdf")]
        if not pdfs:
            report["newsletters with no PDF found"].append(n["title"])
            continue
        newsletters.append({"id": n["id"], "title": n["title"], "label": newsletter_label(n["title"], n["date"]), "date": n["date"], "file": pdfs[0]})
    newsletters.sort(key=lambda n: n["date"], reverse=True)
    newsletter_files = {n["file"] for n in newsletters}

    # Resource Centre: published documents, grouped so a PDF and Word copy of
    # the same document become one entry with two formats.
    groups: dict[str, dict] = {}
    for d in sorted(doc_items, key=lambda d: d["date"], reverse=True):
        name = norm_name(tidy_title(d["rawTitle"]))
        if d["file"] in newsletter_files:
            continue
        if name in DOC_SKIP:
            report["documents left out: unclear or internal (check with NUDIPU)"].append(f"{d['date']} {d['rawTitle']}")
            continue
        if EXCLUDE_DOCS.search(tidy_title(d["rawTitle"])):
            continue  # job adverts, tenders, terms of reference and their templates
        title = DOC_TITLES.get(name) or next((v for k, v in DOC_TITLES.items() if len(k) > 12 and name.startswith(k)), None) or tidy_title(d["rawTitle"])
        kind = next((k for k, pat in DOC_TYPES if re.search(pat, name)), None)
        if kind == "Newsletter":
            continue  # newsletters come from the Newsletter posts instead
        if not kind:
            report["documents left out: no type matched (check with NUDIPU)"].append(f"{d['date']} {d['rawTitle']}")
            continue
        k = key_title(title)
        g = groups.setdefault(k, {"title": title, "type": kind, "date": d["date"], "files": {}})
        # Several uploads of one document: keep the cleanest file name.
        if d["format"] not in g["files"] or len(d["file"]) < len(g["files"][d["format"]]):
            g["files"][d["format"]] = d["file"]
    resources = []
    for k, g in groups.items():
        theme = next((t for t, pat in THEMES if re.search(pat, g["title"].lower())), None)
        resources.append({"slug": re.sub(r"[^a-z0-9]+", "-", g["title"].lower()).strip("-"), "title": g["title"],
                          "type": g["type"], "theme": theme, "date": g["date"],
                          "files": [{"format": f, "file": p} for f, p in sorted(g["files"].items())]})
    resources.sort(key=lambda r: r["date"], reverse=True)

    OUT.mkdir(parents=True, exist_ok=True)
    for name, data in [("news", news), ("opportunities", opps), ("resources", resources), ("newsletters", newsletters)]:
        (OUT / f"{name}.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")

    counts = Counter(r["type"] for r in resources)
    lines = [
        "# WordPress import report",
        "",
        f"Generated by `scripts/import-wordpress.py` from `{Path(path).name}`. Do not edit by hand; rerun the script.",
        "",
        "Job applications, applicants' CVs and comments in the export were not read.",
        "",
        f"- News stories: {len(news)}",
        f"- Opportunities: {len(opps)}",
        f"- Newsletters: {len(newsletters)}",
        f"- Resource Centre documents: {len(resources)} ({', '.join(f'{v} {k.lower()}' for k, v in counts.most_common())})",
        "",
        "Images and files are linked from nudipu.org until the uploads folder is copied over",
        "(set `WP_UPLOADS_BASE`). News topics and document types are guessed from keywords.",
        "",
    ]
    for section, entries in report.items():
        lines += [f"## {section[:1].upper() + section[1:]} ({len(entries)})", ""] + [f"- {e}" for e in entries] + [""]
    (OUT / "REPORT.md").write_text("\n".join(lines))
    print("\n".join(lines[:12]))
    print("review lists:", {k: len(v) for k, v in report.items()})


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
