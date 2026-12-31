/* Bright coded scenes for "What is OpenAI Skydive?". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame.
   Illustrations only: no OpenAI or ChatGPT logo or screen is drawn anywhere. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", SKY = "#9AD8FF", MINT = "#7FD8AE", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 40, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, size = 38, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": size, "font-weight": 700 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const bounce = (x) => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; };
  const bump = (t, a, b) => Math.sin(seg(t, a, b) * Math.PI);
  const qb = (a, c, b, k) => (1 - k) * (1 - k) * a + 2 * (1 - k) * k * c + k * k * b;
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn, role = "button") => {
    g.setAttribute("role", role); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* dashed focus ring: hidden until hover or keyboard focus (see motion.css) */
  const ring = (p, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "none", stroke: INK, "stroke-width": 4, "stroke-dasharray": "12 12", class: "mg-ring" }, p);
  const fit = (n, max) => { const w = n.getComputedTextLength(), s = parseFloat(n.getAttribute("font-size")); if (w > max) n.setAttribute("font-size", Math.floor((s * max) / w)); return n; };
  /* a pill label drawn around 0,0, sized to its text, even border all round */
  const pill = (p, s, fill, size, a = {}) => {
    const g = el("g", {}, p);
    const bg = el("rect", { fill, stroke: INK, "stroke-width": 4 }, g);
    const t = txt(g, 0, size * 0.35, s, Object.assign({ "font-size": size, "text-anchor": "middle", "font-weight": 700 }, a));
    const len = t.getComputedTextLength() || s.length * size * 0.6, w = Math.ceil(len + size * 1.4), h = Math.round(size * 1.9);
    bg.setAttribute("x", -w / 2); bg.setAttribute("y", -h / 2); bg.setAttribute("width", w); bg.setAttribute("height", h); bg.setAttribute("rx", h / 2);
    g.w = w; g.h = h; g.bg = bg; g.t = t;
    return g;
  };
  /* a pointer drawn with its tip at 0,0 */
  const pointer = (p, fill) => { const g = el("g", {}, p); el("path", { d: "M0 0 V62 L15 48 L27 74 L40 68 L28 43 H48 Z", fill, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, g); return g; };
  /* an app window: white, soft title bar, three plain dots */
  const win = (p, x, y, w, h, bar = SOFT, bh = 56) => {
    const g = el("g", {}, p);
    el("rect", { x, y, width: w, height: h, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 4 }, g);
    el("path", { d: `M${x} ${y + bh} V${y + 22} Q${x} ${y} ${x + 22} ${y} H${x + w - 22} Q${x + w} ${y} ${x + w} ${y + 22} V${y + bh} Z`, fill: bar, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, g);
    [0, 1, 2].forEach((i) => el("circle", { cx: x + 34 + i * 30, cy: y + bh / 2, r: 9, fill: "#fff", stroke: INK, "stroke-width": 3 }, g));
    return g;
  };
  const bar = (p, x, y, w, fill = SOFT, h = 26) => el("rect", { x, y, width: w, height: h, rx: h / 2, fill }, p);
  const idle = (t, dur) => seg(t, dur - 0.5, dur);

  const SC = {};

  /* ---- 1. words: the bubble's words drop out, turn into pointers and act on three windows; the last one draws the overlay ring ---- */
  SC.words = {
    dur: 7.8, live: true,
    build(svg, api) {
      const bub = el("g", {}, svg);
      ring(bub, 230, 48, 1140, 214, 107);
      el("path", { d: "M339 66 H1261 A89 89 0 0 1 1261 244 H384 L240 304 L294 232 A89 89 0 0 1 339 66 Z", fill: SKY, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, bub);
      const WORDS = ["turns", "words", "into", "actions"], FS = 74, BY = 180;
      const meas = txt(svg, 0, -200, "", { "font-size": FS, "font-weight": 700 });
      const wOf = (s) => { meas.textContent = s; return meas.getComputedTextLength() || s.length * FS * 0.55; };
      const FW = wOf(WORDS.join(" ")), x0 = 800 - FW / 2;
      const hiG = el("g", {}, bub), wG = el("g", {}, bub);
      const ws = WORDS.map((w, i) => {
        const ww = wOf(w), px = x0 + wOf(WORDS.slice(0, i + 1).join(" ")) - ww;
        const hi = el("rect", { x: px - 8, y: BY - 24, height: 34, width: 0, rx: 10, fill: YEL }, hiG);
        const t = txt(wG, px, BY, w, { "font-size": FS, "font-weight": 700 });
        const copy = txt(svg, px, BY, w, { "font-size": FS, "font-weight": 700, opacity: 0 });
        return { w, ww, px, hi, t, copy, cx: px + ww / 2 };
      });
      meas.remove();
      const caret = el("rect", { width: 5, height: 62, rx: 2.5, y: BY - 52, fill: INK }, bub);
      button(bub, "Send the words again", () => api.replay(2.0, 0.5));

      el("rect", { x: 60, y: 330, width: 1480, height: 810, rx: 30, fill: LIL, stroke: INK, "stroke-width": 4 }, svg);
      const WY = 372, WH = 420;
      // window 1: a button to click
      win(svg, 110, WY, 420, WH); bar(svg, 160, 460, 260); bar(svg, 160, 504, 190);
      const b1 = el("g", {}, svg);
      const b1r = el("rect", { x: -110, y: -45, width: 220, height: 90, rx: 45, fill: YEL, stroke: INK, "stroke-width": 4 }, b1);
      const tick = el("path", { d: "M-30 2 L-8 22 L32 -20", fill: "none", stroke: INK, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, b1);
      // window 2: a field to type in
      win(svg, 590, WY, 420, WH); bar(svg, 640, 460, 200);
      el("rect", { x: 630, y: 540, width: 340, height: 92, rx: 18, fill: "#fff", stroke: INK, "stroke-width": 4 }, svg);
      const typed = bar(svg, 658, 573, 0, BLUE, 26);
      const caret2 = el("rect", { y: 566, width: 4, height: 40, rx: 2, fill: INK }, svg);
      bar(svg, 640, 680, 240);
      // window 3: a menu to open
      win(svg, 1070, WY, 420, WH);
      el("rect", { x: 1130, y: 428, width: 300, height: 76, rx: 18, fill: "#fff", stroke: INK, "stroke-width": 4 }, svg);
      bar(svg, 1156, 453, 160);
      const chev = el("path", { d: "M-14 -6 L0 8 L14 -6", fill: "none", stroke: INK, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      const menu = el("g", {}, svg);
      el("rect", { x: 1130, y: 518, width: 300, height: 246, rx: 18, fill: "#fff", stroke: INK, "stroke-width": 4 }, menu);
      el("rect", { x: 1142, y: 600, width: 276, height: 80, rx: 12, fill: SKY }, menu);
      [554, 640, 722].forEach((y, i) => bar(menu, 1162, y - 13, [190, 220, 150][i], i === 1 ? "#fff" : SOFT));
      // the next step: a dialog with the button to click next
      el("rect", { x: 110, y: 834, width: 1380, height: 256, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 4 }, svg);
      bar(svg, 170, 900, 440); bar(svg, 170, 950, 330); bar(svg, 170, 1000, 400);
      const nb = el("rect", { x: 1180, y: 917, width: 230, height: 90, rx: 45, fill: MINT, stroke: INK, "stroke-width": 4 }, svg);
      const RC = [1295, 962];
      const rpts = []; for (let i = 0; i <= 80; i++) { const a = -2.2 + (i / 80) * 7.1, g = 1 + 0.07 * (i / 80); rpts.push([RC[0] + Math.cos(a) * 176 * g, RC[1] + Math.sin(a) * 80 * g]); }
      const rpath = el("path", { d: "M" + rpts.map((p) => p.join(" ")).join(" L"), fill: "none", stroke: BLUE, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      const RL = rpath.getTotalLength ? rpath.getTotalLength() : 1200;
      rpath.setAttribute("stroke-dasharray", `${RL} ${RL}`);
      const tag = pill(svg, "overlay", YEL, 42);
      const arrow = el("path", { d: "M1030 962 H1104 M1088 946 L1106 962 L1088 978", fill: "none", stroke: INK, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);

      const fx = el("g", {}, svg);
      const T = [[332, 646], [652, 624], [1392, 474], rpts[0]];
      const ptrs = ws.map(() => pointer(fx, YEL));
      const S = [2.1, 2.9, 3.7, 4.5];
      const CH = WORDS.join(" ").length;
      return (t, now, k) => {
        const fade = k > 0 ? 1 - oc(k) : 1, I = idle(t, this.dur);
        // typing
        let left = Math.floor(CH * seg(t, 0.3, 1.9) + 0.001), endX = x0;
        ws.forEach((w, i) => {
          const n = cl(left, 0, w.w.length); left -= w.w.length + 1;
          w.t.textContent = w.w.slice(0, n); if (n > 0) endX = w.px + (n === w.w.length ? w.ww : (w.ww * n) / w.w.length);
          const s = S[i], h = oc(seg(t, s, s + 0.35));
          w.hi.setAttribute("width", (w.ww + 16) * h); w.hi.setAttribute("opacity", fade);
          const d = seg(t, s, s + 0.4);
          w.copy.setAttribute("opacity", d > 0 && d < 1 ? (1 - seg(t, s + 0.22, s + 0.4)) * fade : 0);
          w.copy.setAttribute("transform", `translate(${w.cx} ${BY + 110 * oc(d)}) scale(${1 - 0.4 * d}) translate(${-w.cx} ${-BY})`);
          // the pointer
          const f = seg(t, s + 0.25, s + 1.0), p = ptrs[i];
          const sx = w.cx, sy = 270, [tx, ty] = T[i], cx = (sx + tx) / 2 + (i % 2 ? 80 : -80), cy = Math.min(sy, ty) - 10;
          let px = qb(sx, cx, tx, io(f)), py = qb(sy, cy, ty, io(f));
          if (i === 3) { const r = seg(t, 5.5, 6.7), j = Math.min(80, Math.floor(io(r) * 80)); if (r > 0) [px, py] = rpts[j]; }
          const land = ob(seg(t, s + 1.0, s + 1.3)), bob = I * Math.sin(now * 2.2 + i * 1.7) * 5;
          tf(p, px, py + bob, t < s + 0.25 ? 0 : 0.7 + 0.3 * cl(f * 2) - 0.12 * bump(t, s + 1.0, s + 1.25) + 0 * land);
          p.setAttribute("opacity", t < s + 0.25 ? 0 : fade * (i === 3 ? 1 - 0.0 * I : 1));
        });
        caret.setAttribute("x", endX + 6); caret.setAttribute("opacity", t < 2.05 && Math.sin(now * 10) > -0.5 ? 1 : 0);
        // window 1: the button is clicked
        const c1 = t >= 3.1 ? 1 : 0, pr = bump(t, 3.1, 3.4);
        tf(b1, 330, 635, 1 - 0.1 * pr); b1r.setAttribute("fill", c1 && fade > 0.5 ? MINT : YEL);
        tick.setAttribute("opacity", c1 * fade); tick.setAttribute("stroke-dasharray", "90"); tick.setAttribute("stroke-dashoffset", 90 * (1 - oc(seg(t, 3.15, 3.5))));
        // window 2: a line is typed
        const ty2 = seg(t, 3.9, 4.9) * fade; typed.setAttribute("width", 270 * ty2);
        caret2.setAttribute("x", 662 + 270 * ty2); caret2.setAttribute("opacity", t > 3.9 && fade > 0.5 && Math.sin(now * 9) > -0.4 ? 1 : 0);
        // window 3: the menu opens
        const m = ob(seg(t, 4.7, 5.15)) * fade;
        menu.setAttribute("transform", `translate(0 518) scale(1 ${cl(m, 0, 1.2)}) translate(0 -518)`); menu.setAttribute("opacity", m > 0.01 ? 1 : 0);
        tf(chev, 1396, 466, 1, 180 * oc(seg(t, 4.7, 5.0)) * fade);
        // the overlay ring and its tag
        const r = io(seg(t, 5.5, 6.7));
        rpath.setAttribute("stroke-dashoffset", RL * (1 - r)); rpath.setAttribute("opacity", fade);
        const pulse = 1 + I * 0.015 * Math.sin(now * 2.6);
        rpath.setAttribute("transform", `translate(${RC[0]} ${RC[1]}) scale(${pulse}) translate(${-RC[0]} ${-RC[1]})`);
        const g = ob(seg(t, 6.6, 7.0));
        tf(tag, 890, 962, 0.4 + 0.6 * g); tag.setAttribute("opacity", cl(g * 3) * fade);
        arrow.setAttribute("opacity", seg(t, 6.75, 6.95) * fade);
        nb.setAttribute("fill", MINT);
      };
    },
  };

  /* ---- 2. race: a camera snaps its way down one lane while a live feed slides down the other ---- */
  SC.race = {
    dur: 9.2, live: true,
    build(svg, api) {
      const h = txt(svg, 100, 150, "OSWorld 2.1", { "font-size": 66, "font-weight": 700 });
      txt(svg, 100 + (h.getComputedTextLength() || 380) + 28, 150, "per task", { "font-size": 46, "font-weight": 500, fill: MUTE });
      const FX = 1000, X0 = 180, X1 = 910;
      txt(svg, 100, 262, "screenshot loop", { "font-size": 44, "font-weight": 700 });
      el("rect", { x: 100, y: 300, width: 960, height: 160, rx: 80, fill: SOFT }, svg);
      txt(svg, 100, 602, "live video feed", { "font-size": 44, "font-weight": 700 });
      el("rect", { x: 100, y: 640, width: 960, height: 160, rx: 80, fill: SOFT }, svg);
      el("path", { d: `M${FX} 286 V814`, stroke: INK, "stroke-width": 5, "stroke-dasharray": "16 14", "stroke-linecap": "round" }, svg);
      const r1 = txt(svg, 1090, 398, "11 minutes", { "font-size": 56, "font-weight": 700 }); fit(r1, 440);
      const r2 = txt(svg, 1090, 738, "about 2 minutes", { "font-size": 56, "font-weight": 700 }); fit(r2, 440);
      // lane 1: snapshots left behind, then the camera
      const HOPS = 6, xs = Array.from({ length: HOPS + 1 }, (_, j) => X0 + ((X1 - X0) * j) / HOPS);
      const FL = xs.map((_, j) => 0.45 + j * 1.2);
      const snaps = xs.map((x, j) => { const g = el("g", {}, svg); el("rect", { x: -38, y: -44, width: 76, height: 88, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 3 }, g); el("rect", { x: -28, y: -34, width: 56, height: 52, rx: 4, fill: SKY }, g); return { g, x, r: j % 2 ? 7 : -6 }; });
      const cam = el("g", {}, svg);
      el("rect", { x: -48, y: -66, width: 42, height: 28, rx: 8, fill: LIL, stroke: INK, "stroke-width": 4 }, cam);
      el("rect", { x: -80, y: -48, width: 160, height: 100, rx: 18, fill: LIL, stroke: INK, "stroke-width": 4 }, cam);
      el("circle", { cx: 0, cy: 2, r: 32, fill: "#fff", stroke: INK, "stroke-width": 4 }, cam);
      el("circle", { cx: 0, cy: 2, r: 14, fill: SKY, stroke: INK, "stroke-width": 3 }, cam);
      el("rect", { x: 46, y: -36, width: 22, height: 14, rx: 4, fill: YEL, stroke: INK, "stroke-width": 3 }, cam);
      const rays = Array.from({ length: 8 }, () => el("path", { stroke: YEL, "stroke-width": 7, "stroke-linecap": "round" }, svg));
      // lane 2: the feed ribbon, then the card
      const rib = el("rect", { x: X0, y: 710, height: 20, width: 0, rx: 10, fill: YEL, stroke: INK, "stroke-width": 3 }, svg);
      const vid = el("g", {}, svg);
      el("rect", { x: -80, y: -50, width: 160, height: 100, rx: 18, fill: YEL, stroke: INK, "stroke-width": 4 }, vid);
      el("path", { d: "M-16 -24 L26 0 L-16 24 Z", fill: INK, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, vid);
      // the toggle and the badge
      const tg = el("g", {}, svg);
      ring(tg, 88, 920, 564, 150, 75);
      el("rect", { x: 100, y: 932, width: 540, height: 126, rx: 63, fill: "#fff", stroke: INK, "stroke-width": 4 }, tg);
      const knob = el("rect", { y: 942, width: 262, height: 106, rx: 53, fill: YEL, stroke: INK, "stroke-width": 4 }, tg);
      const l1 = txt(tg, 239, 1010, "Default", { "font-size": 44, "font-weight": 700, "text-anchor": "middle" }); fit(l1, 230);
      const l2 = txt(tg, 501, 1010, "Fastest", { "font-size": 44, "font-weight": 700, "text-anchor": "middle" }); fit(l2, 230);
      const badge = el("g", {}, svg);
      el("circle", { r: 112, fill: MINT, stroke: INK, "stroke-width": 4 }, badge);
      const bt = txt(badge, 0, 30, "17x", { "font-size": 86, "font-weight": 700, "text-anchor": "middle" });
      const fast = txt(svg, 1050, 1014, "faster", { "font-size": 58, "font-weight": 700, opacity: 0 });
      let on = false, chg = -99;
      tg.setAttribute("aria-checked", "false");
      button(tg, "Speed: Default or Fastest", () => { on = !on; chg = api.now(); tg.setAttribute("aria-checked", String(on)); api.kick(0.9); }, "switch");
      return (t, now) => {
        const I = idle(t, this.dur);
        // lane 2
        const v = io(seg(t, 0.8, 2.6)), vx = lerp(X0, X1, v);
        tf(vid, vx, 720, 1, 0); rib.setAttribute("width", Math.max(0, vx - X0));
        const a2 = ob(seg(t, 2.65, 3.05)); r2.setAttribute("opacity", cl(a2 * 3)); r2.setAttribute("transform", `translate(${-30 * (1 - a2)} 0)`);
        // lane 1
        let cx = X0, cy = 380;
        for (let j = 1; j <= HOPS; j++) { const s = FL[j - 1] + 0.4, k = seg(t, s, s + 0.45); if (k > 0) { cx = lerp(xs[j - 1], xs[j], ob(k)); cy = 380 - 46 * Math.sin(Math.PI * k); } }
        let fl = 0, fj = 0; FL.forEach((f, j) => { const k = seg(t, f, f + 0.4); if (k > 0 && k < 1) { fl = k; fj = j; } });
        snaps.forEach((s, j) => { const k = ob(seg(t, FL[j] + 0.05, FL[j] + 0.4)); tf(s.g, s.x, 380 + 16 * (1 - k), cl(k, 0, 1.2) * 0.95, s.r * k); s.g.setAttribute("opacity", t > FL[j] + 0.05 ? 1 : 0); });
        tf(cam, cx, cy - 4 * bump(fl, 0, 0.3), 1, 0);
        const fxp = cx + 57, fyp = cy - 29;
        rays.forEach((r, i) => { const a = (i / 8) * Math.PI * 2, r0 = 18 + 22 * oc(fl), r1 = r0 + 18; r.setAttribute("d", `M${fxp + Math.cos(a) * r0} ${fyp + Math.sin(a) * r0} L${fxp + Math.cos(a) * r1} ${fyp + Math.sin(a) * r1}`); r.setAttribute("opacity", fl > 0 ? 1 - fl : 0); });
        const a1 = ob(seg(t, FL[HOPS] + 0.3, FL[HOPS] + 0.7)); r1.setAttribute("opacity", cl(a1 * 3)); r1.setAttribute("transform", `translate(${-30 * (1 - a1)} 0)`);
        // toggle and badge
        const sw = io(seg(now - chg, 0, 0.35)), pos = on ? sw : 1 - sw;
        knob.setAttribute("x", lerp(108, 370, pos));
        bt.textContent = pos > 0.5 ? "26x" : "17x";
        const b = ob(seg(t, 3.0, 3.45)), pop = bump(now - chg, 0.1, 0.45) * 0.12, br = I * Math.sin(now * 2) * 0.02;
        tf(badge, 900, 995, cl(b, 0, 1.2) * (1 + pop + br));
        fast.setAttribute("opacity", seg(t, 3.25, 3.5));
      };
    },
  };

  /* ---- 3. hours: five glasses on a shelf fill to each plan's weekly hours ---- */
  SC.hours = {
    dur: 6.8, live: true,
    build(svg, api) {
      const sign = pill(svg, "hours a week, from your usage limits", SOFT, 46); tf(sign, 800, 130);
      const PL = [["Pro 100"], ["Pro 200"], ["Pro 500", "Default"], ["Pro 500", "Fastest"], ["Business", "Premium"]];
      const HR = [5, 10, 25, 2.7, 5], ST = [0.5, 1.2, 1.9, 4.0, 4.4], DU = [1.5, 1.5, 2.0, 0.22, 1.5];
      const GT = 350, GB = 900, TW = 114, BW = 88, PX = 19.6;
      const hw = (y) => BW + ((TW - BW) * (GB - y)) / (GB - GT) - 8;
      el("rect", { x: 70, y: 900, width: 1460, height: 34, rx: 10, fill: YEL, stroke: INK, "stroke-width": 4 }, svg);
      const rep = HR.map(() => -99);
      const gl = HR.map((hrs, i) => {
        const cx = 208 + i * 296, g = el("g", {}, svg);
        ring(g, cx - 140, GT - 22, 280, GB - GT + 34, 30);
        el("rect", { x: cx - 140, y: GT - 22, width: 280, height: GB - GT + 34, fill: "#fff", "fill-opacity": 0 }, g);
        const water = el("path", { fill: SKY }, g), top = el("path", { fill: "none", stroke: BLUE, "stroke-width": 5, "stroke-linecap": "round" }, g);
        el("path", { d: `M${cx - TW} ${GT} L${cx - BW} ${GB} H${cx + BW} L${cx + TW} ${GT}`, fill: "none", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
        el("path", { d: `M${cx - TW + 30} ${GT + 40} L${cx - BW + 26} ${GB - 60}`, stroke: SOFT, "stroke-width": 10, "stroke-linecap": "round" }, g);
        const chip = pill(svg, `${hrs} hours`, "#fff", 40);
        PL[i].forEach((s, j) => fit(txt(svg, cx, 1004 + j * 52, s, { "font-size": 42, "font-weight": 700, "text-anchor": "middle" }), 270));
        button(g, `Pour ${PL[i].join(" ")} again: ${hrs} hours`, () => { rep[i] = api.now(); api.kick(2.2); });
        return { cx, water, top, chip, px: PX * hrs };
      });
      return (t, now) => {
        const I = idle(t, this.dur);
        gl.forEach((g, i) => {
          const fast = i === 3, curve = fast ? ob : io;
          let k = curve(seg(t, ST[i], ST[i] + DU[i]));
          const r = now - rep[i];
          if (r >= 0 && r < 2.2) k = r < 0.3 ? 1 - oc(r / 0.3) : curve(seg(r, 0.45, 0.45 + (fast ? 0.22 : 1.3)));
          const lv = GB - 6 - g.px * Math.max(0, k), wav = (fast ? 0 : 1) * (4 * bump(k, 0.2, 1) + 3 * I) ;
          const L = g.cx - hw(lv), R = g.cx + hw(lv), bl = g.cx - hw(GB - 6), br = g.cx + hw(GB - 6);
          const pts = []; for (let x = 0; x <= 12; x++) { const px = lerp(L, R, x / 12); pts.push(`${px} ${lv + Math.sin(x * 0.9 + now * 2.4 + i) * wav}`); }
          g.water.setAttribute("d", k > 0.001 ? `M${bl} ${GB - 6} H${br} L${pts.slice().reverse().join(" L")} Z` : "");
          g.top.setAttribute("d", k > 0.001 ? `M${pts.join(" L")}` : "");
          const c = ob(seg(t, ST[i] + DU[i], ST[i] + DU[i] + 0.4));
          tf(g.chip, g.cx, GT - 60 + 20 * (1 - c), 0.5 + 0.5 * c); g.chip.setAttribute("opacity", cl(c * 3));
        });
      };
    },
  };

  /* ---- 4. takeover: the agent pauses for review, your mouse takes over, Escape twice stops it ---- */
  SC.takeover = {
    dur: 7.4, live: true,
    build(svg, api) {
      win(svg, 60, 60, 940, 640, SKY, 70);
      el("rect", { x: 120, y: 170, width: 500, height: 80, rx: 26, fill: SOFT }, svg);
      el("rect", { x: 440, y: 280, width: 500, height: 80, rx: 26, fill: LIL }, svg);
      el("rect", { x: 120, y: 390, width: 420, height: 80, rx: 26, fill: SOFT }, svg);
      el("rect", { x: 120, y: 560, width: 540, height: 92, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 4 }, svg);
      bar(svg, 152, 593, 300);
      const send = el("g", {}, svg);
      el("rect", { x: -120, y: -46, width: 240, height: 92, rx: 46, fill: MINT, stroke: INK, "stroke-width": 4 }, send);
      txt(send, 0, 15, "send", { "font-size": 44, "font-weight": 700, "text-anchor": "middle" });
      // the review card
      const card = el("g", {}, svg);
      el("rect", { x: 1060, y: 110, width: 480, height: 340, rx: 28, fill: "#fff", stroke: INK, "stroke-width": 4 }, card);
      el("circle", { cx: 1162, cy: 208, r: 46, fill: "none", stroke: SOFT, "stroke-width": 16 }, card);
      const arc = el("path", { fill: "none", stroke: YEL, "stroke-width": 16, "stroke-linecap": "round" }, card);
      el("circle", { cx: 1162, cy: 208, r: 7, fill: INK }, card);
      fit(txt(card, 1100, 330, "asks for review", { "font-size": 46, "font-weight": 700 }), 410);
      fit(txt(card, 1100, 394, "sending a message", { "font-size": 36, "font-weight": 500, fill: MUTE }), 410);
      // keys and the stop chip
      const keys = el("g", {}, svg);
      ring(keys, 84, 824, 772, 296, 34);
      const caps = [100, 500].map((x) => {
        el("rect", { x, y: 840, width: 340, height: 264, rx: 28, fill: SOFT, stroke: INK, "stroke-width": 4 }, keys);
        const face = el("g", {}, keys);
        el("rect", { x: x + 22, y: 856, width: 296, height: 184, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 4 }, face);
        mono(face, x + 170, 964, "Escape", 52, { "text-anchor": "middle" });
        return face;
      });
      el("path", { d: "M880 972 H968 M950 954 L970 972 L950 990", fill: "none", stroke: INK, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      const stop = el("g", {}, svg);
      const sbg = el("rect", { x: -150, y: -62, width: 300, height: 124, rx: 62, fill: "#fff", stroke: INK, "stroke-width": 4 }, stop);
      el("rect", { x: -100, y: -24, width: 48, height: 48, rx: 8, fill: INK }, stop);
      txt(stop, 30, 18, "stop", { "font-size": 54, "font-weight": 700, "text-anchor": "middle" });
      // the two pointers
      const agent = pointer(svg, YEL);
      const mouse = el("g", {}, svg); pointer(mouse, BLUE);
      const ml = pill(mouse, "your mouse", BLUE, 40); tf(ml, 62 + ml.w / 2, 40);
      let rep = -99;
      button(keys, "Press Escape twice to stop it", () => { rep = api.now(); api.kick(1.8); });
      return (t, now) => {
        const I = idle(t, this.dur);
        tf(send, 820, 606, 1 - 0.05 * bump(t, 1.75, 2.05));
        // agent glides in, pauses, then steps aside
        const g = io(seg(t, 0.3, 1.7)), A = [560, 500], C = [960, 440], B = [892, 628];
        let ax = qb(A[0], C[0], B[0], g), ay = qb(A[1], C[1], B[1], g), ar = 0;
        const s = io(seg(t, 4.0, 4.8)); ax = lerp(ax, 700, s); ay = lerp(ay, 500, s); ar = -16 * bump(t, 4.0, 5.1);
        tf(agent, ax, ay, 1, ar); agent.setAttribute("opacity", 1 - 0.55 * seg(t, 6.0, 6.4));
        // review card and its timer
        const c = ob(seg(t, 1.8, 2.2)); card.setAttribute("opacity", cl(c * 3));
        card.setAttribute("transform", `translate(1300 280) scale(${0.85 + 0.15 * c}) translate(-1300 -280)`);
        const p = seg(t, 2.0, 3.7), ang = -Math.PI / 2 + p * Math.PI * 2 * 0.9999, R = 46;
        arc.setAttribute("d", p > 0 ? `M1162 162 A${R} ${R} 0 ${p > 0.5 ? 1 : 0} 1 ${1162 + Math.cos(ang) * R} ${208 + Math.sin(ang) * R}` : "");
        // your mouse slides in
        const m = ob(seg(t, 3.8, 4.6));
        tf(mouse, lerp(1260, 892, m), lerp(600, 628, m) + I * Math.sin(now * 2.4) * 4);
        mouse.setAttribute("opacity", seg(t, 3.8, 3.95));
        // Escape, Escape, stop
        const r = now - rep, own = r >= 0 && r < 1.8;
        const k1 = own ? bump(r, 0, 0.3) : bump(t, 5.2, 5.5), k2 = own ? bump(r, 0.45, 0.75) : bump(t, 5.65, 5.95);
        caps.forEach((f, i) => f.setAttribute("transform", `translate(0 ${30 * (i ? k2 : k1)})`));
        const lit = t >= 6.0 ? 1 : 0, sp = ob(seg(t, 6.0, 6.35)), sp2 = own ? bump(r, 0.8, 1.2) : 0;
        sbg.setAttribute("fill", lit ? YEL : "#fff");
        tf(stop, 1220, 972, (lit ? 0.9 + 0.1 * sp : 1) + 0.08 * sp2 + I * 0.015 * Math.sin(now * 2.2));
      };
    },
  };

  /* ---- title card, 16 by 9: a laptop drops through the clouds ---- */
  SC.hero = {
    w: 1600, h: 900, dur: 2.6, live: true,
    build(svg) {
      const tag = pill(svg, "Explainer", YEL, 40);
      const t1 = fit(txt(svg, 100, 400, "What is", { "font-size": 120, "font-weight": 700 }), 900);
      const t2 = fit(txt(svg, 100, 526, "OpenAI Skydive?", { "font-size": 120, "font-weight": 700 }), 920);
      const sub = fit(txt(svg, 104, 622, "ChatGPT's fast computer use, explained", { "font-size": 46, "font-weight": 500, fill: MUTE }), 900);
      const chk = pill(svg, "Checked 15 Dec 2026", SOFT, 34, { "font-family": MONO, "font-weight": 500 });
      const cloud = (p, s) => { const g = el("g", {}, p); el("path", { d: "M-70 30 Q-100 30 -100 4 Q-100 -24 -68 -24 Q-60 -62 -18 -60 Q14 -84 46 -54 Q96 -58 98 -14 Q120 6 100 30 Z", fill: "#fff", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, g); g.s = s; return g; };
      const CL = [[1110, 180, 0.9], [1440, 190, 0.7], [1150, 780, 1.0], [1420, 730, 0.8]].map(([x, y, s]) => Object.assign(cloud(svg, s), { x, y }));
      const lines = [[1240, 150], [1300, 120], [1360, 160]].map(([x, y]) => el("path", { d: `M${x} ${y} V${y + 80}`, stroke: LIL, "stroke-width": 8, "stroke-linecap": "round" }, svg));
      const lap = el("g", {}, svg);
      el("path", { d: "M-170 60 H170 L200 104 H-200 Z", fill: SOFT, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, lap);
      el("rect", { x: -50, y: 72, width: 100, height: 22, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 3 }, lap);
      el("rect", { x: -160, y: -170, width: 320, height: 230, rx: 20, fill: "#fff", stroke: INK, "stroke-width": 4 }, lap);
      el("rect", { x: -138, y: -150, width: 276, height: 190, rx: 12, fill: SKY, stroke: INK, "stroke-width": 3 }, lap);
      el("circle", { cx: 70, cy: -96, r: 26, fill: YEL, stroke: INK, "stroke-width": 3 }, lap);
      el("path", { d: "M-110 10 Q-80 -30 -40 -8 Q-10 -36 30 -6 Q60 -20 100 10 Z", fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, lap);
      return (t, now) => {
        const rise = (n, a, dy = 24) => { n.setAttribute("transform", `translate(0 ${dy * (1 - oc(a))})`); n.setAttribute("opacity", cl(a * 2)); };
        const p = ob(seg(t, 0.1, 0.6));
        tf(tag, 100 + tag.w / 2, 250, 0.6 + 0.4 * p); tag.setAttribute("opacity", seg(t, 0.1, 0.25));
        rise(t1, seg(t, 0.2, 0.75)); rise(t2, seg(t, 0.28, 0.83)); rise(sub, seg(t, 0.36, 0.9));
        const c = ob(seg(t, 0.5, 1.0)); tf(chk, 104 + chk.w / 2, 724, 0.6 + 0.4 * c); chk.setAttribute("opacity", cl(c * 3));
        const d = seg(t, 0.4, 1.6), I = seg(t, 2.0, 2.6), w = Math.sin(now * 1.8);
        tf(lap, 1290, 500 - 560 * (1 - bounce(d)) + I * w * 8, 1, -14 + 4 * (1 - oc(d)) + I * w * 2);
        CL.forEach((g, i) => { const k = oc(seg(t, 0.2 + i * 0.1, 0.9 + i * 0.1)); tf(g, g.x + I * Math.sin(now * 0.8 + i) * 10, g.y + 60 * (1 - k), g.s); g.setAttribute("opacity", cl(k * 2)); });
        lines.forEach((l, i) => l.setAttribute("opacity", seg(d, 0.6, 1) * (0.6 + 0.4 * Math.sin(now * 5 + i * 2) * I + 0.4 * (1 - I))));
      };
    },
  };

  /* ---- player: plays once in view and rests on the final frame; a tap clears and replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wall = () => performance.now() / 1000;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 1600, H = sc.h || 1200, END = sc.dur;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let head = calm ? END : 0, t0 = 0, run = false, want = !calm, seen = false, raf = 0, until = 0, clr = null;
    const pos = () => (run ? Math.min(END, head + wall() - t0) : head);
    const go = (s) => { head = s; t0 = wall(); run = true; want = true; };
    let draw = () => {};
    const frame = () => {
      const now = wall();
      if (clr) { const k = (now - clr.at) / clr.len; if (k < 1) { draw(clr.t, now, Math.max(k, 0.0001)); return true; } go(clr.from); clr = null; }
      const t = pos();
      if (run && t >= END) { head = END; run = false; want = false; }
      draw(t, now, 0);
      return run || now < until || (!!sc.live && !calm);
    };
    const tick = () => { cancelAnimationFrame(raf); if (frame() && seen) raf = requestAnimationFrame(tick); };
    const api = {
      now: wall,
      still: frozen || calm,
      clearing: () => !!clr,
      replay: (from, len) => { if (clr) return; const t = pos(); run = false; head = t; clr = { at: wall(), len, t, from }; tick(); },
      kick: (s) => { until = Math.max(until, wall() + s); tick(); },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? END : fixed, 0, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (want && !run && !clr) go(head); tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { if (run) { head = pos(); run = false; } cancelAnimationFrame(raf); }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("pointerdown", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 40px "Space Grotesk"'), document.fonts.load('500 40px "Space Grotesk"'), document.fonts.load('700 38px "JetBrains Mono"'), document.fonts.load('500 34px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
