/* Bright coded scenes for "Claude Sonnet 5.6 vs Opus 5.6". Vanilla JS, no library.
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

  /* ---- the size of each gap, on one 0 to 100 scale ---- */
  SC.gaps = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      const X = 60, U = 6.8;
      [[BLUE, "Opus 5.6", 246], [MINT, "Sonnet 5.6", 420]].forEach(([c, s, x]) => { el("circle", Object.assign({ cx: x, cy: 48, r: 12, fill: c }, S), svg); txt(svg, x + 24, 57, s, { "font-size": 25, "font-weight": 700 }); });
      const rows = [["FrontierCode 2.0", 57.6, 52.1], ["AutomationBench 1.5", 63.0, 50.0, "13 points"], ["BenchCAD 2.1", 91.4, 82.0], ["HealthBench Professional", 76.7, 76.1, "0.6 points"]].map(([s, o, n, tg], i) => {
        const y = 182 + i * 120, g = el("g", {}, svg);
        const l = txt(g, X, y - 42, s, { "font-size": 25, "font-weight": 700 }), base = ln(g, "", { stroke: MUTE, "stroke-width": 3 }), band = el("rect", { y: y - 9, height: 18, fill: YEL, stroke: INK, "stroke-width": 2 }, g);
        const dn = el("circle", Object.assign({ cy: y, r: 13, fill: MINT }, S), g), dp = el("circle", Object.assign({ cy: y, r: 13, fill: BLUE }, S), g);
        const m = { "font-family": MONO, "font-size": 24, "font-weight": 700 };
        const vn = txt(g, X + n * U - 24, y - 12, n.toFixed(1) + "%", Object.assign({ "text-anchor": "end" }, m)), vo = txt(g, X + o * U + (o > 88 ? 0 : 24), y - (o > 88 ? 26 : 12), o.toFixed(1) + "%", Object.assign({ "text-anchor": o > 88 ? "middle" : "start" }, m));
        const tag1 = tg ? chip(g, 740, y - 62, tg, { fill: YEL, an: "e", size: 22, h: 40 }).g : null;
        return { y, l, base, band, dn, dp, vn, vo, tag1, o, n };
      });
      restart(svg, api);
      return (t) => rows.forEach((r, i) => {
        const s = 0.3 + i * 1.1, k = oc(seg(t, s, s + 0.5)), m = oc(seg(t, s + 0.4, s + 1.4)), xo = X + r.o * U * m, xn = X + r.n * U * m, b = seg(t, s + 1.4, s + 1.7);
        see(r.l, k); r.base.setAttribute("d", k > 0 ? `M${X} ${r.y} H${X + 680 * k}` : "");
        r.dp.setAttribute("cx", xo); r.dn.setAttribute("cx", xn); see(r.dp, k * 3); see(r.dn, k * 3);
        r.band.setAttribute("x", xn); r.band.setAttribute("width", Math.max(0.1, (xo - xn) * b)); see(r.band, b * 4);
        see(r.vn, b); see(r.vo, b); if (r.tag1) see(r.tag1, seg(t, 5.8 + i * 0.25, 6.3 + i * 0.25));
      });
    },
  };

  /* ---- two lanes: Sonnet is ahead; fast mode makes Opus quicker, not first ---- */
  SC.lanes = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      box(svg, 24, 30, 752, 540, "#fff", 24); ln(svg, "M44 270 H756", { "stroke-width": 4, "stroke-dasharray": "22 18" });
      for (let r = 0; r < 24; r++) for (let c = 0; c < 2; c++) if ((r + c) % 2) el("rect", { x: 728 + c * 18, y: 48 + r * 21, width: 18, height: 21, fill: INK, opacity: 0.85 }, svg);
      el("rect", { x: 728, y: 48, width: 36, height: 504, fill: "none", stroke: INK, "stroke-width": 2 }, svg);
      const token = (s, sp, fill) => {
        const g = el("g", {}, svg), sl = ln(g, "", { stroke: MUTE, "stroke-width": 4 });
        el("path", Object.assign({ d: "M-104 34 V-14 Q-104 -34 -84 -34 H60 Q96 -32 104 8 V22 Q104 34 92 34 Z", fill, "stroke-linejoin": "round" }, S), g);
        [-62, 58].forEach((x) => { el("circle", Object.assign({ cx: x, cy: 36, r: 17, fill: "#fff" }, S), g); el("circle", { cx: x, cy: 36, r: 5, fill: INK }, g); });
        txt(g, -6, 10, s, { "text-anchor": "middle", "font-size": 27, "font-weight": 700 }); const c = chip(g, 0, -70, sp, { fill: SOFT, size: 23, h: 42 }); ln(g, "M0 -48 V-36");
        return { g, sl };
      };
      const a = token("Sonnet 5.6", "Fast", MINT), b = token("Opus 5.6", "Moderate", BLUE);
      const fm = el("g", {}, svg); chip(fm, 0, 100, "fast mode, up to 2.5x", { fill: YEL, size: 23, h: 46 });
      const pr = el("g", {}, svg); box(pr, 482, 378, 232, 86, "#fff", 12); ["$8 in, $40 out,", "Google Cloud only"].forEach((s, i) => txt(pr, 598, 412 + i * 34, s, { "text-anchor": "middle", "font-size": 24, "font-weight": 700 }));
      restart(svg, api);
      /* place at time t for a speed v0 that becomes v1 after t1 and eases out at the end */
      const run = (t, v0, v1, t1, t2) => { const u = Math.min(t, t2 + 0.8), e = u > t2 ? u - t2 - ((u - t2) * (u - t2)) / 1.6 : 0; return v0 * Math.min(u, t1) + v1 * Math.max(0, Math.min(u, t2) - t1) + v1 * e; };
      const lines = (k) => [-20, 0, 20].map((y, i) => `M${-122 - (i % 2) * 10} ${y} h${-30 * k}`).join(" ");
      return (t) => {
        const xa = 196 + run(t, 62, 62, 9, 6.2), xb = 196 + run(t, 14, 14 * 2.5, 4.4, 6.4), end = 1 - seg(t, 6.2, 6.9);
        move(a.g, xa, 176); move(b.g, xb, 424); a.sl.setAttribute("d", lines(1)); see(a.sl, end);
        b.sl.setAttribute("d", lines(t > 4.4 ? 1.3 : 0.35)); see(b.sl, end);
        const d = seg(t, 3.7, 4.3); fm.setAttribute("transform", `translate(${Math.max(xb, 186)} ${lerp(-560, 424, d * d)})`); see(fm, d > 0 ? 1 : 0);
        see(pr, seg(t, 7.2, 7.7));
      };
    },
  };

  /* ---- six jobs ride in and drop into the tray that suits them ---- */
  SC.sorter = {
    w: 800, h: 600, dur: 11, still: 10,
    build(svg, api) {
      const cards = [["Multihour coding agents", 0], ["Bug fixes", 1], ["Refactoring", 0], ["Data analysis", 1], ["Computer use", 0], ["Content creation", 1]];
      const TX = [208, 592], back = TX.map((cx, i) => box(svg, cx - 166, 286, 332, 274, [BLUE, MINT][i], 20));
      TX.forEach((cx) => box(svg, cx - 148, 304, 296, 190, "#fff", 10));
      ln(svg, "M370 138 L262 262 M430 138 L538 262", { "stroke-width": 5 }); ln(svg, "M400 168 L352 262 M400 168 L448 262", { "stroke-width": 5 });
      ln(svg, "M30 134 H362 M438 134 H474", { "stroke-width": 6 }); const wheels = [54, 114, 174, 234, 294, 338].map((x) => { const g = el("g", {}, svg); el("circle", Object.assign({ r: 11, fill: SOFT }, S), g); ln(g, "M-7 0 H7"); return { g, x }; });
      const n = [0, 0], cs = cards.map(([s, side], i) => { const g = el("g", {}, svg), k = n[side]++; box(g, -141, -26, 282, 52, "#fff", 10); txt(g, 0, 8, s, { "text-anchor": "middle", "font-size": 21.5, "font-weight": 700 }); return { g, x: TX[side], y: 464 - k * 60, s: 0.3 + i * 1.3 }; });
      TX.forEach((cx, i) => txt(svg, cx, 538, ["Opus 5.6", "Sonnet 5.6"][i], { "text-anchor": "middle", "font-size": 30, "font-weight": 700 }));
      restart(svg, api);
      return (t) => {
        wheels.forEach((w) => move(w.g, w.x, 150, t < 8 ? t * 220 : 0));
        cs.forEach((c) => { const a = seg(t, c.s, c.s + 1.0), d = seg(t, c.s + 1.0, c.s + 1.65), q = d * d, y0 = 104; const side = Math.sign(c.x - 400); move(c.g, d > 0 ? lerp(400, c.x, oc(d)) : lerp(-150, 400, a), lerp(y0, c.y, q), side * 10 * Math.sin(Math.PI * d)); see(c.g, a > 0 ? 1 : 0); });
      };
    },
  };

  /* ---- title card, 16 by 9: ten coins against five ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Sonnet 5.6", "vs Opus 5.6", "Anthropic, 21 Dec 2026");
      [[592, 10, BLUE, "Opus 5.6, $4 / $20"], [818, 5, MINT, "Sonnet 5.6, $2 / $10"]].forEach(([cx, n, c, s]) => {
        for (let i = 0; i < n; i++) { const y = 392 - i * 28; el("path", Object.assign({ d: `M${cx - 74} ${y - 28} V${y} A74 20 0 0 0 ${cx + 74} ${y} V${y - 28} Z`, fill: c }, S), svg); el("ellipse", Object.assign({ cx, cy: y - 28, rx: 74, ry: 20, fill: i === n - 1 ? "#fff" : c }, S), svg); if (i === n - 1) el("ellipse", { cx, cy: y - 28, rx: 52, ry: 12, fill: c, stroke: INK, "stroke-width": 2 }, svg); }
        chip(svg, cx, 452, s, { size: 19, h: 42 });
      });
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
