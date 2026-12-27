/* Bright coded scenes for "Claude Opus 5.6 safeguards". Vanilla JS, no library.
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

  /* a gate: two posts, a striped bar */
  const gate = (p, w, h, fill = YEL) => {
    const g = el("g", {}, p); [-w / 2, w / 2].forEach((x) => { box(g, x - 11, -h, 22, h, PALE, 5); el("circle", Object.assign({ cx: x, cy: -h - 4, r: 11, fill: SOFT }, S), g); });
    [0.3, 0.68].forEach((k) => { const y = -h + h * k - 14; box(g, -w / 2 + 11, y, w - 22, 26, "#fff", 0); for (let x = -w / 2 + 20; x < w / 2 - 34; x += 36) el("path", { d: `M${x} ${y + 26} L${x + 13} ${y} H${x + 29} L${x + 16} ${y + 26} Z`, fill, stroke: INK, "stroke-width": 1.5 }, g); });
    return g;
  };

  /* ---- a request is stopped at the classifier and takes the lower road; the user is told ---- */
  SC.redirect = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      ln(svg, "M40 236 H556", { stroke: MUTE, "stroke-width": 2.5, "stroke-dasharray": "3 10" });
      const road = ln(svg, "M288 250 C292 400 330 446 462 446 M446 432 L464 446 L446 460", { "stroke-width": 5, "stroke-dasharray": "430", "stroke-dashoffset": 430 });
      box(svg, 560, 130, 200, 150, LIL, 20); txt(svg, 660, 252, "Opus 5.6", { "text-anchor": "middle", "font-size": 30, "font-weight": 700 }); bot(svg, 660, 188, 48, "#fff");
      box(svg, 476, 366, 284, 158, SKY, 20); bot(svg, 536, 450, 62, "#fff"); txt(svg, 582, 440, "earlier", { "font-size": 30, "font-weight": 700 }); txt(svg, 582, 476, "model", { "font-size": 30, "font-weight": 700 });
      const gt = el("g", {}, svg), gg = gate(gt, 122, 176); gg.setAttribute("transform", "translate(444 292)"); chip(gt, 444, 66, "classifier", { fill: YEL, size: 25 });
      const c = card(svg, 124, 82), tg = el("g", {}, svg);
      chip(tg, 230, 545, "notify the user", { fill: MINT, size: 26 }); ln(tg, "M352 545 H420 Q446 545 474 508", { "stroke-width": 3, "stroke-dasharray": "2 8" });
      restart(svg, api);
      const B = (k) => { const u = 1 - k, f = (a, b, d, e) => u * u * u * a + 3 * u * u * k * b + 3 * u * k * k * d + k * k * k * e; return [f(288, 292, 330, 470), f(236, 400, 446, 446)]; };
      return (t) => {
        const g = seg(t, 1.0, 1.6); gt.setAttribute("transform", `translate(0 ${-330 * (1 - bk(g))})`);
        const a = oc(seg(t, 0.2, 2.4)), k = io(seg(t, 3.6, 5.4)), shake = Math.sin(t * 40) * 5 * (seg(t, 2.4, 2.5) - seg(t, 2.8, 3.0));
        let [x, y] = B(k); if (k === 0) { x = lerp(-90, 288, a) + shake; y = 236; }
        const s = seg(t, 5.3, 5.9); c.at(x - 62, y - 41 - 0, 0); see(c.g, 1 - s);
        road.setAttribute("stroke-dashoffset", 430 * (1 - io(seg(t, 3.0, 3.7)))); see(road, seg(t, 3.0, 3.1));
        const n = seg(t, 6.0, 6.5); tg.setAttribute("transform", `translate(0 ${30 * (1 - bk(n))})`); see(tg, n * 2);
      };
    },
  };

  /* ---- four lanes out of one box; the last one ends ---- */
  SC.routes = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      const Y = [172, 276, 380, 484];
      const trunk = ln(svg, `M78 108 V${Y[3]} ${Y.map((y) => `M78 ${y} H112`).join(" ")}`, { "stroke-width": 4 });
      box(svg, 36, 36, 208, 74, LIL, 16); txt(svg, 140, 84, "Opus 5.6", { "text-anchor": "middle", "font-size": 31, "font-weight": 700 });
      const icon = [
        (g) => { ln(g, "M-7 -18 V-6 L-17 14 Q-19 19 -13 19 H13 Q19 19 17 14 L7 -6 V-18 M-11 -18 H11", { fill: "#fff" }); el("path", { d: "M-13 6 H13 L17 14 Q19 19 13 19 H-13 Q-19 19 -17 14 Z", fill: MINT, stroke: INK, "stroke-width": 2 }, g); },
        (g) => { el("circle", Object.assign({ cx: -9, cy: 0, r: 10, fill: YEL }, S), g); ln(g, "M1 0 H21 V9 M12 0 V7", { "stroke-width": 4 }); },
        (g) => { [6, 0, -6].forEach((d, i) => box(g, -14 + d, -18 - d / 2 + 3, 24, 32, [SKY, PALE, "#fff"][i], 4, { "stroke-width": 2 })); ln(g, "M-15 -4 h13 M-15 3 h9", { "stroke-width": 2 }); },
        (g) => { box(g, -20, -16, 40, 32, SKY, 5); el("circle", { cx: 9, cy: -6, r: 4.5, fill: YEL, stroke: INK, "stroke-width": 1.5 }, g); el("path", { d: "M-19 14 L-6 -3 L4 8 L10 3 L19 14 Z", fill: MINT, stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, g); },
      ];
      const lanes = [["Biology", "Opus 5", BLUE], ["Cryptography", "Opus 5.5", SKY], ["LLM pretraining", "Opus 5.5", SKY], ["Images", "blocked, no redirect", SOFT]].map(([a, b, f], i) => {
        const y = Y[i], end = i === 3; box(svg, 114, y - 36, 288, 72, "#fff", 14); icon[i](el("g", { transform: `translate(150 ${y})` }, svg)); txt(svg, 184, y + 9, a, { "font-size": 26, "font-weight": 700 });
        const x1 = end ? 494 : 540, p = ln(svg, `M408 ${y} H${x1}${end ? "" : ` M${x1 - 14} ${y - 12} L${x1} ${y} L${x1 - 14} ${y + 12}`}`, { "stroke-width": 4, "stroke-dasharray": 200 });
        const g = el("g", {}, svg); box(g, end ? 496 : 552, y - 36, end ? 268 : 212, 72, f, 14); if (end) ln(g, `M496 ${y - 46} V${y + 46}`, { "stroke-width": 8 });
        txt(g, end ? 634 : 658, y + 9, b, { "text-anchor": "middle", "font-size": end ? 23 : 28, "font-weight": 700 });
        return { p, g };
      });
      restart(svg, api);
      return (t) => lanes.forEach((l, i) => { const s = 0.8 + i * 1.7, k = io(seg(t, s, s + 0.9)), f = seg(t, s + 0.8, s + 1.2); l.p.setAttribute("stroke-dashoffset", 200 * (1 - k)); see(l.p, k * 20); see(l.g, f); l.g.setAttribute("transform", `translate(${-24 * (1 - oc(f))} 0)`); });
    },
  };

  /* ---- ceilings, not values: a pale range up to each dashed line, both on one scale ---- */
  SC.rates = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      const X = 270, U = 800, h = 50, Y = [128, 206, 300, 378, 456], V = [0.5, 0.5, 0.1, 0.1, 0.1];
      const bars = ["Cybersecurity", "Biology", "Cryptanalysis", "LLM pretraining", "Harmful images"].map((s, i) => {
        const l = txt(svg, X - 22, Y[i] + 34, s, { "text-anchor": "end", "font-size": 25, "font-weight": 600 });
        return { l, w: V[i] * U - 14, r: el("rect", { x: X, y: Y[i], width: 1, height: h, fill: i < 2 ? SKY : MINT }, svg), e: ln(svg, "") };
      });
      ln(svg, `M${X} 104 V530`, { "stroke-width": 4 });
      const cap = (v, y0, y1) => { const g = el("g", {}, svg); ln(g, `M${X + v * U} ${y0} V${y1}`, { "stroke-width": 3.5, "stroke-dasharray": "9 9" }); return g; };
      const c5 = cap(0.5, 96, 272), c1 = cap(0.1, 284, 524); chip(c5, X + 0.5 * U + 4, 70, "under 0.5%", { fill: YEL, size: 24, an: "e" }).g; chip(c1, X + 0.1 * U + 24, 403, "under 0.1%", { fill: YEL, size: 24, an: "s" });
      const foot = txt(svg, 400, 572, "sessions affected in testing, December 2026", { "text-anchor": "middle", "font-size": 23, "font-weight": 500, fill: MUTE });
      restart(svg, api);
      return (t) => {
        see(c5, seg(t, 0.8, 1.2)); see(c1, seg(t, 3.0, 3.4));
        bars.forEach((b, i) => { const s = i < 2 ? 1.3 + i * 0.8 : 3.5 + (i - 2) * 0.8, w = b.w * oc(seg(t, s, s + 0.9)), y = Y[i]; see(b.l, seg(t, 0.1 + i * 0.12, 0.5 + i * 0.12)); b.r.setAttribute("width", w); b.e.setAttribute("d", w > 2 ? `M${X} ${y} H${X + w} V${y + h} H${X}` : ""); });
        see(foot, seg(t, 6.2, 6.7));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Claude Opus 5.6", "safeguards", "Anthropic, 21 Dec 2026");
      ln(svg, "M622 380 H906"); gate(svg, 240, 210).setAttribute("transform", "translate(764 380)");
      ln(svg, "M536 220 C596 220 590 330 592 396 C594 446 640 460 700 460 M682 442 L702 460 L682 478", { "stroke-width": 7, stroke: INK });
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
