/* Bright coded scenes for "NVIDIA GTC 2027". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const LW = 1.5; // ink outline: 3 px in the 1600 wide frame
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": 14, "font-weight": 700 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (p, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", class: "mg-ring" }, p);
  const draws = (n, k) => { n.setAttribute("stroke-dashoffset", 1 - k); n.setAttribute("opacity", k > 0.001 ? 1 : 0); };

  const SC = {};

  /* A tap runs the timeline backwards to second "to", then it plays on from there. */
  const rewind = (api, to, time = 1) => {
    let at = null, from = 0, last = 0;
    return {
      go: () => { from = last; at = api.now(); api.seek(to - time); },
      map: (t, now) => {
        if (at !== null) { const k = (now - at) / time; if (k < 1) t = lerp(from, to, io(cl(k))); else at = null; }
        return (last = t);
      },
    };
  };

  /* Paper ticket in two parts that share one row of round holes at x = 0 of the stub. */
  const HR = 4.5;
  const holes = (h) => { const n = Math.round(h / 25), p = h / n; return Array.from({ length: n }, (_, i) => p * (i + 0.5)); };
  const part = (p, x, w, h, rx, fill, left) => {
    const ys = holes(h), e = left ? x + w : x, o = left ? x : x + w;
    const order = left ? ys : ys.slice().reverse(), d = left ? 1 : -1;
    const bite = order.map((y) => `V${y - d * HR} A${HR} ${HR} 0 0 0 ${e} ${y + d * HR}`).join(" ");
    const outer = left
      ? `M${e} ${h} H${o + rx} Q${o} ${h} ${o} ${h - rx} V${rx} Q${o} 0 ${o + rx} 0 H${e}`
      : `M${e} 0 H${o - rx} Q${o} 0 ${o} ${rx} V${h - rx} Q${o} ${h} ${o - rx} ${h} H${e}`;
    const full = `${outer} ${bite} Z`;
    el("path", { d: full, fill }, p);
    const line = { fill: "none", stroke: INK, "stroke-width": LW, "stroke-linejoin": "round", "stroke-linecap": "round" };
    el("path", Object.assign({ d: outer }, line), p);
    el("path", Object.assign({ d: ys.map((y) => `M${e} ${y - HR} A${HR} ${HR} 0 0 ${left ? 0 : 1} ${e} ${y + HR}`).join(" ") }, line), p);
    const cuts = [0].concat(ys.map((y) => y + HR)), ends = ys.map((y) => y - HR).concat([h]);
    const torn = el("path", Object.assign({ d: cuts.map((y, i) => `M${e} ${y} V${ends[i]}`).join(" "), opacity: 0 }, line), p);
    return { full, torn };
  };

  /* ---- 1. a yellow ticket loses its sky stub and the price rolls over ---- */
  SC.ticket = {
    dur: 8, still: 8,
    build(svg, api) {
      const X = 40, Y = 165, BW = 460, SW = 160, H = 270, J = X + BW;
      const stage = el("g", {}, svg), rw = rewind(api, 1.6);
      ring(stage, 14, Y - 45, 772, H + 100, 30);
      const all = el("g", {}, stage);
      const shB = el("g", { opacity: 0.45 }, all), shS = el("g", { opacity: 0.45 }, all);
      const stub = el("g", {}, all), body = el("g", { transform: `translate(${X} ${Y})` }, all);
      const b = part(body, 0, BW, H, 22, YEL, true), s = part(stub, 0, SW, H, 22, SKY, false);
      el("path", { d: b.full, fill: LIL, transform: `translate(${X + 9} ${Y + 9})` }, shB);
      el("path", { d: s.full, fill: LIL }, shS);
      const name = txt(body, 34, 62, "Conference pass", { "font-size": 36, "font-weight": 700 });
      const s1 = mono(stub, SW / 2 + 2, 124, "until", { "font-size": 24, "font-weight": 500, "text-anchor": "middle" });
      const s2 = mono(stub, SW / 2 + 2, 160, "15 Jan", { "font-size": 28, "text-anchor": "middle" });
      const FS = 90, CW = 56, BL = 160, cid = "mg-gtc-roll";
      const cp = el("clipPath", { id: cid }, el("defs", {}, svg)); el("rect", { x: 20, y: BL - 78, width: 340, height: 92 }, cp);
      const price = el("g", {}, body), win = el("g", { "clip-path": `url(#${cid})` }, price);
      const big = { "font-size": FS, "font-weight": 700, "text-anchor": "middle" };
      const at = (i) => 34 + CW * (i + 0.5) + (i > 1 ? 22 : 0);
      txt(win, at(0), BL, "$", big); txt(win, at(1), BL, "2", big); txt(win, 34 + CW * 2 + 11, BL, ",", big);
      const rolls = [["1", "5"], ["7", "2"], ["2", "5"]].map(([a, z], i) => { const g = el("g", {}, win); txt(g, at(i + 2), BL, a, big); txt(g, at(i + 2), BL + 100, z, big); return g; });
      const old = el("g", {}, body);
      mono(old, 36, 226, "$2,172", { "font-size": 28, "font-weight": 500 });
      const strike = el("path", { d: "M30 223 L143 210", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, old);
      const tag = el("g", {}, body), TP = "M0 0 L16 -22 H82 Q90 -22 90 -14 V14 Q90 22 82 22 H16 Z";
      el("path", { d: TP, fill: INK, opacity: 0.16, transform: "translate(4 4)" }, tag);
      el("path", { d: TP, fill: LIL, stroke: INK, "stroke-width": LW, "stroke-linejoin": "round" }, tag);
      el("circle", { cx: 14, cy: 0, r: 3.5, fill: "#fff", stroke: INK, "stroke-width": LW }, tag);
      const after = mono(tag, 52, 7, "after", { "font-size": 19, "text-anchor": "middle" });
      button(stage, "Bring the stub back and tear it again", rw.go);
      const rise = (n, t, a) => { const k = oc(seg(t, a, a + 0.5)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${12 * (1 - k)})`); };
      return (time, now) => {
        const t = rw.map(time, now);
        const k = ob(seg(t, 0.1, 0.75)), cx = X + (BW + SW) / 2, cy = Y + H / 2;
        all.setAttribute("opacity", seg(t, 0.1, 0.3));
        all.setAttribute("transform", `translate(${cx} ${cy + 24 * (1 - k)}) rotate(${-4 * (1 - k)}) scale(${0.9 + 0.1 * k}) translate(${-cx} ${-cy})`);
        rise(name, t, 0.6); rise(price, t, 0.7); rise(s1, t, 0.8); rise(s2, t, 0.9);
        const tear = io(seg(t, 2.1, 3.0)), go = oc(seg(t, 2.9, 4.4));
        const sx = J + 3 * tear + 54 * go, sr = 9 * tear - 3 * go, sy = Y + H - 4 * Math.sin(go * Math.PI);
        stub.setAttribute("transform", `translate(${sx} ${sy}) rotate(${sr}) translate(0 ${-H})`);
        shS.firstChild.setAttribute("transform", `translate(${sx + 9} ${sy + 9}) rotate(${sr}) translate(0 ${-H})`);
        const open = seg(t, 2.1, 2.3); b.torn.setAttribute("opacity", open); s.torn.setAttribute("opacity", open);
        rolls.forEach((g, i) => { const a = 3.9 + i * 0.12; g.setAttribute("transform", `translate(0 ${-100 * ob(seg(t, a, a + 0.75))})`); });
        const o = oc(seg(t, 4.8, 5.3)); old.setAttribute("opacity", o); old.setAttribute("transform", `translate(0 ${-14 * (1 - o)})`);
        draws(strike, io(seg(t, 5.2, 5.55)));
        const g = ob(seg(t, 5.5, 6.0));
        tf(tag, 352, 130, Math.max(0.001, g), -10 * (1 - g)); tag.setAttribute("opacity", seg(t, 5.5, 5.6));
        after.setAttribute("opacity", oc(seg(t, 5.75, 6.15)));
      };
    },
  };

  /* ---- 2. four blocks drop into an open blue suitcase ---- */
  SC.suitcase = {
    dur: 9, still: 9,
    build(svg, api) {
      const L = 130, R = 670, W = R - L, TOP = 70, RIM = 336, BOT = 520;
      const stage = el("g", {}, svg), rw = rewind(api, 1.0, 1.2);
      ring(stage, L - 24, TOP - 24, W + 58, BOT - TOP + 58, 40);
      const box = el("g", {}, stage);
      const back = el("g", {}, box), mid = el("g", {}, box), front = el("g", {}, box);
      el("rect", { x: L + 10, y: TOP + 10, width: W, height: BOT - TOP, rx: 34, fill: LIL, opacity: 0.45 }, back);
      el("rect", { x: L + 12, y: TOP, width: W - 24, height: 320, rx: 32, fill: BLUE, stroke: INK, "stroke-width": LW }, back);
      el("rect", { x: L + 32, y: TOP + 20, width: W - 64, height: 300, rx: 18, fill: SOFT, stroke: INK, "stroke-width": LW }, back);
      el("path", { d: `M${L + 46} ${TOP + 62} H${R - 46}`, stroke: LIL, "stroke-width": 3, "stroke-dasharray": "10 9", "stroke-linecap": "round" }, back);
      const BW = 106, GAP = 12, X0 = 400 - (4 * BW + 3 * GAP) / 2, FLOOR = 392;
      const blocks = [["Pass", YEL, 182], ["Hotel", LIL, 206], ["Meals", MINT, 172], ["Rides", SKY, 194]].map(([s, c, h], i) => {
        const g = el("g", {}, mid), cx = X0 + i * (BW + GAP) + BW / 2;
        el("rect", { x: -BW / 2, y: -h, width: BW, height: h, rx: 12, fill: c, stroke: INK, "stroke-width": LW }, g);
        el("path", { d: `M${-BW / 2 + 16} ${-h + 15} H${BW / 2 - 16}`, stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round", opacity: 0.75 }, g);
        mono(g, 0, -h + 78, s, { "font-size": 26, "text-anchor": "middle" });
        return { g, cx, s: 1.2 + i * 0.75 };
      });
      el("path", { d: `M${L} ${RIM + 12} Q${L} ${RIM} ${L + 12} ${RIM} H${R - 12} Q${R} ${RIM} ${R} ${RIM + 12} V${BOT - 32} Q${R} ${BOT} ${R - 32} ${BOT} H${L + 32} Q${L} ${BOT} ${L} ${BOT - 32} Z`, fill: BLUE, stroke: INK, "stroke-width": LW }, front);
      el("path", { d: `M${L} ${RIM + 22} H${R}`, stroke: INK, "stroke-width": LW }, front);
      el("path", { d: `M${L + 60} ${BOT} Q${L + 60} ${BOT - 60} ${L} ${BOT - 60} V${BOT - 32} Q${L} ${BOT} ${L + 32} ${BOT} Z M${R - 60} ${BOT} Q${R - 60} ${BOT - 60} ${R} ${BOT - 60} V${BOT - 32} Q${R} ${BOT} ${R - 32} ${BOT} Z`, fill: SKY, stroke: INK, "stroke-width": LW, "stroke-linejoin": "round" }, front);
      [232, 568].forEach((x) => { el("rect", { x: x - 19, y: RIM + 10, width: 38, height: 34, rx: 7, fill: YEL, stroke: INK, "stroke-width": LW }, front); el("circle", { cx: x, cy: RIM + 27, r: 4, fill: "#fff", stroke: INK, "stroke-width": LW }, front); });
      const HY = RIM + 54, grip = `M342 ${RIM + 22} V${HY - 10} Q342 ${HY} 352 ${HY} H448 Q458 ${HY} 458 ${HY - 10} V${RIM + 22}`;
      el("path", { d: grip, fill: "none", stroke: INK, "stroke-width": 14, "stroke-linejoin": "round" }, front);
      el("path", { d: grip, fill: "none", stroke: LIL, "stroke-width": 11, "stroke-linejoin": "round" }, front);
      const tag = el("g", {}, front);
      const TP = "M-84 34 L-66 14 H66 L84 34 V98 Q84 108 74 108 H-74 Q-84 108 -84 98 Z";
      el("path", { d: TP, fill: INK, opacity: 0.16, transform: "translate(5 5)" }, tag);
      el("path", { d: TP, fill: SOFT, stroke: INK, "stroke-width": LW, "stroke-linejoin": "round" }, tag);
      el("path", { d: "M0 26 L-7 -5 Q0 -12 7 -5 Z", fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, tag);
      el("circle", { cx: 0, cy: 26, r: 5, fill: "#fff", stroke: INK, "stroke-width": LW }, tag);
      const w1 = txt(tag, 0, 69, "$3,048", { "font-size": 36, "font-weight": 700, "text-anchor": "middle" });
      const w2 = mono(tag, 0, 94, "before airfare", { "font-size": 16, "text-anchor": "middle" });
      button(stage, "Lift the blocks out and pack them again", rw.go);
      return (time, now) => {
        const t = rw.map(time, now);
        const k = ob(seg(t, 0.1, 0.8));
        let dip = 0;
        blocks.forEach((b) => {
          const f = seg(t, b.s, b.s + 0.42), land = b.s + 0.42, hop = seg(t, land, land + 0.3), q = Math.sin(seg(t, land, land + 0.16) * Math.PI);
          const y = FLOOR - 430 * (1 - f * f) - 12 * Math.sin(hop * Math.PI) * (hop > 0 ? 1 : 0);
          b.g.setAttribute("transform", `translate(${b.cx} ${y}) rotate(${-7 * (1 - f)}) scale(${1 + 0.03 * q} ${1 - 0.06 * q})`);
          b.g.setAttribute("opacity", seg(t, b.s, b.s + 0.12));
          dip += 5 * Math.sin(seg(t, land, land + 0.25) * Math.PI);
        });
        box.setAttribute("opacity", seg(t, 0.1, 0.3));
        box.setAttribute("transform", `translate(400 ${BOT + dip}) scale(${0.9 + 0.1 * k}) translate(-400 ${-BOT})`);
        const g = ob(seg(t, 4.5, 5.0)), sw = seg(t, 4.6, 7.8);
        tf(tag, 400, HY, Math.max(0.001, g), 13 * Math.sin(sw * Math.PI * 5) * Math.pow(1 - sw, 1.6));
        tag.setAttribute("opacity", seg(t, 4.5, 4.6));
        w1.setAttribute("opacity", oc(seg(t, 4.9, 5.3))); w2.setAttribute("opacity", oc(seg(t, 5.3, 5.8)));
      };
    },
  };

  /* ---- 3. five puzzle pieces snap into one row over a card ---- */
  SC.puzzle = {
    dur: 9, still: 9,
    build(svg, api) {
      const W = 128, H = 190, X0 = 80, Y = 140, C = H / 2, N = 10, KR = 17, ORDER = [3, 1, 0, 2, 4];
      const stage = el("g", {}, svg), rw = rewind(api, 1.9, 1.1);
      ring(stage, 10, Y - 46, 780, 404, 30);
      const card = el("g", {}, stage);
      el("rect", { x: 178, y: 399, width: 460, height: 78, rx: 18, fill: LIL, opacity: 0.45 }, card);
      el("rect", { x: 170, y: 391, width: 460, height: 78, rx: 18, fill: SOFT, stroke: INK, "stroke-width": LW }, card);
      const words = mono(card, 400, 438, "the decision stays with you", { "font-size": 24, "text-anchor": "middle" });
      const row = el("g", {}, stage), shade = el("g", { opacity: 0.45 }, row), tops = el("g", {}, row);
      const pieces = [["Price", YEL], ["Session", SKY], ["Budget", MINT], ["Case", LIL], ["Keynote", BLUE]].map(([s, c], i) => {
        const r = 14, tab = i < 4 ? `V${C - N} A${KR} ${KR} 0 1 1 ${W} ${C + N}` : "", slot = i > 0 ? `V${C + N} A${KR} ${KR} 0 1 0 0 ${C - N}` : "";
        const a = i === 0 ? r : 0, z = i === 4 ? r : 0;
        const d = `M${a} 0 H${W - z} Q${W} 0 ${W} ${z} ${tab} V${H - z} Q${W} ${H} ${W - z} ${H} H${a} Q0 ${H} 0 ${H - a} ${slot} V${a} Q0 0 ${a} 0 Z`;
        const sh = el("path", { d, fill: LIL }, shade), g = el("g", {}, tops);
        el("path", { d, fill: c, stroke: INK, "stroke-width": LW, "stroke-linejoin": "round" }, g);
        mono(g, W / 2, C - 40, s, { "font-size": 24, "text-anchor": "middle" });
        return { g, sh, x: X0 + i * W, dx: (i - 2) * 32, dy: i % 2 ? 24 : -20, r: i % 2 ? 3 : -3, from: i < 2 ? -760 : i > 2 ? 760 : 0, a: 0.2 + ORDER[i] * 0.1, s: 2.2 + ORDER[i] * 0.45 };
      });
      button(stage, "Pull the pieces apart and snap them together again", rw.go);
      return (time, now) => {
        const t = rw.map(time, now);
        pieces.forEach((p, i) => {
          const k = oc(seg(t, p.a, p.a + 1.0)), u = 1 - ob(seg(t, p.s, p.s + 0.5));
          const x = p.x + p.dx * u + p.from * (1 - k), y = Y + p.dy * u - (i === 2 ? 420 * (1 - k) : 0);
          const at = `translate(${W / 2} ${C}) rotate(${p.r * u}) translate(${-W / 2} ${-C})`;
          p.g.setAttribute("transform", `translate(${x} ${y}) ${at}`); p.sh.setAttribute("transform", `translate(${x + 8} ${y + 8}) ${at}`);
        });
        const pop = 1 + 0.03 * Math.sin(seg(t, 4.5, 4.9) * Math.PI);
        row.setAttribute("opacity", seg(t, 0.1, 0.35));
        row.setAttribute("transform", `translate(400 ${Y + C}) scale(${pop}) translate(-400 ${-Y - C})`);
        const c = ob(seg(t, 5.0, 5.7)), w = oc(seg(t, 5.6, 6.1));
        card.setAttribute("opacity", seg(t, 5.0, 5.2)); card.setAttribute("transform", `translate(0 ${70 * (1 - c)})`);
        words.setAttribute("opacity", w); words.setAttribute("transform", `translate(0 ${8 * (1 - w)})`);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const title = txt(svg, 56, 268, "NVIDIA GTC 2027", { "font-size": 58, "font-weight": 700 });
      const len = title.getComputedTextLength(); if (len > 480) title.setAttribute("font-size", (58 * 480) / len);
      const sub = txt(svg, 58, 320, "15 to 18 Mar, San Jose", { "font-size": 28, "font-weight": 500, fill: MUTE });
      const BW = 214, SW = 116, H = 175;
      const tk = el("g", {}, svg), sh = el("g", { opacity: 0.45, transform: "translate(8 8)" }, tk);
      const b = part(tk, 0, BW, H, 18, YEL, true), stub = el("g", { transform: `translate(${BW} 0)` }, tk), s = part(stub, 0, SW, H, 18, SKY, false);
      el("path", { d: b.full, fill: LIL }, sh); el("path", { d: s.full, fill: LIL, transform: `translate(${BW} 0)` }, sh);
      txt(tk, 20, 52, "Conference pass", { "font-size": 21, "font-weight": 700 });
      txt(tk, 18, 126, "$2,172", { "font-size": 54, "font-weight": 700 });
      const st = el("g", {}, stub);
      mono(st, SW / 2 + 2, 82, "until", { "font-size": 20, "font-weight": 500, "text-anchor": "middle" });
      mono(st, SW / 2 + 2, 111, "15 Jan", { "font-size": 23, "text-anchor": "middle" });
      return (t) => {
        const a = oc(seg(t, 0, 0.6)), c = oc(seg(t, 0.15, 0.75));
        title.setAttribute("opacity", a); title.setAttribute("transform", `translate(0 ${16 * (1 - a)})`);
        sub.setAttribute("opacity", c); sub.setAttribute("transform", `translate(0 ${16 * (1 - c)})`);
        const k = ob(seg(t, 0.5, 1.2));
        tk.setAttribute("opacity", seg(t, 0.5, 0.7));
        tk.setAttribute("transform", `translate(737 268) rotate(${-5 - 6 * (1 - k)}) scale(${0.85 + 0.15 * k}) translate(${-(BW + SW) / 2} ${-H / 2})`);
        st.setAttribute("opacity", oc(seg(t, 1.1, 1.6)));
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
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
