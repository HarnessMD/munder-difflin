/* Bright coded scenes for "Magic Eraser in Google Photos". Vanilla JS, no library.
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
  const about = (n, cx, cy, s = 1, r = 0) => n.setAttribute("transform", `translate(${cx} ${cy}) rotate(${r}) scale(${s}) translate(${-cx} ${-cy})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  let uid = 0;
  const nid = (p) => `mgme-${p}-${++uid}`;
  const title = (svg, s) => txt(svg, 44, 62, s, { "font-size": 30, "font-weight": 700 });
  const hint = (svg, s) => txt(svg, 756, 60, s, { "text-anchor": "end", "font-family": MONO, "font-size": 17, "font-weight": 500, fill: MUTE });
  const rise = (n, k, dy = 14) => { n.setAttribute("opacity", cl(k)); n.setAttribute("transform", `translate(0 ${dy * (1 - k)})`); };
  const ring = (p, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2, "stroke-dasharray": "6 8", class: "mg-ring" }, p);
  /* true once the timeline has wrapped or been sent back by a tap: the scene then replays from its built state */
  const again = () => { let last = -1, on = false; return (t) => { if (t + 0.25 < last) on = true; last = t; return on; }; };
  /* a tag: lilac offset shadow, colour fill, ink outline, mono label */
  const pill = (p, cx, cy, w, h, col, label, size = 24) => {
    const g = el("g", {}, p);
    const sh = el("rect", { x: cx - w / 2 + 4, y: cy - h / 2 + 5, width: w, height: h, rx: h / 2, fill: LIL }, g);
    const body = el("rect", { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: h / 2, fill: col, stroke: INK, "stroke-width": 2.5 }, g);
    txt(g, cx, cy + size * 0.36, label, { "text-anchor": "middle", "font-family": MONO, "font-size": size, "font-weight": 700 });
    return { g, sh, body };
  };
  /* an abstract silhouette shape, drawn around 0,0, base at y 100 */
  const PAWN = "M-58 100 C-58 40 -40 0 -22 -26 A38 38 0 1 1 22 -26 C40 0 58 40 58 100 Z";
  const clipPin = (p, x, y) => {
    const g = el("g", {}, p);
    el("rect", { x: x - 14, y: y - 24, width: 28, height: 62, rx: 9, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("path", { d: `M${x} ${y - 18} V${y + 32}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
    el("circle", { cx: x, cy: y, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
    return g;
  };

  const SC = {};

  /* ---- 1. a squeegee wipes a phone shaped card, a tag per wipe ---- */
  SC.squeegee = {
    dur: 9, still: 8.6,
    build(svg, api) {
      const re = again();
      const ttl = title(svg, "With each wipe a tag appears");
      const hn = hint(svg, "Tap the card");
      const card = el("g", {}, svg);
      ring(card, 254, 80, 300, 492, 52);
      el("rect", { x: 284, y: 110, width: 260, height: 448, rx: 40, fill: LIL }, card);
      el("rect", { x: 270, y: 96, width: 260, height: 448, rx: 40, fill: SOFT, stroke: INK, "stroke-width": 3 }, card);
      el("rect", { x: 370, y: 113, width: 60, height: 11, rx: 5.5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, card);
      el("rect", { x: 365, y: 515, width: 70, height: 10, rx: 5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, card);
      const cid = nid("screen"), cp = el("clipPath", { id: cid }, svg);
      el("rect", { x: 288, y: 140, width: 224, height: 360, rx: 20 }, cp);
      const scr = el("g", { "clip-path": `url(#${cid})` }, card);
      el("rect", { x: 288, y: 140, width: 224, height: 360, fill: SOFT }, scr);
      for (let i = 0; i < 30; i++) el("circle", { cx: 302 + ((i * 47) % 196), cy: 156 + (i % 3) * 120 + ((i * 31) % 88), r: 3 + (i % 3) * 1.6, fill: SKY }, scr);
      const bands = [0, 1, 2].map((i) => el("rect", { x: 288, y: 140 + i * 120, width: 0, height: 120, fill: "#fff" }, scr));
      el("rect", { x: 288, y: 140, width: 224, height: 360, rx: 20, fill: "none", stroke: INK, "stroke-width": 2.5 }, card);
      const tags = [["3 GB RAM", YEL], ["Android 8.0", MINT], ["iOS 18", SKY]].map(([s, c], i) => { const g = el("g", {}, card); pill(g, 400, 200 + i * 120, 200, 56, c, s); return g; });
      const sq = el("g", {}, svg);
      [[INK, 20, BLUE, 14, "M-4 8 L-54 80"], [INK, 30, SKY, 24, "M-52 78 L-68 100"]].forEach(([c1, w1, c2, w2, d]) => { el("path", { d, stroke: c1, "stroke-width": w1, "stroke-linecap": "round" }, sq); el("path", { d, stroke: c2, "stroke-width": w2, "stroke-linecap": "round" }, sq); });
      el("rect", { x: -18, y: -56, width: 26, height: 112, rx: 8, fill: BLUE, stroke: INK, "stroke-width": 3 }, sq);
      el("rect", { x: 6, y: -64, width: 10, height: 128, rx: 5, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, sq);
      const W = [[1.2, 2.4, 1, 200], [3.0, 4.2, -1, 320], [4.8, 6.0, 1, 440]], X0 = 262, X1 = 538, PARK = [684, 428, -12];
      button(card, "Wipe the card clean and show the tags again", () => api.seek(0));
      return (t) => {
        const ag = re(t), E = (a, b, f = oc) => (ag ? 1 : f(seg(t, a, b)));
        const back = ag ? 1 - io(seg(t, 0.05, 0.6)) : 0;
        rise(ttl, E(0, 0.6));
        const bump = 1 + 0.03 * Math.sin(Math.PI * seg(t, 6.0, 6.45));
        about(card, 400, 320, (0.9 + 0.1 * E(0.1, 0.8, ob)) * bump); card.setAttribute("opacity", ag ? 1 : seg(t, 0.1, 0.3));
        let x = X0, y = 200, sx = 1, r = 0, L = 1;
        if (t < W[0][0]) {
          if (ag) { const k = io(seg(t, 0.1, 1.0)); x = lerp(PARK[0], X0, k); y = lerp(PARK[1], 200, k); r = lerp(PARK[2], 0, k); L = 1 + 0.06 * Math.sin(Math.PI * k); }
          else x = lerp(150, X0, oc(seg(t, 0.25, 1.0)));
        } else if (t >= W[2][1]) {
          const k = io(seg(t, W[2][1], W[2][1] + 0.8)); x = lerp(X1, PARK[0], k); y = lerp(440, PARK[1], k); r = lerp(0, PARK[2], k); L = 1 + 0.06 * Math.sin(Math.PI * k);
        } else {
          W.forEach(([a, b, d, wy], i) => {
            if (t >= a && t <= b) { const p = io(seg(t, a, b)); x = d > 0 ? lerp(X0, X1, p) : lerp(X1, X0, p); y = wy; sx = d; r = d * 6 * Math.sin(Math.PI * p); }
            else if (i < 2 && t > b && t < W[i + 1][0]) { const k = io(seg(t, b, W[i + 1][0])); x = d > 0 ? X1 : X0; y = lerp(wy, W[i + 1][3], k); sx = lerp(d, -d, k); L = 1 + 0.05 * Math.sin(Math.PI * k); }
          });
        }
        sq.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${sx * L} ${L})`);
        sq.setAttribute("opacity", ag ? 1 : seg(t, 0.25, 0.5));
        bands.forEach((n, i) => {
          const [a, b, d] = W[i]; let bx = 288, w = 0;
          if (t >= b) w = 224;
          else if (t > a) { const edge = cl(x + 11 * d, 288, 512); if (d > 0) w = edge - 288; else { bx = edge; w = 512 - edge; } }
          else if (back > 0) w = 224;
          n.setAttribute("x", bx); n.setAttribute("width", w); n.setAttribute("opacity", t < a ? back : 1);
        });
        tags.forEach((g, i) => {
          const [a, b] = W[i], m = a + 0.72 * (b - a);
          let s = 0.4 + 0.6 * ob(seg(t, m, m + 0.45)), o = seg(t, m, m + 0.12);
          if (t < a) { s = 0.7 + 0.3 * back; o = back; }
          about(g, 400, 200 + i * 120, s); g.setAttribute("opacity", o);
        });
        rise(hn, E(6.8, 7.3, ob));
      };
    },
  };

  /* ---- 2. a polaroid on a clip, the Erase button fills the lawn and sky back in ---- */
  SC.polaroid = {
    dur: 9, still: 8.6,
    build(svg, api) {
      const re = again();
      const ttl = title(svg, "The shape is erased");
      const hn = hint(svg, "Tap the polaroid");
      const line = el("path", { d: "M110 118 Q400 138 690 118", stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, svg);
      const LAWN = "M288 318 Q400 296 512 318 V370 H288 Z", SIL = "translate(400 290) scale(0.55)";
      const pol = el("g", {}, svg);
      ring(pol, 254, 124, 304, 342, 22);
      el("rect", { x: 284, y: 152, width: 260, height: 300, rx: 10, fill: LIL }, pol);
      el("rect", { x: 270, y: 138, width: 260, height: 300, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, pol);
      el("rect", { x: 288, y: 156, width: 224, height: 214, fill: SKY }, pol);
      el("path", { d: LAWN, fill: MINT }, pol);
      const silG = el("g", {}, pol);
      el("path", { d: PAWN, transform: SIL, fill: LIL, stroke: INK, "stroke-width": 3 / 0.55, "stroke-linejoin": "round" }, silG);
      const sid = nid("shape"), rid = nid("fill");
      el("path", { d: PAWN, transform: SIL }, el("clipPath", { id: sid }, svg));
      const rr = el("rect", { x: 288, y: 370, width: 224, height: 0 }, el("clipPath", { id: rid }, svg));
      const patch = el("g", { "clip-path": `url(#${rid})` }, el("g", { "clip-path": `url(#${sid})` }, pol));
      el("rect", { x: 288, y: 156, width: 224, height: 214, fill: SKY }, patch);
      el("path", { d: LAWN, fill: MINT }, patch);
      el("rect", { x: 288, y: 156, width: 224, height: 214, fill: "none", stroke: INK, "stroke-width": 2.5 }, pol);
      const pin = clipPin(svg, 400, 128);
      const btn = el("g", {}, svg);
      el("rect", { x: 330, y: 478, width: 140, height: 56, rx: 28, fill: LIL }, btn);
      const top = el("g", {}, btn);
      el("rect", { x: 330, y: 470, width: 140, height: 56, rx: 28, fill: BLUE, stroke: INK, "stroke-width": 3 }, top);
      txt(top, 400, 507, "Erase", { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
      button(pol, "Bring the shape back and erase it again", () => api.seek(0));
      return (t) => {
        const ag = re(t), E = (a, b, f = oc) => (ag ? 1 : f(seg(t, a, b)));
        rise(ttl, Math.max(ag && t < 1 ? 1 - io(seg(t, 0.05, 0.5)) : 0, ob(seg(t, 4.2, 4.8))));
        line.setAttribute("stroke-dashoffset", 1 - E(0.05, 0.7, io));
        pin.setAttribute("transform", `translate(0 ${-40 * (1 - E(0.2, 0.75, ob))})`); pin.setAttribute("opacity", ag ? 1 : seg(t, 0.2, 0.35));
        const s0 = Math.max(0, t - 0.6), s1 = Math.max(0, t - 4.4);
        const sw = (ag ? 0 : 7 * Math.exp(-1.6 * s0) * Math.sin(5 * s0)) + 2.2 * Math.exp(-2.4 * s1) * Math.sin(7 * s1);
        pol.setAttribute("transform", `translate(0 ${-60 * (1 - E(0.3, 1.0, ob))}) rotate(${sw} 400 128)`); pol.setAttribute("opacity", ag ? 1 : seg(t, 0.3, 0.5));
        about(btn, 400, 498, 0.6 + 0.4 * E(0.85, 1.35, ob)); btn.setAttribute("opacity", ag ? 1 : seg(t, 0.85, 1.0));
        const dn = io(seg(t, 2.6, 2.82)) * (1 - ob(seg(t, 2.86, 3.25)));
        top.setAttribute("transform", `translate(0 ${7 * dn})`);
        let p = io(seg(t, 3.0, 4.5)), gone = io(seg(t, 3.1, 4.2));
        if (ag && t < 1.0) { const k = 1 - io(seg(t, 0.05, 0.7)); p = k; gone = k; }
        rr.setAttribute("y", 370 - 140 * p); rr.setAttribute("height", 140 * p);
        patch.setAttribute("opacity", p >= 1 && gone >= 1 ? 0 : 1);
        about(silG, 400, 345, 0.5 + 0.5 * E(0.75, 1.25, ob)); silG.setAttribute("opacity", (ag ? 1 : seg(t, 0.75, 0.9)) * (1 - gone));
        rise(hn, E(5.3, 5.8, ob));
      };
    },
  };

  /* ---- 3. a selection outline in a picture frame: Add, Subtract, Deselect ---- */
  SC.pictureframe = {
    dur: 9, still: 8.6,
    build(svg, api) {
      const re = again();
      const ttl = title(svg, "The outline traces the shape");
      const hn = hint(svg, "Tap the frame");
      const fr = el("g", {}, svg);
      ring(fr, 74, 84, 426, 486, 22);
      el("rect", { x: 104, y: 114, width: 380, height: 440, rx: 12, fill: LIL }, fr);
      el("rect", { x: 90, y: 100, width: 380, height: 440, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, fr);
      el("rect", { x: 126, y: 136, width: 308, height: 368, fill: SKY, stroke: INK, "stroke-width": 3 }, fr);
      el("path", { d: "M94 104 L126 136 M466 104 L434 136 M94 536 L126 504 M466 536 L434 504", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, fr);
      const silG = el("g", {}, fr);
      el("path", { d: PAWN, transform: "translate(280 330)", fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, silG);
      const ol = el("g", {}, fr);
      const olInk = el("path", { d: PAWN, fill: "none", stroke: INK, "stroke-linejoin": "round", "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, ol);
      const olSoft = el("path", { d: PAWN, fill: "none", stroke: SOFT, "stroke-linejoin": "round", "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, ol);
      const tags = [["Add", MINT], ["Subtract", LIL], ["Deselect", BLUE]].map(([s, c], i) => {
        const w = el("g", {}, svg), inn = el("g", {}, w);
        const { sh, body } = pill(inn, 640, 220 + i * 100, 184, 58, c, s);
        return { w, inn, sh, body, y: 220 + i * 100 };
      });
      const LT = [2.7, 4.2, 5.7];
      button(fr, "Draw the outline again", () => api.seek(0));
      return (t) => {
        const ag = re(t), E = (a, b, f = oc) => (ag ? 1 : f(seg(t, a, b)));
        rise(ttl, E(0, 0.6));
        about(fr, 280, 320, 0.92 + 0.08 * E(0.1, 0.8, ob)); fr.setAttribute("opacity", ag ? 1 : seg(t, 0.1, 0.3));
        about(silG, 280, 430, 0.5 + 0.5 * E(0.4, 0.9, ob)); silG.setAttribute("opacity", ag ? 1 : seg(t, 0.4, 0.55));
        tags.forEach(({ w, inn, sh, body, y }, i) => {
          const ek = E(0.55 + i * 0.1, 1.05 + i * 0.1);
          w.setAttribute("transform", `translate(${40 * (1 - ek)} 0)`); w.setAttribute("opacity", ek);
          let lit = seg(t, LT[i], LT[i] + 0.25) - (i < 2 ? seg(t, LT[i + 1], LT[i + 1] + 0.3) : 0);
          if (ag && i === 2 && t < LT[0]) lit = 1 - io(seg(t, 0.05, 0.6));
          about(inn, 640, y, 1 + 0.08 * lit * ob(seg(t, LT[i], LT[i] + 0.4)));
          body.setAttribute("fill-opacity", 0.3 + 0.7 * lit); sh.setAttribute("opacity", lit);
        });
        const drawn = io(seg(t, 1.1, 2.4)), er = io(seg(t, 5.8, 6.6));
        const s = 1.12 + 0.2 * ob(seg(t, 2.8, 3.5)) - 0.22 * ob(seg(t, 4.3, 5.0));
        ol.setAttribute("transform", `translate(280 330) scale(${s})`);
        olInk.setAttribute("stroke-width", 9 / s); olSoft.setAttribute("stroke-width", 5 / s);
        const off = er > 0 ? -er : 1 - drawn;
        olInk.setAttribute("stroke-dashoffset", off); olSoft.setAttribute("stroke-dashoffset", off);
        ol.setAttribute("opacity", drawn <= 0 || er >= 1 ? 0 : 1 - seg(er, 0.85, 1));
        rise(hn, E(6.9, 7.4, ob));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 6, still: 5.9,
    build(svg) {
      const t1 = txt(svg, 64, 150, "Magic Eraser in", { "font-size": 64, "font-weight": 700 });
      const t2 = txt(svg, 64, 224, "Google Photos", { "font-size": 64, "font-weight": 700 });
      const ul = el("path", { d: "M66 252 H470", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, svg);
      const s1 = txt(svg, 64, 304, "Remove a person from a photo,", { "font-size": 26, "font-weight": 500, fill: MUTE });
      const s2 = txt(svg, 64, 338, "no subscription required", { "font-size": 26, "font-weight": 500, fill: MUTE });
      const chips = [["3 GB RAM, Android 8.0 or iOS 18", MINT, 384], ["App only, personal account", SKY, 446]].map(([s, c, y]) => {
        const g = el("g", {}, svg), w = s.length * 12 + 44;
        el("rect", { x: 68, y: y + 5, width: w, height: 46, rx: 23, fill: LIL }, g);
        el("rect", { x: 64, y, width: w, height: 46, rx: 23, fill: c, stroke: INK, "stroke-width": 2.5 }, g);
        txt(g, 86, y + 30, s, { "font-family": MONO, "font-size": 20, "font-weight": 700 });
        return g;
      });
      const pol = el("g", {}, svg);
      el("rect", { x: 702, y: 162, width: 220, height: 262, rx: 10, fill: LIL }, pol);
      el("rect", { x: 690, y: 150, width: 220, height: 262, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, pol);
      el("rect", { x: 706, y: 166, width: 188, height: 188, fill: SKY }, pol);
      el("path", { d: "M706 318 Q800 300 894 318 V354 H706 Z", fill: MINT }, pol);
      el("rect", { x: 706, y: 166, width: 188, height: 188, fill: "none", stroke: INK, "stroke-width": 2.5 }, pol);
      const star = (cx, cy, r) => { const g = el("g", {}, pol); el("path", { d: `M${cx} ${cy - r} Q${cx} ${cy} ${cx + r} ${cy} Q${cx} ${cy} ${cx} ${cy + r} Q${cx} ${cy} ${cx - r} ${cy} Q${cx} ${cy} ${cx} ${cy - r} Z`, fill: YEL, stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, g); return [g, cx, cy]; };
      const stars = [star(770, 232, 18), star(840, 266, 11)];
      clipPin(pol, 800, 140);
      return (t) => {
        rise(t1, oc(seg(t, 0, 0.6)), 18); rise(t2, oc(seg(t, 0.1, 0.7)), 18);
        ul.setAttribute("stroke-dashoffset", 1 - io(seg(t, 0.35, 0.95)));
        rise(s1, oc(seg(t, 0.45, 1.0))); rise(s2, oc(seg(t, 0.55, 1.1)));
        chips.forEach((g, i) => rise(g, ob(seg(t, 1.3 + i * 0.12, 1.8 + i * 0.12)), 22));
        const s0 = Math.max(0, t - 0.6), sw = 4 + 6 * Math.exp(-1.6 * s0) * Math.sin(5 * s0);
        pol.setAttribute("transform", `translate(0 ${-70 * (1 - ob(seg(t, 0.25, 1.0)))}) rotate(${sw} 800 128)`); pol.setAttribute("opacity", seg(t, 0.25, 0.45));
        stars.forEach(([g, cx, cy], i) => { const k = ob(seg(t, 1.1 + i * 0.1, 1.55 + i * 0.1)); about(g, cx, cy, k, 40 * (1 - k)); g.setAttribute("opacity", cl(k * 2)); });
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
    let off = 0, raf = 0, seen = false, held = calm;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); draw(held ? sc.still : (((now + off) % sc.dur) + sc.dur) % sc.dur, now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held) raf = requestAnimationFrame(tick); };
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 17px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
