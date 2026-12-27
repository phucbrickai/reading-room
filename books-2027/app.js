(() => {
  const STORAGE_KEY = "phuc_reading_hub_2027_v1";
  const HOME_STATUSES = [
    { id: "unread", label: "Chưa đọc" },
    { id: "reading", label: "Đang đọc" },
    { id: "done", label: "Đã đọc" },
    { id: "reread", label: "Đọc lại" },
  ];
  const HORRIBLE_STATUSES = [
    { id: "need", label: "Cần mua" },
    { id: "owned", label: "Đã có" },
    { id: "read", label: "Đã đọc" },
  ];
  const QUARTER_LABEL = {
    Q1: "Quý 1",
    Q2: "Quý 2",
    Q3: "Quý 3",
    Q4: "Quý 4",
    REF: "Kệ tra cứu",
  };

  const state = {
    plan: null,
    horrible: null,
    store: emptyStore(),
    homeFilters: { quarter: "all", format: "all", status: "all", domain: "all", q: "" },
    horribleFilters: { series: "all", vn: "all", kind: "all", status: "all", q: "" },
    tab: "roadmap",
  };

  const els = {
    tabRoadmap: document.getElementById("tab-roadmap"),
    tabWishlist: document.getElementById("tab-wishlist"),
    panelRoadmap: document.getElementById("panel-roadmap"),
    panelWishlist: document.getElementById("panel-wishlist"),
    homeStats: document.getElementById("home-stats"),
    homeList: document.getElementById("home-list"),
    homeCount: document.getElementById("home-count"),
    homeDomain: document.getElementById("home-domain"),
    homeSearch: document.getElementById("home-search"),
    horribleStats: document.getElementById("horrible-stats"),
    seriesPills: document.getElementById("series-pills"),
    seriesSummaries: document.getElementById("series-summaries"),
    horribleList: document.getElementById("horrible-list"),
    horribleCount: document.getElementById("horrible-count"),
    horribleSearch: document.getElementById("horrible-search"),
    customList: document.getElementById("custom-list"),
    wishlistForm: document.getElementById("wishlist-form"),
    modal: document.getElementById("cover-modal"),
    modalCover: document.getElementById("modal-cover"),
    modalTitle: document.getElementById("modal-title"),
    modalMeta: document.getElementById("modal-meta"),
    toast: document.getElementById("toast"),
    exportBtn: document.getElementById("btn-export"),
    importFile: document.getElementById("import-file"),
  };

  function emptyStore() {
    return { version: 1, home: {}, horrible: {}, wishlist: [] };
  }

  function todayStamp() {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${mm}-${dd}`;
  }

  function formatDate(iso) {
    if (!iso) return "";
    const [y, m, d] = iso.split("-");
    if (!y || !m || !d) return iso;
    return `${d}/${m}/${y}`;
  }

  function toast(message) {
    els.toast.hidden = false;
    els.toast.textContent = message;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyStore();
      const parsed = JSON.parse(raw);
      return normalizeStore(parsed);
    } catch (err) {
      console.warn("Không đọc được dữ liệu đã lưu", err);
      return emptyStore();
    }
  }

  function normalizeStore(parsed) {
    const next = emptyStore();
    if (!parsed || typeof parsed !== "object") return next;
    const home = parsed.home && typeof parsed.home === "object" ? parsed.home : {};
    Object.entries(home).forEach(([id, value]) => {
      if (!value || typeof value !== "object") return;
      const status = HOME_STATUSES.some((s) => s.id === value.status) ? value.status : "unread";
      next.home[id] = {
        status,
        note: typeof value.note === "string" ? value.note : "",
        completedAt: typeof value.completedAt === "string" ? value.completedAt : "",
      };
    });
    const horrible = parsed.horrible && typeof parsed.horrible === "object" ? parsed.horrible : {};
    Object.entries(horrible).forEach(([id, value]) => {
      const status = typeof value === "string" ? value : value && value.status;
      if (HORRIBLE_STATUSES.some((s) => s.id === status)) next.horrible[id] = status;
    });
    if (Array.isArray(parsed.wishlist)) {
      next.wishlist = parsed.wishlist
        .filter((item) => item && typeof item.title === "string" && item.title.trim())
        .map((item) => ({
          id: String(item.id || `custom-${Date.now()}-${Math.random().toString(16).slice(2)}`),
          title: item.title.trim(),
          author: typeof item.author === "string" ? item.author : "",
          category: typeof item.category === "string" ? item.category : "",
          note: typeof item.note === "string" ? item.note : "",
          status: HORRIBLE_STATUSES.some((s) => s.id === item.status) ? item.status : "need",
        }));
    }
    return next;
  }

  function saveStore() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.store));
  }

  function homeRecord(id) {
    if (!state.store.home[id]) {
      state.store.home[id] = { status: "unread", note: "", completedAt: "" };
    }
    return state.store.home[id];
  }

  function horribleStatus(book) {
    if (state.store.horrible[book.id]) return state.store.horrible[book.id];
    return book.defaultOwned ? "owned" : "need";
  }

  function setHomeStatus(id, status) {
    const rec = homeRecord(id);
    rec.status = status;
    if (status === "done") rec.completedAt = rec.completedAt || todayStamp();
    saveStore();
    renderHome();
  }

  function setHomeNote(id, note) {
    homeRecord(id).note = note;
    saveStore();
  }

  function setHorribleStatus(id, status) {
    state.store.horrible[id] = status;
    saveStore();
    renderHorrible();
  }

  function weightClass(weight) {
    if (weight === "Nhẹ đà") return "badge-weight-nhe";
    if (weight === "Đô nặng") return "badge-weight-nang";
    return "";
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function matchesQuery(haystack, query) {
    if (!query) return true;
    return haystack.toLowerCase().includes(query.trim().toLowerCase());
  }

  function homeCompleted(status) {
    return status === "done" || status === "reread";
  }

  function renderHomeStats() {
    const books = state.plan.books;
    let done = 0;
    let reading = 0;
    const byQuarter = {};
    state.plan.quarters.forEach((q) => {
      byQuarter[q.id] = { done: 0, total: q.bookIds.length };
    });
    books.forEach((book) => {
      const status = homeRecord(book.id).status;
      if (homeCompleted(status)) {
        done += 1;
        byQuarter[book.quarter].done += 1;
      }
      if (status === "reading") reading += 1;
    });
    const pct = Math.round((done / books.length) * 100);
    els.homeStats.innerHTML = `
      <div class="stats-top">
        <div><p class="stat-kicker">Đã hoàn thành</p><p class="stat-value">${done} / ${books.length}</p></div>
        <div><p class="stat-kicker">Đang đọc</p><p class="stat-value">${reading}</p></div>
        <div><p class="stat-kicker">Còn lại</p><p class="stat-value">${books.length - done}</p></div>
        <div><p class="stat-kicker">Tiến độ năm</p><p class="stat-value">${pct}%</p></div>
      </div>
      <div class="progress" aria-hidden="true"><span style="width:${pct}%"></span></div>
      <div class="quarter-badges">
        ${state.plan.quarters
          .map((q) => `<span class="q-badge">${QUARTER_LABEL[q.id]} · ${byQuarter[q.id].done}/${byQuarter[q.id].total}</span>`)
          .join("")}
      </div>
    `;
  }

  function filteredHomeBooks() {
    const f = state.homeFilters;
    return state.plan.books.filter((book) => {
      const rec = homeRecord(book.id);
      if (f.quarter !== "all" && book.quarter !== f.quarter) return false;
      if (f.format !== "all" && book.format !== f.format) return false;
      if (f.status !== "all" && rec.status !== f.status) return false;
      if (f.domain !== "all" && book.domain !== f.domain) return false;
      const blob = [book.id, book.title, book.originalTitle, book.author, book.publisher, book.domain, book.whyHere]
        .filter(Boolean)
        .join(" ");
      return matchesQuery(blob, f.q);
    });
  }

  function homeCard(book) {
    const rec = homeRecord(book.id);
    const formatLabel = book.format === "ebook" ? "Ebook" : "Sách giấy";
    const original =
      book.originalTitle && book.originalTitle !== book.title
        ? `<p class="orig">${escapeHtml(book.originalTitle)}</p>`
        : "";
    const publisher = book.publisher ? ` · ${escapeHtml(book.publisher)}` : "";
    const pairing = book.pairingTip ? `<p class="pair">Gợi ý đọc kèm: ${escapeHtml(book.pairingTip)}</p>` : "";
    const reread = book.rereadCandidate ? `<span class="badge badge-reread">Gợi ý đọc lại</span>` : "";
    const noteOpen = rec.note ? "is-open" : "";
    return `
      <article class="book-card" data-book-id="${book.id}">
        <button type="button" class="cover-btn" data-open-cover="home" data-id="${book.id}" aria-label="Xem bìa ${escapeHtml(book.title)}">
          <img src="covers/${book.id}.jpg" alt="Bìa ${escapeHtml(book.title)}" width="260" height="380" loading="lazy" decoding="async">
        </button>
        <div class="card-body">
          <div class="badges">
            <span class="badge badge-q">${QUARTER_LABEL[book.quarter]}</span>
            <span class="badge ${book.format === "ebook" ? "badge-ebook" : "badge-paper"}">${formatLabel}</span>
            <span class="badge">${escapeHtml(book.domain)}</span>
            <span class="badge ${weightClass(book.weight)}">${escapeHtml(book.weight)}</span>
            ${reread}
          </div>
          <h3>${escapeHtml(book.title)}</h3>
          ${original}
          <p class="meta">${escapeHtml(book.author)}${publisher}</p>
          <p class="why">${escapeHtml(book.whyHere)}</p>
          ${pairing}
          <div class="controls">
            <label class="check-done">
              <input type="checkbox" data-home-done="${book.id}" ${rec.status === "done" ? "checked" : ""}>
              Đánh dấu đã đọc
            </label>
            <div class="status-row" role="group" aria-label="Trạng thái ${escapeHtml(book.title)}">
              ${HOME_STATUSES.map(
                (s) =>
                  `<button type="button" class="status-chip${rec.status === s.id ? " is-active" : ""}" data-home-status="${book.id}" data-status="${s.id}">${s.label}</button>`
              ).join("")}
            </div>
            ${rec.completedAt ? `<p class="done-date">Hoàn thành ngày ${formatDate(rec.completedAt)}</p>` : ""}
            <button type="button" class="note-toggle" data-note-toggle="${book.id}">${rec.note ? "Sửa ghi chú" : "Thêm ghi chú"}</button>
            <div class="note-box ${noteOpen}" data-note-box="${book.id}">
              <input class="note-input" data-home-note="${book.id}" maxlength="280" value="${escapeHtml(rec.note)}" placeholder="Ghi chú ngắn của anh…">
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderHome() {
    renderHomeStats();
    const books = filteredHomeBooks();
    els.homeCount.textContent = `Đang hiện ${books.length} / ${state.plan.books.length} cuốn`;
    if (!books.length) {
      els.homeList.innerHTML = `<div class="empty">Không có cuốn nào khớp bộ lọc hiện tại.</div>`;
      return;
    }
    const groups = state.plan.quarters
      .map((quarter) => {
        const items = books.filter((b) => b.quarter === quarter.id);
        if (!items.length) return "";
        return `
          <section class="book-group">
            <div class="group-head">
              <h2>${escapeHtml(quarter.name)}</h2>
              <p>${QUARTER_LABEL[quarter.id]} · ${items.length} cuốn đang hiện</p>
            </div>
            <div class="card-grid">${items.map(homeCard).join("")}</div>
          </section>
        `;
      })
      .join("");
    els.homeList.innerHTML = groups;
  }

  function seriesCounts(seriesId) {
    const books = state.horrible.books.filter((b) => seriesId === "all" || b.series === seriesId);
    const owned = books.filter((b) => horribleStatus(b) === "owned" || horribleStatus(b) === "read").length;
    const read = books.filter((b) => horribleStatus(b) === "read").length;
    const need = books.filter((b) => horribleStatus(b) === "need").length;
    return { total: books.length, owned, read, need };
  }

  function renderHorribleStats() {
    const all = seriesCounts("all");
    const pct = Math.round((all.owned / all.total) * 100);
    els.horribleStats.innerHTML = `
      <div class="stats-top">
        <div><p class="stat-kicker">Đã có trên kệ</p><p class="stat-value">${all.owned} / ${all.total}</p></div>
        <div><p class="stat-kicker">Cần mua</p><p class="stat-value">${all.need}</p></div>
        <div><p class="stat-kicker">Đã đọc</p><p class="stat-value">${all.read}</p></div>
        <div><p class="stat-kicker">Tiến độ sưu tầm</p><p class="stat-value">${pct}%</p></div>
      </div>
      <div class="progress" aria-hidden="true"><span style="width:${pct}%"></span></div>
    `;
    els.seriesSummaries.innerHTML = state.horrible.series
      .map((series) => {
        const c = seriesCounts(series.id);
        return `<div class="series-summary"><strong>${escapeHtml(series.short)}</strong> · Đã có ${c.owned} / ${c.total} · Cần mua ${c.need}</div>`;
      })
      .join("");
  }

  function filteredHorribleBooks() {
    const f = state.horribleFilters;
    return state.horrible.books.filter((book) => {
      if (f.series !== "all" && book.series !== f.series) return false;
      if (f.vn !== "all" && book.vnStatus !== f.vn) return false;
      if (f.kind === "main" && book.kind === "special") return false;
      if (f.kind === "special" && book.kind !== "special") return false;
      if (f.status !== "all" && horribleStatus(book) !== f.status) return false;
      const blob = [book.id, book.titleEn, book.titleVn, book.author, book.seriesName, book.note, book.vnStatusLabel]
        .filter(Boolean)
        .join(" ");
      return matchesQuery(blob, f.q);
    });
  }

  function spriteStyle(cover) {
    return `background-image:url('horrible-sprites/${cover.sprite}');background-size:${cover.backgroundSize};background-position:${cover.backgroundPosition};`;
  }

  function horribleCover(book) {
    if (book.cover) {
      return `<button type="button" class="sprite-cover" style="${spriteStyle(book.cover)}" data-open-cover="horrible" data-id="${book.id}" aria-label="Xem bìa ${escapeHtml(book.titleEn)}"></button>`;
    }
    const label = book.kind === "special" ? "Bản đặc biệt" : "Chưa có ảnh bìa";
    return `<div class="cover-fallback">${escapeHtml(label)}<br>${escapeHtml(book.seriesName.split(" ")[0])}</div>`;
  }

  function horribleCard(book) {
    const status = horribleStatus(book);
    const vnBadge =
      book.vnStatus === "vn"
        ? `<span class="badge badge-vn">Có bản VN</span>`
        : `<span class="badge badge-missing">Thiếu ở VN</span>`;
    const kindLabel = book.kind === "special" ? "Đặc biệt" : book.kind === "shelf" ? "Kệ kèm" : "Sách chính";
    const vnTitle = book.titleVn ? `<p class="orig">${escapeHtml(book.titleVn)}</p>` : "";
    const note = book.note ? `<p class="note-line">${escapeHtml(book.note)}</p>` : "";
    return `
      <article class="horrible-card" data-horrible-id="${book.id}">
        ${horribleCover(book)}
        <div class="card-body">
          <div class="badges">
            <span class="badge">${escapeHtml(book.seriesName)}</span>
            <span class="badge">${kindLabel}</span>
            ${vnBadge}
            ${book.defaultOwned ? `<span class="badge badge-owned">Anh đã có sẵn</span>` : ""}
          </div>
          <h3>${escapeHtml(book.titleEn)}</h3>
          ${vnTitle}
          <p class="meta">${escapeHtml(book.author)}${book.year ? ` · ${book.year}` : ""}</p>
          ${note}
          <div class="controls">
            <div class="status-row" role="group" aria-label="Trạng thái ${escapeHtml(book.titleEn)}">
              ${HORRIBLE_STATUSES.map(
                (s) =>
                  `<button type="button" class="status-chip${status === s.id ? " is-active" : ""}" data-horrible-status="${book.id}" data-hstatus="${s.id}">${s.label}</button>`
              ).join("")}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderHorrible() {
    renderHorribleStats();
    const books = filteredHorribleBooks();
    els.horribleCount.textContent = `Đang hiện ${books.length} / ${state.horrible.books.length} mục`;
    if (!books.length) {
      els.horribleList.innerHTML = `<div class="empty">Không có cuốn Horrible nào khớp bộ lọc hiện tại.</div>`;
    } else {
      const seriesOrder = state.horrible.series;
      els.horribleList.innerHTML = seriesOrder
        .map((series) => {
          const items = books.filter((b) => b.series === series.id);
          if (!items.length) return "";
          const c = seriesCounts(series.id);
          return `
            <section class="horrible-group">
              <div class="group-head">
                <h2>${escapeHtml(series.name)}</h2>
                <p>${escapeHtml(series.vnName)} · Đã có ${c.owned} / ${c.total} · Cần mua ${c.need}</p>
              </div>
              <div class="horrible-grid">${items.map(horribleCard).join("")}</div>
            </section>
          `;
        })
        .join("");
    }
    renderCustomWishlist();
  }

  function renderCustomWishlist() {
    const items = state.store.wishlist;
    if (!items.length) {
      els.customList.innerHTML = `<div class="empty">Chưa có sách tự thêm. Anh điền form phía trên để bắt đầu wishlist riêng.</div>`;
      return;
    }
    els.customList.innerHTML = items
      .map((item) => {
        return `
          <article class="custom-item" data-custom-id="${escapeHtml(item.id)}">
            <div>
              <div class="badges">
                ${item.category ? `<span class="badge">${escapeHtml(item.category)}</span>` : ""}
                <span class="badge">${HORRIBLE_STATUSES.find((s) => s.id === item.status).label}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="meta">${escapeHtml(item.author || "Chưa ghi tác giả")}</p>
              ${item.note ? `<p class="why">${escapeHtml(item.note)}</p>` : ""}
              <div class="controls">
                <label class="check-done">
                  <input type="checkbox" data-custom-done="${escapeHtml(item.id)}" ${item.status !== "need" ? "checked" : ""}>
                  Đã mua / đã xử lý
                </label>
                <div class="status-row">
                  ${HORRIBLE_STATUSES.map(
                    (s) =>
                      `<button type="button" class="status-chip${item.status === s.id ? " is-active" : ""}" data-custom-status="${escapeHtml(item.id)}" data-hstatus="${s.id}">${s.label}</button>`
                  ).join("")}
                  <button type="button" class="status-chip" data-custom-remove="${escapeHtml(item.id)}">Xóa</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function fillDomainOptions() {
    const domains = [...new Set(state.plan.books.map((b) => b.domain))].sort((a, b) => a.localeCompare(b, "vi"));
    els.homeDomain.innerHTML =
      `<option value="all">Tất cả chủ đề</option>` +
      domains.map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join("");
  }

  function fillSeriesPills() {
    els.seriesPills.innerHTML =
      `<button type="button" class="pill is-active" data-series="all">Tất cả</button>` +
      state.horrible.series
        .map((s) => `<button type="button" class="pill" data-series="${s.id}">${escapeHtml(s.short)}</button>`)
        .join("");
  }

  function setTab(tab) {
    state.tab = tab;
    const roadmap = tab === "roadmap";
    els.tabRoadmap.classList.toggle("is-active", roadmap);
    els.tabWishlist.classList.toggle("is-active", !roadmap);
    els.tabRoadmap.setAttribute("aria-selected", String(roadmap));
    els.tabWishlist.setAttribute("aria-selected", String(!roadmap));
    els.panelRoadmap.hidden = !roadmap;
    els.panelWishlist.hidden = roadmap;
  }

  function openCover(kind, id) {
    if (kind === "home") {
      const book = state.plan.books.find((b) => b.id === id);
      if (!book) return;
      els.modalCover.innerHTML = `<img src="covers/${book.id}.jpg" alt="Bìa ${escapeHtml(book.title)}">`;
      els.modalTitle.textContent = book.title;
      els.modalMeta.textContent = [book.originalTitle, book.author].filter(Boolean).join(" · ");
    } else {
      const book = state.horrible.books.find((b) => b.id === id);
      if (!book || !book.cover) return;
      els.modalCover.innerHTML = `<div class="sprite-cover" style="${spriteStyle(book.cover)}"></div>`;
      els.modalTitle.textContent = book.titleVn || book.titleEn;
      els.modalMeta.textContent = `${book.titleEn} · ${book.author}`;
    }
    els.modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCover() {
    els.modal.hidden = true;
    els.modalCover.innerHTML = "";
    document.body.style.overflow = "";
  }

  function exportBackup() {
    const payload = {
      key: STORAGE_KEY,
      exportedAt: new Date().toISOString(),
      ...state.store,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `phuc-reading-hub-2027-${todayStamp()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast("Đã xuất file backup JSON.");
  }

  async function importBackup(file) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      state.store = normalizeStore(parsed);
      saveStore();
      renderHome();
      renderHorrible();
      toast("Đã nhập dữ liệu từ file JSON.");
    } catch (err) {
      console.error(err);
      toast("File JSON không hợp lệ, anh thử lại giúp mình.");
    }
  }

  function bindPills(root, attr, onChange) {
    root.addEventListener("click", (event) => {
      const btn = event.target.closest(`[${attr}]`);
      if (!btn || !root.contains(btn)) return;
      root.querySelectorAll(`[${attr}]`).forEach((el) => el.classList.toggle("is-active", el === btn));
      onChange(btn.getAttribute(attr));
    });
  }

  function bindEvents() {
    els.tabRoadmap.addEventListener("click", () => setTab("roadmap"));
    els.tabWishlist.addEventListener("click", () => setTab("wishlist"));

    bindPills(document.querySelector('[data-filter-group="quarter"]'), "data-quarter", (value) => {
      state.homeFilters.quarter = value;
      renderHome();
    });
    bindPills(document.querySelector('[data-filter-group="format"]'), "data-format", (value) => {
      state.homeFilters.format = value;
      renderHome();
    });
    bindPills(document.querySelector('[data-filter-group="status"]'), "data-status", (value) => {
      state.homeFilters.status = value;
      renderHome();
    });
    els.homeDomain.addEventListener("change", () => {
      state.homeFilters.domain = els.homeDomain.value;
      renderHome();
    });
    els.homeSearch.addEventListener("input", () => {
      state.homeFilters.q = els.homeSearch.value;
      renderHome();
    });

    els.seriesPills.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-series]");
      if (!btn) return;
      els.seriesPills.querySelectorAll("[data-series]").forEach((el) => el.classList.toggle("is-active", el === btn));
      state.horribleFilters.series = btn.getAttribute("data-series");
      renderHorrible();
    });
    document.querySelectorAll("[data-vn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-vn]").forEach((el) => el.classList.toggle("is-active", el === btn));
        state.horribleFilters.vn = btn.getAttribute("data-vn");
        renderHorrible();
      });
    });
    document.querySelectorAll("[data-kind]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-kind]").forEach((el) => el.classList.toggle("is-active", el === btn));
        state.horribleFilters.kind = btn.getAttribute("data-kind");
        renderHorrible();
      });
    });
    document.querySelectorAll("[data-hstatus]").forEach((btn) => {
      if (btn.closest("#panel-wishlist .filters")) {
        btn.addEventListener("click", () => {
          document.querySelectorAll("#panel-wishlist .filters [data-hstatus]").forEach((el) => {
            el.classList.toggle("is-active", el === btn);
          });
          state.horribleFilters.status = btn.getAttribute("data-hstatus");
          renderHorrible();
        });
      }
    });
    els.horribleSearch.addEventListener("input", () => {
      state.horribleFilters.q = els.horribleSearch.value;
      renderHorrible();
    });

    els.homeList.addEventListener("click", (event) => {
      const cover = event.target.closest("[data-open-cover]");
      if (cover) {
        openCover(cover.getAttribute("data-open-cover"), cover.getAttribute("data-id"));
        return;
      }
      const statusBtn = event.target.closest("[data-home-status]");
      if (statusBtn) {
        setHomeStatus(statusBtn.getAttribute("data-home-status"), statusBtn.getAttribute("data-status"));
        return;
      }
      const noteToggle = event.target.closest("[data-note-toggle]");
      if (noteToggle) {
        const id = noteToggle.getAttribute("data-note-toggle");
        const box = els.homeList.querySelector(`[data-note-box="${id}"]`);
        box.classList.toggle("is-open");
        const input = box.querySelector("input");
        if (box.classList.contains("is-open")) input.focus();
      }
    });
    els.homeList.addEventListener("change", (event) => {
      const check = event.target.closest("[data-home-done]");
      if (!check) return;
      setHomeStatus(check.getAttribute("data-home-done"), check.checked ? "done" : "unread");
    });
    els.homeList.addEventListener("input", (event) => {
      const note = event.target.closest("[data-home-note]");
      if (!note) return;
      setHomeNote(note.getAttribute("data-home-note"), note.value);
    });

    els.horribleList.addEventListener("click", (event) => {
      const cover = event.target.closest("[data-open-cover]");
      if (cover) {
        openCover("horrible", cover.getAttribute("data-id"));
        return;
      }
      const statusBtn = event.target.closest("[data-horrible-status]");
      if (statusBtn) {
        setHorribleStatus(statusBtn.getAttribute("data-horrible-status"), statusBtn.getAttribute("data-hstatus"));
      }
    });

    els.wishlistForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(els.wishlistForm);
      const title = String(data.get("title") || "").trim();
      if (!title) return;
      state.store.wishlist.unshift({
        id: `custom-${Date.now()}`,
        title,
        author: String(data.get("author") || "").trim(),
        category: String(data.get("category") || "").trim(),
        note: String(data.get("note") || "").trim(),
        status: "need",
      });
      saveStore();
      els.wishlistForm.reset();
      renderCustomWishlist();
      toast("Đã thêm sách vào wishlist.");
    });
    els.customList.addEventListener("click", (event) => {
      const statusBtn = event.target.closest("[data-custom-status]");
      if (statusBtn) {
        const id = statusBtn.getAttribute("data-custom-status");
        const item = state.store.wishlist.find((w) => w.id === id);
        if (!item) return;
        item.status = statusBtn.getAttribute("data-hstatus");
        saveStore();
        renderCustomWishlist();
        return;
      }
      const removeBtn = event.target.closest("[data-custom-remove]");
      if (removeBtn) {
        const id = removeBtn.getAttribute("data-custom-remove");
        state.store.wishlist = state.store.wishlist.filter((w) => w.id !== id);
        saveStore();
        renderCustomWishlist();
      }
    });
    els.customList.addEventListener("change", (event) => {
      const check = event.target.closest("[data-custom-done]");
      if (!check) return;
      const item = state.store.wishlist.find((w) => w.id === check.getAttribute("data-custom-done"));
      if (!item) return;
      item.status = check.checked ? "owned" : "need";
      saveStore();
      renderCustomWishlist();
    });

    els.exportBtn.addEventListener("click", exportBackup);
    els.importFile.addEventListener("change", () => {
      const file = els.importFile.files && els.importFile.files[0];
      if (file) importBackup(file);
      els.importFile.value = "";
    });

    els.modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-modal]")) closeCover();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !els.modal.hidden) closeCover();
    });
  }

  async function init() {
    try {
      const [plan, horrible] = await Promise.all([
        fetch("data/books-2027-plan.json").then((r) => {
          if (!r.ok) throw new Error("Không tải được lộ trình 2027");
          return r.json();
        }),
        fetch("data/horrible-wishlist-data.json").then((r) => {
          if (!r.ok) throw new Error("Không tải được danh mục Horrible Books");
          return r.json();
        }),
      ]);
      state.plan = plan;
      state.horrible = horrible;
      state.store = loadStore();
      fillDomainOptions();
      fillSeriesPills();
      bindEvents();
      renderHome();
      renderHorrible();
    } catch (err) {
      console.error(err);
      els.homeList.innerHTML = `<div class="empty">Không tải được dữ liệu. Anh mở trang qua máy chủ tĩnh hoặc GitHub Pages giúp mình nhé.</div>`;
    }
  }

  init();
})();
