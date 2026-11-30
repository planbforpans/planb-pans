#!/usr/bin/env python3
"""Put every Field Guide article (public/*.html listed in app/learn/guide.ts) on the
one chapter template: the site fonts, /field-guide/skin.css, /learn/guide-data and
/field-guide/skin.js. Safe to run again; a page already on the template is skipped.

    python3 scripts/field-guide-skin.py            # every listed page
    python3 scripts/field-guide-skin.py new-page   # one page (public/new-page.html)
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
MARK = '<!-- field-guide-skin -->'
FONTS = ('<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700'
         '&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">')
TAGS = (MARK + '\n' + FONTS + '\n<link rel="stylesheet" href="/field-guide/skin.css">\n'
        '<script src="/learn/guide-data" defer></script>\n<script src="/field-guide/skin.js" defer></script>\n')
OLD_FONTS = re.compile(r'<link[^>]+fonts\.googleapis\.com/css2\?family=(?:Cormorant|Inter)[^>]*>\s*', re.I)


def listed():
    guide = (ROOT / 'app/learn/guide.ts').read_text()
    return sorted(set(re.findall(r"'/([a-z0-9-]+)\.html'", guide)))


def skin(slug):
    f = PUBLIC / f'{slug}.html'
    if not f.exists():
        print('missing', f.name)
        return False
    s = f.read_text()
    if MARK in s:
        return False
    s = OLD_FONTS.sub('', s)
    s = re.sub(r'<html(?![^>]*class=)([^>]*)>', r'<html class="fgx"\1>', s, count=1)
    s = s.replace('</head>', TAGS + '</head>', 1)
    f.write_text(s)
    return True


if __name__ == '__main__':
    slugs = sys.argv[1:] or listed()
    done = [s for s in slugs if skin(s)]
    print(f'{len(done)} page(s) put on the Field Guide template')
