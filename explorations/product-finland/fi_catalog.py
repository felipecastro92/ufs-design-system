# Finland catalog (handover/v2/template-products-catalog-finland.html) — pieces for build_catalog.py
from fi_parts import WHOLESALERS, WH_CSS, WH_HTML
import json

# Static copy only found on the catalog page (merged over fi_static.FI)
FI_CAT = {
 "Our Range": "Valikoimamme",
 "Professional-grade ingredients and bases from Knorr, Hellmann's and Carte d'Or — built to help your kitchen deliver consistent quality at scale.":
   "Ammattitason raaka-aineita ja pohjia Knorrilta, Hellmann'silta ja Carte d'Orilta – tasaista laatua suurissakin määrissä.",
 "Brand": "Brändi", "Category": "Kategoria", "Dietetics": "Ruokavaliot", "All filters": "Kaikki suodattimet",
 "Filter by brand:": "Suodata brändin mukaan:", "Popular filters:": "Suositut suodattimet:",
 "Sauces &amp; Stocks": "Kastikkeet ja liemet", "Gluten-Free": "Gluteeniton",
 "Active filters:": "Aktiiviset suodattimet:", "Clear all": "Tyhjennä kaikki",
 "16 products": "16 tuotetta", "Sort by: A–Z": "Järjestä: A–Ö", "A–Z": "A–Ö",
 "Latest Added": "Viimeksi lisätyt", "Most Popular": "Suosituimmat",
 "Load More Products": "Lataa lisää tuotteita",
 "Discover our full range of professional-grade products, built for foodservice kitchens. Our Knorr, Hellmann's and Carte d'Or ranges help you deliver consistent quality, cut prep time, and control costs across every dish on your menu.":
   "Tutustu koko ammattilaisvalikoimaamme, joka on suunniteltu ammattikeittiöille. Knorr-, Hellmann's- ja Carte d'Or -tuotteet auttavat sinua takaamaan tasaisen laadun, lyhentämään valmisteluaikaa ja hallitsemaan kustannuksia ruokalistan jokaisessa annoksessa.",
 "If you would like nutrition information for any of our products, please contact us.": "Jos haluat tuotteidemme ravintosisältötietoja, ota meihin yhteyttä.",
 "Plant-based Products –": "Kasvipohjaiset tuotteet –",
 "We support the plant-forward movement to include more plant-based foods and less animal products in the diet. Our guiding principle is that our plant-based products contain at least 80% plant-derived ingredients and up to 20% animal-derived ingredients.":
   "Tuemme liikettä, joka lisää kasvipohjaisia ruokia ja vähentää eläinperäisiä tuotteita ruokavaliossa. Periaatteemme on, että kasvipohjaiset tuotteemme sisältävät vähintään 80 % kasviperäisiä ja enintään 20 % eläinperäisiä ainesosia.",
 "Vegetarian Products –": "Kasvistuotteet –",
 "Our (ovo-lacto) vegetarian products may contain dairy products and eggs, but no other animal products.": "(Lakto-ovo)kasvistuotteemme voivat sisältää maitotuotteita ja kananmunaa, mutta ei muita eläinperäisiä tuotteita.",
 "Always check the label of all additional ingredients you use alongside these products to ensure they are free of all animal products.": "Tarkista aina kaikkien näiden tuotteiden kanssa käyttämiesi ainesosien pakkausmerkinnät varmistaaksesi, ettei niissä ole eläinperäisiä tuotteita.",
 "Vegan Products –": "Vegaaniset tuotteet –",
 "Our vegan products do not contain any animal products or animal by-products.": "Vegaaniset tuotteemme eivät sisällä eläinperäisiä tuotteita tai sivutuotteita.",
 "Always check the label of all additional ingredients you use alongside these products to ensure they are vegan.": "Tarkista aina kaikkien näiden tuotteiden kanssa käyttämiesi ainesosien pakkausmerkinnät varmistaaksesi, että ne ovat vegaanisia.",
 "Gluten-free Products –": "Gluteenittomat tuotteet –",
 "Our gluten-free products do not contain gluten, a protein found in many foods including wheat, rye, barley, etc.": "Gluteenittomat tuotteemme eivät sisällä gluteenia, jota on monissa elintarvikkeissa, kuten vehnässä, rukiissa ja ohrassa.",
 "Always check the label of all other ingredients you use alongside these products to ensure they are gluten-free.": "Tarkista aina kaikkien näiden tuotteiden kanssa käyttämiesi ainesosien pakkausmerkinnät varmistaaksesi, että ne ovat gluteenittomia.",
 "Choose pack size and quantity": "Valitse pakkauskoko ja määrä",
 "0 items": "0 tuotetta",
 "Product added to list!": "Tuote lisätty listaan!",
 "Create new list": "Luo uusi lista",
 "Continue Shopping": "Jatka ostoksia",
 "Go to Shopping List": "Siirry ostoslistaan",
 "Cancel": "Peruuta",
 "@Search products": "Hae tuotteita",
 "@Brand filters": "Brändisuodattimet", "@Category filters": "Kategoriasuodattimet",
 "@Dietetics filters": "Ruokavaliosuodattimet", "@All filters": "Kaikki suodattimet",
 "@Sort options": "Järjestysvaihtoehdot",
 "@List name": "Listan nimi", "@New list name": "Uuden listan nimi", "@Create list": "Luo lista",
}

