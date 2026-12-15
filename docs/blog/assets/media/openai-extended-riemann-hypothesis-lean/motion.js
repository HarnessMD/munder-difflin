/* Bright coded scenes for "OpenAI's extended Riemann hypothesis proof". Vanilla JS, no library.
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

  /* ---- 1. dots fall into the critical strip and snap onto the line at 1/2 ---- */
  SC.strip = {
    w: 1600, h: 1200, dur: 8, still: 8, once: true,
    build(svg, api) {
      const L = 520, R = 1080, MID = 800, TOP = 200, BOT = 1000;
      const band = el("g", {}, svg);
      box(band, L, TOP, R - L, BOT - TOP, LIL, 24, 14);
      el("rect", { x: L, y: TOP, width: R - L, height: BOT - TOP, rx: 24, fill: "#fff", "fill-opacity": 0.35 }, band);
      const edges = [L, R].map((x) => el("path", { d: `M${x} ${TOP - 40} V${BOT + 40}`, stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, svg));
      const marks = [[L, "0"], [R, "1"]].map(([x, s]) => txt(svg, x, BOT + 110, s, { "text-anchor": "middle", "font-size": 60 }));
      const line = el("path", { d: `M${MID} ${TOP + 20} V${BOT - 20}`, stroke: YEL, "stroke-width": 14, "stroke-dasharray": "34 22", "stroke-linecap": "round" }, svg);
      const half = el("g", {}, svg);
      box(half, -90, 0, 180, 90, YEL, 22, 10);
      fit(txt(half, 0, 64, "1/2", { "text-anchor": "middle", "font-size": 56 }), 150);
      const lab = el("g", {}, svg);
      box(lab, -230, 0, 460, 90, SOFT, 22, 10);
      fit(txt(lab, 0, 62, "critical strip", { "text-anchor": "middle", "font-size": 46 }), 410);
      const X0 = [600, 990, 680, 930, 560, 1030], YS = [330, 430, 530, 640, 750, 860];
      const dots = X0.map(() => { const g = el("g", {}, svg); el("circle", { cx: 6, cy: 6, r: 30, fill: LIL, "fill-opacity": 0.45 }, g); el("circle", { r: 30, fill: BLUE, stroke: INK, "stroke-width": 3 }, g); el("circle", { cx: -9, cy: -10, r: 8, fill: "#fff", "fill-opacity": 0.6 }, g); return g; });
      hit(svg, 440, 90, 720, 1080, "Drop the dots again", () => api.seek(0));
      return (t) => {
        const k = oc(seg(t, 0.1, 0.7));
        band.setAttribute("opacity", seg(t, 0.1, 0.3)); band.setAttribute("transform", `translate(800 600) scale(${0.3 + 0.7 * k} 1) translate(-800 -600)`);
        edges.forEach((e) => e.setAttribute("opacity", seg(t, 0.3, 0.5)));
        marks.forEach((m) => m.setAttribute("opacity", seg(t, 0.5, 0.8)));
        line.setAttribute("opacity", seg(t, 0.9, 1.1));
        line.setAttribute("transform", `translate(${MID} 600) scale(1 ${oc(seg(t, 0.9, 1.6))}) translate(${-MID} -600)`);
        const h = ob(seg(t, 1.5, 2.0)); half.setAttribute("transform", `translate(${MID} ${BOT + 40}) scale(${Math.max(0, h)})`); half.setAttribute("opacity", seg(t, 1.5, 1.6));
        const lb = ob(seg(t, 1.7, 2.2)); lab.setAttribute("transform", `translate(${MID} ${TOP - 150}) scale(${Math.max(0, lb)})`); lab.setAttribute("opacity", seg(t, 1.7, 1.8));
        dots.forEach((d, i) => {
          const a = 2.4 + i * 0.5, f = seg(t, a, a + 0.5), sn = ob(seg(t, a + 0.5, a + 0.95));
          const y = YS[i] - 420 * (1 - f * f), x = X0[i] + (MID - X0[i]) * cl(sn, 0, 1.1);
          const sq = Math.sin(seg(t, a + 0.85, a + 1.1) * Math.PI);
          d.setAttribute("transform", `translate(${x} ${y}) scale(${1 + 0.15 * sq} ${1 - 0.15 * sq})`); d.setAttribute("opacity", seg(t, a, a + 0.08));
        });
      };
    },
  };

  /* ---- 2. a proof card slides under five stamps that each leave a tick ---- */
  SC.checkers = {
    w: 1600, h: 1200, dur: 9, still: 9, once: true,
    build(svg, api) {
      const RAIL = 760, XS = [320, 560, 800, 1040, 1280];
      const rail = el("g", {}, svg);
      box(rail, 120, RAIL + 90, 1360, 34, BLUE, 17, 10);
      const ticks = XS.map((x) => { const g = el("g", {}, svg); el("circle", { r: 40, fill: MINT, stroke: INK, "stroke-width": 3 }, g); el("path", { d: "M-18 2 L-5 15 L20 -14", stroke: INK, "stroke-width": 7, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g); tf(g, x, RAIL + 230); return g; });
      const card = el("g", {}, svg);
      box(card, -120, -150, 240, 220, SOFT, 22, 12);
      [-90, -50, -10].forEach((y, i) => el("path", { d: `M-80 ${y} H${i === 2 ? 40 : 80}`, stroke: LIL, "stroke-width": 8, "stroke-linecap": "round" }, card));
      fit(txt(card, 0, 46, "proof", { "text-anchor": "middle", "font-size": 46 }), 200);
      const stamps = XS.map((x) => { const g = el("g", {}, svg); el("path", { d: "M-16 -200 V-110", stroke: INK, "stroke-width": 8, "stroke-linecap": "round" }, g); box(g, -60, -230, 120, 46, SKY, 18, 8); box(g, -80, -112, 160, 60, SKY, 16, 8); return { g, x }; });
      const tag = el("g", {}, svg);
      box(tag, -300, 0, 600, 110, YEL, 24, 12);
      fit(txt(tag, 0, 74, "five checkers pass", { "text-anchor": "middle", "font-size": 52 }), 540);
      const chip = el("g", {}, svg);
      box(chip, -200, 0, 400, 90, LIL, 45, 10);
      fit(txt(chip, 0, 60, "three axioms", { "text-anchor": "middle", "font-size": 44 }), 340);
      hit(svg, 100, 60, 1400, 1100, "Run the card again", () => api.seek(0));
      return (t) => {
        const r = oc(seg(t, 0.1, 0.6)); rail.setAttribute("opacity", seg(t, 0.1, 0.3)); rail.setAttribute("transform", `translate(800 0) scale(${0.3 + 0.7 * r} 1) translate(-800 0)`);
        stamps.forEach((s, i) => { const k = ob(seg(t, 0.3 + i * 0.08, 0.8 + i * 0.08)); s.g.setAttribute("opacity", seg(t, 0.3 + i * 0.08, 0.4 + i * 0.08)); s.g.setAttribute("transform", `translate(${s.x} ${RAIL - 160 - 60 * (1 - k)})`); });
        /* card stops under each stamp in turn */
        const T0 = 1.2, STEP = 0.9;
        let x = 120;
        const p0 = seg(t, 0.8, T0); x = 120 + (XS[0] - 120) * io(p0);
        XS.forEach((sx, i) => { if (i > 0) { const p = seg(t, T0 + (i - 1) * STEP + 0.45, T0 + i * STEP); if (p > 0) x = XS[i - 1] + (sx - XS[i - 1]) * io(p); } });
        card.setAttribute("transform", `translate(${x} ${RAIL})`); card.setAttribute("opacity", seg(t, 0.8, 0.9));
        stamps.forEach((s, i) => {
          const a = T0 + i * STEP, press = Math.sin(seg(t, a, a + 0.4) * Math.PI);
          s.g.setAttribute("transform", `translate(${s.x} ${RAIL - 160 + 110 * press})`);
          const tk = ob(seg(t, a + 0.2, a + 0.6)); ticks[i].setAttribute("opacity", seg(t, a + 0.2, a + 0.3)); tf(ticks[i], s.x, RAIL + 230, Math.max(0, tk));
        });
        const e = T0 + 5 * STEP;
        const tg = ob(seg(t, e, e + 0.5)); tag.setAttribute("opacity", seg(t, e, e + 0.1)); tag.setAttribute("transform", `translate(800 ${170 - 60 * (1 - tg)}) rotate(${-6 * (1 - tg)})`);
        const ch = ob(seg(t, e + 0.4, e + 0.9)); chip.setAttribute("opacity", seg(t, e + 0.4, e + 0.5)); chip.setAttribute("transform", `translate(800 1060) scale(${Math.max(0, ch)})`);
      };
    },
  };

  /* ---- 3. a clipboard with four rows: two ticked, two open ---- */
  SC.clipboard = {
    w: 1600, h: 1200, dur: 8, still: 8, once: true,
    build(svg, api) {
      const board = el("g", {}, svg);
      box(board, 280, 150, 1040, 960, SOFT, 40, 16);
      const paper = el("g", {}, svg);
      el("rect", { x: 340, y: 236, width: 920, height: 810, rx: 18, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, paper);
      [475, 665, 855].forEach((y) => el("path", { d: `M400 ${y} H1200`, stroke: LIL, "stroke-width": 3, "stroke-dasharray": "2 12", "stroke-linecap": "round" }, paper));
      const clip = el("g", {}, svg);
      box(clip, -140, -54, 280, 100, LIL, 28, 10);
      el("rect", { x: -40, y: -32, width: 80, height: 28, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, clip);
      box(clip, -180, 20, 360, 46, LIL, 18, 10);
      const ROWS = [["Lean proof compiles", MINT, false, 2.0], ["three axioms only", MINT, false, 2.8], ["statement fits paper", SKY, true, 3.8], ["read by experts", SKY, true, 4.9]];
      const rows = ROWS.map(([label, col, open, at], i) => {
        const y = 380 + i * 190, g = el("g", {}, svg);
        const dot = el("g", {}, g);
        const circ = el("circle", { r: 44, fill: "#fff", stroke: INK, "stroke-width": 3 }, dot);
        tf(dot, 450, y);
        fit(txt(g, 525, y + 13, label, { "font-size": 38 }), open ? 500 : 640);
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
      const t1 = el("g", {}, svg); fit(txt(t1, 166, 352, "OpenAI's ERH proof", { "font-family": SANS, "font-size": 104 }), 900); parts.push(t1);
      const t2 = el("g", {}, svg); fit(txt(t2, 166, 470, "passes Lean checks", { "font-family": SANS, "font-size": 104 }), 900); parts.push(t2);
      const ln = el("g", {}, svg); fit(txt(ln, 170, 560, "Two checks outside OpenAI, 12 Dec 2026", { "font-family": SANS, "font-size": 36, "font-weight": 500, fill: MUTE }), 880); parts.push(ln);
      let cx = 170;
      [["Lean proof compiles", MINT], ["read by experts: open", YEL]].forEach(([s, col]) => {
        const g = el("g", {}, svg);
        const ct = fit(txt(g, 0, 0, s, { "font-size": 28 }), 400), w = ct.getComputedTextLength() + 56;
        el("rect", { x: cx, y: 624, width: w, height: 66, rx: 33, fill: col, stroke: INK, "stroke-width": 2.5 }, g).after(ct);
        ct.setAttribute("x", cx + w / 2); ct.setAttribute("y", 667); ct.setAttribute("text-anchor", "middle");
        cx += w + 24; parts.push(g);
      });
      /* a small strip with a dashed yellow line and three blue dots on it */
      const strip = el("g", {}, svg);
      box(strip, 1180, 170, 220, 560, LIL, 20, 10);
      el("rect", { x: 1180, y: 170, width: 220, height: 560, rx: 20, fill: "#fff", "fill-opacity": 0.35 }, strip);
      el("path", { d: "M1290 190 V710", stroke: YEL, "stroke-width": 10, "stroke-dasharray": "24 16", "stroke-linecap": "round" }, strip);
      const dots = [300, 450, 600].map(() => { const g = el("g", {}, svg); el("circle", { r: 24, fill: BLUE, stroke: INK, "stroke-width": 3 }, g); return g; });
      return (t) => {
        const ck = oc(seg(t, 0, 0.45));
        card.setAttribute("opacity", seg(t, 0, 0.2)); card.setAttribute("transform", `translate(0 ${30 * (1 - ck)})`);
        parts.forEach((p, i) => { const k = oc(seg(t, 0.3 + i * 0.09, 0.8 + i * 0.09)); p.setAttribute("opacity", k); p.setAttribute("transform", `translate(${-30 * (1 - k)} 0)`); });
        strip.setAttribute("opacity", seg(t, 0.6, 0.9));
        dots.forEach((d, i) => { const a = 1.0 + i * 0.25, p = seg(t, a, a + 0.35), y = [300, 450, 600][i] - 200 * (1 - p * p); d.setAttribute("transform", `translate(1290 ${y})`); d.setAttribute("opacity", seg(t, a, a + 0.06)); });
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
