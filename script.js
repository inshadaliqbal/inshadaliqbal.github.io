/* =========================================================
   Inshad Ali Iqbal — portfolio behaviour
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GH_USER = "inshadaliqbal";

  /* -------- Footer year -------- */
  $("#year").textContent = new Date().getFullYear();

  /* -------- Theme toggle -------- */
  const root = document.documentElement;
  const toggle = $("#theme-toggle");
  const icon = $(".theme-icon", toggle);
  const stored = localStorage.getItem("theme");
  if (stored) setTheme(stored);
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    icon.textContent = t === "light" ? "☀️" : "🌙";
    localStorage.setItem("theme", t);
  }
  toggle.addEventListener("click", () =>
    setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light")
  );

  /* -------- Typing effect -------- */
  const typedEl = $("#typed");
  const phrases = [
    "cross-platform apps.",
    "AI-powered tools.",
    "FastAPI back-ends.",
    "React interfaces.",
    "things that ship.",
  ];
  if (prefersReduced) {
    typedEl.textContent = phrases[0];
  } else {
    let pi = 0, ci = 0, deleting = false;
    (function type() {
      const word = phrases[pi];
      typedEl.textContent = word.slice(0, ci);
      if (!deleting && ci < word.length) ci++;
      else if (deleting && ci > 0) ci--;
      else if (!deleting && ci === word.length) { deleting = true; return setTimeout(type, 1500); }
      else { deleting = false; pi = (pi + 1) % phrases.length; }
      setTimeout(type, deleting ? 45 : 85);
    })();
  }

  /* -------- Scroll reveal -------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.12 }
  );
  const observeReveals = () => $$(".reveal:not(.in)").forEach((el) => io.observe(el));
  observeReveals();

  /* -------- Animated counters -------- */
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || "";
      if (prefersReduced) { el.textContent = target + suffix; countIO.unobserve(el); return; }
      let n = 0;
      const step = Math.max(1, Math.round(target / 40));
      const tick = () => {
        n = Math.min(target, n + step);
        el.textContent = n + suffix;
        if (n < target) requestAnimationFrame(tick);
      };
      tick();
      countIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$(".stat-num").forEach((el) => countIO.observe(el));

  /* -------- Featured projects (curated) -------- */
  const featured = [
    {
      icon: "🎧", name: "Orpheus Tracker", private: true,
      desc: "YouTube view-tracker + Content-ID royalty reconciliation platform. Layered/hexagonal Python monolith with a Telegram bot and scheduled jobs.",
      tags: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy"],
      repo: "https://github.com/inshadaliqbal/orpheus-tracker",
    },
    {
      icon: "🌐", name: "Orpheus Media", private: true,
      desc: "Studio website with a live Value-Flow centerpiece and a WebGL 'Songline' layer. Single-file React build.",
      tags: ["React", "TypeScript", "Vite", "WebGL"],
      repo: "https://github.com/inshadaliqbal/orpheus-media",
    },
    {
      icon: "📄", name: "pdfmyai", live: "https://pdfmyai.vercel.app",
      desc: "Turn AI conversations from ChatGPT & Perplexity into clean, shareable PDFs in a click.",
      tags: ["TypeScript", "Next.js", "Vercel"],
      repo: "https://github.com/inshadaliqbal/pdfmyai",
    },
    {
      icon: "🪄", name: "ConvertMyPrompt", live: "https://convert-my-prompt.vercel.app",
      desc: "Reshape any prompt into the optimal structure for a given LLM model — instantly.",
      tags: ["TypeScript", "LLM", "Vercel"],
      repo: "https://github.com/inshadaliqbal/ConvertMyPrompt",
    },
    {
      icon: "📈", name: "Trading Intelligence MCP", private: true,
      desc: "Model Context Protocol server that streams market intelligence straight into LLM agents.",
      tags: ["Python", "MCP", "AI"],
      repo: "https://github.com/inshadaliqbal/trading-intelligence-mcp",
    },
    {
      icon: "🤝", name: "Synapse", private: true,
      desc: "\"Connecting AI & People\" — a cross-platform Flutter companion app.",
      tags: ["Flutter", "Dart", "AI"],
      repo: "https://github.com/inshadaliqbal/Synapse",
    },
  ];

  const featuredGrid = $("#featured-grid");
  featuredGrid.innerHTML = featured.map((p) => `
    <article class="work-card neu reveal">
      <div class="work-top">
        <div class="work-icon">${p.icon}</div>
        ${p.live ? '<span class="badge live">Live</span>'
                 : p.private ? '<span class="badge">Private</span>' : ""}
      </div>
      <h3>${p.name}</h3>
      <p class="work-desc">${p.desc}</p>
      <div class="work-tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      <div class="work-links">
        ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">↗ Live demo</a>` : ""}
        <a class="${p.live ? "muted" : ""}" href="${p.repo}" target="_blank" rel="noopener">
          ${p.private ? "🔒 Repo" : "Code"}
        </a>
      </div>
    </article>
  `).join("");
  observeReveals();

  /* -------- Language colours -------- */
  const LANG_COLORS = {
    Dart: "#00B4AB", Python: "#3572A5", TypeScript: "#3178C6", JavaScript: "#F1E05A",
    Kotlin: "#A97BFF", "C++": "#F34B7D", HTML: "#E34C26", CSS: "#563D7C", Shell: "#89E051",
    Java: "#B07219", Go: "#00ADD8",
  };
  const langColor = (l) => LANG_COLORS[l] || "#8b93a7";

  /* -------- Live repositories -------- */
  const repoGrid = $("#repo-grid");
  const filtersEl = $("#repo-filters");
  const HIDE = new Set([GH_USER, `${GH_USER}.github.io`, `${GH_USER}-github.io`]);
  let allRepos = [];

  const fmtDate = (iso) =>
    new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" });

  function renderRepos(lang) {
    const list = lang && lang !== "All"
      ? allRepos.filter((r) => r.language === lang) : allRepos;
    if (!list.length) { repoGrid.innerHTML = `<div class="repo-error">No repos for “${lang}”.</div>`; return; }
    repoGrid.innerHTML = list.map((r) => `
      <article class="repo-card neu">
        <h3><span class="repo-ic">◇</span> ${r.name}</h3>
        <p>${r.description ? escapeHtml(r.description) : "No description provided."}</p>
        <div class="repo-meta">
          ${r.language ? `<span><span class="lang-dot" style="background:${langColor(r.language)}"></span>${r.language}</span>` : ""}
          <span>★ ${r.stargazers_count}</span>
          <span>⑂ ${r.forks_count}</span>
          <span>↻ ${fmtDate(r.pushed_at)}</span>
        </div>
        <div class="work-links">
          <a href="${r.html_url}" target="_blank" rel="noopener">Code ↗</a>
          ${r.homepage ? `<a class="muted" href="${r.homepage}" target="_blank" rel="noopener">Live ↗</a>` : ""}
        </div>
      </article>
    `).join("");
  }

  function buildFilters() {
    const langs = ["All", ...new Set(allRepos.map((r) => r.language).filter(Boolean))];
    filtersEl.innerHTML = langs
      .map((l, i) => `<button class="filter-chip${i === 0 ? " active" : ""}" data-lang="${l}">${l}</button>`)
      .join("");
    $$(".filter-chip", filtersEl).forEach((chip) =>
      chip.addEventListener("click", () => {
        $$(".filter-chip", filtersEl).forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        renderRepos(chip.dataset.lang);
      })
    );
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  fetch(`https://api.github.com/users/${GH_USER}/repos?sort=pushed&per_page=100`)
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((repos) => {
      allRepos = repos
        .filter((r) => !r.fork && !r.archived && !HIDE.has(r.name))
        .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
      if (!allRepos.length) { repoGrid.innerHTML = `<div class="repo-error">No public repositories to show.</div>`; return; }
      buildFilters();
      renderRepos("All");
    })
    .catch(() => {
      repoGrid.innerHTML = `<div class="repo-error">
        Couldn't load live repos right now — browse them all on
        <a href="https://github.com/${GH_USER}?tab=repositories" target="_blank" rel="noopener" style="color:var(--accent)">GitHub ↗</a>.
      </div>`;
    });

  /* -------- Particle background -------- */
  if (!prefersReduced) initParticles();
  function initParticles() {
    const canvas = $("#bg-canvas");
    const ctx = canvas.getContext("2d");
    let w, h, dpr, particles;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = innerWidth * dpr;
      h = canvas.height = innerHeight * dpr;
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      const count = Math.min(70, Math.floor((innerWidth * innerHeight) / 22000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25 * dpr,
        vy: (Math.random() - 0.5) * 0.25 * dpr,
        r: (Math.random() * 1.6 + 0.6) * dpr,
      }));
    }
    function accent() {
      return getComputedStyle(root).getPropertyValue("--accent").trim() || "#22d3ee";
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      const col = accent();
      const link = 130 * dpr;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.globalAlpha = 0.6;
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < link) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = col;
            ctx.globalAlpha = (1 - dist / link) * 0.18;
            ctx.lineWidth = dpr;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    resize();
    addEventListener("resize", resize, { passive: true });
    frame();
  }
})();
