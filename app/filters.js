// DealSift filters: the discount math and every way the board can be
// narrowed or re-ordered. Pure functions over the deal list — no DOM here,
// so the rules are testable on their own.

export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedAmount(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

export function matchesQuery(deal, query) {
  if (!query) return true;
  const hay = (deal.title + " " + deal.store + " " + deal.category).toLowerCase();
  return query.toLowerCase().split(/\s+/).every((word) => hay.includes(word));
}

export function applyFilters(all, state) {
  return all.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (state.verdict !== "all" && deal.verdict !== state.verdict) return false;
    if (discountPct(deal) < state.minDiscount) return false;
    return matchesQuery(deal, state.query);
  });
}

export function sortDeals(list, key) {
  const copy = list.slice();
  if (key === "pct") copy.sort((a, b) => discountPct(b) - discountPct(a));
  if (key === "saved") copy.sort((a, b) => savedAmount(b) - savedAmount(a));
  if (key === "price-asc") copy.sort((a, b) => a.price - b.price);
  if (key === "price-desc") copy.sort((a, b) => b.price - a.price);
  return copy;
}

// The board's headline trio: the deepest honest cuts. Routine cuts never
// make the hero, however big their sticker discount looks.
export function topDeals(all, n) {
  return sortDeals(
    all.filter((deal) => deal.verdict !== "routine"),
    "pct",
  ).slice(0, n);
}

// Other stores selling the same product, for the detail page's compare box.
export function sameProduct(all, deal) {
  return all.filter((other) => other.id !== deal.id && other.title === deal.title);
}
