#!/usr/bin/env python3
"""Generates handover/v2/promotion-tile-spec.html.

Single source of truth for the component CSS is the v2 webshop catalog
template (block between 'PROMOTION TILE — .ufs-promotion-tile' and its
reduced-motion rule). Doc chrome is borrowed from v2/ratings-spec.html.
Run:  python3 explorations/promotion-tile/src/build_spec.py
"""
import html, os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
V2 = os.path.join(ROOT, 'handover', 'v2')
OUT = os.environ.get('SPEC_OUT', V2)
tpl = open(os.path.join(V2, 'template-products-catalog-webshop.html'), encoding='utf-8').read()
chrome = open(os.path.join(V2, 'ratings-spec.html'), encoding='utf-8').read()

# ───────────────────────── component CSS (from the template) ─────────────────────────
cs = tpl.index('    /* ==========================================================================\n       PROMOTION TILE')
rm = tpl.index('    @media (prefers-reduced-motion: reduce) {\n      .ufs-promotion-tile', cs)
ce = tpl.index('\n    }\n', rm) + len('\n    }\n')
COMP_CSS = tpl[cs:ce]
m = re.search(r'\n    \.ufs-tile__badge \{[^\n]*\}\n', tpl)
BADGE_CSS = m.group(0).strip('\n')
COMP_CSS_DEDENT = '\n'.join(l[4:] if l.startswith('    ') else l for l in COMP_CSS.rstrip('\n').split('\n'))

# The ≤768px block restated under .pv-mob so mobile previews render at any doc width
mq = re.search(r'    @media \(max-width: 768px\) \{\n(.*?)\n    \}\n', COMP_CSS, re.S).group(1)
def prefix_rules(block):
    out = []
    for rule in re.finditer(r'([^{}]+)\{([^{}]*)\}', re.sub(r'/\*.*?\*/', '', block, flags=re.S)):
        sels = ', '.join('.pv-mob ' + s.strip() for s in rule.group(1).split(',') if s.strip())
        out.append('    ' + sels + ' {' + ' '.join(rule.group(2).split()) + '}')
    return '\n'.join(out)
PV_MOB_CSS = prefix_rules(mq)

# ───────────────────────── highlighters ─────────────────────────
E = html.escape
def hl_html(src):
    out, i = [], 0
    for m in re.finditer(r'<!--.*?-->|</?[a-zA-Z][^>]*>', src, re.S):
        out.append(E(src[i:m.start()], quote=False)); t = m.group(0); i = m.end()
        if t.startswith('<!--'): out.append('<span class="t-cm">' + E(t, quote=False) + '</span>'); continue
        mm = re.match(r'(</?[a-zA-Z0-9-]+)(.*?)(/?>)$', t, re.S)
        attrs = re.sub(r'([a-zA-Z-:]+)(=)("[^"]*")',
                       lambda a: '<span class="t-at">' + a.group(1) + '</span>=<span class="t-str">' + E(a.group(3), quote=False) + '</span>',
                       E(mm.group(2), quote=False).replace('&quot;', '"'))
        out.append('<span class="t-tag">' + E(mm.group(1), quote=False) + '</span>' + attrs + '<span class="t-tag">' + E(mm.group(3), quote=False) + '</span>')
    out.append(E(src[i:], quote=False)); return ''.join(out)
def hl_css(src):
    out = []
    for line in src.split('\n'):
        l = E(line, quote=False)
        if re.match(r'\s*(/\*|\*|\*/)', line) or line.strip().endswith('*/') and '{' not in line:
            out.append('<span class="t-cm">' + l + '</span>'); continue
        l = re.sub(r'(/\*.*?\*/)', r'<span class="t-cm">\1</span>', l)
        if '{' in l and ':' not in l.split('{')[0].replace('::', '').replace(':hover', '').replace(':focus-visible', '').replace(':not', '') or l.strip().startswith('@'):
            head, sep, rest = l.partition('{')
            kw = '<span class="t-kw">' if head.strip().startswith('@') else '<span class="t-tag">'
            l = kw + head + '</span>' + sep + rest
            body = rest
        else:
            head, sep, body = '', '', l
        body2 = re.sub(r'([a-z-]+)(\s*:\s*)(?!hover|not|focus)', r'<span class="t-pr">\1</span>\2', body)
        body2 = re.sub(r'(var\(--[a-z0-9-]+(?:,[^)]*)?\))', r'<span class="t-va">\1</span>', body2)
        l = l[:len(l) - len(body)] + body2 if body else l
        out.append(l)
    return '\n'.join(out)
