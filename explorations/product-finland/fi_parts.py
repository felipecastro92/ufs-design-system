# Finland-specific pieces for build.py
import json

# ── Wholesalers: PLACEHOLDER list until the real list from
#    unileverfoodsolutions.fi/.../mista-tilata.html is available (site 403s bots).
#    Swap names/urls/logos here; the panel + TPS are rendered from this.
WHOLESALERS = [
  {"name": "Kespro",       "mono": "KE", "url": "#"},
  {"name": "Meira Nova",   "mono": "MN", "url": "#"},
  {"name": "Heinon Tukku", "mono": "HT", "url": "#"},
  {"name": "Metro-tukku",  "mono": "ME", "url": "#"},
]

# T_EN keys whose English value is not a static-page string (or needs other wording)
T_EXTRA = {
  'contact': 'Yhteystiedot', 'where-to-buy': 'Mistä tilata',
  'country-locale': 'Suomi · FI',
  'lang-country': 'Olet <span class="ufs-lang-drop__website-country">Suomen</span> sivustolla',
  'nav-sign-in': 'Kirjaudu sisään', 'nav-create': 'Tili', 'landing-cta': 'Aloita',
  'search-trending-auth': 'Viimeksi haettu', 'msearch-trending-auth': 'Viimeksi haettu',
  'msearch-chip2': 'Knorr', 'msearch-chip3': 'Jälkiruoat', 'msearch-chip4': 'Kasvipohjainen',
  'search-see-all-btn': 'Näytä kaikki',
  'search-cat-products': 'Tuotteet', 'search-cat-inspiration': 'Inspiraatio', 'search-cat-training': 'Koulutus',
  'fbe-title': 'Kysy tekoälyltä', 'fbe-badge': 'Beta',
  'fbe-ai-reply': 'Hyvä valinta! Suosittelen <strong>Knorr Classic Demi-Glacea</strong> – se tuo syvyyttä peittämättä muita makuja. Haluatko, että etsin sillä tehtyjä reseptejä?',
  'fbe-input-ph': 'Kysy jatkokysymys…',
  'fbe-prompt1': 'Miten tavoitan paremmin Z-sukupolven asiakkaat?', 'fbe-prompt2': 'Näytä nopeita arkireseptejä', 'fbe-prompt3': 'Miten säilytän avatut kastikepohjat?',
  'si-email-tab': 'Sähköposti', 'si-phone-tab': 'Matkapuhelinnumero', 'si-contact-label': 'Syötä sähköpostiosoitteesi tai matkapuhelinnumerosi',
  'si-usp4-title': 'UFS Academy',
  'state-cart': 'Ostoskori', 'state-no-cart': 'Ei ostoskoria', 'state-logged-in': 'Kirjautunut', 'state-signin': 'Kirjaudu sisään',
  'footer-tagline': 'Tuotteita ja palveluita <span class="text-ch-h5" style="display:block">kokeilta kokeille</span>',
  'prod-eyebrow': 'Valikoimamme', 'prod-title': 'Esittelyssä olevat tuotteet',
  'prod-sub': 'Klassisista liemipohjista innovatiivisiin kastikkeisiin – kaikki, mitä ammattikeittiössä tarvitaan.',
  'card1-title': 'Knorr Classic Demi-Glace', 'card1-desc': 'Tiivistetty vasikkapohjainen kastike – täyteläinen ja kiiltävä hetkessä.', 'card1-tag': 'Kastikepohja',
  'card2-title': "Hellmann's Real Mayonnaise", 'card2-desc': 'Klassinen kermainen majoneesi vastuullisesti tuotetuista munista.', 'card2-tag': 'Maustekastike',
  'card3-title': 'Knorr Chicken Bouillon', 'card3-desc': 'Tuo syvyyttä ja lämpöä keittoihin, haudukkeisiin ja risottoihin.', 'card3-tag': 'Liemipohja',
  'card4-title': 'Maizena Corn Starch', 'card4-desc': 'Tasainen, paakuton suurustus kastikkeisiin, keittoihin ja jälkiruokiin.', 'card4-tag': 'Suurusteaine',
  'inspo-eyebrow': 'Kokin valinnat', 'inspo-title': 'Reseptit ja inspiraatio',
  'inspo-sub': 'UFS:n ruoka-asiantuntijoiden ja kumppanikokkien valitsemia tekniikoita ja reseptejä.',
  'inspo-feat-tag': 'Viikon resepti', 'inspo-feat-title': 'Paistettua lohta ja klassista demi-glacea',
  'inspo-feat-meta': 'Kokki Marco Valli  ·  25 min  ·  Keskitaso',
  'inspo-small1-tag': 'Tekniikka', 'inspo-small1-title': 'Täydellinen pannukastike viidessä vaiheessa',
  'inspo-small2-tag': 'Koulutus', 'inspo-small2-title': 'UFS Academy: kastikemestarikurssi – nyt maksutta',
  'carousel-title': 'Karusellin otsikko', 'carousel-desc': 'Karusellin kuvaus voi olla valinnainen, jos tarvitaan lisäkontekstia', 'carousel-cta': 'Tutustu muihin tuotteisiin',
  'ann-title': 'Ravintolan tulevaisuus alkaa nyt. ', 'ann-text': 'Tutustu uusimpiin ruokatrendeihin. ', 'ann-link': 'Tilaa uutiskirje, niin kuulet ensimmäisenä', 'ann-close': 'Sulje ilmoitus',
  'ann-days': 'Päivää', 'ann-hours': 'Tuntia', 'ann-minutes': 'Minuuttia', 'ann-seconds': 'Sekuntia',
  'fwb-aria-label': 'Esittelyssä olevat kampanjat', 'fwb-prev': 'Edellinen dia', 'fwb-next': 'Seuraava dia',
  'fwb-badge-0': 'Uutuus', 'fwb-badge-1': 'Kampanja', 'fwb-badge-2': 'Maksuton koulutus',
  'fwb-title-1': 'Valmistettu 99-prosenttisesti perunasta', 'fwb-title-2': 'Opi umami – meidän piikkiin',
  'fwb-desc-2': 'Maksuton verkkomoduuli työssä käyville kokeille – käytännön tekniikoita, joita voit käyttää jo tämän illan vuorossa.',
}

