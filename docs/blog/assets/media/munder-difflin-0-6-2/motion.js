/* Bright coded scenes for "Munder Difflin 0.6.2". Vanilla JS, no library.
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

  /* ---- measured on one Mac: 0.6.1 against 0.6.2 ---- */
  const ROWS = [
    { label: "Main process CPU at idle", max: 70, a: 64, a0: 45, b: 6, va: "45 to 64%", vb: "about 6%" },
    { label: "Settings file writes a minute", max: 60, a: 50, b: 0, va: "about 50", vb: "0" },
    { label: "App memory, agents not counted", max: 2.2, a: 1.9, b: 1.3, va: "1.9 GB", vb: "1.3 GB" },
  ];
  SC.meters = {
    w: 800, h: 600, dur: 8, still: 8,
    build(svg, api) {
      txt(svg, 48, 64, "Measured on one 8 GB Mac", { "font-size": 22, "font-weight": 500, fill: MUTE });
      el("rect", { x: 520, y: 46, width: 22, height: 22, rx: 5, fill: LIL, stroke: INK, "stroke-width": 2 }, svg);
      txt(svg, 552, 64, "0.6.1", { "font-family": MONO, "font-size": 20, "font-weight": 700 });
      el("rect", { x: 644, y: 46, width: 22, height: 22, rx: 5, fill: MINT, stroke: INK, "stroke-width": 2 }, svg);
      txt(svg, 676, 64, "0.6.2", { "font-family": MONO, "font-size": 20, "font-weight": 700 });
      const X = 48, W = 520, parts = [];
      ROWS.forEach((r, i) => {
        const y = 140 + i * 160;
        txt(svg, X, y, r.label, { "font-size": 24, "font-weight": 600 });
        el("path", { d: `M${X} ${y + 16} V${y + 112}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, svg);
        const wa = (r.a / r.max) * W, wa0 = r.a0 ? (r.a0 / r.max) * W : wa, wb = (r.b / r.max) * W;
        const ga = el("g", {}, svg), gb = el("g", {}, svg);
        const reach = el("rect", { x: X, y: y + 22, width: 0, height: 36, rx: 8, fill: SOFT, stroke: LIL, "stroke-width": 2.5, "stroke-dasharray": "6 6" }, ga);
        const barA = el("rect", { x: X, y: y + 22, width: 0, height: 36, rx: 8, fill: LIL, stroke: INK, "stroke-width": 2.5 }, ga);
        const valA = txt(ga, X + wa + 16, y + 48, r.va, { "font-family": MONO, "font-size": 20, "font-weight": 700, opacity: 0 });
        const barB = el("rect", { x: X, y: y + 70, width: 0, height: 36, rx: 8, fill: MINT, stroke: INK, "stroke-width": 2.5 }, gb);
        const tick = el("path", { d: `M${X + 4} ${y + 74} V${y + 102}`, stroke: MINT, "stroke-width": 8, "stroke-linecap": "round", opacity: 0 }, gb);
        const valB = txt(gb, X + Math.max(wb, 8) + 16, y + 96, r.vb, { "font-family": MONO, "font-size": 20, "font-weight": 700, opacity: 0 });
        parts.push({ reach, barA, valA, barB, tick, valB, wa, wa0, wb, t0: 0.4 + i * 0.9 });
      });
      svg.addEventListener("click", () => api.seek(0));
      return (t) => {
        parts.forEach((p) => {
          const ka = oc(seg(t, p.t0, p.t0 + 1.1)), kb = oc(seg(t, p.t0 + 1.2, p.t0 + 2.0));
          p.reach.setAttribute("width", Math.max(0, p.wa * ka));
          p.reach.setAttribute("opacity", p.wa0 < p.wa ? 1 : 0);
          p.barA.setAttribute("width", Math.max(0, p.wa0 * ka));
          p.valA.setAttribute("opacity", seg(t, p.t0 + 0.9, p.t0 + 1.2));
          p.barB.setAttribute("width", Math.max(0, p.wb * kb));
          p.barB.setAttribute("opacity", p.wb > 0 ? 1 : 0);
          p.tick.setAttribute("opacity", p.wb > 0 ? 0 : seg(t, p.t0 + 1.2, p.t0 + 1.6));
          p.valB.setAttribute("opacity", seg(t, p.t0 + 1.8, p.t0 + 2.1));
        });
      };
    },
  };

  /* ---- one card per office message ---- */
  SC.cards = {
    w: 800, h: 600, dur: 8, still: 4,
    build(svg, api) {
      el("rect", { x: 40, y: 36, width: 720, height: 528, rx: 22, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, svg);
      // a reply of its own, at the top
      const rep = el("g", {}, svg);
      el("rect", { x: 80, y: 70, width: 470, height: 92, rx: 18, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, rep);
      el("circle", { cx: 116, cy: 104, r: 16, fill: YEL, stroke: INK, "stroke-width": 2.5 }, rep);
      el("rect", { x: 146, y: 94, width: 300, height: 14, rx: 7, fill: INK, opacity: 0.85 }, rep);
      el("rect", { x: 146, y: 122, width: 360, height: 10, rx: 5, fill: MUTE, opacity: 0.55 }, rep);
      el("rect", { x: 146, y: 140, width: 220, height: 10, rx: 5, fill: MUTE, opacity: 0.55 }, rep);
      const card = (y, inward, accent) => {
        const g = el("g", { transform: `translate(0 ${y})` }, svg);
        const box = el("rect", { x: 80, y: 0, width: 640, height: 104, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        el("circle", { cx: 118, cy: 38, r: 20, fill: inward ? MINT : SKY, stroke: INK, "stroke-width": 2.5 }, g);
        el("path", { d: inward ? "M108 38 H126 M119 31 L126 38 L119 45" : "M128 38 H110 M117 31 L110 38 L117 45", stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        el("rect", { x: 152, y: 24, width: 86, height: 28, rx: 14, fill: SKY, stroke: INK, "stroke-width": 2 }, g);
        el("path", { d: "M250 38 H272 M265 32 L272 38 L265 44", stroke: MUTE, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        el("rect", { x: 284, y: 24, width: 86, height: 28, rx: 14, fill: LIL, stroke: INK, "stroke-width": 2 }, g);
        el("rect", { x: 384, y: 24, width: 72, height: 28, rx: 14, fill: accent, stroke: INK, "stroke-width": 2 }, g);
        el("rect", { x: 152, y: 66, width: 330, height: 13, rx: 6.5, fill: INK, opacity: 0.85 }, g);
        el("rect", { x: 152, y: 86, width: 420, height: 9, rx: 4.5, fill: MUTE, opacity: 0.55 }, g);
        const more = el("g", { opacity: 0 }, g);
        [440, 470, 380, 450, 300].forEach((w, i) => el("rect", { x: 152, y: 114 + i * 22, width: w, height: 9, rx: 4.5, fill: MUTE, opacity: 0.45 }, more));
        const chev = el("path", { d: "M682 34 L692 44 L702 34", stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        return { g, box, more, chev, y };
      };
      const c1 = card(194, true, YEL), c2 = card(314, false, YEL);
      svg.addEventListener("click", () => api.seek(0));
      return (t) => {
        const k = oc(seg(t, 1.2, 2.2)) * (1 - oc(seg(t, 6.0, 7.0)));
        c1.box.setAttribute("height", 104 + 120 * k);
        c1.more.setAttribute("opacity", seg(k, 0.5, 1));
        c1.chev.setAttribute("transform", `rotate(${180 * k} 692 39)`);
        c2.g.setAttribute("transform", `translate(0 ${c2.y + 120 * k})`);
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
      txt(svg, 64, 290, "0.6.2", { "font-family": MONO, "font-size": 62, "font-weight": 700 });
      el("path", { d: "M68 322 H250", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      txt(svg, 64, 384, "A quieter, lighter office", { "font-size": 26, "font-weight": 500, fill: MUTE });
      el("rect", { x: 620, y: 170, width: 276, height: 38, rx: 9, fill: LIL, stroke: INK, "stroke-width": 2.5 }, svg);
      txt(svg, 620, 158, "0.6.1", { "font-family": MONO, "font-size": 20, "font-weight": 700 });
      el("rect", { x: 620, y: 262, width: 40, height: 38, rx: 9, fill: MINT, stroke: INK, "stroke-width": 2.5 }, svg);
      txt(svg, 620, 250, "0.6.2", { "font-family": MONO, "font-size": 20, "font-weight": 700 });
      [[668, YEL], [758, SKY], [848, LIL]].forEach(([x, c]) => {
        el("circle", { cx: x, cy: 396, r: 30, fill: c, stroke: INK, "stroke-width": 2.5 }, svg);
        el("circle", { cx: x - 9, cy: 391, r: 3.5, fill: INK }, svg);
        el("circle", { cx: x + 9, cy: 391, r: 3.5, fill: INK }, svg);
        el("path", { d: `M${x - 9} 406 Q${x} 413 ${x + 9} 406`, stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, svg);
      });
      el("rect", { x: 620, y: 432, width: 276, height: 14, rx: 5, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, svg);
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
