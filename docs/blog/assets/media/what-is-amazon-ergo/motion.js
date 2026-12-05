/* Bright coded scenes for "What is Amazon Ergo?". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88", WHITE = "#fff";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": 22, "font-weight": 700, "text-anchor": "middle" }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const pop = (x) => (x > 0 && x < 1 ? Math.sin(Math.PI * x) : 0);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  let uid = 0; const nid = (p) => `mg-${p}-${++uid}`; // a counter, never random
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, a) => el("rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 7", class: "mg-ring" }, a), g);
  // a luggage tag drawn from its top left corner: body, punched hole, centred mono label
  const tag = (p, w, h, fill, label, size = 23) => {
    const g = el("g", {}, p);
    el("path", { d: `M20 0 H${w - 12} Q${w} 0 ${w} 12 V${h - 12} Q${w} ${h} ${w - 12} ${h} H20 L0 ${h / 2} Z`, fill, stroke: INK, "stroke-width": 2.75, "stroke-linejoin": "round" }, g);
    el("circle", { cx: 20, cy: h / 2, r: 6, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, g);
    const t = label ? mono(g, 32 + (w - 32) / 2, h / 2 + size * 0.36, label, { "font-size": size }) : null;
    return { g, t };
  };

  const SC = {};

  /* ---- 1. a chocolate box: one token lights up eight of the cups ---- */
  SC.chocolatebox = {
    dur: 9, still: 9,
    build(svg, api) {
      const B = { x: 248, y: 196, w: 492, h: 244 };
      const SETS = [[3, 14, 29, 9, 20, 6, 25, 16], [1, 12, 23, 30, 7, 18, 27, 10], [5, 8, 19, 26, 15, 2, 21, 31], [0, 11, 22, 28, 13, 4, 24, 17]];
      const card = el("g", {}, svg);
      el("rect", { x: 36, y: 282, width: 172, height: 72, rx: 16, fill: SKY, stroke: INK, "stroke-width": 2.75 }, card);
      mono(card, 122, 326, "one token", { "font-size": 23 });
      const arrow = el("path", { d: "M216 318 H236 M228 310 L237 318 L228 326", stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      const box = el("g", {}, svg);
      ring(box, { x: B.x - 12, y: B.y - 12, width: B.w + 34, height: B.h + 34, rx: 32 });
      el("rect", { x: B.x + 10, y: B.y + 10, width: B.w, height: B.h, rx: 24, fill: LIL }, box);
      el("rect", { x: B.x, y: B.y, width: B.w, height: B.h, rx: 24, fill: SOFT, stroke: INK, "stroke-width": 3 }, box);
      el("rect", { x: B.x + 16, y: B.y + 14, width: B.w - 32, height: B.h - 28, rx: 14, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, box);
      const cups = Array.from({ length: 32 }, (_, j) => {
        const r = Math.floor(j / 8), c = j % 8, g = el("g", {}, box);
        const cup = el("rect", { x: -21, y: -21, width: 42, height: 42, rx: 11, fill: LIL, stroke: INK, "stroke-width": 2.5 }, g);
        const dim = el("rect", { x: -12, y: -12, width: 24, height: 24, rx: 7, fill: SOFT }, g);
        return { g, cup, dim, r, c, x: B.x + 57 + c * 54, y: B.y + 51 + r * 47.3 };
      });
      // the lid is redrawn each frame from its hinge on the top edge, so its outline stays crisp as it flips up
      const lid = el("g", {}, box);
      const lidR = el("rect", { x: B.x, width: B.w, fill: WHITE }, lid);
      const ribV = el("rect", { x: B.x + B.w / 2 - 18, width: 36, fill: LIL, stroke: INK, "stroke-width": 2.5 }, lid);
      const ribH = el("rect", { x: B.x, width: B.w, fill: LIL, stroke: INK, "stroke-width": 2.5 }, lid);
      const lidO = el("rect", { x: B.x, width: B.w, fill: "none", stroke: INK, "stroke-width": 3 }, lid);
      const tags = [[272, MINT, "1.1T total"], [504, BLUE, "55B active"]].map(([x, f, s]) => { const T = tag(svg, 214, 60, f, s); return Object.assign(T, { x, y: 474 }); });
      let tok = 0, prev = -1, t0 = null;
      button(box, "Chocolate box: tap to send the next token", () => { prev = tok; tok = (tok + 1) % SETS.length; t0 = api.now(); api.poke(); });
      return (t, now) => {
        const s = t0 === null ? -1 : api.calm ? 99 : now - t0;
        const e = oc(seg(t, 0, 0.6));
        box.setAttribute("opacity", e); tf(box, 0, 26 * (1 - e));
        const sy = 1 - 1.32 * ob(seg(t, 0.7, 1.6));
        const lh = B.h * Math.abs(sy), ly0 = sy >= 0 ? B.y : B.y - lh, rb = 36 * Math.abs(sy);
        [lidR, lidO].forEach((n) => { n.setAttribute("y", ly0); n.setAttribute("height", lh); n.setAttribute("rx", Math.min(24, lh / 2)); });
        ribV.setAttribute("y", ly0); ribV.setAttribute("height", lh); ribH.setAttribute("y", ly0 + lh / 2 - rb / 2); ribH.setAttribute("height", rb);
        // the sky card: slides in on the timeline, slides into the box and back on each tap
        if (s >= 0 && s < 0.35) { const k = oc(seg(s, 0, 0.35)); tf(card, 40 * k, 0); card.setAttribute("opacity", 1 - k); }
        else { const k = s >= 0 ? seg(s, 0.35, 0.85) : seg(t, 2.0, 2.6); tf(card, -240 * (1 - ob(k)), 0); card.setAttribute("opacity", cl(k * 3)); }
        arrow.setAttribute("opacity", oc(seg(t, 2.5, 2.8)));
        const vt = s >= 0 ? s - 0.9 + 2.9 : t, set = SETS[tok], old = s >= 0 && prev >= 0 ? SETS[prev] : [];
        cups.forEach((u, j) => {
          const k = seg(t, 1.0 + u.c * 0.07 + u.r * 0.05, 1.45 + u.c * 0.07 + u.r * 0.05);
          let sc = 0.5 + 0.5 * ob(k), lit = false;
          const i = set.indexOf(j), o = old.indexOf(j);
          if (i >= 0) { const a = 2.9 + i * 0.22; lit = vt >= a; sc += 0.16 * pop(seg(vt, a, a + 0.32)); }
          if (o >= 0) { const a = 0.1 + o * 0.05; lit = s < a; sc -= 0.1 * pop(seg(s, a - 0.05, a + 0.2)); }
          u.cup.setAttribute("fill", lit ? YEL : LIL); u.dim.setAttribute("fill", lit ? YEL : SOFT);
          tf(u.g, u.x, u.y, sc); u.g.setAttribute("opacity", cl(k * 4));
        });
        tags.forEach((T, i) => {
          const k = seg(t, 5.0 + i * 0.12, 5.5 + i * 0.12);
          tf(T.g, T.x, T.y - 50 * (1 - ob(k))); T.g.setAttribute("opacity", cl(k * 4));
          T.t.setAttribute("opacity", oc(seg(t, 5.45 + i * 0.12, 5.75 + i * 0.12)));
        });
        return s >= 0 && s < 3.2;
      };
    },
  };

  /* ---- 2. three test tubes fill to their DeepSWE scores ---- */
  SC.testtubes = {
    dur: 9, still: 9,
    build(svg, api) {
      const X = [200, 400, 600], TOP = 150, BOT = 462, HW = 34;
      const V = [77.9, 74.2, 71.3], NAMES = ["Kimi K3.1 Pro", "Ergo", "Opus 5.5"];
      const ly = (v) => BOT - ((BOT - TOP) * v) / 100;
      const rack = el("g", {}, svg);
      ring(rack, { x: 46, y: 118, width: 708, height: 396, rx: 26 });
      el("rect", { x: 46, y: 118, width: 708, height: 396, rx: 26, fill: WHITE, opacity: 0 }, rack); // the whole rack is the tap target
      [92, 686].forEach((x) => el("rect", { x, y: 282, width: 22, height: 196, rx: 6, fill: BLUE, stroke: INK, "stroke-width": 2.75 }, rack));
      el("rect", { x: 80, y: 280, width: 640, height: 26, rx: 9, fill: BLUE, stroke: INK, "stroke-width": 2.75 }, rack);
      const tubes = X.map((x, i) => {
        const g = el("g", {}, rack), id = nid("tube");
        const body = `M${x - HW} ${TOP} V${BOT - HW} A${HW} ${HW} 0 0 0 ${x + HW} ${BOT - HW} V${TOP}`;
        el("path", { d: `${body} Z`, id: `${id}-p` }, el("clipPath", { id }, g));
        el("path", { d: `${body} Z`, fill: WHITE }, g);
        el("rect", { x: x - HW + 10, y: TOP + 26, width: 8, height: 230, rx: 4, fill: SKY }, g);
        const liq = el("rect", { x: x - HW - 2, y: BOT, width: 2 * HW + 4, height: 0, fill: MINT, "clip-path": `url(#${id})` }, g);
        const men = el("path", { d: "", stroke: INK, "stroke-width": 2.5, fill: "none", "clip-path": `url(#${id})` }, g);
        for (let v = 10; v < 100; v += 10) el("path", { d: `M${x + HW - 14} ${ly(v)} H${x + HW}`, stroke: LIL, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
        el("path", { d: body, fill: "none", stroke: INK, "stroke-width": 2.75, "stroke-linejoin": "round" }, g);
        el("rect", { x: x - HW - 7, y: TOP - 10, width: 2 * HW + 14, height: 14, rx: 7, fill: WHITE, stroke: INK, "stroke-width": 2.75 }, g);
        const mark = el("g", {}, g);
        el("path", { d: `M${x + HW - 6} 0 H${x + HW + 14}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, mark);
        mono(mark, x + HW + 20, 8, V[i].toFixed(1), { "text-anchor": "start" });
        const name = mono(svg, x, 548, NAMES[i]);
        return { g, liq, men, mark, name, x };
      });
      el("rect", { x: 68, y: 478, width: 680, height: 30, rx: 10, fill: LIL }, rack);
      el("rect", { x: 60, y: 470, width: 680, height: 30, rx: 10, fill: BLUE, stroke: INK, "stroke-width": 2.75 }, rack);
      const T = tag(svg, 196, 58, YEL, "DeepSWE", 24);
      const fe = (x) => (x < 0.8 ? 1.03 * io(x / 0.8) : 1.03 - 0.03 * io((x - 0.8) / 0.2)); // a small slosh past the mark, then settle
      const F = (i, vt) => V[i] * fe(seg(vt, 1.6 + i * 1.45, 2.9 + i * 1.45));
      const M = (i, vt) => oc(seg(vt, 2.85 + i * 1.45, 3.2 + i * 1.45));
      let t0 = null; const cur = [0, 0, 0], curM = [0, 0, 0], snap = [0, 0, 0], snapM = [0, 0, 0];
      button(rack, "Test tube rack: tap to empty the tubes and fill them again", () => { for (let i = 0; i < 3; i++) { snap[i] = cur[i]; snapM[i] = curM[i]; } t0 = api.now(); api.poke(); });
      return (t, now) => {
        const s = t0 === null ? -1 : api.calm ? 99 : now - t0;
        const e = oc(seg(t, 0, 0.6));
        rack.setAttribute("opacity", e); tf(rack, 0, 24 * (1 - e));
        const tk = seg(t, 0.8, 1.35);
        tf(T.g, 302, 46 - 40 * (1 - ob(tk)), 1, -10 * (1 - ob(tk))); T.g.setAttribute("opacity", cl(tk * 4)); T.t.setAttribute("opacity", oc(seg(t, 1.2, 1.5)));
        tubes.forEach((u, i) => {
          const k = seg(t, 0.2 + i * 0.1, 0.7 + i * 0.1);
          tf(u.g, 0, -40 * (1 - ob(k))); u.g.setAttribute("opacity", cl(k * 4));
          u.name.setAttribute("opacity", oc(seg(t, 0.5 + i * 0.1, 0.9 + i * 0.1)));
          let lv, m;
          if (s >= 0 && s < 0.8) { lv = snap[i] * (1 - io(seg(s, 0.05 * i, 0.6 + 0.05 * i))); m = snapM[i] * (1 - seg(s, 0, 0.2)); }
          else { const vt = s >= 0 ? s + 0.7 : t; lv = F(i, vt); m = M(i, vt); }
          cur[i] = lv; curM[i] = m;
          const y = ly(lv);
          u.liq.setAttribute("y", y); u.liq.setAttribute("height", BOT - y + 2);
          u.men.setAttribute("d", lv > 0.5 ? `M${u.x - HW} ${y} Q${u.x} ${y + 7} ${u.x + HW} ${y}` : "");
          u.mark.setAttribute("transform", `translate(${-12 * (1 - m)} ${ly(V[i])})`); u.mark.setAttribute("opacity", m);
        });
        return s >= 0 && s < 5.6;
      };
    },
  };

  /* ---- 3. a vending machine: each button drops its own card ---- */
  SC.vendingmachine = {
    dur: 9, still: 9,
    build(svg, api) {
      const mach = el("g", {}, svg);
      el("rect", { x: 62, y: 46, width: 360, height: 520, rx: 28, fill: LIL }, mach);
      el("rect", { x: 50, y: 34, width: 360, height: 520, rx: 28, fill: SOFT, stroke: INK, "stroke-width": 3 }, mach);
      el("rect", { x: 74, y: 58, width: 312, height: 206, rx: 16, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, mach);
      el("rect", { x: 360, y: 74, width: 9, height: 64, rx: 4.5, fill: SKY }, mach);
      [152, 246].forEach((y) => el("rect", { x: 74, y, width: 312, height: 12, rx: 3, fill: SKY, stroke: INK, "stroke-width": 2.5 }, mach));
      el("rect", { x: 74, y: 462, width: 312, height: 70, rx: 14, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, mach);
      el("rect", { x: 92, y: 478, width: 276, height: 38, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, mach);
      const BTN = [["Amazon Bedrock", SKY, 288], ["Your own hardware", MINT, 370]];
      const btns = BTN.map(([label, fill, y], i) => {
        const g = el("g", {}, svg);
        ring(g, { x: 70, y: y - 9, width: 320, height: 86, rx: 43 });
        el("rect", { x: 80, y: y + 6, width: 300, height: 62, rx: 31, fill: LIL, stroke: INK, "stroke-width": 2.5 }, g);
        const face = el("g", {}, g);
        el("rect", { x: 80, y, width: 300, height: 62, rx: 31, fill, stroke: INK, "stroke-width": 2.75 }, face);
        const lab = mono(face, 230, y + 39, label, { "font-size": 21 });
        return { g, face, lab };
      });
      const CARD = [[YEL, "$1 input, $3 output", 92, 190], [LIL, "626 GB download", 186, 304]];
      const cards = CARD.map(([fill, label, sy, ry]) => {
        const g = el("g", {}, svg), inner = el("g", {}, g);
        el("rect", { x: 0, y: 0, width: 270, height: 60, rx: 12, fill, stroke: INK, "stroke-width": 2.75 }, inner);
        const lab = mono(inner, 135, 37, label, { "font-size": 20 });
        return { g, inner, lab, sy, ry };
      });
      // u is the time since this card started to fall
      const pose = (c, u) => {
        if (u < 0) return { x: 95, y: c.sy, s: 1, r: 0, text: 0 };
        const f = seg(u, 0, 0.45), g = seg(u, 0.6, 1.25), land = pop(seg(u, 0.45, 0.62));
        if (g <= 0) return { x: 95, y: c.sy + (466 - c.sy) * f * f, s: 1 - 0.04 * land, r: 4 * f * (1 - land), text: 0 };
        return { x: 95 + (442 - 95) * io(g), y: 466 + (c.ry - 466) * io(g) - 60 * Math.sin(Math.PI * g), s: 1 + 0.1 * ob(g), r: -3 * Math.sin(Math.PI * g), text: oc(seg(u, 1.2, 1.5)) };
      };
      const press = (p) => (p < 0 ? 0 : p < 0.1 ? oc(p / 0.1) : 1 - oc(seg(p, 0.1, 0.35)));
      const D = [2.0, 4.3], t0 = [null, null], lastU = [-1, -1];
      btns.forEach((b, i) => button(b.g, `${BTN[i][0]} button: tap to drop its card`, () => { t0[i] = api.now(); api.poke(); }));
      return (t, now) => {
        const e = oc(seg(t, 0, 0.6));
        mach.setAttribute("opacity", e); tf(mach, 0, 26 * (1 - e));
        let busy = false;
        cards.forEach((c, i) => {
          const s = t0[i] === null ? -1 : api.calm ? 99 : now - t0[i];
          const k = seg(t, 0.45 + i * 0.1, 0.95 + i * 0.1), b = btns[i];
          const bk = seg(t, 0.65 + i * 0.1, 1.15 + i * 0.1);
          b.g.setAttribute("opacity", cl(bk * 4)); b.g.setAttribute("transform", `translate(0 ${30 * (1 - ob(bk))})`);
          b.lab.setAttribute("opacity", oc(seg(t, 0.9 + i * 0.1, 1.2 + i * 0.1)));
          let u, op = cl(k * 4), p;
          if (s >= 0 && s < 0.3) { u = lastU[i]; op = 1 - seg(s, 0, 0.3); p = -1; }
          else if (s >= 0) { u = s - 0.95; op = u < 0 ? seg(s, 0.3, 0.55) : 1; p = s - 0.65; lastU[i] = u; }
          else { u = t - D[i]; p = t - D[i] + 0.3; lastU[i] = u; }
          if (s >= 0 && s < 2.7) busy = true;
          if (u >= 0 && u < 1.3 && svg.lastChild !== c.g) svg.appendChild(c.g); // a falling card passes in front
          const q = pose(c, u), lift = u < 0 && s < 0 ? -30 * (1 - ob(k)) : 0;
          c.g.setAttribute("transform", `translate(${q.x} ${q.y + lift}) rotate(${q.r} 135 30) scale(${q.s})`);
          c.g.setAttribute("opacity", op);
          c.lab.setAttribute("opacity", q.text); c.lab.setAttribute("transform", `translate(0 ${-8 * (1 - q.text)})`);
          b.face.setAttribute("transform", `translate(0 ${5 * press(p)})`);
        });
        return busy;
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 6, still: 6,
    build(svg) {
      const t1 = txt(svg, 64, 150, "What is", { "font-size": 72, "font-weight": 700 });
      const ul = el("path", { d: "M68 262 H468", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      const t2 = txt(svg, 64, 236, "Amazon Ergo?", { "font-size": 72, "font-weight": 700 });
      const sub = txt(svg, 64, 310, "Open weights model for coding and agents", { "font-size": 24, "font-weight": 500, fill: MUTE });
      const chips = [[340, 306, MINT, "1.1T total, 55B active"], [408, 270, SKY, "Released 1 Dec 2026"]].map(([y, w, fill, s]) => {
        const g = el("g", {}, svg);
        el("rect", { x: 64, y, width: w, height: 52, rx: 26, fill, stroke: INK, "stroke-width": 2.5 }, g);
        const l = mono(g, 64 + w / 2, y + 33, s, { "font-size": 20 });
        return { g, l, y };
      });
      const crate = el("g", {}, svg);
      const cubes = [[680, LIL], [742, BLUE], [804, MINT]].map(([x, fill]) => el("rect", { x, y: 258, width: 40, height: 40, rx: 8, fill, stroke: INK, "stroke-width": 2.5 }, crate));
      el("rect", { x: 650, y: 300, width: 260, height: 170, rx: 10, fill: LIL }, crate);
      el("rect", { x: 640, y: 290, width: 260, height: 170, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, crate);
      [347, 403].forEach((y) => el("path", { d: `M664 ${y} H876`, stroke: INK, "stroke-width": 2.5 }, crate));
      [640, 876].forEach((x) => el("rect", { x, y: 290, width: 24, height: 170, rx: 6, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, crate));
      el("circle", { cx: 712, cy: 318, r: 4, fill: INK }, crate);
      const swing = el("g", {}, crate), T = tag(swing, 92, 44, YEL, null);
      el("path", { d: "M712 318 Q718 336 711 351", stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, swing);
      tf(T.g, 704, 328, 1, 28);
      const rays = el("g", {}, crate);
      [["M702 252 L690 224"], ["M770 246 V216"], ["M838 252 L850 224"]].forEach(([d]) => el("path", { d, stroke: SKY, "stroke-width": 7, "stroke-linecap": "round" }, rays));
      const lid = el("rect", { x: 630, y: 264, width: 280, height: 26, rx: 8, fill: WHITE, stroke: INK, "stroke-width": 2.75 }, crate);
      return (t) => {
        [t1, t2, sub].forEach((n, i) => { const k = oc(seg(t, 0.1 + i * 0.12, 0.55 + i * 0.12)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${18 * (1 - k)})`); });
        const u = io(seg(t, 0.5, 1.0)); ul.setAttribute("d", `M68 262 H${68 + 400 * u}`); ul.setAttribute("opacity", u > 0.01 ? 1 : 0);
        chips.forEach((c, i) => { const k = seg(t, 0.75 + i * 0.1, 1.15 + i * 0.1), s = 0.85 + 0.15 * ob(k); c.g.setAttribute("transform", `translate(64 ${c.y + 26}) scale(${s}) translate(-64 ${-c.y - 26})`); c.g.setAttribute("opacity", cl(k * 4)); c.l.setAttribute("opacity", oc(seg(t, 0.95 + i * 0.1, 1.25 + i * 0.1))); });
        const ce = seg(t, 0.1, 0.7); crate.setAttribute("opacity", cl(ce * 3)); tf(crate, 0, 40 * (1 - ob(ce)));
        const lk = ob(seg(t, 0.7, 1.4)); lid.setAttribute("transform", `translate(${-6 * lk} ${-64 * lk}) rotate(${-9 * lk} 630 290)`);
        cubes.forEach((c, i) => c.setAttribute("transform", `translate(0 ${34 * (1 - ob(seg(t, 0.9 + i * 0.09, 1.35 + i * 0.09)))})`));
        const rk = oc(seg(t, 1.2, 1.6)); rays.setAttribute("opacity", rk);
        const tg = seg(t, 1.0, 2.4); swing.setAttribute("transform", `rotate(${24 * (1 - tg) * Math.cos(tg * 11)} 712 318)`); swing.setAttribute("opacity", cl(seg(t, 1.0, 1.15)));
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
    let off = 0, raf = 0, seen = false, begun = false, hid = 0;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    // plays once from the moment it is first seen, then rests on its calm final frame; reduced motion shows that frame only
    const at = () => (calm ? sc.still : cl(clock() + off, 0, sc.dur));
    let draw = () => {};
    const frame = () => draw(at(), clock());
    const tick = () => { cancelAnimationFrame(raf); const busy = frame(); if (seen && !calm && (busy || clock() + off < sc.dur)) raf = requestAnimationFrame(tick); };
    const api = { calm, now: clock, seek: (s) => { off = s - clock(); tick(); }, poke: () => tick() };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (!begun) { begun = true; off = -clock(); } else off -= clock() - hid; tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { hid = clock(); cancelAnimationFrame(raf); }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