def hl_js(src):
    out, i = [], 0
    for m in re.finditer(r'//[^\n]*|/\*.*?\*/|`[^`]*`|\'[^\'\n]*\'|"[^"\n]*"|\b(var|function|return|if|else|for|new|true|false|null)\b', src, re.S):
        out.append(E(src[i:m.start()], quote=False)); t = m.group(0); i = m.end()
        cls = 't-cm' if t.startswith('/') else ('t-kw' if m.group(1) else 't-str')
        out.append('<span class="' + cls + '">' + E(t, quote=False) + '</span>')
    out.append(E(src[i:], quote=False)); return ''.join(out)

_cb = [0]
def code_tabs(tabs):
    _cb[0] += 1; n = _cb[0]
    heads = ''.join('<div class="code-tab%s" onclick="switchTab(this,\'cb%d-%d\')">%s</div>' % (' active' if k == 0 else '', n, k, lang) for k, (lang, _) in enumerate(tabs))
    panels = ''
    for k, (lang, code) in enumerate(tabs):
        body = {'HTML': hl_html, 'CSS': hl_css, 'JS': hl_js}[lang](code)
        panels += ('<div class="code-panel%s" data-tab="cb%d-%d"><div class="code-header"><span class="code-lang">%s</span>'
                   '<button class="copy-btn" onclick="copyCode(this)">Copy</button></div><pre class="code-body" tabindex="0">%s</pre></div>') % (' active' if k == 0 else '', n, k, lang, body)
    return '<div class="code-block-wrap"><div class="code-tabs">' + heads + '</div>' + panels + '</div>'

def table(head, rows, rtl_cols=()):
    th = ''.join('<th>' + h + '</th>' for h in head)
    trs = ''.join('<tr>' + ''.join(('<td dir="rtl" lang="ar">' if j in rtl_cols else '<td>') + c + '</td>' for j, c in enumerate(r)) + '</tr>' for r in rows)
    return '<div class="spec-table-wrap"><table class="spec-table"><thead><tr>' + th + '</tr></thead><tbody>' + trs + '</tbody></table></div>'
def card(title, inner, desc=''):
    return '<div class="ds-card"><div class="card-title">' + title + '</div>' + ('<div class="card-desc">' + desc + '</div>' if desc else '') + inner + '</div>'
def section(sid, crumb, title, desc, inner):
    return ('\n    <!-- ═══════════════════════════════════════ %s ═══════════════════════════════════════ -->\n'
            '    <section class="doc-section" id="%s">\n      <div class="section-breadcrumb">%s</div>\n      <h2 class="section-title">%s</h2>\n'
            '      <p class="section-desc">%s</p>\n      %s\n    </section>\n') % (title.upper(), sid, crumb, title, desc, inner)
def notice(kind, text):
    icon = {'tip': '💡', 'info': 'ℹ️', 'warn': '⚠️'}[kind]
    return '<div class="notice notice--%s"><span class="notice-icon">%s</span><div>%s</div></div>' % (kind, icon, text)

# ───────────────────────── tile builder ─────────────────────────
IMG = '../images/promotion-tile/'
def tile(theme='light', tags=(), title=None, desc=None, shot=None, shot_alt='', cta='View product',
         bg='bg-light-desktop.jpg', bg_m='bg-light-mobile.jpg', variant=None, alt='', style='', live=False, indent=''):
    cls = 'ufs-promotion-tile' + ((' ufs-promotion-tile--' + theme) if theme else '') + ((' ufs-promotion-tile--' + variant) if variant else '')
    L = ['<a class="%s" href="#"%s%s>' % (cls, (' style="%s"' % style) if style else '', ' onclick="return false"' if live else '')]
    L.append('  <picture class="ufs-promotion-tile__bg"%s>' % ('' if variant == 'image-only' else ' aria-hidden="true"'))
    if bg_m: L.append('    <source media="(max-width: 768px)" srcset="%s%s">' % (IMG, bg_m))
    L.append('    <img src="%s%s" alt="%s" loading="lazy">' % (IMG, bg, alt))
    L.append('  </picture>')
    if tags: L.append('  <div class="ufs-promotion-tile__tags">' + ''.join('<span class="ufs-tile__badge">%s</span>' % t for t in tags) + '</div>')
    if title or desc:
        L.append('  <div class="ufs-promotion-tile__content">')
        if title: L.append('    <h3 class="ufs-promotion-tile__title">%s</h3>' % title)
        if desc: L.append('    <div class="ufs-promotion-tile__desc">%s</div>' % desc)
        L.append('  </div>')
    if shot: L.append('  <div class="ufs-promotion-tile__shot"><img src="%s%s" alt="%s" loading="lazy"></div>' % (IMG, shot, shot_alt))
    L.append('  <div class="ufs-promotion-tile__cta"><span class="btn btn-primary">%s</span></div>' % cta)
    L.append('</a>')
    return '\n'.join(indent + l for l in L)

def fig(t, caption, sub=''):
    return '<figure class="pv-fig"><div class="pv-cell">' + t + '</div><figcaption><b>' + caption + '</b>' + ('<br>' + sub if sub else '') + '</figcaption></figure>'
