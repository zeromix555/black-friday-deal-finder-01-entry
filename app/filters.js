// Search, filter and sort state for the deal finder.
// State lives in the URL hash so a view can be linked and reloaded:
//   #/?q=headphones&cat=Headphones&store=Best+Buy&min=40&sort=discount
//   #/deal/<id> opens one deal's detail view.

import { DEALS } from "./deals.js";
import { discountPct, savedAmount } from "./verdict.js";

export const SORTS = {
  discount: "Biggest discount",
  saving: "Biggest saving ($)",
  price: "Lowest price",
  name: "Name A–Z",
};

export function readState() {
  const raw = location.hash.startsWith("#/?") ? location.hash.slice(3) : "";
  const p = new URLSearchParams(raw);
  return {
    q: p.get("q") || "",
    cat: p.get("cat") || "All",
    store: p.get("store") || "All",
    min: Number(p.get("min") || 0),
    sort: SORTS[p.get("sort")] ? p.get("sort") : "discount",
    deal: null,
  };
}

export function readDealRoute() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  return m ? m[1] : null;
}

export function writeState(state) {
  const p = new URLSearchParams();
  if (state.q) p.set("q", state.q);
  if (state.cat && state.cat !== "All") p.set("cat", state.cat);
  if (state.store && state.store !== "All") p.set("store", state.store);
  if (state.min > 0) p.set("min", String(state.min));
  if (state.sort && state.sort !== "discount") p.set("sort", state.sort);
  const qs = p.toString();
  history.replaceState(null, "", qs ? "#/?" + qs : "#/");
}

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.cat !== "All" && d.category !== state.cat) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.min) return false;
    if (q && !(d.product + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    discount: (a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a),
    saving: (a, b) => savedAmount(b) - savedAmount(a),
    price: (a, b) => a.sale - b.sale,
    name: (a, b) => a.product.localeCompare(b.product),
  };
  return out.sort(by[state.sort] || by.discount);
}

export function findDeal(id) {
  return DEALS.find((d) => d.id === id) || null;
}
