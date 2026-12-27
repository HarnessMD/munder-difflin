/* Bright coded scenes for "40C3 Schedule: Plan Your Congress Talks With an AI Agent Team". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, size, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": size, "font-weight": 700 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const bump = (t, a, b) => Math.sin(Math.PI * seg(t, a, b));
  /* transform n about the point cx,cy: move by dx,dy, rotate r, scale s (sy for a squash) */
  const about = (n, cx, cy, s = 1, dx = 0, dy = 0, r = 0, sy = s) => n.setAttribute("transform", `translate(${cx + dx} ${cy + dy}) rotate(${r}) scale(${s} ${sy}) translate(${-cx} ${-cy})`);
  const show = (n, o) => n.setAttribute("opacity", cl(o));
  let uid = 0; // counter for SVG ids, never random
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, a) => el("rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 8", "stroke-linecap": "round", class: "mg-ring" }, a), g);
  const pad = (g, a) => el("rect", Object.assign({ fill: "#fff", "fill-opacity": 0 }, a), g);
  const bar = (g, x, y, w, fill = LIL) => el("rect", { x, y, width: w, height: 8, rx: 4, fill }, g);

  /* a talk card centred on 0,0: soft white with lilac bars, or lilac with soft white bars */
  const card = (g, w, h, pick) => {
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: pick ? LIL : SOFT, stroke: INK, "stroke-width": 3 }, g);
    const c = pick ? SOFT : LIL;
    bar(g, -w / 2 + 14, -h / 2 + 14, w - 28, c);
    bar(g, -w / 2 + 14, -h / 2 + 28, (w - 28) * 0.72, c);
    bar(g, -w / 2 + 14, -h / 2 + 42, (w - 28) * 0.5, c);
    return g;
  };
  /* the yellow watchlist tray, front face only, centred on x */
  const tray = (g, x, y, w, h, size) => {
    el("rect", { x: x - w / 2 + 9, y: y + 9, width: w, height: h, rx: 18, fill: LIL }, g);
    el("rect", { x: x - w / 2, y, width: w, height: h, rx: 18, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    return txt(g, x, y + h / 2 + size * 0.36, "your watchlist", { "text-anchor": "middle", "font-size": size, "font-weight": 700 });
  };
  const tick = (g, x, y, r) => {
    el("circle", { cx: x, cy: y, r, fill: MINT, stroke: INK, "stroke-width": 3 }, g);
    return el("path", { d: `M${x - r * 0.42} ${y + r * 0.02} L${x - r * 0.1} ${y + r * 0.34} L${x + r * 0.46} ${y - r * 0.3}`, fill: "none", stroke: INK, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": 1 }, g);
  };

  const SC = {};

  /* ---- 1. a yellow departure board flips its four days to mint ---- */
  SC.board = {
    dur: 6, still: 6, reset: 1.5,
    build(svg, api) {
      const DAYS = ["Sun 27 Dec", "Mon 28 Dec", "Tue 29 Dec", "Wed 30 Dec"];
      const B = { x: 130, y: 150, w: 540, h: 414 }, RX = 170, RW = 460, RH = 62, RY = 254, GAP = 14;
      const root = el("g", {}, svg), hit = el("g", {}, root);
      ring(hit, { x: B.x - 20, y: B.y - 20, width: B.w + 40, height: B.h + 40, rx: 34 });
      pad(hit, { x: B.x - 20, y: B.y - 20, width: B.w + 40, height: B.h + 40, rx: 34 });
      el("rect", { x: B.x + 10, y: B.y + 10, width: B.w, height: B.h, rx: 26, fill: LIL }, hit);
      el("rect", { x: B.x, y: B.y, width: B.w, height: B.h, rx: 26, fill: YEL, stroke: INK, "stroke-width": 3 }, hit);
      txt(hit, 400, B.y + 64, "40C3 Fahrplan", { "text-anchor": "middle", "font-size": 42, "font-weight": 700 });
      el("path", { d: `M${B.x + 34} ${B.y + 88} H${B.x + B.w - 34}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, hit);
      const rows = DAYS.map((d, i) => {
        const y = RY + i * (RH + GAP), cy = y + RH / 2, g = el("g", {}, hit);
        const soft = el("rect", { x: RX, y, width: RW, height: RH, rx: 12, fill: SOFT }, g);
        const mint = el("rect", { x: RX, y, width: RW, height: RH, rx: 12, fill: MINT }, g);
        el("rect", { x: RX, y, width: RW, height: RH, rx: 12, fill: "none", stroke: INK, "stroke-width": 3 }, g);
        el("path", { d: `M${RX + 30} ${cy} H${RX + 110} M${RX + RW - 110} ${cy} H${RX + RW - 30}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
        [RX + 16, RX + RW - 16].forEach((x) => el("circle", { cx: x, cy, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g));
        mono(g, 400, cy + 12, d, 34, { "text-anchor": "middle" });
        return { g, soft, mint, cy };
      });
      button(hit, "Departure board, 40C3 Fahrplan, Sun 27 Dec to Wed 30 Dec: flip the rows back to soft white and flip them again", () => api.reset());
      const tag = el("g", {}, svg);
      el("path", { d: "M330 112 L316 152 M470 112 L484 152", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, tag);
      el("rect", { x: 238, y: 58, width: 340, height: 62, rx: 18, fill: LIL }, tag);
      el("rect", { x: 230, y: 50, width: 340, height: 62, rx: 18, fill: SKY, stroke: INK, "stroke-width": 3 }, tag);
      txt(tag, 400, 92, "Hamburg Messe", { "text-anchor": "middle", "font-size": 32, "font-weight": 700 });
      return (t) => {
        const e = oc(seg(t, 0, 0.7)), sq = bump(t, 4.6, 5);
        about(root, 400, 564, 1, 0, 60 * (1 - e), 0, 1 - 0.03 * sq); show(root, seg(t, 0, 0.3));
        rows.forEach((R, i) => {
          const a = 0.45 + i * 0.1, k = seg(t, a, a + 0.5), w = 1.8 + i * 0.65, f = seg(t, w, w + 0.5);
          const sy = Math.abs(Math.cos(Math.PI * f)), pop = (i === 3 ? 0.1 : 0.06) * bump(t, w + 0.5, w + 0.85);
          const s = (0.6 + 0.4 * ob(k)) * (1 + pop);
          about(R.g, 400, R.cy, s, 0, 0, 0, s * sy); show(R.g, seg(t, a, a + 0.12));
          show(R.mint, f >= 0.5 ? 1 : 0); show(R.soft, f >= 0.5 ? 0 : 1);
        });
        const d = seg(t, 0.5, 1.2), w = seg(t, 1, 2.1);
        about(tag, 400, 50, 1, 0, -200 * (1 - ob(d)), 3 * Math.sin(w * Math.PI * 3) * (1 - w)); show(tag, seg(t, 0.5, 0.62));
      };
    },
  };

  /* ---- 2. four clocks in four time zones, opening and closing ---- */
  SC.clocks = {
    dur: 4, still: 4, reset: 0,
    build(svg, api) {
      const C = [["Hamburg", BLUE, "11:00", "15:45"], ["UTC", LIL, "10:00", "14:45"], ["India", SKY, "15:30", "20:15"], ["New York", MINT, "05:00", "09:45"]];
      const CHIP = ["Opening, Sun 27 Dec", "Closing, Wed 30 Dec"];
      const mins = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
      const CW = 170, GAP = 18, X0 = (800 - (4 * CW + 3 * GAP)) / 2, CY = 196, CH = 324, R = 62;
      const root = el("g", {}, svg), hit = el("g", {}, root);
      ring(hit, { x: 16, y: 60, width: 768, height: 480, rx: 30 });
      pad(hit, { x: 16, y: 60, width: 768, height: 480, rx: 30 });
      const chip = el("g", {}, hit);
      el("rect", { x: 198, y: 88, width: 420, height: 64, rx: 32, fill: LIL }, chip);
      el("rect", { x: 190, y: 80, width: 420, height: 64, rx: 32, fill: YEL, stroke: INK, "stroke-width": 3 }, chip);
      const chipT = txt(chip, 400, 123, CHIP[0], { "text-anchor": "middle", "font-size": 32, "font-weight": 700 });
      const cards = C.map(([name, col, a, b], i) => {
        const x = X0 + i * (CW + GAP), cx = x + CW / 2, fy = CY + 152, g = el("g", {}, hit);
        el("rect", { x: x + 8, y: CY + 8, width: CW, height: CH, rx: 22, fill: col === LIL ? BLUE : LIL }, g);
        el("rect", { x, y: CY, width: CW, height: CH, rx: 22, fill: col, stroke: INK, "stroke-width": 3 }, g);
        txt(g, cx, CY + 52, name, { "text-anchor": "middle", "font-size": 30, "font-weight": 700 });
        el("circle", { cx, cy: fy, r: R, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
        for (let k = 0; k < 12; k++) {
          const q = (k * Math.PI) / 6, big = k % 3 === 0, r0 = big ? R - 16 : R - 11;
          el("path", { d: `M${cx + Math.sin(q) * r0} ${fy - Math.cos(q) * r0} L${cx + Math.sin(q) * (R - 6)} ${fy - Math.cos(q) * (R - 6)}`, stroke: INK, "stroke-width": big ? 4 : 2.5, "stroke-linecap": "round" }, g);
        }
        const hr = el("path", { d: `M${cx} ${fy + 6} V${fy - 30}`, stroke: INK, "stroke-width": 7, "stroke-linecap": "round" }, g);
        const mn = el("path", { d: `M${cx} ${fy + 8} V${fy - 46}`, stroke: BLUE, "stroke-width": 5, "stroke-linecap": "round" }, g);
        el("circle", { cx, cy: fy, r: 6, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
        const pill = el("g", {}, g);
        el("rect", { x: cx - 68, y: CY + 240, width: 136, height: 54, rx: 27, fill: "#fff", stroke: INK, "stroke-width": 3 }, pill);
        const dig = mono(pill, cx, CY + 279, a, 32, { "text-anchor": "middle" });
        return { g, cx, fy, hr, mn, pill, dig, t: [a, b], m: [mins(a), mins(b)], py: CY + 267 };
      });
      /* tap: the target state flips; v runs from the old state to the new one in SW seconds */
      const SW = api.calm ? 0.001 : 1.5;
      let st = 0, from = 0, at = -99;
      const val = () => from + (st - from) * io(seg(api.now(), at, at + SW));
      button(hit, "Four clocks, Hamburg, UTC, India and New York: switch between the opening on Sun 27 Dec and the closing on Wed 30 Dec", () => {
        from = val(); st = 1 - st; at = api.now(); api.poke(SW + 0.6);
      });
      return (t) => {
        const e = oc(seg(t, 0, 0.6)), v = val(), now = api.now();
        about(root, 400, 540, 1, 0, 50 * (1 - e)); show(root, seg(t, 0, 0.25));
        const ck = seg(t, 0.3, 0.9), flip = bump(v, 0.25, 0.75);
        about(chip, 400, 112, 0.6 + 0.4 * ob(ck), 0, 0, 0, (0.6 + 0.4 * ob(ck)) * (1 - 0.95 * flip)); show(chip, seg(t, 0.3, 0.4));
        chipT.textContent = CHIP[v < 0.5 ? 0 : 1];
        const sweep = io(seg(t, 1.1, 2.5)), near = Math.abs(v - st) < 0.06 ? st : 1 - st;
        const land = bump(now, at + SW * 0.9, at + SW + 0.35);
        cards.forEach((K, i) => {
          const a = 0.4 + i * 0.1, k = seg(t, a, a + 0.5);
          about(K.g, K.cx, 520, 0.6 + 0.4 * ob(k)); show(K.g, seg(t, a, a + 0.12));
          const m = K.m[0] + (K.m[1] - K.m[0]) * v - 120 * (1 - sweep);
          K.hr.setAttribute("transform", `rotate(${(m / 60) * 30} ${K.cx} ${K.fy})`);
          K.mn.setAttribute("transform", `rotate(${m * 6} ${K.cx} ${K.fy})`);
          K.dig.textContent = K.t[near];
          const pk = seg(t, 2.3 + i * 0.08, 2.8 + i * 0.08);
          about(K.pill, K.cx, K.py, (0.5 + 0.5 * ob(pk)) * (1 + 0.12 * land)); show(K.pill, seg(t, 2.3 + i * 0.08, 2.4 + i * 0.08));
        });
      };
    },
  };

  /* ---- 3. talk cards run down five stage lanes; the picks slide into the watchlist ---- */
  SC.sorter = {
    dur: 6, still: 6, reset: 0.6,
    build(svg, api) {
      const LANES = ["access", "distribute", "fork", "inspect", "modify"], LW = 128, LG = 14, LX = (800 - (5 * LW + 4 * LG)) / 2, LT = 96, LB = 424;
      const CWD = 100, CHT = 58, TY = 482, TOUT = 462, SLOT = [388, 320];
      /* lane, pick, start time, tray x, tray tilt */
      const PLAN = [[2, 1, 0.9, 400, 0], [0, 1, 1.25, 292, -6], [4, 0, 1.5], [3, 1, 1.75, 508, 6], [1, 0, 2.0], [2, 0, 2.3], [0, 0, 2.55], [4, 0, 2.8], [1, 0, 3.05], [3, 0, 3.3]];
      const root = el("g", {}, svg), hit = el("g", {}, root);
      ring(hit, { x: 30, y: 36, width: 740, height: 552, rx: 30 });
      pad(hit, { x: 30, y: 36, width: 740, height: 552, rx: 30 });
      const lanes = LANES.map((n, i) => {
        const x = LX + i * (LW + LG), g = el("g", {}, hit);
        txt(g, x + LW / 2, 76, n, { "text-anchor": "middle", "font-size": 26, "font-weight": 700 });
        el("rect", { x, y: LT, width: LW, height: LB - LT, rx: 20, fill: BLUE, stroke: INK, "stroke-width": 3 }, g);
        el("path", { d: `M${x + LW / 2} ${LT + 22} V${LB - 22}`, stroke: SKY, "stroke-width": 4, "stroke-linecap": "round", "stroke-dasharray": "2 14" }, g);
        return { g, cx: x + LW / 2 };
      });
      const lay = el("g", {}, hit), fill = [0, 0, 0, 0, 0];
      const cards = PLAN.map(([l, pick, s, tx, rot]) => {
        const g = el("g", {}, lay); card(g, CWD, CHT, pick);
        return { g, l, pick, s, tx, rot, rest: pick ? 0 : SLOT[fill[l]++] };
      });
      const front = el("g", {}, hit), label = tray(front, 400, TY, 400, 92, 34);
      const mark = el("g", {}, hit), tk = tick(mark, 664, TY + 46, 30);
      button(hit, "Five stage lanes, access, distribute, fork, inspect and modify: sort the talk cards into your watchlist again", () => api.reset());
      return (t) => {
        const e = oc(seg(t, 0, 0.6));
        about(root, 400, 588, 1, 0, 50 * (1 - e)); show(root, seg(t, 0, 0.25));
        lanes.forEach((L, i) => { const a = 0.1 + i * 0.06, k = seg(t, a, a + 0.45); about(L.g, L.cx, LB, 1, 0, 0, 0, 0.7 + 0.3 * ob(k)); show(L.g, seg(t, a, a + 0.1)); });
        let gulp = 0;
        cards.forEach((K) => {
          const cx = lanes[K.l].cx, y0 = LT + 36, a = seg(t, K.s, K.s + 0.12);
          let x = cx, y, r = 0, sc = 0.6 + 0.4 * ob(seg(t, K.s, K.s + 0.3));
          if (K.pick) {
            const f = io(seg(t, K.s, K.s + 0.7)), m = seg(t, K.s + 0.7, K.s + 1.4), mi = io(m);
            y = y0 + (TOUT - y0) * f - 34 * bump(t, K.s + 0.7, K.s + 1.4);
            x = cx + (K.tx - cx) * mi; r = K.rot * oc(m) + 10 * Math.sign(K.tx - cx || 1) * bump(t, K.s + 0.7, K.s + 1.4);
            gulp += bump(t, K.s + 1.3, K.s + 1.6);
          } else {
            y = y0 + (K.rest - y0) * oc(seg(t, K.s, K.s + 0.65)) + 5 * bump(t, K.s + 0.6, K.s + 0.85);
          }
          K.g.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${sc})`); show(K.g, a);
        });
        const tk0 = seg(t, 0.3, 0.8);
        about(front, 400, TY + 92, 0.7 + 0.3 * ob(tk0), 0, 0, 0, (0.7 + 0.3 * ob(tk0)) * (1 - 0.04 * Math.min(1, gulp))); show(front, seg(t, 0.3, 0.4));
        about(label, 400, TY + 58, 1 + 0.06 * Math.min(1, gulp));
        const q = seg(t, 4.3, 4.8); about(mark, 664, TY + 46, ob(q)); show(mark, seg(t, 4.3, 4.4));
        tk.setAttribute("stroke-dashoffset", 1 - oc(seg(t, 4.5, 4.9)));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 4, still: 4, reset: 0,
    build(svg) {
      const lines = ["40C3 Schedule:", "Plan Your Congress Talks", "With an AI Agent Team"].map((s, i) => txt(svg, 48, 86 + i * 50, s, { "font-size": 40, "font-weight": 700 }));
      const under = el("path", { d: "M50 206 H50", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round" }, svg);
      const sub = ["Five stages, four days, one watchlist", "in your time zone"].map((s, i) => txt(svg, 48, 250 + i * 28, s, { "font-size": 21, "font-weight": 500, fill: MUTE }));
      const chips = [["Sun 27 to Wed 30 Dec, Hamburg", 0], ["Live streams at streaming.media.ccc.de", 1]].map(([s, kind], i) => {
        const y = 312 + i * 52, g = el("g", {}, svg);
        el("rect", { x: 48, y, width: 68 + s.length * 9.6, height: 40, rx: 20, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        if (kind === 0) {
          el("rect", { x: 62, y: y + 9, width: 24, height: 22, rx: 5, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
          el("path", { d: `M68 ${y + 6} V${y + 13} M80 ${y + 6} V${y + 13}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
        } else {
          el("rect", { x: 61, y: y + 9, width: 26, height: 20, rx: 4, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
          el("path", { d: `M71 ${y + 14} V${y + 24} L79 ${y + 19} Z`, fill: INK, stroke: INK, "stroke-width": 1.5, "stroke-linejoin": "round" }, g);
        }
        mono(g, 98, y + 26, s, 16);
        return g;
      });
      const TX = 620, TY = 236;
      const cards = [[568, -10], [620, 0], [672, 10]].map(([x, r]) => ({ g: card(el("g", {}, svg), 92, 62, 1), x, r }));
      const front = el("g", {}, svg); tray(front, TX, TY, 230, 90, 26);
      const mark = el("g", {}, svg), tk = tick(mark, 768, TY + 45, 22);
      return (t) => {
        lines.forEach((n, i) => { const k = seg(t, 0.1 + i * 0.1, 0.7 + i * 0.1); n.setAttribute("transform", `translate(0 ${24 * (1 - oc(k))})`); show(n, k * 1.6); });
        under.setAttribute("d", `M50 206 H${50 + 380 * io(seg(t, 0.6, 1.2))}`); show(under, seg(t, 0.6, 0.65));
        sub.forEach((n, i) => { const k = seg(t, 0.9 + i * 0.08, 1.4 + i * 0.08); n.setAttribute("transform", `translate(0 ${16 * (1 - oc(k))})`); show(n, k * 1.6); });
        chips.forEach((g, i) => { const k = seg(t, 1.2 + i * 0.1, 1.7 + i * 0.1); about(g, 48, 332 + i * 52, 0.7 + 0.3 * ob(k)); show(g, seg(t, 1.2 + i * 0.1, 1.3 + i * 0.1)); });
        const pk = seg(t, 0.4, 1); about(front, TX, TY + 90, 0.6 + 0.4 * ob(pk)); show(front, seg(t, 0.4, 0.5));
        cards.forEach((C, i) => {
          const v = seg(t, 1.2 + i * 0.25, 1.8 + i * 0.25), p = ob(v);
          C.g.setAttribute("transform", `translate(${C.x} ${TY - 4 - 160 * (1 - p)}) rotate(${C.r * p})`); show(C.g, seg(t, 1.2 + i * 0.25, 1.3 + i * 0.25));
        });
        const q = seg(t, 2.4, 2.9); about(mark, 768, TY + 45, ob(q)); show(mark, seg(t, 2.4, 2.5));
        tk.setAttribute("stroke-dashoffset", 1 - oc(seg(t, 2.6, 3)));
      };
    },
  };

  /* ---- player: plays once in view, holds the calm final frame; a tap rewinds and replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const REW = 1.0, WAIT = 0.4;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600, end = sc.still;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    const clock = () => performance.now() / 1000;
    let T = calm ? end : 0, raf = 0, seen = false, last = clock(), rew = null, wait = 0, until = 0;
    let draw = () => {};
    const step = () => {
      const now = clock(), dt = Math.min(0.05, now - last); last = now;
      if (rew) { const u = seg(now, rew.at, rew.at + REW); T = rew.from + (sc.reset - rew.from) * io(u); if (u >= 1) { rew = null; T = sc.reset; wait = WAIT; } }
      else if (wait > 0) wait -= dt;
      else T = Math.min(end, T + dt);
      draw(T);
    };
    const busy = () => !calm && (rew || wait > 0 || T < end || clock() < until);
    const tick = () => { cancelAnimationFrame(raf); step(); if (seen && busy()) raf = requestAnimationFrame(tick); };
    const api = {
      calm, now: clock,
      reset: () => {
        if (calm) { T = T === end ? sc.reset : end; draw(T); return; }
        rew = { from: T, at: clock() }; last = clock(); tick();
      },
      /* keep frames coming for s seconds, for a scene that animates on its own clock after a tap */
      poke: (s) => { until = clock() + s; last = clock(); tick(); },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? end : fixed); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { last = clock(); tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    draw(T);
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
