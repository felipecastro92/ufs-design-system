/* ==========================================================================
   Generative UI prototype — scripted, presentation-safe.
   Each flow: intent → visible reasoning → layout composed from DS components
   (ghost → ready) → human approves. All data illustrative.
   ========================================================================== */
(() => {
  const IMG = '../../handover/images/';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const main = $('#main'), chipsEl = $('#chips'), input = $('#prompt');
  const money = n => '£' + n.toFixed(2);
  const icon = (id, cls = '') => `<svg class="ic ${cls}"><use href="#i-${id}"/></svg>`;

  /* ---------- Product catalogue (real Knorr packshots from the DS repo) ---------- */
  const P = {
    aromat:  { name: 'Knorr Aromat Seasoning',              pack: '1kg',               price: 9.80,  img: 'catalog/knorr/aromat-original-1kg.jpg' },
    onion:   { name: 'Knorr Brown Onion Soup',              pack: '1.6kg · makes 27L', price: 14.50, img: 'catalog/knorr/brown-onion-soup-1-6kg.jpg' },
    stock1:  { name: 'Knorr Chicken Stock Granules',        pack: '1kg · makes 50L',   price: 11.20, img: 'catalog/knorr/chicken-stock-granules-1kg.jpg' },
    stock45: { name: 'Knorr Chicken Stock Granules',        pack: '4.5kg · makes 225L',price: 42.90, img: 'catalog/knorr/chicken-stock-granules-4-5kg.jpg' },
    holl:    { name: 'Knorr Hollandaise Sauce',             pack: '1L',                price: 8.60,  img: 'catalog/knorr/hollandaise-sauce-1l.jpg' },
    mash:    { name: 'Knorr Mash Flakes',                   pack: '2kg · makes 15kg',  price: 13.40, img: 'catalog/knorr/mash-flakes-2kg.jpg' },
    tomato:  { name: 'Knorr Tomato Pronto',                 pack: '2kg',               price: 6.90,  img: 'catalog/knorr/tomato-pronto-2kg.jpg' },
    bolo:    { name: 'Knorr Spaghetti Bolognese Base',      pack: '960g',              price: 8.20,  img: 'tiles/product.jpg' },
  };
  const pimg = k => IMG + P[k].img;

  /* ---------- Run control: switching flow cancels any running script ---------- */
  let RUN = 0, flow = 1;
  const CANCEL = Symbol('cancel');
  const wait = (ms, id) => new Promise((res, rej) => setTimeout(() => (id === RUN ? res() : rej(CANCEL)), ms));
  const thinking = on => document.body.classList.toggle('is-thinking', on);

  /* ---------- Generic builders ---------- */
  function principle(label, text) {
    return `<div class="gx-principle"><span class="text-overline">${label}</span><span class="text-body-sm">${text}</span><span class="gx-principle__rule"></span></div>`;
  }
  function intent(text, who = 'You') {
    return `<div class="gx-intent"><small>${who}</small>${text}</div>`;
  }
  function traceHTML(steps) {
    return `<div class="gx-trace">${steps.map(s => `<span class="gx-step"><span class="dot"></span>${s}</span>`).join('')}</div>`;
  }
  async function runTrace(root, id, i, ms = 650) {
    const st = $$('.gx-step', root);
    st.forEach((s, j) => { if (j < i) { s.classList.add('is-on', 'is-done'); s.classList.remove('is-active'); } });
    if (st[i]) { st[i].classList.add('is-on', 'is-active'); await wait(ms, id); }
  }
  function finishTrace(root) { $$('.gx-step', root).forEach(s => { s.classList.add('is-on', 'is-done'); s.classList.remove('is-active'); }); }
  function manifestHTML(list, label = 'Composing with') {
    return `<div class="gx-manifest"><b>${label}</b>${list.map(c => `<code>&lt;${c}/&gt;</code>`).join('')}</div>`;
  }
  async function revealManifest(root, id, ms = 120) {
    for (const c of $$('.gx-manifest code', root)) { c.classList.add('is-on'); await wait(ms, id); }
  }
  /** Create a card: ghost (layout placeholder) → ready (content). */
  async function build(parent, html, id, { cmp = '', ai = false, cls = '', ghost = 520 } = {}) {
    const el = document.createElement('div');
    el.className = `gx-card is-ghost ${ai ? 'gx-card--ai' : ''} ${cls}`;
    if (cmp) el.dataset.cmp = cmp;
    el.innerHTML = html;
    parent.appendChild(el);
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    await wait(ghost, id);
    el.classList.remove('is-ghost'); el.classList.add('is-ready');
    await wait(260, id);
    return el;
  }
  async function typeText(el, text, id, ms = 18) {
    el.innerHTML = '';
    const words = text.split(' ');
    for (let i = 0; i < words.length; i++) { el.innerHTML = words.slice(0, i + 1).join(' '); await wait(ms, id); }
  }
  function toast(msg) {
    const t = $('#toast'); $('span', t).textContent = msg; t.classList.add('is-on');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('is-on'), 2600);
  }
  function setChips(list) {
    chipsEl.innerHTML = list.map((c, i) => `<button class="gx-sugg" style="animation-delay:${i * 60}ms" data-i="${i}">${c.icon ? icon(c.icon, 'ic-sm') : ''}${c.label}</button>`).join('');
    $$('.gx-sugg', chipsEl).forEach((b, i) => b.addEventListener('click', () => { b.classList.add('is-used'); list[i].run(); }));
  }
  function qtyHTML(n) { return `<span class="gx-qty"><button data-d="-1" aria-label="Decrease">${icon('remove', 'ic-sm')}</button><span>${n}</span><button data-d="1" aria-label="Increase">${icon('add', 'ic-sm')}</button></span>`; }
  function tileHTML(k, reason) {
    const p = P[k];
    return `<article class="gx-tile" data-cmp="ProductTile">
      <div class="gx-tile__img"><img src="${pimg(k)}" alt="" loading="lazy">${reason ? `<span class="gx-ai-chip">${reason}</span>` : ''}</div>
      <div class="gx-tile__body"><span class="gx-tile__brand">Knorr Professional</span><span class="gx-tile__name">${p.name}</span><span class="text-body-xs gx-muted">${p.pack}</span>
      <div class="gx-tile__foot"><span class="gx-tile__price">${money(p.price)}</span><button class="gx-add" aria-label="Add to basket">${icon('add', 'ic-sm')}</button></div></div></article>`;
  }
  main.addEventListener('click', e => {
    const add = e.target.closest('.gx-add');
    if (add) { add.classList.toggle('is-added'); add.innerHTML = icon(add.classList.contains('is-added') ? 'check' : 'add', 'ic-sm'); if (add.classList.contains('is-added')) toast('Added to basket'); }
  });

  /* ==========================================================================
     FLOW 1 — Menu photo → Kitchen Profile + basket
     ========================================================================== */
  const MENU = [
    { sec: 'Entrées' },
    { d: 'Soupe à l\'oignon gratinée', p: '8.50', tag: 'onion base · seasoning' },
    { d: 'Asperges, sauce hollandaise', p: '9.00', tag: 'hollandaise' },
    { d: 'Œufs Bénédicte', p: '8.00', tag: 'hollandaise' },
    { sec: 'Plats' },
    { d: 'Coq au vin', p: '19.50', tag: 'chicken stock' },
    { d: 'Moules marinière', p: '18.00', tag: 'stock' },
    { d: 'Saucisses & purée', p: '16.00', tag: 'mash' },
    { d: 'Hachis Parmentier', p: '17.00', tag: 'mash · stock' },
    { d: 'Ratatouille, pistou', p: '15.00', tag: 'tomato base' },
    { d: 'Steak frites', p: '24.00', tag: 'seasoning' },
    { sec: 'Desserts' },
    { d: 'Crème brûlée', p: '7.50', tag: 'no match' },
    { d: 'Tarte Tatin', p: '8.00', tag: 'no match' },
  ];
  const f1 = { basket: null, covers: 1, stock: 'partly' };

  function start1() {
    RUN++; flow = 1; thinking(false);
    main.innerHTML = principle('Flow 1', 'Asked, never assumed · the AI prepares, the chef approves') +
      `<div class="gx-card is-ready f1-drop" data-cmp="MenuDropzone">
        <span class="gx-avatar">${icon('scan')}</span>
        <h2 class="text-h3">Start with your menu</h2>
        <p class="text-body gx-muted">Snap or upload your menu. We'll understand your kitchen and set up the shop around what you actually cook.</p>
        <div class="f1-drop__btns">
          <button class="gx-btn gx-btn--primary" data-act="run1">${icon('upload', 'ic-sm')}Use sample menu · Bistro Lumière</button>
          <button class="gx-btn gx-btn--secondary" data-act="run1">${icon('scan', 'ic-sm')}Take a photo</button>
        </div></div>`;
    $$('[data-act="run1"]', main).forEach(b => b.addEventListener('click', run1));
    setChips([{ label: 'Here\'s our menu. Set up my kitchen.', icon: 'upload', run: run1 }]);
  }

  async function run1() {
    const id = ++RUN;
    f1.covers = 1; f1.stock = 'partly';
    f1.basket = [{ k: 'onion', q: 1 }, { k: 'holl', q: 2 }, { k: 'stock1', q: 2 }, { k: 'mash', q: 1 }, { k: 'aromat', q: 1 }];
    setChips([]);
    try {
      thinking(true);
      main.innerHTML = principle('Flow 1', 'Asked, never assumed · the AI prepares, the chef approves') +
        intent('Here\'s our menu. Set up my kitchen.') +
        traceHTML(['Reading menu', 'Recognising dishes & techniques', 'Matching to the UFS range', 'Checking pack sizes & your prices', 'Composing your kitchen']) +
        manifestHTML(['KitchenProfileCard', 'MenuMap', 'ProductTile ×4', 'BasketApproval', 'AutonomyDial']) +
        `<div class="f1-grid"><div class="f1-col f1-col--sticky" id="f1-left"></div><div class="f1-col" id="f1-right"></div></div>`;
      const root = main;
      // menu sheet
      const left = $('#f1-left');
      left.innerHTML = `<div class="f1-menu" data-cmp="ScannedDocument"><div class="f1-scan"></div>
        <p class="f1-menu__name">Bistro Lumière</p><p class="f1-menu__sub">Carte du jour</p>
        ${MENU.map(m => m.sec ? `<h4>${m.sec}</h4>` : `<div class="f1-line"><span>${m.d}</span><span>${m.p}</span><span class="f1-tag gx-ai-chip">${m.tag}</span></div>`).join('')}
      </div>`;
      await wait(500, id);
      await runTrace(root, id, 0, 300);
      $('.f1-menu').classList.add('is-scanning');
      await wait(900, id);
      await runTrace(root, id, 1, 100);
      for (const l of $$('.f1-line', left)) { l.classList.add('is-hit'); await wait(170, id); }
      await runTrace(root, id, 2, 700);
      await revealManifest(root, id);
      await runTrace(root, id, 3, 700);
      await runTrace(root, id, 4, 300);
      const right = $('#f1-right');

      // 1. Kitchen profile
      await build(right, profileHTML(), id, { cmp: 'KitchenProfileCard', ai: true });
      bindProfile();
      // 2. Menu map
      await build(right, mapHTML(), id, { cmp: 'MenuMap' });
      // 3. Also on your menu
      await build(right, `<div class="gx-card__head"><div><span class="text-overline">Also on your menu</span><h3 class="gx-card__title">Products for the dishes you already cook</h3></div></div>
        <div class="gx-tiles">${tileHTML('stock45', 'In 3 dishes')}${tileHTML('holl', 'In 2 dishes')}${tileHTML('onion', 'Saves 40 min')}${tileHTML('mash', 'In 2 dishes')}</div>`, id, { cmp: 'ProductRow' });
      // 4. Basket
      const b = await build(right, '', id, { cmp: 'BasketApproval', ghost: 300 });
      b.id = 'f1-basket'; renderBasket();
      finishTrace(root); thinking(false);
      setChips([{ label: 'Approve the order', icon: 'check', run: () => approve1() }, { label: 'Make it cheaper', icon: 'coin', run: () => cheaper1() }]);
    } catch (e) { if (e !== CANCEL) throw e; }
  }

  function profileHTML() {
    return `<div class="gx-card__head"><div><span class="text-overline">Kitchen profile · draft</span><h3 class="gx-card__title gx-card__title--lg">Bistro Lumière</h3></div><span class="gx-ai-chip">Built from your menu</span></div>
      <div class="f1-profile__meta"><span class="gx-chip">French bistro</span><span class="gx-chip">Lunch & dinner</span><span class="gx-chip">Braising</span><span class="gx-chip">Classic sauces</span><span class="gx-chip">Purées</span><span class="gx-chip gx-chip--warn">Gluten · 7 dishes</span><span class="gx-chip gx-chip--warn">Milk · 9 dishes</span></div>
      <div class="f1-kpis"><div class="f1-kpi"><b>11</b><span>dishes read</span></div><div class="f1-kpi"><b>9</b><span>matched to UFS</span></div><div class="f1-kpi"><b>~120</b><span>covers / day</span></div></div>
      <div class="f1-ask">
        <div class="f1-q" data-q="stock"><p>Do you make your own stock?</p><div class="f1-q__opts">
          <button class="f1-opt" data-v="scratch" aria-pressed="false">Always from scratch</button><button class="f1-opt" data-v="partly" aria-pressed="false">Partly</button><button class="f1-opt" data-v="no" aria-pressed="false">No</button></div><div class="f1-q__note"></div></div>
        <div class="f1-q" data-q="covers"><p>Around 120 covers a day?</p><div class="f1-q__opts">
          <button class="f1-opt" data-v="1" aria-pressed="false">Yes</button><button class="f1-opt" data-v="0.6" aria-pressed="false">Fewer, ~70</button><button class="f1-opt" data-v="1.6" aria-pressed="false">More, ~200</button></div><div class="f1-q__note"></div></div>
      </div>`;
  }
  function bindProfile() {
    $$('.f1-q').forEach(q => $$('.f1-opt', q).forEach(o => o.addEventListener('click', () => {
      $$('.f1-opt', q).forEach(x => x.setAttribute('aria-pressed', x === o)); const note = $('.f1-q__note', q);
      if (q.dataset.q === 'stock') {
        f1.stock = o.dataset.v;
        const s = f1.basket.find(l => l.k === 'stock1' || l.k === 'stock45');
        if (o.dataset.v === 'scratch') { s.q = 0; note.textContent = '✓ Got it. Stock removed from your basket.'; }
        else if (o.dataset.v === 'no') { s.k = 'stock45'; s.q = 1; note.textContent = '✓ Upgraded to 4.5kg, better value at your volume.'; }
        else { s.k = 'stock1'; s.q = 1; note.textContent = '✓ Kept 1 × 1kg as back-up for busy services.'; }
      } else {
        f1.covers = +o.dataset.v;
        note.textContent = o.dataset.v === '1' ? '✓ Confirmed. Quantities unchanged.' : `✓ Quantities rescaled for ~${Math.round(120 * f1.covers)} covers.`;
      }
      renderBasket(true);
    })));
  }
  function mapHTML() {
    const rows = [
      ['Soupe à l\'oignon gratinée', '1 dish', ['onion', 'aromat'], 96],
      ['Asperges · Œufs Bénédicte', '2 dishes · hollandaise', ['holl'], 92],
      ['Coq au vin · Moules · Parmentier', '3 dishes · stock', ['stock1'], 88],
      ['Saucisses & purée · Parmentier', '2 dishes · mash', ['mash'], 81],
      ['Ratatouille, pistou', '1 dish · tomato base', ['tomato'], 74],
      ['Crème brûlée · Tarte Tatin', 'Kept as made in-house', [], 0],
    ];
    return `<div class="gx-card__head"><div><span class="text-overline">Your menu, mapped</span><h3 class="gx-card__title">Where UFS fits your dishes</h3></div><span class="text-body-xs gx-muted">Tap a row to correct it</span></div>
      <div class="f1-map">${rows.map(r => `<div class="f1-map__row"><div class="f1-map__dish">${r[0]}<small>${r[1]}</small></div>
        <div class="f1-map__prods">${r[2].length ? r[2].map(k => `<img class="f1-thumb" src="${pimg(k)}" alt="${P[k].name}">`).join('') : '<span class="gx-chip">No match, that\'s fine</span>'}</div>
        <div class="f1-conf">${r[3] ? `${r[3]}% match<i style="--w:${r[3]}%"></i>` : ''}</div></div>`).join('')}</div>`;
  }
  function renderBasket(flash) {
    const el = $('#f1-basket'); if (!el) return;
    const lines = f1.basket.filter(l => l.q > 0).map(l => ({ ...l, qq: Math.max(1, Math.round(l.q * f1.covers)) }));
    const total = lines.reduce((s, l) => s + l.qq * P[l.k].price, 0);
    el.innerHTML = `<div class="gx-card__head"><div><span class="text-overline">Ready to approve · first order</span><h3 class="gx-card__title gx-card__title--lg">Your kitchen basket</h3></div><span class="gx-ai-chip">Prepared for you</span></div>
      <div class="f1-lines">${lines.map((l, i) => `<div class="f1-li" data-k="${l.k}"><img src="${pimg(l.k)}" alt=""><div><b>${P[l.k].name}</b><small>${P[l.k].pack}</small></div>${qtyHTML(l.qq)}<div class="f1-li__price">${money(l.qq * P[l.k].price)}</div></div>`).join('')}</div>
      <div class="f1-total"><div><span class="text-body-xs gx-muted">Est. total · your contract prices · Thursday delivery</span><div class="f1-total__amt">${money(total)}</div></div>
        <div class="f1-total__btns"><button class="gx-btn gx-btn--secondary" data-act="cheaper">Make it cheaper</button><button class="gx-btn gx-btn--primary" data-act="approve">${icon('check', 'ic-sm')}Approve order</button></div></div>`;
    if (flash) { el.animate([{ boxShadow: '0 0 0 3px rgba(213,54,176,.5)' }, { boxShadow: 'var(--shadow-lg)' }], { duration: 700 }); }
    $$('.f1-li', el).forEach(row => $$('.gx-qty button', row).forEach(b => b.addEventListener('click', () => {
      const line = f1.basket.find(l => l.k === row.dataset.k); const cur = Math.max(1, Math.round(line.q * f1.covers));
      const next = Math.max(0, cur + +b.dataset.d); line.q = next / f1.covers; renderBasket();
    })));
    $('[data-act="approve"]', el).addEventListener('click', approve1);
    $('[data-act="cheaper"]', el).addEventListener('click', cheaper1);
  }
  function cheaper1() {
    const s = f1.basket.find(l => l.k === 'stock1');
    if (s && s.q > 0) { s.k = 'stock45'; s.q = 1; }
    const a = f1.basket.find(l => l.k === 'aromat'); if (a) a.q = 0;
    renderBasket(true); toast('Switched to bigger packs and removed optional items');
  }
  function approve1() {
    const el = $('#f1-basket'); if (!el) return;
    setChips([]);
    el.classList.add('gx-card--ai');
    el.innerHTML = `<div class="f1-done"><div class="f1-done__check">${icon('check', 'ic-lg')}</div><h3 class="gx-card__title gx-card__title--lg">Order placed for Thursday</h3><p class="text-body-sm gx-muted">Your Kitchen Profile is saved. It will keep learning from every order.</p></div>
      <div style="border-top:1px solid var(--color-mushroom-300);padding-top:var(--space-4)"><span class="text-overline gx-muted">Next time, how much should I do?</span>
      <div class="gx-dial" data-cmp="AutonomyDial"><span class="gx-dial__thumb"></span>${['Inform', 'Suggest', 'Prepare', 'Act'].map((t, i) => `<button data-i="${i}" aria-pressed="${i === 2}">${t}</button>`).join('')}</div>
      <p class="gx-dial__desc"></p></div>`;
    const desc = ['I\'ll tell you when something is running low. You decide everything.', 'I\'ll suggest a basket each week. You build and place the order.', 'I\'ll prepare next week\'s order every Wednesday. You approve it in one tap.', 'I\'ll place it automatically within £250 a week, with 24h to cancel.'];
    const set = i => { $$('.gx-dial button', el).forEach((b, j) => b.setAttribute('aria-pressed', i === j)); $('.gx-dial__thumb', el).style.transform = `translateX(${i * 100}%)`; $('.gx-dial__desc', el).textContent = desc[i]; };
    $$('.gx-dial button', el).forEach(b => b.addEventListener('click', () => set(+b.dataset.i))); set(2);
    toast('Order approved');
  }

  /* ==========================================================================
     FLOW 2 — Same question, two kitchens
     ========================================================================== */
  function start2() {
    RUN++; flow = 2; thinking(false);
    main.innerHTML = principle('Flow 2', 'One design system · a different interface for every kitchen') +
      `<div class="f3-empty" style="margin-top:var(--space-10)"><h2 class="text-h2">One question. Two kitchens.</h2><p class="text-body-lg">A fine-dining restaurant and a school canteen ask the same thing. Watch what each one gets.</p></div>`;
    setChips([{ label: 'What should I order this week?', icon: 'cart', run: run2 }]);
  }
  async function run2() {
    const id = ++RUN; setChips([]);
    try {
      thinking(true);
      main.innerHTML = principle('Flow 2', 'One design system · a different interface for every kitchen') +
        intent('What should I order this week?', 'Both kitchens') +
        traceHTML(['Reading each Kitchen Profile', 'Checking menus & last 8 orders', 'Forecasting the week', 'Composing two layouts']) +
        `<div class="f2-switch" role="tablist"><button aria-selected="true" data-s="fd">Maison Ardoise</button><button aria-selected="false" data-s="sc">Northfield Primary</button></div>
        <div class="f2-split" data-show="fd">
          <div class="f2-col f2-col--fd"><div class="f2-who"><img src="${IMG}chef-profiles/philip-li.png" alt=""><div><b>Maison Ardoise</b><span>Fine dining · tasting menu · 28 covers · 4 services/week</span>${manifestHTML(['EditorialHero', 'MiseEnPlace', 'ChefNote', 'CompactOrder'], 'Layout')}</div></div></div>
          <div class="f2-col f2-col--sc"><div class="f2-who"><img src="${IMG}chef-profiles/kyla-tuori.png" alt=""><div><b>Northfield Primary</b><span>School canteen · 450 meals/day · £0.92 budget/meal</span>${manifestHTML(['KpiStrip', 'MenuCycleGrid', 'ComplianceRow', 'BulkOrderTable'], 'Layout')}</div></div></div>
        </div>`;
      $$('.f2-switch button').forEach(b => b.addEventListener('click', () => { $$('.f2-switch button').forEach(x => x.setAttribute('aria-selected', x === b)); $('.f2-split').dataset.show = b.dataset.s; }));
      const root = main;
      for (let i = 0; i < 3; i++) await runTrace(root, id, i, 650);
      await revealManifest(root, id, 90);
      await runTrace(root, id, 3, 300);
      const fd = $('.f2-col--fd'), sc = $('.f2-col--sc');

      // interleave the two compositions
      await build(fd, `<img src="${IMG}quiz/recipe-pea-asparagus.jpg" alt=""><div class="f2-fd-hero__body"><p class="text-overline">This week</p><h3>Spring asparagus, three ways</h3><p class="text-body gx-muted" style="margin:0">Asparagus is peaking in your market and your tasting menu features it twice. Your order follows the produce.</p></div>`, id, { cmp: 'EditorialHero', cls: 'f2-fd-hero' });
      await build(sc, `<div class="f2-sc-kpis"><div class="f2-sc-kpi gx-card is-ready" style="box-shadow:none;background:var(--color-mushroom-100)"><b>2,250</b><span>meals this week</span></div><div class="f2-sc-kpi gx-card is-ready" style="box-shadow:none;background:var(--color-mushroom-100)"><b>£0.89</b><span>cost / meal · <span style="color:var(--color-success-text);font-weight:600">under £0.92</span></span></div><div class="f2-sc-kpi gx-card is-ready" style="box-shadow:none;background:var(--color-mushroom-100)"><b>14/14</b><span>allergens declared</span></div></div>`, id, { cmp: 'KpiStrip', ghost: 380 });
      await build(fd, `<div class="gx-card__head"><div><span class="text-overline">Mise en place · 4 services</span><h3 class="gx-card__title">What you'll need</h3></div></div>
        <ul class="f2-mep"><li><span>Hollandaise for asparagus & oeufs</span><em>1.2 L</em></li><li><span>Brown onion jus base</span><em>900 g</em></li><li><span>Finishing seasoning</span><em>top-up</em></li></ul>
        <p class="f2-note">Hold the mash this week. You took it off the menu.</p>`, id, { cmp: 'MiseEnPlace' });
      await build(sc, `<div class="gx-card__head"><div><span class="text-overline">Menu cycle · week 3</span><h3 class="gx-card__title">Your week at a glance</h3></div><span class="gx-chip gx-chip--ok">School Food Standards ✓</span></div>
        <div class="f2-week">${[['Mon', 'Spaghetti bolognese'], ['Tue', 'Cottage pie'], ['Wed', 'Chicken & veg soup'], ['Thu', 'Tomato pasta bake'], ['Fri', 'Fish, chips & peas']].map(d => `<div class="f2-day"><b>${d[0]}</b>${d[1]}<i>Salt ✓</i></div>`).join('')}</div>
        <div class="f2-comp" data-cmp="ComplianceRow"><img src="${IMG}badges/meets-2012-salt-targets.png" alt="Meets 2012 salt targets"><img src="${IMG}badges/no-artificial-colours.png" alt="No artificial colours"><span class="gx-chip gx-chip--ok">Allergens declared ✓</span></div>`, id, { cmp: 'MenuCycleGrid' });
      const fdTotal = 2 * P.holl.price + P.onion.price + P.aromat.price;
      await build(fd, `<div class="gx-card__head"><div><span class="text-overline">Order · 3 items</span><h3 class="gx-card__title">Small, precise, on time</h3></div></div>
        <div class="f2-fd-order">${['holl', 'onion', 'aromat'].map(k => `<img src="${pimg(k)}" alt="${P[k].name}">`).join('')}<div style="margin-left:auto;text-align:right"><span class="text-body-xs gx-muted">Tuesday AM delivery</span><div class="gx-tile__price">${money(fdTotal)}</div></div></div>
        <div style="margin-top:var(--space-4)"><button class="gx-btn gx-btn--dark" style="width:100%" data-toast="Order approved for Maison Ardoise">Approve · ${money(fdTotal)}</button></div>`, id, { cmp: 'CompactOrder' });
      const rows = [['mash', 14], ['stock45', 3], ['tomato', 10], ['bolo', 12]];
      const scTotal = rows.reduce((s, r) => s + P[r[0]].price * r[1], 0);
      await build(sc, `<div class="gx-card__head"><div><span class="text-overline">Bulk order · Monday drop</span><h3 class="gx-card__title">Covers the full week</h3></div><span class="gx-ai-chip">Pack sizes optimised</span></div>
        <table class="gx-table"><thead><tr><th>Product</th><th class="num">Packs</th><th class="num">Cost</th></tr></thead><tbody>
        ${rows.map(r => `<tr><td><span class="p"><img src="${pimg(r[0])}" alt="">${P[r[0]].name} <span class="gx-muted">· ${P[r[0]].pack.split(' ·')[0]}</span></span></td><td class="num">${r[1]}</td><td class="num">${money(P[r[0]].price * r[1])}</td></tr>`).join('')}
        <tr><td><b>Total</b></td><td></td><td class="num"><b>${money(scTotal)}</b></td></tr></tbody></table>
        <div style="margin-top:var(--space-4)"><button class="gx-btn gx-btn--primary" style="width:100%" data-toast="Order approved for Northfield Primary">${icon('check', 'ic-sm')}Approve for Monday drop</button></div>`, id, { cmp: 'BulkOrderTable' });
      $$('[data-toast]', main).forEach(b => b.addEventListener('click', () => toast(b.dataset.toast)));
      finishTrace(root); thinking(false);
      const cap = document.createElement('div'); cap.className = 'f2-caption';
      cap.innerHTML = `<p class="text-overline">Same question.</p><p class="text-h5" style="margin:0;color:var(--color-salt)">One design system. Two different interfaces, each composed for its kitchen.</p>`;
      main.appendChild(cap);
      setChips([{ label: 'Show me the components', icon: 'reveal', run: () => setXray(true) }, { label: 'Ask again', icon: 'cart', run: run2 }]);
    } catch (e) { if (e !== CANCEL) throw e; }
  }

  /* ==========================================================================
     FLOW 3 — Ask → tool appears
     ========================================================================== */
  const ASKS = {
    cost:    { q: 'Cost my coq au vin', a: 'Here\'s a <b>live costing</b> for your coq au vin. Change the selling price or swap the stock to see your food cost move.', build: costTool, cmp: 'GeneratedTool · DishCostCalculator' },
    compare: { q: 'Compare my chicken stock options', a: 'I\'ve put your <b>three stock options</b> side by side, based on how much stock your menu uses. Slide to match a busy week.', build: compareTool, cmp: 'GeneratedTool · OptionComparison' },
    scale:   { q: 'Scale hollandaise for 80 covers', a: 'Here\'s a <b>scaler</b> for hollandaise. Packs are rounded to what you can actually order.', build: scaleTool, cmp: 'GeneratedTool · RecipeScaler' },
  };
  function start3() {
    RUN++; flow = 3; thinking(false);
    main.innerHTML = principle('Flow 3', 'The tool is generated for the question, then it\'s yours to keep') +
      `<div class="f3-thread" id="thread"><div class="f3-empty"><h2 class="text-h2">Ask, and the right tool appears.</h2><p class="text-body-lg">No menus to find the calculator. Ask a question and the interface you need is built on the spot.</p></div></div>`;
    chips3();
  }
  function chips3() { setChips(Object.keys(ASKS).map(k => ({ label: ASKS[k].q, icon: k === 'cost' ? 'food-calculator' : k === 'compare' ? 'products' : 'recipes', run: () => ask3(k) }))); }
  async function ask3(key, text) {
    const id = ++RUN; const A = ASKS[key]; const thread = $('#thread');
    const empty = $('.f3-empty', thread); if (empty) empty.remove();
    try {
      thinking(true);
      thread.insertAdjacentHTML('beforeend', `<div class="f3-user">${text || A.q}</div>`);
      const wrap = document.createElement('div'); wrap.className = 'f3-ai';
      wrap.innerHTML = `<span class="gx-avatar"><img src="../../handover/icons/chef-ai.svg" alt=""></span><div><div class="f3-ai__txt"></div><div class="f3-slot"></div></div>`;
      thread.appendChild(wrap); wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const txt = $('.f3-ai__txt', wrap);
      txt.innerHTML = traceHTML(['Understanding the question', 'Pulling your recipes & prices', 'Designing the tool']);
      for (let i = 0; i < 3; i++) await runTrace(txt, id, i, 520);
      await typeText(txt, A.a, id);
      const card = await build($('.f3-slot', wrap), `<div class="f3-tool__head"><span class="gx-ai-chip">Generated tool</span><button class="f3-pin" aria-pressed="false">${icon('bookmark', 'ic-sm')}<span>Pin to my kitchen</span></button></div><div class="f3-body"></div>`, id, { cmp: A.cmp, ai: true, ghost: 650 });
      A.build($('.f3-body', card));
      const pin = $('.f3-pin', card);
      pin.addEventListener('click', () => { const on = pin.getAttribute('aria-pressed') !== 'true'; pin.setAttribute('aria-pressed', on); $('span', pin).textContent = on ? 'Pinned' : 'Pin to my kitchen'; if (on) toast('Pinned to My Kitchen › Tools'); });
      thinking(false); chips3();
    } catch (e) { if (e !== CANCEL) throw e; }
  }
  function rangePaint(r) { r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); }

  function costTool(el) {
    const ing = [['Chicken thighs', '220 g', 1.32], ['Red wine', '80 ml', 0.48], ['Smoked lardons', '40 g', 0.36], ['Chestnut mushrooms', '60 g', 0.24], ['Shallots', '40 g', 0.12], ['Butter & flour', '20 g', 0.08], ['Herbs & garnish', '', 0.10]];
    el.innerHTML = `<div class="f3-cost"><div>
        <h3 class="gx-card__title gx-card__title--lg" style="margin:0 0 var(--space-1)">Coq au vin</h3><p class="text-body-sm gx-muted" style="margin:0 0 var(--space-4)">Per portion · your contract prices</p>
        <table class="gx-table f3-ing"><thead><tr><th>Ingredient</th><th class="num">Qty</th><th class="num">Cost</th></tr></thead><tbody>
        ${ing.map(i => `<tr><td>${i[0]}</td><td class="num gx-muted">${i[1]}</td><td class="num">${money(i[2])}</td></tr>`).join('')}
        <tr class="f3-stockrow"><td></td><td class="num gx-muted"></td><td class="num"></td></tr>
        <tr><td><b>Total per plate</b></td><td></td><td class="num"><b class="f3-total"></b></td></tr></tbody></table>
        <div class="f3-swap gx-card--ai gx-card is-ready" style="box-shadow:none;padding:var(--space-3) var(--space-4)"><p><b>Swap house stock for Knorr Chicken Stock Granules</b><small>Same depth of flavour, saves ~25 min of prep per batch</small></p><button class="gx-switch" role="switch" aria-checked="false" aria-label="Use Knorr stock"></button></div>
      </div>
      <div class="f3-gauge"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="gAI" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF5A00"/><stop offset="1" stop-color="#D536B0"/></linearGradient></defs>
        <circle cx="100" cy="100" r="82" fill="none" stroke="var(--color-mushroom-300)" stroke-width="14"/>
        <circle class="f3-arc" cx="100" cy="100" r="82" fill="none" stroke="url(#gAI)" stroke-width="14" stroke-linecap="round" transform="rotate(-90 100 100)" stroke-dasharray="515" stroke-dashoffset="515" style="transition:stroke-dashoffset .6s cubic-bezier(.2,.8,.2,1)"/>
        <line class="f3-target" x1="100" y1="10" x2="100" y2="30" stroke="var(--color-brand-dark)" stroke-width="3" transform="rotate(100.8 100 100)"/>
        <foreignObject x="30" y="62" width="140" height="80"><div xmlns="http://www.w3.org/1999/xhtml" style="text-align:center"><div class="f3-gauge__val">–</div><div class="f3-gauge__lbl">food cost · target 28%</div></div></foreignObject></svg>
        <div class="f3-verdict" style="margin-top:var(--space-2)"></div>
        <div class="f3-field"><label>Selling price <b class="f3-price-lbl"></b></label><input class="gx-range f3-price" type="range" min="12" max="30" step="0.5" value="18.5"></div>
        <div class="f3-field"><label>Gross profit per plate <b class="f3-gp"></b></label></div>
      </div></div>`;
    const sw = $('.gx-switch', el), pr = $('.f3-price', el);
    const upd = () => {
      const knorr = sw.getAttribute('aria-checked') === 'true';
      const stock = knorr ? ['Knorr Chicken Stock Granules', '12 g', 0.27] : ['House chicken stock', '250 ml', 0.38];
      const row = $('.f3-stockrow', el).children; row[0].innerHTML = stock[0] + (knorr ? ' <span class="gx-ai-chip">Swapped</span>' : ''); row[1].textContent = stock[1]; row[2].textContent = money(stock[2]);
      const total = ing.reduce((s, i) => s + i[2], 0) + stock[2]; const price = +pr.value; const net = price / 1.2; const pct = total / net * 100;
      $('.f3-total', el).textContent = money(total); $('.f3-price-lbl', el).textContent = money(price); $('.f3-gp', el).textContent = money(net - total) + ' (ex. VAT)';
      $('.f3-gauge__val', el).textContent = pct.toFixed(1) + '%'; $('.f3-arc', el).style.strokeDashoffset = 515 - 515 * Math.min(pct, 100) / 100;
      $('.f3-verdict', el).innerHTML = pct <= 28 ? '<span class="gx-chip gx-chip--ok">Within your 28% target</span>' : '<span class="gx-chip gx-chip--warn">Above your 28% target</span>';
      rangePaint(pr);
    };
    sw.addEventListener('click', () => { sw.setAttribute('aria-checked', sw.getAttribute('aria-checked') !== 'true'); upd(); });
    pr.addEventListener('input', upd); upd();
  }

  function compareTool(el) {
    const opts = [
      { key: 'scratch', name: 'House stock (from scratch)', per: 1.20, labour: 0.50, prep: '2.5 min / L', note: 'Bones, veg, energy' },
      { key: 'stock1', name: 'Granules 1kg · makes 50L', per: P.stock1.price / 50, labour: 0.02, prep: 'Instant', note: 'Best under ~17 L/week' },
      { key: 'stock45', name: 'Granules 4.5kg · makes 225L', per: P.stock45.price / 225, labour: 0.02, prep: 'Instant', note: 'Best for steady volume' },
    ];
    el.innerHTML = `<h3 class="gx-card__title gx-card__title--lg" style="margin:0 0 var(--space-1)">Chicken stock: your options</h3>
      <div class="f3-field f3-usage"><label>Stock used per week <b class="f3-lw"></b></label><input class="gx-range f3-l" type="range" min="5" max="120" step="1" value="38"></div>
      <div class="f3-cmp">${opts.map(o => `<div class="f3-opt" data-k="${o.key}">
        <div class="f3-opt__img ${o.key === 'scratch' ? 'f3-opt__img--scratch' : ''}">${o.key === 'scratch' ? icon('icon_soup', 'ic-lg') : `<img src="${pimg(o.key)}" alt="">`}</div>
        <h5>${o.name}</h5>
        <dl><dt>Cost / litre</dt><dd>${money(o.per)}</dd><dt>Labour / litre</dt><dd>${money(o.labour)}</dd><dt>Prep</dt><dd>${o.prep}</dd><dt>Note</dt><dd>${o.note}</dd></dl>
        <div><span class="text-body-xs gx-muted">Per month</span><div class="f3-opt__month">–</div></div></div>`).join('')}</div>
      <p class="text-body-sm gx-muted f3-why" style="margin:var(--space-5) 0 0"></p>`;
    const r = $('.f3-l', el);
    const upd = () => {
      const lw = +r.value; $('.f3-lw', el).textContent = lw + ' L';
      const month = o => lw * 4.33 * (o.per + o.labour);
      // 4.5kg only sensible if used within ~3 months once opened
      const eligible = opts.filter(o => o.key !== 'stock45' || lw * 13 >= 225);
      const best = eligible.reduce((a, b) => (month(a) <= month(b) ? a : b));
      $$('.f3-opt', el).forEach(c => {
        const o = opts.find(x => x.key === c.dataset.k); $('.f3-opt__month', c).textContent = money(month(o));
        const isBest = o === best; c.classList.toggle('is-best', isBest);
        const chip = $('.gx-ai-chip', c); if (isBest && !chip) c.insertAdjacentHTML('afterbegin', '<span class="gx-ai-chip">Best for you</span>'); if (!isBest && chip) chip.remove();
      });
      const save = month(opts[0]) - month(best);
      $('.f3-why', el).innerHTML = best.key === 'scratch' ? 'At this volume, house stock is still the best value.' : `At <b>${lw} L a week</b>, ${best.name.split(' ·')[0].toLowerCase()} saves you <b>${money(save)}/month</b> vs house stock, plus about ${Math.round(lw * 2.5 * 4.33 / 60)} hours of prep.`;
      rangePaint(r);
    };
    r.addEventListener('input', upd); upd();
  }

  function scaleTool(el) {
    el.innerHTML = `<div class="f3-scale"><div>
        <h3 class="gx-card__title gx-card__title--lg" style="margin:0 0 var(--space-1)">Hollandaise</h3><p class="text-body-sm gx-muted" style="margin:0 0 var(--space-4)">60 ml per portion · Knorr Hollandaise 1L</p>
        <div class="f3-field"><label>Covers <b class="f3-cv"></b></label><input class="gx-range f3-c" type="range" min="10" max="200" step="5" value="80"></div>
        <div class="f3-field"><label>Portion size <b class="f3-ps"></b></label><input class="gx-range f3-p" type="range" min="30" max="100" step="5" value="60"></div>
      </div><div>
        <span class="text-overline gx-muted">You need</span><div class="f3-scale__big"><span class="f3-l"></span> L</div>
        <div class="f3-packs"></div>
        <p class="text-body-sm gx-muted f3-pk" style="margin:0 0 var(--space-4)"></p>
        <button class="gx-btn gx-btn--primary f3-addp">${icon('cart', 'ic-sm')}<span></span></button>
      </div></div>`;
    const c = $('.f3-c', el), p = $('.f3-p', el);
    const upd = () => {
      const L = c.value * p.value / 1000; const packs = Math.ceil(L);
      $('.f3-cv', el).textContent = c.value; $('.f3-ps', el).textContent = p.value + ' ml'; $('.f3-l', el).textContent = L.toFixed(1);
      $('.f3-packs', el).innerHTML = Array.from({ length: packs }, () => `<img src="${pimg('holl')}" alt="">`).join('');
      $('.f3-pk', el).textContent = `${packs} × 1L pack${packs > 1 ? 's' : ''} · ${money(packs * P.holl.price)} · ${((packs - L) * 1000).toFixed(0)} ml spare`;
      $('.f3-addp span', el).textContent = `Add ${packs} × 1L to basket`;
      rangePaint(c); rangePaint(p);
    };
    c.addEventListener('input', upd); p.addEventListener('input', upd); upd();
    $('.f3-addp', el).addEventListener('click', () => toast(`${$('.f3-addp span', el).textContent.replace('Add ', '')} added`));
  }

  /* ==========================================================================
     Shell: flows, composer, x-ray, keys, intro
     ========================================================================== */
  const STARTS = { 1: start1, 2: start2, 3: start3 };
  const RUNS = { 1: run1, 2: run2, 3: () => ask3('cost') };
  function go(n, autorun = false) {
    flow = n; $$('.gx-flow-btn').forEach(b => b.setAttribute('aria-selected', +b.dataset.flow === n));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    STARTS[n](); if (autorun) RUNS[n]();
  }
  $$('.gx-flow-btn').forEach(b => b.addEventListener('click', () => go(+b.dataset.flow)));
  $('#replay').addEventListener('click', () => go(flow, true));
  function setXray(on) { document.body.classList.toggle('gx-xray', on); $('#xray').setAttribute('aria-pressed', on); }
  $('#xray').addEventListener('click', () => setXray(!document.body.classList.contains('gx-xray')));

  $('#composer').addEventListener('submit', e => {
    e.preventDefault(); const t = input.value.trim(); input.value = '';
    if (flow === 1) return run1();
    if (flow === 2) return run2();
    const k = /compar|vs|option|stock/i.test(t) ? 'compare' : /scal|cover|portion|hollandaise/i.test(t) ? 'scale' : 'cost';
    ask3(k, t || undefined);
  });

  const intro = $('#intro');
  const closeIntro = () => { intro.classList.add('is-hidden'); input.focus({ preventScroll: true }); };
  $('#start').addEventListener('click', closeIntro);
  document.addEventListener('keydown', e => {
    if (e.target === input) return;
    if (e.key === 'Escape') { intro.classList.toggle('is-hidden'); return; }
    if (!intro.classList.contains('is-hidden')) { if (e.key === 'Enter') closeIntro(); return; }
    if (['1', '2', '3'].includes(e.key)) go(+e.key);
    else if (e.key.toLowerCase() === 'r') go(flow, true);
    else if (e.key.toLowerCase() === 'x') setXray(!document.body.classList.contains('gx-xray'));
  });

  go(1);
})();
