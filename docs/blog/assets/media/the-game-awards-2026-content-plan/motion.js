/* Bright coded scenes for "The Game Awards 2026: Predictions, Clips and Recaps With AI Agents". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const lab = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": 24, "font-weight": 700 }, a));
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
  let uid = 0; const nid = (p) => `mg-${p}-${++uid}`;
  const starD = (r, k = 0.48) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * k : r; d += (i ? "L" : "M") + (Math.cos(a) * rr).toFixed(2) + " " + (Math.sin(a) * rr).toFixed(2); } return d + "Z"; };
  const ring = (p, a) => el(a.rx != null && a.cx == null ? "rect" : "ellipse", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 9", "stroke-linecap": "round", class: "mg-ring" }, a), p);

  /* ---- a yellow trophy, base centre at 0,0 ---- */
  const trophy = (g) => {
    const hd = "M-70 -204 C-124 -206 -126 -128 -32 -127 M70 -204 C124 -206 126 -128 32 -127";
    el("path", { d: hd, stroke: INK, "stroke-width": 17, fill: "none", "stroke-linecap": "round" }, g);
    el("path", { d: hd, stroke: YEL, "stroke-width": 11, fill: "none", "stroke-linecap": "round" }, g);
    el("rect", { x: -62, y: -30, width: 124, height: 30, rx: 7, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: -42, y: -48, width: 84, height: 20, rx: 5, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("path", { d: "M-11 -46 L-8 -100 H8 L11 -46 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("ellipse", { cx: 0, cy: -100, rx: 24, ry: 8, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("path", { d: "M-78 -226 H78 C78 -150 52 -110 0 -106 C-52 -110 -78 -150 -78 -226 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("ellipse", { cx: 0, cy: -226, rx: 78, ry: 13, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("ellipse", { cx: 0, cy: -226, rx: 62, ry: 7, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
    el("path", { d: "M-56 -200 C-56 -170 -47 -147 -31 -133", stroke: "#fff", "stroke-width": 7, fill: "none", "stroke-linecap": "round" }, g);
  };
  /* ---- a lilac stand, top centre at 0,0; returns the plaque group ---- */
  const stand = (g) => {
    el("rect", { x: -108, y: 42, width: 240, height: 105, rx: 12, fill: SOFT }, g);
    el("rect", { x: -120, y: 30, width: 240, height: 105, rx: 12, fill: LIL, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: -92, y: 0, width: 184, height: 32, rx: 8, fill: LIL, stroke: INK, "stroke-width": 3 }, g);
    const p = el("g", {}, g);
    el("rect", { x: -94, y: 56, width: 188, height: 54, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, p);
    return p;
  };

  const SC = {};

  /* ---- 1. the trophy rises onto its stand; tap spins it and flips the tag ---- */
  SC.trophy = {
    dur: 9, still: 9,
    build(svg, api) {
      const CX = 320, TOP = 392, HX = CX + 186, HY = TOP + 84;
      const cid = nid("rise");
      el("rect", { x: 0, y: 0, width: 800, height: TOP + 2 }, el("clipPath", { id: cid }, el("defs", {}, svg)));
      const floor = el("ellipse", { cx: CX + 6, cy: TOP + 142, rx: 210, ry: 14, fill: SOFT }, svg);
      const btn = el("g", {}, svg);
      ring(btn, { cx: CX, cy: TOP - 122, rx: 160, ry: 152 });
      el("rect", { x: CX - 140, y: TOP - 262, width: 280, height: 264, fill: "#fff", "fill-opacity": 0 }, btn);
      const tro = el("g", {}, el("g", { "clip-path": `url(#${cid})` }, btn));
      trophy(tro);
      const st = el("g", {}, svg), plq = stand(st);
      const ptxt = lab(plq, 0, 92, "Thu 10 Dec", { "text-anchor": "middle", "font-size": 26 });
      const TD = "M-26 0 L-4 -32 H250 Q262 -32 262 -20 V20 Q262 32 250 32 H-4 Z";
      const tag = el("g", {}, svg), flip = el("g", {}, tag);
      el("path", { d: TD, fill: LIL, transform: "translate(8 8)" }, flip);
      el("path", { d: TD, fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, flip);
      el("circle", { r: 7, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, flip);
      const tt = lab(flip, 136, 9, "Peacock Theater", { "text-anchor": "middle" });
      const cord = el("path", { d: `M${CX + 120} ${TOP + 62} C${CX + 150} ${TOP + 62} ${HX - 34} ${HY} ${HX} ${HY}`, stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, svg);
      const SP = [[CX - 146, 178, 15], [CX + 150, 164, 17], [CX - 174, 292, 12], [CX + 172, 300, 13], [CX + 6, 110, 13], [CX - 84, 118, 10]];
      const stars = SP.map(([x, y, r]) => { const g = el("g", {}, svg); el("path", { d: starD(r), fill: BLUE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g); return { g, x, y }; });
      let tapAt = null;
      button(btn, "Spin the trophy", () => { tapAt = api.now(); api.poke(); });
      return (t, now) => {
        let s = tapAt == null ? -1 : now - tapAt;
        if (s > 4.2) { tapAt = null; s = -1; }
        const fk = oc(seg(t, 0, 0.5)); floor.setAttribute("opacity", fk); floor.setAttribute("rx", 210 * (0.6 + 0.4 * fk));
        const sk = seg(t, 0.2, 0.9); tf(st, CX, TOP + 50 * (1 - ob(sk))); st.setAttribute("opacity", oc(cl(sk * 2)));
        const rk = seg(t, 0.9, 2.1), spin = s >= 0 ? io(seg(s, 0, 1.1)) : 0, c = Math.cos(spin * Math.PI * 2);
        const sx = (c < 0 ? -1 : 1) * Math.max(0.04, Math.abs(c));
        tro.setAttribute("transform", `translate(${CX} ${TOP + 250 * (1 - ob(rk)) - 18 * Math.sin(Math.PI * spin)}) scale(${sx} 1)`);
        const pk = oc(seg(t, 1.9, 2.3)); ptxt.setAttribute("opacity", pk); ptxt.setAttribute("transform", `translate(0 ${10 * (1 - pk)})`);
        const amp = seg(t, 3.2, 3.8) * (1 - seg(t, 7.2, 8.4));
        stars.forEach((o, i) => { const a = 2.5 + i * 0.09, k = ob(seg(t, a, a + 0.45)), w = Math.sin((t - 2.5) * 4.2 + i * 1.7) * amp; tf(o.g, o.x, o.y, Math.max(0.001, k * (1 + 0.2 * w)), 14 * w); o.g.setAttribute("opacity", seg(t, a, a + 0.08)); });
        const gk = seg(t, 3.0, 4.6), ang = -64 * (1 - gk) * Math.exp(-3 * gk) * Math.cos(gk * 8);
        tag.setAttribute("transform", `translate(${HX} ${HY}) rotate(${ang})`); tag.setAttribute("opacity", oc(seg(t, 3.0, 3.25)));
        cord.setAttribute("opacity", oc(seg(t, 2.9, 3.2)));
        const lk = oc(seg(t, 3.9, 4.35));
        let fl = 0, word = "Peacock Theater";
        if (s >= 0) { const a = seg(s, 0.35, 0.85), b = seg(s, 3.3, 3.8); if (b > 0) { fl = b; word = b < 0.5 ? "Los Angeles" : "Peacock Theater"; } else { fl = a; word = a < 0.5 ? "Peacock Theater" : "Los Angeles"; } }
        if (tt.textContent !== word) tt.textContent = word;
        tt.setAttribute("opacity", lk); tt.setAttribute("transform", `translate(${16 * (1 - lk)} 0)`);
        flip.setAttribute("transform", `scale(1 ${Math.max(0.03, Math.abs(Math.cos(fl * Math.PI)))})`);
        return s >= 0;
      };
    },
  };

  /* ---- 2. a popcorn box fills as the checklist gets ticked; tap tips it out ---- */
  SC.popcorn = {
    dur: 10, still: 10,
    build(svg, api) {
      const BX = 226, BT = 268, BB = 504, TW = 112, BW = 84, PX = BX - BW, PY = BB;
      const LINES = ["Predictions post", "Watch party plan", "Live notes", "Winners recap"], TICK = [2.1, 3.5, 4.9, 6.3];
      const card = el("g", {}, svg);
      el("rect", { x: 394, y: 128, width: 360, height: 356, rx: 22, fill: LIL }, card);
      el("rect", { x: 382, y: 116, width: 360, height: 356, rx: 22, fill: SOFT, stroke: INK, "stroke-width": 3 }, card);
      const rows = LINES.map((s, i) => {
        const y = 184 + i * 80, g = el("g", {}, svg);
        el("rect", { x: 410, y: y - 20, width: 40, height: 40, rx: 9, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        const l = lab(g, 470, y + 8, s, { "font-size": 23 });
        const d = `M417 ${y - 1} L429 ${y + 12} L454 ${y - 24}`, tk = el("g", {}, g);
        const ps = [[INK, 11], [BLUE, 6]].map(([c, w]) => el("path", { d, stroke: c, "stroke-width": w, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1", "stroke-dashoffset": 1 }, tk));
        return { g, l, tk, ps, y };
      });
      const boxG = el("g", {}, svg);
      el("rect", { x: BX - 138, y: 90, width: 276, height: 442, rx: 28, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 9", "stroke-linecap": "round", class: "mg-ring" }, boxG);
      el("rect", { x: BX - 130, y: 98, width: 260, height: 426, fill: "#fff", "fill-opacity": 0 }, boxG);
      const tipG = el("g", {}, boxG);
      const trap = `M${BX - TW} ${BT} L${BX + TW} ${BT} L${BX + BW} ${BB} L${BX - BW} ${BB} Z`;
      el("path", { d: trap, fill: LIL, transform: "translate(12 10)" }, tipG);
      const pile = el("g", {}, tipG), puffs = [];
      [[7, 256], [6, 228], [5, 202], [4, 178]].forEach(([c, y], b) => {
        for (let j = 0; j < c; j++) {
          const r = 19 + ((j * 5 + b * 3) % 3) * 2, g = el("g", {}, pile);
          const lobes = [[-0.4, 0.16, 0.64], [0.4, 0.16, 0.64], [0, -0.3, 0.68]];
          lobes.forEach(([a, b, c]) => el("circle", { cx: a * r, cy: b * r, r: c * r, fill: SOFT, stroke: INK, "stroke-width": 5 }, g));
          lobes.forEach(([a, b, c]) => el("circle", { cx: a * r, cy: b * r, r: c * r, fill: SOFT }, g));
          el("path", { d: `M${-r * 0.45} ${r * 0.05} Q0 ${r * 0.45} ${r * 0.45} ${r * 0.05}`, stroke: MUTE, "stroke-width": 2, fill: "none", "stroke-linecap": "round" }, g);
          puffs.push({ g, b, j, n: puffs.length, x: BX + (j - (c - 1) / 2) * 31, y: y + (j % 2 ? -4 : 3) });
        }
      });
      el("path", { d: trap, fill: MINT }, tipG);
      for (let i = 1; i < 7; i += 2) { const tx = (u) => BX - TW + 2 * TW * u, bx = (u) => BX - BW + 2 * BW * u, a = i / 7, b = (i + 1) / 7; el("path", { d: `M${tx(a)} ${BT} L${tx(b)} ${BT} L${bx(b)} ${BB} L${bx(a)} ${BB} Z`, fill: SKY }, tipG); }
      el("path", { d: `M${BX - 109} ${BT + 24} H${BX + 109}`, stroke: INK, "stroke-width": 2.5 }, tipG);
      el("path", { d: trap, fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tipG);
      const top = el("g", {}, tipG);
      el("path", { d: starD(28), fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, top);
      let tipAt = null;
      button(boxG, "Tip out the popcorn and clear the ticks", () => { if (tipAt == null) { tipAt = api.now(); api.poke(); } });
      return (t, now) => {
        const s = tipAt == null ? -1 : now - tipAt;
        if (s >= 2.1) { tipAt = null; api.seek(1.5); return true; }
        const ck = oc(seg(t, 0.1, 0.7)); card.setAttribute("opacity", ck); card.setAttribute("transform", `translate(${50 * (1 - ck)} 0)`);
        const clr = s >= 0 ? 1 - seg(s, 0.15, 0.55) : 1;
        rows.forEach((r, i) => {
          const k = oc(seg(t, 0.45 + i * 0.1, 0.9 + i * 0.1)), lk = oc(seg(t, 0.6 + i * 0.1, 1.05 + i * 0.1));
          r.g.setAttribute("opacity", k); r.g.setAttribute("transform", `translate(${30 * (1 - k)} 0)`); r.l.setAttribute("opacity", lk);
          const tk = seg(t, TICK[i], TICK[i] + 0.35), pop = Math.sin(Math.PI * seg(t, TICK[i] + 0.2, TICK[i] + 0.5));
          r.ps.forEach((p) => p.setAttribute("stroke-dashoffset", 1 - oc(tk)));
          r.tk.setAttribute("opacity", tk > 0 ? clr : 0);
          r.tk.setAttribute("transform", `translate(435 ${r.y}) scale(${1 + 0.22 * pop}) translate(-435 ${-r.y})`);
        });
        const bk = seg(t, 0.25, 1.0); boxG.setAttribute("opacity", oc(cl(bk * 2)));
        const rot = s >= 0 ? -30 * io(seg(s, 0, 0.45)) * (1 - io(seg(s, 1.3, 1.85))) : 0, th = (rot * Math.PI) / 180;
        boxG.setAttribute("transform", `translate(0 ${70 * (1 - ob(bk))})`);
        tipG.setAttribute("transform", `rotate(${rot} ${PX} ${PY})`);
        const fall = (f, w) => { const wx = -(24 + w * 18) * f, wy = (-40 + 320 * f) * f; return [wx * Math.cos(th) + wy * Math.sin(th), -wx * Math.sin(th) + wy * Math.cos(th)]; };
        puffs.forEach((p) => {
          const a = TICK[p.b] + 0.25 + p.j * 0.07, k = seg(t, a, a + 0.45);
          let x = BX + (p.x - BX) * oc(k), y = 330 + (p.y - 330) * ob(k), o = k > 0 ? 1 : 0;
          if (s >= 0) { const f = seg(s, 0.25 + (p.n % 7) * 0.035, 1.05), [dx, dy] = fall(f, p.j % 3); x += dx; y += dy; o *= 1 - seg(f, 0.45, 1); }
          tf(p.g, x, y, 0.5 + 0.5 * oc(k)); p.g.setAttribute("opacity", o);
        });
        const sk = seg(t, 7.3, 7.9);
        let sy = 40 + 94 * ob(sk), sx = BX, so = oc(seg(t, 7.3, 7.42));
        if (s >= 0) { const f = seg(s, 0.2, 1.0), [dx, dy] = fall(f, 1); sx += dx; sy += dy; so *= 1 - seg(f, 0.45, 1); }
        tf(top, sx, sy, 0.6 + 0.4 * oc(sk), -40 * (1 - oc(sk))); top.setAttribute("opacity", so);
        return s >= 0;
      };
    },
  };

  /* ---- 3. a theatre marquee flips its sign; tap flips it back ---- */
  SC.marquee = {
    dur: 10, still: 10,
    build(svg, api) {
      const W = ["Predictions", "Live notes ", "   Recap   "], FL = [1.0, 3.4, 6.0], N = 11, TW = 38, GAP = 4, X0 = 400 - (N * TW + (N - 1) * GAP) / 2 + TW / 2, TY = 166, HIDE = 166, REST = 292;
      el("rect", { x: 120, y: 536, width: 560, height: 12, rx: 6, fill: SOFT }, svg);
      const posts = el("g", {}, svg);
      [170, 600].forEach((x) => el("rect", { x, y: 350, width: 30, height: 190, rx: 6, fill: BLUE, stroke: INK, "stroke-width": 3 }, posts));
      const ban = el("g", {}, svg);
      el("path", { d: "M300 370 V402 M500 370 V402", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, ban);
      const BD = "M248 400 H552 L534 428 L552 456 H248 L266 428 Z";
      el("path", { d: BD, fill: SOFT, transform: "translate(8 8)" }, ban);
      el("path", { d: BD, fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, ban);
      const btxt = lab(ban, 400, 438, "Thu 10 Dec", { "text-anchor": "middle", "font-size": 28 });
      const mq = el("g", {}, svg);
      el("rect", { x: 92, y: 42, width: 616, height: 352, rx: 38, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 9", "stroke-linecap": "round", class: "mg-ring" }, mq);
      el("rect", { x: 122, y: 72, width: 580, height: 316, rx: 30, fill: LIL }, mq);
      el("rect", { x: 110, y: 60, width: 580, height: 316, rx: 30, fill: BLUE, stroke: INK, "stroke-width": 3 }, mq);
      const bulbs = [];
      for (let i = 0; i < 16; i++) bulbs.push([130 + i * 36, 80]);
      for (let k = 1; k < 8; k++) bulbs.push([670, 80 + k * 34.5]);
      for (let i = 15; i >= 0; i--) bulbs.push([130 + i * 36, 356]);
      for (let k = 7; k >= 1; k--) bulbs.push([130, 80 + k * 34.5]);
      const bn = bulbs.map(([x, y]) => el("circle", { cx: x, cy: y, r: 8, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, mq));
      const TK = "M-56 -27 H56 V-9 A9 9 0 0 0 56 9 V27 H-56 V9 A9 9 0 0 0 -56 -9 Z";
      const tickets = [0, 1].map(() => {
        const g = el("g", {}, mq);
        el("path", { d: TK, fill: MINT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
        el("path", { d: "M26 -19 V19", stroke: INK, "stroke-width": 2, "stroke-dasharray": "3 5", "stroke-linecap": "round" }, g);
        el("path", { d: starD(12), fill: YEL, stroke: INK, "stroke-width": 2, "stroke-linejoin": "round", transform: "translate(-14 1)" }, g);
        return g;
      });
      el("rect", { x: 160, y: 100, width: 480, height: 132, rx: 18, fill: SOFT, stroke: INK, "stroke-width": 3 }, mq);
      const tiles = Array.from({ length: N }, (_, i) => {
        const g = el("g", {}, mq), inner = el("g", {}, g); tf(g, X0 + i * (TW + GAP), TY);
        el("rect", { x: -TW / 2, y: -42, width: TW, height: 84, rx: 7, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, inner);
        el("path", { d: `M${-TW / 2 + 4} 0 H${TW / 2 - 4}`, stroke: SOFT, "stroke-width": 3 }, inner);
        return { inner, c: txt(inner, 0, 18, "", { "text-anchor": "middle", "font-size": 50, "font-weight": 700 }) };
      });
      let backAt = null, from = null;
      const wordAt = (t) => (t >= FL[2] + 0.5 ? 2 : t >= FL[1] + 0.5 ? 1 : 0);
      button(mq, "Flip the sign back to Predictions", () => { if (backAt == null) { from = null; backAt = api.now(); api.poke(); } });
      const setTile = (tl, a, b, f) => {
        const sy = f < 0.5 ? Math.cos(Math.PI * f) : ob(seg(f, 0.5, 1));
        tl.inner.setAttribute("transform", `scale(1 ${Math.max(0.02, sy)})`);
        const ch = f < 0.5 ? a : b; if (tl.c.textContent !== ch) tl.c.textContent = ch;
      };
      return (t, now) => {
        const s = backAt == null ? -1 : now - backAt;
        if (s >= 1.4) { backAt = null; api.seek(2.7); return true; }
        if (s >= 0 && from == null) from = wordAt(t);
        const bk = seg(t, 0, 0.7);
        tf(mq, 0, 60 * (1 - ob(bk))); mq.setAttribute("opacity", oc(cl(bk * 2)));
        tf(posts, 0, 60 * (1 - ob(bk))); posts.setAttribute("opacity", oc(cl(bk * 2)));
        tiles.forEach((tl, i) => {
          if (s >= 0) { setTile(tl, W[from][i], W[0][i], seg(s, i * 0.06, i * 0.06 + 0.34)); return; }
          let a = " ", b = W[0][i], f = seg(t, FL[0] + i * 0.08, FL[0] + i * 0.08 + 0.34);
          for (let w = 1; w < 3; w++) if (t >= FL[w] + i * 0.08) { a = W[w - 1][i]; b = W[w][i]; f = seg(t, FL[w] + i * 0.08, FL[w] + i * 0.08 + 0.34); }
          if (a === " " && b === " ") f = 1;
          setTile(tl, a, b, f);
        });
        [[FL[1] + 0.3, -1], [FL[2] + 0.3, 1]].forEach(([t0, side], i) => {
          const k1 = seg(t, t0, t0 + 0.55), k2 = io(seg(t, t0 + 0.9, t0 + 1.5));
          let x = 400 + side * 100 * k2, y = HIDE + (REST - HIDE) * ob(k1), r = side * 6 * k2;
          if (s >= 0) { const k = io(seg(s, 0, 0.6)); x += (400 - x) * k; y += (HIDE - y) * k; r *= 1 - k; }
          tickets[i].setAttribute("transform", `translate(${x} ${y}) rotate(${r})`); tickets[i].setAttribute("opacity", k1 > 0 ? 1 : 0);
        });
        const chase = t > 2.3 && t < 7.8, step = Math.floor(t * 7);
        bn.forEach((b, i) => { const on = t >= 0.5 + i * 0.022 && !(chase && (i + step) % 3 === 0); b.setAttribute("fill", on ? YEL : SOFT); });
        const nk = seg(t, 1.9, 2.5); ban.setAttribute("transform", `translate(0 ${-30 * (1 - ob(nk))})`); ban.setAttribute("opacity", oc(cl(nk * 2)));
        const lk = oc(seg(t, 2.4, 2.8)); btxt.setAttribute("opacity", lk); btxt.setAttribute("transform", `translate(0 ${8 * (1 - lk)})`);
        return s >= 0;
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 3, still: 3,
    build(svg) {
      const parts = [], add = () => { const g = el("g", {}, svg); parts.push(g); return g; };
      txt(add(), 52, 126, "The Game Awards", { "font-size": 56, "font-weight": 700 });
      const g2 = add(); el("path", { d: "M56 210 H186", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round" }, g2); txt(g2, 52, 192, "2026", { "font-size": 56, "font-weight": 700 });
      txt(add(), 52, 252, "Predictions, clips and recaps with an AI agent team", { "font-size": 19, "font-weight": 500, fill: MUTE });
      [[288, "Thu 10 Dec, Peacock Theater, Los Angeles", SKY], [340, "Grand Theft Auto VI leads with eight nominations", MINT]].forEach(([y, s, col]) => {
        const g = add(), w = s.length * 9 + 30;
        el("rect", { x: 57, y: y + 5, width: w, height: 38, rx: 19, fill: LIL }, g);
        el("rect", { x: 52, y, width: w, height: 38, rx: 19, fill: col, stroke: INK, "stroke-width": 2.5 }, g);
        lab(g, 67, y + 25, s, { "font-size": 15 });
      });
      const tg = el("g", {}, svg);
      el("ellipse", { cx: 6, cy: 142, rx: 140, ry: 12, fill: SOFT }, tg);
      el("path", { d: starD(17), fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round", transform: "translate(0 84)" }, stand(el("g", {}, tg))); trophy(el("g", {}, tg));
      return (t) => {
        parts.forEach((g, i) => { const k = oc(seg(t, 0.1 + i * 0.09, 0.55 + i * 0.09)); g.setAttribute("opacity", k); g.setAttribute("transform", `translate(${-24 * (1 - k)} 0)`); });
        const k = seg(t, 0.5, 1.4); tg.setAttribute("transform", `translate(664 ${308 + 40 * (1 - ob(k))}) scale(${0.8 * (0.7 + 0.3 * ob(k))})`); tg.setAttribute("opacity", oc(cl(k * 2)));
      };
    },
  };

  /* ---- player: starts when first in view, plays once and rests on the final frame ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let off = 0, raf = 0, seen = false, held = calm, begun = false;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(), t = held ? sc.still : cl(now + off, 0, sc.dur); return draw(t, now) || t < sc.dur; };
    const tick = () => { cancelAnimationFrame(raf); const more = frame(); cancelAnimationFrame(raf); if (seen && !held && more) raf = requestAnimationFrame(tick); };
    const api = {
      now: clock,
      seek: (s) => { off = (calm ? sc.still : s) - clock(); held = false; begun = true; tick(); },
      poke: () => { if (held) { held = false; off = sc.still - clock(); } begun = true; tick(); },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) {
        if (!begun) { begun = true; off = -clock(); }
        tick();
        if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); }
      } else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
