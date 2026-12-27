/* Bright coded scenes for "Munder Difflin 0.6.3". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const SC = {};

  /* ---- the release check: four steps on a clean Ubuntu 24.04 ---- */
  const STEPS = ["The terminal module is in the app", "Nothing needs more than glibc 2.39", "It loads and runs a command", "The app is still running after 20 s"];
  SC.checks = {
    w: 800, h: 600, dur: 9, still: 9,
    build(svg, api) {
      txt(svg, 48, 66, "Before every release, on a clean Ubuntu 24.04", { "font-size": 22, "font-weight": 500, fill: MUTE });
      const rows = STEPS.map((s, i) => {
        const y = 104 + i * 98;
        const g = el("g", { opacity: 0.35 }, svg);
        el("rect", { x: 48, y, width: 704, height: 78, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        txt(g, 84, y + 48, String(i + 1), { "font-family": MONO, "font-size": 24, "font-weight": 700, fill: MUTE });
        txt(g, 124, y + 48, s, { "font-size": 24, "font-weight": 600 });
        const box = el("circle", { cx: 704, cy: y + 39, r: 20, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        const tick = el("path", { d: `M694 ${y + 40} L701 ${y + 47} L715 ${y + 31}`, stroke: INK, "stroke-width": 3.5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": 30, "stroke-dashoffset": 30 }, g);
        return { g, box, tick, t0: 0.6 + i * 1.3 };
      });
      const pill = el("g", { opacity: 0 }, svg);
      el("rect", { x: 48, y: 504, width: 450, height: 52, rx: 26, fill: MINT, stroke: INK, "stroke-width": 2.5 }, pill);
      txt(pill, 273, 538, "Published only if all four pass", { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
      svg.addEventListener("click", () => api.seek(0));
      return (t) => {
        rows.forEach((r) => {
          const a = seg(t, r.t0, r.t0 + 0.4), k = seg(t, r.t0 + 0.5, r.t0 + 1.0);
          r.g.setAttribute("opacity", 0.35 + 0.65 * a);
          r.box.setAttribute("fill", k > 0 ? MINT : SOFT);
          r.tick.setAttribute("stroke-dashoffset", 30 * (1 - oc(k))); r.tick.setAttribute("opacity", k > 0 ? 1 : 0);
        });
        pill.setAttribute("opacity", seg(t, 6.2, 6.8));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      el("rect", { x: 64, y: 52, width: 124, height: 42, rx: 21, fill: YEL, stroke: INK, "stroke-width": 2.5 }, svg);
      txt(svg, 126, 80, "Release", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      txt(svg, 896, 80, "4 Dec 2026", { "text-anchor": "end", "font-size": 20, "font-weight": 500, fill: MUTE });
      txt(svg, 64, 214, "Munder Difflin", { "font-family": MONO, "font-size": 62, "font-weight": 700 });
      txt(svg, 64, 290, "0.6.3", { "font-family": MONO, "font-size": 62, "font-weight": 700 });
      el("path", { d: "M68 322 H250", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      txt(svg, 64, 384, "The Linux app opens again", { "font-size": 26, "font-weight": 500, fill: MUTE });
      el("rect", { x: 630, y: 150, width: 266, height: 210, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, svg);
      el("path", { d: "M630 190 H896", stroke: INK, "stroke-width": 2.5 }, svg);
      [[652, LIL], [672, SKY], [692, YEL]].forEach(([x, c]) => el("circle", { cx: x, cy: 170, r: 7, fill: c, stroke: INK, "stroke-width": 2 }, svg));
      el("circle", { cx: 763, cy: 275, r: 46, fill: MINT, stroke: INK, "stroke-width": 2.5 }, svg);
      el("path", { d: "M741 276 L757 292 L787 260", stroke: INK, "stroke-width": 6, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      el("rect", { x: 680, y: 392, width: 166, height: 40, rx: 20, fill: SKY, stroke: INK, "stroke-width": 2.5 }, svg);
      txt(svg, 763, 419, "Ubuntu 24.04", { "text-anchor": "middle", "font-family": MONO, "font-size": 18, "font-weight": 700 });
      return () => {};
    },
  };

  /* ---- player ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let off = 0, raf = 0, seen = false, held = calm;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); draw(held ? sc.still : (((now + off) % sc.dur) + sc.dur) % sc.dur, now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held) raf = requestAnimationFrame(tick); };
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