# Exact-substring replacements in the catalog's scripts: (old, new[, count])
JS_CAT = [
  # one pack type for every product; a shared cart may still hold multipacks → drop them
  ("    var state = { concept: 'picker', cart: {} };   // cart[id] = { single: n, multi: n }",
   "    // Finland: every product is sold in one pack type only; category + badge copy in Finnish\n"
   "    var FI_CATS = { Sauces: 'Kastikkeet', Sides: 'Lisukkeet', Seasonings: 'Mausteet', Soups: 'Keitot', Stocks: 'Liemet' };\n"
   "    var FI_BADGES = { New: 'Uusi', Popular: 'Suosittu', Bestseller: 'Myydyin' };\n"
   "    PRODUCTS.forEach(function (p) { p.multi = null; p.cat = FI_CATS[p.cat] || p.cat; if (p.badge) p.badge = FI_BADGES[p.badge] || p.badge; });\n"
   "    var state = { concept: 'picker', cart: {} };   // cart[id] = { single: n, multi: n }"),
  ("    (function () { var c = webshopLoad(WEBSHOP_CART_KEY); state.cart = c && typeof c === 'object' ? c : JSON.parse(JSON.stringify(WEBSHOP_SEED)); })();",
   "    (function () { var c = webshopLoad(WEBSHOP_CART_KEY); state.cart = c && typeof c === 'object' ? c : JSON.parse(JSON.stringify(WEBSHOP_SEED)); })();\n"
   "    Object.keys(state.cart).forEach(function (id) { var l = state.cart[id]; if (!PRODUCTS.some(function (p) { return p.id === id; })) { delete state.cart[id]; return; } l.multi = 0; if (!l.single) delete state.cart[id]; });"),
  # PDP link → the Finland product page (same folder)
  ("url: '../v2/template-product-webshop.html' }", "url: 'template-product-finland.html' }"),
  ("'../v2/template-checkout-webshop.html'", "'template-checkout-webshop.html'"),
  ("var FAV_PAGE = 'template-profile-favourites.html';", "var FAV_PAGE = '../v3/template-profile-favourites.html';"),
  ('href="template-profile-favourites.html#order-lists"', 'href="../v3/template-profile-favourites.html#order-lists"'),
  # money + labels
  ("    function money(n) { return '€' + n.toFixed(2); }", "    function money(n) { return n.toFixed(2).replace('.', ',') + '\\u00a0€'; }   // fi-FI: 18,90 €"),
  ("    function packLabel(p, pack) { return pack === 'single' ? 'Single item' : (state.concept === 'cards' ? 'Box of ' : 'Pack of ') + p.multi; }",
   "    function packLabel(p, pack) { return pack === 'single' ? 'Yksittäinen tuote' : p.multi + ' kpl:n pakkaus'; }"),
  ("""        ? '<p class="x-packinfo"><b>Single ' + unitSize(p) + '</b> or <b>Pack of ' + p.multi + '</b></p>'
        : '<p class="x-packinfo"><b>Single ' + unitSize(p) + '</b></p>';""",
   """        ? '<p class="x-packinfo"><b>' + unitSize(p) + '</b> tai <b>' + p.multi + ' kpl:n pakkaus</b></p>'
        : '<p class="x-packinfo">Pakkauskoko <b>' + unitSize(p) + '</b></p>';"""),
  ("""<span class="x-unit-note">Price indication (excl. VAT)</span>""", """<span class="x-unit-note">Hinta-arvio (alv 0 %)</span>"""),
  ("""<img src="../icons/cart.svg" alt="" />Add to cart</button>';""", """<img src="../icons/cart.svg" alt="" />Lisää ostoskoriin</button>';"""),
  ("""'<div class="x-rows"><div class="x-row"><span class="x-row-label">In cart</span>' +""", """'<div class="x-rows"><div class="x-row"><span class="x-row-label">Ostoskorissa</span>' +"""),
  ("stepper({ value: l.single, label: p.name + ' quantity',", "stepper({ value: l.single, label: p.name + ', määrä',"),
  ("""'<button type="button" class="fi-qty-btn" aria-label="Decrease ' + esc(opts.label) + '\"""", """'<button type="button" class="fi-qty-btn" aria-label="Vähennä ' + esc(opts.label) + '\""""),
  ("""'<button type="button" class="fi-qty-btn" aria-label="Increase ' + esc(opts.label) + '\"""", """'<button type="button" class="fi-qty-btn" aria-label="Lisää ' + esc(opts.label) + '\""""),
  # tile CTA: cart control (re-rendered by refreshTile) + wholesaler button below it
  ("""            '<div class="ufs-tile__cta" id="cta-' + p.id + '">' + ctaHTML(p) + '</div>' +""",
   """            '<div class="ufs-tile__cta fi-tile-cta"><div class="fi-cart-cta" id="cta-' + p.id + '">' + ctaHTML(p) + '</div>' + fiWhBtn(p) + '</div>' +"""),
  # toasts / cart
  ("      if (q !== before && !quiet) cartToast(byId(id), packLabel(byId(id), pack), before, q, '× ');",
   "      if (q !== before && !quiet) cartToast(byId(id), byId(id).multi ? packLabel(byId(id), pack) : '', before, q, '× ');"),
  ("""      toast(!q ? 'Removed: ' + line
        : !before ? 'Added: ' + line + (q > 1 ? ' ' + mult + q : '')
        : 'Updated: ' + line + ' ' + mult + q);""",
   """      toast(!q ? 'Poistettu: ' + line
        : !before ? 'Lisätty: ' + line + (q > 1 ? ' ' + mult + q : '')
        : 'Päivitetty: ' + line + ' ' + mult + q);"""),
  ("btn.setAttribute('aria-label', 'Cart, ' + count + ' item' + (count === 1 ? '' : 's'));",
   "btn.setAttribute('aria-label', 'Ostoskori, ' + count + (count === 1 ? ' tuote' : ' tuotetta'));"),
  ("'My shopping cart (' + count + ')'", "'Ostoskorini (' + count + ')'"),
  ("'Total ' + count + (count === 1 ? ' item' : ' items')", "'Yhteensä ' + count + (count === 1 ? ' tuote' : ' tuotetta')"),
  ("aria-label=\"Decrease ' + name + '\"", "aria-label=\"Vähennä ' + name + '\""),
  ("aria-label=\"' + name + ' quantity\"", "aria-label=\"' + name + ', määrä\""),
  ("aria-label=\"Increase ' + name + '\"", "aria-label=\"Lisää ' + name + '\""),
  ("<span class=\"x-fine\">Price indication (excl. VAT)</span></div>' +", "<span class=\"x-fine\">Hinta-arvio (alv 0 %)</span></div>' +"),
  ("aria-label=\"Remove ' + name + ' from cart\"", "aria-label=\"Poista ' + name + ' ostoskorista\""),
  ("'<div class=\"x-cart-empty\"><p>Your cart is empty.</p><button type=\"button\" class=\"btn btn-secondary\" onclick=\"closeCartPanel()\">Continue shopping</button></div>'",
   "'<div class=\"x-cart-empty\"><p>Ostoskorisi on tyhjä.</p><button type=\"button\" class=\"btn btn-secondary\" onclick=\"closeCartPanel()\">Jatka ostoksia</button></div>'"),
  ("' has been removed from your cart.', 'Add again', function () {", "' on poistettu ostoskorista.', 'Lisää uudelleen', function () {"),
  ("'<button type=\"button\" onclick=\"openCartPanel()\">View cart</button>'", "'<button type=\"button\" onclick=\"openCartPanel()\">Näytä ostoskori</button>'"),
  # favourites
  ("""      title: 'Sign up or Log in to save products to your lists.',
      desc: 'Join over 1 million chefs already getting inspired.',
      success: 'Tap the heart to save products — your lists will be waiting in your profile.'""",
   """      title: 'Rekisteröidy tai kirjaudu sisään tallentaaksesi tuotteita listoillesi.',
      desc: 'Liity yli miljoonan kokin joukkoon, jotka jo inspiroituvat.',
      success: 'Tallenna tuotteita sydämestä – listasi odottavat sinua profiilissasi.'"""),
  ("toastAction('Removed from your lists', 'Undo',", "toastAction('Poistettu listoiltasi', 'Kumoa',"),
  ("(i === -1 ? 'Added to ' : 'Removed from ') + name;", "(i === -1 ? 'Lisätty listaan ' : 'Poistettu listalta ') + name;"),
  ("'You already have a list with this name'", "'Sinulla on jo tämänniminen lista'"),
  ("'Created ' + name + ' and added the product to it'", "'Luotiin lista ' + name + ' ja tuote lisättiin siihen'"),
  ("'Remove from favourites' : 'Add to favourites'", "'Poista suosikeista' : 'Lisää suosikkeihin'", 2),
  ("'Read less'", "'Näytä vähemmän'"), ("'Read more'", "'Lue lisää'"),
  ("'Sort by: ' + label", "'Järjestä: ' + label"),
  # filters panel data
  ("""      { key: 'brand',      label: 'Brand',      options: ['Knorr', "Hellmann's", "Colman's", "Carte d'Or", 'Marmite', 'Pot Noodle'] },
      { key: 'category',   label: 'Category',   options: ['Condiments', 'Sauces & Stocks', 'Seasoning', 'Soups & Bouillons', 'Desserts & Toppings'] },
      { key: 'dietetics',  label: 'Dietetics',  options: ['Gluten-Free', 'Dairy-Free', 'Vegan', 'Vegetarian', 'Nut-Free', 'Halal'] },
      { key: 'channel',    label: 'Channel',    options: ['Canteens', 'Catering', 'Deli', 'Restaurants', 'Hotel & Conferencing'] },
      { key: 'size',       label: 'Size',       options: ['Blue', 'Portion Control', 'Pouch'] }""",
   """      { key: 'brand',      label: 'Brändi',     options: ['Knorr', "Hellmann's", "Colman's", "Carte d'Or", 'Marmite', 'Pot Noodle'] },
      { key: 'category',   label: 'Kategoria',  options: ['Maustekastikkeet', 'Kastikkeet ja liemet', 'Mausteet', 'Keitot ja liemet', 'Jälkiruoat ja kastikkeet'] },
      { key: 'dietetics',  label: 'Ruokavaliot', options: ['Gluteeniton', 'Maidoton', 'Vegaaninen', 'Kasvis', 'Pähkinätön', 'Halal'] },
      { key: 'channel',    label: 'Kanava',     options: ['Henkilöstöravintolat', 'Catering', 'Deli', 'Ravintolat', 'Hotellit ja kokoukset'] },
      { key: 'size',       label: 'Koko',       options: ['Sininen', 'Annospakkaus', 'Pussi'] }"""),
  # sign-in phone default (Finland first)
  ("      { iso: 'US', name: 'United States', dial: '+1',  nsnLen: [10],     trunkZero: false },",
   "      { iso: 'FI', name: 'Suomi',          dial: '+358', nsnLen: [9, 10], trunkZero: true  },\n      { iso: 'US', name: 'United States', dial: '+1',  nsnLen: [10],     trunkZero: false },"),
  # ── no loyalty: points pill + its animation, cart row pill, coin init lines ──
  ("    function pointsPill(p, fixed) {\n", "    function pointsPill(p, fixed) {\n      return '';   // Finland: no loyalty programme\n"),
  ("      var val = document.getElementById('pts-val-' + id), pill = document.getElementById('pts-' + id);\n      var from",
   "      var val = document.getElementById('pts-val-' + id), pill = document.getElementById('pts-' + id);\n      if (!val) return;   // Finland: no points UI\n      var from"),
  ("""'<span class="x-cart-pack">' + (r.label ? '<span>' + r.label + '</span>' : '') +
              '<span class="x-points">' + ICON_COIN + '<span class="x-points-val">' + fmt(r.p.pts * (r.k === 'multi' ? r.p.multi : 1)) + '</span><span class="sr-only"> points</span></span></span></p>' +""",
   """'<span class="x-cart-pack">' + (r.label ? '<span>' + r.label + '</span>' : '') + '</span></p>' +"""),
  ("    document.querySelector('#pts-cart .x-cart-coin').outerHTML = ICON_COIN;\n    document.querySelector('#pts-picker .x-cart-coin').outerHTML = ICON_COIN;\n", ""),
]

