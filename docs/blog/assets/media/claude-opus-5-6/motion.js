/* Bright coded scenes for "Claude Opus 5.6". Vanilla JS, no library.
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

  /* the badge: hangs from a strap, a coloured band, a slot and a face */
  const badge = (p, cx, y, w, h, fill) => {
    const g = el("g", {}, p);
    el("path", Object.assign({ d: `M${cx - 34} -40 L${cx - 9} ${y - 22} H${cx + 9} L${cx + 34} -40 Z`, fill: BLUE, "stroke-linejoin": "round" }, S), g);
    ln(g, `M${cx} -40 V${y - 22}`, { "stroke-width": 2, "stroke-dasharray": "4 7" });
    const card = box(g, cx - w / 2, y, w, h, "#fff", 18);
    const band = el("path", Object.assign({ d: `M${cx - w / 2} ${y + 48} V${y + 18} Q${cx - w / 2} ${y} ${cx - w / 2 + 18} ${y} H${cx + w / 2 - 18} Q${cx + w / 2} ${y} ${cx + w / 2} ${y + 18} V${y + 48} Z`, fill }, S), g);
    box(g, cx - 28, y + 14, 56, 14, "#fff", 7);
    box(g, cx - 11, y - 26, 22, 48, SOFT, 6);
    return { g, card, band };
  };

  /* ---- Anthropic's jigsaw test: five runs a model, a picture that is finished or is not ---- */
  SC.jigsaw = {
    w: 800, h: 600, dur: 11, still: 9.8,
    build(svg, api) {
      const s = 40, defs = el("defs", {}, svg), pic = el("g", { id: "o56-pic" }, defs);
      el("rect", { x: -20, y: -20, width: 160, height: 160, fill: SKY }, pic);
      el("circle", { cx: 86, cy: 36, r: 19, fill: YEL, stroke: INK, "stroke-width": 2 }, pic);
      el("path", { d: "M-20 92 L34 40 L74 84 L100 62 L150 108 V140 H-20 Z", fill: LIL, stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, pic);
      el("path", { d: "M-20 100 Q30 78 66 96 T150 92 V150 H-20 Z", fill: MINT, stroke: INK, "stroke-width": 2 }, pic);
      const paths = [];
      for (let i = 0; i < 9; i++) { paths.push(jig(i % 3, Math.floor(i / 3), s, 3)); el("path", { d: paths[i] }, el("clipPath", { id: `o56-c${i}` }, defs)); }
      const order = [6, 8, 7, 3, 5, 4, 0, 2, 1];
      const row = (y, sets, t0, step) => sets.map((set, i) => {
        const g = el("g", { transform: `translate(${48 + i * 146} ${y})` }, svg);
        box(g, -7, -7, 134, 134, SOFT, 10);
        const ps = order.filter((n) => set.includes(n)).map((n, j) => {
          const q = el("g", {}, g), c = el("g", { "clip-path": `url(#o56-c${n})` }, q);
          el("use", { href: "#o56-pic" }, c); ln(q, paths[n], { "stroke-width": 2 });
          return { q, a: t0 + i * step + j * 0.085 };
        });
        return { ps, g, end: t0 + i * step + set.length * 0.085 + 0.25 };
      });
      txt(svg, 42, 78, "Opus 5.6", { "font-size": 30, "font-weight": 700 });
      txt(svg, 42, 338, "Opus 5.5", { "font-size": 30, "font-weight": 700 });
      const all = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      const top = row(104, [all, all, all, all, all], 0.5, 0.62), low = row(364, [[6, 7, 8, 3], [6, 8, 5, 1], [7, 8, 4, 0, 6], [6, 7, 3, 2], [8, 7, 5, 4]], 4.7, 0.42);
      const ticks = top.map((f) => { const k = tickAt(f.g, 118, 118, 19); return k; });
      const t1 = chip(svg, 759, 68, "13 to 17 minutes", { fill: MINT, an: "e", size: 21 }).g, t2 = chip(svg, 759, 328, "0 of 5 finished", { fill: SOFT, an: "e", size: 21 }).g;
      const foot = txt(svg, 400, 556, "same time limit, no guide image", { "text-anchor": "middle", "font-size": 22, "font-weight": 500, fill: MUTE });
      restart(svg, api);
      return (t) => {
        top.concat(low).forEach((f) => f.ps.forEach((p) => { const k = seg(t, p.a, p.a + 0.32); see(p.q, k * 3); p.q.setAttribute("transform", `translate(0 ${-46 * (1 - oc(k))})`); }));
        top.forEach((f, i) => { const k = seg(t, f.end, f.end + 0.35); see(ticks[i].g, k * 4); ticks[i].set(k); });
        see(t1, seg(t, 4.0, 4.4)); see(t2, seg(t, 7.3, 7.7)); see(foot, seg(t, 8.2, 8.7));
      };
    },
  };

  /* ---- the model ID on a badge; Bedrock is the one platform that writes it differently ---- */
  SC.badge = {
    w: 800, h: 600, dur: 11, still: 10,
    build(svg, api) {
      const b = badge(svg, 400, 96, 500, 190, MINT);
      const bt = bot(b.g, 400, 192, 50, LIL);
      const id1 = txt(b.g, 400, 258, "claude-opus-5-6", { "text-anchor": "middle", "font-family": MONO, "font-size": 34, "font-weight": 700 });
      const id2 = txt(b.g, 400, 256, "global.anthropic.claude-opus-5-6", { "text-anchor": "middle", "font-family": MONO, "font-size": 23, "font-weight": 700, opacity: 0 });
      const nd = chip(svg, 400, 326, "no date suffix", { fill: SOFT, size: 20 }).g;
      const rows = [[["Claude API", "Google Cloud", "Microsoft Foundry"], 420], [["Claude Platform on AWS", "Amazon Bedrock"], 500]];
      const tags = [];
      rows.forEach(([names, y]) => {
        const cs = names.map((s) => chip(svg, 0, y, s, { size: 23, an: "s", h: 54, rx: 12 })), gap = 18, W = cs.reduce((a, c) => a + c.w, 0) + gap * (cs.length - 1);
        let x = 400 - W / 2; cs.forEach((c) => { tags.push({ c, x }); x += c.w + gap; });
      });
      restart(svg, api);
      return (t) => {
        b.g.setAttribute("transform", `rotate(${(17 * Math.exp(-1.5 * t) * Math.cos(5 * t)).toFixed(2)} 400 -160) translate(0 ${-330 * (1 - oc(seg(t, 0, 0.7)))})`);
        see(nd, seg(t, 8.8, 9.3));
        const f = seg(t, 7.0, 7.6), on = f > 0.5;
        tags.forEach((g, i) => {
          const a = i < 4 ? 1.9 + i * 0.85 : 6.0, k = seg(t, a, a + 0.5);
          move(g.c.g, g.x - 120 * (1 - oc(k)), 0); see(g.c.g, k * 1.6);
          g.c.r.setAttribute("fill", i === 4 ? YEL : on ? "#fff" : MINT);
        });
        b.band.setAttribute("fill", on ? YEL : MINT);
        see(id1, 1 - f * 2); see(id2, f * 2 - 1);
      };
    },
  };

  /* ---- a signpost with three arms; the walker stops where Anthropic says to start ---- */
  SC.signpost = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      ln(svg, "M60 548 H740");
      [[96, 548], [668, 548], [706, 548]].forEach(([x, y]) => ln(svg, `M${x - 9} ${y} q2 -12 -3 -18 M${x} ${y} v-22 M${x + 9} ${y} q-2 -12 3 -18`));
      const post = el("g", {}, svg); box(post, 452, 26, 26, 522, PALE, 6);
      el("circle", Object.assign({ cx: 465, cy: 24, r: 13, fill: YEL }, S), post);
      const arm = (y, dir, name, sub, price, fill) => {
        const g = el("g", {}, svg), x0 = 224, x1 = 706, tip = 34, h = 104;
        const r = el("path", Object.assign({ d: dir > 0 ? `M${x0} ${y} H${x1} L${x1 + tip} ${y + h / 2} L${x1} ${y + h} H${x0} Z` : `M${x1} ${y} H${x0} L${x0 - tip} ${y + h / 2} L${x0} ${y + h} H${x1} Z`, fill, "stroke-linejoin": "round" }, S), g);
        txt(g, x0 + 22, y + 46, name, { "font-size": 30, "font-weight": 700 });
        txt(g, x0 + 22, y + 80, sub, { "font-size": 21, "font-weight": 500 });
        txt(g, x1 - 16, y + 45, price, { "text-anchor": "end", "font-family": MONO, "font-size": 24, "font-weight": 700 });
        return { g, r };
      };
      const up = arm(54, 1, "Fable 5.2", "when Opus at higher effort falls short", "$8 and $40", "#fff");
      const mid = arm(178, -1, "Opus 5.6", "start here", "$4 and $20", "#fff");
      const low = arm(302, 1, "Sonnet 5.6", "well scoped jobs", "$2 and $10", "#fff");
      /* the walker */
      const w = el("g", {}, svg), legs = ln(w, "", { "stroke-width": 5 });
      box(w, -20, -84, 40, 50, BLUE, 14); const armw = ln(w, "", { "stroke-width": 5 });
      el("circle", Object.assign({ cx: 0, cy: -104, r: 20, fill: PALE }, S), w);
      const eyes = [2, 12].map((x) => el("circle", { cx: x, cy: -106, r: 2.6, fill: INK }, w));
      restart(svg, api);
      return (t) => {
        post.setAttribute("transform", `translate(0 ${560 * (1 - oc(seg(t, 0.1, 1.1)))})`);
        [[mid, 1.3], [low, 2.2], [up, 3.1]].forEach(([a, s]) => { const k = seg(t, s, s + 0.6), e = bk(k); a.g.setAttribute("transform", `translate(465 0) scale(${Math.max(0.001, e)} 1) translate(-465 0)`); see(a.g, k * 5); });
        const k = seg(t, 4.0, 6.6), x = lerp(-40, 300, k), go = k > 0 && k < 1, f = go ? Math.sin(k * 26) : 0;
        w.setAttribute("transform", `translate(${x} ${546 - Math.abs(f) * 4})`);
        legs.setAttribute("d", `M-8 -34 L${-8 - f * 14} 0 M8 -34 L${8 + f * 14} 0`);
        const up2 = seg(t, 6.8, 7.2);
        armw.setAttribute("d", `M14 -72 L${lerp(22 + f * 8, 36, up2)} ${lerp(-46, -98, up2)}`);
        eyes.forEach((e) => e.setAttribute("cy", -106 - 5 * up2));
        mid.r.setAttribute("fill", t > 6.9 ? MINT : "#fff");
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Claude", "Opus 5.6", "Anthropic, 21 Dec 2026");
      const b = badge(svg, 700, 150, 300, 290, LIL); bot(b.g, 700, 306, 104, YEL);
      txt(b.g, 700, 404, "claude-opus-5-6", { "text-anchor": "middle", "font-family": MONO, "font-size": 27, "font-weight": 700 });
      b.g.setAttribute("transform", "rotate(-3 700 -200)");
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
