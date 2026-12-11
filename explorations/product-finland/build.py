#!/usr/bin/env python3
"""Build handover/v2/template-product-finland.html from the v2 webshop product page.
Run: python3 build.py   (rebuilds from the untouched source every time)"""
import re, os, sys, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fi_static import FI
from fi_parts import _tps_patch, T_EXTRA, JS_REPL, MODULE_HTML, MODULE_CSS, WH_HTML, WH_CSS, FI_JS, HTML_REPL

ROOT = '/Users/felipe.castro/ufs-design-system/handover/v2/'
SRC = ROOT + 'template-product-webshop.html'
OUT = os.environ.get('FI_OUT', ROOT + 'template-product-finland.html')
src = open(SRC, encoding='utf-8').read()

def rep(s, old, new, count=1):
    n = s.count(old)
    assert n == count, f'expected {count}x, found {n}: {old[:90]!r}'
    return s.replace(old, new)

# ── 1. Static copy: text nodes + attributes, outside script/style/comments/svg/ctrl-bar ──
missing = {}
def norm(t): return ' '.join(t.split())
def tx_text(m):
    raw = m.group(1); key = norm(raw)
    if not key or not re.search('[A-Za-z]', key): return m.group(0)
    if key in FI:
        lead = raw[:len(raw) - len(raw.lstrip())]; trail = raw[len(raw.rstrip()):]
        return '>' + lead + FI[key] + trail + '<'
    missing[key] = missing.get(key, 0) + 1
    return m.group(0)
def tx_attr(m):
    key = '@' + norm(m.group(2))
    if key in FI: return f'{m.group(1)}="{FI[key]}"'
    return m.group(0)
def translate_chunk(c):
    c = re.sub(r'>([^<>]+)<', tx_text, c)
    c = re.sub(r'\b(aria-label|placeholder|alt|title)="([^"]+)"', tx_attr, c)
    return c

head, body = src.split('<body', 1)
ctrl_s = body.index('<div class="ctrl-bar" id="ctrl-bar">')
ctrl_e = body.index('<iframe id="mobile-preview-frame"')
protected = re.compile(r'(<script\b.*?</script>|<style\b.*?</style>|<!--.*?-->|<svg\b.*?</svg>)', re.S)
def translate_body(b):
    parts = protected.split(b)
    return ''.join(p if i % 2 else translate_chunk(p) for i, p in enumerate(parts))
body = translate_body(body[:ctrl_s]) + body[ctrl_s:ctrl_e].replace('>EN</button>', '>FI</button>') + translate_body(body[ctrl_e:])
src = head + '<body' + body
src = rep(src, '<html lang="en">', '<html lang="fi">')
src = rep(src, '<title>Template — Product Webshop — UFS Design System', '<title>Template — Product Finland — UFS Design System')

# ── 2. T_EN dictionary → Finnish (the "en" slot holds Finnish, as on the Slovenia pages) ──
s0 = src.index('var T_EN = {'); s1 = src.index('\n    };', s0)
block = src[s0:s1]
untr = []
def tval(m):
    key, q, val = m.group(1), m.group(2), m.group(3)
    plain = val.replace("\\'", "'")
    if key in T_EXTRA: new = T_EXTRA[key]
    else:
        h = plain.replace('&', '&amp;') if '<' not in plain else plain
        k = norm(h)
        if k in FI: new = html.unescape(FI[k]) if '<' not in plain else FI[k]
        else: untr.append((key, plain)); return m.group(0)
    new = new.replace('\\', '\\\\').replace("'", "\\'")
    return f"'{key}':'{new}'"
block = re.sub(r"'([\w-]+)':(['\"])((?:\\.|(?!\2).)*)\2", tval, block)
src = src[:s0] + block + src[s1:]

# ── 3. JS strings + other targeted HTML replacements ──
for old, new, *cnt in JS_REPL + HTML_REPL:
    src = rep(src, old, new, cnt[0] if cnt else 1)

src = _tps_patch(src)

# ── 4. Hybrid buy module, wholesaler panel, CSS, JS ──
s_mod = src.index('<div class="ws-buy ws-buy--live" id="ws-live">')
e_mod = src.index('<p class="ufs-product-hero__sku">', s_mod)
src = src[:s_mod] + MODULE_HTML.strip() + '\n          ' + src[e_mod:]
src = rep(src, '    /* Points pill (DS Reward-tile .ufs-tile__points look) */', MODULE_CSS + WH_CSS + '\n    /* Points pill (DS Reward-tile .ufs-tile__points look) */')
anchor = '  <!-- ================================================================\n       TRADE PARTNER CONNECT PANEL'
src = rep(src, anchor, WH_HTML + '\n' + anchor)
src = rep(src, '</body>', FI_JS + '\n</body>')

# ── 5. Finland: no trade partner selector (Felipe, 2026-12-11) — buying is
#       webshop cart OR wholesaler panel. Remove TPS markup, connect panel,
#       its script and its CSS (done last so the earlier replacements still match).
def cut(s, start, end, keep_end=True):
    a = s.index(start); b = s.index(end, a)
    assert s.count(start) == 1, start
    return s[:a] + (s[b:] if keep_end else s[b + len(end):])
src = cut(src, '    <!-- ================================================================\n         TRADE PARTNER SELECTOR', '    <!-- ================================================================\n         PRODUCT HERO')
src = cut(src, '  <!-- ================================================================\n       TRADE PARTNER CONNECT PANEL', '  <script>\n    /* ================================================================\n       TRADE PARTNER SELECTOR')
src = cut(src, '  <script>\n    /* ================================================================\n       TRADE PARTNER SELECTOR', '  </script>\n', keep_end=False)
src = cut(src, '    /* ================================================================\n       TRADE PARTNER SELECTOR — copied verbatim', '  </style>\n</head>')
src = rep(src, '    @media (min-width: 769px) { .ufs-tps + .pg-product-hero-section { padding-top: var(--space-8); } }\n', '')

# ── 6. Hero: the USP block under the tags becomes a description paragraph (Felipe, 2026-12-11)
_u0 = src.index('            <div class="ufs-product-hero__usps">')
_u1 = src.index('            </div>\n', _u0) + len('            </div>\n')
assert 'ufs-product-hero__usps-list' in src[_u0:_u1]
src = src[:_u0] + ('            <div class="ufs-product-hero__usps">\n'
  '              <p class="ufs-product-hero__desc">Knorr Ruskea peruskastike varmistaa tummien kastikkeidesi laadun. '
  'Siinä on mieto perusmaku sekä täydellinen kastikemainen koostumus, jota voit kehittää eteenpäin.</p>\n'
  '            </div>\n') + src[_u1:]

# ── 7. No loyalty programme in Finland
import step_noloyalty
src = step_noloyalty.apply(src, rep)

open(OUT, 'w', encoding='utf-8').write(src)
print('wrote', OUT, len(src))
if untr: print('T_EN untranslated:', *untr, sep='\n  ')
if missing:
    print('static text not in FI (%d):' % len(missing))
    for k, v in missing.items(): print('  ', v, k[:110])
