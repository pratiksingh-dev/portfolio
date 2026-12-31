(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  $("[data-year]").textContent = new Date().getFullYear();

  // ---------- headline: split into words that rise in ----------
  const h1 = $("[data-split]");
  let delay = 0;
  const wrapWords = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(part); return; }
          const w = document.createElement("span");
          w.className = "w";
          const inner = document.createElement("span");
          inner.textContent = part;
          inner.style.transitionDelay = (delay += 0.07) + "s";
          w.append(inner);
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) {
        wrapWords(n);
      }
    });
  };
  wrapWords(h1);
  requestAnimationFrame(() => setTimeout(() => h1.classList.add("in"), 120));

  // ---------- scroll: progress bar, nav state, active link ----------
  const bar = $(".progress i");
  const nav = $(".nav");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    nav.classList.toggle("scrolled", scrollY > 10);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const links = $$(".nav-links a");
  const spy = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting &&
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id))),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  $$("main section[id]").forEach((s) => spy.observe(s));

  // ---------- reveal on scroll + count-up ----------
  const countUp = (el) => {
    const target = +el.dataset.count;
    if (calm) return;
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = "0";
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$("[data-count]", e.target).forEach(countUp);
      io.unobserve(e.target);
    }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  $$(".reveal").forEach((el, i) => {
    // small stagger for siblings that appear together
    const sib = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains("reveal")) : [];
    el.style.transitionDelay = Math.min(sib.indexOf(el), 5) * 0.07 + "s";
    io.observe(el);
  });

  // ---------- ticker: repeat items so the loop has no gap ----------
  const track = $(".ticker-track");
  if (track) {
    const items = track.innerHTML;
    track.innerHTML = items + items;
    [...track.children].slice(track.children.length / 2).forEach((c) => c.setAttribute("aria-hidden", "true"));
  }

  // ---------- project accordion ----------
  $$(".project").forEach((p) => {
    const head = $(".project-head", p);
    head.addEventListener("click", () => {
      const open = !p.classList.contains("open");
      $$(".project.open").forEach((o) => {
        if (o !== p) { o.classList.remove("open"); $(".project-head", o).setAttribute("aria-expanded", "false"); }
      });
      p.classList.toggle("open", open);
      head.setAttribute("aria-expanded", open);
      if (open) setTimeout(() => {
        const r = p.getBoundingClientRect();
        if (r.top < 70 || r.top > innerHeight * 0.6) scrollTo({ top: scrollY + r.top - 90, behavior: calm ? "auto" : "smooth" });
      }, 80);
    });
  });

  // ---------- copy email ----------
  $$("[data-copy]").forEach((b) => {
    let t;
    b.addEventListener("click", async () => {
      const text = b.dataset.copy;
      try { await navigator.clipboard.writeText(text); }
      catch {
        const ta = Object.assign(document.createElement("textarea"), { value: text });
        document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove();
      }
      b.classList.add("done");
      burst(b);
      clearTimeout(t);
      t = setTimeout(() => b.classList.remove("done"), 2200);
    });
  });

  // little confetti of squares from an element
  function burst(el) {
    if (calm) return;
    const r = el.getBoundingClientRect();
    const colors = ["#e85d0f", "#b48ad6", "#f2b48f", "#1a1a1a"];
    for (let i = 0; i < 14; i++) {
      const s = document.createElement("i");
      const size = 6 + Math.random() * 6;
      Object.assign(s.style, {
        position: "fixed", left: r.left + r.width / 2 + "px", top: r.top + r.height / 2 + "px",
        width: size + "px", height: size + "px", background: colors[i % 4], zIndex: 120, pointerEvents: "none",
      });
      document.body.append(s);
      const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 70;
      s.animate(
        [{ transform: "translate(-50%,-50%) rotate(0)", opacity: 1 },
         { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) rotate(${Math.random() * 360}deg)`, opacity: 0 }],
        { duration: 700 + Math.random() * 300, easing: "cubic-bezier(.2,.8,.2,1)" }
      ).onfinish = () => s.remove();
    }
  }

  // ---------- hero shapes: follow the mouse, shuffle on click ----------
  const shapes = $(".shapes");
  shapes.addEventListener("click", () => { shapes.classList.toggle("alt"); burst(shapes); });
  if (fine && !calm) {
    const sh = $$(".sh", shapes);
    addEventListener("mousemove", (e) => {
      if (scrollY > innerHeight) return;
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      sh.forEach((s) => { const d = +s.dataset.d; s.style.transform = `translate(${x * d * 2}px, ${y * d * 2}px)`; });
    });
  }

  // ---------- tooltips on highlighted words and chart bars ----------
  const note = $(".note");
  const showNote = (text, x, y) => {
    note.textContent = text;
    note.classList.add("on");
    const w = note.offsetWidth;
    note.style.left = Math.min(x + 16, innerWidth - w - 12) + "px";
    note.style.top = Math.max(8, y - note.offsetHeight - 16) + "px";
  };
  $$("[data-note], [data-tip]").forEach((el) => {
    const text = el.dataset.note || el.dataset.tip;
    if (el.dataset.note) el.tabIndex = 0;
    el.addEventListener("mousemove", (e) => showNote(text, e.clientX, e.clientY));
    el.addEventListener("mouseleave", () => note.classList.remove("on"));
    el.addEventListener("focus", () => { const r = el.getBoundingClientRect(); showNote(text, r.left, r.bottom - 10); });
    el.addEventListener("blur", () => note.classList.remove("on"));
  });

  // ---------- magnetic buttons ----------
  if (fine && !calm) {
    $$(".magnetic").forEach((m) => {
      m.addEventListener("mousemove", (e) => {
        const r = m.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.25, y = (e.clientY - r.top - r.height / 2) * 0.35;
        m.style.transform = `translate(${x}px, ${y}px)`;
      });
      m.addEventListener("mouseleave", () => (m.style.transform = ""));
    });
  }

  // ---------- custom cursor ----------
  if (fine && !calm) {
    const cur = $(".cursor");
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; cur.classList.remove("hide"); });
    document.addEventListener("mouseleave", () => cur.classList.add("hide"));
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      cur.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    };
    loop();
    const big = "a, button, .chips span, .step, .stat, .hl, .bar, .timeline li";
    document.addEventListener("mouseover", (e) => cur.classList.toggle("big", !!e.target.closest(big)));
  }
})();
