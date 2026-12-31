/* Bright coded scenes for "Context rot". Vanilla JS, no library.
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
  let uid = 0; const nid = (s) => `mgcr-${s}-${++uid}`;
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, a) => el("rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7", class: "mg-ring" }, a), g);

  /* a chat bubble centred on 0,0 with its tail at the bottom left (flip for right) */
  const bubble = (p, w, h, fill, right) => {
    const g = el("g", {}, p), a = w / 2, b = h / 2, r = Math.min(14, b);
    el("path", { d: `M${-a + r} ${-b} H${a - r} Q${a} ${-b} ${a} ${-b + r} V${b - r} Q${a} ${b} ${a - r} ${b} H${-a + 30} L${-a + 12} ${b + 11} L${-a + 16} ${b} H${-a + r} Q${-a} ${b} ${-a} ${b - r} V${-b + r} Q${-a} ${-b} ${-a + r} ${-b} Z`, fill, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round", transform: right ? "scale(-1 1)" : "" }, g);
    if (h > 40) { el("rect", { x: -a + 16, y: -9, width: w * 0.55, height: 7, rx: 3.5, fill: "#fff" }, g); el("rect", { x: -a + 16, y: 5, width: w * 0.35, height: 7, rx: 3.5, fill: "#fff" }, g); }
    else el("rect", { x: -a + 14, y: -3.5, width: w * 0.5, height: 7, rx: 3.5, fill: "#fff" }, g);
    return g;
  };

  /* the jar: glass body, a card at the bottom, chat bubbles packed in rows above it */
  const JAR = "M260 104 V128 Q214 132 214 176 V520 Q214 566 260 566 H540 Q586 566 586 520 V176 Q586 132 540 128 V104";
  const COLS = [SKY, MINT, LIL];
  const SLOTS = [];
  [448, 390, 332, 274, 216].forEach((y, r) => [0, 1, 2].forEach((c) => SLOTS.push({ x: 290 + c * 110 + (r % 2 ? 10 : -10), y, fill: COLS[(r + c) % 3], right: (r + c) % 2 === 1, r, c })));
  const EXTRA = [300, 400, 500].map((x, c) => ({ x, y: 160, fill: COLS[(c + 2) % 3], right: c === 1, r: 5, c }));
  const jarArt = (p, label) => {
    el("path", { d: JAR + " Z", fill: LIL, transform: "translate(12 12)" }, p);
    el("path", { d: JAR + " Z", fill: "#fff" }, p);
    el("path", { d: "M238 200 V470", stroke: SKY, "stroke-width": 9, "stroke-linecap": "round", opacity: 0.6 }, p);
    const card = el("g", {}, p);
    el("rect", { x: 238, y: 488, width: 324, height: 58, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, card);
    const haze = el("rect", { x: 236.5, y: 486.5, width: 327, height: 61, rx: 13, fill: "#fff", opacity: 0 }, card);
    const ghost = label ? txt(card, 400, 524, label, { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700, fill: MUTE }) : null;
    const word = label ? txt(card, 400, 524, label, { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700 }) : null;
    if (!label) { el("rect", { x: 262, y: 506, width: 190, height: 9, rx: 4.5, fill: "#fff" }, card); el("rect", { x: 262, y: 522, width: 120, height: 9, rx: 4.5, fill: "#fff" }, card); }
    const pile = el("g", {}, p);
    const top = el("g", {}, p);
    el("path", { d: JAR, fill: "none", stroke: INK, "stroke-width": 3.5, "stroke-linejoin": "round" }, top);
    el("rect", { x: 246, y: 86, width: 308, height: 22, rx: 11, fill: SOFT, stroke: INK, "stroke-width": 3 }, top);
    return { card, word, ghost, haze, pile };
  };

  const SC = {};

  /* ---- 1. the jar: chat bubbles pile on top of an early rule ---- */
  SC.jar = {
    dur: 9.6, still: 8,
    build(svg, api) {
      const hit = el("g", { transform: "translate(0 -26)" }, svg), shell = el("g", {}, hit);
      const J = jarArt(shell, "Always answer in a table");
      ring(hit, { x: 196, y: 72, width: 416, height: 512, rx: 30 });
      const bubs = SLOTS.map((s) => Object.assign({ n: bubble(J.pile, 104, 48, s.fill, s.right), d: 1.3 + s.r * 0.62 + s.c * 0.1 }, s));
      const extra = EXTRA.map((s) => Object.assign({ n: bubble(J.pile, 92, 46, s.fill, s.right) }, s));
      let added = [], last = 0, wob = -99;
      button(hit, "Drop one more chat bubble into the jar", () => {
        const t = last;
        if (t < 4.9 || t > 8.6) api.seek(4.9);
        if (added.length < extra.length) added.push(api.now()); else wob = api.now();
        api.poke();
      });
      return (t, now) => {
        if (t < last - 1) added = [];
        last = t;
        const intro = now < this.dur ? t : 99;
        const a = ob(seg(intro, 0, 0.6));
        shell.setAttribute("opacity", seg(intro, 0, 0.25));
        const w = now - wob, wr = w >= 0 && w < 0.6 ? Math.sin(w * 26) * 2.4 * (1 - w / 0.6) : 0;
        shell.setAttribute("transform", `translate(400 566) rotate(${wr}) scale(${0.9 + 0.1 * a}) translate(-400 -566)`);
        const out = io(seg(t, 8.8, 9.6));
        bubs.forEach((b, i) => {
          const p = seg(t, b.d, b.d + 0.5), k = oc(p), hop = Math.sin(seg(t, b.d + 0.5, b.d + 0.8) * Math.PI) * -7;
          const y = lerp(40, b.y, k) + hop, rot = (1 - k) * (b.c - 1) * 10;
          tf(b.n, b.x, y - out * 16, 1 - 0.25 * out, rot);
          b.n.setAttribute("opacity", seg(t, b.d, b.d + 0.1) * (1 - out));
        });
        let landed = 0;
        extra.forEach((b, i) => {
          const at = added[i];
          if (at == null) { b.n.setAttribute("opacity", 0); return; }
          const s = now - at, k = oc(seg(s, 0, 0.5)), hop = Math.sin(seg(s, 0.5, 0.8) * Math.PI) * -6;
          if (s >= 0.5) landed++;
          tf(b.n, b.x, lerp(20, b.y, k) + hop - out * 16, 1 - 0.25 * out, (1 - k) * (b.c - 1) * 10);
          b.n.setAttribute("opacity", cl(s / 0.1) * (1 - out));
        });
        const pop = ob(seg(intro, 0.45, 0.95));
        J.card.setAttribute("transform", `translate(400 517) scale(${0.6 + 0.4 * pop}) translate(-400 -517)`);
        const fade = 0.55 * oc(seg(t, 1.8, 5.2)) + 0.07 * landed;
        const fd = cl(fade * (1 - out));
        J.card.setAttribute("opacity", seg(intro, 0.45, 0.6));
        J.haze.setAttribute("opacity", fd);
        const on = intro >= 0.8 ? 1 : 0, wp = `translate(400 517) scale(${0.7 + 0.3 * ob(seg(intro, 0.8, 1.2))}) translate(-400 -517)`;
        [J.ghost, J.word].forEach((n) => n.setAttribute("transform", wp));
        J.ghost.setAttribute("opacity", on);
        J.word.setAttribute("opacity", on * (1 - cl(fd * 1.6)));
      };
    },
  };

  /* ---- 2. the handoff: a long chat folds into one note and moves to a clean chat ---- */
  SC.handoff = {
    dur: 9.8, still: 8.5,
    build(svg, api) {
      const root = el("g", {}, svg);
      const P0 = { x: 70, y: 40, w: 240, h: 520 }, P1 = { x: 90, y: 190, w: 220, h: 210 }, DEST = { x: 495, y: 181 };
      const W = { x: 450, y: 96, w: 310, h: 400 };
      /* the empty chat window on the right */
      const win = el("g", {}, root);
      el("rect", { x: W.x + 12, y: W.y + 12, width: W.w, height: W.h, rx: 22, fill: SOFT }, win);
      el("rect", { x: W.x, y: W.y, width: W.w, height: W.h, rx: 22, fill: "#fff" }, win);
      const glow = el("rect", { x: W.x, y: W.y, width: W.w, height: W.h, rx: 22, fill: MINT, opacity: 0 }, win);
      el("path", { d: `M${W.x} ${W.y + 46} V${W.y + 22} Q${W.x} ${W.y} ${W.x + 22} ${W.y} H${W.x + W.w - 22} Q${W.x + W.w} ${W.y} ${W.x + W.w} ${W.y + 22} V${W.y + 46} Z`, fill: SOFT }, win);
      el("path", { d: `M${W.x} ${W.y + 46} H${W.x + W.w}`, stroke: INK, "stroke-width": 2.5 }, win);
      [0, 1, 2].forEach((i) => el("circle", { cx: W.x + 26 + i * 22, cy: W.y + 23, r: 7, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, win));
      el("rect", { x: W.x + 20, y: W.y + W.h - 58, width: W.w - 40, height: 40, rx: 20, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, win);
      el("circle", { cx: W.x + W.w - 40, cy: W.y + W.h - 38, r: 11, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, win);
      el("rect", { x: W.x, y: W.y, width: W.w, height: W.h, rx: 22, fill: "none", stroke: INK, "stroke-width": 3 }, win);
      /* the long scroll on the left */
      const cid = nid("clip"), clip = el("clipPath", { id: cid }, el("defs", {}, root));
      const cr = el("rect", { rx: 22 }, clip);
      const shad = el("rect", { rx: 22, fill: LIL }, root), panel = el("rect", { rx: 22, fill: "#fff", stroke: INK, "stroke-width": 3 }, root);
      const inner = el("g", { "clip-path": `url(#${cid})` }, root), feed = el("g", {}, inner);
      const WS = [150, 118, 170, 104, 140, 160, 122, 176, 112, 150, 132, 168, 108, 146, 124, 160];
      const bubs = WS.map((w, i) => { const right = i % 2 === 1, x = right ? 290 - w / 2 : 90 + w / 2, y = 78 + i * 44; return { n: bubble(feed, w, 32, COLS[i % 3], right), x, y, right }; });
      const track = el("g", {}, root);
      el("rect", { x: 296, y: 60, width: 6, height: 480, rx: 3, fill: SOFT }, track);
      const thumb = el("rect", { x: 296, y: 60, width: 6, height: 140, rx: 3, fill: LIL }, track);
      /* the note card */
      const trail = el("path", { d: `M${P1.x + P1.w + 16} ${P1.y + P1.h / 2} H${DEST.x - 16}`, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "2 12", "stroke-linecap": "round", fill: "none", opacity: 0 }, root);
      const card = el("g", {}, root);
      el("rect", { x: P1.x + 10, y: P1.y + 10, width: P1.w, height: P1.h, rx: 18, fill: LIL }, card);
      el("rect", { x: P1.x, y: P1.y, width: P1.w, height: P1.h, rx: 18, fill: "#fff", stroke: INK, "stroke-width": 3 }, card);
      ring(card, { x: P1.x - 10, y: P1.y - 10, width: P1.w + 30, height: P1.h + 30, rx: 26 });
      const heads = ["Decisions", "State", "Next step"].map((s, i) => {
        const g = el("g", {}, card), y = P1.y + 44 + i * 60;
        el("circle", { cx: P1.x + 30, cy: y - 7, r: 7, fill: [YEL, SKY, MINT][i], stroke: INK, "stroke-width": 2.5 }, g);
        txt(g, P1.x + 48, y, s, { "font-family": MONO, "font-size": 22, "font-weight": 700 });
        const bar = el("rect", { x: P1.x + 48, y: y + 13, width: [120, 90, 136][i], height: 8, rx: 4, fill: SOFT }, g);
        return { g, bar, bw: [120, 90, 136][i] };
      });
      button(card, "Send the handoff note to a clean chat", () => api.seek(1.8));
      return (t) => {
        root.setAttribute("opacity", Math.min(oc(seg(t, 0, 0.3)), 1 - io(seg(t, 9.1, 9.7))));
        const wi = oc(seg(t, 0.2, 0.8));
        win.setAttribute("opacity", wi);
        const L = oc(seg(t, 5.3, 5.9)), pop = Math.sin(Math.PI * seg(t, 5.3, 5.85)) * 0.035;
        glow.setAttribute("opacity", L);
        const mv = -205 * io(seg(t, 6.0, 6.9));
        win.setAttribute("transform", `translate(${W.x + W.w / 2 + mv} ${W.y + W.h / 2 + 20 * (1 - wi)}) scale(${1 + pop}) translate(${-W.x - W.w / 2} ${-W.y - W.h / 2})`);
        const f = io(seg(t, 1.9, 3.0)), formed = t >= 3.0;
        const R = { x: lerp(P0.x, P1.x, f), y: lerp(P0.y, P1.y, f), w: lerp(P0.w, P1.w, f), h: lerp(P0.h, P1.h, f) };
        [cr, panel].forEach((n) => { n.setAttribute("x", R.x); n.setAttribute("y", R.y); n.setAttribute("width", R.w); n.setAttribute("height", R.h); });
        shad.setAttribute("x", R.x + 10); shad.setAttribute("y", R.y + 10); shad.setAttribute("width", R.w); shad.setAttribute("height", R.h);
        [shad, panel, inner].forEach((n) => n.setAttribute("opacity", formed ? 0 : 1));
        const sc = -200 * io(seg(t, 0.7, 1.7)), cy = P1.y + P1.h / 2;
        bubs.forEach((b, i) => {
          const k = oc(seg(t, 0.1 + i * 0.07, 0.5 + i * 0.07)), y0 = b.y + sc, y = lerp(y0, cy, f);
          b.n.setAttribute("transform", `translate(${b.x + (b.right ? 1 : -1) * 22 * (1 - k)} ${y}) scale(${1 - 0.3 * f} ${1 - 0.85 * f})`);
          b.n.setAttribute("opacity", k * (1 - seg(f, 0.55, 1)));
        });
        thumb.setAttribute("y", 60 - sc * 1.2);
        track.setAttribute("opacity", oc(seg(t, 0.3, 0.7)) * (1 - seg(f, 0, 0.4)));
        const s = io(seg(t, 4.0, 5.25)), settle = 12 * Math.sin(Math.PI * seg(t, 5.15, 5.6));
        card.setAttribute("opacity", formed ? 1 : 0);
        card.setAttribute("transform", `translate(${(DEST.x - P1.x) * s + settle + mv} ${(DEST.y - P1.y) * s})`);
        heads.forEach((h, i) => { const k = seg(t, 3.0 + i * 0.1, 3.5 + i * 0.1); h.g.setAttribute("opacity", seg(k, 0, 0.3)); h.g.setAttribute("transform", `translate(0 ${14 * (1 - ob(k))})`); h.bar.setAttribute("width", h.bw * oc(seg(t, 3.3 + i * 0.1, 3.9 + i * 0.1))); });
        trail.setAttribute("opacity", 0.8 * Math.sin(Math.PI * seg(t, 3.9, 5.4)));
      };
    },
  };

  /* ---- 3. the sieve: a long document sifts down to three short lines ---- */
  SC.sieve = {
    dur: 9.6, still: 8,
    build(svg, api) {
      const D = { x: 310, y: 40, w: 180, h: 250 };
      const world = el("g", {}, svg), hit = el("g", {}, world), sv = el("g", {}, hit);
      /* handle, back rim, bowl with mesh */
      el("rect", { x: 560, y: 331, width: 170, height: 18, rx: 9, fill: BLUE, stroke: INK, "stroke-width": 3 }, sv);
      el("circle", { cx: 742, cy: 340, r: 14, fill: "#fff", stroke: INK, "stroke-width": 3 }, sv);
      const BOWL = "M230 340 C230 432 310 480 400 480 C490 480 570 432 570 340 Z";
      el("path", { d: BOWL, fill: LIL, transform: "translate(10 10)" }, sv);
      el("path", { d: BOWL, fill: SOFT }, sv);
      const mid = nid("mesh"), mc = el("clipPath", { id: mid }, el("defs", {}, sv)); el("path", { d: BOWL }, mc);
      const mesh = el("g", { "clip-path": `url(#${mid})`, stroke: LIL, "stroke-width": 2 }, sv);
      for (let x = 100; x <= 700; x += 20) { el("path", { d: `M${x} 330 l160 160` }, mesh); el("path", { d: `M${x} 330 l-160 160` }, mesh); }
      el("path", { d: "M230 340 A170 26 0 0 1 570 340", fill: "none", stroke: INK, "stroke-width": 14 }, sv);
      el("path", { d: "M230 340 A170 26 0 0 1 570 340", fill: "none", stroke: BLUE, "stroke-width": 8 }, sv);
      el("path", { d: "M230 340 C230 432 310 480 400 480 C490 480 570 432 570 340", fill: "none", stroke: INK, "stroke-width": 3 }, sv);
      ring(hit, { x: 212, y: 296, width: 556, height: 204, rx: 28 });
      /* the document */
      const page = el("g", {}, world);
      el("rect", { x: D.x + 10, y: D.y + 10, width: D.w, height: D.h, rx: 14, fill: LIL }, page);
      el("rect", { x: D.x, y: D.y, width: D.w, height: D.h, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 3 }, page);
      const lay = el("g", {}, world);
      const WS = [132, 118, 64, 140, 124, 104, 58, 136, 120, 70, 128];
      const REST = { 2: [384, 418, -4], 6: [414, 438, 3], 9: [396, 458, -2] };
      const lines = WS.map((w, i) => {
        const n = el("rect", { x: -w / 2, y: -5.5, width: w, height: 11, rx: 5.5, fill: BLUE, stroke: INK, "stroke-width": 2 }, lay);
        const keep = REST[i], bx = 330 + ((i * 53) % 140);
        return { n, w, i, x0: D.x + 22 + w / 2, y0: D.y + 34 + i * 20, keep, bx, s: 1.5 + i * 0.06 };
      });
      /* the front rim sits over the lines */
      const front = el("g", {}, world);
      el("path", { d: "M230 340 A170 26 0 0 0 570 340", fill: "none", stroke: INK, "stroke-width": 14 }, front);
      el("path", { d: "M230 340 A170 26 0 0 0 570 340", fill: "none", stroke: BLUE, "stroke-width": 8 }, front);
      /* the tag hangs from the handle and lands last */
      const tag = el("g", {}, world);
      el("path", { d: "M0 -34 V0", stroke: INK, "stroke-width": 2.5 }, tag);
      el("path", { d: "M-74 6 H62 Q74 6 74 18 V54 Q74 66 62 66 H-74 Q-86 66 -86 54 V18 Q-86 6 -74 6 Z", fill: LIL, stroke: INK, "stroke-width": 3, transform: "translate(6 0)" }, tag);
      el("circle", { cx: 0, cy: 6, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
      txt(tag, 0, 46, "200 words", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      button(hit, "Sift the document again", () => api.seek(1.2));
      const pageDy = (t) => 230 * Math.pow(seg(t, 1.4, 2.1), 2);
      return (t, now) => {
        const intro = now < this.dur ? t : 99, a = ob(seg(intro, 0, 0.6));
        const shake = Math.sin(t * 34) * 5 * Math.sin(Math.PI * seg(t, 2.3, 3.7));
        sv.setAttribute("opacity", seg(intro, 0, 0.25));
        sv.setAttribute("transform", `translate(${shake} 0) translate(400 400) scale(${0.9 + 0.1 * a}) translate(-400 -400)`);
        front.setAttribute("transform", sv.getAttribute("transform"));
        front.setAttribute("opacity", seg(intro, 0, 0.25));
        const cam = io(seg(t, 5.0, 6.0)) * (1 - io(seg(t, 8.8, 9.6)));
        world.setAttribute("transform", `translate(${-90 * cam} ${-100 * cam})`);
        const pin = oc(seg(t, 0, 0.7)), pd = pageDy(t), out = io(seg(t, 8.8, 9.6));
        page.setAttribute("transform", `translate(0 ${-80 * (1 - pin) + pd})`);
        page.setAttribute("opacity", seg(t, 0, 0.3) * (1 - seg(t, 1.55, 1.85)));
        lines.forEach((L) => {
          const ink = oc(seg(t, 0.3 + L.i * 0.07, 0.7 + L.i * 0.07));
          let x = L.x0 - L.w / 2 * (1 - ink), y = L.y0 - 80 * (1 - pin), r = 0, sc = ink, op = ink > 0 ? 1 : 0;
          if (t < L.s) y += pd;
          else {
            const ys = L.y0 + pageDy(L.s), p1 = seg(t, L.s, L.s + 0.55), q = p1 * p1;
            if (L.keep) {
              const [kx, ky, kr] = L.keep, hop = Math.sin(Math.PI * seg(t, L.s + 0.55, L.s + 0.85)) * -6;
              x = lerp(L.x0, kx, oc(p1)) + shake; y = lerp(ys, ky, q) + hop; r = kr * p1;
              op = 1 - out;
            } else {
              const p2 = seg(t, L.s + 0.6 + 0.12 * (L.i % 3), L.s + 1.15 + 0.12 * (L.i % 3));
              x = lerp(L.x0, L.bx, oc(p1)) + (p2 > 0 ? 0 : shake); y = lerp(ys, 420, q) + 230 * p2 * p2; r = (L.i % 2 ? 6 : -6) * p1;
              op = 1 - seg(p2, 0.35, 1);
            }
          }
          L.n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${sc} 1)`);
          L.n.setAttribute("opacity", op);
        });
        const k = seg(t, 4.0, 4.7);
        tag.setAttribute("transform", `translate(650 383) rotate(${-28 * (1 - ob(k))})`);
        tag.setAttribute("opacity", seg(k, 0, 0.2) * (1 - out));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      txt(svg, 64, 262, "Context Rot", { "font-size": 92, "font-weight": 700 });
      el("path", { d: "M68 292 H508", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      txt(svg, 64, 348, "Why long AI chats get worse, and the handoff fix", { "font-size": 22, "font-weight": 500, fill: MUTE });
      const g = el("g", {}, svg), J = jarArt(g);
      SLOTS.forEach((s) => tf(bubble(J.pile, 104, 48, s.fill, s.right), s.x, s.y));
      g.setAttribute("transform", "translate(680 122) scale(0.6) translate(-214 -86)");
      return () => {};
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
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
