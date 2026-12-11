# Finland has no loyalty programme (Felipe, 2026-12-11): remove points + loyalty UI.
# Applied last, on the translated page.
NAV_ITEM = '''        <div class="ufs-nav__link" role="button" tabindex="0" onclick="closeAllMegamenus()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();closeAllMegamenus();}" data-i18n="nav-loyalty">Kanta-asiakasohjelma</div>\n'''
MM_COL1 = '''          <div class="mm-col">
            <span class="mm-col-label text-overline" data-i18n="mm-promotions-col1">'''
MM_COL2_START = '''          <div class="mm-col" style="border-right:none">
            <span class="mm-col-label text-overline" data-i18n="mm-promotions-col2">'''
DRAWER_EXTRAS = '''        <a class="ufs-drawer-sub-link is-extra" data-i18n="mm-promo-points">Pisteohjelma</a>
        <a class="ufs-drawer-sub-link is-extra" data-i18n="mm-promo-referral">Suositteluetu</a>
        <a class="ufs-drawer-sub-link is-extra" data-i18n="mm-promo-perks">Jäsenedut</a>
        <a class="ufs-drawer-sub-link is-extra" data-i18n="mm-promo-events">Eksklusiiviset tapahtumat</a>
'''
DRAWER_LOYALTY = '''      <button class="ufs-drawer-acc-trigger" style="border-bottom:none" data-i18n="nav-loyalty">Kanta-asiakasohjelma</button>\n'''

def chrome(src, rep):
    """Loyalty bits of the shared page chrome (nav, megamenu, drawer, profile, sign-up copy)."""
    # nav: desktop link + mobile drawer item
    src = rep(src, NAV_ITEM, '')
    src = rep(src, DRAWER_LOYALTY, '')
    # promotions megamenu: drop the "Kanta-asiakkuus ja palkinnot" column; col 1 becomes the last column
    a = src.index(MM_COL2_START); b = src.index('          </div>\n', src.index('            </div>\n', a)) + len('          </div>\n')
    src = src[:a] + src[b:]
    src = rep(src, MM_COL1, MM_COL1.replace('<div class="mm-col">', '<div class="mm-col" style="border-right:none">'))
    # promotions drawer: the 4 loyalty extras + its now-empty "Näytä lisää" button
    i = src.index(DRAWER_EXTRAS)
    j = src.index('</button>\n', i) + len('</button>\n')
    assert 'ufs-drawer-sub-more' in src[i:j]
    src = src[:i] + src[j:]
    # profile panel: loyalty card
    if '      <div class="loyalty-card loyalty-card--compact">' in src:   # not every page has the profile card
        a = src.index('      <div class="loyalty-card loyalty-card--compact">')
        b = src.index('      <div class="pp-menu">', a)
        src = src[:a] + src[b:]
    # registration success copy
    src = src.replace('Viimeistele tilisi, niin saat parhaan inspiraation, kanta-asiakasedut ja ammattikoulutukset.',
                      'Viimeistele tilisi, niin saat parhaan inspiraation ja ammattikoulutukset.')
    return src

def apply(src, rep):
    src = chrome(src, rep)
    # webshop: points pills (hero row, cart rows), hero summary pill, cart total points row
    src = rep(src, """            // points one pack earns (fixed — the summary pill below shows the live total)
            '<span class="x-points">' + WS_COIN + '<span class="x-points-val">' + wsFmt(p.pts * (k === 'multi' ? p.multi : 1)) + '</span><span class="ws-sr-only"> pistettä</span></span></p><p class="ws-pack__meta">'""",
               """            '</p><p class="ws-pack__meta">'""")
    src = rep(src, """(r.label ? '<span>' + r.label + '</span>' : '') +
              '<span class="x-points">' + WS_COIN + '<span class="x-points-val">' + wsFmt(r.p.pts * (r.k === 'multi' ? r.p.multi : 1)) + '</span><span class="ws-sr-only"> pistettä</span></span></span></p>' +""",
               """(r.label ? '<span>' + r.label + '</span>' : '') + '</span></p>' +""")
    src = rep(src, """      m.querySelector('[data-sum-pts]').innerHTML = '<span class="x-points" id="ws-pts-live">' + WS_COIN + '<span class="x-points-val" id="ws-pts-val-live">0</span><span class="ws-sr-only"> pistettä</span></span>';
      document.querySelector('#ws-pts-cart .x-cart-coin').outerHTML = WS_COIN;
""", '')
    src = rep(src, '''      <div class="x-cart-pts">Kanta-asiakaspisteet yhteensä: <span class="x-points" id="ws-pts-cart"><span class="x-cart-coin"></span><span class="x-points-val" id="ws-pts-val-cart">0</span></span></div>\n''', '')
    # wsAnimatePts() already returns early when its pill is missing; drop the now-dead calls too
    src = rep(src, "      wsAnimatePts('live', units * p.pts, animate);\n", '')
    src = rep(src, "      wsAnimatePts('cart', pts, wsCartReady);   // total counts up / down on every change; per-row points stay static\n", '')
    return src
