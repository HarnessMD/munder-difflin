/* Bright coded scenes for "What is Kiro?". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-weight": 700 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  let uid = 0; // counter for SVG ids, never random
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (p, x, y, w, h, r = 18) => el("rect", { x, y, width: w, height: h, rx: r, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 7", class: "mg-ring" }, p);
  const pad = (p, x, y, w, h) => el("rect", { x, y, width: w, height: h, fill: "#fff", "fill-opacity": 0 }, p);
  const hint = (p, x, y, s, anchor = "middle") => mono(p, x, y, s, { "text-anchor": anchor, "font-size": 18, "font-weight": 500, fill: MUTE });

  const SC = {};

  /* ---- 1. a sky blueprint roll unrolls into three sheets; a pencil ticks each ---- */
  SC.blueprint = {
    dur: 9,
    build(svg, api) {
      const D = 9, X0 = 40, X1 = 744, W0 = 62, W1 = 40, RY0 = 96, RY1 = 432, SY = 114, SW = 196, SH = 300;
      const PT = 3.0, STEP = 1.2, MV = 0.55, DR = 0.45;
      const NAMES = ["requirements", "design", "tasks"], LW = [150, 118, 140, 84];
      const id = "mgclip" + ++uid;
      const clip = el("rect", { x: 0, y: 0, width: 0, height: 600 }, el("clipPath", { id }, el("defs", {}, svg)));
      const sheetsG = el("g", { "clip-path": `url(#${id})` }, svg);
      const sheets = NAMES.map((name, i) => {
        const x = 58 + i * 228, g = el("g", {}, sheetsG), cx = x + SW / 2, cy = SY + 240;
        el("rect", { x: x + 8, y: SY + 8, width: SW, height: SH, rx: 14, fill: LIL }, g);
        el("rect", { x, y: SY, width: SW, height: SH, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 3 }, g);
        const label = mono(g, cx, SY + 48, name, { "text-anchor": "middle", "font-size": 21 });
        const rule = el("path", { d: `M${x + 20} ${SY + 68} H${x + SW - 20}`, stroke: SKY, "stroke-width": 4, "stroke-linecap": "round" }, g);
        const lines = LW.map((w, j) => el("rect", { x: x + 22, y: SY + 90 + j * 26, width: 0, height: 10, rx: 5, fill: SKY }, g));
        const badge = el("g", {}, g);
        el("circle", { r: 30, fill: MINT, stroke: INK, "stroke-width": 3 }, badge);
        const tick = el("path", { d: `M${cx - 13} ${cy + 1} L${cx - 3} ${cy + 11} L${cx + 14} ${cy - 10}`, fill: "none", stroke: INK, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        const TL = tick.getTotalLength();
        tick.setAttribute("stroke-dasharray", `${TL} ${TL}`);
        return { x, cx, cy, label, rule, lines, badge, tick, TL };
      });
      // the roll: the one tap target
      const hit = el("g", {}, svg);
      const hitPad = pad(hit, 0, RY0 - 26, 0, RY1 - RY0 + 52);
      const rg = ring(hit, 0, RY0 - 26, 0, RY1 - RY0 + 52);
      const body = el("path", { fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, hit);
      const stripes = [0, 1].map(() => el("path", { stroke: "#fff", "stroke-width": 2.5, "stroke-linecap": "round" }, hit));
      const cap = el("ellipse", { cy: RY0, ry: 9, fill: SOFT, stroke: INK, "stroke-width": 3 }, hit);
      const sp = el("g", {}, hit);
      let d = "M0 0"; for (let a = 0; a <= 4 * Math.PI; a += 0.2) { const r = 2 + (20 * a) / (4 * Math.PI); d += ` L${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }
      el("path", { d, fill: "none", stroke: INK, "stroke-width": 2, "stroke-linecap": "round", "vector-effect": "non-scaling-stroke" }, sp);
      const setRoll = (x, w, ang) => {
        const l = x - w / 2, r = x + w / 2;
        body.setAttribute("d", `M${l} ${RY0} V${RY1} A${w / 2} 9 0 0 0 ${r} ${RY1} V${RY0} Z`);
        stripes.forEach((s, i) => s.setAttribute("d", `M${x + (i ? 1 : -1) * w * 0.22} ${RY0 + 18} V${RY1 - 4}`));
        cap.setAttribute("cx", x); cap.setAttribute("rx", w / 2);
        sp.setAttribute("transform", `translate(${x} ${RY0}) scale(${w / 56} 0.34) rotate(${ang})`);
        hitPad.setAttribute("x", l - 22); hitPad.setAttribute("width", w + 44);
        rg.setAttribute("x", l - 14); rg.setAttribute("width", w + 28);
        clip.setAttribute("width", Math.max(0, l + 2));
      };
      // a yellow pencil, tip at 0,0, body to the right
      const pen = el("g", {}, svg);
      el("path", { d: "M2 0 L30 -13 L30 13 Z", fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, pen);
      el("path", { d: "M0 0 L11 -5 L11 5 Z", fill: INK }, pen);
      el("rect", { x: 30, y: -13, width: 120, height: 26, fill: YEL, stroke: INK, "stroke-width": 3 }, pen);
      el("path", { d: "M36 0 H144", stroke: "#fff", "stroke-width": 3, "stroke-linecap": "round" }, pen);
      el("rect", { x: 150, y: -13, width: 18, height: 26, fill: SKY, stroke: INK, "stroke-width": 3 }, pen);
      el("path", { d: "M168 -13 H178 Q190 -13 190 0 Q190 13 178 13 H168 Z", fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, pen);
      const hintT = hint(svg, 764, 488, "tap the roll", "end");
      const rollK = (t) => io(seg(t, 0.3, 2.8));
      const when = sheets.map((s) => { for (let t = 0; t < 3; t += 0.02) { const k = rollK(t); if (lerp(X0, X1, k) - lerp(W0, W1, k) / 2 >= s.x + SW * 0.7) return t; } return 3; });
      const P0 = [430, -70], REST = [84, 512];
      const a0 = (s) => [s.cx - 13, s.cy + 1], a1 = (s) => [s.cx + 14, s.cy - 10];
      const penAt = (t) => {
        if (t < PT) return [P0[0], P0[1], -45];
        for (let i = 0; i < 3; i++) {
          const T = PT + i * STEP, s = sheets[i];
          if (t < T + MV) { const f = i ? a1(sheets[i - 1]) : P0, to = a0(s), k = io(seg(t, T, T + MV)); return [lerp(f[0], to[0], k), lerp(f[1], to[1], k) - Math.sin(Math.PI * k) * 40, -45]; }
          if (t < T + MV + DR) { const p = s.tick.getPointAtLength(s.TL * seg(t, T + MV, T + MV + DR)); return [p.x, p.y, -45]; }
          if (i < 2 && t < T + STEP) return [...a1(s), -45];
        }
        const e = a1(sheets[2]), k = io(seg(t, 6.55, 7.25));
        return [lerp(e[0], REST[0], k), lerp(e[1], REST[1], k) - Math.sin(Math.PI * k) * 50, lerp(-45, 0, k)];
      };
      let again = false;
      button(hit, "Roll the blueprint up and unroll it again", () => {
        again = true;
        if (api.calm) return api.set(api.t() >= D ? 0 : D);
        if (api.zing()) return;
        api.ff(() => api.reset(1.2, () => api.play(0)));
      });
      return (t, z) => {
        const back = io(seg(z, 0.2, 1)), fade = 1 - io(seg(z, 0, 0.3)), k = z > 0 ? 1 - back : rollK(t);
        setRoll(lerp(X0, X1, k), lerp(W0, W1, k), 720 * k);
        sheets.forEach((s, i) => {
          const w = when[i], lk = ob(seg(t, w, w + 0.45));
          s.label.setAttribute("opacity", seg(t, w, w + 0.3)); s.label.setAttribute("transform", `translate(0 ${-14 * (1 - lk)})`);
          s.rule.setAttribute("opacity", seg(t, w + 0.06, w + 0.3));
          s.lines.forEach((ln, j) => ln.setAttribute("width", LW[j] * oc(seg(t, w + 0.12 + j * 0.09, w + 0.55 + j * 0.09))));
          const T = PT + i * STEP + MV;
          tf(s.badge, s.cx, s.cy, Math.max(0.001, ob(seg(t, T, T + DR + 0.25)) * fade));
          s.tick.setAttribute("stroke-dashoffset", s.TL * (1 - seg(t, T, T + DR))); s.tick.setAttribute("opacity", fade);
        });
        const [px, py, pr] = penAt(t); tf(pen, px, py, 1, pr); pen.setAttribute("opacity", fade);
        const h = again ? 1 : oc(seg(t, 7.4, 8)); hintT.setAttribute("opacity", h); hintT.setAttribute("transform", `translate(0 ${10 * (1 - h)})`);
      };
    },
  };

  /* ---- 2. a file card goes into a jack in the box; the flag pops ---- */
  SC.jackinthebox = {
    dur: 9,
    build(svg, api) {
      const D = 9, BX = 380, BY = 300, BW = 240, BH = 220, CY = 380, CW = 300, CH = 104, SB = 500, L0 = 70, L1 = 330, FW = 236, FH = 64, AGAIN = 1.2;
      const all = el("g", {}, svg);
      const sInk = el("path", { fill: "none", stroke: INK, "stroke-width": 11, "stroke-linejoin": "round", "stroke-linecap": "round" }, all);
      const sLil = el("path", { fill: "none", stroke: LIL, "stroke-width": 5.5, "stroke-linejoin": "round", "stroke-linecap": "round" }, all);
      const flag = el("g", {}, all);
      el("path", { d: `M${-FW / 2 + 7} 7 H${FW / 2 + 7} L${FW / 2 - 11} ${FH / 2 + 7} L${FW / 2 + 7} ${FH + 7} H${-FW / 2 + 7} Z`, fill: LIL }, flag);
      el("path", { d: `M${-FW / 2} 0 H${FW / 2} L${FW / 2 - 18} ${FH / 2} L${FW / 2} ${FH} H${-FW / 2} Z`, fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, flag);
      mono(flag, -9, FH / 2 + 8, "Lint on save", { "text-anchor": "middle", "font-size": 23 });
      const card = el("g", {}, all);
      el("rect", { x: 8, y: 8, width: CW, height: CH, rx: 12, fill: LIL }, card);
      el("path", { d: `M12 0 H${CW - 24} L${CW} 24 V${CH - 12} Q${CW} ${CH} ${CW - 12} ${CH} H12 Q0 ${CH} 0 ${CH - 12} V12 Q0 0 12 0 Z`, fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, card);
      el("path", { d: `M${CW - 24} 0 V24 H${CW}`, fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, card);
      mono(card, 22, 44, "PostFileSave", { "font-size": 22 });
      el("rect", { x: 22, y: 62, width: 150, height: 10, rx: 5, fill: SKY }, card);
      el("rect", { x: 22, y: 80, width: 104, height: 10, rx: 5, fill: SKY }, card);
      // the box: the one tap target
      const hit = el("g", {}, all);
      pad(hit, BX - 20, BY - 40, BW + 110, BH + 60);
      ring(hit, BX - 14, BY - 34, BW + 102, BH + 50, 18);
      el("rect", { x: BX + 10, y: BY + 10, width: BW, height: BH, rx: 10, fill: LIL }, hit);
      el("rect", { x: BX, y: BY, width: BW, height: BH, rx: 10, fill: BLUE, stroke: INK, "stroke-width": 3 }, hit);
      el("rect", { x: BX + 24, y: BY + 150, width: BW - 48, height: 14, rx: 7, fill: SKY, stroke: INK, "stroke-width": 2.5 }, hit);
      el("rect", { x: BX + 24, y: BY + 176, width: BW - 48, height: 14, rx: 7, fill: SKY, stroke: INK, "stroke-width": 2.5 }, hit);
      const lid = el("g", {}, hit);
      el("rect", { x: BX - 10, y: BY - 20, width: BW + 20, height: 22, rx: 7, fill: BLUE, stroke: INK, "stroke-width": 3 }, lid);
      el("rect", { x: BX + BW - 2, y: 402, width: 30, height: 16, rx: 4, fill: YEL, stroke: INK, "stroke-width": 2.5 }, hit);
      const arm = el("g", {}, hit);
      el("path", { d: "M0 0 V-44", stroke: INK, "stroke-width": 15, "stroke-linecap": "round" }, arm);
      el("path", { d: "M0 0 V-44", stroke: YEL, "stroke-width": 8, "stroke-linecap": "round" }, arm);
      el("circle", { cy: -44, r: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, arm);
      el("circle", { r: 8, fill: YEL, stroke: INK, "stroke-width": 3 }, arm);
      const hintT = hint(svg, BX + BW / 2 - 36, 556, "tap the box");
      const spring = (top) => { const n = 12, h = (SB - top) / n; let s = `M500 ${SB}`; for (let i = 0; i < n; i++) s += ` L${500 + (i % 2 ? -22 : 22)} ${(SB - h * (i + 0.5)).toFixed(1)}`; return s + ` L500 ${top.toFixed(1)}`; };
      const bounce = (x) => 1 - Math.exp(-5 * x) * Math.cos(10 * x) * (1 - x);
      let again = false;
      button(hit, "Save the file again and pop the flag", () => {
        again = true;
        if (api.calm) return api.set(api.t() >= D ? AGAIN : D);
        if (api.zing()) return;
        api.ff(() => api.reset(1.1, () => api.play(AGAIN)));
      });
      return (t, z) => {
        const ent = ob(seg(t, 0.1, 0.6));
        let cx = lerp(lerp(-330, 40, oc(seg(t, 0.3, 1.1))), 164, io(seg(t, 1.7, 2.5)));
        if (z > 0) cx = lerp(164, 40, io(seg(z, 0.45, 1)));
        tf(card, cx, CY);
        tf(arm, BX + BW + 34, 410, 1, 720 * io(seg(t, 2.8, 4.5)));
        let ang = 108 * ob(seg(t, 4.55, 4.9));
        if (z > 0) ang *= 1 - io(seg(z, 0.3, 0.55));
        lid.setAttribute("transform", `rotate(${ang.toFixed(2)} ${BX + BW + 6} ${BY - 9})`);
        let L = t < 4.7 ? L0 : lerp(L0, L1, bounce(seg(t, 4.7, 5.8)));
        if (z > 0) L = lerp(L1, L0, io(seg(z, 0, 0.4)));
        const top = SB - L, sd = spring(top);
        sInk.setAttribute("d", sd); sLil.setAttribute("d", sd); tf(flag, 500, top - FH);
        const jig = Math.sin(t * 38) * 1.3 * seg(t, 3.0, 3.6) * (1 - seg(t, 4.2, 4.5)) - 1.5 * Math.sin(Math.PI * seg(t, 2.45, 2.75));
        const sq = 1 - 0.05 * Math.sin(Math.PI * seg(t, 4.5, 4.8)), s = 0.9 + 0.1 * ent;
        all.setAttribute("transform", `translate(-36 -24) translate(500 522) rotate(${jig.toFixed(3)}) scale(${(s / Math.sqrt(sq)).toFixed(4)} ${(s * sq).toFixed(4)}) translate(-500 -522)`);
        all.setAttribute("opacity", seg(t, 0.1, 0.35));
        const h = again ? 1 : oc(seg(t, 6.6, 7.2)); hintT.setAttribute("opacity", h); hintT.setAttribute("transform", `translate(0 ${10 * (1 - h)})`);
      };
    },
  };

  /* ---- 3. a coin purse fills under a label that flips from Free to Pro ---- */
  SC.coinpurse = {
    dur: 9.5,
    build(svg, api) {
      const D = 9.5, FLIP = 4.4, FREE = 4.2, MY = 330;
      const LABS = [["Kiro Free 50 credits", SKY, 400], ["Kiro Pro 1,000 credits", MINT, 440]];
      const lab = el("g", {}, svg);
      const labSh = el("rect", { y: -26, height: 64, rx: 32, fill: LIL }, lab);
      const labBox = el("rect", { y: -32, height: 64, rx: 32, stroke: INK, "stroke-width": 3 }, lab);
      const labText = mono(lab, 0, 9, "", { "text-anchor": "middle", "font-size": 26 });
      const setLab = (i) => { const [s, c, w] = LABS[i]; labText.textContent = s; labBox.setAttribute("fill", c); labBox.setAttribute("x", -w / 2); labBox.setAttribute("width", w); labSh.setAttribute("x", -w / 2 + 6); labSh.setAttribute("width", w); };
      // the purse: the one tap target
      const hit = el("g", {}, svg);
      pad(hit, 230, 196, 340, 350);
      ring(hit, 236, 206, 328, 338, 24);
      const purse = el("g", {}, hit);
      const BODY = `M258 ${MY} Q400 ${MY + 18} 542 ${MY} C556 430 520 522 400 522 C280 522 244 430 258 ${MY} Z`;
      el("path", { d: BODY, fill: LIL, transform: "translate(10 10)" }, purse);
      const back = el("path", { fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, purse);
      const backBandInk = el("path", { fill: "none", stroke: INK, "stroke-width": 13, "stroke-linecap": "round" }, purse);
      const backBand = el("path", { fill: "none", stroke: LIL, "stroke-width": 6, "stroke-linecap": "round" }, purse);
      const mouth = el("path", { fill: SOFT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, purse);
      const backBall = el("circle", { r: 11, fill: LIL, stroke: INK, "stroke-width": 3 }, purse);
      const coinsG = el("g", {}, purse);
      el("path", { d: BODY, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, purse);
      el("path", { d: `M258 ${MY} Q400 ${MY + 18} 542 ${MY}`, fill: "none", stroke: INK, "stroke-width": 13, "stroke-linecap": "round" }, purse);
      el("path", { d: `M258 ${MY} Q400 ${MY + 18} 542 ${MY}`, fill: "none", stroke: LIL, "stroke-width": 6, "stroke-linecap": "round" }, purse);
      el("circle", { cx: 388, cy: MY + 9, r: 11, fill: LIL, stroke: INK, "stroke-width": 3 }, purse);
      const REST = [[330, 322], [365, 326], [400, 328], [435, 326], [470, 322], [348, 300], [383, 303], [418, 303], [453, 300], [366, 279], [401, 281], [436, 279], [384, 258], [419, 258]];
      const coins = REST.map(([x, y], i) => {
        const g = el("g", {}, coinsG);
        el("circle", { r: 20, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        el("circle", { r: 11, fill: "none", stroke: LIL, "stroke-width": 3 }, g);
        const pro = i >= 5, d = pro ? FLIP + 0.55 + (i - 5) * 0.2 : 1.6 + i * 0.28;
        return { g, x, y, d, pro, j: i - 5, sx: x + ((i % 3) - 1) * 14 };
      });
      const hintT = hint(svg, 400, 578, "tap the purse");
      let again = false;
      button(hit, "Switch between Kiro Free 50 credits and Kiro Pro 1,000 credits", () => {
        again = true;
        if (api.calm) return api.set(api.t() >= D ? FREE : D);
        if (api.zing()) return;
        if (api.t() < FLIP) { if (!api.busy()) api.play(FLIP - 0.05); }
        else api.ff(() => api.reset(0.9, () => api.set(FREE)));
      });
      return (t, z) => {
        let fk = seg(t, FLIP, FLIP + 0.5), from = 0, to = 1;
        if (z > 0) { fk = seg(z, 0.35, 0.85); from = 1; to = 0; }
        setLab(fk < 0.5 ? from : to);
        const sy = Math.max(0.03, Math.abs(Math.cos(Math.PI * fk))), pop = 1 + 0.07 * Math.sin(Math.PI * seg(fk, 0.5, 1)), le = ob(seg(t, 1.0, 1.5)) * pop;
        lab.setAttribute("transform", `translate(400 108) scale(${le.toFixed(4)} ${(le * sy).toFixed(4)})`); lab.setAttribute("opacity", seg(t, 1.0, 1.2));
        const hb = 48 * ob(seg(t, 0.8, 1.3)), peak = MY - 2 * hb;
        back.setAttribute("d", `M258 ${MY} Q400 ${peak} 542 ${MY} Z`);
        backBandInk.setAttribute("d", `M258 ${MY} Q400 ${peak} 542 ${MY}`); backBand.setAttribute("d", `M258 ${MY} Q400 ${peak} 542 ${MY}`);
        mouth.setAttribute("d", `M274 ${MY + 2} Q400 ${peak + 26} 526 ${MY + 2} Q400 ${MY + 16} 274 ${MY + 2} Z`); mouth.setAttribute("opacity", seg(hb, 8, 16));
        backBall.setAttribute("cx", 400 + 11 * seg(hb, 0, 10)); backBall.setAttribute("cy", MY - hb + 1);
        let pulse = 0;
        coins.forEach((c) => {
          const k = seg(t, c.d, c.d + 0.55), hop = 10 * Math.sin(Math.PI * seg(t, c.d + 0.55, c.d + 0.8));
          pulse += 0.03 * Math.sin(Math.PI * seg(t, c.d + 0.5, c.d + 0.72));
          let x = lerp(c.sx, c.x, k), y = lerp(162, c.y, k * k) - hop, op = seg(t, c.d, c.d + 0.1);
          if (z > 0 && c.pro) { const q = io(seg(z, c.j * 0.04, 0.45 + c.j * 0.04)); y -= 70 * q; op *= 1 - q; }
          c.g.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(0.55 + 0.45 * Math.abs(Math.cos(k * Math.PI * 2))).toFixed(3)} 1)`);
          c.g.setAttribute("opacity", op);
        });
        const pe = 0.85 + 0.15 * ob(seg(t, 0.1, 0.6));
        purse.setAttribute("transform", `translate(400 522) scale(${(pe * (1 + pulse * 0.6)).toFixed(4)} ${(pe * (1 - pulse)).toFixed(4)}) translate(-400 -522)`);
        purse.setAttribute("opacity", seg(t, 0.1, 0.3));
        const h = again ? 1 : oc(seg(t, 7.6, 8.2)); hintT.setAttribute("opacity", h); hintT.setAttribute("transform", `translate(0 ${10 * (1 - h)})`);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 6,
    build(svg) {
      const under = el("path", { d: "M60 152 H470", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round", "stroke-dasharray": "410 410" }, svg);
      const title = txt(svg, 56, 128, "What is Kiro?", { "font-size": 68, "font-weight": 700 });
      const line = txt(svg, 56, 204, "Built and run by AWS", { "font-size": 28, "font-weight": 500 });
      const chips = [["Kiro Free, $0 per month, 50 credits", YEL, 240], ["Kiro CLI 3.6.2, dated 25 Nov 2026", MINT, 314]].map(([s, c, y]) => {
        const g = el("g", {}, svg);
        el("rect", { x: 62, y: y + 6, width: 478, height: 56, rx: 28, fill: LIL }, g);
        el("rect", { x: 56, y, width: 478, height: 56, rx: 28, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        el("circle", { cx: 88, cy: y + 28, r: 10, fill: c, stroke: INK, "stroke-width": 2.5 }, g);
        mono(g, 110, y + 35, s, { "font-size": 19 });
        return g;
      });
      // three small sheets with checks and a roll
      const sheets = [0, 1, 2].map((i) => {
        const g = el("g", {}, svg), x = 580 + i * 54;
        el("rect", { x: x + 5, y: 69, width: 42, height: 58, rx: 6, fill: LIL }, g);
        el("rect", { x, y: 64, width: 42, height: 58, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        el("path", { d: `M${x + 8} 78 H${x + 34} M${x + 8} 88 H${x + 26}`, stroke: SKY, "stroke-width": 4, "stroke-linecap": "round" }, g);
        el("circle", { cx: x + 21, cy: 106, r: 9, fill: MINT, stroke: INK, "stroke-width": 2 }, g);
        el("path", { d: `M${x + 17} 106 l3 3 l5 -6`, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        return g;
      });
      const roll = el("g", {}, svg);
      el("path", { d: "M748 58 V128 A11 4 0 0 0 770 128 V58 Z", fill: SKY, stroke: INK, "stroke-width": 2.5 }, roll);
      el("ellipse", { cx: 759, cy: 58, rx: 11, ry: 4, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, roll);
      // a box with its flag up
      const box = el("g", {}, svg);
      const spr = el("g", {}, box);
      const sd = "M622 360 L634 345 L610 330 L634 315 L610 300 L634 285 L610 270 L622 256";
      el("path", { d: sd, fill: "none", stroke: INK, "stroke-width": 8, "stroke-linejoin": "round", "stroke-linecap": "round" }, spr);
      el("path", { d: sd, fill: "none", stroke: LIL, "stroke-width": 4, "stroke-linejoin": "round", "stroke-linecap": "round" }, spr);
      el("path", { d: "M584 226 H660 L650 241 L660 256 H584 Z", fill: MINT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, spr);
      el("rect", { x: 584, y: 308, width: 84, height: 76, rx: 6, fill: LIL }, box);
      el("rect", { x: 578, y: 302, width: 84, height: 76, rx: 6, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, box);
      el("rect", { x: 572, y: 292, width: 96, height: 12, rx: 4, fill: BLUE, stroke: INK, "stroke-width": 2.5, transform: "rotate(112 666 298)" }, box);
      // a purse with coins
      const purse = el("g", {}, svg);
      const PB = "M688 322 Q728 328 768 322 C773 352 760 384 728 384 C696 384 683 352 688 322 Z";
      el("path", { d: PB, fill: LIL, transform: "translate(6 6)" }, purse);
      el("path", { d: "M688 322 Q728 292 768 322 Z", fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, purse);
      [[712, 318], [728, 314], [744, 318], [720, 302], [736, 302]].forEach(([x, y]) => { el("circle", { cx: x, cy: y, r: 9, fill: SOFT, stroke: INK, "stroke-width": 2 }, purse); });
      el("path", { d: PB, fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, purse);
      el("path", { d: "M688 322 Q728 328 768 322", fill: "none", stroke: LIL, "stroke-width": 4, "stroke-linecap": "round" }, purse);
      const rise = (n, a, b, dy = 16) => { const k = oc(seg(a, b, b + 0.5)); n.setAttribute("opacity", seg(a, b, b + 0.25)); n.setAttribute("transform", `translate(0 ${dy * (1 - k)})`); };
      const popIn = (n, t, b, cx, cy) => { const k = ob(seg(t, b, b + 0.5)); n.setAttribute("opacity", seg(t, b, b + 0.15)); n.setAttribute("transform", `translate(${cx} ${cy}) scale(${Math.max(0.001, k)}) translate(${-cx} ${-cy})`); };
      return (t) => {
        rise(title, t, 0.15, 20);
        under.setAttribute("stroke-dashoffset", 410 * (1 - io(seg(t, 0.55, 1.15))));
        rise(line, t, 0.8);
        chips.forEach((g, i) => rise(g, t, 1.1 + i * 0.12));
        sheets.forEach((g, i) => popIn(g, t, 1.6 + i * 0.1, 601 + i * 54, 93));
        popIn(roll, t, 1.95, 759, 93);
        popIn(box, t, 2.1, 620, 378);
        popIn(purse, t, 2.2, 728, 384);
        const k = ob(seg(t, 2.6, 3.2)); spr.setAttribute("transform", `translate(0 ${60 * (1 - k)})`); spr.setAttribute("opacity", seg(t, 2.6, 2.7));
      };
    },
  };

  /* ---- player: plays once in view, holds a calm final frame, taps reset and replay ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600, D = sc.dur;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let t = calm ? D : 0, z = 0, an = null, vt = 0, last = 0, run = false, seen = false, raf = 0, started = false;
    let draw = () => {};
    const render = () => draw(t, z);
    const loop = () => {
      const real = performance.now() / 1000; vt += Math.min(0.05, real - last); last = real;
      if (an) {
        const k = cl((vt - an.at) / an.len);
        if (an.z) z = k; else { t = lerp(an.from, an.to, k); z = 0; }
        if (k >= 1) { const f = an.then; an = null; if (f) f(); }
      }
      render();
      if (seen && an) raf = requestAnimationFrame(loop); else run = false;
    };
    const wake = () => { render(); if (run || !seen || !an) return; run = true; last = performance.now() / 1000; raf = requestAnimationFrame(loop); };
    const api = {
      calm,
      t: () => t,
      busy: () => !!an,
      zing: () => !!(an && an.z),
      set: (v) => { an = null; t = v; z = 0; render(); },
      play: (from, then) => { if (calm) return api.set(D); t = from; z = 0; an = { from, to: D, len: Math.max(0.01, D - from), at: vt, then }; wake(); },
      reset: (len, then) => { z = 0; an = { z: 1, len, at: vt, then }; wake(); },
      ff: (then) => { if (t >= D - 1e-6) { t = D; return then(); } an = { from: t, to: D, len: cl((D - t) / 6, 0.15, 0.6), at: vt, then }; wake(); },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? D : cl(fixed, 0, D), 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) {
        if (!started) { started = true; if (calm) render(); else api.play(0); } else wake();
        if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); }
      } else { cancelAnimationFrame(raf); run = false; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    render();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 18px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
