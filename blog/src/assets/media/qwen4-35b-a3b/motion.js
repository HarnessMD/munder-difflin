/* Bright coded scenes for "Qwen4-35B-A3B: Size, Licence and How to Run It Locally". Vanilla JS, no library.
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
  const bump = (t, a, b) => Math.sin(Math.PI * seg(t, a, b));
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  // a dashed focus ring that doubles as the tap area
  const ring = (g, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 8", class: "mg-ring" }, g);
  // the loop end: a short fade so the replay starts from a clean white frame
  const fadeOut = (n, t, d) => n.setAttribute("opacity", 1 - io(seg(t, d - 0.45, d)));
  const mono = (p, x, y, s, size, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": size, "font-weight": 700 }, a));

  /* ---- a yellow hive of 35 soft white hexagon cells, drawn around the top row centre ---- */
  const R = 28, HW = 3.5 * R * Math.sqrt(3) + 22, HB = 256, HROWS = [4, 5, 6, 7, 6, 7];
  const hexD = (r) => { const c = (r * Math.sqrt(3)) / 2; return `M0 ${-r}L${c} ${-r / 2}L${c} ${r / 2}L0 ${r}L${-c} ${r / 2}L${-c} ${-r / 2}Z`; };
  const hive = (p, sw) => {
    const W = R * Math.sqrt(3), ym = 84, top = -54;
    const dome = (dx) => `M${-HW + dx} ${HB + dx}V${ym + dx}A${HW} ${ym - top} 0 0 1 ${HW + dx} ${ym + dx}V${HB + dx}Z`;
    const body = el("g", {}, p);
    el("path", { d: dome(10), fill: LIL }, body);
    el("path", { d: dome(0), fill: YEL, stroke: INK, "stroke-width": sw * 1.2, "stroke-linejoin": "round" }, body);
    el("rect", { x: -HW - 18, y: HB + 2, width: 2 * HW + 52, height: 26, rx: 13, fill: LIL }, body);
    el("rect", { x: -HW - 26, y: HB - 6, width: 2 * HW + 52, height: 26, rx: 13, fill: SOFT, stroke: INK, "stroke-width": sw * 1.2 }, body);
    const cells = [];
    HROWS.forEach((cnt, ri) => { for (let j = 0; j < cnt; j++) cells.push({ x: (j - (cnt - 1) / 2) * W, y: ri * 1.5 * R }); });
    // the glow is a sky hexagon under the cells: it fills the yellow gaps around a lit cell
    const halo = el("g", {}, p), base = el("g", {}, p), lit = el("g", {}, p);
    cells.forEach((c) => {
      c.g = el("g", {}, base); el("path", { d: hexD(R - 3), fill: SOFT, stroke: INK, "stroke-width": sw, "stroke-linejoin": "round" }, c.g);
      c.h = el("path", { d: hexD(R * 1.32), fill: SKY, stroke: INK, "stroke-width": sw * 0.6, "stroke-linejoin": "round", opacity: 0 }, halo);
      c.l = el("g", { opacity: 0 }, lit); el("path", { d: hexD(R - 3), fill: SKY, stroke: INK, "stroke-width": sw, "stroke-linejoin": "round" }, c.l);
      tf(c.g, c.x, c.y); tf(c.h, c.x, c.y); tf(c.l, c.x, c.y);
    });
    const light = (c, k, now) => {
      c.l.setAttribute("opacity", cl(k * 2.5)); tf(c.l, c.x, c.y, 0.55 + 0.45 * ob(k));
      c.h.setAttribute("opacity", k > 0 ? 1 : 0); tf(c.h, c.x, c.y, (0.6 + 0.4 * oc(k)) * (0.97 + 0.03 * Math.cos(now * 2.2)));
    };
    return { body, cells, light };
  };
  const pop = (c, k) => { tf(c.g, c.x, c.y, ob(k)); c.g.setAttribute("opacity", k > 0 ? 1 : 0); };
  const domeIn = (H, k) => { H.body.setAttribute("opacity", cl(k * 3)); H.body.setAttribute("transform", `translate(0 ${HB}) scale(${0.85 + 0.15 * ob(k)}) translate(0 ${-HB})`); };

  const SC = {};

  /* ---- 1. the beehive: 35 cells, a few glow ---- */
  SC.beehive = {
    dur: 9, still: 8,
    build(svg, api) {
      const root = el("g", {}, svg);
      const lab = el("g", {}, root);
      el("rect", { x: -110, y: -24, width: 236, height: 64, rx: 32, fill: LIL }, lab);
      el("rect", { x: -118, y: -32, width: 236, height: 64, rx: 32, fill: BLUE, stroke: INK, "stroke-width": 3 }, lab);
      mono(lab, 0, 10, "35B total", 28, { "text-anchor": "middle" });
      const hg = el("g", {}, root); tf(hg, 300, 214, 1.1);
      ring(hg, -HW - 36, -70, 2 * HW + 72, HB + 102, 28);
      const H = hive(hg, 2.5);
      const str = el("path", { d: "M511 335 Q552 356 594 340", stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, root);
      const tag = el("g", {}, root);
      const TAG = "M-4 -30H168Q178 -30 178 -20V20Q178 30 168 30H-4L-22 12V-12Z";
      el("path", { d: TAG, fill: LIL, transform: "translate(7 7)" }, tag);
      el("path", { d: TAG, fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tag);
      el("circle", { r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
      mono(tag, 22, 9, "3B active", 26);
      // cells numbered row by row from the top; the first set sits near the top
      const SETS = [[1, 6, 3], [16, 24, 12], [30, 19, 33], [10, 26, 21], [4, 14, 29]];
      const HOLD = 5.1;
      let set = 0, prev = 0, tapAt = -99, lastT = 0;
      button(hg, "Light a different few cells", () => { prev = set; set = (set + 1) % SETS.length; tapAt = api.now(); lastT = HOLD; api.seek(HOLD); });
      return (t, now) => {
        if (t < lastT - 1) { set = 0; prev = 0; tapAt = -99; }
        lastT = t;
        fadeOut(root, t, 9);
        domeIn(H, seg(t, 0.15, 0.75));
        H.cells.forEach((c, i) => pop(c, seg(t, 0.55 + i * 0.06, 0.9 + i * 0.06)));
        const kl = seg(t, 2.7, 3.25);
        tf(lab, 300, 104 - 40 * (1 - ob(kl))); lab.setAttribute("opacity", cl(kl * 2.5));
        const lv = H.cells.map(() => 0), s = now - tapAt;
        if (tapAt < 0) SETS[0].forEach((ci, j) => { lv[ci] = seg(t, 3.5 + j * 0.45, 3.95 + j * 0.45); });
        else {
          SETS[prev].forEach((ci) => { lv[ci] = 1 - oc(seg(s, 0, 0.3)); });
          SETS[set].forEach((ci, j) => { lv[ci] = Math.max(lv[ci], seg(s, 0.3 + j * 0.3, 0.7 + j * 0.3)); });
        }
        H.cells.forEach((c, i) => H.light(c, lv[i], now));
        const kt = seg(t, 4.0, 4.9), wig = tapAt >= 0 ? 6 * Math.sin(s * 14) * (1 - seg(s, 0, 0.9)) : 0;
        tf(tag, 594, 340, 1, -32 * (1 - ob(kt)) + wig);
        tag.setAttribute("opacity", cl(kt * 4)); str.setAttribute("opacity", cl(kt * 4));
      };
    },
  };

  /* ---- 2. the backpack on the desk ---- */
  SC.backpack = {
    dur: 9, still: 8,
    build(svg, api) {
      const root = el("g", {}, svg);
      const desk = el("g", {}, root);
      el("rect", { x: 160, y: 440, width: 500, height: 70, fill: LIL }, desk);
      el("rect", { x: 130, y: 410, width: 560, height: 30, rx: 10, fill: LIL }, desk);
      [172, 602].forEach((x) => el("rect", { x, y: 494, width: 26, height: 72, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 3 }, desk));
      el("rect", { x: 150, y: 426, width: 500, height: 74, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 3 }, desk);
      el("rect", { x: 120, y: 400, width: 560, height: 30, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, desk);
      const plq = el("g", {}, desk);
      el("rect", { x: 300, y: 444, width: 200, height: 44, rx: 10, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, plq);
      const deskTxt = mono(plq, 400, 475, "32 GB Mac", 26, { "text-anchor": "middle" });
      const tick = el("g", {}, root);
      el("circle", { cx: 5, cy: 5, r: 30, fill: LIL }, tick);
      el("circle", { r: 30, fill: MINT, stroke: INK, "stroke-width": 3 }, tick);
      el("path", { d: "M-13 1L-4 10L14 -10", stroke: INK, "stroke-width": 5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, tick);
      const bp = el("g", {}, root);
      ring(bp, -164, -316, 328, 334, 26);
      const BODY = "M-120 0Q-140 0 -140 -20V-170Q-140 -260 0 -260Q140 -260 140 -170V-20Q140 0 120 0Z";
      el("path", { d: BODY, fill: SOFT, transform: "translate(10 8)" }, bp);
      el("path", { d: "M-34 -256Q-34 -298 0 -298Q34 -298 34 -256", stroke: INK, "stroke-width": 11, fill: "none", "stroke-linecap": "round" }, bp);
      el("path", { d: "M-34 -256Q-34 -298 0 -298Q34 -298 34 -256", stroke: LIL, "stroke-width": 4.5, fill: "none", "stroke-linecap": "round" }, bp);
      el("path", { d: BODY, fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, bp);
      el("path", { d: "M-100 -30V-110Q-100 -125 -85 -125H85Q100 -125 100 -110V-30Q100 -15 85 -15H-85Q-100 -15 -100 -30Z", fill: LIL, stroke: INK, "stroke-width": 3 }, bp);
      el("path", { d: "M-84 -100H84", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, bp);
      el("circle", { cx: 58, cy: -100, r: 6, fill: YEL, stroke: INK, "stroke-width": 2.5 }, bp);
      const tag = el("g", {}, bp);
      el("path", { d: "M0 0V36", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, tag);
      el("path", { d: "M-112 46H-12L0 34L12 46H112Q120 46 120 54V106Q120 114 112 114H-112Q-120 114 -120 106V54Q-120 46 -112 46Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tag);
      el("circle", { cx: 0, cy: 55, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2 }, tag);
      const tagTxt = mono(tag, 0, 96, "Q4_K_M 21.9 GB", 24, { "text-anchor": "middle" });
      const Q = [["Q4_K_M 21.9 GB", "32 GB Mac"], ["Q6_K 29.2 GB", "48 GB Mac"]];
      const HOLD = 3.7;
      let big = false, swapAt = -99, lastT = 0;
      button(bp, "Swap the quant and the Mac", () => { big = !big; swapAt = api.now(); lastT = HOLD; api.seek(HOLD); });
      const flip = (s) => (s < 0 ? 1 : s < 0.18 ? 1 - io(seg(s, 0, 0.18)) : ob(seg(s, 0.18, 0.46)));
      return (t, now) => {
        if (t < lastT - 1) { big = false; swapAt = -99; }
        lastT = t;
        fadeOut(root, t, 9);
        const s = now - swapAt, s2 = s - 0.12;
        const kd = seg(t, 0.1, 0.7);
        desk.setAttribute("transform", `translate(0 ${40 * (1 - oc(kd))})`); desk.setAttribute("opacity", cl(kd * 3));
        const kp = seg(t, 0.45, 0.9), pp = 0.6 + 0.4 * ob(kp), f2 = flip(s2);
        plq.setAttribute("transform", `translate(400 466) scale(${pp * Math.max(f2, 0.001)} ${pp}) translate(-400 -466)`); plq.setAttribute("opacity", cl(kp * 3));
        deskTxt.textContent = Q[(s2 >= 0.18 ? big : !big) ? 1 : 0][1];
        const ks = seg(t, 0.9, 2.2), x = 350 - 420 * (1 - io(ks)), q = bump(t, 2.2, 2.6);
        bp.setAttribute("transform", `translate(${x} 400) rotate(${-5 * Math.sin(Math.PI * ks)}) scale(${1 + 0.04 * q} ${1 - 0.06 * q})`);
        bp.setAttribute("opacity", cl(ks * 3));
        const u = Math.max(0, t - 2.2), ang = (ks < 1 ? 8 * Math.sin(Math.PI * ks) : 0) - 14 * Math.exp(-3 * u) * Math.sin(u * 9);
        tag.setAttribute("transform", `translate(0 -262) rotate(${ang}) scale(${Math.max(flip(s), 0.001)} 1)`);
        tagTxt.textContent = Q[(s >= 0.18 ? big : !big) ? 1 : 0][0];
        const kk = seg(t, 2.9, 3.35);
        tick.setAttribute("transform", `translate(565 ${366 - 14 * bump(s, 0.45, 0.8)}) rotate(${-20 * (1 - oc(kk))}) scale(${Math.max(ob(kk), 0.001)})`);
        tick.setAttribute("opacity", cl(kk * 4));
      };
    },
  };

  /* ---- 3. the toolbox with three drawers ---- */
  SC.toolbox = {
    dur: 9.5, still: 8.6,
    build(svg, api) {
      const root = el("g", {}, svg), box = el("g", {}, root);
      ring(box, 82, 90, 612, 458, 28);
      el("rect", { x: 112, y: 162, width: 280, height: 370, rx: 18, fill: LIL }, box);
      const D = [["Ollama", BLUE], ["llama.cpp", MINT], ["vLLM", SKY]].map(([name, col], i) => {
        const y0 = 172 + i * 116, g = el("g", {}, box), lab = el("g", {}, g);
        el("rect", { x: 160, y: y0 + 4, width: 200, height: 66, rx: 12, fill: col, stroke: INK, "stroke-width": 2.5 }, g);
        g.appendChild(lab); mono(lab, 260, y0 + 40, name, 26, { "text-anchor": "middle" });
        el("rect", { x: 110, y: y0 + 50, width: 270, height: 50, rx: 8, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
        el("rect", { x: 380, y: y0 - 4, width: 24, height: 108, rx: 6, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
        el("circle", { cx: 412, cy: y0 + 50, r: 8, fill: SOFT, stroke: INK, "stroke-width": 3 }, g);
        return { g, lab, y0 };
      });
      el("path", { d: "M180 152V128Q180 108 200 108H280Q300 108 300 128V152", stroke: INK, "stroke-width": 12, fill: "none", "stroke-linecap": "round" }, box);
      el("path", { d: "M180 152V128Q180 108 200 108H280Q300 108 300 128V152", stroke: YEL, "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, box);
      el("rect", { x: 100, y: 150, width: 280, height: 370, rx: 18, fill: YEL, stroke: INK, "stroke-width": 3 }, box);
      D.forEach((d) => el("rect", { x: 122, y: d.y0, width: 236, height: 100, rx: 12, fill: "none", stroke: INK, "stroke-width": 2.5 }, box));
      const HOLD = 4.6;
      let reAt = -99, lastT = 0;
      button(box, "Close and reopen the drawers", () => { reAt = api.now(); lastT = HOLD; api.seek(HOLD); });
      const open = (u, a, m) => 240 * (io(seg(u, a, a + m)) + 0.045 * bump(u, a + m, a + m + 0.32));
      const state = (i, t, now) => {
        if (reAt >= 0) {
          const s = now - reAt;
          if (s < 0.75) return [240 * (1 - io(seg(s, i * 0.06, 0.45 + i * 0.06))), 1];
          const a = 0.75 + i * 0.75; return [open(s, a, 0.6), seg(s, a + 0.4, a + 0.8)];
        }
        const a = 1.1 + i * 1.05; return [open(t, a, 0.75), seg(t, a + 0.55, a + 0.95)];
      };
      return (t, now) => {
        if (t < lastT - 1) reAt = -99;
        lastT = t;
        fadeOut(root, t, 9.5);
        const kc = seg(t, 0.15, 0.75);
        box.setAttribute("transform", `translate(20 -14) translate(240 520) scale(${0.88 + 0.12 * ob(kc)}) translate(-240 -520)`); box.setAttribute("opacity", cl(kc * 3));
        D.forEach((d, i) => {
          const [x, l] = state(i, t, now);
          d.g.setAttribute("transform", `translate(${x} 0)`);
          d.lab.setAttribute("transform", `translate(260 ${d.y0 + 31}) scale(${0.5 + 0.5 * ob(l)}) translate(-260 ${-d.y0 - 31})`); d.lab.setAttribute("opacity", cl(l * 3));
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 2.9,
    build(svg) {
      const root = el("g", {}, svg);
      const t1 = txt(root, 64, 170, "Qwen4", { "font-size": 92, "font-weight": 700 });
      const t2 = txt(root, 64, 266, "35B A3B", { "font-size": 92, "font-weight": 700 });
      const ul = el("path", { d: "M66 296H420", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, root);
      const sub = txt(root, 64, 352, "Open weights under Apache 2.0", { "font-size": 28, "font-weight": 500, fill: MUTE });
      const chip = (x, w, label, col) => {
        const g = el("g", {}, root);
        el("rect", { x: x + 5, y: 393, width: w, height: 50, rx: 25, fill: LIL }, g);
        el("rect", { x, y: 388, width: w, height: 50, rx: 25, fill: col, stroke: INK, "stroke-width": 2.5 }, g);
        mono(g, x + w / 2, 420, label, 21, { "text-anchor": "middle" });
        return g;
      };
      const ups = [t1, t2, sub, chip(64, 290, "35B total, 3B active", MINT), chip(370, 240, "1M token context", SKY)];
      const hg = el("g", {}, root); tf(hg, 792, 196, 0.7);
      const H = hive(hg, 3.6), LIT = [1, 6, 3];
      return (t, now) => {
        ups.forEach((n, i) => { const k = seg(t, 0.1 + i * 0.1, 0.6 + i * 0.1); n.setAttribute("transform", `translate(0 ${24 * (1 - oc(k))})`); n.setAttribute("opacity", k); });
        const ku = oc(seg(t, 0.45, 0.95)); ul.setAttribute("transform", `translate(66 0) scale(${Math.max(ku, 0.001)} 1) translate(-66 0)`);
        domeIn(H, seg(t, 0.3, 0.9));
        H.cells.forEach((c, i) => { pop(c, seg(t, 0.45 + i * 0.03, 0.8 + i * 0.03)); H.light(c, 0, now); });
        LIT.forEach((ci, j) => H.light(H.cells[ci], seg(t, 1.7 + j * 0.25, 2.1 + j * 0.25), now));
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
