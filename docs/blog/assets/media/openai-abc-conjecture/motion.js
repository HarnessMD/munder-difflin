/* Bright coded scenes for "OpenAI's abc conjecture paper". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": MONO, "font-size": 32, "font-weight": 700, fill: INK }, a), p); n.textContent = s; return n; };
  const fit = (n, max) => { try { const w = n.getComputedTextLength(); if (w > max) n.setAttribute("font-size", (parseFloat(n.getAttribute("font-size")) * max) / w); } catch (e) { /* not rendered yet */ } return n; };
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
  /* a tap target on top of the scene, with a dashed focus ring */
  const hit = (svg, x, y, w, h, label, fn) => {
    const g = el("g", {}, svg);
    el("rect", { x, y, width: w, height: h, rx: 36, fill: "#fff", "fill-opacity": 0 }, g);
    el("rect", { x, y, width: w, height: h, rx: 36, fill: "none", stroke: BLUE, "stroke-width": 3, "stroke-dasharray": "10 10", class: "mg-ring" }, g);
    button(g, label, fn);
    return g;
  };
  /* a rounded box with a soft lilac offset shadow */
  const box = (p, x, y, w, h, fill, rx = 24, off = 14, sw = 3) => {
    const s = el("rect", { x: x + off, y: y + off, width: w, height: h, rx, fill: LIL, "fill-opacity": 0.45 }, p);
    const r = el("rect", { x, y, width: w, height: h, rx, fill, stroke: INK, "stroke-width": sw }, p);
    return [s, r];
  };
  const shine = (p, x, y, w) => el("rect", { x, y, width: w, height: 14, rx: 7, fill: "#fff", "fill-opacity": 0.55 }, p);
  /* a toy block drawn with its bottom centre at 0,0 */
  const block = (p, w, h, fill, label, size, shadowLayer) => {
    const g = el("g", {}, p);
    let sh = null;
    if (shadowLayer) { sh = el("rect", { x: -w / 2 + 12, y: -h + 12, width: w, height: h, rx: 22, fill: LIL, "fill-opacity": 0.45 }, shadowLayer); el("rect", { x: -w / 2, y: -h, width: w, height: h, rx: 22, fill, stroke: INK, "stroke-width": 3 }, g); }
    else box(g, -w / 2, -h, w, h, fill, 26, 14);
    shine(g, -w / 2 + 22, -h + 18, w * 0.32);
    const lg = el("g", {}, g);
    const lt = txt(lg, 0, size * 0.36, label, { "text-anchor": "middle", "font-size": size });
    tf(lg, 0, -h / 2);
    return { g, sh, lg, lt };
  };

  const SC = {};

  /* ---- 1. two blocks slide along a shelf and join into one ---- */
  SC.blocks = {
    w: 1600, h: 1200, dur: 8, still: 8, once: true,
    build(svg, api) {
      const TOP = 700, A0 = 420, B0 = 1180, AM = 660, BM = 940, BW = 280;
      /* tag hangs under the shelf; drawn first so the string tucks under the plank */
      const str = el("path", { d: "", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, svg);
      const tag = el("g", {}, svg);
      box(tag, -240, 0, 480, 140, YEL, 22, 14);
      el("circle", { cx: 0, cy: 26, r: 10, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
      const tagT = fit(txt(tag, 0, 106, "a + b = c", { "text-anchor": "middle", "font-size": 60 }), 420);
      /* shelf */
      const shelf = el("g", {}, svg);
      [380, 1220].forEach((x) => el("path", { d: `M${x - 34} ${TOP + 56} H${x + 34} L${x} ${TOP + 170} Z`, fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, shelf));
      box(shelf, 180, TOP, 1240, 60, SOFT, 16, 12);
      /* blocks */
      const lines = [0, 1].map(() => el("path", { d: "", stroke: INK, "stroke-width": 4, "stroke-linecap": "round", fill: "none" }, svg));
      const c = block(svg, 460, 330, SKY, "c", 150);
      const a = block(svg, BW, BW, BLUE, "a", 130);
      const b = block(svg, BW, BW, LIL, "b", 130);
      const sparks = Array.from({ length: 8 }, (_, i) => el("path", { d: "M0 -18 V18", stroke: [YEL, BLUE, MINT, LIL][i % 4], "stroke-width": 8, "stroke-linecap": "round" }, svg));
      hit(svg, 150, 250, 1300, 820, "Slide the blocks together again", () => api.seek(0));
      return (t) => {
        const k = oc(seg(t, 0.15, 0.75));
        shelf.setAttribute("transform", `translate(800 0) scale(${0.2 + 0.8 * k} 1) translate(-800 0)`); shelf.setAttribute("opacity", seg(t, 0.15, 0.35));
        const slide = io(seg(t, 2.0, 3.4)), bump = Math.sin(seg(t, 3.35, 3.6) * Math.PI);
        const fade = 1 - seg(t, 3.55, 3.85);
        [[a, 0.6, A0, AM, -1], [b, 0.72, B0, BM, 1]].forEach(([o, d, x0, x1, side]) => {
          const p = seg(t, d, d + 0.45), drop = -320 * (1 - p * p), land = Math.sin(seg(t, d + 0.45, d + 0.7) * Math.PI);
          const sx = 1 + 0.07 * land + 0.05 * bump, sy = 1 - 0.09 * land - 0.06 * bump;
          const x = x0 + (x1 - x0) * slide;
          o.g.setAttribute("transform", `translate(${x} ${TOP + drop}) rotate(${side * 7 * (1 - p)}) scale(${sx} ${sy})`);
          o.g.setAttribute("opacity", Math.min(seg(t, d, d + 0.1), fade));
          const l = ob(seg(t, d + 0.65, d + 1.05));
          tf(o.lg, 0, -BW / 2, Math.max(0, l)); o.lg.setAttribute("opacity", seg(t, d + 0.65, d + 0.8));
        });
        /* motion lines behind each sliding block */
        const ml = Math.sin(seg(t, 2.0, 3.4) * Math.PI) * (slide < 0.98 ? 1 : 0);
        [[A0 + (AM - A0) * slide - BW / 2 - 30, -1], [B0 + (BM - B0) * slide + BW / 2 + 30, 1]].forEach(([x, s], i) => {
          lines[i].setAttribute("d", `M${x} ${TOP - 200} h${s * 70} M${x} ${TOP - 140} h${s * 100} M${x} ${TOP - 80} h${s * 60}`);
          lines[i].setAttribute("opacity", ml * 0.8);
        });
        /* the merge: the key beat, with a small overshoot */
        const m = seg(t, 3.6, 4.35), ms = 0.55 + 0.45 * ob(m);
        c.g.setAttribute("transform", `translate(800 ${TOP}) scale(${ms} ${ms})`); c.g.setAttribute("opacity", seg(t, 3.6, 3.75));
        const cl2 = ob(seg(t, 4.3, 4.7)); tf(c.lg, 0, -165, Math.max(0, cl2)); c.lg.setAttribute("opacity", seg(t, 4.3, 4.45));
        const sp = seg(t, 3.75, 4.7);
        sparks.forEach((n, i) => { const ang = (i / 8) * 6.283 - 1.57, r = 230 + 110 * oc(sp); n.setAttribute("transform", `translate(${800 + Math.cos(ang) * r * 1.05} ${TOP - 165 + Math.sin(ang) * r * 0.78}) rotate(${(ang * 180) / Math.PI + 90}) scale(${1 - 0.5 * sp})`); n.setAttribute("opacity", sp <= 0 ? 0 : 1 - sp); });
        /* the tag drops and swings, its words land last */
        const tg = seg(t, 5.0, 5.7), ty = 860 - 90 * (1 - ob(tg));
        tag.setAttribute("transform", `translate(800 ${ty}) rotate(${-9 * (1 - ob(tg))} 0 26)`); tag.setAttribute("opacity", seg(t, 5.0, 5.15));
        str.setAttribute("d", `M800 ${TOP + 50} V${ty + 26}`); str.setAttribute("opacity", seg(t, 5.0, 5.15));
        const tl = oc(seg(t, 5.8, 6.3)); tagT.setAttribute("opacity", tl); tagT.setAttribute("transform", `translate(0 ${14 * (1 - tl)})`);
      };
    },
  };

  /* ---- 2. six blocks of 2 stack into a tower with a flag ---- */
  SC.tower = {
    w: 1600, h: 1200, dur: 8, still: 8, once: true,
    build(svg, api) {
      const BASE = 1060, BW = 320, BH = 118, N = 6, D = (i) => 0.8 + i * 0.48;
      const plate = el("g", {}, svg);
      box(plate, 460, BASE, 680, 44, SOFT, 20, 12);
      const shadows = el("g", {}, svg), stack = el("g", {}, svg);
      const blocks = Array.from({ length: N }, () => block(stack, BW, BH, YEL, "2", 72, shadows));
      const TOPY = BASE - N * BH;
      const pole = el("path", { d: "", stroke: INK, "stroke-width": 7, "stroke-linecap": "round" }, svg);
      const knob = el("circle", { r: 12, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
      const flag = el("g", {}, svg);
      const fd = "M0 0 H420 L384 52 L420 104 H0 Z";
      el("path", { d: fd, fill: LIL, "fill-opacity": 0.45, transform: "translate(12 12)" }, flag);
      el("path", { d: fd, fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, flag);
      const fT = fit(txt(flag, 192, 66, "explicit bound", { "text-anchor": "middle", "font-size": 40 }), 340);
      const sparks = Array.from({ length: 6 }, (_, i) => el("path", { d: "M0 -14 V14", stroke: [BLUE, LIL, SKY][i % 3], "stroke-width": 7, "stroke-linecap": "round" }, svg));
      hit(svg, 440, 110, 840, 1020, "Stack the tower again", () => api.seek(0));
      return (t) => {
        const k = oc(seg(t, 0.2, 0.7));
        plate.setAttribute("transform", `translate(800 0) scale(${0.3 + 0.7 * k} 1) translate(-800 0)`); plate.setAttribute("opacity", seg(t, 0.2, 0.35));
        blocks.forEach((o, i) => {
          const d = D(i), p = seg(t, d, d + 0.36), drop = -760 * (1 - p * p), land = Math.sin(seg(t, d + 0.36, d + 0.6) * Math.PI);
          const tr = `translate(800 ${BASE - i * BH + drop}) rotate(${(i % 2 ? 6 : -6) * (1 - p)}) scale(${1 + 0.06 * land} ${1 - 0.1 * land})`;
          const op = seg(t, d, d + 0.08);
          o.g.setAttribute("transform", tr); o.g.setAttribute("opacity", op);
          o.sh.setAttribute("transform", tr); o.sh.setAttribute("opacity", op);
        });
        /* pole rises, flag pops with an overshoot, words land last */
        const pl = oc(seg(t, 3.75, 4.25)), py = TOPY - 200 * pl;
        pole.setAttribute("d", `M800 ${TOPY} V${py}`); pole.setAttribute("opacity", seg(t, 3.75, 3.85));
        tf(knob, 800, py - 8, pl); knob.setAttribute("opacity", seg(t, 3.75, 3.85));
        const f = ob(seg(t, 4.25, 4.85));
        flag.setAttribute("transform", `translate(804 ${TOPY - 196}) rotate(${-10 * (1 - f)} 0 52) scale(${Math.max(0, f)} ${Math.max(0, 0.4 + 0.6 * f)})`);
        flag.setAttribute("opacity", seg(t, 4.25, 4.35));
        const ft = oc(seg(t, 4.95, 5.4)); fT.setAttribute("opacity", ft); fT.setAttribute("transform", `translate(0 ${12 * (1 - ft)})`);
        const sp = seg(t, 4.5, 5.4);
        sparks.forEach((n, i) => { const ang = -2.6 + i * 0.52, r = 250 + 90 * oc(sp); n.setAttribute("transform", `translate(${1010 + Math.cos(ang) * r} ${TOPY - 144 + Math.sin(ang) * r * 0.55}) rotate(${(ang * 180) / Math.PI + 90}) scale(${1 - 0.5 * sp})`); n.setAttribute("opacity", sp <= 0 ? 0 : 1 - sp); });
      };
    },
  };

  /* ---- 3. a clipboard with three rows: one ticked, two open ---- */
  SC.clipboard = {
    w: 1600, h: 1200, dur: 8, still: 8, once: true,
    build(svg, api) {
      const board = el("g", {}, svg);
      box(board, 280, 150, 1040, 960, SOFT, 40, 16);
      const paper = el("g", {}, svg);
      el("rect", { x: 340, y: 236, width: 920, height: 810, rx: 18, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, paper);
      [520, 760].forEach((y) => el("path", { d: `M400 ${y} H1200`, stroke: LIL, "stroke-width": 3, "stroke-dasharray": "2 12", "stroke-linecap": "round" }, paper));
      const clip = el("g", {}, svg);
      box(clip, -140, -54, 280, 100, LIL, 28, 10);
      el("rect", { x: -40, y: -32, width: 80, height: 28, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, clip);
      box(clip, -180, 20, 360, 46, LIL, 18, 10);
      const ROWS = [["Lean files posted", MINT, false, 2.0], ["statement checked", SKY, true, 3.1], ["read by mathematicians", SKY, true, 4.4]];
      const rows = ROWS.map(([label, col, open, at], i) => {
        const y = 400 + i * 240, g = el("g", {}, svg);
        const dot = el("g", {}, g);
        const circ = el("circle", { r: 48, fill: "#fff", stroke: INK, "stroke-width": 3 }, dot);
        tf(dot, 450, y);
        fit(txt(g, 530, y + 13, label, { "font-size": 38 }), open ? 520 : 640);
        let tick = null, tag = null, tagT = null;
        if (!open) {
          tick = el("path", { d: "M-22 2 L-6 18 L24 -16", pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1, stroke: INK, "stroke-width": 8, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, dot);
        } else {
          tag = el("g", {}, svg);
          const td = "M0 0 L30 -36 H156 Q168 -36 168 -24 V24 Q168 36 156 36 H30 Z";
          el("path", { d: td, fill: LIL, "fill-opacity": 0.45, transform: "translate(10 10)" }, tag);
          el("path", { d: td, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tag);
          el("circle", { cx: 32, cy: 0, r: 7, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
          tagT = fit(txt(tag, 102, 12, "open", { "text-anchor": "middle", "font-size": 34 }), 100);
        }
        return { g, dot, circ, tick, tag, tagT, col, at, y };
      });
      hit(svg, 250, 70, 1100, 1070, "Run the rows again", () => api.seek(0));
      return (t) => {
        const bk = oc(seg(t, 0.15, 0.75));
        board.setAttribute("transform", `translate(0 ${80 * (1 - bk)})`); board.setAttribute("opacity", seg(t, 0.15, 0.35));
        const pk = oc(seg(t, 0.27, 0.85));
        paper.setAttribute("transform", `translate(0 ${80 * (1 - pk)})`); paper.setAttribute("opacity", seg(t, 0.27, 0.45));
        const ck = ob(seg(t, 0.5, 1.0));
        clip.setAttribute("transform", `translate(800 ${150 - 70 * (1 - ck)})`); clip.setAttribute("opacity", seg(t, 0.5, 0.6));
        rows.forEach((r, i) => {
          const e = oc(seg(t, 1.0 + i * 0.1, 1.5 + i * 0.1));
          r.g.setAttribute("opacity", e); r.g.setAttribute("transform", `translate(${-40 * (1 - e)} 0)`);
          const p = seg(t, r.at, r.at + 0.45), on = t >= r.at;
          r.circ.setAttribute("fill", on ? r.col : "#fff");
          tf(r.dot, 450, r.y, on ? 0.7 + 0.3 * ob(p) : 1);
          if (r.tick) r.tick.setAttribute("stroke-dashoffset", 1 - oc(seg(t, r.at + 0.3, r.at + 0.7)));
          if (r.tag) {
            const q = seg(t, r.at + 0.3, r.at + 0.9), s = ob(q);
            r.tag.setAttribute("transform", `translate(1070 ${r.y}) rotate(${-28 * (1 - s)} 32 0) scale(${Math.max(0, 0.4 + 0.6 * s)})`);
            r.tag.setAttribute("opacity", seg(t, r.at + 0.3, r.at + 0.4));
            const l = oc(seg(t, r.at + 0.9, r.at + 1.2)); r.tagT.setAttribute("opacity", l); r.tagT.setAttribute("transform", `translate(0 ${10 * (1 - l)})`);
          }
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 1600, h: 900, dur: 3, still: 3, once: true,
    build(svg) {
      const card = el("g", {}, svg);
      box(card, 90, 80, 1420, 720, SOFT, 44, 18);
      const parts = [];
      const pill = el("g", {}, svg);
      const pt = txt(pill, 0, 0, "Concepts", { "font-size": 30 });
      const pw = pt.getComputedTextLength() + 60;
      el("rect", { x: 170, y: 156, width: pw, height: 62, rx: 31, fill: LIL, stroke: INK, "stroke-width": 2.5 }, pill).after(pt);
      pt.setAttribute("x", 170 + pw / 2); pt.setAttribute("y", 198); pt.setAttribute("text-anchor", "middle");
      parts.push(pill);
      const t1 = el("g", {}, svg); fit(txt(t1, 166, 352, "OpenAI's abc", { "font-family": SANS, "font-size": 108 }), 900); parts.push(t1);
      const t2 = el("g", {}, svg); fit(txt(t2, 166, 470, "conjecture paper", { "font-family": SANS, "font-size": 108 }), 900); parts.push(t2);
      const ln = el("g", {}, svg); fit(txt(ln, 170, 560, "A claimed explicit bound, posted 12 Dec 2026", { "font-family": SANS, "font-size": 36, "font-weight": 500, fill: MUTE }), 880); parts.push(ln);
      let cx = 170;
      ["Lean files posted", "Awaiting expert review"].forEach((s) => {
        const g = el("g", {}, svg);
        const ct = fit(txt(g, 0, 0, s, { "font-size": 28 }), 400), w = ct.getComputedTextLength() + 56;
        el("rect", { x: cx, y: 624, width: w, height: 66, rx: 33, fill: MINT, stroke: INK, "stroke-width": 2.5 }, g).after(ct);
        ct.setAttribute("x", cx + w / 2); ct.setAttribute("y", 667); ct.setAttribute("text-anchor", "middle");
        cx += w + 24; parts.push(g);
      });
      el("path", { d: "M1140 740 H1440", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, svg);
      const shadows = el("g", {}, svg), stack = el("g", {}, svg);
      const blocks = [0, 1, 2].map(() => block(stack, 220, 104, YEL, "2", 60, shadows));
      return (t) => {
        const ck = oc(seg(t, 0, 0.45));
        card.setAttribute("opacity", seg(t, 0, 0.2)); card.setAttribute("transform", `translate(0 ${30 * (1 - ck)})`);
        parts.forEach((p, i) => { const k = oc(seg(t, 0.3 + i * 0.09, 0.8 + i * 0.09)); p.setAttribute("opacity", k); p.setAttribute("transform", `translate(${-30 * (1 - k)} 0)`); });
        blocks.forEach((o, i) => {
          const d = 1.0 + i * 0.22, p = seg(t, d, d + 0.3), land = Math.sin(seg(t, d + 0.3, d + 0.5) * Math.PI);
          const tr = `translate(1290 ${740 - i * 104 - 260 * (1 - p * p)}) scale(${1 + 0.05 * land} ${1 - 0.08 * land})`, op = seg(t, d, d + 0.06);
          o.g.setAttribute("transform", tr); o.g.setAttribute("opacity", op); o.sh.setAttribute("transform", tr); o.sh.setAttribute("opacity", op);
        });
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
    let off = 0, raf = 0, seen = false, held = calm, began = false;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    /* once: play the timeline a single time from when it first comes into view, then rest on the final frame */
    const at = () => { const now = clock(); return held ? sc.still : sc.once ? cl(now + off, 0, sc.dur) : (((now + off) % sc.dur) + sc.dur) % sc.dur; };
    const frame = () => draw(at(), clock());
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held && !(sc.once && at() >= sc.dur)) raf = requestAnimationFrame(tick); };
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (!began) { began = true; off = -clock(); } tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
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
