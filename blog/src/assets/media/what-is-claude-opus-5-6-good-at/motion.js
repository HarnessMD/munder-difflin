/* Bright coded scenes for "What Claude Opus 5.6 is good at". Vanilla JS, no library.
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

  /* ---- three receipts print from three slots, one after another, each sliding up a little ---- */
  SC.receipts = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      const Y = 492, H = 372, W = 236;
      const R = [["Klarna", ["about a third", "of the false or", "unsupported", "claims"], 0], ["AlphaSense", ["2.6x", "the documents"], 1], ["Legora", ["the hardest", "legal work"], 0]].map(([name, lines, big], i) => {
        const cx = 140 + i * 260, x = cx - W / 2, id = `o56r-${i}`;
        el("rect", { x: x - 10, y: 0, width: W + 20, height: Y + 4 }, el("clipPath", { id }, svg));
        const g = el("g", { "clip-path": `url(#${id})` }, svg), p = el("g", {}, g), top = Y - H, n = 8, z = W / n;
        el("path", Object.assign({ d: `M${x} ${Y + 10} V${top + 12} ${`l${z / 2} -12 l${z / 2} 12 `.repeat(n)}V${Y + 10} Z`, fill: "#fff", "stroke-linejoin": "round" }, S), p);
        txt(p, cx, top + 70, name, { "text-anchor": "middle", "font-size": 30, "font-weight": 700 });
        ln(p, `M${x + 20} ${top + 102} H${x + W - 20}`, { "stroke-dasharray": "6 8" });
        box(p, x + 16, top + 126, W - 32, 190, i === 1 ? MINT : PALE, 10);
        const lh = big ? [0, 52] : [0, 34, 68, 102], y0 = top + 126 + (190 - (big ? 92 : lines.length * 34 - 10)) / 2 + (big ? 46 : 20);
        lines.forEach((s, j) => txt(p, cx, y0 + lh[j], s, big && j === 0 ? { "text-anchor": "middle", "font-family": MONO, "font-size": 48, "font-weight": 700 } : { "text-anchor": "middle", "font-size": 23, "font-weight": 600 }));
        return { p, a: 0.5 + i * 2.2 };
      });
      box(svg, 22, Y - 4, 756, 92, BLUE, 18);
      [0, 1, 2].forEach((i) => box(svg, 140 + i * 260 - W / 2 - 8, Y - 2, W + 16, 12, INK, 5));
      [0, 1, 2].forEach((i) => el("circle", Object.assign({ cx: 140 + i * 260, cy: Y + 50, r: 12, fill: YEL }, S), svg));
      restart(svg, api);
      return (t) => R.forEach((r, i) => {
        const k = io(seg(t, r.a, r.a + 1.5)), up = oc(seg(t, r.a + 1.7, r.a + 2.1));
        r.p.setAttribute("transform", `translate(0 ${H * (1 - k) - 22 * up})`);
      });
    },
  };

  /* ---- a pixel cursor drags big jigsaw pieces into the frame; five runs tick for Opus 5.6, none for Opus 5.5 ---- */
  SC.jigsaw = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      const s = 80, BX = 74, BY = 70, defs = el("defs", {}, svg), pic = el("g", { id: "o56g-pic" }, defs), pg = el("g", { transform: "scale(2)" }, pic);
      el("rect", { x: -20, y: -20, width: 160, height: 160, fill: SKY }, pg);
      el("circle", { cx: 86, cy: 36, r: 19, fill: YEL, stroke: INK, "stroke-width": 1.4 }, pg);
      el("path", { d: "M-20 92 L34 40 L74 84 L100 62 L150 108 V140 H-20 Z", fill: LIL, stroke: INK, "stroke-width": 1.4, "stroke-linejoin": "round" }, pg);
      el("path", { d: "M-20 100 Q30 78 66 96 T150 92 V150 H-20 Z", fill: MINT, stroke: INK, "stroke-width": 1.4 }, pg);
      box(svg, BX - 12, BY - 12, 3 * s + 24, 3 * s + 24, SOFT, 14);
      const order = [6, 7, 8, 3, 4, 5, 0, 1, 2], step = 0.62, A = (j) => 0.6 + j * step;
      const pile = order.map((n, j) => [44 + (j % 5) * 76 + (j >= 5 ? 38 : 0), j < 5 ? 418 : 500]);
      const P = order.map((n, j) => {
        const d = jig(n % 3, Math.floor(n / 3), s, 3); el("path", { d }, el("clipPath", { id: `o56g-c${n}` }, defs));
        const q = el("g", {}, svg), c = el("g", { "clip-path": `url(#o56g-c${n})` }, q); el("use", { href: "#o56g-pic" }, c); ln(q, d, { "stroke-width": 2.5 });
        return { q, lx: (n % 3) * s, ly: Math.floor(n / 3) * s, hx: BX + (n % 3) * s, hy: BY + Math.floor(n / 3) * s, px: pile[j][0], py: pile[j][1] };
      });
      const pos = (p, j, t) => { const k = io(seg(t, A(j), A(j) + 0.38)); return [lerp(p.px, p.hx, k), lerp(p.py, p.hy, k), lerp(0.6, 1, k)]; };
      /* the cursor, drawn as pixels */
      const cur = el("g", {}, svg);
      ["#", "##", "#.#", "#..#", "#...#", "#....#", "#.....#", "#......#", "#...####", "#.#.#", "##..#", "#...#", "....##"].forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== " ") el("rect", { x: i * 4, y: j * 4, width: 4.4, height: 4.4, fill: r[i] === "#" ? INK : "#fff" }, cur); });
      /* the runs, small on the right */
      txt(svg, 452, 190, "Opus 5.6", { "font-size": 26, "font-weight": 700 }); txt(svg, 452, 370, "Opus 5.5", { "font-size": 26, "font-weight": 700 });
      const runs = (y) => [0, 1, 2, 3, 4].map((i) => { const g = el("g", { transform: `translate(${458 + i * 66} ${y})` }, svg); box(g, 0, 0, 52, 52, SOFT, 10); return g; });
      const r1 = runs(210), ticks = r1.map((g) => tickAt(g, 26, 26, 16)); runs(390);
      const tg = chip(svg, 774, 110, "13 to 17 minutes", { fill: MINT, an: "e", size: 22 }).g;
      restart(svg, api);
      return (t) => {
        let cx = 600, cy = 560;
        P.forEach((p, j) => { const [x, y, sc] = pos(p, j, t); p.q.setAttribute("transform", `translate(${x} ${y}) scale(${sc}) translate(${-p.lx} ${-p.ly})`); });
        for (let j = 0; j < P.length; j++) {
          const a = A(j), p = P[j], [x, y, sc] = pos(p, j, t), mx = x + 40 * sc, my = y + 40 * sc;
          if (t < a) { const prev = j ? [P[j - 1].hx + 40, P[j - 1].hy + 40] : [600, 560], k = io(seg(t, a - 0.24, a)); cx = lerp(prev[0], p.px + 24, k); cy = lerp(prev[1], p.py + 24, k); break; }
          cx = mx; cy = my;
        }
        const z = io(seg(t, A(8) + 0.5, A(8) + 0.9)); cx = lerp(cx, 360, z); cy = lerp(cy, 470, z);
        cur.setAttribute("transform", `translate(${cx} ${cy})`);
        ticks.forEach((k, i) => { const a = 1.6 + i * 1.05; see(k.g, seg(t, a, a + 0.1) * 4); k.set(seg(t, a, a + 0.35)); });
        see(tg, seg(t, 6.9, 7.3));
      };
    },
  };

  /* ---- the dial clicks to medium; two bars grow; the price tag swings in ---- */
  SC.dial = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      const cx = 200, cy = 250, r = 140, AN = [-112, -56, 0, 56, 112];
      const Pt = (a, q) => [cx + q * Math.sin((a * Math.PI) / 180), cy - q * Math.cos((a * Math.PI) / 180)];
      el("circle", Object.assign({ cx, cy, r, fill: LIL }, S), svg); el("circle", Object.assign({ cx, cy, r: r * 0.8, fill: "#fff" }, S), svg);
      const dots = AN.map((a) => { const [x, y] = Pt(a, r * 0.9); return el("circle", Object.assign({ cx: x, cy: y, r: 9, fill: "#fff" }, S, { "stroke-width": 2 }), svg); });
      const nd = el("g", {}, svg); el("path", Object.assign({ d: `M${cx - r * 0.09} ${cy} L${cx} ${cy - r * 0.68} L${cx + r * 0.09} ${cy} Z`, fill: YEL, "stroke-linejoin": "round" }, S), nd); el("circle", Object.assign({ cx, cy, r: r * 0.13, fill: INK }, S), svg);
      const [mx, my] = Pt(AN[1], r + 34), md = el("g", {}, svg); chip(md, 0, 0, "medium", { fill: YEL, size: 24, h: 48 });
      const X = 420, L = 300, bars = [["Opus 5.6", 56, BLUE, 140], ["Opus 5.5", 31, SKY, 226]].map(([s, v, f, y], i) => {
        const w = (L * v) / 56, id = `o56d-${i}`, c = el("rect", { x: X, y, width: 0, height: 60 }, el("clipPath", { id }, svg)), g = el("g", { "clip-path": `url(#${id})` }, svg);
        el("path", Object.assign({ d: `M${X} ${y + 2} H${X + w - 10} q8 0 8 8 v36 q0 8 -8 8 H${X} Z`, fill: f }, S), g); txt(g, X + 16, y + 37, s, { "font-size": 23, "font-weight": 700 });
        const val = txt(svg, X + w + 14, y + 39, v + "%", { "font-family": MONO, "font-size": 32, "font-weight": 700 });
        return { c, w, val, a: 1.9 + i * 0.7 };
      });
      ln(svg, `M${X} 128 V302`, { "stroke-width": 5 });
      const tag = el("g", {}, svg), TX = 560, TY = 352;
      ln(tag, `M${TX} ${TY} V${TY + 34}`, { "stroke-width": 2.5 });
      box(tag, TX - 190, TY + 34, 380, 168, YEL, 18); el("circle", Object.assign({ cx: TX, cy: TY + 56, r: 9, fill: "#fff" }, S), tag);
      txt(tag, TX, TY + 116, "$4 in, $20 out", { "text-anchor": "middle", "font-family": MONO, "font-size": 34, "font-weight": 700 });
      txt(tag, TX, TY + 150, "per million tokens", { "text-anchor": "middle", "font-size": 22, "font-weight": 600 });
      chip(tag, TX, TY + 180, "same as Opus 5.5", { fill: "#fff", size: 18, h: 32 });
      const pv = el("circle", Object.assign({ cx: TX, cy: TY, r: 6, fill: INK }, S), svg);
      restart(svg, api);
      return (t) => {
        const k = seg(t, 0.6, 1.3), a = lerp(AN[0], AN[1], bk(k)); nd.setAttribute("transform", `rotate(${a} ${cx} ${cy})`);
        dots.forEach((d, i) => d.setAttribute("fill", i === 1 && k >= 1 ? MINT : "#fff"));
        const m = seg(t, 1.2, 1.5); move(md, 116, 64, 0, Math.max(0.01, bk(m))); see(md, m * 4);
        bars.forEach((b) => { b.c.setAttribute("width", b.w * oc(seg(t, b.a, b.a + 1.0))); see(b.val, seg(t, b.a + 0.9, b.a + 1.2)); });
        const s = t - 4.0, sw = s < 0 ? 0 : 1; tag.setAttribute("transform", `rotate(${s < 0 ? -70 : (-70 * Math.exp(-1.6 * s) * Math.cos(4.2 * s)).toFixed(2)} ${TX} ${TY})`); see(tag, sw ? seg(t, 4.0, 4.2) : 0); see(pv, seg(t, 3.9, 4.0));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "What Claude Opus 5.6", "is good at", "Anthropic, 21 Dec 2026");
      const g = el("g", { transform: "rotate(3 800 280)" }, svg);
      box(g, 690, 52, 220, 448, PALE, 22); box(g, 712, 80, 176, 396, "#fff", 10);
      for (let i = 0; i < 9; i++) { const y = 104 + i * 43; tickAt(g, 742, y, 13).set(1); el("rect", { x: 768, y: y - 5, width: [92, 70, 84, 62, 90, 74, 66, 88, 78][i], height: 10, rx: 5, fill: SOFT }, g); }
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
