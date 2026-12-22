/* =====================================================================
   TFMSurvey Interactive Application (zero external runtime deps)
   ===================================================================== */
(function () {
  "use strict";
  const D = window.TFM_DATA;
  if (!D) return;

  // ---------- Utilities ----------
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
  }

  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(okMsg);
      } catch {
        showToast("Copy failed — please select manually");
      }
      document.body.removeChild(ta);
    }
  }

  function linkBtn(link) {
    const cls =
      link.type === "paper"
        ? "lbtn-paper"
        : link.type === "gh"
        ? "lbtn-gh"
        : link.type === "hf"
        ? "lbtn-hf"
        : "";
    return `<a class="lbtn ${cls}" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a>`;
  }

  // ---------- Theme Toggle ----------
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("tfm-theme");
  if (savedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
  } else {
    root.setAttribute("data-theme", "light");
  }
  $("themeToggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("tfm-theme", next);
  });

  // ---------- Mobile Menu ----------
  const mobileBtn = $("mobileMenuBtn");
  const mobileNav = $("mobileNav");
  mobileBtn.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(open));
  });
  mobileNav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    })
  );

  // ---------- Reading Progress & Scrollspy ----------
  const progressBar = $("progressBar");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[data-nav]"));
  const sections = navLinks.map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    const y = window.scrollY + 110;
    let activeId = sections[0]?.id || "";
    for (const s of sections) {
      if (s.offsetTop <= y) activeId = s.id;
    }
    navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === activeId));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Scroll Reveal & KPI Count-Up ----------
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("visible"));
  } else {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => obs.observe(el));
  }

  function animateCounters() {
    if (reducedMotion) return;
    document.querySelectorAll(".kpi-val[data-count]").forEach((el) => {
      const target = Number(el.dataset.count);
      const start = performance.now();
      const dur = 850;
      function tick(now) {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(target * eased));
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
  animateCounters();

  // ---------- Bento Key Insights ----------
  $("bentoGrid").innerHTML = D.tensions
    .map(
      (t) => `
      <article class="bento-card accent-${esc(t.accent)} reveal visible">
        <div class="bento-top">
          <span class="bento-metric">${esc(t.metric)}</span>
          <span class="bento-ref">${esc(t.ref)}</span>
        </div>
        <span class="bento-label">${esc(t.label)}</span>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.summary)}</p>
      </article>`
    )
    .join("");

  // ---------- Interactive 7-Figure Gallery & Lightbox ----------
  let activeFigIdx = 0;
  let lbZoom = 1;
  const galleryTabs = $("galleryTabs");
  const figImg = $("figImg");

  galleryTabs.innerHTML = D.figures
    .map(
      (f, i) =>
        `<button class="gallery-tab ${i === 0 ? "active" : ""}" data-fig="${i}" type="button" role="tab">${esc(f.tab)}</button>`
    )
    .join("");

  function selectFigure(idx) {
    activeFigIdx = (idx + D.figures.length) % D.figures.length;
    const f = D.figures[activeFigIdx];
    galleryTabs.querySelectorAll(".gallery-tab").forEach((b, i) => b.classList.toggle("active", i === activeFigIdx));
    figImg.classList.add("fading");
    setTimeout(() => {
      figImg.src = f.src;
      figImg.alt = `${f.num}: ${f.title}`;
      figImg.onload = () => figImg.classList.remove("fading");
      setTimeout(() => figImg.classList.remove("fading"), 120);
    }, 90);
    $("figSectionPill").textContent = f.section;
    $("figTitle").textContent = `${f.num}: ${f.title}`;
    $("figCaption").textContent = f.caption;
    if (!$("lightbox").classList.contains("hidden")) updateLightboxContent();
  }

  galleryTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".gallery-tab");
    if (btn) selectFigure(Number(btn.dataset.fig));
  });
  $("figPrevBtn").addEventListener("click", () => selectFigure(activeFigIdx - 1));
  $("figNextBtn").addEventListener("click", () => selectFigure(activeFigIdx + 1));

  // Initial caption fill
  selectFigure(0);

  // Lightbox
  function updateLightboxContent() {
    const f = D.figures[activeFigIdx];
    $("lbTitle").textContent = `${f.num} — ${f.title}`;
    $("lbImg").src = f.src;
    $("lbImg").alt = f.title;
    $("lbCaption").textContent = f.caption;
    applyLbZoom();
  }
  function applyLbZoom() {
    $("lbMat").style.transform = `scale(${lbZoom})`;
    $("lbZoomReadout").textContent = `${Math.round(lbZoom * 100)}%`;
  }
  function openLightbox(idx) {
    if (typeof idx === "number") selectFigure(idx);
    lbZoom = 1;
    updateLightboxContent();
    $("lightbox").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    $("lightbox").classList.add("hidden");
    document.body.style.overflow = "";
  }

  $("figZoomBtn").addEventListener("click", () => openLightbox(activeFigIdx));
  $("galleryPlate").addEventListener("click", () => openLightbox(activeFigIdx));
  $("galleryPlate").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(activeFigIdx); } });
  $("heroTreeTrigger").addEventListener("click", () => openLightbox(0));
  $("heroTreeTrigger").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(0); } });

  $("lbClose").addEventListener("click", closeLightbox);
  $("lbPrev").addEventListener("click", () => { lbZoom = 1; selectFigure(activeFigIdx - 1); });
  $("lbNext").addEventListener("click", () => { lbZoom = 1; selectFigure(activeFigIdx + 1); });
  $("lbZoomIn").addEventListener("click", () => { lbZoom = Math.min(3, +(lbZoom + 0.25).toFixed(2)); applyLbZoom(); });
  $("lbZoomOut").addEventListener("click", () => { lbZoom = Math.max(0.5, +(lbZoom - 0.25).toFixed(2)); applyLbZoom(); });
  $("lbZoomReset").addEventListener("click", () => { lbZoom = 1; applyLbZoom(); });
  $("lbCanvas").addEventListener("click", (e) => { if (e.target === $("lbCanvas")) closeLightbox(); });

  // ---------- Flagship Model Explorer ----------
  const modelState = {
    stream: "all",
    query: "",
    ghOnly: false,
    hfOnly: false,
    view: "cards",
    sortKey: "year",
    sortDir: "desc",
  };

  const streams = ["all", ...new Set(D.models.map((m) => m.stream))];
  const streamCounts = { all: D.models.length };
  D.models.forEach((m) => (streamCounts[m.stream] = (streamCounts[m.stream] || 0) + 1));

  $("modelStreamTabs").innerHTML = streams
    .map(
      (s) =>
        `<button class="filter-tab ${s === "all" ? "active" : ""}" data-stream="${esc(s)}" type="button">${esc(
          s === "all" ? "All Streams" : s
        )} <span class="tab-count">${streamCounts[s]}</span></button>`
    )
    .join("");

  function renderModels() {
    const q = modelState.query.trim().toLowerCase();
    let list = D.models.filter((m) => {
      if (modelState.stream !== "all" && m.stream !== modelState.stream) return false;
      if (modelState.ghOnly && !m.hasGithub) return false;
      if (modelState.hfOnly && !m.hasHF) return false;
      if (q) {
        const hay = `${m.name} ${m.stream} ${m.venueYear} ${m.scale} ${m.source} ${m.architecture} ${m.access}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (modelState.view === "table") {
      list = [...list].sort((a, b) => {
        const k = modelState.sortKey;
        const dir = modelState.sortDir === "asc" ? 1 : -1;
        if (k === "year") return (a.year - b.year) * dir || a.name.localeCompare(b.name);
        return String(a[k]).localeCompare(String(b[k])) * dir;
      });
    }

    $("modelCount").textContent = `Showing ${list.length} of ${D.models.length} flagship models`;
    $("modelStreamTabs")
      .querySelectorAll(".filter-tab")
      .forEach((b) => b.classList.toggle("active", b.dataset.stream === modelState.stream));

    if (modelState.view === "cards") {
      $("modelsGrid").classList.remove("hidden");
      $("modelsTableWrap").classList.add("hidden");
      $("modelsGrid").innerHTML = list.length
        ? list
            .map(
              (m) => `
          <article class="model-card c-${esc(m.streamColor)}">
            <div class="model-head">
              <h3 class="model-name">${esc(m.name)}</h3>
              <span class="venue-pill">${esc(m.venueYear)}</span>
            </div>
            <span class="model-stream-tag tag-${esc(m.streamColor)}">${esc(m.stream)}</span>
            <dl class="model-specs">
              <dt>Scale</dt><dd>${esc(m.scale)}</dd>
              <dt>Source</dt><dd>${esc(m.source)}</dd>
              <dt>Arch</dt><dd>${esc(m.architecture)}</dd>
              <dt>Access</dt><dd>${esc(m.access)}</dd>
            </dl>
            <div class="model-links">${m.links.map(linkBtn).join("")}</div>
          </article>`
            )
            .join("")
        : `<div class="empty-state" style="grid-column:1/-1"><p>No models match the active filters.</p></div>`;
    } else {
      $("modelsGrid").classList.add("hidden");
      $("modelsTableWrap").classList.remove("hidden");
      $("modelsTableBody").innerHTML = list
        .map(
          (m) => `
        <tr>
          <td><strong>${esc(m.name)}</strong></td>
          <td><span class="model-stream-tag tag-${esc(m.streamColor)}">${esc(m.stream)}</span></td>
          <td><span class="venue-pill">${esc(m.venueYear)}</span></td>
          <td>${esc(m.scale)}</td>
          <td>${esc(m.source)}</td>
          <td>${esc(m.architecture)}</td>
          <td>${esc(m.access)}</td>
          <td><div class="td-links">${m.links.map(linkBtn).join("")}</div></td>
        </tr>`
        )
        .join("");

      document.querySelectorAll("#modelsTable th.sortable").forEach((th) => {
        const ind = th.querySelector(".sort-ind");
        ind.textContent = th.dataset.sort === modelState.sortKey ? (modelState.sortDir === "asc" ? "↑" : "↓") : "";
      });
    }
  }

  $("modelStreamTabs").addEventListener("click", (e) => {
    const b = e.target.closest(".filter-tab");
    if (!b) return;
    modelState.stream = b.dataset.stream;
    renderModels();
  });
  $("modelSearch").addEventListener("input", (e) => {
    modelState.query = e.target.value;
    renderModels();
  });
  $("modelGhOnly").addEventListener("click", (e) => {
    modelState.ghOnly = !modelState.ghOnly;
    e.currentTarget.classList.toggle("active", modelState.ghOnly);
    renderModels();
  });
  $("modelHfOnly").addEventListener("click", (e) => {
    modelState.hfOnly = !modelState.hfOnly;
    e.currentTarget.classList.toggle("active", modelState.hfOnly);
    renderModels();
  });
  $("viewCardsBtn").addEventListener("click", () => {
    modelState.view = "cards";
    $("viewCardsBtn").classList.add("active");
    $("viewTableBtn").classList.remove("active");
    renderModels();
  });
  $("viewTableBtn").addEventListener("click", () => {
    modelState.view = "table";
    $("viewTableBtn").classList.add("active");
    $("viewCardsBtn").classList.remove("active");
    renderModels();
  });
  document.querySelectorAll("#modelsTable th.sortable").forEach((th) => {
    th.addEventListener("click", () => {
      const k = th.dataset.sort;
      if (modelState.sortKey === k) {
        modelState.sortDir = modelState.sortDir === "asc" ? "desc" : "asc";
      } else {
        modelState.sortKey = k;
        modelState.sortDir = k === "year" ? "desc" : "asc";
      }
      renderModels();
    });
  });

  // Hero stream pill quick jumps
  document.querySelectorAll("[data-jump-stream]").forEach((btn) => {
    btn.addEventListener("click", () => {
      modelState.stream = btn.dataset.jumpStream;
      renderModels();
      document.getElementById("models").scrollIntoView({ behavior: "smooth" });
    });
  });
  renderModels();

  // ---------- Benchmarks / Libraries / Gaps Hub ----------
  document.querySelectorAll(".hub-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".hub-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".hub-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`panel-${tab.dataset.hub}`).classList.add("active");
    });
  });

  const regimes = ["All", "IID", "Temporal", "Grouped", "Reliability", "Relational", "Time Series"];
  let activeRegime = "All";
  $("regimeFilters").innerHTML = regimes
    .map((r) => `<button class="chip ${r === "All" ? "active" : ""}" data-regime="${esc(r)}" type="button">${esc(r)}</button>`)
    .join("");

  function renderBenchmarks() {
    const list =
      activeRegime === "All"
        ? D.benchmarks
        : D.benchmarks.filter((b) => b.regimes.includes(activeRegime));
    $("benchmarksBody").innerHTML = list
      .map(
        (b) => `
      <tr>
        <td><strong>${esc(b.name)}</strong></td>
        <td><span class="venue-pill">${esc(b.venue)}</span></td>
        <td>${esc(b.scale)}</td>
        <td>${esc(b.split)}</td>
        <td>${esc(b.metrics)}</td>
        <td>${esc(b.finding)}</td>
        <td><div class="td-links">${b.links.map(linkBtn).join("")}</div></td>
      </tr>`
      )
      .join("");
  }
  $("regimeFilters").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    activeRegime = b.dataset.regime;
    $("regimeFilters").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.regime === activeRegime));
    renderBenchmarks();
  });
  renderBenchmarks();

  $("librariesGrid").innerHTML = D.libraries
    .map(
      (l) => `
      <article class="lib-card">
        <span class="lib-org">${esc(l.org)}</span>
        <h3>${esc(l.name)}</h3>
        <p>${esc(l.focus)}</p>
        <div class="model-links">${l.links.map(linkBtn).join("")}</div>
      </article>`
    )
    .join("");

  $("gapsGrid").innerHTML = D.gaps
    .map(
      (g) => `
      <article class="gap-card g-${esc(g.accent)}">
        <div class="gap-head">
          <span class="gap-id">${esc(g.id)} · ${esc(g.rqs)}</span>
          <span class="gap-pillar">${esc(g.pillar)}</span>
        </div>
        <h3>${esc(g.title)}</h3>
        <div class="gap-row"><strong>Anchors:</strong> ${esc(g.anchors)}</div>
        <div class="gap-row"><strong>Tension:</strong> ${esc(g.tension)}</div>
        <div class="gap-row"><strong>Minimal Test:</strong> ${esc(g.protocol)}</div>
      </article>`
    )
    .join("");

  // ---------- 184-Paper Research Hub ----------
  const paperState = {
    query: "",
    category: "all",
    year: "all",
    ghOnly: false,
    hfOnly: false,
    sort: "survey",
  };
  const paperByKey = new Map(D.papers.map((p) => [p.key, p]));

  // Year buckets for interactive histogram
  const yearBuckets = ["≤2021", "2022", "2023", "2024", "2025", "2026"];
  const bucketMatch = (p, b) => (b === "≤2021" ? p.year <= 2021 : String(p.year) === b);
  const bucketCounts = yearBuckets.map((b) => ({
    label: b,
    count: D.papers.filter((p) => bucketMatch(p, b)).length,
  }));
  const maxBucket = Math.max(...bucketCounts.map((b) => b.count));

  $("yearChart").innerHTML = bucketCounts
    .map(
      (b) => `
      <button class="year-bar-btn" data-year="${esc(b.label)}" type="button" title="Filter to ${esc(b.label)} (${b.count} papers)">
        <span class="year-bar-count">${b.count}</span>
        <span class="year-bar" style="height: ${Math.max(8, (b.count / maxBucket) * 62)}px"></span>
        <span class="year-bar-label">${esc(b.label)}</span>
      </button>`
    )
    .join("");

  const yearSel = $("paperYearSelect");
  yearBuckets
    .slice()
    .reverse()
    .forEach((b) => {
      const opt = document.createElement("option");
      opt.value = b;
      opt.textContent = b === "≤2021" ? "2021 & Earlier" : b;
      yearSel.appendChild(opt);
    });

  $("paperCategoryChips").innerHTML = [
    `<button class="chip active" data-cat="all" type="button">All Categories (${D.papers.length})</button>`,
    ...D.categories.map(
      (c) => `<button class="chip" data-cat="${esc(c.label)}" type="button">${esc(c.num)}. ${esc(c.label.split(" ")[0].replace(/[,;:]+$/, ""))} (${c.count})</button>`
    ),
  ].join("");

  function renderPapers() {
    const q = paperState.query.trim().toLowerCase();
    let list = D.papers.filter((p) => {
      if (paperState.category !== "all" && p.category !== paperState.category) return false;
      if (paperState.year !== "all" && !bucketMatch(p, paperState.year)) return false;
      if (paperState.ghOnly && !p.hasGithub) return false;
      if (paperState.hfOnly && !p.hasHF) return false;
      if (q) {
        const hay = `${p.shortName} ${p.title} ${p.authors} ${p.venue} ${p.year} ${p.category} ${p.subcategory} ${p.key}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (paperState.sort === "newest") list = [...list].sort((a, b) => b.year - a.year || a.id - b.id);
    else if (paperState.sort === "oldest") list = [...list].sort((a, b) => a.year - b.year || a.id - b.id);
    else if (paperState.sort === "alpha") list = [...list].sort((a, b) => a.shortName.localeCompare(b.shortName));

    // Update UI indicators
    $("paperCount").textContent = `Showing ${list.length} of ${D.papers.length} papers`;
    $("paperSearchClear").classList.toggle("hidden", !paperState.query);
    $("clearYearBtn").classList.toggle("hidden", paperState.year === "all");
    $("paperYearSelect").value = paperState.year;
    $("yearChart").querySelectorAll(".year-bar-btn").forEach((b) => b.classList.toggle("active", b.dataset.year === paperState.year));
    $("paperCategoryChips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.cat === paperState.category));

    if (!list.length) {
      $("papersList").innerHTML = "";
      $("papersEmpty").classList.remove("hidden");
      return;
    }
    $("papersEmpty").classList.add("hidden");

    const rowHtml = (p) => `
      <article class="paper-row">
        <div class="paper-idx">${p.id}</div>
        <div class="paper-main">
          <div class="paper-meta-top">
            <span class="paper-short">${esc(p.shortName)}</span>
            <span class="venue-pill">${esc(p.venue)} ${p.year}</span>
            ${p.subcategory ? `<span class="paper-cat-tag">${esc(p.subcategory)}</span>` : ""}
          </div>
          <p class="paper-title">${esc(p.title)}</p>
          <p class="paper-authors">${esc(p.firstAuthor)}</p>
        </div>
        <div class="paper-actions">
          ${p.links.map(linkBtn).join("")}
          ${p.bibtex ? `<button class="lbtn lbtn-bib" data-bib="${esc(p.key)}" type="button" title="Copy BibTeX entry">BibTeX</button>` : ""}
        </div>
      </article>`;

    if (paperState.sort === "survey" && !q) {
      let html = "";
      let prevCat = "";
      for (const p of list) {
        if (p.category !== prevCat) {
          prevCat = p.category;
          const cnt = list.filter((x) => x.category === prevCat).length;
          html += `<div class="paper-group-head"><h3>${esc(p.categoryNum)}. ${esc(p.category)}</h3><span class="paper-group-sub">${cnt} papers</span></div>`;
        }
        html += rowHtml(p);
      }
      $("papersList").innerHTML = html;
    } else {
      $("papersList").innerHTML = list.map(rowHtml).join("");
    }
  }

  function resetPaperFilters() {
    paperState.query = "";
    paperState.category = "all";
    paperState.year = "all";
    paperState.ghOnly = false;
    paperState.hfOnly = false;
    paperState.sort = "survey";
    $("paperSearch").value = "";
    $("paperSortSelect").value = "survey";
    $("paperGhOnly").classList.remove("active");
    $("paperHfOnly").classList.remove("active");
    renderPapers();
  }

  $("yearChart").addEventListener("click", (e) => {
    const b = e.target.closest(".year-bar-btn");
    if (!b) return;
    paperState.year = paperState.year === b.dataset.year ? "all" : b.dataset.year;
    renderPapers();
  });
  $("clearYearBtn").addEventListener("click", () => {
    paperState.year = "all";
    renderPapers();
  });
  $("paperCategoryChips").addEventListener("click", (e) => {
    const c = e.target.closest(".chip");
    if (!c) return;
    paperState.category = c.dataset.cat;
    renderPapers();
  });
  $("paperSearch").addEventListener("input", (e) => {
    paperState.query = e.target.value;
    renderPapers();
  });
  $("paperSearchClear").addEventListener("click", () => {
    paperState.query = "";
    $("paperSearch").value = "";
    renderPapers();
    $("paperSearch").focus();
  });
  $("paperYearSelect").addEventListener("change", (e) => {
    paperState.year = e.target.value;
    renderPapers();
  });
  $("paperSortSelect").addEventListener("change", (e) => {
    paperState.sort = e.target.value;
    renderPapers();
  });
  $("paperGhOnly").addEventListener("click", (e) => {
    paperState.ghOnly = !paperState.ghOnly;
    e.currentTarget.classList.toggle("active", paperState.ghOnly);
    renderPapers();
  });
  $("paperHfOnly").addEventListener("click", (e) => {
    paperState.hfOnly = !paperState.hfOnly;
    e.currentTarget.classList.toggle("active", paperState.hfOnly);
    renderPapers();
  });
  $("paperResetBtn").addEventListener("click", resetPaperFilters);
  $("emptyResetBtn").addEventListener("click", resetPaperFilters);

  $("papersList").addEventListener("click", (e) => {
    const b = e.target.closest("[data-bib]");
    if (!b) return;
    const p = paperByKey.get(b.dataset.bib);
    if (p && p.bibtex) copyText(p.bibtex, `Copied BibTeX for ${p.shortName}`);
  });

  renderPapers();

  // ---------- Citation Copy ----------
  $("copySurveyBibBtn").addEventListener("click", () => {
    copyText($("surveyBibCode").textContent.trim(), "Copied survey BibTeX!");
  });

  // ---------- Global Keyboard Shortcuts ----------
  $("navSearchBtn").addEventListener("click", () => {
    document.getElementById("papers").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("paperSearch").focus({ preventScroll: true }), 320);
  });

  document.addEventListener("keydown", (e) => {
    const lbOpen = !$("lightbox").classList.contains("hidden");
    if (lbOpen) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") { lbZoom = 1; selectFigure(activeFigIdx - 1); }
      else if (e.key === "ArrowRight") { lbZoom = 1; selectFigure(activeFigIdx + 1); }
      else if (e.key === "+" || e.key === "=") { lbZoom = Math.min(3, +(lbZoom + 0.25).toFixed(2)); applyLbZoom(); }
      else if (e.key === "-") { lbZoom = Math.max(0.5, +(lbZoom - 0.25).toFixed(2)); applyLbZoom(); }
      else if (e.key === "0") { lbZoom = 1; applyLbZoom(); }
      return;
    }
    const tag = document.activeElement?.tagName;
    if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
      e.preventDefault();
      document.getElementById("papers").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => $("paperSearch").focus({ preventScroll: true }), 260);
    }
  });
})();
