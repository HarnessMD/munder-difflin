/* Bright coded scenes for "OpenCode 2.6: should you upgrade now, and what breaks?". Vanilla JS, no library.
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
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* ---- shared motion and drawing helpers ---- */
  const SHADE = { fill: LIL, "fill-opacity": 0.4 };
  const line = (w = 3) => ({ stroke: INK, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" });
  const ring = (g, x, y, w, h) => el("rect", { x, y, width: w, height: h, rx: 20, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 3, "stroke-dasharray": "4 9", "stroke-linecap": "round" }, g);
  // a swing that dies away and is fully still after 3 seconds
  const swing = (s, a, f = Math.cos) => (s < 0 || s > 3 ? 0 : a * Math.exp(-2.2 * s) * f(7 * s) * (1 - seg(s, 2.2, 3)));
  // height above the ground for a run of shrinking hops [seconds, height]
  const hops = (s, list) => { for (const [d, h] of list) { if (s < 0) return 0; if (s < d) return 4 * h * (s / d) * (1 - s / d); s -= d; } return 0; };
  // squash at a landing, 0 to 1 and back within d seconds
  const squash = (s, d = 0.26) => (s <= 0 || s >= d ? 0 : Math.sin((s / d) * Math.PI));
  let uid = 0;
  const clip = (svg, d) => { const id = `oc26-${++uid}`; el("path", { d }, el("clipPath", { id }, svg)); return `url(#${id})`; };

  /* a paper tag; 0,0 is its hole, the words sit to the right of it */
  const tag = (p, w, h, fill, lines) => {
    const g = el("g", {}, p), d = `M-20 -12 L-2 ${-h / 2} H${w} V${h / 2} H-2 L-20 12 Z`;
    el("path", { d, transform: "translate(5 6)", fill: SOFT }, g); // solid: a see through shade turns muddy on yellow
    el("path", Object.assign({ d, fill }, line()), g);
    el("circle", { cx: -5, cy: 0, r: 4.5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
    const step = 31, top = 9 - ((lines.length - 1) * step) / 2;
    lines.forEach((s, i) => txt(g, 12, top + i * step, s, { "font-family": MONO, "font-size": 24, "font-weight": 700 }));
    return g;
  };

  /* a parcel tied with string; 0,0 is the middle of its base */
  const parcel = (p, w, h, fill, lines, ts = 1, tw = 142) => {
    const g = el("g", {}, p), sx = -w / 2 + w * 0.2, sy = -h * 0.7;
    el("rect", Object.assign({ x: -w / 2 + 12, y: -h + 12, width: w, height: h - 12, rx: 10 }, SHADE), g);
    el("rect", Object.assign({ x: -w / 2, y: -h, width: w, height: h, rx: 10, fill }, line()), g);
    const str = `M${sx} ${-h + 1.5} V-1.5 M${-w / 2 + 1.5} ${sy} H${w / 2 - 1.5}`;
    el("path", { d: str, stroke: INK, "stroke-width": 11, fill: "none" }, g);
    el("path", { d: str, stroke: LIL, "stroke-width": 5.5, fill: "none" }, g);
    const bow = el("g", { transform: `translate(${sx} ${-h})` }, g);
    [1, -1].forEach((m) => el("path", Object.assign({ d: "M0 0 C12 -38 56 -38 48 -10 C43 7 16 5 0 0 Z", fill: LIL, transform: `scale(${m} 1)` }, line()), bow));
    el("circle", Object.assign({ r: 8, fill: LIL }, line()), bow);
    const hx = sx + 30 * ts, hy = -h * 0.335;
    el("path", Object.assign({ d: `M${sx} ${sy} Q${sx + 26 * ts} ${(sy + hy) / 2 - 6} ${hx - 5 * ts} ${hy}`, fill: "none" }, line(2.5)), g);
    const tg = tag(g, tw, lines.length > 1 ? 76 : 50, "#fff", lines);
    return { g, tilt: (r) => tf(tg, hx, hy, ts, r) };
  };

  const SC = {};

  /* ---- 1. three boards swing onto a signpost ---- */
  SC.signpost = {
    dur: 8,
    build(svg, api) {
      const post = el("g", {}, svg);
      ring(post, 106, 44, 588, 410);
      const pole = el("g", {}, post);
      el("path", Object.assign({ d: "M390 92 L410 70 L430 92 V500 H390 Z" }, SHADE), pole);
      el("path", Object.assign({ d: "M380 84 L400 60 L420 84 V500 H380 Z", fill: SOFT }, line()), pole);
      const mound = el("g", {}, svg);
      el("path", Object.assign({ d: "M140 540 C230 432 570 432 660 540 Z", fill: MINT }, line()), mound);
      el("path", Object.assign({ d: "M70 540 H730", fill: "none" }, line()), mound);
      el("path", Object.assign({ d: "M254 512 q-2 -8 -8 -12 M262 512 q1 -10 -1 -18 M270 512 q2 -8 8 -12 M516 518 q-2 -8 -8 -12 M524 518 q1 -10 -1 -18 M532 518 q2 -8 8 -12", fill: "none" }, line(2.5)), mound);
      const R = (w) => `M${-w / 2} -16 H${w / 2} L${w / 2 + 34} 30 L${w / 2} 76 H${-w / 2} Z`;
      const L = (w) => `M${w / 2} -16 H${-w / 2} L${-w / 2 - 34} 30 L${-w / 2} 76 H${w / 2} Z`;
      const boards = [["Terminal only: upgrade", YEL, R(490), 116, 1.5, -34], ["Desktop: go to 2.6.4", SKY, R(490), 232, 2.8, 34], ["Old GUI plugin: wait", LIL, L(490), 348, 4.1, -34]].map(([s, fill, d, y, at, a]) => {
        const g = el("g", {}, post);
        el("path", Object.assign({ d, transform: "translate(8 9)" }, SHADE), g);
        el("path", Object.assign({ d, fill }, line()), g);
        el("circle", { cy: 0, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        const label = txt(g, 0, 50, s, { "text-anchor": "middle", "font-size": 38, "font-weight": 700 });
        return { g, label, y, at, a };
      });
      button(post, "Swing the three boards again", api.act);
      return (t, age) => {
        const m = ob(seg(t, 0.1, 0.8)), p = ob(seg(t, 0.6, 1.4));
        mound.setAttribute("opacity", seg(t, 0.1, 0.3)); mound.setAttribute("transform", `translate(0 ${540 * (1 - m)}) scale(1 ${m})`);
        pole.setAttribute("opacity", t > 0.6 ? 1 : 0); pole.setAttribute("transform", `translate(0 ${500 * (1 - p)}) scale(1 ${p})`);
        boards.forEach((b, i) => {
          const s = t - b.at, again = s > 0.4 ? swing(age - i * 0.09, i % 2 ? -15 : 15, Math.sin) : 0;
          tf(b.g, 400, b.y, 0.7 + 0.3 * ob(seg(s, 0, 0.45)), swing(s, b.a) + again);
          b.g.setAttribute("opacity", seg(s, 0, 0.14)); b.label.setAttribute("opacity", seg(s, 0.1, 0.35));
        });
      };
    },
  };

  /* ---- 2. two parcels on a shelf; face areas follow 348.4 and 184.1 ---- */
  SC.parcel = {
    dur: 8,
    build(svg, api) {
      const Y = 448, K = Math.sqrt(184.1 / 348.4), BW = 336, BH = 270;
      const shelf = el("g", {}, svg);
      el("rect", Object.assign({ x: 48, y: Y + 9, width: 720, height: 32, rx: 8 }, SHADE), shelf);
      [140, 620].forEach((x) => el("path", Object.assign({ d: `M${x} ${Y + 30} H${x + 40} V${Y + 62} Q${x + 40} ${Y + 72} ${x + 30} ${Y + 72} H${x + 10} Q${x} ${Y + 72} ${x} ${Y + 62} Z`, fill: LIL }, line()), shelf));
      el("rect", Object.assign({ x: 40, y: Y, width: 720, height: 32, rx: 8, fill: SOFT }, line()), shelf);
      const all = el("g", {}, svg);
      const blue = parcel(all, BW, BH, BLUE, ["2.5.1", "348.4 MB"], 1.3);
      const yel = parcel(all, BW * K, BH * K, YEL, ["2.6.4", "184.1 MB"], 1);
      ring(yel.g, (-BW * K) / 2 - 14, -BH * K - 44, BW * K + 34, BH * K + 52);
      button(yel.g, "Make the yellow parcel hop", api.act);
      const note = el("g", {}, all), nd = "M-124 -64 H124 Q138 -64 138 -50 V-14 Q138 0 124 0 H16 L0 20 L-16 0 H-124 Q-138 0 -138 -14 V-50 Q-138 -64 -124 -64 Z";
      el("path", Object.assign({ d: nd, transform: "translate(7 8)" }, SHADE), note);
      el("path", Object.assign({ d: nd, fill: MINT }, line()), note);
      txt(note, 0, -21, "47% smaller", { "text-anchor": "middle", "font-family": MONO, "font-size": 34, "font-weight": 700 });
      const X1 = 232, X2 = 586, T1 = 1.0, T2 = 2.5, F = 0.5, TN = 4.6;
      const place = (g, x, y, q) => g.setAttribute("transform", `translate(${x} ${y}) scale(${1 + 0.06 * q} ${1 - 0.09 * q})`);
      return (t, age) => {
        const sh = oc(seg(t, 0.1, 0.8)), s1 = t - T1 - F, s2 = t - T2 - F;
        const dip = 7 * squash(s1, 0.3) + 4 * squash(s2, 0.3);
        shelf.setAttribute("opacity", seg(t, 0.1, 0.4)); shelf.setAttribute("transform", `translate(0 ${60 * (1 - sh) + dip})`);
        const y = (s, k) => Y + dip - 1.5 - (s < 0 ? 560 * (1 - Math.pow(cl((s + F) / F), 2)) : hops(s, k));
        place(blue.g, X1, y(s1, [[0.34, 24], [0.2, 7]]), squash(s1, 0.16)); blue.tilt(swing(s1, 20, Math.sin));
        const on = s2 > 0.7, jump = on ? hops(age - 0.08, [[0.5, 72], [0.3, 20]]) : 0;
        const q = on ? squash(age, 0.1) + squash(age - 0.58, 0.12) : 0;
        place(yel.g, X2, y(s2, [[0.36, 34], [0.22, 10]]) - jump, squash(s2, 0.16) + q);
        yel.tilt(swing(s2, 20, Math.sin) + (on ? swing(age - 0.1, 16, Math.sin) : 0));
        const n = ob(seg(t, TN, TN + 0.5));
        tf(note, X2, 188 - 60 * (1 - n) - jump, 0.6 + 0.4 * n, -8 * (1 - n)); note.setAttribute("opacity", seg(t, TN, TN + 0.15));
      };
    },
  };

  /* ---- 3. a shape sorter: two shapes fit, the star stays on the lid ---- */
  SC.sorter = {
    dur: 9,
    build(svg, api) {
      const HY = 306, BX = 206, CX = 368, SX = 573, WIN = [126, 384, 320, 160], FLOOR = 542;
      const box = el("g", {}, svg);
      el("path", Object.assign({ d: "M112 356 H712 V568 Q712 576 704 576 H120 Q112 576 112 568 Z" }, SHADE), box);
      el("rect", Object.assign({ x: 100, y: 346, width: 600, height: 218, rx: 10, fill: SOFT }, line()), box);
      el("rect", Object.assign({ x: WIN[0], y: WIN[1], width: WIN[2], height: WIN[3], rx: 14, fill: "#fff" }, line()), box);
      el("path", Object.assign({ d: "M144 256 H656 L722 350 Q724 364 712 364 H88 Q76 364 78 350 Z", fill: SOFT }, line()), box);
      el("path", Object.assign({ d: "M78 350 H722", fill: "none" }, line(2.5)), box);
      el("ellipse", Object.assign({ cx: BX, cy: HY, rx: 64, ry: 27, fill: LIL, "fill-opacity": 0.55 }, line()), box);
      el("path", Object.assign({ d: `M${CX - 57} ${HY - 25} H${CX + 57} L${CX + 64} ${HY + 25} H${CX - 64} Z`, fill: LIL, "fill-opacity": 0.55 }, line()), box);
      txt(box, 573, 452, "OpenCode", { "text-anchor": "middle", "font-size": 41, "font-weight": 700 });
      txt(box, 573, 514, "2.6", { "text-anchor": "middle", "font-size": 58, "font-weight": 700 });
      const ball = (p) => { const g = el("g", {}, p); el("circle", Object.assign({ r: 52, fill: MINT }, line()), g); el("path", Object.assign({ d: "M-34 -20 Q-26 -34 -12 -38", fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round" }), g); txt(g, 0, 8, "server", { "text-anchor": "middle", "font-family": MONO, "font-size": 23, "font-weight": 700 }); return g; };
      const cube = (p) => { const g = el("g", {}, p); el("path", Object.assign({ d: "M-50 -32 L-34 -50 H50 V34 L34 52 H-50 Z", fill: SKY }, line()), g); el("path", Object.assign({ d: "M-50 -32 H34 V52 M34 -32 L50 -50", fill: "none" }, line()), g); txt(g, -8, 19, "tui", { "text-anchor": "middle", "font-family": MONO, "font-size": 32, "font-weight": 700 }); return g; };
      // each shape is drawn twice at the same height: above the rim of its hole, and inside the window
      const inWin = clip(svg, `M${WIN[0] + 1.5} ${WIN[1] + 1.5} h${WIN[2] - 3} v${WIN[3] - 3} h${3 - WIN[2]} Z`);
      const above = [`M${BX - 64} -200 H${BX + 64} V${HY} A64 27 0 0 1 ${BX - 64} ${HY} Z`, `M${CX - 64} -200 H${CX + 64} V${HY + 25} H${CX - 64} Z`].map((d) => clip(svg, d));
      const drops = [[ball, BX, 52, 0.9], [cube, CX, 52, 2.7]].map(([f, x, r, at], i) => ({ x, r, at, n: [f(el("g", { "clip-path": above[i] }, svg)), f(el("g", { "clip-path": inWin }, svg))] }));
      // redraw the window frame over the shapes so its outline stays crisp
      const frame = el("rect", Object.assign({ x: WIN[0], y: WIN[1], width: WIN[2], height: WIN[3], rx: 14, fill: "none" }, line()), svg);

      const shade = el("ellipse", Object.assign({ cx: SX + 6, cy: 326, rx: 74, ry: 11 }, SHADE), svg);
      const star = el("g", {}, svg), R = 96, SY = 324 - R * 0.81;
      el("rect", { x: -144, y: -182, width: 292, height: 268, fill: "#fff", "fill-opacity": 0 }, star);
      ring(star, -144, -182, 292, 268);
      const thread = el("path", Object.assign({ d: "M0 -88 C-10 -112 -99 -84 -117 -139", fill: "none" }, line(2.5)), star);
      const pts = Array.from({ length: 10 }, (_, i) => { const a = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? R * 0.64 : R; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join(" L");
      const body = el("g", {}, star);
      el("path", Object.assign({ d: `M${pts} Z`, fill: LIL }, line()), body);
      ["old", "GUI", "plugin"].forEach((s, i) => txt(body, 0, -15 + i * 25, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 23, "font-weight": 700 }));
      const note = tag(star, 244, 50, YEL, ["needs an update"]);
      button(star, "Bounce the star on the lid", api.act);

      const pop = (s) => ob(seg(s, 0, 0.45));
      return (t, age) => {
        const b = ob(seg(t, 0.1, 0.8)), bo = seg(t, 0.1, 0.35);
        [box, frame].forEach((n) => { n.setAttribute("opacity", bo); n.setAttribute("transform", `translate(0 ${70 * (1 - b)})`); });
        drops.forEach((d) => {
          const s = t - d.at - 0.95, end = FLOOR - d.r - 1.5, F = 0.6;
          const y = s < 0 ? 152 - 6 * Math.sin(seg(s, -0.5, 0) * Math.PI) : s < F ? 152 + (end - 152) * Math.pow(s / F, 2) : end - hops(s - F, [[0.3, 16], [0.18, 5]]);
          d.n.forEach((n) => { tf(n, d.x, y, 0.5 + 0.5 * pop(t - d.at)); n.setAttribute("opacity", seg(t, d.at, d.at + 0.15)); });
        });
        const s = t - 5.3, F = 0.42, land = s - F, on = land > 0.9;
        const h = s < 0 ? 100 : land < 0 ? 100 * (1 - Math.pow(s / F, 2)) : hops(land, [[0.42, 46], [0.28, 16], [0.16, 5]]);
        const up = on ? hops(age - 0.08, [[0.46, 62], [0.32, 24], [0.18, 7]]) : 0;
        const sq = squash(land, 0.14) + (on ? squash(age, 0.1) + squash(age - 0.54, 0.12) : 0), k = 0.5 + 0.5 * pop(t - 4.5);
        const high = h + up;
        tf(star, SX, SY - high); star.setAttribute("opacity", seg(t, 4.5, 4.65));
        body.setAttribute("transform", `translate(0 ${R * 0.81 * (1 - k * (1 - 0.1 * sq))}) rotate(${swing(land, 7, Math.sin) + (on ? swing(age - 0.1, 7, Math.sin) : 0)}) scale(${k * (1 + 0.06 * sq)} ${k * (1 - 0.1 * sq)})`);
        shade.setAttribute("opacity", s < 0 ? 0 : cl(1 - high / 110));
        const n = ob(seg(t, 6.5, 7)), no = seg(t, 6.5, 6.65);
        tf(note, -112, -139 - 40 * (1 - n), 0.6 + 0.4 * n, -14 * (1 - n) + (on ? swing(age - 0.12, 9, Math.sin) : 0));
        note.setAttribute("opacity", no); thread.setAttribute("opacity", seg(t, 6.7, 6.95));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 3,
    build(svg) {
      const words = [txt(svg, 52, 206, "OpenCode 2.6", { "font-size": 62, "font-weight": 700 }), txt(svg, 54, 260, "Should you upgrade now?", { "font-size": 33, "font-weight": 600 }), txt(svg, 54, 308, "Checked 18 Dec 2026", { "font-family": MONO, "font-size": 21, "font-weight": 500, fill: MUTE })];
      el("ellipse", { cx: 644, cy: 320, rx: 136, ry: 17, fill: SOFT }, svg);
      const p = parcel(svg, 204, 164, YEL, ["2.6.4"], 1.15, 96);
      return (t) => {
        words.forEach((n, i) => { const k = oc(seg(t, 0.1 + i * 0.1, 0.7 + i * 0.1)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${24 * (1 - k)})`); });
        const s = t - 1; tf(p.g, 640, 318 - (s < 0 ? 520 * (1 - Math.pow(seg(t, 0.5, 1), 2)) : hops(s, [[0.36, 26], [0.2, 8]]))); p.tilt(swing(s * 1.6, 18, Math.sin));
      };
    },
  };

  /* ---- player: plays to the final frame, rests there, fades out and plays again ---- */
  const REST = 6, OUT = 0.6;
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    const stage = el("g", {}, svg);
    img.replaceWith(svg);
    let t = calm ? sc.dur : 0, age = 99, last = 0, raf = 0, seen = false;
    const post = (name) => window.posthog.capture(name, { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene });
    let draw = () => {};
    const frame = () => { draw(Math.min(t, sc.dur), age); stage.setAttribute("opacity", 1 - seg(t, sc.dur + REST, sc.dur + REST + OUT)); };
    const tick = (now) => {
      const dt = last ? Math.min(0.1, Math.max(0, (now - last) / 1000)) : 0; last = now; age += dt;
      if (!calm) { t += dt; if (t >= sc.dur + REST + OUT) t = 0; }
      frame();
      raf = seen && (!calm || age < 4) ? requestAnimationFrame(tick) : 0;
    };
    const run = () => { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(tick); };
    // the one interaction: from the rest it starts the rest again, so the move is never cut short
    const api = { act: () => { age = 0; t = Math.min(t, sc.dur); run(); } };
    draw = sc.build(stage, api);
    if (frozen) { draw(isNaN(fixed) ? sc.dur : fixed, 99); return; }
    new IntersectionObserver((es) => {
      seen = es[es.length - 1].isIntersecting;
      if (seen) { run(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; post("blog_scene_view"); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; post("blog_scene_interact"); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
