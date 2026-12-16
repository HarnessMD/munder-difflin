/* Bright coded scenes for "What Is the Anthropic Economic Index". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": 21, "font-weight": 500 }, a));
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
  const ring = (g, x, y, w, h, r) => el("rect", { x, y, width: w, height: h, rx: r, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 8", class: "mg-ring" }, g);
  const tag = (p, w, label, fill, a = {}) => {
    const g = el("g", {}, p);
    el("rect", { x: -w / 2, y: -22, width: w, height: 44, rx: 22, fill, stroke: INK, "stroke-width": 2.5 }, g);
    mono(g, 0, 7.5, label, Object.assign({ "text-anchor": "middle", "font-weight": 700 }, a));
    return g;
  };
  /* smooth rewind: a value eases back from where it was when tapped */
  const back = (rw, now, v, i, d) => { if (!rw) return v; const k = io(cl((now - rw.at) / d)); return Math.max(v, rw.from[i] * (1 - k)); };

  const SC = {};

  /* ---- 1. an abacus: survey answers slide from April to October ---- */
  SC.abacus = {
    dur: 9, still: 9,
    build(svg, api) {
      const X0 = 116, XW = 568, xv = (v) => X0 + (XW * v) / 100;
      const ab = el("g", {}, svg);
      ring(ab, 44, 64, 712, 422, 38);
      const body = el("g", {}, ab);
      el("rect", { x: 72, y: 92, width: 680, height: 390, rx: 30, fill: LIL }, body);
      el("rect", { x: 60, y: 80, width: 680, height: 390, rx: 30, fill: YEL, stroke: INK, "stroke-width": 3 }, body);
      el("rect", { x: 88, y: 108, width: 624, height: 334, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, body);
      const R = [["work tasks AI could do", 36, 44, BLUE, 222], ["a lot or enormously", 73, 84, MINT, 376]].map(([label, a, b, col, y]) => {
        const g = el("g", {}, body);
        const lab = mono(g, 116, y - 74, label);
        const rod = el("path", { d: `M88 ${y} H712`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": 1 }, g);
        const ghost = el("g", {}, g);
        el("path", { d: `M${xv(a) - 16} ${y + 25} l-7 9 h14 z`, fill: MUTE, stroke: MUTE, "stroke-width": 2, "stroke-linejoin": "round" }, ghost);
        mono(ghost, xv(a) - 16, y + 58, `${a}%`, { "text-anchor": "middle", fill: MUTE });
        const beads = [0, 1, 2, 3, 4].map(() => el("ellipse", { rx: 16, ry: 22, fill: col, stroke: INK, "stroke-width": 2.5 }, g));
        const num = txt(g, 0, 0, "", { "text-anchor": "middle", "font-size": 31, "font-weight": 700 });
        return { a, b, y, lab, rod, ghost, beads, num };
      });
      el("path", { d: "M206 530 H574", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "2 10", "stroke-linecap": "round" }, svg);
      const dot = el("circle", { r: 10, fill: YEL, stroke: INK, "stroke-width": 2.5 }, svg);
      const tA = tag(svg, 120, "April", LIL), tB = tag(svg, 150, "October", LIL);
      let rw = null, keep = false, last = [0, 0];
      button(ab, "Slide the beads back to April and replay", () => { rw = { from: last.slice(), at: api.now() }; keep = true; api.seek(2.0); });
      return (t, now) => {
        const e = ob(seg(t, 0, 0.7));
        body.setAttribute("opacity", seg(t, 0, 0.25));
        body.setAttribute("transform", `translate(400 275) scale(${0.92 + 0.08 * e}) translate(-400 -275)`);
        last = [io(seg(t, 2.6, 4.4)), io(seg(t, 2.9, 4.7))].map((p, i) => back(rw, now, p, i, 0.6));
        R.forEach((r, ri) => {
          const p = last[ri], v = r.a + (r.b - r.a) * p, lx = xv(v) - 16;
          const lk = oc(seg(t, 0.7 + ri * 0.1, 1.05 + ri * 0.1));
          r.lab.setAttribute("opacity", lk); r.lab.setAttribute("transform", `translate(${-14 * (1 - lk)} 0)`);
          r.rod.setAttribute("stroke-dashoffset", 1 - oc(seg(t, 0.35 + ri * 0.1, 0.95 + ri * 0.1)));
          r.beads.forEach((b, i) => {
            const s0 = 1.0 + (ri * 5 + i) * 0.08, bk = ob(seg(t, s0, s0 + 0.45));
            b.setAttribute("cx", lx - i * 32); b.setAttribute("cy", r.y - 44 * (1 - bk)); b.setAttribute("opacity", seg(t, s0, s0 + 0.1));
          });
          r.ghost.setAttribute("opacity", oc(seg(p, 0.08, 0.45)));
          const pop = Math.sin(Math.PI * seg(t, 4.3 + ri * 0.3, 4.75 + ri * 0.3));
          r.num.textContent = `${Math.round(v)}%`; tf(r.num, lx, r.y - 34, 1 + 0.16 * pop);
          r.num.setAttribute("opacity", oc(seg(t, 1.9 + ri * 0.1, 2.25 + ri * 0.1)));
        });
        const ka = ob(seg(t, 1.8, 2.3)); tf(tA, 124, 530, 0.6 + 0.4 * ka); tA.setAttribute("opacity", seg(t, 1.8, 1.95));
        const kb = keep ? 1 : ob(seg(t, 5.0, 5.5)); tf(tB, 664, 530, 0.6 + 0.4 * kb); tB.setAttribute("opacity", keep ? 1 : seg(t, 5.0, 5.15));
        dot.setAttribute("cx", 206 + 368 * (last[0] + last[1]) / 2); dot.setAttribute("cy", 530); dot.setAttribute("opacity", seg(t, 1.9, 2.1));
      };
    },
  };

  /* ---- 2. a sieve sorts conversation cards into three product jars ---- */
  SC.sieve = {
    dur: 10, still: 10,
    build(svg, api) {
      const JX = [170, 400, 630], JC = [SKY, LIL, MINT], JL = ["Chat and Cowork", "Claude Code", "1P API"], JT = 300, JB = 452;
      const jarPath = (x) => `M${x - 70} ${JT + 12} V${JB - 26} Q${x - 70} ${JB} ${x - 44} ${JB} H${x + 44} Q${x + 70} ${JB} ${x + 70} ${JB - 26} V${JT + 12}`;
      const backs = JX.map((x, i) => { const g = el("g", {}, svg); el("path", { d: jarPath(x) + " Z", fill: JC[i] }, g); return g; });
      const cardLayer = el("g", {}, svg);
      const fronts = JX.map((x, i) => {
        const g = el("g", {}, svg);
        el("path", { d: jarPath(x), fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        el("path", { d: `M${x + 52} ${JT + 36} V${JB - 40}`, stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", opacity: 0.7 }, g);
        el("rect", { x: x - 80, y: JT, width: 160, height: 18, rx: 9, fill: JC[i], stroke: INK, "stroke-width": 3 }, g);
        return g;
      });
      const labs = JX.map((x, i) => mono(svg, x, JB + 36, JL[i], { "text-anchor": "middle", "font-weight": 700 }));
      const sv = el("g", {}, svg), sieve = el("g", {}, sv);
      ring(sv, 238, 104, 428, 206, 26);
      const bowl = "M262 176 C262 246 324 284 400 284 C476 284 538 246 538 176 Z";
      el("path", { d: bowl, fill: LIL, transform: "translate(8 8)" }, sieve);
      el("path", { d: "M546 174 L636 150", stroke: INK, "stroke-width": 13, "stroke-linecap": "round" }, sieve);
      el("path", { d: "M546 174 L636 150", stroke: YEL, "stroke-width": 6.5, "stroke-linecap": "round" }, sieve);
      el("path", { d: bowl, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, sieve);
      for (let y = 196; y <= 272; y += 13) for (let x = 282; x <= 518; x += 15) {
        const dx = (x - 400) / 132, dy = (y - 176) / 104;
        if (dx * dx + dy * dy < 0.86) el("circle", { cx: x, cy: y, r: 3, fill: "#fff", stroke: INK, "stroke-width": 1.5 }, sieve);
      }
      el("rect", { x: 252, y: 166, width: 296, height: 18, rx: 9, fill: YEL, stroke: INK, "stroke-width": 3 }, sieve);
      const onet = tag(sieve, 164, "O*NET tasks", BLUE);
      const data = el("g", {}, svg);
      el("rect", { x: -174, y: -22, width: 360, height: 48, rx: 14, fill: LIL }, data);
      el("rect", { x: -180, y: -28, width: 360, height: 48, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, data);
      mono(data, 0, 3, "Data through October 2026", { "text-anchor": "middle" });
      const mkCard = () => {
        const g = el("g", { opacity: 0 }, cardLayer);
        el("rect", { x: -42, y: -28, width: 84, height: 56, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        el("path", { d: "M-28 -9 H24 M-28 8 H8", stroke: MUTE, "stroke-width": 4, "stroke-linecap": "round" }, g);
        return g;
      };
      const SEQ = [0, 1, 2, 1, 2, 0], START = 1.4, STEP = 0.95, LEN = 1.4;
      const base = SEQ.map((j, i) => ({ n: mkCard(), j, slot: SEQ.slice(0, i).filter((q) => q === j).length, s: START + i * STEP }));
      const shake = (u) => { const k = seg(u, 0.45, 0.85); return k > 0 && k < 1 ? 11 * Math.sin(k * Math.PI * 6) * (1 - k) : 0; };
      const place = (c, u, off, fade) => {
        if (u < 0) { c.n.setAttribute("opacity", 0); return; }
        const sx = JX[c.j], sy = JB - 24 - c.slot * 22, sr = c.slot % 2 ? 6 : -6;
        let x = 400, y, r = 0, s = 1;
        if (u < 0.4) { const k = u / 0.4; y = -50 + 200 * k * k; r = -14 * (1 - k); }
        else if (u < 0.85) { const k = seg(u, 0.5, 0.85); y = 150 + 80 * io(k) - 6 * Math.sin(Math.PI * seg(u, 0.4, 0.5)); x += off; }
        else if (u < 1.3) { const k = seg(u, 0.85, 1.3); y = 230 + (sy - 230) * k * k; x = 400 + (sx - 400) * io(k); s = 1 - 0.28 * oc(k); r = sr * k; }
        else { const k = seg(u, 1.3, 1.5); y = sy - 5 * Math.sin(Math.PI * k); x = sx; s = 0.72; r = sr; }
        tf(c.n, x, y, s, r); c.n.setAttribute("opacity", fade);
      };
      let extras = [], drain = -1, keep = false, lastT = 0;
      const tap = () => {
        const now = api.now();
        if (drain >= 0) return;
        if (extras.length >= 6) { drain = now; api.busy(0.7); api.poke(); return; }
        const i = extras.length, j = i % 3, ready = now + Math.max(0, START + 5 * STEP + LEN - lastT);
        const prev = extras.length ? extras[extras.length - 1].s + 0.55 : 0;
        const c = { n: mkCard(), j, slot: 2 + Math.floor(i / 3), s: Math.max(now, ready, prev) };
        extras.push(c); keep = true; api.busy(c.s - now + LEN + 0.2); api.poke();
      };
      button(sv, "Shake out another card", tap);
      return (t, now) => {
        lastT = t;
        if (drain >= 0 && now - drain > 0.55) { drain = -1; extras.forEach((c) => c.n.remove()); extras = []; api.seek(1.2); return; }
        const fade = drain >= 0 ? 1 - seg(now - drain, 0, 0.45) : 1;
        JX.forEach((x, i) => {
          const k = ob(seg(t, 0.1 + i * 0.1, 0.6 + i * 0.1)), tr = `translate(${x} ${JB}) scale(${0.6 + 0.4 * k}) translate(${-x} ${-JB})`;
          [backs[i], fronts[i]].forEach((g) => { g.setAttribute("transform", tr); g.setAttribute("opacity", seg(t, 0.1 + i * 0.1, 0.25 + i * 0.1)); });
          const lk = oc(seg(t, 0.6 + i * 0.1, 0.95 + i * 0.1)); labs[i].setAttribute("opacity", lk); labs[i].setAttribute("transform", `translate(0 ${12 * (1 - lk)})`);
        });
        const off = base.reduce((a, c) => a + shake(t - c.s), 0) + extras.reduce((a, c) => a + shake(now - c.s), 0);
        const sk = ob(seg(t, 0.3, 0.9));
        sieve.setAttribute("transform", `translate(${off} ${-50 * (1 - sk)}) rotate(${off * 0.3} 400 176)`); sieve.setAttribute("opacity", seg(t, 0.3, 0.45));
        const tk = ob(seg(t, 1.0, 1.4)); tf(onet, 400, 240, 0.5 + 0.5 * tk); onet.setAttribute("opacity", seg(t, 1.0, 1.1));
        base.forEach((c) => place(c, t - c.s, off, fade));
        extras.forEach((c) => place(c, now - c.s, off, fade));
        const dk = keep ? 1 : ob(seg(t, 7.6, 8.1)); tf(data, 400, 548 + 26 * (1 - dk)); data.setAttribute("opacity", keep ? 1 : seg(t, 7.6, 7.8));
      };
    },
  };

  /* ---- 3. a balance scale: the top tasks lose share, the rest gain ---- */
  SC.scales = {
    dur: 9, still: 9,
    build(svg, api) {
      const PX = 400, PY = 196, BL = 246, SL = 118, A0 = 4, A1 = 14;
      const sc = el("g", {}, svg);
      ring(sc, 40, 122, 720, 408, 30);
      el("ellipse", { cx: 400, cy: 506, rx: 170, ry: 12, fill: SOFT }, sc);
      const stand = el("g", {}, sc);
      el("path", { d: "M306 502 L330 468 H470 L494 502 Z", fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, stand);
      el("rect", { x: 388, y: PY, width: 24, height: 272, rx: 6, fill: LIL, stroke: INK, "stroke-width": 3 }, stand);
      const top = el("g", {}, sc), beam = el("g", {}, top);
      el("rect", { x: PX - BL - 12, y: PY - 9, width: 2 * BL + 24, height: 18, rx: 9, fill: LIL, stroke: INK, "stroke-width": 3 }, beam);
      [-BL, BL].forEach((x) => el("circle", { cx: PX + x, cy: PY, r: 7, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, beam));
      el("circle", { cx: PX, cy: PY, r: 15, fill: YEL, stroke: INK, "stroke-width": 3 }, top);
      const pan = (label) => {
        const g = el("g", {}, top);
        el("path", { d: `M0 0 L-96 ${SL} M0 0 L96 ${SL}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
        const load = el("g", { transform: `translate(0 ${SL})` }, g);
        el("path", { d: `M-104 ${SL} H104 Q100 ${SL + 26} 62 ${SL + 28} H-62 Q-100 ${SL + 26} -104 ${SL} Z`, fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        const lab = mono(g, 0, SL + 64, label, { "text-anchor": "middle", "font-weight": 700 });
        return { g, load, lab };
      };
      const L = pan("top 1% of tasks"), Rt = pan("all other tasks");
      const wt = el("g", {}, L.load), wtIn = el("g", {}, wt);
      el("path", { d: "M-20 -62 V-74 Q-20 -84 -10 -84 H10 Q20 -84 20 -74 V-62", fill: "none", stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, wtIn);
      el("path", { d: "M-50 0 L-38 -64 H38 L50 0 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, wtIn);
      const num = txt(wtIn, 0, 0, "", { "text-anchor": "middle", "font-size": 28, "font-weight": 700 });
      const blocks = [[-42, 0], [0, 0], [42, 0], [-21, 1], [21, 1], [0, 2]].map(([x, r]) => {
        const g = el("g", {}, Rt.load);
        el("rect", { x: x - 20, y: -24 - r * 24, width: 40, height: 24, rx: 6, fill: MINT, stroke: INK, "stroke-width": 2.5 }, g);
        return g;
      });
      const card = el("g", {}, svg);
      el("rect", { x: -164, y: -24, width: 340, height: 60, rx: 16, fill: LIL }, card);
      el("rect", { x: -170, y: -30, width: 340, height: 60, rx: 16, fill: SKY, stroke: INK, "stroke-width": 2.5 }, card);
      mono(card, 0, 8, "a share, not a total", { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
      let rw = null, keep = false, lastP = 0;
      button(sc, "Tip the scale back to October 2024", () => { rw = { from: [lastP], at: api.now() }; keep = true; api.seek(2.0); });
      return (t, now) => {
        const p = back(rw, now, seg(t, 2.8, 4.8), 0, 0.8); lastP = p;
        const s0 = oc(seg(t, 0, 0.5));
        stand.setAttribute("transform", `translate(0 502) scale(1 ${0.2 + 0.8 * s0}) translate(0 -502)`); stand.setAttribute("opacity", seg(t, 0, 0.15));
        const bk = ob(seg(t, 0.3, 0.9)); top.setAttribute("transform", `translate(0 ${-40 * (1 - bk)})`); top.setAttribute("opacity", seg(t, 0.3, 0.45));
        const a = A0 + (A1 - A0) * ob(seg(p, 0.1, 1)), ar = (a * Math.PI) / 180;
        beam.setAttribute("transform", `rotate(${a} ${PX} ${PY})`);
        tf(L.g, PX - BL * Math.cos(ar), PY - BL * Math.sin(ar)); tf(Rt.g, PX + BL * Math.cos(ar), PY + BL * Math.sin(ar));
        const wk = ob(seg(t, 1.1, 1.5)), ws = 1 - (6 / 32) * io(seg(p, 0, 0.8));
        tf(wt, 0, -50 * (1 - wk)); wt.setAttribute("opacity", seg(t, 1.1, 1.2));
        const pop = Math.sin(Math.PI * seg(p, 0.7, 1));
        wtIn.setAttribute("transform", `scale(${ws})`);
        num.textContent = `${Math.round(32 - 6 * io(seg(p, 0, 0.8)))}%`; tf(num, 0, -22, 1 + 0.15 * pop);
        blocks.forEach((b, i) => { const k = ob(seg(t, 1.3 + i * 0.08, 1.7 + i * 0.08)); b.setAttribute("transform", `translate(0 ${-40 * (1 - k)})`); b.setAttribute("opacity", seg(t, 1.3 + i * 0.08, 1.4 + i * 0.08)); });
        [L.lab, Rt.lab].forEach((n, i) => { const k = oc(seg(t, 1.9 + i * 0.1, 2.25 + i * 0.1)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${10 * (1 - k)})`); });
        const ck = keep ? 1 : ob(seg(t, 5.1, 5.6)); tf(card, 400, 74 - 30 * (1 - ck)); card.setAttribute("opacity", keep ? 1 : seg(t, 5.1, 5.25));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const title = txt(svg, 64, 184, "Anthropic Economic Index", { "font-size": 60, "font-weight": 700 });
      const sub = txt(svg, 66, 240, "What people actually use Claude for", { "font-size": 28, "font-weight": 500, fill: MUTE });
      const pill = el("g", {}, svg);
      el("rect", { x: -172, y: -23, width: 344, height: 46, rx: 23, fill: MINT, stroke: INK, "stroke-width": 2.5 }, pill);
      mono(pill, 0, 7.5, "Data through October 2026", { "text-anchor": "middle", "font-weight": 700 });
      const ab = el("g", {}, svg);
      el("rect", { x: 640, y: 282, width: 266, height: 186, rx: 22, fill: SOFT }, ab);
      el("rect", { x: 628, y: 270, width: 266, height: 186, rx: 22, fill: LIL, stroke: INK, "stroke-width": 3 }, ab);
      el("rect", { x: 646, y: 288, width: 230, height: 150, rx: 12, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, ab);
      const rows = [[YEL, YEL, YEL, BLUE, BLUE], [BLUE, BLUE, YEL, YEL, YEL], [YEL, BLUE, BLUE, BLUE, YEL]];
      const beads = [];
      rows.forEach((cols, r) => {
        const y = 318 + r * 45;
        el("path", { d: `M646 ${y} H876`, stroke: INK, "stroke-width": 3 }, ab);
        cols.forEach((c, i) => beads.push({ n: el("ellipse", { rx: 13, ry: 17, fill: c, stroke: INK, "stroke-width": 2.5 }, ab), x: 668 + i * 28 + (i >= [3, 2, 4][r] ? 60 : 0), y, d: 0.5 + (r * 5 + i) * 0.06 }));
      });
      return (t) => {
        [title, sub].forEach((n, i) => { const k = oc(seg(t, i * 0.12, 0.6 + i * 0.12)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${18 * (1 - k)})`); });
        const ak = ob(seg(t, 0.2, 0.8)); ab.setAttribute("transform", `translate(761 363) scale(${0.85 + 0.15 * ak}) translate(-761 -363)`); ab.setAttribute("opacity", seg(t, 0.2, 0.35));
        beads.forEach((b) => { const k = ob(seg(t, b.d, b.d + 0.45)); b.n.setAttribute("cx", b.x - 40 * (1 - k)); b.n.setAttribute("cy", b.y); b.n.setAttribute("opacity", seg(t, b.d, b.d + 0.1)); });
        const pk = ob(seg(t, 1.7, 2.2)); tf(pill, 236, 300, 0.6 + 0.4 * pk); pill.setAttribute("opacity", seg(t, 1.7, 1.85));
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
    let off = 0, raf = 0, seen = false, held = calm, started = false, busy = -1;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); draw(held ? sc.still : cl(now + off, 0, sc.dur), now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); const now = clock(); if (seen && !held && (now + off < sc.dur || now < busy)) raf = requestAnimationFrame(tick); };
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); }, busy: (s) => { busy = Math.max(busy, clock() + s); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : cl(fixed, 0, sc.dur), 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) {
        if (!started) { started = true; off = -clock(); }
        tick();
        if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); }
      } else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
