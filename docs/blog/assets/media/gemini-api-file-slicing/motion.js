/* Bright coded scenes for "Gemini API File Slicing". Vanilla JS, no library.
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
  const ob = (x, c = 1.70158) => 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const fade = (n, o) => n.setAttribute("opacity", o);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  // dashed focus and hover ring; its clear fill is also the tap target
  const ring = (p, x, y, w, h, r) => el("rect", { x, y, width: w, height: h, rx: r, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 3, "stroke-dasharray": "12 10" }, p);

  /* ---- shared pieces ---- */
  // a luggage tag centred on 0,0 with a punched hole and a mono label that can land on its own
  const tag = (p, label, fill, size) => {
    const g = el("g", {}, p), t = txt(g, 0, 0, label, { "font-family": MONO, "font-size": size, "font-weight": 700, "text-anchor": "middle" });
    let w = 0; try { w = t.getComputedTextLength(); } catch (e) { w = 0; }
    if (!(w > 0)) w = label.length * size * 0.6;
    const pad = size * 0.7, hole = size * 0.8, W = w + pad * 2 + hole, H = size * 1.9;
    g.insertBefore(el("rect", { x: -W / 2, y: -H / 2, width: W, height: H, rx: H * 0.3, fill, stroke: INK, "stroke-width": 3 }), t);
    g.insertBefore(el("circle", { cx: -W / 2 + hole * 0.62, cy: 0, r: size * 0.16, fill: "#fff", stroke: INK, "stroke-width": 2.5 }), t);
    t.setAttribute("x", hole / 2); t.setAttribute("y", size * 0.36);
    return { g, t, W, H };
  };
  const sparkle = (p, x, y, R) => { const g = el("g", {}, p); el("path", { d: `M0 ${-R} Q0 0 ${R} 0 Q0 0 0 ${R} Q0 0 ${-R} 0 Q0 0 0 ${-R} Z`, fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g); return { g, x, y }; };
  // three short shine strokes that grow out of a corner
  const shine = (p, x, y, angs, r0, len, w) => {
    const ls = angs.map(() => el("path", { stroke: INK, "stroke-width": w, "stroke-linecap": "round", fill: "none" }, p));
    return (k) => ls.forEach((l, i) => { const a = (angs[i] * Math.PI) / 180, r1 = r0 + len * k; l.setAttribute("d", `M${(x + Math.cos(a) * r0).toFixed(1)} ${(y + Math.sin(a) * r0).toFixed(1)} L${(x + Math.cos(a) * r1).toFixed(1)} ${(y + Math.sin(a) * r1).toFixed(1)}`); fade(l, k > 0.02 ? 1 : 0); });
  };
  // a sky cutting board with a handle and a lilac offset shadow
  const board = (p, x, y, w, h) => {
    const g = el("g", {}, p), hh = h * 0.62, hl = h * 1.6, hy = y + (h - hh) / 2;
    el("rect", { x: x + w - 20 + 12, y: hy + 12, width: hl, height: hh, rx: hh / 2, fill: LIL }, g);
    el("rect", { x: x + 12, y: y + 12, width: w, height: h, rx: h * 0.3, fill: LIL }, g);
    el("rect", { x: x + w - 20, y: hy, width: hl, height: hh, rx: hh / 2, fill: SKY, stroke: INK, "stroke-width": 3 }, g);
    el("circle", { cx: x + w - 20 + hl - hh * 0.55, cy: y + h / 2, r: hh * 0.2, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
    el("rect", { x, y, width: w, height: h, rx: h * 0.3, fill: SKY, stroke: INK, "stroke-width": 3 }, g);
    return g;
  };
  // a pan loaf seen from the side (straight sides, rounded shoulders, a domed top), cut into n slices standing on y = B
  const loaf = (p, X, B, W, Hh, n, lw) => {
    const sw = W / n, c = X + W / 2, R = Math.min(Hh * 0.45, W * 0.17), arch = Hh * 0.07;
    const flat = (x) => B - Hh + arch * Math.pow((x - c) / (W / 2), 2);
    const top = (x) => { const dx = Math.min(x - X, X + W - x); if (dx >= R) return flat(x); const ex = x - X < R ? X + R : X + W - R; return flat(ex) + R - Math.sqrt(Math.max(0, R * R - (R - dx) * (R - dx))); };
    return Array.from({ length: n }, (_, i) => {
      const a = X + i * sw, b = a + sw, pts = [], crust = [];
      for (let s = 0; s <= 40; s++) { const x = a + (sw * s) / 40; pts.push(`${x.toFixed(1)} ${top(x).toFixed(1)}`); }
      for (let s = 0; s <= 40; s++) { const x = a + lw + ((sw - 2 * lw) * s) / 40; crust.push(`${x.toFixed(1)} ${(top(x) + lw * 6).toFixed(1)}`); }
      const d = `M${a.toFixed(1)} ${B} L${pts.join(" L")} L${b.toFixed(1)} ${B} Z`;
      const g = el("g", {}, p), sh = el("path", { d, fill: LIL, opacity: 0, transform: `translate(${lw * 4} ${lw * 4})` }, g);
      el("path", { d, fill: SOFT }, g);
      const yel = el("path", { d, fill: YEL, opacity: 0 }, g);
      el("path", { d: `M${crust.join(" L")}`, fill: "none", stroke: MUTE, "stroke-width": lw * 0.85, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      el("path", { d, fill: "none", stroke: INK, "stroke-width": lw, "stroke-linejoin": "round" }, g);
      const m = a + sw / 2, h = B - top(m), u = sw * 0.065;
      [[-0.2, 0.42], [0.14, 0.7]].forEach(([dx, dy]) => el("path", { d: `M${(m + dx * sw - u).toFixed(1)} ${(B - h + h * dy).toFixed(1)} q${u} ${-u * 0.85} ${u * 2} 0`, stroke: MUTE, "stroke-width": lw, fill: "none", "stroke-linecap": "round" }, g));
      return { g, sh, yel, top: top(m) };
    });
  };

  const SC = {};

  /* ---- 1. five middle slices of a loaf lift out: pages 3 through 7 ---- */
  SC.loaf = {
    dur: 9, still: 9,
    build(svg, api) {
      const B = 890, X = 310, W = 980, HH = 360, LIFT = 150, UP = [2, 3, 4, 5, 6];
      const bd = board(svg, 210, B, 1180, 76);
      const hit = el("g", {}, svg);
      ring(hit, 286, 352, 1028, 566, 34);
      const S = loaf(hit, X, B, W, HH, 9, 3);
      UP.forEach((i) => hit.appendChild(S[i].g)); // lifted slices draw above their neighbours
      const glow = el("g", {}, svg);
      const sL = shine(glow, 494, 382, [200, 232, 264], 20, 34, 4), sR = shine(glow, 1106, 382, [340, 308, 276], 20, 34, 4);
      const sp = [[420, 470, 24], [1180, 470, 24], [456, 318, 15], [1146, 314, 17]].map(([x, y, r]) => sparkle(glow, x, y, r));
      const str = el("path", { stroke: INK, "stroke-width": 3, "stroke-linecap": "round", fill: "none" }, svg);
      const tg = tag(svg, "pages 3 through 7", BLUE, 46);
      button(hit, "Lift pages 3 through 7 again", () => api.replay(2.2));
      return (t) => {
        const bk = oc(seg(t, 0, 0.6)); tf(bd, 0, 40 * (1 - bk)); fade(bd, seg(t, 0, 0.3));
        S.forEach((s, i) => {
          const a = 0.35 + i * 0.08, e = oc(seg(t, a, a + 0.5)), j = UP.indexOf(i), k = j < 0 ? 0 : ob(seg(t, 2.4 + j * 0.1, 3.15 + j * 0.1));
          tf(s.g, j < 0 ? 0 : (j - 2) * 8 * k, -70 * (1 - e) - LIFT * k); fade(s.g, seg(t, a, a + 0.2));
          fade(s.yel, j < 0 ? 0 : oc(seg(t, 2.75 + j * 0.1, 3.2 + j * 0.1))); fade(s.sh, j < 0 ? 0 : cl(k));
        });
        const gk = oc(seg(t, 3.25, 3.65)); sL(gk); sR(gk);
        sp.forEach((s, j) => { const k = ob(seg(t, 3.3 + j * 0.09, 3.8 + j * 0.09)); tf(s.g, s.x, s.y, Math.max(0.001, k), 45 * (1 - k)); fade(s.g, k > 0.01 ? 1 : 0); });
        const d = ob(seg(t, 3.9, 4.6), 2.2), ty = 250 - 90 * (1 - d); tf(tg.g, 800, ty); fade(tg.g, seg(t, 3.9, 4.05));
        const sk = oc(seg(t, 4.35, 4.7)), y0 = ty + tg.H / 2; str.setAttribute("d", `M800 ${y0.toFixed(1)} V${lerp(y0, B - HH - LIFT, sk).toFixed(1)}`); fade(str, sk > 0.01 ? 1 : 0);
        const lk = oc(seg(t, 4.6, 5.1)); fade(tg.t, lk); tg.t.setAttribute("transform", `translate(0 ${(12 * (1 - lk)).toFixed(2)})`);
      };
    },
  };

  /* ---- 2. a ruler slides under a page and stops at three marks ---- */
  SC.ruler = {
    dur: 9.5, still: 9.5,
    build(svg, api) {
      const X0 = 80, K = 1.17, RY = 665, RH = 130, BOT = RY + RH, END = X0 + 1120 * K;
      const MK = [[280, LIL, "low 280"], [560, SKY, "medium 560"], [1120, MINT, "high 1,120"]].map(([v, c, s]) => ({ x: X0 + v * K, c, s }));
      const head = txt(svg, 990, 506, "tokens per page", { "text-anchor": "middle", "font-size": 100, "font-weight": 700, fill: BLUE });
      const rg = el("g", {}, svg), ru = el("g", {}, rg);
      ring(ru, 42, RY - 18, 1476, RH + 36, 28);
      el("rect", { x: 60, y: RY + 14, width: 1440, height: RH, rx: 18, fill: LIL }, ru);
      el("rect", { x: 60, y: RY, width: 1440, height: RH, rx: 18, fill: YEL, stroke: INK, "stroke-width": 3 }, ru);
      for (let i = 0; X0 + i * 28 * K < 1480; i++) { const x = X0 + i * 28 * K, L = i % 10 ? (i % 5 ? 22 : 36) : 54; el("path", { d: `M${x.toFixed(1)} ${BOT - 4} V${BOT - L}`, stroke: INK, "stroke-width": i % 5 ? 2.5 : 3, "stroke-linecap": "round" }, ru); }
      MK.forEach((m) => {
        m.dot = el("g", {}, ru); m.dotC = el("circle", { r: 15, fill: "#fff", stroke: INK, "stroke-width": 3 }, m.dot);
        m.hg = el("g", {}, rg); m.st = el("path", { stroke: INK, "stroke-width": 3, "stroke-linecap": "round", fill: "none" }, m.hg); m.tg = tag(m.hg, m.s, m.c, 40);
      });
      const PX = 80, PY = 255, PW = 300, PH = 450;
      const pd = `M${PX + 16} ${PY} H${PX + PW - 60} L${PX + PW} ${PY + 60} V${PY + PH - 16} Q${PX + PW} ${PY + PH} ${PX + PW - 16} ${PY + PH} H${PX + 16} Q${PX} ${PY + PH} ${PX} ${PY + PH - 16} V${PY + 16} Q${PX} ${PY} ${PX + 16} ${PY} Z`;
      const page = el("g", {}, svg);
      el("path", { d: pd, fill: LIL, transform: "translate(16 16)" }, page);
      el("path", { d: pd, fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, page);
      el("path", { d: `M${PX + PW - 60} ${PY} V${PY + 60} H${PX + PW} Z`, fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, page);
      const lines = [[150, 22], [214, 16], [236, 16], [180, 16], [222, 16], [150, 16], [206, 16], [176, 16]].map(([w, h], i) => { const r = el("rect", { x: PX + 34, y: PY + 52 + i * 44 + (i ? 14 : 0), width: w, height: h, rx: h / 2, fill: LIL }, page); r.w = w; return r; });
      button(ru, "Measure the page again", () => api.replay(0.95));
      const off = (t) => t < 2.1 ? lerp(1700, END - MK[0].x, ob(seg(t, 1, 2.1), 1.1)) : t < 5 ? lerp(END - MK[0].x, END - MK[1].x, ob(seg(t, 3.1, 4), 1.1)) : lerp(END - MK[1].x, 0, ob(seg(t, 5, 6.1), 1.5));
      const TE = [2.1, 4, 6.1];
      return (t) => {
        const pk = ob(seg(t, 0, 0.6)); page.setAttribute("transform", `translate(230 480) scale(${(0.9 + 0.1 * pk).toFixed(4)}) translate(-230 -480)`); fade(page, seg(t, 0, 0.25));
        lines.forEach((l, i) => l.setAttribute("width", (l.w * oc(seg(t, 0.3 + i * 0.07, 0.65 + i * 0.07))).toFixed(1)));
        const hk = oc(seg(t, 0.45, 1)); tf(head, 0, 30 * (1 - hk)); fade(head, hk);
        const o = off(t), v = (off(t + 0.02) - off(t - 0.02)) / 0.04; tf(rg, o, 0);
        let wob = 0; TE.forEach((te) => { if (t > te) wob += 5 * Math.exp(-5 * (t - te)) * Math.sin(13 * (t - te)) * (1 - seg(t, te + 0.9, te + 1.4)); });
        MK.forEach((m, i) => {
          const te = TE[i], p = seg(t, te, te + 0.35);
          m.dotC.setAttribute("fill", t >= te ? m.c : "#fff"); tf(m.dot, m.x, BOT, 1 + 0.45 * Math.sin(Math.PI * p));
          m.hg.setAttribute("transform", `translate(${m.x.toFixed(1)} ${BOT}) rotate(${(cl(v * 0.005, -10, 10) + wob).toFixed(3)})`);
          const dk = ob(seg(t, te + 0.15, te + 0.75), i === 2 ? 2.6 : 1.7), cy = 110 - 50 * (1 - dk);
          tf(m.tg.g, 0, cy); fade(m.tg.g, seg(t, te + 0.15, te + 0.3));
          m.st.setAttribute("d", `M0 15 V${(cy - m.tg.H / 2).toFixed(1)}`); fade(m.st, t > te + 0.15 ? 1 : 0);
          const lk = oc(seg(t, te + 0.6, te + 1)); fade(m.tg.t, lk); m.tg.t.setAttribute("transform", `translate(0 ${(10 * (1 - lk)).toFixed(2)})`);
        });
      };
    },
  };

  /* ---- 3. one slice is paid for with one coin from a piggy bank ---- */
  SC.piggybank = {
    dur: 9, still: 9,
    build(svg, api) {
      const DX = 150, DW = 400, SH = 108, GAP = 22, MID = 660, SEL = 2, PX = 1190, PY = 670, CX = 762, CY = MID;
      const cuts = [];
      const S = [0, 1, 2, 3, 4].map((i) => {
        const g = el("g", {}, svg);
        const d = i ? `M12 0 H${DW - 12} Q${DW} 0 ${DW} 12 V${SH - 12} Q${DW} ${SH} ${DW - 12} ${SH} H12 Q0 ${SH} 0 ${SH - 12} V12 Q0 0 12 0 Z` : `M12 0 H${DW - 44} L${DW} 44 V${SH - 12} Q${DW} ${SH} ${DW - 12} ${SH} H12 Q0 ${SH} 0 ${SH - 12} V12 Q0 0 12 0 Z`;
        const sh = el("path", { d, fill: LIL, transform: "translate(10 10)" }, g);
        el("path", { d, fill: SOFT }, g);
        const yel = el("path", { d, fill: YEL, opacity: 0 }, g);
        el("path", { d, fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        if (!i) el("path", { d: `M${DW - 44} 0 V44 H${DW} Z`, fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        [[30, 300 - ((i * 47) % 90)], [66, 250 - ((i * 61) % 110)]].forEach(([y, w]) => el("rect", { x: 28, y, width: w, height: 16, rx: 8, fill: LIL }, g));
        return { g, sh, yel };
      });
      // a cut line sweeps across the page at each seam, then fades as the slices part
      [0, 1, 2, 3].forEach(() => cuts.push(el("path", { stroke: INK, "stroke-width": 3, "stroke-linecap": "round", "stroke-dasharray": "10 9", fill: "none" }, svg)));
      const pig = el("g", {}, svg);
      ring(pig, 876, 398, 640, 506, 40);
      el("ellipse", { cx: PX, cy: PY + 226, rx: 250, ry: 16, fill: SOFT }, pig);
      el("path", { d: `M${PX + 244} ${PY - 20} c30 -6 46 -32 30 -46 c-15 -12 -36 6 -21 22 c13 14 38 10 54 -7`, stroke: INK, "stroke-width": 4, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, pig);
      el("path", { d: `M${PX - 190} ${PY - 110} L${PX - 170} ${PY - 196} L${PX - 108} ${PY - 140} Z`, fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, pig);
      [-160, -84, 80, 156].forEach((dx) => el("rect", { x: PX + dx, y: PY + 120, width: 58, height: 100, rx: 16, fill: MINT, stroke: INK, "stroke-width": 3 }, pig));
      el("ellipse", { cx: PX + 14, cy: PY + 14, rx: 250, ry: 190, fill: LIL }, pig);
      el("ellipse", { cx: PX, cy: PY, rx: 250, ry: 190, fill: MINT, stroke: INK, "stroke-width": 3 }, pig);
      el("ellipse", { cx: PX - 240, cy: PY + 10, rx: 36, ry: 52, fill: MINT, stroke: INK, "stroke-width": 3 }, pig);
      el("rect", { x: PX - 55, y: PY - 176, width: 110, height: 18, rx: 9, fill: SOFT, stroke: INK, "stroke-width": 3 }, pig);
      el("circle", { cx: PX + 35, cy: PY + 20, r: 100, fill: "#fff", stroke: INK, "stroke-width": 3 }, pig);
      const coins = [0, 1, 2, 3, 4].map((j) => el("rect", { x: PX + 35 - 54, y: PY + 20 + 82 - (j + 1) * 25, width: 108, height: 24, rx: 12, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, pig));
      const coin = el("g", {}, svg);
      el("circle", { r: 46, fill: BLUE, stroke: INK, "stroke-width": 3 }, coin);
      el("circle", { r: 31, fill: "none", stroke: INK, "stroke-width": 2.5 }, coin);
      const tg = tag(svg, "only for the slice you send", LIL, 44);
      button(pig, "Pay for one slice again", () => api.replay(2.2));
      return (t) => {
        const ys = [];
        S.forEach((s, i) => {
          const a = 0.1 + i * 0.08, e = oc(seg(t, a, a + 0.5)), c = oc(seg(t, 1.1 + Math.abs(i - 2) * 0.1, 1.7 + Math.abs(i - 2) * 0.1));
          let x = DX - 60 * (1 - e), sc = 1; const y = MID - SH / 2 + (i - 2) * (SH + GAP * c); ys.push(y);
          if (i === SEL) { const k = ob(seg(t, 2.4, 3.2)); x += 160 * k; sc = 1 + 0.04 * cl(k); fade(s.yel, oc(seg(t, 2.8, 3.2))); s.sh.setAttribute("transform", `translate(${(10 + 8 * cl(k)).toFixed(2)} ${(10 + 8 * cl(k)).toFixed(2)})`); }
          s.g.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) translate(${DW / 2} ${SH / 2}) scale(${sc.toFixed(4)}) translate(${-DW / 2} ${-SH / 2})`); fade(s.g, seg(t, a, a + 0.2));
        });
        cuts.forEach((n, g) => { const k = oc(seg(t, 0.6 + g * 0.08, 1.0 + g * 0.08)), y = (ys[g] + SH + ys[g + 1]) / 2; n.setAttribute("d", `M${DX - 26} ${y.toFixed(1)} H${(DX - 26 + (DW + 52) * k).toFixed(1)}`); fade(n, k > 0.02 ? 1 - seg(t, 1.45, 1.8) : 0); });
        const pk = ob(seg(t, 0.4, 1)), wg = seg(t, 3.4, 3.95), r = 2.6 * Math.sin(wg * Math.PI * 4) * (1 - wg);
        pig.setAttribute("transform", `translate(${PX} ${PY + 220}) rotate(${r.toFixed(3)}) scale(${(0.85 + 0.15 * pk).toFixed(4)}) translate(${-PX} ${-PY - 220})`); fade(pig, seg(t, 0.4, 0.6));
        coins.forEach((n, j) => { const a = 0.9 + j * 0.08, k = oc(seg(t, a, a + 0.4)); let y = -40 * (1 - k), o = seg(t, a, a + 0.1); if (j === 4) { y -= 34 * oc(seg(t, 3.8, 4.05)); o *= 1 - seg(t, 3.85, 4.05); } n.setAttribute("transform", `translate(0 ${y.toFixed(2)})`); fade(n, o); });
        const p = ob(seg(t, 3.95, 4.25)), a = io(seg(t, 4.25, 5.1)), l = seg(t, 5.1, 5.45), s = 0.5 + 0.5 * p, y0 = PY - 166 - 40 * p;
        const cx = (1 - a) * (1 - a) * PX + 2 * a * (1 - a) * 960 + a * a * CX, cy = (1 - a) * (1 - a) * y0 + 2 * a * (1 - a) * 250 + a * a * CY;
        const sx = (a > 0 && a < 1 ? 0.3 + 0.7 * Math.abs(Math.cos(Math.PI * 3 * a)) : 1) * (1 + 0.12 * Math.sin(Math.PI * l)), sy = 1 - 0.16 * Math.sin(Math.PI * l);
        coin.setAttribute("transform", `translate(${cx.toFixed(2)} ${cy.toFixed(2)}) scale(${(sx * s).toFixed(4)} ${(sy * s).toFixed(4)})`); fade(coin, seg(t, 3.95, 4.02));
        const d = ob(seg(t, 5.6, 6.3), 2.2); tf(tg.g, 800, 186 - 80 * (1 - d)); fade(tg.g, seg(t, 5.6, 5.75));
        const lk = oc(seg(t, 6.2, 6.7)); fade(tg.t, lk); tg.t.setAttribute("transform", `translate(0 ${(12 * (1 - lk)).toFixed(2)})`);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 1600, h: 900, dur: 4.5, still: 4.5,
    build(svg) {
      const T = [txt(svg, 96, 262, "Gemini API", { "font-size": 108, "font-weight": 700 }), txt(svg, 96, 384, "File Slicing", { "font-size": 108, "font-weight": 700 })];
      const ul = el("path", { stroke: YEL, "stroke-width": 16, "stroke-linecap": "round", fill: "none" }, svg);
      const sub = txt(svg, 98, 498, "read only the part of a file you need", { "font-size": 40, "font-weight": 500, fill: MUTE });
      const chips = [["only for the slice you send", LIL, 566], ["Gemini 3 and Gemini 4 models", SKY, 654]].map(([s, c, y]) => {
        const g = el("g", {}, svg), r = el("rect", { x: 0, y: 0, height: 64, rx: 32, fill: c, stroke: INK, "stroke-width": 2.5 }, g), tt = txt(g, 28, 43, s, { "font-family": MONO, "font-size": 30, "font-weight": 700 });
        let w = 0; try { w = tt.getComputedTextLength(); } catch (e) { w = 0; }
        if (!(w > 0)) w = s.length * 18;
        r.setAttribute("width", (w + 56).toFixed(1));
        return { g, y };
      });
      const bd = board(svg, 900, 640, 560, 58);
      const S = loaf(svg, 950, 640, 470, 228, 9, 2.5);
      [2, 3, 4, 5, 6].forEach((i) => svg.appendChild(S[i].g));
      const glow = el("g", {}, svg);
      const sL = shine(glow, 1034, 316, [200, 232, 264], 12, 22, 3.5), sR = shine(glow, 1336, 316, [340, 308, 276], 12, 22, 3.5);
      const sp = [[906, 420, 18], [1464, 420, 18], [944, 300, 12], [1428, 296, 13]].map(([x, y, r]) => sparkle(glow, x, y, r));
      return (t) => {
        T.forEach((n, i) => { const k = oc(seg(t, 0.1 + i * 0.1, 0.6 + i * 0.1)); tf(n, 0, 30 * (1 - k)); fade(n, k); });
        ul.setAttribute("d", `M100 424 H${(100 + 420 * oc(seg(t, 0.6, 1.1))).toFixed(1)}`); fade(ul, t > 0.6 ? 1 : 0);
        const sk = oc(seg(t, 0.8, 1.3)); tf(sub, 0, 20 * (1 - sk)); fade(sub, sk);
        chips.forEach((c, i) => { const k = ob(seg(t, 1 + i * 0.1, 1.5 + i * 0.1)); tf(c.g, 96 - 30 * (1 - k), c.y); fade(c.g, seg(t, 1 + i * 0.1, 1.2 + i * 0.1)); });
        const bk = oc(seg(t, 0.2, 0.7)); tf(bd, 0, 30 * (1 - bk)); fade(bd, seg(t, 0.2, 0.4));
        S.forEach((s, i) => {
          const a = 0.3 + i * 0.06, e = oc(seg(t, a, a + 0.4)), j = i - 2, up = j >= 0 && j < 5, k = up ? ob(seg(t, 1.4 + j * 0.08, 2.1 + j * 0.08)) : 0;
          tf(s.g, up ? (j - 2) * 4 * k : 0, -50 * (1 - e) - 96 * k); fade(s.g, seg(t, a, a + 0.15));
          fade(s.yel, up ? oc(seg(t, 1.7 + j * 0.08, 2.1 + j * 0.08)) : 0); fade(s.sh, up ? cl(k) : 0);
        });
        const gk = oc(seg(t, 2.2, 2.6)); sL(gk); sR(gk);
        sp.forEach((s, j) => { const k = ob(seg(t, 2.25 + j * 0.08, 2.7 + j * 0.08)); tf(s.g, s.x, s.y, Math.max(0.001, k), 45 * (1 - k)); fade(s.g, k > 0.01 ? 1 : 0); });
      };
    },
  };

  /* ---- player: plays once while in view and holds a calm final frame; a tap rewinds smoothly and plays again ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 1600, H = sc.h || 1200;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let t = calm ? sc.still : 0, raf = 0, last = 0, seen = false, playing = !calm, back = null, draw = () => {};
    const step = (ms) => {
      const dt = cl((ms - last) / 1000, 0, 0.05); last = ms;
      if (back) { back.k = cl(back.k + dt / 0.6); t = lerp(back.a, back.b, io(back.k)); if (back.k >= 1) back = null; }
      else if (playing) { t = Math.min(sc.dur, t + dt); if (t >= sc.dur) playing = false; }
      draw(t);
      raf = seen && (playing || back) ? requestAnimationFrame(step) : 0;
    };
    const run = () => { if (!raf && seen && (playing || back)) { last = performance.now(); raf = requestAnimationFrame(step); } };
    const api = { replay: (from) => { back = { a: t, b: from, k: 0 }; playing = true; run(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed); return; }
    draw(t);
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { run(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { cancelAnimationFrame(raf); raf = 0; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 100px "Space Grotesk"'), document.fonts.load('500 40px "Space Grotesk"'), document.fonts.load('700 40px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
