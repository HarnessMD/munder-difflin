/* Bright coded scenes for "Claude Sonnet 5.6 on the Free plan". Vanilla JS, no library.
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

  /* ---- a chat window on the Free plan; its model menu opens on Sonnet ---- */
  SC.picker = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      const w = el("g", {}, svg); box(w, 80, 44, 640, 336, "#fff", 24);
      bot(w, 136, 128, 54, MINT); [[190, 104, 300], [190, 136, 230], [190, 168, 270]].forEach(([x, y, l]) => ln(w, `M${x} ${y} h${l}`, { stroke: MUTE, "stroke-width": 8, opacity: 0.45 }));
      box(w, 108, 278, 584, 74, SOFT, 18); el("circle", Object.assign({ cx: 654, cy: 315, r: 21, fill: MINT }, S), w); ln(w, "M654 325 V305 M645 313 L654 304 L663 313", { "stroke-width": 3.5 });
      const bd = el("g", {}, svg); chip(bd, 0, 0, "Free plan", { fill: YEL, size: 28, h: 58 });
      const m = el("g", { "clip-path": "url(#o56f-m)" }, svg), cr = el("rect", { x: 100, y: 392, width: 360, height: 0 }, el("clipPath", { id: "o56f-m" }, svg));
      box(m, 108, 398, 330, 158, "#fff", 16); const hi = box(m, 118, 408, 310, 66, MINT, 10);
      txt(m, 140, 451, "Sonnet 5.6", { "font-size": 30, "font-weight": 700 }); txt(m, 140, 525, "Haiku", { "font-size": 30, "font-weight": 700 });
      const d = el("g", {}, svg); chip(d, 0, 0, "default", { fill: YEL, size: 27, an: "s", h: 54 }); ln(d, "M-26 0 H-4");
      restart(svg, api);
      return (t) => {
        see(w, seg(t, 0, 0.6)); const b = seg(t, 1.0, 1.5); move(bd, 640, 48, 0, Math.max(0.01, bk(b))); see(bd, b * 4);
        cr.setAttribute("height", 172 * oc(seg(t, 2.0, 2.9)));
        const h = seg(t, 3.3, 4.4); hi.setAttribute("y", h < 0.55 ? lerp(330, 482, io(h / 0.55)) : lerp(482, 408, io((h - 0.55) / 0.45))); see(hi, h * 8);
        const k = seg(t, 4.8, 5.3); move(d, 466, 441, 0, Math.max(0.01, bk(k))); see(d, k * 4);
      };
    },
  };

  /* ---- two shelves: six things on the free one, three on the locked one ---- */
  SC.shelves = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      const fr = ln(svg, "M36 40 V574 M764 40 V574", { "stroke-width": 9, "stroke-dasharray": 540 }), up = el("g", {}, svg), lo = el("g", {}, svg);
      const bx = (s, c, r, fill, y) => { const g = el("g", {}, svg); box(g, 0, 0, 226, 64, fill, 10); txt(g, 113, 41, s, { "text-anchor": "middle", "font-size": 24, "font-weight": 700 }); return { g, x: 52 + c * 235, y: y - r * 66 }; };
      const fs = ["Sonnet 5.6", "Haiku", "Search the web", "Memory", "Create Artifacts", "Up to 5 Projects"].map((s, i) => bx(s, i % 3, Math.floor(i / 3), MINT, 414)), ps = ["Opus 5.6", "Claude Code", "Claude Duet"].map((s, i) => bx(s, i, 0, BLUE, 98));
      const plank = (g, y, s) => { box(g, 24, y, 752, 62, "#fff", 10); txt(g, 56, y + 41, s, { "font-size": 28, "font-weight": 700 }); };
      plank(up, 164, "Paid plans"); plank(lo, 480, "Free plan"); svg.appendChild(up); svg.appendChild(lo);
      const pk = el("g", {}, svg), sh = ln(pk, "M-13 -2 V-12 A13 13 0 0 1 13 -12 V-2", { "stroke-width": 5 }); box(pk, -21, -3, 42, 30, MUTE, 6); el("circle", { cy: 10, r: 4, fill: "#fff" }, pk); ln(pk, "M0 12 V18", { stroke: "#fff", "stroke-width": 3 });
      restart(svg, api);
      return (t) => {
        fr.setAttribute("stroke-dashoffset", 540 * (1 - oc(seg(t, 0, 0.7)))); [up, lo].forEach((g) => see(g, seg(t, 0.4, 0.8)));
        const go = (a, s0) => a.forEach((b, i) => { const s = s0 + (Math.floor(i / 3) * 3 + 2 - (i % 3)) * 0.5, k = oc(seg(t, s, s + 0.7)); move(b.g, lerp(-240, b.x, k), b.y); });
        go(fs, 0.9); go(ps, 4.6);
        const d = seg(t, 6.5, 7.0); move(pk, 722, lerp(40, 184, d * d)); see(pk, d * 5); sh.setAttribute("transform", `translate(0 ${-7 * (1 - seg(t, 7.1, 7.3))})`);
      };
    },
  };

  /* ---- the paid plans' bar is twice as long while the leaves run from 21 Dec to 3 Jan ---- */
  SC.calendar = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      txt(svg, 60, 104, "Pro, Max, Ultra, Team, Enterprise", { "font-size": 27, "font-weight": 700 });
      box(svg, 60, 136, 660, 84, "none", 14, { "stroke-dasharray": "4 9", stroke: MUTE });
      const b = box(svg, 60, 136, 330, 84, BLUE, 14); ln(svg, "M390 122 V236", { "stroke-width": 4, "stroke-dasharray": "9 9" });
      const tg = chip(svg, 720, 96, "up to 2x", { fill: YEL, size: 26, an: "e", h: 52 }).g;
      const W = 108, X = (i) => 48 + i * 119, Y = 330; ln(svg, `M34 ${Y - 12} H766`, { "stroke-width": 5 });
      const lv = ["21 Dec", "", "", "", "", "3 Jan"].map((s, i) => { ln(svg, `M${X(i) + 26} ${Y - 12} v22 M${X(i) + W - 26} ${Y - 12} v22`, { "stroke-width": 3 }); const g = el("g", {}, svg), l = leaf(g, X(i), Y, s, W, s ? "#fff" : SOFT); l.t.setAttribute("y", Y + 72); l.t.setAttribute("font-size", 25); if (!s) ln(g, `M${X(i) + 24} ${Y + 48} h60 M${X(i) + 24} ${Y + 72} h40`, { stroke: MUTE, "stroke-width": 5, opacity: 0.45 }); return g; });
      const pt = el("g", {}, svg); chip(pt, 742, 500, "4 p.m. PT", { fill: YEL, size: 25, an: "e", h: 52 }); ln(pt, `M${X(5) + W / 2} 446 V472`);
      restart(svg, api);
      return (t) => {
        lv.forEach((g, i) => { const s = 0.6 + i * 1.05, k = seg(t, s, s + 0.5), f = bk(k); g.setAttribute("transform", `translate(0 ${(Y - 12) * (1 - f)}) scale(1 ${Math.max(0.01, f)})`); see(g, k * 6); });
        const k = io(seg(t, 1.0, 2.0)) - io(seg(t, 6.9, 7.8)); b.setAttribute("width", 330 + 330 * k);
        see(tg, seg(t, 2.0, 2.4)); see(pt, seg(t, 6.4, 6.8));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "Claude Sonnet 5.6", "on the Free plan", "Anthropic, 21 Dec 2026");
      ln(svg, "M740 176 C700 120 770 90 748 34", { "stroke-width": 4 });
      const g = el("g", { transform: "rotate(7 740 176)" }, svg);
      el("path", Object.assign({ d: "M740 140 L842 204 Q852 210 852 222 V424 Q852 444 832 444 H648 Q628 444 628 424 V222 Q628 210 638 204 Z", fill: MINT, "stroke-linejoin": "round" }, S), g);
      el("circle", Object.assign({ cx: 740, cy: 182, r: 13, fill: "#fff" }, S), g); txt(g, 740, 356, "$0", { "text-anchor": "middle", "font-family": MONO, "font-size": 104, "font-weight": 700 });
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
