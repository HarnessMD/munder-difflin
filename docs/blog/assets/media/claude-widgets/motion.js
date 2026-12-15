/* Bright coded scenes for "Claude widgets: make your own Home Screen widgets (beta)". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const BLUE2 = "#D6E0FD", LIL2 = "#E8DFFF", SKY2 = "#DCF1FF", MINT2 = "#D8F4E7", YEL2 = "#FFEFC7";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": MONO, "font-size": 32, "font-weight": 700, fill: INK }, a), p); n.textContent = s; return n; };
  const fit = (n, max) => { try { const w = n.getComputedTextLength(); if (w > max) n.setAttribute("font-size", (parseFloat(n.getAttribute("font-size")) * max) / w); } catch (e) { /* not rendered yet */ } return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* a tap target on top of the scene, with a dashed focus ring */
  const hit = (svg, x, y, w, h, label, fn) => {
    const g = el("g", {}, svg);
    el("rect", { x, y, width: w, height: h, rx: 36, fill: "#fff", "fill-opacity": 0 }, g);
    el("rect", { x, y, width: w, height: h, rx: 36, fill: "none", stroke: BLUE, "stroke-width": 3, "stroke-dasharray": "10 10", class: "mg-ring" }, g);
    button(g, label, fn);
    return g;
  };
  /* a rounded box with a soft lilac offset shadow */
  const box = (p, x, y, w, h, fill, rx = 24, off = 14, sw = 3) => {
    const s = el("rect", { x: x + off, y: y + off, width: w, height: h, rx, fill: LIL, "fill-opacity": 0.45 }, p);
    const r = el("rect", { x, y, width: w, height: h, rx, fill, stroke: INK, "stroke-width": sw }, p);
    return [s, r];
  };
  /* a pill centred on 0,0 with its text sized to fit */
  const pill = (p, label, fill, size = 30, font = MONO, max = 0) => {
    const g = el("g", {}, p);
    const t = txt(g, 0, size * 0.35, label, { "text-anchor": "middle", "font-size": size, "font-family": font });
    if (max) fit(t, max);
    const w = t.getComputedTextLength() + size * 1.8, h = size * 2.1;
    const r = el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill, stroke: INK, "stroke-width": 2.5 });
    g.insertBefore(r, t);
    return { g, w, h, r };
  };
  const pop = (n, x, y, k, r = 0) => { n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${Math.max(0, k)})`); n.setAttribute("opacity", k <= 0 ? 0 : 1); };
  const uid = () => "mgf" + (SC._n = (SC._n || 0) + 1);

  /* a generic phone: rounded outline and a grid of plain rounded squares; skip(r, c) leaves a slot empty */
  const TINTS = [BLUE2, LIL2, MINT2, YEL2, SKY2];
  const phone = (p, cx, cy, w, h, skip = () => false) => {
    const g = el("g", {}, p);
    box(g, cx - w / 2, cy - h / 2, w, h, "#fff", w * 0.15, 14, 4);
    const pad = w * 0.06, sx = cx - w / 2 + pad, sy = cy - h / 2 + pad * 1.6, sw = w - 2 * pad, sh = h - pad * 3.2;
    el("rect", { x: sx, y: sy, width: sw, height: sh, rx: w * 0.09, fill: SOFT }, g);
    el("circle", { cx, cy: cy - h / 2 + pad * 0.8, r: pad * 0.22, fill: INK }, g);
    const gap = sw * 0.055, sq = (sw - gap * 5) / 4;
    const slot = (r, c) => [sx + gap + c * (sq + gap), sy + gap + r * (sq + gap)];
    const rows = Math.floor((sh - gap) / (sq + gap)), icons = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < 4; c++) if (!skip(r, c)) {
      const [x, y] = slot(r, c);
      icons.push({ n: el("rect", { x, y, width: sq, height: sq, rx: sq * 0.28, fill: TINTS[(r * 3 + c * 2) % 5], stroke: INK, "stroke-width": 2.5 }, g), x: x + sq / 2, y: y + sq / 2 });
    }
    const area = (r0, n) => { const [x, y] = slot(r0, 0), W = sq * 4 + gap * 3, H = sq * n + gap * (n - 1); return { x, y, W, H, cx: x + W / 2, cy: y + H / 2 }; };
    return { g, sx, sy, sw, sh, sq, gap, slot, icons, area, rx: w * 0.09 };
  };

  /* widget tiles drawn around 0,0; set(k) runs the tile's own little motion from 0 to 1 */
  const tile = (p, kind, w, h) => {
    const g = el("g", {}, p), rx = Math.min(h * 0.2, 40);
    el("rect", { x: -w / 2 + 8, y: -h / 2 + 8, width: w, height: h, rx, fill: LIL, "fill-opacity": 0.45 }, g);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
    let set = () => {};
    if (kind === "water") {
      const gw = h * 0.4, gh = h * 0.62, gx = -w / 2 + h * 0.2, gy = -gh / 2;
      const d = `M${gx} ${gy} H${gx + gw} L${gx + gw * 0.85} ${gy + gh} H${gx + gw * 0.15} Z`, id = uid();
      el("path", { d }, el("clipPath", { id }, g));
      const water = el("rect", { x: gx - 4, y: gy + gh, width: gw + 8, height: 0, fill: SKY, "clip-path": `url(#${id})` }, g);
      el("path", { d, fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
      const tx = gx + gw + h * 0.16, room = w / 2 - tx - h * 0.1;
      const num = fit(txt(g, tx, h * 0.04, "5 of 8", { "font-family": SANS, "font-size": h * 0.27 }), room);
      const step = Math.min(h * 0.14, room / 8);
      const dots = Array.from({ length: 8 }, (_, i) => el("circle", { cx: tx + step * (i + 0.5), cy: h * 0.25, r: step * 0.4, fill: "#fff", stroke: INK, "stroke-width": 2 }, g));
      set = (k) => {
        const lv = gh * (5 / 8) * cl(k), n = Math.round(5 * cl(k));
        water.setAttribute("y", gy + gh - lv); water.setAttribute("height", lv);
        num.textContent = `${n} of 8`; dots.forEach((c, i) => c.setAttribute("fill", i < n ? SKY : "#fff"));
      };
    } else if (kind === "launch" || kind === "meeting") {
      const s = h * 0.56, gx = -w / 2 + h * 0.2, gy = -s / 2, cal = el("g", {}, g);
      el("rect", { x: gx, y: gy, width: s, height: s, rx: s * 0.16, fill: "#fff", stroke: INK, "stroke-width": 3 }, cal);
      el("path", { d: `M${gx} ${gy + s * 0.3} V${gy + s * 0.16} Q${gx} ${gy} ${gx + s * 0.16} ${gy} H${gx + s * 0.84} Q${gx + s} ${gy} ${gx + s} ${gy + s * 0.16} V${gy + s * 0.3} Z`, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, cal);
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) el("circle", { cx: gx + s * (0.25 + 0.25 * c), cy: gy + s * (0.55 + 0.22 * r), r: s * 0.06, fill: r === 1 && c === 2 ? BLUE : LIL }, cal);
      const tx = gx + s + h * 0.16, room = w / 2 - tx - h * 0.1;
      fit(txt(g, tx, -h * 0.08, kind === "meeting" ? "Next meeting" : "Launch in", { "font-family": SANS, "font-size": h * 0.17, "font-weight": 600 }), room);
      fit(txt(g, tx, h * 0.24, kind === "meeting" ? "Join" : "12 days", { "font-family": SANS, "font-size": h * 0.3 }), room);
      const bx = gx + s / 2, by = gy + s;
      set = (k) => cal.setAttribute("transform", `translate(${bx} ${by}) scale(1 ${0.4 + 0.6 * ob(cl(k))}) translate(${-bx} ${-by})`);
    } else if (kind === "score") {
      const pd = h * 0.14, bw = (w - pd * 3) / 2, bh = h - pd * 2;
      const parts = [["W 7", YEL], ["L 4", BLUE2]].map(([s, f], i) => {
        const x = -w / 2 + pd + i * (bw + pd), gg = el("g", {}, g);
        el("rect", { x, y: -bh / 2, width: bw, height: bh, rx: Math.min(bh * 0.2, 24), fill: f, stroke: INK, "stroke-width": 3 }, gg);
        const t = fit(txt(gg, x + bw / 2, h * 0.11, s, { "text-anchor": "middle", "font-size": h * 0.32 }), bw - pd);
        return { t, cx: x + bw / 2 };
      });
      set = (k) => parts.forEach((o, i) => { const q = ob(seg(k, i * 0.3, 0.6 + i * 0.3)); o.t.setAttribute("transform", `translate(${o.cx} 0) scale(${0.5 + 0.5 * q}) translate(${-o.cx} 0)`); });
    }
    return { g, set };
  };

  const SC = {};

  /* ---- 1. a typed prompt folds into a widget tile that lands on a home screen ---- */
  SC.ask = {
    w: 1600, h: 1200, dur: 5.6, still: 5.6, once: true,
    build(svg, api) {
      const EX = [[["Make me a water", "tracker widget"], "water"], [["Make me a launch", "countdown widget"], "launch"], [["Make me a retro pickleball", "scoreboard widget"], "score"]];
      /* the chat */
      box(svg, 90, 150, 760, 900, "#fff", 40, 16);
      el("circle", { cx: 156, cy: 214, r: 24, fill: LIL, stroke: INK, "stroke-width": 2.5 }, svg);
      el("rect", { x: 198, y: 204, width: 200, height: 20, rx: 10, fill: SOFT }, svg);
      el("path", { d: "M90 276 H850", stroke: INK, "stroke-width": 2, "stroke-opacity": 0.15 }, svg);
      el("rect", { x: 130, y: 950, width: 680, height: 70, rx: 35, fill: SOFT }, svg);
      el("rect", { x: 170, y: 978, width: 260, height: 14, rx: 7, fill: "#fff" }, svg);
      el("circle", { cx: 770, cy: 985, r: 26, fill: SKY, stroke: INK, "stroke-width": 2.5 }, svg);
      el("path", { d: "M770 998 V972 M760 982 L770 972 L780 982", stroke: INK, "stroke-width": 3.5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      const bG = el("g", {}, svg);
      el("path", { d: "M204 310 H776 Q810 310 810 344 V480 L846 512 L770 480 H204 Q170 480 170 446 V344 Q170 310 204 310 Z", fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, bG);
      const l1 = txt(bG, 206, 382, "", { "font-family": SANS, "font-size": 44 }), l2 = txt(bG, 206, 446, "", { "font-family": SANS, "font-size": 44 });
      /* the phone */
      const P = phone(svg, 1200, 600, 520, 940, (r) => r < 2), A = P.area(0, 2);
      const slotG = el("rect", { x: A.x, y: A.y, width: A.W, height: A.H, rx: 36, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "8 10", "stroke-opacity": 0.5 }, svg);
      const fold = el("rect", { rx: 34, stroke: INK, "stroke-width": 3 }, svg);
      const tiles = EX.map(([, kind]) => tile(svg, kind, A.W, A.H));
      const BC = [490, 395];
      let cur = 0, full = ["", ""];
      const apply = () => {
        full = EX[cur][0];
        [l1, l2].forEach((n, i) => { n.setAttribute("font-size", 44); n.textContent = full[i]; fit(n, 570); });
        const fs = Math.min(parseFloat(l1.getAttribute("font-size")), parseFloat(l2.getAttribute("font-size")));
        [l1, l2].forEach((n) => n.setAttribute("font-size", fs));
        tiles.forEach((o, i) => o.g.setAttribute("display", i === cur ? "inline" : "none"));
      };
      apply();
      hit(svg, 30, 40, 1540, 1120, "Show another example widget", () => { cur = (cur + 1) % EX.length; apply(); api.seek(0.1); });
      return (t) => {
        const pk = ob(seg(t, 0.1, 0.5));
        bG.setAttribute("transform", `translate(810 480) scale(${Math.max(0, pk)}) translate(-810 -480)`);
        const n = Math.floor(seg(t, 0.5, 2.3) * (full[0].length + full[1].length) + 0.001);
        l1.textContent = full[0].slice(0, Math.min(n, full[0].length)); l2.textContent = full[1].slice(0, Math.max(0, n - full[0].length));
        /* fold: a copy of the bubble flips and shrinks to the tile's size */
        const f = io(seg(t, 2.5, 3.0)), fw = 640 + (A.W * 0.45 - 640) * f, fh = 170 + (A.H * 0.45 - 170) * f;
        fold.setAttribute("x", -fw / 2); fold.setAttribute("y", -fh / 2); fold.setAttribute("width", fw); fold.setAttribute("height", fh);
        fold.setAttribute("fill", f < 0.5 ? SKY : "#fff");
        fold.setAttribute("transform", `translate(${BC[0]} ${BC[1]}) scale(1 ${Math.max(0.02, Math.abs(Math.cos(Math.PI * f)))})`);
        fold.setAttribute("opacity", f > 0 && f < 1 ? 1 : 0);
        /* fly to the home screen on an arc, then land with a squash */
        const p = io(seg(t, 3.0, 4.0)), u = 1 - p, cx = 1010, cy = 40;
        const x = u * u * BC[0] + 2 * u * p * cx + p * p * A.cx, y = u * u * BC[1] + 2 * u * p * cy + p * p * A.cy;
        const s = 0.45 + 0.55 * p, l = Math.sin(seg(t, 4.0, 4.35) * Math.PI), r = -14 * Math.sin(Math.PI * p);
        const T = tiles[cur];
        T.g.setAttribute("transform", `translate(${x} ${y + l * A.H * 0.05}) rotate(${r}) scale(${s * (1 + 0.06 * l)} ${s * (1 - 0.1 * l)})`);
        T.g.setAttribute("opacity", t >= 3.0 ? 1 : 0);
        T.set(oc(seg(t, 4.2, 5.2)));
        slotG.setAttribute("opacity", 1 - seg(t, 3.95, 4.05));
        const hop = Math.sin(seg(t, 4.0, 4.5) * Math.PI);
        P.icons.forEach((o, i) => o.n.setAttribute("transform", `translate(0 ${-10 * hop * (i < 4 ? 1 : 0.5)})`));
      };
    },
  };

  /* ---- 2. how to add one, on iPhone and iPad and on Android ---- */
  SC.steps = {
    w: 1600, h: 1200, dur: 5.2, still: 5.2, once: true,
    build(svg, api) {
      const T = [0.5, 1.35, 2.2, 3.05, 3.9];
      const chip = (cx, y, s, at, maxw = 600) => {
        const g = el("g", {}, svg);
        const r = el("rect", { y, height: 62, rx: 31, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        const tt = fit(txt(g, 0, y + 42, s, { "font-family": SANS, "font-size": 30, "font-weight": 600 }), maxw);
        const w = tt.getComputedTextLength() + 104, x = cx - w / 2;
        r.setAttribute("x", x); r.setAttribute("width", w); tt.setAttribute("x", x + 74);
        const c = el("circle", { cx: x + 36, cy: y + 31, r: 18, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        const tk = el("path", { d: `M${x + 27} ${y + 31} l6 7 l12 -14`, pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1, stroke: INK, "stroke-width": 4, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        return (t) => {
          const on = t >= at, b = Math.sin(seg(t, at, at + 0.35) * Math.PI);
          r.setAttribute("fill", on ? YEL : "#fff"); g.setAttribute("opacity", on ? 1 : 0.45);
          tk.setAttribute("stroke-dashoffset", 1 - oc(seg(t, at + 0.05, at + 0.35)));
          g.setAttribute("transform", `translate(${cx} ${y + 31}) scale(${1 + 0.08 * b}) translate(${-cx} ${-(y + 31)})`);
        };
      };
      const mk = (cx, label, cfg) => {
        txt(svg, cx, 112, label, { "text-anchor": "middle", "font-family": SANS, "font-size": 44 });
        const P = phone(svg, cx, 420, 300, 520, (r) => r < 2), A = P.area(0, 2);
        el("rect", { x: A.x, y: A.y, width: A.W, height: A.H, rx: 22, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "6 8", "stroke-opacity": 0.45 }, P.g);
        const id = uid();
        el("rect", { x: P.sx, y: P.sy, width: P.sw, height: P.sh, rx: P.rx }, el("clipPath", { id }, svg));
        const layer = el("g", { "clip-path": `url(#${id})` }, svg);
        const T1 = tile(layer, "water", A.W, A.H); T1.set(1);
        let card = null, cpill = null;
        if (cfg.card) {
          card = el("g", {}, layer);
          const cw = P.sw - 36, ch = 170, x0 = cx - cw / 2, y0 = P.sy + P.sh * 0.4;
          el("rect", { x: x0, y: y0, width: cw, height: ch, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 3 }, card);
          el("rect", { x: x0 + 20, y: y0 + 24, width: cw * 0.7, height: 14, rx: 7, fill: SOFT }, card);
          el("rect", { x: x0 + 20, y: y0 + 50, width: cw * 0.5, height: 14, rx: 7, fill: SOFT }, card);
          cpill = pill(card, "Add to home screen", SKY, 17, SANS, cw - 60); tf(cpill.g, cx, y0 + ch - 44);
          cfg.pulse[0][1] = cx; cfg.pulse[0][2] = y0 + ch - 44;
        }
        const sheet = el("g", {}, layer), shY = P.sy + P.sh * 0.36;
        el("rect", { x: P.sx, y: shY, width: P.sw, height: P.sh, rx: 28, fill: "#fff", stroke: INK, "stroke-width": 3 }, sheet);
        el("rect", { x: cx - 26, y: shY + 12, width: 52, height: 7, rx: 3.5, fill: SOFT }, sheet);
        fit(txt(sheet, P.sx + 22, shY + 58, cfg.title, { "font-family": SANS, "font-size": 26 }), P.sw - 44);
        const rowH = 48, rows = [0, 1, 2].map((i) => {
          const y = shY + 82 + i * (rowH + 12);
          const r = el("rect", { x: P.sx + 16, y, width: P.sw - 32, height: rowH, rx: 14, fill: SOFT }, sheet);
          el("rect", { x: P.sx + 26, y: y + 8, width: 32, height: 32, rx: 9, fill: TINTS[i + 1], stroke: INK, "stroke-width": 2 }, sheet);
          if (i === 0) txt(sheet, P.sx + 70, y + 33, "Claude", { "font-family": SANS, "font-size": 22 });
          else el("rect", { x: P.sx + 70, y: y + 18, width: 90 - i * 20, height: 12, rx: 6, fill: "#fff" }, sheet);
          return r;
        });
        let edit = null;
        if (cfg.edit) { edit = pill(layer, "Edit", YEL, 18, SANS); tf(edit.g, P.sx + 52, P.sy + 30); }
        const pulses = cfg.pulse.map(() => [el("circle", { r: 14, fill: YEL, stroke: INK, "stroke-width": 2 }, layer), el("circle", { r: 14, fill: "none", stroke: INK, "stroke-width": 3 }, layer)]);
        const home = [cx - 40, P.sy + P.sh * 0.72];
        cfg.pulse.forEach((q) => { if (q[1] == null) { q[1] = home[0]; q[2] = home[1]; } });
        return (t) => {
          /* tile drops in for each span */
          let ts = 0, ty = 0;
          cfg.tile.forEach(([a, b]) => { if (t >= a) { ts = ob(seg(t, a, a + 0.45)) * (1 - io(seg(t, b, b + 0.25))); ty = -60 * (1 - oc(seg(t, a, a + 0.35))); } });
          pop(T1.g, A.cx, A.cy + ty, ts);
          if (card) {
            const ck = io(seg(t, cfg.card[1], cfg.card[1] + 0.3));
            card.setAttribute("transform", `translate(0 ${P.sh * 0.7 * ck})`); card.setAttribute("opacity", 1 - ck);
            cpill.r.setAttribute("fill", t >= cfg.pulse[0][0] + 0.15 ? YEL : SKY);
          }
          const up = ob(seg(t, cfg.sheet[0], cfg.sheet[0] + 0.45)), dn = io(seg(t, cfg.sheet[1], cfg.sheet[1] + 0.3));
          sheet.setAttribute("transform", `translate(0 ${P.sh * 0.7 * (1 - up + dn)})`);
          rows[0].setAttribute("fill", t >= cfg.hi ? YEL : SOFT);
          rows[0].setAttribute("transform", `translate(${cx} ${rows[0].getAttribute("y")}) scale(${1 + 0.06 * Math.sin(seg(t, cfg.hi, cfg.hi + 0.3) * Math.PI)}) translate(${-cx} ${-rows[0].getAttribute("y")})`);
          if (edit) { const e = ob(seg(t, cfg.edit[0], cfg.edit[0] + 0.35)) * (1 - seg(t, cfg.edit[1], cfg.edit[1] + 0.2)); pop(edit.g, P.sx + 52, P.sy + 30, e); }
          const wig = cfg.wig && t >= cfg.wig[0] && t < cfg.wig[1];
          P.icons.forEach((o, i) => o.n.setAttribute("transform", wig ? `rotate(${Math.sin(t * 24 + i * 1.7) * 6} ${o.x} ${o.y})` : ""));
          cfg.pulse.forEach(([at, x, y], i) => {
            const k = seg(t, at, at + 0.7), [dot, ring] = pulses[i], live = k > 0 && k < 1;
            dot.setAttribute("cx", x); dot.setAttribute("cy", y); ring.setAttribute("cx", x); ring.setAttribute("cy", y);
            dot.setAttribute("opacity", live && k < 0.6 ? 1 : 0); ring.setAttribute("r", 14 + 40 * oc(k)); ring.setAttribute("opacity", live ? 1 - k : 0);
          });
        };
      };
      const ip = mk(400, "iPhone and iPad", { pulse: [[T[0], null, null]], wig: [T[0] + 0.2, T[4] + 0.2], edit: [T[1], T[4]], sheet: [T[2], T[4] + 0.1], title: "Add Widget", hi: T[3], tile: [[T[4] + 0.35, 99]] });
      const an = mk(1200, "Android", { card: [0, 1.0], pulse: [[0.5, 0, 0], [T[2], null, null]], sheet: [T[3], T[4] + 0.4], title: "Widgets", hi: T[4], tile: [[1.15, 1.95], [T[4] + 0.6, 99]] });
      const chips = [
        ["Touch and hold", "Edit", "Add Widget", "Claude, then Widgets", "Choose your widget"].map((s, i) => chip(400, 740 + i * 74, s, T[i])),
        chip(1200, 740, "Tap Add to home screen on the chat card", 0.5),
        ...["Touch and hold", "Widgets", "Claude, then your widget"].map((s, i) => chip(1200, 882 + i * 74, s, T[i + 2])),
      ].flat();
      const or = txt(svg, 1200, 852, "or", { "text-anchor": "middle", "font-family": SANS, "font-size": 30, "font-weight": 600, fill: MUTE });
      hit(svg, 30, 40, 1540, 1120, "Replay the steps", () => api.seek(0));
      return (t) => {
        ip(t); an(t); chips.forEach((c) => c(t));
        or.setAttribute("opacity", 0.35 + 0.65 * oc(seg(t, 1.9, 2.2)));
      };
    },
  };

  /* ---- 3. refresh ring, ask counter and a seven day strip ---- */
  SC.refresh = {
    w: 1600, h: 1200, dur: 5.4, still: 5.4, once: true,
    build(root, api) {
      const svg = el("g", { transform: "translate(0 40)" }, root);
      const C = [800, 390], R = 250, D0 = 0.9, DP = 0.6, S = 4.85;
      el("circle", { cx: C[0], cy: C[1], r: R, fill: "none", stroke: SOFT, "stroke-width": 30 }, svg);
      const arc = el("circle", { cx: C[0], cy: C[1], r: R, fill: "none", stroke: YEL, "stroke-width": 30, pathLength: 1, "stroke-dasharray": "0 1", transform: `rotate(-90 ${C[0]} ${C[1]})` }, svg);
      for (let i = 0; i < 12; i++) {
        const a = (i * 30 - 90) * Math.PI / 180, r0 = i % 3 ? R - 8 : R - 15, r1 = i % 3 ? R + 8 : R + 15;
        el("path", { d: `M${C[0] + Math.cos(a) * r0} ${C[1] + Math.sin(a) * r0} L${C[0] + Math.cos(a) * r1} ${C[1] + Math.sin(a) * r1}`, stroke: INK, "stroke-width": i % 3 ? 3 : 5, "stroke-linecap": "round" }, svg);
      }
      const hand = el("circle", { r: 20, fill: YEL, stroke: INK, "stroke-width": 3 }, svg);
      const W = tile(svg, "meeting", 340, 180); W.set(1);
      const badge = el("g", {}, svg), live = el("g", {}, badge), rest = el("g", {}, badge);
      el("circle", { r: 32, fill: MINT, stroke: INK, "stroke-width": 3 }, live);
      el("path", { d: "M13 -7 A14 14 0 1 0 14 5 M14 -17 V-7 H4", stroke: INK, "stroke-width": 4, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, live);
      el("circle", { r: 32, fill: SKY, stroke: INK, "stroke-width": 3 }, rest);
      el("path", { d: "M-7 -11 V11 M7 -11 V11", stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, rest);
      /* left: refresh rate; right: daily asks */
      txt(svg, 470, 372, "usually every", { "text-anchor": "end", "font-family": SANS, "font-size": 36, "font-weight": 600 });
      fit(txt(svg, 470, 444, "15 to 60 min", { "text-anchor": "end", "font-size": 52 }), 400);
      box(svg, 1112, 262, 360, 260, YEL2, 28, 12);
      const cnt = txt(svg, 1292, 400, "30", { "text-anchor": "middle", "font-size": 110 });
      fit(txt(svg, 1292, 456, "asks a day per widget", { "text-anchor": "middle", "font-family": SANS, "font-size": 32, "font-weight": 600 }), 330);
      txt(svg, 1292, 494, "on each device", { "text-anchor": "middle", "font-family": SANS, "font-size": 32, "font-weight": 600 });
      /* seven day strip */
      const days = Array.from({ length: 7 }, (_, i) => {
        const x = 180 + i * 180, y = 710, g = el("g", {}, svg);
        const body = el("rect", { x, y, width: 160, height: 160, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
        el("path", { d: `M${x} ${y + 46} V${y + 22} Q${x} ${y} ${x + 22} ${y} H${x + 138} Q${x + 160} ${y} ${x + 160} ${y + 22} V${y + 46} Z`, fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        txt(g, x + 80, y + 33, "day", { "text-anchor": "middle", "font-family": SANS, "font-size": 24, "font-weight": 600 });
        txt(g, x + 80, y + 128, String(i + 1), { "text-anchor": "middle", "font-size": 64 });
        return { g, body, cx: x + 80, cy: y + 80 };
      });
      const note = el("g", {}, svg);
      const nt = fit(txt(note, 1420, 1010, "open the app weekly or updates pause", { "text-anchor": "end", "font-family": SANS, "font-size": 44 }), 1240);
      const nw = nt.getComputedTextLength();
      note.insertBefore(el("path", { d: `M${1420 - nw} 1028 H1420`, stroke: SKY, "stroke-width": 14, "stroke-linecap": "round" }), nt);
      el("path", { d: "M1340 962 V898 M1326 912 L1340 898 L1354 912", stroke: INK, "stroke-width": 4, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, note);
      let manual = -1, shown = -1;
      hit(svg, 30, 40, 1540, 1120, "Step the days forward", () => { manual = (shown + 1) % 7; api.seek(S); });
      return (t) => {
        const auto = t < D0 ? -1 : Math.min(6, Math.floor((t - D0) / DP));
        const day = manual >= 0 ? manual : auto, since = manual >= 0 ? S : D0 + day * DP, paused = day === 6;
        shown = day;
        /* the ring ticks round once per refresh, and stops when updates pause */
        const pauseAt = manual >= 0 ? (paused ? -1 : 99) : D0 + 6 * DP;
        let fr = 0;
        if (t < pauseAt) { const u = (((t - 0.3) / DP) % 1 + 1) % 1, n = Math.floor(u * 12); fr = t < 0.3 ? 0 : (n + ob(seg(u * 12 - n, 0, 0.6))) / 12; }
        arc.setAttribute("stroke-dasharray", `${fr} 1`);
        const ha = (fr * 360 - 90) * Math.PI / 180;
        hand.setAttribute("cx", C[0] + Math.cos(ha) * R); hand.setAttribute("cy", C[1] + Math.sin(ha) * R);
        hand.setAttribute("fill", paused && t >= pauseAt ? SKY : YEL);
        const b = day >= 0 ? Math.sin(seg(t, since, since + 0.35) * Math.PI) : 0;
        W.g.setAttribute("transform", `translate(${C[0]} ${C[1]}) scale(${1 + 0.07 * b} ${1 - 0.06 * b})`);
        W.g.setAttribute("opacity", paused ? 0.55 : 1);
        live.setAttribute("display", paused ? "none" : "inline"); rest.setAttribute("display", paused ? "inline" : "none");
        live.setAttribute("transform", `rotate(${day >= 0 ? 360 * oc(seg(t, since, since + 0.5)) : 0})`);
        tf(badge, C[0] + 160, C[1] - 82, 1 + 0.15 * b);
        cnt.textContent = String(manual >= 0 ? 30 : Math.round(30 * oc(seg(t, 0.2, 1.4))));
        days.forEach((d, i) => {
          d.body.setAttribute("fill", i === 6 && paused ? SKY : i === day ? YEL : i < day ? MINT2 : "#fff");
          const k = i === day ? Math.sin(seg(t, since, since + 0.35) * Math.PI) : 0;
          d.g.setAttribute("transform", `translate(0 ${-16 * k})`);
        });
        note.setAttribute("opacity", manual >= 0 ? (paused ? 1 : 0.4) : 0.4 + 0.6 * oc(seg(t, D0 + 6 * DP + 0.1, D0 + 6 * DP + 0.5)));
      };
    },
  };

  /* ---- 4. a scheduled task gathers three apps into a digest that feeds a widget ---- */
  SC.agents = {
    w: 1600, h: 1200, dur: 4.8, still: 4.8, once: true,
    build(svg, api) {
      const DG = [800, 640];
      /* dotted routes */
      const dot = (d) => el("path", { d, stroke: INK, "stroke-width": 3, fill: "none", "stroke-dasharray": "2 12", "stroke-linecap": "round" }, svg);
      dot("M800 290 V488");
      const APPS = [["mail", BLUE2, BLUE], ["calendar", YEL2, YEL], ["sheet", MINT2, MINT]];
      APPS.forEach((a, i) => dot(`M404 ${405 + i * 220} Q560 ${405 + i * 220} 640 ${560 + i * 80}`));
      dot("M964 640 Q1080 640 1140 470");
      el("rect", { x: DG[0] - 160, y: DG[1] - 135, width: 320, height: 270, rx: 28, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "8 10", "stroke-opacity": 0.5 }, svg);
      txt(svg, DG[0], DG[1] + 12, "digest", { "text-anchor": "middle", "font-family": SANS, "font-size": 34, "font-weight": 600, fill: MUTE });
      /* the scheduled task */
      const task = el("g", {}, svg);
      box(task, 540, 110, 520, 170, "#fff", 30, 12);
      el("circle", { cx: 630, cy: 195, r: 54, fill: YEL, stroke: INK, "stroke-width": 3.5 }, task);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; el("path", { d: `M${630 + Math.cos(a) * 42} ${195 + Math.sin(a) * 42} L${630 + Math.cos(a) * 48} ${195 + Math.sin(a) * 48}`, stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, task); }
      const hh = el("path", { d: "M0 0 V-26", stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, task);
      const mh = el("path", { d: "M0 0 V-38", stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, task);
      el("circle", { cx: 630, cy: 195, r: 6, fill: INK }, task);
      fit(txt(task, 708, 186, "morning digest", { "font-family": SANS, "font-size": 40 }), 330);
      txt(task, 708, 244, "7:00", { "font-size": 44 });
      const ring = el("circle", { cx: 630, cy: 195, r: 54, fill: "none", stroke: INK, "stroke-width": 3 }, svg);
      /* three connected apps */
      const ICON = [
        (g, x, y) => { el("rect", { x: x - 32, y: y - 22, width: 64, height: 44, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 3 }, g); el("path", { d: `M${x - 30} ${y - 19} L${x} ${y + 4} L${x + 30} ${y - 19}`, stroke: INK, "stroke-width": 3, fill: "none", "stroke-linejoin": "round" }, g); },
        (g, x, y) => { el("rect", { x: x - 28, y: y - 26, width: 56, height: 52, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 3 }, g); el("path", { d: `M${x - 28} ${y - 10} H${x + 28}`, stroke: INK, "stroke-width": 3 }, g); for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) el("circle", { cx: x - 14 + c * 14, cy: y + 2 + r * 13, r: 3.5, fill: INK }, g); },
        (g, x, y) => { el("rect", { x: x - 28, y: y - 26, width: 56, height: 52, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 3 }, g); el("path", { d: `M${x - 28} ${y - 9} H${x + 28} M${x - 28} ${y + 8} H${x + 28} M${x - 9} ${y - 26} V${y + 26} M${x + 10} ${y - 26} V${y + 26}`, stroke: INK, "stroke-width": 2.5 }, g); },
      ];
      APPS.forEach(([name, tint], i) => {
        const y = 330 + i * 220, g = el("g", {}, svg);
        box(g, 100, y, 290, 150, tint, 26, 12);
        ICON[i](g, 162, y + 75);
        fit(txt(g, 214, y + 88, name, { "font-family": SANS, "font-size": 38 }), 160);
      });
      /* the phone */
      const P = phone(svg, 1330, 610, 340, 660, (r) => r < 3), A = P.area(0, 3);
      const tg = el("g", {}, svg);
      el("rect", { x: -A.W / 2 + 7, y: -A.H / 2 + 7, width: A.W, height: A.H, rx: 28, fill: LIL, "fill-opacity": 0.45 }, tg);
      el("rect", { x: -A.W / 2, y: -A.H / 2, width: A.W, height: A.H, rx: 28, fill: "#fff", stroke: INK, "stroke-width": 3 }, tg);
      /* small cards: one per app */
      const cards = APPS.map(([, tint, strong], i) => {
        const g = el("g", {}, svg);
        el("rect", { x: -120, y: -29, width: 240, height: 58, rx: 14, fill: tint, stroke: INK, "stroke-width": 2.5 }, g);
        el("circle", { cx: -88, cy: 0, r: 13, fill: strong, stroke: INK, "stroke-width": 2 }, g);
        el("rect", { x: -62, y: -7, width: 150 - i * 30, height: 14, rx: 7, fill: "#fff", stroke: INK, "stroke-width": 2 }, g);
        return { g, from: [245, 405 + i * 220], mid: [DG[0], DG[1] - 80 + i * 80], end: [A.cx, A.cy - 62 + i * 62], d: 1.3 + i * 0.3 };
      });
      const cap = el("g", {}, svg);
      const ct = txt(cap, 800, 1100, "a scheduled task can feed a widget", { "text-anchor": "middle", "font-family": SANS, "font-size": 50 });
      const cw = ct.getComputedTextLength();
      cap.insertBefore(el("path", { d: `M${800 - cw / 2} 1118 H${800 + cw / 2}`, stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }), ct);
      hit(svg, 30, 40, 1540, 1120, "Run the scheduled task again", () => api.seek(0));
      return (t) => {
        const ck = io(seg(t, 0.3, 1.2));
        hh.setAttribute("transform", `translate(630 195) rotate(${150 + 60 * ck})`);
        mh.setAttribute("transform", `translate(630 195) rotate(${720 * ck})`);
        const sh = seg(t, 1.1, 1.5);
        task.setAttribute("transform", `rotate(${Math.sin(sh * Math.PI * 6) * 2 * (1 - sh)} 800 195)`);
        const rk = seg(t, 1.15, 1.85); ring.setAttribute("r", 54 + 50 * oc(rk)); ring.setAttribute("opacity", rk > 0 && rk < 1 ? 1 - rk : 0);
        const tk = ob(seg(t, 3.0, 3.4)), land = Math.sin(seg(t, 3.55, 3.95) * Math.PI);
        tg.setAttribute("transform", `translate(${A.cx} ${A.cy}) scale(${Math.max(0, tk) * (1 + 0.05 * land)} ${Math.max(0, tk) * (1 - 0.08 * land)})`);
        tg.setAttribute("opacity", tk > 0 ? 1 : 0);
        cards.forEach((c, i) => {
          const p = io(seg(t, c.d, c.d + 0.6)), u = 1 - p, qx = (c.from[0] + c.mid[0]) / 2, qy = Math.min(c.from[1], c.mid[1]) - 120;
          let x = u * u * c.from[0] + 2 * u * p * qx + p * p * c.mid[0], y = u * u * c.from[1] + 2 * u * p * qy + p * p * c.mid[1];
          let s = 0.5 + 0.5 * p;
          const sq = Math.sin(seg(t, c.d + 0.6, c.d + 0.85) * Math.PI);
          const m = io(seg(t, 2.9 + i * 0.08, 3.5 + i * 0.08));
          if (m > 0) { const v = 1 - m, mx = (c.mid[0] + c.end[0]) / 2, my = Math.min(c.mid[1], c.end[1]) - 90; x = v * v * c.mid[0] + 2 * v * m * mx + m * m * c.end[0]; y = v * v * c.mid[1] + 2 * v * m * my + m * m * c.end[1]; s = 1 - 0.2 * m; }
          const ly = m >= 1 ? (y - A.cy) * (1 - 0.08 * land) + A.cy : y;
          c.g.setAttribute("transform", `translate(${x} ${ly}) scale(${s * (1 + 0.05 * (sq + land))} ${s * (1 - 0.08 * (sq + land))})`);
          c.g.setAttribute("opacity", t >= c.d ? 1 : 0);
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 1600, h: 900, dur: 2.6, still: 2.6, once: true,
    build(svg) {
      const card = el("g", {}, svg);
      box(card, 70, 70, 1460, 760, "#FCFAFF", 44, 18);
      const parts = [];
      const lp = pill(svg, "Launch", SKY, 30); parts.push([lp.g, 150 + lp.w / 2, 180]);
      const t1 = el("g", {}, svg); fit(txt(t1, 146, 400, "Claude widgets", { "font-family": SANS, "font-size": 124 }), 830); parts.push([t1, 0, 0]);
      const ln = el("g", {}, svg); fit(txt(ln, 150, 490, "Home Screen widgets from a chat, beta, 14 Dec 2026", { "font-family": SANS, "font-size": 36, "font-weight": 500, fill: MUTE }), 830); parts.push([ln, 0, 0]);
      let cx = 150;
      [["iOS 26.4 or later", MINT], ["Android 12 or later", LIL]].forEach(([s, f]) => {
        const c = pill(svg, s, f, 28, MONO, 380); parts.push([c.g, cx + c.w / 2, 600]); cx += c.w + 24;
      });
      const ph = el("g", {}, svg);
      const P = phone(ph, 1250, 450, 340, 640, (r) => r < 4);
      const A1 = P.area(0, 2), A2 = P.area(2, 2);
      const w1 = tile(ph, "water", A1.W, A1.H), w2 = tile(ph, "launch", A2.W, A2.H);
      const tl = [[w1, A1], [w2, A2]];
      return (t) => {
        const ck = oc(seg(t, 0, 0.45));
        card.setAttribute("opacity", seg(t, 0, 0.2)); card.setAttribute("transform", `translate(0 ${30 * (1 - ck)})`);
        parts.forEach(([g, x, y], i) => { const k = oc(seg(t, 0.25 + i * 0.09, 0.75 + i * 0.09)); g.setAttribute("opacity", k); g.setAttribute("transform", `translate(${x - 30 * (1 - k)} ${y})`); });
        const pk = oc(seg(t, 0.4, 1.0)), pl = Math.sin(seg(t, 1.0, 1.3) * Math.PI);
        ph.setAttribute("transform", `translate(0 ${-200 * (1 - pk) + 10 * pl})`); ph.setAttribute("opacity", seg(t, 0.4, 0.55));
        tl.forEach(([w, A], i) => { const k = ob(seg(t, 1.2 + i * 0.3, 1.65 + i * 0.3)); pop(w.g, A.cx, A.cy, k); w.set(oc(seg(t, 1.5 + i * 0.3, 2.4))); });
      };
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
    let off = 0, raf = 0, seen = false, held = calm, began = false;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    /* once: play the timeline a single time from when it first comes into view, then rest on the final frame */
    const at = () => { const now = clock(); return held ? sc.still : sc.once ? cl(now + off, 0, sc.dur) : (((now + off) % sc.dur) + sc.dur) % sc.dur; };
    const frame = () => draw(at(), clock());
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held && !(sc.once && at() >= sc.dur)) raf = requestAnimationFrame(tick); };
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (!began) { began = true; off = -clock(); } tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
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
