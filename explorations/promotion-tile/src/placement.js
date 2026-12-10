/* Promotion tiles are spliced into the rendered product grid at fixed
   1-based slots (from the CMS), after the product tiles are built, so they
   survive every re-render (sort, filter, tile concept switch). */
var PROMO_TILES = [
  { slot: 3,  html: '<a class="ufs-promotion-tile ufs-promotion-tile--light" href="/…">…</a>' },
  { slot: 6,  html: '<a class="ufs-promotion-tile ufs-promotion-tile--dark ufs-promotion-tile--headline" href="/…">…</a>' },
  { slot: 10, html: '<a class="ufs-promotion-tile ufs-promotion-tile--image-only" href="/…">…</a>' }
];
function withPromos(tiles) {
  // Ascending slots: each splice accounts for the promos already placed
  PROMO_TILES.forEach(function (t) { tiles.splice(Math.min(t.slot - 1, tiles.length), 0, t.html); });
  return tiles;
}
function renderGrid() {
  document.getElementById('grid').innerHTML = withPromos(PRODUCTS.map(productTileHTML)).join('');
}
