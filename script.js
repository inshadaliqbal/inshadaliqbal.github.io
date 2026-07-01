/* =========================================================
   INSHAD ALI IQBAL — dark glassmorphism portfolio behaviour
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
  const boot = $("#boot"), bootLog = $("#boot-log"), bootFill = $("#boot-fill"), bootPct = $("#boot-pct");
  const bootLines = [
    "> booting portfolio.sys …",
    "> frosting glass panels … ok",
    "> linking flutter · python · react … ok",
    "> establishing github uplink … ok",
    "> loading glass-breaker.wasm … ok",
  ];
  function finishBoot() { boot.classList.add("done"); startHero(); setTimeout(() => boot.remove(), 700); }
  if (reduced) {
    bootLog.textContent = bootLines.join("\n"); bootFill.style.width = "100%"; bootPct.textContent = "100";
    setTimeout(finishBoot, 200);
  } else {
    let li = 0, pct = 0;
    (function nextLine() { if (li < bootLines.length) { bootLog.textContent += (li ? "\n" : "") + bootLines[li++]; setTimeout(nextLine, 180); } })();
    const prog = setInterval(() => {
      pct = Math.min(100, pct + Math.random() * 9 + 4);
      bootFill.style.width = pct + "%"; bootPct.textContent = Math.round(pct);
      if (pct >= 100) { clearInterval(prog); setTimeout(finishBoot, 300); }
    }, 90);
  }

  /* ---------- Text scramble ---------- */
  const CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>*#%";
  function scramble(el, text, dur = 900) {
    if (reduced) { el.textContent = text; return; }
    const start = performance.now();
    (function frame(now) {
      const p = Math.min(1, (now - start) / dur), reveal = p * text.length;
      let out = "";
      for (let i = 0; i < text.length; i++) out += text[i] === " " ? " " : i < reveal ? text[i] : CH[rnd(CH.length)];
      el.textContent = out;
      if (p < 1) requestAnimationFrame(frame); else el.textContent = text;
    })(performance.now());
  }

  function startHero() {
    const name = $(".hero-name");
    if (name) scramble(name, name.textContent.trim(), 1100);
    typeRole();
  }
  function typeRole() {
    const el = $("#roleType");
    const phrases = ["flutter apps that ship", "python / fastapi back-ends", "react + typescript interfaces", "llm tools & trading systems"];
    if (reduced) { el.textContent = phrases[0]; return; }
    let pi = 0, ci = 0, del = false;
    (function type() {
      const w = phrases[pi]; el.textContent = w.slice(0, ci);
      if (!del && ci < w.length) ci++;
      else if (del && ci > 0) ci--;
      else if (!del) { del = true; return setTimeout(type, 1600); }
      else { del = false; pi = (pi + 1) % phrases.length; }
      setTimeout(type, del ? 40 : 75);
    })();
  }

  /* ---------- Clock + coordinate readout ---------- */
  const clock = $("#clock"), coord = $("#coord");
  const tick = () => { clock.textContent = new Date().toTimeString().slice(0, 8); };
  setInterval(tick, 1000); tick();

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
    (function ringLoop() { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`; requestAnimationFrame(ringLoop); })();
    const HOVER = "a, button, .magnetic, .work-card, .repo-card, .stack-card, .filter-chip, .stack-list span";
    addEventListener("mouseover", (e) => { if (e.target.closest(HOVER)) ring.classList.add("hovering"); });
    addEventListener("mouseout", (e) => { if (e.target.closest(HOVER)) ring.classList.remove("hovering"); });
  }

  /* ---------- Magnetic elements ---------- */
  const attachMagnet = (el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.32}px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  };
  if (fine && !reduced) $$(".magnetic").forEach(attachMagnet);

  /* ---------- 3D tilt + glare (cards) ---------- */
  function attachTilt(card) {
    if (!fine || reduced) return;
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", px * 100 + "%");
      card.style.setProperty("--my", py * 100 + "%");
      card.style.transform = `perspective(820px) rotateX(${(0.5 - py) * 6}deg) rotateY(${(px - 0.5) * 6}deg)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  }
  $$(".stack-card").forEach(attachTilt);

  /* ---------- Reveal + scramble on view ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      const title = e.target.querySelector("[data-scramble]");
      if (title && !title.dataset.done) { title.dataset.done = "1"; scramble(title, title.textContent.trim(), 700); }
      io.unobserve(e.target);
    });
  }, { threshold: 0.14 });
  const observeReveals = () => $$(".reveal:not(.in)").forEach((el) => io.observe(el));
  observeReveals();

  /* ---------- Counters ---------- */
  const cIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, t = +el.dataset.count, sfx = el.dataset.suffix || "";
      if (reduced) { el.textContent = t + sfx; cIO.unobserve(el); return; }
      let n = 0; const step = Math.max(1, Math.round(t / 38));
      (function run() { n = Math.min(t, n + step); el.textContent = n + sfx; if (n < t) requestAnimationFrame(run); })();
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
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- HUD section dots ---------- */
  const hud = $("#hud");
  const secs = [
    { id: "top", label: "home" }, { id: "work", label: "work" }, { id: "stack", label: "stack" },
    { id: "repos", label: "repos" }, { id: "play", label: "play" }, { id: "contact", label: "contact" },
  ];
  hud.innerHTML = secs.map((s) => `<button data-target="${s.id}" data-label="${s.label}" aria-label="${s.label}"></button>`).join("");
  const dots = $$("button", hud);
  dots.forEach((d) => d.addEventListener("click", () => $("#" + d.dataset.target).scrollIntoView({ behavior: reduced ? "auto" : "smooth" })));
  const secIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) dots.forEach((d) => d.classList.toggle("active", d.dataset.target === e.target.id)); });
  }, { threshold: 0.4, rootMargin: "-20% 0px -40% 0px" });
  secs.forEach((s) => { const el = $("#" + s.id); if (el) secIO.observe(el); });

  /* ---------- Featured projects ---------- */
  const featured = [
    { icon: "01", name: "Orpheus Tracker", private: true, desc: "YouTube view-tracker + Content-ID royalty reconciliation platform. Layered/hexagonal Python monolith with a Telegram bot and scheduled jobs.", tags: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy"], repo: "https://github.com/inshadaliqbal/orpheus-tracker" },
    { icon: "02", name: "Orpheus Media", private: true, desc: "Studio website with a live Value-Flow centerpiece and a WebGL 'Songline' layer. Single-file React build.", tags: ["React", "TypeScript", "Vite", "WebGL"], repo: "https://github.com/inshadaliqbal/orpheus-media" },
    { icon: "03", name: "pdfmyai", live: "https://pdfmyai.vercel.app", desc: "Turn AI conversations from ChatGPT & Perplexity into clean, shareable PDFs in a click.", tags: ["TypeScript", "Next.js", "Vercel"], repo: "https://github.com/inshadaliqbal/pdfmyai" },
    { icon: "04", name: "ConvertMyPrompt", live: "https://convert-my-prompt.vercel.app", desc: "Reshape any prompt into the optimal structure for a given LLM model — instantly.", tags: ["TypeScript", "LLM", "Vercel"], repo: "https://github.com/inshadaliqbal/ConvertMyPrompt" },
    { icon: "05", name: "Trading Intelligence MCP", private: true, desc: "Model Context Protocol server that streams market intelligence straight into LLM agents.", tags: ["Python", "MCP", "AI"], repo: "https://github.com/inshadaliqbal/trading-intelligence-mcp" },
    { icon: "06", name: "Synapse", private: true, desc: "\"Connecting AI & People\" — a cross-platform Flutter companion app.", tags: ["Flutter", "Dart", "AI"], repo: "https://github.com/inshadaliqbal/Synapse" },
  ];
  const fg = $("#featured-grid");
  fg.innerHTML = featured.map((p, i) => `
    <article class="work-card glass glass-sweep reveal" style="--i:${i}">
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
  observeReveals();

  /* ---------- Live repositories ---------- */
  const LANG = { Dart: "#00B4AB", Python: "#3572A5", TypeScript: "#3178C6", JavaScript: "#F1E05A", Kotlin: "#A97BFF", "C++": "#F34B7D", HTML: "#E34C26", CSS: "#563D7C", Shell: "#89E051", Java: "#B07219", Go: "#00ADD8" };
  const langColor = (l) => LANG[l] || "#9a9ba6";
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  const repoGrid = $("#repo-grid"), filtersEl = $("#repo-filters");
  const HIDE = new Set([GH_USER, `${GH_USER}.github.io`, `${GH_USER}-github.io`]);
  let allRepos = [];

  function renderRepos(lang) {
    const list = lang && lang !== "ALL" ? allRepos.filter((r) => r.language === lang) : allRepos;
    if (!list.length) { repoGrid.innerHTML = `<div class="repo-error">No repos for “${lang}”.</div>`; return; }
    repoGrid.innerHTML = list.map((r, i) => `
      <article class="repo-card glass glass-sweep reveal" style="--i:${i % 6}">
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
    $$(".repo-card", repoGrid).forEach(attachTilt);
    observeReveals();
  }
  function buildFilters() {
    const langs = ["ALL", ...new Set(allRepos.map((r) => r.language).filter(Boolean))];
    filtersEl.innerHTML = langs.map((l, i) => `<button class="filter-chip${i === 0 ? " active" : ""}" data-lang="${l}">${l}</button>`).join("");
    $$(".filter-chip", filtersEl).forEach((chip) => chip.addEventListener("click", () => {
      $$(".filter-chip", filtersEl).forEach((c) => c.classList.remove("active"));
      chip.classList.add("active"); renderRepos(chip.dataset.lang);
    }));
  }
  fetch(`https://api.github.com/users/${GH_USER}/repos?sort=pushed&per_page=100`)
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((repos) => {
      allRepos = repos.filter((r) => !r.fork && !r.archived && !HIDE.has(r.name)).sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
      if (!allRepos.length) { repoGrid.innerHTML = `<div class="repo-error">No public repositories to show.</div>`; return; }
      buildFilters(); renderRepos("ALL");
    })
    .catch(() => { repoGrid.innerHTML = `<div class="repo-error">// uplink failed — browse everything on <a href="https://github.com/${GH_USER}?tab=repositories" target="_blank" rel="noopener" style="color:#fff">GitHub ↗</a></div>`; });

  /* ---------- Faint particle field ---------- */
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
      const count = Math.min(80, Math.floor((innerWidth * innerHeight) / 20000));
      pts = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.25 * dpr, vy: (Math.random() - 0.5) * 0.25 * dpr, r: (Math.random() * 1.4 + 0.5) * dpr }));
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      const link = 130 * dpr, mrad = 150 * dpr, mxp = mouse.x * dpr, myp = mouse.y * dpr;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
        const dxm = p.x - mxp, dym = p.y - myp, dm = Math.hypot(dxm, dym);
        if (dm < mrad && dm > 0) { const f = (1 - dm / mrad) * 0.6; p.x += (dxm / dm) * f; p.y += (dym / dm) * f; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff"; ctx.globalAlpha = dm < mrad ? 0.85 : 0.45; ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
          if (d < link) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.strokeStyle = "#ffffff"; ctx.globalAlpha = (1 - d / link) * 0.12; ctx.lineWidth = dpr; ctx.stroke(); }
        }
      }
      ctx.globalAlpha = 1; requestAnimationFrame(frame);
    }
    resize(); addEventListener("resize", resize, { passive: true }); frame();
  }
})();

