/* Bright coded scenes for "Hanukkah 2026 Planner". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;
  const pulse = (x) => Math.sin(Math.PI * cl(x));
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const about = (n, x, y, s) => n.setAttribute("transform", `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`);
  const drawIn = (ps, k) => ps.forEach((n) => { n.setAttribute("stroke-dashoffset", 1 - k); n.setAttribute("opacity", k > 0.005 ? 1 : 0); });
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, x, y, w, h, r) => el("rect", { x, y, width: w, height: h, rx: r, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 8", "stroke-linecap": "round" }, g);
  const NIGHTS = ["Fri 4 Dec", "Sat 5 Dec", "Sun 6 Dec", "Mon 7 Dec", "Tue 8 Dec", "Wed 9 Dec", "Thu 10 Dec", "Fri 11 Dec"];
  const LIGHT = [8, 7, 6, 5, 3, 2, 1, 0]; // a new candle each night, added from the right

  /* ---- a yellow flame drawn with its base at 0,0 ---- */
  const flame = (p, sw) => {
    const g = el("g", { opacity: 0 }, p);
    el("path", { d: "M0 -36 C7 -24 12 -18 12 -11 A12 12 0 0 1 -12 -11 C-12 -18 -7 -24 0 -36 Z", fill: YEL, stroke: INK, "stroke-width": sw, "stroke-linejoin": "round" }, g);
    el("path", { d: "M0 -20 C3 -15 5 -12 5 -9 A5 5 0 0 1 -5 -9 C-5 -12 -3 -15 0 -20 Z", fill: "#fff" }, g);
    return g;
  };

  /* ---- a nine branch menorah: g is the gap between branches, top the cup line ---- */
  const MENORAH = (p, cx, top, g, col, fs) => {
    const lift = g * 0.64, tw = Math.max(5, g * 0.17), armY = top + g * 0.3, baseY = top + g * 2.6, cupH = Math.max(7, g * 0.2), cw = Math.max(8, g * 0.3), ch = g * 0.9;
    const xs = Array.from({ length: 9 }, (_, i) => cx + (i - 4) * g), tops = xs.map((_, i) => (i === 4 ? top - lift : top));
    const inkL = el("g", {}, p), colL = el("g", {}, p);
    const tube = (d) => { const a = { d, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1" }; return [el("path", Object.assign({ stroke: INK, "stroke-width": tw + 5 }, a), inkL), el("path", Object.assign({ stroke: col.arm, "stroke-width": tw }, a), colL)]; };
    const stem = tube(`M${cx} ${baseY + 2} V${tops[4] + 4}`);
    const arms = [1, 2, 3, 4].map((j) => { const r = j * g, ry = g * 0.25 + 0.45 * r, by = armY + ry; return [...tube(`M${cx} ${by} A${r} ${ry} 0 0 1 ${cx - r} ${armY} V${top + 4}`), ...tube(`M${cx} ${by} A${r} ${ry} 0 0 0 ${cx + r} ${armY} V${top + 4}`)]; });
    const baseG = el("g", {}, p);
    el("path", { d: `M${cx - g * 0.42} ${baseY + 1} Q${cx} ${baseY - g * 0.42} ${cx + g * 0.42} ${baseY + 1} Z`, fill: col.base, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, baseG);
    el("rect", { x: cx - g * 1.2, y: baseY, width: g * 2.4, height: Math.max(9, g * 0.34), rx: Math.max(4, g * 0.17), fill: col.base, stroke: INK, "stroke-width": 2.5 }, baseG);
    const cups = xs.map((x, i) => { const c = el("g", {}, p); el("rect", { x: x - g * 0.27, y: tops[i], width: g * 0.54, height: cupH, rx: cupH * 0.4, fill: col.cup, stroke: INK, "stroke-width": 2.5 }, c); return c; });
    const candles = xs.map((x, i) => { const c = el("g", {}, p); el("rect", { x: x - cw / 2, y: tops[i] - ch, width: cw, height: ch, rx: cw * 0.22, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, c); el("path", { d: `M${x} ${tops[i] - ch} v${-Math.max(4, g * 0.1)}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, c); return c; });
    const flames = xs.map((x, i) => { if (i === 4) return null; const f = flame(p, 2.5 / fs); f.x = x; f.y = tops[i] - ch - Math.max(3, g * 0.06); return f; });
    return { cx, g, fs, baseY, cupH, xs, tops, stem, arms, baseG, cups, candles, flames };
  };
  // the menorah builds itself, starting a seconds in
  const grow = (M, t, a) => {
    const kb = ob(seg(t, a, a + 0.45)); about(M.baseG, M.cx, M.baseY + 9, 0.5 + 0.5 * kb); M.baseG.setAttribute("opacity", cl(kb * 4));
    drawIn(M.stem, oc(seg(t, a + 0.15, a + 0.6)));
    M.arms.forEach((ps, j) => drawIn(ps, oc(seg(t, a + 0.3 + j * 0.09, a + 0.8 + j * 0.09))));
    M.cups.forEach((c, i) => { const d = Math.abs(i - 4) * 0.08, k = ob(seg(t, a + 0.55 + d, a + 0.9 + d)); about(c, M.xs[i], M.tops[i] + M.cupH, Math.max(0, k)); c.setAttribute("opacity", k > 0.01 ? 1 : 0); });
    M.candles.forEach((c, i) => { const k = ob(seg(t, a + 0.95 + i * 0.07, a + 1.35 + i * 0.07)); c.setAttribute("transform", `translate(0 ${-36 * (1 - k)})`); c.setAttribute("opacity", cl(k * 3)); });
  };
  // flame k (lit on night k + 1): s is its size, w a small flicker
  const light = (M, k, s, w) => { const f = M.flames[LIGHT[k]]; f.setAttribute("transform", `translate(${f.x} ${f.y}) scale(${M.fs * s * (1 - w * 0.5)} ${M.fs * s * (1 + w)})`); f.setAttribute("opacity", s > 0.01 ? 1 : 0); };

  const SC = {};

  /* ---- 1. the menorah: one more flame each night, Night 1 to Night 8 ---- */
  SC.menorah = {
    dur: 9, out: 0.9, again: 1.95,
    build(svg, api) {
      const T = (k) => 2.05 + k * 0.7;
      const w = el("g", { transform: "translate(0 -36)" }, svg);
      el("ellipse", { cx: 400, cy: 450, rx: 200, ry: 12, fill: SOFT }, w);
      const hit = el("g", {}, w);
      ring(hit, 84, 66, 632, 402, 30);
      const M = MENORAH(hit, 400, 240, 70, { arm: BLUE, cup: BLUE, base: BLUE }, 1);
      button(hit, "Menorah. Put the flames out and start again from Night 1", () => api.reset());
      const tag = el("g", {}, w);
      el("rect", { x: -180, y: -22, width: 372, height: 56, rx: 16, fill: LIL }, tag);
      el("rect", { x: -186, y: -28, width: 372, height: 56, rx: 16, fill: SKY, stroke: INK, "stroke-width": 2.5 }, tag);
      const words = [0, 1].map(() => txt(tag, 0, 9, "", { "text-anchor": "middle", "font-family": MONO, "font-size": 26, "font-weight": 700 }));
      const say = (n, i, k, dir) => { n.textContent = `Night ${i + 1}, ${NIGHTS[i]}`; n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${dir * 12 * (1 - k)})`); };
      return (t, rk) => {
        grow(M, t, 0);
        let n = 0; for (let k = 0; k < 8; k++) if (t >= T(k)) n = k + 1;
        for (let k = 0; k < 8; k++) {
          let s = ob(seg(t, T(k), T(k) + 0.42));
          if (rk) s *= 1 - io(seg(rk, (7 - k) * 0.035, (7 - k) * 0.035 + 0.5));
          light(M, k, s, Math.sin(t * 8.5 + k * 1.9) * 0.06 * (1 - seg(t, 7.6, 8.4)));
        }
        // the label swaps nights: the old one lifts out, the new one rises in
        let cur = Math.max(n, 1) - 1, old = Math.max(n - 1, 1) - 1, since = n > 1 ? seg(t, T(n - 1), T(n - 1) + 0.3) : 1;
        if (rk) { old = cur; cur = 0; since = seg(rk, 0.3, 0.7); }
        say(words[0], old, 1 - oc(seg(since, 0, 0.45)), -1);
        say(words[1], cur, oc(seg(since, 0.4, 1)), 1);
        const land = ob(seg(t, 1.5, 1.95)), beat = n && !rk ? pulse(seg(t, T(n - 1), T(n - 1) + 0.35)) * (n === 8 ? 0.1 : 0.045) : 0;
        tf(tag, 400, 514 + 34 * (1 - land), 1 + beat); tag.setAttribute("opacity", cl(land * 2.5));
      };
    },
  };

  /* ---- 2. the gift box: eight gifts hop onto eight night tags ---- */
  SC.giftbox = {
    dur: 9.5, out: 1.3, again: 1.95,
    build(svg, api) {
      const TX = (i) => 78 + i * 92, G = (i) => 2 + i * 0.5, HOP = 0.62, TY = 516;
      const w = el("g", { transform: "translate(0 -48)" }, svg);
      const tags = Array.from({ length: 8 }, (_, i) => {
        const g = el("g", {}, w);
        el("rect", { x: -40, y: 4, width: 88, height: 40, rx: 10, fill: LIL }, g);
        el("rect", { x: -44, y: 0, width: 88, height: 40, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        txt(g, 0, 26.5, `Night ${i + 1}`, { "text-anchor": "middle", "font-family": MONO, "font-size": 17, "font-weight": 700 });
        return g;
      });
      const box = el("g", {}, w);
      ring(box, 256, 140, 288, 274, 26);
      el("rect", { x: 300, y: 246, width: 220, height: 150, rx: 10, fill: LIL }, box);
      const lid = el("g", {}, box);
      el("rect", { x: 276, y: 198, width: 248, height: 38, rx: 8, fill: YEL, stroke: INK, "stroke-width": 3 }, lid);
      el("rect", { x: 388, y: 198, width: 24, height: 38, fill: LIL, stroke: INK, "stroke-width": 2.5 }, lid);
      el("path", { d: "M400 196 C380 168 350 170 354 190 C357 204 384 202 400 196 Z", fill: LIL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, lid);
      el("path", { d: "M400 196 C420 168 450 170 446 190 C443 204 416 202 400 196 Z", fill: LIL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, lid);
      el("circle", { cx: 400, cy: 196, r: 9, fill: LIL, stroke: INK, "stroke-width": 2.5 }, lid);
      const back = el("g", {}, box);
      el("rect", { x: 290, y: 236, width: 220, height: 150, rx: 10, fill: YEL, stroke: INK, "stroke-width": 3 }, box);
      el("rect", { x: 388, y: 236, width: 24, height: 150, fill: LIL, stroke: INK, "stroke-width": 2.5 }, box);
      button(box, "Gift box. Pack the gifts back in and sort them again", () => api.reset());
      const front = el("g", {}, w);
      const gifts = Array.from({ length: 8 }, (_, i) => {
        const g = el("g", {}, back), c = i % 2 ? MINT : SKY;
        el("rect", { x: -23, y: -32, width: 46, height: 32, rx: 5, fill: c, stroke: INK, "stroke-width": 2.5 }, g);
        el("rect", { x: -26, y: -42, width: 52, height: 12, rx: 4, fill: c, stroke: INK, "stroke-width": 2.5 }, g);
        el("rect", { x: -5, y: -42, width: 10, height: 42, fill: "#fff", stroke: INK, "stroke-width": 2 }, g);
        el("path", { d: "M0 -42 C-4 -55 -16 -55 -13 -46 C-11 -42 -5 -42 0 -42 Z M0 -42 C4 -55 16 -55 13 -46 C11 -42 5 -42 0 -42 Z", fill: "#fff", stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, g);
        return g;
      });
      const cord = el("path", { d: "M396 202 C360 226 334 262 332 304", stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, w);
      const bt = el("g", {}, w);
      el("path", { d: "M-12 -6 L4 -20 H152 Q160 -20 160 -12 V24 Q160 32 152 32 H4 L-12 18 Z", fill: LIL }, bt);
      el("path", { d: "M-16 -10 L0 -24 H148 Q156 -24 156 -16 V20 Q156 28 148 28 H0 L-16 14 Z", fill: BLUE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, bt);
      el("circle", { cx: 0, cy: 2, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2 }, bt);
      txt(bt, 14, 9.5, "10 a night", { "font-family": MONO, "font-size": 20, "font-weight": 700 });
      const lidAt = (t) => ob(seg(t, 1.3, 1.85)) * (1 - io(seg(t, 6.45, 6.95)));
      return (t, rk) => {
        const kb = ob(seg(t, 0, 0.55)); about(box, 400, 386, 0.86 + 0.14 * kb); box.setAttribute("opacity", cl(kb * 3));
        tags.forEach((g, i) => { const k = oc(seg(t, 0.35 + i * 0.07, 0.8 + i * 0.07)); tf(g, TX(i), TY + 26 * (1 - k)); g.setAttribute("opacity", k); });
        let o = lidAt(t); if (rk) o += (1 - o) * io(seg(rk, 0, 0.3));
        lid.setAttribute("transform", `rotate(${-24 * o} 276 236) translate(${-8 * o} ${-26 * o})`);
        gifts.forEach((g, i) => {
          const u = seg(t, G(i), G(i) + HOP), sq = pulse(seg(t, G(i) + HOP, G(i) + HOP + 0.28));
          let x = lerp(400, TX(i), u), y = lerp(300, TY, u) - 920 * u * (1 - u), r = pulse(u) * (i < 4 ? -18 : 18), up = u > 0.3, sx = 1 + 0.12 * sq, sy = 1 - 0.18 * sq;
          if (rk && u > 0) { const v = io(seg(rk, 0.18 + (7 - i) * 0.055, 0.6 + (7 - i) * 0.055)); if (v > 0) { y = lerp(y, 300, v) - 1040 * v * (1 - v); x = lerp(x, 400, v); r = pulse(v) * (i < 4 ? 16 : -16); up = v < 0.8; sx = sy = 1; } }
          const to = up ? front : back; if (g.parentNode !== to) to.appendChild(g);
          g.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${sx} ${sy})`);
        });
        const a = seg(t, 7.15, 8.5), drop = oc(seg(t, 7.15, 7.55)), gone = rk ? 1 - seg(rk, 0, 0.22) : 1;
        drawIn([cord], oc(seg(t, 7.15, 7.45)) * gone);
        tf(bt, 332, 304 - 46 * (1 - drop), 1, 7 + 18 * Math.cos(a * Math.PI * 2.5) * Math.pow(1 - a, 1.6));
        bt.setAttribute("opacity", cl(seg(t, 7.15, 7.3)) * gone);
      };
    },
  };

  /* ---- 3. the shopping list ticks itself ---- */
  SC.shoppinglist = {
    dur: 9, out: 0.9, again: 1.45,
    build(svg, api) {
      const ITEMS = ["Candles", "Ingredients", "Gift wrap", "Cards and stamps", "Dreidels"];
      const Y = (i) => 172 + i * 84, T = (i) => 1.7 + i * 0.75;
      const list = el("g", {}, svg);
      ring(list, 184, 28, 436, 562, 32);
      const board = el("g", {}, list);
      el("rect", { x: 210, y: 76, width: 400, height: 500, rx: 26, fill: LIL }, board);
      el("rect", { x: 200, y: 66, width: 400, height: 500, rx: 26, fill: SKY, stroke: INK, "stroke-width": 3 }, board);
      const paper = el("g", {}, list);
      el("rect", { x: 226, y: 96, width: 348, height: 446, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, paper);
      const clip = el("g", {}, list);
      el("rect", { x: 330, y: 44, width: 140, height: 54, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 3 }, clip);
      el("rect", { x: 374, y: 58, width: 52, height: 14, rx: 7, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, clip);
      const rows = ITEMS.map((s, i) => {
        const g = el("g", {}, list);
        el("circle", { cx: 266, cy: Y(i) - 9, r: 16, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        txt(g, 298, Y(i), s, { "font-family": MONO, "font-size": 24, "font-weight": 700 });
        return g;
      });
      const under = el("path", { d: "M296 524 Q328 518 360 522 T422 519", stroke: YEL, "stroke-width": 10, fill: "none", "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, list);
      const ticks = ITEMS.map((_, i) => {
        const g = el("g", {}, list), a = { d: "M-11 -1 L-3 8 L15 -13", fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1" };
        return { g, ps: [el("path", Object.assign({ stroke: INK, "stroke-width": 12 }, a), g), el("path", Object.assign({ stroke: MINT, "stroke-width": 7 }, a), g)], x: 266, y: Y(i) - 9 };
      });
      button(list, "Shopping list. Clear the ticks so it can tick itself again", () => api.reset());
      const pen = el("g", {}, svg);
      el("path", { d: "M0 0 L34 -13 V13 Z", fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, pen);
      el("path", { d: "M0 0 L11 -4.2 V4.2 Z", fill: YEL, stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, pen);
      el("rect", { x: 34, y: -13, width: 150, height: 26, fill: YEL, stroke: INK, "stroke-width": 2.5 }, pen);
      el("rect", { x: 184, y: -13, width: 18, height: 26, fill: SKY, stroke: INK, "stroke-width": 2.5 }, pen);
      el("path", { d: "M202 -13 H212 Q224 -13 224 0 Q224 13 212 13 H202 Z", fill: LIL, stroke: INK, "stroke-width": 2.5 }, pen);
      const UL = under.getTotalLength(), P0 = under.getPointAtLength(0), P1 = under.getPointAtLength(UL), OFF = [880, 430];
      const pose = (t) => {
        if (t < 6.1) { const a = oc(seg(t, 5.45, 6.05)); return [lerp(OFF[0], P0.x, a), lerp(OFF[1], P0.y, a), -32]; }
        if (t < 6.95) { const p = under.getPointAtLength(UL * io(seg(t, 6.1, 6.9))); return [p.x, p.y, -32]; }
        const e = ob(seg(t, 6.95, 7.5)); return [lerp(P1.x, 450, e), lerp(P1.y, 502, e), -32 + 8 * e];
      };
      return (t, rk) => {
        const kb = ob(seg(t, 0, 0.5)); about(board, 400, 316, 0.9 + 0.1 * kb); board.setAttribute("opacity", cl(kb * 3));
        const kp = oc(seg(t, 0.15, 0.6)); paper.setAttribute("transform", `translate(0 ${24 * (1 - kp)})`); paper.setAttribute("opacity", kp);
        const kc = ob(seg(t, 0.35, 0.75)); clip.setAttribute("transform", `translate(0 ${-30 * (1 - kc)})`); clip.setAttribute("opacity", cl(kc * 3));
        rows.forEach((g, i) => { const k = oc(seg(t, 0.62 + i * 0.09, 1.05 + i * 0.09)); g.setAttribute("transform", `translate(${-24 * (1 - k)} 0)`); g.setAttribute("opacity", k); });
        ticks.forEach((c, i) => {
          let s = 1.35 - 0.35 * ob(seg(t, T(i), T(i) + 0.4)); const k = oc(seg(t, T(i), T(i) + 0.3));
          if (rk) s *= 1 - io(seg(rk, (4 - i) * 0.08, (4 - i) * 0.08 + 0.4));
          drawIn(c.ps, k); tf(c.g, c.x, c.y, s); c.g.setAttribute("opacity", s > 0.01 ? 1 : 0);
        });
        drawIn([under], io(seg(t, 6.1, 6.9)) * (rk ? 1 - io(seg(rk, 0.05, 0.5)) : 1));
        let [x, y, r] = pose(t);
        if (rk) { const v = io(seg(rk, 0.1, 0.75)); x = lerp(x, OFF[0], v); y = lerp(y, OFF[1], v); }
        tf(pen, x, y, 1, r);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 6,
    build(svg) {
      const pill = el("g", {}, svg);
      el("rect", { x: 56, y: 52, width: 124, height: 36, rx: 18, fill: LIL, stroke: INK, "stroke-width": 2.5 }, pill);
      txt(pill, 118, 76, "Use Cases", { "text-anchor": "middle", "font-family": MONO, "font-size": 17, "font-weight": 700 });
      const t1 = txt(svg, 54, 166, "Hanukkah 2026", { "font-size": 60, "font-weight": 700 });
      const t2 = txt(svg, 54, 234, "Planner", { "font-size": 60, "font-weight": 700 });
      const bar = el("path", { d: "M58 258 H272", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, svg);
      const line = txt(svg, 56, 316, "Eight nights of gifts, food and guests inside your budget", { "font-size": 23, "font-weight": 500, fill: MUTE });
      const chip = (x, w, s, c) => { const g = el("g", {}, svg); el("rect", { x: x + 4, y: 356, width: w, height: 42, rx: 12, fill: LIL }, g); el("rect", { x, y: 352, width: w, height: 42, rx: 12, fill: c, stroke: INK, "stroke-width": 2.5 }, g); txt(g, x + w / 2, 379, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 17, "font-weight": 700 }); return g; };
      const c1 = chip(56, 222, "Night 1: Fri 4 Dec", SKY), c2 = chip(294, 232, "Night 8: Fri 11 Dec", MINT);
      el("ellipse", { cx: 672, cy: 270, rx: 90, ry: 7, fill: SOFT }, svg);
      const M = MENORAH(svg, 672, 190, 25, { arm: BLUE, cup: YEL, base: YEL }, 0.55);
      return (t) => {
        const kp = ob(seg(t, 0.1, 0.5)); about(pill, 56, 70, 0.8 + 0.2 * kp); pill.setAttribute("opacity", cl(kp * 3));
        [[t1, 0.2], [t2, 0.32], [line, 0.85]].forEach(([n, a]) => { const k = oc(seg(t, a, a + 0.5)); n.setAttribute("transform", `translate(0 ${22 * (1 - k)})`); n.setAttribute("opacity", k); });
        drawIn([bar], io(seg(t, 0.7, 1.15)));
        grow(M, t, 0.3);
        for (let k = 0; k < 8; k++) light(M, k, ob(seg(t, 2.3 + k * 0.24, 2.7 + k * 0.24)), Math.sin(t * 8.5 + k * 1.9) * 0.06 * (1 - seg(t, 4.6, 5.3)));
        [[c1, 4.4], [c2, 4.5]].forEach(([g, a]) => { const k = ob(seg(t, a, a + 0.45)); g.setAttribute("transform", `translate(0 ${26 * (1 - k)})`); g.setAttribute("opacity", cl(k * 3)); });
      };
    },
  };

  /* ---- player: plays once in view, holds the final frame, the one interaction replays it ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let t0 = 0, raf = 0, seen = false, started = false, held = calm, hid = -1, rz = -1, tz = 0;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    const at = (now) => (held ? sc.dur : started ? cl(now - t0, 0, sc.dur) : 0);
    let draw = () => {};
    const frame = () => {
      const now = clock();
      if (rz >= 0) { const k = (now - rz) / (sc.out || 0.8); if (k < 1) { draw(tz, Math.max(k, 1e-4)); return true; } rz = -1; t0 = now - (sc.again || 0); }
      const t = at(now); draw(t, 0); return t < sc.dur;
    };
    const tick = () => { cancelAnimationFrame(raf); if (frame() && seen) raf = requestAnimationFrame(tick); };
    const api = { reset: () => { if (rz >= 0) return; const now = clock(); tz = at(now); rz = now; held = false; started = true; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.dur : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      const now = clock();
      if (e.isIntersecting) {
        if (!started && !held) { started = true; t0 = now; }
        if (hid >= 0) { t0 += now - hid; if (rz >= 0) rz += now - hid; hid = -1; }
        seen = true; tick();
        if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); }
      } else { if (seen) hid = now; seen = false; cancelAnimationFrame(raf); }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
