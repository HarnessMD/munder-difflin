/* Bright coded scenes for "Anthropic's lattice cryptography papers". Vanilla JS, no library.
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
  const obk = (x, c) => 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* a pill tag drawn around 0,0 with a soft offset shadow; labels in JetBrains Mono (0.6 em per glyph) */
  const tag = (p, label, fill, size = 30) => {
    const g = el("g", {}, p), w = label.length * size * 0.6 + 52, h = size + 32;
    el("rect", { x: -w / 2 + 8, y: -h / 2 + 8, width: w, height: h, rx: h / 2, fill: SOFT }, g);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill, stroke: INK, "stroke-width": 3 }, g);
    txt(g, 0, size * 0.36, label, { "text-anchor": "middle", "font-family": MONO, "font-size": size, "font-weight": 700 });
    return { g, w, h };
  };
  /* a diamond lattice: rows of dots, each joined to the two nearest dots in the next row */
  const lattice = (p, rows, r, lw) => {
    const lines = el("g", {}, p), dots = [];
    rows.forEach((row, j) => {
      const next = rows[j + 1] || [];
      row.forEach(([x, y]) => next.forEach(([x2, y2]) => { if (Math.abs(x2 - x) < 40) el("path", { d: `M${x} ${y} L${x2} ${y2}`, stroke: BLUE, "stroke-width": lw, "stroke-linecap": "round" }, lines); }));
    });
    rows.forEach((row, j) => row.forEach(([x, y]) => dots.push({ j, x, y, n: el("circle", { cx: 0, cy: 0, r, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, p) })));
    return { lines, dots };
  };

  const SC = {};

  /* ---- 1. a telescope zooms in, the galaxy stays just as far away ---- */
  SC.telescope = {
    w: 1600, h: 1200, dur: 9, still: 9,
    build(svg, api) {
      const G = [1320, 250], A = [420, 770], P = [420, 712], ANG = (Math.atan2(G[1] - P[1], G[0] - P[0]) * 180) / Math.PI, ID = 3.4;
      let act = -1e9;
      const CLEAR = [[548, 914, 806, 994], [1212, 372, 1432, 450]];
      /* sky dots stream out from the galaxy; their base spots are spread by fixed steps, no randomness */
      const dots = Array.from({ length: 26 }, (_, i) => ({ a: ((112 + ((i * 67) % 120)) * Math.PI) / 180, r0: (i * 389) % 1010, d: 1.5 + i * 0.06, n: el("circle", { r: 5, fill: SKY }, svg) }));
      /* galaxy */
      const gal = el("g", {}, svg);
      el("ellipse", { rx: 200, ry: 128, fill: SOFT }, gal);
      const gStr = el("path", { d: "M0 30 V130", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, gal);
      const inkA = [0, 1].map(() => el("path", { fill: "none", stroke: INK, "stroke-width": 21, "stroke-linecap": "round", "stroke-linejoin": "round" }, gal));
      const lilA = [0, 1].map(() => el("path", { fill: "none", stroke: LIL, "stroke-width": 15, "stroke-linecap": "round", "stroke-linejoin": "round" }, gal));
      const specks = [3.0, 4.5, 6.1].flatMap((th) => [0, Math.PI].map((o) => ({ th, o, n: el("circle", { r: 7, fill: LIL, stroke: INK, "stroke-width": 2.5 }, gal) })));
      el("ellipse", { rx: 44, ry: 28, fill: LIL, stroke: INK, "stroke-width": 3 }, gal);
      el("ellipse", { cx: -12, cy: -7, rx: 13, ry: 7, fill: "#fff" }, gal);
      const arm = (rot, off) => { let d = ""; for (let k = 0; k <= 40; k++) { const th = 0.5 + k * 0.17, r = 30 * Math.exp(0.19 * th), a = th + rot + off; d += (k ? "L" : "M") + (Math.cos(a) * r).toFixed(1) + " " + (Math.sin(a) * r * 0.62).toFixed(1); } return d; };
      const tG = tag(svg, "galactic", YEL);
      /* telescope on its tripod: the button */
      const scope = el("g", {}, svg);
      el("rect", { x: 178, y: 428, width: 706, height: 690, rx: 44, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 3, "stroke-dasharray": "10 12" }, scope);
      const ground = el("ellipse", { cx: A[0], cy: 1080, rx: 240, ry: 24, fill: SOFT }, scope);
      const legs = [[440, 1050], [255, 1075], [590, 1075]].map(([x, y]) => {
        const g = el("g", {}, scope);
        el("path", { d: `M${A[0]} ${A[1]} L${x} ${y}`, stroke: INK, "stroke-width": 25, "stroke-linecap": "round" }, g);
        el("path", { d: `M${A[0]} ${A[1]} L${x} ${y}`, stroke: BLUE, "stroke-width": 19, "stroke-linecap": "round" }, g);
        return g;
      });
      const mount = el("g", {}, scope);
      el("rect", { x: -32, y: -34, width: 64, height: 64, rx: 14, fill: BLUE, stroke: INK, "stroke-width": 3 }, mount);
      const tube = el("g", {}, scope);
      el("rect", { x: -166, y: -44, width: 320, height: 112, rx: 12, fill: SOFT }, tube);
      const sec = (hh, w, ring) => {
        const g = el("g", {}, tube);
        el("rect", { x: -w, y: -hh, width: w, height: hh * 2, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
        if (ring) el("rect", { x: -20, y: -hh - 5, width: 20, height: hh * 2 + 10, rx: 6, fill: ring, stroke: INK, "stroke-width": 3 }, g);
        else el("ellipse", { cx: 0, cy: 0, rx: 12, ry: hh, fill: SKY, stroke: INK, "stroke-width": 3 }, g);
        return g;
      };
      const s2 = sec(30, 190, null), s1 = sec(42, 200, SOFT);
      el("rect", { x: -236, y: -19, width: 70, height: 38, rx: 9, fill: "#fff", stroke: INK, "stroke-width": 3 }, tube);
      el("rect", { x: -180, y: -56, width: 320, height: 112, rx: 12, fill: "#fff", stroke: INK, "stroke-width": 3 }, tube);
      el("rect", { x: 112, y: -61, width: 30, height: 122, rx: 8, fill: LIL, stroke: INK, "stroke-width": 3 }, tube);
      el("path", { d: "M-40 -56 V-72 M30 -56 V-72", stroke: INK, "stroke-width": 3 }, tube);
      el("rect", { x: -70, y: -94, width: 120, height: 24, rx: 9, fill: "#fff", stroke: INK, "stroke-width": 3 }, tube);
      el("circle", { cx: 0, cy: 0, r: 11, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, tube);
      const aStr = el("path", { d: "M514 940 L560 950", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, scope);
      const tA = tag(scope, "asymptotic", MINT);
      button(scope, "Zoom the telescope again", () => { act = api.now(); api.hold(ID + 0.1); });
      return (t, now) => {
        const s = now - act, on = s >= 0 && s < ID;
        ground.setAttribute("transform", `translate(${A[0]} 0) scale(${oc(seg(t, 0, 0.5))} 1) translate(${-A[0]} 0)`);
        legs.forEach((g, i) => { const k = ob(seg(t, 0.15 + i * 0.09, 0.75 + i * 0.09)); g.setAttribute("transform", `translate(${A[0]} ${A[1]}) scale(${k}) translate(${-A[0]} ${-A[1]})`); });
        tf(mount, A[0], 742, ob(seg(t, 0.45, 0.95)));
        const kt = ob(seg(t, 0.7, 1.4));
        tube.setAttribute("transform", `translate(${P[0]} ${P[1] - 90 * (1 - kt)}) rotate(${ANG})`); tube.setAttribute("opacity", seg(t, 0.7, 0.85));
        let z = obk(seg(t, 2.6, 5.6), 1.2);
        if (on) z = s < 0.75 ? 1 - io(s / 0.75) : obk(seg(s, 0.85, 2.95), 1.2);
        const f1 = 150 + 125 * z, f2 = f1 + 30 + 150 * z;
        s1.setAttribute("transform", `translate(${f1} 0)`); s2.setAttribute("transform", `translate(${f2} 0)`);
        /* the galaxy turns slowly and never changes size */
        const kg = ob(seg(t, 1.0, 1.8)), rot = -3.5 * oc(seg(t, 1.0, 8.8)) - (on ? Math.PI * io(seg(s, 0.3, 3.3)) : 0);
        tf(gal, G[0], G[1], 0.5 + 0.5 * kg); gal.setAttribute("opacity", seg(t, 1.0, 1.2));
        [0, 1].forEach((i) => { const d = arm(rot, i * Math.PI); inkA[i].setAttribute("d", d); lilA[i].setAttribute("d", d); });
        specks.forEach((p) => { const r = 30 * Math.exp(0.19 * p.th) * 1.2, a = p.th + rot + p.o + 0.25; p.n.setAttribute("cx", Math.cos(a) * r); p.n.setAttribute("cy", Math.sin(a) * r * 0.62); });
        const dr = 1010 * io(seg(t, 2.4, 6.2)) + (on ? 1010 * io(seg(s, 0.8, 3.1)) : 0);
        dots.forEach((p) => {
          const r = 140 + ((p.r0 + dr) % 1010), x = G[0] + Math.cos(p.a) * r, y = G[1] + Math.sin(p.a) * r;
          const clear = Math.min(...CLEAR.map(([a, b, c, d]) => Math.hypot(Math.max(a - x, 0, x - c), Math.max(b - y, 0, y - d))));
          p.n.setAttribute("cx", x.toFixed(1)); p.n.setAttribute("cy", y.toFixed(1));
          p.n.setAttribute("r", (3.5 + (7 * (r - 140)) / 1010).toFixed(2));
          p.n.setAttribute("opacity", seg(t, p.d, p.d + 0.3) * seg(r, 140, 260) * (1 - seg(r, 1060, 1150)) * seg(clear, 8, 44) * (1 - seg(y, 1110, 1170)));
        });
        /* the two labels land last, asymptotic after galactic */
        const k1 = ob(seg(t, 6.0, 6.6)), bump = on ? 0.07 * Math.sin(Math.PI * seg(s, 2.85, 3.35)) : 0;
        tf(tG.g, G[0], 410 - 40 * (1 - k1), 0.7 + 0.3 * k1 + bump); tG.g.setAttribute("opacity", seg(t, 6.0, 6.15)); gStr.setAttribute("opacity", seg(t, 6.0, 6.3));
        const k2 = ob(seg(t, 6.7, 7.3));
        tf(tA.g, 674, 952 - 40 * (1 - k2), 0.7 + 0.3 * k2); tA.g.setAttribute("opacity", seg(t, 6.7, 6.85)); aStr.setAttribute("opacity", seg(t, 6.75, 7.0));
      };
    },
  };

  /* ---- 2. a ruler stretches toward a lattice gate and stops well short ---- */
  SC.latticegate = {
    w: 1600, h: 1200, dur: 9, still: 9,
    build(svg, api) {
      const X0 = 110, LMAX = 680, ID = 4.4;
      let act = -1e9;
      svg = el("g", { transform: "translate(0 -50)" }, svg);
      /* mint path up to the gate, with soft white stepping stones */
      const pd = "M60 1300 C 380 1150, 660 1190, 880 1080 S 1150 965, 1220 945";
      const pInk = el("path", { d: pd, fill: "none", stroke: INK, "stroke-width": 84, "stroke-linecap": "round" }, svg);
      const pMint = el("path", { d: pd, fill: "none", stroke: MINT, "stroke-width": 78, "stroke-linecap": "round" }, svg);
      const PL = pMint.getTotalLength();
      [pInk, pMint].forEach((n) => n.setAttribute("stroke-dasharray", `${PL + 60} ${PL + 60}`));
      const stones = [0.12, 0.3, 0.48, 0.66, 0.84].map((f) => { const p = pMint.getPointAtLength(PL * f); return { f, n: el("ellipse", { cx: p.x, cy: p.y, rx: 22 - 8 * f, ry: 10 - 3 * f, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, svg) }; });
      /* the gate: two dotted posts, an arch and a diamond lattice panel, closed */
      const gate = el("g", {}, svg), PX = [1010, 1430];
      el("path", { d: "M1010 500 Q1220 420 1430 500", fill: "none", stroke: BLUE, "stroke-width": 7, "stroke-linecap": "round" }, gate);
      PX.forEach((x) => el("path", { d: `M${x} 900 V500`, stroke: BLUE, "stroke-width": 9, "stroke-linecap": "round" }, gate));
      const rows = Array.from({ length: 9 }, (_, j) => (j % 2 ? Array.from({ length: 7 }, (_, i) => [1076 + 48 * i, 540 + 40 * j]) : Array.from({ length: 8 }, (_, i) => [1052 + 48 * i, 540 + 40 * j])));
      rows.forEach((row) => { if (row.length === 8) { el("path", { d: `M1010 ${row[0][1]} H1052 M1388 ${row[0][1]} H1430`, stroke: BLUE, "stroke-width": 5 }, gate); } });
      const lat = lattice(gate, rows, 11, 5);
      const posts = [];
      PX.forEach((x) => { for (let m = 0; m <= 10; m++) posts.push({ m, x, y: 900 - 40 * m, n: el("circle", { r: 14, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, gate) }); });
      const arch = Array.from({ length: 9 }, (_, i) => { const u = 0.1 + i * 0.1, x = (1 - u) * (1 - u) * 1010 + 2 * u * (1 - u) * 1220 + u * u * 1430, y = (1 - u) * (1 - u) * 500 + 2 * u * (1 - u) * 420 + u * u * 500; return { i, x, y, n: el("circle", { r: 11, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, gate) }; });
      el("rect", { x: 1402, y: 704, width: 46, height: 30, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 3 }, gate);
      /* the sign over the gate */
      const sign = el("g", {}, svg);
      el("path", { d: "M-100 40 V86 M100 40 V86", stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, sign);
      const sSh = el("rect", { y: -34, height: 92, rx: 16, fill: LIL }, sign);
      const sBox = el("rect", { y: -46, height: 92, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 3 }, sign);
      const sTxt = txt(sign, 0, 13, "current NIST standards", { "text-anchor": "middle", "font-size": 38, "font-weight": 700 });
      const sw = sTxt.getComputedTextLength() + 90;
      sBox.setAttribute("x", -sw / 2); sBox.setAttribute("width", sw); sSh.setAttribute("x", -sw / 2 + 12); sSh.setAttribute("width", sw);
      /* the gap still left, once the ruler stops */
      const gap = el("g", {}, svg);
      el("path", { d: `M${X0 + LMAX + 26} 700 H984`, stroke: MUTE, "stroke-width": 3, "stroke-dasharray": "8 12", "stroke-linecap": "round" }, gap);
      el("path", { d: `M${X0 + LMAX + 26} 680 V720 M984 680 V720`, stroke: MUTE, "stroke-width": 3, "stroke-linecap": "round" }, gap);
      /* the yellow ruler: the button */
      const rul = el("g", {}, svg);
      const rRing = el("rect", { x: X0 - 18, y: 644, height: 112, rx: 24, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 3, "stroke-dasharray": "10 12" }, rul);
      const rSh = el("rect", { x: X0 + 10, y: 674, height: 76, rx: 12, fill: SOFT }, rul);
      const rBody = el("rect", { x: X0, y: 662, height: 76, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, rul);
      const ticks = [];
      for (let x = X0 + 30; x < X0 + LMAX; x += 30) ticks.push({ x, n: el("path", { d: `M${x} 666 V${(x - X0) % 150 === 0 ? 698 : 684}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, rul) });
      const fStr = el("path", { d: "M736 738 V812", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, svg);
      const tF = tag(svg, "falls far short", LIL);
      const grow = (u) => 140 + 220 * io(seg(u, 0, 0.3)) + 180 * io(seg(u, 0.36, 0.64)) + 140 * obk(seg(u, 0.7, 1), 2.2);
      button(rul, "Stretch the ruler again", () => { act = api.now(); api.hold(ID + 0.1); });
      return (t, now) => {
        const s = now - act, on = s >= 0 && s < ID;
        const kp = io(seg(t, 0, 1.1));
        [pInk, pMint].forEach((n) => n.setAttribute("stroke-dashoffset", (PL + 60) * (1 - kp)));
        stones.forEach((p) => p.n.setAttribute("opacity", seg(kp, p.f, p.f + 0.08)));
        posts.forEach((p) => { const k = ob(seg(t, 0.5 + p.m * 0.06, 0.9 + p.m * 0.06)); tf(p.n, p.x, p.y, k); });
        lat.dots.forEach((p) => { const a = 0.8 + (8 - p.j) * 0.08, k = ob(seg(t, a, a + 0.4)); tf(p.n, p.x, p.y, k); });
        lat.lines.setAttribute("opacity", seg(t, 0.9, 1.7));
        arch.forEach((p) => { const a = 1.5 + p.i * 0.06; tf(p.n, p.x, p.y, ob(seg(t, a, a + 0.4))); });
        const ks = ob(seg(t, 1.9, 2.5));
        tf(sign, 1220, 372 - 70 * (1 - ks)); sign.setAttribute("opacity", seg(t, 1.9, 2.05));
        let L = grow(seg(t, 2.9, 6.1));
        if (on) L = s < 1 ? LMAX - (LMAX - 140) * io(seg(s, 0.1, 0.9)) : grow(seg(s, 1.0, 3.4));
        rul.setAttribute("transform", `translate(${-(X0 + 220) * (1 - oc(seg(t, 2.2, 2.8)))} 0)`);
        rBody.setAttribute("width", L); rSh.setAttribute("width", L); rRing.setAttribute("width", L + 36);
        ticks.forEach((p) => p.n.setAttribute("opacity", p.x < X0 + L - 14 ? 1 : 0));
        gap.setAttribute("opacity", seg(t, 6.2, 6.6) * (on ? (s < 0.3 ? 1 - s / 0.3 : seg(s, 3.3, 3.7)) : 1));
        /* the lilac tag lands last */
        const vis = on ? (s < 0.35 ? 1 - s / 0.35 : seg(s, 3.6, 3.75)) : seg(t, 6.7, 6.85);
        const kf = on ? (s < 0.35 ? 1 : ob(seg(s, 3.6, 4.2))) : ob(seg(t, 6.7, 7.3));
        const lift = on && s < 0.35 ? -24 * (s / 0.35) : 0;
        tf(tF.g, 690, 845 - 40 * (1 - kf) + lift, 0.7 + 0.3 * kf); tF.g.setAttribute("opacity", vis); fStr.setAttribute("opacity", vis);
      };
    },
  };

  /* ---- 3. three dials on a closed safe, each lights its tag ---- */
  SC.safe = {
    w: 1600, h: 1200, dur: 9, still: 9,
    build(svg, api) {
      const DX = [480, 800, 1120], DY = 590, TY = 792, ID = 1.7;
      const TAGS = [["highest security level", LIL], ["hybrids", SKY], ["agile systems", MINT]];
      const acts = [-1e9, -1e9, -1e9];
      svg = el("g", { transform: "translate(0 -72)" }, svg);
      const body = el("g", {}, svg);
      [[300, 410], [1190, 1300]].forEach(([a, b]) => el("rect", { x: a, y: 1010, width: b - a, height: 58, rx: 12, fill: SOFT, stroke: INK, "stroke-width": 3 }, body));
      el("rect", { x: 238, y: 348, width: 1160, height: 700, rx: 40, fill: LIL }, body);
      el("rect", { x: 220, y: 330, width: 1160, height: 700, rx: 40, fill: SOFT, stroke: INK, "stroke-width": 3 }, body);
      el("rect", { x: 270, y: 410, width: 1060, height: 570, rx: 28, fill: "#fff", stroke: INK, "stroke-width": 3 }, body);
      [470, 820].forEach((y) => el("rect", { x: 250, y, width: 32, height: 86, rx: 9, fill: SOFT, stroke: INK, "stroke-width": 3 }, body));
      el("rect", { x: 690, y: 892, width: 220, height: 40, rx: 20, fill: SOFT, stroke: INK, "stroke-width": 3 }, body);
      el("path", { d: "M730 892 V872 M870 892 V872", stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, body);
      /* the yellow banner on top */
      const ban = el("g", {}, svg), bTxt = txt(ban, 0, 15, "continue the transition", { "text-anchor": "middle", "font-size": 44, "font-weight": 700 });
      const bw = Math.max(700, bTxt.getComputedTextLength() + 110), bh = bw / 2;
      [-1, 1].forEach((sd) => ban.insertBefore(el("path", { d: `M${sd * (bh - 30)} -18 H${sd * (bh + 78)} L${sd * (bh + 48)} 26 L${sd * (bh + 78)} 70 H${sd * (bh - 30)} Z`, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }), bTxt));
      ban.insertBefore(el("rect", { x: -bh + 10, y: -38, width: bw, height: 96, rx: 12, fill: SOFT }), bTxt);
      ban.insertBefore(el("rect", { x: -bh, y: -48, width: bw, height: 96, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }), bTxt);
      /* three blue dials, each a button, each with its tag beneath */
      const dials = DX.map((x, i) => {
        const g = el("g", {}, svg);
        el("circle", { cx: x, cy: DY, r: 134, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 3, "stroke-dasharray": "10 12" }, g);
        const marks = el("g", {}, g);
        for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6, r1 = k % 3 ? 106 : 102, r2 = k % 3 ? 116 : 122; el("path", { d: `M${(Math.sin(a) * r1).toFixed(1)} ${(-Math.cos(a) * r1).toFixed(1)} L${(Math.sin(a) * r2).toFixed(1)} ${(-Math.cos(a) * r2).toFixed(1)}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, marks); }
        const knob = el("g", {}, g);
        el("circle", { r: 92, fill: BLUE, stroke: INK, "stroke-width": 3 }, knob);
        for (let k = 0; k < 18; k++) { const a = (k * Math.PI) / 9; el("path", { d: `M${(Math.sin(a) * 80).toFixed(1)} ${(-Math.cos(a) * 80).toFixed(1)} L${(Math.sin(a) * 90).toFixed(1)} ${(-Math.cos(a) * 90).toFixed(1)}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, knob); }
        el("circle", { r: 54, fill: "#fff", stroke: INK, "stroke-width": 3 }, knob);
        el("path", { d: "M-13 -50 L0 -84 L13 -50 Z", fill: "#fff", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, knob);
        el("circle", { r: 15, fill: BLUE, stroke: INK, "stroke-width": 3 }, knob);
        const wire = el("path", { d: `M${x} ${DY + 126} V${TY - 30}`, stroke: MUTE, "stroke-width": 3, "stroke-linecap": "round" }, svg);
        const tg = el("g", {}, svg), size = 26, w = TAGS[i][0].length * size * 0.6 + 44, h = 58;
        const off = el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill: "#fff", stroke: MUTE, "stroke-width": 2.5, "stroke-dasharray": "7 7" }, tg);
        const on = el("g", {}, tg);
        el("rect", { x: -w / 2 + 7, y: -h / 2 + 7, width: w, height: h, rx: h / 2, fill: SOFT }, on);
        el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill: TAGS[i][1], stroke: INK, "stroke-width": 3 }, on);
        const label = txt(tg, 0, size * 0.36, TAGS[i][0], { "text-anchor": "middle", "font-family": MONO, "font-size": size, "font-weight": 700, fill: MUTE });
        button(g, `Turn the dial for ${TAGS[i][0]}`, () => { acts[i] = api.now(); api.hold(ID + 0.1); });
        return { x, marks, knob, wire, tg, off, on, label };
      });
      return (t, now) => {
        const kb = ob(seg(t, 0, 0.8));
        body.setAttribute("transform", `translate(0 ${140 * (1 - kb)})`); body.setAttribute("opacity", seg(t, 0, 0.15));
        const kn = ob(seg(t, 0.7, 1.3));
        ban.setAttribute("transform", `translate(800 ${330 + 140 * (1 - ob(seg(t, 0.1, 0.9)))}) scale(${Math.max(0.001, kn)} 1)`); ban.setAttribute("opacity", seg(t, 0.7, 0.8));
        bTxt.setAttribute("opacity", seg(t, 1.05, 1.35));
        dials.forEach((d, i) => {
          const s = now - acts[i], act = s >= 0 && s < ID;
          const kd = ob(seg(t, 1.4 + 0.1 * i, 1.9 + 0.1 * i)), a0 = 2.6 + 1.45 * i;
          let r = -90 + 270 * obk(seg(t, a0, a0 + 1.1), 1.4), lit = seg(t, a0 + 0.85, a0 + 1.0), pop = Math.sin(Math.PI * seg(t, a0 + 0.85, a0 + 1.35));
          if (act) { r = 180 + 360 * obk(seg(s, 0.25, 1.3), 1.4); lit = s < 0.25 ? 1 - s / 0.25 : seg(s, 1.1, 1.25); pop = Math.sin(Math.PI * seg(s, 1.1, 1.6)); }
          tf(d.marks, d.x, DY, kd); tf(d.knob, d.x, DY, kd, r);
          d.marks.setAttribute("opacity", seg(t, 1.4 + 0.1 * i, 1.55 + 0.1 * i)); d.knob.setAttribute("opacity", seg(t, 1.4 + 0.1 * i, 1.55 + 0.1 * i));
          const ke = oc(seg(t, 1.8 + 0.1 * i, 2.3 + 0.1 * i));
          tf(d.tg, d.x, TY + 30 * (1 - ke), 1 + 0.1 * pop); d.tg.setAttribute("opacity", ke);
          d.on.setAttribute("opacity", lit); d.off.setAttribute("opacity", 1 - lit);
          d.label.setAttribute("fill", lit > 0.5 ? INK : MUTE);
          d.wire.setAttribute("stroke", lit > 0.5 ? INK : MUTE); d.wire.setAttribute("stroke-dasharray", lit > 0.5 ? "none" : "6 8"); d.wire.setAttribute("opacity", ke);
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 1600, h: 900, dur: 6, still: 6,
    build(svg) {
      svg = el("g", { transform: "translate(0 46)" }, svg);
      const pill = el("g", {}, svg), pw = 10 * 24 * 0.6 + 48;
      el("rect", { x: -pw / 2, y: -26, width: pw, height: 52, rx: 26, fill: LIL, stroke: INK, "stroke-width": 2.5 }, pill);
      txt(pill, 0, 8.6, "Explainers", { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
      const t1 = txt(svg, 96, 300, "Anthropic's lattice", { "font-size": 88, "font-weight": 700 });
      const t2 = txt(svg, 96, 398, "cryptography papers", { "font-size": 88, "font-weight": 700 });
      const mx = Math.max(t1.getComputedTextLength(), t2.getComputedTextLength());
      if (mx > 960) [t1, t2].forEach((n) => n.setAttribute("font-size", (88 * 960) / mx));
      const under = el("path", { d: "M102 440 H470", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      const line = txt(svg, 98, 516, "Post quantum encryption: still safe, for now", { "font-size": 36, "font-weight": 500, fill: MUTE });
      const chip = (x, label, fill) => {
        const g = el("g", {}, svg), w = label.length * 24 * 0.6 + 48;
        el("rect", { x: 6, y: 6, width: w, height: 58, rx: 29, fill: SOFT }, g);
        el("rect", { x: 0, y: 0, width: w, height: 58, rx: 29, fill, stroke: INK, "stroke-width": 2.5 }, g);
        txt(g, w / 2, 37.6, label, { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
        return { g, x, w };
      };
      const c1 = chip(100, "Published 30 Nov 2026", SKY), c2 = chip(100 + c1.w + 22, "Attack scale: galactic", YEL);
      const rows = Array.from({ length: 7 }, (_, j) => { const n = 7 - Math.abs(j - 3); return Array.from({ length: n }, (_, i) => [1330 + (i - (n - 1) / 2) * 72, 450 + (j - 3) * 62]); });
      const lat = lattice(svg, rows, 11, 5);
      const lock = el("g", {}, svg);
      el("rect", { x: -66, y: -40, width: 156, height: 124, rx: 22, fill: LIL }, lock);
      const shackle = el("g", {}, lock);
      el("path", { d: "M-46 -40 V-84 A46 46 0 0 1 46 -84 V-40", fill: "none", stroke: INK, "stroke-width": 28, "stroke-linecap": "round" }, shackle);
      el("path", { d: "M-46 -40 V-84 A46 46 0 0 1 46 -84 V-40", fill: "none", stroke: SOFT, "stroke-width": 22, "stroke-linecap": "round" }, shackle);
      el("rect", { x: -78, y: -52, width: 156, height: 124, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 3 }, lock);
      el("path", { d: "M0 -6 m-14 0 a14 14 0 1 1 28 0 a14 14 0 0 1 -6 11 l4 25 h-24 l4 -25 a14 14 0 0 1 -6 -11 z", fill: LIL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, lock);
      return (t) => {
        const kp = ob(seg(t, 0.1, 0.5)); tf(pill, 100 + pw / 2, 144, kp); pill.setAttribute("opacity", seg(t, 0.1, 0.2));
        [t1, t2].forEach((n, i) => { const k = oc(seg(t, 0.25 + i * 0.1, 0.75 + i * 0.1)); n.setAttribute("transform", `translate(0 ${30 * (1 - k)})`); n.setAttribute("opacity", k); });
        under.setAttribute("d", `M102 440 H${102 + 368 * oc(seg(t, 0.7, 1.2))}`); under.setAttribute("opacity", seg(t, 0.7, 0.75));
        const kl = oc(seg(t, 0.9, 1.35)); line.setAttribute("transform", `translate(0 ${20 * (1 - kl)})`); line.setAttribute("opacity", kl);
        [c1, c2].forEach((c, i) => { const k = ob(seg(t, 1.1 + i * 0.1, 1.6 + i * 0.1)); c.g.setAttribute("transform", `translate(${c.x} ${582 + 24 * (1 - k)})`); c.g.setAttribute("opacity", seg(t, 1.1 + i * 0.1, 1.25 + i * 0.1)); });
        lat.dots.forEach((p) => { const a = 1.0 + p.j * 0.08; tf(p.n, p.x, p.y, ob(seg(t, a, a + 0.4))); });
        lat.lines.setAttribute("opacity", seg(t, 1.3, 2.0));
        const kk = ob(seg(t, 2.2, 2.8)); tf(lock, 1330, 470 - 60 * (1 - kk), 0.6 + 0.4 * kk); lock.setAttribute("opacity", seg(t, 2.2, 2.35));
        shackle.setAttribute("transform", `translate(0 ${-18 * (1 - obk(seg(t, 3.0, 3.4), 2))})`);
      };
    },
  };

  /* ---- player: plays once when in view, then holds the calm final frame; a tap replays its beat ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let raf = 0, seen = false, t0 = null, busy = 0;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    const T = () => (calm ? sc.still : t0 == null ? 0 : Math.min(clock() - t0, sc.dur));
    let draw = () => {};
    const frame = () => draw(T(), clock());
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && (T() < sc.dur || clock() < busy)) raf = requestAnimationFrame(tick); };
    /* hold(s): a tap finishes the opening if it is still running, then redraws for s seconds */
    const api = { now: clock, hold: (s) => { if (frozen) return; if (t0 == null || T() < sc.dur) t0 = clock() - sc.dur; busy = Math.max(busy, clock() + s); tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, -1); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && t0 == null) t0 = clock();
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
