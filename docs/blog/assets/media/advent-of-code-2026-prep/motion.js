/* Bright coded scenes for "Advent of Code 2026: Get Ready for Day 1". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, size, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": size, "font-weight": 700 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const bump = (t, a, b) => Math.sin(Math.PI * seg(t, a, b));
  /* transform n about the point cx,cy: move by dx,dy, rotate r, scale s (sy for a squash) */
  const about = (n, cx, cy, s = 1, dx = 0, dy = 0, r = 0, sy = s) => n.setAttribute("transform", `translate(${cx + dx} ${cy + dy}) rotate(${r}) scale(${s} ${sy}) translate(${-cx} ${-cy})`);
  const show = (n, o) => n.setAttribute("opacity", cl(o));
  let uid = 0; // counter for SVG ids, never random
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, a) => el(a.r ? "circle" : "rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 8", "stroke-linecap": "round", class: "mg-ring" }, a), g);
  const pad = (g, a) => el(a.r ? "circle" : "rect", Object.assign({ fill: "#fff", "fill-opacity": 0 }, a), g);
  const starPts = (R, r) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, d = i % 2 ? r : R; return `${(Math.cos(a) * d).toFixed(2)},${(Math.sin(a) * d).toFixed(2)}`; }).join(" ");

  /* small icons shared with the title card */
  const miniBox = (g, x, y) => {
    el("rect", { x: x - 48 + 6, y: y - 46 + 6, width: 96, height: 46, rx: 8, fill: SOFT }, g);
    el("rect", { x: x - 48, y: y - 46, width: 96, height: 46, rx: 8, fill: BLUE, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: x - 56, y: y - 62, width: 112, height: 20, rx: 7, fill: BLUE, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: x - 26, y: y - 34, width: 52, height: 24, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
    el("circle", { cx: x, cy: y - 22, r: 8, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
  };
  const miniBow = (g, x, y) => {
    const s = (d) => el("path", { d, fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    s(`M${x - 6} ${y + 8} L${x - 24} ${y + 34} L${x - 12} ${y + 36} L${x} ${y + 12} Z`);
    s(`M${x + 6} ${y + 8} L${x + 24} ${y + 34} L${x + 12} ${y + 36} L${x} ${y + 12} Z`);
    s(`M${x} ${y} C${x - 22} ${y - 26} ${x - 50} ${y - 22} ${x - 46} ${y} C${x - 50} ${y + 22} ${x - 22} ${y + 26} ${x} ${y} Z`);
    s(`M${x} ${y} C${x + 22} ${y - 26} ${x + 50} ${y - 22} ${x + 46} ${y} C${x + 50} ${y + 22} ${x + 22} ${y + 26} ${x} ${y} Z`);
    el("rect", { x: x - 10, y: y - 10, width: 20, height: 20, rx: 6, fill: SKY, stroke: INK, "stroke-width": 3 }, g);
  };

  const SC = {};

  /* ---- 1. a puzzle box opens when the clock reads 05:00 UTC ---- */
  SC.puzzlebox = {
    dur: 9, still: 9, reset: 1.0,
    build(svg, api) {
      const X = 250, id = `mgclip${++uid}`;
      el("rect", { x: 0, y: -400, width: 800, height: 724 }, el("clipPath", { id }, el("defs", {}, svg)));
      const hit = el("g", {}, svg);
      pad(hit, { x: X - 178, y: 240, width: 356, height: 290 });
      const body = el("g", {}, hit);
      el("rect", { x: X - 138, y: 316, width: 300, height: 200, rx: 18, fill: SOFT }, body);
      el("rect", { x: X - 142, y: 296, width: 284, height: 14, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, body);
      const card = el("g", {}, el("g", { "clip-path": `url(#${id})` }, body));
      el("rect", { x: X - 97, y: 102, width: 210, height: 230, rx: 16, fill: SOFT }, card);
      el("rect", { x: X - 105, y: 94, width: 210, height: 230, rx: 16, fill: LIL, stroke: INK, "stroke-width": 3 }, card);
      const day = txt(card, X, 219, "Day 1", { "text-anchor": "middle", "font-size": 56, "font-weight": 700 });
      el("rect", { x: X - 150, y: 304, width: 300, height: 200, rx: 18, fill: YEL, stroke: INK, "stroke-width": 3 }, body);
      const tag = el("g", {}, hit);
      el("rect", { x: X - 120, y: 326, width: 240, height: 160, rx: 16, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, tag);
      el("circle", { cx: X, cy: 340, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
      const clock = el("g", {}, tag), C = [X, 392];
      el("circle", { cx: C[0], cy: C[1], r: 40, fill: SKY, stroke: INK, "stroke-width": 3 }, clock);
      for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, r0 = i % 3 ? 32 : 29; el("path", { d: `M${C[0] + Math.sin(a) * r0} ${C[1] - Math.cos(a) * r0} L${C[0] + Math.sin(a) * 36} ${C[1] - Math.cos(a) * 36}`, stroke: INK, "stroke-width": i % 3 ? 2 : 3, "stroke-linecap": "round" }, clock); }
      const hour = el("path", { d: `M${C[0]} ${C[1]} V${C[1] - 19}`, stroke: INK, "stroke-width": 5.5, "stroke-linecap": "round" }, clock);
      const minute = el("path", { d: `M${C[0]} ${C[1]} V${C[1] - 29}`, stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, clock);
      el("circle", { cx: C[0], cy: C[1], r: 4.5, fill: INK }, clock);
      const label = mono(tag, X, 470, "05:00 UTC", 26, { "text-anchor": "middle" });
      const lid = el("g", {}, hit);
      el("rect", { x: X - 22, y: 256, width: 44, height: 16, rx: 8, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, lid);
      el("rect", { x: X - 164, y: 266, width: 328, height: 42, rx: 12, fill: BLUE, stroke: INK, "stroke-width": 3 }, lid);
      ring(hit, { x: X - 178, y: 240, width: 356, height: 290, rx: 26 });
      button(hit, "Close the lid and run the clock again", api.reset);
      return (t) => {
        const kb = ob(seg(t, 0, 0.6)); about(body, X, 404, 0.92 + 0.08 * kb, 0, 30 * (1 - kb)); show(body, kb * 2);
        const kl = ob(seg(t, 0.1, 0.7)); show(lid, kl * 2);
        const kt = ob(seg(t, 0.22, 0.8)); about(tag, X, 340, 1, 0, 0, -10 * (1 - kt)); show(tag, kt * 2);
        const kc = ob(seg(t, 0.34, 0.9)), pulse = 0.07 * bump(t, 4.0, 4.45); about(clock, C[0], C[1], 0.4 + 0.6 * kc + pulse);
        const m = 1080 * io(seg(t, 1.2, 4.0)) + 10 * bump(t, 4.0, 4.45);
        about(minute, C[0], C[1], 1, 0, 0, m); about(hour, C[0], C[1], 1, 0, 0, 60 + m / 12);
        const kL = oc(seg(t, 4.3, 4.8)); show(label, kL); label.setAttribute("transform", `translate(0 ${12 * (1 - kL)})`);
        const sx = 334 * io(seg(t, 5.0, 5.7)), fall = seg(t, 5.55, 5.95), dy = 196 * fall * fall - 12 * bump(t, 5.95, 6.25);
        lid.setAttribute("transform", `translate(${sx} ${dy - 50 * (1 - kl)}) rotate(${7 * bump(t, 5.55, 6.15)} ${X} 287)`);
        const kr = ob(seg(t, 5.9, 6.9)); card.setAttribute("transform", `translate(0 ${250 * (1 - kr)})`);
        const kd = ob(seg(t, 6.8, 7.3)); about(day, X, 199, 0.6 + 0.4 * kd); show(day, kd * 1.6);
      };
    },
  };

  /* ---- 2. a ribbon ties the inputs folder shut ---- */
  SC.ribbon = {
    dur: 9, still: 9, reset: 1.0,
    build(svg, api) {
      const root = el("g", { transform: "translate(0 -40)" }, svg), hit = el("g", {}, root);
      pad(hit, { x: 36, y: 172, width: 388, height: 344 });
      const fold = el("g", {}, hit);
      el("rect", { x: 72, y: 232, width: 340, height: 270, rx: 16, fill: SOFT }, fold);
      el("rect", { x: 60, y: 196, width: 130, height: 44, rx: 12, fill: SKY, stroke: INK, "stroke-width": 3 }, fold);
      el("rect", { x: 60, y: 220, width: 340, height: 270, rx: 16, fill: SKY, stroke: INK, "stroke-width": 3 }, fold);
      const lab = mono(fold, 92, 464, "inputs", 34);
      const band = { fill: YEL, stroke: INK, "stroke-width": 2.5 };
      const vb = el("rect", Object.assign({ x: 290, y: 220, width: 32, height: 0 }, band), hit);
      const hb = el("rect", Object.assign({ x: 60, y: 308, width: 0, height: 32 }, band), hit);
      const B = [306, 324], part = (d) => el("path", { d, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, hit);
      const tails = [part("M298 334 L278 368 L292 370 L306 338 Z"), part("M314 334 L334 368 L320 370 L306 338 Z")];
      const loops = [part("M306 324 C278 290 236 294 240 324 C236 354 278 358 306 324 Z"), part("M306 324 C334 290 376 294 372 324 C376 354 334 358 306 324 Z")];
      const knot = el("rect", { x: 293, y: 311, width: 26, height: 26, rx: 8, fill: YEL, stroke: INK, "stroke-width": 3 }, hit);
      const tag = el("g", {}, hit);
      el("path", { d: "M306 337 V372", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, tag);
      const face = el("g", {}, tag);
      el("rect", { x: 237, y: 378, width: 150, height: 54, rx: 12, fill: LIL }, face);
      el("rect", { x: 231, y: 372, width: 150, height: 54, rx: 12, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, face);
      const blank = el("path", { d: "M266 399 H346", stroke: MUTE, "stroke-width": 3, "stroke-dasharray": "2 10", "stroke-linecap": "round" }, face);
      const word = mono(face, 306, 408, "ignored", 26, { "text-anchor": "middle" });
      el("circle", { cx: 306, cy: 372, r: 4, fill: INK }, tag);
      ring(hit, { x: 36, y: 172, width: 388, height: 344, rx: 26 });
      button(hit, "Untie the ribbon and tie it again", api.reset);
      const mint = el("g", {}, root);
      el("rect", { x: 482, y: 288, width: 260, height: 214, rx: 16, fill: SOFT }, mint);
      el("rect", { x: 470, y: 254, width: 100, height: 40, rx: 10, fill: MINT, stroke: INK, "stroke-width": 3 }, mint);
      el("rect", { x: 470, y: 276, width: 260, height: 214, rx: 16, fill: MINT, stroke: INK, "stroke-width": 3 }, mint);
      const lab2 = mono(mint, 600, 394, "day01", 32, { "text-anchor": "middle" });
      return (t) => {
        const kf = ob(seg(t, 0, 0.6)); about(fold, 230, 340, 0.94 + 0.06 * kf, 0, 30 * (1 - kf)); show(fold, kf * 2);
        const km = ob(seg(t, 0.12, 0.72)); about(mint, 600, 380, 0.94 + 0.06 * km, 0, 30 * (1 - km)); show(mint, km * 2);
        [[lab, 0.36], [lab2, 0.48]].forEach(([n, a]) => { const k = oc(seg(t, a, a + 0.45)); show(n, k); n.setAttribute("transform", `translate(0 ${10 * (1 - k)})`); });
        const kv = io(seg(t, 1.0, 1.9)), kh = io(seg(t, 1.6, 2.5));
        vb.setAttribute("height", 270 * kv); show(vb, kv > 0.001 ? 1 : 0);
        hb.setAttribute("width", 340 * kh); show(hb, kh > 0.001 ? 1 : 0);
        loops.forEach((n, i) => { const k = ob(seg(t, 2.5 + i * 0.1, 3.1 + i * 0.1)); about(n, B[0], B[1], Math.max(0, k)); show(n, k * 4); });
        const kk = ob(seg(t, 2.7, 3.2)); about(knot, B[0], B[1], Math.max(0, kk)); show(knot, kk * 4);
        tails.forEach((n, i) => { const k = oc(seg(t, 2.8 + i * 0.08, 3.3 + i * 0.08)); about(n, B[0], 336, k); show(n, k * 3); });
        const ks = ob(seg(t, 3.3, 4.2)), pulse = 0.06 * bump(t, 5.4, 5.8); about(tag, B[0], 337, 1 + pulse, 0, 0, -80 * (1 - ks)); show(tag, seg(t, 3.3, 3.45));
        const u = io(seg(t, 4.6, 5.4)); about(face, B[0], 399, Math.max(0.001, Math.abs(Math.cos(Math.PI * u))), 0, 0, 0, 1);
        show(blank, u < 0.5 ? 1 : 0);
        const kw = oc(seg(t, 5.0, 5.6)); show(word, u < 0.5 ? 0 : kw); word.setAttribute("transform", `translate(0 ${8 * (1 - kw)})`);
      };
    },
  };

  /* ---- 3. a star lands on the ornament and the tag flips to reviewed ---- */
  SC.ornament = {
    dur: 9, still: 9, reset: 1.1,
    build(svg, api) {
      const X = 370, Y = 300, R = 128, P = [X, -10];
      const swing = el("g", {}, svg);
      const str = [el("path", { d: "", stroke: INK, "stroke-width": 8, "stroke-linecap": "round" }, swing), el("path", { d: "", stroke: BLUE, "stroke-width": 4, "stroke-linecap": "round" }, swing)];
      const hit = el("g", {}, swing);
      pad(hit, { cx: X, cy: Y, r: 150 });
      const orn = el("g", {}, hit);
      el("circle", { cx: X + 10, cy: Y + 10, r: R, fill: SOFT }, orn);
      el("circle", { cx: X, cy: Y, r: R, fill: LIL, stroke: INK, "stroke-width": 3 }, orn);
      el("path", { d: `M${X - 88} ${Y - 30} A92 92 0 0 1 ${X - 38} ${Y - 94}`, stroke: "#fff", "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, orn);
      [[-48, -38, 14], [50, -52, 10], [32, 52, 16], [-52, 68, 11]].forEach(([dx, dy, r]) => el("circle", { cx: X + dx, cy: Y + dy, r, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, orn));
      ring(hit, { cx: X, cy: Y, r: 150 });
      button(hit, "Flip the tag back to your code", api.reset);
      const tag = el("g", {}, swing);
      el("path", { d: `M${X} ${Y + R} V452`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, tag);
      const face = el("g", {}, tag);
      el("rect", { x: X - 104, y: 458, width: 220, height: 64, rx: 14, fill: LIL }, face);
      el("rect", { x: X - 110, y: 452, width: 220, height: 64, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, face);
      const w1 = mono(face, X, 494, "your code", 26, { "text-anchor": "middle" }), w2 = mono(face, X, 494, "reviewed", 26, { "text-anchor": "middle" });
      el("circle", { cx: X, cy: 452, r: 4, fill: INK }, tag);
      const star = el("g", {}, swing), S = [X, 152];
      el("polygon", { points: starPts(36, 15), fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, star);
      const tick = el("g", {}, svg), K = [540, 482];
      const tk = { d: `M${K[0] - 24} ${K[1] + 2} L${K[0] - 8} ${K[1] + 18} L${K[0] + 24} ${K[1] - 16}`, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": 1 };
      const t1 = el("path", Object.assign({ stroke: INK, "stroke-width": 15 }, tk), tick), t2 = el("path", Object.assign({ stroke: MINT, "stroke-width": 8 }, tk), tick);
      return (t) => {
        const ks = oc(seg(t, 0, 0.6)); str.forEach((n) => n.setAttribute("d", `M${P[0]} ${P[1]} V${P[1] + 196 * ks}`));
        const ko = ob(seg(t, 0.1, 0.75)); about(orn, X, Y - R, 0.5 + 0.5 * ko); show(orn, ko * 2); show(hit, ko > 0 ? 1 : 0);
        const kt = ob(seg(t, 0.25, 0.85)); about(tag, X, Y + R, 1, 0, 0, -40 * (1 - kt)); show(tag, kt * 2);
        const sw = t > 2.35 ? 2.4 * Math.sin((2 * Math.PI * (t - 2.35)) / 1.3) * Math.exp(-1.5 * (t - 2.35)) : 0;
        swing.setAttribute("transform", `rotate(${sw} ${P[0]} ${P[1]})`);
        const kf = seg(t, 1.6, 2.35), q = bump(t, 2.35, 2.75);
        star.setAttribute("transform", `translate(${S[0]} ${-60 + (S[1] + 60) * kf * kf}) rotate(${-140 * (1 - kf)}) translate(0 29) scale(${1 + 0.14 * q} ${1 - 0.2 * q}) translate(0 -29)`);
        show(star, t >= 1.6 ? 1 : 0);
        const u = io(seg(t, 3.6, 4.4)), p = 0.05 * bump(t, 4.4, 4.8); about(face, X, 484, Math.max(0.001, Math.abs(Math.cos(Math.PI * u))) * (1 + p), 0, 0, 0, 1 + p);
        const k1 = oc(seg(t, 0.4, 0.9)); show(w1, u < 0.5 ? k1 : 0); w1.setAttribute("transform", `translate(0 ${8 * (1 - k1)})`);
        const kw = oc(seg(t, 4.2, 4.8)); show(w2, u < 0.5 ? 0 : kw); w2.setAttribute("transform", `translate(0 ${8 * (1 - kw)})`);
        const kk = ob(seg(t, 4.0, 4.6)); about(tick, K[0], K[1], Math.max(0, 0.5 + 0.5 * kk)); show(tick, seg(t, 4.0, 4.1));
        [t1, t2].forEach((n) => n.setAttribute("stroke-dashoffset", 1 - oc(seg(t, 4.0, 4.45))));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 1, still: 1, reset: 1,
    build(svg) {
      el("rect", { x: 64, y: 62, width: 150, height: 42, rx: 21, fill: YEL, stroke: INK, "stroke-width": 2.5 }, svg);
      mono(svg, 139, 90, "Use Cases", 18, { "text-anchor": "middle" });
      txt(svg, 62, 188, "Advent of Code 2026", { "font-size": 68, "font-weight": 700 });
      el("path", { d: "M66 214 H430", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round" }, svg);
      txt(svg, 64, 262, "Get your repo, alarm and team leaderboard ready", { "font-size": 26, "font-weight": 500, fill: MUTE });
      const card = (x, fill, a, b) => {
        el("rect", { x: x + 8, y: 412, width: 388, height: 92, rx: 18, fill: SOFT }, svg);
        el("rect", { x, y: 404, width: 388, height: 92, rx: 18, fill, stroke: INK, "stroke-width": 3 }, svg);
        mono(svg, x + 194, 442, a, 20, { "text-anchor": "middle" });
        mono(svg, x + 194, 472, b, 20, { "text-anchor": "middle" });
      };
      card(64, MINT, "Day 1 opens at", "05:00 UTC");
      card(508, LIL, "Puzzle text and inputs", "stay out of public repos");
      miniBox(svg, 258, 398);
      miniBow(svg, 702, 350);
      return () => {};
    },
  };

  /* ---- player: plays once in view, holds the calm final frame; a tap rewinds and replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const REW = 1.0, WAIT = 0.4;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600, end = sc.still;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    const clock = () => performance.now() / 1000;
    let T = calm ? end : 0, raf = 0, seen = false, last = clock(), rew = null, wait = 0;
    let draw = () => {};
    const step = () => {
      const now = clock(), dt = Math.min(0.05, now - last); last = now;
      if (rew) { const u = seg(now, rew.at, rew.at + REW); T = rew.from + (sc.reset - rew.from) * io(u); if (u >= 1) { rew = null; T = sc.reset; wait = WAIT; } }
      else if (wait > 0) wait -= dt;
      else T = Math.min(end, T + dt);
      draw(T);
    };
    const busy = () => !calm && (rew || wait > 0 || T < end);
    const tick = () => { cancelAnimationFrame(raf); step(); if (seen && busy()) raf = requestAnimationFrame(tick); };
    const api = {
      reset: () => {
        if (calm) { T = T === end ? sc.reset : end; draw(T); return; }
        rew = { from: T, at: clock() }; last = clock(); tick();
      },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? end : fixed); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { last = clock(); tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    draw(T);
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