# Exact-substring JS (and a few HTML) replacements: (old, new[, count])
_C = "{ name: '%s'%s }"
def _tps_city(partners): return '[\n        ' + ',\n        '.join(partners) + '\n      ]'
TPS_NEW = """var TPS_PARTNERS = {
      'Helsinki': %s,
      'Espoo': %s,
      'Tampere': %s,
      'Turku': %s,
      'Oulu': %s,
      'Jyväskylä': %s,
      'Kuopio': %s,
      'Rovaniemi': %s
    };""" % (
  _tps_city([_C % ('Kespro', ", platform: 'Kespro Verkkokauppa'"), _C % ('Meira Nova', ", platform: 'Meira Nova Verkkokauppa'"), _C % ('Heinon Tukku', ", platform: 'Heinon Verkkokauppa'"), _C % ('Metro-tukku', '')]),
  _tps_city([_C % ('Kespro', ''), _C % ('Metro-tukku', '')]),
  _tps_city([_C % ('Kespro', ''), _C % ('Meira Nova', ''), _C % ('Heinon Tukku', '')]),
  _tps_city([_C % ('Kespro', ''), _C % ('Meira Nova', '')]),
  _tps_city([_C % ('Kespro', ''), _C % ('Heinon Tukku', '')]),
  _tps_city([_C % ('Meira Nova', ''), _C % ('Metro-tukku', '')]),
  _tps_city([_C % ('Kespro', '')]),
  _tps_city([_C % ('Kespro', ''), _C % ('Meira Nova', '')]),
)

