/* Bright coded scenes for "Claude Opus 5.6 in Munder Difflin". Vanilla JS, no library.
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

  /* ---- the catalog file gains two rows and the app picks them up ---- */
  SC.refresh = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      const f = el("g", {}, svg); el("path", Object.assign({ d: "M52 96 H268 L332 160 V508 Q332 520 320 520 H52 Q40 520 40 508 V108 Q40 96 52 96 Z", fill: "#fff", "stroke-linejoin": "round" }, S), f); el("path", Object.assign({ d: "M268 96 V148 Q268 160 280 160 H332 Z", fill: SKY, "stroke-linejoin": "round" }, S), f);
      txt(f, 60, 206, "model-catalog.json", { "font-family": MONO, "font-size": 23, "font-weight": 700 }); ln(f, "M60 228 H312", { "stroke-width": 2 });
      [262, 298].forEach((y, i) => ln(f, `M62 ${y} h${[170, 130][i]}`, { stroke: MUTE, "stroke-width": 8, opacity: 0.45 }));
      const row = (p, x, y, w, s, c) => { const g = el("g", {}, p); box(g, x, y, w, 62, c, 12); txt(g, x + 20, y + 41, s, { "font-size": 28, "font-weight": 700 }); return g; };
      const r1 = row(svg, 58, 340, 256, "Opus 5.6", BLUE), r2 = row(svg, 58, 416, 256, "Sonnet 5.6", MINT);
      const ar = ln(svg, "M350 396 C380 396 390 372 428 372 M412 356 L430 372 L412 388", { "stroke-width": 5, "stroke-dasharray": 170 });
      const cg = el("g", {}, svg); el("circle", Object.assign({ cx: 506, cy: 106, r: 56, fill: "#fff" }, S), cg); for (let i = 0; i < 12; i++) ln(cg, `M506 ${58} v${i % 3 ? 5 : 10}`, { "stroke-width": i % 3 ? 2 : 4, transform: `rotate(${i * 30} 506 106)` });
      const arc = el("path", { fill: YEL }, cg), hr = ln(cg, "M506 106 V74", { "stroke-width": 7 }), mn = ln(cg, "M506 106 V64", { "stroke-width": 3 }); el("circle", { cx: 506, cy: 106, r: 6, fill: INK }, cg);
      cg.insertBefore(arc, cg.children[1]); const cl6 = txt(svg, 582, 115, "within 6 hours", { "font-size": 27, "font-weight": 700 });
      box(svg, 452, 236, 304, 264, INK, 18); box(svg, 466, 250, 276, 236, "#fff", 8); el("path", Object.assign({ d: "M424 502 H784 L772 526 Q770 530 764 530 H444 Q438 530 436 526 Z", fill: SOFT, "stroke-linejoin": "round" }, S), svg);
      box(svg, 482, 266, 244, 50, SOFT, 10); ln(svg, "M500 291 h90", { stroke: MUTE, "stroke-width": 8, opacity: 0.45 }); ln(svg, "M692 285 l9 10 l9 -10", { "stroke-width": 4 });
      const q1 = row(svg, 482, 330, 244, "Opus 5.6", BLUE), q2 = row(svg, 482, 404, 244, "Sonnet 5.6", MINT);
      const fly = [BLUE, MINT].map((c) => box(svg, -26, -13, 52, 26, c, 7));
      restart(svg, api);
      return (t) => {
        see(f, seg(t, 0, 0.5)); [[r1, 1.0], [r2, 1.7]].forEach(([g, s]) => { const k = seg(t, s, s + 0.5); g.setAttribute("transform", `translate(${-60 * (1 - bk(k))} 0)`); see(g, k * 2); });
        const h = io(seg(t, 2.8, 5.6)), a = Math.PI * h; hr.setAttribute("transform", `rotate(${180 * h} 506 106)`); mn.setAttribute("transform", `rotate(${2160 * h} 506 106)`);
        arc.setAttribute("d", h > 0.01 ? `M506 106 V66 A40 40 0 0 1 ${506 + 40 * Math.sin(a)} ${106 - 40 * Math.cos(a)} Z` : ""); see(cl6, seg(t, 2.6, 3.0));
        const d = io(seg(t, 3.0, 4.2)); ar.setAttribute("stroke-dashoffset", 170 * (1 - d)); see(ar, d * 30);
        fly.forEach((n, i) => { const k = io(seg(t, 4.6 + i * 0.7, 5.6 + i * 0.7)); move(n, lerp(338, 456, k), lerp(396, i ? 380 : 372, k)); see(n, k > 0 && k < 1 ? 1 : 0); });
        [[q1, 5.6], [q2, 6.3]].forEach(([g, s]) => { const k = seg(t, s, s + 0.4); see(g, k); g.setAttribute("transform", `translate(0 ${-14 * (1 - oc(k))})`); });
      };
    },
  };

  /* ---- the two places a model is picked: one agent, or the default for all ---- */
  SC.pickers = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      const panel = (x, s, c) => { const g = el("g", {}, svg); box(g, x, 36, 366, 528, "#fff", 22); el("path", Object.assign({ d: `M${x} 108 V58 Q${x} 36 ${x + 22} 36 H${x + 344} Q${x + 366} 36 ${x + 366} 58 V108 Z`, fill: c }, S), g); txt(g, x + 24, 81, s, { "font-size": 24, "font-weight": 700 }); return g; };
      const grey = (g, x, y, l) => ln(g, `M${x} ${y} h${l}`, { stroke: MUTE, "stroke-width": 8, opacity: 0.4 }), car = (g, x, y) => ln(g, `M${x - 9} ${y - 5} l9 10 l9 -10`, { "stroke-width": 4 });
      const a = panel(24, "Add agent", SKY), b = panel(410, "Settings · Agents & Models", LIL);
      bot(a, 86, 184, 66, YEL); grey(a, 142, 160, 150); grey(a, 142, 190, 100);
      txt(a, 50, 268, "Model", { "font-size": 26, "font-weight": 700 }); box(a, 50, 284, 314, 66, "#fff", 12); const g0 = grey(a, 74, 317, 110), v0 = txt(a, 74, 327, "Opus 5.6", { "font-size": 28, "font-weight": 700 }); car(a, 334, 317);
      const m = el("g", { "clip-path": "url(#o56i-m)" }, svg), cr = el("rect", { x: 44, y: 354, width: 326, height: 0 }, el("clipPath", { id: "o56i-m" }, svg)); box(m, 50, 360, 314, 180, "#fff", 12);
      const hi = box(m, 60, 370, 294, 62, MINT, 9); txt(m, 78, 411, "Opus 5.6", { "font-size": 28, "font-weight": 700 }); grey(m, 80, 460, 130); grey(m, 80, 506, 100); const tk = tickAt(m, 326, 401, 16);
      [[160, 180], [196, 230]].forEach(([y, l]) => grey(b, 436, y, l));
      txt(b, 436, 268, "Default agent model", { "font-size": 26, "font-weight": 700 }); box(b, 436, 284, 314, 66, "#fff", 12); const hb = box(b, 436, 284, 314, 66, MINT, 12), g1 = grey(b, 460, 317, 110), v1 = txt(b, 460, 327, "Opus 5.6", { "font-size": 28, "font-weight": 700 }); car(b, 730, 317);
      const dc = el("g", {}, b); chip(dc, 0, 0, "· default", { fill: YEL, size: 20, h: 38, pad: 13 }); [[410, 250], [446, 190], [500, 270]].forEach(([y, l]) => grey(b, 436, y, l));
      restart(svg, api);
      return (t) => {
        see(a, seg(t, 0, 0.5)); see(b, seg(t, 0.3, 0.8)); cr.setAttribute("height", 192 * oc(seg(t, 1.2, 2.0))); const k = seg(t, 2.4, 2.8); see(hi, k); see(tk.g, seg(t, 2.8, 3.0)); tk.set(seg(t, 2.9, 3.3));
        const q = seg(t, 3.2, 3.6); see(v0, q); g0.setAttribute("opacity", 0.4 * (1 - q)); const r = seg(t, 4.5, 5.0); see(v1, r); see(hb, r); g1.setAttribute("opacity", 0.4 * (1 - r));
        const d = seg(t, 5.3, 5.8); move(dc, 648, 317, 0, Math.max(0.01, bk(d))); see(dc, d * 4);
      };
    },
  };

  /* ---- three desks, three badges ---- */
  SC.team = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      const l = ln(svg, "M400 262 V292 M196 330 V306 Q196 292 210 292 H590 Q604 292 604 306 V330", { stroke: MUTE, "stroke-width": 3, "stroke-dasharray": "3 10" });
      const ds = [["Orchestrator", "Opus 5.6", 400, 252, BLUE, YEL], ["Researcher", "Opus 5.6", 196, 560, BLUE, SKY], ["Reviewer", "Sonnet 5.6", 604, 560, MINT, LIL]].map(([n, m, cx, y, c, f]) => {
        const g = el("g", {}, svg); bot(g, cx - 62, y - 106, 76, f);
        box(g, cx + 14, y - 152, 108, 72, INK, 8); box(g, cx + 21, y - 145, 94, 58, "#fff", 4); ln(g, `M${cx + 32} ${y - 128} h52 M${cx + 32} ${y - 114} h68 M${cx + 32} ${y - 100} h38`, { stroke: MUTE, "stroke-width": 4 }); ln(g, `M${cx + 68} ${y - 80} v12`, { "stroke-width": 8 });
        box(g, cx - 148, y - 70, 296, 18, PALE, 6); box(g, cx - 132, y - 52, 264, 52, "#fff", 6); txt(g, cx, y - 16, n, { "text-anchor": "middle", "font-size": 27, "font-weight": 700 });
        const b = el("g", {}, svg); chip(b, 0, 0, m, { fill: c, size: 25, h: 48 }); return { g, b, bx: cx + 68, by: y - 184 };
      });
      restart(svg, api);
      return (t) => { ds.forEach((d, i) => { const s = 0.3 + i * 1.9, k = seg(t, s, s + 0.6), b = seg(t, s + 0.9, s + 1.4); d.g.setAttribute("transform", `translate(0 ${36 * (1 - bk(k))})`); see(d.g, k * 2); move(d.b, d.bx, d.by, 0, Math.max(0.01, bk(b))); see(d.b, b * 4); }); see(l, seg(t, 1.9, 2.4)); };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Opus 5.6 in", "Munder Difflin", "Anthropic, 21 Dec 2026");
      box(svg, 556, 90, 340, 76, "#fff", 16); ln(svg, "M584 128 h120", { stroke: MUTE, "stroke-width": 9, opacity: 0.5 }); ln(svg, "M846 122 l11 12 l11 -12", { "stroke-width": 5 });
      box(svg, 556, 182, 340, 270, "#fff", 16); box(svg, 570, 196, 312, 84, MINT, 12); txt(svg, 594, 250, "Opus 5.6", { "font-size": 36, "font-weight": 700 }); tickAt(svg, 842, 238, 22).set(1);
      [[318, 170], [366, 130], [414, 190]].forEach(([y, w]) => ln(svg, `M596 ${y} h${w}`, { stroke: MUTE, "stroke-width": 9, opacity: 0.5 }));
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
