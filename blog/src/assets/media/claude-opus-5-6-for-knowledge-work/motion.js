/* Bright coded scenes for "Claude Opus 5.6 for knowledge work". Vanilla JS, no library.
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

  /* ---- three markers climb one ruler; heights are to scale between the lowest and the highest ---- */
  SC.elo = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      const hd = txt(svg, 400, 66, "Harvey LAB 2.0, legal, Elo", { "text-anchor": "middle", "font-size": 27, "font-weight": 700 });
      box(svg, 362, 98, 76, 412, PALE, 10);
      for (let i = 0; i <= 19; i++) ln(svg, `M438 ${116 + i * 20} h${i % 5 ? -16 : -32}`, { "stroke-width": i % 5 ? 2 : 3.5 });
      const Y = (v) => 440 - (v - 2031) * 1.52;
      const mk = (side, name, v, fill, big) => {
        const g = el("g", {}, svg), h = big ? 78 : 66, w = 268;
        box(g, side > 0 ? 354 : 354, -8, 92, 16, fill, 5);
        box(g, side > 0 ? 470 : 330 - w, -h / 2, w, h, fill, 12); ln(g, side > 0 ? "M446 0 H470" : "M330 0 H354");
        const x = side > 0 ? 490 : 330 - w + 20;
        txt(g, x, 10, name, { "font-size": 28, "font-weight": 700 }); txt(g, x + w - 40, 11, String(v), { "text-anchor": "end", "font-family": MONO, "font-size": 32, "font-weight": 700 });
        return { g, y: Y(v) };
      };
      const ms = [mk(1, "Opus 5.5", 2031, SKY), mk(-1, "Fable 5.2", 2132, SOFT), mk(1, "Opus 5.6", 2219, MINT, 1)];
      const tg = chip(svg, 400, 555, "Anthropic's figures", { fill: SOFT, size: 21 }).g;
      restart(svg, api);
      return (t) => {
        see(hd, seg(t, 0.1, 0.5));
        ms.forEach((m, i) => { const s = 0.8 + i * 1.6, k = seg(t, s, s + 1.2), e = i === 2 ? bk(k) : oc(k); m.g.setAttribute("transform", `translate(0 ${lerp(650, m.y, e)})`); });
        see(tg, seg(t, 5.8, 6.3));
      };
    },
  };

  /* ---- 10 sheets against 26: 2.6 times as many documents read ---- */
  SC.pile = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      txt(svg, 400, 58, "50 finance questions, AlphaSense", { "text-anchor": "middle", "font-size": 27, "font-weight": 700 });
      const base = 460, T = 13;
      const pile = (cx, n, fills) => Array.from({ length: n }, (_, i) => { const g = el("g", {}, svg), dx = [0, 5, -4, 2, -6, 3][i % 6]; box(g, cx - 105 + dx, 0, 210, T, fills[i % 2], 4, { "stroke-width": 2 }); return { g, y: base - (i + 1) * T }; });
      const L = pile(232, 10, [SKY, "#fff"]), R = pile(568, 26, [MINT, "#fff"]);
      ln(svg, "M50 462 H750", { "stroke-width": 5 }); ln(svg, "M66 465 V588 M734 465 V588", { "stroke-width": 5 });
      txt(svg, 232, 504, "Opus 5.5", { "text-anchor": "middle", "font-size": 28, "font-weight": 700 }); txt(svg, 568, 504, "Opus 5.6", { "text-anchor": "middle", "font-size": 28, "font-weight": 700 });
      const la = txt(svg, 232, base - 10 * T - 22, "1x documents", { "text-anchor": "middle", "font-size": 27, "font-weight": 700 }), lb = txt(svg, 568, base - 26 * T - 18, "2.6x documents", { "text-anchor": "middle", "font-size": 27, "font-weight": 700 });
      const tg = chip(svg, 568, 550, "about half the model calls", { fill: YEL, size: 20 }).g;
      restart(svg, api);
      return (t) => {
        [L, R].forEach((p) => p.forEach((s, i) => { const k = seg(t, 0.5 + i * 0.17, 0.75 + i * 0.17); s.g.setAttribute("transform", `translate(0 ${lerp(70, s.y, k * k)})`); see(s.g, k * 5); }));
        see(la, seg(t, 5.2, 5.6)); see(lb, seg(t, 5.4, 5.8)); see(tg, seg(t, 6.2, 6.7));
      };
    },
  };

  /* ---- a sheet of numbers slides over, turns into a report, and two scores are stamped on it ---- */
  SC.report = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      txt(svg, 400, 58, "drafting reports from data, Box", { "text-anchor": "middle", "font-size": 27, "font-weight": 700 });
      const gr = el("g", {}, svg);
      box(gr, -140, -120, 280, 240, "#fff", 8); el("path", Object.assign({ d: "M-140 -72 V-112 Q-140 -120 -132 -120 H132 Q140 -120 140 -112 V-72 Z", fill: SKY }, S), gr);
      ln(gr, "M-140 -24 H140 M-140 24 H140 M-140 72 H140 M-70 -120 V120 M0 -120 V120 M70 -120 V120", { "stroke-width": 2 });
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) ln(gr, `M${-126 + c * 70} ${-48 + r * 48} h${[40, 26, 34, 20][(r + c * 3) % 4]}`, { "stroke-width": 4, stroke: c ? MUTE : INK });
      const pg = el("g", {}, svg);
      box(pg, -190, -228, 380, 456, "#fff", 12); box(pg, -160, -202, 210, 26, YEL, 6);
      [[-148, 310], [-122, 286], [-96, 304]].forEach(([y, w]) => ln(pg, `M-158 ${y} h${w}`, { "stroke-width": 4, stroke: MUTE }));
      box(pg, -160, -66, 320, 96, "#fff", 4); el("rect", Object.assign({ x: -160, y: -66, width: 320, height: 28, rx: 4, fill: SKY }, S), pg); ln(pg, "M-160 -4 H160 M-54 -66 V30 M54 -66 V30", { "stroke-width": 2 });
      const stamp = (x, y, r, fill, a, b) => {
        const g = el("g", {}, svg), q = el("g", {}, g);
        el("circle", Object.assign({ r, fill }, S), q); el("circle", { r: r - 9, fill: "none", stroke: INK, "stroke-width": 1.5, "stroke-dasharray": "3 5" }, q);
        txt(q, 0, -10, a, { "text-anchor": "middle", "font-size": r * 0.29, "font-weight": 700 }); txt(q, 0, r * 0.32, b, { "text-anchor": "middle", "font-family": MONO, "font-size": r * 0.42, "font-weight": 700 });
        return { g, x, y };
      };
      const s1 = stamp(308, 476, 78, SOFT, "Opus 5.5", "86.9%"), s2 = stamp(490, 462, 94, MINT, "Opus 5.6", "90.6%");
      restart(svg, api);
      return (t) => {
        const a = io(seg(t, 0.6, 2.1)), f = seg(t, 2.1, 3.1), f1 = seg(f, 0, 0.5), f2 = seg(f, 0.5, 1), y = 332;
        gr.setAttribute("transform", `translate(${lerp(190, 400, a)} ${y}) scale(${Math.max(0.001, 1 - f1 * f1)} ${1 + f1 * 0.4})`); see(gr, f1 < 1 ? 1 : 0);
        pg.setAttribute("transform", `translate(400 ${y}) scale(${Math.max(0.001, oc(f2))} ${lerp(0.8, 1, oc(f2))})`); see(pg, f2 > 0 ? 1 : 0);
        [[s1, 3.7, -9], [s2, 5.1, 7]].forEach(([s, b, r]) => { const k = seg(t, b, b + 0.4), z = k < 1 ? lerp(2.1, 1, k * k) : 1 - 0.07 * Math.sin(seg(t, b + 0.4, b + 0.75) * Math.PI); move(s.g, s.x, s.y, r, z); see(s.g, k * 2.5); });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Claude Opus 5.6", "for knowledge work", "Anthropic, 21 Dec 2026");
      [[-9, LIL], [5, SKY], [-2, "#fff"]].forEach(([r, c], i) => {
        const g = el("g", { transform: `translate(742 268) rotate(${r})` }, svg); box(g, -120, -156, 240, 312, c, 12);
        if (i === 2) { el("rect", Object.assign({ x: -94, y: -128, width: 120, height: 24, rx: 6, fill: YEL }, S), g); [-76, -46, -16, 14, 44, 74, 104].forEach((y, j) => ln(g, `M-92 ${y} h${[184, 160, 176, 120, 180, 150, 96][j]}`, { "stroke-width": 5, stroke: j % 3 ? MUTE : INK })); }
      });
      const m = glass(svg, 62, SKY); move(m, 772, 296);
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
