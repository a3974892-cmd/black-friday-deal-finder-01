// DealSift rendering: turns deals into HTML. One card per deal, one hero
// card for the best of the board, and the detail page for a single deal.
// All text comes from the deal record, so nothing on the page is invented.

import { discountPct, money, sameProduct } from "./filters.js";
import { verdictLabels } from "./deals.js";

function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toUTCString().slice(5, 16) + " " + d.toISOString().slice(11, 16) + " UTC";
}

export function verdictPill(deal) {
  return `<span class="pill pill-${deal.verdict}">${verdictLabels[deal.verdict]}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card">
    <div class="card-top"><h3><a href="#/deal/${deal.id}">${deal.title}</a></h3>${verdictPill(deal)}</div>
    <p class="store-line">${deal.store} · ${deal.category}</p>
    <p class="price-line"><span class="price">${money(deal.price)}</span><span class="was">${money(deal.was)}</span><span class="off-badge">${pct}% off</span></p>
    <p class="evidence">${deal.evidence}</p>
    <p class="meta-line">Checked ${checkedLabel(deal.checked)} · Source: ${deal.source}</p>
    <a class="store-link" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
  </article>`;
}

export function heroCard(deal) {
  return dealCard(deal);
}

export function detailHtml(deal, all) {
  const pct = discountPct(deal);
  const others = sameProduct(all, deal);
  const compare = others.length
    ? `<div class="compare"><h3>Same product, another store</h3><ul>${others
        .map(
          (o) =>
            `<li>${o.store}: <strong>${money(o.price)}</strong> (was ${money(o.was)}, ${discountPct(o)}% off) — <a href="${o.url}" target="_blank" rel="noopener">view at ${o.store}</a></li>`,
        )
        .join("")}</ul></div>`
    : "";
  return `<div class="detail">
    <a class="back" href="#/">← All deals</a>
    <h2>${deal.title}</h2>
    <p class="store-line">${deal.store} · ${deal.category} ${verdictPill(deal)}</p>
    <p class="price-line"><span class="price">${money(deal.price)}</span><span class="was">${money(deal.was)}</span><span class="off-badge">${pct}% off</span></p>
    <p>Save ${money(deal.was - deal.price)} on the usual price.</p>
    <div class="detail-box">
      <h3>Is it really a deal?</h3>
      <p>${deal.evidence}</p>
      <p>Checked ${checkedLabel(deal.checked)}.</p>
      <p>Source: ${deal.source}.</p>
    </div>
    ${compare}
    <a class="store-link" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
  </div>`;
}