JS_REPL = [
  # ── product + pack: one pack type only ──
  ("granules: { name: 'Knorr Chicken Stock Granules Box 1 Kg', unit: '1 kg', img: 'hero/packshot.jpg', price: 18.90, multi: 6, pts: 350 },",
   "granules: { name: 'Knorr Chicken Stock Granules Box 1 Kg', unit: 'kpl', pack: 'Laatikko 1 kg', img: 'hero/packshot.jpg', price: 18.90, multi: null, pts: 350 },   // Finland: one pack type only"),
  ("    var WS_PACKS = ['single', 'multi'];",
   "    var WS_PACKS = ['single', 'multi'];       // cart panel: other products can still have a multipack\n"
   "    var WS_HERO_PACKS = ['single'];           // Finland: this product is sold in one pack type only\n"
   "    // A cart shared with the other webshop pages may hold a multipack of this product — drop it\n"
   "    if (wsCart[WS_ID]) { wsCart[WS_ID].multi = 0; if (!wsCart[WS_ID].single) delete wsCart[WS_ID]; webshopStore(WEBSHOP_CART_KEY, wsCart); }"),
  ("      return WS_PACKS.map(function (k) {", "      return WS_HERO_PACKS.map(function (k) {"),
  ("      WS_PACKS.forEach(function (k) { m.querySelector('[data-ctl=\"' + k + '\"]').innerHTML = wsControl(k); });",
   "      WS_HERO_PACKS.forEach(function (k) { m.querySelector('[data-ctl=\"' + k + '\"]').innerHTML = wsControl(k); });"),
  ("          ? '<b>' + wsMoney(wsPrice(p, k)) + '</b> · ' + p.unit\n          : '<b>' + wsMoney(wsPrice(p, k)) + '</b> · ' + p.multi + ' × ' + p.unit + ' (' + wsMoney(p.price) + ' each)';",
   "          ? '<b>' + wsMoney(wsPrice(p, k)) + '</b> / ' + p.unit\n          : '<b>' + wsMoney(wsPrice(p, k)) + '</b> · ' + p.multi + ' × ' + p.unit + ' (' + wsMoney(p.price) + ' / kpl)';"),
  ("    function wsMoney(n) { return '€' + n.toFixed(2); }",
   "    function wsMoney(n) { return n.toFixed(2).replace('.', ',') + '\\u00a0€'; }   // fi-FI: 18,90 €"),
  ("    function wsLabel(p, k) { return k === 'single' ? 'Single item' : 'Pack of ' + p.multi; }",
   "    function wsLabel(p, k) { return k === 'single' ? (p.pack || 'Yksittäinen tuote') : p.multi + ' kpl:n pakkaus'; }"),
  ("      if (l.single) parts.push(l.single + ' × single');\n      if (l.multi) parts.push(l.multi + ' × pack of ' + p.multi);",
   "      if (l.single) parts.push(l.single + ' kpl');\n      if (l.multi) parts.push(l.multi + ' × ' + p.multi + ' kpl:n pakkaus');"),
  # stepper / add button
  ("(del ? 'Remove ' : 'Decrease ') + wsLabel(p, k)", "(del ? 'Poista ' : 'Vähennä ') + wsLabel(p, k)"),
  ("aria-label=\"' + wsLabel(p, k) + ' quantity\"", "aria-label=\"' + wsLabel(p, k) + ', määrä\""),
  ("aria-label=\"Increase ' + wsLabel(p, k) + '\"", "aria-label=\"Lisää ' + wsLabel(p, k) + '\""),
  ("aria-label=\"Add ' + wsLabel(p, k) + ' to cart\"><img src=\"../icons/cart.svg\" alt=\"\"/>Add to cart</button>",
   "aria-label=\"Lisää ' + wsLabel(p, k) + ' ostoskoriin\"><img src=\"../icons/cart.svg\" alt=\"\"/>Lisää ostoskoriin</button>"),
  ("<span class=\"ws-sr-only\"> points</span>", "<span class=\"ws-sr-only\"> pistettä</span>", 3),
  # toasts
  ("'<button type=\"button\" onclick=\"openCartPanel()\">View cart</button>'", "'<button type=\"button\" onclick=\"openCartPanel()\">Näytä ostoskori</button>'"),
  ("wsToast(!q ? 'Removed: ' + what : !before ? 'Added: ' + what + (q > 1 ? ' × ' + q : '') : 'Updated: ' + what + ' × ' + q);",
   "wsToast(!q ? 'Poistettu: ' + what : !before ? 'Lisätty: ' + what + (q > 1 ? ' × ' + q : '') : 'Päivitetty: ' + what + ' × ' + q);"),
  ("' has been removed from your cart.', true, {\n        label: 'Add again',",
   "' on poistettu ostoskorista.', true, {\n        label: 'Lisää uudelleen',"),
  # badge + hero summary
  ("btn.setAttribute('aria-label', 'Cart, ' + count + ' item' + (count === 1 ? '' : 's'));",
   "btn.setAttribute('aria-label', 'Ostoskori, ' + count + (count === 1 ? ' tuote' : ' tuotetta'));"),
  ("units + ' item' + (units === 1 ? '' : 's') + ' in cart' + (l.multi ? ' (' + wsParts(p, l) + ')' : '');",
   "units + (units === 1 ? ' tuote' : ' tuotetta') + ' ostoskorissa' + (l.multi ? ' (' + wsParts(p, l) + ')' : '');"),
  # cart panel
  ("'My shopping cart (' + count + ')'", "'Ostoskorini (' + count + ')'"),
  ("'Total ' + count + (count === 1 ? ' item' : ' items')", "'Yhteensä ' + count + (count === 1 ? ' tuote' : ' tuotetta')"),
  ("aria-label=\"Decrease ' + name + '\"", "aria-label=\"Vähennä ' + name + '\""),
  ("aria-label=\"' + name + ' quantity\"", "aria-label=\"' + name + ', määrä\""),
  ("aria-label=\"Increase ' + name + '\"", "aria-label=\"Lisää ' + name + '\""),
  ("<span class=\"x-fine\">Price indication (excl. VAT)</span>", "<span class=\"x-fine\">Hinta-arvio (alv 0 %)</span>"),
  ("aria-label=\"Remove ' + name + ' from cart\"", "aria-label=\"Poista ' + name + ' ostoskorista\""),
  ("'<div class=\"x-cart-empty\"><p>Your cart is empty.</p><button type=\"button\" class=\"btn btn-secondary\" onclick=\"closeCartPanel()\">Continue shopping</button></div>'",
   "'<div class=\"x-cart-empty\"><p>Ostoskorisi on tyhjä.</p><button type=\"button\" class=\"btn btn-secondary\" onclick=\"closeCartPanel()\">Jatka ostoksia</button></div>'"),
  # sticky bar
  ("      sub.textContent = units\n"
   "        ? 'In cart: ' + wsParts(p, l) + ' · ' + wsMoney(wsTotal(p, l))\n"
   "        : 'Single item ' + wsMoney(wsPrice(p, 'single')) + ' · Pack of ' + p.multi + ' ' + wsMoney(wsPrice(p, 'multi'));\n"
   "      btn.textContent = units ? 'View cart' : 'Add to cart';",
   "      sub.textContent = !S.webshop ? 'Vegaaninen · Gluteeniton · Ei lisättyä glutamaattia'   // no prices without the webshop\n"
   "        : units\n"
   "        ? 'Ostoskorissa: ' + wsParts(p, l) + ' · ' + wsMoney(wsTotal(p, l))\n"
   "        : wsLabel(p, 'single') + ' · ' + wsMoney(wsPrice(p, 'single')) + ' (alv 0 %)';\n"
   "      // Webshop OFF: the wholesaler route is the only way to buy\n"
   "      btn.textContent = !S.webshop ? 'Osta tukkukaupasta' : units ? 'Näytä ostoskori' : 'Lisää ostoskoriin';"),
  ("    function wsStickyPrimary() {\n",
   "    function wsStickyPrimary() {\n      if (!S.webshop) { openWholesalerPanel(); return; }\n"),
  # trade partner selector
  ("    var TPS_PARTNERS = {\n      'Bloemfontein'", None),   # placeholder, handled below
  ("      city: { name: 'City', placeholder: 'Please select city' },\n      partner: { name: 'Trade partner', placeholder: 'Please select trade partner' }",
   "      city: { name: 'Kaupunki', placeholder: 'Valitse kaupunki' },\n      partner: { name: 'Tukkukauppa', placeholder: 'Valitse tukkukauppa' }"),
  ("'Loading trade partner…'", "'Ladataan tukkukauppaa…'"),
  ("'Selected trade partner: ' + partner.name + ' - ' + city", "'Valittu tukkukauppa: ' + partner.name + ' – ' + city"),
  # sign-in context copy
  ("sample:    { title: 'Sign in or Create an account to Request Sample' },", "sample:    { title: 'Kirjaudu sisään tai luo tili pyytääksesi näytteen' },"),
  ("order:     { title: 'Order Product',", "order:     { title: 'Tilaa tuote',"),
  ("unlock:    { title: 'Sign up or Log in to access this training',\n                   success: 'Now you can access +500 training videos for free' },",
   "unlock:    { title: 'Rekisteröidy tai kirjaudu sisään avataksesi koulutuksen',\n                   success: 'Nyt pääset katsomaan yli 500 koulutusvideota maksutta' },"),
  ("favourite: { title: 'Sign up or Log in to create your own personal recipe book.',\n                   desc: 'Join over 1 million chefs already getting inspired.',\n                   success: 'Tap the heart to save favourites — they\\'ll be waiting in your profile.' }",
   "favourite: { title: 'Rekisteröidy tai kirjaudu sisään luodaksesi oman reseptikirjasi.',\n                   desc: 'Liity yli miljoonan kokin joukkoon, jotka jo inspiroituvat.',\n                   success: 'Tallenna suosikit sydämestä – ne odottavat sinua profiilissasi.' }"),
  # phone: Finland first + default +358
  ("      { iso: 'US', name: 'United States', dial: '+1',  nsnLen: [10],     trunkZero: false },",
   "      { iso: 'FI', name: 'Suomi',          dial: '+358', nsnLen: [9, 10], trunkZero: true  },\n      { iso: 'US', name: 'United States', dial: '+1',  nsnLen: [10],     trunkZero: false },"),
  ("regPhoneCodeSetValue('reg-contact-phone-code', '+1');", "regPhoneCodeSetValue('reg-contact-phone-code', '+358');"),
  ("regPhoneCodeSetValue('reg-account-mobile-code', '+1');", "regPhoneCodeSetValue('reg-account-mobile-code', '+358');"),
  ("'Enter a valid email address.'", "'Syötä kelvollinen sähköpostiosoite.'", 2),
  ("'Read less'", "'Näytä vähemmän'"), ("'Read more'", "'Lue lisää'"),
  ("'Remove from favourites'", "'Poista suosikeista'"), ("'Add to favourites'", "'Lisää suosikkeihin'"),
  ("'Hide order summary'", "'Piilota tilauksen yhteenveto'"), ("'Show order summary'", "'Näytä tilauksen yhteenveto'"),
]
# TPS data: replace the whole South African object
JS_REPL = [r for r in JS_REPL if r[1] is not None]

