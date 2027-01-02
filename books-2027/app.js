(() => {
  const STORAGE_KEY = "phuc_reading_hub_2027_v1";
  const THEME_KEY = "phuc_reading_hub_2027_theme";
  const HOME_FOLD_KEY = "phuc_reading_hub_2027_home_fold_v1";
  const SYNC_KEY = "phuc_reading_hub_2027_sync_v1";
  const GITHUB_API = "https://api.github.com";
  const GIST_FILENAME = "books-2027-sync.json";
  const GIST_DESCRIPTION = "Books 2027 Reading Hub Sync";
  const SYNC_DEBOUNCE_MS = 800;
  const SYNC_PULL_GAP_MS = 30000;
  const HOME_STATUSES = [
    { id: "unread", label: "Chưa đọc" },
    { id: "reading", label: "Đang đọc" },
    { id: "done", label: "Đã đọc" },
    { id: "reread", label: "Đọc lại" },
  ];
  const HORRIBLE_STATUSES = [
    { id: "need", label: "Cần mua" },
    { id: "owned", label: "Đã có" },
    { id: "reading", label: "Đang đọc" },
    { id: "read", label: "Đã đọc" },
  ];
  const QUARTER_LABEL = {
    Q1: "Q1",
    Q2: "Q2",
    Q3: "Q3",
    Q4: "Q4",
    STUDY: "Học 1 chương/ngày",
    SLOW: "Đọc chậm",
  };
  const PLAN_GROUP_ORDER = ["Q1", "Q2", "Q3", "Q4"];
  const SHELF_GROUP_ORDER = ["STUDY", "SLOW"];
  const PLAN_GROUP_TITLE = {
    Q1: { label: "Q1 2027", detail: "Nền tảng Nhịp độ & Tư duy Founder" },
    Q2: { label: "Q2 2027", detail: "Bản chất con người, Quyền lực & Minh triết" },
    Q3: { label: "Q3 2027", detail: "Lịch sử Văn minh & Hệ thống Vĩ mô" },
    Q4: { label: "Q4 2027", detail: "Chiến lược Dài hạn, Tài chính & Tương lai" },
    STUDY: { label: "Học 1 chương/ngày", detail: "Tra cứu & Chuyên ngành" },
    SLOW: { label: "Đọc chậm từng phần", detail: "Vài trang/ngày" },
  };
  const PLAN_DEFAULT_EXPANDED = ["Q1"];
  const SHELF_DEFAULT_EXPANDED = ["STUDY", "SLOW"];
  const HORRIBLE_ROAD_ORDER = [
    "tk-11",
    "tk-03",
    "tk-14",
    "hh-02",
    "hh-16",
    "hh-10",
    "hh-07",
    "df-20",
    "hh-11",
    "hh-03",
    "hh-22",
    "df-23",
    "df-04",
    "df-18",
    "df-21",
    "hh-18",
    "hh-04",
    "hh-20",
    "hh-s05",
    "hh-s21",
    "hh-08",
    "df-11",
    "hh-01",
    "hh-13",
    "df-02",
    "df-19",
    "df-07",
    "df-09",
    "hh-09",
    "df-05",
    "hh-15",
    "hh-05",
    "hh-23",
    "df-12",
    "hh-21",
    "df-14",
    "df-24",
    "hh-s15",
    "hh-12",
    "hh-19",
    "hh-s08",
    "hh-14",
    "hh-s22",
    "hh-17",
    "hh-06",
    "hh-s19",
    "df-17",
    "hh-s03",
    "df-01",
    "hh-s13",
    "hh-s18",
    "hh-s02",
    "hh-s01",
    "hh-s11",
    "hh-s16",
    "hh-s17",
    "hh-s20",
    "hh-s04",
    "hh-s14",
    "hh-s06",
    "hh-s07",
    "hh-s12",
    "hh-s10",
    "hh-s09",
    "hh-s23",
    "hh-s24",
    "hh-s25",
    "hh-s26",
    "hh-s27",
    "hh-s28",
    "hh-s29",
    "hs-10",
    "df-16",
    "hs-01",
    "hs-17",
    "hs-28",
    "hs-s07",
    "hs-s05",
    "hs-06",
    "hs-s09",
    "hs-09",
    "hs-s08",
    "hs-16",
    "hs-12",
    "hs-27",
    "hs-24",
    "hs-22",
    "hs-02",
    "hs-05",
    "hs-23",
    "hs-s11",
    "hs-08",
    "hs-26",
    "hs-03",
    "hs-s06",
    "hs-04",
    "hs-14",
    "hs-07",
    "hs-11",
    "hs-13",
    "hs-25",
    "df-10",
    "df-15",
    "hs-21",
    "hs-15",
    "df-03",
    "hs-18",
    "hs-19",
    "df-06",
    "hs-20",
    "hs-s02",
    "hs-s10",
    "hs-30",
    "hs-29",
    "hs-s03",
    "hs-s04",
    "hs-s01",
    "tk-17",
    "tk-02",
    "tk-04",
    "tk-12",
    "tk-05",
    "tk-16",
    "tk-06",
    "tk-07",
    "tk-13",
    "tk-15",
    "tk-01",
    "tk-s05",
    "tk-s01",
    "tk-s03",
    "tk-s02",
    "tk-s04",
    "tk-09",
    "tk-10",
    "tk-08",
    "tk-20",
    "tk-21",
    "tk-18",
    "tk-19",
    "hg-s02",
    "hg-07",
    "hg-01",
    "hg-13",
    "hg-11",
    "hg-06",
    "hg-12",
    "hg-04",
    "hg-09",
    "hg-08",
    "hg-03",
    "hg-05",
    "hg-02",
    "hg-10",
    "hg-14",
    "hg-s01",
    "hg-s04",
    "hg-s05",
    "hg-s03",
    "mm-05",
    "mm-01",
    "tk-nd",
    "mm-02",
    "mm-03",
    "mm-04",
    "mm-06",
    "mm-07",
    "mm-08",
    "mm-09",
    "mm-10",
    "mm-11",
    "mm-12",
    "mm-13",
    "mm-s01",
    "mm-s02",
    "mm-s03",
    "mm-s04",
    "df-08",
    "df-13",
    "df-22",
  ];

  const state = {
    plan: null,
    horrible: null,
    store: emptyStore(),
    tab: "home",
    theme: "light",
    planFilters: { quarter: "all", format: "all", status: "all", domain: "all", q: "" },
    planExpanded: new Set(PLAN_DEFAULT_EXPANDED),
    shelfFilters: { status: "all", q: "" },
    shelfExpanded: new Set(SHELF_DEFAULT_EXPANDED),
    horribleFilters: { series: "all", vn: "all", kind: "all", status: "all", q: "" },
    horribleView: "roadmap",
    homeFold: { read: true, reading: true },
    roadReadExpanded: false,
    toc: {},
    chapterOpen: new Set(),
  };

  const els = {
    panels: {
      home: document.getElementById("panel-home"),
      plan: document.getElementById("panel-plan"),
      shelf: document.getElementById("panel-shelf"),
      horrible: document.getElementById("panel-horrible"),
    },
    homeScores: document.getElementById("home-scores"),
    homeQuarters: document.getElementById("home-quarters"),
    homeReadList: document.getElementById("home-read-list"),
    homeReadingBlock: document.getElementById("home-reading-block"),
    homeReadingList: document.getElementById("home-reading-list"),
    planScores: document.getElementById("plan-scores"),
    planList: document.getElementById("plan-list"),
    planSearch: document.getElementById("plan-search"),
    shelfList: document.getElementById("shelf-list"),
    shelfSearch: document.getElementById("shelf-search"),
    horribleScores: document.getElementById("horrible-scores"),
    horribleList: document.getElementById("horrible-list"),
    horribleSearch: document.getElementById("horrible-search"),
    horribleRoadmap: document.getElementById("horrible-roadmap"),
    horribleCollection: document.getElementById("horrible-collection"),
    customList: document.getElementById("custom-list"),
    wishlistForm: document.getElementById("wishlist-form"),
    coverModal: document.getElementById("cover-modal"),
    modalCover: document.getElementById("modal-cover"),
    modalTitle: document.getElementById("modal-title"),
    modalMeta: document.getElementById("modal-meta"),
    wishlistModal: document.getElementById("wishlist-modal"),
    syncModal: document.getElementById("sync-modal"),
    syncForm: document.getElementById("sync-form"),
    syncToken: document.getElementById("sync-token"),
    syncGistId: document.getElementById("sync-gist-id"),
    syncStatus: document.getElementById("sync-status"),
    syncModalStatus: document.getElementById("sync-modal-status"),
    syncModalTime: document.getElementById("sync-modal-time"),
    copyGistBtn: document.getElementById("btn-copy-gist"),
    syncNowBtn: document.getElementById("btn-sync-now"),
    syncDisconnectBtn: document.getElementById("btn-sync-disconnect"),
    toast: document.getElementById("toast"),
    exportBtn: document.getElementById("btn-export"),
    importFile: document.getElementById("import-file"),
    themeBtn: document.getElementById("btn-theme"),
    syncBtn: document.getElementById("btn-sync"),
    addWishlistBtn: document.getElementById("btn-add-wishlist"),
  };

  const dropdowns = {};
  let openDropdown = null;
  let lastPlanFilterKey = "";
  let lastShelfFilterKey = "";
  let syncQueue = Promise.resolve();
  const sync = {
    token: "",
    gistId: "",
    lastSyncedAt: "",
    status: "off",
    dirty: false,
    inFlight: null,
    pushTimer: null,
    applyingRemote: false,
    lastRemote: null,
  };

  function emptyStore() {
    return { version: 1, updatedAt: "", home: {}, horrible: {}, wishlist: [], deletedWishlist: {}, migrations: {}, chapters: {} };
  }

  function stampNow() {
    return new Date().toISOString();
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

  function loadTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === "dark" ? "dark" : "light";
    } catch (err) {
      return "light";
    }
  }

  function loadHomeFold() {
    try {
      const raw = localStorage.getItem(HOME_FOLD_KEY);
      if (!raw) return { read: true, reading: true };
      const parsed = JSON.parse(raw);
      return {
        read: parsed.read !== false,
        reading: parsed.reading !== false,
      };
    } catch (err) {
      return { read: true, reading: true };
    }
  }

  function saveHomeFold() {
    try {
      localStorage.setItem(HOME_FOLD_KEY, JSON.stringify(state.homeFold));
    } catch (err) {
      /* local only */
    }
  }

  function applyHomeFold() {
    [
      ["read", document.getElementById("home-read-block")],
      ["reading", els.homeReadingBlock],
    ].forEach(([id, section]) => {
      if (!section) return;
      const open = state.homeFold[id] !== false;
      section.classList.toggle("is-open", open);
      const toggle = section.querySelector("[data-home-fold]");
      if (toggle) toggle.setAttribute("aria-expanded", String(open));
    });
  }

  function toggleHomeFold(id) {
    if (id !== "read" && id !== "reading") return;
    state.homeFold[id] = state.homeFold[id] === false;
    saveHomeFold();
    applyHomeFold();
  }

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    document.querySelector('meta[name="theme-color"]').setAttribute(
      "content",
      state.theme === "dark" ? "#0a0a0a" : "#ffffff"
    );
    els.themeBtn.setAttribute("aria-pressed", String(state.theme === "dark"));
    try {
      localStorage.setItem(THEME_KEY, state.theme);
    } catch (err) {
      /* ignore quota / private mode */
    }
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyStore();
      return normalizeStore(JSON.parse(raw));
    } catch (err) {
      console.warn("Không đọc được dữ liệu đã lưu", err);
      return emptyStore();
    }
  }

  function normalizeHorribleValue(value) {
    if (typeof value === "string") {
      return HORRIBLE_STATUSES.some((s) => s.id === value)
        ? { status: value, completedAt: "" }
        : null;
    }
    if (!value || typeof value !== "object") return null;
    const status = HORRIBLE_STATUSES.some((s) => s.id === value.status) ? value.status : null;
    if (!status) return null;
    const rec = {
      status,
      completedAt: typeof value.completedAt === "string" ? value.completedAt : "",
    };
    if (typeof value.updatedAt === "string" && value.updatedAt) rec.updatedAt = value.updatedAt;
    return rec;
  }

  function persistHorribleValue(rec) {
    if (!rec) return null;
    if (rec.completedAt || rec.updatedAt) {
      const out = { status: rec.status, completedAt: rec.completedAt || "" };
      if (rec.updatedAt) out.updatedAt = rec.updatedAt;
      return out;
    }
    return rec.status;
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
      if (typeof value.updatedAt === "string" && value.updatedAt) next.home[id].updatedAt = value.updatedAt;
    });
    const horrible = parsed.horrible && typeof parsed.horrible === "object" ? parsed.horrible : {};
    Object.entries(horrible).forEach(([id, value]) => {
      const rec = normalizeHorribleValue(value);
      if (rec) next.horrible[id] = persistHorribleValue(rec);
    });
    if (Array.isArray(parsed.wishlist)) {
      next.wishlist = parsed.wishlist
        .filter((item) => item && typeof item.title === "string" && item.title.trim())
        .map((item) => {
          const nextItem = {
            id: String(item.id || `custom-${Date.now()}-${Math.random().toString(16).slice(2)}`),
            title: item.title.trim(),
            author: typeof item.author === "string" ? item.author : "",
            category: typeof item.category === "string" ? item.category : "",
            note: typeof item.note === "string" ? item.note : "",
            status: HORRIBLE_STATUSES.some((s) => s.id === item.status) ? item.status : "need",
            completedAt: typeof item.completedAt === "string" ? item.completedAt : "",
          };
          if (typeof item.updatedAt === "string" && item.updatedAt) nextItem.updatedAt = item.updatedAt;
          return nextItem;
        });
    }
    if (parsed.deletedWishlist && typeof parsed.deletedWishlist === "object") {
      Object.entries(parsed.deletedWishlist).forEach(([id, stamp]) => {
        if (typeof stamp === "string" && stamp) next.deletedWishlist[id] = stamp;
      });
    }
    if (parsed.migrations && typeof parsed.migrations === "object") {
      Object.entries(parsed.migrations).forEach(([key, stamp]) => {
        if (typeof stamp === "string" && stamp) next.migrations[key] = stamp;
      });
    }
    next.chapters = normalizeChapters(parsed.chapters);
    if (typeof parsed.updatedAt === "string") next.updatedAt = parsed.updatedAt;
    return next;
  }

  function persistHorrible() {
    const out = {};
    Object.entries(state.store.horrible).forEach(([id, value]) => {
      const rec = normalizeHorribleValue(value);
      if (!rec) return;
      out[id] = persistHorribleValue(rec);
    });
    return out;
  }

  function storePayload() {
    return {
      version: 1,
      updatedAt: state.store.updatedAt || "",
      home: state.store.home,
      horrible: persistHorrible(),
      wishlist: state.store.wishlist,
      deletedWishlist: state.store.deletedWishlist || {},
      migrations: state.store.migrations || {},
      chapters: state.store.chapters || {},
    };
  }

  function persistLocalStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(storePayload()));
      return true;
    } catch (err) {
      toast("Trình duyệt đang chặn lưu dữ liệu. Anh kiểm tra chế độ riêng tư giúp mình.");
      return false;
    }
  }

  function saveStore() {
    state.store.updatedAt = new Date().toISOString();
    persistLocalStore();
    if (!sync.applyingRemote) scheduleSyncPush();
  }

  function homeRecord(id) {
    if (!state.store.home[id]) {
      state.store.home[id] = { status: "unread", note: "", completedAt: "" };
    }
    return state.store.home[id];
  }

  function horribleRecord(book) {
    const stored = normalizeHorribleValue(state.store.horrible[book.id]);
    if (stored) return stored;
    return { status: book.defaultOwned ? "owned" : "need", completedAt: "" };
  }

  function maybeMigrateHsOwned() {
    if (!state.horrible || !state.store) return false;
    if (!state.store.migrations) state.store.migrations = {};
    if (state.store.migrations.hsVnOwned) return false;
    const stamp = stampNow();
    state.horrible.books.forEach((book) => {
      if (book.series !== "hs" || !hasVn(book) || book.id === "hs-21") return;
      const rec = normalizeHorribleValue(state.store.horrible[book.id]);
      if (!rec || rec.status !== "need") return;
      state.store.horrible[book.id] = persistHorribleValue({
        status: "owned",
        completedAt: "",
        updatedAt: stamp,
      });
    });
    state.store.migrations.hsVnOwned = stamp;
    saveStore();
    if (state.plan && state.horrible) renderAll();
    return true;
  }

  function maybeMigrateStoneAgeReading() {
    if (!state.horrible || !state.store) return false;
    if (!state.store.migrations) state.store.migrations = {};
    if (state.store.migrations.hhStoneAgeReading) return false;
    const book = state.horrible.books.find((item) => item.id === "hh-16");
    const stamp = stampNow();
    if (book) {
      const rec = horribleRecord(book);
      if (rec.status !== "read") {
        state.store.horrible[book.id] = persistHorribleValue({
          status: "reading",
          completedAt: "",
          updatedAt: stamp,
        });
      }
    }
    state.store.migrations.hhStoneAgeReading = stamp;
    saveStore();
    if (state.plan && state.horrible) renderAll();
    return true;
  }

  function maybeMigrateEgyptRead() {
    if (!state.horrible || !state.store) return false;
    if (!state.store.migrations) state.store.migrations = {};
    if (state.store.migrations.hhEgyptRead) return false;
    const book = state.horrible.books.find((item) => item.id === "hh-02");
    const stamp = stampNow();
    if (book) {
      const rec = horribleRecord(book);
      if (rec.status !== "read") {
        state.store.horrible[book.id] = persistHorribleValue({
          status: "read",
          completedAt: todayStamp(),
          updatedAt: stamp,
        });
      }
    }
    state.store.migrations.hhEgyptRead = stamp;
    saveStore();
    if (state.plan && state.horrible) renderAll();
    return true;
  }

  function runStoreMigrations() {
    const owned = maybeMigrateHsOwned();
    const reading = maybeMigrateStoneAgeReading();
    const egypt = maybeMigrateEgyptRead();
    return owned || reading || egypt;
  }

  function horribleStatus(book) {
    return horribleRecord(book).status;
  }

  function horribleOwnedStatus(status) {
    return status === "owned" || status === "reading" || status === "read";
  }

  function statusTriggerClass(status) {
    return status === "reading" ? " is-reading" : "";
  }

  function homeCompleted(status) {
    return status === "done" || status === "reread";
  }

  function hasVn(book) {
    return book.vnStatus === "vn" || Boolean(book.titleVn);
  }

  function seriesPublisher(seriesId) {
    const series = state.horrible.series.find((s) => s.id === seriesId);
    if (!series) return "";
    const match = String(series.vnName || "").match(/NXB [^)]+/);
    return match ? match[0] : "";
  }

  function vnBadge(book) {
    if (!hasVn(book)) return `<span class="badge badge-missing">Chưa có bản VN</span>`;
    const publisher = seriesPublisher(book.series);
    const label = publisher ? `Bản dịch VN · ${publisher}` : "Bản dịch VN";
    return `<span class="badge badge-vn">${escapeHtml(label)}</span>`;
  }

  function setHomeStatus(id, status) {
    const rec = homeRecord(id);
    rec.status = status;
    if (homeCompleted(status)) rec.completedAt = rec.completedAt || todayStamp();
    else rec.completedAt = "";
    rec.updatedAt = stampNow();
    saveStore();
    renderAll();
  }

  function setHomeNote(id, note) {
    const rec = homeRecord(id);
    rec.note = note;
    rec.updatedAt = stampNow();
    saveStore();
  }

  function setHorribleStatus(id, status) {
    const prev = normalizeHorribleValue(state.store.horrible[id]) || { status: "need", completedAt: "" };
    const next = {
      status,
      completedAt: status === "read" ? prev.completedAt || todayStamp() : "",
      updatedAt: stampNow(),
    };
    state.store.horrible[id] = persistHorribleValue(next);
    saveStore();
    renderAll();
  }

  function setCustomStatus(id, status) {
    const item = state.store.wishlist.find((w) => w.id === id);
    if (!item) return;
    item.status = status;
    item.completedAt = status === "read" ? item.completedAt || todayStamp() : "";
    item.updatedAt = stampNow();
    saveStore();
    renderAll();
  }

  function spriteStyle(cover) {
    return `background-image:url('horrible-sprites/${cover.sprite}');background-size:${cover.backgroundSize};background-position:${cover.backgroundPosition};`;
  }

  function planCoverThumb(book, extraClass) {
    return `<button type="button" class="cover-btn ${extraClass || ""}" data-open-cover="plan" data-id="${book.id}" aria-label="Xem bìa ${escapeHtml(book.title)}">
      <img src="covers/${book.id}.jpg" alt="Bìa ${escapeHtml(book.title)}" width="260" height="380" loading="lazy" decoding="async">
    </button>`;
  }

  function horribleCoverThumb(book, clickable) {
    if (book.cover) {
      const inner = `<span class="sprite-cover" style="${spriteStyle(book.cover)}"></span>`;
      if (!clickable) return `<div class="thumb thumb-horrible">${inner}</div>`;
      return `<button type="button" class="sprite-cover" style="${spriteStyle(book.cover)}" data-open-cover="horrible" data-id="${book.id}" aria-label="Xem bìa ${escapeHtml(book.titleVn || book.titleEn)}"></button>`;
    }
    const label = book.kind === "special" ? "Đặc biệt" : "Chưa có ảnh";
    return `<div class="cover-fallback">${escapeHtml(label)}</div>`;
  }

  function collectedReadBooks() {
    const items = [];
    state.plan.books.forEach((book) => {
      const rec = homeRecord(book.id);
      if (!homeCompleted(rec.status)) return;
      items.push({
        source: book.quarter === "STUDY" || book.quarter === "SLOW" ? "shelf" : "plan",
        id: book.id,
        title: book.title,
        subtitle: book.author,
        completedAt: rec.completedAt || "",
        status: rec.status,
        book,
      });
    });
    state.horrible.books.forEach((book) => {
      const rec = horribleRecord(book);
      if (rec.status !== "read") return;
      items.push({
        source: "horrible",
        id: book.id,
        title: hasVn(book) ? book.titleVn : book.titleEn,
        subtitle: [book.titleEn !== (hasVn(book) ? book.titleVn : book.titleEn) ? book.titleEn : "", book.author]
          .filter(Boolean)
          .join(" · "),
        completedAt: rec.completedAt || "",
        status: rec.status,
        book,
      });
    });
    state.store.wishlist.forEach((item) => {
      if (item.status !== "read") return;
      items.push({
        source: "horrible",
        id: item.id,
        title: item.title,
        subtitle: item.author || "Wishlist",
        completedAt: item.completedAt || "",
        status: item.status,
        custom: item,
      });
    });
    items.sort((a, b) => {
      if (a.completedAt && b.completedAt) return b.completedAt.localeCompare(a.completedAt);
      if (a.completedAt) return -1;
      if (b.completedAt) return 1;
      return a.title.localeCompare(b.title, "vi");
    });
    return items;
  }

  function collectedReadingBooks() {
    const items = [];
    state.plan.books.forEach((book) => {
      if (homeRecord(book.id).status !== "reading") return;
      items.push({
        source: isShelfBook(book) ? "shelf" : "plan",
        id: book.id,
        title: book.title,
        subtitle: book.author,
        book,
      });
    });
    state.horrible.books.forEach((book) => {
      if (horribleStatus(book) !== "reading") return;
      const title = hasVn(book) ? book.titleVn : book.titleEn;
      items.push({
        source: "horrible",
        id: book.id,
        title,
        subtitle: [hasVn(book) && book.titleEn !== title ? book.titleEn : "", book.author]
          .filter(Boolean)
          .join(" · "),
        book,
      });
    });
    state.store.wishlist.forEach((item) => {
      if (item.status !== "reading") return;
      items.push({
        source: "horrible",
        id: item.id,
        title: item.title,
        subtitle: item.author || "Wishlist",
        custom: item,
      });
    });
    return items;
  }

  function homeCounts() {
    let planDone = 0;
    let planReading = 0;
    let planTotal = 0;
    state.plan.books.forEach((book) => {
      const status = homeRecord(book.id).status;
      if (status === "reading") planReading += 1;
      if (book.quarter === "STUDY" || book.quarter === "SLOW") return;
      planTotal += 1;
      if (homeCompleted(status)) planDone += 1;
    });
    let horribleOwned = 0;
    let horribleRead = 0;
    let horribleReading = 0;
    state.horrible.books.forEach((book) => {
      const status = horribleStatus(book);
      if (horribleOwnedStatus(status)) horribleOwned += 1;
      if (status === "read") horribleRead += 1;
      if (status === "reading") horribleReading += 1;
    });
    const customRead = state.store.wishlist.filter((w) => w.status === "read").length;
    const customReading = state.store.wishlist.filter((w) => w.status === "reading").length;
    return {
      readTotal: planDone + horribleRead + customRead,
      reading: planReading + horribleReading + customReading,
      planDone,
      planTotal,
      horribleOwned,
      horribleTotal: state.horrible.books.length,
      horribleRead,
      chaptersRead: chapterReadTotal(),
    };
  }

  function renderHome() {
    const c = homeCounts();
    els.homeScores.innerHTML = `
      <button type="button" class="score-card" data-home-jump="read">
        <p class="score-num up">${c.readTotal}</p>
        <p class="score-label">Đã đọc năm nay</p>
      </button>
      <button type="button" class="score-card" data-home-jump="reading">
        <p class="score-num pri">${c.reading}</p>
        <p class="score-label">Đang đọc</p>
      </button>
      <button type="button" class="score-card" data-home-jump="plan">
        <p class="score-num">${c.planDone} / ${c.planTotal}</p>
        <p class="score-label">Reading plan</p>
      </button>
      <button type="button" class="score-card" data-home-jump="horrible">
        <p class="score-num">${c.horribleOwned} / ${c.horribleTotal}</p>
        <p class="score-label">Horrible Science · ${c.horribleRead} đã đọc</p>
      </button>
      <button type="button" class="score-card" data-home-jump="shelf">
        <p class="score-num pri">${c.chaptersRead}</p>
        <p class="score-label">Chương đã đọc năm 2027</p>
      </button>
    `;

    els.homeQuarters.innerHTML = state.plan.quarters
      .map((q) => {
        const total = q.bookIds.length;
        const done = q.bookIds.filter((id) => homeCompleted(homeRecord(id).status)).length;
        const pct = total ? Math.round((done / total) * 100) : 0;
        return `
          <button type="button" class="q-item" data-quarter-jump="${q.id}">
            <p class="q-name">${QUARTER_LABEL[q.id]}</p>
            <p class="q-count">${done} / ${total}</p>
            <div class="q-bar" aria-hidden="true"><span style="width:${pct}%"></span></div>
          </button>
        `;
      })
      .join("");

    const readBooks = collectedReadBooks();
    const readCount = document.getElementById("home-read-count");
    if (readCount) readCount.textContent = `(${readBooks.length})`;
    if (!readBooks.length) {
      els.homeReadList.innerHTML = `
        <div class="empty">
          <p>Chưa có cuốn nào được đánh dấu đã đọc.</p>
          <div class="empty-actions">
            <button type="button" class="btn btn-outline" data-tab="plan">Mở Reading plan</button>
            <button type="button" class="btn btn-outline" data-tab="shelf">Mở Học &amp; Đọc chậm</button>
            <button type="button" class="btn btn-outline" data-tab="horrible">Mở Horrible Science</button>
          </div>
        </div>
      `;
    } else {
      els.homeReadList.innerHTML = `<div class="read-list">${readBooks
        .map((item) => {
          const cover =
            item.source === "plan" || item.source === "shelf"
              ? `<div class="thumb thumb-home"><img src="covers/${item.book.id}.jpg" alt="" width="48" height="70"></div>`
              : item.book
                ? item.book.cover
                  ? `<div class="thumb thumb-horrible"><span class="sprite-cover" style="${spriteStyle(item.book.cover)}"></span></div>`
                  : `<div class="thumb cover-fallback">HS</div>`
                : `<div class="thumb cover-fallback">WL</div>`;
          const source = item.source === "plan" ? "Reading plan" : item.source === "shelf" ? "Học & Đọc chậm" : "Horrible";
          const date = item.completedAt ? `<p class="done-date">${formatDate(item.completedAt)}</p>` : "";
          return `
            <article class="read-item">
              ${cover}
              <div>
                <h3>${escapeHtml(item.title)}</h3>
                <p class="meta">${escapeHtml(item.subtitle)}</p>
                ${date}
              </div>
              <span class="source-tag">${source}</span>
            </article>
          `;
        })
        .join("")}</div>`;
    }

    const reading = collectedReadingBooks();
    const readingCount = document.getElementById("home-reading-count");
    if (readingCount) readingCount.textContent = `(${reading.length})`;
    els.homeReadingBlock.hidden = reading.length === 0;
    applyHomeFold();
    els.homeReadingList.innerHTML = reading
      .map((item) => {
        const cover =
          item.source === "plan" || item.source === "shelf"
            ? `<div class="thumb thumb-home"><img src="covers/${item.book.id}.jpg" alt="" width="48" height="70"></div>`
            : item.book
              ? item.book.cover
                ? `<div class="thumb thumb-horrible"><span class="sprite-cover" style="${spriteStyle(item.book.cover)}"></span></div>`
                : `<div class="thumb cover-fallback">HS</div>`
              : `<div class="thumb cover-fallback">WL</div>`;
        const source = item.source === "horrible" ? `<span class="source-tag">Horrible</span>` : "";
        const markAttr = item.custom
          ? `data-mark-custom-read="${escapeHtml(item.id)}"`
          : item.source === "horrible"
            ? `data-mark-horrible-read="${escapeHtml(item.id)}"`
            : `data-mark-read="${escapeHtml(item.id)}"`;
        return `
          <article class="reading-item">
            ${cover}
            <div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="meta">${escapeHtml(item.subtitle)}</p>
              ${source}
            </div>
            <button type="button" class="btn btn-outline" ${markAttr}>Đánh dấu đã đọc</button>
          </article>
        `;
      })
      .join("");
  }

  function isShelfBook(book) {
    return book.quarter === "STUDY" || book.quarter === "SLOW";
  }

  function corePlanBooks() {
    return state.plan.books.filter((book) => !isShelfBook(book));
  }

  function shelfPlanBooks() {
    return state.plan.books.filter((book) => isShelfBook(book));
  }

  function planStatusCounts() {
    const counts = { unread: 0, reading: 0, done: 0, reread: 0 };
    corePlanBooks().forEach((book) => {
      counts[homeRecord(book.id).status] += 1;
    });
    return counts;
  }

  function filteredPlanBooks() {
    const f = state.planFilters;
    return corePlanBooks().filter((book) => {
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

  function filteredShelfBooks() {
    const f = state.shelfFilters;
    return shelfPlanBooks().filter((book) => {
      const rec = homeRecord(book.id);
      if (f.status !== "all" && rec.status !== f.status) return false;
      const blob = [book.id, book.title, book.originalTitle, book.author, book.publisher, book.domain, book.whyHere]
        .filter(Boolean)
        .join(" ");
      return matchesQuery(blob, f.q);
    });
  }

  function shelfFiltersActive() {
    const f = state.shelfFilters;
    return f.status !== "all" || Boolean(f.q.trim());
  }

  function shelfFilterKey() {
    const f = state.shelfFilters;
    return [f.status, f.q.trim()].join("|");
  }

  function planFiltersActive() {
    const f = state.planFilters;
    return f.quarter !== "all" || f.format !== "all" || f.status !== "all" || f.domain !== "all" || Boolean(f.q.trim());
  }

  function planFilterKey() {
    const f = state.planFilters;
    return [f.quarter, f.format, f.status, f.domain, f.q.trim()].join("|");
  }

  function normalizeChapterUnit(value) {
    if (!value || typeof value !== "object") return null;
    return {
      done: Boolean(value.done),
      updatedAt: typeof value.updatedAt === "string" ? value.updatedAt : "",
    };
  }

  function normalizeChapterBook(value) {
    const next = { units: {}, badges: {}, count: 0, countUpdatedAt: "", updatedAt: "" };
    if (!value || typeof value !== "object") return next;
    if (value.units && typeof value.units === "object") {
      Object.entries(value.units).forEach(([id, unit]) => {
        const rec = normalizeChapterUnit(unit);
        if (rec) next.units[id] = rec;
      });
    }
    if (value.badges && typeof value.badges === "object") {
      Object.entries(value.badges).forEach(([key, stamp]) => {
        if (typeof stamp === "string" && stamp) next.badges[key] = stamp;
      });
    }
    const count = Number(value.count);
    if (Number.isInteger(count) && count > 0 && count <= 400) next.count = count;
    if (typeof value.countUpdatedAt === "string") next.countUpdatedAt = value.countUpdatedAt;
    if (typeof value.updatedAt === "string") next.updatedAt = value.updatedAt;
    return next;
  }

  function normalizeChapters(value) {
    const next = {};
    if (!value || typeof value !== "object") return next;
    Object.entries(value).forEach(([id, book]) => {
      next[id] = normalizeChapterBook(book);
    });
    return next;
  }

  function chapterBook(id) {
    if (!state.store.chapters) state.store.chapters = {};
    if (!state.store.chapters[id]) state.store.chapters[id] = normalizeChapterBook(null);
    return state.store.chapters[id];
  }

  function chapterUnits(book) {
    const toc = state.toc[book.id] || {};
    if (Array.isArray(toc.units) && toc.units.length) {
      return toc.units.map((title, index) => ({ id: String(index + 1), title }));
    }
    const count = toc.userCount ? chapterBook(book.id).count : Number(toc.count) || 0;
    const prefix = toc.labelPrefix || "Chương";
    return Array.from({ length: count }, (_, index) => ({
      id: String(index + 1),
      title: `${prefix} ${index + 1}`,
    }));
  }

  function chapterProgress(book) {
    const units = chapterUnits(book);
    const rec = chapterBook(book.id);
    const done = units.filter((unit) => rec.units[unit.id] && rec.units[unit.id].done).length;
    return { units, done, total: units.length, rec };
  }

  function chapterReadTotal() {
    if (!state.plan || !state.store) return 0;
    return state.plan.books
      .filter((book) => isShelfBook(book))
      .reduce((sum, book) => sum + chapterProgress(book).done, 0);
  }

  function chapterUnitLabel(book) {
    const toc = state.toc[book.id] || {};
    return toc.unit || "chương";
  }

  function chapterBlock(book) {
    const progress = chapterProgress(book);
    const toc = state.toc[book.id] || {};
    const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
    const open = state.chapterOpen.has(book.id);
    const badges = ["25", "50", "75", "100"]
      .filter((key) => progress.rec.badges[key])
      .map((key) => `<span class="chapter-badge">${key}%</span>`)
      .join("");
    const countForm = toc.userCount
      ? `<label class="chapter-count-form">Số chương
          <input type="number" min="1" max="400" inputmode="numeric" data-chapter-count="${book.id}" value="${progress.rec.count || ""}">
        </label>`
      : "";
    const list = progress.units
      .map((unit) => {
        const checked = progress.rec.units[unit.id] && progress.rec.units[unit.id].done ? "checked" : "";
        return `<label class="chapter-item">
          <input type="checkbox" data-chapter-book="${book.id}" data-chapter-tick="${unit.id}" ${checked}>
          <span>${escapeHtml(unit.title)}</span>
        </label>`;
      })
      .join("");
    return `
      <div class="chapter-progress">
        <div class="chapter-progress-row">
          <span class="chapter-count">${progress.done} / ${progress.total} ${escapeHtml(chapterUnitLabel(book))}</span>
          <button type="button" class="btn btn-outline chapter-toggle" data-chapter-toggle="${book.id}" aria-expanded="${open}">Mục lục</button>
        </div>
        <div class="chapter-bar" aria-hidden="true"><span style="width:${pct}%"></span></div>
        <div class="chapter-badges">${badges}</div>
        ${countForm}
        <div class="chapter-list${open ? " is-open" : ""}">${list}</div>
      </div>
    `;
  }

  function chapterToast(done, total) {
    const lines = [
      "Thêm một chương. Sách dài cũng phải chịu.",
      "Tick xong rồi, não vẫn còn chỗ.",
      "Một chương nữa, kệ sách bớt nặng.",
      "Đọc tiếp đi, chương sau đang chờ.",
    ];
    if (done === total) return "Hết sách rồi. Đánh dấu đã đọc luôn cho gọn.";
    if (done / total >= 0.75) return "Ba phần tư rồi, đừng dừng ở đây.";
    if (done / total >= 0.5) return "Quá nửa cuốn. Phần còn lại đang nhìn anh.";
    if (done / total >= 0.25) return "Một phần tư. Nhịp này ổn đấy.";
    return lines[done % lines.length];
  }

  function refreshChapterBadges(book) {
    const progress = chapterProgress(book);
    if (!progress.total) return;
    const pct = (progress.done / progress.total) * 100;
    const stamp = stampNow();
    [25, 50, 75, 100].forEach((mark) => {
      if (pct >= mark && !progress.rec.badges[String(mark)]) progress.rec.badges[String(mark)] = stamp;
    });
  }

  function toggleChapter(bookId, unitId) {
    const book = state.plan.books.find((item) => item.id === bookId);
    if (!book) return;
    const rec = chapterBook(bookId);
    const prev = rec.units[unitId] || { done: false, updatedAt: "" };
    const stamp = stampNow();
    rec.units[unitId] = { done: !prev.done, updatedAt: stamp };
    rec.updatedAt = stamp;
    refreshChapterBadges(book);
    const progress = chapterProgress(book);
    saveStore();
    if (prev.done) {
      renderAll();
      return;
    }
    toast(chapterToast(progress.done, progress.total));
    if (progress.total && progress.done === progress.total && !homeCompleted(homeRecord(bookId).status)) {
      setHomeStatus(bookId, "done");
      return;
    }
    renderAll();
  }

  function setChapterCount(bookId, raw) {
    const count = Number(raw);
    if (!Number.isInteger(count) || count < 1 || count > 400) return;
    const rec = chapterBook(bookId);
    const stamp = stampNow();
    rec.count = count;
    rec.countUpdatedAt = stamp;
    rec.updatedAt = stamp;
    const book = state.plan.books.find((item) => item.id === bookId);
    if (book) refreshChapterBadges(book);
    saveStore();
    renderAll();
  }

  function mergeChapterBook(localVal, remoteVal, localNewer) {
    const local = normalizeChapterBook(localVal);
    const remote = normalizeChapterBook(remoteVal);
    const next = normalizeChapterBook(null);
    const ids = new Set([...Object.keys(local.units), ...Object.keys(remote.units)]);
    ids.forEach((id) => {
      const a = local.units[id];
      const b = remote.units[id];
      if (!a) next.units[id] = b;
      else if (!b) next.units[id] = a;
      else next.units[id] = pickNewerRecord(a, b, localNewer);
    });
    const badgeKeys = new Set([...Object.keys(local.badges), ...Object.keys(remote.badges)]);
    badgeKeys.forEach((key) => {
      const a = local.badges[key];
      const b = remote.badges[key];
      if (a && b) next.badges[key] = parseTime(a) <= parseTime(b) ? a : b;
      else next.badges[key] = a || b;
    });
    if (parseTime(local.countUpdatedAt) || parseTime(remote.countUpdatedAt)) {
      const useLocal = parseTime(local.countUpdatedAt) >= parseTime(remote.countUpdatedAt);
      next.count = useLocal ? local.count : remote.count;
      next.countUpdatedAt = useLocal ? local.countUpdatedAt : remote.countUpdatedAt;
    }
    next.updatedAt = parseTime(local.updatedAt) >= parseTime(remote.updatedAt) ? local.updatedAt : remote.updatedAt;
    return next;
  }

  function mergeChapters(localChapters, remoteChapters, localNewer) {
    const next = {};
    const ids = new Set([...Object.keys(localChapters || {}), ...Object.keys(remoteChapters || {})]);
    ids.forEach((id) => {
      next[id] = mergeChapterBook(localChapters && localChapters[id], remoteChapters && remoteChapters[id], localNewer);
    });
    return next;
  }

  function planCard(book) {
    const rec = homeRecord(book.id);
    const formatLabel = book.format === "ebook" ? "Ebook" : "Sách giấy";
    const reread = book.rereadCandidate ? `<span class="plan-inline-tag">Gợi ý đọc lại</span>` : "";
    const noteOpen = rec.note ? "is-open" : "";
    const donePressed = rec.status === "done" || rec.status === "reread";
    return `
      <article class="plan-row" data-book-id="${book.id}">
        <div class="plan-row-main">
          <span class="plan-step">#${book.order}</span>
          ${planCoverThumb(book, "plan-cover")}
          <div class="plan-row-copy">
            <h3>${escapeHtml(book.title)} <span class="plan-inline-tag">${formatLabel}</span>${reread}</h3>
            <p class="plan-row-meta">${escapeHtml(book.author)} · ${escapeHtml(book.whyHere)}</p>
          </div>
          <div class="plan-row-controls">
            <button type="button" class="btn btn-outline" data-plan-done="${book.id}" aria-pressed="${donePressed}">Đã đọc</button>
            <div class="dd" data-dd="plan-card-${book.id}" data-card-status="${book.id}">
              <button type="button" class="btn btn-outline dd-trigger${statusTriggerClass(rec.status)}" aria-haspopup="listbox" aria-expanded="false">${HOME_STATUSES.find((s) => s.id === rec.status).label}</button>
              <div class="dd-menu" hidden role="listbox"></div>
            </div>
            <button type="button" class="note-toggle" data-note-toggle="${book.id}">Ghi chú</button>
          </div>
        </div>
        <div class="note-box ${noteOpen}" data-note-box="${book.id}">
          <input class="note-input" data-plan-note="${book.id}" maxlength="280" value="${escapeHtml(rec.note)}" placeholder="Ghi chú của anh">
        </div>
        ${isShelfBook(book) ? chapterBlock(book) : ""}
      </article>
    `;
  }

  function renderPlan() {
    const counts = planStatusCounts();
    els.planScores.innerHTML = HOME_STATUSES.map((s) => {
      const pressed = state.planFilters.status === s.id;
      return `
        <button type="button" class="score-card" data-plan-status-filter="${s.id}" aria-pressed="${pressed}">
          <p class="score-num ${s.id === "done" || s.id === "reread" ? "up" : s.id === "reading" ? "pri" : ""}">${counts[s.id]}</p>
          <p class="score-label">${s.label}</p>
        </button>
      `;
    }).join("");

    const books = filteredPlanBooks();
    const visibleGroups = [];
    if (!books.length) {
      els.planList.innerHTML = `<div class="empty">Không có cuốn nào khớp bộ lọc hiện tại.</div>`;
    } else {
      const filterKey = planFilterKey();
      if (planFiltersActive() && filterKey !== lastPlanFilterKey) {
        PLAN_GROUP_ORDER.forEach((quarterId) => {
          if (books.some((book) => book.quarter === quarterId)) state.planExpanded.add(quarterId);
        });
      }
      lastPlanFilterKey = filterKey;
      els.planList.innerHTML = PLAN_GROUP_ORDER.map((quarterId) => {
        const items = books
          .filter((book) => book.quarter === quarterId)
          .sort((a, b) => a.order - b.order);
        if (!items.length) return "";
        visibleGroups.push(quarterId);
        const done = items.filter((book) => homeCompleted(homeRecord(book.id).status)).length;
        const open = state.planExpanded.has(quarterId);
        const title = PLAN_GROUP_TITLE[quarterId];
        return `
          <section class="plan-group${open ? " is-open" : ""}" data-quarter="${quarterId}">
            <button type="button" class="plan-group-toggle" data-plan-group-toggle="${quarterId}" aria-expanded="${open}">
              <span class="plan-chevron" aria-hidden="true"></span>
              <span class="plan-group-title"><strong>${escapeHtml(title.label)}</strong> · ${escapeHtml(title.detail)}</span>
              <span class="plan-group-count">${done} / ${items.length} đã đọc</span>
            </button>
            <div class="plan-group-body">
              <div class="plan-rows">${items.map(planCard).join("")}</div>
            </div>
          </section>
        `;
      }).join("");
      books.forEach((book) => {
        const rec = homeRecord(book.id);
        mountDropdown(`plan-card-${book.id}`, {
          labelPrefix: "",
          value: rec.status,
          options: HOME_STATUSES.map((s) => ({ value: s.id, label: s.label })),
          onChange: (value) => setHomeStatus(book.id, value),
          compact: true,
        });
      });
    }
    syncDropdown("plan-quarter", state.planFilters.quarter);
    syncDropdown("plan-format", state.planFilters.format);
    syncDropdown("plan-status", state.planFilters.status);
    syncDropdown("plan-domain", state.planFilters.domain);
  }

  function renderShelf() {
    const books = filteredShelfBooks();
    const visibleGroups = [];
    if (!books.length) {
      els.shelfList.innerHTML = `<div class="empty">Không có cuốn nào khớp bộ lọc hiện tại.</div>`;
    } else {
      const filterKey = shelfFilterKey();
      if (shelfFiltersActive() && filterKey !== lastShelfFilterKey) {
        SHELF_GROUP_ORDER.forEach((quarterId) => {
          if (books.some((book) => book.quarter === quarterId)) state.shelfExpanded.add(quarterId);
        });
      }
      lastShelfFilterKey = filterKey;
      els.shelfList.innerHTML = SHELF_GROUP_ORDER.map((quarterId) => {
        const items = books
          .filter((book) => book.quarter === quarterId)
          .sort((a, b) => a.order - b.order);
        if (!items.length) return "";
        visibleGroups.push(quarterId);
        const done = items.filter((book) => homeCompleted(homeRecord(book.id).status)).length;
        const open = state.shelfExpanded.has(quarterId);
        const title = PLAN_GROUP_TITLE[quarterId];
        return `
          <section class="plan-group${open ? " is-open" : ""}" data-quarter="${quarterId}">
            <button type="button" class="plan-group-toggle" data-shelf-group-toggle="${quarterId}" aria-expanded="${open}">
              <span class="plan-chevron" aria-hidden="true"></span>
              <span class="plan-group-title"><strong>${escapeHtml(title.label)}</strong> · ${escapeHtml(title.detail)}</span>
              <span class="plan-group-count">${done} / ${items.length} đã đọc</span>
            </button>
            <div class="plan-group-body">
              <div class="plan-rows">${items.map(planCard).join("")}</div>
            </div>
          </section>
        `;
      }).join("");
      books.forEach((book) => {
        const rec = homeRecord(book.id);
        mountDropdown(`plan-card-${book.id}`, {
          labelPrefix: "",
          value: rec.status,
          options: HOME_STATUSES.map((s) => ({ value: s.id, label: s.label })),
          onChange: (value) => setHomeStatus(book.id, value),
          compact: true,
        });
      });
    }
    syncDropdown("shelf-status", state.shelfFilters.status);
  }

  function horribleCounts() {
    const books = state.horrible.books;
    return {
      vn: books.filter(hasVn).length,
      need: books.filter((b) => horribleStatus(b) === "need").length,
      owned: books.filter((b) => horribleOwnedStatus(horribleStatus(b))).length,
      reading: books.filter((b) => horribleStatus(b) === "reading").length,
      read: books.filter((b) => horribleStatus(b) === "read").length,
    };
  }

  function filteredHorribleBooks() {
    const f = state.horribleFilters;
    const items = state.horrible.books.filter((book) => {
      if (f.series !== "all" && book.series !== f.series) return false;
      if (f.vn === "vn" && !hasVn(book)) return false;
      if (f.vn === "missing" && hasVn(book)) return false;
      if (f.kind === "main" && book.kind !== "main") return false;
      if (f.kind === "special" && book.kind === "main") return false;
      if (f.status !== "all" && horribleStatus(book) !== f.status) return false;
      const blob = [book.id, book.titleEn, book.titleVn, book.author, book.seriesName, book.note, book.vnStatusLabel]
        .filter(Boolean)
        .join(" ");
      return matchesQuery(blob, f.q);
    });
    items.sort((a, b) => {
      const av = hasVn(a) ? 0 : 1;
      const bv = hasVn(b) ? 0 : 1;
      if (av !== bv) return av - bv;
      return 0;
    });
    return items;
  }

  function horribleCard(book) {
    const status = horribleStatus(book);
    const primary = hasVn(book) ? book.titleVn : book.titleEn;
    const secondary = hasVn(book) ? `<p class="orig">${escapeHtml(book.titleEn)}</p>` : "";
    const kindLabel = book.kind === "special" ? "Đặc biệt" : book.kind === "shelf" ? "Kệ kèm" : "Sách chính";
    return `
      <article class="horrible-card" data-horrible-id="${book.id}">
        ${horribleCoverThumb(book, true)}
        <div class="card-body">
          <div class="badges">
            ${vnBadge(book)}
            <span class="badge">${escapeHtml(book.seriesName)}</span>
            <span class="badge">${kindLabel}</span>
          </div>
          <h3>${escapeHtml(primary)}</h3>
          ${secondary}
          <p class="meta">${escapeHtml(book.author)}${book.year ? ` · ${book.year}` : ""}</p>
          <div class="controls">
            <div class="dd" data-dd="horrible-card-${book.id}">
              <button type="button" class="btn btn-outline dd-trigger${statusTriggerClass(status)}" aria-haspopup="listbox" aria-expanded="false">${HORRIBLE_STATUSES.find((s) => s.id === status).label}</button>
              <div class="dd-menu" hidden role="listbox"></div>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function horribleRoadBooks() {
    const byId = new Map(state.horrible.books.map((book) => [book.id, book]));
    const books = HORRIBLE_ROAD_ORDER.map((id) => byId.get(id)).filter(Boolean);
    const seen = new Set(books.map((book) => book.id));
    state.horrible.books.forEach((book) => {
      if (!seen.has(book.id)) books.push(book);
    });
    return books.filter((book) => horribleOwnedStatus(horribleStatus(book)));
  }

  function horribleRoadTitle(book) {
    return hasVn(book) ? book.titleVn : book.titleEn;
  }

  function horribleRoadReason(book, prev) {
    if (!prev) return "Mở lộ trình bằng cuốn đang có trên kệ.";
    const prevTitle = horribleRoadTitle(prev);
    if (book.series === prev.series) return `Sau ${prevTitle}, đọc tiếp trong cùng bộ.`;
    return `Sau ${prevTitle}, chuyển sang cuốn tiếp theo đang có.`;
  }

  function horribleRoadRow(book, order, prev) {
    const status = horribleStatus(book);
    const primary = horribleRoadTitle(book);
    const reason = horribleRoadReason(book, prev);
    const cover = book.cover
      ? `<button type="button" class="sprite-cover road-cover" style="${spriteStyle(book.cover)}" data-open-cover="horrible" data-id="${book.id}" aria-label="Xem bìa ${escapeHtml(primary)}"></button>`
      : `<div class="cover-fallback road-cover">${escapeHtml((book.series || "hs").toUpperCase())}</div>`;
    return `
      <article class="plan-row" data-horrible-road-id="${book.id}">
        <div class="plan-row-main">
          <span class="plan-step">#${order}</span>
          ${cover}
          <div class="plan-row-copy">
            <h3>${escapeHtml(primary)}${hasVn(book) ? ` <span class="badge badge-vn road-badge">Bản dịch VN</span>` : ""}</h3>
            <p class="plan-row-meta">${escapeHtml(reason)}</p>
          </div>
          <div class="plan-row-controls">
            <div class="dd" data-dd="horrible-road-${book.id}">
              <button type="button" class="btn btn-outline dd-trigger${statusTriggerClass(status)}" aria-haspopup="listbox" aria-expanded="false">${HORRIBLE_STATUSES.find((s) => s.id === status).label}</button>
              <div class="dd-menu" hidden role="listbox"></div>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderHorribleRoadmap() {
    const books = horribleRoadBooks();
    if (!books.length) {
      els.horribleRoadmap.innerHTML = `<div class="empty"><p>Chưa có cuốn nào trên kệ để đọc.</p></div>`;
      return;
    }
    const flowIndex = new Map(books.map((book, index) => [book.id, index]));
    const readBooks = books.filter((book) => horribleStatus(book) === "read");
    const restBooks = books.filter((book) => horribleStatus(book) !== "read");
    const display = readBooks.concat(restBooks);
    const rowsFor = (group, offset) =>
      group
        .map((book, index) => {
          const prevIndex = flowIndex.get(book.id) - 1;
          const prev = prevIndex >= 0 ? books[prevIndex] : null;
          return horribleRoadRow(book, offset + index + 1, prev);
        })
        .join("");
    const readOpen = state.roadReadExpanded === true;
    const readSection = readBooks.length
      ? `<section class="road-read${readOpen ? " is-open" : ""}">
          <button type="button" class="road-read-toggle" data-road-read-toggle aria-expanded="${readOpen}" aria-controls="horrible-road-read">
            <span class="plan-chevron" aria-hidden="true"></span>
            <span class="road-read-title">Đã đọc</span>
            <span class="plan-group-count">${readBooks.length}</span>
          </button>
          <div class="road-read-body" id="horrible-road-read">
            <div class="plan-rows">${rowsFor(readBooks, 0)}</div>
          </div>
        </section>`
      : "";
    const restSection = restBooks.length ? `<div class="plan-rows">${rowsFor(restBooks, readBooks.length)}</div>` : "";
    els.horribleRoadmap.innerHTML = `${readSection}${restSection}`;
    display.forEach((book) => {
      mountDropdown(`horrible-road-${book.id}`, {
        labelPrefix: "",
        value: horribleStatus(book),
        options: HORRIBLE_STATUSES.map((s) => ({ value: s.id, label: s.label })),
        onChange: (value) => setHorribleStatus(book.id, value),
        compact: true,
      });
    });
  }

  function setHorribleView(view) {
    state.horribleView = view === "collection" ? "collection" : "roadmap";
    document.querySelectorAll("[data-horrible-view]").forEach((btn) => {
      const active = btn.getAttribute("data-horrible-view") === state.horribleView;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    els.horribleRoadmap.hidden = state.horribleView !== "roadmap";
    els.horribleCollection.hidden = state.horribleView !== "collection";
    renderHorrible();
  }

  function renderHorrible() {
    document.querySelectorAll("[data-horrible-view]").forEach((btn) => {
      const active = btn.getAttribute("data-horrible-view") === state.horribleView;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    els.horribleRoadmap.hidden = state.horribleView !== "roadmap";
    els.horribleCollection.hidden = state.horribleView !== "collection";
    if (state.horribleView === "roadmap") {
      renderHorribleRoadmap();
      return;
    }
    const counts = horribleCounts();
    const tiles = [
      { id: "vn", label: "Có bản dịch VN", value: counts.vn, filter: "vn" },
      { id: "need", label: "Cần mua", value: counts.need, filter: "need" },
      { id: "owned", label: "Đã có", value: counts.owned, filter: "owned" },
      { id: "reading", label: "Đang đọc", value: counts.reading, filter: "reading" },
      { id: "read", label: "Đã đọc", value: counts.read, filter: "read" },
    ];
    els.horribleScores.innerHTML = tiles
      .map((tile) => {
        const pressed =
          tile.id === "vn" ? state.horribleFilters.vn === "vn" : state.horribleFilters.status === tile.filter;
        const numClass = tile.id === "read" ? "up" : tile.id === "vn" || tile.id === "reading" ? "pri" : "";
        return `
          <button type="button" class="score-card" data-horrible-tile="${tile.id}" aria-pressed="${pressed}">
            <p class="score-num ${numClass}">${tile.value}</p>
            <p class="score-label">${tile.label}</p>
          </button>
        `;
      })
      .join("");

    const books = filteredHorribleBooks();
    if (!books.length) {
      els.horribleList.innerHTML = `<div class="empty">Không có cuốn Horrible nào khớp bộ lọc hiện tại.</div>`;
    } else {
      els.horribleList.innerHTML = books.map(horribleCard).join("");
      books.forEach((book) => {
        mountDropdown(`horrible-card-${book.id}`, {
          labelPrefix: "",
          value: horribleStatus(book),
          options: HORRIBLE_STATUSES.map((s) => ({ value: s.id, label: s.label })),
          onChange: (value) => setHorribleStatus(book.id, value),
          compact: true,
        });
      });
    }
    syncDropdown("horrible-series", state.horribleFilters.series);
    syncDropdown("horrible-vn", state.horribleFilters.vn);
    syncDropdown("horrible-kind", state.horribleFilters.kind);
    syncDropdown("horrible-status", state.horribleFilters.status);
    renderCustomWishlist();
  }

  function renderCustomWishlist() {
    const items = state.store.wishlist;
    if (!items.length) {
      els.customList.innerHTML = `<div class="empty">Chưa có sách tự thêm.</div>`;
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
                <div class="dd" data-dd="custom-card-${escapeHtml(item.id)}">
                  <button type="button" class="btn btn-outline dd-trigger${statusTriggerClass(item.status)}" aria-haspopup="listbox" aria-expanded="false">${HORRIBLE_STATUSES.find((s) => s.id === item.status).label}</button>
                  <div class="dd-menu" hidden role="listbox"></div>
                </div>
                <button type="button" class="btn btn-outline" data-custom-remove="${escapeHtml(item.id)}">Xóa</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
    items.forEach((item) => {
      mountDropdown(`custom-card-${item.id}`, {
        labelPrefix: "",
        value: item.status,
        options: HORRIBLE_STATUSES.map((s) => ({ value: s.id, label: s.label })),
        onChange: (value) => setCustomStatus(item.id, value),
        compact: true,
      });
    });
  }

  function renderAll() {
    closeDropdown();
    renderHome();
    renderPlan();
    renderShelf();
    renderHorrible();
  }

  function setTab(tab) {
    state.tab = tab;
    document.querySelectorAll(".nav-item").forEach((btn) => {
      const active = btn.getAttribute("data-tab") === tab;
      btn.classList.toggle("is-active", active);
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    Object.entries(els.panels).forEach(([id, panel]) => {
      panel.hidden = id !== tab;
    });
    closeDropdown();
  }

  function fillStaticDropdowns() {
    mountDropdown("plan-quarter", {
      labelPrefix: "Nhóm",
      value: "all",
      options: [
        { value: "all", label: "Tất cả" },
        { value: "Q1", label: "Q1" },
        { value: "Q2", label: "Q2" },
        { value: "Q3", label: "Q3" },
        { value: "Q4", label: "Q4" },
      ],
      onChange: (value) => {
        state.planFilters.quarter = value;
        renderPlan();
      },
    });
    mountDropdown("plan-format", {
      labelPrefix: "Định dạng",
      value: "all",
      options: [
        { value: "all", label: "Tất cả" },
        { value: "paperback", label: "Sách giấy" },
        { value: "ebook", label: "Ebook" },
      ],
      onChange: (value) => {
        state.planFilters.format = value;
        renderPlan();
      },
    });
    mountDropdown("plan-status", {
      labelPrefix: "Trạng thái",
      value: "all",
      options: [{ value: "all", label: "Tất cả" }, ...HOME_STATUSES.map((s) => ({ value: s.id, label: s.label }))],
      onChange: (value) => {
        state.planFilters.status = value;
        renderPlan();
      },
    });
    const domains = [...new Set(corePlanBooks().map((b) => b.domain))].sort((a, b) => a.localeCompare(b, "vi"));
    mountDropdown("plan-domain", {
      labelPrefix: "Chủ đề",
      value: "all",
      options: [{ value: "all", label: "Tất cả" }, ...domains.map((d) => ({ value: d, label: d }))],
      onChange: (value) => {
        state.planFilters.domain = value;
        renderPlan();
      },
    });
    mountDropdown("shelf-status", {
      labelPrefix: "Trạng thái",
      value: "all",
      options: [{ value: "all", label: "Tất cả" }, ...HOME_STATUSES.map((s) => ({ value: s.id, label: s.label }))],
      onChange: (value) => {
        state.shelfFilters.status = value;
        renderShelf();
      },
    });
    mountDropdown("horrible-series", {
      labelPrefix: "Bộ sách",
      value: "all",
      options: [
        { value: "all", label: "Tất cả 6 bộ" },
        ...state.horrible.series.map((s) => ({
          value: s.id,
          label: `${s.name} (${s.counts.total})`,
        })),
      ],
      onChange: (value) => {
        state.horribleFilters.series = value;
        renderHorrible();
      },
    });
    mountDropdown("horrible-vn", {
      labelPrefix: "Bản dịch VN",
      value: "all",
      options: [
        { value: "all", label: "Tất cả" },
        { value: "vn", label: "Chỉ bản dịch VN" },
        { value: "missing", label: "Chưa có bản VN" },
      ],
      onChange: (value) => {
        state.horribleFilters.vn = value;
        renderHorrible();
      },
    });
    mountDropdown("horrible-kind", {
      labelPrefix: "Loại",
      value: "all",
      options: [
        { value: "all", label: "Tất cả" },
        { value: "main", label: "Sách chính" },
        { value: "special", label: "Đặc biệt" },
      ],
      onChange: (value) => {
        state.horribleFilters.kind = value;
        renderHorrible();
      },
    });
    mountDropdown("horrible-status", {
      labelPrefix: "Trạng thái",
      value: "all",
      options: [{ value: "all", label: "Tất cả" }, ...HORRIBLE_STATUSES.map((s) => ({ value: s.id, label: s.label }))],
      onChange: (value) => {
        state.horribleFilters.status = value;
        renderHorrible();
      },
    });
  }

  function mountDropdown(id, config) {
    const root = document.querySelector(`[data-dd="${CSS.escape(id)}"]`);
    if (!root) return;
    dropdowns[id] = { ...config, root };
    const trigger = root.querySelector(".dd-trigger");
    const menu = root.querySelector(".dd-menu");
    trigger.onclick = (event) => {
      event.stopPropagation();
      if (openDropdown === id) closeDropdown();
      else openDropdownMenu(id);
    };
    trigger.onkeydown = (event) => {
      if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDropdownMenu(id);
      }
    };
    renderDropdownMenu(id);
    syncDropdown(id, config.value);
    menu.onclick = (event) => event.stopPropagation();
  }

  function renderDropdownMenu(id) {
    const dd = dropdowns[id];
    if (!dd) return;
    const menu = dd.root.querySelector(".dd-menu");
    menu.innerHTML = dd.options
      .map((opt) => {
        const selected = opt.value === dd.value;
        return `<button type="button" class="dd-item${selected ? " is-active" : ""}" role="option" data-value="${escapeHtml(opt.value)}" aria-selected="${selected}">
          <span class="dd-check">${selected ? "✓" : ""}</span>
          <span>${escapeHtml(opt.label)}</span>
        </button>`;
      })
      .join("");
    menu.querySelectorAll(".dd-item").forEach((item) => {
      item.addEventListener("click", () => {
        chooseDropdown(id, item.getAttribute("data-value"));
      });
    });
  }

  function syncDropdown(id, value) {
    const dd = dropdowns[id];
    if (!dd) return;
    dd.value = value;
    const selected = dd.options.find((opt) => opt.value === value) || dd.options[0];
    const trigger = dd.root.querySelector(".dd-trigger");
    trigger.textContent = dd.labelPrefix ? `${dd.labelPrefix} · ${selected.label}` : selected.label;
    trigger.classList.toggle("is-reading", value === "reading");
    renderDropdownMenu(id);
  }

  function positionMenu(root) {
    const trigger = root.querySelector(".dd-trigger");
    const menu = root.querySelector(".dd-menu");
    const rect = trigger.getBoundingClientRect();
    menu.hidden = false;
    const menuRect = menu.getBoundingClientRect();
    let left = rect.left;
    let top = rect.bottom + 4;
    if (left + menuRect.width > window.innerWidth - 8) left = window.innerWidth - menuRect.width - 8;
    if (left < 8) left = 8;
    if (top + menuRect.height > window.innerHeight - 8) top = Math.max(8, rect.top - menuRect.height - 4);
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
    menu.style.minWidth = `${Math.max(rect.width, 180)}px`;
  }

  function openDropdownMenu(id) {
    closeDropdown();
    const dd = dropdowns[id];
    if (!dd) return;
    const trigger = dd.root.querySelector(".dd-trigger");
    const menu = dd.root.querySelector(".dd-menu");
    openDropdown = id;
    trigger.setAttribute("aria-expanded", "true");
    positionMenu(dd.root);
    const selected = menu.querySelector('[aria-selected="true"]') || menu.querySelector(".dd-item");
    if (selected) selected.focus();
  }

  function closeDropdown() {
    if (!openDropdown) return;
    const dd = dropdowns[openDropdown];
    if (dd) {
      dd.root.querySelector(".dd-trigger").setAttribute("aria-expanded", "false");
      dd.root.querySelector(".dd-menu").hidden = true;
    }
    openDropdown = null;
  }

  function chooseDropdown(id, value) {
    const dd = dropdowns[id];
    if (!dd) return;
    closeDropdown();
    dd.root.querySelector(".dd-trigger").focus();
    if (dd.value === value) return;
    dd.onChange(value);
  }

  function openCover(kind, id) {
    if (kind === "plan") {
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
    els.coverModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCover() {
    els.coverModal.hidden = true;
    els.modalCover.innerHTML = "";
    document.body.style.overflow = "";
  }

  function openWishlistModal() {
    els.wishlistModal.hidden = false;
    document.body.style.overflow = "hidden";
    const input = els.wishlistForm.querySelector('input[name="title"]');
    if (input) input.focus();
  }

  function closeWishlistModal() {
    els.wishlistModal.hidden = true;
    document.body.style.overflow = "";
  }

  function formatSyncClock(iso) {
    if (!iso) return "";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    const hh = String(date.getHours()).padStart(2, "0");
    const mm = String(date.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function syncStatusLabel() {
    if (sync.status === "syncing") return "Đang đồng bộ";
    if (sync.status === "error") return "Lỗi đồng bộ";
    if (sync.status === "ok") {
      const clock = formatSyncClock(sync.lastSyncedAt);
      return clock ? `Đã đồng bộ · ${clock}` : "Đã đồng bộ";
    }
    return "Chưa bật";
  }

  function isSyncConfigured() {
    return Boolean(sync.token && sync.gistId);
  }

  function updateSyncUi() {
    const label = syncStatusLabel();
    if (els.syncStatus) els.syncStatus.textContent = label;
    if (els.syncModalStatus) els.syncModalStatus.textContent = label;
    if (els.syncModalTime) {
      els.syncModalTime.textContent = sync.lastSyncedAt
        ? `Lần đồng bộ gần nhất: ${formatSyncClock(sync.lastSyncedAt)}`
        : "";
    }
    const connected = isSyncConfigured();
    if (els.syncNowBtn) els.syncNowBtn.hidden = !connected;
    if (els.syncDisconnectBtn) els.syncDisconnectBtn.hidden = !sync.token;
    if (els.copyGistBtn) els.copyGistBtn.hidden = !sync.gistId;
    if (els.syncGistId && document.activeElement !== els.syncGistId) {
      els.syncGistId.value = sync.gistId || "";
    }
  }

  function loadSyncConfig() {
    try {
      const raw = localStorage.getItem(SYNC_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return;
      sync.token = typeof parsed.token === "string" ? parsed.token : "";
      sync.gistId = typeof parsed.gistId === "string" ? parsed.gistId : "";
      sync.lastSyncedAt = typeof parsed.lastSyncedAt === "string" ? parsed.lastSyncedAt : "";
      sync.status = sync.token ? (sync.lastSyncedAt ? "ok" : "off") : "off";
      if (sync.token && !sync.gistId) sync.status = "off";
    } catch (err) {
      sync.token = "";
      sync.gistId = "";
      sync.lastSyncedAt = "";
      sync.status = "off";
    }
  }

  function persistSyncConfig() {
    try {
      if (!sync.token) {
        localStorage.removeItem(SYNC_KEY);
        return true;
      }
      localStorage.setItem(
        SYNC_KEY,
        JSON.stringify({
          token: sync.token,
          gistId: sync.gistId || "",
          lastSyncedAt: sync.lastSyncedAt || "",
        })
      );
      return true;
    } catch (err) {
      toast("Trình duyệt đang chặn lưu dữ liệu. Anh kiểm tra chế độ riêng tư giúp mình.");
      return false;
    }
  }

  function setSyncStatus(status) {
    sync.status = status;
    updateSyncUi();
  }

  function markSynced() {
    sync.lastSyncedAt = new Date().toISOString();
    persistSyncConfig();
    setSyncStatus(sync.dirty ? "syncing" : "ok");
  }

  function syncErrorMessage(err) {
    if (!err) return "Không đồng bộ được. Dữ liệu vẫn lưu trên máy này.";
    if (err.status === 401) return "Token không hợp lệ hoặc đã hết hạn. Dữ liệu vẫn lưu trên máy này.";
    if (err.status === 403) return "Token không có quyền gist, hoặc GitHub đang giới hạn truy cập. Dữ liệu vẫn lưu trên máy này.";
    if (err.status === 404) return "Không tìm thấy Gist. Anh kiểm tra Gist ID giúp mình. Dữ liệu vẫn lưu trên máy này.";
    if (err.status) return `GitHub trả về lỗi ${err.status}. Dữ liệu vẫn lưu trên máy này.`;
    return "Không kết nối được GitHub. Dữ liệu vẫn lưu trên máy này.";
  }

  function handleSyncError(err, { toastUser } = { toastUser: true }) {
    console.warn("Đồng bộ Gist thất bại", err);
    setSyncStatus("error");
    if (toastUser) toast(syncErrorMessage(err));
  }

  async function githubFetch(path, options = {}) {
    let res;
    try {
      res = await fetch(`${GITHUB_API}${path}`, {
        ...options,
        cache: "no-store",
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${sync.token}`,
          ...(options.body ? { "Content-Type": "application/json" } : {}),
          ...(options.headers || {}),
        },
      });
    } catch (err) {
      const wrapped = new Error("network");
      wrapped.cause = err;
      throw wrapped;
    }
    if (!res.ok) {
      const error = new Error(`GitHub ${res.status}`);
      error.status = res.status;
      throw error;
    }
    if (res.status === 204) return null;
    return res.json();
  }

  async function readGistFileContent(file) {
    if (!file) return "";
    if (file.truncated && file.raw_url) {
      const res = await fetch(file.raw_url, {
        cache: "no-store",
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${sync.token}`,
        },
      });
      if (!res.ok) {
        const error = new Error(`GitHub ${res.status}`);
        error.status = res.status;
        throw error;
      }
      return res.text();
    }
    return typeof file.content === "string" ? file.content : "";
  }

  async function parseGistStore(gist) {
    const file = gist && gist.files ? gist.files[GIST_FILENAME] : null;
    const content = await readGistFileContent(file);
    if (!content.trim()) return emptyStore();
    return normalizeStore(JSON.parse(content));
  }

  function parseTime(iso) {
    const value = Date.parse(iso || "");
    return Number.isFinite(value) ? value : 0;
  }

  function newerStamp(a, b) {
    if (!a) return b || "";
    if (!b) return a || "";
    return a >= b ? a : b;
  }

  function isDefaultHomeRecord(rec) {
    return !rec || ((rec.status || "unread") === "unread" && !rec.note && !rec.completedAt);
  }

  function recordTime(rec) {
    return parseTime(rec && rec.updatedAt);
  }

  function pickNewerRecord(localRec, remoteRec, localStoreNewer) {
    const localTime = recordTime(localRec);
    const remoteTime = recordTime(remoteRec);
    if (localTime || remoteTime) {
      if (localTime === remoteTime) return localStoreNewer ? localRec : remoteRec;
      return localTime > remoteTime ? localRec : remoteRec;
    }
    return localStoreNewer ? localRec : remoteRec;
  }

  function mergeHomeRecord(localRec, remoteRec, localStoreNewer) {
    if (!localRec && !remoteRec) return null;
    if (!localRec) return { ...remoteRec };
    if (!remoteRec) return { ...localRec };
    const localTime = recordTime(localRec);
    const remoteTime = recordTime(remoteRec);
    if (!localTime && !remoteTime) {
      if (isDefaultHomeRecord(localRec) && !isDefaultHomeRecord(remoteRec)) return { ...remoteRec };
      if (isDefaultHomeRecord(remoteRec) && !isDefaultHomeRecord(localRec)) return { ...localRec };
    }
    return { ...pickNewerRecord(localRec, remoteRec, localStoreNewer) };
  }

  function mergeHorribleRecord(localVal, remoteVal, localStoreNewer) {
    const localRec = normalizeHorribleValue(localVal);
    const remoteRec = normalizeHorribleValue(remoteVal);
    if (!localRec && !remoteRec) return null;
    if (!localRec) return persistHorribleValue(remoteRec);
    if (!remoteRec) return persistHorribleValue(localRec);
    return persistHorribleValue(pickNewerRecord(localRec, remoteRec, localStoreNewer));
  }

  function mergeWishlistItem(localItem, remoteItem, localStoreNewer) {
    if (!localItem) return { ...remoteItem };
    if (!remoteItem) return { ...localItem };
    return { ...pickNewerRecord(localItem, remoteItem, localStoreNewer) };
  }

  function mergeDeletedWishlist(localDeleted, remoteDeleted) {
    const next = {};
    const ids = new Set([...Object.keys(localDeleted || {}), ...Object.keys(remoteDeleted || {})]);
    ids.forEach((id) => {
      const localStamp = localDeleted && localDeleted[id];
      const remoteStamp = remoteDeleted && remoteDeleted[id];
      next[id] = parseTime(localStamp) >= parseTime(remoteStamp) ? localStamp || remoteStamp : remoteStamp;
    });
    return next;
  }

  function mergeStores(localStore, remoteStore) {
    const local = normalizeStore(localStore);
    const remote = normalizeStore(remoteStore);
    const localNewer = parseTime(local.updatedAt) >= parseTime(remote.updatedAt);
    const next = emptyStore();
    const homeIds = new Set([...Object.keys(local.home), ...Object.keys(remote.home)]);
    homeIds.forEach((id) => {
      const rec = mergeHomeRecord(local.home[id], remote.home[id], localNewer);
      if (rec && (!isDefaultHomeRecord(rec) || rec.updatedAt)) next.home[id] = rec;
    });
    const horribleIds = new Set([...Object.keys(local.horrible), ...Object.keys(remote.horrible)]);
    horribleIds.forEach((id) => {
      const rec = mergeHorribleRecord(local.horrible[id], remote.horrible[id], localNewer);
      if (rec) next.horrible[id] = rec;
    });
    next.deletedWishlist = mergeDeletedWishlist(local.deletedWishlist, remote.deletedWishlist);
    const mergedById = new Map();
    remote.wishlist.forEach((item) => mergedById.set(item.id, item));
    local.wishlist.forEach((item) => {
      if (mergedById.has(item.id)) mergedById.set(item.id, mergeWishlistItem(item, mergedById.get(item.id), localNewer));
      else mergedById.set(item.id, item);
    });
    const seen = new Set();
    const consider = (item) => {
      if (!item || seen.has(item.id)) return;
      const deletedAt = next.deletedWishlist[item.id];
      if (deletedAt && parseTime(deletedAt) >= recordTime(item)) return;
      next.wishlist.push(item);
      seen.add(item.id);
    };
    local.wishlist.forEach(consider);
    remote.wishlist.forEach(consider);
    next.migrations = mergeMigrations(local.migrations, remote.migrations);
    next.chapters = mergeChapters(local.chapters, remote.chapters, localNewer);
    next.updatedAt = localNewer ? local.updatedAt || remote.updatedAt || "" : remote.updatedAt || local.updatedAt || "";
    return next;
  }

  function mergeMigrations(localMigrations, remoteMigrations) {
    const next = { ...(remoteMigrations || {}) };
    Object.entries(localMigrations || {}).forEach(([key, stamp]) => {
      if (!next[key] || parseTime(stamp) < parseTime(next[key])) next[key] = stamp;
    });
    return next;
  }

  function storeContentKey(store) {
    const normalized = normalizeStore(store);
    const home = {};
    Object.entries(normalized.home).forEach(([id, rec]) => {
      if (!isDefaultHomeRecord(rec) || rec.updatedAt) home[id] = rec;
    });
    return JSON.stringify({
      home,
      horrible: persistHorribleFrom(normalized),
      wishlist: normalized.wishlist,
      deletedWishlist: normalized.deletedWishlist,
      migrations: normalized.migrations,
      chapters: normalized.chapters,
    });
  }

  function persistHorribleFrom(store) {
    const out = {};
    Object.entries(store.horrible || {}).forEach(([id, value]) => {
      const rec = normalizeHorribleValue(value);
      if (!rec) return;
      out[id] = persistHorribleValue(rec);
    });
    return out;
  }

  function storesEqual(a, b) {
    return storeContentKey(a) === storeContentKey(b);
  }

  function applyMergedStore(merged) {
    sync.applyingRemote = true;
    state.store = normalizeStore(merged);
    persistLocalStore();
    sync.applyingRemote = false;
    if (state.plan && state.horrible) renderAll();
  }

  async function discoverGistId() {
    const gists = await githubFetch("/gists?per_page=100");
    if (!Array.isArray(gists)) return "";
    const matches = gists
      .filter((gist) => gist && gist.files && gist.files[GIST_FILENAME])
      .sort((a, b) => parseTime(b.updated_at) - parseTime(a.updated_at));
    return matches[0] ? matches[0].id : "";
  }

  async function createSecretGist() {
    if (!state.store.updatedAt) state.store.updatedAt = new Date().toISOString();
    persistLocalStore();
    const gist = await githubFetch("/gists", {
      method: "POST",
      body: JSON.stringify({
        description: GIST_DESCRIPTION,
        public: false,
        files: {
          [GIST_FILENAME]: { content: JSON.stringify(storePayload()) },
        },
      }),
    });
    sync.gistId = gist.id;
    persistSyncConfig();
    return gist;
  }

  async function fetchRemoteStore() {
    const gist = await githubFetch(`/gists/${encodeURIComponent(sync.gistId)}`);
    const remote = await parseGistStore(gist);
    sync.lastRemote = remote;
    return remote;
  }

  function currentStore() {
    return normalizeStore(storePayload());
  }

  async function pushStore({ keepalive } = {}) {
    const body = JSON.stringify({
      files: {
        [GIST_FILENAME]: { content: JSON.stringify(storePayload()) },
      },
    });
    if (keepalive) {
      fetch(`${GITHUB_API}/gists/${encodeURIComponent(sync.gistId)}`, {
        method: "PATCH",
        cache: "no-store",
        keepalive: true,
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${sync.token}`,
          "Content-Type": "application/json",
        },
        body,
      }).catch(() => {});
      return;
    }
    await githubFetch(`/gists/${encodeURIComponent(sync.gistId)}`, {
      method: "PATCH",
      body,
    });
  }

  async function pullMergePush() {
    for (let attempt = 0; attempt < 4; attempt += 1) {
      const remote = await fetchRemoteStore();
      let local = currentStore();
      let merged = mergeStores(local, remote);
      if (!storesEqual(merged, local)) applyMergedStore(merged);
      local = currentStore();
      merged = mergeStores(local, remote);
      if (!storesEqual(merged, local)) applyMergedStore(merged);
      const toPush = currentStore();
      if (!storesEqual(toPush, remote)) {
        if (!state.store.updatedAt) state.store.updatedAt = stampNow();
        persistLocalStore();
        await pushStore();
        sync.lastRemote = currentStore();
      }
      const verify = await fetchRemoteStore();
      const latest = currentStore();
      const reconciled = mergeStores(latest, verify);
      if (storesEqual(reconciled, verify) && storesEqual(reconciled, latest)) {
        sync.dirty = false;
        return;
      }
      if (!storesEqual(reconciled, latest)) applyMergedStore(reconciled);
    }
    sync.dirty = true;
  }

  function enqueueSync(work) {
    const next = syncQueue.then(work, work);
    syncQueue = next.catch(() => {});
    const wrapped = next.finally(() => {
      if (sync.inFlight === wrapped) sync.inFlight = null;
    });
    wrapped.catch(() => {});
    sync.inFlight = wrapped;
    return next;
  }

  async function executeSync(options = {}) {
    if (!sync.token) return;
    setSyncStatus("syncing");
    try {
      const typedGist = options.gistId;
      if (typedGist) sync.gistId = typedGist;
      if (!sync.gistId && options.discover) {
        const found = await discoverGistId();
        if (found) {
          sync.gistId = found;
          persistSyncConfig();
        }
      }
      if (!sync.gistId && options.createIfMissing) {
        runStoreMigrations();
        await createSecretGist();
        markSynced();
        updateSyncUi();
        return;
      }
      if (!sync.gistId) {
        const error = new Error("missing gist");
        error.status = 404;
        throw error;
      }
      persistSyncConfig();
      await pullMergePush();
      runStoreMigrations();
      markSynced();
      if (sync.dirty) scheduleSyncPush();
      updateSyncUi();
    } catch (err) {
      handleSyncError(err, { toastUser: options.toastUser !== false });
      throw err;
    }
  }

  async function runSync(options = {}) {
    if (!sync.token) return;
    return enqueueSync(() => executeSync(options));
  }

  function scheduleSyncPush() {
    if (!sync.token || !sync.gistId) return;
    sync.dirty = true;
    clearTimeout(sync.pushTimer);
    sync.pushTimer = setTimeout(() => {
      pushNow().catch(() => {});
    }, SYNC_DEBOUNCE_MS);
  }

  async function pushNow() {
    if (!sync.token || !sync.gistId) return;
    return runSync({ pull: true, toastUser: true });
  }

  async function pullIfConfigured({ toastUser } = { toastUser: false }) {
    if (!sync.token) return;
    if (!sync.gistId) {
      return runSync({ discover: true, createIfMissing: false, pull: true, toastUser }).catch(() => {});
    }
    return runSync({ pull: true, toastUser }).catch(() => {});
  }

  function flushSyncOnHide() {
    if (!sync.token || !sync.gistId || !sync.dirty) return;
    clearTimeout(sync.pushTimer);
    const local = currentStore();
    const merged = sync.lastRemote ? mergeStores(local, sync.lastRemote) : local;
    const previous = state.store;
    sync.applyingRemote = true;
    state.store = merged;
    pushStore({ keepalive: true });
    state.store = previous;
    sync.applyingRemote = false;
    pullIfConfigured({ toastUser: false });
  }

  function openSyncModal() {
    els.syncModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (els.syncToken) els.syncToken.value = sync.token || "";
    if (els.syncGistId) els.syncGistId.value = sync.gistId || "";
    updateSyncUi();
    if (els.syncToken) els.syncToken.focus();
  }

  function closeSyncModal() {
    els.syncModal.hidden = true;
    document.body.style.overflow = "";
  }

  async function connectAndSync() {
    const token = (els.syncToken.value || "").trim() || sync.token;
    const gistId = (els.syncGistId.value || "").trim();
    if (!token) {
      toast("Anh dán GitHub Token giúp mình.");
      return;
    }
    sync.token = token;
    if (gistId) sync.gistId = gistId;
    persistSyncConfig();
    try {
      await runSync({
        gistId,
        discover: !gistId,
        createIfMissing: true,
        pull: true,
        toastUser: true,
      });
      toast("Đã kết nối đồng bộ.");
    } catch (err) {
      /* status and toast already handled */
    }
  }

  async function syncNow() {
    if (!sync.token) {
      toast("Anh kết nối GitHub Token trước giúp mình.");
      return;
    }
    try {
      await runSync({
        discover: !sync.gistId,
        createIfMissing: true,
        pull: true,
        toastUser: true,
      });
      toast("Đã đồng bộ xong.");
    } catch (err) {
      /* status and toast already handled */
    }
  }

  function disconnectSync() {
    clearTimeout(sync.pushTimer);
    sync.token = "";
    sync.gistId = "";
    sync.lastSyncedAt = "";
    sync.dirty = false;
    sync.status = "off";
    persistSyncConfig();
    if (els.syncToken) els.syncToken.value = "";
    if (els.syncGistId) els.syncGistId.value = "";
    updateSyncUi();
    toast("Đã ngắt đồng bộ. Dữ liệu trên máy và Gist vẫn giữ nguyên.");
  }

  async function copyGistId() {
    if (!sync.gistId) return;
    try {
      await navigator.clipboard.writeText(sync.gistId);
      toast("Đã sao chép Gist ID.");
    } catch (err) {
      els.syncGistId.select();
      toast("Anh sao chép Gist ID giúp mình.");
    }
  }

  function exportBackup() {
    const payload = {
      key: STORAGE_KEY,
      exportedAt: new Date().toISOString(),
      version: 1,
      updatedAt: state.store.updatedAt || "",
      home: state.store.home,
      horrible: persistHorrible(),
      wishlist: state.store.wishlist,
      deletedWishlist: state.store.deletedWishlist || {},
      migrations: state.store.migrations || {},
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
      state.store = normalizeStore(JSON.parse(text));
      saveStore();
      renderAll();
      toast("Đã nhập dữ liệu từ file JSON.");
    } catch (err) {
      console.error(err);
      toast("File JSON không hợp lệ, anh thử lại giúp mình.");
    }
  }

  function bindEvents() {
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => setTab(btn.getAttribute("data-tab")));
    });

    els.planSearch.addEventListener("input", () => {
      state.planFilters.q = els.planSearch.value;
      renderPlan();
    });
    els.shelfSearch.addEventListener("input", () => {
      state.shelfFilters.q = els.shelfSearch.value;
      renderShelf();
    });
    els.horribleSearch.addEventListener("input", () => {
      state.horribleFilters.q = els.horribleSearch.value;
      renderHorrible();
    });

    document.getElementById("panel-home").addEventListener("click", (event) => {
      const toggle = event.target.closest("[data-home-fold]");
      if (!toggle) return;
      toggleHomeFold(toggle.getAttribute("data-home-fold"));
    });
    els.homeScores.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-home-jump]");
      if (!btn) return;
      const jump = btn.getAttribute("data-home-jump");
      if (jump === "plan") setTab("plan");
      else if (jump === "horrible") setTab("horrible");
      else if (jump === "shelf") setTab("shelf");
      else if (jump === "read") document.getElementById("read-title").scrollIntoView({ behavior: "smooth", block: "start" });
      else if (jump === "reading") {
        if (!els.homeReadingBlock.hidden) els.homeReadingBlock.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    els.homeQuarters.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-quarter-jump]");
      if (!btn) return;
      const groupId = btn.getAttribute("data-quarter-jump");
      if (groupId === "STUDY" || groupId === "SLOW") {
        state.shelfExpanded.add(groupId);
        setTab("shelf");
        renderShelf();
        return;
      }
      state.planFilters.quarter = groupId;
      state.planExpanded.add(groupId);
      setTab("plan");
      renderPlan();
    });
    els.homeReadList.addEventListener("click", (event) => {
      const tabBtn = event.target.closest("[data-tab]");
      if (tabBtn) setTab(tabBtn.getAttribute("data-tab"));
    });
    els.homeReadingList.addEventListener("click", (event) => {
      const planBtn = event.target.closest("[data-mark-read]");
      if (planBtn) {
        setHomeStatus(planBtn.getAttribute("data-mark-read"), "done");
        return;
      }
      const horribleBtn = event.target.closest("[data-mark-horrible-read]");
      if (horribleBtn) {
        setHorribleStatus(horribleBtn.getAttribute("data-mark-horrible-read"), "read");
        return;
      }
      const customBtn = event.target.closest("[data-mark-custom-read]");
      if (customBtn) setCustomStatus(customBtn.getAttribute("data-mark-custom-read"), "read");
    });

    els.planScores.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-plan-status-filter]");
      if (!btn) return;
      const value = btn.getAttribute("data-plan-status-filter");
      state.planFilters.status = state.planFilters.status === value ? "all" : value;
      renderPlan();
    });
    els.planList.addEventListener("click", (event) => {
      const groupToggle = event.target.closest("[data-plan-group-toggle]");
      if (groupToggle) {
        const id = groupToggle.getAttribute("data-plan-group-toggle");
        if (state.planExpanded.has(id)) state.planExpanded.delete(id);
        else state.planExpanded.add(id);
        renderPlan();
        return;
      }
      const cover = event.target.closest("[data-open-cover]");
      if (cover) {
        openCover("plan", cover.getAttribute("data-id"));
        return;
      }
      const done = event.target.closest("[data-plan-done]");
      if (done) {
        const id = done.getAttribute("data-plan-done");
        const rec = homeRecord(id);
        setHomeStatus(id, homeCompleted(rec.status) ? "unread" : "done");
        return;
      }
      const noteToggle = event.target.closest("[data-note-toggle]");
      if (noteToggle) {
        const id = noteToggle.getAttribute("data-note-toggle");
        const box = els.planList.querySelector(`[data-note-box="${id}"]`);
        box.classList.toggle("is-open");
        const input = box.querySelector("input");
        if (box.classList.contains("is-open")) input.focus();
      }
    });
    els.planList.addEventListener("input", (event) => {
      const note = event.target.closest("[data-plan-note]");
      if (note) setHomeNote(note.getAttribute("data-plan-note"), note.value);
    });
    els.shelfList.addEventListener("click", (event) => {
      const groupToggle = event.target.closest("[data-shelf-group-toggle]");
      if (groupToggle) {
        const id = groupToggle.getAttribute("data-shelf-group-toggle");
        if (state.shelfExpanded.has(id)) state.shelfExpanded.delete(id);
        else state.shelfExpanded.add(id);
        renderShelf();
        return;
      }
      const cover = event.target.closest("[data-open-cover]");
      if (cover) {
        openCover("plan", cover.getAttribute("data-id"));
        return;
      }
      const done = event.target.closest("[data-plan-done]");
      if (done) {
        const id = done.getAttribute("data-plan-done");
        const rec = homeRecord(id);
        setHomeStatus(id, homeCompleted(rec.status) ? "unread" : "done");
        return;
      }
      const noteToggle = event.target.closest("[data-note-toggle]");
      if (noteToggle) {
        const id = noteToggle.getAttribute("data-note-toggle");
        const box = els.shelfList.querySelector(`[data-note-box="${id}"]`);
        box.classList.toggle("is-open");
        const input = box.querySelector("input");
        if (box.classList.contains("is-open")) input.focus();
      }
    });
    els.shelfList.addEventListener("input", (event) => {
      const note = event.target.closest("[data-plan-note]");
      if (note) setHomeNote(note.getAttribute("data-plan-note"), note.value);
    });
    els.shelfList.addEventListener("click", (event) => {
      const toggle = event.target.closest("[data-chapter-toggle]");
      if (toggle) {
        const id = toggle.getAttribute("data-chapter-toggle");
        if (state.chapterOpen.has(id)) state.chapterOpen.delete(id);
        else state.chapterOpen.add(id);
        renderShelf();
        return;
      }
      const tick = event.target.closest("[data-chapter-tick]");
      if (tick) {
        toggleChapter(tick.getAttribute("data-chapter-book"), tick.getAttribute("data-chapter-tick"));
      }
    });
    els.shelfList.addEventListener("change", (event) => {
      const count = event.target.closest("[data-chapter-count]");
      if (count) setChapterCount(count.getAttribute("data-chapter-count"), count.value);
    });

    els.horribleScores.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-horrible-tile]");
      if (!btn) return;
      const tile = btn.getAttribute("data-horrible-tile");
      if (tile === "vn") {
        state.horribleFilters.vn = state.horribleFilters.vn === "vn" ? "all" : "vn";
      } else {
        state.horribleFilters.status = state.horribleFilters.status === tile ? "all" : tile;
      }
      renderHorrible();
    });
    els.horribleList.addEventListener("click", (event) => {
      const cover = event.target.closest("[data-open-cover]");
      if (cover) openCover("horrible", cover.getAttribute("data-id"));
    });
    document.querySelectorAll("[data-horrible-view]").forEach((btn) => {
      btn.addEventListener("click", () => setHorribleView(btn.getAttribute("data-horrible-view")));
    });
    els.horribleRoadmap.addEventListener("click", (event) => {
      const readToggle = event.target.closest("[data-road-read-toggle]");
      if (readToggle) {
        state.roadReadExpanded = !state.roadReadExpanded;
        renderHorribleRoadmap();
        return;
      }
      const cover = event.target.closest("[data-open-cover]");
      if (cover) openCover("horrible", cover.getAttribute("data-id"));
    });

    els.addWishlistBtn.addEventListener("click", openWishlistModal);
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
        completedAt: "",
        updatedAt: stampNow(),
      });
      saveStore();
      els.wishlistForm.reset();
      closeWishlistModal();
      renderAll();
      toast("Đã thêm sách vào wishlist.");
    });
    els.customList.addEventListener("click", (event) => {
      const removeBtn = event.target.closest("[data-custom-remove]");
      if (!removeBtn) return;
      const id = removeBtn.getAttribute("data-custom-remove");
      state.store.wishlist = state.store.wishlist.filter((w) => w.id !== id);
      if (!state.store.deletedWishlist) state.store.deletedWishlist = {};
      state.store.deletedWishlist[id] = stampNow();
      saveStore();
      renderAll();
    });

    els.exportBtn.addEventListener("click", exportBackup);
    els.importFile.addEventListener("change", () => {
      const file = els.importFile.files && els.importFile.files[0];
      if (file) importBackup(file);
      els.importFile.value = "";
    });
    els.themeBtn.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });
    els.syncBtn.addEventListener("click", openSyncModal);
    els.syncForm.addEventListener("submit", (event) => {
      event.preventDefault();
      connectAndSync();
    });
    els.syncNowBtn.addEventListener("click", syncNow);
    els.syncDisconnectBtn.addEventListener("click", disconnectSync);
    els.copyGistBtn.addEventListener("click", copyGistId);

    els.coverModal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-modal]")) closeCover();
    });
    els.wishlistModal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-wishlist]")) closeWishlistModal();
    });
    els.syncModal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-sync]")) closeSyncModal();
    });

    document.addEventListener("click", () => closeDropdown());
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (openDropdown) {
          const dd = dropdowns[openDropdown];
          closeDropdown();
          if (dd) dd.root.querySelector(".dd-trigger").focus();
          return;
        }
        if (!els.coverModal.hidden) closeCover();
        if (!els.wishlistModal.hidden) closeWishlistModal();
        if (!els.syncModal.hidden) closeSyncModal();
      }
      if (!openDropdown) return;
      const dd = dropdowns[openDropdown];
      if (!dd) return;
      const items = [...dd.root.querySelectorAll(".dd-item")];
      const index = items.indexOf(document.activeElement);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        items[Math.min(items.length - 1, index + 1)]?.focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        items[Math.max(0, index - 1)]?.focus();
      } else if (event.key === "Enter" && document.activeElement.classList.contains("dd-item")) {
        event.preventDefault();
        chooseDropdown(openDropdown, document.activeElement.getAttribute("data-value"));
      }
    });
    window.addEventListener("resize", () => {
      if (openDropdown && dropdowns[openDropdown]) positionMenu(dropdowns[openDropdown].root);
    });
    window.addEventListener(
      "scroll",
      () => {
        if (openDropdown && dropdowns[openDropdown]) positionMenu(dropdowns[openDropdown].root);
      },
      true
    );
    document.addEventListener("visibilitychange", () => {
      if (!sync.token) return;
      if (document.visibilityState === "hidden") {
        if (sync.dirty) pullIfConfigured({ toastUser: false });
        return;
      }
      const last = parseTime(sync.lastSyncedAt);
      if (last && Date.now() - last < SYNC_PULL_GAP_MS) return;
      pullIfConfigured({ toastUser: false });
    });
    window.addEventListener("pagehide", flushSyncOnHide);
  }

  async function init() {
    applyTheme(loadTheme());
    state.homeFold = loadHomeFold();
    applyHomeFold();
    loadSyncConfig();
    updateSyncUi();
    try {
      const [plan, horrible, toc] = await Promise.all([
        fetch("data/books-2027-plan.json").then((r) => {
          if (!r.ok) throw new Error("Không tải được lộ trình 2027");
          return r.json();
        }),
        fetch("data/horrible-wishlist-data.json").then((r) => {
          if (!r.ok) throw new Error("Không tải được danh mục Horrible Books");
          return r.json();
        }),
        fetch("data/chapter-toc.json").then((r) => {
          if (!r.ok) throw new Error("Không tải được mục lục chương");
          return r.json();
        }),
      ]);
      state.plan = plan;
      state.horrible = horrible;
      state.toc = toc || {};
      state.store = loadStore();
      fillStaticDropdowns();
      bindEvents();
      setTab("home");
      renderAll();
      if (sync.token) {
        pullIfConfigured({ toastUser: false }).then(() => {
          if (sync.status !== "error") runStoreMigrations();
        });
      } else {
        runStoreMigrations();
      }
    } catch (err) {
      console.error(err);
      els.homeReadList.innerHTML = `<div class="empty">Không tải được dữ liệu. Anh mở trang qua máy chủ tĩnh hoặc GitHub Pages giúp mình nhé.</div>`;
    }
  }

  init();
})();
