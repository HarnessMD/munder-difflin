/* Bright coded scenes for "What is Context Mode?". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-weight": 700, "font-size": 22 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const pop = (n, cx, cy, k) => { n.setAttribute("opacity", cl(k * 3)); n.setAttribute("transform", `translate(${cx} ${cy}) scale(${0.82 + 0.18 * k}) translate(${-cx} ${-cy})`); };
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, x, y, w, h, r = 22) => el("rect", { x, y, width: w, height: h, rx: r, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 8", "stroke-linecap": "round", class: "mg-ring" }, g);
  // the hint lands last: a short line in the top right corner
  const hint = (svg, s) => { const n = txt(svg, 756, 58, s, { "text-anchor": "end", "font-size": 22, "font-weight": 600, fill: MUTE }); return (k) => { n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${10 * (1 - k)})`); }; };
  const strip = (p, w, h, fill) => el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 4, fill, stroke: INK, "stroke-width": 2.5 }, p);
  const funnelShape = (p, cx, top, rx, spoutY, endY) => {
    const d = `M${cx - rx} ${top} L${cx - 16} ${spoutY} V${endY} H${cx + 16} V${spoutY} L${cx + rx} ${top} Z`;
    el("path", { d, fill: LIL, transform: "translate(9 9)" }, p);
    el("path", { d, fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, p);
    el("ellipse", { cx, cy: top, rx, ry: 18, fill: SOFT, stroke: INK, "stroke-width": 3 }, p);
  };

  const SC = {};

  /* ---- 1. tool output pours into a funnel; most goes to a box, one card reaches the context window ---- */
  SC.funnel = {
    dur: 9, still: 9,
    build(svg, api) {
      const CX = 300, N = 8, STEP = 20, BASE = 196, KEEP = N - 1;
      const say = hint(svg, "tap the funnel");
      // context window frame, under the spout
      const frame = el("g", {}, svg);
      el("rect", { x: 198, y: 458, width: 220, height: 128, rx: 18, fill: LIL }, frame);
      el("rect", { x: 190, y: 450, width: 220, height: 128, rx: 18, fill: SOFT, stroke: INK, "stroke-width": 3 }, frame);
      const cwLabel = mono(svg, CX, 484, "context window", { "text-anchor": "middle" });
      // the one mint card
      const card = el("g", {}, svg);
      el("rect", { x: -48, y: -22, width: 96, height: 44, rx: 9, fill: MINT, stroke: INK, "stroke-width": 2.5 }, card);
      el("path", { d: "M-30 -6 H26 M-30 8 H10", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, card);
      // blue box: back, pile, front
      const box = el("g", {}, svg);
      el("rect", { x: 569, y: 369, width: 180, height: 140, rx: 10, fill: LIL }, box);
      el("rect", { x: 560, y: 360, width: 180, height: 140, rx: 10, fill: BLUE, stroke: INK, "stroke-width": 3 }, box);
      const pile = el("g", {}, svg);
      const front = el("rect", { x: 560, y: 436, width: 180, height: 64, rx: 10, fill: BLUE, stroke: INK, "stroke-width": 3 }, svg);
      // funnel, the button
      const fun = el("g", {}, svg);
      ring(fun, 166, 214, 268, 232, 26);
      funnelShape(fun, CX, 250, 120, 380, 430);
      button(fun, "Pour the tool output again", () => api.replay(0));
      // the tall stack of yellow strips
      const tag = el("g", {}, svg);
      const toLabel = mono(svg, 112, 136, "tool output", { "text-anchor": "middle" });
      el("path", { d: "M178 152 Q196 186 206 214", stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round", "stroke-dasharray": "2 7" }, tag);
      const strips = Array.from({ length: N }, (_, i) => {
        const g = el("g", {}, i < KEEP ? pile : svg); strip(g, 170, 14, YEL); return g;
      });
      // strip i starts to pour at go(i); the stack sinks one slot each time
      const go = (i) => 1.5 + i * 0.44;
      return (t) => {
        pop(fun, CX, 330, ob(seg(t, 0.1, 0.7)));
        pop(box, 650, 430, ob(seg(t, 0.25, 0.85))); front.setAttribute("opacity", cl(seg(t, 0.25, 0.85) * 3));
        pop(frame, CX, 514, ob(seg(t, 0.4, 1.0)));
        const tg = oc(seg(t, 0.9, 1.4)), mv = io(seg(t, 5.4, 6.2));
        tag.setAttribute("opacity", tg * (1 - seg(t, 4.9, 5.3))); toLabel.setAttribute("opacity", tg);
        toLabel.setAttribute("transform", `translate(${-16 * (1 - tg) + 538 * mv} ${200 * mv - 40 * Math.sin(mv * Math.PI)})`);
        strips.forEach((s, i) => {
          const enter = oc(seg(t, 0.2 + i * 0.08, 0.6 + i * 0.08));
          let sunk = 0; for (let j = 0; j < i; j++) sunk += io(seg(t, go(j), go(j) + 0.34));
          const sy = BASE - (i - sunk) * STEP - 30 * (1 - enter);
          const f = seg(t, go(i), go(i) + 0.32), fall = f * f;
          if (t < go(i)) { tf(s, CX, sy); s.setAttribute("opacity", enter); return; }
          if (i === KEEP) { // the last strip goes into the funnel
            tf(s, CX, lerp(sy, 254, fall), 1 - 0.5 * f); s.setAttribute("opacity", 1 - seg(t, go(i) + 0.15, go(i) + 0.32)); return;
          }
          const a = io(seg(t, go(i) + 0.3, go(i) + 1.0)), x0 = CX, y0 = 236, x2 = 650, y2 = 474 - i * 17, x1 = 500, y1 = 130;
          const bx = (1 - a) * (1 - a) * x0 + 2 * (1 - a) * a * x1 + a * a * x2, by = (1 - a) * (1 - a) * y0 + 2 * (1 - a) * a * y1 + a * a * y2;
          if (a <= 0) tf(s, CX, lerp(sy, y0, fall)); else tf(s, bx, by, 1 - 0.14 * a, Math.sin(a * Math.PI) * -24);
          s.setAttribute("opacity", 1);
        });
        // the mint card slides out of the spout, with a small overshoot as it lands
        const c = seg(t, 5.3, 6.2), cy = lerp(424, 532, ob(c));
        tf(card, CX, cy, 0.3 + 0.7 * oc(c)); card.setAttribute("opacity", c > 0 ? 1 : 0);
        const land = seg(t, 6.0, 6.5); frame.setAttribute("transform", frame.getAttribute("transform") + ` translate(${CX} 514) scale(${1 + 0.03 * Math.sin(land * Math.PI)}) translate(${-CX} -514)`);
        const lb = oc(seg(t, 6.4, 6.9)); cwLabel.setAttribute("opacity", lb); cwLabel.setAttribute("transform", `translate(0 ${8 * (1 - lb)})`);
        say(oc(seg(t, 7.0, 7.5)));
      };
    },
  };

  /* ---- 2. the sandbox prints a slip; the full output goes into a drawer; ctx_search lifts one page ---- */
  SC.drawer = {
    dur: 10, still: 10, again: 5.0,
    build(svg, api) {
      const say = hint(svg, "tap the drawer");
      const N = 8, OPEN = -200, TX = 530; // tray x when closed
      const pages = el("g", {}, svg);
      const pg = Array.from({ length: N }, () => { const g = el("g", {}, pages); el("rect", { x: 0, y: 0, width: 150, height: 9, rx: 3, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g); return g; });
      const slip = el("g", {}, svg);
      el("rect", { x: 105, y: 0, width: 90, height: 54, rx: 6, fill: MINT, stroke: INK, "stroke-width": 2.5 }, slip);
      el("path", { d: "M120 16 H178 M120 30 H156", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, slip);
      // the drawer tray, its front and handle
      const tray = el("g", {}, svg);
      el("rect", { x: 0, y: 340, width: 210, height: 62, rx: 6, fill: BLUE, stroke: INK, "stroke-width": 3 }, tray);
      el("rect", { x: -12, y: 318, width: 16, height: 90, rx: 5, fill: BLUE, stroke: INK, "stroke-width": 3 }, tray);
      el("rect", { x: -26, y: 350, width: 14, height: 26, rx: 5, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, tray);
      // sandbox box
      const sand = el("g", {}, svg);
      el("rect", { x: 59, y: 309, width: 200, height: 140, rx: 16, fill: SOFT }, sand);
      el("rect", { x: 50, y: 300, width: 200, height: 140, rx: 16, fill: LIL, stroke: INK, "stroke-width": 3 }, sand);
      el("path", { d: "M100 300 H200", stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, sand);
      mono(sand, 150, 380, "sandbox", { "text-anchor": "middle", "font-size": 24 });
      // cabinet, the button
      const cab = el("g", {}, svg);
      ring(cab, 280, 250, 496, 252, 24);
      el("rect", { x: 540, y: 280, width: 220, height: 210, rx: 14, fill: LIL }, cab);
      el("rect", { x: 530, y: 270, width: 220, height: 210, rx: 14, fill: BLUE, stroke: INK, "stroke-width": 3 }, cab);
      el("rect", { x: 548, y: 418, width: 184, height: 44, rx: 10, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, cab);
      mono(cab, 640, 447, "SQLite FTS5", { "text-anchor": "middle" });
      button(cab, "Search the drawer again", () => api.replay(SC.drawer.again));
      // the sky tab and its string
      const cord = el("path", { stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, svg);
      const tab = el("g", {}, svg);
      el("rect", { x: -82, y: -23, width: 164, height: 46, rx: 23, fill: SKY, stroke: INK, "stroke-width": 3 }, tab);
      mono(tab, 0, 8, "ctx_search", { "text-anchor": "middle" });
      return (t) => {
        pop(sand, 150, 370, ob(seg(t, 0.1, 0.7)));
        pop(cab, 640, 375, ob(seg(t, 0.25, 0.85)));
        // shake, then print one short slip
        const sh = seg(t, 0.9, 1.8), wob = Math.sin(sh * Math.PI * 7) * 3.2 * (1 - sh);
        sand.setAttribute("transform", sand.getAttribute("transform") + ` rotate(${wob} 150 440)`);
        const pr = ob(seg(t, 1.8, 2.4)); slip.setAttribute("transform", `translate(0 ${300 - 50 * pr})`); slip.setAttribute("opacity", pr > 0 ? 1 : 0);
        // drawer: opens, takes the pages, closes, then the tab pulls it open again
        const shut = io(seg(t, 4.2, 5.0)), pull = io(seg(t, 6.0, 6.9));
        const dx = (t < 5 ? OPEN * (1 - shut) : OPEN * pull) * oc(seg(t, 0.4, 1.0));
        tray.setAttribute("transform", `translate(${TX + dx} 0)`); tray.setAttribute("opacity", cl(seg(t, 0.4, 0.7) * 2));
        const lift = seg(t, 7.0, 7.8);
        pg.forEach((g, i) => {
          const k = N - 1 - i, m = io(seg(t, 2.6 + k * 0.09, 3.4 + k * 0.09)), y = 388 - i * 11;
          let x = lerp(130, TX + OPEN + 30, m) + (m >= 1 ? dx - OPEN * oc(seg(t, 0.4, 1.0)) : 0), yy = y - 70 * Math.sin(m * Math.PI);
          if (i === N - 1 && lift > 0) { x = lerp(x, 360, io(lift)); yy = lerp(y, 236, ob(lift)); }
          g.setAttribute("transform", `translate(${x} ${yy})`); g.setAttribute("opacity", cl(seg(t, 0.3 + i * 0.06, 0.7 + i * 0.06)));
        });
        // tab: drops in above the handle, pulls, then lifts one page
        const hx = TX + dx - 19, inn = ob(seg(t, 5.0, 5.6)), up = io(lift);
        const tx = lerp(hx - 64, 435, up), ty = lerp(lerp(110, 225, inn), 196, ob(lift));
        tf(tab, tx, ty); tab.setAttribute("opacity", cl(seg(t, 5.0, 5.3) * 2));
        const ex = lerp(hx, 435, up), ey = lerp(352, 236, ob(lift));
        cord.setAttribute("d", `M${tx} ${ty + 23} L${ex} ${ey}`); cord.setAttribute("opacity", seg(t, 5.3, 5.6));
        say(oc(seg(t, 8.2, 8.7)));
      };
    },
  };

  /* ---- 3. a pinned release: read the source, then the padlock clicks shut ---- */
  SC.padlock = {
    dur: 8, still: 8, again: 1.3,
    build(svg, api) {
      const say = hint(svg, "tap the padlock");
      const UP = 38;
      let openAt = -9;
      // the page, three panels that unfold to the right
      const label = mono(svg, 480, 166, "read the source", { "font-size": 24 });
      const panels = [0, 1, 2].map((i) => {
        const g = el("g", {}, svg);
        el("rect", { x: 8, y: 198, width: 80, height: 240, rx: 6, fill: LIL }, g);
        el("rect", { x: 0, y: 190, width: 80, height: 240, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        const lines = [0, 1, 2, 3, 4].map((r) => el("rect", { x: 14, y: 222 + r * 40, width: r % 2 ? 38 : 52, height: 10, rx: 5, fill: (r + i) % 3 ? LIL : BLUE }, g));
        return { g, lines };
      });
      const lock = el("g", {}, svg);
      ring(lock, 30, 130, 400, 330, 26);
      // tag on a string from the shackle
      const tagG = el("g", {}, lock);
      el("path", { d: "M0 0 L-62 80", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, tagG);
      el("path", { d: "M-62 58 L-42 80 L-62 102 H-238 V58 Z", fill: LIL, transform: "translate(7 7)" }, tagG);
      el("path", { d: "M-62 58 L-42 80 L-62 102 H-238 V58 Z", fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tagG);
      el("circle", { cx: -62, cy: 80, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tagG);
      mono(tagG, -148, 90, "v2.2.20", { "text-anchor": "middle", "font-size": 28 });
      const shackle = el("g", {}, lock);
      const d = "M285 370 V245 A45 45 0 0 1 375 245 V318";
      el("path", { d, stroke: INK, "stroke-width": 26, fill: "none", "stroke-linecap": "round" }, shackle);
      el("path", { d, stroke: SOFT, "stroke-width": 20, fill: "none", "stroke-linecap": "round" }, shackle);
      const body = el("g", {}, lock);
      el("rect", { x: 259, y: 309, width: 160, height: 130, rx: 22, fill: LIL }, body);
      el("rect", { x: 250, y: 300, width: 160, height: 130, rx: 22, fill: YEL, stroke: INK, "stroke-width": 3 }, body);
      el("circle", { cx: 330, cy: 352, r: 12, fill: "#fff", stroke: INK, "stroke-width": 3 }, body);
      el("path", { d: "M330 364 V392", stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, body);
      const clicks = el("g", {}, lock);
      [[-1, -0.2], [-0.2, -1], [0.7, -0.7]].forEach(([a, b]) => el("path", { d: `M${375 + a * 30} ${300 + b * 30} L${375 + a * 52} ${300 + b * 52}`, stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round" }, clicks));
      button(lock, "Open the padlock and start again", () => { openAt = api.now(); api.replay(SC.padlock.again, false); });
      return (t, now) => {
        pop(lock, 330, 370, ob(seg(t, 0.1, 0.7)));
        // shut: falls in, then a small bounce on the click
        const fallK = seg(t, 5.3, 5.6), close = fallK * fallK, bounce = Math.sin(seg(t, 5.6, 5.9) * Math.PI) * 5;
        let lift = UP * (1 - close) - bounce * (fallK >= 1 ? 1 : 0);
        const o = seg(now - openAt, 0, 0.4); if (o < 1) lift = UP * ob(o);
        shackle.setAttribute("transform", `translate(0 ${-lift})`);
        const sq = Math.sin(seg(t, 5.55, 5.85) * Math.PI);
        body.setAttribute("transform", `translate(330 430) scale(${1 + 0.04 * sq} ${1 - 0.04 * sq}) translate(-330 -430)`);
        const ck = seg(t, 5.6, 6.2); clicks.setAttribute("opacity", ck > 0 ? 1 - ck : 0); clicks.setAttribute("transform", `translate(375 300) scale(${0.7 + 0.5 * oc(ck)}) translate(-375 -300)`);
        // the tag swings when it lands and again on the click
        const s1 = t - 0.3, s2 = t - 5.6, sw = (s1 > 0 ? Math.sin(s1 * 6) * 10 * Math.exp(-s1 * 1.6) : 0) + (s2 > 0 ? Math.sin(s2 * 7) * 5 * Math.exp(-s2 * 2.2) : 0);
        tagG.setAttribute("transform", `translate(285 ${258 - lift}) rotate(${sw})`);
        tagG.setAttribute("opacity", cl(seg(t, 0.3, 0.6) * 2));
        // page: appears folded, unfolds, then folds shut
        const ap = ob(seg(t, 0.8, 1.3));
        const unf = [io(seg(t, 1.6, 2.2)) * (1 - io(seg(t, 4.5, 5.0))), io(seg(t, 2.0, 2.6)) * (1 - io(seg(t, 4.1, 4.6)))];
        panels.forEach((p, i) => {
          const x = i === 0 ? 480 : i === 1 ? 560 : 560 + 80 * unf[0];
          const sx = i === 0 ? 1 : unf[i - 1];
          p.g.setAttribute("transform", `translate(${x} 310) scale(${(i === 0 ? ap : 1) * Math.max(sx, 0.001)} ${i === 0 ? ap : 1}) translate(0 -310)`);
          p.g.setAttribute("opacity", i === 0 ? cl(seg(t, 0.8, 1.0) * 2) : sx > 0.02 ? 1 : 0);
          p.lines.forEach((l, r) => l.setAttribute("opacity", i === 0 ? 1 : oc(seg(t, 2.3 + i * 0.25 + r * 0.08, 2.6 + i * 0.25 + r * 0.08)) * (1 - seg(t, 3.9, 4.1))));
        });
        const lb = oc(seg(t, 1.0, 1.5)); label.setAttribute("opacity", lb); label.setAttribute("transform", `translate(0 ${8 * (1 - lb)})`);
        say(oc(seg(t, 6.6, 7.1)));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const pill = el("g", {}, svg);
      el("rect", { x: 64, y: 92, width: 136, height: 40, rx: 20, fill: YEL, stroke: INK, "stroke-width": 2.5 }, pill);
      txt(pill, 132, 119, "Explainer", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      const t1 = txt(svg, 60, 212, "What is", { "font-size": 72, "font-weight": 700 });
      const t2 = txt(svg, 60, 292, "Context Mode?", { "font-size": 72, "font-weight": 700 });
      const sub = txt(svg, 64, 348, "A plugin that keeps tool output out of context", { "font-size": 23, "font-weight": 500, fill: MUTE });
      const chk = el("g", {}, svg);
      el("rect", { x: 64, y: 392, width: 250, height: 40, rx: 20, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, chk);
      mono(chk, 189, 418, "Checked 15 Dec 2026", { "text-anchor": "middle", "font-size": 17 });
      const fun = el("g", {}, svg);
      funnelShape(fun, 812, 250, 104, 372, 410);
      const strips = [0, 1, 2].map(() => { const g = el("g", {}, svg); strip(g, 150, 14, YEL); return g; });
      const card = el("g", {}, svg);
      el("rect", { x: -44, y: -20, width: 88, height: 40, rx: 9, fill: MINT, stroke: INK, "stroke-width": 2.5 }, card);
      el("path", { d: "M-28 -5 H24 M-28 8 H8", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, card);
      return (t) => {
        [pill, t1, t2, sub, chk].forEach((n, i) => { const k = oc(seg(t, 0.1 + i * 0.1, 0.6 + i * 0.1)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(${-20 * (1 - k)} 0)`); });
        pop(fun, 812, 320, ob(seg(t, 0.3, 0.9)));
        strips.forEach((s, i) => { const k = oc(seg(t, 0.6 + i * 0.1, 1.1 + i * 0.1)); tf(s, 812 + (i - 1) * 8, 196 - i * 22 - 30 * (1 - k)); s.setAttribute("opacity", k); });
        const c = seg(t, 1.3, 2.1); tf(card, 812, lerp(408, 466, ob(c)), 0.3 + 0.7 * oc(c)); card.setAttribute("opacity", c > 0 ? 1 : 0);
      };
    },
  };

  /* ---- player: plays once in view and holds the final frame; a tap fades out and replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FADE = 0.3;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    const root = el("g", {}, svg);
    img.replaceWith(svg);
    let off = 0, raf = 0, seen = false, held = calm, begun = false, pausedAt = null, fade = null;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    const at = () => cl(clock() + off, 0, sc.dur);
    let draw = () => {};
    const frame = () => {
      const now = clock();
      if (fade) {
        const k = (now - fade.from) / FADE;
        if (k < 1) { root.setAttribute("opacity", 1 - oc(k)); return; }
        if (k < 2) { if (!fade.jumped) { fade.jumped = true; off = fade.to - now; } root.setAttribute("opacity", oc(k - 1)); }
        else { root.setAttribute("opacity", 1); fade = null; }
      }
      draw(held ? sc.still : at(), now);
    };
    const busy = () => !!fade || (!held && clock() + off < sc.dur + 0.5);
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && busy()) raf = requestAnimationFrame(tick); };
    const api = {
      now: clock,
      replay: (to = 0, soft = true) => {
        held = false; begun = true; pausedAt = null;
        if (soft) { if (!fade) fade = { from: clock(), to }; }
        else { fade = null; root.setAttribute("opacity", 1); off = to - clock(); }
        tick();
      },
    };
    draw = sc.build(root, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 1e3); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) {
        if (!begun) { begun = true; off = -clock(); }
        else if (pausedAt != null) { off = pausedAt - clock(); }
        pausedAt = null; tick();
        if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); }
      } else { cancelAnimationFrame(raf); if (begun && !held) pausedAt = at(); }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    held ? draw(sc.still, 1e3) : draw(0, 0);
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
