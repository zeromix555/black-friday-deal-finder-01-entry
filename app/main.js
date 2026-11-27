// Bootstrap: wire the search box, filters and sorting to the deal grid,
// keep the state in the URL hash, and render the detail view on #/deal/<id>.

import { DEALS, CATEGORIES, STORES, CHECKED_DAY } from "./deals.js";
import { readState, readDealRoute, writeState, applyFilters, findDeal, SORTS } from "./filters.js";
import { gridHtml, stripHtml, detailHtml } from "./render.js";
import { verdictSummary } from "./verdict.js";

const $ = (id) => document.getElementById(id);

function fillSelect(el, values, current) {
  el.innerHTML = values.map((v) => '<option value="' + v + '"' + (v === current ? " selected" : "") + ">" + v + "</option>").join("");
}

function fillSort(el, current) {
  el.innerHTML = Object.entries(SORTS)
    .map(([k, label]) => '<option value="' + k + '"' + (k === current ? " selected" : "") + ">" + label + "</option>")
    .join("");
}

function fillMin(el, current) {
  const opts = [0, 25, 40, 50, 60];
  el.innerHTML = opts
    .map((v) => '<option value="' + v + '"' + (v === current ? " selected" : "") + ">" + (v === 0 ? "Any discount" : "At least " + v + "% off") + "</option>")
    .join("");
}

function render() {
  const dealId = readDealRoute();
  const state = readState();
  const counts = verdictSummary(DEALS);

  $("deal-count").textContent = DEALS.length + " deals checked " + CHECKED_DAY;
  $("verdict-counts").textContent =
    counts.bargain + " genuine bargains · " + counts.strong + " strong deals · " + counts.fair + " fair deals · " + counts.modest + " modest savings · " + counts.thin + " thin discounts";
  $("top-strip").innerHTML = stripHtml([...DEALS].sort((a, b) => (b.usual - b.sale) / b.usual - (a.usual - a.sale) / a.usual));

  if (dealId) {
    const d = findDeal(dealId);
    $("detail").innerHTML = d ? detailHtml(d) : '<p class="empty">That deal is not in this finder. <a href="#/">Back to all deals</a>.</p>';
    $("detail").hidden = false;
    $("grid").hidden = true;
    $("strip-wrap").hidden = true;
    document.title = (d ? d.product : "Deal") + " — Bargain Beacon";
    window.scrollTo(0, 0);
    return;
  }

  $("detail").hidden = true;
  $("grid").hidden = false;
  $("strip-wrap").hidden = false;
  document.title = "Bargain Beacon — Real Black Friday Deals, Checked Today";
  const shown = applyFilters(DEALS, state);
  $("grid").innerHTML = gridHtml(shown);
  $("result-line").textContent =
    shown.length + " of " + DEALS.length + " deals" + (state.q ? ' matching "' + state.q + '"' : "") + ".";
}

function bindControls() {
  const state = readState();
  const q = $("q"), cat = $("cat"), store = $("store"), min = $("min"), sort = $("sort");
  q.value = state.q;
  fillSelect(cat, CATEGORIES, state.cat);
  fillSelect(store, STORES, state.store);
  fillMin(min, state.min);
  fillSort(sort, state.sort);

  const sync = () => {
    const next = {
      q: q.value,
      cat: cat.value,
      store: store.value,
      min: Number(min.value),
      sort: sort.value,
    };
    writeState(next);
    render();
  };
  q.addEventListener("input", sync);
  cat.addEventListener("change", sync);
  store.addEventListener("change", sync);
  min.addEventListener("change", sync);
  sort.addEventListener("change", sync);
  $("clear").addEventListener("click", () => {
    q.value = "";
    cat.value = "All";
    store.value = "All";
    min.value = "0";
    sort.value = "discount";
    sync();
  });
  window.addEventListener("hashchange", () => {
    const s = readState();
    q.value = s.q;
    cat.value = s.cat;
    store.value = s.store;
    min.value = String(s.min);
    sort.value = s.sort;
    render();
  });
}

bindControls();
render();
