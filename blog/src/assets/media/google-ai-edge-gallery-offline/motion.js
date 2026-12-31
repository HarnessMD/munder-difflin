/* Bright coded scenes for "Ask AI about a photo with no signal: Google AI Edge Gallery". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": 22, "font-weight": 700 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const ei = (x) => x * x * x;
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const around = (n, cx, cy, s = 1, r = 0, dx = 0, dy = 0) => n.setAttribute("transform", `translate(${cx + dx} ${cy + dy}) rotate(${r}) scale(${s}) translate(${-cx} ${-cy})`);
  const bar = (n, x, y, w, k) => { n.setAttribute("d", `M${x} ${y} H${x + w * k}`); n.setAttribute("opacity", k > 0.001 ? 1 : 0); };
  let uid = 0;
  const nid = (p) => `mg-${p}-${++uid}`;
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (p, a) => el("rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "7 7", class: "mg-ring" }, a), p);

  /* ---- a yellow teapot drawn around 0,0; returns a steam driver ---- */
  const teapot = (g) => {
    el("ellipse", { cx: 0, cy: 60, rx: 74, ry: 9, fill: SOFT }, g);
    const H = "M44 -14 C96 -24 98 44 42 36";
    el("path", { d: H, fill: "none", stroke: INK, "stroke-width": 15, "stroke-linecap": "round" }, g);
    el("path", { d: H, fill: "none", stroke: YEL, "stroke-width": 8.5, "stroke-linecap": "round" }, g);
    el("path", { d: "M-46 16 Q-78 8 -90 -30 L-76 -34 Q-66 -6 -44 -2 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("rect", { x: -36, y: 40, width: 72, height: 14, rx: 5, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("ellipse", { cx: 0, cy: 8, rx: 60, ry: 44, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("path", { d: "M-57 2 Q0 24 57 2", fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
    el("path", { d: "M-32 -29 Q0 -62 32 -29 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("circle", { cx: 0, cy: -50, r: 7, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("path", { d: "M-44 -2 Q-40 -16 -28 -22", fill: "none", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round" }, g);
    const steam = [-12, 12].map((x) => el("path", { d: `M${x} -66 q-9 -9 0 -18 q9 -9 0 -18`, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g));
    return (k) => steam.forEach((s, i) => { const q = oc(cl(k * 1.6 - i * 0.6)); s.setAttribute("opacity", q); s.setAttribute("transform", `translate(0 ${8 * (1 - q)})`); });
  };

  const SC = {};

  /* ---- 1. a polaroid of a teapot gets a question, then an answer ---- */
  const BUB = "M206 26 H594 Q620 26 620 52 V82 Q620 108 594 108 H418 L398 132 L384 108 H206 Q180 108 180 82 V52 Q180 26 206 26 Z";
  SC.polaroid = {
    dur: 8.5, from: 1.5,
    build(svg, api) {
      const P = el("g", {}, svg);
      el("rect", { x: 292, y: 152, width: 240, height: 280, rx: 10, fill: LIL }, P);
      el("rect", { x: 280, y: 140, width: 240, height: 280, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, P);
      el("rect", { x: 298, y: 158, width: 204, height: 204, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, P);
      const pot = el("g", {}, P), steam = teapot(pot);
      const tag = el("g", {}, P);
      el("rect", { x: -72, y: -19, width: 144, height: 38, rx: 10, fill: LIL, stroke: INK, "stroke-width": 2.5 }, tag);
      mono(tag, 0, 7.5, "Ask Image", { "text-anchor": "middle", "font-size": 21 });
      ring(P, { x: 266, y: 128, width: 270, height: 306, rx: 18 });
      button(P, "Ask again: pop the bubble away and slide the answer card in again", api.replay);

      const B = el("g", {}, svg);
      el("path", { d: BUB, fill: SOFT, transform: "translate(8 8)" }, B);
      el("path", { d: BUB, fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, B);
      const qn = txt(B, 400, 78, "", { "text-anchor": "middle", "font-size": 30, "font-weight": 600 });
      const words = ["what's", " in", " this", " image?"].map((w) => { const s = el("tspan", {}, qn); s.textContent = w; return s; });
      const burst = [-30, 0, 30, 150, 180, 210].map((d) => { const a = (d * Math.PI) / 180; return { n: el("path", { fill: "none", stroke: INK, "stroke-width": 3, "stroke-linecap": "round", opacity: 0 }, svg), c: Math.cos(a), s: Math.sin(a) }; });

      const C = el("g", {}, svg);
      el("rect", { x: 200, y: 456, width: 420, height: 110, rx: 18, fill: LIL }, C);
      el("rect", { x: 190, y: 446, width: 420, height: 110, rx: 18, fill: MINT, stroke: INK, "stroke-width": 3 }, C);
      const lines = [330, 262, 186].map((w, i) => ({ w, y: 476 + i * 25, n: el("path", { fill: "none", stroke: BLUE, "stroke-width": 12, "stroke-linecap": "round" }, C) }));

      return (t, o) => {
        const a = o.again, r = o.r;
        const kp = a ? 1 : seg(t, 0, 0.75), pe = ob(kp);
        P.setAttribute("opacity", cl(kp * 3));
        around(P, 400, 280, 0.94 + 0.06 * pe, -7 * (1 - pe), 0, 50 * (1 - pe));
        const kt = a ? 1 : seg(t, 0.5, 1.1);
        pot.setAttribute("opacity", cl(kt * 2.5));
        tf(pot, 400, 272, 0.9 * (0.82 + 0.18 * ob(kt)));
        steam(a ? 1 : seg(t, 1.0, 1.6));
        const kg = a ? 1 : seg(t, 4.9, 5.5), ge = ob(kg);
        tag.setAttribute("opacity", cl(kg * 4));
        tf(tag, 400, 391, 1 + 0.45 * (1 - ge), -3 - 12 * (1 - ge));

        const kb = seg(t, 1.6, 2.15), pr = seg(r, 0, 0.35);
        B.setAttribute("opacity", cl(kb * 4) * (1 - pr));
        around(B, 398, 132, (0.3 + 0.7 * ob(kb)) * (1 + 0.22 * oc(pr)));
        words.forEach((w, i) => w.setAttribute("fill-opacity", oc(seg(t, 1.95 + i * 0.09, 2.3 + i * 0.09))));
        const bk = seg(r, 0.18, 0.65);
        burst.forEach((b) => {
          const d0 = 8 + 24 * oc(bk), L = 18 * (1 - 0.5 * bk), x = 400 + b.c * 250, y = 67 + b.s * 64;
          b.n.setAttribute("d", `M${x + b.c * d0} ${y + b.s * d0} L${x + b.c * (d0 + L)} ${y + b.s * (d0 + L)}`);
          b.n.setAttribute("opacity", bk > 0 && bk < 1 ? 1 - bk : 0);
        });

        const kc = seg(t, 3.0, 3.65), cr = ei(seg(r, 0.12, 0.8));
        C.setAttribute("opacity", cl(kc * 3) * (1 - cr));
        tf(C, 0, 60 * (1 - ob(kc)) + 80 * cr);
        lines.forEach((l, i) => bar(l.n, 222, l.y, l.w, oc(seg(t, 3.5 + i * 0.1, 4.0 + i * 0.1))));
      };
    },
  };

  /* ---- 2. a jar fills with beads while the wifi sign glows ---- */
  const arc = (cx, cy, r) => { const a = 0.7071 * r; return `M${cx - a} ${cy - a} A${r} ${r} 0 0 1 ${cx + a} ${cy - a}`; };
  SC.jar = {
    dur: 9, from: 1.3,
    build(svg, api) {
      const JX = 340, JB = 450;
      const S = el("g", {}, svg);
      const halo = el("circle", { cx: JX, cy: 112, r: 80, fill: SKY, opacity: 0 }, S);
      const wave = el("circle", { cx: JX, cy: 112, r: 60, fill: "none", stroke: SKY, "stroke-width": 5, opacity: 0 }, S);
      const sign = el("g", {}, S);
      [26, 52, 78].forEach((r) => { const d = arc(JX, 150, r); el("path", { d, fill: "none", stroke: INK, "stroke-width": 21, "stroke-linecap": "round" }, sign); el("path", { d, fill: "none", stroke: SKY, "stroke-width": 15, "stroke-linecap": "round" }, sign); });
      el("circle", { cx: JX, cy: 150, r: 10, fill: SKY, stroke: INK, "stroke-width": 3 }, sign);

      const J = el("g", {}, svg);
      const body = `M${JX - 100} 232 Q${JX - 100} 214 ${JX - 82} 214 H${JX + 82} Q${JX + 100} 214 ${JX + 100} 232 V420 Q${JX + 100} ${JB} ${JX + 70} ${JB} H${JX - 70} Q${JX - 100} ${JB} ${JX - 100} 420 Z`;
      el("path", { d: body, fill: LIL, transform: "translate(10 8)" }, J);
      el("rect", { x: JX - 88, y: 194, width: 176, height: 22, rx: 6, fill: BLUE, stroke: INK, "stroke-width": 3 }, J);
      el("path", { d: `M${JX - 84} 205 H${JX + 84}`, stroke: INK, "stroke-width": 2 }, J);
      el("path", { d: body, fill: BLUE }, J);
      const BG = el("g", {}, J);
      el("path", { d: `M${JX - 86} 248 V404`, stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round", opacity: 0.5 }, J);
      el("rect", { x: JX - 66, y: 312, width: 132, height: 58, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, J);
      const num = el("g", {}, J);
      mono(num, JX, 350, "2.6 GB", { "text-anchor": "middle", "font-size": 26 });
      el("path", { d: body, fill: "none", stroke: INK, "stroke-width": 3 }, J);
      ring(J, { x: JX - 116, y: 182, width: 232, height: 282, rx: 22 });
      button(J, "Empty the jar and fill it again", api.replay);

      const slots = [];
      for (let row = 0; row < 10; row++) { const n = row % 2 ? 6 : 7; for (let c = 0; c < n; c++) slots.push({ x: JX - (n - 1) * 12.5 + c * 25, y: 428 - row * 22, row }); }
      slots.sort((p, q) => p.row - q.row || Math.abs(p.x - JX) - Math.abs(q.x - JX) || p.x - q.x);
      const beads = slots.map((s, i) => Object.assign(s, { d: 1.4 + i * 0.064, sx: JX + ((i * 7) % 11) - 5, n: el("circle", { r: 12, fill: YEL, stroke: INK, "stroke-width": 2.5, opacity: 0 }, BG) }));

      const str = el("path", { fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": 1 }, svg);
      const T = el("g", {}, svg);
      const TAG = "M510 300 L532 272 H738 Q748 272 748 282 V318 Q748 328 738 328 H532 Z";
      el("path", { d: TAG, fill: LIL, transform: "translate(8 8)" }, T);
      el("path", { d: TAG, fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, T);
      el("circle", { cx: 530, cy: 300, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, T);
      mono(T, 552, 309, "Gemma 4 E2B", { "font-size": 24 });

      const K = el("g", {}, svg);
      el("rect", { x: JX - 72, y: 496, width: 160, height: 60, rx: 14, fill: SOFT }, K);
      el("rect", { x: JX - 80, y: 488, width: 160, height: 60, rx: 14, fill: LIL, stroke: INK, "stroke-width": 3 }, K);
      mono(K, JX, 527, "over 2 GB", { "text-anchor": "middle", "font-size": 24 });

      return (t, o) => {
        const a = o.again, r = o.r;
        const kj = seg(t, 0, 0.6), je = a ? 1 : ob(kj);
        J.setAttribute("opacity", a ? 1 : cl(kj * 3));
        const ang = Math.sin(r * Math.PI * 4) * 5 * (1 - r), sq = 0.035 * Math.sin(seg(t, 6.0, 6.4) * Math.PI);
        J.setAttribute("transform", `translate(0 ${40 * (1 - je)}) rotate(${ang} ${JX} ${JB}) translate(${JX} ${JB}) scale(${1 + sq} ${1 - sq}) translate(${-JX} ${-JB})`);

        const ks = seg(t, 0.2, 0.75);
        sign.setAttribute("opacity", a ? 1 : cl(ks * 3));
        around(sign, JX, 120, a ? 1 : 0.5 + 0.5 * ob(ks));
        const g = seg(t, 1.25, 1.6) * (1 - seg(t, 5.9, 6.5)) * (1 - seg(r, 0, 0.3));
        halo.setAttribute("opacity", g * (0.26 + 0.1 * Math.sin(t * 7)));
        const ph = ((((t - 1.25) / 0.85) % 1) + 1) % 1;
        wave.setAttribute("r", 60 + 36 * ph); wave.setAttribute("opacity", g * 0.9 * (1 - ph));

        const kt = a ? 1 : seg(t, 0.6, 1.35), te = ob(kt);
        const rad = (ang * Math.PI) / 180, ux = 88, uy = 205 - JB;
        const sx = JX + ux * Math.cos(rad) - uy * Math.sin(rad), sy = JB + ux * Math.sin(rad) + uy * Math.cos(rad);
        const ks2 = a ? 1 : io(seg(t, 0.5, 0.95));
        str.setAttribute("d", `M${sx} ${sy} C${sx + 50} ${sy}, 498 300, 526 300`);
        str.setAttribute("stroke-dashoffset", 1 - ks2); str.setAttribute("opacity", ks2 > 0 ? 1 : 0);
        T.setAttribute("opacity", cl(kt * 4));
        around(T, 530, 300, 1, -40 * (1 - te));

        beads.forEach((b) => {
          let x = b.sx, y = 168, op = 0, s = 1;
          if (t >= b.d) {
            const u = seg(t, b.d, b.d + 0.5);
            x = b.sx + (b.x - b.sx) * oc(u);
            y = 168 + (b.y - 168) * u * u - Math.sin(seg(t, b.d + 0.5, b.d + 0.72) * Math.PI) * 5;
            op = 1; s = 0.5 + 0.5 * oc(cl(u * 3));
          }
          if (r > 0) { const q = io(cl(r * 1.5 - (9 - b.row) * 0.055)); x += (x - JX) * 1.4 * q; y -= 330 * q; op *= 1 - seg(q, 0.35, 1); }
          tf(b.n, x, y, s); b.n.setAttribute("opacity", op);
        });

        const kn = seg(t, 6.0, 6.5);
        num.setAttribute("opacity", cl(kn * 4) * (1 - seg(r, 0, 0.3)));
        around(num, JX, 341, 1.5 - 0.5 * ob(kn));
        const kk = a ? 1 : seg(t, 6.6, 7.2);
        K.setAttribute("opacity", cl(kk * 3));
        tf(K, 0, 34 * (1 - ob(kk)));
      };
    },
  };

  /* ---- 3. tin can phones: the cloud fades, the answer still comes ---- */
  SC.tincan = {
    dur: 9, from: 1.7,
    build(svg, api) {
      const LX = 210, RX = 590, TOP = 262, CX = 390, CY = 140;
      const CL = el("g", {}, svg);
      const blobs = [["circle", { cx: 330, cy: 140, r: 36 }], ["circle", { cx: 388, cy: 110, r: 50 }], ["circle", { cx: 446, cy: 136, r: 38 }], ["rect", { x: 300, y: 130, width: 180, height: 48, rx: 24 }]];
      blobs.forEach(([k, at]) => el(k, Object.assign({ fill: SOFT, transform: "translate(8 8)" }, at), CL));
      blobs.forEach(([k, at]) => el(k, Object.assign({ fill: SKY, stroke: INK, "stroke-width": 6 }, at), CL));
      blobs.forEach(([k, at]) => el(k, Object.assign({ fill: SKY }, at), CL));

      const SH = el("g", {}, svg);
      el("rect", { x: 78, y: 392, width: 660, height: 20, rx: 10, fill: LIL }, SH);
      el("rect", { x: 70, y: 384, width: 660, height: 20, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, SH);

      const CANS = el("g", {}, svg);
      const cans = [LX, RX].map((cx) => {
        const g = el("g", {}, CANS);
        el("path", { d: `M${cx - 65} ${TOP} V374 A65 12 0 0 0 ${cx + 65} 374 V${TOP} Z`, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        [302, 340].forEach((y) => el("path", { d: `M${cx - 65} ${y} A65 12 0 0 0 ${cx + 65} ${y}`, fill: "none", stroke: INK, "stroke-width": 2.5 }, g));
        el("ellipse", { cx, cy: TOP, rx: 65, ry: 14, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
        el("ellipse", { cx, cy: TOP + 1, rx: 54, ry: 9, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        ring(g, { x: cx - 80, y: TOP - 26, width: 160, height: 154, rx: 20 });
        return g;
      });
      button(CANS, "Bring the cloud back and fade it away again", api.replay);

      const strO = el("path", { fill: "none", stroke: INK, "stroke-width": 8, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": 1 }, svg);
      const strL = el("path", { fill: "none", stroke: LIL, "stroke-width": 4, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": 1 }, svg);
      const knots = [LX + 65, RX - 65].map((x) => el("circle", { cx: x, cy: 330, r: 6, fill: LIL, stroke: INK, "stroke-width": 2.5 }, svg));

      const cid = nid("lip"), cp = el("clipPath", { id: cid, clipPathUnits: "userSpaceOnUse" }, el("defs", {}, svg));
      el("rect", { x: 0, y: 0, width: 800, height: TOP }, cp);
      const K = el("g", {}, el("g", { "clip-path": `url(#${cid})` }, svg));
      el("rect", { x: 500, y: 128, width: 196, height: 112, rx: 16, fill: LIL }, K);
      el("rect", { x: 492, y: 120, width: 196, height: 112, rx: 16, fill: MINT, stroke: INK, "stroke-width": 3 }, K);
      const lines = [140, 112, 80].map((w, i) => ({ w, y: 150 + i * 28, n: el("path", { fill: "none", stroke: BLUE, "stroke-width": 12, "stroke-linecap": "round" }, K) }));

      const LB = el("g", {}, svg);
      el("rect", { x: 208, y: 444, width: 400, height: 58, rx: 14, fill: LIL }, LB);
      el("rect", { x: 200, y: 436, width: 400, height: 58, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, LB);
      mono(LB, 400, 474, "No internet is required", { "text-anchor": "middle", "font-size": 24 });

      return (t, o) => {
        const a = o.again, r = o.r;
        const ks = a ? 1 : seg(t, 0, 0.5);
        SH.setAttribute("opacity", cl(ks * 3));
        SH.setAttribute("transform", `translate(400 0) scale(${0.7 + 0.3 * oc(ks)} 1) translate(-400 0)`);
        cans.forEach((g, i) => { const k = a ? 1 : seg(t, 0.25 + i * 0.1, 0.85 + i * 0.1); g.setAttribute("opacity", cl(k * 4)); tf(g, 0, -60 * (1 - ob(k))); });

        const kst = a ? 1 : io(seg(t, 0.8, 1.35));
        const env = seg(t, 3.3, 3.5) * (1 - seg(t, 3.9, 5.0)), wob = Math.sin((t - 3.3) * 16) * 9 * env;
        const d = `M${LX + 65} 330 Q400 ${420 + wob} ${RX - 65} 330`;
        [strO, strL].forEach((n) => { n.setAttribute("d", d); n.setAttribute("stroke-dashoffset", 1 - kst); n.setAttribute("opacity", kst > 0 ? 1 : 0); });
        knots[0].setAttribute("opacity", kst > 0 ? 1 : 0); knots[1].setAttribute("opacity", kst > 0.97 ? 1 : 0);

        const ci = a ? 1 : seg(t, 0.6, 1.1), cf = io(seg(t, 1.9, 3.0)), cb = oc(seg(r, 0, 0.6));
        const vis = cl(ci * 3) * (1 - cf);
        CL.setAttribute("opacity", vis + (1 - vis) * cb);
        around(CL, CX, CY, (a ? 1 : 0.6 + 0.4 * ob(ci)) * (1 - 0.08 * cf * (1 - cb)), 0, 0, -18 * cf * (1 - cb));

        const kc = seg(t, 3.3, 4.1), dk = ei(seg(r, 0.05, 0.8));
        const ky = ob(kc) * (1 - dk), sx = 0.55 + 0.45 * oc(seg(t, 3.55, 4.1)) * (1 - dk);
        K.setAttribute("transform", `translate(${RX * (1 - sx)} ${146 * (1 - ky)}) scale(${sx} 1)`);
        lines.forEach((l, i) => bar(l.n, 516, l.y, l.w, oc(seg(t, 4.0 + i * 0.1, 4.5 + i * 0.1))));

        const kl = a ? 1 : seg(t, 5.0, 5.6);
        LB.setAttribute("opacity", cl(kl * 4)); tf(LB, 0, -26 * (1 - ob(kl)));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 6, from: 0,
    build(svg) {
      const ul = el("path", { d: "M68 302 H336", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round", fill: "none", pathLength: 1, "stroke-dasharray": 1 }, svg);
      const T = ["Ask AI about", "a photo with", "no signal"].map((s, i) => txt(svg, 64, 128 + i * 74, s, { "font-size": 64, "font-weight": 700 }));
      const sub = mono(svg, 64, 354, "Google AI Edge Gallery, Ask Image", { "font-size": 22, "font-weight": 500, fill: MUTE });
      const chips = [["No internet is required", MINT, 316], ["Android 12 and up, and iOS 17 and up", SKY, 472]].map(([s, c, w], i) => {
        const g = el("g", {}, svg), y = 386 + i * 58;
        el("rect", { x: 64, y, width: w, height: 44, rx: 22, fill: c, stroke: INK, "stroke-width": 2.5 }, g);
        mono(g, 84, y + 29, s, { "font-size": 20, "font-weight": 500 });
        return g;
      });

      const P = el("g", {}, svg);
      el("rect", { x: 662, y: 144, width: 220, height: 256, rx: 10, fill: LIL }, P);
      el("rect", { x: 650, y: 132, width: 220, height: 256, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, P);
      el("rect", { x: 666, y: 148, width: 188, height: 188, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, P);
      const pot = el("g", {}, P), steam = teapot(pot);
      const HB = "M676 36 H844 Q868 36 868 60 V80 Q868 104 844 104 H776 L760 124 L750 104 H676 Q652 104 652 80 V60 Q652 36 676 36 Z";
      const B = el("g", {}, svg);
      el("path", { d: HB, fill: SOFT, transform: "translate(8 8)" }, B);
      el("path", { d: HB, fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, B);
      txt(B, 760, 86, "?", { "text-anchor": "middle", "font-size": 44, "font-weight": 700 });
      const C = el("g", {}, svg);
      el("rect", { x: 650, y: 418, width: 240, height: 90, rx: 16, fill: LIL }, C);
      el("rect", { x: 640, y: 408, width: 240, height: 90, rx: 16, fill: MINT, stroke: INK, "stroke-width": 3 }, C);
      const lines = [190, 150, 104].map((w, i) => ({ w, y: 433 + i * 20, n: el("path", { fill: "none", stroke: BLUE, "stroke-width": 10, "stroke-linecap": "round" }, C) }));

      return (t) => {
        T.forEach((n, i) => { const k = seg(t, 0.1 + i * 0.1, 0.7 + i * 0.1); n.setAttribute("opacity", cl(k * 2.5)); tf(n, 0, 26 * (1 - oc(k))); });
        ul.setAttribute("stroke-dashoffset", 1 - io(seg(t, 0.75, 1.25))); ul.setAttribute("opacity", t > 0.75 ? 1 : 0);
        const ksub = seg(t, 0.95, 1.45);
        sub.setAttribute("opacity", oc(ksub)); tf(sub, 0, 14 * (1 - oc(ksub)));
        chips.forEach((g, i) => { const k = seg(t, 1.15 + i * 0.1, 1.7 + i * 0.1); g.setAttribute("opacity", cl(k * 3)); around(g, 64, 408 + i * 58, 0.85 + 0.15 * ob(k)); });
        const kp = seg(t, 0.3, 0.9), pe = ob(kp);
        P.setAttribute("opacity", cl(kp * 3)); around(P, 760, 260, 0.94 + 0.06 * pe, -7 * (1 - pe), 0, 40 * (1 - pe));
        const kt = seg(t, 0.7, 1.25);
        pot.setAttribute("opacity", cl(kt * 2.5)); tf(pot, 760, 250, 0.8 * (0.82 + 0.18 * ob(kt))); steam(seg(t, 1.1, 1.7));
        const kb = seg(t, 1.5, 2.05);
        B.setAttribute("opacity", cl(kb * 4)); around(B, 760, 124, 0.3 + 0.7 * ob(kb));
        const kc = seg(t, 2.0, 2.6);
        C.setAttribute("opacity", cl(kc * 3)); tf(C, 0, 50 * (1 - ob(kc)));
        lines.forEach((l, i) => bar(l.n, 664, l.y, l.w, oc(seg(t, 2.4 + i * 0.1, 2.9 + i * 0.1))));
      };
    },
  };

  /* ---- player: plays once while in view and rests on a calm final frame; a tap or Enter resets and replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const OUT = 0.9;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    const clock = () => performance.now() / 1000;
    let raf = 0, seen = false, held = calm, t = 0, last = 0, out = -1, from = 0, again = false;
    let draw = () => {};
    const step = () => {
      const now = clock(), dt = cl(now - last, 0, 0.1); last = now;
      if (out >= 0) {
        out += dt; const r = cl(out / OUT);
        draw(from, { again, r });
        if (r >= 1) { out = -1; t = sc.from; again = true; }
        return true;
      }
      if (held) { draw(sc.dur, { again: false, r: 0 }); return false; }
      t = Math.min(t + dt, sc.dur);
      draw(t, { again, r: 0 });
      return t < sc.dur;
    };
    const tick = () => { cancelAnimationFrame(raf); if (step() && seen) raf = requestAnimationFrame(tick); };
    const api = { replay: () => { if (out >= 0) return; from = held ? sc.dur : t; held = false; out = 0; last = clock(); tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.dur : cl(fixed, 0, sc.dur), { again: false, r: 0 }); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { last = clock(); tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    draw(held ? sc.dur : 0, { again: false, r: 0 });
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('600 30px "Space Grotesk"'), document.fonts.load('700 24px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
