/* Bright coded scenes for "Moving to Claude Opus 5.6". Vanilla JS, no library.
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

  /* a round rubber stamp with one word */
  const seal = (p, r, s, fill) => { const g = el("g", {}, p); el("circle", Object.assign({ r, fill }, S), g); el("circle", { r: r - r * 0.13, fill: "none", stroke: INK, "stroke-width": 1.5, "stroke-dasharray": "3 4" }, g); txt(g, 0, r * 0.2, s, { "text-anchor": "middle", "font-family": MONO, "font-size": s.length > 3 ? r * 0.48 : r * 0.68, "font-weight": 700 }); return g; };

  /* ---- four requests fail, then each gets its fix ---- */
  SC.errors = {
    w: 800, h: 600, dur: 11, still: 10,
    build(svg, api) {
      const c = el("g", {}, svg); box(c, 40, 24, 720, 552, "#fff", 22);
      const rows = [["data retention", 0, "30 day retention or eligible ZDR", "400", LIL], ["edited earlier turns", 0, "keep history append only", "400", LIL], ['speed: "fast"', 1, "standard speed", "error", SKY], ["batch max_tokens over 128,000", 1, "128,000 or fewer", "error", SKY]].map(([a, mono, b, s, f], i) => {
        const y = 24 + i * 138; if (i) ln(c, `M64 ${y} H736`, { stroke: MUTE, "stroke-width": 1.5, "stroke-dasharray": "3 8" });
        txt(c, 72, y + 56, a, { "font-size": mono ? 25 : 28, "font-weight": 700, "font-family": mono ? MONO : SANS });
        const g = el("g", {}, svg); ln(g, `M80 ${y + 76} v14 q0 10 10 10 h20 m-8 -8 l9 8 l-9 8`, { "stroke-width": 3 });
        chip(g, 124, y + 100, b, { fill: MINT, an: "s", size: 22, h: 44, rx: 12 });
        const st = el("g", {}, svg), z = seal(st, 46, s, f), k = tickAt(svg, 686, y + 69, 36);
        return { y, g, st, k };
      });
      restart(svg, api);
      return (t) => {
        see(c, seg(t, 0, 0.5));
        rows.forEach((r, i) => {
          const a = 1.0 + i * 0.75, b = 5.0 + i * 1.1, k = seg(t, a, a + 0.32), f = seg(t, b, b + 0.5), z = seg(t, b + 0.3, b + 0.7);
          move(r.st, 686, r.y + 69, -10, lerp(2, 1, k * k) * (1 - z)); see(r.st, k * 3 * (z < 1 ? 1 : 0));
          r.g.setAttribute("transform", `translate(${-40 * (1 - oc(f))} 0)`); see(r.g, f * 1.5);
          see(r.k.g, seg(t, b + 0.6, b + 0.8)); r.k.set(seg(t, b + 0.7, b + 1.1));
        });
      };
    },
  };

  /* ---- the request before, then the request after ---- */
  SC.swap = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      box(svg, 50, 46, 700, 420, "#fff", 20);
      el("path", Object.assign({ d: "M50 100 V66 Q50 46 70 46 H730 Q750 46 750 66 V100 Z", fill: LIL }, S), svg); [0, 1, 2].forEach((i) => el("circle", { cx: 82 + i * 26, cy: 73, r: 8, fill: "#fff", stroke: INK, "stroke-width": 2 }, svg));
      el("rect", { x: 52, y: 101, width: 700 - 4, height: 363, fill: "none" }, svg);
      const cid = el("clipPath", { id: "o56m-c" }, svg); el("rect", { x: 52, y: 102, width: 696, height: 362 }, cid);
      const body = el("g", { "clip-path": "url(#o56m-c)" }, svg), Y = [172, 282, 392];
      const line = (y, s) => { const g = el("g", {}, body), hi = el("rect", { x: 74, y: y - 36, width: 652, height: 54, rx: 10, fill: MINT, opacity: 0 }, g), t = txt(g, 92, y, s, { "font-family": MONO, "font-size": 25, "font-weight": 700 }); return { g, hi, t }; };
      const l1 = line(Y[0], ""), l2 = line(Y[1], ""), old = line(Y[2], '"thinking": { "type": "between_tools" }'), nw = line(Y[2], '"output_config": { "effort": "low" }');
      old.hi.setAttribute("fill", YEL);
      const tg = chip(svg, 400, 528, "between_tools returns a 400 error", { fill: YEL, size: 24 }).g;
      restart(svg, api);
      return (t) => {
        const o = io(seg(t, 1.8, 2.8)), n = oc(seg(t, 2.9, 3.7)), c = io(seg(t, 4.3, 5.5)), m = seg(t, 6.1, 6.7);
        old.hi.setAttribute("opacity", seg(t, 1.0, 1.4)); old.g.setAttribute("transform", `translate(${760 * o} 0)`); see(old.g, 1 - o);
        nw.g.setAttribute("transform", `translate(${-760 * (1 - n)} 0)`); nw.hi.setAttribute("opacity", 1);
        l2.t.textContent = `"max_tokens": ${Math.round(lerp(4096, 16000, c))}`; l2.hi.setAttribute("opacity", seg(t, 5.3, 5.7));
        l1.t.textContent = m < 0.5 ? '"model": "claude-sonnet-5-5"' : '"model": "claude-opus-5-6"';
        const f = Math.max(0.02, Math.abs(1 - 2 * m)); l1.t.setAttribute("transform", `translate(0 ${(Y[0] - 9) * (1 - f)}) scale(1 ${f})`); l1.hi.setAttribute("opacity", seg(t, 6.6, 7.0));
        see(tg, seg(t, 7.3, 7.8));
      };
    },
  };

  /* ---- five switches, each clicked to the one setting that works ---- */
  SC.rules = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      const p = el("g", {}, svg); box(p, 22, 22, 756, 500, SOFT, 24);
      const rows = [["thinking", "adaptive"], ["tool_choice", "auto or none"], ["temperature, top_p, top_k", "omit"], ["prefill", "off"], ["computer use", "computer_toolset_20260801"]].map(([a, b], i) => {
        const y = 42 + i * 93, r = box(p, 42, y, 716, 82, "#fff", 14);
        txt(p, 60, y + 49, a, { "font-family": MONO, "font-size": 20, "font-weight": 700 });
        const tr = box(p, 376, y + 22, 66, 38, "#fff", 19), kn = el("circle", Object.assign({ cx: 395, cy: y + 41, r: 13, fill: "#fff" }, S), p);
        const v = txt(p, 458, y + 48, b, { "font-family": MONO, "font-size": 19, "font-weight": 700 });
        return { r, tr, kn, v };
      });
      const foot = txt(svg, 400, 566, "otherwise a 400 error", { "text-anchor": "middle", "font-size": 27, "font-weight": 700 });
      restart(svg, api);
      return (t) => {
        p.setAttribute("transform", `translate(0 ${40 * (1 - oc(seg(t, 0, 0.6)))})`); see(p, seg(t, 0, 0.4));
        rows.forEach((q, i) => { const s = 1.0 + i * 1.15, k = io(seg(t, s, s + 0.35)); q.kn.setAttribute("cx", 395 + 28 * k); q.kn.setAttribute("fill", k > 0.5 ? YEL : "#fff"); q.r.setAttribute("fill", k > 0.5 ? MINT : "#fff"); see(q.v, seg(t, s + 0.25, s + 0.55)); });
        see(foot, seg(t, 7.2, 7.7));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Migrate to", "Claude Opus 5.6", "Anthropic, 21 Dec 2026");
      const g = el("g", { transform: "translate(716 262) rotate(-3)" }, svg); box(g, -184, -120, 368, 230, "#fff", 18);
      ln(g, "M-154 -80 h96 M-154 -48 h190", { "stroke-width": 7, stroke: MUTE }); el("rect", { x: -160, y: -14, width: 292, height: 52, rx: 10, fill: MINT, stroke: INK, "stroke-width": 2 }, g);
      txt(g, -144, 22, "claude-opus-5-6", { "font-family": MONO, "font-size": 29, "font-weight": 700 }); ln(g, "M-154 74 h140", { "stroke-width": 7, stroke: MUTE });
      move(seal(svg, 68, "400", LIL), 852, 380, 10);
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
