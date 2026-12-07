/* Bright coded scenes for "Fortnite on Linux". Vanilla JS, no library.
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
  /* transform n about the point cx,cy: scale sx,sy, move by dx,dy, rotate r */
  const about = (n, cx, cy, sx = 1, sy = sx, dx = 0, dy = 0, r = 0) => n.setAttribute("transform", `translate(${cx + dx} ${cy + dy}) rotate(${r}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`);
  const show = (n, o) => n.setAttribute("opacity", cl(o));
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, a) => el(a.r ? "circle" : "rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 8", "stroke-linecap": "round", class: "mg-ring" }, a), g);
  const pad = (g, a) => el(a.r ? "circle" : "rect", Object.assign({ fill: "#fff", "fill-opacity": 0 }, a), g);
  /* a two way switch: its value eases from wherever it is toward 0 or 1, so a second tap replays it back smoothly */
  const flip = (api, len) => {
    let on = false, from = 0, at = -99;
    const v = () => (api.calm ? (on ? 1 : 0) : from + ((on ? 1 : 0) - from) * io(seg(api.now(), at, at + len)));
    return { v, on: () => on, set(x) { from = v(); on = x; at = api.now(); api.poke(len + 0.1); } };
  };

  const SC = {};

  /* ---- 1. a yellow key opens a soft white door onto a sky panel ---- */
  SC.keyhole = {
    dur: 9, still: 9,
    build(top, api) {
      const svg = el("g", { transform: "translate(-14 0)" }, top);
      const L = 240, R = 640, TOP = 70, BOT = 540, DW = R - L, KX = 296, KY = 320, OPEN = 0.3, NSS = { "vector-effect": "non-scaling-stroke" };
      el("rect", { x: 238, y: 68, width: 424, height: 472, fill: LIL }, svg);
      el("rect", { x: 228, y: 58, width: 424, height: 482, fill: "#fff", stroke: INK, "stroke-width": 3 }, svg);
      el("rect", { x: L, y: TOP, width: DW, height: BOT - TOP, fill: SKY, stroke: INK, "stroke-width": 3 }, svg);
      const cxT = (L + R - OPEN * DW) / 2;
      const words = [txt(svg, cxT, 206, "Fortnite", { "text-anchor": "middle", "font-size": 50, "font-weight": 700 }), txt(svg, cxT, 264, "on Linux", { "text-anchor": "middle", "font-size": 50, "font-weight": 700 })];
      const edge = el("rect", { y: TOP, height: BOT - TOP, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
      const door = el("g", {}, svg);
      el("rect", Object.assign({ x: L, y: TOP, width: DW, height: BOT - TOP, fill: SOFT, stroke: INK, "stroke-width": 3 }, NSS), door);
      el("rect", Object.assign({ x: L + 44, y: TOP + 40, width: DW - 88, height: 170, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, NSS), door);
      el("rect", Object.assign({ x: L + 44, y: KY + 56, width: DW - 88, height: BOT - KY - 96, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, NSS), door);
      const hole = el("path", { d: "M-8 12 A16 16 0 1 1 8 12 L13 40 H-13 Z", fill: LIL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, svg);
      el("path", { d: "M120 540 H760", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, svg);
      const burst = el("g", {}, svg);
      [-90, -45, 0, 45, 90].forEach((a) => { const r = (a * Math.PI) / 180; el("path", { d: `M${Math.cos(r) * 30} ${Math.sin(r) * 30} L${Math.cos(r) * 46} ${Math.sin(r) * 46}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, burst); });
      const tag = el("g", {}, svg);
      el("path", { d: "M0 0 V46", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, tag);
      el("rect", { x: -123, y: 51, width: 260, height: 92, rx: 16, fill: LIL }, tag);
      el("rect", { x: -130, y: 44, width: 260, height: 92, rx: 16, fill: MINT, stroke: INK, "stroke-width": 3 }, tag);
      el("circle", { cx: 0, cy: 58, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
      const tagT = el("g", {}, tag);
      mono(tagT, 0, 96, "enabled with a key", 21, { "text-anchor": "middle" });
      mono(tagT, 0, 123, "we recognize", 21, { "text-anchor": "middle" });
      const key = el("g", {}, svg);
      pad(key, { x: -258, y: -50, width: 276, height: 100, rx: 30 });
      el("rect", { x: -239, y: -31, width: 180, height: 76, rx: 24, fill: LIL }, key);
      el("path", { d: "M-56 8 V28 H-44 V20 H-32 V30 H-20 V8", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, key);
      el("rect", { x: -72, y: -10, width: 72, height: 20, rx: 6, fill: YEL, stroke: INK, "stroke-width": 3 }, key);
      el("rect", { x: -246, y: -38, width: 180, height: 76, rx: 24, fill: YEL, stroke: INK, "stroke-width": 3 }, key);
      mono(key, -156, 8, "Secure Boot", 22, { "text-anchor": "middle" });
      ring(key, { x: -258, y: -50, width: 276, height: 100, rx: 30 });
      /* tap: the key pulls out, then the door closes; tap again: the key goes back in, turns, and the door opens */
      let on = false, at = -99, fk = 0, fd = 0;
      const state = () => {
        const u = api.calm ? 9 : api.now() - at;
        if (on) return [fk + (1 - fk) * io(seg(u, 0, 0.45)), fd + (1 - fd) * io(seg(u, 0.3, 1.2)), 0];
        return [fk * (1 - io(seg(u, 0, 0.45))), fd * (1 - io(seg(u, 0.8, 1.7))), fk > 0.5 ? seg(u, 0.4, 0.8) : 0];
      };
      button(key, "Secure Boot key: tap to pull it out, tap again to put it back", () => { [fk, fd] = state(); on = !on; at = api.now(); api.poke(1.9); });
      return (t) => {
        const [ko, dc, rt] = state();
        const sT = 1 - (1 - OPEN) * io(seg(t, 3.6, 5.4)) - 0.035 * bump(t, 5.4, 6.0), s = sT + (1 - sT) * dc;
        const fx = R - s * DW, kh = R - s * (R - KX), th = 16 * (1 - s);
        door.setAttribute("transform", `translate(${R} 0) scale(${s} 1) translate(${-R} 0)`);
        hole.setAttribute("transform", `translate(${kh} ${KY}) scale(${0.45 + 0.55 * s} 1)`);
        edge.setAttribute("x", fx - th); edge.setAttribute("width", Math.max(0, th)); show(edge, th > 0.8 ? 1 : 0);
        words.forEach((n, i) => { const a = 4.5 + i * 0.1; show(n, seg(t, a, a + 0.15)); about(n, cxT, 190 + i * 58, 0.86 + 0.14 * ob(seg(t, a, a + 0.6))); });
        const slide = oc(seg(t, 0.9, 2.2)), turn = Math.max(bump(t, 2.5, 3.2), Math.sin(Math.PI * rt)), beat = 1 + 0.07 * bump(t, 3.1, 3.5);
        key.setAttribute("transform", `translate(${kh + 8 - 540 * (1 - slide) - 34 * ko} ${KY}) scale(${beat} ${beat * (1 - 0.8 * turn)})`);
        show(key, seg(t, 0.9, 1.05));
        const bk = seg(t, 3.0, 3.6);
        burst.setAttribute("transform", `translate(${kh} ${KY}) scale(${0.6 + 0.6 * oc(bk)})`); show(burst, Math.sin(Math.PI * bk));
        const tk = seg(t, 5.6, 6.2), sw = tk > 0 ? 7 * Math.sin((t - 5.6) * 5.5) * (1 - seg(t, 5.6, 7.4)) : 0;
        tag.setAttribute("transform", `translate(${kh} ${KY + 40}) rotate(${sw}) scale(1 ${Math.max(0.001, ob(tk))})`); show(tag, seg(t, 5.6, 5.75));
        show(tagT, seg(t, 6.2, 6.6)); tagT.setAttribute("transform", `translate(0 ${8 * (1 - oc(seg(t, 6.2, 6.7)))})`);
      };
    },
  };

  /* ---- 2. five sky books slide onto a shelf ---- */
  SC.bookshelf = {
    dur: 8, still: 8,
    build(svg, api) {
      const NAMES = ["Bazzite", "CachyOS", "Fedora", "Omarchy", "Ubuntu"], HS = [262, 238, 252, 272, 244], Y = 500, BW = 80, X0 = 139, GAP = 90, BE = X0 + 4 * GAP + BW + 6;
      const sign = el("g", {}, svg);
      el("path", { d: "M292 -6 V50 M508 -6 V50", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, sign);
      el("rect", { x: 228, y: 54, width: 360, height: 80, rx: 18, fill: LIL }, sign);
      el("rect", { x: 220, y: 46, width: 360, height: 80, rx: 18, fill: YEL, stroke: INK, "stroke-width": 3 }, sign);
      const signT = txt(sign, 400, 100, "tested so far", { "text-anchor": "middle", "font-size": 42, "font-weight": 700 });
      const shelf = el("g", {}, svg);
      [170, 630].forEach((x) => el("rect", { x: x - 16, y: Y + 14, width: 32, height: 52, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 3 }, shelf));
      el("rect", { x: 108, y: Y + 8, width: 600, height: 28, rx: 8, fill: LIL }, shelf);
      el("rect", { x: 100, y: Y, width: 600, height: 28, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 3 }, shelf);
      const bend = el("path", { d: `M${BE} ${Y} V${Y - 196} Q${BE} ${Y - 206} ${BE + 10} ${Y - 206} H${BE + 18} Q${BE + 28} ${Y - 206} ${BE + 28} ${Y - 196} V${Y - 26} H${BE + 78} V${Y} Z`, fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, svg);
      const shadows = el("g", {}, svg);
      let sel = -1;
      const books = NAMES.map((nm, i) => {
        const x = X0 + i * GAP, h = HS[i], cx = x + BW / 2;
        const sh = el("rect", { x: x + 7, y: Y - h + 7, width: BW, height: h - 7, rx: 8, fill: LIL }, shadows);
        const g = el("g", {}, svg);
        pad(g, { x: x - 6, y: Y - h - 6, width: BW + 12, height: h + 6 });
        el("rect", { x, y: Y - h, width: BW, height: h, rx: 8, fill: SKY, stroke: INK, "stroke-width": 3 }, g);
        el("path", { d: `M${x} ${Y - h + 24} H${x + BW} M${x} ${Y - 24} H${x + BW}`, stroke: INK, "stroke-width": 2.5 }, g);
        mono(g, cx, Y - h / 2, nm, 26, { "text-anchor": "middle", "dominant-baseline": "central", transform: `rotate(-90 ${cx} ${Y - h / 2})` });
        ring(g, { x: x - 8, y: Y - h - 8, width: BW + 16, height: h + 16, rx: 14 });
        const f = flip(api, 0.55);
        button(g, `${nm}: tap to tilt it out`, () => { const was = f.on(); books.forEach((b) => b.f.on() && b.f.set(false)); if (!was) { f.set(true); sel = i; } });
        return { g, sh, x, cx, f };
      });
      const call = el("g", {}, svg);
      el("rect", { x: -134, y: -19, width: 280, height: 50, rx: 25, fill: LIL }, call);
      el("path", { d: "M-11 20 L0 36 L11 20", fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, call);
      el("rect", { x: -140, y: -25, width: 280, height: 50, rx: 25, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, call);
      mono(call, 0, 8, "successfully tested", 22, { "text-anchor": "middle" });
      return (t) => {
        about(shelf, 100, Y, oc(seg(t, 0, 0.6)), 1); show(shelf, seg(t, 0, 0.08));
        const boff = 260 * (1 - ob(seg(t, 3.5, 4.2))), push = Math.min(0, boff);
        bend.setAttribute("transform", `translate(${boff} 0)`); show(bend, seg(t, 3.5, 3.6));
        books.forEach((b, i) => {
          const s0 = 0.7 + i * 0.5, k = b.f.v();
          const dx = (840 - b.x) * (1 - oc(seg(t, s0, s0 + 0.8))) + push * (0.3 + 0.14 * i), r = 3 * bump(t, s0 + 0.62, s0 + 1.0);
          about(b.g, b.cx, Y, 1, 1, dx, -22 * k, r - 6 * k); about(b.sh, b.cx, Y, 1, 1, dx, -22 * k, r - 6 * k);
          show(b.g, seg(t, s0, s0 + 0.08)); show(b.sh, seg(t, s0, s0 + 0.08));
        });
        const ck = sel >= 0 ? books[sel].f.v() : 0, ccx = sel >= 0 ? cl(books[sel].cx, 150, 650) : 400;
        call.setAttribute("transform", `translate(${ccx} ${163 + 12 * (1 - ck)}) scale(${0.7 + 0.3 * ob(ck)})`); show(call, ck * 1.6);
        const su = seg(t, 4.5, 5.3), sw = t > 5 ? 3.5 * Math.sin((t - 5) * 7) * (1 - seg(t, 5, 6.6)) : 0;
        about(sign, 400, 0, 1, 1, 0, -190 * (1 - ob(su)), sw); show(sign, seg(t, 4.5, 4.6));
        show(signT, seg(t, 5.3, 5.7)); signT.setAttribute("transform", `translate(0 ${8 * (1 - oc(seg(t, 5.3, 5.8)))})`);
      };
    },
  };

  /* ---- 3. a two lamp traffic light: blue stays on, lilac pulses and holds ---- */
  SC.trafficlight = {
    dur: 9, still: 9,
    build(svg, api) {
      const CX = 210, LY = [148, 306], COL = [BLUE, LIL], NAMES = ["Linux in beta", "Steam Deck"];
      const pole = el("rect", { x: 194, y: 390, width: 32, height: 240, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
      const card = el("g", {}, svg);
      el("path", { d: "M150 396 V442 M270 396 V442", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, card);
      el("rect", { x: 48, y: 446, width: 340, height: 74, rx: 16, fill: LIL }, card);
      el("rect", { x: 40, y: 438, width: 340, height: 74, rx: 16, fill: MINT, stroke: INK, "stroke-width": 3 }, card);
      mono(card, 210, 484, "Secure Boot features", 24, { "text-anchor": "middle" });
      const body = el("g", {}, svg);
      el("rect", { x: 130, y: 60, width: 180, height: 350, rx: 44, fill: LIL }, body);
      el("rect", { x: 120, y: 50, width: 180, height: 350, rx: 44, fill: SOFT, stroke: INK, "stroke-width": 3 }, body);
      const lamps = LY.map((y, i) => {
        const g = el("g", {}, body);
        if (i === 1) pad(g, { cx: CX, cy: y, r: 74 });
        const rays = [150, 180, 210, -30, 0, 30].map((a) => { const r = (a * Math.PI) / 180; return el("path", { d: `M${CX + Math.cos(r) * 68} ${y + Math.sin(r) * 68} L${CX + Math.cos(r) * 84} ${y + Math.sin(r) * 84}`, stroke: COL[i], "stroke-width": 6, "stroke-linecap": "round" }, g); });
        const lamp = el("g", {}, g);
        el("circle", { cx: CX, cy: y, r: 56, fill: "#fff", stroke: INK, "stroke-width": 3 }, lamp);
        const lit = el("g", {}, lamp);
        el("circle", { cx: CX, cy: y, r: 56, fill: COL[i], stroke: INK, "stroke-width": 3 }, lit);
        el("path", { d: `M${CX - 34} ${y - 12} A36 36 0 0 1 ${CX - 12} ${y - 34}`, stroke: "#fff", "stroke-width": 6, fill: "none", "stroke-linecap": "round" }, lit);
        if (i === 1) ring(g, { cx: CX, cy: y, r: 74 });
        const lab = el("g", {}, svg);
        el("path", { d: `M316 ${y} H330`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, lab);
        mono(lab, 340, y + 10, NAMES[i], 28);
        return { g, lamp, lit, rays, lab, y };
      });
      const f = flip(api, 0.6);
      button(lamps[1].g, "Steam Deck lamp: tap to show the card under it", () => f.set(!f.on()));
      const sign = el("g", {}, svg);
      el("rect", { x: 592, y: 520, width: 26, height: 100, fill: SOFT, stroke: INK, "stroke-width": 3 }, sign);
      el("rect", { x: 448, y: 404, width: 330, height: 128, rx: 20, fill: LIL }, sign);
      el("rect", { x: 440, y: 396, width: 330, height: 128, rx: 20, fill: YEL, stroke: INK, "stroke-width": 3 }, sign);
      const lines = [txt(sign, 605, 450, "The ball is in", { "text-anchor": "middle", "font-size": 36, "font-weight": 700 }), txt(sign, 605, 496, "Valve's court", { "text-anchor": "middle", "font-size": 36, "font-weight": 700 })];
      return (t) => {
        const bk = oc(seg(t, 0, 0.7));
        about(body, CX, 400, 1, 1, 0, 30 * (1 - bk)); show(body, seg(t, 0, 0.2));
        pole.setAttribute("transform", `translate(0 ${30 * (1 - oc(seg(t, 0.08, 0.78)))})`); show(pole, seg(t, 0.08, 0.3));
        const [A, B] = lamps;
        const a1 = seg(t, 1.0, 1.25); show(A.lit, a1);
        about(A.lamp, CX, A.y, 1 + 0.12 * bump(t, 1.0, 1.55));
        A.rays.forEach((r, j) => { const k = oc(seg(t, 1.15 + j * 0.07, 1.5 + j * 0.07)); show(r, k * 3); about(r, CX, A.y, 0.8 + 0.2 * k); });
        const p = 0.1 * bump(t, 3.0, 3.6) + 0.08 * bump(t, 3.6, 4.2) + 0.05 * bump(t, 4.2, 4.8);
        show(B.lit, seg(t, 3.0, 3.2) * (1 - 0.35 * bump(t, 3.5, 3.9) - 0.25 * bump(t, 4.1, 4.5)));
        about(B.lamp, CX, B.y, 1 + p);
        B.rays.forEach((r, j) => { const k = oc(seg(t, 3.1 + j * 0.07, 3.45 + j * 0.07)); show(r, k * 3); about(r, CX, B.y, 0.8 + 0.2 * k + p); });
        [[A, 1.6], [B, 3.4]].forEach(([L, a]) => { show(L.lab, seg(t, a, a + 0.2)); L.lab.setAttribute("transform", `translate(${-24 * (1 - oc(seg(t, a, a + 0.5)))} 0)`); });
        about(sign, 605, 600, 0.7 + 0.3 * ob(seg(t, 5.0, 5.7))); show(sign, seg(t, 5.0, 5.15));
        lines.forEach((n, j) => { const a = 5.7 + j * 0.1; show(n, seg(t, a, a + 0.3)); n.setAttribute("transform", `translate(0 ${8 * (1 - oc(seg(t, a, a + 0.5)))})`); });
        const ck = f.v();
        about(card, 210, 396, 0.92 + 0.08 * ob(ck), 0.92 + 0.08 * ob(ck), 0, -50 * (1 - ck)); show(card, ck * 1.5);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 2.4, still: 2.4,
    build(svg) {
      const title = txt(svg, 64, 138, "Fortnite on Linux", { "font-size": 74, "font-weight": 700 });
      const line = el("path", { d: "M66 170 H470", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round", "stroke-dasharray": "404 999" }, svg);
      const sub = el("g", {}, svg);
      txt(sub, 64, 228, "In beta since 2 Dec 2026, through Proton", { "font-size": 28, "font-weight": 500, fill: MUTE });
      txt(sub, 64, 266, "and the Epic Games Launcher", { "font-size": 28, "font-weight": 500, fill: MUTE });
      const fact = (y, w, icon, a, b) => {
        const g = el("g", {}, svg);
        el("rect", { x: 71, y: y + 7, width: w, height: 64, rx: 18, fill: LIL }, g);
        el("rect", { x: 64, y, width: w, height: 64, rx: 18, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
        icon(g, 102, y + 32);
        const tx = txt(g, 140, y + 40, "", { "font-family": MONO, "font-size": 21, "font-weight": 700 });
        el("tspan", {}, tx).textContent = a; el("tspan", { "font-weight": 500 }, tx).textContent = b;
        return g;
      };
      const keyIcon = (g, x, y) => {
        el("path", { d: `M${x + 6} ${y + 3} V${y + 11} H${x + 12} V${y + 3}`, fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
        el("rect", { x: x - 2, y: y - 4, width: 24, height: 8, rx: 3, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
        el("circle", { cx: x - 10, cy: y, r: 11, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
        el("circle", { cx: x - 13, cy: y, r: 3.5, fill: "#fff", stroke: INK, "stroke-width": 2 }, g);
      };
      const lampIcon = (g, x, y) => {
        el("rect", { x: x - 14, y: y - 24, width: 28, height: 48, rx: 9, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        el("circle", { cx: x, cy: y - 11, r: 7, fill: BLUE, stroke: INK, "stroke-width": 2 }, g);
        el("circle", { cx: x, cy: y + 11, r: 7, fill: LIL, stroke: INK, "stroke-width": 2 }, g);
      };
      const cards = [fact(318, 650, keyIcon, "Secure Boot:", " enabled with a key we recognize"), fact(404, 462, lampIcon, "Steam Deck:", " not supported yet")];
      const door = el("g", {}, svg);
      el("rect", { x: 780, y: 208, width: 128, height: 262, fill: LIL }, door);
      el("rect", { x: 772, y: 200, width: 128, height: 270, fill: "#fff", stroke: INK, "stroke-width": 3 }, door);
      el("rect", { x: 782, y: 210, width: 108, height: 260, fill: SKY, stroke: INK, "stroke-width": 2.5 }, door);
      el("rect", { x: 838, y: 210, width: 9, height: 260, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, door);
      el("rect", { x: 847, y: 210, width: 43, height: 260, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, door);
      el("path", { d: "M851 345 a6 6 0 1 1 6 0 l2 12 h-10 Z", fill: LIL, stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, door);
      el("rect", { x: 812, y: 336, width: 44, height: 8, rx: 3, fill: YEL, stroke: INK, "stroke-width": 2.5 }, door);
      el("circle", { cx: 806, cy: 340, r: 12, fill: YEL, stroke: INK, "stroke-width": 2.5 }, door);
      el("path", { d: "M740 470 H932", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, door);
      return (t) => {
        show(title, seg(t, 0, 0.25)); title.setAttribute("transform", `translate(0 ${16 * (1 - oc(seg(t, 0, 0.5)))})`);
        line.setAttribute("stroke-dashoffset", 404 * (1 - oc(seg(t, 0.3, 0.8))));
        show(sub, seg(t, 0.45, 0.7)); sub.setAttribute("transform", `translate(0 ${12 * (1 - oc(seg(t, 0.45, 0.9)))})`);
        cards.forEach((g, i) => { const a = 0.7 + i * 0.1; show(g, seg(t, a, a + 0.15)); about(g, 64, 360 + i * 86, 1, 1, -20 * (1 - ob(seg(t, a, a + 0.55)))); });
        show(door, seg(t, 0.9, 1.1)); about(door, 836, 470, 0.9 + 0.1 * ob(seg(t, 0.9, 1.5)));
      };
    },
  };

  /* ---- player: plays once in view, holds the calm final frame; taps animate on top of it ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600, end = sc.still;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    const clock = () => performance.now() / 1000;
    let T = calm ? end : 0, raf = 0, seen = false, last = clock(), until = 0;
    let draw = () => {};
    const step = () => { const now = clock(), dt = Math.min(0.05, now - last); last = now; if (!calm) T = Math.min(end, T + dt); draw(T); };
    const busy = () => !calm && (T < end || clock() < until);
    const tick = () => { cancelAnimationFrame(raf); step(); if (seen && busy()) raf = requestAnimationFrame(tick); };
    const api = { calm, now: clock, poke: (s) => { until = Math.max(until, clock() + s); last = clock(); tick(); } };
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
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
