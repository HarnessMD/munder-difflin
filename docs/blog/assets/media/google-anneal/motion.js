/* Bright coded scenes for "What Is Google Anneal?". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill=<s>" freezes a frame, "?mgstill" alone shows the final frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": 24, "font-weight": 700, "text-anchor": "middle" }, a));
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
  const ringRect = (g, x, y, w, h, r) => el("rect", { x, y, width: w, height: h, rx: r, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7", class: "mg-ring" }, g);

  /* a key drawn hanging from its hole at 0,0, pointing down */
  const key = (p, col, s = 1) => {
    const g = el("g", {}, p), k = el("g", { transform: `scale(${s})` }, g);
    el("rect", { x: -9, y: 40, width: 18, height: 158, rx: 5, fill: col, stroke: INK, "stroke-width": 3 }, k);
    el("path", { d: "M9 158 H26 V172 H9 M9 180 H22 V192 H9", fill: col, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, k);
    el("circle", { cx: 0, cy: 22, r: 30, fill: col, stroke: INK, "stroke-width": 3 }, k);
    el("circle", { cx: 0, cy: 6, r: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, k);
    return g;
  };
  /* a yellow split ring: yellow band with crisp ink edges */
  const ring = (p, cx, cy, r, w = 10) => {
    el("circle", { cx, cy, r, fill: "none", stroke: INK, "stroke-width": w + 6 }, p);
    el("circle", { cx, cy, r, fill: "none", stroke: YEL, "stroke-width": w }, p);
  };

  const SC = {};

  /* ---- 1. keyring: program, specification, proof, then a receipt ---- */
  SC.keyring = {
    dur: 9,
    build(svg, api) {
      const C = [400, 112], R = 60, A = [40, 0, -40], ROT = [40, 0, -40];
      const KEYS = [["program", BLUE], ["specification", LIL], ["proof", MINT]];
      const pv = A.map((a) => [C[0] - R * Math.sin(a * Math.PI / 180), C[1] + R * Math.cos(a * Math.PI / 180)]);
      const keys = KEYS.map(([, col], i) => key(svg, col));
      const labels = KEYS.map(([s], i) => mono(svg, 0, 0, s, { "font-size": 24 }));
      const hit = el("g", {}, svg);
      el("circle", { cx: C[0], cy: C[1], r: 86, fill: "#fff", "fill-opacity": 0 }, hit);
      el("circle", { cx: C[0], cy: C[1], r: 86, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7", class: "mg-ring" }, hit);
      const rg = el("g", {}, hit); ring(rg, C[0], C[1], R, 11);
      button(hit, "Replay the swing of the three keys", () => api.replay());
      const tag = el("g", {}, svg), tagIn = el("g", {}, tag);
      el("rect", { x: -82, y: -30, width: 164, height: 62, rx: 14, fill: LIL, transform: "translate(7 7)" }, tagIn);
      el("rect", { x: -82, y: -30, width: 164, height: 62, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 3 }, tagIn);
      el("circle", { cx: -60, cy: 1, r: 7, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tagIn);
      mono(tagIn, 10, 10, "receipt", { "font-size": 26 });
      const SW = [2.1, 3.2, 4.3];
      return (t) => {
        const rk = ob(seg(t, 0, 0.6));
        rg.setAttribute("transform", `translate(${C[0]} ${C[1]}) scale(${rk}) translate(${-C[0]} ${-C[1]})`);
        keys.forEach((g, i) => {
          const e = seg(t, 0.5 + i * 0.1, 1.1 + i * 0.1), u = t - SW[i];
          const sw = u > 0 && u < 2.2 ? 20 * Math.sin(2 * Math.PI * 1.3 * u) * Math.exp(-2.6 * u) * oc(seg(u, 0, 0.12)) : 0;
          const r = ROT[i] + sw;
          g.setAttribute("opacity", e > 0 ? 1 : 0);
          g.setAttribute("transform", `translate(${pv[i][0]} ${pv[i][1] - 40 * (1 - ob(e))}) rotate(${r})`);
          const a = r * Math.PI / 180, d = 226, lx = pv[i][0] - Math.sin(a) * d, ly = pv[i][1] + Math.cos(a) * d + 30;
          const le = oc(seg(t, 1.2 + i * 0.09, 1.7 + i * 0.09));
          labels[i].setAttribute("x", lx); labels[i].setAttribute("y", ly + 14 * (1 - le)); labels[i].setAttribute("opacity", le);
        });
        const tk = seg(t, 6.3, 6.95);
        tag.setAttribute("opacity", tk > 0 ? 1 : 0);
        tf(tag, 400, 500 - 24 * (1 - oc(tk)), 0.6 + 0.4 * ob(tk));
      };
    },
  };

  /* ---- 2. magnifier over the receipt: proven, assumed, isn't correct ---- */
  SC.magnifier = {
    dur: 9,
    build(svg, api) {
      const LINES = ["proven", "assumed", "isn't correct"], LY = [182, 276, 370], X0 = 236, X1 = 564, T0 = 60, B = 452;
      let zig = `M${X0} ${T0} H${X1} V${B}`;
      for (let x = X1, i = 0; x > X0; x -= 20.5, i++) zig += ` L${x - 10.25} ${B + 14} L${x - 20.5} ${B}`;
      zig += " Z";
      const rec = el("g", {}, svg);
      el("path", { d: zig, fill: "#fff", "fill-opacity": 0, transform: "translate(0 0)" }, rec);
      el("path", { d: zig, fill: LIL, transform: "translate(9 9)" }, rec);
      el("path", { d: zig, fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, rec);
      el("path", { d: `M${X0 + 34} 112 H${X1 - 34}`, stroke: MUTE, "stroke-width": 3, "stroke-dasharray": "3 10", "stroke-linecap": "round" }, rec);
      ringRect(rec, X0 - 16, T0 - 16, X1 - X0 + 42, B - T0 + 48, 18);
      button(rec, "Send the lens back to the top", () => api.replay());
      const rows = LINES.map((s, i) => {
        const g = el("g", {}, svg);
        const hl = el("rect", { x: 268, y: LY[i] - 38, width: 264, height: 56, rx: 12, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
        const tx = txt(g, 290, LY[i], s, { "font-family": MONO, "font-size": 28, "font-weight": 700 });
        return { g, hl, tx };
      });
      const lens = el("g", {}, svg), lensIn = el("g", {}, lens);
      el("path", { d: "M44 44 L94 94", stroke: INK, "stroke-width": 24, "stroke-linecap": "round" }, lensIn);
      el("path", { d: "M44 44 L94 94", stroke: SKY, "stroke-width": 17, "stroke-linecap": "round" }, lensIn);
      el("circle", { r: 54, fill: "none", stroke: INK, "stroke-width": 20 }, lensIn);
      el("circle", { r: 54, fill: "none", stroke: SKY, "stroke-width": 13 }, lensIn);
      const Y0 = 96, Y1 = 470, S0 = 2.1, S1 = 6.7, LX = 410;
      const ly = (t) => Y0 + (Y1 - Y0) * io(seg(t, S0, S1));
      const when = LY.map((y) => { for (let t = S0; t < S1; t += 0.01) if (ly(t) >= y - 10) return t; return S1; });
      return (t) => {
        const e = oc(seg(t, 0, 0.7));
        rec.setAttribute("opacity", e); rec.setAttribute("transform", `translate(0 ${30 * (1 - e)})`);
        rows.forEach((r, i) => {
          const a = oc(seg(t, 0.55 + i * 0.1, 1.1 + i * 0.1));
          r.g.setAttribute("opacity", a); r.g.setAttribute("transform", `translate(${18 * (1 - a)} 0)`);
          const k = ob(seg(t, when[i], when[i] + 0.45));
          r.hl.setAttribute("opacity", k > 0 ? 1 : 0);
          r.hl.setAttribute("transform", `translate(268 0) scale(${k} 1) translate(-268 0)`);
        });
        const le = seg(t, 1.3, 1.9);
        lens.setAttribute("opacity", le > 0 ? 1 : 0);
        tf(lens, LX, ly(t), 1);
        tf(lensIn, 0, 0, 0.5 + 0.5 * ob(le));
      };
    },
  };

  /* ---- 3. ruler with three stages, a marker stops at Stage 0 ---- */
  SC.ruler = {
    dur: 8,
    build(svg, api) {
      const X0 = 80, X1 = 720, Y = 312, H = 72, ST = [250, 420, 590], MS = 112;
      const rul = el("g", {}, svg), rulIn = el("g", {}, rul);
      el("rect", { x: X0, y: Y, width: X1 - X0, height: H, rx: 12, fill: LIL, transform: "translate(7 7)" }, rulIn);
      el("rect", { x: X0, y: Y, width: X1 - X0, height: H, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, rulIn);
      for (let x = X0 + 25; x < X1 - 10; x += 34) if (!ST.some((s) => Math.abs(s - x) < 12)) el("path", { d: `M${x} ${Y} V${Y + 16}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, rulIn);
      el("rect", { x: X0 - 6, y: Y - 6, width: 0, height: 0, fill: "none" }, rulIn);
      const hit = el("g", {}, svg);
      el("rect", { x: X0 - 20, y: Y - 20, width: X1 - X0 + 47, height: H + 120, rx: 20, fill: "#fff", "fill-opacity": 0 }, hit);
      ringRect(hit, X0 - 20, Y - 20, X1 - X0 + 47, H + 120, 20);
      button(hit, "Slide the marker back to the start", () => api.replay());
      hit.appendChild(rul);
      const marks = ST.map((x, i) => {
        const g = el("g", {}, hit);
        el("path", { d: `M${x} ${Y} V${Y + 38}`, stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, g);
        mono(g, x, Y + H + 52, `Stage ${i}`, { "font-size": 26 });
        return g;
      });
      const mk = el("g", {}, svg), mkIn = el("g", {}, mk);
      el("path", { d: "M-30 -76 H30 V-32 L0 -2 L-30 -32 Z", fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, mkIn);
      el("circle", { cx: 0, cy: -48, r: 9, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, mkIn);
      const tag = el("g", {}, mk), tagIn = el("g", {}, tag);
      el("path", { d: "M0 -76 V-108", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, tagIn);
      el("rect", { x: -72, y: -172, width: 144, height: 64, rx: 14, fill: LIL, transform: "translate(7 7)" }, tagIn);
      el("rect", { x: -72, y: -172, width: 144, height: 64, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 3 }, tagIn);
      mono(tagIn, 0, -130, "alpha", { "font-size": 28 });
      return (t) => {
        const r = oc(seg(t, 0, 0.7));
        rulIn.setAttribute("transform", `translate(${X0} 0) scale(${0.3 + 0.7 * r} 1) translate(${-X0} 0)`); rulIn.setAttribute("opacity", r > 0 ? cl(r * 3) : 0);
        marks.forEach((g, i) => { const k = oc(seg(t, 0.8 + i * 0.1, 1.3 + i * 0.1)); g.setAttribute("opacity", k); g.setAttribute("transform", `translate(0 ${16 * (1 - k)})`); });
        const d = seg(t, 1.6, 2.2), s = ob(seg(t, 2.5, 4.4));
        mk.setAttribute("opacity", d > 0 ? 1 : 0);
        tf(mk, MS + (ST[0] - MS) * s, Y - 2 - 50 * (1 - ob(d)));
        const k = seg(t, 4.9, 5.5);
        tag.setAttribute("opacity", k > 0 ? 1 : 0);
        tagIn.setAttribute("transform", `translate(0 -76) scale(${ob(k)}) translate(0 76)`);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3,
    build(svg) {
      const card = el("g", {}, svg);
      el("rect", { x: 48, y: 46, width: 856, height: 440, rx: 30, fill: LIL, transform: "translate(10 10)" }, card);
      el("rect", { x: 48, y: 46, width: 856, height: 440, rx: 30, fill: SOFT, stroke: INK, "stroke-width": 3 }, card);
      const lines = [txt(svg, 100, 158, "What Is Google Anneal?", { "font-size": 58, "font-weight": 700 }),
        txt(svg, 100, 232, "Rust Formal Verification", { "font-size": 46, "font-weight": 600 }),
        txt(svg, 100, 290, "in Lean 4", { "font-size": 46, "font-weight": 600 })];
      const sub = txt(svg, 100, 366, "Alpha, Stage 0", { "font-size": 28, "font-weight": 500, fill: MUTE });
      const chip = el("g", {}, svg);
      el("rect", { x: 100, y: 394, width: 336, height: 54, rx: 27, fill: YEL, stroke: INK, "stroke-width": 3 }, chip);
      mono(chip, 268, 429, "Bundled Lean v4.35.0", { "font-size": 22 });
      const kr = el("g", {}, svg), K = [[-16, BLUE, 30], [0, LIL, 0], [16, MINT, -30]];
      const ks = K.map(([dx, col]) => key(kr, col, 0.42));
      ring(kr, 0, 0, 30, 8);
      return (t) => {
        const c = oc(seg(t, 0, 0.5)); card.setAttribute("opacity", c); card.setAttribute("transform", `translate(0 ${20 * (1 - c)})`);
        [...lines, sub].forEach((n, i) => { const k = oc(seg(t, 0.25 + i * 0.09, 0.75 + i * 0.09)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(${16 * (1 - k)} 0)`); });
        const ck = seg(t, 0.85, 1.35); chip.setAttribute("opacity", ck > 0 ? 1 : 0);
        chip.setAttribute("transform", `translate(268 421) scale(${ob(ck)}) translate(-268 -421)`);
        const kk = seg(t, 1.0, 1.5), u = t - 1.2;
        kr.setAttribute("opacity", kk > 0 ? 1 : 0);
        tf(kr, 800, 236 - 30 * (1 - ob(kk)), 1, u > 0 ? 10 * Math.sin(2 * Math.PI * 1.3 * u) * Math.exp(-3 * u) : 0);
        ks.forEach((g, i) => tf(g, K[i][0], 26 - Math.abs(K[i][0]) * 0.4, 1, K[i][2]));
      };
    },
  };

  /* ---- player: plays once in view and rests on the final frame; replay rewinds smoothly, then plays again ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RW = 0.8;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let off = 0, raf = 0, seen = false, started = false, rw = null;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    const cur = () => {
      if (calm) return sc.dur;
      if (!started) return 0;
      const now = clock();
      if (rw) { const k = (now - rw.at) / RW; if (k < 1) return rw.from * (1 - io(k)); off = -(rw.at + RW); rw = null; }
      return cl(now + off, 0, sc.dur);
    };
    let draw = () => {};
    const tick = () => { cancelAnimationFrame(raf); const t = cur(); draw(t); if (seen && !calm && (rw || t < sc.dur)) raf = requestAnimationFrame(tick); };
    const api = { replay: () => { if (calm) { draw(sc.dur); return; } if (!started) { started = true; off = -clock(); } else rw = { from: cur(), at: clock() }; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.dur : cl(fixed, 0, sc.dur)); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) {
        if (!started) { started = true; off = -clock(); }
        tick();
        if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); }
      } else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    draw(cur());
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
