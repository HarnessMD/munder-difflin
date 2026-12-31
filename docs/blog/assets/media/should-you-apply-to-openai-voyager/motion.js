/* Bright coded scenes for "Should you apply to OpenAI Voyager". Vanilla JS, no library.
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
  /* a clipboard: pale board, white sheet, soft clip */
  const clipboard = (p, x, y, w, h) => {
    const g = el("g", {}, p);
    box(g, x, y, w, h, PALE, 22); box(g, x + 22, y + 34, w - 44, h - 56, "#fff", 10);
    box(g, x + w / 2 - 70, y - 16, 140, 40, SOFT, 12); el("circle", Object.assign({ cx: x + w / 2, cy: y - 16, r: 9, fill: "#fff" }, S), g);
    return g;
  };
  /* a tick box: white until checked, then mint with an ink tick */
  const tbox = (p, x, y, s) => {
    const r = box(p, x, y, s, s, "#fff", 7), k = s / 30;
    const t = el("path", { d: `M${x + 7 * k} ${y + 16 * k} L${x + 13 * k} ${y + 22 * k} L${x + 24 * k} ${y + 9 * k}`, fill: "none", stroke: INK, "stroke-width": 3.5 * Math.sqrt(k), "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": 32 * k, "stroke-dashoffset": 32 * k }, p);
    return (v) => { r.setAttribute("fill", v > 0 ? MINT : "#fff"); t.setAttribute("stroke-dashoffset", 32 * k * (1 - oc(cl(v)))); };
  };

  /* ---- six checks land on a clipboard, each ticked; then the pill rises ---- */
  SC.gutcheck = {
    w: 800, h: 600, dur: 7, still: 6.4,
    build(svg, api) {
      hd(svg, "Six checks before you apply");
      clipboard(svg, 190, 110, 420, 396);
      const rows = ["Problem chased for years", "An organization", "One use case", "Eligibility checks", "No public price", "Codex or API"].map((s, i) => {
        const g = el("g", {}, svg), y = 168 + i * 52;
        const set = tbox(g, 244, y, 30); txt(g, 292, y + 23, s, { "font-size": 22, "font-weight": 600 });
        if (i) ln(g, `M244 ${y - 11} H556`, { stroke: MUTE, "stroke-width": 1.5, "stroke-dasharray": "3 8" });
        return { g, set, a: 0.6 + i * 0.35 };
      });
      const pill = chip(svg, 400, 552, "Pass all six: register interest", { fill: PALE, size: 22 }).g;
      restart(svg, api);
      return (t) => {
        rows.forEach((r) => { const k = seg(t, r.a, r.a + 0.3); see(r.g, k * 2); r.g.setAttribute("transform", `translate(${-24 * (1 - oc(k))} 0)`); r.set(seg(t, r.a + 0.25, r.a + 0.5)); });
        const q = seg(t, 3.0, 3.5); see(pill, q * 2); pill.setAttribute("transform", `translate(0 ${30 * (1 - oc(q))})`);
      };
    },
  };

  /* ---- the path splits at a signpost: organizations go to Apply, one person to Skip for now ---- */
  SC.fork = {
    w: 800, h: 600, dur: 8, still: 7.2,
    build(svg, api) {
      hd(svg, "Apply or skip", 44);
      const dL = "M400 590 V400 C400 300 190 300 190 140", dR = "M400 590 V400 C400 300 610 300 610 140";
      const pL = el("path", { d: dL, fill: "none", stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, svg), pR = el("path", { d: dR, fill: "none", stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, svg);
      const LL = pL.getTotalLength(), LR = pR.getTotalLength();
      [pL, pR].forEach((p, i) => p.setAttribute("stroke-dasharray", `${i ? LR : LL} ${i ? LR : LL}`));
      /* the small signpost at the split */
      const sp = el("g", {}, svg); box(sp, 438, 360, 10, 70, PALE, 3);
      el("path", Object.assign({ d: "M448 368 H492 L502 378 L492 388 H448 Z", fill: SOFT, "stroke-linejoin": "round" }, S), sp);
      el("path", Object.assign({ d: "M438 394 H404 L394 404 L404 414 H438 Z", fill: SOFT, "stroke-linejoin": "round" }, S), sp);
      const sL = chip(svg, 190, 112, "Apply", { fill: LIL, size: 26, h: 54, rx: 12 }).g, sR = chip(svg, 610, 112, "Skip for now", { fill: SOFT, size: 26, h: 54, rx: 12 }).g;
      const tg = chip(svg, 610, 172, "Wait for broadly available models", { fill: "#fff", size: 16 }); tg.r.setAttribute("stroke", MUTE);
      const cL = el("g", {}, svg); box(cL, -120, -40, 240, 80, SKY, 14); txt(cL, 0, -6, "Company or research", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 }); txt(cL, 0, 20, "organization", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      const cR = el("g", {}, svg); chip(cR, 0, 0, "One person", { fill: YEL, size: 21, h: 56, rx: 14 });
      restart(svg, api);
      return (t) => {
        const dr = oc(seg(t, 0.2, 1.4)); pL.setAttribute("stroke-dashoffset", LL * (1 - dr)); pR.setAttribute("stroke-dashoffset", LR * (1 - dr)); see(sp, seg(t, 1.0, 1.3));
        see(sL, seg(t, 1.3, 1.6)); see(sR, seg(t, 1.4, 1.7));
        const a = io(seg(t, 1.8, 3.4)), b = io(seg(t, 3.6, 5.2));
        const P = pL.getPointAtLength(LL * lerp(0.08, 0.83, a)), Q = pR.getPointAtLength(LR * lerp(0.08, 0.83, b));
        cL.setAttribute("transform", `translate(${P.x} ${P.y})`); see(cL, seg(t, 1.7, 1.9));
        cR.setAttribute("transform", `translate(${Q.x} ${Q.y})`); see(cR, seg(t, 3.5, 3.7));
        see(tg.g, seg(t, 5.4, 5.9));
      };
    },
  };

  /* ---- the locked GPT-Ada box steps aside; three picks outside Voyager rise in its place ---- */
  SC.swap = {
    w: 800, h: 600, dur: 8, still: 7.2,
    build(svg, api) {
      hd(svg, "Outside Voyager");
      const lk = el("g", {}, svg);
      box(lk, -150, -100, 300, 200, LIL, 22);
      el("path", { d: "M-22 -34 V-50 Q-22 -72 0 -72 Q22 -72 22 -50 V-34", fill: "none", stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, lk);
      box(lk, -32, -36, 64, 50, YEL, 8); el("circle", { cx: 0, cy: -14, r: 6, fill: INK }, lk); ln(lk, "M0 -10 V2", { "stroke-width": 4 });
      txt(lk, 0, 54, "GPT-Ada", { "text-anchor": "middle", "font-size": 32, "font-weight": 700 });
      chip(lk, 96, -100, "Invite only", { fill: SOFT, size: 22 });
      const cards = [["GPT-6.3 Astra", "in Codex", BLUE], ["Munder Difflin", "runs Codex", YEL], ["Claude Fable 5.2", "", LIL]].map(([name, tag, dot], i) => {
        const g = el("g", {}, svg), cx = 160 + i * 240;
        box(g, cx - 108, 196, 216, 176, "#fff", 18); el("circle", Object.assign({ cx: cx - 78, cy: 230, r: 13, fill: dot }, S), g);
        txt(g, cx, 292, name, { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
        if (tag) chip(g, cx, 334, tag, { fill: SOFT, size: 17 });
        const k = tickAt(g, cx + 76, 230, 15);
        return { g, k, a: 2.7 + i * 0.7 };
      });
      restart(svg, api);
      return (t) => {
        const m = io(seg(t, 1.5, 2.4)); lk.setAttribute("transform", `translate(${lerp(400, 140, m)} ${lerp(290, 492, m)}) scale(${lerp(1, 0.7, m)})`);
        cards.forEach((c) => { const k = seg(t, c.a, c.a + 0.5); see(c.g, k * 2); c.g.setAttribute("transform", `translate(0 ${160 * (1 - oc(k))})`); const q = seg(t, c.a + 0.45, c.a + 0.8); see(c.k.g, q * 4); c.k.set(q); });
      };
    },
  };

  /* ---- title card, 16 by 9: a clipboard with one tick box that fills after a beat ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Should you apply to", "OpenAI Voyager?", "OpenAI, 21 Dec 2026");
      clipboard(svg, 676, 92, 228, 380);
      const set = tbox(svg, 750, 242, 80);
      return (t) => set(seg(t, 1.0, 1.6));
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
