#!/usr/bin/env python3
"""Build handover/v2/template-products-catalog-finland.html from the v3 webshop catalog.
Run: python3 build_catalog.py   (rebuilds from the untouched source every time)"""
import re, os, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fi_static import FI
from fi_parts import T_EXTRA, WH_CSS, WH_HTML
from fi_catalog import FI_CAT, JS_CAT, HTML_CAT, CAT_CSS, CAT_JS_EARLY, CAT_JS
import step_noloyalty

SRC = '/Users/felipe.castro/ufs-design-system/handover/v3/template-products-catalog-webshop.html'
OUT = os.environ.get('FI_OUT', '/Users/felipe.castro/ufs-design-system/handover/v2/template-products-catalog-finland.html')
src = open(SRC, encoding='utf-8').read()
D = dict(FI); D.update(FI_CAT)

def rep(s, old, new, count=1):
    n = s.count(old)
    assert n == count, f'expected {count}x, found {n}: {old[:90]!r}'
    return s.replace(old, new)
def cut(s, start, end, keep_end=True):
    assert s.count(start) == 1, start[:80]
    a = s.index(start); b = s.index(end, a)
    return s[:a] + (s[b:] if keep_end else s[b + len(end):])

# ── 1. Static copy ──
missing = {}
def norm(t): return ' '.join(t.split())
def tx_text(m):
    raw = m.group(1); key = norm(raw)
    if not key or not re.search('[A-Za-z]', key): return m.group(0)
    if key in D:
        lead = raw[:len(raw) - len(raw.lstrip())]; trail = raw[len(raw.rstrip()):]
        return '>' + lead + D[key] + trail + '<'
    missing[key] = missing.get(key, 0) + 1
    return m.group(0)
def tx_attr(m):
    key = '@' + norm(m.group(2))
    return f'{m.group(1)}="{D[key]}"' if key in D else m.group(0)
protected = re.compile(r'(<script\b.*?</script>|<style\b.*?</style>|<!--.*?-->|<svg\b.*?</svg>)', re.S)
def translate_body(b):
    parts = protected.split(b)
    return ''.join(p if i % 2 else re.sub(r'\b(aria-label|placeholder|alt|title)="([^"]+)"', tx_attr, re.sub(r'>([^<>]+)<', tx_text, p)) for i, p in enumerate(parts))
head, body = src.split('<body', 1)
src = head + '<body' + translate_body(body)
src = rep(src, '<html lang="en">', '<html lang="fi">')
src = rep(src, '<title>Add to Cart: Pack Size Exploration', '<title>Template — Products Catalog Finland — UFS Design System')

# ── 2. T_EN → Finnish ──
s0 = src.index('var T_EN = {'); s1 = src.index('\n    };', s0)
untr = []
def tval(m):
    key, val = m.group(1), m.group(3)
    plain = val.replace("\\'", "'")
    if key in T_EXTRA: new = T_EXTRA[key]
    else:
        k = norm(plain.replace('&', '&amp;') if '<' not in plain else plain)
        if k in D: new = html.unescape(D[k]) if '<' not in plain else D[k]
        else: untr.append((key, plain)); return m.group(0)
    return "'%s':'%s'" % (key, new.replace('\\', '\\\\').replace("'", "\\'"))
src = src[:s0] + re.sub(r"'([\w-]+)':(['\"])((?:\\.|(?!\2).)*)\2", tval, src[s0:s1]) + src[s1:]

# ── 3. Script + HTML replacements ──
for old, new, *cnt in JS_CAT + HTML_CAT:
    src = rep(src, old, new, cnt[0] if cnt else 1)

# ── 4. No trade partner selector: markup, connect panel + its script (last), CSS ──
src = cut(src, '    <!-- ================================================================\n         TRADE PARTNER SELECTOR', '    <!-- ================================================================\n         TITLE SECTION')
src = cut(src, '  <!-- ================================================================\n       TRADE PARTNER CONNECT PANEL', '</body>')
src = cut(src, '    /* ================================================================\n       TRADE PARTNER SELECTOR — copied verbatim', '  </style>\n</head>')

# ── 5. No loyalty programme (nav, megamenu, drawer, profile, copy) ──
src = step_noloyalty.chrome(src, rep)

# ── 6. Wholesaler picker + tile CTA ──
src = rep(src, '  </style>\n</head>', CAT_CSS + WH_CSS + '  </style>\n</head>')
src = rep(src, '  <script>\n    /* ───────────────────────── Data ─', CAT_JS_EARLY + '  <script>\n    /* ───────────────────────── Data ─')
src = rep(src, '</body>', WH_HTML + CAT_JS + '\n</body>')

open(OUT, 'w', encoding='utf-8').write(src)
print('wrote', OUT, len(src))
if untr: print('T_EN untranslated:', *untr, sep='\n  ')
if missing:
    print('static text not in FI (%d):' % len(missing))
    for k, v in missing.items(): print('  ', v, k[:110])