def mob(t, caption, sub='', rtl=False):
    inner = ('<div dir="rtl" lang="ar">' + t + '</div>') if rtl else t
    return '<figure class="pv-fig pv-fig--m"><div class="pv-mob">' + inner + '</div><figcaption><b>' + caption + '</b>' + ('<br>' + sub if sub else '') + '</figcaption></figure>'
def grid(figs, static=True):
    return '<div class="pv-tiles"%s>' % (' aria-hidden="true" inert' if static else '') + ''.join(figs) + '</div>'

# ── example content (EN) ──
HOL = dict(theme='light', tags=['New'], title='Knorr Professional Hollandaise Sauce&nbsp;1&nbsp;L',
           desc='<p>Ideal for:</p><ul><li>eggs Benedict</li><li>fish</li><li>asparagus</li><li>vegetables</li></ul>',
           shot='hollandaise-sauce-1l.png', shot_alt='Knorr Professional Hollandaise Sauce 1 L', cta='View product')
TOM = dict(theme='dark', tags=['Offer', '-20%'], title='Knorr Professional Tomato Pronto&nbsp;2&nbsp;kg',
           desc='<p>Ready-to-use tomato base – 20% off until the end of the month.</p>',
           shot='tomato-pronto-2kg.png', shot_alt='Knorr Professional Tomato Pronto 2 kg', cta='See the offer',
           bg='bg-dark-desktop.jpg', bg_m='bg-dark-mobile.jpg')
HEAD = dict(theme='dark', variant='headline', tags=['3.800 loyalty points free'], title='We reward your first order!',
            cta='See offer details', bg='webshop-promotile.avif', bg_m=None)
IMGONLY = dict(theme=None, variant='image-only', cta='Order now!', bg='webshop-promotile-2.avif', bg_m=None,
               alt='Plant-based alternative to cooking cream – Knorr Professional Creamy Cooking Plant Based 1L')
def v(base, **kw): d = dict(base); d.update(kw); return d

# ── Arabic ──
HOL_AR = v(HOL, tags=['جديد'], title='صلصة هولنديز من كنور بروفيشنال&nbsp;1&nbsp;لتر',
           desc='<p>مثالية لـ:</p><ul><li>بيض بنديكت</li><li>الأسماك</li><li>الهليون</li><li>الخضروات</li></ul>',
           shot_alt='صلصة هولنديز من كنور بروفيشنال 1 لتر', cta='عرض المنتج')
TOM_AR = v(TOM, tags=['عرض خاص', 'خصم 20%'], title='طماطم برونتو من كنور بروفيشنال&nbsp;2&nbsp;كغ',
           desc='<p>قاعدة طماطم جاهزة للاستخدام – خصم 20% حتى نهاية الشهر.</p>', shot_alt='طماطم برونتو من كنور بروفيشنال 2 كغ', cta='اطّلع على العرض')
HEAD_AR = v(HEAD, tags=['3.800 نقطة ولاء مجانًا'], title='نكافئك على طلبك الأول!', cta='تفاصيل العرض')
IMGONLY_AR = v(IMGONLY, cta='اطلب الآن!', alt='بديل نباتي لكريمة الطبخ – كنور بروفيشنال كريمي كوكينغ نباتي 1 لتر')

# ───────────────────────── sections ─────────────────────────
S = []
S.append(section('overview', 'Overview', 'Full Component Preview',
  'A merchandising tile that sits in a product catalog grid, in place of a product tile, to highlight one product or promotion. '
  'A background image covers the whole tile; on top of it sit optional tags, an H3 title and description, an optional packshot, and one primary CTA pinned to the bottom. '
  'The whole tile is one link. It takes exactly one grid cell and matches the height of the product tiles in its row; on mobile it becomes a full-width 328px card.',
  notice('tip', 'Live: hover the tiles (fine pointer). These three are the examples running in the v2 webshop catalog at slots 3, 6 and 10 — the template keeps each market\'s copy (SL / DE / NL); this spec shows them in English.') +
  card('Live — full content · headline · image only',
       '<div class="pv-tiles">' +
       fig(tile(live=True, **HOL), 'Full content', 'Light theme') +
       fig(tile(live=True, **HEAD), 'Partial: tag + title + CTA', 'Dark theme, <code>--headline</code>') +
       fig(tile(live=True, **IMGONLY), 'No content: image + CTA', '<code>--image-only</code>') + '</div>',
       'Shown in 296 × 600 cells: one column of the 4-column catalog grid at 1440px, next to product tiles of that height.')))

