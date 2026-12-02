(function () {
  const search = document.getElementById("search");
  const buttons = Array.from(document.querySelectorAll("[data-filter]"));
  const cards = Array.from(document.querySelectorAll(".card[data-search]"));
  const sections = Array.from(document.querySelectorAll(".track-section"));
  const empty = document.getElementById("empty-results");
  let track = "all";

  function apply() {
    const q = (search.value || "").trim().toLowerCase();
    let shown = 0;
    cards.forEach((card) => {
      const okTrack = track === "all" || card.getAttribute("data-track") === track;
      const okQuery = !q || (card.getAttribute("data-search") || "").indexOf(q) !== -1;
      const on = okTrack && okQuery;
      card.hidden = !on;
      if (on) shown += 1;
    });
    sections.forEach((section) => {
      const any = Array.from(section.querySelectorAll(".card[data-search]")).some((c) => !c.hidden);
      section.hidden = !any;
    });
    if (empty) empty.hidden = shown !== 0;
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      track = btn.getAttribute("data-filter") || "all";
      buttons.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      apply();
    });
  });

  if (search) {
    search.addEventListener("input", apply);
    search.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        search.value = "";
        apply();
      }
    });
  }

  apply();
})();
