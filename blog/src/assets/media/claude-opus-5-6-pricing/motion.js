/* Bright coded scenes for "Claude Opus 5.6 and Sonnet 5.6 pricing". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88", PALE = "#FFF3D2";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;
  const S = { stroke: INK, "stroke-width": 2.5 };
  const head = (p, s) => txt(p, 48, 66, s, { "font-size": 22, "font-weight": 500, fill: MUTE });
  const box = (p, x, y, w, h, fill = "#fff", rx = 14, a = {}) => el("rect", Object.assign({ x, y, width: w, height: h, rx, fill }, S, a), p);
  const pill = (p, cx, y, w, s, fill = MINT, a = {}) => {
    const g = el("g", a, p);
    el("rect", Object.assign({ x: cx - w / 2, y, width: w, height: 48, rx: 24, fill }, S), g);
    txt(g, cx, y + 31, s, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    return g;
  };
  const tag = (p, cx, y, s, fill = YEL, a = {}) => {
    const w = 22 + s.length * 9.6, g = el("g", a, p);
    el("rect", { x: cx - w / 2, y, width: w, height: 30, rx: 15, fill, stroke: INK, "stroke-width": 2 }, g);
    txt(g, cx, y + 21, s, { "text-anchor": "middle", "font-size": 16, "font-weight": 700 });
    return g;
  };
  const tick = (p, cx, cy, r = 18) => {
    const g = el("g", {}, p);
    const c = el("circle", Object.assign({ cx, cy, r, fill: SOFT }, S), g);
    const k = r / 18, d = `M${cx - 9 * k} ${cy + 1 * k} L${cx - 2 * k} ${cy + 8 * k} L${cx + 10 * k} ${cy - 7 * k}`;
    const t = el("path", { d, stroke: INK, "stroke-width": 3.5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": 40, "stroke-dashoffset": 40 }, g);
    return { g, set(v) { c.setAttribute("fill", v > 0 ? MINT : SOFT); t.setAttribute("stroke-dashoffset", 40 * (1 - oc(cl(v)))); } };
  };
  /* a small office building; lit(k) fades its windows between pale (0) and yellow (1) */
  const building = (p, x, base, w, h, label, roof = BLUE) => {
    const g = el("g", {}, p), y = base - h, wins = [];
    el("path", Object.assign({ d: `M${x - 10} ${y} L${x + w / 2} ${y - 46} L${x + w + 10} ${y} Z`, fill: roof, "stroke-linejoin": "round" }, S), g);
    box(g, x, y, w, h, "#fff", 6);
    const cols = 3, rows = Math.max(2, Math.round((h - 80) / 56)), gw = (w - 40 - (cols - 1) * 14) / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) wins.push(el("rect", { x: x + 20 + c * (gw + 14), y: y + 20 + r * 52, width: gw, height: 36, rx: 5, fill: YEL, stroke: INK, "stroke-width": 2 }, g));
    el("rect", Object.assign({ x: x + w / 2 - 17, y: base - 46, width: 34, height: 46, rx: 4, fill: SOFT }, S), g);
    if (label) txt(g, x + w / 2, base + 34, label, { "text-anchor": "middle", "font-size": 20, "font-weight": 600 });
    el("path", Object.assign({ d: `M${x - 26} ${base} H${x + w + 26}`, "stroke-linecap": "round" }, S), g);
    return { g, x, y, w, h, base, lit(k) { wins.forEach((n) => n.setAttribute("fill", k > 0.5 ? YEL : SOFT)); g.setAttribute("opacity", 0.55 + 0.45 * cl(k)); } };
  };
  /* a folder with a tab */
  const folder = (p, x, y, w, h, fill, label, a = {}) => {
    const g = el("g", a, p);
    const body = el("path", Object.assign({ d: `M${x} ${y + 14} Q${x} ${y} ${x + 14} ${y} H${x + w * 0.38} L${x + w * 0.46} ${y + 20} H${x + w - 14} Q${x + w} ${y + 20} ${x + w} ${y + 34} V${y + h - 14} Q${x + w} ${y + h} ${x + w - 14} ${y + h} H${x + 14} Q${x} ${y + h} ${x} ${y + h - 14} Z`, fill, "stroke-linejoin": "round" }, S), g);
    const t = label ? txt(g, x + w / 2, y + h / 2 + 18, label, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 }) : null;
    return { g, body, t, fill(c) { body.setAttribute("fill", c); } };
  };
  /* a paper card with two lines */
  const card = (p, w = 92, h = 60) => {
    const g = el("g", {}, p);
    box(g, 0, 0, w, h, "#fff", 8);
    el("path", { d: `M12 20 H${w - 14}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g);
    el("path", { d: `M12 36 H${w - 34}`, stroke: MUTE, "stroke-width": 3, "stroke-linecap": "round" }, g);
    return { g, at(x, y, r = 0) { g.setAttribute("transform", `translate(${x} ${y}) rotate(${r} ${w / 2} ${h / 2})`); } };
  };
  /* a calendar leaf */
  const leaf = (p, x, y, s, w = 64, fill = "#fff") => {
    const g = el("g", {}, p);
    const r = box(g, x, y, w, w, fill, 10);
    el("path", { d: `M${x} ${y + 18} H${x + w}`, stroke: INK, "stroke-width": 2.5 }, g);
    el("rect", { x, y, width: w, height: 18, rx: 9, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
    const t = txt(g, x + w / 2, y + w - 14, s, { "text-anchor": "middle", "font-family": MONO, "font-size": w > 70 ? 22 : 20, "font-weight": 700 });
    return { g, r, t };
  };
  /* make a group a real control: mouse, touch, Enter and Space */
  const hit = (g, label, fn, ring) => {
    if (ring) el("rect", { class: "mg-ring", x: ring[0], y: ring[1], width: ring[2], height: ring[3], rx: 14, fill: "none", stroke: BLUE, "stroke-width": 4 }, g);
    g.classList.add("mg-hit"); g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); g.setAttribute("aria-label", label);
    g.addEventListener("click", (e) => { e.stopPropagation(); fn(); });
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* the whole scene as one control, laid over everything drawn so far */
  const cover = (svg, label, fn) => { const g = el("g", {}, svg); el("rect", { width: 800, height: 600, fill: "#fff", "fill-opacity": 0 }, g); hit(g, label, fn, [5, 5, 790, 590]); return g; };
  const titleCard = (svg, kicker, l1, l2, sub) => {
    el("rect", Object.assign({ x: 64, y: 52, width: 40 + kicker.length * 12, height: 42, rx: 21, fill: YEL }, S), svg);
    txt(svg, 84 + kicker.length * 6, 80, kicker, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    txt(svg, 64, 208, l1, { "font-family": MONO, "font-size": 46, "font-weight": 700 });
    if (l2) txt(svg, 64, 268, l2, { "font-family": MONO, "font-size": 46, "font-weight": 700 });
    el("path", { d: `M68 ${l2 ? 300 : 240} H250`, stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
    txt(svg, 64, l2 ? 362 : 302, sub, { "font-size": 26, "font-weight": 500, fill: MUTE });
  };
  const SC = {};

  /* ---- a conveyor with three stations and a parcel ---- */
  const conveyor = (svg, y, names) => {
    el("path", { d: `M70 ${y} H730`, stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    for (let x = 90; x <= 710; x += 62) el("circle", { cx: x, cy: y + 16, r: 8, fill: SOFT, stroke: INK, "stroke-width": 2 }, svg);
    const st = names.map((s, i) => {
      const x = 200 + i * 200, g = el("g", {}, svg);
      const r = box(g, x - 82, y - 190, 164, 70, "#fff", 16);
      txt(g, x, y - 146, s, { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
      el("path", { d: `M${x} ${y - 120} V${y - 74}`, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 6" }, g);
      return { x, r };
    });
    const parcel = el("g", {}, svg);
    box(parcel, -32, -56, 64, 54, YEL, 8);
    el("path", { d: "M0 -56 V-2 M-32 -34 H32", stroke: INK, "stroke-width": 2.5 }, parcel);
    return (t, t0, t1) => {
      const x = lerp(60, 740, seg(t, t0, t1));
      parcel.setAttribute("transform", `translate(${x} ${y - 4})`);
      st.forEach((s) => s.r.setAttribute("fill", x > s.x ? MINT : "#fff"));
    };
  };
  /* ---- shared by the scenes below ---- */
  const at = (n, a) => { for (const k in a) n.setAttribute(k, a[k]); return n; };
  const see = (n, k) => n.setAttribute("opacity", cl(k));
  const move = (n, x, y, r = 0, s = 1) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const bk = (x) => { x = cl(x); return 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); };
  const ln = (p, d, a = {}) => el("path", Object.assign({ d, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, a), p);
  const restart = (svg, api) => cover(svg, "Restart the animation", () => api.seek(0));
  /* a label in a rounded box, sized to its own text; an = s, m or e */
  const chip = (p, x, cy, s, o = {}) => {
    const { fill = "#fff", size = 20, an = "m", mono = 0, h = size * 2, pad = size * 0.8, rx = h / 2 } = o;
    const g = el("g", {}, p), r = el("rect", { fill, stroke: INK, "stroke-width": 2 }, g);
    const t = txt(g, 0, 0, s, { "font-size": size, "font-weight": 700, "font-family": mono ? MONO : SANS });
    const w = t.getComputedTextLength() + pad * 2, x0 = an === "s" ? x : an === "e" ? x - w : x - w / 2;
    at(r, { x: x0, y: cy - h / 2, width: w, height: h, rx }); at(t, { x: x0 + pad, y: cy + size * 0.35 });
    return { g, r, t, w, x: x0 };
  };
  /* a round faced helper: two eyes and a mouth */
  const bot = (p, x, y, w, fill = LIL) => {
    const g = el("g", {}, p), u = w / 60;
    ln(g, `M${x} ${y - 30 * u} V${y - 42 * u}`); el("circle", { cx: x, cy: y - 45 * u, r: 4.5 * u, fill: YEL, stroke: INK, "stroke-width": 2 }, g);
    const f = box(g, x - 30 * u, y - 30 * u, w, 52 * u, fill, 16 * u);
    [-11, 11].forEach((d) => el("circle", { cx: x + d * u, cy: y - 6 * u, r: 4 * u, fill: INK }, g));
    ln(g, `M${x - 8 * u} ${y + 8 * u} Q${x} ${y + 14 * u} ${x + 8 * u} ${y + 8 * u}`);
    return { g, f };
  };
  /* a magnifying glass, lens centred on 0 0 */
  const glass = (p, r, fill = SKY) => {
    const g = el("g", {}, p), a = r * 0.72;
    ln(g, `M${a} ${a} L${a + r * 0.95} ${a + r * 0.95}`, { "stroke-width": r * 0.34 });
    el("circle", { r, fill, "fill-opacity": 0.45, stroke: INK, "stroke-width": 4 }, g);
    ln(g, `M${-r * 0.58} ${-r * 0.2} Q${-r * 0.48} ${-r * 0.56} ${-r * 0.12} ${-r * 0.64}`, { stroke: "#fff", "stroke-width": 4 });
    return g;
  };
  /* the kit's tick, drawn at its own size and then scaled, so its dash always hides the whole stroke */
  const tickAt = (p, x, y, r) => tick(el("g", { transform: `translate(${x} ${y}) scale(${r / 18})` }, p), 0, 0);

  /* ---- a split flap board: every tile turns over two blanks before it lands ---- */
  SC.board = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      box(svg, 24, 24, 752, 552, SOFT, 24);
      [["Opus 5.6", 432, BLUE], ["Sonnet 5.6", 652, MINT]].forEach(([s, x, c]) => { box(svg, x - 98, 46, 196, 56, c, 28); txt(svg, x, 84, s, { "text-anchor": "middle", "font-size": 28, "font-weight": 700 }); });
      const flap = (x, y, w, s, o) => {
        const g = el("g", {}, svg), h = 78; box(g, x, y, w, h, "#fff", 10);
        const n = txt(g, o.l ? x + 20 : x + w / 2, y + (o.l ? 49 : 54), s, { "text-anchor": o.l ? "start" : "middle", "font-family": o.l ? SANS : MONO, "font-size": o.l ? 28 : 40, "font-weight": 700 });
        el("path", { d: `M${x} ${y + h / 2} H${x + w}`, stroke: INK, "stroke-width": 1.2, opacity: 0.35 }, g);
        [x, x + w].forEach((a) => el("rect", { x: a - 4, y: y + h / 2 - 7, width: 8, height: 14, rx: 2, fill: YEL, stroke: INK, "stroke-width": 1.5 }, g));
        const cy = y + h / 2; return (k) => { const p = k * 3, f = p >= 3 ? 1 : Math.abs(Math.cos(Math.PI * p)); g.setAttribute("transform", `translate(0 ${cy}) scale(1 ${Math.max(0.03, f)}) translate(0 ${-cy})`); see(n, p > 2.5 ? 1 : 0); };
      };
      const rows = [["Input", "$4", "$2"], ["Output", "$20", "$10"], ["Cache read", "$0.20", "$0.10"], ["Batch output", "$10", "$5"]].map(([a, b, c], i) => { const y = 118 + i * 90; return [flap(44, y, 270, a, { l: 1 }), flap(334, y, 196, b, {}), flap(554, y, 196, c, {})]; });
      const st = el("g", {}, el("g", { "clip-path": "url(#o56p-s)" }, svg)); el("rect", { x: 26, y: 480, width: 748, height: 94, rx: 22 }, el("clipPath", { id: "o56p-s" }, svg));
      box(st, 44, 492, 706, 62, YEL, 12); txt(st, 397, 532, "per 1M tokens, 22 Dec 2026", { "text-anchor": "middle", "font-size": 28, "font-weight": 700 });
      restart(svg, api);
      return (t) => { rows.forEach((r, i) => r.forEach((f, j) => { const s = 0.4 + i * 0.7 + j * 0.22; f(seg(t, s, s + 1.0)); })); st.setAttribute("transform", `translate(${-780 * (1 - oc(seg(t, 4.4, 5.2)))} 0)`); };
    },
  };

  /* ---- one job, two receipts ---- */
  SC.receipt = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      const roll = (x, w, id) => {
        const g = el("g", {}, svg), paper = el("path", Object.assign({ fill: "#fff", "stroke-linejoin": "round" }, S), g), clipr = el("rect", { x, y: 70, width: w, height: 0 }, el("clipPath", { id }, svg)), c = el("g", { "clip-path": `url(#${id})` }, g);
        box(svg, x - 22, 48, w + 44, 36, BLUE, 12); box(svg, x - 8, 62, w + 16, 9, INK, 4);
        const n = Math.round(w / 28), z = w / n;
        return { c, h(y) { if (y < 82) { paper.setAttribute("d", ""); clipr.setAttribute("height", 0); return; } paper.setAttribute("d", `M${x} 68 H${x + w} V${y} ${`l${-z / 2} -12 l${-z / 2} 12 `.repeat(n)}Z`); clipr.setAttribute("height", Math.max(0, y - 80)); } };
      };
      const a = roll(56, 400, "o56p-a"), b = roll(530, 220, "o56p-b");
      const mono = (p, x, y, s, z, an = "start") => txt(p, x, y, s, { "font-family": MONO, "font-size": z, "font-weight": 700, "text-anchor": an });
      txt(a.c, 256, 152, "Opus 5.6", { "text-anchor": "middle", "font-size": 40, "font-weight": 700 });
      mono(a.c, 256, 234, "200,000 in × $4 = $0.80", 25, "middle"); mono(a.c, 256, 296, "20,000 out × $20 = $0.40", 25, "middle");
      ln(a.c, "M82 336 H430", { "stroke-dasharray": "6 8" });
      box(a.c, 76, 362, 360, 74, YEL, 12); txt(a.c, 96, 409, "Opus 5.6 total", { "font-size": 27, "font-weight": 700 }); mono(a.c, 418, 411, "$1.20", 36, "end");
      txt(b.c, 640, 150, "Batch API", { "text-anchor": "middle", "font-size": 34, "font-weight": 700 }); ln(b.c, "M552 184 H728", { "stroke-dasharray": "6 8" });
      box(b.c, 546, 210, 188, 116, MINT, 12); txt(b.c, 640, 250, "Batch total", { "text-anchor": "middle", "font-size": 27, "font-weight": 700 }); mono(b.c, 640, 303, "$0.60", 44, "middle");
      const tg = chip(svg, 640, 424, "half price", { fill: MINT, size: 27 }).g;
      restart(svg, api);
      const steps = (t, s, d, ys) => { let y = 80, p = 80; ys.forEach((v, i) => { y += (v - p) * io(seg(t, s + i * d, s + i * d + d * 0.6)); p = v; }); return y; };
      return (t) => { a.h(steps(t, 0.3, 0.85, [186, 262, 318, 350, 474])); b.h(steps(t, 5.0, 0.8, [178, 364])); see(tg, seg(t, 6.8, 7.3)); };
    },
  };

  /* ---- ten calls: full price each time, or one write and nine cheap reads; column heights to scale ---- */
  SC.cache = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      txt(svg, 400, 62, "10 calls, 100,000 token prompt", { "text-anchor": "middle", "font-size": 27, "font-weight": 700 });
      const base = 540, H = 384;
      const col = (cx, f) => el("rect", Object.assign({ x: cx - 66, width: 132, height: 1, y: base, rx: 10, fill: f }, S), svg), a = col(146, YEL), b = col(646, MINT);
      const la = txt(svg, 146, base - H - 18, "No cache, $4.28", { "text-anchor": "middle", "font-size": 24, "font-weight": 700 }), lb = txt(svg, 646, base - H * 0.2243 - 18, "5 minute cache, $0.96", { "text-anchor": "middle", "font-size": 24, "font-weight": 700 });
      const cs = Array.from({ length: 10 }, (_, i) => { const g = el("g", {}, svg); box(g, 312, 0, 190, 35, i ? MINT : BLUE, 8); txt(g, 407, 25, i ? "read" : "write", { "text-anchor": "middle", "font-family": MONO, "font-size": 21, "font-weight": 700 }); return g; });
      ln(svg, `M40 ${base} H760`, { "stroke-width": 4 });
      restart(svg, api);
      const grow = (r, h) => { r.setAttribute("height", Math.max(1, h)); r.setAttribute("y", base - h); see(r, h > 2 ? 1 : 0); };
      return (t) => {
        grow(a, H * oc(seg(t, 0.3, 1.7))); see(la, seg(t, 1.6, 2.0));
        cs.forEach((g, i) => { const s = i ? 3.1 + i * 0.28 : 2.5, k = seg(t, s, s + 0.4); g.setAttribute("transform", `translate(0 ${lerp(90, base - 37 - i * 38.4, k * k)})`); see(g, k * 4); });
        grow(b, H * 0.2243 * oc(seg(t, 6.1, 6.9))); see(lb, seg(t, 6.8, 7.2));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Claude Opus 5.6", "pricing", "Anthropic, 21 Dec 2026");
      const x = 594, y = 70; box(svg, x, y, 292, 400, BLUE, 30); box(svg, x + 26, y + 28, 240, 92, "#fff", 14);
      txt(svg, x + 250, y + 88, "$4 / $20", { "text-anchor": "end", "font-family": MONO, "font-size": 42, "font-weight": 700 });
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (!(c === 3 && r === 3)) box(svg, x + 26 + c * 63, y + 142 + r * 60, 51, c === 3 && r === 2 ? 108 : 48, c === 3 ? (r === 2 ? YEL : LIL) : SOFT, 11);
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
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, hold: () => { held = true; tick(); }, poke: () => { held = false; tick(); }, redraw: () => frame() };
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
