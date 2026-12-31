/* Bright coded scenes for "Nano Banana 3: Price, API and Where to Use It". Vanilla JS, no library.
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
  let uid = 0; const nid = (p) => `mg-nb3-${p}-${++uid}`;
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

  /* ---- 1. a paintbox opens and its picture lifts into three layers ---- */
  SC.paintbox = {
    dur: 9, still: 9,
    build(svg, api) {
      txt(svg, 44, 62, "Tap the paintbox", { "font-size": 22, fill: MUTE });
      const P = [["Background", SKY, 150], ["Objects", MINT, 265], ["Text", LIL, 380]], CX = 460;
      const shape = "M-120 -42 H150 L120 42 H-150 Z";
      const merge = toggler(api, 0.8);
      let sweep = null;
      const panes = P.map(([name, col, y], i) => {
        const g = el("g", {}, svg);
        el("path", { d: shape, fill: LIL, transform: "translate(7 7)", opacity: 0.55 }, g);
        el("path", { d: shape, fill: i === 1 ? SOFT : col, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
        if (i === 0) {
          el("circle", { cx: 50, cy: -6, r: 17, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
          el("path", { d: "M-80 14 Q-80 -4 -62 -4 Q-56 -18 -40 -14 Q-24 -16 -22 0 Q-8 2 -10 14 Z", fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
        }
        if (i === 1) {
          const id = nid("tint"), cp = el("clipPath", { id }, g);
          sweep = el("rect", { x: -160, y: -50, width: 0, height: 100 }, cp);
          el("path", { d: shape, fill: MINT, "clip-path": `url(#${id})` }, g);
          el("path", { d: shape, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
          el("circle", { cx: -46, cy: 2, r: 20, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
          el("rect", { x: 4, y: -18, width: 40, height: 38, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        }
        if (i === 2) {
          el("rect", { x: -78, y: -16, width: 140, height: 12, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 2 }, g);
          el("rect", { x: -88, y: 6, width: 96, height: 12, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 2 }, g);
        }
        const lab = el("g", {}, svg);
        el("circle", { cx: 612, cy: y, r: 5, fill: INK }, lab);
        txt(lab, 626, y + 6, name, { "font-family": MONO, "font-size": 18, "font-weight": 700 });
        return { g, lab, y, i };
      });
      /* the box, drawn over the panes so they rise out of it */
      const box = el("g", {}, svg);
      el("rect", { x: 88, y: 448, width: 160, height: 70, rx: 10, fill: LIL, opacity: 0.55 }, box);
      el("rect", { x: 80, y: 440, width: 160, height: 70, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, box);
      [YEL, BLUE, MINT, SKY].forEach((c, i) => el("circle", { cx: 112 + i * 32, cy: 475, r: 11, fill: c, stroke: INK, "stroke-width": 2.5 }, box));
      const lid = el("rect", { x: 80, y: 425, width: 160, height: 16, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 3 }, box);
      /* brush */
      const brush = el("g", {}, svg);
      el("rect", { x: -7, y: -150, width: 14, height: 104, rx: 7, fill: YEL, stroke: INK, "stroke-width": 2.5 }, brush);
      el("rect", { x: -9, y: -50, width: 18, height: 18, rx: 3, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, brush);
      el("path", { d: "M-9 -32 Q-12 -10 0 0 Q12 -10 9 -32 Z", fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, brush);
      /* tag */
      const tag = el("g", {}, svg);
      el("path", { d: "M0 -20 H134 L152 0 L134 20 H0 Q-8 20 -8 12 V-12 Q-8 -20 0 -20 Z", fill: BLUE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, tag);
      txt(tag, 64, 6, "3 to 6 layers", { "text-anchor": "middle", "font-family": MONO, "font-size": 17, "font-weight": 700 });
      /* the one interaction */
      const hit = el("g", {}, svg);
      ring(hit, { x: 62, y: 300, width: 196, height: 230, rx: 18 });
      button(hit, "Paintbox: stack the panes back into one picture, or lift them apart again", () => merge.flip());
      return (t, now) => {
        const m = merge.get(now);
        const bk = ob(seg(t, 0, 0.6));
        box.setAttribute("opacity", seg(t, 0, 0.25)); box.setAttribute("transform", `translate(0 ${60 * (1 - bk)})`);
        lid.setAttribute("transform", `rotate(${-115 * io(seg(t, 0.6, 1.3))} 82 440)`);
        const rise = oc(seg(t, 1.3, 2.1));
        panes.forEach((p) => {
          const k = seg(t, 2.3 + p.i * 0.1, 3.3 + p.i * 0.1), mv = ob(k), sc0 = 0.42;
          const mx = 166 - p.i * 6, my = 470 - 105 * rise - 12 + p.i * 12;
          let x = mx + (CX - mx) * mv, y = my + (p.y - my) * mv, s = sc0 + (1 - sc0) * oc(k);
          const tx = 166 - p.i * 6, ty = 353 + p.i * 12;
          x += (tx - x) * m; y += (ty - y) * m; s += (sc0 - s) * m;
          tf(p.g, x, y, s); p.g.setAttribute("opacity", t < 1.3 ? 0 : 1);
          const lk = oc(seg(t, 3.5 + p.i * 0.1, 3.9 + p.i * 0.1)) * (1 - m);
          p.lab.setAttribute("opacity", lk); p.lab.setAttribute("transform", `translate(${14 * (1 - lk)} 0)`);
        });
        const sw = io(seg(t, 4.6, 6.2)), lx = -140 + 290 * sw;
        sweep.setAttribute("width", t < 4.6 ? 0 : 10 + lx + 160);
        const inn = oc(seg(t, 4.0, 4.6)), out = io(seg(t, 6.3, 6.9));
        const bx = CX + lx + 200 * (1 - inn) + 220 * out, by = 265 - 8 - 180 * (1 - inn) - 200 * out + Math.sin(t * 9) * 3 * (sw > 0 && sw < 1 ? 1 : 0);
        tf(brush, bx, by, 1, 24 - 10 * sw);
        brush.setAttribute("opacity", (t > 4.0 && t < 6.9 ? 1 : 0) * (1 - m));
        const g = ob(seg(t, 6.6, 7.4));
        tag.setAttribute("opacity", seg(t, 6.6, 6.9)); tf(tag, 150 - 120 * (1 - g), 265);
      };
    },
  };

  /* ---- 2. four kites rise, one for each place to use it ---- */
  SC.kite = {
    dur: 9, still: 9,
    build(svg, api) {
      txt(svg, 44, 62, "Tap a kite", { "font-size": 22, fill: MUTE });
      const K = [["Gemini app", YEL, 130, 210], ["Google AI Studio", SKY, 300, 180], ["Gemini API", MINT, 470, 220], ["Google Flow", LIL, 640, 190]];
      const kites = K.map(([name, col, x, y], i) => {
        const str = el("g", {}, svg);
        const s1 = el("path", { fill: "none", stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, str);
        const s2 = el("path", { fill: "none", stroke: SOFT, "stroke-width": 2.5, "stroke-linecap": "round" }, str);
        el("circle", { cx: x, cy: 520, r: 6, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, str);
        const tail = el("polyline", { fill: "none", stroke: BLUE, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
        const bows = [0, 1, 2].map(() => el("path", { d: "M-9 -6 L9 6 V-6 L-9 6 Z", fill: BLUE, stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, svg));
        const g = el("g", {}, svg);
        el("path", { d: "M0 -62 L44 -12 L0 62 L-44 -12 Z", fill: LIL, opacity: 0.55, transform: "translate(6 6)" }, g);
        el("path", { d: "M0 -62 L44 -12 L0 62 L-44 -12 Z", fill: col, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        el("path", { d: "M0 -62 V62 M-44 -12 H44", stroke: INK, "stroke-width": 2, "stroke-linecap": "round" }, g);
        ring(g, { x: -60, y: -80, width: 120, height: 160, rx: 16 });
        const lift = toggler(api, 0.7, ob);
        button(g, `${name} kite: lift it higher, or let it back down`, () => lift.flip());
        const w = name.length * 10.8 + 28, lab = el("g", {}, svg);
        el("rect", { x: x - w / 2, y: 532, width: w, height: 38, rx: 19, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, lab);
        txt(lab, x, 557, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 18, "font-weight": 700 });
        return { g, s1, s2, tail, bows, lab, x, y, i, lift };
      });
      return (t, now) => {
        const calmK = 1 - seg(t, 5, 8.6);
        kites.forEach((k) => {
          const st = 0.4 + k.i * 0.45, r = ob(seg(t, st, st + 1.6));
          const ky = 660 + (k.y - 660) * r - 70 * k.lift.get(now) + Math.sin(t * 1.6 + k.i) * 5 * calmK;
          const kx = k.x + Math.sin(t * 1.1 + k.i * 2) * 8 * calmK, rot = Math.sin(t * 1.4 + k.i) * 6 * calmK;
          tf(k.g, kx, ky, 1, rot);
          const d = `M${kx} ${ky} Q${k.x - 50} ${(ky + 520) / 2} ${k.x} 520`;
          k.s1.setAttribute("d", d); k.s2.setAttribute("d", d);
          const a = rot * Math.PI / 180, tx = kx - Math.sin(a) * 62, ty = ky + Math.cos(a) * 62, amp = 4 + 8 * calmK;
          const pts = []; for (let j = 0; j <= 8; j++) pts.push([tx + 8 + j * 3 + Math.sin(t * 4 - j * 0.9 + k.i) * amp * (j / 8), ty + j * 15]);
          k.tail.setAttribute("points", pts.map((p) => p.join(",")).join(" "));
          k.bows.forEach((b, j) => { const p = pts[2 + j * 3]; tf(b, p[0], p[1], 1, Math.sin(t * 4 - j + k.i) * 20 * calmK); });
          const vis = t > st ? 1 : 0; [k.g, k.tail, k.s1.parentNode].forEach((n) => n.setAttribute("opacity", vis)); k.bows.forEach((b) => b.setAttribute("opacity", vis));
          const lk = oc(seg(t, 3.9 + k.i * 0.1, 4.4 + k.i * 0.1));
          k.lab.setAttribute("opacity", lk); k.lab.setAttribute("transform", `translate(0 ${12 * (1 - lk)})`);
        });
      };
    },
  };

  /* ---- 3. four price stamps on an envelope ---- */
  SC.stamp = {
    dur: 8.5, still: 8.5,
    build(svg, api) {
      txt(svg, 44, 62, "Tap a stamp", { "font-size": 22, fill: MUTE });
      el("rect", { x: 112, y: 168, width: 600, height: 340, rx: 18, fill: LIL, opacity: 0.55 }, svg);
      el("rect", { x: 100, y: 156, width: 600, height: 340, rx: 18, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
      el("path", { d: "M104 160 L400 296 L696 160", fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, svg);
      const S = [["1K", "$0.0336", "$0.0168", YEL, -3], ["2K", "$0.0504", "$0.0252", SKY, 2], ["4K", "$0.113", "$0.0567", MINT, -2], ["8K", "$0.3402", "$0.1701", LIL, 3]];
      const stamps = S.map(([res, std, bat, col, rot], i) => {
        const g = el("g", {}, svg), card = el("g", {}, g);
        el("rect", { x: -60, y: -75, width: 120, height: 150, rx: 6, fill: col, stroke: INK, "stroke-width": 2.5 }, card);
        el("rect", { x: -50, y: -65, width: 100, height: 130, rx: 4, fill: "none", stroke: INK, "stroke-width": 1.5, "stroke-dasharray": "4 5" }, card);
        const front = el("g", {}, card), back = el("g", {}, card);
        txt(front, 0, 2, res, { "text-anchor": "middle", "font-size": 40, "font-weight": 700 });
        txt(front, 0, 40, std, { "text-anchor": "middle", "font-family": MONO, "font-size": 19, "font-weight": 700 });
        txt(back, 0, -32, "Batch", { "text-anchor": "middle", "font-family": MONO, "font-size": 17, "font-weight": 700 });
        txt(back, 0, 10, res, { "text-anchor": "middle", "font-size": 36, "font-weight": 700 });
        txt(back, 0, 44, bat, { "text-anchor": "middle", "font-family": MONO, "font-size": 19, "font-weight": 700 });
        ring(g, { x: -70, y: -85, width: 140, height: 170, rx: 12 });
        const f = toggler(api, 0.6);
        button(g, `${res} stamp, Standard ${std}, Batch ${bat}: flip it`, () => f.flip());
        return { g, card, front, back, f, x: 190 + i * 140, rot, i };
      });
      const pm = el("g", {}, svg);
      const waves = [284, 300, 316].map((y) => el("path", { d: `M150 ${y} q25 -9 50 0 t50 0 t50 0 t50 0 M450 ${y} q25 -9 50 0 t50 0 t50 0 t50 0`, fill: "none", stroke: BLUE, "stroke-width": 3.5, "stroke-linecap": "round", pathLength: 100, "stroke-dasharray": "100 100" }, pm));
      const seal = el("g", {}, pm);
      el("circle", { r: 48, fill: "#fff", stroke: BLUE, "stroke-width": 4 }, seal);
      el("circle", { r: 39, fill: "none", stroke: BLUE, "stroke-width": 2 }, seal);
      const word = txt(seal, 0, 7, "Standard", { "text-anchor": "middle", "font-family": MONO, "font-size": 15, "font-weight": 700 });
      return (t, now) => {
        stamps.forEach((s) => {
          const land = 0.6 + s.i * 0.45, k = oc(seg(t, land - 0.55, land));
          const thump = 1 + 0.12 * Math.sin(Math.PI * seg(t, land, land + 0.25));
          tf(s.g, s.x, -120 + 500 * k, thump, s.rot + (s.i % 2 ? 14 : -14) * (1 - k));
          s.g.setAttribute("opacity", t > land - 0.55 ? 1 : 0);
          const v = s.f.get(now);
          s.card.setAttribute("transform", `scale(${Math.max(0.02, Math.abs(Math.cos(Math.PI * v)))} 1)`);
          s.front.setAttribute("opacity", v < 0.5 ? 1 : 0); s.back.setAttribute("opacity", v < 0.5 ? 0 : 1);
        });
        const r = ob(seg(t, 3.0, 3.5));
        tf(seal, 400, 300, 1.4 - 0.4 * r, -8); seal.setAttribute("opacity", seg(t, 3.0, 3.2));
        waves.forEach((w, i) => w.setAttribute("stroke-dashoffset", 100 - 100 * oc(seg(t, 3.3 + i * 0.08, 4.1 + i * 0.08))));
        const wk = ob(seg(t, 4.2, 4.6));
        word.setAttribute("opacity", seg(t, 4.2, 4.4)); word.setAttribute("transform", `scale(${0.6 + 0.4 * wk})`);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 3, still: 3,
    build(svg) {
      const card = el("g", {}, svg);
      el("rect", { x: 52, y: 52, width: 712, height: 356, rx: 24, fill: LIL, opacity: 0.55 }, card);
      el("rect", { x: 40, y: 40, width: 712, height: 356, rx: 24, fill: SOFT, stroke: INK, "stroke-width": 3 }, card);
      const items = [];
      items.push(txt(svg, 80, 128, "Nano Banana 3: Price, API and", { "font-size": 40, "font-weight": 700 }));
      items.push(txt(svg, 80, 178, "Where to Use It (Dec 2026)", { "font-size": 40, "font-weight": 700 }));
      items.push(txt(svg, 80, 228, "Google's new image model for precise edits", { "font-size": 22, "font-weight": 500, fill: MUTE }));
      const chip = (x, w, col, s) => { const g = el("g", {}, svg); el("rect", { x, y: 276, width: w, height: 44, rx: 22, fill: col, stroke: INK, "stroke-width": 2.5 }, g); txt(g, x + w / 2, 304, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 17, "font-weight": 700 }); return g; };
      items.push(chip(80, 240, YEL, "$0.0336 per 1K image"));
      items.push(chip(336, 190, SKY, "Up to 8K output"));
      const pb = el("g", {}, svg);
      el("rect", { x: -54, y: -20, width: 108, height: 52, rx: 8, fill: YEL, stroke: INK, "stroke-width": 3 }, pb);
      [YEL, BLUE, MINT].forEach((c, i) => el("circle", { cx: -30 + i * 30, cy: 6, r: 9, fill: c === YEL ? "#fff" : c, stroke: INK, "stroke-width": 2.5 }, pb));
      el("rect", { x: -54, y: -32, width: 108, height: 12, rx: 5, fill: YEL, stroke: INK, "stroke-width": 3, transform: "rotate(-24 -54 -20)" }, pb);
      return (t) => {
        card.setAttribute("opacity", oc(seg(t, 0, 0.4)));
        items.forEach((n, i) => { const k = (i < 3 ? oc : ob)(seg(t, 0.2 + i * 0.1, 0.7 + i * 0.1)); n.setAttribute("opacity", seg(t, 0.2 + i * 0.1, 0.4 + i * 0.1)); n.setAttribute("transform", `translate(0 ${16 * (1 - k)})`); });
        const p = ob(seg(t, 0.8, 1.4)); tf(pb, 660, 330, 0.4 + 0.6 * p, -6 * (1 - p)); pb.setAttribute("opacity", seg(t, 0.8, 0.95));
      };
    },
  };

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
