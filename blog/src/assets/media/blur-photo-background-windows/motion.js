/* Bright coded scenes for "How to blur a photo background on Windows with Microsoft Photos". Vanilla JS, no library.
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
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  /* scale a group about a pivot, then shift it */
  const piv = (n, px, py, sx = 1, sy = sx, dx = 0, dy = 0) => n.setAttribute("transform", `translate(${px + dx} ${py + dy}) scale(${sx} ${sy}) translate(${-px} ${-py})`);
  let uid = 0; const nid = (p) => `mgbp-${p}-${++uid}`;
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 8", class: "mg-ring" }, g);
  const hit = (g, x, y, w, h) => el("rect", { x, y, width: w, height: h, fill: "#fff", "fill-opacity": 0 }, g);

  const SC = {};

  /* ---- 1. a picture frame steps through Blur, Remove and Replace ---- */
  SC.pictureframe = {
    dur: 10, still: 10,
    build(svg, api) {
      const defs = el("defs", {}, svg), cid = nid("clip"), fid = nid("blur");
      const IN = { x: 266, y: 136, w: 268, h: 298 }, BOT = IN.y + IN.h;
      el("rect", { x: IN.x, y: IN.y, width: IN.w, height: IN.h }, el("clipPath", { id: cid }, defs));
      const blur = el("feGaussianBlur", { stdDeviation: 0 }, el("filter", { id: fid, x: "-40%", y: "-40%", width: "180%", height: "180%" }, defs));
      const shelf = el("g", {}, svg);
      el("rect", { x: 178, y: 468, width: 460, height: 26, rx: 10, fill: LIL }, shelf);
      el("rect", { x: 170, y: 460, width: 460, height: 26, rx: 10, fill: MINT, stroke: INK, "stroke-width": 3 }, shelf);
      const fr = el("g", {}, svg);
      ring(fr, 224, 94, 352, 380, 24);
      el("rect", { x: 252, y: 122, width: 320, height: 338, rx: 14, fill: LIL }, fr);
      el("rect", { x: 240, y: 110, width: 320, height: 350, rx: 14, fill: SKY, stroke: INK, "stroke-width": 3 }, fr);
      const pic = el("g", { "clip-path": `url(#${cid})` }, fr);
      el("rect", { x: IN.x, y: IN.y, width: IN.w, height: IN.h, fill: "#fff" }, pic);
      const back = el("g", { filter: `url(#${fid})` }, pic);
      const S = { stroke: INK, "stroke-width": 2.5 };
      const shapes = [
        [(g) => el("circle", Object.assign({ cx: 330, cy: 240, r: 58, fill: BLUE }, S), g), 330, 240],
        [(g) => el("rect", Object.assign({ x: 392, y: 190, width: 120, height: 170, rx: 22, fill: LIL }, S), g), 452, 275],
        [(g) => el("circle", Object.assign({ cx: 494, cy: 178, r: 24, fill: BLUE }, S), g), 494, 178],
        [(g) => el("path", Object.assign({ d: `M262 ${BOT + 4} V392 Q330 344 400 384 T538 366 V${BOT + 4} Z`, fill: LIL }, S), g), 400, 410],
      ].map(([f, cx, cy]) => { const g = el("g", {}, back); f(g); return { g, cx, cy }; });
      const wipe = el("rect", { x: IN.x, width: IN.w, y: BOT, height: 0, fill: LIL }, pic);
      const over = el("rect", { x: IN.x, y: IN.y, width: IN.w, height: IN.h, fill: LIL, opacity: 0 }, pic);
      const vase = el("g", {}, pic);
      el("path", { d: `M372 ${BOT} Q350 ${BOT} 352 ${BOT - 36} Q356 ${BOT - 76} 380 ${BOT - 96} V${BOT - 124} Q372 ${BOT - 128} 372 ${BOT - 136} H428 Q428 ${BOT - 128} 420 ${BOT - 124} V${BOT - 96} Q444 ${BOT - 76} 448 ${BOT - 36} Q450 ${BOT} 428 ${BOT} Z`, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, vase);
      el("path", { d: `M358 ${BOT - 50} H442`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, vase);
      el("rect", { x: IN.x, y: IN.y, width: IN.w, height: IN.h, rx: 4, fill: "none", stroke: INK, "stroke-width": 3 }, fr);
      hit(fr, 240, 110, 320, 350);
      let fade = -99;
      button(fr, "Step through Blur, Remove and Replace again", () => { fade = api.now(); api.seek(2.0); });
      const lab = el("g", {}, svg);
      el("rect", { x: -120, y: -32, width: 240, height: 64, rx: 32, fill: SOFT, stroke: INK, "stroke-width": 3 }, lab);
      const word = txt(lab, 0, 11, "Blur", { "text-anchor": "middle", "font-family": MONO, "font-size": 30, "font-weight": 700 });
      return (t, now) => {
        const sk = oc(seg(t, 0.1, 0.6)); piv(shelf, 400, 473, sk, 1); shelf.setAttribute("opacity", cl(sk * 3));
        const fk = ob(seg(t, 0.3, 1.0)); piv(fr, 400, 460, 1, 1, 0, -50 * (1 - fk)); fr.setAttribute("opacity", seg(t, 0.3, 0.5));
        const rm = io(seg(t, 4.3, 5.1));
        shapes.forEach((s, i) => { const a = 0.7 + i * 0.09, k = ob(seg(t, a, a + 0.42)); piv(s.g, s.cx, s.cy, Math.max(0.001, k * (1 - 0.18 * rm))); s.g.setAttribute("opacity", seg(t, a, a + 0.1) * (1 - rm)); });
        blur.setAttribute("stdDeviation", (8 * io(seg(t, 2.2, 3.2))).toFixed(2));
        const vk = ob(seg(t, 1.1, 1.6)), hop = -14 * Math.sin(Math.PI * seg(t, 7.0, 7.45));
        piv(vase, 400, BOT, Math.max(0.001, vk), Math.max(0.001, vk), 0, hop); vase.setAttribute("opacity", seg(t, 1.1, 1.2));
        const wh = IN.h * io(seg(t, 6.1, 7.0)); wipe.setAttribute("y", BOT - wh); wipe.setAttribute("height", wh);
        over.setAttribute("opacity", 1 - oc(seg(now - fade, 0, 0.6)));
        const w = t < 4.0 ? "Blur" : t < 5.8 ? "Remove" : "Replace", ct = t < 4.0 ? 1.5 : t < 5.8 ? 4.0 : 5.8, lk = ob(seg(t, ct, ct + 0.45));
        word.textContent = w;
        const ls = t < 4.0 ? Math.max(0.001, lk) : 0.85 + 0.15 * lk;
        tf(lab, 400, 536, ls); lab.setAttribute("opacity", seg(t, 1.5, 1.6));
      };
    },
  };

  /* ---- 2. four tabs light up and a sheer curtain softens the back of the scene ---- */
  SC.curtain = {
    dur: 9, still: 9,
    build(top, api) {
      const defs = el("defs", {}, top), fid = nid("blur"), cIn = nid("clip"), cOut = nid("clip"), svg = el("g", { transform: "translate(0 36)" }, top);
      el("feGaussianBlur", { stdDeviation: 7 }, el("filter", { id: fid, x: "-40%", y: "-40%", width: "180%", height: "180%" }, defs));
      const inR = el("rect", { x: 60, y: 84, width: 26, height: 386 }, el("clipPath", { id: cIn }, defs));
      const outR = el("rect", { x: 86, y: 0, width: 714, height: 600 }, el("clipPath", { id: cOut }, defs));
      const S = { stroke: INK, "stroke-width": 2.5 };
      const backs = (p) => [
        [(g) => el("circle", Object.assign({ cx: 196, cy: 372, r: 94, fill: MINT }, S), g), 196, 372],
        [(g) => el("rect", Object.assign({ x: 450, y: 240, width: 196, height: 230, rx: 24, fill: LIL }, S), g), 548, 355],
        [(g) => el("rect", Object.assign({ x: 300, y: 300, width: 86, height: 170, rx: 43, fill: MINT }, S), g), 343, 385],
        [(g) => el("circle", Object.assign({ cx: 694, cy: 222, r: 30, fill: LIL }, S), g), 694, 222],
      ].map(([f, cx, cy]) => { const g = el("g", {}, p); f(g); return { g, cx, cy }; });
      const sharp = backs(el("g", { "clip-path": `url(#${cOut})` }, svg));
      const soft = backs(el("g", { filter: `url(#${fid})` }, el("g", { "clip-path": `url(#${cIn})` }, svg)));
      const floor = el("path", { d: "M60 470 H740", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, svg);
      const cur = el("g", {}, svg);
      const curR = el("rect", { x: 60, y: 84, width: 26, height: 386, rx: 6, fill: SKY, "fill-opacity": 0.42, stroke: INK, "stroke-width": 2.5 }, cur);
      const pleats = Array.from({ length: 20 }, () => el("path", { d: "M0 92 V462", stroke: SKY, "stroke-width": 7, "stroke-opacity": 0.55, "stroke-linecap": "round" }, cur));
      const cup = el("g", {}, svg);
      el("path", { d: "M446 398 Q480 398 478 422 Q476 446 440 446", stroke: INK, "stroke-width": 15, fill: "none", "stroke-linecap": "round" }, cup);
      el("path", { d: "M446 398 Q480 398 478 422 Q476 446 440 446", stroke: YEL, "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, cup);
      el("path", { d: "M350 378 H450 L440 460 Q439 470 429 470 H371 Q361 470 360 460 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, cup);
      el("path", { d: "M360 400 H440", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, cup);
      const TABS = ["Edit", "Enhance", "Background", "Blur"], LIT = [2.0, 2.7, 3.4, 4.1];
      const tabs = TABS.map((s, i) => {
        const cx = 145 + i * 170, g = el("g", {}, svg);
        el("path", { d: `M${cx - 44} 80 V106 M${cx + 44} 80 V106`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g);
        el("rect", { x: cx - 74, y: 110, width: 158, height: 56, rx: 12, fill: LIL }, g);
        el("rect", { x: cx - 79, y: 104, width: 158, height: 56, rx: 12, fill: SOFT }, g);
        const lit = el("rect", { x: cx - 79, y: 104, width: 158, height: 56, rx: 12, fill: YEL, opacity: 0 }, g);
        el("rect", { x: cx - 79, y: 104, width: 158, height: 56, rx: 12, fill: "none", stroke: INK, "stroke-width": 3 }, g);
        txt(g, cx, 140, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700 });
        return { g, lit, cx };
      });
      const rail = el("g", {}, svg);
      ring(rail, 22, 50, 756, 54, 22);
      hit(rail, 30, 56, 740, 42);
      el("rect", { x: 60, y: 70, width: 680, height: 14, rx: 7, fill: BLUE, stroke: INK, "stroke-width": 3 }, rail);
      [52, 748].forEach((x) => el("circle", { cx: x, cy: 77, r: 14, fill: BLUE, stroke: INK, "stroke-width": 3 }, rail));
      let pull = -99, from = 680;
      button(rail, "Pull the curtain back and run the four tabs again", () => { if (pull < 0) { pull = api.now(); from = Number(curR.getAttribute("width")); api.poke(); } });
      return (t, now) => {
        const s = now - pull, pulling = pull >= 0 && s < 0.85;
        if (pull >= 0 && !pulling) { pull = -99; api.seek(1.9); return; }
        const back = pulling ? 1 - io(seg(s, 0, 0.85)) : 1;
        const rk = oc(seg(t, 0.1, 0.6)); piv(rail, 400, 77, rk, 1); rail.setAttribute("opacity", cl(rk * 3));
        floor.setAttribute("opacity", seg(t, 0.1, 0.4));
        tabs.forEach((b, i) => {
          const a = 0.5 + i * 0.09, k = ob(seg(t, a, a + 0.5)), on = oc(seg(t, LIT[i], LIT[i] + 0.25)) * back;
          const bump = Math.sin(Math.PI * seg(t, LIT[i], LIT[i] + 0.4)) * (i === 3 ? 0.14 : 0.08) * back;
          piv(b.g, b.cx, 80, 1 + bump, 1 + bump, 0, -60 * (1 - k)); b.g.setAttribute("opacity", seg(t, a, a + 0.12)); b.lit.setAttribute("opacity", on);
        });
        [sharp, soft].forEach((set) => set.forEach((sh, i) => { const a = 0.8 + i * 0.08, k = ob(seg(t, a, a + 0.45)); piv(sh.g, sh.cx, sh.cy, Math.max(0.001, k)); sh.g.setAttribute("opacity", seg(t, a, a + 0.1)); }));
        const ck = ob(seg(t, 1.2, 1.7)), hop = -10 * Math.sin(Math.PI * seg(t, 5.5, 5.85));
        piv(cup, 400, 470, Math.max(0.001, ck), Math.max(0.001, ck), 0, hop); cup.setAttribute("opacity", seg(t, 1.2, 1.3));
        const cover = pulling ? 26 + (from - 26) * back : 26 + 654 * io(seg(t, 4.1, 5.5));
        curR.setAttribute("width", cover); inR.setAttribute("width", cover);
        outR.setAttribute("x", 60 + cover); outR.setAttribute("width", Math.max(0, 740 - cover));
        cur.setAttribute("opacity", seg(t, 0.4, 0.7));
        pleats.forEach((p, j) => { const x = 60 + cover - 14 - j * 34; p.setAttribute("transform", `translate(${x} 0)`); p.setAttribute("opacity", x > 66 ? 1 : 0); });
      };
    },
  };

  /* ---- 3. a cushion settles on an armchair beside a side table ---- */
  SC.cushion = {
    dur: 9, still: 9,
    build(svg, api) {
      const defs = el("defs", {}, svg), cid = nid("clip");
      el("rect", { x: 486, y: 96, width: 198, height: 168, rx: 6 }, el("clipPath", { id: cid }, defs));
      const floor = el("path", { d: "M50 500 H750", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, svg);
      const win = el("g", {}, svg);
      el("rect", { x: 482, y: 92, width: 230, height: 200, rx: 14, fill: LIL }, win);
      el("rect", { x: 470, y: 80, width: 230, height: 200, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 3 }, win);
      el("rect", { x: 486, y: 96, width: 198, height: 168, rx: 6, fill: SOFT }, win);
      const cloud = el("g", {}, el("g", { "clip-path": `url(#${cid})` }, win));
      el("path", { d: "M-50 20 Q-62 20 -60 6 Q-58 -8 -40 -6 Q-36 -30 -8 -30 Q18 -32 24 -10 Q44 -14 50 4 Q54 20 40 20 Z", fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, cloud);
      el("path", { d: "M585 96 V264 M486 180 H684", stroke: INK, "stroke-width": 3 }, win);
      el("rect", { x: 486, y: 96, width: 198, height: 168, rx: 6, fill: "none", stroke: INK, "stroke-width": 3 }, win);
      const B = { fill: BLUE, stroke: INK, "stroke-width": 3 };
      const chair = el("g", {}, svg);
      el("rect", { x: 142, y: 212, width: 280, height: 190, rx: 34, fill: LIL }, chair);
      el("rect", Object.assign({ x: 130, y: 200, width: 280, height: 190, rx: 34 }, B), chair);
      el("rect", Object.assign({ x: 120, y: 444, width: 18, height: 56, rx: 6 }, B), chair);
      el("rect", Object.assign({ x: 402, y: 444, width: 18, height: 56, rx: 6 }, B), chair);
      el("rect", Object.assign({ x: 100, y: 380, width: 340, height: 70, rx: 20 }, B), chair);
      const cushion = el("g", {}, svg);
      const ci = el("g", {}, cushion);
      ring(ci, -142, -102, 284, 116, 30);
      el("rect", { x: -128, y: -88, width: 256, height: 88, rx: 34, fill: YEL, stroke: INK, "stroke-width": 3 }, ci);
      const tag = el("g", {}, ci);
      el("rect", { x: -106, y: -62, width: 212, height: 38, rx: 10, fill: LIL, stroke: INK, "stroke-width": 2.5 }, tag);
      txt(tag, 0, -37, "run on your device", { "text-anchor": "middle", "font-family": MONO, "font-size": 17, "font-weight": 700 });
      hit(ci, -134, -96, 268, 100);
      const arms = el("g", {}, svg);
      el("rect", Object.assign({ x: 74, y: 320, width: 60, height: 130, rx: 26 }, B), arms);
      el("rect", Object.assign({ x: 406, y: 320, width: 60, height: 130, rx: 26 }, B), arms);
      const table = el("g", {}, svg);
      el("rect", { x: 528, y: 420, width: 14, height: 80, rx: 5, fill: MINT, stroke: INK, "stroke-width": 3 }, table);
      el("rect", { x: 668, y: 420, width: 14, height: 80, rx: 5, fill: MINT, stroke: INK, "stroke-width": 3 }, table);
      el("rect", { x: 518, y: 408, width: 190, height: 20, rx: 8, fill: LIL }, table);
      el("rect", { x: 510, y: 400, width: 190, height: 20, rx: 8, fill: MINT, stroke: INK, "stroke-width": 3 }, table);
      const card = el("g", {}, svg);
      el("rect", { x: 515, y: 350, width: 180, height: 48, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, card);
      txt(card, 605, 380, "no usage limit", { "text-anchor": "middle", "font-family": MONO, "font-size": 18, "font-weight": 700 });
      let plump = -99;
      button(cushion, "Plump up the cushion and settle it again", () => { plump = api.now(); api.poke(); });
      return (t, now) => {
        floor.setAttribute("opacity", seg(t, 0, 0.4));
        const wk = ob(seg(t, 0.2, 0.7)); piv(win, 585, 180, Math.max(0.001, wk)); win.setAttribute("opacity", seg(t, 0.2, 0.3));
        tf(cloud, 430 + 200 * io(seg(t, 0.6, 8.0)), 138, 0.8);
        const ck = ob(seg(t, 0.4, 1.0)); [chair, arms].forEach((n) => { piv(n, 270, 500, 1, Math.max(0.001, ck)); n.setAttribute("opacity", seg(t, 0.4, 0.5)); });
        const tk = ob(seg(t, 0.6, 1.1)); piv(table, 605, 500, 1, Math.max(0.001, tk)); table.setAttribute("opacity", seg(t, 0.6, 0.7));
        const fall = seg(t, 1.3, 1.9), q = Math.sin(Math.PI * seg(t, 1.9, 2.25)), rb = -8 * Math.sin(Math.PI * seg(t, 2.25, 2.55));
        const p = now - plump, lift = p >= 0 && p < 1.3 ? -38 * Math.sin(Math.PI * seg(p, 0, 0.6)) : 0, puff = p >= 0 && p < 1.3 ? 0.08 * Math.sin(Math.PI * seg(p, 0, 0.6)) : 0, q2 = p >= 0 && p < 1.3 ? Math.sin(Math.PI * seg(p, 0.6, 0.95)) : 0;
        const sq = q + q2;
        tf(cushion, 270, 384 - 270 * (1 - fall * fall) + rb + lift);
        ci.setAttribute("transform", `scale(${1 + 0.1 * sq + puff} ${1 - 0.14 * sq + puff})`);
        cushion.setAttribute("opacity", seg(t, 1.3, 1.4));
        const gk = ob(seg(t, 2.3, 2.7)); piv(tag, 0, -43, Math.max(0.001, gk)); tag.setAttribute("opacity", seg(t, 2.3, 2.4));
        const dk = ob(seg(t, 2.8, 3.3)); piv(card, 605, 398, 1, 1, 0, -40 * (1 - dk)); card.setAttribute("opacity", seg(t, 2.8, 2.95));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const card = el("g", {}, svg);
      el("rect", { x: 64, y: 64, width: 836, height: 416, rx: 28, fill: LIL }, card);
      el("rect", { x: 50, y: 50, width: 836, height: 416, rx: 28, fill: SOFT, stroke: INK, "stroke-width": 3 }, card);
      const lines = ["How to blur a photo", "background on Windows", "with Microsoft Photos"].map((s, i) => txt(svg, 92, 146 + i * 62, s, { "font-size": 50, "font-weight": 700 }));
      const sub = txt(svg, 92, 330, "Blur, remove, or replace a photo background", { "font-size": 24, "font-weight": 500, fill: MUTE });
      let x = 92;
      const chips = [["AI models that run on your device", LIL], ["no usage limit", MINT]].map(([s, c]) => {
        const g = el("g", {}, svg), r = el("rect", { x, y: 364, height: 48, rx: 24, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        el("circle", { cx: x + 24, cy: 388, r: 7, fill: c, stroke: INK, "stroke-width": 2 }, g);
        const tx = txt(g, x + 40, 394, s, { "font-family": MONO, "font-size": 18, "font-weight": 700 });
        const w = tx.getComputedTextLength() + 62; r.setAttribute("width", w);
        const cx = x + w / 2; x += w + 14; return { g, cx };
      });
      const fr = el("g", {}, svg);
      el("rect", { x: -58, y: -52, width: 128, height: 116, rx: 10, fill: LIL }, fr);
      el("rect", { x: -64, y: -58, width: 128, height: 116, rx: 10, fill: YEL, stroke: INK, "stroke-width": 3 }, fr);
      el("rect", { x: -48, y: -42, width: 96, height: 84, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, fr);
      el("circle", { cx: -18, cy: -10, r: 16, fill: SKY, stroke: INK, "stroke-width": 2.5 }, fr);
      el("path", { d: "M-48 42 V22 Q-20 4 6 20 T48 14 V42 Z", fill: MINT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, fr);
      return (t) => {
        const k = oc(seg(t, 0, 0.5)); piv(card, 468, 258, 0.96 + 0.04 * k); card.setAttribute("opacity", k);
        lines.forEach((n, i) => { const a = 0.3 + i * 0.1, q = oc(seg(t, a, a + 0.5)); n.setAttribute("transform", `translate(0 ${18 * (1 - q)})`); n.setAttribute("opacity", q); });
        const sk = oc(seg(t, 0.8, 1.3)); sub.setAttribute("transform", `translate(0 ${14 * (1 - sk)})`); sub.setAttribute("opacity", sk);
        chips.forEach((c, i) => { const a = 1.1 + i * 0.1, q = ob(seg(t, a, a + 0.45)); piv(c.g, c.cx, 388, Math.max(0.001, q)); c.g.setAttribute("opacity", seg(t, a, a + 0.1)); });
        const fk = ob(seg(t, 1.4, 2.0)); tf(fr, 794, 150, Math.max(0.001, fk), 5 * fk); fr.setAttribute("opacity", seg(t, 1.4, 1.5));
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
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