parts = [
  ['Tile', '<code>a.ufs-promotion-tile</code>', 'Required', 'The link. Flex column, 16px padding (= product tile inset), --radius-md, hover lift. Modifiers: <code>--light</code> / <code>--dark</code> (text colour), <code>--headline</code>, <code>--image-only</code>.'],
  ['Background', '<code>picture.__bg</code>', 'Required', 'Absolutely positioned, covers the tile (<code>object-fit: cover</code>). <code>&lt;source media="(max-width: 768px)"&gt;</code> only when a mobile image is uploaded; otherwise the one image serves both, centred. Decorative (<code>aria-hidden</code>, empty alt) unless the tile is image-only.'],
  ['Scrim', '<code>--dark::before</code>', 'Dark only', 'Squid Ink gradient: 65% → 15% → 40% top to bottom (desktop); 70% → 20% from the inline-start edge (mobile). Not drawn for <code>--light</code> or <code>--headline</code>.'],
  ['Tags', '<code>.__tags</code> › <code>.ufs-tile__badge</code>', 'Optional, 0–2', 'The product tile badge, in flow (not absolute). 8px gap, wraps. 16px below.'],
  ['Content', '<code>.__content</code>', 'Optional', 'Title + description, 12px gap (8px mobile).'],
  ['Title', '<code>h3.__title</code>', 'Required with content', 'Heading 5: --text-h5-size 20px / --text-h5-lh 1.4 / --text-h5-w 600, no letter-spacing; --text-h5-mob-size 18px on mobile. Kept an <code>&lt;h3&gt;</code> for the outline (same pattern as the product tile title).'],
  ['Description', '<code>.__desc</code>', 'Optional', '--text-body-sm-size 14px / --text-body-sm-lh 1.5, 600. A <code>&lt;p&gt;</code> and/or a <code>&lt;ul&gt;</code> (• bullets, <code>margin-inline-end</code>).'],
  ['Packshot', '<code>.__shot img</code>', 'Optional', 'Transparent cut-out, contained, never cropped, drop-shadow. Desktop: below the text, fills the space left, max 240px tall, min 120px area. Mobile: right column (38%), max 170px.'],
  ['CTA', '<code>.__cta › span.btn.btn-primary</code>', 'Required', 'Full width, pinned to the bottom (<code>margin-top: auto</code>). A <code>&lt;span&gt;</code> styled as the DS primary button — not a nested button or link.'],
]
anat_html = tile(**HOL)
img_html = tile(**IMGONLY)
place_js = open(os.path.join(os.path.dirname(__file__), 'placement.js'), encoding='utf-8').read()
S.append(section('anatomy', 'Structure', 'Anatomy',
  'One link with up to five layers. Only the background, the CTA and the link are always present; every other part is optional, and the tile reflows around what is there.',
  card('Parts', table(['Part', 'Element', 'Required', 'Spec'], parts)) +
  card('Code', code_tabs([('HTML', '<!-- Full content. Drop any optional part (tags, __content children, __shot) and the layout closes the gap. -->\n' + anat_html +
                            '\n\n<!-- No content: image-only. The artwork carries the message, so the picture keeps real alt text. -->\n' + img_html),
                           ('CSS', '/* Plus the DS .btn / .btn-primary and the product tile badge: */\n' + BADGE_CSS.strip() + '\n\n' + COMP_CSS_DEDENT),
                           ('JS', place_js)]))))

content_rules = [
  ['Background image (desktop)', 'Yes', '–', 'See Images. Text sits straight on it, so keep the top area calm.'],
  ['Background image (mobile)', 'No', '–', 'Its own upload field. If only one image is uploaded, that image is shown on desktop and mobile; on mobile it is cropped to the 328px box, always centred.'],
  ['Theme', 'Yes', 'light / dark', '<code>--light</code> for bright images (Squid Ink text), <code>--dark</code> for dark images (Salt text + scrim). Not used with <code>--image-only</code>.'],
  ['Tags', 'No', '0–2, ≤ 24 characters each', 'Same wording rules as product tile badges ("New", "Offer", "-20%").'],
  ['Title', 'Yes, unless image-only', '≤ 50 characters (2–3 lines)', 'Keep the pack size with a no-break space: "Hollandaise&amp;nbsp;1&amp;nbsp;L".'],
  ['Description', 'No', '≤ 90 characters, or a lead-in + up to 4 bullets', 'Mobile is a fixed 328px: longer copy fades out above the CTA instead of pushing it.'],
  ['Packshot', 'No', '1 image', 'Alt = product name. Not used with <code>--headline</code> or <code>--image-only</code>.'],
  ['CTA label', 'Yes', '≤ 24 characters', 'An action: "View product", "See the offer", "Order now!".'],
  ['Link', 'Yes', 'URL', 'The whole tile goes there (PDP, promotion page, campaign landing).'],
  ['Alt text', 'Image-only: yes', '–', 'The artwork\'s own headline and product, so screen readers get the message.'],
]
S.append(section('content', 'Structure', 'Content Variations',
  'The same component with full, partial and no content. Every optional part can be left out; what remains keeps its order (tags → text → packshot → CTA) and the CTA always stays at the bottom. '
  'Pick the variant from what the artwork already says: if the image carries the copy, use headline or image-only so text never doubles up.',
  card('Full content', grid([
      fig(tile(**HOL), 'Full — light', 'Tag · title · lead-in + bullets · packshot · CTA'),
      fig(tile(**TOM), 'Full — dark', 'Two tags · title · paragraph · packshot · CTA')])) +
  card('Partial content', grid([
      fig(tile(**v(HOL, desc=None)), 'No description', 'Tag · title · packshot · CTA'),
      fig(tile(**v(TOM, shot=None)), 'No packshot', 'Tags · title · description · CTA'),
      fig(tile(**v(HOL, tags=(), desc=None)), 'Title + packshot', 'No tags, no description'),
      fig(tile(**HEAD), 'Headline', 'Tag · title · CTA, <code>--headline</code>'),
      fig(tile(**v(HEAD, tags=())), 'Title + CTA', '<code>--headline</code>, no tag')]),
      'Without a packshot the space between text and CTA stays empty, showing the background.') +
  card('No content', grid([fig(tile(**IMGONLY), 'Image only', 'Background + CTA, <code>--image-only</code>')]),
       'The artwork carries all the copy. Its <code>&lt;img&gt;</code> keeps descriptive alt text and the picture is not hidden from assistive tech.') +
  card('Content rules (CMS fields)', table(['Field', 'Required', 'Limit', 'Notes'], content_rules))))