def _tps_patch(src):
    s = src.index('    var TPS_PARTNERS = {'); e = src.index('    };', s) + len('    };')
    return src[:s] + '    ' + TPS_NEW + src[e:]

# Product-tips strip (hero "Why chefs choose it") data
JS_REPL += [
  ("'No added MSG'", "'Ei lisättyä glutamaattia'"),
  ("'Full-bodied chicken flavour built from real ingredients, not flavour enhancers.'", "'Täyteläinen kanan maku aidoista raaka-aineista, ei arominvahventeista.'"),
  ("'Consistent every batch'", "'Tasalaatuinen joka erä'"),
  ("'Standardised seasoning means the same result whether it’s a quiet Tuesday or full service.'", "'Vakioitu maustaminen antaa saman tuloksen niin hiljaisena tiistaina kuin täydessä palvelussa.'"),
  ("'Versatile base'", "'Monipuolinen pohja'"),
  ("'Works across soups, sauces, braises and risottos without reformulating your recipe.'", "'Sopii keittoihin, kastikkeisiin, haudukkeisiin ja risottoihin ilman reseptin muuttamista.'"),
  ("'Fast to prep'", "'Nopea valmistaa'"),
  ("'Dissolves quickly in hot water — no simmering stock from scratch during service.'", "'Liukenee nopeasti kuumaan veteen – ei liemen keittämistä alusta palvelun aikana.'"),
  ("'Long shelf life'", "'Pitkä säilyvyys'"),
  ("'Resealable 1 Kg tub stays fresh in dry storage, reducing waste versus fresh stock.'", "'Uudelleensuljettava 1 kg:n rasia säilyy kuivavarastossa ja vähentää hävikkiä tuoreeseen liemeen verrattuna.'"),
  ("'*Based on internal shelf-life testing of resealable 1 Kg tubs stored per pack instructions.'", "'*Perustuu uudelleensuljettavien 1 kg:n rasioiden sisäiseen säilyvyystestaukseen pakkausohjeiden mukaisesti säilytettyinä.'"),
]

