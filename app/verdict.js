// Deal verdicts: an honest signal of whether a sale price is really a deal.
// The verdict is computed from the discount alone, never from a feeling:
// the discount is (usual - sale) / usual, both prices read from the store
// or a deals source that names the store at check time.

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 1000) / 10;
}

export function savedAmount(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

// Tiers, by discount. A small discount on a product that almost never
// drops (a console bundle) can still be worth listing — the note says so.
export function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct >= 55) return { label: "Genuine bargain", tier: "bargain", mark: "A" };
  if (pct >= 40) return { label: "Strong deal", tier: "strong", mark: "B" };
  if (pct >= 25) return { label: "Fair deal", tier: "fair", mark: "C" };
  if (pct >= 10) return { label: "Modest saving", tier: "modest", mark: "D" };
  return { label: "Thin discount", tier: "thin", mark: "E" };
}

export function verdictSummary(deals) {
  const counts = { bargain: 0, strong: 0, fair: 0, modest: 0, thin: 0 };
  for (const d of deals) counts[verdictFor(d).tier] += 1;
  return counts;
}
