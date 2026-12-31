/* Bright coded scenes for "GPT-6.3 Astra: Price, Persistent Mode and Benchmarks". Vanilla JS, no library.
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
  let uid = 0; const nid = (p) => `mg-a63-${p}-${++uid}`;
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

  /* ---- 1. a radio plays and three note cards rise ---- */
  const radioIcon = (g, s = 1) => {
    el("path", { d: `M${-40 * s} ${-34 * s} L${-20 * s} ${-58 * s} H${20 * s} L${40 * s} ${-34 * s}`, fill: "none", stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: -60 * s, y: -36 * s, width: 120 * s, height: 72 * s, rx: 12 * s, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("circle", { cx: -22 * s, cy: 0, r: 22 * s, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
    el("circle", { cx: 30 * s, cy: -6 * s, r: 14 * s, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
  };
  SC.radio = {
    dur: 7, still: 7,
    build(svg, api) {
      const waves = [0, 1, 2].map((i) => {
        const g = el("g", {}, svg), r = 50 + i * 30;
        const d = `M${400 - r * 0.6} ${262 - r * 0.15} Q400 ${262 - r * 0.75} ${400 + r * 0.6} ${262 - r * 0.15}`;
        el("path", { d, fill: "none", stroke: INK, "stroke-width": 15, "stroke-linecap": "round" }, g);
        el("path", { d, fill: "none", stroke: SOFT, "stroke-width": 9, "stroke-linecap": "round" }, g);
        return g;
      });
      const radio = el("g", {}, svg);
      el("path", { d: "M-120 -110 L-70 -170 H70 L120 -110", fill: "none", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round" }, radio);
      box(radio, -210, -110, 420, 220, YEL, 30, 3);
      el("circle", { cx: -90, cy: 0, r: 76, fill: SOFT, stroke: INK, "stroke-width": 3 }, radio);
      [52, 30, 10].forEach((r) => el("circle", { cx: -90, cy: 0, r, fill: "none", stroke: INK, "stroke-width": 2.5 }, radio));
      el("circle", { cx: 110, cy: -24, r: 52, fill: SKY, stroke: INK, "stroke-width": 3 }, radio);
      for (let i = 0; i < 9; i++) { const a = (-150 + i * 15) * Math.PI / 180; el("line", { x1: 110 + 40 * Math.cos(a), y1: -24 + 40 * Math.sin(a), x2: 110 + 47 * Math.cos(a), y2: -24 + 47 * Math.sin(a), stroke: INK, "stroke-width": 2.5 }, radio); }
      const needle = el("line", { x1: 0, y1: 0, x2: 0, y2: -36, stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, radio);
      el("circle", { cx: 110, cy: -24, r: 6, fill: INK }, radio);
      el("circle", { cx: 80, cy: 64, r: 16, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, radio);
      el("circle", { cx: 140, cy: 64, r: 16, fill: MINT, stroke: INK, "stroke-width": 2.5 }, radio);
      const cards = [["Audio", BLUE, 170, 96], ["Video", LIL, 400, 96], ["3x usage", MINT, 630, 96]].map(([s, c, x, y]) => ({ g: card(svg, 190, 66, c, s, 24), x, y }));
      replay(svg, api, "Replay: turn the radio dial");
      return (t) => {
        const p = ob(seg(t, 0, 0.7)); tf(radio, 400, 440, 0.6 + 0.4 * p); radio.setAttribute("opacity", seg(t, 0, 0.25));
        needle.setAttribute("transform", `translate(110 -24) rotate(${-60 + 110 * io(seg(t, 0.7, 2.2))})`);
        waves.forEach((w, i) => { const k = oc(seg(t, 1.0 + i * 0.25, 1.6 + i * 0.25)); w.setAttribute("opacity", k); w.setAttribute("transform", `translate(0 ${12 * (1 - k)})`); });
        cards.forEach(({ g, x, y }, i) => {
          const a = 2.2 + i * 0.9, k = ob(seg(t, a, a + 0.8));
          g.setAttribute("opacity", seg(t, a, a + 0.2));
          tf(g, 400 + (x - 400) * k, 300 + (y - 300) * k, 0.4 + 0.6 * k);
        });
      };
    },
  };

  /* ---- 2. a balance scale tips under two stacks of coins ---- */
  SC.scale = {
    dur: 7, still: 7,
    build(svg, api) {
      const tag = card(svg, 170, 54, LIL, "per task", 24); tf(tag, 400, 70);
      const stand = el("g", {}, svg);
      box(stand, 300, 520, 200, 32, SKY, 12);
      el("rect", { x: 388, y: 220, width: 24, height: 302, fill: SKY, stroke: INK, "stroke-width": 2.5 }, stand);
      const beam = el("g", {}, svg);
      el("rect", { x: -260, y: -9, width: 520, height: 18, rx: 9, fill: SKY, stroke: INK, "stroke-width": 2.5 }, beam);
      el("circle", { cx: 0, cy: 0, r: 14, fill: YEL, stroke: INK, "stroke-width": 2.5 }, beam);
      const pan = (n, label) => {
        const g = el("g", {}, svg);
        el("line", { x1: 0, y1: 0, x2: -78, y2: 120, stroke: INK, "stroke-width": 2.5 }, g);
        el("line", { x1: 0, y1: 0, x2: 78, y2: 120, stroke: INK, "stroke-width": 2.5 }, g);
        const coins = [];
        for (let i = 0; i < n; i++) { const c = el("g", {}, g); el("ellipse", { cx: 0, cy: 0, rx: 44, ry: 11, fill: YEL, stroke: INK, "stroke-width": 2.5 }, c); coins.push(c); }
        el("path", { d: "M-96 120 H96 Q80 150 0 152 Q-80 150 -96 120 Z", fill: SOFT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
        mono(g, 0, 196, label, 24);
        return { g, coins };
      };
      const L = pan(2, "Astra $6.13"), R = pan(8, "Fable 5.2 $26.54");
      replay(svg, api, "Replay: drop the coins again");
      return (t) => {
        const drop = (coins, t0, step) => coins.reduce((n, c, i) => {
          const a = t0 + i * step, k = oc(seg(t, a, a + 0.35));
          c.setAttribute("opacity", seg(t, a, a + 0.05)); tf(c, 0, (108 - i * 14) - 260 * (1 - k)); return n + (k >= 1 ? 1 : k);
        }, 0);
        const nl = drop(L.coins, 0.8, 0.3), nr = drop(R.coins, 1.6, 0.25);
        const ang = 12 * cl((nr - nl) / 6, -1, 1);
        const a = ang * Math.PI / 180, cx = 400, cy = 230;
        beam.setAttribute("transform", `translate(${cx} ${cy}) rotate(${ang})`);
        tf(L.g, cx - 250 * Math.cos(a), cy - 250 * Math.sin(a)); tf(R.g, cx + 250 * Math.cos(a), cy + 250 * Math.sin(a));
        tag.setAttribute("opacity", seg(t, 4.4, 4.7));
      };
    },
  };

  /* ---- 3. an hourglass turns while a progress bar fills ---- */
  SC.hourglass = {
    dur: 8, still: 8,
    build(svg, api) {
      const tag = card(svg, 250, 56, BLUE, "Up to 24 hours", 24); tf(tag, 400, 80);
      const hg = el("g", {}, svg);
      el("path", { d: "M-80 -150 H80 Q80 -60 10 0 Q80 60 80 150 H-80 Q-80 60 -10 0 Q-80 -60 -80 -150 Z", fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, hg);
      const top = el("path", { fill: YEL, stroke: INK, "stroke-width": 2 }, hg);
      const bot = el("path", { fill: YEL, stroke: INK, "stroke-width": 2 }, hg);
      const stream = el("line", { x1: 0, y1: -4, x2: 0, y2: 140, stroke: YEL, "stroke-width": 5 }, hg);
      box(hg, -104, -176, 208, 28, LIL, 10); box(hg, -104, 148, 208, 28, LIL, 10);
      const bar = el("g", {}, svg);
      box(bar, 420, 300, 330, 56, SOFT, 28);
      const fill = el("rect", { x: 420, y: 300, width: 0, height: 56, rx: 28, fill: MINT, stroke: INK, "stroke-width": 2.5 }, bar);
      const mk = (f, y, s) => { const g = el("g", {}, bar); el("line", { x1: 420 + 330 * f, y1: 300, x2: 420 + 330 * f, y2: 356, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 5" }, g); mono(g, 585, y, s, 24); return g; };
      const m1 = mk(0.673, 400, "Max effort 67.3%"), m2 = mk(0.785, 270, "Persistent 78.5%");
      replay(svg, api, "Replay: flip the hourglass");
      return (t) => {
        const r = ob(seg(t, 0, 0.9)); tf(hg, 230, 340, 0.9, 180 * (1 - r));
        const s = io(seg(t, 0.9, 5.2)), h1 = 120 * (1 - s), h2 = 120 * s;
        top.setAttribute("d", `M${-62 * (h1 / 120) - 8} ${-10 - h1} H${62 * (h1 / 120) + 8} L0 -8 Z`);
        bot.setAttribute("d", `M-70 140 Q0 ${140 - h2 * 1.1} 70 140 Z`);
        stream.setAttribute("opacity", t > 0.9 && t < 5.2 ? 1 : 0);
        const f = t < 3 ? 0.673 * io(seg(t, 1, 3)) : 0.673 + (0.785 - 0.673) * io(seg(t, 3.6, 5.2));
        fill.setAttribute("width", Math.max(0, 330 * f));
        m1.setAttribute("opacity", seg(t, 2.8, 3.1)); m2.setAttribute("opacity", seg(t, 5.0, 5.3));
        tag.setAttribute("opacity", seg(t, 5.6, 5.9)); const k = ob(seg(t, 5.6, 6.2)); tf(tag, 400, 80 + 20 * (1 - k));
      };
    },
  };

  SC.hero = { w: 800, h: 450, dur: 3, still: 3, build(svg) { return heroCard(svg, "GPT-6.3 Astra: Price, Persistent", "Mode and Benchmarks (Dec 2026)", "OpenAI's new flagship model", [["$8 input", YEL, 150], ["$40 output", SKY, 170]], (g) => radioIcon(g, 1)); } };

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
