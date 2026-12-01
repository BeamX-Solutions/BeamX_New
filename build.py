#!/usr/bin/env python3
"""
Tiny static-site builder for the BeamX website (standard library only).

  python3 build.py            -> writes the finished site to ./dist
  python3 build.py --serve    -> builds, then serves ./dist on http://localhost:8000

Pages live in src/pages/*.html. Shared pieces (head, header, footer, CTA band)
live in src/partials/. Inside a page you can use:

  {{head Title text | Meta description}}   <head> block
  {{header slug}}                           site header, with "slug" marked as the current page
  {{cta}}                                   closing call-to-action band
  {{footer}}                                site footer + scripts
  {{icon name}}                             inline SVG icon from ICONS below
  {{CALENDLY}} {{EMAIL}} {{PHONE}} ...      values from SITE below
"""
import html
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
DIST = ROOT / "dist"

# ---- Site-wide values: change them here once, every page updates ----
SITE = {
    "CALENDLY": "https://calendly.com/beamxsolutions/connect",
    "EMAIL": "info@beamxsolutions.com",
    "PHONE": "+234 816 471 1076",
    "PHONE_LINK": "+2348164711076",
    "WHATSAPP": "https://wa.me/2348164711076",
    "ADDRESS_LAGOS": "97 Adeola Odeku Street, 2nd Floor, Union Bank Building, Victoria Island, Lagos",
    "INSTAGRAM": "https://www.instagram.com/beamxsolutions",
    "BLOG": "https://blog.beamxsolutions.com/",
    "LUNA_URL": "https://luna.beamxsolutions.com",
    "STELLAR_URL": "https://stellar.beamxsolutions.com",
    # TODO: Beacon currently lives at /products/beacon on the old site. Point this at its new home.
    "BEACON_URL": "https://beamxsolutions.com/products/beacon",
    "SITE_URL": "https://www.beamxsolutions.com",
}

NAV = [
    ("consulting", "Consulting", "consulting.html"),
    ("platform", "GDI Platform", "platform.html"),
    ("us-expansion", "US Expansion", "us-expansion.html"),
    ("work", "Our Work", "work.html"),
    ("foundation", "Foundation", "foundation.html"),
    ("about", "About", "about.html"),
]

_svg = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{}</svg>'
ICONS = {
    "menu": '<path d="M4 7h16M4 12h16M4 17h16"/>',
    "arrow": '<path d="M5 12h14M13 6l6 6-6 6"/>',
    "chart": '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    "megaphone": '<path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1Z"/><path d="M16 8a5 5 0 0 1 0 8"/>',
    "code": '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    "spark": '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    "layers": '<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    "globe": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    "cap": '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    "phone": '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>',
    "pin": '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>',
    "calendar": '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    "shield": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    "target": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    "building": '<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    "trend": '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    "compass": '<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6 6-2Z"/>',
    "book": '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    "trophy": '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    "mic": '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/>',
    "whatsapp": '<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-1.8-.9-.8.8a4 4 0 0 1-2.3-2.3l.8-.8-.9-1.8L9 9.5Z"/>',
}


def render_head(arg: str) -> str:
    title, _, desc = (part.strip() for part in arg.partition("|"))
    full_title = f"{title} | BeamX Solutions" if title != "BeamX Solutions" else "BeamX Solutions | Decision intelligence for growing businesses"
    tpl = (SRC / "partials" / "head.html").read_text()
    return tpl.replace("{{TITLE}}", html.escape(full_title)).replace("{{DESCRIPTION}}", html.escape(desc))


def render_header(active: str) -> str:
    links = []
    for slug, label, href in NAV:
        current = ' aria-current="page"' if slug == active else ""
        links.append(f'<li><a href="{href}"{current}>{label}</a></li>')
    tpl = (SRC / "partials" / "header.html").read_text()
    return tpl.replace("{{NAV_LINKS}}", "\n          ".join(links))


def render(text: str) -> str:
    def sub(m: re.Match) -> str:
        name, arg = m.group(1), (m.group(2) or "").strip()
        if name == "head":
            return render_head(arg)
        if name == "header":
            return render_header(arg)
        if name in ("footer", "cta"):
            return render((SRC / "partials" / f"{name}.html").read_text())
        if name == "icon":
            if arg not in ICONS:
                sys.exit(f"Unknown icon: {arg}")
            return _svg.format(ICONS[arg])
        if name in SITE:
            return SITE[name]
        sys.exit(f"Unknown template tag: {{{{{name}}}}}")

    # Run twice so partials can use site values and icons.
    for _ in range(2):
        text = re.sub(r"\{\{\s*([A-Za-z_\-]+)(?:\s+([^}]*))?\}\}", sub, text)
    return text


def build() -> None:
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    for folder in ("css", "js", "assets"):
        shutil.copytree(ROOT / folder, DIST / folder)
    pages = sorted((SRC / "pages").glob("*.html"))
    for page in pages:
        (DIST / page.name).write_text(render(page.read_text()))
    print(f"Built {len(pages)} pages into {DIST.relative_to(ROOT)}/")


if __name__ == "__main__":
    build()
    if "--serve" in sys.argv:
        import functools
        import http.server

        handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(DIST))
        print("Serving on http://localhost:8000  (Ctrl+C to stop)")
        http.server.ThreadingHTTPServer(("127.0.0.1", 8000), handler).serve_forever()