/* =========================================================
   GLASS BREAKER — self-contained canvas mini-game
   ========================================================= */
(() => {
  "use strict";
  const canvas = document.getElementById("gb-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const rand = (a, b) => a + Math.random() * (b - a);

  const elScore = document.getElementById("gb-score");
  const elBest = document.getElementById("gb-best");
  const elLives = document.getElementById("gb-lives");
  const elMsg = document.getElementById("gb-msg");
  const btnRestart = document.getElementById("gb-restart");

  const BEST_KEY = "iai_glassbreaker_hi";
  let best = +(localStorage.getItem(BEST_KEY) || 0);
  elBest.textContent = best;

  // roundRect fallback
  function rr(x, y, w, h, r) {
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); return; }
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  let W = 800, H = 450, dpr = 1;
  let paddle, ball, bricks, shards = [], sparks = [];
  let score = 0, lives = 3, level = 1, combo = 0;
  let state = "ready"; // ready | playing | over | win
  let started = false;  // becomes true after first user gesture (needed for reduced-motion)
  let onScreen = false, running = false, rafId = 0, lastT = 0, acc = 0;
  const STEP = 1000 / 120;
  const CAP_SHARDS = 180;

  function layout() {
    const r = canvas.getBoundingClientRect();
    W = Math.max(320, r.width); H = Math.max(200, r.height);
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paddle = { w: W * 0.17, h: Math.max(10, H * 0.028), x: (paddle ? paddle.x : W / 2 - W * 0.085), y: H - H * 0.06 };
    paddle.x = clamp(paddle.x, 0, W - paddle.w);
    buildLevel(level);
    resetBall();
  }

  function buildLevel(lv) {
    bricks = [];
    const cols = clamp(Math.floor(W / 92), 6, 11);
    const rows = clamp(3 + lv, 4, 8);
    const padX = W * 0.03, top = H * 0.12, gap = Math.max(5, W * 0.008);
    const bw = (W - padX * 2 - gap * (cols - 1)) / cols;
    const bh = Math.max(16, H * 0.05);
    for (let row = 0; row < rows; row++) {
      for (let c = 0; c < cols; c++) {
        const hp = row < 1 ? 3 : row < 3 ? 2 : 1;
        bricks.push({ x: padX + c * (bw + gap), y: top + row * (bh + gap), w: bw, h: bh, hp, maxHp: hp, cracks: null, alive: true });
      }
    }
  }

  function resetBall() {
    const spd = ballSpeed();
    ball = { x: paddle.x + paddle.w / 2, y: paddle.y - H * 0.03, r: Math.max(6, W * 0.011), vx: 0, vy: 0, spd, trail: [] };
    combo = 0;
    if (state !== "over") state = "ready";
    updateHud();
  }
  function ballSpeed() { return Math.min(W * 0.95, W * 0.5 + level * W * 0.05); }

  function launch() {
    if (state === "ready") {
      const s = ball.spd, a = rand(-0.4, 0.4);
      ball.vx = s * Math.sin(a); ball.vy = -s * Math.cos(a); state = "playing"; setMsg("");
    }
  }

  function loseLife() {
    lives--; combo = 0;
    if (lives <= 0) { gameOver(); return; }
    state = "ready"; resetBall(); setMsg("tap / space to launch");
  }
  function gameOver() {
    state = "over"; updateBest(); setMsg("game over — press restart / tap");
  }
  function updateBest() { if (score > best) { best = score; localStorage.setItem(BEST_KEY, best); elBest.textContent = best; flashBest = 1; } }
  let flashBest = 0;

  function nextLevel() { level++; updateBest(); buildLevel(level); resetBall(); state = "ready"; setMsg("level " + level + " — launch!"); }

  function restart() { score = 0; lives = 3; level = 1; combo = 0; shards.length = 0; sparks.length = 0; buildLevel(level); resetBall(); state = "ready"; started = true; setMsg("tap / space to launch"); ensureRunning(); }

  function setMsg(m) { if (elMsg) elMsg.textContent = m; }
  function updateHud() { elScore.textContent = score; elLives.textContent = Math.max(0, lives); }

  /* ---- particles ---- */
  function shatter(b) {
    const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    const n = reduced ? 5 : 10;
    for (let i = 0; i < n && shards.length < CAP_SHARDS; i++) {
      const a = rand(0, Math.PI * 2), sp = rand(40, 220);
      shards.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, rot: rand(0, 6.28), vr: rand(-6, 6), size: rand(4, 10), life: rand(0.5, 1), max: 1 });
    }
    for (let i = 0; i < (reduced ? 3 : 6); i++) { const a = rand(0, 6.28), sp = rand(30, 140); sparks.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: rand(0.3, 0.6) }); }
  }
  function makeCracks(b) {
    const n = 3, cr = [];
    for (let i = 0; i < n; i++) { const x1 = b.x + rand(0.2, 0.8) * b.w, y1 = b.y; cr.push([x1, y1, b.x + rand(0.2, 0.8) * b.w, b.y + b.h]); }
    return cr;
  }

  /* ---- update ---- */
  function update(dt) {
    if (state === "ready") { ball.x = paddle.x + paddle.w / 2; ball.y = paddle.y - H * 0.03; return; }
    if (state !== "playing") return;

    ball.x += ball.vx * dt; ball.y += ball.vy * dt;

    // trail
    ball.trail.push({ x: ball.x, y: ball.y }); if (ball.trail.length > 10) ball.trail.shift();

    // walls
    if (ball.x - ball.r < 0) { ball.x = ball.r; ball.vx = Math.abs(ball.vx); }
    if (ball.x + ball.r > W) { ball.x = W - ball.r; ball.vx = -Math.abs(ball.vx); }
    if (ball.y - ball.r < 0) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); }
    if (ball.y - ball.r > H) { loseLife(); return; }

    // paddle
    if (ball.vy > 0 && ball.y + ball.r >= paddle.y && ball.y < paddle.y + paddle.h &&
        ball.x >= paddle.x - ball.r && ball.x <= paddle.x + paddle.w + ball.r) {
      const off = clamp((ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2), -1, 1);
      const ang = off * 1.05; // up to ~60deg
      ball.spd = Math.min(W * 0.95, ball.spd * 1.015);
      ball.vx = ball.spd * Math.sin(ang); ball.vy = -ball.spd * Math.cos(ang);
      ball.y = paddle.y - ball.r; combo = 0;
    }

    // bricks (one collision per step)
    for (let i = 0; i < bricks.length; i++) {
      const b = bricks[i]; if (!b.alive) continue;
      const cx = clamp(ball.x, b.x, b.x + b.w), cy = clamp(ball.y, b.y, b.y + b.h);
      const dx = ball.x - cx, dy = ball.y - cy;
      if (dx * dx + dy * dy <= ball.r * ball.r) {
        if (Math.abs(dx) > Math.abs(dy)) { ball.vx *= -1; ball.x += ball.vx > 0 ? ball.r : -ball.r; }
        else { ball.vy *= -1; ball.y += ball.vy > 0 ? ball.r : -ball.r; }
        b.hp--;
        if (b.hp <= 0) { b.alive = false; shatter(b); combo++; score += 50 * combo; }
        else { b.cracks = makeCracks(b); score += 5; sparks.push({ x: ball.x, y: ball.y, vx: rand(-40, 40), vy: rand(-40, 40), life: 0.4 }); }
        updateHud();
        if (!bricks.some((k) => k.alive)) nextLevel();
        break;
      }
    }

    // particle integration
    for (let i = shards.length - 1; i >= 0; i--) { const s = shards[i]; s.vy += 260 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.rot += s.vr * dt; s.life -= dt; if (s.life <= 0) shards.splice(i, 1); }
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt; if (s.life <= 0) sparks.splice(i, 1); }
    if (flashBest > 0) flashBest = Math.max(0, flashBest - dt);
  }

  /* ---- render ---- */
  function render() {
    ctx.clearRect(0, 0, W, H);

    // bricks
    for (const b of bricks) {
      if (!b.alive) continue;
      const a = 0.06 + (b.hp / b.maxHp) * 0.10;
      rr(b.x, b.y, b.w, b.h, 5);
      ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.fill();
      // top specular band
      const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h * 0.5);
      g.addColorStop(0, "rgba(255,255,255,0.22)"); g.addColorStop(1, "rgba(255,255,255,0)");
      rr(b.x, b.y, b.w, b.h * 0.5, 5); ctx.fillStyle = g; ctx.fill();
      rr(b.x, b.y, b.w, b.h, 5); ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = 1; ctx.stroke();
      if (b.cracks) { ctx.strokeStyle = "rgba(255,255,255,0.4)"; ctx.lineWidth = 1; ctx.beginPath(); for (const c of b.cracks) { ctx.moveTo(c[0], c[1]); ctx.lineTo(c[2], c[3]); } ctx.stroke(); }
    }

    // shards (additive)
    if (shards.length) {
      ctx.globalCompositeOperation = "lighter";
      for (const s of shards) {
        ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot);
        ctx.globalAlpha = clamp(s.life / s.max, 0, 1) * 0.9;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.moveTo(0, -s.size); ctx.lineTo(s.size * 0.7, s.size * 0.6); ctx.lineTo(-s.size * 0.7, s.size * 0.6); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    }
    // sparks
    for (const s of sparks) { ctx.globalAlpha = clamp(s.life * 2, 0, 1); ctx.fillStyle = "#fff"; ctx.fillRect(s.x - 1, s.y - 1, 2, 2); }
    ctx.globalAlpha = 1;

    // ball trail
    for (let i = 0; i < ball.trail.length; i++) { const t = ball.trail[i], k = i / ball.trail.length; ctx.globalAlpha = k * 0.4; ctx.beginPath(); ctx.arc(t.x, t.y, ball.r * k, 0, 6.28); ctx.fillStyle = "#fff"; ctx.fill(); }
    ctx.globalAlpha = 1;

    // paddle
    ctx.save(); ctx.shadowColor = "rgba(255,255,255,0.6)"; ctx.shadowBlur = reduced ? 0 : 14;
    rr(paddle.x, paddle.y, paddle.w, paddle.h, paddle.h / 2);
    ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.fill(); ctx.restore();

    // ball
    ctx.save(); ctx.shadowColor = "#fff"; ctx.shadowBlur = reduced ? 0 : 18;
    ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, 6.28); ctx.fillStyle = "#fff"; ctx.fill(); ctx.restore();

    // combo
    if (combo > 1 && state === "playing") { ctx.font = "600 " + Math.round(H * 0.05) + "px 'Space Grotesk',sans-serif"; ctx.fillStyle = "rgba(255,255,255,0.5)"; ctx.textAlign = "center"; ctx.fillText("x" + combo, W / 2, H * 0.5); }

    // overlays
    if (state === "ready" || state === "over") {
      ctx.fillStyle = "rgba(6,6,10,0.35)"; ctx.fillRect(0, 0, W, H);
      ctx.textAlign = "center"; ctx.fillStyle = "#fff";
      ctx.font = "700 " + Math.round(H * 0.09) + "px 'Space Grotesk',sans-serif";
      ctx.fillText(state === "over" ? "GAME OVER" : "GLASS BREAKER", W / 2, H * 0.44);
      ctx.font = "500 " + Math.round(H * 0.04) + "px 'JetBrains Mono',monospace"; ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.fillText(state === "over" ? "score " + score + " · tap / space to retry" : "tap / space to launch", W / 2, H * 0.55);
      if (flashBest > 0) { ctx.fillStyle = "rgba(255,255,255," + flashBest + ")"; ctx.fillText("★ NEW BEST ★", W / 2, H * 0.66); }
    }
  }

  /* ---- loop ---- */
  function loop(t) {
    if (!running) return;
    acc += Math.min(t - lastT, 50); lastT = t;
    while (acc >= STEP) { update(STEP / 1000); acc -= STEP; }
    render();
    rafId = requestAnimationFrame(loop);
  }
  function ensureRunning() {
    const should = onScreen && !document.hidden && (!reduced || started);
    if (should && !running) { running = true; lastT = performance.now(); acc = 0; rafId = requestAnimationFrame(loop); }
    else if (!should && running) { running = false; cancelAnimationFrame(rafId); }
  }

  /* ---- input ---- */
  function pointerX(e) { const r = canvas.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width * W, 0, W); }
  function movePaddle(x) { if (paddle) { paddle.x = clamp(x - paddle.w / 2, 0, W - paddle.w); if (state === "ready") { ball.x = paddle.x + paddle.w / 2; if (!running) render(); } } }
  canvas.addEventListener("pointermove", (e) => movePaddle(pointerX(e)));
  canvas.addEventListener("pointerdown", (e) => { e.preventDefault(); started = true; movePaddle(pointerX(e)); ensureRunning(); if (state === "over") restart(); else launch(); });
  addEventListener("keydown", (e) => {
    if (!onScreen) return;
    if (e.key === "ArrowLeft" || e.key === "a") { movePaddle(paddle.x + paddle.w / 2 - W * 0.05); }
    else if (e.key === "ArrowRight" || e.key === "d") { movePaddle(paddle.x + paddle.w / 2 + W * 0.05); }
    else if (e.key === " ") {
      e.preventDefault(); started = true;
      if (state === "over") restart();
      else if (state === "ready") { ensureRunning(); launch(); }
      else if (state === "playing") {
        if (running) { running = false; cancelAnimationFrame(rafId); setMsg("paused — space to resume"); }
        else { ensureRunning(); setMsg(""); }
      }
    }
  });
  btnRestart.addEventListener("click", restart);

  /* ---- visibility gating ---- */
  new IntersectionObserver((entries) => { onScreen = entries[0].isIntersecting; ensureRunning(); if (!onScreen && running) { running = false; cancelAnimationFrame(rafId); } }, { threshold: 0.25 }).observe(canvas);
  document.addEventListener("visibilitychange", ensureRunning);
  addEventListener("resize", () => { layout(); if (!running) render(); }, { passive: true });

  // init
  layout(); updateHud(); render();
  if (reduced) setMsg("reduced-motion: tap / press play to start");
})();
