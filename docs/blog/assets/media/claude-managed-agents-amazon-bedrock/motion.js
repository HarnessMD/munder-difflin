/* Bright coded scenes for "Claude Managed Agents on Amazon Bedrock". Vanilla JS, no library.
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
  const lerp = (a, b, k) => a + (b - a) * k;
  const op = (n, v) => n.setAttribute("opacity", cl(v));
  let ids = 0;
  const uid = (p) => `mg-${p}-${++ids}`; // ids from a counter
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (p, x, y, w, h, r = 22) => el("rect", { x, y, width: w, height: h, rx: r, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 8", "stroke-linecap": "round", class: "mg-ring" }, p);
  const pad = (p, x, y, w, h) => el("rect", { x, y, width: w, height: h, fill: "#fff", "fill-opacity": 0 }, p);
  const enter = (n, k, dy = 24) => { n.setAttribute("transform", `translate(0 ${dy * (1 - k)})`); op(n, k); };
  const grow = (n, k, cx, cy, from = 0.8) => n.setAttribute("transform", `translate(${cx} ${cy}) scale(${lerp(from, 1, k)}) translate(${-cx} ${-cy})`);
  const pulse = (t, a, len) => Math.sin(Math.PI * seg(t, a, a + len));
  // distance a belt has run at speed 1, with eased start and stop
  const run = (t, a, b, r) => {
    if (t <= a) return 0;
    if (t < a + r) return (0.5 * (t - a) * (t - a)) / r;
    if (t < b - r) return r / 2 + (t - a - r);
    if (t < b) { const u = t - (b - r); return r / 2 + (b - a - 2 * r) + u - (0.5 * u * u) / r; }
    return b - a - r;
  };

  const SC = {};

  /* ---- 1. a conveyor belt carries agent, session and events into the Managed box ---- */
  SC.conveyorbelt = {
    dur: 8.5, still: 8.5, once: true,
    build(svg, api) {
      const BY = 196, X0 = 112, XE = 420, SPEED = 230, MOVE = (XE - X0) / SPEED, CW = 140, CH = 128;
      const WORDS = ["agent", "session", "events"], E = [1.3, 2.25, 3.2];
      const SLOT = [[592, 376, -4], [612, 416, 2.5], [632, 456, -1.5]];
      const leave = E.map((e) => e + 0.25 + MOVE), land = leave.map((l) => l + 0.5);
      const floor = el("path", { d: "M36 548 H764", stroke: SOFT, "stroke-width": 10, "stroke-linecap": "round" }, svg);

      const belt = el("g", {}, svg);
      pad(belt, 24, 150, 436, 404);
      ring(belt, 24, 182, 432, 72, 36);
      [96, 366].forEach((x) => el("rect", { x, y: 232, width: 18, height: 312, rx: 6, fill: BLUE, stroke: INK, "stroke-width": 3 }, belt));
      el("rect", { x: 40, y: BY, width: 400, height: 44, rx: 22, fill: BLUE, stroke: INK, "stroke-width": 3 }, belt);
      const marks = el("path", { d: `M70 ${BY + 9} H410`, stroke: SOFT, "stroke-width": 4, "stroke-linecap": "round", "stroke-dasharray": "12 20" }, belt);
      const rollers = [64, 135, 206, 277, 348, 416].map((x) => {
        const g = el("g", {}, belt);
        el("circle", { r: 10, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        el("path", { d: "M-5 0 H5", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
        return { g, x };
      });

      const GX = 612, GY = 316;
      const glow = el("g", {}, svg);
      const rays = [-158, -134, -112, -90, -68, -46, -22].map((a) => {
        const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
        const o = el("path", { stroke: INK, "stroke-width": 15, "stroke-linecap": "round", fill: "none" }, glow);
        const f = el("path", { stroke: SOFT, "stroke-width": 9.5, "stroke-linecap": "round", fill: "none" }, glow);
        return { o, f, c, s };
      });
      const back = el("g", {}, svg);
      el("rect", { x: 470, y: 290, width: 280, height: 92, rx: 12, fill: MINT, stroke: INK, "stroke-width": 3 }, back);
      el("rect", { x: 486, y: 300, width: 248, height: 64, rx: 9, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, back);
      const core = el("ellipse", { cx: 610, cy: 334, rx: 96, ry: 18, fill: "#fff" }, back);

      const cards = WORDS.map((w) => {
        const g = el("g", { "pointer-events": "none" }, svg);
        el("rect", { x: -CW / 2 + 6, y: -CH + 6, width: CW, height: CH, rx: 12, fill: LIL }, g);
        el("rect", { x: -CW / 2, y: -CH, width: CW, height: CH, rx: 12, fill: SKY, stroke: INK, "stroke-width": 3 }, g);
        txt(g, 0, -CH + 33, w, { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
        g.lines = el("path", { d: `M${-CW / 2 + 20} ${-CH + 58} H${CW / 2 - 20} M${-CW / 2 + 20} ${-CH + 78} H${CW / 2 - 50}`, stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round" }, g);
        return g;
      });

      const front = el("g", {}, svg);
      el("rect", { x: 470, y: 372, width: 280, height: 174, rx: 14, fill: MINT, stroke: INK, "stroke-width": 3 }, front);
      const lamp = el("g", {}, front);
      const beams = [-160, -125, -90, -55, -20].map((a) => {
        const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
        return { c, s, n: el("path", { d: `M${c * 26} ${13 + s * 26} L${c * 36} ${13 + s * 36}`, stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round" }, lamp) };
      });
      el("rect", { x: -24, y: 12, width: 48, height: 12, rx: 5, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, lamp);
      el("path", { d: "M-18 13 A18 18 0 0 1 18 13 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, lamp);
      el("path", { d: "M-10 6 A10 10 0 0 1 -3 -1", stroke: "#fff", "stroke-width": 4, fill: "none", "stroke-linecap": "round" }, lamp);
      const label = txt(front, 610, 508, "Managed", { "text-anchor": "middle", "font-size": 46, "font-weight": 700 });

      const cardAt = (i, t) => {
        const e = E[i], l = leave[i], L = land[i], [sx, sb, sr] = SLOT[i];
        if (t < e) return null;
        if (t < l) return { x: X0 + SPEED * Math.max(0, t - e - 0.25), y: BY, r: 0, s: lerp(0.6, 1, ob(seg(t, e, e + 0.32))), o: seg(t, e, e + 0.14) };
        if (t < L) { const u = seg(t, l, L); return { x: lerp(XE, sx, u), y: lerp(BY, sb, u * u) - 46 * Math.sin(Math.PI * u), r: lerp(0, sr, u) + 14 * Math.sin(Math.PI * u), s: 1, o: 1 }; }
        const d = seg(t, L, L + 0.3);
        return { x: sx, y: sb + 9 * Math.sin(Math.PI * d) * (1 - d), r: sr, s: 1, o: 1 };
      };
      const glowAt = (t) => land.reduce((a, L) => a + ob(seg(t, L, L + 0.45)), 0) / 3;

      let tapAt = -99, from = 0, last = 0, carry = 0;
      button(belt, "Conveyor belt: send the agent, session and events cards through again", () => {
        if (api.calm) return;
        carry += run(last, 1.45, 4.95, 0.3) * SPEED; from = last; tapAt = api.now(); api.seek(0.9);
      });
      return (t, now) => {
        last = t;
        const dt = now - tapAt, q = dt >= 0 && dt < 0.4 ? io(dt / 0.4) : -1, tt = q >= 0 ? from : t;
        op(floor, seg(t, 0, 0.3));
        enter(belt, oc(seg(t, 0.08, 0.5)), 30);
        const kb = ob(seg(t, 0.2, 0.62));
        [glow, back, front].forEach((n) => { grow(n, kb, 610, 546); op(n, seg(t, 0.2, 0.32)); });
        const D = carry + run(t, 1.45, 4.95, 0.3) * SPEED;
        marks.setAttribute("stroke-dashoffset", -D);
        rollers.forEach((r) => r.g.setAttribute("transform", `translate(${r.x} 223) rotate(${(D / 10) * 57.3})`));
        cards.forEach((g, i) => {
          const c = cardAt(i, tt);
          if (!c) { op(g, 0); return; }
          tf(g, c.x, c.y + (q >= 0 ? 40 * q : 0), c.s, c.r); op(g, c.o * (q >= 0 ? 1 - q : 1));
          op(g.lines, 1 - seg(tt, leave[i], leave[i] + 0.3));
        });
        const k = glowAt(tt) * (q >= 0 ? 1 - q : 1);
        rays.forEach((r) => {
          const d = `M${GX + r.c * 116} ${GY + r.s * 116} L${GX + r.c * (116 + 50 * k)} ${GY + r.s * (116 + 50 * k)}`;
          r.o.setAttribute("d", d); r.f.setAttribute("d", d); op(r.o, k > 0.02 ? 1 : 0); op(r.f, k > 0.02 ? 1 : 0);
        });
        op(core, k);
        const kl = ob(seg(t, 0.38, 0.7)), blink = Math.max(...land.map((L) => pulse(t, L, 0.42)));
        lamp.setAttribute("transform", `translate(610 ${413 - 30 * (1 - kl)}) scale(${1 + 0.3 * blink}) translate(0 -13)`);
        op(lamp, seg(t, 0.38, 0.48));
        beams.forEach((b) => { b.n.setAttribute("transform", `translate(${b.c * 5 * blink} ${b.s * 5 * blink})`); op(b.n, blink); });
        const kt = ob(seg(t, 0.52, 0.86));
        label.setAttribute("transform", `translate(610 492) scale(${lerp(1.35, 1, kt)}) translate(-610 -492)`); op(label, seg(t, 0.52, 0.62));
      };
    },
  };

  /* ---- 2. a control tower lights 14 windows, then a banner unrolls ---- */
  SC.controltower = {
    dur: 8.5, still: 8.5, once: true,
    build(svg, api) {
      const lightAt = (i) => 1.5 + 0.28 * i;
      const ground = el("path", { d: "M130 478 H670", stroke: SOFT, "stroke-width": 10, "stroke-linecap": "round" }, svg);
      const tower = el("g", {}, svg);
      pad(tower, 286, 36, 228, 452);
      ring(tower, 286, 36, 228, 452, 26);
      const shaft = el("g", {}, tower);
      el("path", { d: "M364 212 H460 L474 478 H350 Z", fill: SOFT }, shaft);
      el("path", { d: "M352 200 H448 L462 468 H338 Z", fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, shaft);
      el("rect", { x: 316, y: 458, width: 168, height: 18, rx: 7, fill: SOFT, stroke: INK, "stroke-width": 3 }, shaft);
      const cab = el("g", {}, tower);
      el("path", { d: "M400 98 V66", stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, cab);
      el("circle", { cx: 400, cy: 60, r: 8, fill: MINT, stroke: INK, "stroke-width": 2.5 }, cab);
      el("path", { d: "M312 116 H488 L468 192 H332 Z", fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, cab);
      el("path", { d: "M342 132 L336 174", stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round" }, cab);
      el("rect", { x: 338, y: 186, width: 124, height: 18, rx: 6, fill: BLUE, stroke: INK, "stroke-width": 3 }, cab);
      el("rect", { x: 300, y: 96, width: 200, height: 24, rx: 10, fill: BLUE, stroke: INK, "stroke-width": 3 }, cab);
      const wins = Array.from({ length: 14 }, (_, i) => {
        const row = 6 - Math.floor(i / 2), g = el("g", {}, tower);
        const r = el("rect", { x: -14, y: -11, width: 28, height: 22, rx: 4, fill: LIL, stroke: INK, "stroke-width": 2.5 }, g);
        return { g, r, i, row, x: i % 2 ? 422 : 378, y: 225 + row * 35 };
      });

      const ban = el("g", {}, svg);
      const tails = [-1, 1].map((s) => {
        const g = el("g", {}, ban), x = 400 + s * 192;
        el("path", { d: `M${x} 512 H${x + s * 56} L${x + s * 36} 539 L${x + s * 56} 566 H${x} Z`, fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        el("path", { d: `M${x - s * 16} 552 H${x} V566 Z`, fill: LIL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
        return { g, s };
      });
      const band = el("rect", { y: 496, height: 56, rx: 8, fill: SKY, stroke: INK, "stroke-width": 3 }, ban);
      const rolls = [-1, 1].map((s) => ({ s, n: el("rect", { y: 490, width: 20, height: 68, rx: 10, fill: SKY, stroke: INK, "stroke-width": 3 }, ban) }));
      const label = txt(ban, 400, 535, "14 AWS Regions", { "text-anchor": "middle", "font-family": MONO, "font-size": 30, "font-weight": 700 });
      const kBand = (t) => ob(seg(t, 5.5, 6.3)), kTail = (t) => oc(seg(t, 6.15, 6.55)), kText = (t) => oc(seg(t, 6.35, 6.8));
      const drawBan = (k, kt, kl) => {
        const w = 384 * Math.max(0, k);
        band.setAttribute("x", 400 - w / 2); band.setAttribute("width", w); op(band, k > 0.01 ? 1 : 0);
        rolls.forEach(({ s, n }) => { n.setAttribute("x", 400 + (s * w) / 2 - 10); op(n, k > 0.01 ? 1 - seg(kt, 0, 0.5) : 0); });
        tails.forEach(({ g, s }) => { g.setAttribute("transform", `translate(${-s * 60 * (1 - kt)} 0)`); op(g, seg(kt, 0, 0.3)); });
        label.setAttribute("transform", `translate(0 ${14 * (1 - kl)})`); op(label, kl);
      };

      let tapAt = -99, from = 0, last = 0;
      button(tower, "Control tower: switch the 14 windows off and light them again", () => {
        if (api.calm) return;
        from = last; tapAt = api.now(); api.seek(1.05);
      });
      return (t, now) => {
        last = t;
        const dt = now - tapAt, q = dt >= 0 && dt < 0.45 ? dt / 0.45 : -1;
        op(ground, seg(t, 0, 0.3));
        enter(shaft, oc(seg(t, 0.08, 0.5)), 40);
        cab.setAttribute("transform", `translate(0 ${-50 * (1 - ob(seg(t, 0.2, 0.62)))})`); op(cab, seg(t, 0.2, 0.3));
        wins.forEach((w) => {
          const rs = 0.35 + (6 - w.row) * 0.07, kin = ob(seg(t, rs, rs + 0.26));
          let on = t >= lightAt(w.i), u = seg(t, lightAt(w.i), lightAt(w.i) + 0.3);
          if (q >= 0) { on = from >= lightAt(w.i) && dt < 0.025 * (13 - w.i) + 0.02; u = 0; }
          w.r.setAttribute("fill", on ? YEL : LIL);
          tf(w.g, w.x, w.y, Math.max(0, kin) * (1 + 0.32 * Math.sin(Math.PI * u)));
        });
        if (q >= 0) { const f = 1 - io(seg(dt, 0, 0.32)); drawBan(kBand(from) * f, kTail(from) * (1 - seg(dt, 0, 0.15)), kText(from) * (1 - seg(dt, 0, 0.12))); }
        else drawBan(kBand(t), kTail(t), kText(t));
      };
    },
  };

  /* ---- 3. a hotel bell rings and the counter prints a receipt ---- */
  SC.hotelbell = {
    dur: 8, still: 8, once: true,
    build(svg, api) {
      const RING = 1.2, P0 = 1.6, P1 = 3.7, RT = 328, RL = 200;
      const cid = uid("receipt");
      const cp = el("clipPath", { id: cid }, el("defs", {}, svg));
      el("rect", { x: 0, y: RT, width: 800, height: 600 - RT }, cp);
      const floor = el("path", { d: "M40 550 H760", stroke: SOFT, "stroke-width": 10, "stroke-linecap": "round" }, svg);
      const counter = el("g", {}, svg);
      el("rect", { x: 112, y: 300, width: 600, height: 250, rx: 12, fill: SOFT }, counter);
      el("rect", { x: 100, y: 286, width: 600, height: 254, rx: 12, fill: BLUE, stroke: INK, "stroke-width": 3 }, counter);
      el("rect", { x: 76, y: 262, width: 648, height: 28, rx: 12, fill: BLUE, stroke: INK, "stroke-width": 3 }, counter);

      const wrap = el("g", { "clip-path": `url(#${cid})` }, svg);
      const rc = el("g", {}, wrap);
      let d = `M275 ${RT - 4} H525 V${RT + RL - 10}`;
      for (let k = 0; k < 10; k++) d += ` L${525 - 25 * k - 12.5} ${RT + RL} L${525 - 25 * (k + 1)} ${RT + RL - 10}`;
      d += " Z";
      el("path", { d, fill: LIL, transform: "translate(7 7)" }, rc);
      el("path", { d, fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, rc);
      el("path", { d: `M302 ${RT + 40} H498 M302 ${RT + 152} H498`, stroke: LIL, "stroke-width": 4, "stroke-linecap": "round" }, rc);
      txt(rc, 400, RT + 88, "no additional", { "text-anchor": "middle", "font-family": MONO, "font-size": 26, "font-weight": 700 });
      txt(rc, 400, RT + 124, "charge", { "text-anchor": "middle", "font-family": MONO, "font-size": 26, "font-weight": 700 });

      const slot = el("g", {}, svg);
      el("rect", { x: 255, y: 316, width: 290, height: 24, rx: 12, fill: LIL, stroke: INK, "stroke-width": 3 }, slot);
      el("path", { d: "M280 328 H520", stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, slot);

      const bell = el("g", {}, svg);
      pad(bell, 304, 128, 192, 142);
      ring(bell, 304, 128, 192, 142, 24);
      const drop = el("g", {}, bell), wob = el("g", {}, drop);
      el("rect", { x: 318, y: 248, width: 164, height: 16, rx: 8, fill: YEL, stroke: INK, "stroke-width": 3 }, wob);
      const plunger = el("g", {}, wob);
      el("rect", { x: 394, y: 170, width: 12, height: 22, rx: 3, fill: YEL, stroke: INK, "stroke-width": 2.5 }, plunger);
      el("ellipse", { cx: 400, cy: 168, rx: 18, ry: 8, fill: YEL, stroke: INK, "stroke-width": 3 }, plunger);
      el("path", { d: "M336 250 A64 64 0 0 1 464 250 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, wob);
      el("path", { d: "M358 232 A44 44 0 0 1 380 204", stroke: "#fff", "stroke-width": 7, fill: "none", "stroke-linecap": "round" }, wob);
      const waves = [];
      [-1, 1].forEach((s) => [0, 1, 2].forEach((j) => waves.push({ s, j, n: el("path", { d: `M${400 + s * (88 + 20 * j)} ${186 - 8 * j} q${s * 18} ${24 + 8 * j} 0 ${48 + 16 * j}`, stroke: INK, "stroke-width": 3.5, fill: "none", "stroke-linecap": "round", pathLength: 100, "stroke-dasharray": "100 100", "pointer-events": "none" }, svg) })));

      const tick = el("g", {}, svg);
      el("circle", { cx: 5, cy: 5, r: 34, fill: LIL }, tick);
      el("circle", { r: 34, fill: MINT, stroke: INK, "stroke-width": 3 }, tick);
      const tk = el("path", { d: "M-15 1 L-4 12 L16 -11", stroke: INK, "stroke-width": 5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": 50 }, tick);

      const len = (t) => RL * io(seg(t, P0, P1)), kTick = (t) => ob(seg(t, 3.9, 4.35)), kDraw = (t) => oc(seg(t, 4.1, 4.5));
      let tapAt = -99, from = 0, last = 0;
      button(bell, "Hotel bell: ring it and print the no additional charge receipt again", () => {
        if (api.calm) return;
        from = last; tapAt = api.now(); api.seek(RING - 0.02);
      });
      return (t, now) => {
        last = t;
        const dt = now - tapAt, q = dt >= 0 && dt < 0.42 ? io(dt / 0.42) : -1, tt = q >= 0 ? from : t;
        op(floor, seg(t, 0, 0.3));
        const kc = oc(seg(t, 0.06, 0.5));
        enter(counter, kc, 30);
        slot.setAttribute("transform", `translate(0 ${30 * (1 - kc)}) translate(400 328) scale(${Math.max(0.001, ob(seg(t, 0.24, 0.6)))} 1) translate(-400 -328)`); op(slot, seg(t, 0.24, 0.3));
        drop.setAttribute("transform", `translate(0 ${-80 * (1 - ob(seg(t, 0.36, 0.86)))})`); op(drop, seg(t, 0.36, 0.46));
        plunger.setAttribute("transform", `translate(0 ${7 * pulse(t, RING, 0.2)})`);
        const wu = seg(t, RING + 0.08, RING + 1.1), sq = pulse(t, RING + 0.06, 0.3);
        wob.setAttribute("transform", `translate(400 262) rotate(${7 * Math.sin(wu * Math.PI * 5) * (1 - wu) * (1 - wu)}) scale(${1 + 0.05 * sq} ${1 - 0.06 * sq}) translate(-400 -262)`);
        waves.forEach((w) => { const u = seg(t, RING + 0.1 + 0.08 * w.j, RING + 0.8 + 0.08 * w.j); w.n.setAttribute("transform", `translate(${w.s * 14 * oc(u)} 0)`); w.n.setAttribute("stroke-dashoffset", 100 - 200 * io(u)); op(w.n, u > 0.02 && u < 0.98 ? 1 : 0); });
        rc.setAttribute("transform", `translate(0 ${len(tt) - RL + (q >= 0 ? 80 * q : 0)})`); op(rc, q >= 0 ? 1 - q : 1);
        tf(tick, 592, 436, Math.max(0, kTick(tt) * (q >= 0 ? 1 - q : 1)));
        tk.setAttribute("stroke-dashoffset", 50 * (1 - kDraw(tt)));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 6, still: 6, once: true,
    build(svg) {
      const l1 = txt(svg, 56, 112, "Claude Managed Agents", { "font-size": 58, "font-weight": 700 });
      const l2 = txt(svg, 56, 180, "on Amazon Bedrock", { "font-size": 58, "font-weight": 700 });
      const w2 = l2.getComputedTextLength() || 540;
      const ul = el("path", { d: `M60 206 H${52 + w2}`, stroke: YEL, "stroke-width": 12, "stroke-linecap": "round", "stroke-dasharray": w2 + 20 }, svg);
      const sub = txt(svg, 56, 256, "AWS operates it, in preview", { "font-size": 26, "font-weight": 500, fill: MUTE });
      const chip = (y, s, fill) => {
        const g = el("g", {}, svg);
        const sh = el("rect", { x: 62, y: y + 6, height: 50, rx: 25, fill: LIL }, g);
        const b = el("rect", { x: 56, y, height: 50, rx: 25, fill, stroke: INK, "stroke-width": 3 }, g);
        const t = txt(g, 80, y + 33, s, { "font-family": MONO, "font-size": 22, "font-weight": 700 });
        const w = t.getComputedTextLength() + 48; sh.setAttribute("width", w); b.setAttribute("width", w);
        return { g, t, y };
      };
      const c1 = chip(288, "14 AWS Regions", SKY), c2 = chip(352, "No additional charge for Claude Managed Agents", MINT);

      const art = el("g", {}, svg), AX = 680;
      el("rect", { x: 610, y: 252, width: 140, height: 46, rx: 8, fill: MINT, stroke: INK, "stroke-width": 3 }, art);
      el("rect", { x: 620, y: 258, width: 120, height: 32, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, art);
      const cards = [[664, 300, -5], [680, 312, 2], [696, 324, -2]].map(([x, y, r]) => {
        const g = el("g", {}, art);
        el("rect", { x: -28, y: -64, width: 56, height: 64, rx: 7, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
        el("path", { d: "M-16 -50 H16 M-16 -38 H6", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round" }, g);
        return { g, x, y, r };
      });
      el("rect", { x: 610, y: 290, width: 140, height: 50, rx: 10, fill: MINT, stroke: INK, "stroke-width": 3 }, art);
      const lamp = el("g", {}, art);
      el("rect", { x: -15, y: 8, width: 30, height: 8, rx: 4, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, lamp);
      el("path", { d: "M-11 9 A11 11 0 0 1 11 9 Z", fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, lamp);
      return (t) => {
        enter(l1, oc(seg(t, 0.1, 0.55)), 26);
        enter(l2, oc(seg(t, 0.22, 0.67)), 26);
        ul.setAttribute("stroke-dashoffset", (w2 + 20) * (1 - io(seg(t, 0.6, 1.1))));
        enter(sub, oc(seg(t, 0.5, 0.95)), 18);
        [[c1, 0.8], [c2, 0.92]].forEach(([c, a]) => { grow(c.g, ob(seg(t, a, a + 0.4)), 56, c.y + 25, 0.85); op(c.g, seg(t, a, a + 0.12)); enter(c.t, oc(seg(t, a + 0.25, a + 0.55)), 10); });
        grow(art, ob(seg(t, 1.1, 1.5)), AX, 340); op(art, seg(t, 1.1, 1.22));
        cards.forEach((c, i) => { const k = ob(seg(t, 1.45 + 0.1 * i, 1.85 + 0.1 * i)); tf(c.g, c.x, c.y - 44 * (1 - k), 1, c.r); op(c.g, seg(t, 1.45 + 0.1 * i, 1.55 + 0.1 * i)); });
        lamp.setAttribute("transform", `translate(${AX} 300) scale(${ob(seg(t, 1.9, 2.25))})`);
      };
    },
  };

  /* ---- player: plays once when in view, holds the final frame, replays on the scene's one interaction ---- */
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
    const at = (now) => (sc.once ? cl(now + off, 0, sc.dur) : (((now + off) % sc.dur) + sc.dur) % sc.dur);
    const frame = () => { const now = clock(); draw(held ? sc.still : at(now), now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held && !(sc.once && clock() + off >= sc.dur)) raf = requestAnimationFrame(tick); };
    const api = { calm, now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && sc.once && !fig.dataset.ran) { fig.dataset.ran = 1; off = -clock(); }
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
