/* =========================================================
   INSHAD ALI IQBAL — futuristic-minimal portfolio behaviour
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(pointer: fine)").matches;
  const GH_USER = "inshadaliqbal";
  const rnd = (n) => Math.floor(Math.random() * n);

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Boot sequence ---------- */
  const boot = $("#boot");
  const bootLog = $("#boot-log");
  const bootFill = $("#boot-fill");
  const bootPct = $("#boot-pct");
  const bootLines = [
    "> booting portfolio.sys …",
    "> mounting /dev/creative … ok",
    "> linking flutter · python · react … ok",
    "> establishing github uplink … ok",
    "> render engine online.",
  ];

  function finishBoot() {
    boot.classList.add("done");
    startHero();
    setTimeout(() => boot.remove(), 700);
  }

  if (reduced) {
    bootLog.textContent = bootLines.join("\n");
    bootFill.style.width = "100%";
    bootPct.textContent = "100";
    setTimeout(finishBoot, 200);
  } else {
    let li = 0, pct = 0;
    (function nextLine() {
      if (li < bootLines.length) {
        bootLog.textContent += (li ? "\n" : "") + bootLines[li++];
        setTimeout(nextLine, 190);
      }
    })();
    const prog = setInterval(() => {
      pct = Math.min(100, pct + Math.random() * 9 + 4);
      bootFill.style.width = pct + "%";
      bootPct.textContent = Math.round(pct);
      if (pct >= 100) { clearInterval(prog); setTimeout(finishBoot, 320); }
    }, 90);
  }

  /* ---------- Text scramble ---------- */
  const CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>*#%";
  function scramble(el, text, dur = 900) {
    if (reduced) { el.textContent = text; return; }
    const start = performance.now();
    (function frame(now) {
      const p = Math.min(1, (now - start) / dur);
      const reveal = p * text.length;
      let out = "";
      for (let i = 0; i < text.length; i++) {
        out += text[i] === " " ? " " : i < reveal ? text[i] : CH[rnd(CH.length)];
      }
      el.textContent = out;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = text;
    })(performance.now());
  }

  /* ---------- Hero (after boot) ---------- */
  function startHero() {
    const name = $(".hero-name");
    if (name) scramble(name, name.textContent.trim(), 1100);
    typeRole();
  }

  function typeRole() {
    const el = $("#roleType");
    const phrases = [
      "flutter apps that ship",
      "python / fastapi back-ends",
      "react + typescript interfaces",
      "llm tools & trading systems",
    ];
    if (reduced) { el.textContent = phrases[0]; return; }
    let pi = 0, ci = 0, del = false;
    (function type() {
      const w = phrases[pi];
      el.textContent = w.slice(0, ci);
      if (!del && ci < w.length) ci++;
      else if (del && ci > 0) ci--;
      else if (!del) { del = true; return setTimeout(type, 1600); }
      else { del = false; pi = (pi + 1) % phrases.length; }
      setTimeout(type, del ? 40 : 75);
    })();
  }

  /* ---------- Clock + coordinate readout ---------- */
  const clock = $("#clock");
  const coord = $("#coord");
  setInterval(() => { clock.textContent = new Date().toTimeString().slice(0, 8); }, 1000);
  clock.textContent = new Date().toTimeString().slice(0, 8);

  /* ---------- Custom cursor ---------- */
  if (fine && !reduced) {
    document.body.classList.add("has-cursor");
    const dot = $("#cdot"), ring = $("#cring");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
      if (coord) coord.textContent = `X:${String(mx).padStart(3, "0")} Y:${String(my).padStart(3, "0")}`;
    });
    (function ringLoop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(ringLoop);
    })();
    const HOVER = "a, button, .magnetic, .work-card, .repo-card, .filter-chip, .stack-list span";
    addEventListener("mouseover", (e) => { if (e.target.closest(HOVER)) ring.classList.add("hovering"); });
    addEventListener("mouseout", (e) => { if (e.target.closest(HOVER)) ring.classList.remove("hovering"); });
  }

  /* ---------- Magnetic elements ---------- */
  if (fine && !reduced) {
    const attachMagnet = (el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.32}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    };
    $$(".magnetic").forEach(attachMagnet);
  }

  /* ---------- 3D tilt (work cards) ---------- */
  function attachTilt(card) {
    if (!fine || reduced) return;
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", px * 100 + "%");
      card.style.setProperty("--my", py * 100 + "%");
      card.style.transform = `perspective(820px) rotateX(${(0.5 - py) * 7}deg) rotateY(${(px - 0.5) * 7}deg)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  }

  /* ---------- Reveal + scramble on view ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      const title = e.target.querySelector("[data-scramble]");
      if (title && !title.dataset.done) { title.dataset.done = "1"; scramble(title, title.textContent.trim(), 700); }
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  const observeReveals = () => $$(".reveal:not(.in)").forEach((el) => io.observe(el));
  observeReveals();

  /* ---------- Counters ---------- */
  const cIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, t = +el.dataset.count, sfx = el.dataset.suffix || "";
      if (reduced) { el.textContent = t + sfx; cIO.unobserve(el); return; }
      let n = 0; const step = Math.max(1, Math.round(t / 38));
      (function tick() { n = Math.min(t, n + step); el.textContent = n + sfx; if (n < t) requestAnimationFrame(tick); })();
      cIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$(".stat-num").forEach((el) => cIO.observe(el));

  /* ---------- Nav scrolled + scroll progress ---------- */
  const nav = $(".nav"), prog = $("#prog");
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 12);
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- HUD section dots ---------- */
  const hud = $("#hud");
  const secs = [
    { id: "top", label: "home" }, { id: "work", label: "work" },
    { id: "stack", label: "stack" }, { id: "repos", label: "repos" },
    { id: "contact", label: "contact" },
  ];
  hud.innerHTML = secs.map((s) => `<button data-target="${s.id}" data-label="${s.label}" aria-label="${s.label}"></button>`).join("");
  const dots = $$("button", hud);
  dots.forEach((d) => d.addEventListener("click", () =>
    $("#" + d.dataset.target).scrollIntoView({ behavior: reduced ? "auto" : "smooth" })));
  const secIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      dots.forEach((d) => d.classList.toggle("active", d.dataset.target === e.target.id));
    });
  }, { threshold: 0.4, rootMargin: "-20% 0px -40% 0px" });
  secs.forEach((s) => { const el = $("#" + s.id); if (el) secIO.observe(el); });

  /* ---------- Featured projects (curated) ---------- */
  const featured = [
    { icon: "01", name: "Orpheus Tracker", private: true,
      desc: "YouTube view-tracker + Content-ID royalty reconciliation platform. Layered/hexagonal Python monolith with a Telegram bot and scheduled jobs.",
      tags: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy"], repo: "https://github.com/inshadaliqbal/orpheus-tracker" },
    { icon: "02", name: "Orpheus Media", private: true,
      desc: "Studio website with a live Value-Flow centerpiece and a WebGL 'Songline' layer. Single-file React build.",
      tags: ["React", "TypeScript", "Vite", "WebGL"], repo: "https://github.com/inshadaliqbal/orpheus-media" },
    { icon: "03", name: "pdfmyai", live: "https://pdfmyai.vercel.app",
      desc: "Turn AI conversations from ChatGPT & Perplexity into clean, shareable PDFs in a click.",
      tags: ["TypeScript", "Next.js", "Vercel"], repo: "https://github.com/inshadaliqbal/pdfmyai" },
    { icon: "04", name: "ConvertMyPrompt", live: "https://convert-my-prompt.vercel.app",
      desc: "Reshape any prompt into the optimal structure for a given LLM model — instantly.",
      tags: ["TypeScript", "LLM", "Vercel"], repo: "https://github.com/inshadaliqbal/ConvertMyPrompt" },
    { icon: "05", name: "Trading Intelligence MCP", private: true,
      desc: "Model Context Protocol server that streams market intelligence straight into LLM agents.",
      tags: ["Python", "MCP", "AI"], repo: "https://github.com/inshadaliqbal/trading-intelligence-mcp" },
    { icon: "06", name: "Synapse", private: true,
      desc: "\"Connecting AI & People\" — a cross-platform Flutter companion app.",
      tags: ["Flutter", "Dart", "AI"], repo: "https://github.com/inshadaliqbal/Synapse" },
  ];
  const fg = $("#featured-grid");
  fg.innerHTML = featured.map((p) => `
    <article class="work-card">
      <div class="work-top">
        <span class="work-num">${p.icon} /</span>
        ${p.live ? '<span class="badge live">Live</span>' : p.private ? '<span class="badge">Private</span>' : ""}
      </div>
      <h3>${p.name}</h3>
      <p class="work-desc">${p.desc}</p>
      <div class="work-tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="work-links">
        ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">↗ Live demo</a>` : ""}
        <a class="${p.live ? "muted" : ""}" href="${p.repo}" target="_blank" rel="noopener">${p.private ? "Repo ⟡" : "Code"}</a>
      </div>
    </article>`).join("");
  $$(".work-card", fg).forEach(attachTilt);

  /* ---------- Live repositories ---------- */
  const LANG = { Dart: "#00B4AB", Python: "#3572A5", TypeScript: "#3178C6", JavaScript: "#F1E05A",
    Kotlin: "#A97BFF", "C++": "#F34B7D", HTML: "#E34C26", CSS: "#563D7C", Shell: "#89E051", Java: "#B07219", Go: "#00ADD8" };
  const langColor = (l) => LANG[l] || "#7c8398";
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" });

  const repoGrid = $("#repo-grid"), filtersEl = $("#repo-filters");
  const HIDE = new Set([GH_USER, `${GH_USER}.github.io`, `${GH_USER}-github.io`]);
  let allRepos = [];

  function renderRepos(lang) {
    const list = lang && lang !== "ALL" ? allRepos.filter((r) => r.language === lang) : allRepos;
    if (!list.length) { repoGrid.innerHTML = `<div class="repo-error">No repos for “${lang}”.</div>`; return; }
    repoGrid.innerHTML = list.map((r) => `
      <article class="repo-card">
        <h3><span class="repo-ic">◇</span> ${r.name}</h3>
        <p>${r.description ? esc(r.description) : "// no description provided"}</p>
        <div class="repo-meta">
          ${r.language ? `<span><span class="lang-dot" style="background:${langColor(r.language)}"></span>${r.language}</span>` : ""}
          <span>★ ${r.stargazers_count}</span><span>⑂ ${r.forks_count}</span><span>↻ ${fmt(r.pushed_at)}</span>
        </div>
        <div class="work-links">
          <a href="${r.html_url}" target="_blank" rel="noopener">Code ↗</a>
          ${r.homepage ? `<a class="muted" href="${r.homepage}" target="_blank" rel="noopener">Live ↗</a>` : ""}
        </div>
      </article>`).join("");
  }

  function buildFilters() {
    const langs = ["ALL", ...new Set(allRepos.map((r) => r.language).filter(Boolean))];
    filtersEl.innerHTML = langs.map((l, i) =>
      `<button class="filter-chip${i === 0 ? " active" : ""}" data-lang="${l}">${l}</button>`).join("");
    $$(".filter-chip", filtersEl).forEach((chip) => chip.addEventListener("click", () => {
      $$(".filter-chip", filtersEl).forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderRepos(chip.dataset.lang);
    }));
  }

  fetch(`https://api.github.com/users/${GH_USER}/repos?sort=pushed&per_page=100`)
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((repos) => {
      allRepos = repos.filter((r) => !r.fork && !r.archived && !HIDE.has(r.name))
        .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
      if (!allRepos.length) { repoGrid.innerHTML = `<div class="repo-error">No public repositories to show.</div>`; return; }
      buildFilters(); renderRepos("ALL");
    })
    .catch(() => {
      repoGrid.innerHTML = `<div class="repo-error">// uplink failed — browse everything on
        <a href="https://github.com/${GH_USER}?tab=repositories" target="_blank" rel="noopener" style="color:var(--accent)">GitHub ↗</a></div>`;
    });

  /* ---------- Cursor-reactive particle field ---------- */
  if (!reduced) initParticles();
  function initParticles() {
    const canvas = $("#fx"), ctx = canvas.getContext("2d");
    let w, h, dpr, pts, mouse = { x: -9999, y: -9999 };
    addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
    addEventListener("mouseout", () => { mouse.x = mouse.y = -9999; });

    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = canvas.width = innerWidth * dpr; h = canvas.height = innerHeight * dpr;
      canvas.style.width = innerWidth + "px"; canvas.style.height = innerHeight + "px";
      const count = Math.min(90, Math.floor((innerWidth * innerHeight) / 18000));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28 * dpr, vy: (Math.random() - 0.5) * 0.28 * dpr,
        r: (Math.random() * 1.5 + 0.5) * dpr,
      }));
    }
    const css = (v, f) => (getComputedStyle(document.documentElement).getPropertyValue(v).trim() || f);

    function frame() {
      ctx.clearRect(0, 0, w, h);
      const acc = css("--accent", "#5e8bff"), acc2 = css("--accent-2", "#46e5ff");
      const link = 130 * dpr, mrad = 150 * dpr;
      const mxp = mouse.x * dpr, myp = mouse.y * dpr;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        // cursor repel
        const dxm = p.x - mxp, dym = p.y - myp, dm = Math.hypot(dxm, dym);
        if (dm < mrad && dm > 0) { const f = (1 - dm / mrad) * 0.6; p.x += (dxm / dm) * f; p.y += (dym / dm) * f; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dm < mrad ? acc2 : acc; ctx.globalAlpha = dm < mrad ? 0.9 : 0.5; ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
          if (d < link) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = acc; ctx.globalAlpha = (1 - d / link) * 0.14; ctx.lineWidth = dpr; ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    resize(); addEventListener("resize", resize, { passive: true }); frame();
  }
})();