HTML_REPL = [
  # TPS connect panel: Finnish word order around the platform name
  ("<span data-tps-platform></span> -tunnuksia.", "<span data-tps-platform></span>-tunnuksia."),
  # sample/order form distributors → Finnish wholesalers (placeholder set)
  ("<option>Carpat Food Distribution</option>", "<option>Kespro</option>", 2),
  ("<option>Dunărea HoReCa Supply</option>", "<option>Meira Nova</option>", 2),
  ("<option>Transilvania Gastro Partner</option>", "<option>Heinon Tukku</option>", 2),
  ("<option>Bucovina Fresh Logistics</option>", "<option>Metro-tukku</option>", 2),
] + [("\n              <option>%s</option>" % n, "", 2) for n in
     ["Delta Trade Foodservice", "Moldova Chef Distribution", "Banat Gourmet Supply", "Muntenia Horeca Partners", "Oltenia Food Solutions", "Crișana Catering Supply"]]

# ── Hybrid buy module ──
MODULE_HTML = """
          <!-- FINLAND — hybrid buy module: two ways to buy.
               1) UFS webshop: one pack type only (single row → Add to cart → stepper)
               2) Wholesaler: opens the wholesaler picker side panel (#wholesaler-panel)
               Webshop OFF hides route 1 and promotes the wholesaler button to primary. -->
          <div class="ws-buy ws-buy--live fi-buy" id="ws-live">
            <div class="fi-route fi-route--cart">
              <div class="ws-buy__hd">
                <p class="ws-buy__label">Tilaa UFS-verkkokaupasta</p>
                <p class="ws-buy__note">Hinta-arvio (alv 0 %)</p>
              </div>
              <div class="ws-packs" data-packs></div>
              <div class="ws-sum" data-sum hidden>
                <div class="ws-sum__row"><span data-sum-count>0 tuotetta ostoskorissa</span><b data-sum-total>0,00&nbsp;€</b></div>
              </div>
            </div>
            <div class="fi-or" aria-hidden="true"><span>tai</span></div>
            <div class="fi-route fi-route--wh">
              <div class="fi-wh-txt">
                <p class="ws-buy__label fi-wh-label">Osta tukkukaupasta</p>
                <p class="fi-wh-note" id="fi-wh-count">4 vaihtoehtoa saatavilla</p>
              </div>
              <button type="button" class="btn btn-secondary fi-wh-btn" id="fi-wh-btn" onclick="openWholesalerPanel(this)" aria-haspopup="dialog" aria-controls="wholesaler-panel">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M5 13v7h14v-7"/><path d="M10 20v-4h4v4"/></svg>
                Osta tukusta
              </button>
            </div>
          </div>
"""

