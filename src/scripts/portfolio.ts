import * as THREE from "three";

/* ============ CUSTOM CURSOR ============ */
(function () {
  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;
  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  function raf() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(raf);
  }
  raf();

  document.addEventListener("mouseover", (e) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("a, button, [data-cursor-hover]")) ring.classList.add("is-hover");
  });
  document.addEventListener("mouseout", (e) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("a, button, [data-cursor-hover]")) ring.classList.remove("is-hover");
  });
})();

/* ============ SMOOTH SCROLL (Lenis-style, lightweight) ============ */
(function () {
  let target = window.scrollY;
  let current = window.scrollY;
  let rafId: number | null = null;
  const ease = 0.085;

  function onWheel(e: WheelEvent) {
    e.preventDefault();
    target += e.deltaY;
    target = Math.max(
      0,
      Math.min(target, document.documentElement.scrollHeight - window.innerHeight),
    );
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

  if (
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !matchMedia("(pointer: coarse)").matches
  ) {
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener(
      "scroll",
      () => {
        if (!rafId) {
          target = window.scrollY;
          current = window.scrollY;
        }
      },
      { passive: true },
    );
  }
})();

/* ============ REVEAL ON SCROLL ============ */
(function () {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();

/* ============ TOKYO CLOCK ============ */
(function () {
  const nodes = document.querySelectorAll<HTMLElement>("[data-tokyo-clock]");
  if (!nodes.length) return;
  function tick() {
    const now = new Date();
    const tokyo = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Tokyo" }));
    const hh = String(tokyo.getHours()).padStart(2, "0");
    const mm = String(tokyo.getMinutes()).padStart(2, "0");
    const ss = String(tokyo.getSeconds()).padStart(2, "0");
    nodes.forEach((n) => (n.textContent = `${hh}:${mm}:${ss}`));
  }
  tick();
  setInterval(tick, 1000);
})();

/* ============ PARALLAX ============ */
(function () {
  const els = document.querySelectorAll<HTMLElement>("[data-parallax]");
  if (!els.length) return;
  function onScroll() {
    const vh = window.innerHeight;
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const mid = rect.top + rect.height / 2;
      const progress = (mid - vh / 2) / vh;
      const speed = parseFloat(el.dataset.parallax || "0.15");
      el.style.transform = `translate3d(0, ${progress * speed * -100}px, 0)`;
    });
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();

/* ============ SCROLL PROGRESS BAR ============ */
(function () {
  const bar = document.getElementById("progress-bar") as HTMLElement | null;
  if (!bar) return;
  const barEl = bar;
  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    barEl.style.width = pct + "%";
  }
  update();
  window.addEventListener("scroll", update, { passive: true });
})();

/* ============ SCROLL SPY ============ */
(function () {
  const links = document.querySelectorAll<HTMLAnchorElement>(".nav-link");
  const sections = Array.from(links)
    .map((l) => {
      const href = l.getAttribute("href") || "";
      const id = href.includes("#") ? href.slice(href.indexOf("#")) : "";
      return id ? document.querySelector(id) : null;
    })
    .filter((el): el is HTMLElement => !!el);

  function onScroll() {
    let current: HTMLElement | null = null;
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec;
    });
    links.forEach((l) => {
      const href = l.getAttribute("href") || "";
      const id = href.includes("#") ? href.slice(href.indexOf("#") + 1) : "";
      l.classList.toggle("active", !!current && current.id === id);
    });
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();

/* ============ THEME TOGGLE ============ */
(function () {
  const btn = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
  if (!btn) return;
  const btnEl = btn;
  function render() {
    const theme = document.documentElement.getAttribute("data-theme") || "washi";
    const glyph = btnEl.querySelector(".glyph");
    const label = btnEl.querySelector(".label");
    if (theme === "konel") {
      if (glyph) glyph.textContent = "和";
      if (label) label.textContent = btnEl.dataset.labelWashi || "WASHI";
    } else {
      if (glyph) glyph.textContent = "白";
      if (label) label.textContent = btnEl.dataset.labelKonel || "LIGHT";
    }
  }
  render();
  btnEl.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "washi";
    const next = cur === "konel" ? "washi" : "konel";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
    render();
  });
})();

/* ============ HERO 3D ============ */
(function () {
  const canvas = document.getElementById("hero-canvas") as HTMLCanvasElement | null;
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  // Configuración de cámara
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
  camera.position.set(0, 0, 5.2);

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };

  // FORMA 3D PRINCIPAL (TorusKnot)
  // Puedes cambiar la geometría por THREE.SphereGeometry(1.2, 32, 32) u otra.
  const geo = new THREE.TorusKnotGeometry(1.1, 0.32, 180, 28);
  // MATERIAL Y COLOR
  // Aquí se cambia el color (ej. 0xb8863d es el tono dorado oscuro).
  const mat = new THREE.MeshBasicMaterial({
    color: 0xb8863d,
    wireframe: true,
    transparent: true,
    opacity: 0.55,
  });
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  // ANILLO EXTERIOR (Opcional)
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.6, 0.003, 8, 120),
    new THREE.MeshBasicMaterial({ color: 0x152238, transparent: true, opacity: 0.28 }),
  );
  ring.rotation.x = Math.PI / 2.4;
  scene.add(ring);

  resize();
  window.addEventListener("resize", resize);

  // ANIMACIÓN (Velocidad y rotación)
  let t = 0;
  function animate() {
    t += 0.003; // Velocidad general de animación
    mesh.rotation.x = t * 0.6;
    mesh.rotation.y = t * 0.9;
    ring.rotation.z = t * 0.4;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
})();
