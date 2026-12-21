/* Bright coded scenes for "Claude Opus 5.6 for coding agents". Vanilla JS, no library.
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
  /* a jigsaw piece outline: column c, row r of an n by n board, side s */
  const jig = (c, r, s, n) => {
    const H = (a, b) => ((a * 3 + b * 5) % 2 ? 1 : -1), V = (a, b) => ((a * 5 + b * 3) % 4 < 2 ? 1 : -1);
    let x = c * s, y = r * s, d = `M${x} ${y}`;
    const side = (ux, uy, vx, vy, k) => {
      const P = (a, b) => `${(x + (ux * a + vx * b * k) * s).toFixed(1)} ${(y + (uy * a + vy * b * k) * s).toFixed(1)}`;
      if (k) d += ` L${P(0.39, 0)} C${P(0.2, 0.34)} ${P(0.8, 0.34)} ${P(0.61, 0)}`;
      d += ` L${P(1, 0)}`; x += ux * s; y += uy * s;
    };
    side(1, 0, 0, -1, r ? H(c, r) : 0); side(0, 1, 1, 0, c < n - 1 ? V(c + 1, r) : 0);
    side(-1, 0, 0, 1, r < n - 1 ? -H(c, r + 1) : 0); side(0, -1, -1, 0, c ? -V(c, r) : 0);
    return d + " Z";
  };

  /* ---- one prompt, once round a 24 hour dial ---- */
  SC.clock = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      const cx = 400, cy = 312, r = 172, C = 2 * Math.PI * r;
      el("circle", Object.assign({ cx, cy, r: r + 20, fill: "#fff" }, S), svg);
      el("circle", { cx, cy, r, fill: "none", stroke: SOFT, "stroke-width": 34 }, svg);
      const arc = el("circle", { cx, cy, r, fill: "none", stroke: MINT, "stroke-width": 34, "stroke-dasharray": `0 ${C}`, transform: `rotate(-90 ${cx} ${cy})` }, svg);
      el("circle", Object.assign({ cx, cy, r: r - 18, fill: "#fff" }, S), svg);
      const tk = Array.from({ length: 24 }, (_, i) => ln(svg, `M${cx} ${cy - r - 12} v${i % 6 ? 16 : 25}`, { "stroke-width": i % 6 ? 3 : 5, transform: `rotate(${i * 15} ${cx} ${cy})` }));
      const hand = el("g", {}, svg); el("circle", Object.assign({ cx, cy: cy - r, r: 15, fill: YEL }, S), hand);
      const arm = ln(svg, `M${cx} ${cy} V${cy - r + 40}`, { "stroke-width": 9 }); el("circle", Object.assign({ cx, cy, r: 17, fill: YEL }, S), svg);
      const card1 = el("g", {}, svg); box(card1, 290, 24, 220, 60, YEL, 12); txt(card1, 400, 62, "a single prompt", { "text-anchor": "middle", "font-size": 26, "font-weight": 700 });
      const foot = txt(svg, 400, 562, "24 hours from a single prompt, creative work, iGent", { "text-anchor": "middle", "font-size": 25, "font-weight": 600 });
      restart(svg, api);
      return (t) => {
        const d = seg(t, 0.1, 0.7), k = seg(t, 1.0, 5.6);
        card1.setAttribute("transform", `translate(0 ${-110 * (1 - bk(d))})`);
        arc.setAttribute("stroke-dasharray", `${C * k} ${C}`); hand.setAttribute("transform", `rotate(${360 * k} ${cx} ${cy})`);
        arm.setAttribute("transform", `rotate(${360 * k} ${cx} ${cy})`); see(foot, seg(t, 5.7, 6.2));
      };
    },
  };

  /* ---- the jigsaw test seen as computer use: a pointer drags the pieces in ---- */
  SC.puzzle = {
    w: 800, h: 600, dur: 11, still: 10,
    build(svg, api) {
      const s = 34, hue = [[BLUE, SKY], [LIL, PALE], [YEL, PALE], [SKY, "#fff"], [LIL, SKY]];
      const X = (i) => 172 + i * 118, board = (i, y, set) => {
        const g = el("g", { transform: `translate(${X(i)} ${y})` }, svg); box(g, -5, -5, 112, 112, "#fff", 6, { "stroke-dasharray": "6 6", "stroke-width": 2 });
        return { g, ps: set.map((n) => ({ n, q: el("path", { d: jig(n % 3, Math.floor(n / 3), s, 3), fill: hue[i][n % 2], stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, g) })) };
      };
      const row = (y, h, name) => { el("rect", Object.assign({ x: 24, y, width: 752, height: h, rx: 18, fill: SOFT }, S), svg); el("path", { d: `M24 ${y + 34} H776`, stroke: INK, "stroke-width": 2.5 }, svg); [0, 1, 2].forEach((i) => el("circle", { cx: 48 + i * 20, cy: y + 17, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2 }, svg)); txt(svg, 42, y + 118, name, { "font-size": 26, "font-weight": 700 }); };
      row(36, 238, "Opus 5.6"); row(322, 238, "Opus 5.5");
      const top = [0, 1, 2, 3, 4].map((i) => board(i, 94, [0, 1, 2, 3, 4, 5, 6, 7, 8])), low = [[0, 1, 3, 8], [2, 4, 5], [0, 6, 7, 3], [1, 2, 8], [6, 7, 4, 5]].map((z, i) => board(i, 380, z));
      const tk = top.map((b) => tickAt(b.g, 98, 98, 17));
      const a = chip(svg, 167, 238, "5 of 5 finished", { fill: MINT, an: "s", size: 20, h: 38 }), b = chip(svg, 167 + a.w + 14, 238, "13 to 17 minutes", { fill: MINT, an: "s", size: 20, h: 38 }), c = chip(svg, 167, 524, "0 of 5 finished", { fill: YEL, an: "s", size: 20, h: 38 });
      const ptr = el("path", { d: "M0 0 V34 L9 26 L15 40 L22 37 L16 24 H28 Z", fill: "#fff", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, svg);
      restart(svg, api);
      const D = 0.72;
      return (t) => {
        const t0 = 0.7, t1 = 5.6, first = t < t1 - 0.4, base = first ? t0 : t1, y = first ? 94 : 380, k = cl((t - base) / D, 0, 5), i = Math.min(4, Math.floor(k)), f = k >= 5 ? 1 : k - i;
        const put = (bs, b0) => bs.forEach((q, j) => q.ps.forEach((p, m) => { const w = seg(t, b0 + D * (j + 0.06 + (m / q.ps.length) * 0.8), b0 + D * (j + 0.16 + (m / q.ps.length) * 0.8)); see(p.q, w * 2); p.q.setAttribute("transform", `translate(${18 * (1 - w)} ${14 * (1 - w)})`); }));
        put(top, t0); put(low, t1);
        tk.forEach((q, j) => { const w = seg(t, t0 + D * (j + 0.95), t0 + D * (j + 0.95) + 0.3); see(q.g, w * 5); q.set(w); });
        const rest = !first && k >= 5 ? seg(t, t1 + 3.6, t1 + 4.1) : 0;
        move(ptr, X(i) + 20 + 60 * Math.abs(Math.sin(f * 9)) + rest * 6, y + 16 + f * 62 + rest * 22);
        see(a.g, seg(t, 4.5, 4.8)); see(b.g, seg(t, 4.8, 5.1)); see(c.g, seg(t, 9.3, 9.7));
      };
    },
  };

  /* ---- 13 bugs sit in each track; the fill covers the share each model found ---- */
  SC.scan = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      const X = 50, W = 700, h = 92;
      const hd = txt(svg, 400, 74, "known vulnerabilities found, Wakefield", { "text-anchor": "middle", "font-size": 27, "font-weight": 700 });
      const track = (y, name, v, val, fill) => {
        txt(svg, X, y - 22, name, { "font-size": 30, "font-weight": 700 });
        const id = `o56s-${y}`; el("rect", { x: X, y, width: W, height: h, rx: 20 }, el("clipPath", { id }, svg));
        el("rect", { x: X, y, width: W, height: h, rx: 20, fill: SOFT }, svg);
        const f = el("rect", { x: X, y, width: 0, height: h, fill, "clip-path": `url(#${id})` }, svg), edge = ln(svg, "");
        for (let i = 0; i < 13; i++) {
          const g = el("g", { transform: `translate(${X + (W * (i + 0.5)) / 13} ${y + h / 2 + 3}) rotate(${[8, -12, 16, -6][i % 4]})` }, svg);
          ln(g, "M-9 -4 l-8 -5 M-9 3 h-9 M-9 9 l-7 6 M9 -4 l8 -5 M9 3 h9 M9 9 l7 6 M-3 -15 l-4 -7 M3 -15 l4 -7", { "stroke-width": 2 });
          el("ellipse", { cy: 3, rx: 9.5, ry: 13, fill: "#fff", stroke: INK, "stroke-width": 2 }, g); el("circle", { cy: -11, r: 6, fill: INK }, g); ln(g, "M0 -6 V15", { "stroke-width": 2 });
        }
        el("rect", Object.assign({ x: X, y, width: W, height: h, rx: 20, fill: "none" }, S), svg);
        const t = txt(svg, X + W * v, y - 20, val, { "text-anchor": "middle", "font-family": MONO, "font-size": 44, "font-weight": 700 });
        return (k) => { const w = W * v * k; f.setAttribute("width", w); edge.setAttribute("d", w > 6 ? `M${X + w} ${y + 1} V${y + h - 1}` : ""); return X + w; };
      };
      const vals = [], a = track(190, "Opus 5.5", 0.46, "46%", SKY); vals.push(svg.lastChild);
      const b = track(410, "Opus 5.6", 0.754, "75.4%", MINT); vals.push(svg.lastChild);
      const m = glass(svg, 44, "#fff");
      restart(svg, api);
      return (t) => {
        see(hd, seg(t, 0.1, 0.6)); a(io(seg(t, 1.0, 3.0))); see(vals[0], seg(t, 3.0, 3.4));
        const k = io(seg(t, 3.9, 6.9)), x = b(k); see(vals[1], seg(t, 6.9, 7.3)); see(m, seg(t, 3.4, 3.8)); move(m, x, 456 + Math.sin(k * 18) * 12 * (1 - k));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Claude Opus 5.6", "for coding", "Anthropic, 21 Dec 2026");
      const x = 540, y = 142, w = 364, h = 270;
      box(svg, x, y, w, h, "#fff", 20);
      el("path", Object.assign({ d: `M${x} ${y + 52} V${y + 20} Q${x} ${y} ${x + 20} ${y} H${x + w - 20} Q${x + w} ${y} ${x + w} ${y + 20} V${y + 52} Z`, fill: SKY }, S), svg);
      [0, 1, 2].forEach((i) => el("circle", { cx: x + 32 + i * 26, cy: y + 26, r: 8, fill: SOFT, stroke: INK, "stroke-width": 2 }, svg));
      [[92, 150, LIL], [128, 226, INK], [164, 104, MINT]].forEach(([dy, l, c], i) => { ln(svg, `M${x + 32} ${y + dy - 8} l9 8 l-9 8`, { "stroke-width": 4 }); ln(svg, `M${x + 64} ${y + dy} h${l}`, { "stroke-width": 9, stroke: i === 1 ? MUTE : c }); });
      ln(svg, `M${x + 32} ${y + 204} l9 8 l-9 8`, { "stroke-width": 4 });
      const c = el("rect", { x: x + 58, y: y + 196, width: 18, height: 32, rx: 3, fill: INK }, svg);
      return (t) => c.setAttribute("opacity", t % 1 < 0.55 ? 1 : 0);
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