HTML_CAT = [
  ('''      <div class="x-cart-pts">Kanta-asiakaspisteet yhteensä: <span class="x-points" id="pts-cart"><span class="x-cart-coin"></span><span class="x-points-val" id="pts-val-cart">0</span></span></div>\n''', ''),
  ('''    <div class="x-picker-pts"><span class="x-points" id="pts-picker"><span class="x-cart-coin"></span><span class="x-points-val" id="pts-val-picker">0</span><span class="sr-only"> points</span></span></div>\n''', ''),
]

CAT_CSS = """
    /* ═══════════════════════════════════════
       FINLAND — tile CTAs stacked: cart control (Add to cart → stepper,
       #cta-<id>, re-rendered by refreshTile) above the wholesaler button.
       Webshop OFF (body.fi-ws-off): price + cart control hidden, the
       wholesaler button becomes primary (FINLAND JS).
    ═══════════════════════════════════════ */
    .fi-tile-cta { display: flex; flex-direction: column; gap: var(--space-3); }
    .fi-wh-btn { gap: var(--space-2); }
    .fi-wh-btn svg { width: 20px; height: 20px; flex-shrink: 0; }
    @media (max-width: 768px) {
      .x-grid .fi-tile-cta { gap: var(--space-2); }
      .x-grid .fi-wh-btn svg { width: 16px; height: 16px; }
    }
    body.fi-ws-off .fi-cart-cta, body.fi-ws-off .x-unit-price { display: none; }
    /* Kept from the removed trade partner CSS: the Favourite Lists "new list" row still uses it */
    @keyframes tps-reveal { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
"""

