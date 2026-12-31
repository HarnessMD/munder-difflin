/* Bright coded scenes for "How to have a printed letter read aloud with Seeing AI, free". Vanilla JS, no library.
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
  const ic = (x) => x * x * x;
  const bump = (x) => Math.sin(Math.PI * cl(x));
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  let uid = 0; // a counter, never random, for clip path ids
  const nid = (p) => `mg-${p}-${++uid}`;
  const ring = (p, a) => el("rect", Object.assign({ fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 8", class: "mg-ring" }, a), p);
  const chip = (p, s, o = {}) => {
    const size = o.size || 22, h = o.h || 46, pad = o.pad || 20, g = el("g", {}, p);
    const r = el("rect", { y: -h / 2, height: h, rx: h / 2, fill: o.fill || "#fff", stroke: INK, "stroke-width": o.sw || 2.5 }, g);
    const t = txt(g, 0, size * 0.36, s, { "text-anchor": "middle", "font-family": MONO, "font-size": size, "font-weight": 700, fill: o.color || INK });
    let w = 0; try { w = t.getComputedTextLength(); } catch (e) { w = 0; }
    w = (w || s.length * size * 0.6) + pad * 2;
    r.setAttribute("x", -w / 2); r.setAttribute("width", w);
    return { g, r, t, w };
  };
  // a sound wave centred on 0,0, tapered at both ends; len draws it in from the left
  const wave = (w, a, len = 1) => {
    const L = w * len, n = Math.max(2, Math.round(L / 4)); let d = "";
    for (let i = 0; i <= n; i++) { const x = (L * i) / n, y = a * Math.sin(x / 7) * Math.sin((Math.PI * x) / w); d += `${i ? " L" : "M"}${(x - w / 2).toFixed(1)} ${y.toFixed(1)}`; }
    return d;
  };
  const hull = (pts) => {
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (const q of p.reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  };

  const SC = {};

  /* ---- 1. an envelope opens and the letter's lines float up as sound waves ---- */
  SC.envelope = {
    dur: 9, still: 9,
    build(svg, api) {
      const E = { x: 220, y: 334, w: 360, h: 196 }, CX = 400, RISE = 165, LW = 250, LX = CX - LW / 2 + 26;
      const LINES = [[36, 190], [66, 160], [96, 198], [126, 136]], TY = [42, 76, 110, 144];
      el("rect", { x: 56, y: 248, width: 700, height: 340, rx: 30, fill: LIL }, svg);
      el("rect", { x: 44, y: 236, width: 700, height: 340, rx: 30, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
      el("path", { d: "M44 548 H744", stroke: INK, "stroke-width": 3 }, svg);
      el("rect", { x: E.x + 12, y: E.y + 12, width: E.w, height: E.h, rx: 12, fill: LIL }, svg);
      const flapB = el("path", { fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, svg);
      const id = nid("letter"), cp = el("clipPath", { id }, el("defs", {}, svg));
      el("rect", { x: 0, y: -200, width: 800, height: E.y + E.h - 6 + 200 }, cp);
      const inner = el("g", { "clip-path": `url(#${id})` }, svg);
      const letter = el("rect", { x: CX - LW / 2, y: 0, width: LW, height: 210, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, inner);
      const ln = { fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" };
      const lines = LINES.map(([oy, w]) => { const g = el("g", {}, inner); return { g, oy, w, ink: el("path", Object.assign({ stroke: INK, "stroke-width": 12 }, ln), g), col: el("path", Object.assign({ stroke: BLUE, "stroke-width": 8 }, ln), g) }; });
      el("rect", { x: E.x, y: E.y, width: E.w, height: E.h, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, svg);
      const mid = E.y + E.h * 0.52;
      el("path", { d: `M${E.x + 7} ${E.y + E.h - 5} L${CX} ${mid} L${E.x + E.w - 7} ${E.y + E.h - 5} M${E.x + 5} ${E.y + 5} L${CX} ${mid} L${E.x + E.w - 5} ${E.y + 5}`, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      const flapF = el("path", { fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, svg);
      const tag = chip(svg, "reading mail", { fill: MINT, h: 44, size: 24 });
      const hit = el("g", {}, svg);
      ring(hit, { x: E.x - 14, y: E.y - 14, width: E.w + 28, height: E.h + 28, rx: 22 });
      const S = (t) => ({
        o: io(seg(t, 1.45, 2.2)),
        r: ob(seg(t, 2.0, 2.9)),
        lines: LINES.map((_, i) => { const T = 3.3 + i * 0.7; return { d: oc(seg(t, 2.45 + i * 0.09, 2.85 + i * 0.09)), a: io(seg(t, T, T + 0.35)), on: t >= T + 0.35, p: ob(seg(t, T + 0.35, T + 0.62)), u: io(seg(t, T + 0.35, T + 1.3)), g: 0 }; }),
        tag: ob(seg(t, 6.7, 7.2)),
      });
      // the reset: waves drift on up and fade, the letter slides home, the flap closes
      const R = (f, t) => {
        const w = seg(t, 0, 0.55);
        return { o: f.o * (1 - io(seg(t, 0.45, 0.95))), r: f.r * (1 - io(seg(t, 0.12, 0.6))), tag: f.tag * (1 - io(seg(t, 0, 0.3))), lines: f.lines.map((q) => Object.assign({}, q, q.on ? { g: Math.max(q.g, w) } : {})) };
      };
      const render = (s) => {
        const k = 1 - 2 * s.o, fd = `M${E.x + 3} ${E.y + 1.5} L${CX} ${E.y + (k >= 0 ? 112 : 120) * k} L${E.x + E.w - 3} ${E.y + 1.5} Z`;
        flapF.setAttribute("d", fd); flapB.setAttribute("d", fd);
        flapF.setAttribute("opacity", k >= 0 ? 1 : 0); flapB.setAttribute("opacity", k < 0 ? 1 : 0);
        const ly = E.y + 10 - RISE * s.r;
        letter.setAttribute("y", ly);
        lines.forEach((L, i) => {
          const q = s.lines[i], bx = LX + L.w / 2, by = ly + L.oy;
          if (!q.on) {
            tf(L.g, bx, by); L.ink.setAttribute("opacity", 0);
            L.col.setAttribute("stroke", BLUE); L.col.setAttribute("stroke-width", 8); L.col.setAttribute("d", wave(L.w, 7 * q.a, q.d));
            L.g.setAttribute("opacity", q.d > 0.001 ? 1 : 0);
          } else {
            const d = wave(L.w, 8), x = bx + (CX - bx) * q.u, y = by + (TY[i] - by) * q.u - 46 * oc(q.g);
            L.ink.setAttribute("d", d); L.col.setAttribute("d", d); L.ink.setAttribute("opacity", 1);
            L.col.setAttribute("stroke", SKY); L.col.setAttribute("stroke-width", 6.5);
            tf(L.g, x, y, 0.82 + 0.18 * q.p); L.g.setAttribute("opacity", 1 - q.g);
          }
        });
        tf(tag.g, CX, E.y + E.h - 42, s.tag, -4); tag.g.setAttribute("opacity", s.tag > 0.01 ? 1 : 0);
      };
      const FIN = S(9);
      let from = null, cur = null;
      button(hit, "Close the envelope and send the sound waves up again", () => { from = cur || FIN; api.seek(0); });
      return (t) => {
        let s;
        if (t < 1) s = R(from || FIN, t); else { from = null; s = S(t); }
        cur = s; render(s);
      };
    },
  };

  /* ---- 2. language names scroll down a bookmark and stop on a tab ---- */
  SC.bookmark = {
    dur: 10, still: 10,
    build(svg, api) {
      const NAMES = ["English", "French", "German", "Japanese", "Korean", "Portuguese", "Russian", "Spanish"];
      const SLOT = 330, HIDE = 150, GONE = 560, CX = 400, B = { x: 170, y: 80, w: 460 };
      el("rect", { x: B.x + 14, y: B.y + 14, width: B.w, height: 92, rx: 12, fill: LIL }, svg);
      el("rect", { x: B.x + 12, y: B.y + 22, width: B.w - 24, height: 48, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, svg);
      el("path", { d: [35, 46, 57].map((y) => `M${B.x + 28} ${B.y + y} H${B.x + B.w - 28}`).join(" "), stroke: LIL, "stroke-width": 2.5, "stroke-linecap": "round" }, svg);
      el("rect", { x: B.x, y: B.y, width: B.w, height: 24, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
      el("rect", { x: B.x, y: B.y + 68, width: B.w, height: 24, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
      const rib = el("g", {}, svg);
      ring(rib, { x: 287, y: 184, width: 226, height: 352, rx: 22 });
      el("path", { d: "M305 124 H495 V520 L400 482 L305 520 Z", fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, rib);
      const id = nid("ribbon"), cp = el("clipPath", { id }, el("defs", {}, svg));
      el("path", { d: "M306.5 174 H493.5 V518 L400 480.5 L306.5 518 Z" }, cp);
      const win = el("g", { "clip-path": `url(#${id})` }, rib);
      const names = NAMES.map((s) => chip(win, s, { color: BLUE, h: 44, size: 24 }));
      const tab = chip(rib, "English and 18 more", { fill: MINT, h: 50, sw: 3 });
      const nine = el("g", {}, svg), NX = CX + tab.w / 2 + 36;
      el("path", { d: "M-20 0 L0 -27 H66 Q78 -27 78 -15 V15 Q78 27 66 27 H0 Z", fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, nine);
      el("circle", { cx: -1, cy: 0, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, nine);
      txt(nine, 40, 11, "19", { "text-anchor": "middle", "font-family": MONO, "font-size": 30, "font-weight": 700 });
      const S = (t) => ({
        n: NAMES.map((_, i) => { const T = 1.2 + i * 0.62; return HIDE + (SLOT - HIDE) * oc(seg(t, T, T + 0.3)) + (GONE - SLOT) * ic(seg(t, T + 0.62, T + 0.92)); }),
        tab: ob(seg(t, 6.4, 6.95)),
        nine: ob(seg(t, 6.52, 7.0)),
        sway: Math.sin((t - 1.2) * 2.6) * 1.4 * seg(t, 1.2, 2) * (1 - seg(t, 5.4, 6.2)),
      });
      // the reset: the tag and the tab shrink away one after the other, any name in view scrolls off
      const R = (f, t) => {
        const b = io(seg(t, 0, 0.7));
        return { n: f.n.map((y) => (y >= SLOT ? y + (GONE - y) * b : y + (HIDE - y) * b)), tab: f.tab * (1 - io(seg(t, 0.1, 0.5))), nine: f.nine * (1 - io(seg(t, 0, 0.35))), sway: f.sway * (1 - b) };
      };
      const render = (s) => {
        rib.setAttribute("transform", `rotate(${s.sway.toFixed(3)} ${CX} 172)`);
        names.forEach((c, i) => tf(c.g, CX, s.n[i]));
        tf(tab.g, CX, SLOT - 30 * (1 - cl(s.tab)), s.tab); tab.g.setAttribute("opacity", s.tab > 0.01 ? 1 : 0);
        tf(nine, NX, SLOT, s.nine, -6); nine.setAttribute("opacity", s.nine > 0.01 ? 1 : 0);
      };
      const FIN = S(10);
      let from = null, cur = null;
      button(rib, "Scroll the languages again", () => { from = cur || FIN; api.seek(0); });
      return (t) => {
        let s;
        if (t < 1) s = R(from || FIN, t); else { from = null; s = S(t); }
        cur = s; render(s);
      };
    },
  };

  /* ---- 3. a desk lamp sweeps a page while three tabs light up ---- */
  SC.desklamp = {
    dur: 9, still: 9,
    build(svg, api) {
      const P = { x: 380, y: 96, w: 280, h: 330 }, PV = [310, 86], BX = P.x + P.w / 2, LY = (i) => 132 + i * 36, TABY = 470;
      const W = [214, 190, 220, 170, 206, 220, 144, 196];
      el("rect", { x: P.x + 12, y: P.y + 12, width: P.w, height: P.h, rx: 14, fill: LIL }, svg);
      el("rect", { x: P.x, y: P.y, width: P.w, height: P.h, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
      const beam = el("path", { fill: BLUE, "fill-opacity": 0.2 }, svg);
      const pool = el("rect", { x: P.x + 1.5, width: P.w - 3, fill: BLUE, "fill-opacity": 0.16 }, svg);
      const lines = W.map((w, i) => el("path", { d: `M410 ${LY(i)} H${410 + w}`, stroke: SKY, "stroke-width": 10, "stroke-linecap": "round" }, svg));
      const tabs = ["Read", "Describe", "More"].map((s) => chip(svg, s, { fill: LIL, h: 46 }));
      const gap = 14; let x0 = BX - (tabs.reduce((a, b) => a + b.w, 0) + gap * 2) / 2;
      tabs.forEach((c) => { c.cx = x0 + c.w / 2; x0 += c.w + gap; });
      const lamp = el("g", {}, svg);
      ring(lamp, { x: 54, y: 34, width: 318, height: 484, rx: 26 });
      el("rect", { x: 82, y: 484, width: 150, height: 24, rx: 12, fill: LIL }, lamp);
      el("rect", { x: 72, y: 474, width: 150, height: 26, rx: 13, fill: YEL, stroke: INK, "stroke-width": 3 }, lamp);
      const J = [[147, 474], [190, 268], PV];
      [[0, 1], [1, 2]].forEach(([a, b]) => { const d = `M${J[a][0]} ${J[a][1]} L${J[b][0]} ${J[b][1]}`; el("path", { d, stroke: INK, "stroke-width": 17, "stroke-linecap": "round" }, lamp); el("path", { d, stroke: YEL, "stroke-width": 11, "stroke-linecap": "round" }, lamp); });
      J.slice(0, 2).forEach(([x, y]) => el("circle", { cx: x, cy: y, r: 11, fill: YEL, stroke: INK, "stroke-width": 3 }, lamp));
      const head = el("g", {}, lamp);
      el("path", { d: "M-8 -16 L48 -40 Q57 0 48 40 L-8 16 Q-13 0 -8 -16 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, head);
      const glow = el("path", { d: "M48 -32 Q54 0 48 32", stroke: BLUE, "stroke-width": 6, "stroke-linecap": "round", fill: "none" }, head);
      el("circle", { cx: 0, cy: 0, r: 8, fill: YEL, stroke: INK, "stroke-width": 3 }, head);
      const sweep = (t) => { const u = seg(t, 1.7, 5.5); return (0.75 * u + 0.25 * io(u)) * (1 - io(seg(t, 5.7, 6.5))); };
      const cross = (v) => { for (let t = 1.7; t < 5.5; t += 0.01) if (sweep(t) >= v) return t; return 5.5; };
      const LIT = [[6.6, 0], [cross(2 / 3), 2], [cross(1 / 3), 1], [1.7, 0]];
      const S = (t) => {
        const hit = LIT.find(([at]) => t >= at) || [0, -1];
        return { L: oc(seg(t, 1.0, 1.3)), p: sweep(t), nod: 7 * bump(seg(t, 1.0, 1.5)) * (1 - seg(t, 1.0, 1.5)), lit: hit[1], pop: seg(t, hit[0], hit[0] + 0.4), dips: [0, 0, 0] };
      };
      // the reset: the light goes off, the head swings back to the top, the tabs dip back to lilac one by one
      const R = (f, t) => {
        const b = io(seg(t, 0, 0.9));
        return { L: f.L * (1 - oc(seg(t, 0, 0.35))), p: f.p * (1 - b), nod: f.nod * (1 - b), lit: t < 0.3 ? f.lit : -1, pop: 1, dips: [0, 1, 2].map((j) => bump(seg(t, 0.3 + j * 0.09, 0.62 + j * 0.09))) };
      };
      const render = (s) => {
        const by = 140 + 242 * s.p, th = (Math.atan2(by - PV[1], BX - PV[0]) * 180) / Math.PI + s.nod, r = (th * Math.PI) / 180, c = Math.cos(r), sn = Math.sin(r);
        head.setAttribute("transform", `translate(${PV[0]} ${PV[1]}) rotate(${th.toFixed(2)})`);
        const m = [[50, -36], [50, 36]].map(([x, y]) => [PV[0] + x * c - y * sn, PV[1] + x * sn + y * c]);
        const y0 = Math.max(P.y + 2, by - 34), y1 = Math.min(P.y + P.h - 2, by + 34);
        const h = hull(m.concat([[P.x, y0], [P.x + P.w, y0], [P.x + P.w, y1], [P.x, y1]]));
        beam.setAttribute("d", "M" + h.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" L") + " Z");
        beam.setAttribute("opacity", s.L); glow.setAttribute("opacity", s.L);
        pool.setAttribute("y", y0); pool.setAttribute("height", y1 - y0); pool.setAttribute("opacity", s.L);
        lines.forEach((n, i) => n.setAttribute("stroke-width", (10 + 3 * cl(1 - Math.abs(by - LY(i)) / 40) * s.L).toFixed(2)));
        tabs.forEach((tb, j) => { const on = j === s.lit; tb.r.setAttribute("fill", on ? MINT : LIL); tf(tb.g, tb.cx, TABY + 7 * s.dips[j], on ? 1 + 0.14 * bump(s.pop) : 1); });
      };
      const FIN = S(9);
      let from = null, cur = null;
      button(lamp, "Sweep the page again", () => { from = cur || FIN; api.seek(0); });
      return (t) => {
        let s;
        if (t < 1) s = R(from || FIN, t); else { from = null; s = S(t); }
        cur = s; render(s);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 6, still: 6,
    build(svg) {
      const title = txt(svg, 64, 176, "Seeing AI", { "font-size": 96, "font-weight": 700 });
      const ul = el("path", { stroke: YEL, "stroke-width": 14, "stroke-linecap": "round", fill: "none" }, svg);
      const sub = ["Reads a printed document aloud", "on iPhone, iPad and Android"].map((s, i) => txt(svg, 64, 264 + i * 40, s, { "font-size": 31, "font-weight": 500, fill: MUTE }));
      const facts = [["Requires iOS 15.0 or later", MINT, 382], ["English and 18 more", SKY, 448]].map(([s, f, y]) => Object.assign(chip(svg, s, { fill: f, h: 50, size: 21, sw: 3 }), { y }));
      const E = { x: 614, y: 330, w: 276, h: 160 }, CX = 752;
      const ill = el("g", {}, svg);
      el("rect", { x: E.x + 12, y: E.y + 12, width: E.w, height: E.h, rx: 12, fill: LIL }, ill);
      el("path", { d: `M${E.x + 3} ${E.y + 1.5} L${CX} ${E.y - 118} L${E.x + E.w - 3} ${E.y + 1.5} Z`, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, ill);
      const id = nid("hero"), cp = el("clipPath", { id }, el("defs", {}, svg));
      el("rect", { x: 0, y: -100, width: 960, height: E.y + E.h - 6 + 100 }, cp);
      const inner = el("g", { "clip-path": `url(#${id})` }, ill);
      const letter = el("rect", { x: CX - 100, y: 0, width: 200, height: 190, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, inner);
      const ls = [[34, 150], [62, 112]].map(([oy, w]) => ({ oy, w, n: el("path", { stroke: BLUE, "stroke-width": 8, "stroke-linecap": "round", fill: "none" }, inner) }));
      el("rect", { x: E.x, y: E.y, width: E.w, height: E.h, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, ill);
      const mid = E.y + E.h * 0.52;
      el("path", { d: `M${E.x + 7} ${E.y + E.h - 5} L${CX} ${mid} L${E.x + E.w - 7} ${E.y + E.h - 5} M${E.x + 5} ${E.y + 5} L${CX} ${mid} L${E.x + E.w - 5} ${E.y + 5}`, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, ill);
      const ln = { fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" };
      const waves = [[78, 196], [112, 230], [146, 172]].map(([y, w]) => { const g = el("g", {}, ill), d = wave(w, 8); el("path", Object.assign({ d, stroke: INK, "stroke-width": 12 }, ln), g); el("path", Object.assign({ d, stroke: SKY, "stroke-width": 6.5 }, ln), g); return { g, y }; });
      return (t) => {
        const a = oc(seg(t, 0.1, 0.6));
        title.setAttribute("opacity", a); title.setAttribute("transform", `translate(0 ${22 * (1 - a)})`);
        ul.setAttribute("d", `M70 206 H${70 + 300 * oc(seg(t, 0.3, 0.85))}`); ul.setAttribute("opacity", t > 0.3 ? 1 : 0);
        sub.forEach((n, i) => { const k = oc(seg(t, 0.42 + i * 0.1, 0.92 + i * 0.1)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(${-16 * (1 - k)} 0)`); });
        const pop = ob(seg(t, 0.55, 1.05)), bx = CX, byy = E.y + E.h;
        ill.setAttribute("transform", `translate(${bx} ${byy}) scale(${0.6 + 0.4 * pop}) translate(${-bx} ${-byy})`); ill.setAttribute("opacity", seg(t, 0.55, 0.7));
        const r = ob(seg(t, 0.95, 1.65)), ly = E.y + 10 - 150 * r;
        letter.setAttribute("y", ly);
        ls.forEach((q, i) => { const k = oc(seg(t, 1.35 + i * 0.09, 1.75 + i * 0.09)); q.n.setAttribute("d", `M${CX - 76} ${ly + q.oy} H${CX - 76 + q.w * k}`); q.n.setAttribute("opacity", k > 0 ? 1 : 0); });
        waves.forEach((v, i) => { const k = oc(seg(t, 1.7 + i * 0.12, 2.4 + i * 0.12)); tf(v.g, CX, v.y + 60 * (1 - k), 0.8 + 0.2 * k); v.g.setAttribute("opacity", k); });
        facts.forEach((c, i) => { const k = ob(seg(t, 2.5 + i * 0.12, 2.95 + i * 0.12)); tf(c.g, 64 + c.w / 2, c.y, 0.7 + 0.3 * k); c.g.setAttribute("opacity", seg(t, 2.5 + i * 0.12, 2.62 + i * 0.12)); });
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
