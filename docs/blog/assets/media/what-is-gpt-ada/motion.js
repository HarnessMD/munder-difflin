/* Bright coded scenes for "What is GPT-Ada". Vanilla JS, no library.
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

  /* a chip: a square body with pins on four sides; draw(k) traces the outline, then shows the pins and the core */
  const chipIcon = (p, x, y, w, fill, label) => {
    const g = el("g", {}, p), n = 5, step = w / (n + 1), per = 4 * w;
    let d = "";
    for (let i = 1; i <= n; i++) { const o = i * step; d += `M${x + o} ${y} v-22 M${x + o} ${y + w} v22 M${x} ${y + o} h-22 M${x + w} ${y + o} h22 `; }
    const pins = el("path", { d, stroke: INK, "stroke-width": 5, "stroke-linecap": "round", fill: "none" }, g);
    const body = el("rect", { x, y, width: w, height: w, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 3, "stroke-dasharray": per, "stroke-dashoffset": 0 }, g);
    const core = el("rect", Object.assign({ x: x + w * 0.2, y: y + w * 0.2, width: w * 0.6, height: w * 0.6, rx: 10, fill }, S), g);
    const t = txt(g, x + w / 2, y + w / 2 + 8, label, { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
    return { g, draw(k) {
      body.setAttribute("stroke-dashoffset", per * (1 - seg(k, 0, 0.7)));
      pins.setAttribute("opacity", seg(k, 0.6, 0.85));
      core.setAttribute("opacity", seg(k, 0.8, 1)); t.setAttribute("opacity", seg(k, 0.8, 1));
    } };
  };

  /* ---- a written spec goes in, a chip core is drawn, three bars show the estimated throughput ---- */
  SC.chip = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      head(svg, "A chip core drawn from a written spec");
      box(svg, 100, 120, 170, 210, PALE, 10);
      for (let i = 0; i < 6; i++) el("path", { d: `M122 ${156 + i * 28} H${i % 3 === 2 ? 206 : 248}`, stroke: i ? MUTE : INK, "stroke-width": 3, "stroke-linecap": "round" }, svg);
      txt(svg, 185, 384, "Written spec", { "text-anchor": "middle", "font-size": 20 });
      const arrow = el("path", { d: "M300 225 H392 M378 213 L394 225 L378 237", stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }, svg);
      const c = chipIcon(svg, 450, 120, 210, LIL, "RISC-V");
      const cl2 = txt(svg, 555, 384, "64 bit core", { "text-anchor": "middle", "font-size": 20, opacity: 0 });
      txt(svg, 100, 426, "Estimated throughput, reference core = 1x", { "font-size": 16, "font-weight": 500, fill: MUTE });
      const rows = [["GPT-Ada", 5.0, MINT, "5.0x"], ["GPT-6.3 Astra", 2.1, BLUE, "2.1x"], ["GPT-6.2 Astra", 1.6, SKY, "1.6x"]].map(([s, v, col, lab], i) => {
        const y = 442 + i * 44;
        txt(svg, 100, y + 22, s, { "font-size": 20 });
        const r = el("rect", Object.assign({ x: 290, y, width: 0, height: 30, rx: 8, fill: col, opacity: 0 }, S), svg);
        const t = txt(svg, 302, y + 22, lab, { "font-family": MONO, "font-size": 20, "font-weight": 700, opacity: 0 });
        return { r, t, w: v * 80 };
      });
      svg.addEventListener("click", () => api.seek(0));
      return (t) => {
        arrow.setAttribute("opacity", seg(t, 0.8, 1.3));
        c.draw(seg(t, 1.3, 4.3));
        cl2.setAttribute("opacity", seg(t, 4.1, 4.6));
        rows.forEach((row, i) => {
          const k = oc(seg(t, 5.0 + i * 0.7, 6.2 + i * 0.7)), w = row.w * k;
          row.r.setAttribute("width", w); row.r.setAttribute("opacity", k > 0 ? 1 : 0);
          row.t.setAttribute("x", 302 + w); row.t.setAttribute("opacity", seg(k, 0.6, 1));
        });
      };
    },
  };

  /* ---- a hardware bill loses its line items while a column shrinks from $100 million to $28 million ---- */
  SC.bill = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      head(svg, "GPU kernels rewritten by GPT-Ada");
      el("path", Object.assign({ d: "M90 104 H370 V524 " + "l-20 -14 l-20 14 ".repeat(7) + "Z", fill: "#fff", "stroke-linejoin": "round" }, S), svg);
      txt(svg, 230, 152, "Hardware bill", { "text-anchor": "middle", "font-size": 24, "font-weight": 700 });
      el("path", { d: "M114 174 H346", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 6" }, svg);
      const items = [];
      for (let i = 0; i < 7; i++) {
        const y = 206 + i * 32, g = el("g", {}, svg);
        el("rect", { x: 114, y: y - 9, width: 18, height: 18, rx: 4, fill: SKY, stroke: INK, "stroke-width": 2 }, g);
        el("path", { d: `M146 ${y} H${i % 2 ? 236 : 258}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g);
        el("path", { d: `M300 ${y} H346`, stroke: MUTE, "stroke-width": 3, "stroke-linecap": "round" }, g);
        items.push(g);
      }
      el("path", { d: "M114 428 H346", stroke: INK, "stroke-width": 2.5 }, svg);
      const before = txt(svg, 230, 474, "$100 million", { "text-anchor": "middle", "font-family": MONO, "font-size": 28, "font-weight": 700 });
      const after = txt(svg, 230, 474, "$28 million", { "text-anchor": "middle", "font-family": MONO, "font-size": 28, "font-weight": 700, opacity: 0 });
      /* the column: a dashed ghost at full height, a solid block that shrinks to 28% of it */
      el("rect", { x: 500, y: 140, width: 130, height: 360, rx: 10, fill: "none", stroke: MUTE, "stroke-width": 2.5, "stroke-dasharray": "7 8" }, svg);
      txt(svg, 565, 126, "$100 million", { "text-anchor": "middle", "font-size": 20, "font-weight": 700, fill: MUTE });
      const col = el("rect", Object.assign({ x: 500, y: 140, width: 130, height: 360, rx: 10, fill: YEL }, S), svg);
      const lab = txt(svg, 565, 384, "$28 million", { "text-anchor": "middle", "font-size": 22, "font-weight": 700, opacity: 0 });
      el("path", Object.assign({ d: "M468 500 H662", "stroke-linecap": "round" }, S), svg);
      const same = tag(svg, 565, 522, "Same traffic", SOFT, { opacity: 0 });
      svg.addEventListener("click", () => api.seek(0));
      return (t) => {
        const k = io(seg(t, 2.0, 6.0)), h = lerp(360, 100.8, k);
        col.setAttribute("height", h); col.setAttribute("y", 500 - h); col.setAttribute("fill", k > 0.98 ? MINT : YEL);
        items.forEach((g, i) => g.setAttribute("opacity", i < 2 ? 1 : 1 - 0.88 * seg(t, 2.0 + (6 - i) * 0.7, 2.6 + (6 - i) * 0.7)));
        const swap = seg(t, 5.6, 6.2);
        before.setAttribute("opacity", 1 - swap); after.setAttribute("opacity", swap);
        lab.setAttribute("opacity", seg(t, 6.2, 6.8));
        same.setAttribute("opacity", seg(t, 6.8, 7.4));
      };
    },
  };

  /* ---- air flows over a car outline; the drag arrows behind it and the After bar shrink by 9.3% ---- */
  SC.drag = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      head(svg, "Mazda CX-5, simulated drag");
      const air = ["M60 252 C200 252 250 192 400 192 S620 232 740 240", "M60 200 C220 200 280 152 400 152 S620 182 740 190", "M60 150 C240 150 300 116 400 116 S600 136 740 140"]
        .map((d) => el("path", { d, stroke: BLUE, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-dasharray": "12 12" }, svg));
      el("path", Object.assign({ d: "M60 402 H740", "stroke-linecap": "round" }, S), svg);
      /* the car, nose to the left */
      el("path", Object.assign({ d: "M230 372 V322 Q232 302 260 298 L312 290 L350 242 Q358 232 375 232 H490 Q505 232 512 244 L540 292 L560 298 Q572 302 572 322 V372 Z", fill: "#fff", "stroke-linejoin": "round" }, S, { "stroke-width": 3 }), svg);
      el("path", Object.assign({ d: "M338 286 L366 250 H424 V286 Z M438 250 H486 L508 286 H438 Z", fill: SKY, "stroke-linejoin": "round" }, S), svg);
      [300, 505].forEach((x) => { el("circle", Object.assign({ cx: x, cy: 372, r: 30, fill: SOFT }, S, { "stroke-width": 3 }), svg); el("circle", { cx: x, cy: 372, r: 9, fill: INK }, svg); });
      /* drag: three arrows behind the car, each with a dashed ghost at its first length */
      const L0 = 120, arrows = [300, 328, 356].map((y) => {
        el("path", { d: `M592 ${y} H${592 + L0}`, stroke: MUTE, "stroke-width": 2.5, "stroke-dasharray": "4 6", "stroke-linecap": "round" }, svg);
        return { y, n: el("path", { stroke: INK, "stroke-width": 4, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0 }, svg) };
      });
      txt(svg, 652, 276, "Drag", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      txt(svg, 90, 462, "Before", { "font-size": 20 }); txt(svg, 90, 512, "After", { "font-size": 20 });
      box(svg, 190, 440, 430, 30, SOFT, 8);
      const aft = el("rect", Object.assign({ x: 190, y: 490, width: 0, height: 30, rx: 8, fill: MINT, opacity: 0 }, S), svg);
      const less = tag(svg, 696, 490, "9.3% lower", MINT, { opacity: 0 });
      svg.addEventListener("click", () => api.seek(0));
      return (t, now = 0) => {
        air.forEach((n, i) => n.setAttribute("stroke-dashoffset", -(((now || t) * 70 + i * 9) % 24)));
        const cut = io(seg(t, 4.2, 6.0)), len = L0 * (1 - 0.093 * cut);
        arrows.forEach((a, i) => {
          a.n.setAttribute("d", `M592 ${a.y} H${592 + len} M${592 + len - 12} ${a.y - 9} L${592 + len} ${a.y} L${592 + len - 12} ${a.y + 9}`);
          a.n.setAttribute("opacity", seg(t, 1.0 + i * 0.3, 1.5 + i * 0.3));
        });
        const grow = oc(seg(t, 2.6, 3.6));
        aft.setAttribute("width", 430 * grow * (1 - 0.093 * cut)); aft.setAttribute("opacity", grow > 0 ? 1 : 0);
        less.setAttribute("opacity", seg(t, 6.2, 6.8));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Concepts", "What is", "GPT-Ada?", "OpenAI, 21 Dec 2026");
      chipIcon(svg, 660, 170, 200, LIL, "Ada").draw(1);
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