WH_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M5 13v7h14v-7"/><path d="M10 20v-4h4v4"/></svg>'

# Must load before the catalog script renders the grid (fiWhBtn is called by renderGrid)
CAT_JS_EARLY = """  <script>
    /* FINLAND — secondary tile CTA: "Osta tukusta" → wholesaler picker */
    function fiWhBtn(p) {
      var off = typeof S !== 'undefined' && !S.webshop;
      return '<button type="button" class="btn ' + (off ? 'btn-primary' : 'btn-secondary') + ' fi-wh-btn" aria-haspopup="dialog" aria-controls="wholesaler-panel" ' +
        'aria-label="Osta tukusta: ' + String(p.name).replace(/"/g, '&quot;') + '" onclick="openWholesalerPanel(this)">Osta tukusta</button>';
    }
  </script>
"""

CAT_JS = """  <script>
    /* ================================================================
       FINLAND — wholesaler picker + Webshop ON/OFF for the tile CTAs.
       FI_WHOLESALERS is PLACEHOLDER data (names/urls/logos), shared with
       template-product-finland.html via explorations/product-finland.
    ================================================================ */
    var FI_WHOLESALERS = %s;
    var WH_GO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
    (function renderWholesalers() {
      document.getElementById('wholesaler-list').innerHTML = FI_WHOLESALERS.map(function (w) {
        var real = w.url && w.url !== '#';
        return '<a class="ufs-wholesaler-item ufs-wholesaler-row" href="' + esc(w.url || '#') + '"' +
          (real ? ' target="_blank" rel="noopener"' : ' onclick="return false;"') + '>' +
          (w.logo ? '<div class="ufs-wholesaler-logo"><img src="' + esc(w.logo) + '" alt=""/></div>'
                  : '<div class="ufs-wholesaler-logo ufs-wholesaler-logo--mono" aria-hidden="true">' + esc(w.mono) + '</div>') +
          '<div class="ufs-wholesaler-body"><div class="ufs-wholesaler-name">' + esc(w.name) + '</div></div>' +
          '<span class="ufs-wholesaler-go" aria-hidden="true">' + WH_GO + '</span>' +
          (real ? '<span class="sr-only"> (avautuu uuteen ikkunaan)</span>' : '') + '</a>';
      }).join('');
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
      if (e.key === 'Escape') { closeWholesalerPanel(); closeSignIn(); closeFavListPanel(); return; }   // (the removed TPS script used to host the Esc handler for sign-in + lists)
      if (!whOpen() || e.key !== 'Tab') return;
      var c = [].slice.call(document.querySelectorAll('#wholesaler-panel button, #wholesaler-panel a')).filter(function (el) { return el.offsetParent; });
      if (!c.length) return;
      if (e.shiftKey && document.activeElement === c[0]) { e.preventDefault(); c[c.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === c[c.length - 1]) { e.preventDefault(); c[0].focus(); }
    });

    /* Webshop ON/OFF: OFF = wholesaler route only (button promoted to primary) */
    function fiSyncWebshop() {
      var off = !S.webshop;
      document.body.classList.toggle('fi-ws-off', off);
      [].forEach.call(document.querySelectorAll('.fi-wh-btn'), function (b) {
        b.classList.toggle('btn-primary', off); b.classList.toggle('btn-secondary', !off);
      });
    }
    var _fiApplyState = applyState;
    applyState = function () { _fiApplyState.apply(this, arguments); fiSyncWebshop(); };
    fiSyncWebshop();
  </script>""" % json.dumps(WHOLESALERS, ensure_ascii=False)

JS_CAT.append(("resultsEl.textContent = results + (results === 1 ? ' product' : ' products');",
               "resultsEl.textContent = results + (results === 1 ? ' tuote' : ' tuotetta');"))

# Page title (Felipe, 2026-12-11)
HTML_CAT.append(('<h1 class="ufs-title-section__heading">Tuotteet</h1>', '<h1 class="ufs-title-section__heading">Tuotevalikoima</h1>'))