MODULE_CSS = """
    /* ═══════════════════════════════════════
       FINLAND — hybrid buy module. Two routes in one card stack:
       webshop (single pack row) / "tai" divider / wholesaler row.
       Webshop OFF (body.fi-ws-off): route 1 + divider hidden, the
       wholesaler button becomes btn-primary (see FINLAND JS).
    ═══════════════════════════════════════ */
    .fi-route { display: flex; flex-direction: column; gap: var(--space-3); }
    .fi-route--cart { gap: var(--space-4); }
    .fi-or { display: flex; align-items: center; gap: var(--space-3); font-size: var(--text-body-sm-size); line-height: var(--text-body-sm-lh); color: var(--color-mushroom-900); }
    .fi-or::before, .fi-or::after { content: ''; flex: 1; height: 1px; background: var(--color-mushroom-300); }
    .fi-buy .ws-pack { grid-template-columns: 1fr auto; border-bottom: none; padding-bottom: 0; }   /* no thumbnail, no divider */
    .fi-buy .ws-pack__ctl { width: auto; }          /* Add to cart keeps its natural width */
    .fi-buy .ws-pack__add { width: auto; }
    .fi-buy .ws-pack .fi-qty { width: auto; }
    /* Wholesaler row mirrors the pack row: text left, button right */
    .fi-route--wh { flex-direction: row; align-items: center; justify-content: space-between; gap: var(--space-4); }
    .fi-wh-txt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: var(--space-1); }
    .fi-wh-btn { flex-shrink: 0; min-width: 160px; gap: var(--space-2); padding: 0 var(--space-4); white-space: nowrap; }
    .fi-wh-btn svg { width: 20px; height: 20px; flex-shrink: 0; }
    .fi-wh-note { margin: 0; font-size: var(--text-body-sm-size); line-height: var(--text-body-sm-lh); color: var(--color-mushroom-900); }
    /* Mobile: wholesaler row shows the button only */
    @media (max-width: 768px) {
      .fi-wh-txt { display: none; }
      .fi-wh-btn { margin-inline-start: auto; }   /* stays right-aligned when it's the only child */
    }
    /* Small phones: button full width */
    @media (max-width: 480px) {
      .fi-route--wh { flex-direction: column; align-items: stretch; gap: var(--space-3); }
      .fi-wh-btn { width: 100%; }
    }
    body.fi-ws-off .fi-route--cart, body.fi-ws-off .fi-or { display: none; }
    /* Hero description paragraph (replaces the "How this will help you?" USP list) */
    .ufs-product-hero__desc { margin: 0; font-size: var(--text-body-sm-size); line-height: var(--text-body-sm-lh); color: var(--color-brand-dark); }
"""

