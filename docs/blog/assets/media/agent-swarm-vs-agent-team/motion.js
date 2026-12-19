/* Bright coded scenes for "Agent swarm or agent team?". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame.
   Corkboard palette: white stage, ink outlines, flat fills. No cast inside the scenes.

   TO ADD A SCENE: write SC.NAME = { dur, still, wide: [w, h], tall: [w, h], build(svg, api, L) { ...; return (t, now) => {} } }.
   - L is the layout: { W, H, tall }. Under 600px of figure width the tall layout is used, with larger type.
   - build draws everything once and returns the frame function. t is the loop time (or scroll progress 0..1
     for a scene with scroll: true, which draws steps: N, one per paragraph under it), now never wraps. Every attribute is set from t, so stills work.
   - api.seek(s) jumps the loop to second s. api.now() is the clock. api.poke() redraws after a tap. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1916", INK2 = "#44423C", INK3 = "#6B685F", LINE = "#D9D5CB", PAGE = "#F5F4EF";
  const YEL = "#FFC94F", SOFT = "#FFF3D2", BLUE = "#4F9FD9", PURP = "#9482D3", TEAL = "#3FB8C4", GREEN = "#4ADE80", PINK = "#E060A8", ORANGE = "#E0803A";
  const TB = "#E7F1FA", TP = "#FCE8F3", TG = "#E6F7EC", TL = "#ECE7F8", TO = "#FBE9DA";
  const SANS = '"Inter", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';

  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 22, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-weight": 700, "font-size": 15, "letter-spacing": 0.6 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const pop = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : ob(x));
  /* a thing shrunk to almost nothing is hidden too, so no browser draws it as a speck */
  const tf = (n, x, y, s = 1, r = 0) => {
    n.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${Math.max(0.0001, s).toFixed(4)})`);
    if (s < 0.02) n.setAttribute("visibility", "hidden"); else n.removeAttribute("visibility");
  };
  const op = (n, v) => { n.setAttribute("opacity", cl(v).toFixed(3)); n.setAttribute("display", v <= 0.001 ? "none" : "inline"); };
  /* text width without measuring, so a still renders the same in a browser and in Node */
  const tw = (s, size, bold = true, isMono = false) => String(s).length * size * (isMono ? 0.62 : bold ? 0.6 : 0.55);
  const fitSize = (s, size, room, bold = true, isMono = false) => Math.min(size, size * room / Math.max(1, tw(s, size, bold, isMono)));
  const rect = (g, x, y, w, h, fill, rx = 12, sw = 2.5) => el("rect", { x, y, width: w, height: h, rx, fill, stroke: INK, "stroke-width": sw }, g);
  const path = (g, d, stroke = INK, sw = 2.5, fill = "none") => el("path", { d, stroke, "stroke-width": sw, fill, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  const dot = (g, cx, cy, r, fill, sw = 2.5) => el("circle", { cx, cy, r, fill, stroke: INK, "stroke-width": sw }, g);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, x, y, w, h, rx = 14) => el("rect", { x, y, width: w, height: h, rx, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", class: "mg-ring" }, g);
  /* a pill shaped label; returns { g, bg, t, set(s, fill) } */
  const pill = (p, x, y, s, size, fill = "#fff", anchor = "middle", isMono = true) => {
    const g = el("g", {}, p);
    const bg = el("rect", { y: -size * 0.95, height: size * 1.7, rx: size * 0.85, fill, stroke: INK, "stroke-width": 2 }, g);
    const t = (isMono ? mono : txt)(g, 0, size * 0.36, "", { "font-size": size, "text-anchor": "middle" });
    const api = { g, bg, t, set(v, f) {
      t.textContent = v; const w = tw(v, size, true, isMono) + size * 1.4;
      bg.setAttribute("width", w); bg.setAttribute("x", anchor === "middle" ? -w / 2 : anchor === "start" ? 0 : -w);
      t.setAttribute("x", anchor === "middle" ? 0 : anchor === "start" ? w / 2 : -w / 2);
      if (f) bg.setAttribute("fill", f);
    } };
    api.set(s); tf(g, x, y); return api;
  };
  /* heading plus a muted hint; returns the y where the drawing can start */
  const head = (svg, L, s, hint) => {
    if (L.tall) {
      txt(svg, 30, 58, s, { "font-size": fitSize(s, 34, L.W - 60), "font-weight": 800 });
      if (hint) mono(svg, 30, 96, hint.toUpperCase(), { "font-size": 21, fill: INK3 });
      return hint ? 124 : 86;
    }
    txt(svg, 36, 56, s, { "font-size": fitSize(s, 28, hint ? L.W - 120 - tw(hint, 13, true, true) : L.W - 72), "font-weight": 800 });
    if (hint) mono(svg, L.W - 36, 54, hint.toUpperCase(), { "font-size": 13, fill: INK3, "text-anchor": "end" });
    return 84;
  };
  /* an in-picture toggle or choice button: rounded box, label, focus ring */
  const chip = (p, x, y, w, h, label, size, fn, aria) => {
    const g = el("g", {}, p); tf(g, x, y);
    ring(g, -5, -5, w + 10, h + 10, h / 2 + 5);
    const bg = rect(g, 0, 0, w, h, "#fff", h / 2, 2.5);
    const t = txt(g, w / 2, h / 2 + size * 0.36, label, { "font-size": fitSize(label, size, w - 20), "text-anchor": "middle", "font-weight": 700 });
    button(g, aria || label, fn);
    return { g, bg, t, set(on) { bg.setAttribute("fill", on ? YEL : "#fff"); g.setAttribute("aria-pressed", on ? "true" : "false"); } };
  };
  /* tiny deterministic noise */
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  /* role colours used across scenes */
  const ROLE = { lead: YEL, research: BLUE, write: PINK, review: PURP, ops: TEAL };

  const SC = {};

  /* ---------------------------------------------------------------- 0. title card */
  SC.hero = {
    w: 960, h: 540, dur: 1, still: 0,
    build(svg) {
      mono(svg, 64, 118, "A REPLY TO AI 10X IN 2027", { "font-size": 18, fill: INK3 });
      txt(svg, 58, 222, "Swarm", { "font-size": 100, "font-weight": 800 });
      txt(svg, 58, 326, "or team?", { "font-size": 100, "font-weight": 800 });
      el("rect", { x: 62, y: 350, width: 250, height: 14, rx: 7, fill: YEL }, svg);
      txt(svg, 62, 412, "Lasting roles, shared memory", { "font-size": 26, "font-weight": 500, fill: INK2 });
      txt(svg, 62, 448, "and a person who answers for it.", { "font-size": 26, "font-weight": 500, fill: INK2 });
      /* top right: a swarm, grey dots and crossing arrows */
      const cx = 640, cy = 150;
      el("circle", { cx, cy, r: 96, fill: PAGE, stroke: INK3, "stroke-width": 2, "stroke-dasharray": "5 7" }, svg);
      const P = [];
      for (let i = 0; i < 12; i++) { const a = i * 2.39996 + 0.6, r = 76 * Math.sqrt((i + 0.5) / 12); P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
      [[0, 7], [3, 9], [5, 1], [10, 2], [6, 11], [8, 4]].forEach(([a, b]) => path(svg, `M${P[a][0]} ${P[a][1]} Q${(P[a][0] + P[b][0]) / 2 + 26} ${(P[a][1] + P[b][1]) / 2 - 26} ${P[b][0]} ${P[b][1]}`, INK3, 2).setAttribute("stroke-dasharray", "4 5"));
      P.forEach(([x, y]) => dot(svg, x, y, 13, LINE, 2.5));
      mono(svg, cx, cy + 128, "SWARM", { "font-size": 16, "text-anchor": "middle", fill: INK3 });
      /* an arrow down to the team */
      path(svg, "M742 168 C 820 170, 860 200, 860 252", INK, 3);
      path(svg, "M848 240 L860 256 L872 240", INK, 3);
      /* bottom right: the same dots as a team */
      const lead = [790, 300], row = [[700, 404], [760, 404], [820, 404], [880, 404]];
      row.forEach(([x]) => path(svg, `M${lead[0]} ${lead[1] + 20} V${lead[1] + 48} H${x} V${row[0][1] - 18}`, INK, 2.5));
      dot(svg, lead[0], lead[1], 22, YEL);
      pill(svg, lead[0] + 56, lead[1] + 6, "LEAD", 12, YEL, "start");
      [BLUE, PINK, PURP, TEAL].forEach((f, i) => { dot(svg, row[i][0], row[i][1] - 4, 15, f); dot(svg, row[i][0], row[i][1], 15, f); });
      el("rect", { x: 670, y: 442, width: 240, height: 54, rx: 12, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, svg);
      mono(svg, 684, 474, "SHARED BOARD", { "font-size": 14, fill: INK2 });
      dot(svg, 888, 469, 16, GREEN); path(svg, "M881 469 l5 5 9 -10", INK, 3);
      return () => {};
    },
  };

  /* ---------------------------------------------------------------- 1. two gaps (scroll driven) */
  SC.gaps = {
    scroll: true, steps: 4, dur: 1, still: 1, wide: [800, 450], tall: [600, 640],
    build(svg, api, L) {
      const T = L.tall;
      const top = head(svg, L, "Two gaps open up", T ? "illustrative, not data" : "illustrative curves, not data");
      const B = T ? { x0: 56, x1: 352, yb: 590, yt: top + 40, lx: 366, fs: 22 } : { x0: 60, x1: 560, yb: 404, yt: top + 22, lx: 576, fs: 17 };
      const X = (u) => B.x0 + (B.x1 - B.x0) * u, Y = (v) => B.yb - (B.yb - B.yt) * v;
      const cap = (u) => (Math.exp(3.5 * u) - 1) / (Math.exp(3.5) - 1);
      const com = (u) => 0.05 + 0.4 * u;
      const dif = (u) => 0.02 + 0.2 * u;
      const UC = 0.7, UD = 0.42; // where capability passes communication, and diffusion
      const pts = (f, a = 0, b = 1) => { const o = []; for (let i = 0; i <= 90; i++) { const u = a + (b - a) * i / 90; o.push(`${X(u).toFixed(1)} ${Y(f(u)).toFixed(1)}`); } return o; };
      const line = (f) => "M" + pts(f).join(" L");
      const band = (f, g, a, b) => "M" + pts(f, a, b).join(" L") + " L" + pts(g, a, b).reverse().join(" L") + " Z";
      /* axes */
      const axes = el("g", {}, svg);
      path(axes, `M${B.x0} ${B.yt - 10} V${B.yb} H${B.x1 + 10}`, INK, 2.5);
      mono(axes, B.x1 + 6, B.yb + (T ? 34 : 26), "TIME", { "font-size": T ? 21 : 13, fill: INK3, "text-anchor": "end" });
      mono(axes, B.x0 - 8, B.yt - 18, "LEVEL", { "font-size": T ? 21 : 13, fill: INK3 });
      /* the two gaps, filled late */
      const gapU = el("path", { d: band(cap, com, UC, 1), fill: SOFT, stroke: "none" }, svg);
      const gapD = el("path", { d: band(com, dif, UC, 1), fill: "#FFE29A", stroke: "none" }, svg);
      /* the curves, revealed left to right through a clip */
      const id = "gapclip" + Math.round(Math.random() * 1e6);
      const cp = el("clipPath", { id }, el("defs", {}, svg));
      const clipR = el("rect", { x: B.x0 - 10, y: 0, width: 0, height: L.H }, cp);
      const curves = el("g", { "clip-path": `url(#${id})` }, svg);
      path(curves, line(dif), TEAL, T ? 6 : 5);
      path(curves, line(com), PURP, T ? 6 : 5);
      path(curves, line(cap), BLUE, T ? 7 : 6);
      /* end labels */
      const lab = (u, f, s, color, dy = 0) => {
        const g = el("g", {}, svg);
        dot(g, X(u), Y(f(u)), T ? 8 : 7, color, 2.5);
        txt(g, B.lx, Y(f(u)) + 6 + dy, s, { "font-size": B.fs + 1, "font-weight": 700 });
        return g;
      };
      const lCap = lab(1, cap, "Capability", BLUE, T ? 4 : 0);
      /* the two straight lines are named along their length, so the names stay when the brackets arrive */
      const along = (u, f, s, dy, color) => {
        const g = el("g", {}, svg);
        const a = Math.atan2(Y(f(u + 0.05)) - Y(f(u)), X(u + 0.05) - X(u)) * 180 / Math.PI;
        const n = txt(g, 0, 0, s, { "font-size": B.fs, "font-weight": 700, fill: color });
        n.setAttribute("transform", `translate(${X(u).toFixed(1)} ${(Y(f(u)) + dy).toFixed(1)}) rotate(${a.toFixed(1)})`);
        return g;
      };
      const lCom = along(T ? 0.08 : 0.1, com, "What we hear", -14, INK);
      /* under its line, and only where capability already runs above it, so no curve crosses the words */
      const lDif = along(T ? 0.47 : 0.44, dif, "What we use", T ? 30 : 26, INK);
      /* the crossing */
      const cross = el("g", {}, svg);
      const cx = X(UC), cy = Y(com(UC));
      el("circle", { cx, cy, r: T ? 13 : 11, fill: "#fff", stroke: INK, "stroke-width": 3 }, cross);
      path(cross, `M${cx - 16} ${cy - 18} L${cx - (T ? 50 : 70)} ${cy - (T ? 92 : 80)}`, INK, 2);
      const cLab = T ? ["Capability", "passes the talk"] : ["Capability passes", "what we hear about it"];
      cLab.forEach((s, i) => T
        ? txt(cross, B.x0 + 22, cy - 150 + i * (B.fs + 5), s, { "font-size": B.fs, "font-weight": 600 })
        : txt(cross, cx - 74, cy - 102 + i * (B.fs + 5), s, { "font-size": B.fs, "font-weight": 600, "text-anchor": "end" }));
      /* gap brackets and names */
      const br = (a, b, s1, s2) => {
        const g = el("g", {}, svg), x = B.x1 + 2, y1 = Y(a), y2 = Y(b);
        path(g, `M${x - 4} ${y1 + 2} q8 0 8 8 V${(y1 + y2) / 2 - 6} l6 6 -6 6 V${y2 - 10} q0 8 -8 8`, INK, 2.5);
        const ym = (y1 + y2) / 2;
        const r = el("g", {}, g);
        if (T) {
          const [a1, a2] = s1.split(" ");
          rect(r, x + 16, ym - B.fs - 12, L.W - x - 30, B.fs * 2 + 22, "#fff", 10, 2);
          txt(r, x + 27, ym - 3, a1, { "font-size": fitSize(a1, B.fs, L.W - x - 52), "font-weight": 800 });
          txt(r, x + 27, ym + B.fs + 1, a2, { "font-size": B.fs, "font-weight": 800 });
          return g;
        }
        const w = Math.max(tw(s1, B.fs, true), tw(s2, B.fs - 2, false)) + 22;
        rect(r, x + 18, ym - B.fs - 10, w, B.fs * 2 + 18, "#fff", 10, 2);
        txt(r, x + 29, ym - 2, s1, { "font-size": B.fs, "font-weight": 800 });
        txt(r, x + 29, ym + B.fs + 1, s2, { "font-size": B.fs - 2, "font-weight": 500, fill: INK2 });
        return g;
      };
      const bU = br(cap(1) - 0.02, com(1) + 0.02, "Understanding gap", "can do vs. we hear");
      const bD = br(com(1) - 0.01, dif(1) + 0.01, "Deployment gap", "we hear vs. we use");
      const showLabels = [lCap];
      const hint = mono(svg, (B.x0 + B.x1) / 2, (B.yt + B.yb) / 2, "SCROLL TO DRAW", { "font-size": T ? 22 : 15, "text-anchor": "middle", fill: INK3 });
      /* four steps, one for each paragraph under the picture; step n is drawn in full at p = (n + 1) / 4.
         1: the curves up to just before the crossing. 2: the crossing and the rest of the curves.
         3: the understanding gap. 4: the deployment gap. */
      const RC = UC - 0.06; // how far the curves draw in step 1, short of the crossing
      return (p) => {
        const s1 = seg(p, 0, 0.24), s2 = seg(p, 0.25, 0.48), s3 = seg(p, 0.5, 0.73), s4 = seg(p, 0.75, 0.98);
        op(axes, 0.35 + 0.65 * seg(p, 0, 0.04)); op(hint, 1 - seg(p, 0, 0.02));
        const r = p < 0.25 ? RC * io(s1) : RC + (1 - RC) * io(s2);
        clipR.setAttribute("width", (B.x1 - B.x0 + 20) * r);
        showLabels.forEach((g) => op(g, seg(r, 0.96, 1)));
        op(cross, seg(r, UC + 0.02, UC + 0.08));
        op(gapU, io(s3)); op(bU, seg(s3, 0.4, 1));
        op(gapD, io(s4)); op(bD, seg(s4, 0.4, 1));
        /* the brackets sit over the end labels, so the labels for the lines step aside */
        op(lCom, seg(r, 0.25, 0.32)); op(lDif, seg(r, 0.52, 0.6));
      };
    },
  };

  /* ---------------------------------------------------------------- 2. four calendars */
  const MEMOS = ["Agents can run a team", "Agents can check work", "Agents can close the books"];
  SC.calendars = {
    dur: 12, still: 10.6, wide: [800, 600], tall: [600, 880],
    build(svg, api, L) {
      const T = L.tall;
      let memo = 0;
      const top = head(svg, L, "One new skill, four calendars", "tap to send the next memo");
      const DESKS = [["Frontier labs", 0, "Now"], ["Bay Area AI", 6, "+6 months"], ["Rest of tech", 12, "+12 months"], ["Rest of world", 24, "+24 months, or more"]];
      /* the timeline: across the bottom when wide, down the left side when tall */
      const tl = el("g", {}, svg);
      const A0 = T ? top + 150 : 110, A1 = T ? 820 : 700, AX = T ? 64 : 536;
      const at = (m) => A0 + (A1 - A0) * m / 24;
      if (T) path(tl, `M${AX} ${A0 - 20} V${A1 + 26}`, INK, 3); else path(tl, `M${A0 - 30} ${AX} H${A1 + 40}`, INK, 3);
      [0, 6, 12, 18, 24].forEach((m) => {
        const p = at(m);
        if (T) { path(tl, `M${AX - 9} ${p} H${AX + 9}`, INK, 3); mono(tl, AX - 14, p + 7, String(m), { "font-size": 21, "text-anchor": "end", fill: INK3 }); }
        else { path(tl, `M${p} ${AX - 9} V${AX + 9}`, INK, 3); mono(tl, p, AX + 34, m === 0 ? "MONTH 0" : String(m), { "font-size": 14, "text-anchor": "middle", fill: INK3 }); }
      });
      if (!T) mono(tl, (at(12) + at(24)) / 2, AX - 18, "A YEAR OR MORE", { "font-size": 13, "text-anchor": "middle", fill: INK2 });
      /* on a phone the desk label "+24 months, or more" says it, so the rotated label is left out */
      /* the stretch of a year or more, dashed */
      el("path", { d: T ? `M${AX} ${at(12)} V${at(24)}` : `M${at(12)} ${AX} H${at(24)}`, stroke: YEL, "stroke-width": 9, "stroke-linecap": "round", "stroke-dasharray": "2 14" }, tl);
      const now = el("g", {}, svg);
      if (T) { el("path", { d: "M-26 -14 L-6 0 L-26 14 Z", fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, now); }
      else { el("path", { d: "M-14 -30 L0 -10 L14 -30 Z", fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, now); }
      /* four desks */
      const desks = DESKS.map(([name, m, lag], i) => {
        const g = el("g", {}, svg);
        const x = T ? 96 : at(m) + (i === 3 ? -40 : 0), y = T ? at(m) : 344;
        tf(g, x, y);
        /* wall calendar */
        const cal = el("g", {}, g); tf(cal, T ? 0 : -54, T ? -46 : -190, T ? 0.9 : 1);
        const page = rect(cal, 0, 0, 108, 96, "#fff", 10);
        const band = el("rect", { x: 1.25, y: 1.25, width: 105.5, height: 26, rx: 9, fill: LINE }, cal);
        [24, 54, 84].forEach((cx) => dot(cal, cx, 0, 5, "#fff", 2));
        const mo = txt(cal, 54, 74, m === 0 ? "0" : "+" + m, { "font-size": 34, "font-weight": 800, "text-anchor": "middle" });
        if (!T) mono(cal, 54, 20, "MONTH", { "font-size": 11, "text-anchor": "middle", fill: INK2 }); /* too small to read on a phone, so left out there */
        /* desk with a lamp */
        const desk = el("g", {}, g); tf(desk, T ? 112 : -62, T ? -44 : -60, T ? 0.8 : 1);
        const glow = el("path", { d: "M92 -6 L64 64 H128 Z", fill: YEL, opacity: 0 }, desk);
        rect(desk, 0, 62, 124, 18, "#fff", 6);
        path(desk, "M10 80 V112 M114 80 V112", INK, 3);
        path(desk, "M100 62 V30 L84 4", INK, 3);
        const shade = el("path", { d: "M74 -2 L96 -14 L104 0 Z", fill: LINE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, desk);
        const note = el("g", {}, desk); tf(note, 40, 46);
        el("rect", { x: -26, y: -20, width: 52, height: 38, rx: 3, fill: YEL, stroke: INK, "stroke-width": 2 }, note);
        path(note, "M-16 -6 H16 M-16 4 H8", INK, 2);
        /* names */
        const nm = T ? txt(g, 236, -2, name, { "font-size": 26, "font-weight": 800 }) : txt(g, 0, 90, name, { "font-size": 19, "font-weight": 800, "text-anchor": "middle" });
        const lg = T ? mono(g, 236, 32, lag.toUpperCase(), { "font-size": 21, fill: INK2 }) : mono(g, 0, 116, lag.toUpperCase(), { "font-size": i === 3 ? 11.5 : 12.5, fill: INK2, "text-anchor": "middle" });
        return { g, m, band, glow, shade, note, nm, lg };
      });
      /* the memo in words, under the heading */
      const strip = el("g", {}, svg);
      const sb = el("rect", { height: T ? 46 : 40, rx: T ? 23 : 20, fill: SOFT, stroke: INK, "stroke-width": 2 }, strip);
      const st = txt(strip, 0, T ? 31 : 27, "", { "font-size": T ? 22 : 18, "font-weight": 700 });
      tf(strip, T ? 30 : 36, T ? top + 8 : top + 8);
      /* the tap area covers the whole picture and is drawn last, so a tap anywhere reaches it */
      const hit = el("g", {}, svg);
      ring(hit, 6, 6, L.W - 12, L.H - 12, 22);
      el("rect", { x: 0, y: 0, width: L.W, height: L.H, fill: "#fff", "fill-opacity": 0 }, hit);
      button(hit, "Send the next memo", () => { memo = (memo + 1) % MEMOS.length; api.seek(0); });
      return (t) => {
        const label = "Memo: " + MEMOS[memo];
        st.textContent = label; st.setAttribute("x", 16); sb.setAttribute("width", tw(label, T ? 22 : 18, true) + 30);
        const month = lerp(-2, 26, cl((t - 0.6) / 8.6));
        const p = at(cl(month, -1, 25.5));
        if (T) tf(now, AX, p); else tf(now, p, AX);
        op(now, seg(t, 0.2, 0.6) * (1 - seg(t, 11.3, 11.8)));
        desks.forEach((d) => {
          const arrive = 0.6 + 8.6 * (d.m + 2) / 28;
          const k = seg(t, arrive, arrive + 0.5);
          const gone = seg(t, 11.3, 11.8);
          tf(d.note, 40, 46 - 40 * (1 - pop(k)), pop(k) * (1 - gone) + 0.0001);
          op(d.glow, 0.55 * k * (1 - gone));
          d.shade.setAttribute("fill", k > 0.2 && gone < 0.5 ? YEL : LINE);
          d.band.setAttribute("fill", k > 0.2 && gone < 0.5 ? YEL : LINE);
          op(d.nm, 0.45 + 0.55 * k); op(d.lg, 0.45 + 0.55 * k);
        });
      };
    },
  };

  /* ---------------------------------------------------------------- 3. powers of ten */
  SC.powers = {
    dur: 15, still: 2.6, wide: [800, 600], tall: [600, 880],
    build(svg, api, L) {
      const T = L.tall;
      const top = head(svg, L, "99%, 1% and 0.0001%", "tap to zoom out");
      const S = T ? 460 : 420, GX = T ? (L.W - S) / 2 : 44, GY = T ? top + 16 : top + 40, C = S / 10;
      const AR = 3, AC = 6; // the cell we zoom around
      const defs = el("defs", {}, svg);
      const uid = Math.round(Math.random() * 1e6);
      /* pattern: one block of 100 seats, one of them lit (the 1%) */
      const p1 = el("pattern", { id: "pw1" + uid, width: C, height: C, patternUnits: "userSpaceOnUse" }, defs);
      el("rect", { width: C, height: C, fill: TB }, p1);
      for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) if (!(r === AR && c === AC)) el("rect", { x: c * C / 10 + C * 0.02, y: r * C / 10 + C * 0.02, width: C * 0.06, height: C * 0.06, rx: 0.6, fill: "#BBD7EE" }, p1);
      /* the lit seat is drawn larger and with an ink edge, so it still reads when 10,000 seats are on screen */
      el("rect", { x: AC * C / 10 - C * 0.035, y: AR * C / 10 - C * 0.035, width: C * 0.17, height: C * 0.17, rx: C * 0.03, fill: YEL, stroke: INK, "stroke-width": C * 0.02 }, p1);
      /* pattern: one block of 10,000, a hundred lit */
      const p2 = el("pattern", { id: "pw2" + uid, width: C, height: C, patternUnits: "userSpaceOnUse" }, defs);
      el("rect", { width: C, height: C, fill: TB }, p2);
      for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) el("rect", { x: c * C / 10 + C * 0.015, y: r * C / 10 + C * 0.015, width: C * 0.07, height: C * 0.07, fill: "#CFE2F2" }, p2);
      for (let i = 0; i < 18; i++) el("rect", { x: Math.floor(rnd(i) * 10) * C / 10 + C * 0.01, y: Math.floor(rnd(i + 9) * 10) * C / 10 + C * 0.01, width: C * 0.08, height: C * 0.08, fill: YEL }, p2);
      const frame = el("g", {}, svg);
      const clipId = "pwc" + uid;
      el("rect", { x: GX, y: GY, width: S, height: S }, el("clipPath", { id: clipId }, defs));
      const world = el("g", { "clip-path": `url(#${clipId})` }, svg);
      el("rect", { x: GX, y: GY, width: S, height: S, fill: "#fff" }, world);
      /* level 0: 100 seats drawn in full */
      const g0 = el("g", {}, world);
      for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) {
        const lit = r === AR && c === AC, x = GX + c * C, y = GY + r * C;
        el("rect", { x: x + C * 0.12, y: y + C * 0.12, width: C * 0.76, height: C * 0.76, rx: C * 0.16, fill: lit ? YEL : TB, stroke: lit ? INK : "#9CC3E4", "stroke-width": lit ? 2.5 : 1.5 }, g0);
        if (lit) { [[-0.18, -0.12], [0.18, -0.12], [0, 0.18]].forEach(([dx, dy]) => el("circle", { cx: x + C / 2 + dx * C, cy: y + C / 2 + dy * C, r: C * 0.09, fill: "#fff", stroke: INK, "stroke-width": 1.5 }, g0)); }
        else el("path", { d: `M${x + C * 0.32} ${y + C * 0.36} h${C * 0.36} v${C * 0.2} h-${C * 0.2} l-${C * 0.1} ${C * 0.1} v-${C * 0.1} h-${C * 0.06} z`, fill: "#fff", stroke: "#7FAFD6", "stroke-width": 1.2 }, g0);
      }
      /* level 1 and 2: blocks drawn with patterns */
      const block = (fill, special) => {
        const g = el("g", {}, world);
        for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) {
          el("rect", { x: GX + c * C, y: GY + r * C, width: C, height: C, fill: `url(#${fill})`, stroke: "#fff", "stroke-width": 1.5 }, g);
        }
        if (special) {
          const [r, c] = special;
          el("rect", { x: GX + c * C + C * 0.58, y: GY + r * C + C * 0.3, width: C * 0.12, height: C * 0.12, fill: PURP, stroke: INK, "stroke-width": 1 }, g);
        }
        return g;
      };
      const g1 = block("pw1" + uid), g2 = block("pw2" + uid, [7, 2]);
      el("rect", { x: GX, y: GY, width: S, height: S, rx: 4, fill: "none", stroke: INK, "stroke-width": 3 }, frame);
      svg.appendChild(frame);
      /* a callout ring for the one seat in a million */
      const sx = GX + 2 * C + C * 0.64, sy = GY + 7 * C + C * 0.36;
      const callout = el("g", {}, svg);
      el("circle", { cx: 0, cy: 0, r: 22, fill: "none", stroke: PURP, "stroke-width": 5 }, callout);
      el("circle", { cx: 0, cy: 0, r: 22, fill: "none", stroke: INK, "stroke-width": 1.5 }, callout);
      /* the side panel (below when tall) */
      const P = T ? { x: 30, y: GY + S + 56, lh: 30, fs: 24, big: 46 } : { x: GX + S + 34, y: GY + 30, lh: 26, fs: 19, big: 44 };
      const LEVELS = [
        ["100 people", [["99 chat with AI", TB], ["1 works AI native", YEL]]],
        ["10,000 people", [["100 work AI native", YEL], ["the rest chat", "#BBD7EE"]]], /* the colour the tiny seats show at this zoom */
        ["1,000,000 people", [["10,000 work AI native", YEL], ["1 works at a frontier lab", PURP], ["with early model access", null]]],
      ];
      const EACH = ["ONE SQUARE: 1 PERSON", "ONE SQUARE: 100 PEOPLE", "ONE SQUARE: 10,000 PEOPLE"];
      const panels = LEVELS.map(([big, rows], lv) => {
        const g = el("g", {}, svg); tf(g, P.x, P.y);
        /* what one square stands for, low in the panel, so the side never stands empty */
        const ey = T ? L.H - 26 - P.y : S - 52;
        mono(g, 0, ey, EACH[lv], { "font-size": T ? 21 : 13, fill: INK2 });
        mono(g, 0, 0, "ZOOM", { "font-size": T ? 21 : 13, fill: INK3 });
        txt(g, 0, P.big - 4, big, { "font-size": fitSize(big, T ? 40 : 34, T ? L.W - 60 : L.W - P.x - 24), "font-weight": 800 });
        rows.forEach(([s, f], i) => {
          const y = P.big + 30 + i * (P.lh + 12) - (f ? 0 : 12);
          if (f) el("rect", { x: 0, y: y - P.fs + 2, width: P.fs, height: P.fs, rx: 5, fill: f, stroke: INK, "stroke-width": 2 }, g);
          txt(g, f ? P.fs + 12 : P.fs + 12, y, s, { "font-size": fitSize(s, P.fs, (T ? L.W - 60 : L.W - P.x - 30) - P.fs - 12), "font-weight": f ? 600 : 500, fill: f ? INK : INK2 });
        });
        return g;
      });
      const dots = el("g", {}, svg);
      const pips = [0, 1, 2].map((i) => dot(dots, (T ? L.W / 2 - 30 : P.x + 8) + i * 30, T ? GY + S + 26 : GY + S - 6, 8, "#fff", 2));
      /* the tap area covers the whole picture and is appended last in the frame below, so a tap anywhere reaches it */
      const hit = el("g", {}, svg);
      ring(hit, 6, 6, L.W - 12, L.H - 12, 22);
      el("rect", { x: 0, y: 0, width: L.W, height: L.H, fill: "#fff", "fill-opacity": 0 }, hit);
      const STOP = [0, 5, 10];
      let lastT = 0;
      button(hit, "Zoom out one step", () => { const lv = Math.floor(lastT / 5) % 3; api.seek(STOP[(lv + 1) % 3] + 0.01); });
      /* zoom around the fixed point that maps the grid onto its anchor cell */
      const fx = (GX + AC * C - 0.1 * GX) / 0.9, fy = (GY + AR * C - 0.1 * GY) / 0.9;
      const place = (g, s) => g.setAttribute("transform", `translate(${(fx * (1 - s)).toFixed(2)} ${(fy * (1 - s)).toFixed(2)}) scale(${s.toFixed(5)})`);
      return (t) => {
        lastT = t;
        const lv = Math.floor(t / 5) % 3, u = t - lv * 5;
        const z = io(seg(u, 3.4, 5)); // zoom out to the next level during the last part of each stop
        const next = (lv + 1) % 3;
        /* level lv shrinks by ten; level next arrives from ten times too big */
        const s = Math.pow(10, -z);
        [g0, g1, g2].forEach((g) => op(g, 0));
        const show = (i, scale, o) => { place([g0, g1, g2][i], scale); op([g0, g1, g2][i], o); };
        if (next === 0) { show(lv, 1, 1 - z); show(0, 1, z); }
        else { show(lv, s, 1); show(next, s * 10, seg(z, 0.15, 0.6)); }
        if (lv === 2 && next === 0) { show(2, 1, 1 - z); }
        panels.forEach((g, i) => op(g, i === lv ? 1 - seg(u, 4.55, 4.75) : i === next ? seg(u, 4.75, 4.95) : 0));
        pips.forEach((pp, i) => pp.setAttribute("fill", i === (z > 0.6 ? next : lv) ? YEL : "#fff"));
        const sp = lv === 2 ? 1 - seg(u, 3.4, 3.8) : next === 2 ? seg(u, 4.6, 5) : 0;
        op(callout, sp); tf(callout, sx, sy, 1 + 0.12 * Math.sin(t * 5));
      };
    },
  };

  /* ---------------------------------------------------------------- 4. rewire the factory */
  SC.factory = {
    dur: 12, still: 9.5, wide: [800, 600], tall: [600, 780],
    build(svg, api, L) {
      const T = L.tall;
      let pin = null, pinAt = -9, from = 0;
      const top = head(svg, L, "Rewire the work, not just the power", null);
      const tg = el("g", {}, svg);
      const bw = T ? 150 : 98, bh = T ? 88 : 38; /* 88 units is 44px on a 375px phone, a full finger */
      const bx = T ? 30 : L.W - 36 - bw * 2 - 8, by = T ? top - 4 : 24;
      const bBefore = chip(tg, bx, by, bw, bh, "Before", T ? 25 : 17, () => setPin(0), "Show before");
      const bAfter = chip(tg, bx + bw + 12, by, bw, bh, "After", T ? 25 : 17, () => setPin(1), "Show after");
      const F = el("g", {}, svg); /* the factory */
      const fy = T ? top + 108 : top + 4;
      tf(F, T ? 0 : 0, fy);
      const fw = L.W;
      mono(F, T ? 30 : 36, 18, "A FACTORY, 1900 TO 1930", { "font-size": T ? 21 : 13, fill: INK3 });
      /* floor */
      path(F, `M${T ? 24 : 30} 222 H${fw - (T ? 24 : 30)}`, INK, 3);
      /* the old way: one engine, one line shaft, belts */
      const old = el("g", {}, F);
      const eng = el("g", {}, old); tf(eng, T ? 34 : 44, 82);
      rect(eng, 0, 30, 84, 110, LINE, 10);
      rect(eng, 52, -14, 20, 46, LINE, 4);
      const fly = el("g", {}, eng); tf(fly, 42, 82);
      dot(fly, 0, 0, 30, "#fff"); path(fly, "M-26 0 H26 M0 -26 V26", INK, 3);
      mono(old, T ? 76 : 86, T ? 252 : 246, "ONE ENGINE", { "font-size": T ? 21 : 12, "text-anchor": "middle", fill: INK2 }).setAttribute("x", T ? 34 : 44);
      old.lastChild.setAttribute("text-anchor", "start");
      const shaftY = 56;
      path(old, `M${T ? 76 : 86} 112 V${shaftY} H${fw - (T ? 34 : 40)}`, INK, 7);
      const MX = T ? [190, 300, 410, 520] : [240, 370, 500, 630];
      const belts = MX.map((x) => {
        const g = el("g", {}, old);
        dot(g, x, shaftY, 14, "#fff");
        const b = el("path", { d: `M${x - 14} ${shaftY} L${x - 12} 150 M${x + 14} ${shaftY} L${x + 12} 150`, stroke: INK2, "stroke-width": 3, "stroke-dasharray": "9 7", fill: "none" }, g);
        return b;
      });
      mono(old, fw - (T ? 34 : 40), shaftY - 20, "LINE SHAFT", { "font-size": T ? 21 : 12, "text-anchor": "end", fill: INK2 });
      /* the new way: a motor on every machine, and a flow line for the work */
      const flow = el("g", {}, F);
      const FL = T ? "M120 196 H540" : "M150 196 H700";
      path(flow, FL, YEL, 12);
      path(flow, FL, INK, 2).setAttribute("stroke-dasharray", "2 16");
      mono(flow, T ? 570 : 700, T ? 252 : 246, T ? "A MOTOR ON EACH MACHINE" : "A MOTOR EACH, LAID OUT FOR THE WORK", { "font-size": T ? 21 : 12, "text-anchor": "end", fill: INK2 });
      const parts = [0, 1, 2].map(() => { const g = el("g", {}, flow); rect(g, -10, -10, 20, 20, PINK, 4, 2); return g; });
      const NX = T ? [150, 270, 390, 510] : [200, 360, 520, 680];
      /* where the shaft was: the steps of the work, in the order the machines now stand */
      const SY = T ? 92 : 88;
      ["CUT", "SHAPE", "FIT", "PACK"].forEach((w, i) => {
        pill(flow, NX[i], SY, w, T ? 21 : 15, SOFT);
        if (i < 3) { const a = (NX[i] + NX[i + 1]) / 2, c = SY - (T ? 2 : 1); path(flow, `M${a - 4} ${c - 7} l8 7 -8 7`, INK, 2.5); }
      });
      const machines = MX.map((x, i) => {
        const g = el("g", {}, F);
        rect(g, -36, 0, 72, 64, [TB, TP, TG, TL][i], 10);
        const w = el("g", {}, g); tf(w, 0, 0);
        dot(w, 0, 0, 12, "#fff"); path(w, "M-9 0 H9", INK, 2.5);
        el("rect", { x: -22, y: 18, width: 44, height: 10, rx: 5, fill: "#fff", stroke: INK, "stroke-width": 2 }, g);
        const motor = el("g", {}, g); tf(motor, 30, 8);
        dot(motor, 0, 0, 15, YEL);
        path(motor, "M2 -9 L-4 1 H3 L-2 10", INK, 2.5);
        return { g, w, motor, x0: x, x1: NX[i] };
      });
      /* the company: the old chart with a chat box bolted on, and a team built around agents */
      const Cy = T ? fy + 300 : 384;
      const Co = el("g", {}, svg); if (T) tf(Co, 0, Cy); else tf(Co, 40, Cy, 0.9);
      mono(Co, T ? 30 : -4, T ? 0 : -6, "A COMPANY, NOW", { "font-size": T ? 21 : 13, fill: INK3 });
      const cBefore = el("g", {}, Co), cAfter = el("g", {}, Co);
      const mid = L.W / 2;
      /* before */
      const box = (g, x, y, w, h, s, f = "#fff", size = T ? 21 : 15) => { rect(g, x - w / 2, y, w, h, f, 10); txt(g, x, y + h / 2 + size * 0.36, s, { "font-size": fitSize(s, size, w - 14), "text-anchor": "middle", "font-weight": 700 }); };
      const dW = T ? 150 : 130, dX = T ? [mid - 170, mid, mid + 170] : [mid - 180, mid, mid + 180];
      box(cBefore, mid, 22, 150, 40, "Boss");
      path(cBefore, `M${mid} 62 V82 M${dX[0]} 82 H${dX[2]} M${dX[0]} 82 V96 M${mid} 82 V96 M${dX[2]} 82 V96`, INK, 2.5);
      ["Sales", "Ops", "Finance"].forEach((s, i) => {
        box(cBefore, dX[i], 96, dW, 40, s, PAGE);
        for (let j = 0; j < 3; j++) el("rect", { x: dX[i] - 42 + j * 30, y: 150, width: 24, height: 24, rx: 7, fill: LINE, stroke: INK, "stroke-width": 2 }, cBefore);
      });
      const bolt = el("g", {}, cBefore);
      if (T) { /* on a phone the chat box hangs under the department, where there is room for large type */
        rect(bolt, dX[2] - 40, 186, 80, 36, YEL, 8);
        mono(bolt, dX[2], 211, "CHAT", { "font-size": 21, "text-anchor": "middle" });
        path(bolt, `M${dX[2]} 176 V186`, INK, 2).setAttribute("stroke-dasharray", "3 4");
      } else {
        rect(bolt, dX[2] + dW / 2 - 10, 150, 62, 30, YEL, 8);
        mono(bolt, dX[2] + dW / 2 + 21, 170, "CHAT", { "font-size": 12, "text-anchor": "middle" });
        path(bolt, `M${dX[2] + 46} 162 H${dX[2] + dW / 2 - 10}`, INK, 2).setAttribute("stroke-dasharray", "3 4");
      }
      txt(cBefore, mid, T ? 256 : 218, "AI added to the old chart", { "font-size": T ? 22 : 18, "font-weight": 600, fill: INK2, "text-anchor": "middle" });
      /* after */
      box(cAfter, mid, 22, 170, 40, "Lead agent", YEL);
      const R = [["Research", BLUE], ["Write", PINK], ["Review", PURP], ["Ops", TEAL]];
      const rX = R.map((_, i) => mid + (i - 1.5) * (T ? 130 : 140));
      path(cAfter, `M${mid} 62 V78 M${rX[0]} 78 H${rX[3]} ` + rX.map((x) => `M${x} 78 V94`).join(" "), INK, 2.5);
      R.forEach(([s, f], i) => { dot(cAfter, rX[i], 112, 17, f); txt(cAfter, rX[i], T ? 156 : 154, s, { "font-size": T ? 21 : 15, "text-anchor": "middle", "font-weight": 700 }); });
      rect(cAfter, rX[0] - (T ? 60 : 50), T ? 168 : 168, rX[3] - rX[0] + (T ? 120 : 100), T ? 34 : 26, SOFT, T ? 17 : 13, 2);
      mono(cAfter, mid, T ? 192 : 186, T ? "SHARED BOARD, MEMORY" : "SHARED BOARD AND MEMORY", { "font-size": T ? 21 : 12, "text-anchor": "middle" });
      const you = el("g", {}, cAfter);
      dot(you, rX[3] + 82, 112, 17, GREEN); path(you, `M${rX[3] + 75} 112 l5 5 9 -10`, INK, 3);
      mono(you, rX[3] + 82, T ? 156 : 154, "YOU", { "font-size": T ? 21 : 12, "text-anchor": "middle" });
      if (T) tf(you, mid + 150 - (rX[3] + 82), -88);
      txt(cAfter, mid, T ? 256 : 218, "Work rebuilt around agents", { "font-size": T ? 22 : 18, "font-weight": 600, fill: INK2, "text-anchor": "middle" });
      svg.appendChild(tg); /* the buttons are drawn last, so nothing covers them */
      let lastK = 0;
      function setPin(v) { from = lastK; pin = v; pinAt = api.now(); api.poke(); }
      return (t, now) => {
        const auto = io(seg(t, 4.6, 6.2)) * (1 - io(seg(t, 10.8, 12)));
        const k = pin === null ? auto : lerp(from, pin, io(seg(now - pinAt, 0, 1.1)));
        lastK = k;
        const on = pin === null ? k >= 0.5 : pin === 1; /* a click lights its button at once, then the move runs */
        bBefore.set(!on); bAfter.set(on);
        op(old, 1 - seg(k, 0, 0.55)); op(flow, seg(k, 0.45, 1));
        belts.forEach((b) => b.setAttribute("stroke-dashoffset", (-t * 30).toFixed(1)));
        machines.forEach((m, i) => {
          const x = lerp(m.x0, m.x1, io(k));
          tf(m.g, x, 136 - 22 * Math.sin(Math.PI * k) * (i % 2 ? 1 : 0.6));
          tf(m.w, 0, 0, 1, (k < 0.5 ? t * 200 : t * 260 + i * 40) % 360);
          tf(m.motor, 30, 8, pop(seg(k, 0.35 + i * 0.1, 0.65 + i * 0.1)));
        });
        parts.forEach((p, i) => {
          const u = ((t * 0.16 + i / 3) % 1);
          const a = T ? 120 : 150, b = T ? 540 : 700;
          tf(p, lerp(a, b, u), 196, 1, u * 180);
        });
        op(cBefore, 1 - seg(k, 0.25, 0.6)); op(cAfter, seg(k, 0.4, 0.8));
        tf(cAfter, 0, 14 * (1 - oc(seg(k, 0.4, 0.9))));
      };
    },
  };

  /* ---------------------------------------------------------------- 5. swarm or team */
  SC.swarm = {
    dur: 16, still: 13.2, wide: [800, 600], tall: [600, 862],
    build(svg, api, L) {
      const T = L.tall;
      let pin = null, pinAt = -9, from = 0;
      const top = head(svg, L, "The same 12 agents", null);
      const tg = el("g", {}, svg);
      const bw = T ? 150 : 98, bh = T ? 88 : 38; /* 88 units is 44px on a 375px phone, a full finger */
      const bx = T ? 30 : L.W - 36 - bw * 2 - 8, by = T ? top - 4 : 24;
      const bS = chip(tg, bx, by, bw, bh, "Swarm", T ? 25 : 17, () => setPin(0), "Show a loose swarm, with no coordinator");
      const bT = chip(tg, bx + bw + 12, by, bw, bh, "Team", T ? 25 : 17, () => setPin(1), "Show the team");
      const ROLES = ["lead", "research", "research", "research", "write", "write", "write", "review", "review", "ops", "ops", "ops"];
      /* seats for the team */
      const Y0 = T ? top + 170 : top + 40;
      const lead = T ? [L.W / 2, Y0] : [300, Y0 + 10];
      const colX = T ? [138, 258, 378, 498] : [132, 272, 412, 552];
      const colRole = ["research", "write", "review", "ops"];
      const seatY = T ? Y0 + 150 : Y0 + 130;
      const DY = T ? 52 : 48;
      const seats = [];
      const n = { research: 0, write: 0, review: 0, ops: 0 };
      ROLES.forEach((r) => {
        if (r === "lead") { seats.push(lead); return; }
        const c = colRole.indexOf(r), j = n[r]++;
        seats.push([colX[c], seatY + j * DY]);
      });
      /* team furniture: the routing line, links from the lead, role badges, the board and the gate */
      const team = el("g", {}, svg);
      const route = el("path", { stroke: YEL, "stroke-width": 9, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, team);
      const elbow = (x) => `M${lead[0]} ${lead[1] + 28} V${lead[1] + (T ? 70 : 62)} H${x} V${seatY - 26}`;
      colX.forEach((x) => path(team, elbow(x), INK, 2.5));
      pill(team, lead[0], lead[1] - (T ? 50 : 44), "LEAD", T ? 21 : 13, YEL);
      colRole.forEach((r, i) => pill(team, colX[i], seatY + 3 * DY - (T ? 6 : 12), r.toUpperCase(), T ? 21 : 12, "#fff"));
      /* the shared board */
      const BX = T ? 30 : 36, BY = T ? seatY + 196 : seatY + 176, BW = T ? L.W - 60 - 136 : 560, BH = T ? 158 : 120;
      rect(team, BX, BY, BW, BH, SOFT, 14);
      mono(team, BX + 14, BY + (T ? 28 : 24), "SHARED BOARD", { "font-size": T ? 21 : 12, fill: INK2 });
      const colW = (BW - 28) / 3, colC = (i) => BX + 14 + i * colW + colW / 2;
      ["TO DO", "DOING", "DONE"].forEach((s, i) => mono(team, colC(i), BY + (T ? 60 : 46), s, { "font-size": T ? 21 : 12, "text-anchor": "middle", fill: INK3 }));
      const CW = T ? Math.min(100, colW - 12) : 96;
      const cards = [BLUE, PINK, PURP, TEAL].map((f) => { const g = el("g", {}, team); rect(g, -CW / 2, -13, CW, 26, "#fff", 6, 2); el("rect", { x: -CW / 2 + 10, y: -4, width: CW * 0.5, height: 8, rx: 4, fill: f }, g); return g; });
      /* the gate: a person approves what leaves */
      const gate = el("g", {}, team);
      const GX = T ? BX + BW + 68 : 700, GY = T ? BY + 64 : seatY + 30;
      rect(gate, GX - 52, GY - 56, 104, 128, "#fff", 14);
      const gDot = dot(gate, GX, GY - 14, 22, GREEN);
      path(gate, `M${GX - 9} ${GY - 14} l6 6 12 -13`, INK, 3.5);
      mono(gate, GX, GY + (T ? 32 : 30), "YOU", { "font-size": T ? 21 : 13, "text-anchor": "middle" });
      if (!T) mono(gate, GX, GY + 52, "APPROVE", { "font-size": 12, "text-anchor": "middle", fill: INK2 }); /* no room for it at a size a phone can read */
      const ship = el("g", {}, team); if (T) { rect(ship, -40, -17, 80, 34, GREEN, 8, 2); mono(ship, 0, 7, "SHIP", { "font-size": 21, "text-anchor": "middle" }); } else { rect(ship, -30, -12, 60, 24, GREEN, 6, 2); mono(ship, 0, 5, "SHIP", { "font-size": 12, "text-anchor": "middle" }); }
      /* swarm clutter: crossing arrows, a task done twice, a question nobody owns */
      const mess = el("g", {}, svg);
      const arrows = [];
      for (let i = 0; i < 9; i++) arrows.push(el("path", { stroke: INK3, "stroke-width": 2, fill: "none", "stroke-dasharray": "5 6" }, mess));
      const dup = [0, 1].map(() => { const g = el("g", {}, mess); const w = T ? 136 : 100, h = T ? 40 : 32; rect(g, -w / 2, -h / 2, w, h, "#fff", 7, 2); txt(g, 0, T ? 7 : 6, "Same task", { "font-size": T ? 21 : 14, "text-anchor": "middle", "font-weight": 700 }); return g; });
      const dupTag = pill(mess, 0, 0, "DONE TWICE", T ? 21 : 12, TO);
      const who = el("g", {}, mess);
      rect(who, -92, -24, 184, 48, "#fff", 24, 2.5);
      txt(who, 0, 8, "Who signs off?", { "font-size": T ? 21 : 18, "text-anchor": "middle", "font-weight": 800 });
      tf(who, T ? L.W / 2 : 668, T ? L.H - 132 : top + 60);
      /* the agents */
      const agents = ROLES.map((r, i) => {
        const g = el("g", {}, svg);
        const c = dot(g, 0, 0, T ? 19 : 17, LINE, 2.5);
        el("circle", { cx: -5, cy: -3, r: 2.6, fill: INK }, g); el("circle", { cx: 5, cy: -3, r: 2.6, fill: INK }, g);
        return { g, c, r, i };
      });
      svg.appendChild(mess); /* the swarm labels sit above the dots, so the dots never hide them */
      const capA = txt(svg, T ? 30 : 36, T ? L.H - 56 : L.H - 22, "", { "font-size": T ? 22 : 17, "font-weight": 600, fill: INK2 });
      const capB = txt(svg, T ? 30 : 36, L.H - 26, "", { "font-size": T ? 22 : 17, "font-weight": 600, fill: INK2 });
      svg.appendChild(tg); /* the buttons are drawn last, so nothing covers them */
      let lastK = 0;
      function setPin(v) { from = lastK; pin = v; pinAt = api.now(); api.poke(); }
      const bound = T ? { x0: 60, x1: L.W - 60, y0: top + 90, y1: L.H - 190 } : { x0: 60, x1: 730, y0: top + 100, y1: L.H - 60 };
      const wander = (i, now) => {
        const ax = (bound.x0 + bound.x1) / 2, ay = (bound.y0 + bound.y1) / 2, rx = (bound.x1 - bound.x0) / 2 - 20, ry = (bound.y1 - bound.y0) / 2 - 20;
        const a = now * (0.6 + rnd(i) * 0.7) + rnd(i + 20) * 6.28, b = now * (0.9 + rnd(i + 5) * 0.8) + rnd(i + 30) * 6.28;
        return [ax + rx * (0.62 * Math.sin(a) + 0.32 * Math.sin(b * 1.7 + i)), ay + ry * (0.6 * Math.cos(a * 1.3 + i) + 0.3 * Math.sin(b))];
      };
      return (t, now) => {
        const auto = io(seg(t, 5.2, 7.4)) * (1 - io(seg(t, 14.8, 16)));
        const k = pin === null ? auto : lerp(from, pin, io(seg(now - pinAt, 0, 1.4)));
        lastK = k;
        const on = pin === null ? k >= 0.5 : pin === 1; /* a click lights its button at once, then the move runs */
        bS.set(!on); bT.set(on);
        const clock = pin === null ? t : now;
        agents.forEach((a) => {
          const [wx, wy] = wander(a.i, clock * 1.1);
          const [sx, sy] = seats[a.i];
          const kk = io(cl(k * 1.4 - a.i * 0.035));
          tf(a.g, lerp(wx, sx, kk), lerp(wy, sy, kk));
          a.c.setAttribute("fill", kk > 0.5 ? ROLE[a.r] : LINE);
          if (a.r === "lead") a.c.setAttribute("r", lerp(T ? 19 : 17, T ? 27 : 25, kk));
        });
        op(team, seg(k, 0.55, 1)); op(mess, 1 - seg(k, 0, 0.4));
        /* swarm: arrows between random pairs, picked again every beat */
        const beat = Math.floor(clock * 1.2);
        arrows.forEach((p, j) => {
          const a = Math.floor(rnd(beat * 13 + j) * 12), b = Math.floor(rnd(beat * 7 + j + 3) * 12);
          const [x1, y1] = wander(a, clock * 1.1), [x2, y2] = wander(b === a ? (a + 1) % 12 : b, clock * 1.1);
          p.setAttribute("d", `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${((x1 + x2) / 2 + 40).toFixed(1)} ${((y1 + y2) / 2 - 40).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
        });
        const dp = [1, 6].map((i) => wander(i, clock * 1.1));
        dup.forEach((g, j) => tf(g, dp[j][0], dp[j][1] - 36, 1, j ? 6 : -5));
        tf(dupTag.g, (dp[0][0] + dp[1][0]) / 2, (dp[0][1] + dp[1][1]) / 2 + 4);
        /* team: the lead routes a card to one role, it moves across the board, then out through the gate */
        const cyc = clock % 6;
        const ri = Math.floor(clock / 1.5) % 4;
        route.setAttribute("d", elbow(colX[ri]));
        op(route, 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * (clock / 1.5))));
        cards.forEach((g, j) => {
          const ph = ((clock / 6 + j / 4) % 1) * 3;
          const col = Math.floor(ph), within = ph - col;
          const mv = io(seg(within, 0.75, 1));
          const x = lerp(colC(col), colC(Math.min(2, col + 1)), col < 2 ? mv : 0);
          const y = BY + (T ? 92 : 66) + (j % 2) * (T ? 40 : 30);
          tf(g, x, y);
          op(g, col === 2 ? 1 - seg(within, 0.7, 0.95) : seg(ph, 0, 0.1));
        });
        const sp = seg(cyc, 4.4, 5.6);
        tf(ship, lerp(colC(2), GX, io(sp)), lerp(BY + 40, GY - 14, io(sp)) - 40 * Math.sin(Math.PI * sp), 1);
        op(ship, sp > 0 && sp < 0.97 ? 1 : 0);
        gDot.setAttribute("r", 22 + 4 * pop(seg(cyc, 5.5, 5.9)) * (1 - seg(cyc, 5.9, 6)));
        const cap = k < 0.5 ? (T ? ["A loose swarm, no coordinator:", "work is grabbed twice."] : ["A loose swarm, with no coordinator:", "work is grabbed twice."])
          : (T ? ["A team: lasting roles, a lead,", "a board and a person who answers."] : ["A team: lasting roles, a lead, a board", "and a person who answers."]);
        if (T) { capA.textContent = cap[0]; capB.textContent = cap[1]; op(capB, 1); }
        else { capA.textContent = cap.join(" "); op(capB, 0); }
      };
    },
  };

  /* ---------------------------------------------------------------- 6. spin up a department */
  const GOALS = [
    { b: "Launch a page", bt: "Launch", s: "Launch a product page", seats: [["Lead", YEL], ["Research", BLUE], ["Designer", TEAL], ["Writer", PINK], ["Reviewer", PURP]], item: "Page draft", out: "Page live" },
    { b: "Answer support", bt: "Support", s: "Answer support", seats: [["Lead", YEL], ["Triage", BLUE], ["Lookups", TEAL], ["Replies", PINK], ["Reviewer", PURP]], item: "Reply draft", out: "Reply sent" },
    { b: "Close the month", bt: "Close month", s: "Close the month", seats: [["Lead", YEL], ["Bookkeeper", BLUE], ["Receipts", TEAL], ["Analyst", PINK], ["Reviewer", PURP]], item: "Month report", out: "Books closed" },
  ];
  SC.department = {
    dur: 42, still: 11.2, wide: [800, 600], tall: [600, 920],
    build(svg, api, L) {
      const T = L.tall;
      const top = head(svg, L, "Spin up a department", "pick a goal");
      const bw = T ? 176 : 200, bh = T ? 88 : 42, gap = T ? 12 : 14;
      const goalG = el("g", {}, svg);
      const goalB = GOALS.map((G, i) => chip(goalG, (L.W - (bw * 3 + gap * 2)) / 2 + i * (bw + gap), top + (T ? 6 : 0), bw, bh, T ? G.bt : G.b, T ? 24 : 17, () => api.seek(i * 14 + 0.01), "Goal: " + G.s));
      const TEMP = 2;
      /* six stops on the route: five seats, then the gate */
      const Y = top + (T ? 190 : 96), MY = Y + 230; /* MY: the shared memory strip, wide only */
      const P = T
        ? [[150, Y + 20], [450, Y + 20], [450, Y + 230], [150, Y + 230], [150, Y + 440], [450, Y + 440]]
        : [90, 214, 338, 462, 586, 712].map((x) => [x, Y + 60]);
      const route = "M" + P.map((p) => p.join(" ")).join(" L");
      el("path", { d: route, stroke: LINE, "stroke-width": T ? 14 : 12, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      const seats = [0, 1, 2, 3, 4].map((i) => {
        const g = el("g", {}, svg);
        const temp = i === TEMP;
        if (temp) el("rect", { x: -40, y: -44, width: 80, height: 70, rx: 14, fill: "#fff", stroke: LINE, "stroke-width": 2.5, "stroke-dasharray": "7 6" }, g);
        const chair = el("g", {}, g);
        el("rect", { x: -40, y: -44, width: 80, height: 70, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": temp ? "7 6" : "none" }, chair);
        const face = dot(chair, 0, -12, T ? 20 : 18, LINE);
        el("circle", { cx: -6, cy: -15, r: 2.6, fill: INK }, chair); el("circle", { cx: 6, cy: -15, r: 2.6, fill: INK }, chair);
        path(chair, "M-24 26 V40 M24 26 V40", INK, 3);
        const role = txt(g, 0, T ? 66 : 62, "", { "font-size": T ? 22 : 17, "font-weight": 800, "text-anchor": "middle" });
        const tag = temp ? pill(g, 0, T ? -68 : -62, "TEMP", T ? 21 : 12, "#fff") : null;
        const gone = temp ? el("g", {}, g) : null;
        if (gone) { mono(gone, 0, T ? -14 : -12, "TEMP", { "font-size": T ? 21 : 12, "text-anchor": "middle", fill: INK3 }); mono(gone, 0, T ? 12 : 8, "LEFT", { "font-size": T ? 21 : 12, "text-anchor": "middle", fill: INK3 }); }
        tf(g, P[i][0], P[i][1]);
        return { g, chair, face, role, tag, gone };
      });
      /* the gate */
      const GATE = P[5];
      const gate = el("g", {}, svg); tf(gate, GATE[0], GATE[1]);
      rect(gate, T ? -54 : -44, -52, T ? 108 : 88, 104, "#fff", 14);
      const gl = dot(gate, 0, -12, 22, LINE);
      const tick = path(gate, "M-9 -12 l6 6 12 -13", INK, 3.5);
      mono(gate, 0, T ? 34 : 30, "YOU", { "font-size": T ? 21 : 13, "text-anchor": "middle" });
      mono(gate, 0, T ? 82 : 74, "APPROVE", { "font-size": T ? 21 : 12, "text-anchor": "middle", fill: INK2 });
      /* the work card */
      const card = el("g", {}, svg);
      const CWd = T ? 164 : 116, CHd = T ? 46 : 40;
      rect(card, -CWd / 2, -CHd / 2, CWd, CHd, "#fff", 8, 2.5);
      const cardT = txt(card, 0, T ? 8 : 6, "", { "font-size": T ? 21 : 15, "font-weight": 700, "text-anchor": "middle" });
      const fix = pill(card, T ? 0 : CWd / 2 - 6, T ? -45 : -24, "FIX", T ? 25 : 12, ORANGE);
      const done = el("g", {}, svg);
      const doneP = pill(done, 0, 0, "", T ? 21 : 16, GREEN, "middle", false);
      const DX = T ? GATE[0] : GATE[0] - 30, DY = T ? GATE[1] - 96 : GATE[1] + 132;
      const cap = txt(svg, T ? 30 : 36, L.H - (T ? 30 : 26), "", { "font-size": T ? 21 : 17, "font-weight": 600, fill: INK2 });
      /* the card's legs: [from stop, to stop, start time]; the reviewer sends it back once */
      const legs = [[0, 1, 2.4], [1, 2, 3.3], [2, 3, 4.4], [3, 4, 5.4], [4, 3, 6.4], [3, 4, 7.4], [4, 5, 8.4]];
      /* wide only: the shared memory fills with a note from each hand off */
      const notes = [];
      if (!T) {
        rect(svg, 36, MY, 728, 92, SOFT, 14);
        mono(svg, 52, MY + 26, "SHARED MEMORY", { "font-size": 12, fill: INK2 });
        mono(svg, 748, MY + 26, "STAYS WHEN THE TEMP LEAVES", { "font-size": 12, fill: INK3, "text-anchor": "end" });
        legs.forEach(([a], i) => {
          const g = el("g", {}, svg);
          rect(g, -34, -16, 68, 32, "#fff", 6, 2);
          const bar = el("rect", { x: -24, y: -4, width: 34, height: 8, rx: 4 }, g);
          tf(g, 92 + i * 96, MY + 60);
          notes.push({ g, bar, a, at: legs[i][2] + 0.4 });
        });
      }
      svg.appendChild(goalG); /* the buttons are drawn last, so nothing covers them */
      return (t) => {
        const gi = Math.floor(t / 14) % 3, u = t - gi * 14, G = GOALS[gi];
        goalB.forEach((b, i) => b.set(i === gi));
        seats.forEach((s, i) => {
          const up = pop(seg(u, 0.3 + i * 0.32, 0.9 + i * 0.32));
          const down = i === TEMP ? io(seg(u, 4.9, 5.5)) : io(seg(u, 13.3, 13.9));
          tf(s.chair, 0, 0, up * (1 - down) + 0.0001, (1 - up) * -20 + down * 30);
          s.role.textContent = G.seats[i][0];
          op(s.role, seg(u, 0.6 + i * 0.32, 1 + i * 0.32) * (1 - (i === TEMP ? seg(u, 5.2, 5.6) : down)));
          s.face.setAttribute("fill", G.seats[i][1]);
          if (s.tag) op(s.tag.g, seg(u, 1.4, 1.8) * (1 - seg(u, 5.2, 5.6)));
          if (s.gone) op(s.gone, seg(u, 5.4, 5.8) * (1 - seg(u, 13.3, 13.9)));
        });
        let pos = P[0], bounced = false;
        for (const [a, b, at] of legs) {
          const s = io(seg(u, at, at + 0.8));
          /* on a phone a card that moves down a column swings out to the middle, so it never sits on a seat's name */
          const side = T && P[a][0] === P[b][0] ? (L.W / 2 - P[a][0]) * Math.sin(Math.PI * s) : 0;
          if (u >= at) pos = [lerp(P[a][0], P[b][0], s) + side, lerp(P[a][1], P[b][1], s)];
          if (a === 4 && b === 3 && u >= at && u < 7.4 + 0.8) bounced = true;
        }
        tf(card, pos[0], pos[1] - (T ? 62 : 56), u < 2 ? pop(seg(u, 1.6, 2.2)) : u > 9.4 ? 1 - seg(u, 9.4, 9.8) + 0.0001 : 1);
        cardT.textContent = G.item;
        op(fix.g, bounced ? 1 : 0);
        notes.forEach((n, i) => { const k = seg(u, n.at, n.at + 0.4); op(n.g, k); n.bar.setAttribute("fill", G.seats[n.a][1]); tf(n.g, 92 + i * 96, MY + 60 - 14 * (1 - pop(k)), 0.6 + 0.4 * pop(k)); });
        const ok = seg(u, 9.2, 9.6) * (1 - seg(u, 13.3, 13.9));
        gl.setAttribute("fill", ok > 0.5 ? GREEN : LINE); op(tick, 0.25 + 0.75 * ok);
        doneP.set(G.out); op(done, ok);
        tf(done, DX, DY - 10 * pop(seg(u, 9.2, 9.8)), 0.6 + 0.4 * pop(seg(u, 9.2, 9.8)));
        cap.textContent = u < 2.4 ? "The lead sets up seats for the goal." : u < 4.4 ? "A temp does one job, then leaves." : u < 6.4 ? "Work moves seat to seat." : u < 8.4 ? "The reviewer sends it back once, with a fix." : u < 9.2 ? "Then a person approves." : u < 13.2 ? "It ships. The lasting seats keep their memory." : "Ready for the next goal.";
      };
    },
  };

  /* ---------------------------------------------------------------- 7. the gate */
  const JOBS = [
    ["Summarise notes", 0], ["Pay an invoice", 1], ["Update the board", 0], ["Delete old files", 2], ["Draft a post", 0], ["Email a customer", 3],
  ];
  const WHY = [null, "Spend: money leaves the building.", "Delete: it cannot be undone.", "Send outside: it speaks for you."];
  SC.gate = {
    dur: 15, still: 13.4, wide: [800, 600], tall: [600, 892],
    build(svg, api, L) {
      const T = L.tall;
      let picked = -1;
      const top = head(svg, L, "Who keeps an agent team in line?", "tap a held card");
      /* belt */
      const BY = top + (T ? 140 : 128), BX0 = 30, GXp = T ? 330 : 460, BX1 = L.W - 30;
      el("rect", { x: BX0, y: BY + 24, width: BX1 - BX0, height: 18, rx: 9, fill: PAGE, stroke: INK, "stroke-width": 2.5 }, svg);
      const rollers = []; for (let x = BX0 + 24; x < BX1 - 10; x += 40) rollers.push(dot(svg, x, BY + 33, 5, "#fff", 2));
      /* the gate post and arm */
      const post = el("g", {}, svg);
      rect(post, GXp - 10, BY - 46, 20, 88, ORANGE, 6);
      const arm = el("g", {}, svg); tf(arm, GXp, BY - 36);
      const armR = el("rect", { x: -6, y: -8, width: 104, height: 16, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, arm);
      [18, 50, 82].forEach((x) => el("rect", { x, y: -8, width: 16, height: 16, fill: ORANGE }, arm));
      dot(arm, 0, 0, 10, INK2, 2);
      mono(svg, GXp + 26, BY - 50, "APPROVAL GATE", { "font-size": T ? 21 : 12, fill: INK2 });
      /* the tray of held cards, waiting for a person */
      const TX = T ? 30 : 36, TY = BY + (T ? 166 : 124), TW = T ? L.W - 60 : 380, TH = T ? 184 : 224;
      rect(svg, TX, TY, TW, TH, TO, 16);
      mono(svg, TX + 16, TY + (T ? 30 : 28), "WAITING FOR YOU", { "font-size": T ? 21 : 13, fill: INK });
      /* the event log */
      const LX = T ? 30 : 450, LY = T ? TY + TH + 16 : TY, LW = T ? L.W - 60 : 314, LH = T ? 246 : 224;
      rect(svg, LX, LY, LW, LH, "#fff", 16);
      mono(svg, LX + 16, LY + (T ? 30 : 28), "EVENT LOG", { "font-size": T ? 21 : 13, fill: INK });
      const logRows = JOBS.map((j, i) => {
        const g = el("g", {}, svg);
        const y = LY + (T ? 62 : 54) + i * (T ? 34 : 28);
        mono(g, LX + 16, y, `10:0${i + 1}`, { "font-size": T ? 21 : 12, fill: INK3 });
        const s = j[1] ? `${j[0]}: held` : `${j[0]}: done`;
        txt(g, LX + (T ? 100 : 72), y, s, { "font-size": T ? 21 : fitSize(s, 15, LW - 86, false), "font-weight": 500, fill: j[1] ? ORANGE : INK });
        return g;
      });
      /* the cards */
      const held = [];
      const cards = JOBS.map(([s, risk], i) => {
        const g = el("g", {}, svg);
        const w = T ? 244 : 172, h = T ? 50 : 44;
        const hitG = el("g", {}, g);
        if (risk) ring(hitG, -w / 2 - 6, -h / 2 - 6, w + 12, h + 12, 12);
        if (risk && T) el("rect", { x: -w / 2 - 6, y: -44, width: w + 12, height: 88, fill: "#fff", "fill-opacity": 0 }, hitG); /* 44px tall on a 375px phone */
        const bg = rect(hitG, -w / 2, -h / 2, w, h, "#fff", 9, 2.5);
        el("rect", { x: -w / 2 + 10, y: -5, width: 10, height: 10, rx: 3, fill: risk ? ORANGE : GREEN, stroke: INK, "stroke-width": 1.5 }, hitG);
        txt(hitG, -w / 2 + 28, T ? 7 : 6, s, { "font-size": T ? 21 : 14.5, "font-weight": 700 });
        const c = { g, bg, risk, i, w };
        if (!risk) g.setAttribute("pointer-events", "none"); /* safe cards take no taps, so they never block a held one */
        if (risk) {
          held.push(c);
          button(hitG, `${s}. Why it stopped`, () => { picked = picked === i ? -1 : i; api.poke(); });
        }
        return c;
      });
      /* why a card stopped: one line when wide, two lines on a phone so the type stays large */
      const why = el("g", {}, svg);
      const whyBg = el("rect", { height: T ? 80 : 42, rx: T ? 18 : 21, fill: SOFT, stroke: INK, "stroke-width": 2 }, why);
      const whyT = txt(why, 18, T ? 32 : 27, "", { "font-size": T ? 21 : 17, "font-weight": 700 });
      const whyT2 = T ? txt(why, 18, 62, "", { "font-size": 21, "font-weight": 600, fill: INK2 }) : null;
      tf(why, T ? 30 : 36, BY + 62);
      cards.forEach((c) => svg.appendChild(c.g)); /* the cards are drawn last, so a tap on a held card always reaches it */
      const spacing = 1.9;
      return (t, now) => {
        rollers.forEach((r, j) => r.setAttribute("cx", BX0 + 24 + ((j * 40 + t * 40) % (BX1 - BX0 - 34))));
        let armDown = 0;
        cards.forEach((c, i) => {
          const t0 = 0.4 + i * spacing;
          const k = (t - t0) / 1.9; /* 0 at the left, 1 at the gate */
          let x, y, s = 1, o = 1;
          if (k < 0) { x = BX0 + 10; o = 0; y = BY; }
          else if (!c.risk) {
            x = lerp(BX0 + c.w / 2, BX1 + 60, cl(k / 1.6)); y = BY;
            o = 1 - seg(k, 1.3, 1.6);
            if (Math.abs(x - GXp) < 90) armDown = Math.max(armDown, 0);
          } else {
            const reach = cl(k);
            x = lerp(BX0 + c.w / 2, GXp - c.w / 2 - 14, io(reach));
            y = BY;
            const slot = held.indexOf(c);
            const drop = io(seg(k, 1.1, 1.7));
            const tx = TX + 20 + c.w / 2 + (T ? (slot % 2) * (c.w + 20) : 0), ty = TY + (T ? 66 + Math.floor(slot / 2) * 88 : 66 + slot * 56);
            x = lerp(x, tx, drop); y = lerp(y, ty, drop) - 40 * Math.sin(Math.PI * drop);
            if (k > 0.6 && k < 1.4) armDown = Math.max(armDown, seg(k, 0.6, 0.9) * (1 - seg(k, 1.2, 1.4)));
          }
          tf(c.g, x, y, s); op(c.g, o);
          c.bg.setAttribute("fill", picked === c.i ? SOFT : "#fff");
          op(logRows[i], seg(t, t0 + (c.risk ? 3 : 3.2), t0 + (c.risk ? 3.3 : 3.5)));
        });
        tf(arm, GXp, BY - 36, 1, -90 - 90 * io(armDown));
        armR.setAttribute("fill", armDown > 0.5 ? SOFT : "#fff");
        const auto = t > 10 ? held[Math.floor((t - 10) / 1.6) % held.length].i : -1;
        const show = picked >= 0 ? picked : auto;
        if (T) {
          const a = show >= 0 ? JOBS[show][0] + "." : "Safe work passes.", b = show >= 0 ? WHY[JOBS[show][1]] : "Spend, deletes and sends wait.";
          whyT.textContent = a; whyT2.textContent = b; whyBg.setAttribute("width", L.W - 60);
        } else {
          const s = show >= 0 ? JOBS[show][0] + ". " + WHY[JOBS[show][1]] : "Safe work passes. Spend, deletes and sends wait.";
          whyT.textContent = s;
          whyT.setAttribute("font-size", fitSize(s, 17, L.W - 110));
          whyBg.setAttribute("width", Math.min(L.W - 72, tw(s, Math.min(17, fitSize(s, 17, L.W - 110)), true) + 36));
        }
      };
    },
  };

  /* ---------------------------------------------------------------- 8. stacking S curves */
  const FIELDS = [["Code", 0.18, BLUE], ["Math", 0.34, PURP], ["Biology", 0.5, GREEN], ["Materials", 0.62, TEAL], ["Robotics", 0.76, PINK], ["Planning", 0.88, YEL]];
  SC.curves = {
    dur: 12, still: 7.2, wide: [800, 600], tall: [600, 880],
    build(svg, api, L) {
      const T = L.tall;
      const top = head(svg, L, "Stacking S curves", "illustrative, tap to replay");
      const cols = T ? 2 : 3, rows = Math.ceil(FIELDS.length / cols);
      const PX = T ? 30 : 36, PY = top + (T ? 10 : 8), GW = (L.W - PX * 2 - (cols - 1) * 16) / cols, GH = (L.H - PY - (T ? 90 : 76) - (rows - 1) * 16) / rows;
      const sx = (u) => u, sig = (u, m) => 1 / (1 + Math.exp(-(u - m) * 22));
      const panels = FIELDS.map(([name, m, f], i) => {
        const c = i % cols, r = Math.floor(i / cols);
        const x = PX + c * (GW + 16), y = PY + r * (GH + 16);
        const g = el("g", {}, svg);
        const bg = rect(g, x, y, GW, GH, "#fff", 14);
        txt(g, x + 16, y + (T ? 34 : 30), name, { "font-size": T ? 24 : 20, "font-weight": 800 });
        const cx0 = x + 18, cx1 = x + GW - 18, cy0 = y + GH - 18, cy1 = y + (T ? 56 : 48);
        path(g, `M${cx0} ${cy1} V${cy0} H${cx1}`, LINE, 2);
        const pts = []; for (let j = 0; j <= 60; j++) { const u = j / 60; pts.push(`${lerp(cx0, cx1, u).toFixed(1)} ${lerp(cy0, cy1, sig(u, m)).toFixed(1)}`); }
        const id = "sc" + i + Math.round(Math.random() * 1e6);
        const clipR = el("rect", { x: cx0 - 4, y: y, width: 0, height: GH }, el("clipPath", { id }, el("defs", {}, svg)));
        const cg = el("g", { "clip-path": `url(#${id})` }, g);
        path(cg, "M" + pts.join(" L"), INK, 7);
        path(cg, "M" + pts.join(" L"), f, 4);
        const stx = lerp(cx0, cx1, m), sty = lerp(cy0, cy1, 0.5);
        const cur = el("path", { d: `M0 ${cy1 - 6} V${cy0}`, stroke: INK3, "stroke-width": 1.5, "stroke-dasharray": "3 5" }, g);
        const star = el("g", {}, g); tf(star, stx, sty);
        el("path", { d: "M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z", fill: YEL, stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, star);
        return { g, bg, m, f, clipR, cx0, cx1, star, stx, sty, name, cur };
      });
      const cap = txt(svg, PX, L.H - (T ? 36 : 30), "", { "font-size": T ? 22 : 18, "font-weight": 600, fill: INK2 });
      const hit = el("g", {}, svg);
      ring(hit, 8, 8, L.W - 16, L.H - 16, 20);
      el("rect", { width: L.W, height: L.H, fill: "#fff", "fill-opacity": 0 }, hit); /* drawn last, so a tap anywhere reaches it */
      button(hit, "Replay the curves", () => api.seek(0));
      return (t) => {
        const u = cl((t - 0.5) / 9);
        let last = null;
        panels.forEach((p) => {
          p.clipR.setAttribute("width", (p.cx1 - p.cx0 + 8) * u);
          p.cur.setAttribute("transform", `translate(${lerp(p.cx0, p.cx1, u).toFixed(1)} 0)`); op(p.cur, u > 0 && u < 1 ? 1 : 0);
          const k = seg(u, p.m, p.m + 0.04);
          tf(p.star, p.stx, p.sty, pop(k) + 0.0001, 45 * k);
          p.bg.setAttribute("fill", k > 0.5 ? SOFT : "#fff");
          if (k > 0.5) last = p.name;
        });
        cap.textContent = last ? `Suddenly it works: ${last}. Then the next field.` : "Each field crawls, then flips.";
      };
    },
  };

  /* ---- player ---- */
  /* Scroll progress for a scroll scene, one step per paragraph under the pinned picture. Step i runs while
     the middle of paragraph i travels from the bottom of the window to the middle of the free space under
     the picture, so each step is drawn in full just as its paragraph reaches the reading zone.
     figBottom: the picture's bottom edge (caption included), mids: each paragraph's middle, vh: window height. */
  const stepProgress = (figBottom, mids, vh) => {
    const n = mids.length; if (!n) return 1;
    const zone = Math.min((Math.max(figBottom, 0) + vh) / 2, vh - 76); /* never down where the minimised Download button sits */
    for (let i = 0; i < n; i++) {
      const k = cl((vh - mids[i]) / Math.max(1, vh - zone));
      if (k < 1) return (i + k) / n;
    }
    return 1;
  };
  /* Whether the scroll scene pins, and how wide. It pins only when the picture is at least 600px wide and at
     least 260px (about two paragraphs) of reading room stays under it. Otherwise the finished chart sits above
     its paragraphs, as with reduced motion. colW: the column, vh: window height, navh: menu bar height. */
  const pinPlan = (colW, vh, navh) => {
    const figW = Math.min(colW, (vh - navh - 300) * 16 / 9), figH = figW * 9 / 16 + 20; /* picture, border and the white strips */
    return figW >= 600 && vh - navh - figH >= 260 ? { figW, room: vh - navh - figH } : null;
  };
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slug = () => location.pathname.split("/").filter(Boolean).pop();
  const layoutFor = (sc, fig) => {
    const tall = q.has("mgtall") ? q.get("mgtall") !== "0" : (fig.clientWidth || 800) < 600;
    const [W, H] = sc.w ? [sc.w, sc.h] : (tall ? sc.tall : sc.wide) || [800, 600];
    return { W, H, tall: !!(tall && sc.tall) };
  };
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const alt = img.alt || "";
    let svg = img, L = null, draw = () => {}, off = 0, raf = 0, seen = false, held = calm;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    const box = sc.scroll ? fig.closest(".mg-scrolly") : null;
    let pinned = false, pinBox = null;
    const vh = () => window.innerHeight || document.documentElement.clientHeight;
    const paras = () => (box ? Array.from(box.querySelectorAll(":scope > p, :scope > .mg-pin > p")) : []);
    const progress = () => {
      if (!box) return 1;
      const mids = paras().map((n) => { const r = n.getBoundingClientRect(); return (r.top + r.bottom) / 2; });
      return stepProgress(fig.getBoundingClientRect().bottom, mids, vh());
    };
    /* the site holds its download pop up while a pinned scene is on screen (data-ad-hold, read by popup.js) */
    const hold = (on) => { const h = document.documentElement; if (on) h.setAttribute("data-ad-hold", ""); else h.removeAttribute("data-ad-hold"); };
    const holdCheck = () => { if (!pinBox) return; const r = pinBox.getBoundingClientRect(); hold(pinned && seen && r.top < vh() && r.bottom > 0); };
    const frame = () => {
      const now = clock();
      if (sc.scroll) { draw(frozen ? (isNaN(fixed) ? sc.still : fixed) : held || !pinned ? sc.still : progress(), now); holdCheck(); }
      else draw(held ? sc.still : (((now + off) % sc.dur) + sc.dur) % sc.dur, now);
    };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held && !sc.scroll) raf = requestAnimationFrame(tick); };
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { if (!sc.scroll) held = false; tick(); } };
    const build = () => {
      L = layoutFor(sc, fig);
      const next = el("svg", { viewBox: `0 0 ${L.W} ${L.H}`, class: "mg-svg" + (L.tall ? " mg-tall" : ""), role: "group", "aria-label": alt });
      next.style.aspectRatio = `${L.W} / ${L.H}`;
      el("rect", { width: L.W, height: L.H, fill: "#fff" }, next);
      svg.replaceWith(next); svg = next;
      draw = sc.build(svg, api, L);
      svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: slug(), scene: fig.dataset.scene }); } });
      frame();
    };
    if (box && !calm && !frozen) {
      /* The picture pins inside .mg-pin, which holds every paragraph but the last. So the picture lets go just as
         the last paragraph reaches it, and the two scroll on together: nothing ends hidden under the picture and
         no empty band opens before the next paragraph. The caption moves out of the pinned part: a visible copy
         scrolls with the text, and the figcaption stays for screen readers. */
      const ps = paras(), last = ps[ps.length - 1];
      pinBox = document.createElement("div"); pinBox.className = "mg-pin";
      box.insertBefore(pinBox, fig);
      for (let n = fig; n && n !== last; ) { const nx = n.nextSibling; pinBox.appendChild(n); n = nx; }
      const fc = fig.querySelector("figcaption");
      if (fc) { const c = document.createElement("div"); c.className = "mg-cap"; c.setAttribute("aria-hidden", "true"); c.textContent = fc.textContent; fig.after(c); }
    }
    const navh = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--navh")) || 64;
    const decide = () => {
      if (!pinBox) return;
      fig.style.maxWidth = ""; /* measure the full column */
      const plan = pinPlan(box.clientWidth, vh(), navh());
      pinned = !!plan;
      box.classList.toggle("is-live", pinned);
      fig.style.maxWidth = plan ? plan.figW.toFixed(1) + "px" : "";
    };
    decide();
    build();
    if (frozen) return;
    if (window.ResizeObserver) new ResizeObserver(() => { if (L && layoutFor(sc, fig).tall !== L.tall) build(); }).observe(fig);
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (!seen) hold(false);
      if (seen) { tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: slug(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: sc.scroll ? 0 : 0.25 }).observe(box || fig);
    if (sc.scroll && !calm) {
      let pending = false;
      const onScroll = () => { if (!seen || pending) return; pending = true; requestAnimationFrame(() => { pending = false; frame(); }); };
      addEventListener("scroll", onScroll, { passive: true });
      addEventListener("resize", () => { const was = pinned; decide(); if (was !== pinned) frame(); onScroll(); }, { passive: true });
    }
  };
  if (window.__mgHarness) { window.__mgHarness({ SC, layoutFor, stepProgress, pinPlan, mount }); return; }
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('800 32px "Inter"'), document.fonts.load('600 20px "Inter"'), document.fonts.load('700 16px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
