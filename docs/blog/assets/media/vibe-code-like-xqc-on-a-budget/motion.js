/* Bright coded scenes for "How to Build Like xQc Without Unlimited Tokens". Vanilla JS, no library.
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
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const strip = (svg, y, w = 680) => {
    el("rect", { x: (800 - w) / 2, y, width: w, height: 48, rx: 24, fill: SOFT }, svg);
    return txt(svg, 400, y + 31, "", { "text-anchor": "middle", "font-size": 20, "font-weight": 500 });
  };

  const SC = {};
  const label = (p, x, y, s, size = 26, a = {}) => txt(p, x, y, s, Object.assign({ "text-anchor": "middle", "font-size": size, "font-weight": 700 }, a));
  const box = (p, x, y, width, height, fill, rx = 14, sw = 3) => el("rect", { x, y, width, height, fill, rx, stroke: INK, "stroke-width": sw }, p);
  const line = (p, d, fill = "none", sw = 4) => el("path", { d, fill, stroke: INK, "stroke-width": sw, "stroke-linecap": "round", "stroke-linejoin": "round" }, p);
  const disc = (p, cx, cy, r, fill) => el("circle", { cx, cy, r, fill, stroke: INK, "stroke-width": 3 }, p);
  const show = (n, o) => n.setAttribute("opacity", cl(o));
  const scene = (heading, note, art, dur = 8, still = 6) => ({
    dur, still,
    build(svg, api) { label(svg, 400, 70, heading, 34); strip(svg, 520, 720).textContent = note; return art(svg, api); },
  });
  /* An agent desk drawn around 0,0: a desk top and a small screen. No character. */
  const desk = (p, fill) => {
    const g = el("g", {}, p);
    line(g, "M-36 28 V44 M36 28 V44");
    box(g, -46, 6, 92, 22, "#fff", 6);
    line(g, "M0 0 V6", "none", 3);
    box(g, -24, -34, 48, 34, fill, 6);
    return g;
  };
  const tick = (p, x, y) => { const g = el("g", {}, p); disc(g, 0, 0, 15, MINT); line(g, "M-7 0 l5 6 l9 -11", "none", 3.5); tf(g, x, y, 0); return g; };
  /* A point k of the way along a list of corner points. */
  const along = (pts, k) => {
    const d = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
    let left = cl(k) * d.reduce((a, b) => a + b, 0);
    for (let i = 0; i < d.length; i++) { if (left <= d[i] || i === d.length - 1) { const f = d[i] ? left / d[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; } left -= d[i]; }
  };

  SC.readers = scene("Every agent reads its own copy", "Ten agents on one game means ten readers.", (svg) => {
    const count = label(svg, 112, 168, "0", 58); label(svg, 112, 198, "copies read", 18, { fill: MUTE });
    const page = (p, s = 1) => { const g = el("g", {}, p); line(g, "M-38 -50 H18 L38 -30 V50 H-38 Z", "#fff"); line(g, "M-22 -14 H22 M-22 6 H22 M-22 26 H8", "none", 3.5); line(g, "M18 -50 V-30 H38", YEL, 3); return g; };
    tf(page(svg), 112, 290, 1.05); label(svg, 112, 378, "one brief", 20);
    const spots = Array.from({ length: 10 }, (_, i) => [290 + (i % 5) * 108, 232 + Math.floor(i / 5) * 160]);
    spots.forEach(([x, y], i) => tf(desk(svg, [SKY, MINT, LIL, BLUE, YEL][i % 5]), x, y, 0.82));
    const copies = spots.map(() => page(svg));
    return (t) => {
      let n = 0;
      copies.forEach((g, i) => {
        const a = 0.5 + i * 0.5, k = io(seg(t, a, a + 0.8)), [x, y] = spots[i];
        if (k >= 0.999) n++;
        tf(g, 112 + (x - 112) * k, 290 + (y - 66 - 290) * k - 50 * Math.sin(Math.PI * k), 1.05 - 0.7 * k); show(g, k > 0.01 ? 1 : 0);
      });
      count.textContent = String(n);
    };
  }, 8, 7);

  SC.models = scene("Best model leads, cheaper models work", "Give the lead your best model. Let workers use cheaper ones.", (svg) => {
    const xs = [180, 400, 620], kinds = ["cheaper", "cheaper", "local"], fills = [SKY, SKY, MINT];
    line(svg, "M400 232 V284 M180 284 H620 M180 284 V322 M620 284 V322 M400 284 V322");
    tf(desk(svg, YEL), 400, 176, 1.25);
    box(svg, 478, 148, 168, 44, YEL, 22); label(svg, 562, 177, "best model", 21);
    xs.forEach((x, i) => { tf(desk(svg, fills[i]), x, 368, 1.1); box(svg, x - 58, 428, 116, 36, fills[i], 18, 2.5); label(svg, x, 453, kinds[i], 19); });
    const cards = xs.map(() => box(svg, -18, -13, 36, 26, YEL, 6));
    return (t) => xs.forEach((x, i) => {
      const k = (((t / 4 + i / 3) % 1) + 1) % 1, [cx, cy] = along([[400, 232], [400, 284], [x, 284], [x, 322]], io(k));
      cards[i].setAttribute("transform", `translate(${cx} ${cy})`); show(cards[i], Math.sin(Math.PI * k) * 3);
    });
  }, 8, 2.6);

  /* Three token meters, each with a cap line. The looping agent stops at its cap. */
  const meterArt = (svg) => {
    const xs = [200, 400, 600], top = [0.36, 0.52, 0.72], fills = [BLUE, MINT, LIL], names = ["agent 1", "agent 2", "agent 3"], notes = ["working", "working", "stuck in a loop"];
    const CAP = 0.72, B = 392, H = 258;
    const fillsEl = xs.map((x, i) => {
      box(svg, x - 38, B - H - 4, 76, H + 8, "#fff", 16);
      const r = el("rect", { x: x - 31, width: 62, rx: 10, fill: fills[i] }, svg);
      el("path", { d: `M${x - 52} ${B - H * CAP} H${x + 52}`, stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, svg);
      txt(svg, x + 60, B - H * CAP + 6, "cap", { "font-size": 17 });
      label(svg, x, B + 36, names[i], 21); label(svg, x, B + 62, notes[i], 16, { fill: MUTE, "font-weight": 500 });
      return r;
    });
    const pill = el("g", {}, svg); box(pill, -54, -17, 108, 34, YEL, 17); label(pill, 0, 7, "capped", 19);
    return (t) => {
      fillsEl.forEach((r, i) => {
        const lv = i === 2 ? CAP * seg(t, 0.5, 3.2) : top[i] * seg(t, 0.5, 7.5), h = Math.max(0.01, (H - 6) * lv);
        r.setAttribute("y", B - 3 - h); r.setAttribute("height", h); show(r, lv > 0.01 ? 1 : 0);
      });
      tf(pill, 600, 106, ob(seg(t, 3.2, 3.7)));
    };
  };
  SC.meter = {
    dur: 9, still: 7.5,
    build(svg, api) {
      label(svg, 400, 70, "A cap for every agent", 34); strip(svg, 520, 720).textContent = "The looping agent stops at its cap. The others keep working.";
      const draw = meterArt(svg);
      const hit = el("g", {}, svg);
      el("rect", { x: 8, y: 8, width: 784, height: 584, rx: 14, fill: "none", stroke: BLUE, "stroke-width": 4, class: "mg-ring" }, hit);
      el("rect", { width: 800, height: 600, fill: "#fff", "fill-opacity": 0 }, hit);
      button(hit, "Replay the meters", () => api.seek(0));
      return draw;
    },
  };

  SC.hero = {
    w: 960, h: 540, dur: 1, still: 0,
    build(svg) {
      label(svg, 480, 92, "Build like xQc", 64);
      label(svg, 480, 146, "without unlimited tokens", 42);
      const g = el("g", {}, svg); tf(g, 128, 128, 0.88);
      meterArt(g)(7.5);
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