WH_CSS = """
    /* ═══════════════════════════════════════
       WHOLESALER PICKER — simplified variant (v2/wholesaler-picker-spec.html
       #anatomy-simplified), CSS ported from template-product-slovenia.html.
       No search / accordion / price / stock: logo + name + go icon.
       Logos are monogram placeholders until real assets exist.
    ═══════════════════════════════════════ */
    #wholesaler-panel .signin-panel-desc { font-size: var(--text-body-sm-size); line-height: var(--text-body-sm-lh); color: var(--color-mushroom-900); margin: 0 0 var(--space-3); }
    .ufs-wholesaler-list { display: flex; flex-direction: column; gap: var(--space-4); margin-top: var(--space-6); }
    .ufs-wholesaler-item {
      border: 1px solid var(--color-mushroom-300); border-radius: var(--radius-md);
      overflow: hidden; background: var(--color-salt); transition: background 0.15s;
    }
    .ufs-wholesaler-row {
      display: flex; align-items: center; gap: var(--space-4);
      padding: var(--space-2); cursor: pointer; text-decoration: none;
      -webkit-tap-highlight-color: transparent;
    }
    a.ufs-wholesaler-row:hover { background: var(--color-mushroom-100); }
    a.ufs-wholesaler-row:focus-visible { outline: 2px solid var(--color-brand-dark); outline-offset: 2px; }
    .ufs-wholesaler-logo {
      flex-shrink: 0; width: 64px; height: 64px; border-radius: var(--radius-sm);
      border: 1px solid var(--color-mushroom-300); background: var(--color-salt);
      display: flex; align-items: center; justify-content: center; overflow: hidden;
      padding: var(--space-2); box-sizing: border-box;
    }
    .ufs-wholesaler-logo img { width: 100%; height: 100%; object-fit: contain; display: block; }
    /* Placeholder monogram (no logo asset yet) */
    .ufs-wholesaler-logo--mono { background: var(--color-mushroom-100); font-size: var(--text-body-size); font-weight: 700; letter-spacing: 0.02em; color: var(--color-brand-dark); }
    .ufs-wholesaler-body { flex: 1; min-width: 0; }
    .ufs-wholesaler-name { font-size: var(--text-body-size); font-weight: 600; color: var(--color-brand-dark); line-height: 1.4; }
    .ufs-wholesaler-go {
      flex-shrink: 0; width: 24px; height: 24px; margin-right: var(--space-2); display: flex; align-items: center; justify-content: center;
      color: var(--color-brand-dark); opacity: 0; transition: opacity 0.15s;
    }
    a.ufs-wholesaler-row:hover .ufs-wholesaler-go, a.ufs-wholesaler-row:focus-visible .ufs-wholesaler-go { opacity: 1; }
    @media (hover: none) { .ufs-wholesaler-go { opacity: 1; } }
    .ufs-wholesaler-go svg { width: 16px; height: 16px; }
"""

WH_HTML = """  <!-- ================================================================
       WHOLESALER PICKER (Finland) — opened by "Valitse tukkukauppa" in the
       hero, the sticky bar when Webshop is OFF, and every "Osta nyt" tile
       button. Rows are rendered from FI_WHOLESALERS (FINLAND JS) —
       PLACEHOLDER list until the real Finnish where-to-buy list is supplied.
  ================================================================ -->
  <div class="signin-backdrop" id="wholesaler-backdrop" onclick="closeWholesalerPanel()"></div>
  <div class="signin-panel" id="wholesaler-panel" role="dialog" aria-modal="true" aria-labelledby="wh-title" aria-hidden="true" inert>
    <div class="signin-panel-hd">
      <img src="../images/ufs-logo.png" alt="UFS" class="signin-panel-logo"/>
      <button class="signin-close" onclick="closeWholesalerPanel()" aria-label="Sulje">
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="2" y1="2" x2="10" y2="10"/><line x1="10" y1="2" x2="2" y2="10"/></svg>
      </button>
    </div>
    <div class="signin-panel-body" id="wholesaler-panel-body">
      <h2 class="signin-panel-title" id="wh-title">Valitse tukkukauppa</h2>
      <p class="signin-panel-desc">Sinut ohjataan tukkukaupan verkkosivustolle</p>
      <div class="ufs-wholesaler-list" id="wholesaler-list"></div>
    </div>
  </div>
"""

