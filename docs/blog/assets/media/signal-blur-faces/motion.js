/* Bright coded scenes for "How to blur faces in a photo before you send it, with Signal". Vanilla JS, no library.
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
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  // scale and turn a node about the point x,y, then shift it by dx,dy
  const about = (n, x, y, s = 1, dx = 0, dy = 0, r = 0) => n.setAttribute("transform", `translate(${x + dx} ${y + dy}) rotate(${r}) scale(${s}) translate(${-x} ${-y})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (p, a) => el("rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 7", "stroke-linecap": "round", class: "mg-ring" }, a), p);
  let uid = 0; // a plain counter keeps filter ids unique on the page
  const blur = (svg, sd) => {
    const id = `mg-blur-${++uid}`, d = svg.querySelector("defs") || el("defs", {}, svg);
    el("feGaussianBlur", { stdDeviation: sd }, el("filter", { id, x: "-60%", y: "-60%", width: "220%", height: "220%" }, d));
    return `url(#${id})`;
  };

  /* ---- a sky picture frame holding a row of plain soft white round discs; each disc can frost over ---- */
  const SPECK = [[-0.42, -0.34, 0.15], [0.2, -0.5, 0.11], [0.5, -0.04, 0.13], [-0.06, 0.1, 0.17], [-0.46, 0.38, 0.1], [0.3, 0.44, 0.12]];
  const photo = (svg, x, y, w, h, n, r) => {
    const big = blur(svg, 5), small = blur(svg, 1.6), g = el("g", {}, svg);
    el("rect", { x: x + 12, y: y + 12, width: w, height: h, rx: 18, fill: LIL }, g);
    el("rect", { x, y, width: w, height: h, rx: 18, fill: SKY, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: x + 22, y: y + 22, width: w - 44, height: h - 44, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
    const cy = y + h / 2, gap = (w - 44) / n;
    const discs = Array.from({ length: n }, (_, i) => {
      const cx = x + 22 + gap * (i + 0.5), d = el("g", {}, g);
      const base = el("circle", { cx, cy, r, fill: SOFT, stroke: INK, "stroke-width": 3 }, d);
      const fr = el("g", { opacity: 0 }, d);
      el("circle", { cx, cy, r: r + 5, fill: LIL, "fill-opacity": 0.75, filter: big }, fr);
      el("circle", { cx: cx - r * 0.15, cy: cy - r * 0.15, r: r * 0.55, fill: "#fff", "fill-opacity": 0.5, filter: big }, fr);
      SPECK.forEach(([a, b, s]) => el("circle", { cx: cx + a * r, cy: cy + b * r, r: s * r, fill: "#fff", filter: small }, fr));
      return { d, base, fr, cx, cy };
    });
    const set = (i, pop, f) => {
      const c = discs[i];
      about(c.d, c.cx, c.cy, Math.max(0, pop)); c.d.setAttribute("opacity", pop > 0.02 ? 1 : 0);
      c.base.setAttribute("stroke-opacity", 1 - 0.8 * cl(f));
      c.fr.setAttribute("opacity", cl(f)); about(c.fr, c.cx, c.cy, 0.55 + 0.45 * cl(f, 0, 1.2));
    };
    return { g, discs, set };
  };

  const SC = {};

  /* ---- 1. the Blur faces switch: discs frost one by one, one stays clear, then the banner ---- */
  SC.lightswitch = {
    dur: 8, still: 8, again: 1.2, back: 0.7,
    build(svg, api) {
      const Y = 104, ph = photo(svg, 40, Y, 410, 270, 4, 30);
      const SX = 532, SY = Y + 135;
      const sw = el("g", {}, svg), hit = el("g", {}, sw);
      ring(hit, { x: -67, y: -107, width: 146, height: 226, rx: 30 });
      el("rect", { x: -43, y: -83, width: 110, height: 190, rx: 20, fill: SOFT }, hit);
      el("rect", { x: -55, y: -95, width: 110, height: 190, rx: 20, fill: LIL, stroke: INK, "stroke-width": 3 }, hit);
      [-74, 74].forEach((y) => { el("circle", { cx: 0, cy: y, r: 7, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, hit); el("path", { d: `M-3.5 ${y} H3.5`, stroke: INK, "stroke-width": 2, "stroke-linecap": "round" }, hit); });
      el("rect", { x: -23, y: -52, width: 46, height: 104, rx: 13, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, hit);
      const lev = el("g", {}, hit);
      el("rect", { x: -16, y: -21, width: 32, height: 42, rx: 9, fill: SOFT, stroke: INK, "stroke-width": 3 }, lev);
      el("path", { d: "M-7 -5 H7 M-7 5 H7", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, lev);
      button(hit, "Blur faces switch: flip it off, clear the frost and run it again", () => api.replay());
      const LX = 690, LY = SY, lab = el("g", {}, svg);
      el("rect", { x: LX - 76, y: LY - 25, width: 152, height: 50, rx: 25, fill: YEL, stroke: INK, "stroke-width": 2.5 }, lab);
      txt(lab, LX, LY + 7.5, "Blur faces", { "text-anchor": "middle", "font-family": MONO, "font-size": 21, "font-weight": 700 });
      const BY = Y + 318, ban = el("g", {}, svg);
      el("rect", { x: 48, y: BY + 8, width: 720, height: 72, rx: 20, fill: LIL }, ban);
      el("rect", { x: 40, y: BY, width: 720, height: 72, rx: 20, fill: BLUE, stroke: INK, "stroke-width": 3 }, ban);
      const bt = txt(ban, 400, BY + 44, "Draw to blur additional faces or areas", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      return (t, u) => {
        const v = 1 - u, pe = oc(seg(t, 0, 0.6));
        ph.g.setAttribute("opacity", pe); ph.g.setAttribute("transform", `translate(0 ${28 * (1 - pe)})`);
        ph.discs.forEach((_, i) => ph.set(i, ob(seg(t, 0.3 + i * 0.09, 0.8 + i * 0.09)), i < 3 ? ob(seg(t, 2.7 + i * 0.5, 3.2 + i * 0.5)) * v : 0));
        const se = oc(seg(t, 0.5, 1.1)), f = seg(t, 1.6, 2.1), fk = ob(f) * v;
        sw.setAttribute("opacity", se); tf(sw, SX + 40 * (1 - se), SY, 1 + 0.035 * Math.sin(Math.PI * f) * v);
        lev.setAttribute("transform", `translate(0 ${24 - 48 * fk})`);
        const lk = ob(seg(t, 2.0, 2.5)) * v;
        about(lab, LX, LY, 0.6 + 0.4 * lk, -18 * (1 - lk)); lab.setAttribute("opacity", oc(seg(t, 2.0, 2.25)) * v);
        const b = oc(seg(t, 4.6, 5.2)) * v, bk = oc(seg(t, 5.1, 5.6));
        ban.setAttribute("opacity", b); ban.setAttribute("transform", `translate(0 ${50 * (1 - b)})`);
        bt.setAttribute("opacity", bk); bt.setAttribute("transform", `translate(0 ${10 * (1 - bk)})`);
      };
    },
  };

  /* ---- 2. the checklist: a yellow tick lands beside each line, the Our view label lands last ---- */
  SC.clipboard = {
    dur: 7, still: 7, again: 1.6, back: 0.6,
    build(svg, api) {
      const board = el("g", {}, svg), hit = el("g", {}, board);
      ring(hit, { x: 176, y: 44, width: 460, height: 538, rx: 36 });
      el("rect", { x: 202, y: 92, width: 420, height: 476, rx: 26, fill: LIL }, hit);
      el("rect", { x: 190, y: 80, width: 420, height: 476, rx: 26, fill: MINT, stroke: INK, "stroke-width": 3 }, hit);
      el("rect", { x: 222, y: 122, width: 356, height: 404, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, hit);
      el("rect", { x: 318, y: 60, width: 164, height: 72, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 3 }, hit);
      el("rect", { x: 370, y: 72, width: 60, height: 15, rx: 7.5, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, hit);
      const rows = ["Name badges", "House numbers", "Car number plates"].map((s, i) => {
        const cy = 262 + i * 90, g = el("g", {}, hit);
        el("path", { d: `M252 ${cy + 42} H548`, stroke: LIL, "stroke-width": 2.5, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, g);
        el("rect", { x: 250, y: cy - 19, width: 38, height: 38, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        txt(g, 306, cy + 8, s, { "font-family": MONO, "font-size": 23, "font-weight": 500 });
        const tk = el("g", {}, hit), d = `M256 ${cy} l10 11 l22 -28`;
        const a = el("path", { d, stroke: INK, "stroke-width": 13, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1" }, tk);
        const b = el("path", { d, stroke: YEL, "stroke-width": 7, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1" }, tk);
        return { g, tk, a, b, cy };
      });
      const lab = el("g", {}, hit);
      el("rect", { x: 326, y: 150, width: 148, height: 46, rx: 23, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, lab);
      txt(lab, 400, 180.5, "Our view", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      button(hit, "Clipboard: clear the ticks and tick each line again", () => api.replay());
      return (t, u, n) => {
        const v = 1 - u, e = oc(seg(t, 0, 0.6));
        board.setAttribute("opacity", e); about(board, 400, 320, 0.94 + 0.06 * e, 0, 40 * (1 - e), -4 * (1 - ob(seg(t, 0, 0.8))));
        rows.forEach((r, i) => {
          const k = oc(seg(t, 0.55 + i * 0.1, 1.05 + i * 0.1)), s = 1.8 + i * 0.7, d = oc(seg(t, s, s + 0.3)) * v;
          r.g.setAttribute("opacity", k); r.g.setAttribute("transform", `translate(${-24 * (1 - k)} 0)`);
          r.a.setAttribute("stroke-dashoffset", 1 - d); r.b.setAttribute("stroke-dashoffset", 1 - d);
          r.tk.setAttribute("opacity", d > 0.001 ? 1 : 0); about(r.tk, 269, r.cy, 0.7 + 0.3 * ob(seg(t, s, s + 0.4)));
        });
        const L = n > 0 ? 1 : ob(seg(t, 3.9, 4.4));
        about(lab, 400, 173, 0.5 + 0.5 * L, 0, 0, -8 * (1 - L)); lab.setAttribute("opacity", n > 0 ? 1 : oc(seg(t, 3.9, 4.1)));
      };
    },
  };

  /* ---- 3. the brush: a fuzzy trace frosts the one clear disc, then the lilac card lands ---- */
  SC.paintbrush = {
    dur: 9, still: 9, again: 1.9, back: 0.8,
    build(svg, api) {
      const ph = photo(svg, 195, 222, 410, 270, 4, 30), D = ph.discs[3], R = 30, fuzz = blur(svg, 4);
      const N = 90, pts = [], acc = [0];
      for (let i = 0; i <= N; i++) { const s = i / N; pts.push([D.cx + R * 0.95 * Math.sin(Math.PI * 5 * s - Math.PI / 2), D.cy - R * 0.78 + R * 1.56 * s]); }
      for (let i = 1; i <= N; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const L = acc[N];
      const at = (k) => { const d = k * L; let i = 1; while (i < N && acc[i] < d) i++; const f = cl((d - acc[i - 1]) / (acc[i] - acc[i - 1] || 1)); return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; };
      const trace = el("path", { d: "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L"), stroke: LIL, "stroke-width": 20, "stroke-opacity": 0.8, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", filter: fuzz, "stroke-dasharray": `${L} ${L + 60}` }, svg);
      const card = el("g", {}, svg);
      el("rect", { x: 162, y: 64, width: 500, height: 116, rx: 20, fill: SOFT }, card);
      el("rect", { x: 150, y: 52, width: 500, height: 116, rx: 20, fill: LIL, stroke: INK, "stroke-width": 3 }, card);
      txt(card, 400, 102, "They don't detect every face", { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
      txt(card, 400, 138, "100% of the time", { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
      const br = el("g", {}, svg), hit = el("g", {}, br);
      el("rect", { x: -32, y: -212, width: 64, height: 228, rx: 30, fill: "#fff", "fill-opacity": 0 }, hit);
      ring(hit, { x: -30, y: -210, width: 60, height: 224, rx: 30 });
      el("path", { d: "M-10 -62 L-7 -184 Q0 -196 7 -184 L10 -62 Z", fill: BLUE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, hit);
      el("rect", { x: -13, y: -64, width: 26, height: 28, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, hit);
      el("path", { d: "M-13 -55 H13 M-13 -46 H13", stroke: INK, "stroke-width": 2 }, hit);
      el("path", { d: "M0 2 C-9 -6 -13 -20 -12 -36 H12 C13 -20 9 -6 0 2 Z", fill: BLUE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, hit);
      button(hit, "Paintbrush: wipe the trace away and draw it again", () => api.replay());
      const START = [880, 118], P0 = at(0), P1 = at(1), REST = [672, 470];
      const pos = (t) => {
        if (t < 3.1) { const g = io(seg(t, 2.0, 3.0)); return [lerp(START[0], P0[0], g), lerp(START[1], P0[1], g), 35 + 12 * (1 - g)]; }
        if (t < 5.3) { const k = io(seg(t, 3.1, 5.1)), p = at(k); return [p[0], p[1], 35 + 5 * Math.sin(k * Math.PI * 5)]; }
        const l = io(seg(t, 5.3, 6.2));
        return [lerp(P1[0], REST[0], l), lerp(P1[1], REST[1], l) - 36 * Math.sin(Math.PI * l), 35 - 6 * Math.sin(Math.PI * l)];
      };
      return (t, u, n) => {
        const v = 1 - u, pe = oc(seg(t, 0, 0.6));
        ph.g.setAttribute("opacity", pe); ph.g.setAttribute("transform", `translate(0 ${28 * (1 - pe)})`);
        ph.discs.forEach((_, i) => ph.set(i, ob(seg(t, 0.3 + i * 0.09, 0.8 + i * 0.09)), i < 3 ? oc(seg(t, 0.7 + i * 0.09, 1.2 + i * 0.09)) : ob(seg(t, 4.9, 5.5)) * v));
        const k = io(seg(t, 3.1, 5.1));
        trace.setAttribute("stroke-dashoffset", L * (1 - k)); trace.setAttribute("opacity", k > 0.001 ? (1 - 0.65 * seg(t, 5.0, 5.8)) * v : 0);
        const p = pos(t), q = u > 0 ? pos(1.9) : p;
        tf(br, lerp(p[0], q[0], u), lerp(p[1], q[1], u), 1, lerp(p[2], q[2], u));
        const K = n > 0 ? 1 : ob(seg(t, 6.3, 6.8));
        about(card, 400, 110, 0.7 + 0.3 * K, 0, -24 * (1 - K)); card.setAttribute("opacity", n > 0 ? 1 : oc(seg(t, 6.3, 6.5)));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const title = txt(svg, 64, 132, "Signal's blur tool", { "font-size": 66, "font-weight": 700 });
      const ul = el("path", { d: "M66 164 H420", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, svg);
      const sub = txt(svg, 64, 220, "Blur faces in a photo before you send it", { "font-size": 27, "font-weight": 500, fill: MUTE });
      const facts = [["It is free and easy to use"], ["all of the processing happens locally", "on your own device"]].map((lines, i) => {
        const y = 316 + i * 62, g = el("g", {}, svg);
        el("circle", { cx: 84, cy: y - 7, r: 15, fill: MINT, stroke: INK, "stroke-width": 2.5 }, g);
        el("path", { d: `M77 ${y - 7} l5 5 l9 -10`, stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        lines.forEach((s, j) => txt(g, 116, y + j * 32, s, { "font-family": MONO, "font-size": 21, "font-weight": 500 }));
        return g;
      });
      const ph = photo(svg, 610, 252, 300, 230, 3, 30);
      return (t) => {
        const a = oc(seg(t, 0, 0.5));
        title.setAttribute("opacity", a); title.setAttribute("transform", `translate(${-20 * (1 - a)} 0)`);
        ul.setAttribute("stroke-dashoffset", 1 - oc(seg(t, 0.3, 0.9))); ul.setAttribute("opacity", t > 0.3 ? 1 : 0);
        const b = oc(seg(t, 0.45, 0.9)); sub.setAttribute("opacity", b); sub.setAttribute("transform", `translate(0 ${12 * (1 - b)})`);
        facts.forEach((g, i) => { const k = oc(seg(t, 0.7 + i * 0.1, 1.2 + i * 0.1)); g.setAttribute("opacity", k); g.setAttribute("transform", `translate(${-18 * (1 - k)} 0)`); });
        const pe = oc(seg(t, 0.4, 0.9));
        ph.g.setAttribute("opacity", pe); ph.g.setAttribute("transform", `translate(0 ${24 * (1 - pe)})`);
        ph.discs.forEach((_, i) => ph.set(i, ob(seg(t, 0.7 + i * 0.09, 1.2 + i * 0.09)), ob(seg(t, 1.3 + i * 0.25, 1.8 + i * 0.25))));
      };
    },
  };

  /* ---- player: plays once in view and holds the calm final frame; the scene's one tap rewinds and replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let T = calm ? sc.still : 0, back = -1, runs = 0, last = -1, raf = 0, seen = false, wait = false;
    let draw = () => {};
    const step = () => {
      const now = performance.now() / 1000, dt = last < 0 ? 0 : Math.min(0.1, now - last); last = now;
      if (back >= 0) { back += dt / (sc.back || 0.7); if (back >= 1) { back = -1; runs++; T = sc.again || 0; } }
      else if (!calm) T = Math.min(sc.dur, T + dt);
      draw(T, back >= 0 ? io(back) : 0, runs);
      return back >= 0 || (!calm && T < sc.dur);
    };
    const tick = () => { cancelAnimationFrame(raf); if (seen && step()) raf = requestAnimationFrame(tick); else last = -1; };
    const api = {
      replay: () => {
        // reduced motion: no tweening, a hard cut to the reset state and back to the final frame
        if (calm) { if (!wait) { wait = true; runs = Math.max(runs, 1); draw(sc.again || 0, 0, runs); setTimeout(() => { wait = false; draw(sc.still, 0, runs); }, 700); } return; }
        if (back < 0) { back = 0; last = -1; tick(); }
      },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : cl(fixed, 0, sc.dur), 0, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { last = -1; tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { cancelAnimationFrame(raf); last = -1; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    draw(T, 0, runs);
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