S.append(section('themes', 'Structure', 'Light &amp; Dark',
  'The theme only sets the text colour and whether a scrim is drawn; layout and CTA are identical. Choose it from the background, not from the brand: text must reach 4.5:1 against the image area it sits on.',
  card('Same content, both themes', grid([
      fig(tile(**v(HOL, desc='<p>Ready-made, stable and bain-marie safe.</p>')), '<code>--light</code>', 'Squid Ink text, no scrim'),
      fig(tile(**v(HOL, theme='dark', bg='bg-dark-desktop.jpg', bg_m='bg-dark-mobile.jpg', desc='<p>Ready-made, stable and bain-marie safe.</p>')), '<code>--dark</code>', 'Salt text + Squid Ink scrim'),
      fig(tile(**HEAD), '<code>--dark --headline</code>', 'Salt text, no scrim: the artwork has a plain area for the copy')])) +
  card('Rules', table(['Theme', 'Text', 'Scrim', 'Use when'], [
      ['<code>--light</code>', '--color-brand-dark', 'None', 'The image is light where the text sits (silver, white, pastel).'],
      ['<code>--dark</code>', '--color-salt', 'Squid Ink gradient (::before, z-index −1)', 'The image is dark or busy; the scrim guarantees contrast for any image.'],
      ['<code>--dark --headline</code> / <code>--light --headline</code>', 'per theme', 'None', 'The artwork is designed with a plain copy area. Check contrast on the real image.'],
      ['<code>--image-only</code>', '–', 'None', 'All copy is in the artwork.']])) +
  notice('warn', 'The CTA stays <code>.btn-primary</code> on every background, including orange artwork (the headline example). Review contrast on the final image before publishing.')))

S.append(section('images', 'Structure', 'Images',
  'Editors upload a desktop background (required) and can upload a specific mobile background (optional). With both, <code>&lt;picture&gt;</code> art direction serves each one at its breakpoint and the browser downloads only the one it needs. With only one image, the same image is used on desktop and mobile. Crops are always centred, so key content belongs in the middle.',
  card('Image specs', table(['Image', 'Box it fills', 'Export', 'Notes'], [
      ['Background — desktop', '≈ 296 × 600 (4 cols, 1440px) to ≈ 600 × 620 (2 cols, 1279px)', '1280 × 2240 (4:7), JPG / WebP / AVIF, ≤ 300 KB', 'Cropped to the cell with <code>cover</code>, centred. Keep focal content in the middle 60% of the width.'],
      ['Background — mobile', '≈ 358 × 328 (390px) to 736 × 328 (768px)', '1536 × 656 (≈ 2.3:1), ≤ 200 KB', 'Optional upload. If it\'s missing, the desktop image is shown on mobile too, cropped to the box and always centred.'],
      ['Packshot', 'Desktop ≤ 240px tall; mobile ≤ 170px tall, 38% wide', 'Transparent PNG / WebP, trimmed to the product, ≥ 480px on the long side', 'Contained, never cropped. The drop-shadow is added in CSS — don\'t bake one in.']])) +
  card('One image vs. two', table(['Uploaded', 'Desktop shows', 'Mobile shows', 'Markup'], [
      ['Desktop + mobile', 'Desktop image', 'Mobile image', '<code>&lt;source media="(max-width: 768px)" srcset="…mobile…"&gt;</code> + <code>&lt;img src="…desktop…"&gt;</code>'],
      ['Desktop only', 'Desktop image', 'The same desktop image, centred crop', 'No <code>&lt;source&gt;</code>, just the <code>&lt;img&gt;</code>']])) +
  card('Mobile: own image vs. desktop image', '<div class="pv-tiles" aria-hidden="true" inert>' +
       mob(tile(**HOL), 'Mobile image uploaded', 'Landscape 1536 × 656 art') +
       mob(tile(**v(HOL, bg_m=None)), 'Desktop image only', 'Portrait image, centred crop') +
       mob(tile(**IMGONLY), 'Desktop image only (artwork)', 'Copy at the top and bottom is cropped — upload a mobile version') + '</div>',
       'The mobile crop is always centred, so with a single image keep everything important in its vertical middle.')))

