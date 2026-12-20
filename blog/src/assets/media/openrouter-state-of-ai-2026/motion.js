/* Bright coded scenes for "OpenRouter State of AI 2026: Key Numbers and Top Models". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": 18, "font-weight": 700 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const about = (n, cx, cy, sx, sy = sx, dx = 0, dy = 0) => n.setAttribute("transform", `translate(${cx + dx} ${cy + dy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (p, x, y, w, h, rx = 26) => el("rect", { x, y, width: w, height: h, rx, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 7", class: "mg-ring" }, p);
  /* one tap toggles a state; a second tap eases it back (the reset). Returns linear progress 0 to 1. */
  const toggle = (api, d = 1.2) => {
    let from = 0, to = 0, st = -99;
    const val = (now) => from + (to - from) * seg(now, st, st + (api.calm ? 0.001 : d));
    return { val, flip: () => { const now = api.now(); from = val(now); to = to ? 0 : 1; st = now; api.poke(); } };
  };
  const card = (p, x, y, w, h, fill, shade = LIL, r = 20) => {
    el("rect", { x: x + 8, y: y + 8, width: w, height: h, rx: r, fill: shade }, p);
    return el("rect", { x, y, width: w, height: h, rx: r, fill, stroke: INK, "stroke-width": 3 }, p);
  };
  const bead = (p, fill, rx = 12, ry = 15) => {
    const g = el("g", {}, p);
    el("ellipse", { rx, ry, fill, stroke: INK, "stroke-width": 2.5 }, g);
    el("path", { d: `M${-rx * 0.45} ${-ry * 0.45} Q0 ${-ry * 0.7} ${rx * 0.45} ${-ry * 0.45}`, stroke: "#fff", "stroke-width": 2.5, fill: "none", "stroke-linecap": "round", opacity: 0.8 }, g);
    return g;
  };

  const SC = {};

  /* ---- 1. the abacus: beads slide from 127 trillion to 3.13 quadrillion ---- */
  SC.abacus = {
    dur: 9, still: 9,
    build(svg, api) {
      const top = el("g", {}, svg);
      card(top, 260, 36, 280, 96, SOFT);
      txt(top, 400, 101, "25 times", { "text-anchor": "middle", "font-size": 48, "font-weight": 700 });
      const ab = el("g", {}, svg);
      ring(ab, 48, 154, 704, 424, 30);
      el("rect", { x: 60, y: 166, width: 680, height: 400, rx: 24, fill: SKY, stroke: INK, "stroke-width": 3 }, ab);
      el("rect", { x: 80, y: 186, width: 640, height: 360, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 3 }, ab);
      el("rect", { x: 100, y: 204, width: 600, height: 324, rx: 16, fill: YEL, stroke: INK, "stroke-width": 3 }, ab);
      el("rect", { x: 122, y: 226, width: 556, height: 280, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, ab);
      const R = [292, 384, 476];
      el("path", { d: `M140 ${R[0]} H340`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, ab);
      el("rect", { x: 338, y: R[0] - 20, width: 10, height: 40, rx: 4, fill: YEL, stroke: INK, "stroke-width": 2.5 }, ab);
      el("path", { d: `M140 ${R[1]} H660`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, ab);
      el("path", { d: `M140 ${R[2]} H660`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, ab);
      const mark = 140 + 520 * 0.79;
      el("path", { d: `M${mark} ${R[2] - 22} V${R[2] + 22}`, stroke: MUTE, "stroke-width": 2.5, "stroke-dasharray": "4 4" }, ab);
      const l1 = mono(ab, 140, R[0] - 28, "127 trillion"), l2 = mono(ab, 140, R[1] - 28, "3.13 quadrillion"), l3 = mono(ab, 140, R[2] - 28, "agents 79%");
      const blue = Array.from({ length: 8 }, (_, i) => ({ n: bead(ab, BLUE), sx: 152 + i * 25, tx: 158 + i * 69 }));
      const mint = Array.from({ length: 6 }, (_, i) => ({ n: bead(ab, MINT), sx: 152 + i * 25, tx: 160 + i * ((mark - 172 - 160) / 5) }));
      const tog = toggle(api, 1.3);
      button(ab, "Abacus: tap to move the mint beads to the agents 79% row", tog.flip);
      return (t, now) => {
        const e = oc(seg(t, 0, 0.7));
        ab.setAttribute("opacity", e); ab.setAttribute("transform", `translate(0 ${30 * (1 - e)})`);
        const lab = (n, a, b) => { const k = oc(seg(t, a, b)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(${-24 * (1 - k)} 0)`); };
        lab(l1, 0.5, 0.9); lab(l3, 1.1, 1.5); lab(l2, 4.6, 5.1);
        blue.forEach((b, i) => {
          const a = ob(seg(t, 0.7 + i * 0.08, 1.05 + i * 0.08)), s = io(seg(t, 1.6 + i * 0.1, 2.7 + i * 0.1));
          const land = Math.sin(Math.PI * seg(t, 2.7 + i * 0.1, 2.95 + i * 0.1));
          tf(b.n, b.sx + (b.tx - b.sx) * s, R[0] + (R[1] - R[0]) * s - 46 * Math.sin(Math.PI * s), Math.max(0, a) * (1 + 0.1 * land));
        });
        const p = tog.val(now);
        mint.forEach((b, i) => {
          const a = oc(seg(t, 1.2 + i * 0.08, 1.5 + i * 0.08)), s = io(cl(p * 1.5 - (5 - i) * 0.1));
          tf(b.n, b.sx + (b.tx - b.sx) * s, R[2] - 10 * Math.sin(Math.PI * s), a);
        });
        const c = seg(t, 3.9, 4.5);
        top.setAttribute("opacity", seg(t, 3.9, 4.05));
        about(top, 400, 84, 0.6 + 0.4 * ob(c));
      };
    },
  };

  /* ---- 2. the trophy between the tokens plate and the spend plate ---- */
  SC.trophy = {
    dur: 9, still: 9,
    build(svg, api) {
      const root = el("g", { transform: "translate(0 -50)" }, svg);
      const plate = (x, head, lines, ys) => {
        const g = el("g", {}, root);
        card(g, x, 196, 240, 184, LIL, SOFT, 18);
        txt(g, x + 20, 240, head, { "font-size": 28, "font-weight": 700 });
        return { g, ls: lines.map((s, i) => mono(g, x + 20, ys[i], s, { "font-size": 19 })) };
      };
      const L = plate(28, "tokens:", ["DeepSeek V4.1", "Flash 1017", "29 of 37 tasks"], [284, 312, 354]);
      const Rt = plate(532, "spend:", ["Claude Opus 5.5", "18 tasks"], [290, 340]);
      const hit = el("g", {}, root);
      ring(hit, 244, 140, 312, 420, 30);
      const stand = el("g", {}, hit);
      card(stand, 262, 468, 276, 78, SOFT, LIL, 14);
      const tro = el("g", {}, hit), turn = el("g", {}, tro);
      [1, -1].forEach((s) => {
        const d = `M${-78 * s} -284 C${-142 * s} -284 ${-134 * s} -212 ${-60 * s} -204`;
        el("path", { d, stroke: INK, "stroke-width": 16, fill: "none", "stroke-linecap": "round" }, turn);
        el("path", { d, stroke: YEL, "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, turn);
      });
      el("rect", { x: -14, y: -176, width: 28, height: 100, fill: YEL, stroke: INK, "stroke-width": 3 }, turn);
      el("path", { d: "M-84 -300 H84 Q88 -196 0 -168 Q-88 -196 -84 -300 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, turn);
      el("path", { d: "M-52 -282 Q-50 -228 -18 -200", stroke: "#fff", "stroke-width": 8, fill: "none", "stroke-linecap": "round", opacity: 0.75 }, turn);
      el("rect", { x: -42, y: -92, width: 84, height: 24, rx: 8, fill: YEL, stroke: INK, "stroke-width": 3 }, turn);
      el("rect", { x: -76, y: -68, width: 152, height: 68, rx: 10, fill: YEL, stroke: INK, "stroke-width": 3 }, turn);
      el("path", { d: "M-46 -34 H46", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, turn);
      const rib = el("g", {}, hit);
      el("path", { d: "M282 488 H518 L504 507 L518 526 H282 L296 507 Z", fill: SKY, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, rib);
      mono(rib, 400, 514, "14% of spend", { "text-anchor": "middle", "font-size": 20 });
      const tog = toggle(api, 1.1);
      button(hit, "Trophy: tap to lift the 14% of spend ribbon", tog.flip);
      return (t, now) => {
        const s = oc(seg(t, 0, 0.6));
        stand.setAttribute("opacity", s); stand.setAttribute("transform", `translate(0 ${40 * (1 - s)})`);
        const g = ob(seg(t, 0.4, 1.2));
        tro.setAttribute("transform", `translate(400 468) scale(${0.2 + 0.8 * g})`); tro.setAttribute("opacity", seg(t, 0.4, 0.55));
        const a = 2 * Math.PI * io(seg(t, 1.2, 8.4));
        turn.setAttribute("transform", `scale(${0.775 + 0.225 * Math.cos(a)} 1)`);
        [L, Rt].forEach((P, i) => {
          const k = oc(seg(t, 1.3 + i * 0.12, 2.0 + i * 0.12));
          P.g.setAttribute("opacity", k); P.g.setAttribute("transform", `translate(${(i ? 60 : -60) * (1 - k)} 0)`);
          P.ls.forEach((n, j) => n.setAttribute("opacity", oc(seg(t, 1.9 + i * 0.12 + j * 0.1, 2.3 + i * 0.12 + j * 0.1))));
        });
        const r = ob(seg(t, 3.0, 3.6)), p = tog.val(now), up = ob(cl(p)) , sway = Math.sin(Math.PI * p) * 4;
        rib.setAttribute("opacity", seg(t, 3.0, 3.15));
        rib.setAttribute("transform", `translate(0 ${-24 * (1 - r) - 384 * up}) rotate(${sway} 400 507)`);
      };
    },
  };

  /* ---- 3. the signpost: three arms and a price that counts down ---- */
  SC.signpost = {
    dur: 9.5, still: 9.5,
    build(svg, api) {
      const sign = el("g", {}, svg);
      card(sign, 280, 40, 240, 104, SOFT, LIL, 18);
      const price = txt(sign, 400, 113, "$0.88", { "text-anchor": "middle", "font-size": 60, "font-weight": 700 });
      const hit = el("g", {}, svg);
      ring(hit, 120, 158, 560, 260, 26);
      const pole = el("rect", { x: 388, y: 140, width: 24, height: 404, rx: 6, fill: BLUE, stroke: INK, "stroke-width": 3 }, hit);
      el("rect", { x: 330, y: 536, width: 140, height: 26, rx: 13, fill: BLUE, stroke: INK, "stroke-width": 3 }, hit);
      const ARMS = [[1, 210, YEL, "caching 33"], [-1, 300, MINT, "open weight 28"], [1, 390, LIL, "input heavy 16"]];
      const arms = ARMS.map(([sd, y, col, label]) => {
        const g = el("g", {}, hit), spin = el("g", {}, g), shape = el("g", {}, spin);
        tf(g, sd > 0 ? 412 : 388, y);
        el("path", { d: `M0 -28 H${236 * sd} L${266 * sd} 0 L${236 * sd} 28 H0 Z`, fill: col, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, shape);
        const lab = mono(spin, 122 * sd, 7, label, { "text-anchor": "middle", "font-size": 21 });
        el("circle", { cx: -12 * sd, cy: 0, r: 5, fill: INK }, g);
        return { spin, shape, lab };
      });
      const arrow = el("g", {}, svg);
      el("path", { d: "M372 462 H296 V436 L240 484 L296 532 V506 H372 Z", fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, arrow);
      const pct = txt(svg, 226, 506, "84%", { "text-anchor": "end", "font-size": 60, "font-weight": 700 });
      const tog = toggle(api, 1.5);
      button(hit, "Signpost: tap to spin the arms and point to 84%", tog.flip);
      return (t, now) => {
        const pk = oc(seg(t, 0, 0.6));
        about(pole, 400, 544, 1, Math.max(0.01, pk));
        hit.setAttribute("opacity", seg(t, 0, 0.15));
        const sk = ob(seg(t, 0.5, 1.1));
        sign.setAttribute("opacity", seg(t, 0.5, 0.65)); sign.setAttribute("transform", `translate(0 ${-40 * (1 - sk)})`);
        const p = tog.val(now);
        arms.forEach((A, i) => {
          const gk = ob(seg(t, 1.3 + i * 0.9, 1.9 + i * 0.9));
          A.shape.setAttribute("transform", `scale(${Math.max(0, gk)} 1)`);
          A.lab.setAttribute("opacity", oc(seg(t, 1.75 + i * 0.9, 2.1 + i * 0.9)));
          const a = 2 * Math.PI * io(cl(p * 1.3 - i * 0.15));
          A.spin.setAttribute("transform", `scale(${Math.cos(a)} 1)`);
        });
        const v = 0.88 - 0.74 * io(seg(t, 4.0, 6.0));
        price.textContent = "$" + v.toFixed(2);
        about(price, 400, 92, 1 + 0.12 * Math.sin(Math.PI * seg(t, 6.0, 6.4)));
        const ak = ob(seg(p, 0.45, 1));
        arrow.setAttribute("opacity", seg(p, 0.45, 0.6)); arrow.setAttribute("transform", `translate(${50 * (1 - ak)} 0)`);
        pct.setAttribute("opacity", oc(seg(p, 0.7, 1)));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      card(svg, 40, 40, 872, 440, SOFT, LIL, 28);
      txt(svg, 92, 150, "OpenRouter State of AI 2026:", { "font-size": 48, "font-weight": 700 });
      txt(svg, 92, 212, "Key Numbers and Top Models", { "font-size": 48, "font-weight": 700 });
      el("path", { d: "M94 240 H470", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round" }, svg);
      txt(svg, 92, 300, "Tokens rose 25 times to 3.13 quadrillion", { "font-size": 28, "font-weight": 500, fill: MUTE });
      el("rect", { x: 92, y: 344, width: 304, height: 52, rx: 26, fill: MINT, stroke: INK, "stroke-width": 2.5 }, svg);
      mono(svg, 244, 378, "agents 79% of tokens", { "text-anchor": "middle", "font-size": 22 });
      el("rect", { x: 680, y: 318, width: 190, height: 136, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, svg);
      el("rect", { x: 696, y: 334, width: 158, height: 104, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, svg);
      [[358, 3, BLUE], [386, 6, BLUE], [414, 4, MINT]].forEach(([y, n, c]) => {
        el("path", { d: `M704 ${y} H846`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, svg);
        for (let i = 0; i < n; i++) tf(bead(svg, c, 7, 9), 714 + i * 18, y);
      });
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
    const api = { calm, now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { if (calm) frame(); else { held = false; tick(); } } };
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