FI_JS = """  <script>
    /* ================================================================
       FINLAND — wholesaler picker + webshop on/off for the hybrid module.
       FI_WHOLESALERS is PLACEHOLDER data (names/urls/logos): swap it for
       the real list from unileverfoodsolutions.fi (Mistä tilata).
       A row with logo: 'path' shows the image; without, a monogram.
    ================================================================ */
    var FI_WHOLESALERS = %s;
    var WH_GO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
    (function renderWholesalers() {
      document.getElementById('wholesaler-list').innerHTML = FI_WHOLESALERS.map(function (w) {
        var real = w.url && w.url !== '#';
        return '<a class="ufs-wholesaler-item ufs-wholesaler-row" href="' + wsEsc(w.url || '#') + '"' +
          (real ? ' target="_blank" rel="noopener"' : ' onclick="return false;"') + '>' +
          (w.logo ? '<div class="ufs-wholesaler-logo"><img src="' + wsEsc(w.logo) + '" alt=""/></div>'
                  : '<div class="ufs-wholesaler-logo ufs-wholesaler-logo--mono" aria-hidden="true">' + wsEsc(w.mono) + '</div>') +
          '<div class="ufs-wholesaler-body"><div class="ufs-wholesaler-name">' + wsEsc(w.name) + '</div></div>' +
          '<span class="ufs-wholesaler-go" aria-hidden="true">' + WH_GO + '</span>' +
          (real ? '<span class="ws-sr-only"> (avautuu uuteen ikkunaan)</span>' : '') + '</a>';
      }).join('');
      // "N vaihtoehtoa saatavilla" under the hero's "Osta tukkukaupasta" follows the list length
      var n = FI_WHOLESALERS.length;
      document.getElementById('fi-wh-count').textContent = n + (n === 1 ? ' vaihtoehto saatavilla' : ' vaihtoehtoa saatavilla');
    })();

    var whReturnFocus = null;
    function whOpen() { return document.getElementById('wholesaler-panel').classList.contains('is-open'); }
    function openWholesalerPanel(from) {
      var panel = document.getElementById('wholesaler-panel');
      whReturnFocus = from && from.nodeType === 1 ? from : document.activeElement;
      panel.inert = false; panel.removeAttribute('aria-hidden');
      document.getElementById('wholesaler-backdrop').classList.add('is-open');
      panel.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      document.getElementById('wholesaler-panel-body').scrollTop = 0;
      setTimeout(function () { panel.querySelector('.signin-close').focus(); }, 50);
    }
    function closeWholesalerPanel() {
      var panel = document.getElementById('wholesaler-panel');
      if (!whOpen()) return;
      document.getElementById('wholesaler-backdrop').classList.remove('is-open');
      panel.classList.remove('is-open');
      panel.inert = true; panel.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (whReturnFocus && document.contains(whReturnFocus)) whReturnFocus.focus({ preventScroll: true });
    }
    document.addEventListener('keydown', function (e) {
      if (!whOpen()) return;
      if (e.key === 'Escape') { closeWholesalerPanel(); return; }
      if (e.key === 'Tab') {   // keep Tab inside the open panel
        var c = [].slice.call(document.querySelectorAll('#wholesaler-panel button, #wholesaler-panel a')).filter(function (el) { return el.offsetParent; });
        if (!c.length) return;
        if (e.shiftKey && document.activeElement === c[0]) { e.preventDefault(); c[c.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === c[c.length - 1]) { e.preventDefault(); c[0].focus(); }
      }
    });

    /* Similar-products tiles: "Osta nyt" → wholesaler picker */
    [].forEach.call(document.querySelectorAll('.ufs-tile__cta .btn'), function (b) {
      b.setAttribute('aria-haspopup', 'dialog');
      b.addEventListener('click', function () { openWholesalerPanel(b); });
    });

    /* Webshop ON/OFF (prototype control bar): OFF = wholesaler route only */
    function fiSyncWebshop() {
      var off = !S.webshop, btn = document.getElementById('fi-wh-btn');
      document.body.classList.toggle('fi-ws-off', off);
      btn.classList.toggle('btn-primary', off); btn.classList.toggle('btn-secondary', !off);
      wsRenderSticky();
    }
    var _fiApplyState = applyState;
    applyState = function () { _fiApplyState.apply(this, arguments); fiSyncWebshop(); };
    fiSyncWebshop();
  </script>""" % json.dumps(WHOLESALERS, ensure_ascii=False)

T_EXTRA.update({
  'mm-academy': 'UFS Academy', 'search-ph': 'Mitä etsit?', 'msearch-ph': 'Hae…', 'footer-input-ph': 'Syötä sähköpostiosoitteesi',
  'fwb-title-0': 'Tutustu Future Menus Vol. 4 -digikokemukseen.',
  'fwb-desc-0': 'Saat maksutta räätälöityjä vinkkejä ja näkemyksiä liiketoimintasi haasteisiin – ruokalistan optimoinnista kustannusten hallintaan – vuoden 2026 ruokatrenditutkimuksemme pohjalta.',
  'fwb-cta-0': 'Tutustu nyt',
  'fwb-desc-1': 'UFS keskustelee vuosittain satojen kokkien kanssa – näkemyksiä siitä, miten asiakkaiden mieltymykset muuttuvat.',
  'fwb-cta-1': 'Tutustu tuotteisiin', 'fwb-cta-2': 'Aloita oppiminen',
})

JS_REPL.append((": ['Johannesburg', 'Makro']; })());", ": ['Helsinki', 'Kespro']; })());   // Finland default (placeholder)"))

# No pack thumbnail in the hero row (Felipe, 2026-12-11): row = text | control,
# and the fly-to-cart photo now starts from the Add to cart control (56px, centred on it).
JS_REPL += [
  ("          '<div class=\"ws-pack__img\" style=\"background-image:url(\\'' + WS_IMG + p.img + '\\')\">' + (k === 'multi' ? '<span class=\"x-pack-n\">×' + p.multi + '</span>' : '') + '</div>' +\n", ""),
  ("      if (q > before) wsFly(row.querySelector('.ws-pack__img')); else wsBump();",
   "      if (q > before) wsFly(row.querySelector('.ws-pack__ctl')); else wsBump();"),
  ("      var size = Math.max(a.width, 56);", "      var size = 56;"),
]




