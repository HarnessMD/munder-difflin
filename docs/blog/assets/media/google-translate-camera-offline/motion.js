/* Bright coded scenes for "Translate a menu offline with the Google Translate camera". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88", CAP = "#6B5878";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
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
  const lerp = (a, b, k) => a + (b - a) * k;
  const op = (n, v) => n.setAttribute("opacity", cl(v).toFixed(3));
  const about = (n, cx, cy, sx, sy = sx) => n.setAttribute("transform", `translate(${cx} ${cy}) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(${-cx} ${-cy})`);
  /* the focus ring: dashed ink, shown on keyboard focus and at half strength on hover (motion.css) */
  const ring = (p, a) => el(a.r ? "circle" : "rect", Object.assign({ fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "7 8", "stroke-linecap": "round", class: "mg-ring" }, a), p);
  /* a line of foreign squiggles: looped handwriting that relaxes into one plain straight line as k goes to 1 */
  const scrawl = (x0, x1, y, k, s, r0 = 7) => {
    const c = 4.2, n = (x1 - x0) / c; let d = "";
    for (let th = 0; th <= n + 0.001; th += 0.3) {
      const r = r0 * (1 - k) * (0.62 + 0.38 * Math.sin(th * 0.41 + s));
      d += (d ? " L" : "M") + (x0 + c * th + r * Math.sin(th)).toFixed(1) + " " + (y + r * Math.cos(th) * 0.95).toFixed(1);
    }
    return d;
  };
  /* one corner of a sky camera frame with a crisp ink outline */
  const corner = (p, x, y, sx, sy, n = 48) => {
    const g = el("g", {}, p), a = { d: `M${x} ${y + n * sy} V${y} H${x + n * sx}`, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" };
    el("path", Object.assign({ stroke: INK, "stroke-width": 13 }, a), g);
    return { g, sx, sy, sky: el("path", Object.assign({ stroke: SKY, "stroke-width": 7 }, a), g) };
  };

  const SC = {};

  /* ---- 1. pack the languages before you travel: two tags drop into a suitcase and download ---- */
  SC.luggage = {
    dur: 9, still: 9,
    build(svg, api) {
      const IN = 1.3, R = 1.4, DROP = [1.5, 3.9], REST = [[292, 428, -4], [508, 426, 3]], WX = 400, WY = 98;
      let done = false, lastT = -1, cap = null;
      const wifi = [el("g", {}, svg)];
      el("circle", { r: 10, fill: SKY, stroke: INK, "stroke-width": 3 }, wifi[0]);
      [28, 50, 72].forEach((r) => {
        const g = el("g", {}, svg), s = +(r * Math.SQRT1_2).toFixed(2), d = `M${-s} ${-s} A${r} ${r} 0 0 1 ${s} ${-s}`;
        el("path", { d, stroke: INK, "stroke-width": 15, fill: "none", "stroke-linecap": "round" }, g);
        el("path", { d, stroke: SKY, "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, g);
        wifi.push(g);
      });
      const box = el("g", {}, svg);
      const lid = el("g", {}, box);
      el("rect", { x: 160, y: 156, width: 500, height: 172, rx: 24, fill: LIL }, lid);
      const hd = "M356 148 V138 Q356 124 370 124 H430 Q444 124 444 138 V148";
      el("path", { d: hd, stroke: INK, "stroke-width": 14, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, lid);
      el("path", { d: hd, stroke: MINT, "stroke-width": 8, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, lid);
      el("rect", { x: 150, y: 146, width: 500, height: 172, rx: 24, fill: MINT, stroke: INK, "stroke-width": 3 }, lid);
      el("rect", { x: 166, y: 162, width: 468, height: 140, rx: 14, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, lid);
      const lab = el("g", {}, lid);
      el("rect", { x: -186, y: -36, width: 372, height: 72, rx: 18, fill: SOFT, stroke: INK, "stroke-width": 3 }, lab);
      txt(lab, 0, 12, "Before you travel", { "text-anchor": "middle", "font-size": 34, "font-weight": 700 });
      const base = el("g", {}, box);
      el("rect", { x: 160, y: 336, width: 500, height: 200, rx: 24, fill: LIL }, base);
      el("rect", { x: 150, y: 326, width: 500, height: 200, rx: 24, fill: MINT, stroke: INK, "stroke-width": 3 }, base);
      el("rect", { x: 176, y: 348, width: 448, height: 156, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, base);
      [214, 554].forEach((x) => el("rect", { x, y: 312, width: 32, height: 20, rx: 5, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, base));
      const TAG = "M-70 -56 H86 Q100 -56 100 -42 V42 Q100 56 86 56 H-70 L-100 26 V-26 Z";
      const tags = REST.map((_, i) => {
        const g = el("g", {}, box);
        el("path", { d: TAG, fill: LIL, transform: "translate(7 7)" }, g);
        el("path", { d: TAG, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        el("circle", { cx: -76, cy: 0, r: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        const sq = el("path", { d: scrawl(-48, 76, -12, 0, i * 2.3, 6), stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        const word = el("g", {}, g);
        txt(word, 0, 8, "Downloaded", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
        el("rect", { x: -54, y: 18, width: 138, height: 20, rx: 10, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        const bar = el("path", { d: "M-45 28 H-45", stroke: BLUE, "stroke-width": 11, "stroke-linecap": "round" }, g);
        return { g, sq, word, bar };
      });
      ring(box, { x: 130, y: 112, width: 540, height: 440, rx: 32 });
      /* where tag i sits at time t: it falls, hops once on landing, its bar fills, then the word lands */
      const plan = (i, t) => {
        const [x, y, r] = REST[i], D = DROP[i], k = seg(t, D, D + 0.62), f = seg(k, 0, 0.62), h = seg(k, 0.62, 1);
        return {
          x, y: k < 0.62 ? lerp(-90, y, f * f) : y - 16 * Math.sin(Math.PI * h) * (1 - h * 0.5),
          r: r + (i ? 16 : -16) * (1 - oc(k)) + 5 * Math.sin(h * 2 * Math.PI) * (1 - h),
          op: k > 0 ? 1 : 0, bar: io(seg(t, D + 0.8, D + 2.0)), tx: seg(t, D + 2.05, D + 2.45),
        };
      };
      const show = (o, s) => {
        tf(o.g, s.x, s.y.toFixed(2), 1, s.r.toFixed(2)); op(o.g, s.op);
        op(o.sq, 1 - s.tx * 2.5); tf(o.word, 16, -14, (0.5 + 0.5 * ob(s.tx)).toFixed(4)); op(o.word, s.tx * 3);
        o.bar.setAttribute("d", `M-45 28 H${(-45 + 120 * s.bar).toFixed(1)}`); op(o.bar, s.bar > 0.01 ? 1 : 0);
      };
      const cur = [];
      button(box, "Empty the suitcase and pack the two language tags again", () => api.seek(0));
      return (t) => {
        if (t < lastT - 0.05) { cap = cur.map((s) => Object.assign({}, s)); done = true; }
        lastT = t; if (t >= IN) done = true;
        const ti = done ? 99 : t;
        const kb = seg(ti, 0.05, 0.6), kl = seg(ti, 0.15, 0.75), kt = seg(ti, 0.8, 1.25);
        tf(base, 0, (40 * (1 - ob(kb))).toFixed(2)); op(base, kb * 3);
        about(lid, 400, 322, 1, 0.08 + 0.92 * ob(kl)); op(lid, kl * 4);
        tf(lab, 400, 232, (0.4 + 0.6 * ob(kt)).toFixed(4)); op(lab, kt * 3);
        const act = Math.max(...DROP.map((D) => seg(t, D + 0.7, D + 0.95) * (1 - seg(t, D + 1.95, D + 2.2))));
        wifi.forEach((g, j) => { const k = seg(ti, 0.3 + j * 0.1, 0.7 + j * 0.1); tf(g, WX, WY, ob(k).toFixed(4)); op(g, cl(k * 3) * (1 - 0.6 * act * (0.5 + 0.5 * Math.sin(t * 8 - j * 1.3)))); });
        let dip = 0; DROP.forEach((D) => { dip += 6 * Math.sin(Math.PI * seg(t, D + 0.38, D + 0.62)); });
        const jig = cap && t < R ? -3 * Math.sin(2 * Math.PI * seg(t, 0, 0.6)) : 0;
        box.setAttribute("transform", `translate(0 ${dip.toFixed(2)}) rotate(${jig.toFixed(2)} 400 526)`);
        tags.forEach((o, i) => {
          let s = plan(i, t);
          if (cap && t < R && cap[i]) { const c = cap[i], u = io(seg(t, 0.05 + i * 0.12, 0.7 + i * 0.12)); s = { x: c.x, y: c.y - 360 * u, r: c.r + (i ? 22 : -22) * u, op: c.op * (1 - seg(u, 0.45, 1)), bar: c.bar, tx: c.tx }; }
          cur[i] = s; show(o, s);
        });
      };
    },
  };

  /* ---- 2. no signal on the string phone, yet the camera still turns squiggles into lines ---- */
  SC.stringphone = {
    dur: 9, still: 9,
    build(svg, api) {
      const IN = 1.45, R = 1.95, LS = 2.05, F = [124, 70], T0 = [232, 270], T1 = [220, 248];
      let done = false, lastT = -1, cap = null, pulled = false;
      const card = el("g", {}, svg);
      el("rect", { x: 450, y: 160, width: 290, height: 320, rx: 18, fill: LIL }, card);
      el("rect", { x: 440, y: 150, width: 290, height: 320, rx: 18, fill: SOFT, stroke: INK, "stroke-width": 3 }, card);
      const LX = [700, 672, 694, 650, 686], LA = { fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" };
      const lines = [212, 264, 316, 368, 420].map((y, i) => {
        const g = el("g", {}, card);
        return { g, y, x1: LX[i], s: i * 1.7 + 0.4, a: el("path", Object.assign({ stroke: INK, "stroke-width": 3 }, LA), g), b: el("path", Object.assign({ stroke: BLUE, "stroke-width": 3 }, LA), g) };
      });
      const corners = [[412, 122, 1, 1], [758, 122, -1, 1], [758, 498, -1, -1], [412, 498, 1, -1]].map((c) => corner(svg, ...c));
      const tin = el("g", {}, svg), BODY = "M-88 0 V154 A88 18 0 0 0 88 154 V0 Z";
      el("path", { d: BODY, fill: LIL, transform: "translate(9 9)" }, tin);
      el("path", { d: BODY, fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tin);
      [28, 130].forEach((y) => el("path", { d: `M-88 ${y} A88 18 0 0 0 88 ${y}`, stroke: INK, "stroke-width": 2.5, fill: "none" }, tin));
      el("ellipse", { cx: 0, cy: 0, rx: 88, ry: 18, fill: BLUE, stroke: INK, "stroke-width": 3 }, tin);
      el("ellipse", { cx: 0, cy: 0, rx: 72, ry: 11, fill: "none", stroke: INK, "stroke-width": 2 }, tin);
      el("circle", { r: 6, fill: LIL, stroke: INK, "stroke-width": 2.5 }, tin);
      const tag = el("g", {}, tin), TG = "M-60 -28 H66 Q78 -28 78 -16 V16 Q78 28 66 28 H-60 L-80 8 V-8 Z";
      el("path", { d: TG, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tag);
      el("circle", { cx: -64, cy: 0, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
      txt(tag, 10, 8, "No signal", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      ring(tin, { x: -104, y: -30, width: 208, height: 214, rx: 26 });
      /* the string leaves the knot on the tin and wanders up to a loose, frayed end tied to nothing */
      const str = el("g", {}, svg);
      const s1 = el("path", { stroke: INK, "stroke-width": 9, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1" }, str);
      const s2 = el("path", { stroke: LIL, "stroke-width": 4, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1" }, str);
      const fray = el("g", {}, svg), FD = Math.atan2(F[1] - T0[1], F[0] - T0[0]), FR = [-0.55, 0, 0.55].map((a, i) => [Math.cos(FD + a) * (i === 1 ? 17 : 14), Math.sin(FD + a) * (i === 1 ? 17 : 14)]);
      FR.forEach(([x, y]) => el("path", { d: `M0 0 L${x.toFixed(1)} ${y.toFixed(1)}`, stroke: INK, "stroke-width": 8, "stroke-linecap": "round" }, fray));
      FR.forEach(([x, y]) => el("path", { d: `M0 0 L${x.toFixed(1)} ${y.toFixed(1)}`, stroke: LIL, "stroke-width": 3, "stroke-linecap": "round" }, fray));
      const cur = [0, 0, 0, 0, 0];
      button(tin, "Pull the string tight, let it fall slack again and watch the lines change once more", () => { pulled = true; api.seek(0); });
      return (t) => {
        if (t < lastT - 0.05) { cap = cur.slice(); done = true; }
        lastT = t; if (t >= IN) done = true; if (t >= R) pulled = false;
        const ti = done ? 99 : t;
        let tau = 0, wob = 0, sw = 0;
        if (pulled) { tau = io(seg(t, 0, 0.45)) * (1 - io(seg(t, 0.85, 1.25))); const v = seg(t, 1.2, 1.9); wob = 12 * Math.sin(v * 2.5 * Math.PI) * (1 - v); sw = 8 * Math.sin(v * 3 * Math.PI) * (1 - v); }
        const kt = seg(ti, 0.15, 0.7), ks = seg(ti, 0.35, 0.95), kf = seg(ti, 0.85, 1.1), kg = seg(ti, 1.0, 1.4), sk = seg(ti, 0.15, 1.35);
        const swing = 12 * Math.sin(sk * 3 * Math.PI) * (1 - sk);
        const T = [lerp(T0[0], T1[0], tau), lerp(T0[1], T1[1], tau) - 60 * (1 - ob(kt))];
        tf(tin, T[0].toFixed(2), T[1].toFixed(2), 1, (-22 * tau + sw + swing).toFixed(2)); op(tin, kt * 4);
        const dx = F[0] - T[0], dy = F[1] - T[1], len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len, amp = 1 - tau;
        let d = "";
        for (let i = 0; i <= 40; i++) {
          const u = i / 40, w = (16 * amp + wob) * Math.sin(2.5 * Math.PI * u) * Math.sin(Math.PI * u) + 18 * amp * Math.sin(Math.PI * u);
          d += (i ? " L" : "M") + (T[0] + dx * u + nx * w).toFixed(1) + " " + (T[1] + dy * u + ny * w).toFixed(1);
        }
        [s1, s2].forEach((p) => { p.setAttribute("d", d); p.setAttribute("stroke-dashoffset", (1 - oc(ks)).toFixed(4)); });
        op(str, ks > 0.01 ? 1 : 0);
        tf(fray, F[0], F[1], ob(kf).toFixed(4)); op(fray, kf * 3);
        tf(tag, 0, 78, (0.5 + 0.5 * ob(kg)).toFixed(4), (-3 + 6 * (1 - oc(kg))).toFixed(2)); op(tag, kg * 3);
        const kc = seg(ti, 0.05, 0.55); about(card, 585, 310, 0.86 + 0.14 * ob(kc)); op(card, kc * 3);
        corners.forEach((c, j) => { const k = seg(ti, 0.2 + j * 0.1, 0.6 + j * 0.1), o = 24 * (1 - ob(k)); tf(c.g, (-c.sx * o).toFixed(2), (-c.sy * o).toFixed(2)); op(c.g, k * 3); });
        lines.forEach((o, i) => {
          let k = io(seg(t, LS + i * 0.85, LS + i * 0.85 + 0.75));
          if (cap && t < R) k = cap[i] * (1 - io(seg(t, 0.1 + i * 0.09, 0.6 + i * 0.09)));
          cur[i] = k;
          const p = scrawl(476, o.x1, o.y, k, o.s), m = cl(k * 1.7 - 0.35);
          o.a.setAttribute("d", p); o.b.setAttribute("d", p); op(o.a, 1 - m); op(o.b, m); o.b.setAttribute("stroke-width", (3 + 7 * ob(k)).toFixed(2));
          const ka = seg(ti, 0.45 + i * 0.08, 0.85 + i * 0.08); about(o.g, 476, o.y, oc(ka), 1); op(o.g, ka * 3);
        });
      };
    },
  };

  /* ---- 3. point the camera at the menu: the lines flip one by one; the shutter freezes them ---- */
  SC.menucard = {
    dur: 8, still: 8,
    build(svg, api) {
      const IN = 1.55, R = 1.75, LS = 1.9, ST = 0.7;
      let done = false, lastT = -1, cap = null, fz = null, fzAt = -9;
      const chip = el("g", {}, svg);
      el("rect", { x: -128, y: -18, width: 268, height: 48, rx: 24, fill: SOFT }, chip);
      el("rect", { x: -134, y: -24, width: 268, height: 48, rx: 24, fill: LIL, stroke: INK, "stroke-width": 3 }, chip);
      txt(chip, 0, 8, "Detect language", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      const card = el("g", {}, svg);
      el("rect", { x: 246, y: 134, width: 328, height: 322, rx: 18, fill: LIL }, card);
      el("rect", { x: 236, y: 124, width: 328, height: 322, rx: 18, fill: SOFT, stroke: INK, "stroke-width": 3 }, card);
      const head = el("g", {}, card);
      txt(head, 0, 19, "Menu", { "text-anchor": "middle", "font-size": 54, "font-weight": 700, fill: YEL, stroke: INK, "stroke-width": 5, "stroke-linejoin": "round", "paint-order": "stroke" });
      el("path", { d: "M336 208 H464", stroke: INK, "stroke-width": 3, "stroke-dasharray": "0.1 10", "stroke-linecap": "round" }, card);
      const LX = [524, 496, 516, 470, 506];
      const lines = [242, 284, 326, 368, 410].map((y, i) => {
        const g = el("g", {}, card);
        return { g, y, a: el("path", { d: scrawl(276, LX[i], y, 0, i * 1.3 + 0.5), stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g), b: el("path", { d: `M276 ${y} H${LX[i]}`, stroke: BLUE, "stroke-width": 10, "stroke-linecap": "round" }, g) };
      });
      const flash = el("rect", { x: 236, y: 124, width: 328, height: 322, rx: 18, fill: SKY, opacity: 0 }, svg);
      const corners = [[200, 98, 1, 1], [600, 98, -1, 1], [600, 470, -1, -1], [200, 470, 1, -1]].map((c) => corner(svg, ...c));
      const sh = el("g", {}, svg);
      el("circle", { cx: 5, cy: 5, r: 36, fill: LIL }, sh);
      el("circle", { r: 36, fill: BLUE, stroke: INK, "stroke-width": 3 }, sh);
      const dot = el("circle", { r: 24, fill: BLUE, stroke: "#fff", "stroke-width": 4 }, sh);
      ring(sh, { r: 47 });
      const cur = [0, 0, 0, 0, 0];
      button(sh, "Shutter: freeze the lines, then tap again to let them flip back and run once more", () => {
        fzAt = api.now();
        if (fz) { fz = null; api.seek(0); } else { fz = cur.slice(); api.poke(); }
      });
      return (t, now) => {
        if (t < lastT - 0.05) { cap = cur.slice(); done = true; }
        lastT = t; if (t >= IN) done = true;
        const ti = done ? 99 : t;
        const kc = seg(ti, 0.05, 0.55); tf(card, 0, (30 * (1 - ob(kc))).toFixed(2)); op(card, kc * 3);
        const kh = seg(ti, 0.3, 0.75); tf(head, 400, 168, (0.5 + 0.5 * ob(kh)).toFixed(4)); op(head, kh * 3);
        lines.forEach((o, i) => {
          let k = seg(t, LS + i * ST, LS + i * ST + 0.6);
          if (cap && t < R) k = cap[i] * (1 - seg(t, 0.1 + i * 0.12, 0.6 + i * 0.12));
          if (fz) k = fz[i];
          cur[i] = k;
          const ka = seg(ti, 0.45 + i * 0.07, 0.85 + i * 0.07), flat = k >= 0.5;
          const sy = flat ? ob(seg(k, 0.5, 1)) : 1 - Math.pow(seg(k, 0, 0.5), 2);
          about(o.g, 276, o.y, oc(ka), Math.max(0.001, sy)); op(o.g, ka * 3);
          op(o.a, flat ? 0 : 1); op(o.b, flat ? 1 : 0);
        });
        const p = seg(now - fzAt, 0, 0.35), s = fz ? 1 - 0.22 * ob(p) : 0.78 + 0.22 * ob(p);
        const kb = seg(ti, 0.85, 1.25); tf(sh, 400, 530, ob(kb).toFixed(4)); op(sh, kb * 3); tf(dot, 0, 0, s.toFixed(4));
        op(flash, fz ? 0.55 * (1 - seg(now - fzAt, 0, 0.5)) : 0);
        corners.forEach((c, j) => { const k = seg(ti, 0.6 + j * 0.08, 1.0 + j * 0.08), o = 24 * (1 - ob(k)); tf(c.g, (-c.sx * o).toFixed(2), (-c.sy * o).toFixed(2)); op(c.g, k * 3); c.sky.setAttribute("stroke", fz ? BLUE : SKY); });
        const kp = seg(ti, 1.05, 1.5); tf(chip, 400, (50 - 26 * (1 - ob(kp))).toFixed(2)); op(chip, kp * 3);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 6, still: 6,
    build(svg) {
      const g = (p) => el("g", {}, p || svg);
      const l1 = g(), l2 = g(), sub = g();
      txt(l1, 0, 0, "Translate a menu offline with", { "font-size": 48, "font-weight": 700 });
      txt(l2, 0, 0, "the Google Translate camera", { "font-size": 48, "font-weight": 700 });
      const ul = el("path", { d: "M58 180 H330", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, svg);
      txt(sub, 0, 0, "Abroad, point the camera at the menu.", { "font-size": 25, "font-weight": 500, fill: MUTE });
      const menu = g();
      el("rect", { x: -86, y: -116, width: 190, height: 250, rx: 16, fill: LIL }, menu);
      el("rect", { x: -95, y: -125, width: 190, height: 250, rx: 16, fill: SOFT, stroke: INK, "stroke-width": 3 }, menu);
      el("rect", { x: -44, y: -104, width: 88, height: 22, rx: 11, fill: YEL, stroke: INK, "stroke-width": 2.5 }, menu);
      [70, 48, 64, 38, 58, 52].forEach((w, i) => el("path", { d: scrawl(-70, w, -52 + i * 30, 0, i * 1.1, 6), stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, menu));
      const phone = g();
      el("rect", { x: -61, y: -119, width: 140, height: 256, rx: 26, fill: LIL }, phone);
      el("rect", { x: -70, y: -128, width: 140, height: 256, rx: 26, fill: "#fff", stroke: INK, "stroke-width": 3 }, phone);
      el("rect", { x: -57, y: -106, width: 114, height: 212, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 2 }, phone);
      el("path", { d: "M-14 -117 H14", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, phone);
      const pl = [40, 24, 34, 16, 30].map((w, i) => el("path", { d: `M-38 ${-56 + i * 28} H${w}`, stroke: BLUE, "stroke-width": 9, "stroke-linecap": "round" }, phone));
      const fact = (h, rows, c, label) => {
        const f = g();
        el("rect", { x: 8, y: 8, width: 520, height: h, rx: 16, fill: LIL }, f);
        el("rect", { x: 0, y: 0, width: 520, height: h, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, f);
        el("circle", { cx: 28, cy: 33, r: 9, fill: c, stroke: INK, "stroke-width": 2.5 }, f);
        rows.forEach((s, i) => txt(f, 50, 41 + i * 30, s, { "font-size": 23, "font-weight": 600 }));
        const lb = g(f);
        el("rect", { x: 0, y: -14, width: label.length * 9.6 + 22, height: 28, rx: 14, fill: SOFT }, lb);
        txt(lb, 11, 5.5, label, { "font-family": MONO, "font-size": 16, "font-weight": 500, fill: CAP });
        return { f, lb, ly: 41 + (rows.length - 1) * 30 + 32 };
      };
      const A = fact(96, ["Requires iOS 18.0 or later."], YEL, "App Store");
      const B = fact(126, ["“even when you're disconnected", "from the internet”"], MINT, "Android help page");
      const rise = (n, x, y, k, d = 22) => { tf(n, x, (y + d * (1 - ob(k))).toFixed(2)); op(n, k * 3); };
      return (t) => {
        rise(l1, 56, 98, seg(t, 0.1, 0.6)); rise(l2, 56, 154, seg(t, 0.2, 0.7));
        ul.setAttribute("stroke-dashoffset", (1 - oc(seg(t, 0.45, 0.95))).toFixed(4)); op(ul, t > 0.45 ? 1 : 0);
        rise(sub, 58, 222, seg(t, 0.55, 1.0));
        const km = seg(t, 0.3, 0.85); tf(menu, 712, 362, (0.85 + 0.15 * ob(km)).toFixed(4), -6); op(menu, km * 3);
        const kp = seg(t, 0.7, 1.3); tf(phone, (830 + 90 * (1 - ob(kp))).toFixed(2), 372, 1, 7); op(phone, kp * 3);
        pl.forEach((p, i) => { const k = seg(t, 1.2 + i * 0.09, 1.55 + i * 0.09); about(p, -38, 0, ob(k), 1); op(p, k * 3); });
        rise(A.f, 56, 256, seg(t, 1.0, 1.45)); rise(B.f, 56, 372, seg(t, 1.1, 1.55));
        [A, B].forEach((o, i) => { const k = seg(t, 1.6 + i * 0.1, 1.95 + i * 0.1); tf(o.lb, 50, o.ly, (0.6 + 0.4 * ob(k)).toFixed(4)); op(o.lb, k * 3); });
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
    let off = 0, raf = 0, seen = false, held = calm;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); draw(held ? sc.still : (((now + off) % sc.dur) + sc.dur) % sc.dur, now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held) raf = requestAnimationFrame(tick); };
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); } };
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
