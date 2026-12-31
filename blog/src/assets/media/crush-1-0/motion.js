/* Bright coded scenes for "Crush 1.0: Real Terminals, New Compaction and Upgrade Notes". Vanilla JS, no library.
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
  let uid = 0; const nid = (p) => `mg-cr1-${p}-${++uid}`;
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* a two state switch that eases between 0 and 1; instant under reduced motion */
  const toggler = (api, d = 0.7, ease = io) => {
    let to = 0, from = 0, t0 = -99;
    const get = (now) => from + (to - from) * ease(api.calm ? 1 : seg(now - t0, 0, d));
    return { get, flip() { const now = api.now(); from = get(now); to = 1 - to; t0 = now; api.poke(); }, on: () => to === 1 };
  };
  const ring = (p, a) => el("rect", Object.assign({ fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7" }, a), p);

  const SC = {};
  /* a filled shape with a soft lilac offset shadow */
  const box = (p, x, y, w, h, fill, rx = 14, sw = 2.5) => {
    el("rect", { x: x + 7, y: y + 7, width: w, height: h, rx, fill: LIL, opacity: 0.45 }, p);
    return el("rect", { x, y, width: w, height: h, rx, fill, stroke: INK, "stroke-width": sw, "stroke-linejoin": "round" }, p);
  };
  const mono = (p, x, y, s, size = 22, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": size, "font-weight": 700, "text-anchor": "middle" }, a));
  /* a rounded card with a centred mono label */
  const card = (p, w, h, fill, s, size = 22) => {
    const g = el("g", {}, p);
    box(g, -w / 2, -h / 2, w, h, fill, 16);
    mono(g, 0, size * 0.36, s, size);
    return g;
  };
  /* tap to replay: the whole scene is the button */
  const replay = (svg, api, label, W = 800, H = 600) => {
    const hit = el("g", {}, svg);
    ring(hit, { x: 10, y: 10, width: W - 20, height: H - 20, rx: 18 });
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#fff", "fill-opacity": 0 }, hit);
    button(hit, label, () => api.seek(0));
    return hit;
  };
  /* title card, 16 by 9 */
  const heroCard = (svg, l1, l2, sub, chips, icon) => {
    const cardG = el("g", {}, svg);
    el("rect", { x: 52, y: 52, width: 712, height: 356, rx: 24, fill: LIL, opacity: 0.55 }, cardG);
    el("rect", { x: 40, y: 40, width: 712, height: 356, rx: 24, fill: SOFT, stroke: INK, "stroke-width": 3 }, cardG);
    const items = [];
    items.push(txt(svg, 80, 128, l1, { "font-size": 38, "font-weight": 700 }));
    items.push(txt(svg, 80, 176, l2, { "font-size": 38, "font-weight": 700 }));
    items.push(txt(svg, 80, 226, sub, { "font-size": 22, "font-weight": 500, fill: MUTE }));
    let x = 80;
    chips.forEach(([s, col, w]) => { const g = el("g", {}, svg); el("rect", { x, y: 276, width: w, height: 44, rx: 22, fill: col, stroke: INK, "stroke-width": 2.5 }, g); txt(g, x + w / 2, 304, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 17, "font-weight": 700 }); items.push(g); x += w + 16; });
    const ic = el("g", {}, svg); icon(ic);
    return (t) => {
      cardG.setAttribute("opacity", oc(seg(t, 0, 0.4)));
      items.forEach((n, i) => { const k = (i < 3 ? oc : ob)(seg(t, 0.2 + i * 0.1, 0.7 + i * 0.1)); n.setAttribute("opacity", seg(t, 0.2 + i * 0.1, 0.4 + i * 0.1)); n.setAttribute("transform", `translate(0 ${16 * (1 - k)})`); });
      const p = ob(seg(t, 0.8, 1.4)); tf(ic, 668, 330, 0.4 + 0.6 * p, -6 * (1 - p)); ic.setAttribute("opacity", seg(t, 0.8, 0.95));
    };
  };

  /* ---- 1. a toolbox opens and three trays fan out ---- */
  const toolboxIcon = (g, s = 1) => {
    el("path", { d: `M${-30 * s} ${-40 * s} V${-58 * s} H${30 * s} V${-40 * s}`, fill: "none", stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: -80 * s, y: -40 * s, width: 160 * s, height: 80 * s, rx: 10 * s, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: -14 * s, y: -10 * s, width: 28 * s, height: 20 * s, rx: 4 * s, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
  };
  SC.toolbox = {
    dur: 7, still: 7,
    build(svg, api) {
      const trays = [["Real terminals", BLUE, 230, 110, 280], ["Compaction", LIL, 570, 110, 230], ["Saved plans", MINT, 400, 210, 230]]
        .map(([s, c, x, y, w]) => { const g = el("g", {}, svg); box(g, -w / 2, -30, w, 60, c, 12); el("line", { x1: -w / 2 + 16, y1: 18, x2: w / 2 - 16, y2: 18, stroke: INK, "stroke-width": 2, opacity: 0.35 }, g); mono(g, 0, 6, s, 22); return { g, x, y }; });
      const tb = el("g", {}, svg);
      box(tb, -200, -60, 400, 150, YEL, 16, 3);
      el("rect", { x: -40, y: -20, width: 80, height: 36, rx: 8, fill: SKY, stroke: INK, "stroke-width": 2.5 }, tb);
      const lid = el("g", {}, tb);
      el("path", { d: "M-60 -96 V-122 H60 V-96", fill: "none", stroke: INK, "stroke-width": 4 }, lid);
      el("rect", { x: -210, y: -96, width: 420, height: 40, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, lid);
      const tag = el("g", {}, lid); box(tag, 110, -90, 96, 30, SKY, 8, 2); mono(tag, 158, -68, "v1.0.0", 18);
      replay(svg, api, "Replay: open the toolbox");
      return (t) => {
        const p = ob(seg(t, 0, 0.6)); tf(tb, 400, 460, 0.7 + 0.3 * p); tb.setAttribute("opacity", seg(t, 0, 0.2));
        const o = io(seg(t, 0.8, 1.6)); lid.setAttribute("transform", `translate(0 ${-36 * o}) rotate(${-6 * o} -210 -76)`);
        trays.forEach(({ g, x, y }, i) => { const a = 1.7 + i * 0.8, k = ob(seg(t, a, a + 0.7)); g.setAttribute("opacity", seg(t, a, a + 0.15)); tf(g, 400 + (x - 400) * k, 420 + (y - 420) * k, 0.5 + 0.5 * k, (i - 1) * 3 * k); });
      };
    },
  };

  /* ---- 2. a relay baton passes between two panels ---- */
  SC.baton = {
    dur: 7, still: 7,
    build(svg, api) {
      const panel = (x, c, s) => { const g = el("g", {}, svg); box(g, x, 120, 250, 220, c, 18, 3); el("rect", { x: x + 20, y: 140, width: 210, height: 130, rx: 10, fill: "#fff", stroke: INK, "stroke-width": 2 }, g); mono(g, x + 125, 315, s, 26); return g; };
      const A = panel(70, BLUE, "Agent"), Y = panel(480, MINT, "You");
      const bat = el("g", {}, svg);
      el("rect", { x: -70, y: -18, width: 140, height: 36, rx: 18, fill: YEL, stroke: INK, "stroke-width": 3 }, bat);
      [-35, 0, 35].forEach((x) => el("line", { x1: x, y1: -18, x2: x, y2: 18, stroke: INK, "stroke-width": 2, opacity: 0.4 }, bat));
      const key = el("g", {}, svg);
      el("rect", { x: -84, y: -34, width: 168, height: 76, rx: 14, fill: LIL, opacity: 0.55, transform: "translate(6 8)" }, key);
      const cap = el("g", {}, key);
      el("rect", { x: -84, y: -38, width: 168, height: 76, rx: 14, fill: LIL, stroke: INK, "stroke-width": 3 }, cap);
      mono(cap, 0, 10, "ctrl+t", 28);
      const flip = toggler(api, 0.8);
      ring(key, { x: -96, y: -50, width: 192, height: 104, rx: 18 });
      button(key, "Press ctrl+t to pass the keyboard", () => flip.flip());
      return (now, clk) => {
        const t = now;
        A.setAttribute("opacity", seg(t, 0, 0.3)); Y.setAttribute("opacity", seg(t, 0.15, 0.45));
        const l1 = io(seg(t, 1.2, 2.2)), l2 = io(seg(t, 3.0, 4.0)), l3 = io(seg(t, 4.8, 5.8));
        const pos = l1 - l2 + l3;
        const f = flip.get(clk || 0), q = Math.abs(pos - f);
        const x = 195 + (605 - 195) * q, hop = 60 * Math.sin(Math.PI * (q % 1 || 0));
        tf(bat, x, 210 - hop, 1, -8 * Math.sin(Math.PI * q));
        bat.setAttribute("opacity", seg(t, 0.4, 0.7));
        const press = [1.2, 3.0, 4.8].some((a) => t > a && t < a + 0.25) ? 6 : 0;
        cap.setAttribute("transform", `translate(0 ${press})`); tf(key, 400, 470); key.setAttribute("opacity", seg(t, 0.5, 0.8));
      };
    },
  };

  /* ---- 3. a suitcase keeps the scarf and squeezes the papers ---- */
  SC.suitcase = {
    dur: 8, still: 8,
    build(svg, api) {
      const sc = el("g", {}, svg);
      box(sc, -220, -170, 440, 150, SKY, 18, 3);
      el("rect", { x: -196, y: -150, width: 392, height: 110, rx: 12, fill: "#fff", stroke: INK, "stroke-width": 2 }, sc);
      el("path", { d: "M-50 -170 V-200 H50 V-170", fill: "none", stroke: INK, "stroke-width": 5 }, sc);
      const tag = el("g", {}, sc); el("line", { x1: 40, y1: -196, x2: 90, y2: -236, stroke: INK, "stroke-width": 2 }, tag); box(tag, 72, -270, 96, 40, YEL, 10); mono(tag, 120, -242, "90%", 22);
      box(sc, -220, -12, 440, 160, SKY, 18, 3);
      el("rect", { x: -196, y: 6, width: 392, height: 122, rx: 12, fill: "#fff", stroke: INK, "stroke-width": 2 }, sc);
      const scarf = el("path", { fill: LIL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, svg);
      const papers = [0, 1, 2, 3, 4].map((i) => { const g = el("g", {}, svg); el("rect", { x: -50, y: -32, width: 100, height: 64, rx: 6, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g); [-14, 0, 14].forEach((y) => el("line", { x1: -34, y1: y, x2: 34, y2: y, stroke: INK, "stroke-width": 2, opacity: 0.4 }, g)); return g; });
      const sum = el("g", {}, svg); box(sum, -70, -30, 140, 60, MINT, 10); [-10, 8].forEach((y) => el("line", { x1: -48, y1: y, x2: 48, y2: y, stroke: INK, "stroke-width": 2.5 }, sum));
      replay(svg, api, "Replay: pack the suitcase");
      return (t) => {
        const p = ob(seg(t, 0, 0.6)); tf(sc, 400, 380, 0.7 + 0.3 * p); sc.setAttribute("opacity", seg(t, 0, 0.2));
        const f = io(seg(t, 1.0, 3.0));
        const x0 = 230 + 30 * f, y0 = 90 + 330 * f, w = 60 + 110 * f, h = 230 - 190 * f, wv = 18 * (1 - f);
        scarf.setAttribute("d", `M${x0} ${y0} q${w / 2} ${-wv} ${w} 0 v${h} q${-w / 2} ${wv} ${-w} 0 z`);
        scarf.setAttribute("opacity", seg(t, 0.6, 0.9));
        const s = io(seg(t, 3.4, 5.4));
        papers.forEach((g, i) => { const a = 0.8 + i * 0.15, k = ob(seg(t, a, a + 0.5)); g.setAttribute("opacity", seg(t, a, a + 0.1) * (1 - seg(t, 5.0, 5.4))); tf(g, 700 - 180 * s, 120 + i * 34 * (1 - s) + 300 * s, 1 - 0.5 * s, (i % 2 ? 4 : -4) * (1 - s)); });
        const k = ob(seg(t, 5.0, 5.7)); sum.setAttribute("opacity", seg(t, 5.0, 5.2)); tf(sum, 520, 445, 0.4 + 0.4 * k);
      };
    },
  };

  SC.hero = { w: 800, h: 450, dur: 3, still: 3, build(svg) { return heroCard(svg, "Crush 1.0: Real Terminals, New", "Compaction and Upgrade Notes", "Charm's terminal coding agent", [["v1.0.0", YEL, 120], ["10 Dec 2026", SKY, 170]], (g) => toolboxIcon(g, 0.8)); } };

  /* ---- player: plays once when in view, holds the final frame ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let off = 0, raf = 0, seen = false, started = false;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); draw(calm || !started ? (calm ? sc.still : 0) : cl(now + off, 0, sc.dur), now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !calm) raf = requestAnimationFrame(tick); };
    const api = { calm, now: clock, seek: (s) => { off = s - clock(); tick(); }, poke: () => { if (!seen || calm) frame(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (!started) { started = true; off = -clock(); } tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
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
