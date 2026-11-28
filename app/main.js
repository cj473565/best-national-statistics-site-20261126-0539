// StatAtlas router. Hash routes: #/ overview, #/population,
// #/economy, #/states, #/compare. The states page keeps its sort and
// search in module state; the compare page keeps its two picks.
import { viewOverview, viewPopulation, viewEconomy, viewStates, viewCompare } from "./views.js";

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll("nav a")];

let statesSort = "pop";
let statesQuery = "";
let cmpA = "California";
let cmpB = "Texas";

function route() {
  const hash = location.hash || "#/";
  const page = hash.replace(/^#\//, "").split("?")[0] || "";
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#/" + page || (page === "" && a.getAttribute("href") === "#/")));
  if (page === "population") app.innerHTML = viewPopulation();
  else if (page === "economy") app.innerHTML = viewEconomy();
  else if (page === "states") {
    app.innerHTML = viewStates(statesSort, statesQuery);
    wireStates();
  } else if (page === "compare") {
    app.innerHTML = viewCompare(cmpA, cmpB);
    wireCompare();
  } else app.innerHTML = viewOverview();
  window.scrollTo(0, 0);
}

function wireStates() {
  const search = document.getElementById("state-search");
  if (search) {
    search.addEventListener("input", () => {
      statesQuery = search.value;
      const pos = search.selectionStart;
      app.innerHTML = viewStates(statesSort, statesQuery);
      wireStates();
      const again = document.getElementById("state-search");
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    });
  }
  document.querySelectorAll("button.sort").forEach((btn) => {
    btn.addEventListener("click", () => {
      statesSort = btn.dataset.sort;
      app.innerHTML = viewStates(statesSort, statesQuery);
      wireStates();
    });
  });
}

function wireCompare() {
  const a = document.getElementById("cmp-a");
  const b = document.getElementById("cmp-b");
  if (a) a.addEventListener("change", () => { cmpA = a.value; app.innerHTML = viewCompare(cmpA, cmpB); wireCompare(); });
  if (b) b.addEventListener("change", () => { cmpB = b.value; app.innerHTML = viewCompare(cmpA, cmpB); wireCompare(); });
}

window.addEventListener("hashchange", route);
route();
