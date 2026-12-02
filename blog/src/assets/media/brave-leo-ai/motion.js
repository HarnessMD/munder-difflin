/* Bright coded scenes for "Ask AI about a web page with Brave Leo, no account needed". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (a = {}) => Object.assign({ "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 }, a);
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const op = (n, v) => n.setAttribute("opacity", v);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (p, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7" }, p);
  const width = (n, s, size) => (n.getComputedTextLength && n.getComputedTextLength()) || s.length * size * 0.6;
  // a rounded label in the mono font with a soft offset shadow, sized to its words
  const pill = (p, cx, cy, s, fill, size = 22) => {
    const g = el("g", {}, p), sh = el("rect", { fill: LIL }, g), r = el("rect", { fill, stroke: INK, "stroke-width": 3 }, g);
    const tx = txt(g, cx, cy + size * 0.36, s, mono({ "font-size": size }));
    const w = width(tx, s, size) + 44, h = size + 24;
    [[sh, 6], [r, 0]].forEach(([n, o]) => { n.setAttribute("x", cx - w / 2 + o); n.setAttribute("y", cy - h / 2 + o); n.setAttribute("width", w); n.setAttribute("height", h); n.setAttribute("rx", h / 2); });
    return g;
  };

  const SC = {};

  /* ---- 1. the door opens on its own, the key is never used ---- */
  SC.doormat = {
    dur: 9, pre: 1.8,
    build(svg, api) {
      const X = 290, Y = 112, W = 220, H = 340;
      const floor = el("path", { stroke: SOFT, "stroke-width": 10, "stroke-linecap": "round" }, svg);
      const mat = el("g", {}, svg);
      el("path", { d: [476, 488, 500, 512, 524].map((y) => `M222 ${y} H236 M564 ${y} H578`).join(" "), stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, mat);
      el("rect", { x: 244, y: 478, width: 328, height: 60, rx: 14, fill: LIL }, mat);
      el("rect", { x: 236, y: 470, width: 328, height: 60, rx: 14, fill: SKY, stroke: INK, "stroke-width": 3 }, mat);
      el("rect", { x: 246, y: 480, width: 308, height: 40, rx: 8, fill: "none", stroke: "#fff", "stroke-width": 2.5, "stroke-dasharray": "7 7" }, mat);
      const matTxt = txt(mat, 400, 509, "Just open and chat", { "text-anchor": "middle", "font-size": 27, "font-weight": 700 });

      const box = el("g", {}, svg);
      const FRAME = "M276 452 V110 Q276 98 288 98 H512 Q524 98 524 110 V452 Z";
      el("path", { d: FRAME, fill: LIL, transform: "translate(8 8)" }, box);
      el("path", { d: FRAME, fill: "#fff", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, box);
      el("rect", { x: X, y: Y, width: W, height: H, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, box);
      const label = pill(box, 400, 172, "No account", BLUE);
      const card = el("g", {}, box);
      el("rect", { x: 324, y: 226, width: 164, height: 176, rx: 16, fill: LIL }, card);
      el("rect", { x: 318, y: 220, width: 164, height: 176, rx: 16, fill: MINT, stroke: INK, "stroke-width": 3 }, card);
      const parts = [
        (g) => { el("rect", { x: 334, y: 236, width: 104, height: 38, rx: 12, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g); el("path", { d: "M347 271 L341 290 L363 271", fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g); el("path", { d: "M349 250 H422 M349 262 H398", stroke: LIL, "stroke-width": 6, "stroke-linecap": "round" }, g); },
        (g) => { el("rect", { x: 362, y: 298, width: 104, height: 38, rx: 12, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g); el("path", { d: "M453 333 L459 352 L437 333", fill: SKY, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g); el("path", { d: "M377 312 H450 M377 324 H426", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round" }, g); },
        (g) => { el("rect", { x: 334, y: 358, width: 132, height: 26, rx: 13, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g); el("circle", { cx: 451, cy: 371, r: 7, fill: BLUE, stroke: INK, "stroke-width": 2 }, g); },
      ].map((f) => { const g = el("g", {}, card); f(g); return g; });
      const slab = el("path", { fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, box);
      const panels = el("path", { fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, box);
      const knob = el("ellipse", { fill: YEL, stroke: INK, "stroke-width": 2.5 }, box);
      ring(box, 264, 86, 272, 378, 16);
      button(box, "Close the door and open it again", () => api.replay());
      // the door swings toward the viewer around its left hinge; the free edge grows a little in perspective
      const P = (u, v, c, s) => [X + u * W * c, Y + H * 0.45 + (v - 0.45) * H * (1 + 0.1 * s * u)];
      const quad = (u0, v0, u1, v1, c, s) => `M${P(u0, v0, c, s)} L${P(u1, v0, c, s)} L${P(u1, v1, c, s)} L${P(u0, v1, c, s)} Z`;

      const key = el("g", {}, svg);
      const keyShape = (g, fill, stroke) => { el("path", { d: "M-6 -6 H44 V6 H40 V17 H32 V6 H27 V14 H19 V6 H-6 Z", fill, stroke, "stroke-width": 3, "stroke-linejoin": "round" }, g); el("circle", { cx: -20, cy: 0, r: 17, fill, stroke, "stroke-width": 3 }, g); };
      keyShape(el("g", { transform: "translate(5 5)" }, key), LIL, "none");
      keyShape(key, YEL, INK);
      el("circle", { cx: -20, cy: 0, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, key);

      return (t) => {
        const kf = oc(seg(t, 0, 0.5)); floor.setAttribute("d", `M${400 - 320 * kf} 452 H${400 + 320 * kf}`); op(floor, kf > 0.01 ? 1 : 0);
        box.setAttribute("transform", `translate(400 452) scale(${0.92 + 0.08 * ob(seg(t, 0.1, 0.7))}) translate(-400 -452)`); op(box, oc(seg(t, 0.1, 0.3)));
        mat.setAttribute("transform", `translate(0 ${30 * (1 - ob(seg(t, 0.2, 0.75)))})`); op(mat, oc(seg(t, 0.2, 0.35)));
        const kw = oc(seg(t, 0.3, 0.7)); matTxt.setAttribute("transform", `translate(0 ${8 * (1 - kw)})`); op(matTxt, kw);
        const th = (115 * ob(seg(t, 3.7, 4.9)) * Math.PI) / 180, c = Math.cos(th), s = Math.sin(th);
        slab.setAttribute("d", quad(0, 0, 1, 1, c, s));
        panels.setAttribute("d", quad(0.16, 0.07, 0.74, 0.44, c, s) + " " + quad(0.16, 0.53, 0.74, 0.93, c, s));
        const kp = P(0.87, 0.5, c, s); knob.setAttribute("cx", kp[0]); knob.setAttribute("cy", kp[1]); knob.setAttribute("rx", Math.max(1.5, 9 * Math.abs(c))); knob.setAttribute("ry", 9 * (1 + 0.09 * s));
        const k1 = oc(seg(t, 0.8, 1.5)), k2 = io(seg(t, 3.2, 4.5)), a = seg(t, 0.8, 1.5) * (1 - k2), w = t - 0.8;
        tf(key, 800 - 188 * k1 + 64 * k2, 262 + 118 * k2 + Math.sin(w * 2.4) * 7 * a, 1 - 0.1 * k2, -14 + 38 * k2 + Math.sin(w * 1.9) * 4 * a);
        op(key, seg(t, 0.8, 1.0));
        const kc = ob(seg(t, 4.6, 5.3));
        card.setAttribute("transform", `translate(400 ${310 + 24 * (1 - kc)}) scale(${0.7 + 0.3 * kc}) translate(-400 -310)`); op(card, oc(seg(t, 4.6, 4.8)));
        parts.forEach((g, i) => { const k = oc(seg(t, 4.95 + i * 0.1, 5.3 + i * 0.1)); op(g, k); g.setAttribute("transform", `translate(0 ${8 * (1 - k)})`); });
        label.setAttribute("transform", `translate(0 ${-26 * (1 - ob(seg(t, 5.6, 6.2)))})`); op(label, oc(seg(t, 5.6, 5.8)));
      };
    },
  };

  /* ---- 2. ask the open book, the answer points to a line, a bookmark lands there ---- */
  SC.openbook = {
    dur: 8.5, pre: 1.25,
    build(svg, api) {
      const book = el("g", {}, svg);
      const COVER = "M400 440 Q300 418 160 430 L160 564 Q300 552 400 574 Q500 552 640 564 L640 430 Q500 418 400 440 Z";
      el("path", { d: COVER, fill: SOFT, transform: "translate(8 8)" }, book);
      el("path", { d: COVER, fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, book);
      el("path", { d: "M400 428 Q300 404 176 416 L176 550 Q300 538 400 560 Z", fill: "#fff", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, book);
      el("path", { d: "M400 428 Q500 404 624 416 L624 550 Q500 538 400 560 Z", fill: "#fff", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, book);
      el("path", { d: "M400 430 V558", stroke: INK, "stroke-width": 2.5 }, book);
      const lines = [[204, 446, 372], [204, 470, 380], [204, 494, 356], [204, 518, 330], [484, 446, 596], [428, 470, 520], [428, 494, 590], [428, 518, 560]].map(([x0, y, x1]) => ({ x0, y, x1, n: el("path", { stroke: LIL, "stroke-width": 7, "stroke-linecap": "round", fill: "none" }, book) }));
      const target = lines[5].n;
      ring(book, 146, 396, 508, 192, 22);
      button(book, "Clear the bubble and the card and ask again", () => api.replay());

      const card = el("g", {}, svg);
      const CARD = "M248 186 H552 Q570 186 570 204 V300 Q570 318 552 318 H478 L462 338 L446 318 H248 Q230 318 230 300 V204 Q230 186 248 186 Z";
      el("path", { d: CARD, fill: LIL, transform: "translate(7 7)" }, card);
      el("path", { d: CARD, fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, card);
      const clines = [[262, 222, 532], [262, 252, 500], [262, 282, 420]].map(([x0, y, x1]) => ({ x0, y, x1, n: el("path", { stroke: SOFT, "stroke-width": 14, "stroke-linecap": "round", fill: "none" }, card) }));
      const dots = el("path", { stroke: INK, "stroke-width": 4.5, "stroke-linecap": "round", "stroke-dasharray": "0.1 11", fill: "none" }, svg);

      const bub = el("g", {}, svg);
      el("rect", { x: -203, y: -31, width: 420, height: 76, rx: 22, fill: LIL }, bub);
      el("rect", { x: -210, y: -38, width: 420, height: 76, rx: 22, fill: SKY, stroke: INK, "stroke-width": 3 }, bub);
      el("path", { d: "M-128 35 L-150 64 L-100 35", fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, bub);
      const qtxt = txt(bub, 0, 10, "Summarize this page", mono({ "font-size": 28 }));

      const mark = el("g", {}, svg);
      el("path", { d: "M0 0 L16 -15 H124 V15 H16 Z", fill: LIL, transform: "translate(5 5)" }, mark);
      el("path", { d: "M0 0 L16 -15 H124 V15 H16 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, mark);

      return (t) => {
        book.setAttribute("transform", `translate(0 ${50 * (1 - ob(seg(t, 0.1, 0.75)))})`); op(book, oc(seg(t, 0.1, 0.3)));
        lines.forEach((l, i) => { const k = oc(seg(t, 0.4 + i * 0.06, 0.8 + i * 0.06)); l.n.setAttribute("d", `M${l.x0} ${l.y} H${l.x0 + (l.x1 - l.x0) * k}`); op(l.n, k > 0.01 ? 1 : 0); });
        const kq = seg(t, 1.3, 2.4), m = oc(kq);
        tf(bub, 300 + 100 * m, 480 - 376 * m, 0.2 + 0.8 * ob(kq)); op(bub, oc(seg(t, 1.3, 1.45)));
        const kt = oc(seg(t, 2.2, 2.6)); qtxt.setAttribute("transform", `translate(0 ${6 * (1 - kt)})`); op(qtxt, kt);
        const kc = seg(t, 2.9, 3.7);
        card.setAttribute("transform", `translate(0 186) scale(1 ${Math.max(0.02, ob(kc))}) translate(0 -186)`); op(card, kc > 0 ? 1 : 0);
        clines.forEach((l, i) => { const k = oc(seg(t, 3.4 + i * 0.1, 3.85 + i * 0.1)); l.n.setAttribute("d", `M${l.x0} ${l.y} H${l.x0 + (l.x1 - l.x0) * k}`); op(l.n, k > 0.01 ? 1 : 0); });
        const kk = io(seg(t, 4.1, 4.6)); dots.setAttribute("d", `M462 348 V${348 + 110 * kk}`); op(dots, kk > 0.02 ? 1 : 0);
        tf(mark, 760 - 228 * ob(seg(t, 4.8, 5.5)), 470); op(mark, oc(seg(t, 4.8, 4.95)));
        const kp = seg(t, 5.5, 6.1); target.setAttribute("stroke-width", 7 + 3 * kp + 5 * Math.sin(Math.PI * kp));
      };
    },
  };

  /* ---- 3. the page rides up to the cloud, an answer rides down, the cloud empties ---- */
  SC.hotairballoon = {
    dur: 10, pre: 1.0,
    build(svg, api) {
      const END = 10, BS = 1.2;
      const ground = el("path", { stroke: SOFT, "stroke-width": 10, "stroke-linecap": "round" }, svg);
      const cloudG = el("g", {}, svg);
      const CLOUD = "M486 316 Q450 316 450 286 Q450 256 482 252 Q486 214 526 210 Q550 178 592 190 Q632 174 656 210 Q698 212 702 250 Q730 262 722 292 Q716 316 688 316 Z";
      el("path", { d: CLOUD, fill: LIL, transform: "translate(8 8)" }, cloudG);
      el("path", { d: CLOUD, fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, cloudG);
      const label = pill(svg, 586, 132, "sent to Brave servers", SKY);

      const tag = el("g", {}, svg);
      const tagTxt = txt(tag, 0, 0, "deleted within minutes", mono({ "font-size": 21, "text-anchor": "start" }));
      const tw = width(tagTxt, "deleted within minutes", 21), x0 = 586 - (tw + 52) / 2, x1 = x0 + tw + 52, TAG = `M${x0} 372 L${x0 + 20} 350 H${x1} V394 H${x0 + 20} Z`;
      el("path", { d: `M${x0 + 18} 368 Q${x0 + 22} 332 494 316`, stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, tag);
      el("path", { d: TAG, fill: LIL, transform: "translate(6 6)" }, tag);
      el("path", { d: TAG, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tag);
      el("circle", { cx: x0 + 18, cy: 372, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
      tag.appendChild(tagTxt); tagTxt.setAttribute("x", x0 + 34); tagTxt.setAttribute("y", 379.5);

      const bal = el("g", {}, svg);
      const body = el("g", {}, bal);
      el("path", { d: "M-20 80 L-30 124 M20 80 L30 124", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, body);
      el("path", { d: "M0 -70 C40 -70 66 -42 66 -6 C66 26 40 50 22 70 L-22 70 C-40 50 -66 26 -66 -6 C-66 -42 -40 -70 0 -70 Z", fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, body);
      el("path", { d: "M0 -70 C-30 -46 -26 40 -12 70 M0 -70 C30 -46 26 40 12 70 M-62 -16 Q0 -2 62 -16", stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, body);
      el("rect", { x: -22, y: 70, width: 44, height: 11, rx: 3, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, body);
      ring(body, -80, -84, 160, 254, 22);
      const page = el("g", {}, bal);
      el("path", { d: "M-22 -29 H10 L22 -17 V29 H-22 Z", fill: LIL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, page);
      el("path", { d: "M10 -29 V-17 H22", fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, page);
      el("path", { d: "M-13 -8 H11 M-13 3 H11 M-13 14 H3", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, page);
      const ans = el("g", {}, bal);
      el("rect", { x: -22, y: -29, width: 44, height: 58, rx: 7, fill: MINT, stroke: INK, "stroke-width": 2.5 }, ans);
      el("path", { d: "M-12 -14 H12 M-12 -3 H12 M-12 8 H5", stroke: SOFT, "stroke-width": 5, "stroke-linecap": "round" }, ans);
      const basket = el("g", {}, bal);
      el("rect", { x: -32, y: 126, width: 64, height: 32, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 3 }, basket);
      el("path", { d: "M-14 134 V154 M0 134 V154 M14 134 V154", stroke: INK, "stroke-width": 2, "stroke-linecap": "round" }, basket);
      el("rect", { x: -38, y: 120, width: 76, height: 12, rx: 5, fill: "#fff", stroke: INK, "stroke-width": 3 }, basket);
      button(bal, "Send the page up again", () => api.replay());

      return (t, rk) => {
        const T = rk >= 0 ? END : t;
        const kg = oc(seg(T, 0, 0.5)); ground.setAttribute("d", `M${400 - 330 * kg} 548 H${400 + 330 * kg}`); op(ground, kg > 0.01 ? 1 : 0);
        const ke = seg(T, 8.3, 8.9);
        cloudG.setAttribute("transform", `translate(588 255) scale(${(0.9 + 0.1 * ob(seg(T, 0.35, 0.9))) * (1 + 0.05 * Math.sin(Math.PI * ke))}) translate(-588 -255)`); op(cloudG, oc(seg(T, 0.35, 0.5)));
        // balloon: up 1.1 to 3.3, down 5.4 to 7.4, a small hop on landing
        const s = BS * (0.9 + 0.1 * ob(seg(T, 0.2, 0.8))), f = io(seg(T, 1.1, 3.3)) - io(seg(T, 5.4, 7.4)), hop = 9 * Math.sin(Math.PI * seg(T, 7.4, 7.85));
        const bx = 200 + 100 * f, by = 358 - 230 * f - hop, r = 3 * Math.sin(T * 2.2) * seg(T, 1.1, 1.6) * (1 - seg(T, 6.8, 7.6));
        tf(body, bx, by, s, r); tf(basket, bx, by, s, r); op(body, oc(seg(T, 0.2, 0.4))); op(basket, oc(seg(T, 0.2, 0.4)));
        const rad = (r * Math.PI) / 180, sx = bx - s * 112 * Math.sin(rad), sy = by + s * 112 * Math.cos(rad);
        // the lilac page: basket to cloud 3.5 to 4.3, the cloud empties 8.3 to 8.9
        const ka = io(seg(T, 3.5, 4.3));
        let px = sx + (562 - sx) * ka, py = sy + (256 - sy) * ka - 50 * Math.sin(Math.PI * ka), ps = (s + (1.3 - s) * ka) * (1 - oc(ke)), pr = r * (1 - ka) - 6 * ka, po = oc(seg(T, 0.2, 0.4)) * (1 - ke);
        // the mint answer: out of the cloud 4.5, into the basket 4.8 to 5.35
        const kf = io(seg(T, 4.8, 5.35));
        let ax = 622 + (sx - 622) * kf, ay = 260 + (sy - 260) * kf - 40 * Math.sin(Math.PI * kf), as = 0.4 + 0.9 * ob(seg(T, 4.5, 4.8)) - (1.3 - BS) * kf, ao = oc(seg(T, 4.5, 4.62));
        const kl = seg(T, 1.9, 2.5), kt = seg(T, 7.6, 8.2);
        let lo = oc(seg(T, 1.9, 2.05)), to = oc(seg(T, 7.6, 7.75)), lift = 0;
        if (rk >= 0) { // tap: the answer sinks into the basket, a new page rises, the labels clear
          const k1 = oc(seg(rk, 0, 0.5)), k2 = seg(rk, 0.4, 1), k3 = oc(seg(rk, 0, 0.6));
          ay += 18 * k1; ao *= 1 - k1;
          px = sx; py = sy + 18 * (1 - ob(k2)); ps = s; pr = r; po = oc(seg(rk, 0.4, 0.6));
          lo *= 1 - k3; to *= 1 - k3; lift = -18 * k3;
        }
        tf(page, px, py, Math.max(0.001, ps), pr); op(page, po);
        tf(ans, ax, ay, as, r * kf); op(ans, ao);
        label.setAttribute("transform", `translate(0 ${-20 * (1 - ob(kl)) + lift})`); op(label, lo);
        tag.setAttribute("transform", `translate(0 ${-24 * (1 - oc(kt)) + lift}) rotate(${14 * (1 - ob(kt))} ${x0 + 18} 372)`); op(tag, to);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 5, pre: 0,
    build(svg) {
      const page = el("g", {}, svg);
      el("rect", { x: 621, y: 69, width: 186, height: 420, rx: 16, fill: LIL }, page);
      el("rect", { x: 612, y: 60, width: 186, height: 420, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 3 }, page);
      el("rect", { x: 636, y: 88, width: 118, height: 20, rx: 10, fill: YEL, stroke: INK, "stroke-width": 2.5 }, page);
      el("path", { d: "M638 142 H772 M638 166 H760 M638 190 H776 M638 214 H720", stroke: LIL, "stroke-width": 8, "stroke-linecap": "round" }, page);
      el("rect", { x: 636, y: 240, width: 138, height: 92, rx: 12, fill: SKY, stroke: INK, "stroke-width": 2.5 }, page);
      el("path", { d: "M638 362 H770 M638 386 H752 M638 410 H776 M638 434 H700", stroke: LIL, "stroke-width": 8, "stroke-linecap": "round" }, page);
      const panel = el("g", {}, svg);
      el("rect", { x: 827, y: 69, width: 104, height: 420, rx: 16, fill: LIL }, panel);
      el("rect", { x: 818, y: 60, width: 104, height: 420, rx: 16, fill: SOFT, stroke: INK, "stroke-width": 3 }, panel);
      const ask = el("g", {}, panel);
      el("rect", { x: 846, y: 82, width: 62, height: 34, rx: 12, fill: SKY, stroke: INK, "stroke-width": 2.5 }, ask);
      el("path", { d: "M858 99 H896", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round" }, ask);
      const reply = el("g", {}, panel);
      el("rect", { x: 832, y: 132, width: 76, height: 132, rx: 12, fill: MINT, stroke: INK, "stroke-width": 2.5 }, reply);
      const rl = [152, 176, 200, 224, 246].map((y, i) => el("path", { d: `M846 ${y} H${[894, 886, 894, 878, 866][i]}`, stroke: SOFT, "stroke-width": 7, "stroke-linecap": "round" }, reply));
      const input = el("g", {}, panel);
      el("rect", { x: 832, y: 428, width: 76, height: 34, rx: 12, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, input);
      el("path", { d: "M846 437 V453", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, input);

      const ul = el("path", { stroke: YEL, "stroke-width": 13, "stroke-linecap": "round", fill: "none" }, svg);
      const T = ["Ask AI about a web page", "with Brave Leo,", "no account needed"].map((s, i) => txt(svg, 56, 112 + i * 54, s, { "font-size": 44, "font-weight": 700 }));
      const widest = Math.max(...T.map((n, i) => width(n, ["Ask AI about a web page", "with Brave Leo,", "no account needed"][i], 44)));
      if (widest > 532) T.forEach((n) => n.setAttribute("font-size", (44 * 532) / widest));
      const uw = width(T[2], "no account needed", 44);
      const L = ["You open the page, open Leo beside it,", "and type a question."].map((s, i) => txt(svg, 56, 288 + i * 31, s, { "font-size": 23, "font-weight": 500, fill: MUTE }));
      const chip = (y, s, fill) => {
        const g = el("g", {}, svg), sh = el("rect", { x: 62, y: y + 6, height: 46, rx: 23, fill: LIL }, g), r = el("rect", { x: 56, y, height: 46, rx: 23, fill, stroke: INK, "stroke-width": 3 }, g);
        el("circle", { cx: 80, cy: y + 23, r: 12, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        el("path", { d: `M74 ${y + 23} L79 ${y + 28} L87 ${y + 18}`, stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        const tx = txt(g, 102, y + 29.5, s, mono({ "font-size": 18, "text-anchor": "start" }));
        const w = width(tx, s, 18) + 66; sh.setAttribute("width", w); r.setAttribute("width", w);
        return g;
      };
      const C = [chip(364, "Brave Leo is free to use", MINT), chip(424, "No account or login is required", SKY)];
      return (t) => {
        const kp = ob(seg(t, 0.1, 0.7)); page.setAttribute("transform", `translate(705 270) scale(${0.9 + 0.1 * kp}) translate(-705 -270)`); op(page, oc(seg(t, 0.1, 0.25)));
        T.forEach((n, i) => { const k = oc(seg(t, 0.25 + i * 0.1, 0.75 + i * 0.1)); op(n, k); n.setAttribute("transform", `translate(0 ${16 * (1 - k)})`); });
        const ku = oc(seg(t, 0.9, 1.4)); ul.setAttribute("d", `M60 ${232} H${60 + (uw - 6) * ku}`); op(ul, ku > 0.01 ? 1 : 0);
        L.forEach((n, i) => { const k = oc(seg(t, 1.0 + i * 0.1, 1.45 + i * 0.1)); op(n, k); n.setAttribute("transform", `translate(0 ${10 * (1 - k)})`); });
        const kn = oc(seg(t, 1.3, 2.0)); panel.setAttribute("transform", `translate(${40 * (1 - kn)} 0)`); op(panel, kn);
        C.forEach((g, i) => { const k = ob(seg(t, 1.6 + i * 0.12, 2.2 + i * 0.12)); g.setAttribute("transform", `translate(56 ${387 + i * 60}) scale(${0.85 + 0.15 * k}) translate(-56 ${-387 - i * 60})`); op(g, oc(seg(t, 1.6 + i * 0.12, 1.8 + i * 0.12))); });
        const ka = ob(seg(t, 2.2, 2.6)); ask.setAttribute("transform", `translate(877 99) scale(${Math.max(0.001, ka)}) translate(-877 -99)`);
        const kr = ob(seg(t, 2.7, 3.2)); reply.setAttribute("transform", `translate(0 132) scale(1 ${Math.max(0.001, kr)}) translate(0 -132)`); op(reply, kr > 0 ? 1 : 0);
        rl.forEach((n, i) => op(n, oc(seg(t, 2.9 + i * 0.08, 3.2 + i * 0.08))));
      };
    },
  };

  /* ---- player: plays once in view, holds a calm final frame, a tap rewinds smoothly and plays again ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RW = 0.9;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600, END = sc.dur;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let t = calm ? END : 0, raf = 0, seen = false, last = 0, rw = null;
    let draw = () => {};
    const frame = () => draw(t, rw ? rw.k : -1);
    const tick = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
      if (rw) { rw.k = cl(rw.k + dt / RW); t = rw.from + (rw.to - rw.from) * io(rw.k); if (rw.k >= 1) rw = null; }
      else if (t < END) t = Math.min(END, t + dt);
      frame();
      raf = seen && (rw || t < END) ? requestAnimationFrame(tick) : 0;
      if (!raf) last = 0;
    };
    const run = () => { if (!raf && !calm) { last = 0; raf = requestAnimationFrame(tick); } };
    const api = {
      replay: () => {
        if (frozen || rw) return;
        if (calm) { t = t >= END ? sc.pre : END; frame(); return; }
        rw = { from: t, to: sc.pre, k: 0 }; run();
      },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? END : fixed, -1); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { run(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { cancelAnimationFrame(raf); raf = 0; last = 0; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
