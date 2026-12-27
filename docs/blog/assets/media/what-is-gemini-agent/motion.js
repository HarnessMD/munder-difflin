/* Bright coded scenes for "What is the Gemini agent?". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame.
   No Google logo or Gemini mark is drawn anywhere. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", SKY = "#9AD8FF", MINT = "#7FD8AE", SOFT = "#F1ECF9", MUTE = "#7A6A88", WHITE = "#FFFFFF";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const SW = 4;
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 40, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, size = 38, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": size, "font-weight": 600 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const bounce = (x) => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; };
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * cl(k))).join(",")})`; };
  const fit = (n, max, size) => { const w = n.getComputedTextLength ? n.getComputedTextLength() : 0; if (w > max) n.setAttribute("font-size", Math.floor((size * max) / w)); };
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* dashed focus ring: hidden until hover or keyboard focus (see motion.css) */
  const ring = (p, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "none", stroke: INK, "stroke-width": SW, "stroke-dasharray": "12 12", class: "mg-ring" }, p);
  /* a pill label drawn around 0,0, sized to its text, even border all round */
  const pill = (p, s, fill, size, a = {}, padL = 0) => {
    const g = el("g", {}, p);
    const bg = el("rect", { fill, stroke: INK, "stroke-width": SW }, g);
    const t = txt(g, padL / 2, size * 0.35, s, Object.assign({ "font-size": size, "text-anchor": "middle" }, a));
    const len = t.getComputedTextLength() || s.length * size * 0.6, w = Math.ceil(len + size * 1.5 + padL), h = Math.round(size * 2.1);
    bg.setAttribute("x", -w / 2); bg.setAttribute("y", -h / 2); bg.setAttribute("width", w); bg.setAttribute("height", h); bg.setAttribute("rx", h / 2);
    g.w = w; g.h = h; g.bg = bg;
    return g;
  };
  const tick = (p, r) => el("path", { d: `M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.35} L${r * 0.5} ${-r * 0.35}`, fill: "none", stroke: INK, "stroke-width": SW + 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, p);

  const SC = {};

  /* ---- 1. one paper strip unrolls; every kind of work lands on the same strip ---- */
  SC.thread = {
    dur: 6.6, live: true,
    build(svg, api) {
      const SX = 250, SWD = 1100, TOP = 160, LMAX = 952;
      const strip = el("g", {}, svg);
      ring(strip, SX - 24, 40, SWD + 48, 1130, 40);
      const paper = el("rect", { x: SX + 30, y: TOP, width: SWD - 60, height: 0, fill: WHITE, stroke: INK, "stroke-width": SW }, strip);
      const rules = [];
      for (let y = TOP + 50; y < TOP + LMAX - 40; y += 55) rules.push({ y, n: el("path", { d: `M${SX + 70} ${y} H${SX + SWD - 70}`, stroke: SOFT, "stroke-width": SW }, strip) });
      const curl = el("g", {}, strip);
      el("rect", { x: SX + 10, y: -22, width: SWD - 20, height: 44, rx: 22, fill: SOFT, stroke: INK, "stroke-width": SW }, curl);
      el("path", { d: `M${SX + 40} 0 H${SX + SWD - 40}`, stroke: LIL, "stroke-width": SW, "stroke-linecap": "round" }, curl);
      const roll = el("g", {}, svg);
      el("rect", { x: SX, y: 60, width: SWD, height: 110, rx: 55, fill: SOFT, stroke: INK, "stroke-width": SW }, roll);
      el("ellipse", { cx: SX + 40, cy: 115, rx: 16, ry: 38, fill: WHITE, stroke: INK, "stroke-width": SW }, roll);
      el("ellipse", { cx: SX + SWD - 40, cy: 115, rx: 16, ry: 38, fill: WHITE, stroke: INK, "stroke-width": SW }, roll);
      const head = txt(roll, 800, 131, "one continuous conversation", { "font-size": 48, "font-weight": 700, "text-anchor": "middle" });
      fit(head, SWD - 180, 48);

      const W = 740, H = 180;
      const mk = (x, y, fill, title, sub, subMono) => {
        const g = el("g", {}, strip), inner = el("g", {}, g);
        el("rect", { x, y, width: W, height: H, rx: 34, fill, stroke: INK, "stroke-width": SW }, inner);
        txt(inner, x + 44, y + 72, title, { "font-size": 50, "font-weight": 700 });
        const s = subMono ? mono(inner, x + 44, y + 126, sub, 36, { fill: INK, "font-weight": 500 }) : txt(inner, x + 44, y + 126, sub, { "font-size": 38, "font-weight": 500, fill: INK });
        const ic = el("g", { transform: `translate(${x + W - 92} ${y + H / 2})` }, inner);
        el("circle", { r: 54, fill: WHITE, stroke: INK, "stroke-width": SW }, ic);
        return { g, inner, ic, s, x, y };
      };
      const c1 = mk(310, 205, SKY, "morning brief", "Gmail and Calendar");
      { const e = el("g", {}, c1.ic); el("rect", { x: -30, y: -21, width: 60, height: 42, rx: 6, fill: YEL, stroke: INK, "stroke-width": SW }, e); el("path", { d: "M-30 -19 L0 4 L30 -19", fill: "none", stroke: INK, "stroke-width": SW, "stroke-linejoin": "round" }, e); }
      const c2 = mk(550, 420, LIL, "Quick questions", "the same thread");
      { const e = el("g", {}, c2.ic); el("path", { d: "M-30 -22 H30 Q34 -22 34 -18 V12 Q34 16 30 16 H-6 L-20 28 V16 H-30 Q-34 16 -34 12 V-18 Q-34 -22 -30 -22 Z", fill: SKY, stroke: INK, "stroke-width": SW, "stroke-linejoin": "round" }, e); [-14, 0, 14].forEach((x) => el("circle", { cx: x, cy: -3, r: 4.5, fill: INK }, e)); }
      const c3 = mk(310, 635, MINT, "Background tasks", "compare products");
      const barX = c3.x + 44, barW = 470, barY = c3.y + 146;
      el("rect", { x: barX, y: barY, width: barW, height: 18, rx: 9, fill: WHITE, stroke: INK, "stroke-width": SW }, c3.inner);
      const bar = el("rect", { x: barX, y: barY, width: 0, height: 18, rx: 9, fill: BLUE, stroke: INK, "stroke-width": SW }, c3.inner);
      c3.s.setAttribute("y", c3.y + 118); c3.inner.querySelector("text").setAttribute("y", c3.y + 66);
      { const e = el("g", {}, c3.ic), a = []; for (let i = 0; i < 32; i++) { const t = (i / 32) * Math.PI * 2, r = i % 4 < 2 ? 30 : 22; a.push(`${(r * Math.cos(t)).toFixed(1)},${(r * Math.sin(t)).toFixed(1)}`); } c3.gear = el("polygon", { points: a.join(" "), fill: LIL, stroke: INK, "stroke-width": SW, "stroke-linejoin": "round" }, e); el("circle", { r: 9, fill: WHITE, stroke: INK, "stroke-width": SW }, e); }
      const c4 = mk(550, 860, YEL, "Schedules", "Every Monday at 8 AM", true);
      { const e = el("g", {}, c4.ic); el("circle", { r: 32, fill: SKY, stroke: INK, "stroke-width": SW }, e); el("path", { d: "M0 0 V-20 M0 0 L14 8", stroke: INK, "stroke-width": SW, "stroke-linecap": "round" }, e); }
      const clipX = c4.x + 380, clipY = c4.y;
      el("path", { d: `M${clipX} ${clipY + 44} V${clipY - 22} a16 16 0 0 1 32 0 V${clipY + 34} a8 8 0 0 1 -16 0 V${clipY - 10}`, fill: "none", stroke: INK, "stroke-width": SW, "stroke-linecap": "round", "stroke-linejoin": "round" }, c4.inner);

      const SUBS = ["compare products", "draft an email"];
      let idx = 0, rep = null;
      button(strip, "Hand off another background task", () => { idx ^= 1; c3.s.textContent = SUBS[idx]; rep = api.now(); api.kick(2); });

      return (t, now) => {
        const idle = !api.still && t >= SC.thread.dur;
        const r0 = ob(seg(t, 0, 0.5));
        tf(roll, 800 * (1 - (0.85 + 0.15 * r0)), 115 * (1 - (0.85 + 0.15 * r0)), 0.85 + 0.15 * r0); roll.setAttribute("opacity", seg(t, 0, 0.2));
        const L = LMAX * oc(seg(t, 0.35, 1.6)), bob = idle ? Math.sin(now * 1.6) * 4 : 0;
        paper.setAttribute("height", Math.max(0, L + bob - 4));
        rules.forEach((r) => r.n.setAttribute("opacity", r.y < TOP + L - 30 ? 1 : 0));
        tf(curl, 0, TOP + L + bob - 22 + 22); curl.setAttribute("opacity", seg(t, 0.35, 0.5));
        [[c1, 1.35], [c2, 2.1], [c3, 2.85]].forEach(([c, s]) => { const a = ob(seg(t, s, s + 0.55)); tf(c.g, 0, -70 * (1 - a)); c.g.setAttribute("opacity", seg(t, s, s + 0.15)); });
        const p = rep !== null ? io(seg(now - rep, 0.2, 1.6)) : io(seg(t, 3.4, 5.0));
        bar.setAttribute("width", Math.max(18, barW * p)); bar.setAttribute("opacity", p > 0.01 ? 1 : 0);
        const spin = rep !== null ? (now - rep < 1.6 ? (now - rep) * 160 : 256) : 160 * Math.min(t - 3.4, 1.6) * (t > 3.4 ? 1 : 0);
        c3.gear.setAttribute("transform", `rotate(${spin})`);
        const a4 = seg(t, 4.95, 6.4), drop = oc(seg(t, 4.95, 5.35));
        const sw = a4 > 0 ? 9 * Math.exp(-3.6 * a4) * Math.cos(11 * a4) : 9;
        c4.g.setAttribute("transform", `translate(0 ${-80 * (1 - drop)}) rotate(${sw} ${clipX + 16} ${clipY - 22})`); c4.g.setAttribute("opacity", seg(t, 4.95, 5.1));
      };
    },
  };

  /* ---- 2. who gets it: five launch chips tick, a clipboard checks three rules, Free stamps down ---- */
  SC.gate = {
    dur: 6.4, live: true,
    build(svg, api) {
      const LANG = ["US English", "Canada English", "Australia English", "Canada French", "South Korea Korean"];
      const chips = LANG.map((s) => {
        const g = el("g", {}, svg), c = pill(g, s, SKY, 42, { "font-weight": 600 }, 70);
        const tk = el("g", { transform: `translate(${-c.w / 2 + 54} 0)` }, c);
        const dot = el("circle", { r: 27, fill: WHITE, stroke: INK, "stroke-width": SW }, tk);
        const mark = el("g", {}, tk); tick(mark, 30);
        return { g, w: c.w, dot, mark };
      });
      const rows = [[0, 1, 2], [3, 4]], GAP = 34;
      rows.forEach((r, ri) => { const tot = r.reduce((a, i) => a + chips[i].w, 0) + GAP * (r.length - 1); let x = 800 - tot / 2; r.forEach((i) => { chips[i].x = x + chips[i].w / 2; chips[i].y = 124 + ri * 112; x += chips[i].w + GAP; }); });

      const board = el("g", {}, svg);
      ring(board, 136, 306, 1328, 858, 50);
      el("rect", { x: 160, y: 350, width: 1280, height: 790, rx: 44, fill: LIL, stroke: INK, "stroke-width": SW }, board);
      el("rect", { x: 216, y: 420, width: 1168, height: 664, rx: 22, fill: WHITE, stroke: INK, "stroke-width": SW }, board);
      el("rect", { x: 650, y: 326, width: 300, height: 78, rx: 24, fill: SOFT, stroke: INK, "stroke-width": SW }, board);
      el("rect", { x: 740, y: 346, width: 120, height: 22, rx: 11, fill: WHITE, stroke: INK, "stroke-width": SW }, board);
      const RULES = ["18 or over", "personal Google account", "History and tasks in Gemini"];
      const checks = RULES.map((s, i) => {
        const cy = 545 + i * 180;
        if (i) el("path", { d: `M276 ${cy - 85} H1324`, stroke: SOFT, "stroke-width": SW }, board);
        const box = el("rect", { x: 276, y: cy - 42, width: 84, height: 84, rx: 18, fill: WHITE, stroke: INK, "stroke-width": SW }, board);
        const g = el("g", { transform: `translate(318 ${cy})` }, board); const m = tick(g, 54);
        const len = 80; m.setAttribute("stroke-dasharray", len);
        txt(board, 404, cy + 17, s, { "font-size": 50, "font-weight": 600 });
        return { box, m, len };
      });
      const badge = el("g", {}, svg), pts = [];
      for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2, r = i % 2 ? 98 : 112; pts.push(`${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`); }
      el("polygon", { points: pts.join(" "), fill: YEL, stroke: INK, "stroke-width": SW, "stroke-linejoin": "round" }, badge);
      el("circle", { r: 78, fill: "none", stroke: INK, "stroke-width": SW }, badge);
      txt(badge, 0, 22, "Free", { "font-size": 62, "font-weight": 700, "text-anchor": "middle" });

      let rep = null;
      button(board, "Check the list again", () => { rep = api.now(); api.kick(3.2); });
      return (t, now) => {
        const idle = !api.still && t >= SC.gate.dur;
        chips.forEach((c, i) => {
          const a = oc(seg(t, 0.1 + i * 0.12, 0.7 + i * 0.12));
          tf(c.g, c.x + 140 * (1 - a), c.y); c.g.setAttribute("opacity", seg(t, 0.1 + i * 0.12, 0.3 + i * 0.12));
          const k = ob(seg(t, 1.0 + i * 0.22, 1.35 + i * 0.22));
          c.dot.setAttribute("fill", mix(WHITE, MINT, seg(t, 1.0 + i * 0.22, 1.2 + i * 0.22)));
          tf(c.mark, 0, 0, Math.max(0.001, k)); c.mark.setAttribute("opacity", k > 0.01 ? 1 : 0);
        });
        const e = oc(seg(t, 0.5, 1.2));
        board.setAttribute("opacity", seg(t, 0.5, 0.75));
        const lt = rep === null ? null : now - rep;
        const sT = lt === null ? seg(t, 4.3, 4.75) : seg(lt, 1.9, 2.35);
        const thump = sT >= 1 ? Math.exp(-((lt === null ? t - 4.75 : lt - 2.35) * 9)) * Math.sin((lt === null ? t - 4.75 : lt - 2.35) * 40) * 6 : 0;
        tf(board, 0, 50 * (1 - e) + thump);
        checks.forEach((c, i) => {
          const k = lt === null ? seg(t, 2.3 + i * 0.6, 2.75 + i * 0.6) : seg(lt, 0.3 + i * 0.5, 0.75 + i * 0.5);
          c.m.setAttribute("stroke-dashoffset", c.len * (1 - oc(k)));
          c.box.setAttribute("fill", mix(WHITE, MINT, k));
        });
        const s = sT <= 0 ? 1.8 : 1.8 - 0.8 * ob(sT);
        const wob = idle ? Math.sin(now * 1.3) * 1.5 : 0;
        tf(badge, 1286, 1004 + thump, s, -12 + wob); badge.setAttribute("opacity", cl(sT * 4));
      };
    },
  };

  /* ---- 3. it asks first: each task waits at the question, Allow once lets it through ---- */
  SC.approve = {
    dur: 6.8, live: true,
    build(svg, api) {
      txt(svg, 800, 128, "Permission first", { "font-size": 62, "font-weight": 700, "text-anchor": "middle" });
      const CW = 600, CH = 160, SX = 110, ROW = 262, TX = 890, OFF = 24;
      el("rect", { x: 60, y: 190, width: 700, height: 890, rx: 40, fill: SOFT, stroke: INK, "stroke-width": SW }, svg);
      el("rect", { x: 840, y: 190, width: 700, height: 890, rx: 40, fill: MINT, stroke: INK, "stroke-width": SW }, svg);
      const slot = el("rect", { x: SX - 8, y: ROW - 8, width: CW + 16, height: CH + 16, rx: 36, fill: WHITE, stroke: LIL, "stroke-width": SW, "stroke-dasharray": "16 14" }, svg);
      mono(svg, 110, 1036, "Illustration", 32, { fill: MUTE, "font-weight": 500 });
      const BL = ["Don't allow", "Allow once", "Always allow"];
      const btns = BL.map((s, i) => {
        const g = el("g", {}, svg), cy = 580 + i * 150;
        ring(g, 106, cy - 70, 608, 140, 70);
        const bg = el("rect", { x: 120, y: cy - 56, width: 580, height: 112, rx: 56, fill: WHITE, stroke: INK, "stroke-width": SW }, g);
        txt(g, 410, cy + 16, s, { "font-size": 46, "font-weight": 700, "text-anchor": "middle" });
        return { g, bg, cy };
      });
      const TASKS = [["sends an email", SKY], ["updates an event", LIL], ["acts on a website", BLUE]];
      const layer = el("g", {}, svg);
      const cards = TASKS.map(([s, f], i) => ({ s, f, i, st: 1.0 + i * 1.9, land: 880 - i * 190 })).reverse().map((c) => {
        const g = el("g", {}, layer);
        el("rect", { x: 0, y: 0, width: CW, height: CH, rx: 30, fill: c.f, stroke: INK, "stroke-width": SW }, g);
        const l = txt(g, CW / 2, CH / 2 + 16, c.s, { "font-size": 48, "font-weight": 700, "text-anchor": "middle" }); fit(l, CW - 70, 48);
        c.g = g; c.l = l; return c;
      }).reverse();
      let man = null, from = null, cur2 = { x: SX, y: ROW };
      btns.forEach((b, i) => button(b.g, `Choose ${BL[i]} for the next task`, () => {
        from = Object.assign({}, cur2); man = { c: i, at: api.now() }; api.kick(2.2);
      }));
      const toTray = (a, y1) => ({ x: lerp(SX, TX, oc(seg(a, 0, 0.6))), y: lerp(ROW, y1, ob(seg(a, 0.4, 1))) });
      return (t, now) => {
        const lit = [0, 0, 0], press = [0, 0, 0];
        cards.forEach((c) => {
          const j = c.i;
          const gone = cards.slice(0, j).reduce((a, d) => a + oc(seg(t, d.st + 1.0, d.st + 1.45)), 0);
          const q = j - gone, enter = ob(seg(t, 0.15 + (2 - j) * 0.15, 0.6 + (2 - j) * 0.15));
          let x = SX + q * OFF, y = ROW - q * OFF - 90 * (1 - enter), op = seg(t, 0.15 + (2 - j) * 0.15, 0.3 + (2 - j) * 0.15);
          if (j === 2 && q > 0.5) y -= 26 * Math.abs(Math.sin(seg(t, 2.7, 3.3) * Math.PI * 2));
          const pk = seg(t, c.st + 0.15, c.st + 0.45), hold = 1 - seg(t, c.st + 1.0, c.st + 1.3);
          if (pk > 0) { lit[1] = Math.max(lit[1], pk * hold); press[1] = Math.max(press[1], Math.sin(pk * Math.PI)); }
          const out = seg(t, c.st + 0.6, c.st + 1.35);
          if (out > 0) { const p = toTray(out, c.land); x = p.x; y = p.y; }
          if (j === 2 && man) {
            const lt = now - man.at, ch = man.c;
            const back = io(seg(lt, 0, 0.45));
            const bx = from.x === SX && from.y === ROW;
            x = bx ? SX : lerp(from.x, SX, oc(seg(lt, 0.1, 0.45))); y = bx ? ROW : lerp(from.y, ROW, io(seg(lt, 0, 0.3)));
            const pk2 = seg(lt, 0.55, 0.85), h2 = 1 - seg(lt, 1.6, 1.9);
            lit[ch] = Math.max(lit[ch], pk2 * h2); press[ch] = Math.max(press[ch], Math.sin(pk2 * Math.PI));
            const o2 = seg(lt, 0.95, 1.7);
            if (ch === 0) { x = SX + Math.sin(o2 * Math.PI * 6) * 16 * (1 - o2); op = 1 - 0.55 * o2; }
            else { if (o2 > 0) { const p = toTray(o2, c.land); x = p.x; y = p.y; } op = 1; }
            if (back < 1 && ch === 0 && from.y !== ROW) op = 1;
          }
          if (j === 2) cur2 = { x, y };
          c.l.setAttribute("opacity", 1 - cl((q - 0.15) * 2));
          tf(c.g, x, y); c.g.setAttribute("opacity", op);
        });
        btns.forEach((b, i) => {
          b.bg.setAttribute("fill", mix(WHITE, YEL, lit[i]));
          const s = 1 - 0.05 * press[i];
          b.g.setAttribute("transform", `translate(410 ${b.cy}) scale(${s}) translate(-410 ${-b.cy})`);
          b.g.setAttribute("opacity", seg(t, 0.3 + i * 0.12, 0.6 + i * 0.12));
        });
        slot.setAttribute("stroke-dashoffset", api.still ? 0 : -now * 18);
      };
    },
  };

  /* ---- 4. one hosted assistant or a team you brief: drag between the two ---- */
  SC.compare = {
    dur: 6.6,
    build(svg, api) {
      const PY = 60, PH = 820;
      const mkPanel = (x, title, size) => {
        const g = el("g", {}, svg);
        const bg = el("rect", { x, y: PY, width: 710, height: PH, rx: 40, fill: WHITE, stroke: INK, "stroke-width": SW }, g);
        const h = txt(g, x + 355, 150, title, { "font-size": size, "font-weight": 700, "text-anchor": "middle" }); fit(h, 640, size);
        const body = el("g", {}, g);
        return { g, bg, body };
      };
      const L = mkPanel(60, "Gemini agent", 56), R = mkPanel(830, "agents you run yourself", 50);
      const bubbles = [[110, 205, 420, WHITE, 0], [330, 320, 390, BLUE, 1], [110, 435, 470, WHITE, 0]].map(([x, y, w, f, side], i) => {
        const g = el("g", {}, L.body), h = 92;
        const tail = side ? `M${x + w - 50} ${y + h} L${x + w - 20} ${y + h + 22} L${x + w - 80} ${y + h}` : `M${x + 50} ${y + h} L${x + 20} ${y + h + 22} L${x + 80} ${y + h}`;
        el("path", { d: tail, fill: f, stroke: INK, "stroke-width": SW, "stroke-linejoin": "round" }, g);
        el("rect", { x, y, width: w, height: h, rx: 30, fill: f, stroke: INK, "stroke-width": SW }, g);
        el("path", { d: `M${x + w} ${y + h - 2} H${x}`, stroke: f, "stroke-width": 0 }, g);
        el("rect", { x: x + 34, y: y + 30, width: w * 0.62, height: 12, rx: 6, fill: side ? SKY : LIL }, g);
        el("rect", { x: x + 34, y: y + 54, width: w * 0.38, height: 12, rx: 6, fill: side ? SKY : SOFT }, g);
        return { g, x: x + w / 2, y: y + h / 2 };
      });
      const typing = el("g", {}, L.body);
      el("rect", { x: 110, y: 560, width: 170, height: 76, rx: 30, fill: WHITE, stroke: INK, "stroke-width": SW }, typing);
      const dots = [155, 195, 235].map((x) => el("circle", { cx: x, cy: 598, r: 9, fill: INK }, typing));
      const lchips = ["Gmail", "Calendar", "Drive"].map((s) => { const c = pill(L.body, s, YEL, 38); return c; });
      { const tot = lchips.reduce((a, c) => a + c.w, 0) + 30 * 2; let x = 415 - tot / 2; lchips.forEach((c) => { c.x = x + c.w / 2; c.y = 770; x += c.w + 30; }); }
      const desks = ["research", "writing", "analysis", "code"].map((s, i) => {
        const cx = 1010 + (i % 2) * 350, top = i < 2 ? 340 : 640, g = el("g", {}, R.body);
        el("path", { d: `M${cx - 100} ${top + 24} V${top + 62} M${cx + 100} ${top + 24} V${top + 62}`, stroke: INK, "stroke-width": SW, "stroke-linecap": "round" }, g);
        el("rect", { x: cx - 130, y: top, width: 260, height: 26, rx: 10, fill: YEL, stroke: INK, "stroke-width": SW }, g);
        el("rect", { x: cx - 10, y: top - 40, width: 20, height: 40, fill: SOFT, stroke: INK, "stroke-width": SW }, g);
        el("rect", { x: cx - 80, y: top - 132, width: 160, height: 96, rx: 14, fill: WHITE, stroke: INK, "stroke-width": SW }, g);
        const scr = el("rect", { x: cx - 62, y: top - 116, width: 124, height: 64, rx: 6, fill: SKY }, g);
        const c = pill(R.body, s, WHITE, 36); c.x = cx; c.y = top + 118;
        return { g, c, cx, top, scr };
      });
      // the slider
      const X0 = 200, X1 = 1400, TY = 985;
      const sl = el("g", { role: "slider", tabindex: 0, "aria-label": "Your own Google life or any kind of work", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": 50, "aria-orientation": "horizontal", class: "mg-hit" }, svg);
      ring(sl, X0 - 80, TY - 70, X1 - X0 + 160, 140, 70);
      el("rect", { x: X0 - 70, y: TY - 60, width: X1 - X0 + 140, height: 120, fill: WHITE, "fill-opacity": 0 }, sl);
      el("rect", { x: X0, y: TY - 13, width: X1 - X0, height: 26, rx: 13, fill: SOFT, stroke: INK, "stroke-width": SW }, sl);
      el("circle", { cx: X0, cy: TY, r: 22, fill: SKY, stroke: INK, "stroke-width": SW }, sl);
      el("circle", { cx: X1, cy: TY, r: 22, fill: LIL, stroke: INK, "stroke-width": SW }, sl);
      const knob = el("g", {}, sl);
      el("circle", { r: 48, fill: YEL, stroke: INK, "stroke-width": SW }, knob);
      el("path", { d: "M-10 -18 V18 M10 -18 V18", stroke: INK, "stroke-width": SW, "stroke-linecap": "round" }, knob);
      const lab1 = txt(svg, 60, 1110, "your own Google life", { "font-size": 42, "font-weight": 600 });
      const lab2 = txt(svg, 1540, 1110, "any kind of work", { "font-size": 42, "font-weight": 600, "text-anchor": "end" });
      let man = null, drag = null;
      const setP = (p) => { man = cl(p); api.kick(1.5); };
      const toX = (e) => { const r = svg.getBoundingClientRect(); return ((e.clientX - r.left) / (r.width || 1600)) * 1600; };
      sl.addEventListener("pointerdown", (e) => { drag = true; sl.setPointerCapture(e.pointerId); setP((toX(e) - X0) / (X1 - X0)); });
      sl.addEventListener("pointermove", (e) => { if (drag) setP((toX(e) - X0) / (X1 - X0)); });
      const up = () => { drag = null; };
      sl.addEventListener("pointerup", up); sl.addEventListener("pointercancel", up);
      sl.addEventListener("keydown", (e) => {
        const cur = man === null ? 0.5 : man;
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setP(cur - 0.1); }
        else if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setP(cur + 0.1); }
        else if (e.key === "Home") { e.preventDefault(); setP(0); }
        else if (e.key === "End") { e.preventDefault(); setP(1); }
      });
      let shown = 0.5, last = null;
      const auto = (t) => {
        if (t < 2.6) return 0.5;
        if (t < 3.9) return lerp(0.5, 0.06, ob(seg(t, 2.6, 3.4)));
        if (t < 5.4) return lerp(0.06, 0.94, ob(seg(t, 3.9, 4.8)));
        return lerp(0.94, 0.5, io(seg(t, 5.4, 6.3)));
      };
      return (t, now) => {
        const dt = last === null ? 0 : cl(now - last, 0, 0.1); last = now;
        if (man === null) shown = auto(t); else shown += (man - shown) * Math.min(1, dt * 12);
        const p = shown, kL = cl((1 - p) * 2), kR = cl(p * 2);
        [L, R].forEach((P, i) => { const e = oc(seg(t, i * 0.15, 0.6 + i * 0.15)); tf(P.g, 0, 40 * (1 - e)); P.g.setAttribute("opacity", e); });
        L.bg.setAttribute("fill", mix(WHITE, SKY, 0.12 + 0.6 * kL)); R.bg.setAttribute("fill", mix(WHITE, LIL, 0.12 + 0.6 * kR));
        L.body.setAttribute("opacity", 0.3 + 0.7 * kL); R.body.setAttribute("opacity", 0.3 + 0.7 * kR);
        bubbles.forEach((b, i) => { const a = ob(seg(t, 0.6 + i * 0.25, 1.0 + i * 0.25)); b.g.setAttribute("transform", `translate(${b.x} ${b.y}) scale(${Math.max(0.001, a)}) translate(${-b.x} ${-b.y})`); });
        const ta = ob(seg(t, 1.35, 1.7)); typing.setAttribute("transform", `translate(195 598) scale(${Math.max(0.001, ta)}) translate(-195 -598)`);
        dots.forEach((d, i) => d.setAttribute("cy", 598 - (api.still ? 0 : Math.max(0, Math.sin(now * 6 - i * 0.9)) * 8)));
        lchips.forEach((c, i) => { const a = ob(seg(t, 1.5 + i * 0.15, 1.9 + i * 0.15)); tf(c, c.x, c.y + 24 * (1 - a), 0.5 + 0.5 * a); c.setAttribute("opacity", seg(t, 1.5 + i * 0.15, 1.6 + i * 0.15)); });
        desks.forEach((d, i) => {
          const a = ob(seg(t, 0.8 + i * 0.18, 1.25 + i * 0.18));
          d.g.setAttribute("transform", `translate(0 ${-50 * (1 - a)})`); d.g.setAttribute("opacity", seg(t, 0.8 + i * 0.18, 0.95 + i * 0.18));
          const b = ob(seg(t, 1.3 + i * 0.15, 1.7 + i * 0.15)); tf(d.c, d.c.x, d.c.y + 20 * (1 - b), 0.5 + 0.5 * b); d.c.setAttribute("opacity", seg(t, 1.3 + i * 0.15, 1.4 + i * 0.15));
          const on = cl(seg(p, 0.55 + i * 0.08, 0.62 + i * 0.08) + seg(t, 6.0, 6.3));
          d.scr.setAttribute("fill", mix(SOFT, SKY, man === null ? (t > 4.3 ? on : seg(t, 1.0, 1.4) * 0.3) : cl(kR)));
        });
        const s = ob(seg(t, 2.0, 2.5));
        sl.setAttribute("opacity", seg(t, 2.0, 2.2));
        tf(knob, X0 + p * (X1 - X0), TY, Math.max(0.001, 0.6 + 0.4 * s));
        lab1.setAttribute("opacity", seg(t, 2.1, 2.4) * (0.45 + 0.55 * kL)); lab2.setAttribute("opacity", seg(t, 2.2, 2.5) * (0.45 + 0.55 * kR));
        const v = Math.round(p * 100); if (sl.getAttribute("aria-valuenow") != v) sl.setAttribute("aria-valuenow", v);
      };
    },
  };

  /* ---- title card, 16 by 9: a toaster pops the morning's first slice ---- */
  SC.hero = {
    w: 1600, h: 900, dur: 3.2, live: true,
    build(svg, api) {
      const tag = pill(svg, "Explainer", YEL, 38, { "font-weight": 700 });
      const t1 = txt(svg, 100, 340, "What is the", { "font-size": 112, "font-weight": 700 }); fit(t1, 880, 112);
      const t2 = txt(svg, 100, 466, "Gemini agent?", { "font-size": 112, "font-weight": 700 }); fit(t2, 880, 112);
      const sub = txt(svg, 104, 556, "Google's free agent in one ongoing chat", { "font-size": 46, "font-weight": 500, fill: MUTE }); fit(sub, 880, 46);
      const chk = pill(svg, "Checked 15 Dec 2026", SOFT, 32, { "font-family": MONO, "font-weight": 500 });
      const stage = el("g", {}, svg);
      el("path", { d: "M990 790 H1540", stroke: INK, "stroke-width": SW, "stroke-linecap": "round" }, stage);
      const steam = [1140, 1210, 1330].map((x) => el("path", { d: `M${x} 0 c-14 -18 14 -30 0 -48 c-14 -18 14 -30 0 -48`, fill: "none", stroke: LIL, "stroke-width": SW, "stroke-linecap": "round" }, stage));
      const toasts = [1090, 1290].map((x, i) => {
        const g = el("g", {}, stage);
        el("path", { d: `M${x + 10} 240 V100 Q${x - 14} 98 ${x - 10} 64 Q${x} 20 ${x + 75} 20 Q${x + 150} 20 ${x + 160} 64 Q${x + 164} 98 ${x + 140} 100 V240 Z`, fill: YEL, stroke: INK, "stroke-width": SW, "stroke-linejoin": "round" }, g);
        if (i === 0) el("path", { d: `M${x + 36} 72 H${x + 114} Q${x + 126} 72 ${x + 126} 84 V126 Q${x + 126} 138 ${x + 114} 138 H${x + 66} L${x + 46} 156 V138 H${x + 36} Q${x + 24} 138 ${x + 24} 126 V84 Q${x + 24} 72 ${x + 36} 72 Z`, fill: mix(YEL, MUTE, 0.55), stroke: "none" }, g);
        return g;
      });
      const body = el("g", {}, stage);
      el("rect", { x: 1040, y: 470, width: 440, height: 300, rx: 70, fill: SKY, stroke: INK, "stroke-width": SW }, body);
      el("rect", { x: 1080, y: 476, width: 170, height: 22, rx: 11, fill: INK }, body);
      el("rect", { x: 1280, y: 476, width: 170, height: 22, rx: 11, fill: INK }, body);
      el("path", { d: "M1080 560 H1440", stroke: WHITE, "stroke-width": SW, "stroke-linecap": "round" }, body);
      el("circle", { cx: 1260, cy: 670, r: 40, fill: WHITE, stroke: INK, "stroke-width": SW }, body);
      el("path", { d: "M1260 670 L1282 652", stroke: INK, "stroke-width": SW, "stroke-linecap": "round" }, body);
      [1110, 1410].forEach((x) => el("rect", { x: x - 30, y: 766, width: 60, height: 24, rx: 10, fill: LIL, stroke: INK, "stroke-width": SW }, body));
      el("rect", { x: 1478, y: 520, width: 10, height: 200, rx: 5, fill: INK }, body);
      const lever = el("rect", { x: 1474, y: 0, width: 58, height: 30, rx: 12, fill: LIL, stroke: INK, "stroke-width": SW }, body);
      const rise = (n, a, dy = 24) => { n.setAttribute("transform", `translate(0 ${dy * (1 - oc(a))})`); n.setAttribute("opacity", cl(a * 2)); };
      return (t, now) => {
        const idle = !api.still && t >= SC.hero.dur;
        const p = ob(seg(t, 0.1, 0.6));
        tf(tag, 100 + tag.w / 2, 190, 0.6 + 0.4 * p); tag.setAttribute("opacity", seg(t, 0.1, 0.25));
        rise(t1, seg(t, 0.2, 0.75)); rise(t2, seg(t, 0.3, 0.85)); rise(sub, seg(t, 0.4, 0.95));
        const cp = ob(seg(t, 0.55, 1.05)); tf(chk, 104 + chk.w / 2, 660, 0.6 + 0.4 * cp); chk.setAttribute("opacity", seg(t, 0.55, 0.7));
        const d = seg(t, 0.3, 1.1);
        stage.setAttribute("transform", `translate(0 ${-200 * (1 - bounce(d))})`); stage.setAttribute("opacity", cl(d * 4));
        const down = oc(seg(t, 1.2, 1.5)), pop = seg(t, 2.0, 2.7);
        const ly = 530 + 160 * down * (1 - oc(seg(t, 2.0, 2.2)));
        lever.setAttribute("y", ly);
        toasts.forEach((g, i) => {
          const k = seg(t, 2.0 + i * 0.06, 2.75 + i * 0.06);
          const y = lerp(490 + 30 * down, 270, ob(k)) + (idle ? Math.sin(now * 2 + i) * 3 : 0);
          g.setAttribute("transform", `translate(0 ${y - 20})`);
        });
        steam.forEach((s, i) => {
          const ph = idle ? ((now * 0.5 + i * 0.33) % 1) : seg(t, 2.6 + i * 0.12, 3.2 + i * 0.12) * 0.5;
          s.setAttribute("transform", `translate(0 ${250 - ph * 70})`); s.setAttribute("opacity", pop > 0.5 ? Math.sin(ph * Math.PI) * 0.9 : 0);
        });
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
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 40px "Space Grotesk"'), document.fonts.load('500 40px "Space Grotesk"'), document.fonts.load('600 38px "JetBrains Mono"'), document.fonts.load('500 34px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
