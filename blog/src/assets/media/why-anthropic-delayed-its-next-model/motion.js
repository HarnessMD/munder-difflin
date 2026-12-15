/* Bright coded scenes for "Why Anthropic Delayed Its Next Model". Vanilla JS, no library.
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
  const ss = (a, b, x) => { const s = cl((x - a) / (b - a)); return s * s * (3 - 2 * s); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const pop = (n, k, x, y) => { n.setAttribute("opacity", cl(k * 3)); n.setAttribute("transform", `translate(${x} ${y}) scale(${Math.max(0.001, k)}) translate(${-x} ${-y})`); };
  const slide = (n, k, dx, dy) => { n.setAttribute("opacity", cl(k * 2)); n.setAttribute("transform", `translate(${dx * (1 - k)} ${dy * (1 - k)})`); };
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const hint = (p, x, y, s) => txt(p, x, y, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 18, "font-weight": 500, fill: MUTE });
  const ring = (p, a) => el("rect", Object.assign({ rx: 24, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 7", class: "mg-ring" }, a), p);

  const SC = {};

  /* ---- 1. a ball rolls from November to January and slows right down at the six weeks bump ---- */
  SC.speedbump = {
    dur: 9, still: 9,
    build(svg, api) {
      const RY = 372, X0 = 160, X1 = 640, BR = 24, BC = 400, BW = 116, BF = 62, BH = 54;
      const prof = (x) => BH * (1 - ss(BF, BW, Math.abs(x - BC)));
      const cy = (x) => { let m = 1e9; for (let dx = -BR; dx <= BR; dx += 2) m = Math.min(m, RY - prof(x + dx) - Math.sqrt(BR * BR - dx * dx)); return m; };
      // speed by position: quick on the open road, right down on the bump, easing out of the start and into the stop
      const speed = (x) => { const slow = ss(BC - BW - 90, BC - BW + 10, x) * (1 - ss(BC + BW - 20, BC + BW + 50, x)); return (1 - 0.72 * slow) * Math.sqrt(cl((x - X0) / 60, 0.05, 1)) * Math.sqrt(cl((X1 - x) / 90, 0.04, 1)); };
      const xs = [X0], ts = [0]; let tot = 0;
      for (let x = X0 + 1; x <= X1; x++) { tot += 1 / speed(x - 0.5); xs.push(x); ts.push(tot); }
      const xAt = (s) => { const g = s * tot; let lo = 0, hi = ts.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ts[m] <= g) lo = m; else hi = m; } return Math.min(X1, xs[lo] + (g - ts[lo]) / (ts[hi] - ts[lo])); };

      const sign = (x, label, fill) => {
        const g = el("g", {}, svg);
        el("rect", { x: x - 6, y: RY - 168, width: 12, height: RY - (RY - 170), rx: 4, fill: SOFT, stroke: INK, "stroke-width": 3 }, g);
        el("rect", { x: x - 88 + 8, y: RY - 230 + 8, width: 176, height: 66, rx: 16, fill: LIL }, g);
        el("rect", { x: x - 88, y: RY - 230, width: 176, height: 66, rx: 16, fill, stroke: INK, "stroke-width": 3 }, g);
        txt(g, x, RY - 187, label, { "text-anchor": "middle", "font-size": 28, "font-weight": 700 });
        return g;
      };
      const signL = sign(110, "November", SOFT), signR = sign(690, "January", MINT);
      const road = el("g", {}, svg);
      el("rect", { x: 58, y: RY + 9, width: 700, height: 38, rx: 19, fill: SOFT }, road);
      el("rect", { x: 50, y: RY, width: 700, height: 38, rx: 19, fill: SKY, stroke: INK, "stroke-width": 3 }, road);
      el("path", { d: `M86 ${RY + 19} H714`, stroke: "#fff", "stroke-width": 4, "stroke-dasharray": "22 16", "stroke-linecap": "round" }, road);

      const bump = el("g", {}, svg);
      ring(bump, { x: BC - BW - 18, y: RY - BH - 20, width: 2 * BW + 36, height: BH + 46 });
      const bumpIn = el("g", {}, bump);
      let d = `M${BC - BW} ${RY}`; for (let x = BC - BW; x <= BC + BW; x += 4) d += ` L${x} ${(RY - prof(x)).toFixed(1)}`; d += " Z";
      el("path", { d, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, bumpIn);
      const lab = txt(bumpIn, BC, RY - 16, "six weeks", { "text-anchor": "middle", "font-family": MONO, "font-size": 21, "font-weight": 700 });

      const ball = el("g", { "pointer-events": "none" }, svg), spin = el("g", {}, ball);
      el("circle", { r: BR, fill: BLUE, stroke: INK, "stroke-width": 3 }, spin);
      el("path", { d: `M${-BR + 6} 0 H${BR - 6}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, spin);
      el("circle", { cx: -8, cy: -9, r: 4.5, fill: "#fff" }, ball);
      const hn = hint(svg, 400, RY + 116, "tap the bump");

      let tapAt = -99, tapped = false, from = { x: X0, s: 0 }, cur = { x: X0, s: 0 };
      button(bump, "Roll the ball again over the six weeks bump", () => { from = cur; tapAt = api.now(); tapped = true; api.seek(1.2); });
      return (t, now) => {
        const rp = now - tapAt;
        road.setAttribute("transform", `translate(50 0) scale(${Math.max(0.001, oc(seg(t, 0, 0.6)))} 1) translate(-50 0)`);
        pop(signL, ob(seg(t, 0.25, 0.75)), 110, RY);
        pop(signR, ob(seg(t, 0.37, 0.87)) * (1 + 0.09 * Math.sin(Math.PI * seg(t, 7.35, 7.85))), 690, RY);
        const sq = rp < 0.4 ? Math.sin((Math.PI * rp) / 0.4) : 0;
        bumpIn.setAttribute("transform", `translate(${BC} ${RY}) scale(${1 + 0.05 * sq} ${Math.max(0.001, ob(seg(t, 0.6, 1.05)) * (1 - 0.14 * sq))}) translate(${-BC} ${-RY})`);
        lab.setAttribute("opacity", oc(seg(t, 0.85, 1.15)));
        let x = xAt(seg(t, 1.9, 7.4)), s = ob(seg(t, 1.5, 1.9));
        if (rp < 0.3) { x = from.x; s = from.s * (1 - io(rp / 0.3)); }
        cur = { x, s };
        tf(ball, x, cy(x), Math.max(0.001, s)); ball.setAttribute("opacity", s > 0.01 ? 1 : 0);
        spin.setAttribute("transform", `rotate(${((x - X0) * 180) / (Math.PI * BR)})`);
        slide(hn, tapped ? 1 : oc(seg(t, 7.9, 8.4)), 0, 12);
      };
    },
  };

  /* ---- 2. a key checks the padlock on the model weights box twice, then alignment gets its tick ---- */
  SC.padlock = {
    dur: 8.5, still: 8.5,
    build(svg, api) {
      const PX = 300, root = el("g", { transform: "translate(-38 -44)" }, svg);
      const box = el("g", {}, root);
      el("rect", { x: 140, y: 250, width: 340, height: 306, rx: 18, fill: SOFT }, box);
      el("rect", { x: 130, y: 240, width: 340, height: 306, rx: 18, fill: LIL, stroke: INK, "stroke-width": 3 }, box);
      el("path", { d: "M130 300 H470", stroke: INK, "stroke-width": 3 }, box);
      el("rect", { x: 288, y: 290, width: 24, height: 26, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, box);
      const plate = el("g", {}, root);
      el("rect", { x: 192, y: 484, width: 216, height: 44, rx: 12, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, plate);
      txt(plate, PX, 513, "model weights", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });

      const tag = el("g", {}, root), tagIn = el("g", {}, tag);
      el("path", { d: "M470 322 C506 322 520 363 548 363", stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, tag);
      const tagD = "M548 363 L574 330 H746 Q756 330 756 340 V386 Q756 396 746 396 H574 Z";
      el("path", { d: tagD, fill: LIL, transform: "translate(8 8)" }, tagIn);
      el("path", { d: tagD, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tagIn);
      el("circle", { cx: 576, cy: 363, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tagIn);
      txt(tagIn, 670, 372, "alignment", { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
      const tick = el("g", {}, tagIn), tickIn = el("g", {}, tick);
      el("circle", { r: 24, fill: MINT, stroke: INK, "stroke-width": 3 }, tickIn);
      el("path", { d: "M-10 1 L-3 8 L11 -7", stroke: INK, "stroke-width": 4.5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, tickIn);

      const lock = el("g", {}, root);
      ring(lock, { x: PX - 84, y: 258, width: 238, height: 220 });
      const lockIn = el("g", {}, lock);
      const shD = `M${PX - 32} 404 V322 A32 32 0 0 1 ${PX + 32} 322 V360`;
      el("path", { d: shD, stroke: INK, "stroke-width": 18, fill: "none", "stroke-linecap": "round" }, lockIn);
      el("path", { d: shD, stroke: SOFT, "stroke-width": 11, fill: "none", "stroke-linecap": "round" }, lockIn);
      const body = el("g", {}, lockIn);
      el("rect", { x: PX - 62, y: 352, width: 124, height: 92, rx: 18, fill: SOFT, stroke: INK, "stroke-width": 3 }, body);
      el("path", { d: `M${PX - 7} 387 A10 10 0 1 1 ${PX + 7} 387 L${PX + 9} 402 H${PX - 9} Z`, fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, body);
      const key = el("g", {}, body), keyIn = el("g", {}, key);
      el("path", { d: "M0 -6 H86 V6 H36 V16 H29 V10 H22 V16 H15 V10 H8 V6 H0 Z", fill: BLUE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, keyIn);
      el("circle", { cx: 104, cy: 0, r: 22, fill: BLUE, stroke: INK, "stroke-width": 3 }, keyIn);
      el("circle", { cx: 110, cy: 0, r: 7, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, keyIn);
      const burst = [[PX + 58, 300, 14, -10], [PX + 62, 324, 18, 0], [PX + 50, 280, 8, -14]].map(([x, y, dx, dy]) => el("path", { d: `M${x} ${y} l${dx} ${dy}`, stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round" }, lockIn));
      const hn = hint(svg, 400, 562, "tap the padlock");

      let tapAt = -99, tapped = false, from = null, cur = { o: 1, th: 0, kin: 0, kt: 0 };
      button(lock, "Open the padlock and watch the key check it twice again", () => { from = cur; tapAt = api.now(); tapped = true; api.seek(1.2); });
      return (t, now) => {
        const rp = now - tapAt, back = from && rp < 0.6;
        const kb = io(seg(rp, 0, 0.5)), kO = ob(seg(rp, 0, 0.45));
        slide(box, ob(seg(t, 0, 0.55)), 0, 36);
        slide(lock, ob(seg(t, 0.2, 0.7)), 0, -50);
        slide(plate, oc(seg(t, 0.45, 0.85)), 0, 14);
        slide(tag, ob(seg(t, 0.55, 1.05)), 60, 0);
        const a = io(seg(t, 2.6, 3.4)), b = io(seg(t, 3.7, 4.5)), c = ob(seg(t, 4.5, 4.85));
        let o = 1 - 0.3 * a - 0.15 * b - 0.55 * c, th = 180 * a + 180 * b, kin = oc(seg(t, 1.8, 2.4)), kt = ob(seg(t, 5.15, 5.65));
        if (back) { o = lerp(from.o, o, kO); th = lerp(from.th % 360, th, kb); kin = lerp(from.kin, kin, kb); kt = lerp(from.kt, kt, oc(seg(rp, 0, 0.3))); }
        cur = { o, th, kin, kt };
        const sh = seg(t, 4.55, 4.8);
        body.setAttribute("transform", `translate(0 ${22 * o + 3 * Math.sin(Math.PI * 2 * sh) * (1 - sh)}) rotate(${6 * o} ${PX - 32} 352)`);
        tf(key, PX + 150 * (1 - kin), 384); key.setAttribute("opacity", cl(kin * 1.5));
        keyIn.setAttribute("transform", `scale(1 ${Math.cos((th * Math.PI) / 180).toFixed(4)})`);
        const bk = seg(t, 4.6, 5.1);
        burst.forEach((n) => { n.setAttribute("opacity", Math.sin(Math.PI * bk)); n.setAttribute("transform", `translate(${PX + 32} 322) scale(${0.6 + 0.6 * bk}) translate(${-PX - 32} -322)`); });
        tf(tick, 752, 332); tickIn.setAttribute("transform", `scale(${Math.max(0.001, kt)})`); tickIn.setAttribute("opacity", cl(kt * 3));
        const w = seg(t, 5.15, 5.75);
        tagIn.setAttribute("transform", `rotate(${4 * Math.sin(Math.PI * 3 * w) * (1 - w)} 576 363)`);
        slide(hn, tapped ? 1 : oc(seg(t, 5.9, 6.4)), 0, 12);
      };
    },
  };

  /* ---- 3. a 14 days kitchen timer counts down its waiting period, then the mint light comes on ---- */
  SC.kitchentimer = {
    dur: 9.6, still: 9.6,
    build(svg, api) {
      const CX = 320, CY = 266, RB = 156, RD = 122, RT = 103, LX = 610, LY = 250, TAU = Math.PI * 2;
      const pt = (a, r) => [CX + Math.sin(a) * r, CY - Math.cos(a) * r];
      const timer = el("g", {}, svg);
      ring(timer, { x: CX - RB - 24, y: CY - RB - 40, width: 2 * RB + 48, height: 2 * RB + 78, rx: 40 });
      const tIn = el("g", {}, timer);
      el("circle", { cx: CX + 10, cy: CY + 10, r: RB, fill: SOFT }, tIn);
      [-88, 88].forEach((dx) => el("ellipse", { cx: CX + dx, cy: CY + RB + 4, rx: 28, ry: 14, fill: LIL, stroke: INK, "stroke-width": 3 }, tIn));
      el("rect", { x: CX - 30, y: CY - RB - 24, width: 60, height: 34, rx: 10, fill: LIL, stroke: INK, "stroke-width": 3 }, tIn);
      el("circle", { cx: CX, cy: CY, r: RB, fill: LIL, stroke: INK, "stroke-width": 3 }, tIn);
      const face = el("g", {}, tIn);
      el("circle", { cx: CX, cy: CY, r: RD, fill: SOFT, stroke: INK, "stroke-width": 3 }, face);
      const wedge = el("path", { fill: "none", stroke: SKY, "stroke-width": 20 }, face);
      const ticks = Array.from({ length: 14 }, (_, i) => { const [x, y] = pt(((i + 1) * TAU) / 14, RT); const g = el("g", {}, face); tf(g, x, y); return { g, c: el("circle", { r: 7, fill: BLUE, stroke: INK, "stroke-width": 2 }, g), a: ((i + 1) * TAU) / 14 }; });
      const hand = el("path", { d: "M-7 0 L-3 -92 Q0 -97 3 -92 L7 0 Z", fill: BLUE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, face);
      const hub = el("g", {}, tIn);
      el("circle", { cx: CX, cy: CY, r: 58, fill: "#fff", stroke: INK, "stroke-width": 3 }, hub);
      txt(hub, CX, CY + 6, "14", { "text-anchor": "middle", "font-size": 46, "font-weight": 700 });
      txt(hub, CX, CY + 32, "days", { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700 });

      const tag = el("g", {}, svg);
      el("rect", { x: CX - 125 + 8, y: 472 + 8, width: 250, height: 54, rx: 27, fill: LIL }, tag);
      el("rect", { x: CX - 125, y: 472, width: 250, height: 54, rx: 27, fill: SKY, stroke: INK, "stroke-width": 3 }, tag);
      txt(tag, CX, 507, "waiting period", { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });

      const light = el("g", {}, svg);
      const halo = el("circle", { cx: LX, cy: LY, r: 72, fill: MINT, "fill-opacity": 0.35 }, light);
      const rays = el("g", {}, light);
      for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8, c = Math.cos(a), s = Math.sin(a); el("path", { d: `M${LX + c * 82} ${LY + s * 82} L${LX + c * 100} ${LY + s * 100}`, stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round" }, rays); }
      el("rect", { x: LX - 28, y: LY + 34, width: 56, height: 40, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, light);
      el("path", { d: `M${LX - 18} ${LY + 52} H${LX + 18} M${LX - 18} ${LY + 62} H${LX + 18}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, light);
      const bulb = el("circle", { cx: LX, cy: LY, r: 44, fill: "#fff", stroke: INK, "stroke-width": 3 }, light);
      const hn = hint(svg, 400, 576, "tap the timer");

      let tapAt = -99, tapped = false, from = null, cur = { p: 0, on: 0 };
      button(timer, "Wind the timer back to 14 days and start the count again", () => { from = cur; tapAt = api.now(); tapped = true; api.seek(1.5); });
      return (t, now) => {
        const rp = now - tapAt, back = from && rp < 0.9;
        pop(tIn, ob(seg(t, 0, 0.55)), CX, CY);
        let p = (1 - Math.cos(Math.PI * seg(t, 2.4, 7.8))) / 2, on = ob(seg(t, 7.9, 8.35));
        if (back) { p = lerp(from.p, p, io(seg(rp, 0, 0.8))); on = lerp(from.on, on, oc(seg(rp, 0, 0.35))); }
        cur = { p, on };
        const a = p * TAU;
        if (a < 0.002) wedge.setAttribute("d", `M${CX} ${CY - RT} A${RT} ${RT} 0 1 1 ${CX} ${CY + RT} A${RT} ${RT} 0 1 1 ${CX} ${CY - RT}`);
        else if (a > TAU - 0.002) wedge.setAttribute("d", "M0 0");
        else { const [x1, y1] = pt(a, RT); wedge.setAttribute("d", `M${x1.toFixed(2)} ${y1.toFixed(2)} A${RT} ${RT} 0 ${TAU - a > Math.PI ? 1 : 0} 1 ${CX} ${CY - RT}`); }
        const kh = oc(seg(t, 0.55, 0.95));
        wedge.setAttribute("opacity", kh); hand.setAttribute("opacity", kh);
        hand.setAttribute("transform", `translate(${CX} ${CY}) rotate(${(a * 180) / Math.PI})`);
        ticks.forEach((k, i) => {
          const gone = a >= k.a - 0.01, flip = seg(a, k.a - 0.01, k.a + 0.25);
          k.c.setAttribute("fill", gone ? "#fff" : BLUE);
          const e = ob(seg(t, 0.35 + i * 0.06, 0.6 + i * 0.06));
          k.g.setAttribute("opacity", cl(e * 3));
          const [x, y] = pt(k.a, RT); tf(k.g, x, y, Math.max(0.001, e * (1 + 0.35 * Math.sin(Math.PI * flip))));
        });
        pop(hub, ob(seg(t, 0.7, 1.15)), CX, CY);
        const w = seg(t, 7.8, 8.6);
        timer.setAttribute("transform", `rotate(${back ? 0 : 3 * Math.sin(Math.PI * 6 * w) * (1 - w)} ${CX} ${CY + RB})`);
        slide(tag, ob(seg(t, 0.85, 1.3)), 0, 30);
        pop(light, ob(seg(t, 1.0, 1.45)), LX, LY + 74);
        bulb.setAttribute("fill", on > 0.08 ? MINT : "#fff");
        tf(halo, LX, LY, Math.max(0.001, on)); halo.setAttribute("cx", 0); halo.setAttribute("cy", 0); halo.setAttribute("opacity", cl(on));
        rays.setAttribute("opacity", cl(on)); rays.setAttribute("transform", `translate(${LX} ${LY}) scale(${Math.max(0.001, 0.7 + 0.3 * on)}) translate(${-LX} ${-LY})`);
        slide(hn, tapped ? 1 : oc(seg(t, 8.5, 9.0)), 0, 12);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const lines = ["Why Anthropic", "Delayed Its", "Next Model"].map((s, i) => txt(svg, 64, 140 + i * 72, s, { "font-size": 62, "font-weight": 700 }));
      const sub = txt(svg, 64, 330, "We Must Pace the Frontier, Part 2", { "font-size": 26, "font-weight": 500, fill: MUTE });
      const chip = (y, s, fill) => { const g = el("g", {}, svg), w = s.length * 10.8 + 38; el("rect", { x: 64, y, width: w, height: 42, rx: 21, fill, stroke: INK, "stroke-width": 2.5 }, g); txt(g, 64 + w / 2, y + 27.5, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 18, "font-weight": 700 }); return g; };
      const chips = [chip(366, "At least six weeks", YEL), chip(420, "From November to January", MINT)];
      const RY = 318, BC = 748, BW = 118, BF = 58, BH = 64;
      const road = el("g", {}, svg);
      el("rect", { x: 568, y: RY + 10, width: 440, height: 42, rx: 21, fill: LIL }, road);
      el("rect", { x: 560, y: RY, width: 440, height: 42, rx: 21, fill: SKY, stroke: INK, "stroke-width": 3 }, road);
      el("path", { d: `M594 ${RY + 21} H960`, stroke: "#fff", "stroke-width": 4, "stroke-dasharray": "22 16", "stroke-linecap": "round" }, road);
      const bump = el("g", {}, svg);
      let d = `M${BC - BW} ${RY}`; for (let x = BC - BW; x <= BC + BW; x += 4) d += ` L${x} ${(RY - BH * (1 - ss(BF, BW, Math.abs(x - BC)))).toFixed(1)}`; d += " Z";
      el("path", { d, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, bump);
      return (t) => {
        lines.forEach((n, i) => slide(n, oc(seg(t, 0.1 + i * 0.1, 0.6 + i * 0.1)), 0, 24));
        slide(sub, oc(seg(t, 0.45, 0.9)), 0, 16);
        chips.forEach((n, i) => slide(n, ob(seg(t, 0.6 + i * 0.1, 1.05 + i * 0.1)), -30, 0));
        road.setAttribute("transform", `translate(560 0) scale(${Math.max(0.001, oc(seg(t, 0.2, 0.8)))} 1) translate(-560 0)`);
        bump.setAttribute("transform", `translate(${BC} ${RY}) scale(1 ${Math.max(0.001, ob(seg(t, 0.7, 1.2)))}) translate(${-BC} ${-RY})`);
      };
    },
  };

  /* ---- player: plays once in view, holds the calm final frame, a tap replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let raf = 0, seen = false, acc = 0, mark = 0, t0 = 0;
    const clock = () => acc + (seen ? performance.now() / 1000 - mark : 0);
    let draw = () => {};
    const frame = () => { const t = calm ? sc.still : cl(clock() - t0, 0, sc.dur); draw(t, clock()); return t; };
    const tick = () => { cancelAnimationFrame(raf); const t = frame(); if (seen && !calm && t < sc.dur) raf = requestAnimationFrame(tick); };
    const api = { now: clock, seek: (s) => { t0 = clock() - s; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : cl(fixed, 0, sc.dur), 0); return; }
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !seen) {
        mark = performance.now() / 1000; seen = true; tick();
        if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); }
      } else if (!e.isIntersecting && seen) { acc = clock(); seen = false; cancelAnimationFrame(raf); }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
