(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const { cols, rows } = WORLD;
  const tiles = WORLD.tiles;
  const projects = tiles.filter((t) => t.type === "project");
  const countable = tiles.filter((t) => !t.hidden);
  const STEP_MS = 120;
  const colorHex = { orange: "#e85d0f", violet: "#b48ad6", peach: "#f2b48f", ink: "#1a1a1a" };

  const state = {
    x: WORLD.start.x, y: WORLD.start.y,
    visited: new Set(), started: false, open: null, path: [], walking: false, lastMove: 0,
    bonusShown: false,
  };

  // ---------- static text ----------
  $$("[data-name]").forEach((el) => (el.textContent = SITE.name));
  $("[data-role]").textContent = SITE.role;
  $("[data-intro-text]").textContent = SITE.intro;
  $("[data-total]").textContent = countable.length;

  // ---------- build world ----------
  const world = $("[data-world]");
  const player = $("[data-player]");
  const trail = $("[data-trail]");
  const cell = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--cell"));

  const hover = document.createElement("div");
  hover.className = "cell-hover";
  world.appendChild(hover);

  WORLD.signs.forEach((s) => {
    const el = document.createElement("div");
    el.className = "sign";
    el.textContent = s.text;
    el.dataset.x = s.x; el.dataset.y = s.y;
    world.appendChild(el);
  });

  tiles.forEach((t) => {
    const el = document.createElement("div");
    el.className = "tile" + (t.hidden ? " hidden" : "");
    el.dataset.color = t.color;
    el.dataset.id = t.id;
    el.innerHTML = `<span class="shape"></span><span class="outline"></span>
      <div class="tile-text"><span class="tile-label">${esc(t.label)}</span><span class="tile-title">${esc(t.title)}</span></div>
      <span class="tile-check" aria-hidden="true">✓</span>`;
    world.insertBefore(el, player);
    t.el = el;
  });

  // ---------- minimap ----------
  const mini = $("[data-minimap]");
  const M = window.innerWidth < 700 ? 4 : 6;
  mini.style.width = cols * M + "px";
  mini.style.height = rows * M + "px";
  tiles.forEach((t) => {
    const m = document.createElement("i");
    m.className = "m-tile" + (t.hidden ? " hidden" : "");
    Object.assign(m.style, { left: t.x * M + "px", top: t.y * M + "px", width: t.w * M + "px", height: t.h * M + "px", background: colorHex[t.color] });
    mini.appendChild(m);
    t.mini = m;
  });
  const mView = document.createElement("i");
  mView.className = "m-view";
  mini.appendChild(mView);
  const mPlayer = document.createElement("i");
  mPlayer.className = "m-player";
  Object.assign(mPlayer.style, { width: M + "px", height: M + "px" });
  mini.appendChild(mPlayer);

  // ---------- layout ----------
  function layout() {
    const c = cell();
    world.style.width = cols * c + "px";
    world.style.height = rows * c + "px";
    tiles.forEach((t) => Object.assign(t.el.style, { left: t.x * c + "px", top: t.y * c + "px", width: t.w * c + "px", height: t.h * c + "px" }));
    $$(".sign", world).forEach((s) => Object.assign(s.style, { left: s.dataset.x * c + 10 + "px", top: s.dataset.y * c + "px" }));
    render(false);
  }

  function camera() {
    const c = cell();
    const vp = $(".viewport").getBoundingClientRect();
    const W = cols * c, H = rows * c;
    const clamp = (v, min, max) => (max < min ? (min + max) / 2 : Math.min(max, Math.max(min, v)));
    const tx = clamp(vp.width / 2 - (state.x + 0.5) * c, vp.width - W - 40, 40);
    const ty = clamp(vp.height / 2 - (state.y + 0.5) * c, vp.height - H - 40, 40);
    world.style.transform = `translate(${tx}px, ${ty}px)`;
    Object.assign(mView.style, {
      left: (-tx / c) * M + "px", top: (-ty / c) * M + "px",
      width: Math.min(vp.width / c, cols) * M + "px", height: Math.min(vp.height / c, rows) * M + "px",
    });
    return { tx, ty };
  }

  function render(hop = true) {
    const c = cell();
    player.style.transform = `translate(${state.x * c}px, ${state.y * c}px)`;
    mPlayer.style.left = state.x * M + "px";
    mPlayer.style.top = state.y * M + "px";
    if (hop) {
      player.classList.remove("hop"); void player.offsetWidth; player.classList.add("hop");
      const dot = document.createElement("i");
      dot.style.left = state.x * c + "px"; dot.style.top = state.y * c + "px";
      trail.appendChild(dot);
      setTimeout(() => dot.remove(), 1400);
    }
    tiles.forEach((t) => t.el.classList.toggle("near", isNear(t)));
    camera();
  }

  // ---------- tiles ----------
  const active = (t) => !t.hidden;
  const inside = (t, x, y) => x >= t.x && x < t.x + t.w && y >= t.y && y < t.y + t.h;
  const tileAt = (x, y) => tiles.find((t) => active(t) && inside(t, x, y));
  const isNear = (t) => active(t) && !inside(t, state.x, state.y) &&
    state.x >= t.x - 1 && state.x <= t.x + t.w && state.y >= t.y - 1 && state.y <= t.y + t.h;

  // ---------- movement ----------
  const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

  function step(dx, dy) {
    if (!state.started || state.open) return false;
    const nx = state.x + dx, ny = state.y + dy;
    if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) { bump(dx, dy); return false; }
    const before = tileAt(state.x, state.y);
    state.x = nx; state.y = ny;
    state.lastMove = performance.now();
    player.classList.remove("idle");
    render();
    const after = tileAt(nx, ny);
    if (after && after !== before) {
      state.path = [];
      setTimeout(() => openTile(after), STEP_MS + 60);
      return false;
    }
    return true;
  }

  function bump(dx, dy) {
    player.animate(
      [{ translate: "0 0" }, { translate: `${dx * 8}px ${dy * 8}px` }, { translate: "0 0" }],
      { duration: 180 }
    );
  }

  function walkTo(tx, ty) {
    state.path = [];
    let x = state.x, y = state.y;
    while (x !== tx) { x += Math.sign(tx - x); state.path.push([x, y]); }
    while (y !== ty) { y += Math.sign(ty - y); state.path.push([x, y]); }
    if (!state.walking) walkLoop();
  }
  function walkLoop() {
    const next = state.path.shift();
    if (!next) { state.walking = false; return; }
    state.walking = true;
    const ok = step(next[0] - state.x, next[1] - state.y);
    if (!ok) { state.walking = false; state.path = []; return; }
    setTimeout(walkLoop, STEP_MS);
  }

  // idle animation
  setInterval(() => {
    if (performance.now() - state.lastMove > 1500) player.classList.add("idle");
  }, 500);

  // keyboard
  const keyMap = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
  window.addEventListener("keydown", (e) => {
    if ($("[data-plain-view]").classList.contains("on")) {
      if (e.key === "Escape") closePlain();
      return;
    }
    if (!state.started) {
      if (e.key === "Tab") return;
      e.preventDefault(); start(); return;
    }
    if (state.open) { if (e.key === "Escape") closeTile(); return; }
    const dir = keyMap[e.code];
    if (dir) {
      e.preventDefault();
      state.path = [];
      if (performance.now() - state.lastMove < STEP_MS - 10) return;
      step(...DIRS[dir]);
    } else if (e.key === "Enter" || e.key === " ") {
      const t = tileAt(state.x, state.y) || tiles.find(isNear);
      if (t) { e.preventDefault(); openTile(t); }
    }
  });

  // click / tap on the board
  const vpEl = $(".viewport");
  const cellFromEvent = (e) => {
    const r = world.getBoundingClientRect();
    const c = cell();
    return [Math.floor((e.clientX - r.left) / c), Math.floor((e.clientY - r.top) / c)];
  };
  vpEl.addEventListener("click", (e) => {
    if (!state.started || state.open) return;
    const [x, y] = cellFromEvent(e);
    if (x < 0 || y < 0 || x >= cols || y >= rows) return;
    const t = tileAt(x, y);
    if (t && inside(t, state.x, state.y)) { openTile(t); return; }
    walkTo(x, y);
  });
  vpEl.addEventListener("mousemove", (e) => {
    const [x, y] = cellFromEvent(e);
    const c = cell();
    const ok = state.started && !state.open && x >= 0 && y >= 0 && x < cols && y < rows;
    hover.classList.toggle("on", ok);
    if (ok) hover.style.transform = `translate(${x * c}px, ${y * c}px)`;
    vpEl.style.cursor = ok ? (tileAt(x, y) ? "pointer" : "crosshair") : "default";
  });
  vpEl.addEventListener("mouseleave", () => hover.classList.remove("on"));

  // minimap travel
  mini.addEventListener("click", (e) => {
    if (!state.started || state.open) return;
    const r = mini.getBoundingClientRect();
    walkTo(
      Math.min(cols - 1, Math.max(0, Math.floor((e.clientX - r.left) / M))),
      Math.min(rows - 1, Math.max(0, Math.floor((e.clientY - r.top) / M)))
    );
  });

  // d-pad (hold to repeat)
  $$(".dpad button").forEach((b) => {
    let timer;
    const go = () => step(...DIRS[b.dataset.dir]);
    const startHold = (e) => { e.preventDefault(); state.path = []; go(); timer = setInterval(go, STEP_MS + 40); };
    const stopHold = () => clearInterval(timer);
    b.addEventListener("pointerdown", startHold);
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => b.addEventListener(ev, stopHold));
  });

  // swipe on the board
  let touch0 = null;
  vpEl.addEventListener("touchstart", (e) => { touch0 = e.touches[0]; }, { passive: true });
  vpEl.addEventListener("touchend", (e) => {
    if (!touch0) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch0.clientX, dy = t.clientY - touch0.clientY;
    touch0 = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return; // treat as tap (click handler)
    e.preventDefault();
    const dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
    // a swipe walks until something interesting or the edge
    const [ddx, ddy] = DIRS[dir];
    let x = state.x, y = state.y;
    for (let i = 0; i < 6; i++) {
      const nx = x + ddx, ny = y + ddy;
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) break;
      x = nx; y = ny;
      if (tileAt(x, y)) break;
    }
    walkTo(x, y);
  });

  // ---------- panel ----------
  const panel = $("[data-panel]");
  const panelBody = $("[data-panel-body]");
  const scrim = $("[data-scrim]");
  let lastFocus = null;

  function panelHTML(t) {
    const hero = `<div class="panel-hero" aria-hidden="true">
      <i style="background:${colorHex[t.color]}"></i><i style="border-color:${colorHex[t.color]}"></i><i></i></div>`;
    let html = hero + `<p class="eyebrow">${esc(t.label)}</p><h2 id="panel-title">${esc(t.title)}</h2>`;
    if (t.summary) html += `<p class="summary">${esc(t.summary)}</p>`;
    if (t.metric) html += `<span class="metric">${esc(t.metric)}</span>`;
    if (t.tags) html += `<div class="tags">${t.tags.map((g) => `<span>${esc(g)}</span>`).join("")}</div>`;
    if (t.body) html += t.body.map(([h, p]) => `<div class="block">${h ? `<h3>${esc(h)}</h3>` : ""}<p>${esc(p)}</p></div>`).join("");
    if (t.stats) {
      html += `<div class="block">` + t.stats.map(([name, v]) =>
        `<div class="statbar"><span>${esc(name)}</span><span class="bar">${Array.from({ length: 10 }, (_, i) =>
          `<i class="${i < v ? "on" : ""}" style="animation-delay:${i * 40}ms"></i>`).join("")}</span><b>${v}</b></div>`).join("") + `</div>`;
    }
    if (t.type === "contact") {
      html += `<a class="contact-mail" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>
        <div class="link-row">${SITE.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>`;
    }
    const left = projects.filter((p) => !state.visited.has(p.id)).length;
    html += `<p class="panel-nav">${left ? `${left} more project${left > 1 ? "s" : ""} to find on the grid` : "You've seen all the work"} · Esc to close</p>`;
    return html;
  }

  function openTile(t) {
    if (state.open) return;
    state.open = t;
    lastFocus = document.activeElement;
    panelBody.innerHTML = panelHTML(t);
    panel.scrollTop = 0;
    panel.classList.add("on");
    scrim.classList.add("on");
    hover.classList.remove("on");
    panel.focus({ preventScroll: true });
    visit(t);
  }

  function closeTile() {
    if (!state.open) return;
    state.open = null;
    panel.classList.remove("on");
    scrim.classList.remove("on");
    (lastFocus && lastFocus !== document.body ? lastFocus : vpEl).focus?.({ preventScroll: true });
    maybeBonus();
  }
  $("[data-close]").addEventListener("click", closeTile);
  scrim.addEventListener("click", closeTile);

  function visit(t) {
    if (state.visited.has(t.id)) return;
    state.visited.add(t.id);
    t.el.classList.add("visited");
    t.mini.classList.add("visited");
    const n = countable.filter((c) => state.visited.has(c.id)).length;
    $("[data-found]").textContent = n;
    $("[data-bar]").style.width = (n / countable.length) * 100 + "%";
    try { localStorage.setItem("gw-visited", JSON.stringify([...state.visited])); } catch {}
  }

  function maybeBonus(silent) {
    if (state.bonusShown) return;
    if (!projects.every((p) => state.visited.has(p.id))) return;
    const bonus = tiles.find((t) => t.type === "bonus");
    if (!bonus) return;
    state.bonusShown = true;
    bonus.hidden = false;
    bonus.el.classList.remove("hidden");
    bonus.el.classList.add("appear");
    bonus.mini.classList.remove("hidden");
    if (!silent) toast("All work found · a secret tile appeared on the map");
  }

  // ---------- toast ----------
  const toastEl = $("[data-toast]");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("on"), 3200);
  }

  // ---------- intro ----------
  function start() {
    if (state.started) return;
    state.started = true;
    $("[data-intro]").classList.add("gone");
    vpEl.setAttribute("tabindex", "-1");
    vpEl.focus({ preventScroll: true });
    setTimeout(() => toast("Walk onto a coloured tile to open it"), 700);
  }
  $("[data-start]").addEventListener("click", start);
  $("[data-home]").addEventListener("click", (e) => {
    e.preventDefault();
    if (!state.started) return;
    closeTile();
    walkTo(WORLD.start.x, WORLD.start.y);
  });

  // ---------- plain view ----------
  const plain = $("[data-plain-view]");
  function buildPlain() {
    const get = (type) => tiles.filter((t) => t.type === type);
    const about = get("about")[0], skills = get("skills")[0];
    let h = `<p class="eyebrow">${esc(SITE.role)}</p><h1>${esc(SITE.name)}<span class="dot">.</span></h1>`;
    if (about) h += about.body.map(([, p]) => `<p style="font-size:19px;color:#444;max-width:720px;margin-top:12px">${esc(p)}</p>`).join("");
    h += `<h2>Selected work</h2>` + projects.map((p, i) => `<div class="row">
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        <div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>${(p.body || []).map(([hh, pp]) => `<p><b>${esc(hh)}.</b> ${esc(pp)}</p>`).join("")}</div>
        <span class="metric">${esc(p.metric || "")}</span></div>`).join("");
    const listSection = (t) => t && t.body ? `<h2>${esc(t.title)}</h2>` + t.body.map(([k, v]) =>
      `<div class="row"><span class="num">${esc(k)}</span><div><p style="margin:0;font-size:18px">${esc(v)}</p></div><span></span></div>`).join("") : "";
    h += listSection(get("path")[0]) + listSection(skills);
    h += `<h2>Contact</h2><a class="contact-mail" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>
      <div class="link-row">${SITE.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>`;
    $("[data-plain-body]").innerHTML = h;
  }
  function openPlain(e) {
    e?.preventDefault();
    closeTile();
    plain.classList.add("on");
    plain.focus({ preventScroll: true });
    history.replaceState(null, "", "#plain");
  }
  function closePlain() {
    plain.classList.remove("on");
    history.replaceState(null, "", location.pathname);
    if (state.started) vpEl.focus({ preventScroll: true });
  }
  buildPlain();
  $$("[data-plain]").forEach((b) => b.addEventListener("click", openPlain));
  $("[data-back]").addEventListener("click", () => { closePlain(); start(); });
  if (location.hash === "#plain") openPlain();
  window.addEventListener("hashchange", () => location.hash === "#plain" && openPlain());

  // ---------- restore progress ----------
  try {
    JSON.parse(localStorage.getItem("gw-visited") || "[]").forEach((id) => {
      const t = tiles.find((x) => x.id === id);
      if (t && !t.hidden) visit(t);
    });
    if (projects.every((p) => state.visited.has(p.id))) maybeBonus(true);
  } catch {}

  window.addEventListener("resize", layout);
  layout();
  if (document.fonts) document.fonts.ready.then(layout);
})();
