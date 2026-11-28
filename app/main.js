// DealSift wiring: reads the board state from the controls, renders the
// grid, and routes `#/deal/<id>` to the detail page. No network, no
// storage — the board is the data file, and the URL is the only state.

import { CHECKED_NOTE, categories, deals, stores } from "./deals.js";
import { applyFilters, sortDeals, topDeals } from "./filters.js";
import { dealCard, detailHtml, heroCard } from "./render.js";

const state = {
  query: "",
  category: "All",
  store: "All",
  verdict: "all",
  minDiscount: 0,
  sort: "pct",
};

const $ = (id) => document.getElementById(id);

function fillSelect(el, options) {
  el.innerHTML = options.map((o) => `<option value="${o}">${o}</option>`).join("");
}

function renderHome() {
  const visible = sortDeals(applyFilters(deals, state), state.sort);
  $("deal-grid").innerHTML = visible.map(dealCard).join("");
  $("empty").hidden = visible.length > 0;
  const shown = visible.length;
  $("count").textContent =
    shown === deals.length
      ? `${deals.length} deals on the board.`
      : `Showing ${shown} of ${deals.length} deals.`;
}

function renderTop() {
  $("top-deals").innerHTML = topDeals(deals, 3).map(heroCard).join("");
}

function route() {
  const hash = window.location.hash || "#/";
  const home = $("home-view");
  const detail = $("detail-view");
  if (hash.startsWith("#/deal/")) {
    const id = hash.slice("#/deal/".length);
    const deal = deals.find((d) => d.id === id);
    if (deal) {
      detail.innerHTML = detailHtml(deal, deals);
      detail.hidden = false;
      home.hidden = true;
      window.scrollTo(0, 0);
      document.title = `${deal.title} — DealSift`;
      return;
    }
  }
  detail.hidden = true;
  home.hidden = false;
  document.title = "DealSift — Black Friday deals, checked twice";
  renderHome();
}

function bind() {
  $("search").addEventListener("input", (e) => {
    state.query = e.target.value.trim();
    renderHome();
  });
  $("category").addEventListener("change", (e) => {
    state.category = e.target.value;
    renderHome();
  });
  $("store").addEventListener("change", (e) => {
    state.store = e.target.value;
    renderHome();
  });
  $("discount").addEventListener("change", (e) => {
    state.minDiscount = Number(e.target.value);
    renderHome();
  });
  $("verdict").addEventListener("change", (e) => {
    state.verdict = e.target.value;
    renderHome();
  });
  $("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderHome();
  });
  window.addEventListener("hashchange", route);
}

function readParams() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  if (q) {
    state.query = q;
    $("search").value = q;
  }
  for (const [key, el] of [["category", "category"], ["store", "store"], ["verdict", "verdict"], ["sort", "sort"]]) {
    const v = params.get(key);
    if (v && [...$(el).options].some((o) => o.value === v)) {
      state[key] = v;
      $(el).value = v;
    }
  }
  const d = params.get("discount");
  if (d && ["0", "30", "50"].includes(d)) {
    state.minDiscount = Number(d);
    $("discount").value = d;
  }
}

fillSelect($("category"), categories);
fillSelect($("store"), stores);
$("checked-line").textContent =
  `${CHECKED_NOTE} ${deals.length} deals across ${stores.length - 1} stores.`;
renderTop();
bind();
readParams();
route();
