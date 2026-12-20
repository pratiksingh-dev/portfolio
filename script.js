(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const { cols, rows } = WORLD;
  const tiles = WORLD.tiles;
  const byId = Object.fromEntries(tiles.map((t) => [t.id, t]));
  const projects = tiles.filter((t) => t.type === "project");
  const countable = tiles.filter((t) => !t.hidden);
  const tourOrder = (WORLD.tour || countable.map((t) => t.id)).map((id) => byId[id]).filter(Boolean);
  const sparks = WORLD.collectibles || [];
  const STEP_MS = 120;
  const TOUR_STEP_MS = 65;
  const colorHex = { orange: "#e85d0f", violet: "#b48ad6", peach: "#f2b48f", ink: "#1a1a1a" };
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    x: WORLD.start.x, y: WORLD.start.y,
    visited: new Set(), got: new Set(), started: false, open: null,
    path: [], walking: false, lastMove: 0, bonusShown: false, tour: false,
  };

  // ---------- intro ----------
  $$("[data-name]").forEach((el) => (el.textContent = SITE.name));
  $$("[data-role]").forEach((el) => (el.textContent = SITE.role));
  $("[data-intro-text]").textContent = SITE.intro;
  $("[data-headline]").innerHTML = SITE.headline
    .map((l, i) => `<span class="line"><span style="animation-delay:${i * 0.12}s">${i === SITE.headline.length - 1 ? `<em>${esc(l)}</em>` : esc(l)}</span></span>`)
    .join("");
  $("[data-proof]").innerHTML = SITE.proof
    .map((p, i) => `<div class="proof-item" style="animation-delay:${0.5 + i * 0.12}s">
      <span class="proof-num">${p.text ? esc(p.text) : `${esc(p.prefix)}<b data-count="${p.value}">0</b>${esc(p.suffix)}`}</span>
      <span class="proof-label">${esc(p.label)}</span></div>`)
    .join("");
  const countUp = (el, dur = 1300) => {
    const target = +el.dataset.count;
    if (calm) { el.textContent = target; return; }
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  setTimeout(() => $$("[data-proof] [data-count]").forEach((el) => countUp(el)), 600);

  $("[data-total]").textContent = countable.length;
  $("[data-sparks-total]").textContent = sparks.length;
  if (!sparks.length) $(".sparks").remove();

  // ---------- build world ----------
  const world = $("[data-world]");
  const player = $("[data-player]");
  const trail = $("[data-trail]");
  const peek = $("[data-peek]");
  const cell = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--cell"));

  const hover = document.createElement("div");
  hover.className = "cell-hover";
  world.appendChild(hover);

  (WORLD.zones || []).forEach((z) => {
    const el = document.createElement("div");
    el.className = "zone";
    el.innerHTML = `<span>${esc(z.label)}</span>`;
    el._g = z;
    world.insertBefore(el, trail);
  });

  (WORLD.signs || []).forEach((s) => {
    const el = document.createElement("div");
    el.className = "sign";
    el.textContent = s.text;
    el._g = { x: s.x, y: s.y, w: 1, h: 1 };
    world.appendChild(el);
  });

  tiles.forEach((t) => {
    const el = document.createElement("div");
    el.className = "tile" + (t.hidden ? " hidden" : "");
    el.dataset.color = t.color;
    el.dataset.id = t.id;
    el.innerHTML = `<span class="shape"></span><span class="outline"></span>
      <div class="tile-text"><span class="tile-label">${esc(t.label)}</span><span class="tile-title">${esc(t.title)}</span>
      ${t.metric ? `<span class="tile-metric">${esc(t.metric)}</span>` : ""}</div>
      <span class="tile-check" aria-hidden="true">✓</span>`;
    el._g = t;
    world.insertBefore(el, player);
    t.el = el;
    el.addEventListener("mouseenter", () => showPeek(t));
    el.addEventListener("mouseleave", hidePeek);
  });

  sparks.forEach((s, i) => {
    const el = document.createElement("div");
    el.className = "spark";
    el.innerHTML = "<i>✦</i>";
    el.style.animationDelay = i * -0.7 + "s";
    el._g = { x: s.x, y: s.y, w: 1, h: 1 };
    world.insertBefore(el, player);
    s.el = el;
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
  function place(el, g, c, pad = 0) {
    Object.assign(el.style, { left: g.x * c + pad + "px", top: g.y * c + "px", width: g.w * c + "px", height: g.h * c + "px" });
  }
  function layout() {
    const c = cell();
    world.style.width = cols * c + "px";
    world.style.height = rows * c + "px";
    $$(".zone, .tile, .spark", world).forEach((el) => place(el, el._g, c));
    $$(".sign", world).forEach((el) => Object.assign(el.style, { left: el._g.x * c + 10 + "px", top: el._g.y * c + "px" }));
    render(false);
  }

  function camera() {
    const c = cell();
    const vp = $(".viewport").getBoundingClientRect();
    const W = cols * c, H = rows * c;
    const clamp = (v, min, max) => (max < min ? (min + max) / 2 : Math.min(max, Math.max(min, v)));
    // When a panel covers the right side, keep the player in the visible left part
    const visibleW = state.open && window.innerWidth > 900 ? vp.width - Math.min(640, vp.width) : vp.width;
    const tx = clamp(visibleW / 2 - (state.x + 0.5) * c, vp.width - W - 40, 40);
    const ty = clamp(vp.height / 2 - (state.y + 0.5) * c, vp.height - H - 40, 40);
    world.style.transform = `translate(${tx}px, ${ty}px)`;
    Object.assign(mView.style, {
      left: (-tx / c) * M + "px", top: (-ty / c) * M + "px",
      width: Math.min(vp.width / c, cols) * M + "px", height: Math.min(vp.height / c, rows) * M + "px",
    });
  }

  function render(hop = true) {
    const c = cell();
    player.style.transform = `translate(${state.x * c}px, ${state.y * c}px)`;
    mPlayer.style.left = state.x * M + "px";
    mPlayer.style.top = state.y * M + "px";
    if (hop && !calm) {
      player.classList.remove("hop"); void player.offsetWidth; player.classList.add("hop");
      const dot = document.createElement("i");
      dot.className = "dot";
      dot.style.left = state.x * c + "px"; dot.style.top = state.y * c + "px";
      const ring = document.createElement("i");
      ring.className = "ring";
      ring.style.left = state.x * c + "px"; ring.style.top = state.y * c + "px";
      trail.append(dot, ring);
      setTimeout(() => { dot.remove(); ring.remove(); }, 1400);
    }
    tiles.forEach((t) => t.el.classList.toggle("near", isNear(t)));
    camera();
  }

  // ---------- geometry ----------
  const active = (t) => !t.hidden;
  const inside = (t, x, y) => x >= t.x && x < t.x + t.w && y >= t.y && y < t.y + t.h;
  const tileAt = (x, y) => tiles.find((t) => active(t) && inside(t, x, y));
  const isNear = (t) => active(t) && !inside(t, state.x, state.y) &&
    state.x >= t.x - 1 && state.x <= t.x + t.w && state.y >= t.y - 1 && state.y <= t.y + t.h;

  // Shortest path that does not cross any tile except the target
  function findPath(goal, target) {
    const key = (x, y) => y * cols + x;
    const prev = new Map([[key(state.x, state.y), null]]);
    const queue = [[state.x, state.y]];
    const startTile = tileAt(state.x, state.y);
    const isGoal = (x, y) => (target ? inside(target, x, y) : x === goal[0] && y === goal[1]);
    while (queue.length) {
      const [x, y] = queue.shift();
      if (isGoal(x, y) && !(x === state.x && y === state.y)) {
        const out = [];
        for (let k = key(x, y); k !== key(state.x, state.y); k = prev.get(k)) out.unshift([k % cols, Math.floor(k / cols)]);
        return out;
      }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows || prev.has(key(nx, ny))) continue;
        const t = tileAt(nx, ny);
        if (t && t !== target && t !== startTile && !isGoal(nx, ny)) continue;
        prev.set(key(nx, ny), key(x, y));
        queue.push([nx, ny]);
      }
    }
    return null;
  }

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
    collect(nx, ny);
    const after = tileAt(nx, ny);
    if (after && after !== before) {
      state.path = [];
      setTimeout(() => openTile(after), (state.tour ? TOUR_STEP_MS : STEP_MS) + 60);
      return false;
    }
    return true;
  }

  function bump(dx, dy) {
    player.animate([{ translate: "0 0" }, { translate: `${dx * 8}px ${dy * 8}px` }, { translate: "0 0" }], { duration: 180 });
  }

  function walk(path) {
    state.path = path || [];
    if (!state.walking) walkLoop();
  }
  function walkTo(x, y) {
    walk(findPath([x, y]) || []);
  }
  function walkToTile(t) {
    if (inside(t, state.x, state.y)) { openTile(t); return; }
    walk(findPath(null, t) || []);
  }
  function walkLoop() {
    const next = state.path.shift();
    if (!next) { state.walking = false; return; }
    state.walking = true;
    const ok = step(next[0] - state.x, next[1] - state.y);
    if (!ok) { state.walking = false; state.path = []; return; }
    setTimeout(walkLoop, state.tour ? TOUR_STEP_MS : STEP_MS);
  }

  setInterval(() => {
    if (performance.now() - state.lastMove > 1500) player.classList.add("idle");
  }, 500);

  // ---------- sparks ----------
  function collect(x, y, silent) {
    const s = sparks.find((k) => k.x === x && k.y === y && !state.got.has(k));
    if (!s) return;
    state.got.add(s);
    s.el.classList.add("got");
    $("[data-sparks]").textContent = state.got.size;
    save();
    if (!silent) toast(`✦ ${s.fact}`, 4200);
  }

  // ---------- peek (hover preview) ----------
  function showPeek(t) {
    if (!state.started || state.open || t.hidden) return;
    const c = cell();
    peek.innerHTML = `<span class="mono">${esc(t.label)}</span><b>${esc(t.metric || t.summary)}</b><span class="peek-cta">${inside(t, state.x, state.y) ? "Click to open" : "Click to walk here"}</span>`;
    peek.style.left = (t.x + t.w / 2) * c + "px";
    peek.style.top = t.y * c + "px";
    peek.classList.add("on");
  }
  function hidePeek() { peek.classList.remove("on"); }

  // ---------- input ----------
  const keyMap = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
  window.addEventListener("keydown", (e) => {
    if ($("[data-plain-view]").classList.contains("on")) {
      if (e.key === "Escape") closePlain();
      return;
    }
    if (!state.started) {
      if (e.key === "Tab" || e.target.closest?.("button, a")) return;
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); start(); }
      return;
    }
    if (state.open) {
      if (e.key === "Escape") { endTour(); closeTile(); }
      else if (e.key === "ArrowRight" || (state.tour && e.key === "Enter")) { e.preventDefault(); goNext(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); goNext(-1); }
      return;
    }
    const dir = keyMap[e.code];
    if (dir) {
      e.preventDefault();
      endTour();
      state.path = [];
      if (performance.now() - state.lastMove < STEP_MS - 10) return;
      step(...DIRS[dir]);
    } else if (e.key === "Enter" || e.key === " ") {
      const t = tileAt(state.x, state.y) || tiles.find(isNear);
      if (t) { e.preventDefault(); openTile(t); }
    } else if (e.key === "Escape") endTour();
  });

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
    endTour();
    hidePeek();
    const t = tileAt(x, y);
    if (t) walkToTile(t);
    else walkTo(x, y);
  });
  vpEl.addEventListener("mousemove", (e) => {
    const [x, y] = cellFromEvent(e);
    const c = cell();
    const ok = state.started && !state.open && x >= 0 && y >= 0 && x < cols && y < rows && !tileAt(x, y);
    hover.classList.toggle("on", ok);
    if (ok) hover.style.transform = `translate(${x * c}px, ${y * c}px)`;
    vpEl.style.cursor = state.started && !state.open ? (tileAt(x, y) ? "pointer" : "crosshair") : "default";
  });
  vpEl.addEventListener("mouseleave", () => { hover.classList.remove("on"); hidePeek(); });

  mini.addEventListener("click", (e) => {
    if (!state.started || state.open) return;
    endTour();
    const r = mini.getBoundingClientRect();
    const x = Math.min(cols - 1, Math.max(0, Math.floor((e.clientX - r.left) / M)));
    const y = Math.min(rows - 1, Math.max(0, Math.floor((e.clientY - r.top) / M)));
    const t = tileAt(x, y);
    t ? walkToTile(t) : walkTo(x, y);
  });

  $$(".dpad button").forEach((b) => {
    let timer;
    const go = () => step(...DIRS[b.dataset.dir]);
    const startHold = (e) => { e.preventDefault(); endTour(); state.path = []; go(); timer = setInterval(go, STEP_MS + 40); };
    const stopHold = () => clearInterval(timer);
    b.addEventListener("pointerdown", startHold);
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => b.addEventListener(ev, stopHold));
  });

  let touch0 = null;
  vpEl.addEventListener("touchstart", (e) => { touch0 = e.touches[0]; }, { passive: true });
  vpEl.addEventListener("touchend", (e) => {
    if (!touch0) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch0.clientX, dy = t.clientY - touch0.clientY;
    touch0 = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return;
    e.preventDefault();
    endTour();
    const [ddx, ddy] = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
    const path = [];
    let x = state.x, y = state.y;
    for (let i = 0; i < 6; i++) {
      x += ddx; y += ddy;
      if (x < 0 || y < 0 || x >= cols || y >= rows) break;
      path.push([x, y]);
      if (tileAt(x, y)) break;
    }
    walk(path);
  });

  // ---------- case-study visuals ----------
  function chartHTML(ch) {
    const u = ch.unit || "";
    const ap = ch.approx ? "~" : "";
    if (ch.kind === "bars") {
      const max = Math.max(...ch.items.map((i) => i.value)) * 1.08;
      return `<figure class="chart"><figcaption>${esc(ch.title)}</figcaption>
        ${ch.items.map((i, n) => `<div class="hbar${i.highlight ? " hi" : ""}" tabindex="0" data-tip="${esc(i.label)}: ${ap}${i.value}${esc(u)}">
          <span class="hbar-label">${esc(i.label)}</span>
          <span class="hbar-track"><i style="--w:${(i.value / max) * 100}%;animation-delay:${0.25 + n * 0.15}s"></i></span>
          <span class="hbar-val">${ap}${i.value}${esc(u)}</span></div>`).join("")}
      </figure>`;
    }
    if (ch.kind === "change") {
      const max = Math.max(ch.before, ch.after) * 1.15;
      const diff = ch.after - ch.before;
      return `<figure class="chart change"><figcaption>${esc(ch.title)}</figcaption>
        <div class="change-row">
          ${[["Before", ch.before, false], ["After", ch.after, true]].map(([l, v, hi], n) => `
            <div class="vbar${hi ? " hi" : ""}" tabindex="0" data-tip="${l}: ${ap}${v}${esc(u)}">
              <span class="vbar-val">${ap}${v}${esc(u)}</span>
              <span class="vbar-track"><i style="--h:${(v / max) * 100}%;animation-delay:${0.25 + n * 0.2}s"></i></span>
              <span class="vbar-label">${l}</span></div>`).join("")}
          <div class="change-delta"><b>${diff > 0 ? "+" : "−"}${Math.abs(diff)} pts</b><span>${ap}${Math.round((Math.abs(diff) / ch.before) * 100)}% ${diff < 0 ? "fewer" : "more"}</span></div>
        </div></figure>`;
    }
    return "";
  }

  function flowHTML(f) {
    const col = (items, cls) => `<div class="flow-col ${cls}">${items.map((i) => `<span>${esc(i)}</span>`).join("")}</div>`;
    return `<figure class="flow"><figcaption>${esc(f.title)}</figcaption>
      <div class="flow-grid">${col(f.inputs, "in")}<div class="flow-link" aria-hidden="true"><i></i></div>
      <div class="flow-hub"><span>${esc(f.hub)}</span></div><div class="flow-link" aria-hidden="true"><i></i></div>${col(f.outputs, "out")}</div></figure>`;
  }

  function mockHTML(kind) {
    const cap = `<p class="mock-cap mono">Illustration · not the production screen</p>`;
    if (kind === "lenders") {
      const rows = [["Lender A", "High chance", "hi"], ["Lender B", "Medium chance", "mid"], ["Lender C", "Low chance", "lo"]];
      return `<figure class="mock mock-lenders"><div class="mock-screen">
        <div class="mock-head"><b>Choose lenders</b><span class="mock-btn">Select all</span></div>
        ${rows.map(([n, p, c], i) => `<div class="mock-row" style="animation-delay:${0.3 + i * 0.12}s"><span class="mock-check${i < 2 ? " on" : ""}"></span><span>${n}</span><span class="chip ${c}">${p}</span></div>`).join("")}
        <div class="mock-note">Picking 2+ lenders improves your approval odds</div>
      </div>${cap}</figure>`;
    }
    if (kind === "message") {
      return `<figure class="mock mock-message"><div class="msg-pair">
        <div class="msg"><span class="mono">Control</span><p>Your EMI is due soon. Please pay on time.</p></div>
        <div class="msg hi"><span class="mono">Variant</span><p>Same reminder, in the borrower's own language, with the tone matched to their risk segment.</p><span class="msg-langs">${Array.from({ length: 6 }, () => "<i></i>").join("")}<em>6 languages</em></span></div>
      </div>${cap}</figure>`;
    }
    return "";
  }

  // ---------- panel ----------
  const panel = $("[data-panel]");
  const panelBody = $("[data-panel-body]");
  const panelFoot = $("[data-panel-foot]");
  const scrim = $("[data-scrim]");
  let lastFocus = null;

  function panelHTML(t) {
    let html = `<p class="eyebrow">${esc(t.label)}</p><h2 id="panel-title">${esc(t.title)}</h2>`;
    if (t.summary) html += `<p class="summary">${esc(t.summary)}</p>`;
    if (t.metric) html += `<span class="metric">${esc(t.metric)}</span>`;
    if (t.tags) html += `<div class="tags">${t.tags.map((g) => `<span>${esc(g)}</span>`).join("")}</div>`;
    if (t.charts) html += `<div class="charts">${t.charts.map(chartHTML).join("")}</div>`;
    if (t.flow) html += flowHTML(t.flow);
    if (t.mock) html += mockHTML(t.mock);
    if (t.body) html += t.body.map(([h, p]) => `<div class="block">${h ? `<h3>${esc(h)}</h3>` : ""}<p>${esc(p)}</p></div>`).join("");
    if (t.type === "contact") {
      html += `<a class="contact-mail" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>
        <div class="link-row">${SITE.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>`;
    }
    return html;
  }

  function footHTML(t) {
    const i = tourOrder.indexOf(t);
    if (i < 0) return `<span></span><button class="btn btn-solid" data-go="close">Back to the grid</button>`;
    const prev = tourOrder[i - 1], next = tourOrder[i + 1];
    const prevBtn = prev ? `<button class="foot-prev" data-go="-1">← ${esc(prev.title)}</button>` : "<span></span>";
    const nextBtn = next
      ? `<button class="btn btn-solid" data-go="1">${state.tour ? "Next stop" : "Next"}: ${esc(next.title)} →</button>`
      : `<button class="btn btn-solid" data-go="close">${state.tour ? "Finish the tour" : "Back to the grid"}</button>`;
    return prevBtn + nextBtn;
  }

  function openTile(t) {
    if (state.open) return;
    state.open = t;
    lastFocus = document.activeElement;
    hidePeek();
    toastEl.classList.remove("on");
    const i = tourOrder.indexOf(t);
    $("[data-step]").textContent = i >= 0 ? `${String(i + 1).padStart(2, "0")} / ${String(tourOrder.length).padStart(2, "0")}` : "";
    panelBody.innerHTML = panelHTML(t);
    panelFoot.innerHTML = footHTML(t);
    panel.scrollTop = 0;
    panel.classList.add("on");
    scrim.classList.add("on");
    hover.classList.remove("on");
    panel.focus({ preventScroll: true });
    visit(t);
    camera();
  }

  function closeTile() {
    if (!state.open) return;
    state.open = null;
    panel.classList.remove("on");
    scrim.classList.remove("on");
    (lastFocus && lastFocus !== document.body ? lastFocus : vpEl).focus?.({ preventScroll: true });
    camera();
    maybeBonus();
  }

  function goNext(dir) {
    const t = state.open;
    const i = tourOrder.indexOf(t);
    const target = tourOrder[i + dir];
    closeTile();
    if (!target) { if (state.tour) finishTour(); return; }
    setTimeout(() => walkToTile(target), 250);
  }

  panelFoot.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (!b) return;
    if (b.dataset.go === "close") { const wasTour = state.tour; closeTile(); if (wasTour) finishTour(); }
    else goNext(+b.dataset.go);
  });
  $("[data-close]").addEventListener("click", () => { endTour(); closeTile(); });
  scrim.addEventListener("click", () => { endTour(); closeTile(); });

  function visit(t) {
    if (state.visited.has(t.id)) return;
    state.visited.add(t.id);
    t.el.classList.add("visited");
    t.mini.classList.add("visited");
    const n = countable.filter((c) => state.visited.has(c.id)).length;
    $("[data-found]").textContent = n;
    $("[data-bar]").style.width = (n / countable.length) * 100 + "%";
    save();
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
    if (!silent && !state.tour) toast("All work found · a secret tile appeared on the map");
  }

  function save() {
    try {
      localStorage.setItem("gw-visited", JSON.stringify([...state.visited]));
      localStorage.setItem("gw-sparks", JSON.stringify([...state.got].map((s) => sparks.indexOf(s))));
    } catch {}
  }

  // ---------- tour ----------
  function startTour() {
    closePlain();
    start(true);
    state.tour = true;
    document.body.classList.add("touring");
    toast("Tour · Next moves on, Esc to explore freely");
    setTimeout(() => walkToTile(tourOrder[0]), calm ? 0 : 600);
  }
  function endTour() {
    if (!state.tour) return;
    state.tour = false;
    document.body.classList.remove("touring");
  }
  function finishTour() {
    endTour();
    toast("Tour done · explore freely, or find the 4 hidden sparks ✦", 4200);
    maybeBonus();
  }
  $$("[data-tour]").forEach((b) => b.addEventListener("click", startTour));

  // ---------- toast ----------
  const toastEl = $("[data-toast]");
  let toastTimer;
  function toast(msg, ms = 3200) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("on"), ms);
  }

  // ---------- start ----------
  function start(quiet) {
    if (state.started) return;
    state.started = true;
    $("[data-intro]").classList.add("gone");
    vpEl.setAttribute("tabindex", "-1");
    vpEl.focus({ preventScroll: true });
    if (!quiet) setTimeout(() => toast("Walk onto a coloured tile, or hover one for a preview"), 700);
  }
  $("[data-start]").addEventListener("click", () => start());
  $("[data-home]").addEventListener("click", (e) => {
    e.preventDefault();
    if (!state.started) return;
    endTour();
    closeTile();
    walkTo(WORLD.start.x, WORLD.start.y);
  });

  // ---------- plain view ----------
  const plain = $("[data-plain-view]");
  function buildPlain() {
    const get = (type) => tiles.filter((t) => t.type === type);
    const about = get("about")[0], skills = get("skills")[0];
    let h = `<p class="eyebrow">${esc(SITE.role)}</p><h1>${esc(SITE.name)}<span class="dot">.</span></h1>
      <p class="plain-lede">${esc(SITE.headline.join(" "))}</p>`;
    h += `<div class="proof plain-proof">${SITE.proof.map((p) => `<div class="proof-item"><span class="proof-num">${p.text ? esc(p.text) : esc(p.prefix + p.value + p.suffix)}</span><span class="proof-label">${esc(p.label)}</span></div>`).join("")}</div>`;
    if (about) h += about.body.map(([, p]) => `<p class="plain-p">${esc(p)}</p>`).join("");
    h += `<h2>Selected work</h2>` + projects.map((p, i) => `<div class="row">
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        <div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>${(p.body || []).map(([hh, pp]) => `<p><b>${esc(hh)}.</b> ${esc(pp)}</p>`).join("")}
        ${p.charts ? `<div class="charts">${p.charts.map(chartHTML).join("")}</div>` : ""}</div>
        <span class="metric">${esc(p.metric || "")}</span></div>`).join("");
    const listSection = (t) => t && t.body ? `<h2>${esc(t.title)}</h2>` + t.body.map(([k, v]) =>
      `<div class="row"><span class="num">${esc(k)}</span><div><p class="plain-item">${esc(v)}</p></div><span></span></div>`).join("") : "";
    h += listSection(get("path")[0]) + listSection(skills);
    h += `<h2>Contact</h2><a class="contact-mail" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>
      <div class="link-row">${SITE.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>`;
    $("[data-plain-body]").innerHTML = h;
  }
  function openPlain(e) {
    e?.preventDefault();
    endTour();
    closeTile();
    plain.classList.add("on");
    plain.focus({ preventScroll: true });
    history.replaceState(null, "", "#plain");
  }
  function closePlain() {
    if (!plain.classList.contains("on")) return;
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
      const t = byId[id];
      if (t && !t.hidden) visit(t);
    });
    JSON.parse(localStorage.getItem("gw-sparks") || "[]").forEach((i) => sparks[i] && collect(sparks[i].x, sparks[i].y, true));
    if (projects.every((p) => state.visited.has(p.id))) maybeBonus(true);
  } catch {}

  window.addEventListener("resize", layout);
  layout();
  if (document.fonts) document.fonts.ready.then(layout);
})();
