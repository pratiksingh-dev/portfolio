// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Sticky nav border
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Reveal on scroll + count-up stats
const countUp = (el) => {
  const target = +el.dataset.count;
  const start = performance.now();
  const dur = 1400;
  const tick = (t) => {
    const p = Math.min((t - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      e.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(e.target);
    }),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Active nav link
const sections = [...document.querySelectorAll("main section[id]")];
const navIo = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.querySelectorAll("a").forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)
      );
    }),
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => navIo.observe(s));

const fine = window.matchMedia("(pointer: fine)").matches;
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Hero shapes parallax with the mouse
if (fine && !calm) {
  const shapes = document.querySelectorAll(".shape");
  window.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    shapes.forEach((s) => {
      const d = +s.dataset.depth;
      s.style.transform = `translate(${x * d * 2}px, ${y * d * 2}px)`;
    });
  });
}

// Floating colored card that follows the cursor over work rows
if (fine && !calm) {
  const preview = document.querySelector(".case-preview");
  const fill = preview.querySelector("span");
  const colors = { orange: "#e85d0f", violet: "#b48ad6", peach: "#f2b48f" };
  document.querySelectorAll(".case").forEach((c) => {
    c.addEventListener("mouseenter", () => {
      fill.style.background = colors[c.dataset.accent] || colors.peach;
      preview.classList.add("on");
    });
    c.addEventListener("mouseleave", () => preview.classList.remove("on"));
    c.addEventListener("mousemove", (e) => {
      preview.style.left = e.clientX + 30 + "px";
      preview.style.top = e.clientY - 85 + "px";
    });
  });
}
