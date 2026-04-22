/* ============ CUSTOM CURSOR ============ */
(function () {
  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;
  window.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; });

  function raf() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(raf);
  }
  raf();

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("a, button, [data-cursor-hover]")) ring.classList.add("is-hover");
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest("a, button, [data-cursor-hover]")) ring.classList.remove("is-hover");
  });
})();

/* ============ SMOOTH SCROLL (Lenis-style, lightweight) ============ */
(function () {
  let target = window.scrollY;
  let current = window.scrollY;
  let rafId = null;
  const ease = 0.085;

  function onWheel(e) {
    e.preventDefault();
    target += e.deltaY;
    target = Math.max(0, Math.min(target, document.documentElement.scrollHeight - window.innerHeight));
    if (!rafId) loop();
  }

  function loop() {
    current += (target - current) * ease;
    if (Math.abs(target - current) < 0.1) {
      current = target;
      window.scrollTo(0, current);
      rafId = null;
      return;
    }
    window.scrollTo(0, current);
    rafId = requestAnimationFrame(loop);
  }

  // only enable if user hasn't requested reduced motion and on desktop
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !matchMedia("(pointer: coarse)").matches) {
    window.addEventListener("wheel", onWheel, { passive: false });
    // keep target in sync on direct scrolls (keyboard, scrollbar)
    window.addEventListener("scroll", () => {
      if (!rafId) { target = window.scrollY; current = window.scrollY; }
    }, { passive: true });
  }
})();

/* ============ REVEAL ON SCROLL ============ */
(function () {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();

/* ============ CLOCK (tokyo time ticker for header) ============ */
(function () {
  const nodes = document.querySelectorAll("[data-tokyo-clock]");
  if (!nodes.length) return;
  function tick() {
    const now = new Date();
    const tokyo = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Tokyo" }));
    const hh = String(tokyo.getHours()).padStart(2, "0");
    const mm = String(tokyo.getMinutes()).padStart(2, "0");
    const ss = String(tokyo.getSeconds()).padStart(2, "0");
    nodes.forEach((n) => n.textContent = `${hh}:${mm}:${ss}`);
  }
  tick();
  setInterval(tick, 1000);
})();

/* ============ PARALLAX ============ */
(function () {
  const els = document.querySelectorAll("[data-parallax]");
  if (!els.length) return;
  function onScroll() {
    const vh = window.innerHeight;
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const mid = rect.top + rect.height / 2;
      const progress = (mid - vh / 2) / vh; // -1 to 1ish
      const speed = parseFloat(el.dataset.parallax) || 0.15;
      el.style.transform = `translate3d(0, ${progress * speed * -100}px, 0)`;
    });
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
