/* Bright coded scenes for "How to ask questions about a PDF on your own computer with LM Studio". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88", WHITE = "#FFFFFF";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  let uid = 0; // SVG ids come from this counter, never from a random number
  const nid = (p) => `mg-lms-${p}-${++uid}`;
  const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hx(a), B = hx(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * cl(k))).join(",")})`; };
  /* scale a part around its own pivot and fade it in with the same k */
  const pop = (n, k, x, y) => { n.setAttribute("transform", `translate(${x} ${y}) scale(${Math.max(0, k)}) translate(${-x} ${-y})`); n.setAttribute("opacity", cl(k * 3)); };
  /* eased start, steady middle, eased stop: the share of the way done at time t */
  const II = (u) => (u <= 0.5 ? u * u * u * u : u - 0.5 + Math.pow(2 - 2 * u, 4) / 16);
  const trap = (t, a, b, r) => {
    const L = b - a - r;
    if (t <= a) return 0;
    if (t < a + r) return (r * II((t - a) / r)) / L;
    if (t <= b - r) return (r / 2 + (t - a - r)) / L;
    if (t < b) return (L - r * II((b - t) / r)) / L;
    return 1;
  };
  const S3 = { stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" };

  /* a soft white desk seen from the front: top face, front edge, two short legs */
  const deskSlab = (p, x0, x1, y, d) => {
    const g = el("g", {}, p);
    [x0 + 30, x1 - 50].forEach((x) => el("rect", Object.assign({ x, y: y + d + 10, width: 20, height: 56, rx: 6, fill: SOFT }, S3), g));
    el("path", Object.assign({ d: `M${x0 + 34} ${y} H${x1 - 34} L${x1} ${y + d} H${x0} Z`, fill: SOFT }, S3), g);
    el("rect", Object.assign({ x: x0, y: y + d, width: x1 - x0, height: 20, rx: 6, fill: SOFT }, S3), g);
    return g;
  };

  /* a lilac folder marked .pdf with sky answer cards that rise out of it (folder in an 800 wide frame, centred on x 400) */
  const HIDE = 220;
  const folderArt = (p) => {
    const defs = el("defs", {}, p), cid = nid("fold"), cp = el("clipPath", { id: cid }, defs);
    el("rect", { x: 0, y: -1200, width: 800, height: 1660 }, cp);
    const back = el("g", {}, p);
    el("path", Object.assign({ d: "M240 464 V268 Q240 256 252 256 H316 Q324 256 329 262 L338 274 H548 Q560 274 560 286 V464 Z", fill: mix(LIL, WHITE, 0.38) }, S3), back);
    const under = el("g", {}, p);
    const pile = el("g", { "clip-path": `url(#${cid})` }, p);
    const mk = () => {
      const g = el("g", {}, pile);
      el("rect", Object.assign({ x: 286, y: 104, width: 228, height: 230, rx: 16, fill: SKY }, S3), g);
      return { g, lines: [0, 1, 2, 3].map(() => el("path", { stroke: BLUE, "stroke-width": 9, "stroke-linecap": "round", fill: "none" }, g)) };
    };
    const cards = [mk(), mk()];
    const PAT = [[160, 124, 172, 96], [172, 150, 108, 140], [136, 172, 128, 84]];
    const pattern = (c, n) => c.lines.forEach((l, i) => l.setAttribute("d", `M314 ${146 + i * 32} h${PAT[n % 3][i]}`));
    const front = el("g", {}, p);
    el("path", Object.assign({ d: "M232 316 H568 L560 464 H240 Z", fill: LIL }, S3), front);
    const lab = el("g", {}, front);
    el("rect", { x: 336, y: 364, width: 128, height: 54, rx: 14, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, lab);
    txt(lab, 400, 401, ".pdf", { "text-anchor": "middle", "font-family": MONO, "font-size": 30, "font-weight": 700 });
    return { back, under, cards, pattern, front, lab };
  };

  const SC = {};

  /* ---- 1. the desk lamp stays lit while the wifi sign goes off ---- */
  SC.desklamp = {
    dur: 8.5, still: 8.5,
    build(frame, api) {
      const svg = el("g", { transform: "translate(0 -44)" }, frame);
      const defs = el("defs", {}, svg);
      const gid = nid("glow"), rg = el("radialGradient", { id: gid }, defs);
      [[0, 0.9], [0.55, 0.4], [1, 0]].forEach(([o, a]) => el("stop", { offset: o, "stop-color": LIL, "stop-opacity": a }, rg));
      const cid = nid("cone"), lg = el("linearGradient", { id: cid, gradientUnits: "userSpaceOnUse", x1: 300, y1: 190, x2: 340, y2: 352 }, defs);
      [[0, 0.8], [0.6, 0.34], [1, 0]].forEach(([o, a]) => el("stop", { offset: o, "stop-color": YEL, "stop-opacity": a }, lg));

      const desk = deskSlab(svg, 72, 728, 350, 52);
      const coneG = el("g", {}, svg);
      const cone = el("path", { d: "M275 208 L328 180 L488 394 A106 16 0 0 1 276 394 Z", fill: `url(#${cid})` }, coneG);
      const glow = el("ellipse", { cx: 382, cy: 382, rx: 168, ry: 48, fill: `url(#${gid})` }, svg);
      const page = el("g", {}, svg);
      el("path", { d: "M312 362 H452 L474 402 H290 Z", fill: LIL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, page);
      [[326, 372, 104], [320, 382, 120], [314, 392, 84]].forEach(([x, y, w]) => el("path", { d: `M${x} ${y} h${w}`, stroke: WHITE, "stroke-width": 3.5, "stroke-linecap": "round" }, page));

      /* the mint lamp is the one button: tap it to switch the wifi sign */
      const lamp = el("g", {}, svg);
      el("rect", { x: 108, y: 106, width: 244, height: 296, rx: 26, fill: WHITE, "fill-opacity": 0 }, lamp);
      el("rect", { x: 108, y: 106, width: 244, height: 296, rx: 26, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 8", class: "mg-ring" }, lamp);
      const baseG = el("g", {}, lamp);
      el("path", Object.assign({ d: "M124 390 Q124 362 176 362 Q228 362 228 390 Z", fill: MINT }, S3), baseG);
      const arm = (d) => { const g = el("g", {}, lamp); el("path", { d, stroke: INK, "stroke-width": 15, "stroke-linecap": "round", fill: "none" }, g); el("path", { d, stroke: MINT, "stroke-width": 9, "stroke-linecap": "round", fill: "none" }, g); return g; };
      const lower = arm("M176 364 L138 236"), upper = arm("M138 236 L276 146");
      el("circle", Object.assign({ cx: 138, cy: 236, r: 10, fill: MINT }, S3), upper);
      const head = el("g", {}, lamp);
      el("path", Object.assign({ d: "M-16 -6 H16 L44 48 Q0 58 -44 48 Z", fill: MINT }, S3), head);
      const bulb = el("ellipse", { cx: 0, cy: 52, rx: 30, ry: 9, fill: YEL, stroke: INK, "stroke-width": 2.5 }, head);
      el("circle", Object.assign({ cx: 0, cy: -8, r: 9, fill: MINT }, S3), head);

      /* the sky wifi sign: a little tent card on the desk */
      const wifi = el("g", {}, svg);
      el("path", Object.assign({ d: "M660 248 L692 398 H674 Z", fill: SOFT }, S3), wifi);
      const plate = el("path", Object.assign({ d: "M560 248 H660 L674 398 H546 Z", fill: SKY }, S3), wifi);
      const WX = 610, WY = 364;
      const arcs = [20, 38, 56].map((r) => el("path", { d: `M${WX - r * 0.707} ${WY - r * 0.707} A${r} ${r} 0 0 1 ${WX + r * 0.707} ${WY - r * 0.707}`, stroke: INK, "stroke-width": 8, "stroke-linecap": "round", fill: "none" }, wifi));
      const dot = el("circle", { cx: WX, cy: WY, r: 7, fill: INK }, wifi);
      const SD = "M572 290 L648 388", SL = Math.hypot(76, 98);
      const slashBg = el("path", { d: SD, stroke: SKY, "stroke-width": 18, "stroke-linecap": "round", "stroke-dasharray": SL, fill: "none" }, wifi);
      const slash = el("path", { d: SD, stroke: INK, "stroke-width": 7, "stroke-linecap": "round", "stroke-dasharray": SL, fill: "none" }, wifi);

      /* the blue card below, with its label landing last */
      const card = el("g", {}, svg);
      el("rect", { x: 230, y: 496, width: 360, height: 66, rx: 18, fill: LIL }, card);
      el("rect", Object.assign({ x: 220, y: 488, width: 360, height: 66, rx: 18, fill: BLUE }, S3), card);
      const label = txt(card, 400, 531, "entirely offline", { "text-anchor": "middle", "font-family": MONO, "font-size": 28, "font-weight": 700 });

      let flip = null, tapAt = -9, cur = 0;
      button(lamp, "Desk lamp: tap to turn the wifi sign on or off", () => {
        const now = api.now();
        flip = { from: cur, to: cur > 0.5 ? 0 : 1, at: now }; tapAt = now; api.hold(1.3);
      });

      return (t, now) => {
        const dk = oc(seg(t, 0, 0.5));
        desk.setAttribute("opacity", dk); desk.setAttribute("transform", `translate(0 ${16 * (1 - dk)})`);
        pop(baseG, ob(seg(t, 0.25, 0.75)), 176, 390);
        pop(lower, ob(seg(t, 0.35, 0.85)), 176, 364);
        pop(upper, ob(seg(t, 0.45, 0.95)), 138, 236);
        const hk = ob(seg(t, 0.55, 1.1)), nod = api.calm ? 0 : 7 * Math.sin(Math.PI * seg(now - tapAt, 0, 0.42));
        head.setAttribute("transform", `translate(276 146) rotate(${-28 + nod - 25 * (1 - cl(hk))}) scale(${hk})`);
        head.setAttribute("opacity", cl(hk * 3));
        const on = seg(t, 1.3, 1.8);
        bulb.setAttribute("fill", mix(WHITE, YEL, oc(on)));
        cone.setAttribute("opacity", 0.9 * ob(on));
        coneG.setAttribute("transform", `rotate(${nod} 276 146)`);
        const pk = oc(seg(t, 1.5, 2.1));
        page.setAttribute("opacity", pk); page.setAttribute("transform", `translate(${-40 * (1 - pk)} 0)`);
        const beat = Math.sin(Math.PI * seg(t, 4.4, 5.3));
        glow.setAttribute("opacity", oc(seg(t, 1.9, 2.7)) * (0.82 + 0.18 * beat));
        glow.setAttribute("transform", `translate(382 382) scale(${1 + 0.08 * beat}) translate(-382 -382)`);

        /* wifi: 0 is on, 1 is off */
        let off = io(seg(t, 3.4, 4.8)), bump = Math.sin(Math.PI * seg(t, 4.7, 5.15)) * (1 - seg(t, 4.7, 5.15));
        if (flip) { const s = api.calm ? 9 : now - flip.at; off = flip.from + (flip.to - flip.from) * io(seg(s, 0, 0.8)); bump = Math.sin(Math.PI * seg(s, 0.6, 1.05)) * (1 - seg(s, 0.6, 1.05)); }
        cur = off;
        const wk = ob(seg(t, 1.7, 2.3));
        pop(wifi, wk * (1 + 0.14 * bump), WX, 398);
        const fillNow = mix(SKY, SOFT, seg(off, 0.2, 0.8));
        plate.setAttribute("fill", fillNow); slashBg.setAttribute("stroke", fillNow);
        dot.setAttribute("opacity", oc(seg(t, 2.0, 2.2)) * (1 - 0.75 * seg(off, 0.3, 0.7)));
        arcs.forEach((a, i) => { const f = seg(off, 0.1 * (2 - i), 0.5 + 0.1 * (2 - i)); a.setAttribute("opacity", oc(seg(t, 2.1 + 0.1 * i, 2.35 + 0.1 * i)) * (1 - 0.78 * f)); });
        const sk = oc(seg(off, 0.6, 1));
        [slashBg, slash].forEach((n) => { n.setAttribute("stroke-dashoffset", SL * (1 - sk)); n.setAttribute("opacity", sk > 0.001 ? 1 : 0); });

        const ck = ob(seg(t, 5.2, 5.8));
        card.setAttribute("opacity", oc(seg(t, 5.2, 5.45))); card.setAttribute("transform", `translate(0 ${36 * (1 - ck)})`);
        const lk = oc(seg(t, 5.75, 6.25));
        label.setAttribute("opacity", lk); label.setAttribute("transform", `translate(0 ${8 * (1 - lk)})`);
      };
    },
  };

  /* ---- 2. a magnifier reads the three file cards ---- */
  SC.magnifier = {
    dur: 9, still: 9,
    build(frame, api) {
      const svg = el("g", { transform: "translate(0 -48)" }, frame);
      const X = [170, 340, 510], NAMES = [".docx", ".pdf", ".txt"], LY = 380, X0 = 74, X1 = 668, ZOOM = 1.4, TS = 2.2, TE = 7.6;
      const world = (p) => {
        const d = el("g", {}, p);
        el("rect", Object.assign({ x: 30, y: 224, width: 740, height: 262, rx: 30, fill: SOFT }, S3), d);
        el("rect", Object.assign({ x: 30, y: 200, width: 740, height: 262, rx: 30, fill: SOFT }, S3), d);
        const cards = X.map((cx, i) => {
          const g = el("g", {}, d), x0 = cx - 64, x1 = cx + 64, y0 = 246, y1 = 414;
          const shape = (o) => `M${x0 + 12 + o} ${y0 + o} H${x1 - 30 + o} L${x1 + o} ${y0 + 30 + o} V${y1 - 12 + o} Q${x1 + o} ${y1 + o} ${x1 - 12 + o} ${y1 + o} H${x0 + 12 + o} Q${x0 + o} ${y1 + o} ${x0 + o} ${y1 - 12 + o} V${y0 + 12 + o} Q${x0 + o} ${y0 + o} ${x0 + 12 + o} ${y0 + o} Z`;
          el("path", { d: shape(8), fill: LIL }, g);
          const body = el("path", Object.assign({ d: shape(0), fill: BLUE }, S3), g);
          el("path", { d: `M${x1 - 30} ${y0} V${y0 + 20} Q${x1 - 30} ${y0 + 30} ${x1 - 20} ${y0 + 30} H${x1} Z`, fill: WHITE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
          [72, 56, 64].forEach((w, j) => el("path", { d: `M${x0 + 20} ${y0 + 50 + j * 20} h${w}`, stroke: WHITE, "stroke-width": 7, "stroke-linecap": "round" }, g));
          el("rect", { x: cx - 52, y: 360, width: 104, height: 40, rx: 20, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, g);
          txt(g, cx, 388, NAMES[i], { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
          return { g, body, cx };
        });
        return { d, cards };
      };
      const defs = el("defs", {}, svg), cid = nid("lens"), cp = el("clipPath", { id: cid }, defs), clipC = el("circle", { r: 48 }, cp);
      const base = world(svg);
      const zw = el("g", { "clip-path": `url(#${cid})` }, svg);
      el("rect", { x: 0, y: 0, width: 800, height: 600, fill: WHITE }, zw);
      const zc = el("g", {}, zw), zoom = world(zc);

      /* the yellow magnifier is the one button: tap it to slide back and read again */
      const mag = el("g", {}, svg);
      el("circle", { r: 82, fill: WHITE, "fill-opacity": 0 }, mag);
      el("rect", Object.assign({ x: 60, y: -14, width: 92, height: 28, rx: 14, fill: YEL, transform: "rotate(45)" }, S3), mag);
      el("circle", { r: 48, fill: SKY, "fill-opacity": 0.16 }, mag);
      el("circle", { r: 57, fill: "none", stroke: INK, "stroke-width": 18 }, mag);
      el("circle", { r: 57, fill: "none", stroke: YEL, "stroke-width": 12 }, mag);
      el("path", { d: "M-31 -12 A33 33 0 0 1 -12 -31", stroke: WHITE, "stroke-width": 6, "stroke-linecap": "round", fill: "none" }, mag);
      el("circle", { r: 80, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 8", class: "mg-ring" }, mag);
      let back = null, lxNow = X0;
      button(mag, "Magnifier: tap to slide it back and read the three cards again", () => { back = lxNow; api.seek(1.0); });

      return (t) => {
        const dk = back !== null ? 1 : oc(seg(t, 0, 0.5));
        [base, zoom].forEach((w) => { w.d.setAttribute("opacity", dk); });
        base.d.setAttribute("transform", `translate(0 ${16 * (1 - dk)})`);
        let lx;
        if (back !== null && t < TS) lx = back + (X0 - back) * io(seg(t, 1.0, 2.0));
        else lx = X0 + (X1 - X0) * trap(t, TS, TE, 1.0);
        lxNow = lx;
        X.forEach((cx, i) => {
          const ek = back !== null ? 1 : ob(seg(t, 0.35 + 0.1 * i, 0.9 + 0.1 * i)), eo = back !== null ? 1 : seg(t, 0.35 + 0.1 * i, 0.55 + 0.1 * i);
          const m = io(seg(lx, cx - 36, cx + 4)), s = 1 + 0.05 * Math.sin(Math.PI * m);
          [base, zoom].forEach((w) => {
            const c = w.cards[i];
            c.body.setAttribute("fill", mix(BLUE, MINT, m));
            c.g.setAttribute("opacity", eo);
            c.g.setAttribute("transform", `translate(0 ${-26 * (1 - ek)}) translate(${cx} 330) scale(${s}) translate(${-cx} -330)`);
          });
        });
        const mk = back !== null ? 1 : ob(seg(t, 1.3, 1.85)), lift = back !== null && t < TS ? Math.sin(Math.PI * seg(t, 1.0, 2.0)) : 0, ms = Math.max(0, mk * (1 + 0.06 * lift));
        mag.setAttribute("transform", `translate(${lx} ${LY}) scale(${ms})`);
        mag.setAttribute("opacity", cl(mk * 3));
        clipC.setAttribute("cx", lx); clipC.setAttribute("cy", LY); clipC.setAttribute("r", 48 * ms);
        zw.setAttribute("opacity", cl(mk * 3));
        zc.setAttribute("transform", `translate(${lx} ${LY}) scale(${ZOOM}) translate(${-lx} ${-LY})`);
      };
    },
  };

  /* ---- 3. answer cards rise out of a folder that never moves ---- */
  SC.folder = {
    dur: 7.5, still: 7.5,
    build(frame, api) {
      const svg = el("g", { transform: "translate(0 -26)" }, frame);
      const desk = deskSlab(svg, 120, 680, 440, 44);
      const F = folderArt(svg);
      const str = el("path", { fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, F.under);
      const TAG = "M40 182 Q40 170 52 170 H236 L262 198 L236 226 H52 Q40 226 40 214 Z";
      const tag = el("g", {}, svg);
      el("path", { d: TAG, fill: LIL, transform: "translate(6 7)" }, tag);
      el("path", Object.assign({ d: TAG, fill: YEL }, S3), tag);
      el("circle", { cx: 244, cy: 198, r: 6, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, tag);
      const tagTxt = txt(tag, 138, 206, "local model", { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
      const chk = el("g", {}, svg);
      el("circle", Object.assign({ r: 28, fill: MINT }, S3), chk);
      el("path", { d: "M-12 1 L-3 10 L13 -9", stroke: INK, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" }, chk);

      /* the folder is the one button; it never moves, only the cards do */
      const hit = el("g", {}, svg);
      el("rect", { x: 226, y: 248, width: 348, height: 222, fill: WHITE, "fill-opacity": 0 }, hit);
      el("rect", { x: 218, y: 240, width: 364, height: 238, rx: 22, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 8", class: "mg-ring" }, hit);
      let n = 0, cur = 0, swapAt = -1, oldFrom = 0, curY = HIDE;
      F.pattern(F.cards[0], 0); F.pattern(F.cards[1], 1);
      button(hit, "Folder: tap to send a new answer card up", () => {
        oldFrom = curY; n++; cur = 1 - cur; F.pattern(F.cards[cur], n); swapAt = api.now(); api.hold(1.8);
      });

      return (t, now) => {
        const dk = oc(seg(t, 0, 0.5));
        desk.setAttribute("opacity", dk); desk.setAttribute("transform", `translate(0 ${16 * (1 - dk)})`);
        const fk = oc(seg(t, 0.3, 0.9));
        F.back.setAttribute("opacity", fk); F.front.setAttribute("opacity", fk);
        F.lab.setAttribute("opacity", oc(seg(t, 0.8, 1.2)));
        const cNew = F.cards[cur], cOld = F.cards[1 - cur];
        let rise = ob(seg(t, 1.5, 2.7)), repop = 0;
        if (swapAt >= 0) {
          const s = api.calm ? 9 : now - swapAt, o = io(seg(s, 0, 0.75));
          rise = ob(seg(s, 0.35, 1.25));
          cOld.g.setAttribute("transform", `translate(0 ${oldFrom - (oldFrom + 340) * o}) rotate(${8 * o} 400 220)`);
          cOld.g.setAttribute("opacity", 1 - seg(o, 0.55, 1));
          repop = Math.sin(Math.PI * seg(s, 1.05, 1.45));
        } else cOld.g.setAttribute("opacity", 0);
        curY = HIDE * (1 - rise);
        cNew.g.setAttribute("transform", `translate(0 ${curY})`); cNew.g.setAttribute("opacity", 1);
        const tk = ob(seg(t, 3.0, 3.6)), to = oc(seg(t, 3.0, 3.25));
        tag.setAttribute("transform", `rotate(${-4 - 34 * (1 - tk)} 244 198)`); tag.setAttribute("opacity", to);
        tagTxt.setAttribute("opacity", oc(seg(t, 3.45, 3.85)));
        const ay = 104 + curY + 92;
        str.setAttribute("d", `M250 198 C 270 198, 268 ${ay}, 292 ${ay}`); str.setAttribute("opacity", to);
        const ck = ob(seg(t, 4.1, 4.6));
        chk.setAttribute("transform", `translate(522 358) scale(${Math.max(0, ck) * (1 + 0.18 * repop)})`); chk.setAttribute("opacity", cl(ck * 3));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const ul = el("path", { stroke: YEL, "stroke-width": 14, "stroke-linecap": "round", fill: "none" }, svg);
      const title = txt(svg, 64, 196, "LM Studio", { "font-size": 96, "font-weight": 700 });
      const tw = title.getComputedTextLength() || 470;
      ul.setAttribute("d", `M68 228 H${64 + tw}`); ul.setAttribute("stroke-dasharray", tw);
      const lines = ["Download one model while online,", "drag the PDF into a chat and ask."].map((s, i) => txt(svg, 64, 292 + i * 40, s, { "font-size": 30, "font-weight": 500, fill: MUTE }));
      const chips = [["16GB+ RAM recommended", MINT], [".docx, .pdf, .txt", SKY]];
      let cx = 64, cy = 384;
      const chipG = chips.map(([s, c]) => {
        const g = el("g", {}, svg), sh = el("rect", { height: 46, rx: 23, fill: LIL }, g), r = el("rect", Object.assign({ height: 46, rx: 23, fill: c }, S3), g);
        const tx = txt(g, 0, 0, s, { "font-family": MONO, "font-size": 19, "font-weight": 700 });
        const w = (tx.getComputedTextLength() || s.length * 11.4) + 36;
        if (cx > 64 && cx + w > 600) { cx = 64; cy += 62; }
        r.setAttribute("x", cx); r.setAttribute("y", cy); r.setAttribute("width", w);
        sh.setAttribute("x", cx + 5); sh.setAttribute("y", cy + 5); sh.setAttribute("width", w);
        tx.setAttribute("x", cx + 18); tx.setAttribute("y", cy + 30);
        const out = { g, x: cx + w / 2, y: cy + 23 }; cx += w + 14; return out;
      });
      const art = el("g", { transform: "translate(452 7) scale(0.82)" }, svg);
      const desk = deskSlab(art, 220, 580, 440, 44);
      const F = folderArt(art);
      F.pattern(F.cards[0], 0); F.cards[1].g.setAttribute("opacity", 0);
      return (t) => {
        const tk = oc(seg(t, 0, 0.5));
        title.setAttribute("opacity", tk); title.setAttribute("transform", `translate(0 ${20 * (1 - tk)})`);
        ul.setAttribute("stroke-dashoffset", tw * (1 - io(seg(t, 0.35, 0.8))));
        lines.forEach((l, i) => { const k = oc(seg(t, 0.45 + 0.1 * i, 0.9 + 0.1 * i)); l.setAttribute("opacity", k); l.setAttribute("transform", `translate(0 ${12 * (1 - k)})`); });
        chipG.forEach((c, i) => pop(c.g, ob(seg(t, 0.8 + 0.1 * i, 1.3 + 0.1 * i)), c.x, c.y));
        const ak = oc(seg(t, 0.5, 1.0));
        desk.setAttribute("opacity", ak); F.back.setAttribute("opacity", ak); F.front.setAttribute("opacity", ak);
        F.cards[0].g.setAttribute("transform", `translate(0 ${HIDE * (1 - ob(seg(t, 1.2, 2.2)))})`);
      };
    },
  };

  /* ---- player: plays once from the first time it is in view, then rests on its calm final frame ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let pos = 0, last = -1, raf = 0, seen = false, busy = 0;
    const held = calm;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); if (!held && last >= 0) pos = Math.min(sc.dur, pos + now - last); last = now; draw(held ? sc.still : pos, now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held && (pos < sc.dur || clock() < busy)) raf = requestAnimationFrame(tick); else last = -1; };
    const api = { now: clock, calm, seek: (s) => { pos = s; last = -1; tick(); }, poke: () => tick(), hold: (s) => { busy = Math.max(busy, clock() + s); tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { cancelAnimationFrame(raf); last = -1; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