S.append(section('behavior', 'Behavior', 'Placement &amp; Interaction',
  'The tile is content in the product grid, not a product: it isn\'t counted in "16 products", has no favourite, rating or price, and never reflows into the mobile list row.',
  card('Rules', table(['Topic', 'Behaviour'], [
      ['Grid slot', 'Takes one cell at a fixed 1-based slot set by the CMS (catalog example: 3, 6, 10). Inserted after products render, so it survives re-renders, sorting and the tile-concept switch. A slot beyond the list appends at the end.'],
      ['Height', 'Never sets the row height: the packshot area has no intrinsic height (<code>flex: 1 1 0</code> + absolutely positioned image), so the tile stretches to the product tiles beside it and the packshot scales down, proportions kept. With very long copy the tile grows like any other cell.'],
      ['Mobile', 'Not a list row: a full-width card, 16px inset, fixed 328px, in the zero-gap list.'],
      ['Click', 'The whole tile is one <code>&lt;a&gt;</code>. The CTA is a <code>&lt;span class="btn btn-primary"&gt;</code>, so there is one tab stop and one click target.'],
      ['Focus', '2px --color-brand-primary outline, 3px offset, on <code>:focus-visible</code>.'],
      ['Accessible name', 'The link text: tags, title, description, packshot alt and CTA in DOM order. Image-only: background alt + CTA. Keep copy short so the name stays readable.'],
      ['Heading', '<code>&lt;h3&gt;</code>, the same level as product tile titles.']])) +
  card('Placement (JS)', code_tabs([('JS', place_js)]))))

S.append(section('animation', 'Behavior', 'Animation',
  'Hover effects run only on a fine pointer (<code>@media (hover: hover) and (pointer: fine)</code>) so touch taps don\'t trigger them mid-swipe. With <code>prefers-reduced-motion: reduce</code>, all transitions are off and nothing moves on hover.',
  card('Motion', table(['Element', 'Trigger', 'Animation', 'Duration', 'Easing'], [
      ['Tile', 'Hover', 'translateY(0 → −2px) + --shadow-md', '200ms', 'ease'],
      ['Background image', 'Hover', 'scale(1 → 1.06), clipped by the __bg frame', '350ms', 'ease'],
      ['Packshot', 'Hover', 'translateY(0 → −4px)', '350ms', 'ease'],
      ['CTA', 'Tile hover', 'background → --color-orange-900', '150ms', 'ease (DS .btn)'],
      ['All', 'Reduced motion', 'No transition, no transform', '–', '–']]))))

S.append(section('mobile', 'Responsive', 'Mobile Examples',
  'At ≤768px the tile is a full-width card, 328px tall, inset 16px in the zero-gap list. Text sits on the left and the packshot on the right (38%, top-aligned); the CTA spans the full width at the bottom. '
  'Without a packshot the text takes the full width. The title steps down to --text-h5-mob-size (18px).',
  card('390px', '<div class="pv-tiles" aria-hidden="true" inert>' +
       mob(tile(**HOL), 'Full — light', 'Bullets past the box fade out above the CTA') +
       mob(tile(**TOM), 'Full — dark', 'Scrim runs from the text side') +
       mob(tile(**v(TOM, shot=None)), 'No packshot', 'Text takes the full width') +
       mob(tile(**HEAD), 'Headline', 'Desktop image only, centred crop') +
       mob(tile(**IMGONLY), 'Image only', 'Portrait artwork, centred crop') + '</div>') +
  notice('info', 'Tablet (769–1279px) uses the desktop layout in a 2-column grid: the same tile, just wider.')))

