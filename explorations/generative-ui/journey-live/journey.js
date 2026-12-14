/* ==========================================================================
   First-visit journey — the article personalises itself as the reader
   shares information. Scripted prototype, all data illustrative.
   Ladder: inferred (location, source) → tap chips (type, covers) → tappable
   numbers / calculator → menu scan → save plan (identity) → finish account.
   ========================================================================== */
(() => {
  const IMG = '../../../handover/images/', ICON = '../../../handover/icons/';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = (n, d = 0) => '£' + Number(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
  const money2 = n => money(n, 2);

  /* ---------- Catalogue (real Knorr packshots in the DS repo) ---------- */
  const P = {
    stock45: { name: 'Knorr Chicken Stock Granules', pack: '4.5kg · makes 225L', price: 42.90, img: 'catalog/knorr/chicken-stock-granules-4-5kg.jpg', why: 'Gravy & soup' },
    onion:   { name: 'Knorr Brown Onion Soup',       pack: '1.6kg · makes 27L',  price: 14.50, img: 'catalog/knorr/brown-onion-soup-1-6kg.jpg',      why: 'Rich jus base' },
    holl:    { name: 'Knorr Hollandaise Sauce',      pack: '1L',                 price: 8.60,  img: 'catalog/knorr/hollandaise-sauce-1l.jpg',        why: 'Holds all service' },
    mash:    { name: 'Knorr Mash Flakes',            pack: '2kg · makes 15kg',   price: 13.40, img: 'catalog/knorr/mash-flakes-2kg.jpg',             why: 'Smooth at volume' },
    aromat:  { name: 'Knorr Aromat Seasoning',       pack: '1kg',                price: 9.80,  img: 'catalog/knorr/aromat-original-1kg.jpg',         why: 'Finishing seasoning' },
    tomato:  { name: 'Knorr Tomato Pronto',          pack: '2kg',                price: 6.90,  img: 'catalog/knorr/tomato-pronto-2kg.jpg',           why: 'Sauces & soups' },
  };

  /* ---------- Recipes (illustrative costings; base = a Knorr product from P) ----------
     pc   ingredient cost per plate (£)       use  grams/ml of the Knorr base per plate
     fit  kitchen types it suits best (badge)  ing  [name, qty per plate, unit, productKey?] */
  const R = {
    turkey: { t: 'Turkey crown, make-ahead gravy', img: 'academy/d4cddb78-4e76-449e-b163-8f50e8d6f2a3.jpg', course: 'Main', mins: 50, ahead: 'Gravy up to 48 h', diet: 'Gluten free option', base: 'stock45', use: 6, pc: 4.60, fit: ['restaurant', 'pub', 'caterer'],
      ing: [['Turkey crown, boned and rolled', 180, 'g'], ['Knorr Chicken Stock Granules', 6, 'g', 'stock45'], ['Roasting juices and onion', 30, 'g'], ['Redcurrant jelly', 5, 'g'], ['Tenderstem and sprouts', 90, 'g']],
      steps: ['The day before: make the gravy on Knorr Chicken Stock Granules, cool fast and chill.', 'Roast the crowns to 72 °C core and rest for 30 minutes under foil.', 'Reheat the gravy, finish with the roasting juices and redcurrant jelly.', 'Carve to order and plate with greens from the steamer.'] },
    bisque: { t: 'Peri-peri prawn bisque', img: 'recipes/peri-peri-prawn-bisque-hot-pot-main-header.avif', course: 'Starter', mins: 35, ahead: 'Base up to 3 days', diet: 'Gluten free', base: 'stock45', use: 8, pc: 1.90, fit: ['restaurant', 'hotel'],
      ing: [['Shell-on prawns', 60, 'g'], ['Knorr Chicken Stock Granules', 8, 'g', 'stock45'], ['Tomato, onion and peri-peri paste', 45, 'g'], ['Single cream', 25, 'ml']],
      steps: ['Roast the prawn shells hard, then build the bisque on Knorr stock.', 'Simmer 20 minutes, blend, pass and chill in 2 L batches.', 'On the day, reheat a batch at a time and finish with cream.', 'Serve with the prawn tails and a pinch of peri-peri.'] },
    broth: { t: 'Chestnut and mushroom broth', img: 'academy/060aa3d3-e90f-49d5-b22c-53e50bc140d5.jpg', course: 'Starter', mins: 30, ahead: 'Up to 3 days', diet: 'Dairy free', base: 'stock45', use: 7, pc: 1.30, fit: ['pub', 'caterer', 'cafe'],
      ing: [['Chestnut mushrooms', 70, 'g'], ['Knorr Chicken Stock Granules', 7, 'g', 'stock45'], ['Cooked chestnuts', 25, 'g'], ['Thyme and shallot', 15, 'g']],
      steps: ['Sweat the shallots and mushrooms until dark and sticky.', 'Add Knorr stock and chestnuts, then simmer 15 minutes.', 'Chill in batches; it holds three days and travels well in hot boxes.', 'Reheat and finish with thyme oil.'] },
    braise: { t: 'Red wine beef braise, brown onion jus', img: 'quiz/recipe-watercress.jpg', course: 'Main', mins: 40, ahead: 'Braise 2 days ahead', diet: 'Gluten free option', base: 'onion', use: 12, pc: 5.20, fit: ['pub', 'restaurant', 'hotel'],
      ing: [['Beef shin, diced', 200, 'g'], ['Knorr Brown Onion Soup', 12, 'g', 'onion'], ['Red wine', 60, 'ml'], ['Carrot, celery and bay', 70, 'g']],
      steps: ['Sear the beef in batches and deglaze with the red wine.', 'Make a jus on Knorr Brown Onion and cover the beef.', 'Braise at 150 °C for 3 hours, then cool in the liquor.', 'Portion cold, reheat to order and reduce the jus at the pass.'] },
    salmon: { t: 'Salmon, winter greens, hollandaise', img: 'academy/e3ba3d7f-6c2b-4da7-96af-90810f356ecd.jpg', course: 'Main', mins: 25, ahead: 'Sauce holds all service', diet: 'Gluten free', base: 'holl', use: 50, pc: 4.80, fit: ['hotel', 'restaurant'],
      ing: [['Salmon fillet, skin on', 150, 'g'], ['Knorr Hollandaise Sauce', 50, 'ml', 'holl'], ['Kale and leeks', 90, 'g'], ['Lemon and dill', 10, 'g']],
      steps: ['Warm the Knorr Hollandaise in a bain-marie; it holds without splitting all service.', 'Roast the salmon skin-side down, 8 minutes at 200 °C.', 'Sauté the greens in batches with lemon.', 'Plate, spoon over the hollandaise and finish with dill.'] },
    benedict: { t: 'Festive eggs Benedict', img: 'tiles/recipe.jpg', course: 'Brunch', mins: 15, ahead: 'Sauce holds all service', diet: 'Vegetarian option', base: 'holl', use: 40, pc: 2.10, fit: ['cafe', 'hotel'],
      ing: [['Free-range eggs', 2, 'pcs'], ['Knorr Hollandaise Sauce', 40, 'ml', 'holl'], ['Toasted muffin', 1, 'pcs'], ['Ham hock or spinach', 50, 'g']],
      steps: ['Poach the eggs ahead, refresh in iced water and hold chilled.', 'Keep the Knorr Hollandaise warm for the whole brunch service.', 'Reheat the eggs in simmering water for 60 seconds.', 'Build on the muffin and finish with chives.'] },
    squash: { t: 'Roast squash, sage hollandaise', img: 'academy/92df001b-b5e0-4091-8ae5-89381fc6a8e7.jpg', course: 'Starter', mins: 30, ahead: 'Squash roasted ahead', diet: 'Vegetarian', base: 'holl', use: 35, pc: 1.40, fit: ['hotel', 'caterer', 'cafe'],
      ing: [['Small squash, halved', 160, 'g'], ['Knorr Hollandaise Sauce', 35, 'ml', 'holl'], ['Crispy sage', 3, 'g'], ['Toasted seeds', 10, 'g']],
      steps: ['Roast the squash the day before and chill on trays.', 'Reheat at 180 °C for 10 minutes.', 'Fold crispy sage through the warm hollandaise.', 'Pour over at the pass and scatter the seeds.'] },
    zen: { t: 'Morogo and watermelon zen bowl', img: 'recipes/morogo-and-watermelon-zen-bowl-with-sweet-sour-chilli-honey-dressing-main-header.webp', course: 'Main', mins: 20, ahead: 'Components 2 days ahead', diet: 'Vegan', short: 'Zen bowl', base: 'aromat', use: 2, pc: 2.20, fit: ['cafe', 'restaurant'], jan: true,
      ing: [['Morogo or spinach', 60, 'g'], ['Watermelon', 80, 'g'], ['Brown rice', 70, 'g'], ['Knorr Aromat Seasoning', 2, 'g', 'aromat'], ['Sweet-sour chilli dressing', 25, 'ml']],
      steps: ['Cook and chill the rice; make the dressing.', 'Wilt the greens and season with Aromat.', 'Build the bowls to order from chilled components.', 'Dress and serve.'] },
    pea: { t: 'Pea, asparagus and mint salad', img: 'quiz/recipe-pea-asparagus.jpg', course: 'Starter', mins: 15, ahead: 'Veg blanched ahead', diet: 'Vegan', short: 'Pea salad', base: 'aromat', use: 1.5, pc: 1.50, fit: ['hotel', 'pub', 'caterer'], jan: true,
      ing: [['Peas and asparagus', 110, 'g'], ['Mint and lemon', 8, 'g'], ['Knorr Aromat Seasoning', 1.5, 'g', 'aromat'], ['Toasted almonds', 10, 'g']],
      steps: ['Blanch the peas and asparagus, then refresh.', 'Dress with lemon, mint and Aromat to order.', 'Finish with toasted almonds.'] },
  };
  const PACK = { stock45: 4500, onion: 1600, holl: 1000, mash: 2000, aromat: 1000, tomato: 2000 };
  // One base, three dishes: which base each kitchen type is shown
  const FAMILY = { restaurant: 'stock45', pub: 'stock45', hotel: 'holl', caterer: 'stock45', cafe: 'holl' };
  const SWAP = { stock45: 'turkey', onion: 'braise', holl: 'salmon' };
  const SHARE = { Starter: 0.25, Main: 0.5, Brunch: 0.5 };

  /* ---------- Progressive asks: one optional question per "way", answers rewrite that
     section and build "Your Christmas plan" at the end ---------- */
  const MAINS = { turkey: ['Turkey', 'one stock for the turkey gravy and the soup'], beef: ['Beef', 'a brown onion jus you can make two days ahead'],
    fish: ['Fish', 'a hollandaise that holds all service'], veggie: ['Veggie / vegan', 'a mushroom and chestnut broth that doubles as a vegan gravy'] };
  const RMAIN = { turkey: 'turkey', braise: 'beef', salmon: 'fish', bisque: 'fish', broth: 'veggie', squash: 'veggie' };
  const WASTE = {
    garnish: ['Garnish & herbs', 'Prep garnish to booked covers, not possible ones: pick and portion herbs each morning, and swap fragile microherbs for a chestnut crumb or crispy sage that holds all service.'],
    veg: ['Over-ordered veg', 'Order fresh produce twice a week rather than once, roast and freeze surplus root veg for soup, and build a “chef’s choice” lunch around whatever’s left on Friday.'],
    portions: ['Unsold portions', 'Batch-cook sauces and braises and freeze them in portions, cook mains to booked covers plus 5%, and price a “chef’s choice” lunch for the last 20 portions.'],
    unsure: ['Not sure yet', 'Weigh your bins for one week before December: most kitchens find one category is half the waste. Until then, order fresh produce twice a week and batch-freeze sauces.'] };
  // [label, how many, price each, unit, note]
  const EXTRAS = {
    takeaway: ['Christmas Eve takeaway roasts', () => covers() * 0.3, 25, 'orders', 'pre-ordered and paid in advance'],
    brunch: ['Festive brunch, three weekends before Christmas', () => covers() * 0.5 * 3, 18, 'covers', 'eggs Benedict, smoked salmon, spiced pancakes'],
    drinks: ['Drinks packages for parties of eight or more', () => festive() * 0.2, 20, 'covers', 'paid at booking'],
    canapes: ['Canapé rounds and late-night bites', () => festive() * 0.15, 6, 'covers', 'priced per head at booking'] };
  const extraVal = k => EXTRAS[k][1]() * EXTRAS[k][2];
  // [product, label, grams/ml per festive cover]
  const STAPLES = [['stock45', 'Stock & gravy', 6], ['holl', 'Sauces', 40], ['onion', 'Jus & soups', 12], ['mash', 'Mash & sides', 20], ['aromat', 'Seasoning', 1.5], ['tomato', 'Tomato bases', 30]];
  const stapleOrder = () => S.staples.map(k => { const s = STAPLES.find(x => x[0] === k); const n = Math.max(1, Math.ceil(festive() * s[2] / PACK[k])); return { k, n, cost: n * P[k].price }; });
  const JAN = { veganuary: 'Veganuary', dry: 'Dry January', both: 'Both', none: 'Not this year' };
  const chefs = n => Math.max(2, Math.ceil(n / 25));
  const listJoin = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

  /* ---------- Kitchen types: what the article rewrites per answer ---------- */
  const TYPES = {
    restaurant: { label: 'Restaurant', noun: 'restaurant', plural: 'restaurants', icon: 'main_course', covers: 120, price: 55, dish: 'a roast turkey ballotine with pigs in blankets and cranberry jus',
      extra: 'A tasting-menu upgrade (£15 a head) for tables that want to go all out', prods: ['stock45', 'holl', 'onion', 'mash'],
      prep: 'For a restaurant set menu, that means one stock for your turkey jus and soup, a hollandaise you can hold through brunch and lunch, and a smooth mash that survives the pass.' },
    pub: { label: 'Pub', noun: 'pub', plural: 'pubs', icon: 'beef', covers: 90, price: 39, dish: 'roast turkey with all the trimmings',
      extra: 'Christmas Eve takeaway roasts, collected from the bar between 4 and 7pm', prods: ['stock45', 'mash', 'onion', 'aromat'],
      prep: 'For a pub lunch service, that means one stock for gravy and soup, a brown onion base for the beef jus, and mash that holds for two hours on the hotplate.' },
    hotel: { label: 'Hotel', noun: 'hotel', plural: 'hotels', icon: 'home', covers: 220, price: 65, dish: 'a Christmas Day carvery with three roasts',
      extra: 'A Boxing Day brunch for residents and locals, sold as a package with the room', prods: ['holl', 'stock45', 'onion', 'mash'],
      prep: 'For a hotel running breakfast, lunch and banqueting at once, that means shared bases across every outlet: one stock, one hollandaise, one mash, prepped centrally.' },
    caterer: { label: 'Caterer / events', noun: 'catering business', plural: 'caterers', icon: 'chef', covers: 300, price: 42, dish: 'plated turkey for office parties of 200',
      extra: 'Add-on canapé rounds and late-night bacon rolls, priced per head at booking', prods: ['stock45', 'mash', 'tomato', 'onion'],
      prep: 'For events, that means bases that travel and reheat well: a stock-based gravy, a tomato sauce for the vegetarian main and mash that holds in hot boxes.' },
    cafe: { label: 'Café', noun: 'café', plural: 'cafés', icon: 'desserts', covers: 60, price: 24, dish: 'a festive turkey and stuffing toastie',
      extra: 'Mince pie and hot chocolate bundles for the school-run crowd', prods: ['aromat', 'holl', 'tomato', 'mash'],
      prep: 'For a café, that means a couple of versatile sauces you can hold all day and a seasoning that makes your festive specials taste consistent from 8am to 4pm.' },
  };
  const GENERIC = { label: null, noun: 'restaurant', plural: 'kitchens', covers: 120, price: 45, dish: 'roast turkey with all the trimmings',
    extra: 'Christmas Eve takeaway dinners, pre-ordered and paid in advance', prods: ['stock45', 'holl', 'onion', 'mash'],
    prep: 'Think one stock for gravy and soup, a sauce you can hold all service, and a mash that survives the pass.' };

  /* ---------- Arrival sources ---------- */
  const SOURCES = {
    google:     { label: 'Google',           loc: 'Manchester', ref: 'Google search', sig: 'utm_source=google · utm_medium=organic · query “christmas menu profit margin uk”' },
    claude:     { label: 'Claude / ChatGPT', loc: 'London',     ref: 'Claude',        sig: 'referrer=claude.ai · utm_source=claude · utm_medium=ai_assistant' },
    instagram:  { label: 'Instagram',        loc: 'Leeds',      ref: 'Instagram',     sig: 'utm_source=instagram · utm_medium=social · utm_campaign=xmas_margins_reel' },
    newsletter: { label: 'Newsletter',       loc: 'Bristol',    ref: 'December newsletter', sig: 'utm_source=newsletter · utm_campaign=dec_edition · known subscriber', known: { first: 'Sam', last: 'Okafor', contact: 'sam.okafor@thecopperpot.co.uk' } },
  };

  /* ---------- Menus for the inline scan ---------- */
  const RED_LION = { name: 'The Red Lion', biz: 'pub', setPrice: 35, dishes: [
    { sec: 'Starters' },
    { d: 'Spiced parsnip soup', p: 7.5, fc: 21 }, { d: 'Prawn cocktail', p: 8.5, fc: 31 }, { d: 'Chicken liver pâté, toast', p: 8, fc: 24 },
    { sec: 'Mains' },
    { d: 'Roast turkey, all the trimmings', p: 19.5, fc: 36, fix: { t: 'Make the gravy on Knorr Chicken Stock Granules', save: 0.62, to: 33, k: 'stock45' } },
    { d: 'Braised beef, red wine jus', p: 22, fc: 38, fix: { t: 'Build the jus on a Knorr Brown Onion base', save: 0.85, to: 34, k: 'onion' } },
    { d: 'Salmon, hollandaise', p: 20, fc: 33, fix: { t: 'Switch to Knorr Hollandaise: no split sauces mid-service', save: 0.48, to: 30.6, k: 'holl' } },
    { d: 'Nut roast, onion gravy', p: 16, fc: 26 },
    { sec: 'Desserts' },
    { d: 'Christmas pudding, brandy sauce', p: 7, fc: 22 }, { d: 'Chocolate torte', p: 7.5, fc: 27 },
  ] };
  function draftMenu(t) {
    const k = t.price / 45;
    return { name: 'Your festive set menu', draft: true, setPrice: t.price, dishes: [
      { sec: 'Starters' }, { d: 'Roasted celeriac soup, chestnut crumb', p: 8 * k, fc: 22 }, { d: 'Beetroot-cured salmon', p: 9.5 * k, fc: 29 },
      { sec: 'Mains' },
      { d: t.dish.replace(/^a /, '').replace(/^./, c => c.toUpperCase()), p: 21 * k, fc: 35, fix: { t: 'Make the gravy on Knorr Chicken Stock Granules', save: 0.6, to: 32, k: 'stock45' } },
      { d: 'Slow-cooked beef, red wine jus', p: 23 * k, fc: 37, fix: { t: 'Build the jus on a Knorr Brown Onion base', save: 0.8, to: 33, k: 'onion' } },
      { d: 'Wild mushroom & chestnut pithivier', p: 18 * k, fc: 27 },
      { sec: 'Desserts' }, { d: 'Christmas pudding, brandy custard', p: 7.5 * k, fc: 23 }, { d: 'Clementine posset', p: 7.5 * k, fc: 19 },
    ] };
  }

  /* ---------- State ---------- */
  let S, ui, cart = 0;
  const favs = new Set(), added = new Set();
  function fresh(src) {
    const s = SOURCES[src]; s.knownOff = false;
    S = { src, loc: s.loc, locHidden: false, biz: null, covers: null, price: null, foodcost: null, menu: null,
      mains: [], waste: null, extras: [], sittings: null, staples: [], jan: null,
      first: s.known?.first || null, last: s.known?.last || null, contact: s.known?.contact || null, business: null, newsletter: !!s.known, saved: false, detected: false };
    ui = { tuneSkipped: false, scan: 'intro', kind: 'christmas', contactMode: 'email', nudged: false, interacted: false };
  }
  const T = () => TYPES[S.biz] || GENERIC;
  const covers = () => S.covers ?? T().covers;
  const price = () => S.price ?? T().price;
  const foodcost = () => S.foodcost ?? Math.round(price() / 1.2 * 0.33 * 100) / 100;
  const festive = () => covers() * 11;
  const revenue = () => festive() * price();
  const known = () => !!S.biz;
  const num = (k, txt) => `<button class="jx-num ${S[k] != null ? 'is-mine' : ''}" data-k="${k}" aria-label="Change ${k === 'covers' ? 'covers' : 'price'}">${txt}</button>`;

  /* ---------- Article text ---------- */
  function texts() {
    const t = T(), c = covers(), p = price(), mine = known();
    const lead = mine ? `For your ${t.noun}` : `For a typical ${t.noun}`;
    const menuLine = S.menu ? ` Your ${S.menu.count}-dish ${S.menu.kind === 'regular' ? 'menu' : 'Christmas menu'} averages a <b>${S.menu.avgFc}%</b> food cost.` : '';
    return {
      'dek': 'December can deliver a third of your quarter’s takings, but rising costs and agency staff squeeze margins hardest exactly when you’re busiest. Here’s how to make every festive cover count.',
      'intro1': `${mine ? 'Based on' : 'For a typical ' + t.noun + ':'} ${num('covers', c)} covers on Christmas Day at ${num('price', money(p))} a head.${menuLine}`,
      'intro2': 'The catch: your costs climb exactly when you’re busiest.',
      's1t': 'Work backwards from a food cost of 28–30%. Most festive menus creep past that because of one expensive main.',
      's1a': `At ${num('price', money(p))} a head (${money2(p / 1.2)} ex VAT), here’s your budget:`,
      's1b': `${mine ? `For ${t.plural} like yours` : 'For most kitchens'}, that main is ${t.dish}. Cost it first, garnish it last, and keep premium extras (a lobster starter, a cheese course) as paid add-ons rather than included.`,
      's2a': 'Christmas Day is a stamina test. The kitchens that cope best prep a handful of bases ahead (a stock, a gravy, a sauce, a purée) and finish dozens of dishes from them.',
      's2b': S.mains.length ? `For your ${listJoin(S.mains.map(m => MAINS[m][0].toLowerCase()))} mains, prep one base each the day before. On Christmas Day you’re only finishing.` : t.prep,
      's3a': 'December waste hides in garnish, over-ordered veg and the last 20 portions of a dish nobody wants on the 23rd.',
      's3b': `${S.waste ? WASTE[S.waste][1] : 'Price a “chef’s choice” lunch to use up surplus, batch-cook sauces and freeze them in portions, and order fresh produce twice a week rather than once.'}`,
      's4a': 'Your guests are already in a spending mood. The easiest margin is in what they add.',
      's4list': S.extras.length ? '' : `<li>${t.extra}</li><li>A festive brunch on the weekends before Christmas: eggs Benedict, smoked salmon, spiced pancakes</li><li>Pre-ordered drinks packages for parties of eight or more, paid at booking</li>`,
      's5t': 'Map your bookings by the hour, not by the day.',
      's5a': `${c} covers on Christmas Day rarely means ${c} at once: staggered 90-minute sittings let a smaller brigade cook better food.${''}`,
      's6t': 'Supplier prices move in November. Lock in your festive staples now and you know your food cost before the first party books.',
      's6a': cart ? `You have <b>${cart} festive staple${cart > 1 ? 's' : ''}</b> in your basket, ready to order.` : '',
      's7a': 'January is quiet and cash-hungry. Set your Dry January and Veganuary specials now, so the team can trial them on the slow days between Christmas and New Year.',
      's7b': ({ veganuary: `Start with two Veganuary specials. Trial them on about ${Math.max(10, Math.round(c * 0.25))} covers a day between Christmas and New Year, then keep the one your guests order most.`,
        dry: 'For Dry January, put two low and no drinks on at full price and pair them with a set lunch. They carry a better margin than most wines and fill tables on the quietest weeknights.',
        both: `For Dry January, put two low and no drinks on at full price and pair them with a set lunch. For Veganuary, trial the two specials below on about ${Math.max(10, Math.round(c * 0.25))} covers a day.`,
        none: 'If January isn’t for you, use the quiet days for a deep clean, a full stock-take and a menu review while suppliers are quiet too.' }[S.jan] || ''),
    };
  }
  function renderText(flash = true) {
    const tx = texts();
    for (const [k, v] of Object.entries(tx)) {
      const el = document.getElementById('t-' + k); if (!el) continue;
      if (el.dataset.streaming) continue;
      if (el.innerHTML !== v) {
        const had = el.innerHTML !== '';
        el.innerHTML = v;
        if (flash && had) { el.classList.add('is-tuned'); setTimeout(() => el.classList.remove('is-tuned'), 1400); }
      }
    }
    renderRecipes();
  }

  /* ---------- Source modules ---------- */
  function renderSource() {
    const slot = $('#slot-source'); const s = SOURCES[S.src];
    let html = '';
    if (S.src === 'claude') html = `<div class="jx-mod jx-mod--ai jx-tldr" data-cmp="AssistantSummary"><span class="jx-ref"><i></i>Referred by Claude</span>
      <h3>The 30-second version</h3>
      <ul><li>Aim for a 28–30% food cost on your set menu. Fix the priciest main first.</li><li>Prep bases the day before to free up chefs on the day.</li><li>Add paid extras and lock in supplier prices in November.</li></ul>
      <div class="jx-scan__opts"><button class="btn btn-primary" data-go="scan-run">Apply it to my menu · 30 sec</button><button class="jx-link" data-go="s1">Read the full article ↓</button></div></div>
      <div id="slot-scan-top"></div>`;
    if (S.src === 'instagram') html = `<div class="jx-wins" data-cmp="QuickWins">
      ${[['Quick win 1', 'Price for 28–30% food cost', 'Start with your most expensive main.', 'quiz/recipe-sosaties.jpg'], ['Quick win 2', 'Make gravy the day before', 'Frees a burner and a chef on the day.', 'hero/recipe.jpg'], ['Quick win 3', 'Sell the extras', 'Brunch, takeaway roasts, drinks packages.', 'quiz/recipe-watercress.jpg']]
        .map(w => `<div class="jx-win"><img src="${IMG}${w[3]}" alt=""><div><span class="text-overline">${w[0]}</span><b>${w[1]}</b><span class="text-body-sm">${w[2]}</span></div></div>`).join('')}</div>
      <div id="slot-tune-top"></div>`;
    if (S.src === 'newsletter') html = `<div class="jx-mod jx-mod--soft" data-cmp="WelcomeBack" id="welcome"></div>`;
    slot.innerHTML = html;
    if (S.src === 'newsletter') renderWelcome();
  }
  function renderWelcome() {
    const el = $('#welcome'); if (!el) return;
    el.innerHTML = `<div class="jx-welcome"><span class="jx-welcome__av">SO</span><div style="flex:1"><h3>Welcome back, Sam</h3>
      <p>You’re reading from our December newsletter. Tell us what kind of kitchen you run and January’s edition will be written for you.</p>
      ${tuneBody()}</div></div>`;
    bindTune(el);
  }

  /* ---------- Tune ("make this article yours") ---------- */
  function tuneBody() {
    if (!S.biz) return `<div class="jx-chips">${Object.entries(TYPES).map(([k, t]) => `<button class="jx-chip" data-biz="${k}" aria-pressed="false"><img src="${ICON}${t.icon}.svg" alt="">${t.label}</button>`).join('')}</div>`;
    const done = `<div class="jx-done">Rewritten for ${T().plural}: examples, dishes and numbers updated <button class="jx-skip" data-act="change-biz">Change</button></div>`;
    if (S.covers == null) return done + `<div class="jx-q2 jx-reveal"><b>Roughly how many covers on Christmas Day?</b><div class="jx-chips">${[['Under 50', 40], ['50–100', 80], ['100–200', 150], ['200+', 260]].map(c => `<button class="jx-chip" data-cov="${c[1]}">${c[0]}</button>`).join('')}</div></div>`;
    return `<div class="jx-done">Personalised for a ${T().noun} with ~${S.covers} covers on Christmas Day <button class="jx-skip" data-act="change-biz">Change</button></div>`;
  }
  function renderTune() {
    const host = $('#slot-tune'); if (!host) return;
    if (S.biz) {
      host.innerHTML = `<div class="jx-tune-done" data-cmp="ArticleTuner"><div class="jx-done">Written for ${T().plural} <button class="jx-skip" data-act="change-biz">Change</button></div>
        <span>Each section below asks one quick question. Every answer adds to your Christmas plan at the end.</span></div>`;
      return;
    }
    host.innerHTML = `<div class="jx-mod jx-mod--ai" data-cmp="ArticleTuner"><p class="jx-mod__eyebrow text-overline">Make this article yours</p>
      <h3>What kind of kitchen do you run?</h3><p>One tap. We’ll rewrite the examples, dishes and numbers for you. No sign-up.</p>${tuneBody()}</div>`;
    bindTune(host);
  }
  function bindTune(root) {
    $$('[data-biz]', root).forEach(b => b.addEventListener('click', () => { touch(); S.biz = b.dataset.biz; queueWrite('intro'); update(); }));
    $$('[data-cov]', root).forEach(b => b.addEventListener('click', () => { touch(); S.covers = +b.dataset.cov; update(); toast('Numbers updated for your covers'); }));
  }

  /* ---------- Calculator ---------- */
  function renderCalc() {
    const host = $('#slot-calc');
    if (!ui.calcOpen) { host.innerHTML = askHTML('price'); return; }
    host.innerHTML = `<div class="jx-mod" data-cmp="MarginCalculator"><p class="jx-mod__eyebrow text-overline">Interactive · Christmas margin calculator</p>
      <h3>Check your festive numbers</h3><p>${S.menu ? 'Pre-filled from your menu. ' : ''}Move the sliders. Everything in this article updates with you.</p>
      <div class="jx-calc"><div>
        <div class="jx-field"><label>Set menu price per head <b data-o="price"></b></label><input class="jx-range" type="range" data-i="price" min="15" max="90" step="1"></div>
        <div class="jx-field"><label>Food cost per head <small>ingredients only</small><b data-o="foodcost"></b></label><input class="jx-range" type="range" data-i="foodcost" min="3" max="30" step="0.1"></div>
        <div class="jx-field"><label>Covers on Christmas Day <b data-o="covers"></b></label><input class="jx-range" type="range" data-i="covers" min="10" max="400" step="5"></div>
      </div><div class="jx-out"><span class="text-body-xs" style="color:var(--color-mushroom-900)">Food cost</span><div class="jx-out__pct" data-o="pct"></div>
        <div class="jx-bar"><span class="jx-bar__fill"></span><span class="jx-bar__target" title="28–30% target"></span></div><span class="text-fine-print" style="color:var(--color-mushroom-900)">Target zone 28–30%</span>
        <dl><dt>Gross profit per head</dt><dd data-o="gp"></dd><dt>Festive season GP</dt><dd data-o="gpt"></dd></dl><div data-o="verdict" style="margin-top:var(--space-3)"></div></div></div>
      <div class="jx-mod__foot"><span>${S.menu ? `Using your ${S.menu.name} menu.` : 'Using estimates for a ' + T().noun + '.'}</span>${S.menu ? '' : '<button class="btn btn-secondary btn-sm" data-go="scan">Use my real menu instead</button>'}</div></div>`;
    $$('input', host).forEach(r => r.addEventListener('input', () => { touch(); S[r.dataset.i] = +r.value; calcOut(); renderText(false); renderKit(); }));
    calcOut(true);
  }
  function calcOut(setInputs) {
    const host = $('#slot-calc'); if (!$('.jx-calc', host)) return;
    const v = { price: price(), foodcost: foodcost(), covers: covers() };
    $$('input', host).forEach(r => { if (setInputs) r.value = v[r.dataset.i]; r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); });
    const net = v.price / 1.2, pct = v.foodcost / net * 100;
    const o = k => $(`[data-o="${k}"]`, host);
    o('price').textContent = money(v.price); o('foodcost').textContent = money2(v.foodcost); o('covers').textContent = v.covers;
    o('pct').textContent = pct.toFixed(1) + '%'; o('gp').textContent = money2(net - v.foodcost); o('gpt').textContent = money((net - v.foodcost) * v.covers * 11);
    const fill = $('.jx-bar__fill', host); fill.style.width = Math.min(pct / 60 * 100, 100) + '%';
    fill.style.background = pct <= 30 ? 'var(--color-brand-dark)' : 'var(--color-accessible-orange)';
    o('verdict').innerHTML = pct <= 30 ? '<span class="jx-pill jx-pill--ok">On target</span>' : `<span class="jx-pill jx-pill--warn">${(pct - 30).toFixed(1)} pts above target</span>`;
  }

  /* ---------- Section asks ---------- */
  const NUMKEYS = ['price', 'covers', 'sittings'];
  const ASKS = {
    price: { slot: '#slot-calc', n: 1, label: 'Menu price', q: 'What do you charge per head for your Christmas menu?', why: 'we’ll work out your target plate cost',
      opts: [[25, '£25'], [35, '£35'], [45, '£45'], [55, '£55'], [65, '£65'], [80, '£80+']],
      fx: () => `At ${money(price())} a head, keep each plate under <b>${money2(price() / 1.2 * 0.29)}</b> to make. <button class="jx-link" data-act="calc-open">Fine-tune in the calculator</button>` },
    mains: { slot: '#ask-mains', n: 2, label: 'Mains', multi: true, q: 'What are you serving as mains this Christmas?', why: 'we’ll pick bases and recipes for them',
      opts: Object.entries(MAINS).map(([k, v]) => [k, v[0]]), fx: () => 'The recipes below now lead with your mains.' },
    waste: { slot: '#ask-waste', n: 3, label: 'Waste', q: 'Where does most of your waste come from?', why: 'we’ll focus the fix there',
      opts: Object.entries(WASTE).map(([k, v]) => [k, v[0]]), fx: () => 'Your fix is written below and added to your plan.' },
    extras: { slot: '#ask-extras', n: 4, label: 'Extras', multi: true, q: 'Which extras could you run this year?', why: 'we’ll estimate what each is worth to you',
      opts: [['takeaway', 'Takeaway roasts'], ['brunch', 'Festive brunch'], ['drinks', 'Drinks packages'], ['canapes', 'Canapés & late bites']],
      fx: () => `Worth about <b>${money(S.extras.reduce((s, k) => s + extraVal(k), 0))}</b> on top of your set menu.` },
    covers: { slot: '#ask-covers', n: 5, label: 'Covers', q: 'How many covers on Christmas Day?', why: 'quantities and staffing scale to it',
      opts: [[40, 'Under 50'], [80, '50–100'], [150, '100–200'], [260, '200+']],
      q2: { key: 'sittings', q: 'Over how many sittings?', opts: [[1, 'One'], [2, 'Two'], [3, 'Three or more']] },
      fx: () => `Quantities, pack sizes and staffing now use ~${covers()} covers.` },
    staples: { slot: '#ask-staples', n: 6, label: 'Staples', multi: true, q: 'Which staples do you buy for the festive season?', why: 'we’ll size your order before prices move',
      opts: STAPLES.map(s => [s[0], s[1]]),
      fx: () => { const o = stapleOrder(); return `<span class="jx-askc__order">${o.map(x => `${x.n} × ${P[x.k].name.replace('Knorr ', '')}`).join(' · ')}</span> About <b>${money(o.reduce((s, x) => s + x.cost, 0))}</b> for the season. <button class="jx-link" data-act="add-staples">Add all to basket</button>`; } },
    jan: { slot: '#ask-jan', n: 7, label: 'January', q: 'Are you running anything for January?', why: 'we’ll match the specials to it',
      opts: Object.entries(JAN), fx: () => ({ veganuary: 'Two Veganuary specials below, priced for a 28% food cost.', dry: 'Low and no drinks idea added to your plan.', both: 'Veganuary specials below, plus a low and no drinks idea in your plan.', none: 'No January specials. We’ve kept the stock-take tip.' })[S.jan] },
  };
  const answered = k => Array.isArray(S[k]) ? S[k].length > 0 : S[k] != null;
  const answeredCount = () => ['biz', ...Object.keys(ASKS)].filter(answered).length;
  const isOn = (k, v) => Array.isArray(S[k]) ? S[k].includes(v) : S[k] === v;
  const chipsHTML = (k, opts) => `<div class="jx-chips">${opts.map(([v, l]) => `<button class="jx-chip" data-ask="${k}" data-val="${v}" aria-pressed="${isOn(k, NUMKEYS.includes(k) ? +v : v)}">${l}</button>`).join('')}</div>`;
  function askHTML(k) {
    const a = ASKS[k], done = answered(k);
    const alt = k === 'waste' && ui.scan === 'intro' ? `<div class="jx-askc__alt">Want exact numbers? <button class="jx-link" data-act="scan-sample">Scan your menu</button><button class="jx-link" data-act="scan-draft">No menu yet? Draft one →</button></div>` : '';
    return `<div class="jx-askc ${done ? 'is-done' : ''}" data-cmp="SectionAsk">
      <p class="jx-askc__eyebrow">${done ? 'Added to your plan' : `Optional · ${a.why}`}</p>
      <b class="jx-askc__q">${a.q}</b>${chipsHTML(k, a.opts)}
      ${a.q2 && done ? `<b class="jx-askc__q jx-askc__q--2">${a.q2.q}</b>${chipsHTML(a.q2.key, a.q2.opts)}` : ''}
      ${done ? `<p class="jx-askc__fx">${a.fx()}</p>` : ''}${alt}</div>`;
  }
  function renderAsks() { for (const k of Object.keys(ASKS)) { if (k === 'price') continue; const el = $(ASKS[k].slot); if (el) el.innerHTML = askHTML(k); } }
  function answer(k, raw) {
    const v = NUMKEYS.includes(k) ? +raw : raw;
    let removed = false;
    if (Array.isArray(S[k])) { const i = S[k].indexOf(v); if (i < 0) S[k].push(v); else { S[k].splice(i, 1); removed = true; } }
    else S[k] = v;
    queueWrite(SEC_OF[k], ASKS[k]?.multi ? 700 : 0);   // multi-select: wait for the reader to finish tapping
    update();
  }

  /* ---------- Products (add to cart) ---------- */
  function renderProds() {
    $('#slot-prods').innerHTML = `<div class="jx-prods" data-cmp="ProductRow">${T().prods.map(k => { const p = P[k]; return `<div class="jx-prod" data-cmp="ProductTile">
      <div class="jx-prod__img"><img src="${IMG}${p.img}" alt=""><span class="jx-tag">${p.why}</span></div>
      <div class="jx-prod__body"><small>Knorr Professional</small><b>${p.name}</b><span class="text-body-xs" style="color:var(--color-mushroom-900)">${p.pack}</span>
      <div class="jx-prod__foot"><span class="jx-prod__price">${money2(p.price)}</span><button class="jx-add" aria-label="Add ${p.name} to basket">+</button></div></div></div>`; }).join('')}</div>`;
  }

  /* ---------- Menu scan (inline) ---------- */
  function scanHost() { return $('#slot-scan'); }
  function renderScan() { const host = scanHost(); if (host && ui.scan === 'intro') host.innerHTML = ''; }
  async function runScan(menu) {
    touch(); ui.scan = 'running';
    const host = scanHost(); const lines = menu.dishes;
    const steps = menu.draft ? ['Drafting a three-course festive menu', 'Costing at your local prices', 'Checking the margin on every dish', 'Rewriting this article for you']
      : [`Reading ${lines.filter(l => l.d).length} dishes`, 'Recognising ingredients & methods', 'Costing at your local prices', 'Checking the margin on every dish', 'Rewriting this article for you'];
    host.innerHTML = `<div class="jx-mod jx-mod--ai" data-cmp="MenuScan" id="scan"><p class="jx-mod__eyebrow text-overline">${menu.draft ? 'Drafting your menu' : 'Reading your menu'}</p>
      <div class="jx-scan__run"><div class="jx-doc"><div class="jx-doc__beam"></div><p class="jx-doc__name">${menu.name}</p><p class="jx-doc__sub">${ui.kind === 'regular' && !menu.draft ? 'Menu' : 'Christmas menu 2026'}</p>
      ${lines.map(l => l.sec ? `<div class="jx-doc__sec">${l.sec}</div>` : `<div class="jx-doc__line"><span>${l.d}</span><span>${l.p.toFixed(2)}</span></div>`).join('')}</div>
      <ul class="jx-steps">${steps.map(s => `<li><i></i>${s}</li>`).join('')}</ul></div></div>`;
    host.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const lis = $$('.jx-steps li', host), dl = $$('.jx-doc__line', host);
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    for (let i = 0; i < lis.length; i++) {
      lis[i].classList.add('is-active');
      if (i === 0) for (const l of dl) { l.classList.add('is-hit'); await sleep(110); } else await sleep(650);
      lis[i].classList.replace('is-active', 'is-done');
    }
    await sleep(300);
    finishScan(menu);
  }
  function finishScan(menu) {
    const dishes = menu.dishes.filter(d => d.d);
    const avg = Math.round(dishes.reduce((s, d) => s + d.fc, 0) / dishes.length * 10) / 10;
    S.menu = { name: menu.name, count: dishes.length, avgFc: avg, kind: ui.kind, draft: !!menu.draft,
      fixes: dishes.filter(d => d.fix).map(d => ({ d: d.d, fc: d.fc, ...d.fix })) };
    if (!S.biz && menu.biz) { S.biz = menu.biz; S.detected = true; }
    if (!S.business && !menu.draft) S.business = menu.name;
    S.price = menu.setPrice; S.foodcost = Math.round(menu.setPrice / 1.2 * avg / 100 * 100) / 100;
    ui.scan = 'results';
    const fixes = dishes.filter(d => d.fix);
    const uplift = fixes.reduce((s, d) => s + d.fix.save, 0) / fixes.length * festive();
    S.menu.uplift = uplift; S.menu.fixCount = fixes.length;
    const host = scanHost();
    host.innerHTML = `<div class="jx-mod jx-mod--ai jx-reveal" data-cmp="MenuCosting" id="scan">
      <div class="jx-res__head"><div><p class="jx-mod__eyebrow text-overline">${menu.draft ? 'Drafted for you · edit anything' : 'Read from your menu'}</p>
      <h3>${menu.name} · ${ui.kind === 'regular' && !menu.draft ? 'menu' : 'Christmas menu'}</h3></div><span class="jx-tag">Article rewritten for this menu</span></div>
      ${S.detected ? `<div class="jx-detect"><span>Looks like you run a <b>${T().noun}</b>.</span><button class="jx-chip" aria-pressed="true">Yes, that’s right</button><button class="jx-chip" data-act="change-biz">Change</button></div>` : ''}
      ${S.covers == null ? `<div class="jx-detect"><span>Covers on Christmas Day?</span>${[['Under 50', 40], ['50–100', 80], ['100–200', 150], ['200+', 260]].map(c => `<button class="jx-chip" data-cov="${c[1]}">${c[0]}</button>`).join('')}</div>` : ''}
      <table class="jx-table"><thead><tr><th>Dish</th><th class="num">Price</th><th class="num">Food cost</th><th></th></tr></thead><tbody>
      ${dishes.map(d => `<tr><td>${d.d}</td><td class="num">${money2(d.p)}</td><td class="num">${d.fc}%</td><td class="num">${d.fc > 30 ? '<span class="jx-pill jx-pill--warn">Above target</span>' : '<span class="jx-pill jx-pill--ok">On target</span>'}</td></tr>`).join('')}</tbody></table>
      <p class="text-overline" style="margin:var(--space-6) 0 0;color:var(--color-mushroom-900)">${fixes.length} fixes for the dishes above target</p>
      ${fixes.map(d => `<div class="jx-fix"><img src="${IMG}${P[d.fix.k].img}" alt=""><div><b>${d.d}: ${d.fix.t}</b><span>Saves ${money2(d.fix.save)} a plate · food cost ${d.fc}% → ${d.fix.to}%</span></div><button class="btn btn-secondary btn-sm" data-cart="${d.fix.k}">Add to basket</button></div>`).join('')}
      <div id="slot-swaps"></div>
      <div class="jx-uplift"><b>+${money(uplift)}</b><span>extra margin over the festive season if you apply all ${fixes.length} fixes</span></div>
      <div class="jx-mod__foot"><span>We’ve kept this on this device. Save it to get the costed menu as a PDF.</span><button class="btn btn-primary btn-sm" data-go="save">Save my costed menu</button></div></div>`;
    $$('[data-cov]', host).forEach(b => b.addEventListener('click', () => { S.covers = +b.dataset.cov; update(); toast('Numbers updated for your covers'); }));
    update(); toast(menu.draft ? 'Menu drafted and article rewritten' : 'Menu costed and article rewritten');
  }

  /* ---------- Recipes: one base / swaps / January, ranked + scaled for the reader ---------- */
  const qty = (n, u) => u === 'pcs' ? `${Math.round(n)}` : n >= 1000 ? `${(n / 1000).toLocaleString('en-GB', { maximumFractionDigits: 1 })} ${u === 'ml' ? 'L' : 'kg'}` : `${Math.round(n)} ${u}`;
  const rxFc = r => r.pc / (price() / 1.2 * SHARE[r.course]) * 100;
  const fitPill = r => { const f = rxFc(r); return f <= 30 ? `<span class="jx-pill jx-pill--ok">${Math.round(f)}% food cost</span>` : `<span class="jx-pill jx-pill--warn">${Math.round(f)}% food cost</span>`; };
  const packs = (k, perPlate, plates) => Math.max(1, Math.ceil(perPlate * plates / PACK[k]));
  const picked = () => known() ? `your ${T().noun}${S.covers != null ? ` · ~${S.covers} covers` : ''}` : `a typical UK ${T().noun}`;
  const heart = '<svg width="20" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  // Rank: suits this kitchen type first, then cheapest food cost at the reader's price
  const rscore = id => (S.mains.includes(RMAIN[id]) ? 2 : 0) + (R[id].fit.includes(S.biz) ? 1 : 0);
  const rank = ids => ids.slice().sort((a, b) => (rscore(b) - rscore(a)) || (rxFc(R[a]) - rxFc(R[b])));
  function card(id, i) {
    const r = R[id], mine = i === 0 && rscore(id) > 0;
    return `<div class="ufs-tile jx-rcard" data-cmp="RecipeTile">
      <div class="ufs-tile__image"><div class="ufs-tile__image-media" style="background-image:url('${IMG}${r.img}')"></div>
        <button class="ufs-tile__fav ${favs.has(id) ? 'is-active' : ''}" data-fav="${id}" aria-label="Save ${r.t} to your plan" aria-pressed="${favs.has(id)}">${heart}</button></div>
      ${mine ? '<span class="ufs-tile__badge">Top pick</span>' : ''}
      <div class="ufs-tile__content"><div class="ufs-tile__body">
        <h3 class="ufs-tile__title"><button class="jx-rcard__open" data-rx="${id}">${r.t}</button></h3>
        <div class="ufs-tile__meta"><span class="ufs-tile__meta-item">${r.course}</span><span class="ufs-tile__meta-sep">&middot;</span><span class="ufs-tile__meta-item">${r.mins} min</span><span class="ufs-tile__meta-sep">&middot;</span><span class="ufs-tile__meta-item">${r.diet}</span></div>
        <div class="jx-rcard__fit jx-rx-fit"><b>${money2(r.pc)}</b> a plate ${known() || S.price != null ? fitPill(r) : ''}</div>
      </div></div></div>`;
  }
  let rxSig = '';
  function renderRecipes() {
    const fam = (S.mains.length && S.mains.every(m => m === 'fish')) ? 'holl' : (FAMILY[S.biz] || 'stock45'), base = P[fam];
    const ids = rank(Object.keys(R).filter(k => R[k].base === fam && !R[k].jan)).slice(0, 3);
    const perPlate = ids.reduce((s, k) => s + R[k].use, 0) / ids.length, unit = R[ids[0]].ing.find(i => i[3])[2];
    const one = $('#slot-recipes'), jan = $('#slot-january');
    one.innerHTML = `<div class="jx-recipes" data-cmp="RecipeSet">
      <div class="jx-recipes__head"><div><div class="jx-mod__eyebrow text-overline">Recipes · picked for ${picked()}</div>
        <h3>One base, three dishes</h3></div>${known() ? '<button class="jx-skip" data-go="tune">Change</button>' : '<button class="jx-skip" data-go="tune">Personalise</button>'}</div>
      <div class="jx-base jx-rx-fit"><img src="${IMG}${base.img}" alt=""><div><b>${base.name}</b><span>Christmas Day at ~${covers()} covers: about <b>${qty(perPlate * covers(), unit)}</b> for all three dishes · ${packs(fam, perPlate, covers())} × ${base.pack.split(' ·')[0]}</span></div>
        <button class="btn btn-secondary btn-sm" data-cart="${fam}" ${added.has(fam) ? 'disabled' : ''}>${added.has(fam) ? 'Added ✓' : 'Add to basket'}</button></div>
      <div class="jx-recipes__grid">${ids.map(card).join('')}</div>
      ${known() || S.price != null ? `<div class="jx-recipes__note">Food cost is the dish’s share of your ${money(price())} set menu ex VAT: a main counts as half the menu price, a starter a quarter. Tap a recipe to scale it.</div>` : '<div class="jx-recipes__note">Tap a recipe to scale it.</div>'}</div>`;
    const jids = rank(Object.keys(R).filter(k => R[k].jan));
    if (S.jan === 'dry' || S.jan === 'none') { jan.innerHTML = ''; renderSwaps(); rxSig = [S.biz, covers(), price()].join('|'); return; }
    jan.innerHTML = `<div class="jx-recipes jx-recipes--jan" data-cmp="RecipeSet">
      <div class="jx-recipes__head"><div><div class="jx-mod__eyebrow text-overline">Veganuary · trial these on the quiet days</div>
        <h3>Two January specials to test now</h3></div></div>
      <div class="jx-recipes__grid jx-recipes__grid--2">${jids.map(card).join('')}</div>
      <div class="jx-recipes__note jx-rx-fit">Trial on ~${Math.max(10, Math.round(covers() * 0.25))} covers a day between Christmas and New Year. Priced for a 28% food cost: ${jids.map(k => `${R[k].short} at <b>${money(Math.ceil(R[k].pc / 0.28 * 1.2))}</b>`).join(' · ')}.</div></div>`;
    renderSwaps();
    const sig = [S.biz, covers(), price()].join('|');
    if (rxSig && sig !== rxSig) $$('.jx-rx-fit').forEach(e => { e.classList.add('is-tuned'); setTimeout(() => e.classList.remove('is-tuned'), 1400); });
    rxSig = sig;
  }
  function renderSwaps() {
    const host = $('#slot-swaps'); if (!host || !S.menu?.fixes) return;
    const sw = S.menu.fixes.filter(f => SWAP[f.k]).slice(0, 3);
    host.innerHTML = `<p class="text-overline" style="margin:var(--space-6) 0 var(--space-3);color:var(--color-mushroom-900)">Recipes for those dishes</p>
      <div class="jx-swaps">${sw.map(f => { const r = R[SWAP[f.k]]; return `<button class="jx-swap" data-rx="${SWAP[f.k]}" data-cmp="RecipeSwap">
        <img src="${IMG}${r.img}" alt=""><span><small>Instead of your ${f.d.split(',')[0].toLowerCase()} (${f.fc}%)</small><b>${r.t}</b><span class="jx-pill jx-pill--ok">${f.fc}% → ${f.to}% · saves ${money2(f.save)}</span></span></button>`; }).join('')}</div>`;
  }

  /* ---------- Recipe quick view (right drawer / bottom sheet on mobile) ---------- */
  let rxPlates = 0, rxId = null, rxReturn = null;
  function openRx(id, from) {
    rxId = id; rxPlates = covers(); rxReturn = from || null; paintRx();
    $('#jx-rx').classList.add('is-open'); $('#jx-rx-bg').classList.add('is-open'); $('#jx-rx').setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => $('.jx-rx__close')?.focus(), 50);
  }
  function closeRx() {
    const d = $('#jx-rx'); if (!d || !d.classList.contains('is-open')) return;
    d.classList.remove('is-open'); $('#jx-rx-bg').classList.remove('is-open'); d.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = ''; rxReturn?.focus?.();
  }
  function paintRx() {
    const r = R[rxId], k = r.base, b = P[k], n = rxPlates;
    const kn = r.ing.find(i => i[3]);
    $('#jx-rx').innerHTML = `<div class="jx-rx__media" style="background-image:url('${IMG}${r.img}')"><button class="jx-rx__close" data-act="rx-close" aria-label="Close recipe">✕</button></div>
      <div class="jx-rx__body">
        <p class="jx-rx__why"><span>Picked for ${picked()}</span><button class="jx-skip" data-go="tune">Change</button></p>
        <h3 id="jx-rx-title">${r.t}</h3>
        <div class="ufs-tile__meta"><span class="ufs-tile__meta-item">${r.course}</span><span class="ufs-tile__meta-sep">&middot;</span><span class="ufs-tile__meta-item">${r.mins} min</span><span class="ufs-tile__meta-sep">&middot;</span><span class="ufs-tile__meta-item">${r.diet}</span></div>
        <dl class="jx-rx__stats"><div><dt>Cost a plate</dt><dd>${money2(r.pc)}</dd></div><div><dt>At your ${money(price())} menu</dt><dd>${fitPill(r)}</dd></div><div><dt>Make ahead</dt><dd>${r.ahead}</dd></div></dl>
        <div class="jx-rx__scale"><b>Ingredients</b><div class="jx-rx__step" role="group" aria-label="Number of plates">
          <button data-act="rx-minus" aria-label="Fewer plates">−</button><span aria-live="polite"><b>${n}</b> plates</span><button data-act="rx-plus" aria-label="More plates">+</button></div></div>
        <ul class="jx-rx__ing">${r.ing.map(i => i[3] ? `<li class="is-knorr"><img src="${IMG}${P[i[3]].img}" alt=""><span>${i[0]}<small>${packs(i[3], i[1], n)} × ${P[i[3]].pack.split(' ·')[0]} · ${money2(P[i[3]].price)} each</small></span><b>${qty(i[1] * n, i[2])}</b></li>`
          : `<li><span>${i[0]}</span><b>${qty(i[1] * n, i[2])}</b></li>`).join('')}</ul>
        <p class="jx-rx__total">Ingredient cost for ${n} plates: <b>${money(r.pc * n)}</b></p>
        <b class="jx-rx__h">Method</b>
        <ol class="jx-rx__method">${r.steps.map(t => `<li>${t}</li>`).join('')}</ol>
      </div>
      <div class="jx-rx__foot">
        <button class="btn btn-secondary btn-sm jx-rx__save ${favs.has(rxId) ? 'is-active' : ''}" data-fav="${rxId}" aria-pressed="${favs.has(rxId)}">${heart}${favs.has(rxId) ? 'Saved to plan' : 'Save to plan'}</button>
        <button class="btn btn-primary btn-sm" data-cart="${k}" ${added.has(k) ? 'disabled' : ''}>${added.has(k) ? 'Added ✓' : `Add ${b.name.replace('Knorr ', '')}`}</button>
        <a class="jx-link" href="../../../handover/v2/template-recipe-detail.html" target="_blank" rel="noopener">Full recipe ↗</a>
      </div>`;
  }
  function toggleFav(id) {
    const on = !favs.has(id); on ? favs.add(id) : favs.delete(id);
    $$(`[data-fav="${id}"]`).forEach(b => { b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on); const s = $('svg', b); s?.classList.remove('fav-pop'); void s?.offsetWidth; s?.classList.add('fav-pop'); });
    if ($('#jx-rx').classList.contains('is-open')) paintRx();
    if (!S.saved) renderSave();
    toast(on ? `Saved to your Christmas plan · ${favs.size} recipe${favs.size > 1 ? 's' : ''}` : 'Removed from your plan');
  }

  /* ---------- Save plan (identity, then finish account later) ---------- */
  let planSeen = new Set();
  function planHTML() {
    const now = new Set();
    const row = (k, body, go) => { const isNew = !planSeen.has(k); now.add(k); return `<li class="jx-plan__row${isNew ? ' jx-in' : ''}"><span class="jx-plan__k">${k}</span><div>${body}</div>${go ? `<button class="jx-skip" data-go="${go}">Change</button>` : ''}</li>`; };
    const rs = [];
    if (S.biz) rs.push(row('Kitchen', `${T().label}: examples and numbers rewritten for ${T().plural}`, 'tune'));
    if (S.price != null) rs.push(row('Pricing', `Keep plates under <b>${money2(price() / 1.2 * 0.29)}</b> at ${money(price())} a head`, 'slot-calc'));
    const picks = [...new Set([...favs, ...rank(Object.keys(R).filter(k => !R[k].jan && rscore(k) > 0)).slice(0, 3)])];
    if (picks.length) rs.push(row('Recipes', picks.map(id => `<button class="jx-plan__rx" data-rx="${id}">${R[id].t}</button>`).join(''), S.mains.length ? 'ask-mains' : null));
    if (S.waste) rs.push(row('Waste', WASTE[S.waste][1].split(':')[0].split(',')[0] + '.', 'ask-waste'));
    if (S.menu) rs.push(row('Your menu', `${S.menu.count} dishes costed${S.menu.fixCount ? ` · ${S.menu.fixCount} fixes worth <b>+${money(S.menu.uplift)}</b>` : ''}`, 'scan'));
    if (S.extras.length) rs.push(row('Extras', `${S.extras.map(k => EXTRAS[k][0].split(',')[0]).join(' · ')}: about <b>${money(S.extras.reduce((s, k) => s + extraVal(k), 0))}</b> extra`, 'ask-extras'));
    if (S.covers != null) rs.push(row('Staffing', S.sittings ? `~${S.covers} covers over ${S.sittings === 3 ? '3+' : S.sittings} sitting${S.sittings > 1 ? 's' : ''}: <b>${chefs(S.covers / S.sittings)}</b> chefs on the pass` : `~${S.covers} covers on Christmas Day`, 'ask-covers'));
    if (S.staples.length) { const o = stapleOrder(); rs.push(row('Order', `${o.map(x => `${x.n} × ${P[x.k].name.replace('Knorr ', '')}`).join(' · ')}: about <b>${money(o.reduce((s, x) => s + x.cost, 0))}</b> before 18 Dec <button class="jx-link" data-act="add-staples">Add all</button>`, 'ask-staples')); }
    if (S.jan) rs.push(row('January', { veganuary: 'Trial two Veganuary specials between Christmas and New Year', dry: 'Two low and no drinks at full price, paired with a set lunch', both: 'Veganuary specials plus low and no drinks with a set lunch', none: 'Deep clean and stock-take on the quiet days' }[S.jan], 'ask-jan'));
    const todo = Object.entries(ASKS).filter(([k]) => !answered(k));
    return `<p class="jx-mod__eyebrow text-overline">Your Christmas plan · built from ${answeredCount()} of ${Object.keys(ASKS).length + 1} answers</p>
      <h3>Recommendations for ${S.business || (S.biz ? `your ${T().noun}` : 'your kitchen')}</h3>
      <ul class="jx-plan">${(planSeen = now, rs.join(''))}</ul>
      ${todo.length ? `<div class="jx-plan__todo"><span>Sharpen it:</span>${todo.map(([k, a]) => `<button class="jx-chip" data-go="${a.slot.slice(1)}">${a.n} · ${a.label}</button>`).join('')}</div>` : ''}`;
  }
  function renderSave() {
    const host = $('#slot-save');
    if (S.saved) {
      host.innerHTML = `<div class="jx-mod jx-mod--ai jx-reveal" data-cmp="PlanSaved"><p class="jx-mod__eyebrow text-overline">Saved</p><h3>Your Christmas plan is saved, ${S.first}</h3>
        <p>We’ve sent it to ${S.contact}${S.newsletter ? ' and you’ll get festive ideas by email' : ''}. Finish your account to unlock webshop prices and order before the 18 December cut-off.</p>
        <div class="jx-acct">${['Kitchen info', 'Contact details', 'Plan saved', 'Verify business', 'Set password'].map((s, i) => `<div class="${i < 3 ? 'is-done' : ''}">${s}</div>`).join('')}</div>
        <div class="jx-scan__opts"><button class="btn btn-primary" data-act="finish">Finish my account · 2 min</button><button class="btn btn-ghost" data-act="later">Later</button></div></div>`;
      return;
    }
    const n = answeredCount() + (S.menu ? 1 : 0);
    if (!n && !favs.size) {
      host.innerHTML = `<div class="jx-mod jx-mini" data-cmp="YourPlan" id="save"><span class="jx-mini__txt"><b>Your Christmas plan builds here</b><small>Answer any of the quick questions in the article and your recommendations collect here, ready to save.</small></span><button class="btn btn-secondary btn-sm" data-go="tune">Start ↑</button></div>`;
      return;
    }
    const nl = SOURCES[S.src].known && !SOURCES[S.src].knownOff;
    host.innerHTML = `<div class="jx-mod jx-mod--ai" data-cmp="YourPlan" id="save">${planHTML()}
      <div class="jx-plan__save"><b>Save it</b><p>We’ll email your plan as a PDF and remind you before the order cut-off on 18 December. No password needed now.</p></div>
      <form id="save-form" novalidate>
      ${nl ? `<p class="text-body-sm" style="margin:0 0 var(--space-4)">Saving to <b>${S.contact}</b> · <button type="button" class="jx-skip" data-act="not-me">Not you?</button></p>` : `<div class="jx-save__grid">
        <div class="jx-input"><label for="f-first">First name</label><input id="f-first" autocomplete="given-name" value="${S.first || ''}"></div>
        <div class="jx-input"><label for="f-last">Last name</label><input id="f-last" autocomplete="family-name" value="${S.last || ''}"></div>
        <div class="jx-input jx-input--full"><label for="f-contact" style="display:flex">${ui.contactMode === 'email' ? 'Email' : 'Mobile number'}<span class="jx-contact"><button type="button" data-cm="email" aria-pressed="${ui.contactMode === 'email'}">Email</button><button type="button" data-cm="mobile" aria-pressed="${ui.contactMode === 'mobile'}">Mobile</button></span></label><input id="f-contact" type="${ui.contactMode === 'email' ? 'email' : 'tel'}" autocomplete="${ui.contactMode === 'email' ? 'email' : 'tel'}" placeholder="${ui.contactMode === 'email' ? 'you@yourkitchen.co.uk' : '07700 900123'}"></div></div>`}
      <div class="jx-save__grid"><div class="jx-input jx-input--full"><label for="f-biz">Business name</label><input id="f-biz" autocomplete="organization" value="${S.business || ''}" placeholder="e.g. The Copper Pot"></div></div>
      ${nl ? '' : `<label class="jx-check"><input type="checkbox" id="f-nl"><span>Send me festive ideas, recipes and offers by email. Unsubscribe any time.</span></label>`}
      <button class="btn btn-primary" type="submit">Save my plan</button><p class="jx-fine" id="f-err"></p>
      <p class="jx-fine">We use your details to send your plan and, if you choose, our newsletter. Our sales team may get in touch about your account. See our privacy notice.</p></form></div>`;
    $$('[data-cm]', host).forEach(b => b.addEventListener('click', () => { ui.contactMode = b.dataset.cm; renderSave(); }));
    $('#save-form').addEventListener('submit', e => {
      e.preventDefault(); touch();
      if (!nl) {
        const f = $('#f-first').value.trim(), c = $('#f-contact').value.trim();
        if (!f || !c) { $('#f-err').textContent = 'Add your first name and an email or mobile so we can send your plan.'; return; }
        S.first = f; S.last = $('#f-last').value.trim(); S.contact = c; S.newsletter = $('#f-nl').checked;
      }
      S.business = $('#f-biz').value.trim() || S.business; S.saved = true; update(); toast('Plan saved');
    });
  }

  /* ---------- "Your kitchen" rail + mobile sheet ---------- */
  function rows() {
    const r = [{ k: 'biz', l: 'Kitchen type', v: S.biz ? T().label : null, src: S.detected ? 'From menu' : 'You told us', go: 'tune' }];
    const val = {
      price: () => money(S.price), mains: () => S.mains.map(m => MAINS[m][0]).join(', '), waste: () => WASTE[S.waste][0],
      extras: () => `${S.extras.length} picked`, covers: () => `~${S.covers}${S.sittings ? ` · ${S.sittings === 3 ? '3+' : S.sittings} sitting${S.sittings > 1 ? 's' : ''}` : ''}`,
      staples: () => `${S.staples.length} product${S.staples.length > 1 ? 's' : ''}`, jan: () => JAN[S.jan] };
    for (const [k, a] of Object.entries(ASKS)) r.push({ k, l: a.label, v: answered(k) ? val[k]() : null, src: `Section ${a.n}`, go: a.slot.slice(1) });
    r.push({ k: 'menu', l: 'Menu', v: S.menu ? `${S.menu.count} dishes costed` : null, src: S.menu?.draft ? 'Drafted' : 'Scanned', go: 'scan' });
    return r;
  }
  const pct = () => Math.round(rows().filter(r => r.v && r.v !== 'Hidden').length / rows().length * 100);
  let ringN = 0;
  const ring = (size, label) => { const c = 2 * Math.PI * 18, id = 'jxAI' + (++ringN); return `<svg class="jx-ring" viewBox="0 0 44 44" style="width:${size}px;height:${size}px"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF5A00"/><stop offset="1" stop-color="#D536B0"/></linearGradient></defs><circle class="bg" cx="22" cy="22" r="18"/><circle class="fg" cx="22" cy="22" r="18" stroke="url(#${id})" stroke-dasharray="${c}" stroke-dashoffset="${c - c * pct() / 100}"/>${label ? `<text class="pct" x="22" y="22">${pct()}%</text>` : ''}</svg>`; };
  let lastRows = '';
  function kitHTML() {
    const rs = rows();
    return `<div class="jx-kit__head">${ring(44, true)}<div><b>Personalised recommendations</b><span>Based on your business information</span></div></div>
      <ul class="jx-kit__rows">${rs.map(r => `<li class="jx-kit__row" data-row="${r.k}"><div>${r.l}<small>${r.v ? `<span class="src">${r.src}</span>` : 'Not shared yet'}</small></div>
        <div>${r.v ? `<span class="v">${r.v}</span>${r.x ? `<button class="jx-kit__x" data-act="hide-loc" aria-label="Hide location">✕</button>` : ''}` : `<button class="jx-kit__add" data-go="${r.go}">Add</button>`}</div></li>`).join('')}</ul>
      <p class="jx-kit__why">We use this only to tailor what you read and to show relevant products. Nothing is shared until you save your plan. <button class="jx-skip" data-act="reset">Clear all</button></p>`;
  }
  function renderKit() {
    if (!$('#jx-kit')) return;   // side panel removed in this version
    const sig = JSON.stringify(rows().map(r => r.v));
    const prev = lastRows ? JSON.parse(lastRows) : [];
    const on = rows().some(r => r.v); $('#jx-kit').classList.toggle('is-off', !on); $('#jx-kitbar').classList.toggle('is-off', !on); if (!on) closeSheet();
    $('#jx-kit').innerHTML = kitHTML();
    $('#jx-sheet').innerHTML = `<div style="width:40px;height:4px;border-radius:9px;background:var(--color-mushroom-300);margin:0 auto var(--space-5)"></div>` + kitHTML();
    $('#jx-kitbar').innerHTML = `${ring(32)}<b>Your kitchen</b><span>${pct()}% personalised ›</span>`;
    rows().forEach((r, i) => { if (prev.length && r.v && r.v !== prev[i]) $$(`[data-row="${r.k}"]`).forEach(e => e.classList.add('is-new')); });
    lastRows = sig;
    const toc = { s1: 'price', s2: 'mains', s3: 'waste', s4: 'extras', s5: 'covers', s6: 'staples', s7: 'jan' };
    $$('.jx-toc a').forEach(a => a.classList.toggle('is-answered', answered(toc[a.getAttribute('href').slice(1)])));
  }

  /* ---------- Live writing: answering a question writes that part of the article ----------
     Each section shows its heading, a generic teaser line and its question. The body
     (.jx-body) stays hidden until the question is answered, then streams in word by word.
     Answers that change other sections update them silently. */
  const SEC_OF = { biz: 'intro', price: 's1', mains: 's2', waste: 's3', extras: 's4', covers: 's5', sittings: 's5', staples: 's6', jan: 's7' };
  const SEC_KEY = { intro: 'biz', s1: 'price', s2: 'mains', s3: 'waste', s4: 'extras', s5: 'covers', s6: 'staples', s7: 'jan' };
  const revealed = new Set(), pending = new Set(), writeTimer = {}, writeRun = {};
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));

  /* ---------- Section visuals: every answer comes back as a picture first, words second ----------
     Each #viz-* renders from state; [data-count] numbers count up when the block is drawn
     (and tween from old to new when an answer changes). All figures are illustrative. */
  // Modelled share of Christmas Day covers per December day (sums to ~11 = festive()/covers()). Dec 1 2026 = Tuesday.
  const DAYW = Array.from({ length: 31 }, (_, i) => {
    const d = i + 1, dow = (i + 2) % 7;
    if (d === 24) return .6; if (d === 25) return 1; if (d === 26) return .7; if (d === 31) return .6; if (d > 26) return .25;
    return (.15 + .25 * d / 23) * (dow === 5 || dow === 6 ? 1.5 : 1);
  });
  const AGENCY = [88, 86, 88, 90, 91, 93, 94, 92, 90, 92, 96, 100];
  const MONTHS = 'JFMAMJJASOND';
  const saving = () => revenue() / 1.2 * 0.03;
  const fmtN = n => Math.round(n).toLocaleString('en-GB');
  const FMT = { n: fmtN, m: n => money(n), m2: n => money2(n), p: n => Math.round(n) + '%' };
  const cnt = (k, v, f = 'n', cls = '') => `<span class="${cls}" data-count="${k}" data-to="${v}" data-f="${f}">${FMT[f](v)}</span>`;
  const ico = (name, cls = '', style = '') => `<img class="jx-ico ${cls}" src="${ICON}${name}.svg" alt=""${style ? ` style="${style}"` : ''}>`;
  // Base → dishes it feeds (section 2)
  const FLOW = { turkey: ['poultry', 'Chicken stock', ['Turkey gravy', 'Chestnut soup', 'Stuffing']],
    beef: ['beef', 'Brown onion jus', ['Braise jus', 'French onion soup', 'Cottage pie']],
    fish: ['seafood', 'Hollandaise', ['Salmon sauce', 'Eggs Benedict', 'Glazed greens']],
    veggie: ['vegan', 'Mushroom & chestnut broth', ['Vegan gravy', 'Broth starter', 'Risotto base']] };
  // Typical split of the 18% (section 3), in cells of a 10×10 waffle
  const WCELLS = [['garnish', 5], ['veg', 7], ['portions', 6]];
  const cutoffDays = () => { const now = new Date(), cut = new Date(now.getFullYear(), 11, 18); return Math.max(0, Math.ceil((cut - now) / 864e5)); };

  const VIZ = {
    'viz-stats': () => [['festive', festive(), 'n', 'festive covers', 'across December'], ['sales', revenue(), 'm', 'in festive sales', 'at your set-menu price'], ['save', saving(), 'm', 'back in your pocket', 'if you shave 3 pts off food cost']]
      .map(([k, v, f, l, s]) => `<div class="jx-kpi jx-kpi--${k}">${cnt(k, v, f, 'jx-kpi__v')}<span class="jx-kpi__l">${l}</span><small>${s}</small></div>`).join(''),

    'viz-season': () => { const c = covers(); return `<figcaption class="jx-viz__t">Your December, day by day <small>Estimated covers</small></figcaption>
      <div class="jx-season__plot">${DAYW.map((w, i) => `<span class="jx-season__bar${i === 24 ? ' is-peak' : ''}${i === 17 ? ' is-cut' : ''}" style="--h:${(w * 100).toFixed(1)}%;--i:${i}"><i></i><em class="jx-tip">${i + 1} Dec · ~${fmtN(w * c)} covers</em></span>`).join('')}
        <span class="jx-season__peak"><b>25 Dec</b> ${fmtN(c)} covers</span></div>
      <div class="jx-season__axis"><span style="--d:0">1 Dec</span><span style="--d:17" class="is-cut">18 · order cut-off</span><span style="--d:30">31</span></div>`; },

    'viz-cost': () => `<div class="jx-costc"><p class="jx-viz__t">Food costs</p>
        <div class="jx-costc__rows"><div class="jx-hbar"><span>Last year</span><i style="--w:${(100 / 106 * 100).toFixed(1)}%"></i></div>
        <div class="jx-hbar is-hot"><span>This year</span><i style="--w:100%"></i></div></div>
        <p class="jx-costc__v"><b>+6%</b> on last year</p></div>
      <div class="jx-costc"><p class="jx-viz__t">Agency chef rates</p>
        <div class="jx-cols">${AGENCY.map((v, i) => `<span class="${i === 11 ? 'is-hot' : ''}" style="--h:${(v - 70) / 30 * 100}%;--i:${i}"><i></i><em>${MONTHS[i]}</em></span>`).join('')}</div>
        <p class="jx-costc__v"><b>Dec</b> priciest month of the year</p></div>`,

    // 1 · Price → where each £ goes + plate budget per course
    'viz-price': () => { const p = price(), ex = p / 1.2, vat = p - ex, food = ex * 0.29, rest = ex - food;
      const parts = [['VAT', vat, ''], ['Ingredients (29%)', food, 'is-hot'], ['Staff, overheads & margin', rest, 'is-dark']];
      return `<div class="jx-vcard">
        <div class="jx-pricev__kpi">${cnt('plate', food, 'm2', 'jx-big')}<span>max ingredient cost per head, all three courses</span></div>
        <p class="jx-viz__t">Where every ${money(p)} goes</p>
        <div class="jx-split">${parts.map(([l, v, c], i) => `<i class="${c}" style="--w:${(v / p * 100).toFixed(2)}%;--i:${i}"></i>`).join('')}</div>
        <ul class="jx-legend">${parts.map(([l, v, c]) => `<li class="${c}"><i></i><b>${money2(v)}</b><span>${l}</span></li>`).join('')}</ul>
        <p class="jx-viz__t jx-viz__t--gap">Your ingredient budget per course</p>
        <div class="jx-plates">${[['Starter', .25], ['Main', .5], ['Dessert', .25]].map(([c, s], i) => `<div class="jx-st jx-plate${i === 1 ? ' is-main' : ''}" style="--i:${i}"><span class="jx-plate__disc"><b>${money2(food * s)}</b></span><em>${c}</em></div>`).join('')}</div>
      </div>`; },

    // 2 · Mains → base-to-dishes flow
    'viz-mains': () => { const ms = S.mains.length ? S.mains : ['turkey'];
      return `<div class="jx-vcard">
        <div class="jx-flowkpi"><div>${cnt('bases', ms.length, 'n', 'jx-big')}<span>base${ms.length > 1 ? 's' : ''} prepped on 24 Dec</span></div><b class="jx-flowkpi__arrow" aria-hidden="true">→</b><div>${cnt('dishes', ms.length * 3, 'n', 'jx-big')}<span>dishes finished on the day</span></div></div>
        <div class="jx-flow">${ms.map((m, r) => { const [icon, base, dishes] = FLOW[m]; return `<div class="jx-flow__row" style="--r:${r}">
          <div class="jx-flow__base">${ico(icon, 'jx-ico--inv')}<span><small>${MAINS[m][0]}</small><b>${base}</b></span></div>
          <div class="jx-flow__wires" aria-hidden="true"><i></i><i></i><i></i></div>
          <ul class="jx-flow__dishes">${dishes.map((d, i) => `<li class="jx-st" style="--i:${i}">${d}</li>`).join('')}</ul></div>`; }).join('')}</div>
      </div>`; },

    // 3 · Waste → waffle of the 18%, your biggest source highlighted
    'viz-waste': () => { const sel = S.waste, cells = []; WCELLS.forEach(([k, n]) => { for (let j = 0; j < n; j++) cells.push(k); });
      while (cells.length < 100) cells.push('');
      return `<div class="jx-vcard jx-wastev">
        <div class="jx-waffle" role="img" aria-label="18 in every 100 portions bought are thrown away">${cells.map((k, i) => `<i class="${k ? 'is-w' : ''}${k && k === sel ? ' is-hot' : ''}" style="--i:${i}"></i>`).join('')}</div>
        <div class="jx-wastev__side">
          <p class="jx-wastev__big"><span class="jx-big">18</span><span>in every 100 portions bought by UK hospitality end up in the bin <em>(WRAP, 2025)</em></span></p>
          <ul class="jx-legend jx-legend--col">${WCELLS.map(([k, n]) => `<li class="${k === sel ? 'is-hot' : 'is-dark'}"><i></i><b>${n}</b><span>${WASTE[k][0]}${k === sel ? ' · yours' : ''}</span></li>`).join('')}</ul>
          <div class="jx-wastev__save">${cnt('wsave', festive() * foodcost() * 0.05, 'm', 'jx-big')}<span>saved over the season with a 5% cut</span></div>
        </div>
      </div>`; },

    // 4 · Extras → till receipt + uplift column
    'viz-extras': () => { const ks = S.extras.length ? S.extras : []; if (!ks.length) return '';
      const rows = ks.map(k => { const x = EXTRAS[k], n = Math.round(x[1]()); return { l: x[0], n, each: x[2], u: x[3], v: extraVal(k) }; });
      const tot = rows.reduce((s, r) => s + r.v, 0), base = revenue(), pct = tot / base * 100;
      return `<div class="jx-extrasv">
        <div class="jx-receipt"><p class="jx-receipt__h">Festive extras · your ${T().noun}</p>
          ${rows.map((r, i) => `<div class="jx-receipt__row jx-st" style="--i:${i}"><span><b>${r.l}</b><small>${fmtN(r.n)} ${r.u} × ${money(r.each)}</small></span><em>${money(r.v)}</em></div>`).join('')}
          <div class="jx-receipt__tot"><span>Extra this season</span>${cnt('xtot', tot, 'm')}</div></div>
        <div class="jx-xup"><div class="jx-xup__col"><i class="is-x" style="--h:${Math.min(60, Math.max(8, pct * 3)).toFixed(1)}%"><b>+${cnt('xpct', pct, 'p')}</b></i><i class="is-base"><b>Set menu<br>${money(base)}</b></i></div>
          <p>on top of your set-menu sales</p></div>
      </div>`; },

    // 5 · Covers & sittings → service timeline + chefs on the pass
    'viz-staff': () => { const c = covers(), s = S.sittings || 1, alt = s === 1 ? 2 : 1, per = Math.ceil(c / s);
      const hats = (n, cls) => Array.from({ length: n }, (_, i) => ico('chef', `jx-hat ${cls}`, `--i:${i}`)).join('');
      return `<div class="jx-vcard">
        <p class="jx-viz__t">Christmas Day service <small>${s} sitting${s > 1 ? 's' : ''} · ${c} covers</small></p>
        <div class="jx-service"><div class="jx-service__track">${Array.from({ length: s }, (_, i) => `<div class="jx-service__blk jx-st" style="--x:${(i * 2) / 7 * 100}%;--i:${i}"><b>${per}</b><span>plates</span></div>`).join('')}</div>
          <div class="jx-service__axis">${[12, 13, 14, 15, 16, 17, 18, 19].map((h, i) => `<span style="left:${i / 7 * 100}%">${h}:00</span>`).join('')}</div></div>
        <div class="jx-hats">
          <div class="jx-hats__row is-you"><span class="jx-hats__l">${cnt('chefs', chefs(per), 'n', 'jx-big')}<small>chefs on the pass</small></span><span class="jx-hats__icons">${hats(chefs(per), 'is-hot')}</span></div>
          <div class="jx-hats__row"><span class="jx-hats__l"><b>${chefs(c / alt)}</b><small>with ${alt} sitting${alt > 1 ? 's' : ''}</small></span><span class="jx-hats__icons">${hats(chefs(c / alt), '')}</span></div>
        </div>
      </div>`; },

    // 6 · Staples → countdown to the cut-off + order sized in packs
    'viz-staples': () => { if (!S.staples.length) return ''; const ord = stapleOrder(), tot = ord.reduce((s, o) => s + o.cost, 0), d = cutoffDays(), R0 = 34, C0 = 2 * Math.PI * R0;
      return `<div class="jx-vcard">
        <div class="jx-lock">
          <div class="jx-cd"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="${R0}" class="jx-cd__bg"/><circle cx="40" cy="40" r="${R0}" class="jx-cd__fg" style="--c:${C0};--o:${C0 * (1 - Math.min(1, d / 30))}"/></svg>
            <span>${d ? `<b>${d}</b><small>day${d > 1 ? 's' : ''} left</small>` : '<b>Today</b>'}</span></div>
          <div><p class="jx-viz__t">Order by 18 December</p><div>${cnt('stot', tot, 'm', 'jx-big')}</div><span class="jx-lock__l">for ~${fmtN(festive())} festive covers, locked at today’s prices</span></div>
        </div>
        <div class="jx-packs">${ord.map((o, i) => `<div class="jx-pack jx-st" style="--i:${i}"><img src="${IMG}${P[o.k].img}" alt=""><b class="jx-pack__n">×${o.n}</b><span>${STAPLES.find(x => x[0] === o.k)[1]}</span><small>${money(o.cost)}</small></div>`).join('')}</div>
      </div>`; },

    // 7 · January → a different picture per answer
    'viz-jan': () => { const j = S.jan, c = covers(), trial = Math.max(10, Math.round(c * 0.25)); if (!j) return '';
      const cal = `<div class="jx-vcard"><p class="jx-viz__t">Your Veganuary trial <small>between Christmas and New Year</small></p>
        <div class="jx-trial">${[27, 28, 29, 30, 31].map((d, i) => `<div class="jx-trial__d jx-st" style="--i:${i}"><small>${d} Dec</small><b>~${trial}</b><span>covers</span></div>`).join('')}
          <div class="jx-trial__d is-jan jx-st" style="--i:5">${ico('vegan', 'jx-ico--inv')}<b>January</b><span>keep the winner</span></div></div></div>`;
      const gp = `<div class="jx-vcard"><p class="jx-viz__t">Margin per drink <small>Typical gross profit, estimated</small></p>
        ${[['Low & no cocktail', 78, 'is-hot'], ['House wine', 65, ''], ['Draught beer', 58, '']].map(([l, v, cl], i) => `<div class="jx-gp jx-st ${cl}" style="--i:${i}"><span>${l}</span><i style="--w:${v}%"></i><b>${v}%</b></div>`).join('')}</div>`;
      const off = `<div class="jx-todo">${[['sprinkle', 'Deep clean', '27 Dec'], ['products', 'Full stock-take', '29 Dec'], ['menu', 'Menu review', '2 Jan']].map(([ic, l, d], i) => `<div class="jx-todo__t jx-st" style="--i:${i}">${ico(ic)}<b>${l}</b><small>${d}</small></div>`).join('')}</div>`;
      return { veganuary: cal, dry: gp, both: cal + gp, none: off }[j]; },
  };
  function countTo(el, to, fmt, dur = 900) {
    cancelAnimationFrame(el._raf); clearTimeout(el._end);
    const from = Number(el.dataset.v || 0); el.dataset.v = to;
    if (calm || from === to) { el.textContent = fmt(to); return; }
    const t0 = performance.now();
    const step = now => { const k = Math.max(0, Math.min(1, (now - t0) / dur)), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(from + (to - from) * e); if (k < 1) el._raf = requestAnimationFrame(step); };
    el._raf = requestAnimationFrame(step);
    el._end = setTimeout(() => { cancelAnimationFrame(el._raf); el.textContent = fmt(to); }, dur + 80);
  }
  function runCounts(el, prev = {}) {
    const vals = {};
    $$('[data-count]', el).forEach((c, i) => { const k = c.dataset.count, to = +c.dataset.to; vals[k] = to;
      c.dataset.v = prev[k] ?? 0; c.textContent = FMT[c.dataset.f](+c.dataset.v);
      setTimeout(() => countTo(c, to, FMT[c.dataset.f]), calm || k in prev ? 0 : i * 180); });
    el._vals = vals;
  }
  function renderViz() {
    for (const [id, fn] of Object.entries(VIZ)) {
      const el = document.getElementById(id); if (!el) continue;
      const html = fn(); if (el._html === html) continue; el._html = html;
      el.innerHTML = html;
      if (el.classList.contains('is-drawn')) runCounts(el, el._vals);
      else $$('[data-count]', el).forEach(c => { c.dataset.v = 0; c.textContent = FMT[c.dataset.f](0); });
    }
  }
  function drawViz(el) { if (el.classList.contains('is-drawn')) return; void el.offsetWidth; el.classList.add('is-drawn'); runCounts(el); }
  // Bodies answered some other way (deep link, menu scan, tappable numbers) just appear
  function syncBodies() {
    $$('.jx-body').forEach(b => {
      const sec = b.dataset.sec;
      if (!answered(SEC_KEY[sec])) { if (!pending.has(sec)) { b.hidden = true; revealed.delete(sec); $$('[data-viz]', b).forEach(v => v.classList.remove('is-drawn')); } return; }
      if (!pending.has(sec) && !revealed.has(sec)) { b.hidden = false; revealed.add(sec); $$('[data-viz]', b).forEach(drawViz); }
    });
  }
  function queueWrite(sec, delay = 0) {
    pending.add(sec); clearTimeout(writeTimer[sec]);
    writeTimer[sec] = setTimeout(() => writeSection(sec), delay);
  }
  async function writeSection(sec) {
    const body = $(`.jx-body[data-sec="${sec}"]`); if (!body) return;
    const run = writeRun[sec] = (writeRun[sec] || 0) + 1, stale = () => writeRun[sec] !== run;
    pending.delete(sec);
    if (!answered(SEC_KEY[sec])) { body.hidden = true; revealed.delete(sec); return; }
    const first = !revealed.has(sec); revealed.add(sec);
    const kids = [...body.children].filter(k => !k.classList.contains('jx-writing'));
    if (first) kids.forEach(k => k.classList.add('jx-pre'));
    body.hidden = false;
    $$('.jx-writing', body).forEach(l => l.remove());
    const label = document.createElement('p'); label.className = 'jx-writing';
    label.innerHTML = `Writing for ${S.biz ? `your ${T().noun}` : 'you'}…`;
    body.prepend(label);
    await wait(650);
    label.remove(); if (stale()) return;
    for (const k of kids) {
      if (stale()) return;
      const isText = /^t-/.test(k.id || '');
      if (isText) { k.classList.remove('jx-pre'); await stream(k, stale); }
      else if (first) { k.classList.remove('jx-pre'); k.classList.add('jx-in'); if (k.hasAttribute('data-viz')) { await wait(120); drawViz(k); await wait(900); } else await wait(200); }
    }
  }
  async function stream(el, stale) {
    const html = texts()[el.id.slice(2)] ?? el.innerHTML;
    if (!html.trim()) { el.innerHTML = ''; return; }
    el.dataset.streaming = '1'; el.innerHTML = html;
    const words = [], walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) return frag.append(part);
        const w = document.createElement('span'); w.className = 'jx-w'; w.textContent = part;
        if (n.parentElement.closest('b, .jx-num')) w.classList.add('is-key');   // personalised numbers light up as they land
        frag.append(w); words.push(w);
      });
      n.replaceWith(frag);
    });
    const caret = document.createElement('span'); caret.className = 'jx-caret'; caret.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < words.length && !stale();) {
      for (let j = 1 + Math.floor(Math.random() * 3); j > 0 && i < words.length; j--, i++) { words[i].classList.add('on'); words[i].closest('.jx-tag, .jx-num')?.classList.add('is-on'); words[i].after(caret); }
      await wait(35 + Math.random() * 45);
    }
    caret.remove(); delete el.dataset.streaming;
    if (stale()) { el.innerHTML = html; return; }
    // Swap back to clean markup once the highlights have faded (keeps tappable numbers working)
    setTimeout(() => { if (!el.dataset.streaming) { const v = texts()[el.id.slice(2)]; if (v != null) el.innerHTML = v; } }, calm ? 0 : 1500);
  }

  /* ---------- Shared ---------- */
  function update() { renderText(false); renderTune(); renderCalc(); renderAsks(); renderScan(); renderSave(); renderKit(); setCart(); renderViz(); syncBodies(); }
  function touch() { ui.interacted = true; }
  function toast(t) { const el = $('#jx-toast'); el.textContent = t; el.classList.add('is-on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('is-on'), 2400); }
  function setCart() { $$('.ufs-nav__badge').forEach(b => { b.textContent = cart; b.style.display = cart ? '' : 'none'; }); }
  function go(target) {
    closeSheet(); closeRx();
    const map = { calc: '#slot-calc', scan: () => $('#scan') || $('#ask-waste'), save: '#slot-save', tune: '#slot-tune', s1: '#s1' };
    if (target === 'scan-run') { const h = scanHost(); h.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (ui.scan === 'intro') setTimeout(() => runScan(RED_LION), 500); return; }
    if (target === 'tune' && ui.tuneSkipped) { ui.tuneSkipped = false; renderTune(); }
    const m = /^(ask-|slot-)/.test(target) ? '#' + target : map[target]; const el = typeof m === 'function' ? m() : $(m);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: target === 's1' ? 'start' : 'center' });
  }
  function popNum(btn) {
    $$('.jx-pop').forEach(p => p.remove());
    const k = btn.dataset.k, r = btn.getBoundingClientRect();
    const pop = document.createElement('div'); pop.className = 'jx-pop';
    pop.style.left = Math.min(window.scrollX + r.left, window.scrollX + innerWidth - 300) + 'px'; pop.style.top = (window.scrollY + r.bottom + 8) + 'px';
    // Tappable numbers open a live slider; the article rewrites as you drag
    const cfg = {
      covers: { intro: 'This article assumes a typical kitchen. Slide to your own covers:', label: 'Covers on Christmas Day', min: 10, max: 400, step: 5, v: covers(), fmt: n => n, lo: '10', hi: '400+', toast: 'Article updated with your covers' },
      price:  { intro: 'Slide to your own set menu price:', label: 'Set menu price per head', min: 15, max: 90, step: 1, v: price(), fmt: n => money(n), lo: '£15', hi: '£90', toast: 'Article updated with your price' },
    }[k];
    const v0 = Math.min(cfg.max, Math.max(cfg.min, cfg.v));
    pop.innerHTML = `<p>${cfg.intro}</p>
      <div class="jx-field jx-pop__field"><label for="pop-in">${cfg.label} <b data-o="pop">${cfg.fmt(v0)}</b></label>
      <input id="pop-in" class="jx-range" type="range" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}" value="${v0}">
      <div class="jx-pop__scale"><span>${cfg.lo}</span><span>${cfg.hi}</span></div></div>`;
    document.body.appendChild(pop);
    const rg = $('input', pop), out = $('[data-o="pop"]', pop);
    const paint = () => rg.style.setProperty('--p', ((rg.value - rg.min) / (rg.max - rg.min) * 100) + '%');
    paint(); rg.focus();
    rg.addEventListener('input', () => { S[k] = +rg.value; out.textContent = cfg.fmt(+rg.value); paint(); touch(); renderText(false); });
    rg.addEventListener('change', () => { update(); toast(cfg.toast); });
    rg.addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'Enter') pop.remove(); });
  }
  const sheet = () => $('#jx-sheet');
  function openSheet() { if (!sheet()) return; sheet().classList.add('is-open'); $('#jx-sheet-bg').classList.add('is-open'); }
  function closeSheet() { if (!sheet()) return; sheet().classList.remove('is-open'); $('#jx-sheet-bg').classList.remove('is-open'); }

  // global delegation
  document.addEventListener('click', e => {
    const ak = e.target.closest('[data-ask]'); if (ak) { touch(); return answer(ak.dataset.ask, ak.dataset.val); }
    const fv = e.target.closest('[data-fav]'); if (fv) { e.preventDefault(); e.stopPropagation(); return toggleFav(fv.dataset.fav); }
    const rx = e.target.closest('[data-rx]'); if (rx) { touch(); return openRx(rx.dataset.rx, rx); }
    const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); return go(g.dataset.go); }
    const n = e.target.closest('.jx-num:not(.jx-num--sample)'); if (n) return popNum(n);
    if (!e.target.closest('.jx-pop')) $$('.jx-pop').forEach(p => p.remove());
    const a = e.target.closest('[data-act]'); if (a) {
      const act = a.dataset.act;
      if (act === 'rx-close') return closeRx();
      if (act === 'calc-open') { ui.calcOpen = true; return renderCalc(); }
      if (act === 'scan-sample') return runScan(RED_LION);
      if (act === 'scan-draft') return runScan(draftMenu(T()));
      if (act === 'add-staples') { stapleOrder().forEach(o => { if (!added.has(o.k)) { added.add(o.k); cart++; } }); update(); return toast('Staples added to basket'); }
      if (act === 'rx-minus' || act === 'rx-plus') { rxPlates = Math.max(10, Math.min(1000, rxPlates + (act === 'rx-plus' ? 10 : -10))); return paintRx(); }
      if (act === 'skip') { ui.tuneSkipped = true; renderTune(); }
      if (act === 'unskip') { ui.tuneSkipped = false; renderTune(); }
      if (act === 'change-biz') { S.biz = null; S.detected = false; update(); go('tune'); }
      if (act === 'hide-loc') { S.locHidden = true; renderKit(); toast('Location hidden'); }
      if (act === 'reset') { setSource(S.src); toast('Cleared. Nothing about you is stored.'); }
      if (act === 'finish') toast('Next step: business verification & password (next prototype)');
      if (act === 'later') toast('No problem. Your plan stays saved.');
      if (act === 'not-me') { SOURCES[S.src].knownOff = true; S.first = S.last = S.contact = null; renderSave(); }
      return;
    }
    const add = e.target.closest('.jx-add, [data-cart]'); if (add) {
      if (add.classList.contains('is-added')) return;
      if (add.disabled) return;
      cart++; setCart(); add.classList.add('is-added'); if (add.classList.contains('jx-add')) add.textContent = '✓'; else add.textContent = 'Added ✓';
      if (add.dataset.cart) { added.add(add.dataset.cart); if ($('#jx-rx').classList.contains('is-open')) paintRx(); }
      renderText(false); toast('Added to basket');
    }
  });
  $('#jx-kitbar')?.addEventListener('click', openSheet);
  $('#jx-sheet-bg')?.addEventListener('click', closeSheet);
  $('#jx-rx-bg').addEventListener('click', closeRx);
  addEventListener('keydown', e => { if (e.key === 'Escape') closeRx(); });

  /* ---------- Interactive numbers: Overlap hero + Nudge variant (fixed; body[data-num="nudge"] set in build.py) ---------- */


  /* ---------- Reading progress, TOC, behaviour-based nudges ---------- */
  const tocLinks = $$('.jx-toc a');
  addEventListener('scroll', () => {
    const a = $('#article'), r = a.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * 0.2)));
    $('#jx-progress').style.width = (p * 100) + '%';
    let cur = null; tocLinks.forEach(l => { const s = $(l.getAttribute('href')); if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = l; });
    tocLinks.forEach(l => l.classList.toggle('is-on', l === cur));
  }, { passive: true });

  /* ---------- Visit setup (arrived from Google) ---------- */
  function setSource(src) {
    fresh(src); cart = 0; favs.clear(); added.clear(); closeRx();
    renderSource(); $$('.jx-p').forEach(e => e.innerHTML = ''); update();
    scrollTo({ top: 0 });
  }
  // Deep links for presenting / QA: ?biz=pub&covers=80&scan=sample|draft&saved=1&at=scan&rx=turkey
  const q = new URLSearchParams(location.search);
  setSource('google');
  if (TYPES[q.get('biz')]) S.biz = q.get('biz');
  if (+q.get('covers')) S.covers = +q.get('covers');
  if (q.get('biz') || q.get('covers')) update();
  // Section answers for QA: ?price=45&mains=turkey,beef&waste=veg&extras=takeaway,drinks&sittings=2&staples=stock45,mash&jan=veganuary
  let qa = false;
  ['price', 'mains', 'waste', 'extras', 'sittings', 'staples', 'jan'].forEach(k => { const v = q.get(k); if (!v) return; qa = true; S[k] = Array.isArray(S[k]) ? v.split(',') : NUMKEYS.includes(k) ? +v : v; });
  if (qa) update();
  if (q.get('scan') === 'sample') finishScan(RED_LION);
  if (q.get('scan') === 'draft') finishScan(draftMenu(T()));
  if (q.get('saved')) { S.first = S.first || 'Alex'; S.last = S.last || 'Morgan'; S.contact = S.contact || 'alex@theredlion.co.uk'; S.saved = true; update(); }
  if (q.get('at')) setTimeout(() => go(q.get('at')), 300);
  if (R[q.get('rx')]) setTimeout(() => openRx(q.get('rx')), 400);
})();
