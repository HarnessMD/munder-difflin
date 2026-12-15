/* Bright coded scenes for "How to Edit Video With Claude Code Using an FFmpeg Skill". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88", WHITE = "#fff";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-weight": 700 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const obk = (x, c) => 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
  const ob = (x) => obk(x, 1.70158);
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const mix = (a, b, k) => {
    if (typeof a === "number") return a + (b - a) * k;
    if (Array.isArray(a)) return a.map((v, i) => mix(v, b[i], k));
    if (a && typeof a === "object") { const o = {}; for (const key in a) o[key] = mix(a[key], b[key], k); return o; }
    return k < 0.5 ? a : b;
  };
  const width = (n, size, chars) => { let w = 0; try { w = n.getComputedTextLength(); } catch (e) { w = 0; } return w > 0 ? w : chars * size * 0.6; };
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const RING = { fill: WHITE, "fill-opacity": 0, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 8", "stroke-linecap": "round", class: "mg-ring" };

  /* ---- shared objects ---- */
  const reelArt = (p, r, fill) => { // a film reel: disc, five holes, a hub
    const g = el("g", {}, p);
    el("circle", { r, fill, stroke: INK, "stroke-width": 3 }, g);
    el("circle", { r: r * 0.86, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "1 8", "stroke-linecap": "round" }, g);
    for (let i = 0; i < 5; i++) { const a = ((i * 72 - 90) * Math.PI) / 180; el("circle", { cx: Math.cos(a) * r * 0.52, cy: Math.sin(a) * r * 0.52, r: r * 0.19, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, g); }
    el("circle", { r: r * 0.14, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, g);
    el("circle", { r: Math.max(2.5, r * 0.045), fill: INK }, g);
    return g;
  };
  const scissors = (p) => { // pivot at 0,0, blades point down, set(angle) opens them
    const g = el("g", {}, p);
    const halves = [-1, 1].map((m) => {
      const h = el("g", {}, g), s = el("g", { transform: `scale(${m} 1)` }, h);
      el("path", { d: "M-2 -6 L-17 -46", stroke: INK, "stroke-width": 15, "stroke-linecap": "round" }, s);
      el("path", { d: "M-2 -6 L-17 -46", stroke: BLUE, "stroke-width": 9, "stroke-linecap": "round" }, s);
      el("circle", { cx: -22, cy: -62, r: 19, fill: BLUE, stroke: INK, "stroke-width": 3 }, s);
      el("circle", { cx: -22, cy: -62, r: 8.5, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, s);
      el("path", { d: "M0 -8 Q13 -8 13 5 Q11 62 1 118 L0 118 Z", fill: BLUE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, s);
      return { h, m };
    });
    el("circle", { r: 5.5, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, g);
    return { g, set: (a) => halves.forEach(({ h, m }) => h.setAttribute("transform", `rotate(${-m * a})`)) };
  };

  const SC = {};

  /* ---- 1. a mint reel unspools a strip, blue scissors snip out two quiet frames, the ends join ---- */
  SC.filmreel = {
    dur: 8.5,
    build(svg, api) {
      const RC = [190, 205], RR = 100, SY = 282, SH = 92, X0 = 270, UW = 68, GAP = [2, 5], CUT = [2.82, 3.92];
      const WAVE = [[18, 30, 12, 34, 22, 14], [26, 14, 32, 20, 28, 10], null, [12, 28, 36, 18, 24, 30], [30, 20, 14, 34, 16, 24], null, [20, 34, 24, 12, 30, 18]], N = WAVE.length;
      const holes = (g, xs) => xs.forEach((hx) => [SY + 7, SY + SH - 16].forEach((hy) => el("rect", { x: hx, y: hy, width: 12, height: 9, rx: 2.5, fill: WHITE, stroke: INK, "stroke-width": 2 }, g)));
      const leader = el("g", {}, svg);
      el("rect", { x: RC[0], y: SY, width: X0 - RC[0], height: SH, fill: SOFT, stroke: INK, "stroke-width": 3 }, leader);
      holes(leader, [RC[0] + 14, RC[0] + 46]);
      const units = WAVE.map((w) => {
        const g = el("g", {}, svg), cy = SY + SH / 2;
        el("rect", { x: 0, y: SY, width: UW, height: SH, fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        holes(g, [12, 44]);
        el("rect", { x: 8, y: SY + 22, width: UW - 16, height: SH - 44, rx: 5, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, g);
        if (w) w.forEach((h, j) => el("path", { d: `M${15 + j * 7.6} ${cy - h * 0.45} V${cy + h * 0.45}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g));
        else el("path", { d: `M17 ${cy} H${UW - 17}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g);
        return g;
      });
      const rb = el("g", {}, svg);
      el("circle", Object.assign({ r: RR + 14 }, RING), rb);
      el("circle", { cx: 8, cy: 8, r: RR, fill: LIL }, rb);
      const reelG = reelArt(rb, RR, MINT);
      button(rb, "Run the cut again", () => api.replay(1.85));
      // the tag, tied through a sprocket hole of the clip's last frame
      const AX = X0 + 4 * UW + 50, AY = SY + SH - 11.5;
      const tag = el("g", {}, svg), lab = el("g", {}, tag);
      const tagT = mono(lab, 0, 0, "dead air out", { "font-size": 24, "text-anchor": "middle" });
      const TW = Math.round(width(tagT, 24, 12) + 74), TH = 60, TX = Math.min(520, 756 - TW), TY = 432;
      const shape = `M${TX + 22} ${TY} H${TX + TW - 12} Q${TX + TW} ${TY} ${TX + TW} ${TY + 12} V${TY + TH - 12} Q${TX + TW} ${TY + TH} ${TX + TW - 12} ${TY + TH} H${TX + 22} L${TX} ${TY + TH / 2} Z`;
      const under = (n) => tag.insertBefore(n, lab);
      under(el("path", { d: shape, fill: LIL, transform: "translate(7 7)" }));
      under(el("path", { d: shape, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }));
      under(el("circle", { cx: TX + 21, cy: TY + TH / 2, r: 6.5, fill: WHITE, stroke: INK, "stroke-width": 2.5 }));
      under(el("path", { d: `M${AX} ${AY} C${AX - 2} ${AY + 46} ${TX + 46} ${TY - 6} ${TX + 21} ${TY + TH / 2}`, stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }));
      tagT.setAttribute("x", TX + 38 + (TW - 52) / 2); tagT.setAttribute("y", TY + TH / 2 + 8.5);
      const sc = scissors(svg);
      const snip = (t, s) => (t < s ? 22 : t < s + 0.17 ? 22 - 25 * seg(t, s, s + 0.17) ** 2 : -3 + 3 * io(seg(t, s + 0.17, s + 0.33)));
      const G1 = X0 + 2 * UW + UW / 2, G2 = X0 + 5 * UW + UW / 2, PY = 262;
      const vars = (t) => {
        const j = obk(seg(t, 4.9, 5.7), 1.1), u = [];
        for (let i = 0; i < N; i++) {
          const d = 0.45 + (N - 1 - i) * 0.09, k = oc(seg(t, d, d + 0.8)), g = GAP.indexOf(i);
          let x = RC[0] + (X0 + i * UW - RC[0]) * k, y = 0, r = 0, o = seg(t, d, d + 0.12);
          if (g >= 0) { const q = seg(t, CUT[g], CUT[g] + 0.7); y = 210 * q * q; r = 16 * q; x += 12 * q; o *= 1 - seg(q, 0.4, 1); }
          else x -= UW * j * GAP.filter((G) => G < i).length;
          u.push({ x, y, r, o });
        }
        let s;
        if (t < 2.6) { const k = io(seg(t, 1.9, 2.6)); s = { x: 720 + (G1 - 720) * k, y: -130 + (PY + 130) * k, r: 20 * (1 - k), a: 6 + 16 * oc(seg(t, 1.9, 2.3)) }; }
        else if (t < 3.05) s = { x: G1, y: PY, r: 0, a: snip(t, 2.65) };
        else if (t < 3.72) { const k = io(seg(t, 3.05, 3.7)); s = { x: G1 + (G2 - G1) * k, y: PY - 46 * Math.sin(Math.PI * k), r: 8 * Math.sin(Math.PI * k), a: 22 * oc(seg(t, 3.05, 3.3)) }; }
        else if (t < 4.2) s = { x: G2, y: PY, r: 0, a: snip(t, 3.75) };
        else { const k = io(seg(t, 4.2, 4.85)); s = { x: G2 + (800 - G2) * k, y: PY + (-150 - PY) * k, r: -18 * k, a: 0 }; }
        s.o = t < 1.9 || t > 4.85 ? 0 : 1;
        return { r: seg(t, 0, 0.7), rot: -320 * io(seg(t, 0.45, 1.95)), lead: oc(seg(t, 0.35, 0.8)), u, s, tag: seg(t, 5.8, 6.5), lab: oc(seg(t, 6.3, 6.8)) };
      };
      const paint = (v) => {
        tf(rb, RC[0], RC[1], 0.6 + 0.4 * ob(v.r)); rb.setAttribute("opacity", cl(v.r * 3));
        reelG.setAttribute("transform", `rotate(${v.rot})`);
        leader.setAttribute("opacity", v.lead);
        units.forEach((g, i) => { const u = v.u[i]; g.setAttribute("transform", `translate(${u.x} ${u.y}) rotate(${u.r} ${UW / 2} ${SY + SH / 2})`); g.setAttribute("opacity", u.o); });
        tf(sc.g, v.s.x, v.s.y, 1, v.s.r); sc.set(v.s.a); sc.g.setAttribute("opacity", v.s.o);
        const k = v.tag;
        tag.setAttribute("opacity", cl(k * 5));
        tag.setAttribute("transform", `translate(0 ${-36 * (1 - ob(k))}) rotate(${10 * (1 - k) * (1 - k) * Math.sin(k * 9)} ${AX} ${AY})`);
        lab.setAttribute("opacity", v.lab); lab.setAttribute("transform", `translate(0 ${6 * (1 - v.lab)})`);
      };
      return { vars, paint };
    },
  };

  /* ---- 2. a sky projector throws a wide yellow screen that turns tall ---- */
  SC.projector = {
    dur: 8.5,
    build(svg, api) {
      const PX = 150, PY = 400, L = [PX + 102, PY], SCX = 560, SB = 422, WIDE = [336, 189], TALL = [189, 336];
      const beam = el("path", { fill: SOFT }, svg);
      const edge = el("path", { fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "2 10", "stroke-linecap": "round" }, svg);
      const ssh = el("rect", { rx: 12, fill: LIL }, svg), scr = el("rect", { rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, svg);
      const tg = el("g", {}, svg);
      const tagT = mono(tg, 0, 10, "16:9", { "font-size": 28, "text-anchor": "middle" });
      const TW = Math.round(width(tagT, 28, 4) + 56);
      tg.insertBefore(el("rect", { x: -TW / 2, y: -25, width: TW, height: 50, rx: 25, fill: LIL, stroke: INK, "stroke-width": 2.5 }), tagT);
      const pg = el("g", {}, svg);
      el("rect", Object.assign({ x: -90, y: -134, width: 212, height: 202, rx: 24 }, RING), pg);
      el("rect", { x: -62, y: -32, width: 140, height: 80, rx: 16, fill: LIL }, pg);
      const reels = [[-32, -74, 38], [40, -68, 32]].map(([x, y, r]) => { const g = el("g", {}, pg); reelArt(g, r, SKY); return { g, x, y }; });
      [-54, 34].forEach((x) => el("rect", { x, y: 34, width: 20, height: 18, rx: 4, fill: SKY, stroke: INK, "stroke-width": 2.5 }, pg));
      el("rect", { x: -70, y: -40, width: 140, height: 80, rx: 16, fill: SKY, stroke: INK, "stroke-width": 3 }, pg);
      el("rect", { x: 66, y: -18, width: 34, height: 36, rx: 5, fill: SKY, stroke: INK, "stroke-width": 3 }, pg);
      el("ellipse", { cx: 102, cy: 0, rx: 8, ry: 19, fill: WHITE, stroke: INK, "stroke-width": 3 }, pg);
      el("circle", { cx: -36, cy: 0, r: 15, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, pg);
      el("path", { d: "M-36 0 L-36 -9", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, pg);
      el("rect", { x: -6, y: -8, width: 50, height: 16, rx: 8, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, pg);
      const spin = (t) => { const a = 0.7, b = 1.3, c = 6, d = 7; if (t <= a) return 0; if (t <= b) return (t - a) ** 2 / (2 * (b - a)); const s1 = (b - a) / 2; if (t <= c) return s1 + (t - b); const u = Math.min(t, d) - c; return s1 + (c - b) + u - (u * u) / (2 * (d - c)); };
      let flip = null;
      const vars = (t, now) => {
        const v = { p: seg(t, 0, 0.7), r1: seg(t, 0.15, 0.65), r2: seg(t, 0.25, 0.75), b: oc(seg(t, 0.8, 1.4)), s: seg(t, 1.1, 1.7), tg: seg(t, 1.6, 2.2), lab: oc(seg(t, 1.95, 2.35)), m: 0, sy: 1, alt: 0, rot: 150 * spin(t) };
        if (flip) {
          const e = now - flip.at, d = flip.b - flip.a, k = api.calm ? 1 : seg(e, 0, 1);
          v.m = flip.a + d * io(k) + (api.calm ? 0 : d * 0.05 * Math.sin(Math.PI * seg(e, 1, 1.4)));
          const a = api.calm ? 1 : seg(e, 0.8, 1.02), b = api.calm ? 1 : seg(e, 1.02, 1.42);
          v.sy = a < 1 ? 1 - a * a : ob(b); v.alt = a < 1 ? flip.alt : flip.b;
          v.rot += flip.spin + 240 * io(k);
        } else {
          v.m = io(seg(t, 3.4, 4.8)) + 0.05 * Math.sin(Math.PI * seg(t, 4.8, 5.3));
          const a = seg(t, 5.0, 5.25), b = seg(t, 5.25, 5.7);
          v.sy = a < 1 ? 1 - a * a : ob(b); v.alt = a < 1 ? 0 : 1;
        }
        return v;
      };
      button(pg, "Flip the screen between wide and tall", () => {
        const now = api.now(), t = api.t(), c = vars(t, now);
        flip = { a: c.m, b: c.m < 0.5 ? 1 : 0, at: now, alt: c.alt, spin: c.rot - 150 * spin(t) };
        api.busy(1.8);
      });
      const paint = (v) => {
        const pk = ob(v.p);
        tf(pg, PX, PY + 30 * (1 - pk), 0.85 + 0.15 * pk); pg.setAttribute("opacity", cl(v.p * 4));
        reels.forEach((r, i) => { const k = i ? v.r2 : v.r1; tf(r.g, r.x, r.y, ob(k), v.rot * (i ? -1.15 : -1)); r.g.setAttribute("opacity", k > 0 ? 1 : 0); });
        const wb = WIDE[0] + (TALL[0] - WIDE[0]) * v.m, hb = WIDE[1] + (TALL[1] - WIDE[1]) * v.m, sk = 0.7 + 0.3 * ob(v.s);
        const w = wb * sk, h = hb * sk, x = SCX - w / 2, y = SB - hb / 2 - h / 2;
        [[ssh, 10], [scr, 0]].forEach(([n, o]) => { n.setAttribute("x", x + o); n.setAttribute("y", y + o); n.setAttribute("width", w); n.setAttribute("height", h); n.setAttribute("opacity", cl(v.s * 4)); });
        const P = (cx, cy) => `${L[0] + (cx - L[0]) * v.b} ${L[1] + (cy - L[1]) * v.b}`, xi = x + 3.5, yt = y + 3.5, yb = y + h - 3.5;
        beam.setAttribute("d", `M${L[0]} ${L[1]} L${P(xi, yt)} L${P(x + w, yt)} L${P(x + w, yb)} L${P(xi, yb)} Z`);
        edge.setAttribute("d", `M${L[0]} ${L[1]} L${P(xi, yt)} M${L[0]} ${L[1]} L${P(xi, yb)}`);
        beam.setAttribute("opacity", v.b > 0 ? 1 : 0); edge.setAttribute("opacity", v.b > 0 ? 1 : 0);
        const tk = ob(v.tg), ts = 0.8 + 0.2 * tk;
        tg.setAttribute("transform", `translate(${SCX} ${474 + 14 * (1 - tk)}) scale(${ts} ${ts * v.sy})`); tg.setAttribute("opacity", cl(v.tg * 4));
        tagT.textContent = v.alt >= 0.5 ? "9:16" : "16:9"; tagT.setAttribute("opacity", v.lab);
      };
      return { vars, paint };
    },
  };

  /* ---- 3. caption cards drop under a blue video frame, then a mint stamp lands ---- */
  SC.captioncard = {
    dur: 6.5,
    build(svg, api) {
      const CX = 290, CY = 231, FW = 400, FH = 226, RY = 420, CH = 66;
      const fg = el("g", {}, svg);
      el("rect", Object.assign({ x: -FW / 2 - 16, y: -FH / 2 - 16, width: FW + 32, height: FH + 32, rx: 34 }, RING), fg);
      el("rect", { x: -FW / 2 + 10, y: -FH / 2 + 10, width: FW, height: FH, rx: 22, fill: LIL }, fg);
      el("rect", { x: -FW / 2, y: -FH / 2, width: FW, height: FH, rx: 22, fill: BLUE, stroke: INK, "stroke-width": 3 }, fg);
      el("rect", { x: -FW / 2 + 18, y: -FH / 2 + 18, width: FW - 36, height: FH - 36, rx: 10, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, fg);
      const play = el("g", {}, fg);
      el("path", { d: "M-15 -22 L25 0 L-15 22 Z", fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, play);
      button(fg, "Drop the cards again", () => api.replay(1.0));
      const cards = ["word", "by", "word"].map((w) => {
        const g = el("g", {}, svg), t = txt(g, 0, 10, w, { "text-anchor": "middle", "font-size": 34, "font-weight": 700 });
        const cw = Math.round(width(t, 34, w.length) + 48);
        g.insertBefore(el("rect", { x: -cw / 2 + 6, y: -CH / 2 + 6, width: cw, height: CH, rx: 14, fill: LIL }), t);
        g.insertBefore(el("rect", { x: -cw / 2, y: -CH / 2, width: cw, height: CH, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 3 }), t);
        return { g, cw };
      });
      const total = cards.reduce((s, c) => s + c.cw, 0) + 36;
      let cx = CX - total / 2;
      cards.forEach((c) => { c.x = cx + c.cw / 2; cx += c.cw + 18; });
      const st = el("g", {}, svg), lab = el("g", {}, st);
      const l1 = mono(lab, 0, -6, "caption text", { "font-size": 24, "text-anchor": "middle" }), l2 = mono(lab, 0, 24, "unchanged", { "font-size": 24, "text-anchor": "middle" });
      const SW = Math.round(Math.max(width(l1, 24, 12), width(l2, 24, 9)) + 52), SH = 100, SX = CX + total / 2 + 32 + SW / 2, SY = RY + 2;
      st.insertBefore(el("rect", { x: -SW / 2 + 7, y: -SH / 2 + 7, width: SW, height: SH, rx: 12, fill: LIL }), lab);
      st.insertBefore(el("rect", { x: -SW / 2, y: -SH / 2, width: SW, height: SH, rx: 12, fill: MINT, stroke: INK, "stroke-width": 3 }), lab);
      st.insertBefore(el("rect", { x: -SW / 2 + 8, y: -SH / 2 + 8, width: SW - 16, height: SH - 16, rx: 7, fill: "none", stroke: INK, "stroke-width": 2 }), lab);
      const vars = (t) => ({
        f: seg(t, 0, 0.8), p: seg(t, 0.4, 0.9),
        c: [0, 1, 2].map((i) => seg(t, 1.1 + i * 0.75, 1.7 + i * 0.75)),
        s: seg(t, 3.7, 4.15), q: seg(t, 4.15, 4.5), lab: oc(seg(t, 4.35, 4.85)),
        n: [0, 1, 2].map((i) => Math.sin(Math.PI * seg(t, 4.15 + i * 0.07, 4.45 + i * 0.07))),
      });
      const paint = (v) => {
        tf(fg, CX, CY, 0.9 + 0.1 * ob(v.f)); fg.setAttribute("opacity", cl(v.f * 4));
        tf(play, 0, 0, ob(v.p)); play.setAttribute("opacity", v.p > 0 ? 1 : 0);
        cards.forEach((c, i) => { const k = v.c[i], e = ob(k); c.g.setAttribute("transform", `translate(${c.x} ${RY - 90 * (1 - e) - 5 * v.n[i]}) rotate(${(i % 2 ? -7 : 7) * (1 - e)})`); c.g.setAttribute("opacity", cl(k * 5)); });
        const sk = v.s, sc = (1.8 - 0.8 * sk * sk) * (1 - 0.05 * Math.sin(Math.PI * v.q));
        st.setAttribute("transform", `translate(${SX} ${SY}) rotate(${-17 + 9 * sk}) scale(${sc})`); st.setAttribute("opacity", cl(sk * 3));
        lab.setAttribute("opacity", v.lab);
      };
      return { vars, paint };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3,
    build(svg) {
      const X = 64, MAXW = 640;
      const pill = el("g", {}, svg), pt = mono(pill, 18, 7, "How To", { "font-size": 20 });
      pill.insertBefore(el("rect", { x: 0, y: -19, width: Math.round(width(pt, 20, 6) + 36), height: 38, rx: 19, fill: LIL, stroke: INK, "stroke-width": 2.5 }), pt);
      const LINES = ["How to Edit Video", "With Claude Code", "Using an FFmpeg Skill"];
      let fs = 56;
      const lines = LINES.map((s) => txt(svg, X, 0, s, { "font-size": fs, "font-weight": 700 }));
      const mw = Math.max(...lines.map((n, i) => width(n, fs, LINES[i].length)));
      if (mw > MAXW) { fs = Math.floor((fs * MAXW) / mw); lines.forEach((n) => n.setAttribute("font-size", fs)); }
      lines.forEach((n, i) => n.setAttribute("y", 192 + i * Math.round(fs * 1.14)));
      const top = 192 + 2 * Math.round(fs * 1.14);
      const sub = txt(svg, X, top + 58, "Install the skill, ask in plain words, check the file.", { "font-size": 24, "font-weight": 500, fill: MUTE });
      const sw = width(sub, 24, 54); if (sw > MAXW) sub.setAttribute("font-size", Math.floor((24 * MAXW) / sw * 10) / 10);
      let chx = X;
      const chips = [["41 tools", YEL], ["Licence: MIT", SKY]].map(([s, c]) => {
        const g = el("g", {}, svg), t = mono(g, 20, 7, s, { "font-size": 20 }), cw = Math.round(width(t, 20, s.length) + 40);
        g.insertBefore(el("rect", { x: 0, y: -21, width: cw, height: 42, rx: 21, fill: c, stroke: INK, "stroke-width": 2.5 }), t);
        const x = chx; chx += cw + 14; return { g, x };
      });
      const CHY = top + 112;
      const rg = el("g", {}, svg);
      el("circle", { cx: 7, cy: 7, r: 78, fill: LIL }, rg);
      const reelG = reelArt(rg, 78, MINT);
      const sc = scissors(svg);
      const vars = (t) => ({ p: seg(t, 0, 0.5), l: [0, 1, 2].map((i) => seg(t, 0.15 + i * 0.1, 0.75 + i * 0.1)), s: seg(t, 0.6, 1.1), c: [0, 1].map((i) => seg(t, 0.85 + i * 0.1, 1.35 + i * 0.1)), r: seg(t, 0.4, 1.2), k: seg(t, 1.0, 1.6), a: seg(t, 1.6, 2.0) });
      const paint = (v) => {
        const pk = ob(v.p); pill.setAttribute("transform", `translate(${X} ${102}) scale(${0.7 + 0.3 * pk})`); pill.setAttribute("opacity", cl(v.p * 4));
        lines.forEach((n, i) => { const k = v.l[i]; n.setAttribute("transform", `translate(0 ${18 * (1 - oc(k))})`); n.setAttribute("opacity", cl(k * 2.5)); });
        sub.setAttribute("transform", `translate(0 ${12 * (1 - oc(v.s))})`); sub.setAttribute("opacity", oc(v.s));
        chips.forEach((c, i) => { const k = v.c[i]; tf(c.g, c.x, CHY, 0.8 + 0.2 * ob(k)); c.g.setAttribute("opacity", cl(k * 4)); });
        tf(rg, 816, 248, 0.6 + 0.4 * ob(v.r)); rg.setAttribute("opacity", cl(v.r * 3)); reelG.setAttribute("transform", `rotate(${-120 * (1 - oc(v.r))})`);
        tf(sc.g, 866 + 30 * (1 - oc(v.k)), 350 + 20 * (1 - oc(v.k)), 0.85 * (0.7 + 0.3 * ob(v.k)), 28); sc.g.setAttribute("opacity", cl(v.k * 3));
        sc.set(26 - 12 * oc(v.a));
      };
      return { vars, paint };
    },
  };

  /* ---- player: plays once in view and holds the final frame; a tap rewinds smoothly and plays again ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let ph = calm ? sc.dur : 0, prev = -1, raf = 0, seen = false, rw = null, busy = 0, cur = null;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    const api = { calm, now: clock, t: () => ph, replay: () => {}, busy: () => {} };
    const s = sc.build(svg, api);
    if (frozen) { s.paint(s.vars(isNaN(fixed) ? sc.dur : fixed, 0), 0); return; }
    const tick = () => {
      cancelAnimationFrame(raf);
      const now = clock(), dt = prev < 0 ? 0 : Math.min(0.05, now - prev); prev = now;
      if (rw) { const k = seg(now - rw.at, 0, rw.len); cur = mix(rw.a, s.vars(rw.to, now), io(k)); if (k >= 1) { ph = rw.to; rw = null; } }
      else { ph = Math.min(sc.dur, ph + dt); cur = s.vars(ph, now); }
      s.paint(cur, now);
      if (seen && (rw || ph < sc.dur || now < busy)) raf = requestAnimationFrame(tick); else prev = -1;
    };
    api.replay = (to) => { rw = { a: cur || s.vars(ph, clock()), to, at: clock(), len: calm ? 0.2 : 0.7 }; prev = -1; tick(); };
    api.busy = (sec) => { busy = clock() + sec; prev = -1; tick(); };
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { cancelAnimationFrame(raf); prev = -1; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    tick();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
