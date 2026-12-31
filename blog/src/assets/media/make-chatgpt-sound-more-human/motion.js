/* Bright coded scenes for "Make ChatGPT sound more human". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays once when in view and rests on a calm final frame, honours reduced motion,
   "?mgstill" shows the final frame, "?mgstill=<seconds>" freezes that moment. */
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
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const fit = (n, max) => { const L = n.getComputedTextLength(), s = parseFloat(n.getAttribute("font-size")); if (L > max) n.setAttribute("font-size", (s * max) / L); };
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "7 9", "stroke-linecap": "round", class: "mg-ring" }, g);
  const shadow = (g, x, y, w, h, rx, dx = 12, dy = 14) => el("rect", { x: x + dx, y: y + dy, width: w, height: h, rx, fill: LIL, "fill-opacity": 0.45 }, g);

  /* ---- the yellow clipboard with five rows, shared by the checklist and the title card ---- */
  const clipboard = (p, o) => {
    const g = el("g", {}, p);
    shadow(g, o.x, o.y, o.w, o.h, 24);
    el("rect", { x: o.x, y: o.y, width: o.w, height: o.h, rx: 24, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: o.x + o.pad, y: o.y + o.top, width: o.w - 2 * o.pad, height: o.h - o.top - o.pad, rx: 12, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
    const cw = o.w * 0.32, ch = o.clipH, cy0 = o.y - ch * 0.42;
    el("rect", { x: o.x + o.w / 2 - cw / 2, y: cy0, width: cw, height: ch, rx: ch * 0.32, fill: LIL, stroke: INK, "stroke-width": 3 }, g);
    el("circle", { cx: o.x + o.w / 2, cy: cy0 + ch * 0.4, r: ch * 0.15, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
    const B = o.box;
    const rows = o.rows.map((label, i) => {
      const cy = o.y + o.top + o.first + i * o.gap, bx = o.x + o.pad + o.inset;
      const r = el("g", {}, g), box = el("g", {}, r);
      tf(box, bx + B / 2, cy);
      el("rect", { x: -B / 2, y: -B / 2, width: B, height: B, rx: B * 0.22, fill: SKY, stroke: INK, "stroke-width": 2.5 }, box);
      const d = `M${-B * 0.3} ${B * 0.02} L${-B * 0.05} ${B * 0.28} L${B * 0.52} ${-B * 0.46}`;
      const under = el("path", { d, stroke: INK, "stroke-width": B * 0.19 + 5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1" }, box);
      const tick = el("path", { d, stroke: BLUE, "stroke-width": B * 0.19, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1" }, box);
      const lx = bx + B + o.labGap;
      const lab = label ? mono(r, lx, cy + o.fs * 0.36, label, o.fs) : el("rect", { x: lx, y: cy - 6, width: o.barW[i], height: 12, rx: 6, fill: MUTE, "fill-opacity": 0.35 }, r);
      const setTick = (k) => { [under, tick].forEach((n) => { n.setAttribute("stroke-dashoffset", 1 - k); n.setAttribute("opacity", k > 0.001 ? 1 : 0); }); };
      setTick(0);
      return { r, box, lab, setTick, cx: bx + B / 2, cy };
    });
    return { g, rows };
  };
  const PATTERNS = ["Big claims", "Not X but Y", "Lists of three", "ing endings", "Vague sources"];

  const SC = {};

  /* ---- 1. five rows tick in one after another ---- */
  SC.checklist = {
    dur: 8, from: 1.9,
    build(svg, api) {
      const hit = el("g", {}, svg);
      ring(hit, 168, 14, 464, 572, 34);
      const cb = clipboard(hit, { x: 190, y: 50, w: 420, h: 512, pad: 24, top: 52, first: 52, gap: 86, box: 40, inset: 26, labGap: 24, fs: 28, clipH: 54, rows: PATTERNS });
      button(hit, "Clear the ticks and run them again", () => api.replay());
      const COLS = [LIL, MINT, BLUE, YEL];
      const sparks = cb.rows.map((row) => COLS.map((c) => el("circle", { r: 6, fill: c }, row.r)));
      const T = cb.rows.map((_, i) => 2.1 + i * 0.7);
      return (t) => {
        const k = ob(seg(t, 0, 0.7)), settle = bump(t, 5.4, 5.95);
        cb.g.setAttribute("opacity", seg(t, 0, 0.2));
        cb.g.setAttribute("transform", `translate(400 306) rotate(${-1.6 * settle}) scale(${(0.94 + 0.06 * k) * (1 + 0.025 * settle)}) translate(-400 ${-306 + 70 * (1 - k)})`);
        cb.rows.forEach((row, i) => {
          const e = oc(seg(t, 0.55 + i * 0.09, 1.0 + i * 0.09));
          row.r.setAttribute("opacity", e); row.r.setAttribute("transform", `translate(${-26 * (1 - e)} 0)`);
          const pop = bump(t, T[i], T[i] + 0.38);
          tf(row.box, row.cx, row.cy, 1 + 0.2 * pop, -8 * pop);
          row.setTick(oc(seg(t, T[i] + 0.04, T[i] + 0.4)));
          row.lab.setAttribute("fill", t >= T[i] + 0.15 ? INK : MUTE);
          const s = seg(t, T[i] + 0.1, T[i] + 0.65), r = 24 + 26 * oc(s), op = s <= 0 || s >= 1 ? 0 : 1;
          sparks[i].forEach((n, j) => {
            const a = -0.15 + j * 1.5708;
            n.setAttribute("cx", row.cx + Math.cos(a) * r); n.setAttribute("cy", row.cy + Math.sin(a) * r); n.setAttribute("r", 6 * (1 - s * s)); n.setAttribute("opacity", op);
          });
        });
      };
    },
  };

  /* ---- 2. three highlights lift off the draft into a tray ---- */
  SC.swap = {
    dur: 9, from: 2.9,
    build(svg, api) {
      // tally and tray on the right
      const tally = el("g", {}, svg);
      shadow(tally, 488, 110, 274, 236, 22);
      el("rect", { x: 488, y: 110, width: 274, height: 236, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 3 }, tally);
      const ROWS = [["Lists of three", YEL, "2", 158], ["ing endings", LIL, "1", 262]].map(([name, col, n, y]) => {
        const g = el("g", {}, tally);
        el("circle", { cx: 518, cy: y - 7, r: 9, fill: col, stroke: INK, "stroke-width": 2.5 }, g);
        mono(g, 536, y, name, 20);
        const a = txt(g, 512, y + 56, n, { "font-size": 46, "font-weight": 700 });
        const to = txt(g, 548, y + 54, "to", { "font-size": 28, "font-weight": 600, fill: MUTE });
        const z = el("g", {}, g); txt(z, 0, 0, "0", { "font-size": 46, "font-weight": 700, "text-anchor": "middle" });
        return { g, a, to, z, y };
      });
      const tray = el("g", {}, svg);
      shadow(tray, 488, 392, 274, 122, 20);
      el("rect", { x: 488, y: 392, width: 274, height: 122, rx: 20, fill: SKY, stroke: INK, "stroke-width": 3 }, tray);
      el("rect", { x: 500, y: 404, width: 250, height: 98, rx: 12, fill: "#fff", "fill-opacity": 0.4, stroke: INK, "stroke-width": 2 }, tray);
      // the draft card
      const card = el("g", {}, svg);
      ring(card, 28, 58, 436, 512, 32);
      shadow(card, 46, 100, 400, 452, 24);
      el("rect", { x: 46, y: 100, width: 400, height: 452, rx: 24, fill: "#fff", stroke: INK, "stroke-width": 3 }, card);
      const LY = (j) => 172 + j * 50, W = [330, 150, 300, 150, 340, 150, 270, 220];
      const lines = W.map((w, j) => el("rect", { x: 78, y: LY(j) - 6, width: w, height: 12, rx: 6, fill: MUTE, "fill-opacity": 0.32 }, card));
      const chip = el("g", {}, card);
      const chipBg = el("rect", { x: 70, y: 78, width: 124, height: 44, rx: 22, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, chip);
      const chipTx = mono(chip, 132, 108, "draft", 22, { "text-anchor": "middle" });
      button(card, "Put the highlights back on the draft", () => api.replay());
      // the highlights, above everything so they can fly
      const HL = [[1, YEL, "lists of three"], [3, LIL, "ing endings"], [5, YEL, "lists of three"]].map(([j, col, tag], n) => {
        const g = el("g", { "pointer-events": "none" }, svg);
        el("rect", { x: -184, y: -18, width: 368, height: 36, rx: 12, fill: col, stroke: INK, "stroke-width": 2.5 }, g);
        el("rect", { x: -168, y: -6, width: 140, height: 12, rx: 6, fill: "#fff", "fill-opacity": 0.85 }, g);
        mono(g, 170, 6.5, tag, 18, { "text-anchor": "end" });
        return { g, j, hx: 246, hy: LY(j), sx: 625, sy: 480 - n * 29, T: 3.0 + n * 0.45 };
      });
      return (t) => {
        const ck = ob(seg(t, 0, 0.7));
        card.setAttribute("opacity", seg(t, 0, 0.2));
        card.setAttribute("transform", `translate(0 ${60 * (1 - ck)})`);
        // chip flips from draft to after, the last thing to land
        const f1 = seg(t, 5.7, 5.92), f2 = seg(t, 5.92, 6.35), after = t >= 5.92;
        const sy = t < 0.35 ? 0 : t < 5.7 ? ob(seg(t, 0.35, 0.75)) : !after ? 1 - io(f1) : ob(f2);
        chip.setAttribute("transform", `translate(132 100) scale(1 ${Math.max(0.001, sy)}) translate(-132 -100)`);
        chipTx.textContent = after ? "after" : "draft"; chipBg.setAttribute("fill", after ? MINT : SOFT);
        lines.forEach((n, j) => {
          const e = oc(seg(t, 0.5 + j * 0.07, 0.9 + j * 0.07));
          const h = HL.find((x) => x.j === j);
          if (h && t >= h.T) n.setAttribute("width", 250 * oc(seg(t, h.T + 0.75, h.T + 1.2)));
          else n.setAttribute("width", W[j] * e);
          n.setAttribute("opacity", e > 0 ? 1 : 0);
        });
        HL.forEach((h, n) => {
          const e = ob(seg(t, 1.6 + n * 0.12, 2.05 + n * 0.12)), p = io(seg(t, h.T, h.T + 0.9)), lift = bump(t, h.T - 0.12, h.T + 0.16);
          const x = h.hx + (h.sx - h.hx) * p, y = h.hy + (h.sy - h.hy) * p - 120 * Math.sin(Math.PI * p) - 6 * lift;
          tf(h.g, x, y, (0.6 + 0.4 * e) * (1 - 0.36 * p) * (1 + 0.04 * lift), -5 * Math.sin(Math.PI * p));
          h.g.setAttribute("opacity", seg(t, 1.6 + n * 0.12, 1.75 + n * 0.12));
        });
        const land = HL.reduce((s, h) => s + bump(t, h.T + 0.88, h.T + 1.12), 0);
        const tk = ob(seg(t, 2.3, 2.85));
        tray.setAttribute("opacity", seg(t, 2.3, 2.45)); tray.setAttribute("transform", `translate(0 ${40 * (1 - tk) + 5 * land})`);
        const ak = ob(seg(t, 2.0, 2.55));
        tally.setAttribute("opacity", seg(t, 2.0, 2.15)); tally.setAttribute("transform", `translate(${40 * (1 - ak)} 0)`);
        ROWS.forEach((r, i) => {
          const L = 5.05 + i * 0.22, k = ob(seg(t, L, L + 0.45)), o = oc(seg(t, L, L + 0.3));
          r.g.setAttribute("opacity", oc(seg(t, 2.15 + i * 0.1, 2.55 + i * 0.1)));
          r.a.setAttribute("fill", t >= L ? MUTE : INK);
          r.to.setAttribute("opacity", o); r.to.setAttribute("transform", `translate(${-14 * (1 - o)} 0)`);
          r.z.setAttribute("transform", `translate(610 ${r.y + 56}) scale(${Math.max(0.001, k)})`); r.z.setAttribute("opacity", k > 0.001 ? 1 : 0);
        });
      };
    },
  };

  /* ---- 3. the dash leaves the shelf for the historical box ---- */
  SC.shelf = {
    dur: 8, from: 2.0,
    build(svg, api) {
      svg = el("g", { transform: "translate(0 -64)" }, svg);
      const shelf = el("g", {}, svg);
      [124, 392].forEach((x) => el("path", { d: `M${x} 290 V368 L${x + 54} 290 Z`, fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, shelf));
      shadow(shelf, 60, 250, 400, 42, 12, 10, 10);
      el("rect", { x: 60, y: 250, width: 400, height: 42, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, shelf);
      const shelfTx = mono(shelf, 260, 279, "current signs", 22, { "text-anchor": "middle" });
      // box: opening behind the dash, front and side in front of it
      const boxBack = el("g", {}, svg);
      el("path", { d: "M430 360 L462 328 H762 L730 360 Z", fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, boxBack);
      const trail = el("path", { d: "M466 230 Q562 214 604 318", fill: "none", stroke: LIL, "stroke-width": 4, "stroke-dasharray": "2 12", "stroke-linecap": "round" }, svg);
      const dash = el("g", {}, svg);
      el("rect", { x: -100, y: -12, width: 200, height: 24, rx: 12, fill: INK }, dash);
      const box = el("g", {}, svg);
      ring(box, 414, 308, 366, 244, 26);
      el("path", { d: "M730 360 L762 328 V498 L730 530 Z", fill: LIL, "fill-opacity": 0.6, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, box);
      shadow(box, 430, 360, 300, 170, 10, 10, 10).setAttribute("fill-opacity", 0.3);
      el("rect", { x: 430, y: 360, width: 300, height: 170, rx: 10, fill: LIL, stroke: INK, "stroke-width": 3 }, box);
      const boxTx = mono(box, 580, 414, "historical", 28, { "text-anchor": "middle" });
      const tag = el("g", {}, box);
      el("rect", { x: 452, y: 448, width: 266, height: 52, rx: 12, fill: SKY, stroke: INK, "stroke-width": 2.5 }, tag);
      el("circle", { cx: 470, cy: 474, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
      const tagTx = mono(tag, 488, 480, "2022 to September 2026", 16);
      button(box, "Lift the dash out and file it again", () => api.replay());
      const B0 = [430, 238], B1 = [540, 226], B2 = [600, 360];
      return (t) => {
        const sk = ob(seg(t, 0, 0.7));
        shelf.setAttribute("opacity", seg(t, 0, 0.2)); shelf.setAttribute("transform", `translate(${-60 * (1 - sk)} 0)`);
        shelfTx.setAttribute("opacity", oc(seg(t, 0.45, 0.85)));
        const bk = ob(seg(t, 1.0, 1.6)), land = bump(t, 4.35, 4.75);
        const bt = `translate(580 530) scale(${1 + 0.04 * land} ${1 - 0.06 * land}) translate(-580 ${-530 + 90 * (1 - bk)})`;
        [box, boxBack].forEach((n) => { n.setAttribute("transform", bt); n.setAttribute("opacity", seg(t, 1.0, 1.15)); });
        boxTx.setAttribute("opacity", oc(seg(t, 1.35, 1.75)));
        // the dash: drops onto the shelf, slides to the edge, falls into the box
        let x, y, r = 0;
        if (t < 2.2) { const d = ob(seg(t, 0.6, 1.2)); x = 230; y = 150 + (B0[1] - 150) * d; }
        else if (t < 3.3) { x = 230 + (B0[0] - 230) * io(seg(t, 2.2, 3.3)); y = B0[1]; }
        else {
          const u = io(seg(t, 3.3, 4.35)), v = 1 - u;
          x = v * v * B0[0] + 2 * v * u * B1[0] + u * u * B2[0];
          y = v * v * B0[1] + 2 * v * u * B1[1] + u * u * B2[1];
          r = 30 * Math.sin(Math.PI * Math.min(u * 1.3, 1)) * v - 22 * u;
        }
        y -= 12 * bump(t, 4.35, 4.7);
        tf(dash, x, y, 1, r); dash.setAttribute("opacity", seg(t, 0.6, 0.7));
        trail.setAttribute("opacity", 0.9 * oc(seg(t, 4.4, 5.0)));
        // the tag swings in and its words land last
        const g = ob(seg(t, 4.9, 5.6));
        tag.setAttribute("transform", `rotate(${-28 * (1 - g)} 470 474)`); tag.setAttribute("opacity", seg(t, 4.9, 5.05));
        const w = oc(seg(t, 5.45, 5.95));
        tagTx.setAttribute("opacity", w); tagTx.setAttribute("transform", `translate(0 ${8 * (1 - w)})`);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, from: 0,
    build(svg) {
      const title = txt(svg, 60, 250, "Make ChatGPT sound more human", { "font-size": 44, "font-weight": 700 });
      fit(title, 640);
      el("path", { d: "M64 284 H330", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      txt(svg, 62, 338, "Wikipedia's AI signs", { "font-size": 30, "font-weight": 500, fill: MUTE });
      const cb = clipboard(svg, { x: 756, y: 102, w: 168, h: 350, pad: 14, top: 38, first: 38, gap: 60, box: 28, inset: 12, labGap: 12, clipH: 40, barW: [80, 62, 84, 56, 74], rows: [0, 0, 0, 0, 0] });
      return (t) => {
        const k = ob(seg(t, 0, 0.7));
        cb.g.setAttribute("transform", `rotate(3 840 277) translate(0 ${50 * (1 - k)})`);
        cb.rows.forEach((row, i) => row.setTick(oc(seg(t, 0.8 + i * 0.25, 1.15 + i * 0.25))));
      };
    },
  };

  /* ---- player: plays once in view, rests on the final frame, a tap rewinds and replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600, END = sc.dur;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let t = 0, raf = 0, last = null, seen = false, back = null, wait = 0;
    let draw = () => {};
    const step = (now) => {
      const dt = last == null ? 0 : Math.min(0.05, (now - last) / 1000); last = now;
      if (back) { back.k += dt / back.len; t = back.a + (back.b - back.a) * io(cl(back.k)); if (back.k >= 1) { t = back.b; back = null; } }
      else t = Math.min(END, t + dt);
      draw(t);
      if (seen && (back || t < END)) raf = requestAnimationFrame(step); else { raf = 0; last = null; }
    };
    const play = () => { if (!raf && seen && !calm) { last = null; raf = requestAnimationFrame(step); } };
    const api = {
      replay: () => {
        if (calm) { clearTimeout(wait); draw(sc.from); wait = setTimeout(() => draw(END), 900); return; }
        back = { a: t, b: Math.min(t, sc.from), k: 0, len: cl(0.45 + (t - sc.from) * 0.08, 0.5, 0.95) }; play();
      },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? END : fixed); return; }
    draw(calm ? END : 0);
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { play(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { cancelAnimationFrame(raf); raf = 0; last = null; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
