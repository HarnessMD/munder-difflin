/* Bright coded scenes for "Turn a crooked photo of a page into a flat scan with Adobe Scan". Vanilla JS, no library.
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
  const sm = (x) => x * x * (3 - 2 * x);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* shrink a set of text nodes together so the widest one fits */
  const fit = (nodes, max) => { let w = 0; nodes.forEach((n) => { w = Math.max(w, n.getComputedTextLength()); }); if (w > max) nodes.forEach((n) => n.setAttribute("font-size", (parseFloat(n.getAttribute("font-size")) * max) / w)); };
  /* the dashed focus ring; its clear fill is also the tap area */
  const ring = (g, a) => el("rect", Object.assign({ fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7", "stroke-linecap": "round", class: "mg-ring" }, a), g);
  /* a label card drawn around 0,0 */
  const card = (p, w, h, fill, label, o = {}) => {
    const g = el("g", {}, p), rx = o.rx || 14, sz = o.size || 22;
    if (o.shadow) el("rect", { x: -w / 2 + 8, y: -h / 2 + 8, width: w, height: h, rx, fill: o.shadow }, g);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx, fill, stroke: INK, "stroke-width": o.sw || 2.5 }, g);
    txt(g, 0, sz * 0.36, label, { "text-anchor": "middle", "font-family": MONO, "font-size": sz, "font-weight": 700 });
    return g;
  };
  /* thick coloured bars with a crisp ink outline: all ink first, then all colour */
  const bars = (p, ds, w, col) => { ds.forEach((d) => el("path", { d, stroke: INK, "stroke-width": w + 5, "stroke-linecap": "round", fill: "none" }, p)); ds.forEach((d) => el("path", { d, stroke: col, "stroke-width": w, "stroke-linecap": "round", fill: "none" }, p)); };
  const sx = (n, cx, k) => n.setAttribute("transform", `translate(${cx} 0) scale(${k} 1) translate(${-cx} 0)`);
  const zoom = (n, cx, cy, k) => n.setAttribute("transform", `translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`);
  const pt = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  const poly = (ps) => ps.map((p, i) => (i ? "L" : "M") + pt(p)).join(" ");

  /* ---- a sheet of paper as a warped grid, shared by the ruler scene and the title card ----
     off: corner offsets for top left, top right, bottom right, bottom left.
     bow(k, a): how far edge k (top, right, bottom, left) bends, at a from 0 to 1 along the way the ruler travels it;
     a positive bow bends the edge toward the middle of the page. */
  const sheet = (hw, hh, off, bow) => (u, v) => {
    const xa = (-hw + off[0][0]) * (1 - u) + (hw + off[1][0]) * u, ya = (-hh + off[0][1]) * (1 - u) + (-hh + off[1][1]) * u;
    const xb = (-hw + off[3][0]) * (1 - u) + (hw + off[2][0]) * u, yb = (hh + off[3][1]) * (1 - u) + (hh + off[2][1]) * u;
    const su = Math.sin(Math.PI * u), sv = Math.sin(Math.PI * v);
    return [xa + (xb - xa) * v - bow(1, v) * sv * u + bow(3, 1 - v) * sv * (1 - u), ya + (yb - ya) * v + bow(0, u) * su * (1 - v) - bow(2, 1 - u) * su * v];
  };
  /* the outline, its bottom right corner folded in by fu and fv */
  const edge = (P, fu = 0, fv = 0) => {
    const n = 24, p = [];
    for (let i = 0; i <= n; i++) p.push(P(i / n, 0));
    for (let i = 1; i <= n; i++) p.push(P(1, (i / n) * (1 - fv)));
    for (let i = 0; i <= n; i++) p.push(P((1 - fu) * (1 - i / n), 1));
    for (let i = 1; i < n; i++) p.push(P(0, 1 - i / n));
    return poly(p) + " Z";
  };
  /* lines of text on the page: from u a to u b at height v */
  const ROWS = [[0.14, 0.6, 0.15, BLUE, 9], [0.14, 0.86, 0.3, LIL, 6], [0.14, 0.78, 0.41, LIL, 6], [0.14, 0.86, 0.52, LIL, 6], [0.14, 0.7, 0.63, LIL, 6], [0.14, 0.84, 0.74, LIL, 6], [0.14, 0.54, 0.85, LIL, 6]];
  const rowsIn = (p) => ROWS.map(([a, b, v, stroke, w]) => ({ a, b, v, p: el("path", { fill: "none", stroke, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1", opacity: 0 }, p) }));
  const rowsAt = (rows, P, k) => rows.forEach((r, i) => {
    r.p.setAttribute("d", poly(Array.from({ length: 13 }, (_, j) => P(r.a + ((r.b - r.a) * j) / 12, r.v))));
    const w = k(i); r.p.setAttribute("stroke-dashoffset", 1 - w); r.p.setAttribute("opacity", w > 0 ? 1 : 0);
  });

  const SC = {};

  /* ---- 1. a curled, tilted page on a desk; a ruler slides along each edge and the page lies flat ---- */
  SC.ruler = {
    dur: 9, still: 9,
    build(svg, api) {
      const CX = 400, CY = 300, HW = 100, HH = 130, L = 88, RO = 18, A = 0.95, READY = 7.3;
      const T0 = 1.4, PD = 0.95, STEP = 1.25, END = T0 + 3 * STEP + PD;
      const OFF = [[12, 6], [-8, 12], [6, -2], [-6, -4]], BOW = [12, 6, -14, -8], ROT = -7;
      const C = [[-HW, -HH], [HW, -HH], [HW, HH], [-HW, HH]];
      const D = [[1, 0], [0, 1], [-1, 0], [0, -1]], N = [[0, -1], [1, 0], [0, 1], [-1, 0]];
      const REACH = [3, 0, 1, 2]; // the pass that ends at each corner
      let replays = 0;
      const desk = el("g", {}, svg);
      el("rect", { x: 160, y: 114, width: 500, height: 396, rx: 26, fill: LIL }, desk);
      el("rect", { x: 150, y: 104, width: 500, height: 396, rx: 26, fill: BLUE, stroke: INK, "stroke-width": 3 }, desk);
      const lab = card(svg, 210, 58, SKY, "Straighten", { size: 28, shadow: SOFT });
      const G = el("g", {}, svg);
      const hit = el("g", {}, G);
      ring(hit, { x: -126, y: -156, width: 252, height: 312, rx: 20 });
      const shade = el("path", { fill: LIL, transform: "translate(9 9)" }, hit);
      const paper = el("path", { fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, hit);
      const rows = rowsIn(hit);
      const flap = el("path", { fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, hit);
      const ruler = el("g", {}, G);
      el("rect", { x: -L / 2, y: -15, width: L, height: 30, rx: 5, fill: YEL, stroke: INK, "stroke-width": 2.5 }, ruler);
      let td = "";
      for (let i = 1; i < L / 8; i++) td += `M${-L / 2 + i * 8} 15 V${i % 5 === 0 ? 2 : 7} `;
      el("path", { d: td, stroke: INK, "stroke-width": 2, "stroke-linecap": "round", fill: "none" }, ruler);
      const note = card(svg, 500, 58, MINT, "a flattened and more readable scan", { shadow: LIL });
      button(hit, "Curl the page again and watch the ruler straighten it", () => { if (api.at() < READY) return; replays++; api.seek(A); });
      const rot = (v, a) => { const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
      const back = (i) => [-(L / 2) * D[i][0] + RO * N[i][0], -(L / 2) * D[i][1] + RO * N[i][1]]; // ruler centre from its leading end
      const REST = [-HW - RO, 0, 270];
      return (t) => {
        const R = replays > 0, k = (a, b, f = ob) => (R ? 1 : f(seg(t, a, b)));
        const kd = k(0, 0.55, oc); desk.setAttribute("opacity", cl(kd * 2)); zoom(desk, 400, 302, 0.94 + 0.06 * kd);
        const kl = k(0.55, 1.1); tf(lab, 400, 50 - 24 * (1 - kl)); lab.setAttribute("opacity", cl(kl * 2.5));
        const curl = R && t < T0 ? io(seg(t, A, T0)) : 1;
        const s = [0, 1, 2, 3].map((i) => io(seg(t, T0 + i * STEP, T0 + i * STEP + PD)));
        /* an edge goes straight just behind the ruler's leading end */
        const bow = (i, a) => BOW[i] * curl * (1 - sm(cl((s[i] * 1.4 - a) / 0.4)));
        const off = OFF.map((o, i) => { const f = curl * (1 - s[REACH[i]]); return [o[0] * f, o[1] * f]; });
        const P = sheet(HW, HH, off, bow);
        const fold = curl * (1 - io(cl((s[1] - 0.7) / 0.3))), fu = 0.2 * fold, fv = 0.16 * fold;
        const d = edge(P, fu, fv); paper.setAttribute("d", d); shade.setAttribute("d", d);
        rowsAt(rows, P, (i) => k(0.75 + i * 0.08, 1.15 + i * 0.08, io));
        if (fold > 0.01) { const a = P(1 - fu, 1), b = P(1, 1 - fv), c = P(1, 1); flap.setAttribute("d", `M${pt(a)} L${pt(b)} L${pt([a[0] + b[0] - c[0], a[1] + b[1] - c[1]])} Z`); flap.setAttribute("opacity", 1); }
        else flap.setAttribute("opacity", 0);
        /* the tilt eases out over the four passes, and the last of it settles with a small overshoot */
        const g = io(seg(t, T0, END)), settle = ob(seg(t, END, END + 0.6));
        const r = ROT * curl * (1 - 0.75 * g) * (t < END ? 1 : 1 - settle);
        const thump = 1 + 0.035 * Math.sin(Math.PI * seg(t, END, END + 0.45));
        const kp = k(0.3, 0.95);
        G.setAttribute("transform", `translate(${CX} ${CY - 40 * (1 - kp)}) rotate(${r}) scale(${thump})`); hit.setAttribute("opacity", cl(kp * 2.5));
        let rp;
        if (t < T0) {
          const p0 = [C[0][0] + back(0)[0], C[0][1] + back(0)[1], 360];
          if (R) { const e = io(seg(t, A, T0)); rp = [REST[0] + (p0[0] - REST[0]) * e, REST[1] + (p0[1] - REST[1]) * e, 270 + 90 * e]; }
          else rp = p0;
        } else if (t >= END) {
          const y0 = C[0][1] + back(3)[1], e = io(seg(t, END, END + 0.6));
          rp = [REST[0], y0 + (REST[1] - y0) * e, 270];
        } else {
          const i = Math.min(3, Math.floor((t - T0) / STEP)), lt = t - T0 - i * STEP, j = (i + 1) % 4;
          if (lt <= PD) { const f = s[i], lead = [C[i][0] + (C[j][0] - C[i][0]) * f, C[i][1] + (C[j][1] - C[i][1]) * f]; rp = [lead[0] + back(i)[0], lead[1] + back(i)[1], 90 * i]; }
          else { const e = io((lt - PD) / (STEP - PD)), v = rot(back(i), 90 * e); rp = [C[j][0] + v[0], C[j][1] + v[1], 90 * i + 90 * e]; }
        }
        const kr = k(1.0, 1.4);
        ruler.setAttribute("transform", `translate(${rp[0]} ${rp[1] - 20 * (1 - kr)}) rotate(${rp[2]})`); ruler.setAttribute("opacity", cl(kr * 2.5));
        const kn = k(6.65, 7.25); tf(note, 400, 548 + 26 * (1 - kn)); note.setAttribute("opacity", cl(kn * 2.5));
      };
    },
  };

  /* ---- 2. two cards on a clothesline: what Adobe lists as free and what it lists as Premium ---- */
  SC.clothesline = {
    dur: 8, still: 8,
    build(svg, api) {
      const X0 = 90, X1 = 710, Y0 = 150, GY = 500, kick = [-99, -99];
      const ground = el("rect", { x: 40, y: GY, width: 720, height: 16, rx: 8, fill: SOFT }, svg);
      const lineInk = el("path", { fill: "none", stroke: INK, "stroke-width": 12, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, svg);
      const lineCol = el("path", { fill: "none", stroke: BLUE, "stroke-width": 7, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, svg);
      const posts = [X0, X1].map((x) => {
        const g = el("g", {}, svg);
        bars(g, [`M${x} ${GY - 8} V${Y0 - 4}`], 16, YEL);
        el("rect", { x: x - 34, y: GY - 14, width: 68, height: 18, rx: 7, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
        el("circle", { cx: x, cy: Y0 - 8, r: 14, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
        return g;
      });
      const cards = [[250, MINT, LIL, "SCAN FOR FREE"], [550, LIL, SOFT, "Premium"]].map(([x, fill, shadow, s], i) => {
        const g = el("g", {}, svg);
        ring(g, { x: -140, y: -38, width: 280, height: 260, rx: 22 });
        el("rect", { x: -117, y: 22, width: 250, height: 190, rx: 14, fill: shadow }, g);
        el("rect", { x: -125, y: 14, width: 250, height: 190, rx: 14, fill, stroke: INK, "stroke-width": 3 }, g);
        const tg = el("g", {}, g);
        const tt = txt(tg, 0, 0, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 30, "font-weight": 700 });
        const peg = el("g", {}, g);
        el("rect", { x: -11, y: -25, width: 22, height: 52, rx: 7, fill: SKY, stroke: INK, "stroke-width": 2.5 }, peg);
        el("path", { d: "M-11 1 H11", stroke: INK, "stroke-width": 2 }, peg);
        button(g, `Swing the ${s} card on the line`, () => { if (api.at() < 2.2) return; kick[i] = api.now(); api.hold(4.5); });
        return { g, tg, tt, x };
      });
      fit(cards.map((c) => c.tt), 212);
      cards.forEach((c) => c.tt.setAttribute("y", parseFloat(c.tt.getAttribute("font-size")) * 0.36));
      const yl = (x, sag) => { const u = (x - X0) / (X1 - X0); return Y0 + 4 * sag * u * (1 - u); };
      return (t, now) => {
        sx(ground, 400, oc(seg(t, 0, 0.5)));
        posts.forEach((g, i) => { const kp = ob(seg(t, 0.1 + i * 0.1, 0.7 + i * 0.1)); g.setAttribute("transform", `translate(0 ${GY}) scale(1 ${Math.max(0.001, kp)}) translate(0 ${-GY})`); g.setAttribute("opacity", cl(kp * 3)); });
        const sag = 36 + 9 * Math.sin(Math.PI * seg(t, 1.9, 2.55));
        const kl = io(seg(t, 0.7, 1.4)), d = `M${X0} ${Y0} Q400 ${Y0 + 2 * sag} ${X1} ${Y0}`;
        [lineInk, lineCol].forEach((p) => { p.setAttribute("d", d); p.setAttribute("stroke-dashoffset", 1 - kl); p.setAttribute("opacity", kl > 0 ? 1 : 0); });
        cards.forEach((c, i) => {
          const t0 = 1.4 + i * 0.12, kc = ob(seg(t, t0, t0 + 0.6)), land = t0 + 0.5;
          let th = t > land ? 6 * Math.exp(-(t - land) / 1.1) * Math.sin((2 * Math.PI * (t - land)) / 1.25) : 0;
          const b0 = 4.4 + i * 0.15;
          if (t > b0) th += 3.5 * Math.exp(-(t - b0) / 0.9) * Math.sin((2 * Math.PI * (t - b0)) / 1.3);
          const dk = now - kick[i];
          if (dk > 0) th += 9 * Math.exp(-dk / 0.8) * Math.sin((2 * Math.PI * dk) / 1.15);
          tf(c.g, c.x, yl(c.x, sag) - 70 * (1 - kc), 1, th); c.g.setAttribute("opacity", cl(kc * 3));
          const kt = ob(seg(t, 2.2 + i * 0.12, 2.7 + i * 0.12));
          c.tg.setAttribute("transform", `translate(0 109) scale(${Math.max(0.001, kt)})`); c.tg.setAttribute("opacity", cl(kt * 3));
        });
      };
    },
  };

  /* ---- 3. an envelope rises from the shelf into a cloud; a lilac copy stays behind ---- */
  SC.envelope = {
    dur: 8, still: 8,
    build(svg, api) {
      const A = 1.3, READY = 5.4, HX = 210, SY = 420, HY = 396, FLY = 2.3, LAND = 4.3;
      const Q = [[HX, HY], [210, 262], [300, 168], [510, 132]];
      const bez = (s) => { const a = (1 - s) ** 3, b = 3 * s * (1 - s) ** 2, c = 3 * s * s * (1 - s), d = s ** 3; return [0, 1].map((j) => a * Q[0][j] + b * Q[1][j] + c * Q[2][j] + d * Q[3][j]); };
      let replays = 0;
      const shelf = el("g", {}, svg);
      el("rect", { x: 78, y: 478, width: 644, height: 22, rx: 8, fill: SOFT }, shelf);
      el("path", { d: "M170 492 h46 l-46 52 z M630 492 h-46 l46 52 z", fill: BLUE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, shelf);
      el("rect", { x: 70, y: 470, width: 660, height: 22, rx: 8, fill: BLUE, stroke: INK, "stroke-width": 3 }, shelf);
      const trailInk = el("path", { fill: "none", stroke: INK, "stroke-width": 13, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      const trail = el("path", { fill: "none", stroke: YEL, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      const env = (p, fill) => {
        const g = el("g", {}, p);
        el("rect", { x: -75, y: -50, width: 150, height: 100, rx: 9, fill, stroke: INK, "stroke-width": 3 }, g);
        el("path", { d: "M-72 47 L-16 4 M72 47 L16 4", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", fill: "none" }, g);
        el("path", { d: "M-72 -47 L0 10 L72 -47", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" }, g);
        return g;
      };
      const copy = env(svg, LIL);
      const note = card(svg, 384, 58, MINT, "keep copies on your phone", { shadow: LIL });
      const cloud = el("g", {}, svg);
      const BL = [[400, 150, 58], [500, 112, 78], [600, 140, 62], [365, 200, 50], [655, 200, 48]];
      const blob = (a, dx) => { el("rect", Object.assign({ x: 330 + dx, y: 150 + dx, width: 360, height: 100, rx: 50 }, a), cloud); BL.forEach(([x, y, r]) => el("circle", Object.assign({ cx: x + dx, cy: y + dx, r }, a), cloud)); };
      blob({ fill: LIL }, 10);
      blob({ fill: SKY, stroke: INK, "stroke-width": 6 }, 0);
      blob({ fill: SKY }, 0);
      const name = txt(cloud, 510, 228, "Adobe Document Cloud", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      const mover = el("g", {}, svg);
      ring(mover, { x: -98, y: -72, width: 196, height: 144, rx: 22 });
      env(mover, SOFT);
      button(mover, "Send the envelope up again", () => { if (api.at() < READY) return; replays++; api.seek(A); });
      return (t) => {
        const R = replays > 0, k = (a, b, f = ob) => (R ? 1 : f(seg(t, a, b)));
        sx(shelf, 400, k(0, 0.6, oc));
        const kc = k(0.25, 0.9); cloud.setAttribute("opacity", cl(kc * 2.5)); zoom(cloud, 510, 170, 0.85 + 0.15 * kc);
        const kt = k(0.7, 1.2, oc); name.setAttribute("opacity", kt); name.setAttribute("y", 228 + 10 * (1 - kt));
        const kd = k(0.5, 1.1), lift = R ? 1 : oc(seg(t, 1.5, 2.0));
        const s = R && t < FLY ? 1 - io(seg(t, A, 2.1)) : io(seg(t, FLY, LAND));
        const [x, y] = s > 0 ? bez(s) : [HX, SY - (SY - HY) * lift];
        const pop = Math.sin(Math.PI * seg(t, LAND, LAND + 0.45));
        tf(mover, x, y - 50 * (1 - kd), (1 - 0.4 * io(s)) * (1 + 0.14 * pop), -8 * Math.sin(Math.PI * s)); mover.setAttribute("opacity", cl(kd * 2.5));
        const ps = [[HX, SY], [HX, HY]], n = Math.ceil(48 * s);
        for (let j = 1; j <= n; j++) ps.push(bez((s * j) / n));
        const d = poly(ps);
        [trailInk, trail].forEach((p) => { p.setAttribute("d", d); p.setAttribute("opacity", s > 0.001 ? 1 : 0); });
        const kp = k(1.6, 2.1); tf(copy, HX, SY + 10 * (1 - kp), 0.8 + 0.2 * kp); copy.setAttribute("opacity", cl(kp * 2.5));
        const kn = k(4.75, 5.35); tf(note, 505, SY + 26 * (1 - kn)); note.setAttribute("opacity", cl(kn * 2.5));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 6, still: 6,
    build(svg) {
      const T = ["Turn a crooked photo", "of a page into a flat", "scan with Adobe Scan"].map((s) => txt(svg, 64, 0, s, { "font-size": 52, "font-weight": 700 }));
      fit(T, 520);
      const fs = parseFloat(T[0].getAttribute("font-size")), lh = Math.round(fs * 1.16), Y0 = 120, ulY = Y0 + 2 * lh + 24;
      const ul = el("path", { d: `M66 ${ulY} H${Math.round(62 + T[2].getComputedTextLength())}`, stroke: YEL, "stroke-width": 12, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1", opacity: 0 }, svg);
      const S = ["Adobe says it straightens a curved or", "tilted page as you scan it."].map((s) => txt(svg, 64, 0, s, { "font-size": 23, "font-weight": 500, fill: MUTE }));
      fit(S, 520);
      const subY = ulY + 48, chipY = subY + 56;
      const chips = [[LIL, "Shadow removal is a paid tool"], [SKY, "Scans are saved to Adobe Document Cloud storage"]].map(([fill, s], i) => {
        const g = el("g", {}, svg), sh = el("rect", { x: 6, y: 6, height: 44, rx: 12, fill: SOFT }, g), bx = el("rect", { x: 0, y: 0, height: 44, rx: 12, fill, stroke: INK, "stroke-width": 2.5 }, g);
        const tt = txt(g, 20, 28.5, s, { "font-family": MONO, "font-size": 18, "font-weight": 700 });
        return { g, sh, bx, tt, y: chipY + i * 58 };
      });
      fit(chips.map((c) => c.tt), 500);
      chips.forEach((c) => { const w = c.tt.getComputedTextLength() + 40; c.sh.setAttribute("width", w); c.bx.setAttribute("width", w); });
      const PX = 776, PY = 262, HW = 92, HH = 120;
      const OFF = [[12, 6], [-8, 12], [6, -2], [-6, -4]], BOW = [12, 6, -14, -8];
      const pg = el("g", {}, svg);
      const shade = el("path", { fill: LIL, transform: "translate(10 10)" }, pg);
      const paper = el("path", { fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, pg);
      const rows = rowsIn(pg);
      const dots = [0, 1, 2, 3].map(() => el("circle", { r: 10, fill: SKY, stroke: INK, "stroke-width": 2.5 }, pg));
      const UV = [[0, 0], [1, 0], [1, 1], [0, 1]];
      return (t) => {
        T.forEach((n, i) => { const k = ob(seg(t, 0.1 + i * 0.1, 0.7 + i * 0.1)); n.setAttribute("y", Y0 + i * lh + 22 * (1 - k)); n.setAttribute("opacity", cl(k * 2.5)); });
        const ku = io(seg(t, 0.8, 1.4)); ul.setAttribute("stroke-dashoffset", 1 - ku); ul.setAttribute("opacity", ku > 0 ? 1 : 0);
        S.forEach((n, i) => { const k = oc(seg(t, 1.1 + i * 0.08, 1.7 + i * 0.08)); n.setAttribute("y", subY + i * 31 + 14 * (1 - k)); n.setAttribute("opacity", k); });
        const curl = 1 - io(seg(t, 2.2, 3.3)), settle = ob(seg(t, 2.2, 3.4));
        const P = sheet(HW, HH, OFF.map((o) => [o[0] * curl, o[1] * curl]), (i) => BOW[i] * curl);
        const d = edge(P); paper.setAttribute("d", d); shade.setAttribute("d", d);
        rowsAt(rows, P, (i) => io(seg(t, 1.5 + i * 0.07, 1.9 + i * 0.07)));
        const pulse = Math.sin(Math.PI * seg(t, 3.2, 3.65));
        dots.forEach((n, i) => { const k = ob(seg(t, 1.6 + i * 0.08, 2.1 + i * 0.08)), p = P(UV[i][0], UV[i][1]); tf(n, p[0], p[1], Math.max(0.001, k * (1 + 0.25 * pulse))); n.setAttribute("opacity", cl(k * 3)); });
        const kc = ob(seg(t, 1.0, 1.6));
        pg.setAttribute("transform", `translate(${PX} ${PY}) rotate(${-8 * (1 - settle)}) scale(${(0.85 + 0.15 * kc) * (1 + 0.03 * pulse)})`); pg.setAttribute("opacity", cl(kc * 2.5));
        chips.forEach((c, i) => { const k = ob(seg(t, 3.5 + i * 0.12, 4.1 + i * 0.12)); c.g.setAttribute("transform", `translate(${64 - 30 * (1 - k)} ${c.y})`); c.g.setAttribute("opacity", cl(k * 2.5)); });
      };
    },
  };

  /* ---- player: plays once when in view, holds the final frame; a tap replays the action ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let pos = calm ? sc.dur : 0, last = 0, raf = 0, seen = false, until = 0;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const tick = () => {
      const now = clock();
      if (last) pos = Math.min(sc.dur, pos + now - last);
      last = now; draw(pos, now);
      if (seen && (pos < sc.dur || now < until)) raf = requestAnimationFrame(tick); else { raf = 0; last = 0; }
    };
    const run = () => { if (!seen) { draw(pos, clock()); return; } if (!raf) { last = clock(); raf = requestAnimationFrame(tick); } };
    const api = { now: clock, at: () => pos, seek: (s) => { pos = s; run(); }, hold: (s) => { until = Math.max(until, clock() + s); run(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { run(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { cancelAnimationFrame(raf); raf = 0; last = 0; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    draw(pos, clock());
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
