/* Bright coded scenes for "AWS re:Invent 2026: Keep Up All Week With an AI Agent Team". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, size, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": size, "font-weight": 700 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const bump = (t, a, b) => Math.sin(Math.PI * seg(t, a, b));
  /* transform n about the point cx,cy: move by dx,dy, rotate r, scale s (sy for a squash) */
  const about = (n, cx, cy, s = 1, dx = 0, dy = 0, r = 0, sy = s) => n.setAttribute("transform", `translate(${cx + dx} ${cy + dy}) rotate(${r}) scale(${s} ${sy}) translate(${-cx} ${-cy})`);
  const show = (n, o) => n.setAttribute("opacity", cl(o));
  let uid = 0; // counter for SVG ids, never random
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, a) => el("rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 8", "stroke-linecap": "round", class: "mg-ring" }, a), g);
  const pad = (g, a) => el("rect", Object.assign({ fill: "#fff", "fill-opacity": 0 }, a), g);
  /* rectangle path with its own radius per corner: top left, top right, bottom right, bottom left */
  const rr = (x, y, w, h, [a, b, c, d]) => `M${x + a} ${y} H${x + w - b} Q${x + w} ${y} ${x + w} ${y + b} V${y + h - c} Q${x + w} ${y + h} ${x + w - c} ${y + h} H${x + d} Q${x} ${y + h} ${x} ${y + h - d} V${y + a} Q${x} ${y} ${x + a} ${y} Z`;
  const bar = (g, x, y, w, fill = LIL) => el("rect", { x, y, width: w, height: 8, rx: 4, fill }, g);

  /* a blue postbox drawn around its centre line x, shared with the title card */
  const postbox = (g, x, top, k = 1) => {
    const w = 90 * k, base = top + 336 * k, d = `M${x - w} ${base} V${top + w} A${w} ${w} 0 0 1 ${x + w} ${top + w} V${base} Z`;
    el("path", { d, fill: LIL, transform: `translate(${10 * k} ${10 * k})` }, g);
    el("path", { d, fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("rect", { x: x - w - 10 * k, y: top + 70 * k, width: 2 * w + 20 * k, height: 22 * k, rx: 8 * k, fill: BLUE, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: x - 50 * k, y: top + 112 * k, width: 100 * k, height: 14 * k, rx: 7 * k, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: x - w - 16 * k, y: base - 4 * k, width: 2 * w + 32 * k, height: 24 * k, rx: 8 * k, fill: BLUE, stroke: INK, "stroke-width": 3 }, g);
    return { door: [x - 52 * k, top + 180 * k, 104 * k, 96 * k] };
  };
  const envelope = (g, w, h, label, size) => {
    el("rect", { x: -w / 2 + 8, y: -h / 2 + 8, width: w, height: h, rx: 12, fill: LIL }, g);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("path", { d: `M${-w / 2 + 10} ${-h / 2 + 10} L0 ${-h * 0.03} L${w / 2 - 10} ${-h / 2 + 10}`, fill: "none", stroke: INK, "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return label ? txt(g, 0, h / 2 - 24, label, { "text-anchor": "middle", "font-size": size, "font-weight": 700 }) : null;
  };
  const tick = (g, x, y, r) => {
    el("circle", { cx: x, cy: y, r, fill: MINT, stroke: INK, "stroke-width": 3 }, g);
    return el("path", { d: `M${x - r * 0.42} ${y + r * 0.02} L${x - r * 0.1} ${y + r * 0.34} L${x + r * 0.46} ${y - r * 0.3}`, fill: "none", stroke: INK, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": 1 }, g);
  };

  const SC = {};

  /* ---- 1. a desk calendar lights up its five days ---- */
  SC.calendar = {
    dur: 9, still: 9, reset: 1.6,
    build(svg, api) {
      const DAYS = [["Mon", "30 Nov"], ["Tue", "1 Dec"], ["Wed", "2 Dec"], ["Thu", "3 Dec"], ["Fri", "4 Dec"]];
      const B = { x: 70, y: 200, w: 660, h: 280 }, TY = 264, TH = 170, TW = 112, defs = el("defs", {}, svg);
      const cal = el("g", {}, svg), hit = el("g", {}, cal);
      ring(hit, { x: B.x - 20, y: B.y - 32, width: B.w + 40, height: B.h + 70, rx: 34 });
      pad(hit, { x: B.x - 20, y: B.y - 32, width: B.w + 40, height: B.h + 70, rx: 34 });
      el("rect", { x: B.x + 10, y: B.y + 10, width: B.w, height: B.h, rx: 26, fill: LIL }, hit);
      [150, 590].forEach((x) => el("rect", { x, y: B.y + B.h - 12, width: 60, height: 30, rx: 8, fill: YEL, stroke: INK, "stroke-width": 3 }, hit));
      el("rect", { x: B.x, y: B.y, width: B.w, height: B.h, rx: 26, fill: YEL, stroke: INK, "stroke-width": 3 }, hit);
      for (let i = 0; i < 7; i++) el("rect", { x: 123 + i * 90, y: 184, width: 14, height: 36, rx: 7, fill: "#fff", stroke: INK, "stroke-width": 3 }, hit);
      const tiles = DAYS.map(([d, n], i) => {
        const x = 90 + i * (TW + 15), id = `mgclip${++uid}`, g = el("g", {}, hit);
        el("rect", { x, y: TY, width: TW, height: TH, rx: 16 }, el("clipPath", { id }, defs));
        el("rect", { x, y: TY, width: TW, height: TH, rx: 16, fill: BLUE }, g);
        const mint = el("rect", { x, y: TY + TH, width: TW, height: 0, fill: MINT, "clip-path": `url(#${id})` }, g);
        el("rect", { x, y: TY, width: TW, height: TH, rx: 16, fill: "none", stroke: INK, "stroke-width": 3 }, g);
        txt(g, x + TW / 2, TY + 72, d, { "text-anchor": "middle", "font-size": 36, "font-weight": 700 });
        mono(g, x + TW / 2, TY + 124, n, 24, { "text-anchor": "middle" });
        return { g, mint, cx: x + TW / 2 };
      });
      button(hit, "Desk calendar, Mon 30 Nov to Fri 4 Dec: turn the tiles blue again and light them up once more", () => api.reset());
      const tag = el("g", {}, svg);
      el("path", { d: "M330 154 L310 190 M470 154 L490 190", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, tag);
      el("rect", { x: 208, y: 98, width: 400, height: 64, rx: 18, fill: LIL }, tag);
      el("rect", { x: 200, y: 90, width: 400, height: 64, rx: 18, fill: SOFT, stroke: INK, "stroke-width": 3 }, tag);
      txt(tag, 400, 133, "Las Vegas and online", { "text-anchor": "middle", "font-size": 30, "font-weight": 700 });
      return (t) => {
        const e = oc(seg(t, 0, 0.7)), sq = bump(t, 5.75, 6.15);
        about(cal, 400, 510, 1, 0, 60 * (1 - e), 0, 1 - 0.035 * sq); show(cal, seg(t, 0, 0.3));
        tiles.forEach((T, i) => {
          const a = 0.4 + i * 0.09, k = seg(t, a, a + 0.5), w = 2 + i * 0.8, f = oc(seg(t, w, w + 0.45));
          const pop = (i === 4 ? 0.16 : 0.08) * bump(t, w, w + 0.5);
          about(T.g, T.cx, TY + TH / 2, (0.6 + 0.4 * ob(k)) * (1 + pop)); show(T.g, seg(t, a, a + 0.12));
          T.mint.setAttribute("y", TY + TH * (1 - f)); T.mint.setAttribute("height", TH * f);
        });
        const d = seg(t, 6.2, 7), s = seg(t, 6.7, 7.8);
        about(tag, 400, 90, 1, 0, -200 * (1 - ob(d)), 3 * Math.sin(s * Math.PI * 3) * (1 - s)); show(tag, seg(t, 6.2, 6.35));
      };
    },
  };

  /* ---- 2. a newspaper folds into a small digest card ---- */
  SC.newspaper = {
    dur: 9, still: 9, reset: 1.2,
    build(svg, api) {
      const X = 90, Y = 120, PW = 310, PH = 360, SP = 400, MID = 300, QX = 245, QY = 210, CS = 1.05;
      const root = el("g", {}, svg), hit = el("g", {}, root);
      pad(hit, { x: 70, y: 100, width: 660, height: 400, rx: 24 });
      const pap = el("g", {}, hit), fr = ring(pap, { rx: 22 }), shadow = el("rect", { rx: 14, fill: LIL }, pap);
      const right = el("g", {}, pap);
      el("path", { d: rr(SP, Y, PW, PH, [0, 12, 12, 0]), fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, right);
      const rc = el("g", {}, right);
      el("rect", { x: 418, y: 140, width: 274, height: 86, rx: 8, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, rc);
      [274, 250, 268, 210, 274, 240, 262, 180, 270, 150].forEach((w, j) => bar(rc, 418, 246 + j * 22, w));
      const lb = el("g", {}, pap);
      el("path", { d: rr(X, MID, PW, PH / 2, [0, 0, 0, 12]), fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, lb);
      const bc = el("g", {}, lb);
      el("rect", { x: 108, y: 318, width: 128, height: 86, rx: 8, fill: MINT, stroke: INK, "stroke-width": 2.5 }, bc);
      [130, 110, 126, 96, 120].forEach((w, j) => bar(bc, 252, 322 + j * 20, w));
      [274, 230].forEach((w, j) => bar(bc, 108, 426 + j * 22, w));
      const qw = el("g", {}, pap), front = el("g", {}, qw), back = el("g", {}, qw);
      el("path", { d: rr(X, Y, PW, PH / 2, [12, 0, 0, 0]), fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, front);
      const tc = el("g", {}, front);
      [170, 150, 166, 120].forEach((w, j) => bar(tc, 108, 210 + j * 20, w));
      el("rect", { x: 296, y: 206, width: 86, height: 74, rx: 8, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, tc);
      const head = el("g", {}, front);
      el("rect", { x: 108, y: 138, width: 274, height: 54, rx: 10, fill: SKY, stroke: INK, "stroke-width": 2.5 }, head);
      txt(head, QX, 177, "What's New", { "text-anchor": "middle", "font-size": 32, "font-weight": 700 });
      el("path", { d: rr(X, Y, PW, PH / 2, [16, 16, 16, 16]), fill: YEL, stroke: INK, "stroke-width": 3 }, back);
      const label = txt(back, QX, 230, "your digest", { "text-anchor": "middle", "font-size": 40, "font-weight": 700 });
      const pin = el("g", {}, root);
      el("path", { d: "M400 217 V230", stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round" }, pin);
      el("circle", { cx: 400, cy: 207, r: 18, fill: LIL, stroke: INK, "stroke-width": 3 }, pin);
      el("circle", { cx: 394, cy: 201, r: 5, fill: "#fff" }, pin);
      button(hit, "Digest card: unfold the newspaper so it can fold again", () => api.reset());
      const box = (n, x, y, w, h) => { n.setAttribute("x", x); n.setAttribute("y", y); n.setAttribute("width", Math.max(0, w)); n.setAttribute("height", Math.max(0, h)); };
      return (t) => {
        const e = oc(seg(t, 0, 0.7));
        about(root, 400, 300, 0.96 + 0.04 * e, 0, 50 * (1 - e)); show(root, seg(t, 0, 0.3));
        [rc, bc, tc].forEach((n, i) => { const k = oc(seg(t, 0.35 + i * 0.08, 0.8 + i * 0.08)); show(n, k); n.setAttribute("transform", `translate(0 ${14 * (1 - k)})`); });
        const hk = seg(t, 0.6, 1.1); about(head, QX, 165, 0.7 + 0.3 * ob(hk)); show(head, seg(t, 0.6, 0.72));
        const k1 = seg(t, 1.5, 2.4), k2 = seg(t, 2.8, 3.7), sx = 1 - io(k1), sy = 1 - io(k2);
        about(right, SP, MID, sx, 0, 0, 0, 1); show(right, k1 < 1 ? 1 : 0);
        about(lb, SP, MID, 1, 0, 0, 0, sy); show(lb, k2 < 1 ? 1 : 0);
        pap.setAttribute("transform", `translate(${(PW / 2) * (1 - sx)} ${(PH / 4) * (1 - sy)})`);
        const m = io(seg(t, 4, 5)), u = seg(t, 4.6, 5.3), fx = Math.abs(Math.cos(Math.PI * u));
        const s = (1 - (1 - CS) * m) * (1 + 0.05 * bump(t, 5.3, 5.6)), sq = 1 - 0.06 * bump(t, 6.1, 6.4);
        about(qw, QX, QY, s * fx, 0, 0, 0, s * sq);
        show(front, u < 0.5 ? 1 : 0); show(back, u < 0.5 ? 0 : 1);
        const lk = seg(t, 6.4, 7); about(label, QX, 216, 0.6 + 0.4 * ob(lk)); show(label, seg(t, 6.4, 6.55));
        let bx, by, bw, bh;
        if (m <= 0) { bx = X; by = Y; bw = PW * (1 + sx); bh = (PH / 2) * (1 + sy); }
        else { bw = PW * s * fx; bh = (PH / 2) * s * sq; bx = QX - bw / 2; by = QY - bh / 2; }
        box(shadow, bx + 10, by + 10, bw, bh); box(fr, bx - 16, by - 16, bw + 32, bh + 32);
        const pk = seg(t, 5.7, 6.3); pin.setAttribute("transform", `translate(0 ${-240 * (1 - ob(pk))})`); show(pin, seg(t, 5.7, 5.8));
      };
    },
  };

  /* ---- 3. five letters go into a postbox, one digest comes out ---- */
  SC.postbox = {
    dur: 10, still: 10, reset: 1.3,
    build(svg, api) {
      const NAMES = ["Agenda", "News", "Stack", "Cost", "Digest"], PX = 290, TOP = 150, SLOT = 281, EY = 400, id = `mgclip${++uid}`;
      el("rect", { x: 0, y: -400, width: 800, height: SLOT + 400 }, el("clipPath", { id }, el("defs", {}, svg)));
      const box = el("g", {}, svg), hit = el("g", {}, box);
      ring(hit, { x: 160, y: 138, width: 260, height: 418, rx: 30 });
      pad(hit, { x: 160, y: 138, width: 260, height: 418, rx: 30 });
      const { door: [dx, dy, dw, dh] } = postbox(hit, PX, TOP, 1.1);
      el("rect", { x: dx, y: dy, width: dw, height: dh, rx: 10, fill: "#fff", stroke: INK, "stroke-width": 3 }, hit);
      const door = el("g", {}, hit);
      el("rect", { x: dx, y: dy, width: dw, height: dh, rx: 10, fill: SKY, stroke: INK, "stroke-width": 3 }, door);
      el("circle", { cx: dx + dw - 16, cy: dy + dh / 2, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, door);
      button(hit, "Postbox: send the five letters in again", () => api.reset());
      const lay = el("g", { "clip-path": `url(#${id})` }, svg);
      const letters = NAMES.map((n, i) => {
        const g = el("g", {}, lay), inner = el("g", {}, g);
        el("rect", { x: -63, y: -40, width: 126, height: 80, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 3 }, inner);
        el("path", { d: "M-54 -31 L0 2 L54 -31", fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, inner);
        mono(inner, 0, 30, n, 20, { "text-anchor": "middle" });
        return { g, x: 124 + i * 138 };
      });
      const env = el("g", {}, svg), envIn = el("g", {}, env), label = envelope(envIn, 230, 140, "your digest", 30);
      const mark = el("g", {}, svg), tk = tick(mark, 735, EY, 32);
      return (t) => {
        const e = seg(t, 0, 0.7);
        let gulp = 0;
        letters.forEach((L, i) => {
          const a = 0.35 + i * 0.09, k = seg(t, a, a + 0.5), s0 = 1.5 + i * 0.85, m = io(seg(t, s0, s0 + 0.55)), d = seg(t, s0 + 0.55, s0 + 0.9);
          const x = L.x + (PX - L.x) * m, y = 96 + (247 - 96) * m - 150 * (1 - ob(k)) + 80 * d * d, sc = 1 - 0.26 * m;
          L.g.setAttribute("transform", `translate(${x} ${y}) rotate(${(L.x < PX ? -9 : L.x > PX ? 9 : 0) * bump(t, s0, s0 + 0.55)}) scale(${sc})`);
          show(L.g, seg(t, a, a + 0.1));
          gulp += bump(t, s0 + 0.75, s0 + 1.05);
        });
        about(box, PX, 545, 0.94 + 0.06 * ob(e), 0, 40 * (1 - oc(e)), 0, (0.94 + 0.06 * ob(e)) * (1 - 0.03 * gulp)); show(box, seg(t, 0, 0.25));
        const o = io(seg(t, 6, 6.35)) - io(seg(t, 7.2, 7.6));
        about(door, dx, dy + dh / 2, 1 - 0.85 * o, 0, 0, 0, 1);
        const v = seg(t, 6.2, 7.1), p = oc(v);
        env.setAttribute("transform", `translate(${PX + 275 * p} ${dy + dh / 2 + (EY - dy - dh / 2) * p}) rotate(${-12 * (1 - p)}) scale(${0.25 + 0.75 * ob(v)})`); show(env, seg(t, 6.2, 6.3));
        const tq = seg(t, 7.4, 7.9); about(mark, 735, EY, ob(tq)); show(mark, seg(t, 7.4, 7.5));
        tk.setAttribute("stroke-dashoffset", 1 - oc(seg(t, 7.6, 8)));
        const lk = seg(t, 7.9, 8.5); about(label, 0, 34, 0.6 + 0.4 * ob(lk)); show(label, seg(t, 7.9, 8.05));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 6, still: 6, reset: 0,
    build(svg) {
      const lines = ["AWS re:Invent 2026:", "Keep Up All Week With", "an AI Agent Team"].map((s, i) => txt(svg, 48, 92 + i * 56, s, { "font-size": 46, "font-weight": 700 }));
      const under = el("path", { d: "M50 228 H50", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round" }, svg);
      const sub = ["Read AWS's own news pages once a day", "and turn them into a short digest"].map((s, i) => txt(svg, 48, 274 + i * 28, s, { "font-size": 21, "font-weight": 500, fill: MUTE }));
      const chips = [["Mon 30 Nov to Fri 4 Dec, Las Vegas and online", 0], ["Developer Keynote: Mon 30 Nov, 7:30 PM PT", 1]].map(([s, kind], i) => {
        const y = 330 + i * 52, g = el("g", {}, svg);
        el("rect", { x: 48, y, width: 68 + s.length * 9.6, height: 40, rx: 20, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        if (kind === 0) {
          el("rect", { x: 62, y: y + 9, width: 24, height: 22, rx: 5, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
          el("path", { d: `M68 ${y + 6} V${y + 13} M80 ${y + 6} V${y + 13}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
        } else {
          el("circle", { cx: 74, cy: y + 20, r: 12, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
          el("path", { d: `M74 ${y + 13} V${y + 20} H80`, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        }
        mono(g, 98, y + 26, s, 16);
        return g;
      });
      const pb = el("g", {}, svg), { door: [hx, hy, hw, hh] } = postbox(pb, 690, 150, 0.55);
      el("rect", { x: hx, y: hy, width: hw, height: hh, rx: 7, fill: SKY, stroke: INK, "stroke-width": 3 }, pb);
      const env = el("g", {}, svg); envelope(env, 96, 60);
      const mark = el("g", {}, svg), tk = tick(mark, 742, 394, 20);
      return (t) => {
        lines.forEach((n, i) => { const k = seg(t, 0.1 + i * 0.1, 0.7 + i * 0.1); n.setAttribute("transform", `translate(0 ${24 * (1 - oc(k))})`); show(n, k * 1.6); });
        under.setAttribute("d", `M50 228 H${50 + 380 * io(seg(t, 0.6, 1.2))}`); show(under, seg(t, 0.6, 0.65));
        sub.forEach((n, i) => { const k = seg(t, 0.9 + i * 0.08, 1.4 + i * 0.08); n.setAttribute("transform", `translate(0 ${16 * (1 - oc(k))})`); show(n, k * 1.6); });
        chips.forEach((g, i) => { const k = seg(t, 1.2 + i * 0.1, 1.7 + i * 0.1); about(g, 48, 350 + i * 52, 0.7 + 0.3 * ob(k)); show(g, seg(t, 1.2 + i * 0.1, 1.3 + i * 0.1)); });
        const pk = seg(t, 0.4, 1); about(pb, 690, 345, 0.6 + 0.4 * ob(pk)); show(pb, seg(t, 0.4, 0.5));
        const v = seg(t, 1.5, 2.2), p = oc(v);
        env.setAttribute("transform", `translate(${690 + (636 - 690) * p} ${276 + (394 - 276) * p}) rotate(${-14 * (1 - p) - 4}) scale(${0.3 + 0.7 * ob(v)})`); show(env, seg(t, 1.5, 1.6));
        const q = seg(t, 2.1, 2.6); about(mark, 742, 394, ob(q)); show(mark, seg(t, 2.1, 2.2));
        tk.setAttribute("stroke-dashoffset", 1 - oc(seg(t, 2.3, 2.7)));
      };
    },
  };

  /* ---- player: plays once in view, holds the calm final frame; a tap rewinds and replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const REW = 1.0, WAIT = 0.4;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600, end = sc.still;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    const clock = () => performance.now() / 1000;
    let T = calm ? end : 0, raf = 0, seen = false, last = clock(), rew = null, wait = 0;
    let draw = () => {};
    const step = () => {
      const now = clock(), dt = Math.min(0.05, now - last); last = now;
      if (rew) { const u = seg(now, rew.at, rew.at + REW); T = rew.from + (sc.reset - rew.from) * io(u); if (u >= 1) { rew = null; T = sc.reset; wait = WAIT; } }
      else if (wait > 0) wait -= dt;
      else T = Math.min(end, T + dt);
      draw(T);
    };
    const busy = () => !calm && (rew || wait > 0 || T < end);
    const tick = () => { cancelAnimationFrame(raf); step(); if (seen && busy()) raf = requestAnimationFrame(tick); };
    const api = {
      reset: () => {
        if (calm) { T = T === end ? sc.reset : end; draw(T); return; }
        rew = { from: T, at: clock() }; last = clock(); tick();
      },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? end : fixed); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { last = clock(); tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    draw(T);
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
