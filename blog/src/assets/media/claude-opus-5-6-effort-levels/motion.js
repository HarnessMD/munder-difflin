/* Bright coded scenes for "Claude Opus 5.6 effort levels". Vanilla JS, no library.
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

  /* a round dial with five marks; the needle turns about its centre */
  const LV = ["low", "medium", "high", "xhigh", "max"], ANG = [-112, -56, 0, 56, 112];
  const dialFace = (p, cx, cy, r) => {
    const P = (a, q) => [cx + q * Math.sin((a * Math.PI) / 180), cy - q * Math.cos((a * Math.PI) / 180)];
    el("circle", Object.assign({ cx, cy, r, fill: LIL }, S), p); el("circle", Object.assign({ cx, cy, r: r * 0.8, fill: "#fff" }, S), p);
    const [x0, y0] = P(ANG[0], r * 0.9), [x1, y1] = P(ANG[4], r * 0.9); el("path", { d: `M${x0} ${y0} A${r * 0.9} ${r * 0.9} 0 1 1 ${x1} ${y1}`, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, p);
    const n = el("g", {}, p); el("path", Object.assign({ d: `M${cx - r * 0.09} ${cy} L${cx} ${cy - r * 0.68} L${cx + r * 0.09} ${cy} Z`, fill: YEL, "stroke-linejoin": "round" }, S), n); el("circle", Object.assign({ cx, cy, r: r * 0.13, fill: INK }, S), p);
    return { P, turn: (a) => n.setAttribute("transform", `rotate(${a} ${cx} ${cy})`) };
  };

  /* ---- the needle tries every level and rests on the default; tap a mark to move it ---- */
  SC.dial = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      const cx = 400, cy = 296, r = 176, g = el("g", {}, svg), D = dialFace(g, cx, cy, r);
      const tg = el("g", {}, svg); chip(tg, 0, 0, "default", { fill: YEL, size: 25, h: 50 });
      const foot = txt(svg, 400, 556, "thinking is always on", { "text-anchor": "middle", "font-size": 28, "font-weight": 700 });
      let sel = null, ang = ANG[1], raf = 0;
      cover(svg, "Restart the animation", () => { sel = null; api.seek(0); });
      const ms = LV.map((s, i) => {
        const m = el("g", {}, svg), [x, y] = D.P(ANG[i], r * 0.9), [lx, ly] = D.P(ANG[i], r + 40), an = i < 2 ? "end" : i > 2 ? "start" : "middle", w = s.length * 17 + 24;
        el("rect", { x: an === "end" ? lx - w : an === "start" ? lx - 44 : lx - 50, y: ly - 34, width: an === "middle" ? 100 : w + 44, height: 70, fill: "#fff", "fill-opacity": 0 }, m);
        const c = el("circle", Object.assign({ cx: x, cy: y, r: 13, fill: "#fff" }, S), m); txt(m, lx, ly + 10, s, { "text-anchor": an, "font-size": 30, "font-weight": 700 });
        hit(m, `Set effort to ${s}`, () => { const a0 = ang, t0 = api.now(); sel = a0; cancelAnimationFrame(raf); const go = () => { const k = seg(api.now() - t0, 0, 0.45); sel = lerp(a0, ANG[i], io(k)); api.redraw(); if (k < 1) raf = requestAnimationFrame(go); }; go(); }, [an === "end" ? lx - w : an === "start" ? lx - 14 : lx - 50, ly - 26, an === "middle" ? 100 : w + 14, 54]);
        return { m, c };
      });
      const [mx, my] = D.P(ANG[1], r + 40);
      return (t0) => {
        const t = sel === null ? t0 : 9; see(g, seg(t, 0, 0.5)); g.setAttribute("transform", `translate(${cx} ${cy}) scale(${lerp(0.85, 1, oc(seg(t, 0, 0.6)))}) translate(${-cx} ${-cy})`);
        ang = sel !== null ? sel : ANG[0] + (ANG[4] - ANG[0]) * io(seg(t, 1.6, 3.9)) - (ANG[4] - ANG[1]) * io(seg(t, 4.3, 5.9)); D.turn(ang);
        ms.forEach((q, i) => { see(q.m, seg(t, 0.5 + i * 0.16, 0.8 + i * 0.16)); q.c.setAttribute("fill", Math.abs(ang - ANG[i]) < 14 ? MINT : "#fff"); });
        const k = seg(t, 6.0, 6.5); move(tg, mx - 60, my - 52, 0, Math.max(0.01, bk(k))); see(tg, k * 4); see(foot, seg(t, 6.9, 7.4));
      };
    },
  };

  /* ---- three charts, three units: lengths compare only inside a group ---- */
  SC.bars = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      chip(svg, 400, 46, "at medium effort", { fill: YEL, size: 27, h: 54 });
      const X = 50, L = 590, gs = [["FrontierCode 2.0", 56, 31, "%"], ["Intelligence Index v5.1", 59, 45, ""], ["Materials science", 46, 33, ""]].map(([s, a, b, u], i) => {
        const y = 96 + i * 168, l = txt(svg, X, y + 28, s, { "font-size": 26, "font-weight": 700 });
        const mk = (v, dy, f, n) => { const w = (L * v) / a, id = `o56b-${i}-${dy}`, c = el("rect", { x: X, y: y + dy, width: 0, height: 50 }, el("clipPath", { id }, svg)), g = el("g", { "clip-path": `url(#${id})` }, svg); el("path", Object.assign({ d: `M${X} ${y + dy + 2} H${X + w - 10} q8 0 8 8 v28 q0 8 -8 8 H${X} Z`, fill: f }, S), g); txt(g, X + 18, y + dy + 33, n, { "font-size": 24, "font-weight": 700 }); const val = txt(svg, X + w + 14, y + dy + 35, v + u, { "font-family": MONO, "font-size": 32, "font-weight": 700 }); return { c, w, val }; };
        const p = mk(a, 40, BLUE, "Opus 5.6"), q = mk(b, 92, SKY, "Opus 5.5"); ln(svg, `M${X} ${y + 36} V${y + 146}`, { "stroke-width": 5 });
        return { l, p, q };
      });
      restart(svg, api);
      return (t) => gs.forEach((g, i) => { const s = 0.4 + i * 1.8; see(g.l, seg(t, s - 0.2, s + 0.2)); [[g.p, s], [g.q, s + 0.6]].forEach(([b, a]) => { b.c.setAttribute("width", b.w * oc(seg(t, a, a + 1.0))); see(b.val, seg(t, a + 0.9, a + 1.2)); }); });
    },
  };

  /* ---- thinking and the answer share one limit; the top levels need a longer one (lengths are only an illustration) ---- */
  SC.budget = {
    w: 800, h: 600, dur: 11, still: 10,
    build(svg, api) {
      const X = 44, Y = 164, H = 104, W = [470, 470, 470, 600, 712], T = [126, 176, 236, 340, 440];
      txt(svg, X, 136, "max_tokens", { "font-family": MONO, "font-size": 27, "font-weight": 700 });
      const bar = box(svg, X, Y, 1, H, "#fff", 14), ins = el("g", {}, svg), th = box(ins, X + 10, Y + 10, 10, H - 20, LIL, 9), an = box(ins, 0, Y + 10, 118, H - 20, MINT, 9), tl = txt(ins, 0, Y + 61, "thinking", { "text-anchor": "middle", "font-size": 25, "font-weight": 700 }), al = txt(ins, 0, Y + 61, "answer", { "text-anchor": "middle", "font-size": 25, "font-weight": 700 });
      const tg = el("g", {}, svg); const c = chip(tg, 0, 74, "128,000 for agentic coding", { fill: YEL, size: 24, an: "e", h: 50 }); ln(tg, "M-28 100 V158", { "stroke-width": 3 });
      const SX = (i) => 90 + i * 155, sl = el("g", {}, svg); ln(sl, `M${SX(0)} 382 H${SX(4)}`, { "stroke-width": 8, stroke: SOFT }); ln(sl, `M${SX(0)} 382 H${SX(4)}`, { "stroke-width": 2.5 });
      LV.forEach((s, i) => { el("circle", Object.assign({ cx: SX(i), cy: 382, r: 9, fill: "#fff" }, S), sl); txt(sl, SX(i), 440, s, { "text-anchor": "middle", "font-size": 27, "font-weight": 700 }); });
      const kn = el("circle", Object.assign({ cy: 382, r: 21, fill: YEL }, S), sl), foot = txt(svg, 400, 544, "thinking is billed as output", { "text-anchor": "middle", "font-size": 28, "font-weight": 700 });
      restart(svg, api);
      return (t) => {
        let p = 0; for (let i = 1; i < 5; i++) p += io(seg(t, 1.0 + i * 1.3, 1.6 + i * 1.3)); const i = Math.min(3, Math.floor(p)), f = p - i, w = lerp(W[i], W[i + 1], f), h = lerp(T[i], T[i + 1], f), d = oc(seg(t, 0, 0.8));
        bar.setAttribute("width", Math.max(1, w * d)); const g = seg(t, 0.9, 1.5), tw = Math.max(4, h * oc(g)); see(ins, g * 3); see(sl, seg(t, 0.5, 0.9));
        th.setAttribute("width", tw); tl.setAttribute("x", X + 10 + tw / 2); see(tl, seg(t, 1.3, 1.6)); an.setAttribute("x", X + 14 + tw); al.setAttribute("x", X + 14 + tw + 59); see(al, seg(t, 1.3, 1.6));
        kn.setAttribute("cx", lerp(SX(i), SX(i + 1), f)); tg.setAttribute("transform", `translate(${X + w} 0)`); see(tg, seg(p, 2.7, 3)); see(foot, seg(t, 7.6, 8.1));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Claude Opus 5.6", "effort levels", "Anthropic, 21 Dec 2026");
      const D = dialFace(svg, 736, 270, 176); ANG.forEach((a, i) => { const [x, y] = D.P(a, 158); el("circle", Object.assign({ cx: x, cy: y, r: 13, fill: i === 1 ? MINT : "#fff" }, S), svg); }); D.turn(ANG[1]);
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
