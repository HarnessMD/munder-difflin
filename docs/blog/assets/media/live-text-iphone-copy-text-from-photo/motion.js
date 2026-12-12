/* Bright coded scenes for "How to copy text from a photo on iPhone with Live Text". Vanilla JS, no library.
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
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* entrance: fade and rise with a back ease, about a point */
  const enter = (n, t, at, cx, cy, d = 0.5, dy = 18) => { const k = seg(t, at, at + d), s = ob(k); n.setAttribute("opacity", cl(k * 2.5)); n.setAttribute("transform", `translate(${cx} ${cy + dy * (1 - oc(k))}) scale(${0.9 + 0.1 * s}) translate(${-cx} ${-cy})`); };
  /* a card with a soft lilac offset shadow and a crisp ink outline */
  const card = (p, x, y, w, h, fill, rx = 20, off = 12) => {
    el("rect", { x: x + off, y: y + off, width: w, height: h, rx, fill: LIL, "fill-opacity": 0.5 }, p);
    return el("rect", { x, y, width: w, height: h, rx, fill, stroke: INK, "stroke-width": 3 }, p);
  };
  const ring = (p, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 7" }, p);
  /* a pill label: mono text on a coloured chip, drawn around its centre */
  const pill = (p, label, fill, size = 24, font = MONO, cw = 0.6) => {
    const g = el("g", {}, p), w = Math.round(label.length * size * cw + size * 2), h = Math.round(size * 2.1);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill, stroke: INK, "stroke-width": 3 }, g);
    txt(g, 0, size * 0.36, label, { "text-anchor": "middle", "font-family": font, "font-size": size, "font-weight": 700 });
    return { g, w, h };
  };
  /* a yellow highlighter pen, its chisel tip at 0,0, body pointing up */
  const pen = (p) => {
    const g = el("g", {}, p);
    el("path", { d: "M-7 -2 L-12 -26 H12 L7 -2 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("rect", { x: -16, y: -116, width: 32, height: 92, rx: 9, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: -16, y: -60, width: 32, height: 16, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
    el("path", { d: "M-6 -104 V-72", stroke: INK, "stroke-width": 3, "stroke-linecap": "round", opacity: 0.35 }, g);
    return g;
  };

  const SC = {};

  /* ---- 1. a highlighter sweeps the photo card, one line is copied onto a note ---- */
  SC.highlighter = {
    dur: 9, still: 9,
    build(svg, api) {
      const label = el("g", {}, svg);
      const lp = pill(label, "Live Text", SKY, 28, SANS, 0.56); tf(lp.g, 400, 62);
      const C = { x: 80, y: 120, w: 390, h: 400 };
      const cg = el("g", {}, svg);
      card(cg, C.x, C.y, C.w, C.h, SOFT, 22);
      el("rect", { x: C.x + 16, y: C.y + 16, width: C.w - 32, height: C.h - 32, rx: 12, fill: "none", stroke: INK, "stroke-width": 1.5, "stroke-opacity": 0.25 }, cg);
      const X0 = 122, LW = [300, 250, 286, 214, 268, 170], LY = LW.map((_, i) => 204 + i * 52);
      const lines = LW.map((w, i) => {
        const g = el("g", {}, cg);
        const band = el("rect", { x: X0 - 10, y: LY[i] - 10, width: w + 20, height: 36, rx: 10, fill: YEL }, g);
        el("rect", { x: X0, y: LY[i], width: w, height: 16, rx: 8, fill: BLUE }, g);
        return { g, band, w };
      });
      ring(cg, C.x - 12, C.y - 12, C.w + 24, C.h + 24, 30);
      button(cg, "Photo card: tap to clear the highlight and sweep it again", () => api.seek(1.3));
      const N = { x: 520, y: 290, w: 236, h: 150 };
      const note = el("g", {}, svg); card(note, N.x, N.y, N.w, N.h, MINT, 18, 10);
      const clone = el("g", {}, svg);
      el("rect", { x: -10, y: -18, width: LW[0] + 20, height: 36, rx: 10, fill: YEL }, clone);
      el("rect", { x: 0, y: -8, width: LW[0], height: 16, rx: 8, fill: BLUE }, clone);
      const chip = el("g", {}, svg);
      const cp = pill(chip, "Copy", LIL, 24);
      el("path", { d: `M-10 ${cp.h / 2 - 1.5} L0 ${cp.h / 2 + 10} L10 ${cp.h / 2 - 1.5}`, fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, chip);
      el("rect", { x: -9, y: cp.h / 2 - 5, width: 18, height: 6, fill: LIL }, chip);
      const hp = pen(svg);
      const S = 1.5, P = 0.4, REST = [512, 252, 1, 32];
      return (t) => {
        enter(label, t, 0, 400, 62);
        enter(cg, t, 0.1, 275, 320);
        lines.forEach((l, i) => l.g.setAttribute("opacity", oc(seg(t, 0.25 + i * 0.08, 0.6 + i * 0.08))));
        enter(note, t, 0.75, N.x + N.w / 2, N.y + N.h / 2);
        // the sweep: the tip draws across each line in turn and the yellow follows it
        let tx = REST[0], ty = REST[1], rot = REST[3], pv = 0;
        const end = S + LW.length * P;
        if (t < S) { const k = oc(seg(t, 0.9, S)); tx = 640 + (X0 - 8 - 640) * k; ty = 110 + (LY[0] + 8 - 110) * k; rot = 32 - 10 * k; pv = seg(t, 0.9, 1.2); }
        else if (t < end + 0.7) {
          pv = 1;
          if (t < end) { const i = Math.floor((t - S) / P), u = (t - S) / P - i, d = cl(u / 0.78), k = io(d); tx = X0 - 8 + (LW[i] + 16) * k; ty = LY[i] + 8; rot = 22; if (u > 0.78 && i < LW.length - 1) { const r = io((u - 0.78) / 0.22); tx = X0 - 8 + (LW[i] + 16) * (1 - r); ty = LY[i] + 8 + 52 * r; } }
          else { const k = io(seg(t, end, end + 0.7)), lx = X0 + LW[5] + 8, ly = LY[5] + 8; tx = lx + (REST[0] - lx) * k; ty = ly + (REST[1] - ly) * k; rot = 22 + 10 * k; }
        } else pv = 1;
        tf(hp, tx, ty, 0.82, rot); hp.setAttribute("opacity", pv);
        lines.forEach((l, i) => {
          const a = S + i * P, k = seg(t, a, a + P * 0.78), x0 = X0 - 10;
          const sy = 1 + 0.12 * Math.sin(seg(t, a + P * 0.78, a + P * 0.78 + 0.25) * Math.PI);
          l.band.setAttribute("transform", `translate(${x0} ${LY[i] + 8}) scale(${io(k)} ${sy}) translate(${-x0} ${-(LY[i] + 8)})`);
          l.band.setAttribute("opacity", k > 0 ? 1 : 0);
        });
        // the Copy chip pops above the first line, then the line slides onto the note
        const ck = seg(t, 4.3, 4.75);
        tf(chip, X0 + LW[0] / 2, LY[0] - 44 + 10 * (1 - oc(ck)), ck > 0 ? 0.6 + 0.4 * ob(ck) : 0.6);
        chip.setAttribute("opacity", cl(ck * 3));
        const m = io(seg(t, 5.0, 6.1)), sc = 1 - 0.36 * m, land = Math.sin(seg(t, 5.95, 6.35) * Math.PI);
        const fx = X0, fy = LY[0] + 8, nx = N.x + N.w / 2 - (LW[0] * 0.64) / 2, ny = N.y + N.h / 2;
        tf(clone, fx + (nx - fx) * m, fy + (ny - fy) * m - 46 * Math.sin(m * Math.PI), sc * (1 + 0.06 * land));
        clone.setAttribute("opacity", t >= 5.0 ? 1 : 0);
        const nb = 1 + 0.045 * land, ncx = N.x + N.w / 2, ncy = N.y + N.h / 2;
        if (t >= 0.75 + 0.5) note.setAttribute("transform", `translate(${ncx} ${ncy}) scale(${nb}) translate(${-ncx} ${-ncy})`);
      };
    },
  };

  /* ---- 2. a camera frame glides over a notice and finds the text ---- */
  SC.noticeboard = {
    dur: 8, still: 8,
    build(svg, api) {
      const B = { x: 110, y: 56, w: 580, h: 440 };
      const board = el("g", {}, svg);
      card(board, B.x, B.y, B.w, B.h, MINT, 26, 14);
      ring(board, B.x - 12, B.y - 12, B.w + 24, B.h + 24, 34);
      const notice = el("g", {}, svg);
      el("rect", { x: 250, y: 104, width: 300, height: 236, rx: 12, fill: SOFT, stroke: INK, "stroke-width": 3 }, notice);
      const LW = [236, 196, 224, 150], lines = LW.map((w, i) => el("rect", { x: 282, y: 146 + i * 44, width: w, height: 16, rx: 8, fill: BLUE }, notice));
      const cam = el("g", {}, svg), FW = 330, FH = 236;
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => `M${sx * FW / 2} ${sy * (FH / 2 - 38)} V${sy * FH / 2} H${sx * (FW / 2 - 38)}`).join(" ");
      el("path", { d: corners, stroke: INK, "stroke-width": 13, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, cam);
      el("path", { d: corners, stroke: SKY, "stroke-width": 7, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, cam);
      const yf = el("g", {}, svg);
      el("rect", { x: -134, y: -84, width: 268, height: 168, rx: 12, fill: "none", stroke: INK, "stroke-width": 11 }, yf);
      el("rect", { x: -134, y: -84, width: 268, height: 168, rx: 12, fill: "none", stroke: YEL, "stroke-width": 6 }, yf);
      const chip = el("g", {}, svg); pill(chip, "Detect Text", LIL, 24);
      const CX = 400, CY = 222;
      let away = -99;
      button(board, "Noticeboard: tap to move the camera frame away and bring it back", () => { away = api.now(); api.poke(); });
      return (t, now) => {
        const s = now - away, aw = s >= 0 && s < 0.8;
        if (!aw && away > 0) { away = -99; api.seek(1.2); return; }
        const T = aw ? 8 : t, gone = aw ? io(s / 0.8) : 0;
        enter(board, T, 0, 400, 276);
        enter(notice, T, 0.12, 400, 222);
        notice.setAttribute("transform", (notice.getAttribute("transform") || "") + " rotate(-2 400 222)");
        lines.forEach((l, i) => l.setAttribute("opacity", oc(seg(T, 0.3 + i * 0.09, 0.65 + i * 0.09))));
        const g = io(seg(T, 1.3, 3.1)), set = Math.sin(seg(T, 2.95, 3.35) * Math.PI);
        tf(cam, CX + 430 * (1 - g) + 430 * gone, CY + 60 * (1 - g) + 30 * gone, 1 + 0.03 * set);
        cam.setAttribute("opacity", cl(seg(T, 1.2, 1.5) * (1 - gone)));
        const y = seg(T, 3.45, 3.85);
        tf(yf, CX, CY, y > 0 ? 1.22 - 0.22 * ob(y) : 1.22, -2);
        yf.setAttribute("opacity", cl(y * 4) * (1 - cl(s / 0.3) * (aw ? 1 : 0)));
        const c = seg(T, 4.05, 4.5);
        tf(chip, CX, 420 + 14 * (1 - oc(c)), c > 0 ? 0.6 + 0.4 * ob(c) : 0.6);
        chip.setAttribute("opacity", cl(c * 3) * (1 - cl(s / 0.3) * (aw ? 1 : 0)));
      };
    },
  };

  /* ---- 3. a tick checks the receipt against the copied note, line by line ---- */
  SC.receipt = {
    dur: 9, still: 9,
    build(svg, api) {
      const tag = el("g", {}, svg);
      el("path", { d: "M232 66 L258 38 H572 Q580 38 580 46 V86 Q580 94 572 94 H258 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tag);
      el("circle", { cx: 262, cy: 66, r: 7, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
      txt(tag, 424, 75, "Check numbers first", { "text-anchor": "middle", "font-size": 27, "font-weight": 700 });
      const R = { x: 120, y: 140, w: 236, h: 370 };
      const rg = el("g", {}, svg);
      let zz = `M${R.x} ${R.y + 14} Q${R.x} ${R.y} ${R.x + 14} ${R.y} H${R.x + R.w - 14} Q${R.x + R.w} ${R.y} ${R.x + R.w} ${R.y + 14} V${R.y + R.h}`;
      for (let i = 0; i < 8; i++) { const x1 = R.x + R.w - (i + 0.5) * (R.w / 8), x2 = R.x + R.w - (i + 1) * (R.w / 8); zz += ` L${x1} ${R.y + R.h - 14} L${x2} ${R.y + R.h}`; }
      zz += " Z";
      el("path", { d: zz, fill: LIL, "fill-opacity": 0.5, transform: "translate(12 12)" }, rg);
      el("path", { d: zz, fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, rg);
      const N = { x: 446, y: 150, w: 236, h: 350 };
      const ng = el("g", {}, svg); card(ng, N.x, N.y, N.w, N.h, MINT, 18, 12);
      const LW = [170, 128, 160, 104, 146], LY = LW.map((_, i) => 192 + i * 60);
      const pair = LW.map((w, i) => [rg, ng].map((g, j) => el("rect", { x: (j ? N.x : R.x) + 30, y: LY[i], width: w, height: 18, rx: 9, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, g)));
      ring(rg, R.x - 12, R.y - 12, R.w + 24, R.h + 24, 26);
      button(rg, "Receipt: tap to clear the ticks and check again", () => api.seek(1.2));
      const tick = el("g", {}, svg);
      el("path", { d: "M-15 1 L-4 12 L16 -12", stroke: INK, "stroke-width": 14, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, tick);
      el("path", { d: "M-15 1 L-4 12 L16 -12", stroke: LIL, "stroke-width": 8, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, tick);
      const A = LW.map((_, i) => 1.7 + i * 0.85), TX = 401;
      return (t) => {
        enter(tag, t, 0, 406, 66);
        enter(rg, t, 0.12, 238, 325);
        enter(ng, t, 0.24, 564, 325);
        pair.forEach((pr, i) => pr.forEach((r, j) => r.setAttribute("opacity", oc(seg(t, 0.4 + i * 0.08 + j * 0.06, 0.75 + i * 0.08 + j * 0.06)))));
        // where the tick is: rests on a line, then hops down to the next one
        let ty = LY[0] + 9, hop = 0;
        for (let i = 1; i < LW.length; i++) { const k = io(seg(t, A[i] - 0.5, A[i])); if (k > 0) { ty = LY[i - 1] + 9 + 60 * k; hop = Math.sin(k * Math.PI) * 10; } }
        const ap = seg(t, 1.3, 1.7);
        tf(tick, TX, ty - hop, ap > 0 ? 0.5 + 0.5 * ob(ap) : 0.5);
        tick.setAttribute("opacity", cl(ap * 3));
        pair.forEach((pr, i) => {
          const k = seg(t, A[i], A[i] + 0.35), on = k > 0, pop = 1 + 0.08 * Math.sin(k * Math.PI);
          pr.forEach((r, j) => { r.setAttribute("fill", on ? SKY : BLUE); const x = (j ? N.x : R.x) + 30, cy = LY[i] + 9; r.setAttribute("transform", `translate(${x} ${cy}) scale(${pop}) translate(${-x} ${-cy})`); });
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      el("rect", { x: 62, y: 58, width: 864, height: 446, rx: 30, fill: LIL, "fill-opacity": 0.5 }, svg);
      el("rect", { x: 46, y: 42, width: 864, height: 446, rx: 30, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
      const band = el("rect", { x: 88, y: 208, width: 326, height: 56, rx: 12, fill: YEL }, svg);
      const t1 = txt(svg, 100, 172, "Copy text from a photo", { "font-size": 62, "font-weight": 700 });
      const t2 = txt(svg, 100, 252, "on iPhone", { "font-size": 62, "font-weight": 700 });
      const sub = txt(svg, 100, 318, "Live Text, in Photos and Camera", { "font-size": 28, "font-weight": 500, fill: MUTE });
      const c1 = pill(svg, "iPhone XS, iPhone XR, or later", SKY, 20), c2 = pill(svg, "iOS 15 or later", MINT, 20);
      const p = pen(svg);
      return (t) => {
        [t1, t2, sub].forEach((n, i) => { const k = oc(seg(t, 0.08 * i, 0.08 * i + 0.5)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${14 * (1 - k)})`); });
        const b = io(seg(t, 0.5, 1.4));
        band.setAttribute("width", 326 * b); band.setAttribute("opacity", b > 0 ? 1 : 0);
        tf(p, 100 + 326 * b, 262, 0.62, 28);
        [c1, c2].forEach((c, i) => { const k = seg(t, 1.5 + 0.1 * i, 1.95 + 0.1 * i); tf(c.g, (i ? 100 + c1.w + 18 + c2.w / 2 : 100 + c1.w / 2), 404 + 10 * (1 - oc(k)), k > 0 ? 0.7 + 0.3 * ob(k) : 0.7); c.g.setAttribute("opacity", cl(k * 3)); });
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
