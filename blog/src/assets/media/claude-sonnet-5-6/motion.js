/* Bright coded scenes for "Claude Sonnet 5.6". Vanilla JS, no library.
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

  /* ---- a 540 page audit read twice; 17 flag places on the stack edge: 16 flagged is 94%, 11 is 65% ---- */
  SC.audit = {
    w: 800, h: 600, dur: 12, still: 11,
    build(svg, api) {
      const x = 104, w = 250, y0 = 118, y1 = 526, N = 17, step = (y1 - y0) / N;
      const stack = el("g", {}, svg);
      for (let i = 33; i >= 0; i--) box(stack, x + [0, 3, -3, 2, -1][i % 5], y0 + i * 12, w, 12, i % 2 ? SOFT : "#fff", 3, { "stroke-width": 1.8 });
      ln(stack, `M${x - 40} ${y1 + 2} H${x + w + 40}`);
      const lab = txt(svg, x + w / 2, 92, "540 pages", { "text-anchor": "middle", "font-size": 26, "font-weight": 700 });
      const flags = (side, fill, miss) => Array.from({ length: N }, (_, i) => {
        const y = y0 + step * (i + 0.5), a = side > 0 ? x + w + 2 : x - 2, g = el("g", {}, svg);
        el("path", { d: `M${a} ${y - 8} H${a + side * 34} L${a + side * 25} ${y} L${a + side * 34} ${y + 8} H${a} Z`, fill, stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, g);
        return { g, y, on: !miss.includes(i) };
      });
      const f1 = flags(1, MINT, [11]), f2 = flags(-1, SKY, [2, 5, 8, 11, 12, 15]);
      const side = (y, name, fill, small) => {
        const g = el("g", {}, svg), m = glass(g, 20, fill); move(m, 470, y - 16);
        txt(g, 520, y, name, { "font-size": 30, "font-weight": 700 });
        const n = txt(g, 446, y + 88, "0%", { "font-family": MONO, "font-size": 74, "font-weight": 700 });
        if (small) txt(g, 449, y + 124, small, { "font-size": 22, "font-weight": 500, fill: MUTE });
        return { g, n };
      };
      const a = side(170, "Sonnet 5.6", MINT, "of planted errors found"), b = side(400, "Sonnet 5.5", SKY, "");
      const g1 = glass(svg, 52, MINT), g2 = glass(svg, 52, SKY);
      restart(svg, api);
      const sweep = (t, t0, t1, g, fs, c, top) => {
        const k = seg(t, t0, t1), y = lerp(y0 - 10, y1 - 6, k), out = seg(t, t1 + 0.1, t1 + 0.6), inn = seg(t, t0 - 0.5, t0);
        move(g, x + w / 2 + Math.sin(k * 20) * 62 * (k > 0 && k < 1 ? 1 : 0) + out * 40, y - 60 * (1 - inn)); see(g, inn - out);
        const hit = fs.filter((f) => f.on), n = hit.filter((f) => k > 0 && f.y < y + 2).length;
        fs.forEach((f) => { const q = f.on && k > 0 ? oc(seg(y, f.y - 2, f.y + 14)) : 0; see(f.g, q * 3); });
        c.n.textContent = Math.round((top * n) / hit.length) + "%"; see(c.g, seg(t, t0 - 0.5, t0));
      };
      return (t) => {
        const k = oc(seg(t, 0, 0.8)); stack.setAttribute("transform", `translate(${-420 * (1 - k)} 0)`); see(lab, seg(t, 0.7, 1.1));
        sweep(t, 1.7, 5.4, g1, f1, a, 94); sweep(t, 6.5, 10.0, g2, f2, b, 65);
      };
    },
  };

  /* ---- same price a token; the default run uses a little more; Low effort brings the bill down ---- */
  SC.meter = {
    w: 800, h: 600, dur: 11, still: 10,
    build(svg, api) {
      const ptag = (cx, name, fill) => {
        const g = el("g", {}, svg), x = cx - 130, y = 46, w = 260, h = 122;
        el("path", Object.assign({ d: `M${x + 34} ${y} H${x + w - 14} Q${x + w} ${y} ${x + w} ${y + 14} V${y + h - 14} Q${x + w} ${y + h} ${x + w - 14} ${y + h} H${x + 34} L${x} ${y + h / 2} Z`, fill, "stroke-linejoin": "round" }, S), g);
        el("circle", Object.assign({ cx: x + 34, cy: y + h / 2, r: 9, fill: "#fff" }, S), g);
        ln(g, `M${x + 34} ${y + h / 2} C${x - 4} ${y + h / 2 - 8} ${x - 16} ${y + 10} ${x - 30} ${y + 22}`);
        txt(g, cx + 20, y + 50, name, { "text-anchor": "middle", "font-size": 28, "font-weight": 700 });
        txt(g, cx + 20, y + 90, "$2 and $10", { "text-anchor": "middle", "font-family": MONO, "font-size": 25, "font-weight": 700 });
        return g;
      };
      const tL = ptag(222, "Sonnet 5.5", SKY), tR = ptag(588, "Sonnet 5.6", MINT);
      const same = txt(svg, 400, 216, "same price per token", { "text-anchor": "middle", "font-size": 24, "font-weight": 600 });
      const X = 60, W = 500, Y = 352, mark = X + W * 0.6, full = 0.66 * W, low = 0.36 * W, m = el("g", {}, svg);
      txt(m, X, 326, "Claude Code, default effort", { "font-size": 21, "font-weight": 600 });
      box(m, X, Y, W, 54, SOFT, 14);
      const ghost = el("rect", { x: X, y: Y, width: full, height: 54, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 2, "stroke-dasharray": "6 7", opacity: 0 }, m);
      const fill = el("rect", Object.assign({ x: X, y: Y, width: 1, height: 54, rx: 14, fill: YEL }, S), m);
      ln(m, `M${mark} ${Y - 14} V${Y + 68}`, { "stroke-width": 3, "stroke-dasharray": "2 8" });
      const more = chip(svg, X + W, 316, "about 10% more", { fill: YEL, an: "e", size: 20 }).g;
      /* the dial */
      const dx = 668, dy = 420, d = el("g", {}, svg);
      el("circle", Object.assign({ cx: dx, cy: dy, r: 52, fill: "#fff" }, S), d);
      ln(d, `M${dx - 46} ${dy - 46} l-9 -9 M${dx + 46} ${dy - 46} l9 -9`, { "stroke-width": 4 });
      const nd = ln(d, `M${dx} ${dy} V${dy - 34}`, { "stroke-width": 7 }); el("circle", { cx: dx, cy: dy, r: 8, fill: INK }, d);
      const lo = txt(d, dx - 60, dy - 66, "Low", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      const me = txt(d, dx + 60, dy - 66, "Medium", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      const less = chip(svg, X, 470, "Low effort, lower cost", { fill: MINT, an: "s", size: 23 }).g;
      restart(svg, api);
      return (t) => {
        [[tL, 0.1], [tR, 0.6]].forEach(([g, s]) => { const k = seg(t, s, s + 0.6); g.setAttribute("transform", `translate(0 ${-200 * (1 - bk(k))})`); });
        see(same, seg(t, 1.5, 1.9)); see(m, seg(t, 2.2, 2.7)); see(d, seg(t, 2.2, 2.7));
        const g = io(seg(t, 2.9, 4.7)), dr = io(seg(t, 6.9, 8.3)), tw = io(seg(t, 6.2, 7.0));
        fill.setAttribute("width", Math.max(28, lerp(full * g, low, dr))); fill.setAttribute("fill", dr > 0.5 ? MINT : YEL); see(fill, g * 9);
        see(ghost, dr > 0 ? 1 : 0); see(more, seg(t, 4.8, 5.2)); see(less, seg(t, 8.4, 8.9));
        nd.setAttribute("transform", `rotate(${lerp(45, -45, tw)} ${dx} ${dy})`);
        lo.setAttribute("fill", tw > 0.5 ? INK : MUTE); me.setAttribute("fill", tw > 0.5 ? MUTE : INK);
      };
    },
  };

  /* ---- three doors, three ways in ---- */
  SC.doors = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      ln(svg, "M30 520 H770");
      const ds = [["Free plan", MINT, ["default", "model on", "claude.ai"]], ["Paid plans", BLUE, ["up to 2x usage,", "21 Dec", "to 3 Jan"]], ["API", LIL, ["claude-sonnet-5-6"]]].map(([name, c, lines], i) => {
        const x = 64 + i * 238, w = 196, y = 150, h = 370, g = el("g", {}, svg);
        txt(g, x + w / 2, 112, name, { "text-anchor": "middle", "font-size": 30, "font-weight": 700 });
        box(g, x - 9, y - 9, w + 18, h + 9, c, 8); el("rect", Object.assign({ x, y, width: w, height: h, fill: SOFT }, S), g);
        const id = `s56-d${i}`; el("rect", { x: x + 1, y: y + 1, width: w - 2, height: h - 2 }, el("clipPath", { id }, g));
        const cg = el("g", {}, el("g", { "clip-path": `url(#${id})` }, g)), one = lines.length === 1;
        const ch = one ? 74 : 150, cy = y + 120 - (one ? -38 : 0);
        box(cg, x + 6, cy, w - 12, ch, "#fff", 10);
        lines.forEach((s, j) => txt(cg, x + w / 2, cy + (one ? 44 : 46 + j * 34), s, { "text-anchor": "middle", "font-size": one ? 16.5 : 21.5, "font-weight": 700, "font-family": one ? MONO : SANS }));
        const leafd = el("path", Object.assign({ fill: "#fff", "stroke-linejoin": "round" }, S), g), knob = el("circle", Object.assign({ r: 7, fill: YEL }, S), g);
        const panel = ln(g, "", { "stroke-width": 2 });
        return { x, y, w, h, cg, leafd, knob, panel };
      });
      restart(svg, api);
      return (t) => ds.forEach((d, i) => {
        const s = 0.7 + i * 1.5, k = io(seg(t, s, s + 0.9)), th = k * 1.78, c = Math.cos(th), sn = Math.sin(th);
        /* the leaf turns on its left edge; its free edge grows a little as it comes forward */
        const P = (u, v) => [d.x + d.w * c * u * (c < 0 ? 0.8 : 1), d.y + d.h * v + (v - 0.55) * 52 * sn * u], q = (u, v) => P(u, v).map((n) => n.toFixed(1)).join(" ");
        d.leafd.setAttribute("d", `M${q(0, 0)} L${q(1, 0)} L${q(1, 1)} L${q(0, 1)} Z`);
        d.panel.setAttribute("d", `M${q(0.18, 0.08)} L${q(0.82, 0.08)} L${q(0.82, 0.44)} L${q(0.18, 0.44)} Z M${q(0.18, 0.56)} L${q(0.82, 0.56)} L${q(0.82, 0.92)} L${q(0.18, 0.92)} Z`);
        const n = P(0.9, 0.5); d.knob.setAttribute("cx", n[0]); d.knob.setAttribute("cy", n[1]);
        d.cg.setAttribute("transform", `translate(0 ${330 * (1 - oc(seg(t, s + 0.5, s + 1.2)))})`);
      });
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Claude", "Sonnet 5.6", "Anthropic, 21 Dec 2026");
      const x = 672, y = 292, r = 138;
      box(svg, x - 17, y - r - 44, 34, 40, SOFT, 6); box(svg, x - 33, y - r - 66, 66, 28, YEL, 10);
      const b = el("g", { transform: `rotate(42 ${x} ${y})` }, svg); box(b, x - 13, y - r - 32, 26, 36, SOFT, 6);
      el("circle", Object.assign({ cx: x, cy: y, r, fill: MINT }, S), svg); el("circle", Object.assign({ cx: x, cy: y, r: r - 24, fill: "#fff" }, S), svg);
      for (let i = 0; i < 12; i++) ln(svg, `M${x} ${y - r + 34} v${i % 3 ? 9 : 17}`, { "stroke-width": i % 3 ? 3 : 5, transform: `rotate(${i * 30} ${x} ${y})` });
      el("path", { d: `M${x} ${y} V${y - 74} A74 74 0 0 1 ${x + 74 * Math.sin(1.1)} ${y - 74 * Math.cos(1.1)} Z`, fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, svg);
      el("circle", { cx: x, cy: y, r: 10, fill: INK }, svg);
      ln(svg, `M${x + 118} ${y + 72} Q${x + 150} ${y + 84} ${x + 156} ${y + 116}`);
      const g = el("g", { transform: `rotate(8 ${x + 156} ${y + 110})` }, svg);
      el("path", Object.assign({ d: `M${x + 156} ${y + 100} L${x + 184} ${y + 124} H${x + 212} Q${x + 220} ${y + 124} ${x + 220} ${y + 132} V${y + 180} Q${x + 220} ${y + 188} ${x + 212} ${y + 188} H${x + 100} Q${x + 92} ${y + 188} ${x + 92} ${y + 180} V${y + 132} Q${x + 92} ${y + 124} ${x + 100} ${y + 124} H${x + 128} Z`, fill: "#fff", "stroke-linejoin": "round" }, S), g);
      el("circle", Object.assign({ cx: x + 156, cy: y + 118, r: 5, fill: "#fff" }, S), g);
      txt(g, x + 156, y + 168, "Fast", { "text-anchor": "middle", "font-size": 34, "font-weight": 700 });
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
