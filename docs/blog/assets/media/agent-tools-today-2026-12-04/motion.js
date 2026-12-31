/* Bright coded scenes for "Agent Tools Today, 4 Dec 2026". Vanilla JS, no library.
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
  let uid = 0; // every SVG id comes from this counter
  const RAD = Math.PI / 180;
  const wrap = (d) => (((d % 360) + 540) % 360) - 180;
  const at = (cx, cy, r, deg) => [cx + Math.cos(deg * RAD) * r, cy + Math.sin(deg * RAD) * r];
  /* eased start, steady middle, eased stop: the share of the way done at time t */
  const II = (u) => (u <= 0.5 ? u * u * u * u : u - 0.5 + Math.pow(2 - 2 * u, 4) / 16);
  const trap = (t, a, b, r) => {
    const L = b - a - r;
    if (t <= a) return 0;
    if (t < a + r) return (r * II((t - a) / r)) / L;
    if (t <= b - r) return (r / 2 + (t - a - r)) / L;
    if (t < b) return (L - r * II((b - t) / r)) / L;
    return 1;
  };

  /* ---- windmill parts, drawn around the hub ---- */
  const ground = (p, cx, y, half) => {
    const g = el("g", {}, p);
    el("rect", { x: cx - half, y: y - 2, width: half * 2, height: 22, rx: 11, fill: SOFT }, g);
    el("path", { d: `M${cx - half + 16} ${y} H${cx + half - 16}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g);
    return g;
  };
  const tower = (p, cx, hy, foot, top, bot) => {
    const g = el("g", {}, p), body = `M${cx - top} ${hy + 6} L${cx + top} ${hy + 6} L${cx + bot} ${foot} L${cx - bot} ${foot} Z`;
    const c = top + 14, dw = bot * 0.26, wy = (hy + foot) / 2 + 20;
    el("path", { d: body, fill: SOFT, transform: "translate(10 0)" }, g);
    el("path", { d: `M${cx - c} ${hy + 10} Q${cx - c} ${hy - 30} ${cx} ${hy - 34} Q${cx + c} ${hy - 30} ${cx + c} ${hy + 10} Z`, fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("path", { d: body, fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("path", { d: `M${cx - dw} ${foot} V${foot - dw * 1.4} Q${cx - dw} ${foot - dw * 2.4} ${cx} ${foot - dw * 2.4} Q${cx + dw} ${foot - dw * 2.4} ${cx + dw} ${foot - dw * 1.4} V${foot} Z`, fill: SOFT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
    el("circle", { cx, cy: wy, r: top * 0.4, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
    return g;
  };
  /* one lilac sail along +x; returns the mint layer that fills it */
  const sail = (g, r0, r1, half) => {
    const id = `mg-att-${++uid}`, box = { x: r0, y: -half, width: r1 - r0, height: half * 2, rx: 8 };
    el("rect", box, el("clipPath", { id }, g));
    el("rect", Object.assign({ fill: LIL }, box), g);
    const mint = el("rect", { x: r0, y: -half, width: 0, height: half * 2, fill: MINT, "clip-path": `url(#${id})` }, g);
    for (let k = 1; k < 4; k++) { const x = r0 + ((r1 - r0) * k) / 4; el("path", { d: `M${x} ${-half} V${half}`, stroke: INK, "stroke-width": 2 }, g); }
    el("rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 3 }, box), g);
    el("path", { d: `M10 0 H${r1 + 10}`, stroke: INK, "stroke-width": 4.5, "stroke-linecap": "round" }, g);
    el("rect", { x: r0 - 7, y: -half - 7, width: r1 - r0 + 14, height: half * 2 + 14, rx: 14, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 6", class: "mg-ring" }, g);
    return mint;
  };
  const hub = (p, r) => { const g = el("g", {}, p); el("circle", { r, fill: YEL, stroke: INK, "stroke-width": 3 }, g); el("circle", { r: r * 0.3, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g); return g; };
  /* an upright name plate that rides on a sail tip */
  const plate = (p, s) => {
    const w = s.length * 13.2 + 34, g = el("g", {}, p);
    el("rect", { x: -w / 2 + 4, y: -15, width: w, height: 40, rx: 20, fill: SOFT }, g);
    const box = el("rect", { x: -w / 2, y: -20, width: w, height: 40, rx: 20, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
    txt(g, 0, 8, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
    el("rect", { x: -w / 2 - 7, y: -27, width: w + 14, height: 54, rx: 27, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 6", class: "mg-ring" }, g);
    return { g, box };
  };

  const SC = {};

  /* ---- 1. the windmill: three sails, a breeze at the top, a tag on tap ---- */
  SC.windmill = {
    dur: 9, still: 9,
    build(svg, api) {
      const HX = 400, HY = 258, FOOT = 548, R0 = 44, R1 = 176, HALF = 30, RP = 210;
      const ITEMS = [["Qwen4", "Apache 2.0", -90], ["Gemini 4 Live", "2 Dec", 150], ["MiniMax M4", "weights soon", 30]];
      const gr = ground(svg, HX, FOOT, 250);
      const tw = tower(svg, HX, HY, FOOT, 34, 66);
      const air = el("g", {}, svg);
      const breeze = ITEMS.map(() => [8, 5].map((w) => el("path", { fill: "none", stroke: SKY, "stroke-width": w, "stroke-linecap": "round" }, air)));
      let pin = null, fold = null, aoff = 0, lastT = 9, prevT = 0, built = false;      /* a small wind up, a steady full turn, a few degrees too far, then back to rest */
      const turn = (t) => -5 * Math.sin(Math.PI * seg(t, 1.4, 2.0)) + 368 * trap(t, 1.6, 6.6, 1.1) - 8 * io(seg(t, 6.6, 7.3));
      const rot = (t) => turn(t) + aoff;
      const age = (x, now) => (api.calm ? 99 : now - x);
      const coast = (p, now) => { const D = 0.35, s = Math.min(age(p.at, now), D); return p.rot0 + p.w * (s - (s * s) / (2 * D)); };
      const tap = (i) => {
        const now = api.now();
        if (pin && pin.i === i) { aoff = ((coast(pin, now) % 360) + 360) % 360; fold = { i, at: now }; pin = null; api.seek(1.4); }
        else if (pin) { pin.i = i; pin.tagAt = now; fold = null; api.poke(); }
        else { pin = { i, tp: lastT, at: now, tagAt: now, rot0: rot(lastT), w: (rot(lastT + 0.01) - rot(lastT - 0.01)) / 0.02 }; fold = null; api.poke(); }
      };
      const parts = ITEMS.map(([name, note, base], i) => {
        const btn = el("g", {}, svg), sg = el("g", {}, btn), mint = sail(sg, R0, R1, HALF), pl = plate(btn, name);
        button(btn, `${name}: ${note}`, () => tap(i));
        return { base, sg, mint, pl, pos: [HX, HY] };
      });
      const hb = hub(svg, 24);
      const tag = (() => {
        const g = el("g", { opacity: 0 }, svg);
        el("path", { d: "M0 0 V24", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
        const sh = el("path", { fill: LIL, transform: "translate(5 5)" }, g), body = el("path", { fill: SOFT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
        el("circle", { cx: 0, cy: 28, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        const label = txt(g, 0, 74, "", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
        let cur = -1;
        const set = (i) => {
          if (i === cur) return; cur = i;
          const s = ITEMS[i][1], h = Math.max(120, s.length * 13.2 + 44) / 2;
          const d = `M${-h + 10} 40 H-22 L-10 18 H10 L22 40 H${h - 10} Q${h} 40 ${h} 50 V82 Q${h} 92 ${h - 10} 92 H${-h + 10} Q${-h} 92 ${-h} 82 V50 Q${-h} 40 ${-h + 10} 40 Z`;
          sh.setAttribute("d", d); body.setAttribute("d", d); label.textContent = s;
        };
        return { g, set };
      })();
      return (t, now) => {
        if (t < prevT - 0.5) built = true; // after the first lap the windmill stays up between turns
        prevT = t;
        if (!pin) lastT = t;
        const T = pin ? pin.tp : t, E = built ? 99 : T, R = pin ? coast(pin, now) : rot(t);
        const wind = pin ? 1 - seg(age(pin.at, now), 0, 0.35) : 1; // the breeze and the mint die down on a stop
        const kg = oc(seg(E, 0, 0.4)); gr.setAttribute("opacity", kg); gr.setAttribute("transform", `translate(0 ${14 * (1 - kg)})`);
        const kt = ob(seg(E, 0.08, 0.6)); tw.setAttribute("transform", `translate(0 ${FOOT}) scale(1 ${kt}) translate(0 ${-FOOT})`); tw.setAttribute("opacity", kt > 0 ? 1 : 0);
        tf(hb, HX, HY, ob(seg(E, 0.3, 0.66)));
        parts.forEach((p, i) => {
          const ang = p.base + R;
          p.sg.setAttribute("transform", `translate(${HX} ${HY}) rotate(${ang}) scale(${ob(seg(E, 0.4 + 0.1 * i, 0.86 + 0.1 * i))})`);
          let s = null; // seconds since this sail last passed the top
          for (let u = T; u > Math.max(0, T - 2); u -= 0.02) {
            const d1 = wrap(p.base + rot(u) + 90), d0 = wrap(p.base + rot(u - 0.02) + 90);
            if (d0 < -0.001 && d1 >= -0.001 && d1 - d0 < 90) { s = T - u; break; }
          }
          const a = s == null ? 0 : oc(seg(s, 0, 0.3)), b = s == null ? 0 : io(seg(s, 1.0, 1.6));
          const x0 = R0 + (R1 - R0) * b, x1 = R0 + (R1 - R0) * a;
          p.mint.setAttribute("x", x0); p.mint.setAttribute("width", Math.max(0, x1 - x0) * wind);
          breeze[i].forEach((path, j) => {
            const q = s == null ? 0 : seg(s - j * 0.1, 0, 1.2), span = 64 * Math.sin(Math.PI * q) * wind, r = j ? 152 : 100, head = ang - (j ? 16 : 23);
            if (span < 1) { path.setAttribute("d", ""); return; }
            const [xa, ya] = at(HX, HY, r, head - span), [xb, yb] = at(HX, HY, r, head);
            path.setAttribute("d", `M${xa.toFixed(1)} ${ya.toFixed(1)} A${r} ${r} 0 0 1 ${xb.toFixed(1)} ${yb.toFixed(1)}`);
          });
          const kp = ob(seg(E, 0.8 + 0.1 * i, 1.25 + 0.1 * i)), pop = s == null ? 0 : Math.sin(Math.PI * seg(s, 0, 0.4)) * wind;
          const [px, py] = at(HX, HY, RP, ang);
          tf(p.pl.g, px, py - 18 * (1 - kp), (0.6 + 0.4 * kp) * (1 + 0.08 * pop)); p.pl.g.setAttribute("opacity", cl(seg(E, 0.8 + 0.1 * i, 0.95 + 0.1 * i)));
          p.pl.box.setAttribute("fill", pin && pin.i === i ? YEL : "#fff");
          p.pos = [px, py];
        });
        const fa = fold ? age(fold.at, now) : 99;
        const show = pin ? { i: pin.i, k: ob(seg(age(pin.tagAt, now), 0, 0.35)), g: age(pin.tagAt, now) } : fa < 0.3 ? { i: fold.i, k: 1 - io(seg(fa, 0, 0.28)), g: 99 } : null;
        if (!show) { tag.g.setAttribute("opacity", 0); return; }
        tag.set(show.i);
        const [px, py] = parts[show.i].pos, sw = 13 * Math.exp(-3 * show.g) * Math.cos(7.5 * show.g);
        tag.g.setAttribute("transform", `translate(${px} ${py + 20}) rotate(${sw}) scale(${Math.max(0, show.k)})`);
        tag.g.setAttribute("opacity", cl(show.k * 3));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      txt(svg, 64, 168, "Agent Tools", { "font-size": 82, "font-weight": 700 });
      txt(svg, 64, 256, "Today", { "font-size": 82, "font-weight": 700 });
      el("path", { d: "M68 286 H294", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      txt(svg, 64, 346, "4 Dec 2026", { "font-size": 30, "font-weight": 600, fill: MUTE });
      [["Qwen4 35B A3B", SKY], ["Gemini 4 Live", MINT]].forEach(([s, c], i) => {
        const w = s.length * 13.2 + 40, x = 64 + i * 232;
        el("rect", { x: x + 5, y: 397, width: w, height: 48, rx: 24, fill: LIL }, svg);
        el("rect", { x, y: 392, width: w, height: 48, rx: 24, fill: c, stroke: INK, "stroke-width": 2.5 }, svg);
        txt(svg, x + w / 2, 424, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      });
      const HX = 760, HY = 214, FOOT = 476;
      ground(svg, HX, FOOT, 120);
      tower(svg, HX, HY, FOOT, 28, 58);
      [-80, 40, 160].forEach((a) => { const g = el("g", {}, svg); sail(g, 36, 150, 26); tf(g, HX, HY, 1, a); });
      tf(hub(svg, 21), HX, HY);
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
    const api = { now: clock, calm, seek: (s) => { off = s - clock(); if (!calm) held = false; tick(); }, poke: () => { if (!calm) held = false; tick(); } };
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
