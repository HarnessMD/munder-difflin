/* Bright coded scenes for "How to turn a rough sketch into a picture with Image Wand in Notes". Vanilla JS, no library.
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
  const lerp = (a, b, k) => a + (b - a) * k;
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const zoom = (n, cx, cy, k) => n.setAttribute("transform", `translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* shrink a set of text nodes together so the widest one fits */
  const fit = (nodes, max) => { let w = 0; nodes.forEach((n) => { w = Math.max(w, n.getComputedTextLength()); }); if (w > max) nodes.forEach((n) => n.setAttribute("font-size", (parseFloat(n.getAttribute("font-size")) * max) / w)); };
  /* the dashed focus ring; its clear fill is also the tap area */
  const ring = (g, a) => el("rect", Object.assign({ fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7", "stroke-linecap": "round", class: "mg-ring" }, a), g);
  /* a label card drawn around 0,0; g.label is its text */
  const card = (p, w, h, fill, label, o = {}) => {
    const g = el("g", {}, p), rx = o.rx || 14, sz = o.size || 22;
    if (o.shadow) el("rect", { x: -w / 2 + 7, y: -h / 2 + 7, width: w, height: h, rx, fill: o.shadow }, g);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx, fill, stroke: INK, "stroke-width": 3 }, g);
    g.label = txt(g, 0, sz * 0.36, label, { "text-anchor": "middle", "font-family": MONO, "font-size": sz, "font-weight": 700 });
    return g;
  };
  /* a path that draws itself: pathLength 1, set(k) from 0 to 1 */
  const pen = (p, d, stroke, w) => el("path", { d, fill: "none", stroke, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 2", "stroke-dashoffset": 1, opacity: 0 }, p);
  const ink = (n, k) => { n.setAttribute("stroke-dashoffset", 1 - k); n.setAttribute("opacity", k > 0 ? 1 : 0); };
  /* scalloped icing from x a to x b at height y */
  const wave = (a, b, y, n, amp) => { const w = (b - a) / n; let d = `M${a} ${y}`; for (let i = 0; i < n; i++) d += ` q${w / 2} ${amp * 2} ${w} 0`; return d; };

  /* ---- the cake, as a finished yellow picture and as rough pencil lines, both about 140 by 135 around 0,0 ---- */
  const cake = (p) => {
    const g = el("g", {}, p), c = el("g", { transform: "translate(0 8)" }, g);
    el("path", { d: "M-70 58 H70", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, c);
    el("rect", { x: -54, y: 12, width: 108, height: 46, rx: 7, fill: YEL, stroke: INK, "stroke-width": 3 }, c);
    el("path", { d: wave(-54, 54, 20, 6, 6), fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, c);
    [[-32, 44, LIL, 25], [-10, 48, BLUE, -20], [12, 42, MINT, 30], [34, 47, SKY, -25]].forEach(([x, y, f, r]) => el("rect", { x: x - 6, y: y - 3, width: 12, height: 6, rx: 3, fill: f, stroke: INK, "stroke-width": 1.5, transform: `rotate(${r} ${x} ${y})` }, c));
    el("rect", { x: -36, y: -22, width: 72, height: 34, rx: 7, fill: YEL, stroke: INK, "stroke-width": 3 }, c);
    el("path", { d: wave(-36, 36, -14, 4, 6), fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, c);
    el("rect", { x: -5, y: -50, width: 10, height: 28, rx: 3, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, c);
    el("path", { d: "M0 -74 C8 -66 9 -58 0 -55 C-9 -58 -8 -66 0 -74 Z", fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, c);
    return g;
  };
  const SKETCH = [
    "M-68 60 C-30 55 25 62 70 56",
    "M-52 57 C-55 42 -53 26 -55 12 C-20 8 22 15 56 10 C54 26 57 42 53 57",
    "M-50 27 C-38 36 -26 20 -14 30 C-2 38 10 20 24 30 C36 37 46 22 54 28",
    "M-35 10 C-37 0 -34 -12 -37 -22 C-12 -26 14 -19 38 -23 C35 -10 38 0 35 11",
    "M-5 -23 L-6 -50 C-2 -52 3 -51 6 -50 L5 -23",
    "M1 -76 C10 -67 10 -58 0 -56 C-10 -58 -9 -67 1 -76",
  ];
  /* set(f): f(i) is how far stroke i has drawn; an outline colour draws an ink edge under each stroke */
  const sketch = (p, col, w, edge) => {
    const g = el("g", {}, p), c = el("g", { transform: "translate(0 8)" }, g);
    const ps = SKETCH.map((d) => [edge ? pen(c, d, INK, w + 4.5) : null, pen(c, d, col, w)]);
    if (edge) ps.forEach(([a, b]) => c.appendChild(b));
    return { g, set: (f) => ps.forEach(([a, b], i) => { const k = cl(f(i)); if (a) ink(a, k); ink(b, k); }) };
  };
  /* a lasso loop with an ink edge, rx by ry around 0,0 */
  const lasso = (p, rx, ry, col, w) => {
    const d = `M${-0.1 * rx} ${-ry} C${0.6 * rx} ${-1.03 * ry} ${1.02 * rx} ${-0.55 * ry} ${rx} ${0.03 * ry} C${0.98 * rx} ${0.66 * ry} ${0.55 * rx} ${1.02 * ry} ${-0.05 * rx} ${ry} C${-0.65 * rx} ${0.98 * ry} ${-1.02 * rx} ${0.55 * ry} ${-rx} ${-0.02 * ry} C${-0.98 * rx} ${-0.58 * ry} ${-0.55 * rx} ${-1.02 * ry} ${0.12 * rx} ${-0.99 * ry} C${0.4 * rx} ${-0.98 * ry} ${0.6 * rx} ${-0.92 * ry} ${0.74 * rx} ${-0.8 * ry}`;
    const g = el("g", {}, p), a = pen(g, d, INK, w + 4.5), b = pen(g, d, col, w);
    return { g, set: (k) => { ink(a, k); ink(b, k); } };
  };
  /* a picture frame w by h around 0,0 with a lilac offset shadow and a white mat */
  const frame = (p, w, h, col, b) => {
    const g = el("g", {}, p);
    el("rect", { x: -w / 2 + 9, y: -h / 2 + 9, width: w, height: h, rx: 10, fill: LIL }, g);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: col, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: -w / 2 + b, y: -h / 2 + b, width: w - 2 * b, height: h - 2 * b, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
    return g;
  };
  /* sparkles that burst out once and are gone by the end */
  const STAR = "M0 -11 Q2 -2 11 0 Q2 2 0 11 Q-2 2 -11 0 Q-2 -2 0 -11 Z";
  const burst = (p, n) => Array.from({ length: n }, (_, i) => el("path", { d: STAR, fill: [YEL, SKY, MINT, LIL][i % 4], stroke: INK, "stroke-width": 2, "stroke-linejoin": "round", opacity: 0 }, p));
  const burstAt = (ss, cx, cy, r0, r1, k) => ss.forEach((s, i) => {
    const a = (i / ss.length) * 6.283 - 1.2, r = r0 + (r1 - r0) * oc(k);
    tf(s, cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.9, 0.3 + Math.sin(Math.PI * k), k * 120);
    s.setAttribute("opacity", k <= 0 || k >= 1 ? 0 : 1);
  });

  let uid = 0; // a counter keeps SVG ids unique
  const SC = {};

  /* ---- 1. a sketchbook on a desk: blue pencil lines, a lilac loop, then a framed yellow picture ---- */
  SC.sketchbook = {
    dur: 8.5, still: 8.5,
    build(svg, api) {
      const PX = 525, PY = 286, A = 1.0, S0 = 1.5, L0 = 3.45, T0 = 4.65, C0 = 5.55, READY = 6.15;
      let replays = 0;
      const desk = el("g", {}, svg);
      el("rect", { x: 80, y: 122, width: 660, height: 436, rx: 30, fill: LIL }, desk);
      el("rect", { x: 70, y: 112, width: 660, height: 436, rx: 30, fill: MINT, stroke: INK, "stroke-width": 3 }, desk);
      const lab = card(svg, 250, 60, SKY, "Image Wand", { size: 28, shadow: LIL });
      const book = el("g", {}, svg);
      el("rect", { x: 160, y: 150, width: 500, height: 290, rx: 16, fill: LIL }, book);
      el("rect", { x: 150, y: 140, width: 500, height: 290, rx: 16, fill: SOFT, stroke: INK, "stroke-width": 3 }, book);
      el("path", { d: "M400 140 V430", stroke: INK, "stroke-width": 2.5 }, book);
      const notes = [[192, 170], [226, 140], [260, 160], [294, 100], [328, 150], [362, 120]].map(([y, w]) => pen(book, `M196 ${y} H${196 + w}`, LIL, 9));
      for (let y = 160; y <= 412; y += 36) el("rect", { x: 387, y: y - 6, width: 26, height: 12, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, book);
      const hit = el("g", {}, svg);
      ring(hit, { x: 412, y: 150, width: 228, height: 270, rx: 12 });
      const sk = sketch(hit, BLUE, 4.5);
      const lp = lasso(hit, 104, 118, LIL, 5.5);
      const pic = el("g", {}, hit);
      frame(pic, 172, 186, BLUE, 15);
      tf(cake(pic), 0, 2, 0.8);
      const stars = burst(hit, 8);
      const note = card(svg, 290, 58, LIL, "rough sketches", { size: 26, shadow: SOFT });
      button(hit, "Bring back the blue lines and watch them become a picture again", () => { if (api.at() < READY) return; replays++; api.seek(A); });
      return (t) => {
        const R = replays > 0, k = (a, b, f = ob) => (R ? 1 : f(seg(t, a, b)));
        const kd = k(0, 0.6, oc); desk.setAttribute("opacity", cl(kd * 2)); zoom(desk, 400, 330, 0.95 + 0.05 * kd);
        const kl = k(0.3, 0.9); tf(lab, 400, 62 - 26 * (1 - kl)); lab.setAttribute("opacity", cl(kl * 2.5));
        const kb = k(0.45, 1.05); zoom(book, 400, 285, 0.9 + 0.1 * kb); book.setAttribute("opacity", cl(kb * 2.5));
        notes.forEach((n, i) => ink(n, k(0.85 + i * 0.08, 1.25 + i * 0.08, io)));
        /* the pencil lines draw one by one, then grow a little and fade as the picture lands */
        const gone = io(seg(t, T0, T0 + 0.45));
        sk.set((i) => io(seg(t, S0 + i * 0.3, S0 + i * 0.3 + 0.45)));
        tf(sk.g, PX, PY, 0.95 + 0.12 * gone); sk.g.setAttribute("opacity", 1 - gone);
        lp.set(io(seg(t, L0, L0 + 0.9)));
        const lg = io(seg(t, T0 + 0.15, T0 + 0.65)); tf(lp.g, PX, PY, 1 + 0.08 * lg); lp.g.setAttribute("opacity", 1 - lg);
        let pk = t >= T0 + 0.1 ? ob(seg(t, T0 + 0.1, T0 + 0.7)) : 0;
        if (R && t < A + 0.45) pk = 1 - io(seg(t, A, A + 0.4));
        tf(pic, PX, PY, 0.55 + 0.45 * pk); pic.setAttribute("opacity", cl(pk * 2.5));
        burstAt(stars, PX, PY, 60, 150, seg(t, T0 + 0.15, T0 + 1.05));
        const kn = k(C0, C0 + 0.6); tf(note, 400, 500 + 24 * (1 - kn)); note.setAttribute("opacity", cl(kn * 2.5));
      };
    },
  };

  /* ---- 2. a pencil cup on a shelf: three crayons rise in order and tilt toward a note card ---- */
  /* a crayon lying along +x around 0,0 with its tip at +x and its label on the wrapper */
  const crayon = (p, col, label) => {
    const g = el("g", {}, p);
    el("path", { d: "M62 -16 L98 -6 Q106 0 98 6 L62 16 Z", fill: col, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("rect", { x: -106, y: -19, width: 172, height: 38, rx: 7, fill: col, stroke: INK, "stroke-width": 3 }, g);
    [-88, -80, 46, 54].forEach((x) => el("path", { d: `M${x} -19 V19`, stroke: INK, "stroke-width": 2.5 }, g));
    txt(g, -17, 7.5, label, { "text-anchor": "middle", "font-family": MONO, "font-size": 21, "font-weight": 700 });
    return g;
  };
  SC.pencilcup = {
    dur: 8.5, still: 8.5,
    build(top, api) {
      const svg = el("g", { transform: "translate(0 -36)" }, top);
      const A = 0.6, READY = 6.25, ST = (i) => 1.6 + i * 1.25;
      let replays = 0;
      const shelf = el("g", {}, svg);
      [[150, 1], [650, -1]].forEach(([x, s]) => el("path", { d: `M${x} 488 V532 L${x + 46 * s} 488 Z`, fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, shelf));
      el("rect", { x: 47, y: 475, width: 720, height: 22, rx: 8, fill: LIL }, shelf);
      el("rect", { x: 40, y: 468, width: 720, height: 22, rx: 8, fill: SKY, stroke: INK, "stroke-width": 3 }, shelf);
      const nc = el("g", {}, svg);
      el("rect", { x: 480, y: 150, width: 270, height: 318, rx: 18, fill: LIL }, nc);
      el("rect", { x: 470, y: 140, width: 270, height: 328, rx: 18, fill: SOFT, stroke: INK, "stroke-width": 3 }, nc);
      const marks = el("g", {}, nc);
      const scr = sketch(marks, YEL, 4.5, true); tf(scr.g, 605, 228, 0.6);
      const lp = lasso(marks, 86, 72, BLUE, 5); tf(lp.g, 605, 230);
      const lines = [["M522 330 H688", 0], ["M522 360 H636", 0.35]].map(([d, o]) => [pen(marks, d, INK, 15), pen(marks, d, MINT, 9.5), o]);
      const done = card(svg, 132, 52, BLUE, "Done", { size: 24, rx: 26 });
      const TG = [[605, 228], [560, 236], [560, 345]];
      const CUP = [[122, 330, -97], [148, 330, -90], [174, 330, -83]];
      const FIN = TG.map(([x, y], i) => { const cx = 332, cy = 212 + i * 92; return [cx, cy, (Math.atan2(y - cy, x - cx) * 180) / Math.PI]; });
      const crs = [[YEL, "sketch"], [BLUE, "circle"], [MINT, "describe"]].map(([c, s]) => crayon(svg, c, s));
      const cup = el("g", {}, svg);
      ring(cup, { x: 64, y: 206, width: 172, height: 278, rx: 16 });
      el("path", { d: "M88 350 L98 456 Q99 468 111 468 H189 Q201 468 202 456 L212 350 Z", fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, cup);
      el("path", { d: "M110 376 L115 444", stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round" }, cup);
      el("rect", { x: 80, y: 336, width: 140, height: 22, rx: 9, fill: LIL, stroke: INK, "stroke-width": 3 }, cup);
      button(cup, "Drop the crayons back in the cup and lift them again in order", () => { if (api.at() < READY) return; replays++; api.seek(A); });
      return (t) => {
        const R = replays > 0, k = (a, b, f = ob) => (R ? 1 : f(seg(t, a, b)));
        const ks = k(0, 0.6, oc); tf(shelf, 0, 26 * (1 - ks)); shelf.setAttribute("opacity", cl(ks * 2));
        const kc = k(0.2, 0.8), dy = 40 * (1 - kc); tf(cup, 0, dy); cup.setAttribute("opacity", cl(kc * 2.5));
        const kn = k(0.45, 1.05); zoom(nc, 605, 468, 0.85 + 0.15 * kn); nc.setAttribute("opacity", cl(kn * 2.5));
        const back = R && t < A + 0.45, fade = 1 - io(seg(t, A, A + 0.4));
        crs.forEach((g, i) => {
          const s = ST(i), c = CUP[i], f = FIN[i], up = [c[0], 172];
          let x, y, a;
          if (R && t < A + 0.85) {
            const b = io(seg(t, A, A + 0.4)), d = io(seg(t, A + 0.4, A + 0.8));
            if (t < A + 0.4) { x = lerp(f[0], up[0], b); y = lerp(f[1], up[1], b); a = lerp(f[2], -90, b); }
            else { x = lerp(up[0], c[0], d); y = lerp(up[1], c[1], d); a = lerp(-90, c[2], d); }
          } else {
            const r = oc(seg(t, s, s + 0.45)), m = io(seg(t, s + 0.4, s + 1.05)), ma = ob(seg(t, s + 0.4, s + 1.05));
            x = c[0] + (up[0] - c[0]) * r + (f[0] - up[0]) * m; y = c[1] + (up[1] - c[1]) * r + (f[1] - up[1]) * m;
            a = c[2] + (-90 - c[2]) * r + (f[2] + 90) * ma;
            const nud = Math.sin(Math.PI * seg(t, s + 1.0, s + 1.3)) * 10, rad = (f[2] * Math.PI) / 180;
            x += Math.cos(rad) * nud; y += Math.sin(rad) * nud;
          }
          tf(g, x, y + dy, 1, a); g.setAttribute("opacity", cl(kc * 2.5));
        });
        const mk = (i) => (back ? 1 : io(seg(t, ST(i) + 0.95, ST(i) + 1.5)));
        marks.setAttribute("opacity", back ? fade : 1);
        scr.set((j) => mk(0) * 1.7 - j * 0.14);
        lp.set(mk(1));
        lines.forEach(([a, b, o]) => { const v = cl(mk(2) * 1.5 - o); ink(a, v); ink(b, v); });
        const kd = back ? 1 - io(seg(t, A, A + 0.4)) : ob(seg(t, 5.65, 6.2));
        tf(done, 605, 420, 0.5 + 0.5 * kd); done.setAttribute("opacity", cl(kd * 2.5));
      };
    },
  };

  /* ---- 3. a framed picture on a wall flips between the illustration and the sketch ---- */
  SC.pictureframe = {
    dur: 8.5, still: 8.5,
    build(svg, api) {
      const CX = 400, CY = 290, NY = 96, F1 = 2.4, F2 = 5.4, NAMES = ["Illustration", "Sketch"];
      const wall = el("g", {}, svg);
      el("rect", { x: 50, y: 34, width: 700, height: 532, rx: 28, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, wall);
      const hang = el("g", {}, svg);
      el("path", { d: `M${CX} ${NY} L${CX - 100} ${CY - 128} M${CX} ${NY} L${CX + 100} ${CY - 128}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", fill: "none" }, hang);
      const hit = el("g", {}, hang);
      ring(hit, { x: CX - 158, y: CY - 148, width: 316, height: 298, rx: 16 });
      const fr = el("g", { transform: `translate(${CX} ${CY})` }, hit);
      frame(fr, 284, 264, SKY, 22);
      const ck = cake(fr), cid = `iw-wipe-${++uid}`;
      const wipe = el("rect", { x: -90, y: -90, width: 180, height: 162 }, el("clipPath", { id: cid }, el("defs", {}, svg)));
      ck.setAttribute("clip-path", `url(#${cid})`); tf(ck, 0, 2, 1.15);
      const sk = sketch(fr, BLUE, 5);
      const nail = el("g", {}, svg);
      el("circle", { cx: CX, cy: NY, r: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, nail);
      const lab = card(svg, 290, 64, LIL, NAMES[0], { size: 28 });
      let tg = -1, tgAt = 0, tgFrom = 0, vNow = 0;
      button(hit, "Flip the label and the picture between the sketch and the illustration", () => { tgFrom = vNow; tg = vNow >= 0.5 ? 0 : 1; tgAt = api.now(); api.hold(1.8); });
      return (t, now) => {
        const kw = oc(seg(t, 0, 0.6)); wall.setAttribute("opacity", cl(kw * 2)); zoom(wall, 400, 300, 0.97 + 0.03 * kw);
        const kn = ob(seg(t, 0.25, 0.6)); zoom(nail, CX, NY, kn); nail.setAttribute("opacity", cl(kn * 3));
        const kf = ob(seg(t, 0.35, 1.0)), e = t - 0.35;
        let v, p, from, to, u;
        if (tg >= 0) { u = now - tgAt; v = tgFrom + (tg - tgFrom) * io(seg(u, 0.1, 1.4)); p = io(seg(u, 0, 0.5)); from = tg ? 0 : 1; to = tg; }
        else {
          v = io(seg(t, F1 + 0.1, F1 + 1.5)) - io(seg(t, F2 + 0.1, F2 + 1.3));
          if (t < F2) { u = t - F1; from = 0; to = 1; } else { u = t - F2; from = 1; to = 0; }
          p = io(seg(u, 0, 0.5));
        }
        vNow = v;
        /* the frame drops in and swings on its nail, and nudges again on each flip */
        const sw = (x, amp) => (x > 0 ? amp * Math.sin(x * 8) * Math.exp(-x * 2.4) * (1 - seg(x, 1.8, 2.4)) : 0);
        hang.setAttribute("transform", `translate(0 ${-50 * (1 - kf)}) rotate(${sw(e, 4) + sw(u, 2)} ${CX} ${NY})`);
        hang.setAttribute("opacity", cl(kf * 2.5));
        /* the yellow picture wipes away from the bottom up as the pencil lines draw in the same order */
        wipe.setAttribute("height", Math.max(0, 162 - 146 * seg(v, 0.15, 0.85)));
        tf(sk.g, 0, 2, 1.15); sk.set((i) => (v - 0.15 - i * 0.1) / 0.35);
        /* the label flips like a card on a hinge and lands with a small bounce */
        lab.label.textContent = NAMES[p < 0.5 ? from : to];
        const kl = ob(seg(t, 1.0, 1.55)), bump = 1 + 0.08 * Math.sin(Math.PI * seg(u, 0.5, 0.85));
        lab.setAttribute("transform", `translate(${CX} ${488 + 24 * (1 - kl)}) scale(${bump} ${Math.max(0.02, Math.abs(Math.cos(Math.PI * p))) * bump})`);
        lab.setAttribute("opacity", cl(kl * 2.5));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 6, still: 6,
    build(svg) {
      const PX = 765, PY = 282;
      const bar = pen(svg, "M68 292 H380", YEL, 14);
      const t1 = txt(svg, 64, 172, "Image Wand", { "font-size": 80, "font-weight": 700 });
      const t2 = txt(svg, 64, 262, "in Notes", { "font-size": 80, "font-weight": 700 });
      fit([t1, t2], 500);
      bar.setAttribute("d", `M68 292 H${64 + t2.getComputedTextLength()}`);
      const sub = txt(svg, 64, 346, "Turn a sketch into a picture", { "font-size": 30, "font-weight": 500, fill: MUTE });
      fit([sub], 500);
      let cx = 64;
      const chips = [["iOS 27 or later", SKY], ["Usage limits may apply", LIL]].map(([s, f]) => {
        const g = el("g", {}, svg), r = el("rect", { x: cx, y: 390, height: 46, rx: 23, fill: f, stroke: INK, "stroke-width": 2.5 }, g);
        const n = txt(g, cx + 20, 420, s, { "font-family": MONO, "font-size": 19, "font-weight": 700 }), w = n.getComputedTextLength() + 40;
        r.setAttribute("width", w); const x0 = cx; cx += w + 14; return [g, x0];
      });
      const page = el("g", {}, svg);
      el("rect", { x: 625, y: 80, width: 300, height: 400, rx: 16, fill: LIL }, page);
      el("rect", { x: 615, y: 70, width: 300, height: 400, rx: 16, fill: SOFT, stroke: INK, "stroke-width": 3 }, page);
      for (let x = 651; x <= 880; x += 38) el("rect", { x: x - 6, y: 57, width: 12, height: 26, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, page);
      const sk = sketch(svg, BLUE, 4.5);
      const lp = lasso(svg, 116, 128, LIL, 5.5);
      const pic = el("g", {}, svg);
      frame(pic, 190, 204, BLUE, 16);
      tf(cake(pic), 0, 2, 0.9);
      const dash = [[0, -1], [1, -1], [1, 1], [0, 1], [-1, 1], [-1, -1]].map(([a, b]) => { const x0 = a * 114, y0 = b * 124, x1 = a * 132, y1 = b * (a ? 140 : 146); return pen(svg, `M${PX + x0} ${PY + y0} L${PX + x1} ${PY + y1}`, BLUE, 5); });
      const stars = burst(svg, 8);
      return (t) => {
        [t1, t2, sub].forEach((n, i) => { const k = oc(seg(t, i * 0.12, 0.55 + i * 0.12)); n.setAttribute("transform", `translate(0 ${26 * (1 - k)})`); n.setAttribute("opacity", k); });
        ink(bar, io(seg(t, 0.45, 1.0)));
        chips.forEach(([g, x], i) => { const k = ob(seg(t, 0.6 + i * 0.1, 1.1 + i * 0.1)); zoom(g, x, 413, 0.6 + 0.4 * k); g.setAttribute("opacity", cl(k * 2.5)); });
        const kp = ob(seg(t, 0.3, 0.9)); zoom(page, 765, 270, 0.9 + 0.1 * kp); page.setAttribute("opacity", cl(kp * 2.5));
        const gone = io(seg(t, 3.6, 4.0));
        sk.set((i) => io(seg(t, 1.0 + i * 0.22, 1.4 + i * 0.22))); tf(sk.g, PX, PY, 1.1 + 0.12 * gone); sk.g.setAttribute("opacity", 1 - gone);
        lp.set(io(seg(t, 2.55, 3.35)));
        const lg = io(seg(t, 3.75, 4.25)); tf(lp.g, PX, PY, 1 + 0.08 * lg); lp.g.setAttribute("opacity", 1 - lg);
        const pk = ob(seg(t, 3.7, 4.3)); tf(pic, PX, PY, 0.55 + 0.45 * pk); pic.setAttribute("opacity", cl(pk * 2.5));
        burstAt(stars, PX, PY, 60, 135, seg(t, 3.75, 4.6));
        dash.forEach((n, i) => ink(n, oc(seg(t, 4.05 + i * 0.07, 4.45 + i * 0.07))));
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