strings = [
  ['Tag', 'New', 'جديد'], ['Tag', 'Offer', 'عرض خاص'], ['Tag', '-20%', 'خصم 20%'], ['Tag', '3.800 loyalty points free', '3.800 نقطة ولاء مجانًا'],
  ['Title', 'Knorr Professional Hollandaise Sauce 1 L', 'صلصة هولنديز من كنور بروفيشنال 1 لتر'],
  ['Title', 'Knorr Professional Tomato Pronto 2 kg', 'طماطم برونتو من كنور بروفيشنال 2 كغ'],
  ['Title', 'We reward your first order!', 'نكافئك على طلبك الأول!'],
  ['Description', 'Ideal for: eggs Benedict · fish · asparagus · vegetables', 'مثالية لـ: بيض بنديكت · الأسماك · الهليون · الخضروات'],
  ['Description', 'Ready-to-use tomato base – 20% off until the end of the month.', 'قاعدة طماطم جاهزة للاستخدام – خصم 20% حتى نهاية الشهر.'],
  ['CTA', 'View product', 'عرض المنتج'], ['CTA', 'See the offer', 'اطّلع على العرض'], ['CTA', 'See offer details', 'تفاصيل العرض'], ['CTA', 'Order now!', 'اطلب الآن!'],
  ['Alt (image-only)', 'Plant-based alternative to cooking cream – Knorr Professional Creamy Cooking Plant Based 1L', 'بديل نباتي لكريمة الطبخ – كنور بروفيشنال كريمي كوكينغ نباتي 1 لتر'],
]
rtl_rules = [
  ['Text, tags, bullets', 'Follow <code>dir</code>: start-aligned on the right. Bullet spacing uses <code>margin-inline-end</code>.'],
  ['Font', '<code>font-family: var(--font-family)</code> on the tile re-reads the token, which tokens.css switches to IBM Plex Arabic under <code>[dir="rtl"]</code>.'],
  ['Mobile columns', 'The grid follows the writing direction: text on the right, packshot on the left. No extra CSS.'],
  ['Dark scrim (mobile)', 'Flipped to run from the right: <code>[dir="rtl"] .ufs-promotion-tile--dark::before</code> uses <code>to left</code>.'],
  ['Background & packshot', 'Not mirrored. Artwork with baked-in copy (headline, image-only) must be supplied per market — the examples below reuse the Dutch and product artwork for layout only.'],
  ['Numbers', 'Western digits as in the market copy ("3.800", "20%").'],
]
S.append(section('rtl', 'Internationalisation', 'i18n &amp; RTL',
  'All tile copy is CMS content, so there are no UI strings to translate; the table gives the Arabic for the examples. Set <code>dir="rtl" lang="ar"</code> on the page (or a wrapper) and the tile mirrors on its own.',
  card('Example copy', table(['Part', 'English', 'Arabic'], strings, rtl_cols=(2,))) +
  card('RTL — desktop', '<div dir="rtl" lang="ar">' + grid([
      fig(tile(**HOL_AR), 'كامل — فاتح', 'Full — light'),
      fig(tile(**TOM_AR), 'كامل — داكن', 'Full — dark'),
      fig(tile(**v(TOM_AR, shot=None)), 'بدون صورة منتج', 'Partial — no packshot'),
      fig(tile(**HEAD_AR), 'عنوان رئيسي', 'Partial — headline'),
      fig(tile(**IMGONLY_AR), 'صورة فقط', 'No content — image only')]) + '</div>') +
  card('RTL — mobile', '<div class="pv-tiles" aria-hidden="true" inert>' +
       mob(tile(**HOL_AR), 'Full — light', 'Packshot on the left', rtl=True) +
       mob(tile(**TOM_AR), 'Full — dark', 'Scrim from the right', rtl=True) +
       mob(tile(**HEAD_AR), 'Headline', '', rtl=True) +
       mob(tile(**IMGONLY_AR), 'Image only', '', rtl=True) + '</div>') +
  card('RTL rules', table(['Part', 'Rule'], rtl_rules))))

