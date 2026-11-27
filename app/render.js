// Rendering: deal cards, the best-deals strip and the detail view.
// All markup is built from the deal data in deals.js; nothing is fetched.

import { discountPct, savedAmount, verdictFor } from "./verdict.js";

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function cardHtml(d) {
  const pct = discountPct(d);
  const v = verdictFor(d);
  const saved = savedAmount(d);
  return (
    '<article class="card" data-id="' + esc(d.id) + '">' +
    '<div class="card-top"><span class="store">' + esc(d.store) + '</span>' +
    '<span class="verdict verdict-' + v.tier + '" title="Is it really a deal? ' + esc(v.label) + '">' + esc(v.label) + '</span></div>' +
    '<h3 class="card-title"><a href="#/deal/' + esc(d.id) + '">' + esc(d.product) + '</a></h3>' +
    '<p class="card-cat">' + esc(d.category) + (d.condition ? " · " + esc(d.condition) : "") + '</p>' +
    '<div class="prices"><span class="sale">' + money(d.sale) + '</span>' +
    '<span class="usual"><s>' + money(d.usual) + '</s></span>' +
    '<span class="pct">−' + pct + '%</span></div>' +
    '<p class="saved">You save ' + money(saved) + '</p>' +
    '<p class="checked">Checked ' + esc(d.checkedAt) + ' · ' + esc(d.source) + '</p>' +
    '<a class="shop" href="' + esc(d.url) + '" target="_blank" rel="noopener">Shop at ' + esc(d.store) + ' ↗</a>' +
    "</article>"
  );
}

export function gridHtml(deals) {
  if (!deals.length) {
    return '<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>';
  }
  return deals.map(cardHtml).join("");
}

export function stripHtml(deals) {
  const top = deals.slice(0, 3);
  return top
    .map((d, i) => {
      const pct = discountPct(d);
      return (
        '<a class="strip-item" href="#/deal/' + esc(d.id) + '">' +
        '<span class="strip-rank">#' + (i + 1) + '</span>' +
        '<span class="strip-name">' + esc(d.product) + '</span>' +
        '<span class="strip-price">' + money(d.sale) + ' <s>' + money(d.usual) + '</s> <b>−' + pct + '%</b></span>' +
        '<span class="strip-store">' + esc(d.store) + '</span>' +
        "</a>"
      );
    })
    .join("");
}

export function detailHtml(d) {
  const pct = discountPct(d);
  const v = verdictFor(d);
  const saved = savedAmount(d);
  return (
    '<div class="detail">' +
    '<p class="back"><a href="#/">← All deals</a></p>' +
    '<div class="detail-top"><span class="store">' + esc(d.store) + '</span>' +
    '<span class="verdict verdict-' + v.tier + '">' + esc(v.label) + '</span></div>' +
    '<h2>' + esc(d.product) + '</h2>' +
    '<p class="card-cat">' + esc(d.category) + (d.condition ? " · " + esc(d.condition) : "") + '</p>' +
    '<div class="prices big"><span class="sale">' + money(d.sale) + '</span>' +
    '<span class="usual"><s>' + money(d.usual) + '</s></span>' +
    '<span class="pct">−' + pct + '%</span></div>' +
    '<p class="saved">You save ' + money(saved) + ' (' + pct + '% off the usual price)</p>' +
    '<h3>Why this verdict</h3><p>' + esc(d.note) + '</p>' +
    (d.alsoAt ? "<p class='also'>📍 " + esc(d.alsoAt) + " — the same product at the same price in two stores.</p>" : "") +
    '<h3>Checked</h3>' +
    '<p>Price checked ' + esc(d.checkedAt) + ' on the ' + esc(d.source) + '. ' +
    'Prices move fast on Black Friday — confirm the price on the store page before you buy.</p>' +
    '<p><a class="source-link" href="' + esc(d.sourceUrl) + '" target="_blank" rel="noopener">Price source: ' + esc(d.source) + ' ↗</a></p>' +
    '<p><a class="shop big-shop" href="' + esc(d.url) + '" target="_blank" rel="noopener">Shop at ' + esc(d.store) + ' ↗</a></p>' +
    "</div>"
  );
}
