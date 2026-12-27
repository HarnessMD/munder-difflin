/* Bright coded scenes for "Claude Opus 5.6 vs Opus 5.5". Vanilla JS, no library.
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

  /* ---- four benchmarks, one shared scale from 0 to 100 ---- */
  SC.bars = {
    w: 800, h: 600, dur: 11, still: 10,
    build(svg, api) {
      const X = 300, U = 4.1;
      [[SKY, "Opus 5.5", 300], [MINT, "Opus 5.6", 460]].forEach(([c, s, x]) => { box(svg, x, 40, 26, 26, c, 7); txt(svg, x + 38, 61, s, { "font-size": 24, "font-weight": 700 }); });
      const rows = [["FrontierCode 2.0 Main", 47.3, 57.6], ["Terminal-Bench 4.1", 69.2, 73.0], ["AutomationBench 1.5", 27.0, 63.0], ["BenchCAD 2.1", 65.3, 91.4]].map(([s, a, b], i) => {
        const y = 100 + i * 110, l = txt(svg, X - 20, y + 51, s, { "text-anchor": "end", "font-size": 22, "font-weight": 600 });
        const bar = (v, yy, c) => ({ v, r: el("rect", Object.assign({ x: X, y: yy, width: 1, height: 38, rx: 7, fill: c }, S), svg), t: txt(svg, X + v * U + 12, yy + 28, v.toFixed(1) + "%", { "font-family": MONO, "font-size": 24, "font-weight": 700 }) });
        return { l, a: bar(a, y, SKY), b: bar(b, y + 44, MINT), s: 0.5 + i * 1.9 };
      });
      ln(svg, `M${X} 88 V536`);
      const foot = txt(svg, 400, 574, "Anthropic's figures, 21 Dec 2026", { "text-anchor": "middle", "font-size": 20, "font-weight": 500, fill: MUTE });
      restart(svg, api);
      const grow = (t, b, s) => { const k = oc(seg(t, s, s + 0.9)); b.r.setAttribute("width", Math.max(1, b.v * U * k)); see(b.r, k * 20); see(b.t, seg(t, s + 0.8, s + 1.1)); };
      return (t) => { rows.forEach((r) => { see(r.l, seg(t, r.s - 0.3, r.s)); grow(t, r.a, r.s); grow(t, r.b, r.s + 0.8); }); see(foot, seg(t, 8.4, 8.9)); };
    },
  };

  /* ---- a balance: one block tips it, the second one levels it ---- */
  SC.scales = {
    w: 800, h: 600, dur: 9, still: 8.4,
    build(svg, api) {
      const cx = 400, cy = 128, L = 226, drop = 218;
      el("path", Object.assign({ d: `M${cx - 14} ${cy} L${cx - 20} 486 H${cx + 20} L${cx + 14} ${cy} Z`, fill: PALE, "stroke-linejoin": "round" }, S), svg);
      box(svg, cx - 96, 486, 192, 26, PALE, 10);
      const pan = () => { const g = el("g", {}, svg); ln(g, `M0 0 L-104 ${drop} M0 0 L104 ${drop}`, { "stroke-width": 2 }); el("path", Object.assign({ d: `M-122 ${drop} H122 Q112 ${drop + 34} 0 ${drop + 34} T-122 ${drop} Z`, fill: SOFT, "stroke-linejoin": "round" }, S), g); return g; };
      const pans = [pan(), pan()];
      const block = (s, fill) => { const g = el("g", {}, svg); box(g, -86, -112, 172, 112, fill, 12); txt(g, 0, -66, s, { "text-anchor": "middle", "font-size": 30, "font-weight": 700 }); txt(g, 0, -28, "$4 and $20", { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 }); return g; };
      const bl = [block("Opus 5.5", SKY), block("Opus 5.6", MINT)];
      const beam = el("g", {}, svg); box(beam, -L - 12, -11, 2 * L + 24, 22, YEL, 11); [-L, L].forEach((x) => el("circle", { cx: x, cy: 0, r: 5, fill: INK }, beam));
      el("circle", Object.assign({ cx, cy, r: 19, fill: "#fff" }, S), svg); el("circle", { cx, cy, r: 6, fill: INK }, svg);
      const same = chip(svg, 400, 555, "same price, 22 Dec 2026", { fill: YEL, size: 23 }).g;
      restart(svg, api);
      const A = 0.24;
      return (t) => {
        const t1 = 1.5, t2 = 4.0;
        let a = t < t1 ? 0 : -A * (1 - Math.exp(-3.2 * (t - t1)) * Math.cos(6 * (t - t1)));
        if (t > t2) a = -A * Math.exp(-1.5 * (t - t2)) * Math.cos(4.6 * (t - t2));
        if (t > 7) a *= 1 - seg(t, 7, 7.4);
        beam.setAttribute("transform", `translate(${cx} ${cy}) rotate(${(a * 180) / Math.PI})`);
        [-1, 1].forEach((s, i) => {
          const x = cx + s * L * Math.cos(a), y = cy + s * L * Math.sin(a), h = i ? t2 : t1, f = seg(t, h - 0.6, h);
          move(pans[i], x, y); move(bl[i], x, lerp(-20, y + drop, f * f)); see(bl[i], f > 0 ? 1 : 0);
        });
        see(same, seg(t, 7.4, 7.9));
      };
    },
  };

  /* ---- three checks before the move ---- */
  SC.checklist = {
    w: 800, h: 600, dur: 8, still: 7.2,
    build(svg, api) {
      const b = el("g", {}, svg);
      box(b, 110, 62, 580, 508, PALE, 24); box(b, 138, 104, 524, 440, "#fff", 10);
      el("path", Object.assign({ d: "M312 84 V60 Q312 48 324 48 H366 Q372 22 400 22 T434 48 H476 Q488 48 488 60 V84 Q488 96 476 96 H324 Q312 96 312 84 Z", fill: BLUE, "stroke-linejoin": "round" }, S), b);
      el("circle", Object.assign({ cx: 400, cy: 50, r: 8, fill: "#fff" }, S), b);
      chip(b, 400, 156, "Opus 5.5 to Opus 5.6", { fill: YEL, size: 24 });
      const tk = ["data retention, 30 days", "earlier turns unchanged", "move traffic gradually"].map((s, i) => {
        const y = 256 + i * 108; if (i) ln(b, `M166 ${y - 54} H634`, { stroke: MUTE, "stroke-width": 1.5, "stroke-dasharray": "3 8" });
        const k = tickAt(b, 196, y, 26); txt(b, 242, y + 9, s, { "font-size": 27, "font-weight": 600 });
        const g = el("g", { transform: `translate(610 ${y})` }, b);
        if (i === 0) { box(g, -26, -22, 52, 48, "#fff", 8); el("path", Object.assign({ d: "M-26 -6 V-14 Q-26 -22 -18 -22 H18 Q26 -22 26 -14 V-6 Z", fill: SKY }, S), g); ln(g, "M-12 -28 V-17 M12 -28 V-17", { "stroke-width": 3.5 }); [[-13, 5], [0, 5], [13, 5], [-13, 16], [0, 16]].forEach(([x, z]) => el("circle", { cx: x, cy: z, r: 2.8, fill: INK }, g)); }
        if (i === 1) { box(g, -30, -26, 44, 24, LIL, 9); box(g, -12, 2, 44, 24, "#fff", 9); ln(g, "M-20 -14 H4 M-2 14 H20", { "stroke-width": 3 }); }
        if (i === 2) { [[-24, 12, SKY], [-6, 28, BLUE], [12, 46, MINT]].forEach(([x, h, c]) => box(g, x, 24 - h, 14, h, c, 3)); ln(g, "M-32 24 H34"); }
        return k;
      });
      restart(svg, api);
      return (t) => { b.setAttribute("transform", `translate(0 ${600 * (1 - oc(seg(t, 0.1, 1.0)))})`); tk.forEach((k, i) => k.set(seg(t, 1.8 + i * 1.2, 2.4 + i * 1.2))); };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Opus 5.6", "vs Opus 5.5", "Anthropic, 21 Dec 2026");
      [[470, 186, SKY, "Opus 5.5"], [718, 158, MINT, "Opus 5.6"]].forEach(([x, y, c, s]) => { box(svg, x, y, 176, 224, c, 20); txt(svg, x + 88, y + 122, s, { "text-anchor": "middle", "font-size": 34, "font-weight": 700 }); });
      ln(svg, "M660 284 H700 M686 268 L702 284 L686 300", { "stroke-width": 5 });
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