# ───────────────────────── page assembly ─────────────────────────
head_end = chrome.index('    /* Doc-only stand-in for the header cart icon')
mob_chrome = chrome.index('    /* ═══════════════════════════════════════\n       DOC CHROME ≤768px')
style_end = chrome.index('  </style>')
HEAD_CSS = chrome[:head_end].replace('<title>Ratings — UFS Spec v2.0</title>', '<title>Promotion Tile — UFS Spec v2.0</title>')
PV_CSS = '''
    /* ═══════════════════════════════════════
       DS PRIMITIVES used by the previews — mirrored from the v2 webshop catalog
    ═══════════════════════════════════════ */
    ''' + BADGE_CSS.strip() + '''

    /* ═══════════════════════════════════════
       PROMOTION TILE — mirrored 1:1 from v2/template-products-catalog-webshop.html
    ═══════════════════════════════════════ */
''' + COMP_CSS + '''
    /* ═══════════════════════════════════════
       PREVIEWS (spec-doc only — not production classes)
       .pv-cell = one desktop grid cell (296 × 600); .pv-mob = a 390px list
       with the ≤768px rules restated so mobile renders at any doc width.
    ═══════════════════════════════════════ */
    .ds-card .card-desc { font-size: 13px; color: var(--color-mushroom-900); margin: -4px 0 14px; max-width: 860px; }
    .pv-tiles { display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start; background: var(--color-mushroom-100); border-radius: var(--radius-md); padding: 24px; }
    .pv-fig { display: flex; flex-direction: column; gap: 10px; width: 296px; margin: 0; }
    .pv-fig figcaption { font-size: 12px; line-height: 1.45; color: var(--color-mushroom-900); }
    .pv-fig figcaption b { color: var(--color-brand-dark); font-weight: 700; }
    .pv-cell { display: flex; height: 600px; }
    .pv-fig--m { width: 390px; }
    .pv-mob { width: 390px; background: var(--color-salt); border: 1px solid var(--color-mushroom-300); border-radius: var(--radius-md); overflow: hidden; }
''' + PV_MOB_CSS + '''
    @media (max-width: 768px) {
      .pv-tiles { padding: 16px; }
      .pv-fig--m, .pv-mob { width: 100%; }
    }

'''
BODY_TOP = chrome[style_end:chrome.index('  <main class="content" id="main">')]
# sidebar / topbar / header
BODY_TOP = re.sub(r'<div class="sidebar-group-label">Overview</div>.*?</nav>', '''<div class="sidebar-group-label">Overview</div>
      <a href="#overview" class="sidebar-link" onclick="closeSidebar()"><span class="nav-dot"></span> Full Component Preview</a>
      <div class="sidebar-group-label" style="margin-top:8px">Structure</div>
      <a href="#anatomy" class="sidebar-link" onclick="closeSidebar()"><span class="nav-dot"></span> Anatomy</a>
      <a href="#content" class="sidebar-link" onclick="closeSidebar()"><span class="nav-dot"></span> Content Variations</a>
      <a href="#themes" class="sidebar-link" onclick="closeSidebar()"><span class="nav-dot"></span> Light &amp; Dark</a>
      <a href="#images" class="sidebar-link" onclick="closeSidebar()"><span class="nav-dot"></span> Images</a>
      <div class="sidebar-group-label" style="margin-top:8px">Behavior</div>
      <a href="#behavior" class="sidebar-link" onclick="closeSidebar()"><span class="nav-dot"></span> Placement &amp; Interaction</a>
      <a href="#animation" class="sidebar-link" onclick="closeSidebar()"><span class="nav-dot"></span> Animation</a>
      <div class="sidebar-group-label" style="margin-top:8px">Responsive</div>
      <a href="#mobile" class="sidebar-link" onclick="closeSidebar()"><span class="nav-dot"></span> Mobile Examples</a>
      <div class="sidebar-group-label" style="margin-top:8px">Internationalisation</div>
      <a href="#rtl" class="sidebar-link" onclick="closeSidebar()"><span class="nav-dot"></span> i18n &amp; RTL</a>
    </nav>''', BODY_TOP, flags=re.S)
BODY_TOP = re.sub(r'<div class="sidebar-footer-text">.*?</div>', '<div class="sidebar-footer-text">New in v2.0.<br/>Related: <a href="../tiles-spec.html" style="text-decoration:underline">Tiles</a> (product tile).</div>', BODY_TOP, flags=re.S)
BODY_TOP = BODY_TOP.replace('<span class="doc-topbar-current">Ratings</span>', '<span class="doc-topbar-current">Promotion Tile</span>')
BODY_TOP = BODY_TOP.replace('<h1 class="doc-header-title"><span>Ratings</span></h1>', '<h1 class="doc-header-title"><span>Promotion Tile</span></h1>')
BODY_TOP = re.sub(r'<p class="doc-header-desc">.*?</p>', '<p class="doc-header-desc">A merchandising tile for product catalog grids: full-bleed background (desktop + mobile), optional tags, title, description and packshot, and one CTA. The whole tile is a link.</p>', BODY_TOP, flags=re.S)
BODY_TOP = BODY_TOP.replace('<a href="template-recipe-detail.html">handover/v2/<br/>template-recipe-detail.html</a>', '<a href="template-products-catalog-webshop.html">handover/v2/<br/>template-products-catalog-webshop.html</a>')
for must in ['Promotion Tile</span>', 'template-products-catalog-webshop.html</a>', '#content']:
    assert must in BODY_TOP, must

js_start = chrome.index('  <script>\n    function openSidebar()')
js_cut = chrome.index('/* ── Ratings ──')
DOC_JS = chrome[js_start:js_cut] + '\n  </script>\n  <script src="../ds-version.js"></script>\n</body>\n</html>\n'

page = HEAD_CSS + PV_CSS + chrome[mob_chrome:style_end] + BODY_TOP + '  <main class="content" id="main">\n' + ''.join(S) + '\n  </main>\n\n' + DOC_JS
os.makedirs(OUT, exist_ok=True)
open(os.path.join(OUT, 'promotion-tile-spec.html'), 'w', encoding='utf-8').write(page)
print('wrote', os.path.join(OUT, 'promotion-tile-spec.html'), len(page))
