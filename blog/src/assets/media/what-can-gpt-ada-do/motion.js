/* Bright coded scenes for "What can GPT-Ada do". Vanilla JS, no library.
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

  /* a centred heading for each scene */
  const hd = (p, s, y = 52) => txt(p, 400, y, s, { "text-anchor": "middle", "font-size": 27, "font-weight": 700 });

  /* ---- the rally scene: a car on a wavy road in the rain, wheels tapping, twelve sound bars ---- */
  SC.rally = {
    w: 800, h: 600, dur: 8, still: 7.2,
    build(svg, api) {
      hd(svg, "Rally scene by a candidate Voyager model");
      const Y = (x) => 330 + 20 * Math.sin((x / 400) * 2 * Math.PI), pts = [];
      for (let x = -20; x <= 820; x += 10) pts.push(`${x} ${Y(x).toFixed(1)}`);
      const road = "M" + pts.join(" L");
      [[70, 268, 1], [168, 250, 0.8], [640, 262, 1], [730, 246, 0.85], [300, 420, 0.8], [560, 424, 0.9], [90, 430, 0.7], [720, 428, 0.75]].forEach(([x, y, k]) => { el("path", Object.assign({ d: `M${x} ${y - 70 * k} L${x + 30 * k} ${y} H${x - 30 * k} Z`, fill: MINT, "stroke-linejoin": "round" }, S), svg); ln(svg, `M${x} ${y} V${y + 14 * k}`, { "stroke-width": 4 }); });
      el("path", { d: road, fill: "none", stroke: INK, "stroke-width": 40, "stroke-linecap": "round" }, svg);
      el("path", { d: road, fill: "none", stroke: PALE, "stroke-width": 35, "stroke-linecap": "round" }, svg);
      el("path", { d: road, fill: "none", stroke: MUTE, "stroke-width": 2, "stroke-dasharray": "14 16" }, svg);
      chip(svg, 400, 132, "Road checked 480 times a second", { fill: SKY, size: 20 });
      /* rain behind the car */
      const rain = el("g", {}, svg), drops = Array.from({ length: 26 }, (_, i) => ({ x: (i * 97) % 800, o: (i * 53) % 100 / 100, n: ln(rain, "", { stroke: BLUE, "stroke-width": 3 }) }));
      /* the car, drawn round its own centre */
      const car = el("g", {}, svg);
      el("path", Object.assign({ d: "M-74 -6 Q-76 -30 -50 -32 L-28 -34 L-12 -58 Q-6 -64 4 -64 H34 Q44 -64 50 -54 L62 -34 Q78 -32 78 -16 V-6 Z", fill: YEL, "stroke-linejoin": "round" }, S), car);
      el("path", Object.assign({ d: "M-18 -36 L-6 -55 H20 V-36 Z", fill: SKY, "stroke-linejoin": "round" }, S), car);
      el("path", Object.assign({ d: "M26 -36 V-55 H40 Q44 -55 47 -50 L55 -36 Z", fill: SKY, "stroke-linejoin": "round" }, S), car);
      ln(car, "M-70 -18 H70", { "stroke-width": 2 }); box(car, 58, -28, 16, 8, "#fff", 3);
      const wiper = ln(car, "", { "stroke-width": 3 });
      const wheels = [-44, 46].map((x) => { const w = el("g", { transform: `translate(${x} 0)` }, car); el("circle", Object.assign({ r: 17, fill: INK }, S), w); el("circle", { r: 7, fill: SOFT }, w); return x; });
      const taps = [0, 1].map(() => el("circle", { r: 6, fill: SKY, stroke: INK, "stroke-width": 2 }, svg));
      /* twelve sound bars */
      const hs = [34, 52, 26, 60, 44, 70, 38, 56, 30, 64, 46, 40], bars = hs.map((h, i) => el("rect", { x: 172 + i * 38, y: 0, width: 26, height: 0, rx: 4, fill: YEL, stroke: INK, "stroke-width": 2.5 }, svg));
      const bl = txt(svg, 400, 566, "12 audio tracks, all in code", { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
      restart(svg, api);
      return (t) => {
        const k = oc(seg(t, 0.2, 4.2)), x = lerp(-120, 420, k), y = Y(x), a = (Math.atan(((20 * 2 * Math.PI) / 400) * Math.cos((x / 400) * 2 * Math.PI)) * 180) / Math.PI;
        car.setAttribute("transform", `translate(${x} ${y - 14}) rotate(${a.toFixed(2)})`);
        const sw = 14 + 26 * Math.abs(Math.sin(t * 3.2)); wiper.setAttribute("d", `M-12 -38 L${(-12 + Math.cos(((180 + sw) * Math.PI) / 180) * -22).toFixed(1)} ${(-38 - Math.sin((sw * Math.PI) / 180) * 18).toFixed(1)}`);
        wheels.forEach((wx, i) => { const r = (a * Math.PI) / 180, px = x + wx * Math.cos(r), py = y - 14 + wx * Math.sin(r) + 22; taps[i].setAttribute("cx", px); taps[i].setAttribute("cy", py + 4); see(taps[i], (Math.floor(t * 8 + i * 2) % 4 === 0 ? 1 : 0) * seg(t, 0.4, 0.6)); });
        drops.forEach((d) => { const f = (t * 0.9 + d.o) % 1, dy = 160 + f * 300, dx = d.x - f * 30; d.n.setAttribute("d", `M${dx.toFixed(1)} ${dy.toFixed(1)} l-5 16`); });
        see(rain, seg(t, 0.6, 1.2));
        bars.forEach((b, i) => { const q = bk(seg(t, 4.3 + i * 0.12, 4.6 + i * 0.12)), h = Math.max(0, hs[i] * q); b.setAttribute("height", h); b.setAttribute("y", 530 - h); see(b, q > 0 ? 1 : 0); });
        see(bl, seg(t, 5.6, 6.0));
      };
    },
  };

  /* ---- two robot hands play a keyboard; notes missed count down while the time bar fills ---- */
  SC.piano = {
    w: 800, h: 600, dur: 8, still: 7.2,
    build(svg, api) {
      hd(svg, "Dance of the Sugar Plum Fairy");
      const KX = 120, KW = 40, N = 14, KY = 240, keys = [];
      for (let i = 0; i < N; i++) keys.push(el("rect", { x: KX + i * KW, y: KY, width: KW, height: 150, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, svg));
      [0, 1, 3, 4, 5, 7, 8, 10, 11, 12].forEach((i) => el("rect", { x: KX + (i + 1) * KW - 12, y: KY, width: 24, height: 92, rx: 3, fill: INK }, svg));
      const hand = (p) => { const g = el("g", {}, p); box(g, -34, -64, 68, 44, SOFT, 12); [-22, 0, 22].forEach((d) => box(g, d - 6, -24, 12, 30, "#fff", 6)); ln(g, "M0 -64 V-96", { "stroke-width": 6 }); el("circle", Object.assign({ cx: -14, cy: -48, r: 4, fill: INK }, {}), g); el("circle", { cx: 14, cy: -48, r: 4, fill: INK }, g); return g; };
      const hl = hand(svg), hr = hand(svg);
      /* counter, clock and time bar */
      txt(svg, 560, 448, "Notes missed", { "font-size": 22, "font-weight": 600, fill: MUTE });
      const cnt = txt(svg, 560, 500, "12 of 59", { "font-family": MONO, "font-size": 44, "font-weight": 700 });
      const ck = el("g", { transform: "translate(146 470)" }, svg); el("circle", Object.assign({ r: 26, fill: "#fff" }, S), ck); const hand1 = ln(ck, "M0 0 V-17", { "stroke-width": 3.5 }); ln(ck, "M0 0 H12", { "stroke-width": 3.5 });
      txt(svg, 186, 446, "Under 20 minutes", { "font-size": 22, "font-weight": 700 });
      box(svg, 186, 462, 300, 26, SOFT, 13); const fill = el("rect", { x: 186, y: 462, width: 0, height: 26, rx: 13, fill: MINT, stroke: INK, "stroke-width": 2.5 }, svg);
      const pill = pill_(svg); function pill_(p) { return chip(p, 400, 554, "All 59 notes correct", { fill: MINT, size: 22 }).g; }
      restart(svg, api);
      const seq = [2, 4, 6, 3, 9, 11, 7, 5, 10, 12, 8, 1];
      return (t) => {
        const L = 180 + 70 * Math.sin(t * 1.7), R = 520 + 80 * Math.sin(t * 1.3 + 1);
        const pl = Math.sin(t * 11) > 0.2, pr = Math.sin(t * 9 + 1) > 0.2;
        hl.setAttribute("transform", `translate(${L} ${KY + (pl ? 4 : -10)})`); hr.setAttribute("transform", `translate(${R} ${KY + (pr ? 4 : -10)})`);
        keys.forEach((k, i) => { const cx = KX + i * KW + KW / 2, lit = (pl && Math.abs(cx - L) < 22) || (pr && Math.abs(cx - R) < 22) || (t > 0.6 && t < 5.4 && seq[Math.floor(t * 4) % seq.length] === i); k.setAttribute("fill", lit ? LIL : "#fff"); });
        const f = seg(t, 4.9, 5.3); cnt.textContent = f < 0.5 ? "12 of 59" : "0 of 59"; cnt.setAttribute("transform", `translate(0 ${484}) scale(1 ${Math.max(0.02, Math.abs(Math.cos(Math.PI * f))).toFixed(3)}) translate(0 ${-484})`);
        fill.setAttribute("width", 300 * oc(seg(t, 0.8, 5.2))); hand1.setAttribute("transform", `rotate(${t * 70})`);
        const q = seg(t, 5.5, 5.9); see(pill, q * 3); pill.setAttribute("transform", `translate(0 ${16 * (1 - oc(q))})`);
      };
    },
  };

  /* ---- one engineer briefs about seventy agents; lines climb, the pass rate fills ---- */
  SC.fleet = {
    w: 800, h: 600, dur: 8, still: 7.2,
    build(svg, api) {
      hd(svg, "A JavaScript engine in two days");
      const pg = el("g", { transform: "translate(128 300)" }, svg);
      box(pg, -36, -6, 72, 92, BLUE, 26); el("circle", Object.assign({ cy: -34, r: 26, fill: PALE }, S), pg); [-9, 9].forEach((x) => el("circle", { cx: x, cy: -36, r: 3, fill: INK }, pg));
      txt(svg, 128, 428, "1 engineer, 2,130 words", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      const GX = 360, GY = 138, sq = [];
      for (let r = 0; r < 7; r++) for (let c = 0; c < 10; c++) sq.push({ r, c, n: el("rect", { x: GX + c * 38, y: GY + r * 34, width: 28, height: 26, rx: 6, fill: LIL, stroke: INK, "stroke-width": 2 }, svg) });
      txt(svg, GX + 181, GY + 262, "About 70 agents at a time", { "text-anchor": "middle", "font-size": 21, "font-weight": 700 });
      const bub = [0, 1, 2, 3, 4].map(() => { const g = el("g", {}, svg); box(g, -24, -16, 48, 30, "#fff", 10); el("path", Object.assign({ d: "M-12 14 L-18 24 L-2 14", fill: "#fff", "stroke-linejoin": "round" }, S), g); [-10, 0, 10].forEach((x) => el("circle", { cx: x, cy: -1, r: 3, fill: INK }, g)); return g; });
      const cnt = txt(svg, 400, 474, "", { "text-anchor": "middle", "font-size": 26, "font-weight": 700 });
      box(svg, 120, 500, 560, 48, SOFT, 14);
      const bar = el("rect", { x: 120, y: 500, width: 0, height: 48, rx: 14, fill: MINT, stroke: INK, "stroke-width": 2.5 }, svg);
      const pr = txt(svg, 140, 532, "Over 98% pass rate", { "font-size": 22, "font-weight": 700 });
      restart(svg, api);
      return (t) => {
        bub.forEach((g, i) => { const a = 0.4 + i * 0.55, k = seg(t, a, a + 1.0); g.setAttribute("transform", `translate(${lerp(180, 350, io(k))} ${250 - Math.sin(Math.PI * k) * 40 - i * 4})`); see(g, k > 0 && k < 1 ? 1 : 0); });
        sq.forEach((s) => { const on = t > 1.2 && Math.sin(t * 3.4 - (s.c + s.r) * 0.55) > 0.35; s.n.setAttribute("fill", on ? YEL : LIL); });
        const k = seg(t, 2.6, 3.0); cnt.textContent = "Over 375,000 lines of code and tests"; see(cnt, k * 2); cnt.setAttribute("transform", `translate(400 466) scale(${Math.max(0.01, bk(k)).toFixed(3)}) translate(-400 -466)`);
        bar.setAttribute("width", 560 * 0.98 * oc(seg(t, 4.9, 6.2))); see(pr, seg(t, 5.8, 6.2));
      };
    },
  };

  /* ---- title card, 16 by 9: a paper card with seven dots that fill in once ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "What can GPT-Ada do?", "7 things from OpenAI's demos", "OpenAI, 21 Dec 2026");
      box(svg, 560, 404, 340, 92, "#fff", 16);
      const cs = [YEL, MINT, BLUE, LIL, SKY, YEL, MINT], d = cs.map((c, i) => el("circle", Object.assign({ cx: 602 + i * 43, cy: 450, r: 15, fill: SOFT }, S), svg));
      return (t) => d.forEach((n, i) => n.setAttribute("fill", t >= 0.5 + i * 0.25 ? cs[i] : SOFT));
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
