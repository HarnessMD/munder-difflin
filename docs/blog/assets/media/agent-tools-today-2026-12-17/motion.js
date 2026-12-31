/* Bright coded scenes for "Agent Tools Today, 17 Dec 2026". Vanilla JS, no library.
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
  const pill = (p, s, fill, size) => {
    const g = el("g", {}, p), w = s.length * size * 0.6 + 30, h = size + 22;
    const r = el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill, stroke: INK, "stroke-width": 2.5 }, g);
    txt(g, 0, size * 0.36, s, { "text-anchor": "middle", "font-family": MONO, "font-size": size, "font-weight": 700 });
    return { g, r, w };
  };
  const cloud = (p, x, y, s) => {
    const g = el("g", { transform: `translate(${x} ${y}) scale(${s})` }, p);
    el("path", { d: "M-60 20 A22 22 0 0 1 -44 -18 A34 34 0 0 1 18 -28 A26 26 0 0 1 56 -2 A18 18 0 0 1 52 20 Z", fill: SKY, opacity: 0.55 }, g);
    return g;
  };
  /* a cable car hanging from 0,0 */
  const car = (g, fill) => {
    el("path", { d: "M0 0 V44", stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round" }, g);
    el("rect", { x: -26, y: -7, width: 52, height: 14, rx: 7, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: -72, y: 44, width: 144, height: 104, rx: 22, fill, stroke: INK, "stroke-width": 3 }, g);
    [-56, -17, 22].forEach((x) => el("rect", { x, y: 60, width: 34, height: 36, rx: 7, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g));
    el("path", { d: "M-72 114 H72", stroke: INK, "stroke-width": 2.5 }, g);
  };

  const SC = {};

  /* ---- 1. three cable cars carry the three lead items ---- */
  SC.cablecars = {
    dur: 9, still: 9,
    build(svg, api) {
      const CARS = [["Gemini Titanium", "approved partners", YEL, 148], ["Gemini Live 1", "70+ languages", BLUE, 400], ["Muse Ember 1.1", "1M context", LIL, 652]];
      const ropeY = (x) => 138 + 34 * (1 - Math.pow((x - 400) / 400, 2));
      const clouds = [[150, 78, 0.9, 5], [430, 60, 0.7, -4], [668, 84, 1, 6]].map(([x, y, s, v]) => ({ n: cloud(svg, x, y, s), x, y, s, v }));
      const hills = [el("path", { d: "M-10 612 V470 Q110 440 250 612 Z", fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, svg),
        el("path", { d: "M810 612 V470 Q690 440 550 612 Z", fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, svg)];
      let d = ""; for (let x = -10; x <= 810; x += 20) d += `${x < 0 ? "M" : "L"}${x} ${ropeY(x).toFixed(1)} `;
      const rope = el("path", { d, fill: "none", stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": 1 }, svg);
      let pin = -1, pinAt = 0;
      const cars = CARS.map(([name, fact, fill, x], i) => {
        const g = el("g", {}, svg);
        el("rect", { x: -92, y: 30, width: 184, height: 132, rx: 26, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7" }, g);
        car(g, fill);
        const label = pill(svg, name, "#fff", 18), tag = pill(svg, fact, SOFT, 18);
        const tap = () => { const open = pin !== i; pin = open ? i : -1; pinAt = api.now(); if (open) api.poke(); else api.seek(7); };
        button(g, `${name}: ${fact}`, tap);
        [label, tag].forEach((p) => { p.g.style.cursor = "pointer"; p.g.addEventListener("click", tap); });
        return { g, label, tag, x };
      });
      /* a tapped car holds the finished view until it is tapped again */
      return (t0, now) => {
        const t = pin >= 0 ? 9 : t0;
        clouds.forEach((c, i) => { const k = oc(seg(t, 0.1 + i * 0.1, 0.7 + i * 0.1)); c.n.setAttribute("opacity", k); c.n.setAttribute("transform", `translate(${c.x + c.v * Math.sin(now * 0.6 + i)} ${c.y}) scale(${c.s})`); });
        hills.forEach((h, i) => { const k = ob(seg(t, 0.1 + i * 0.1, 0.8 + i * 0.1)); h.setAttribute("transform", `translate(0 ${170 * (1 - Math.min(k, 1))})`); });
        rope.setAttribute("stroke-dashoffset", 1 - io(seg(t, 0.6, 1.4))); rope.setAttribute("opacity", seg(t, 0.6, 0.65));
        cars.forEach((c, i) => {
          const j = 2 - i, a = 1.3 + j * 0.45, k = io(seg(t, a, a + 2.3));
          const x = -120 + (c.x + 120) * k, y = ropeY(x);
          const since = t - (a + 2.3);
          let r = since < 0 ? 5 * Math.sin(Math.PI * k) : 5 * Math.exp(-since * 1.8) * Math.sin(since * 5);
          if (t > 8.2) r *= cl((9 - t) / 0.8);
          if (pin === i && !api.calm) { const s = now - pinAt; r += 12 * Math.exp(-s * 2.2) * Math.sin(s * 9); }
          tf(c.g, x, y, 1, r);
          const lk = ob(seg(t, 4.8 + i * 0.12, 5.3 + i * 0.12)), tk = ob(seg(t, 5.9 + i * 0.25, 6.45 + i * 0.25));
          tf(c.label.g, c.x, ropeY(c.x) + 186, Math.max(0, lk)); c.label.g.setAttribute("opacity", cl(lk * 2));
          tf(c.tag.g, c.x, ropeY(c.x) + 186 + 52 * Math.max(0, tk), 1); c.tag.g.setAttribute("opacity", cl(tk * 2));
          c.tag.r.setAttribute("fill", pin === i ? YEL : SOFT);
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const card = el("g", {}, svg);
      el("rect", { x: 62, y: 62, width: 850, height: 430, rx: 30, fill: SKY }, card);
      el("rect", { x: 48, y: 48, width: 850, height: 430, rx: 30, fill: SOFT, stroke: INK, "stroke-width": 3 }, card);
      const t1 = txt(svg, 98, 182, "Agent Tools Today,", { "font-size": 56, "font-weight": 700 });
      const t2 = txt(svg, 98, 254, "17 Dec 2026", { "font-size": 56, "font-weight": 700 });
      const bar = el("path", { d: "M100 288 H420", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      const sub = txt(svg, 98, 440, "Gemini Titanium, Gemini Live 1, Muse Ember 1.1", { "font-family": MONO, "font-size": 20, "font-weight": 500, fill: MUTE });
      const rope = el("path", { d: "M640 128 L897 176", stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round" }, svg);
      const c = el("g", {}, svg); car(c, YEL);
      return (t) => {
        card.setAttribute("opacity", oc(seg(t, 0, 0.4)));
        [t1, t2].forEach((n, i) => { const k = oc(seg(t, 0.3 + i * 0.1, 0.8 + i * 0.1)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(${-24 * (1 - k)} 0)`); });
        bar.setAttribute("d", `M100 288 H${100 + 320 * io(seg(t, 0.6, 1.2))}`); bar.setAttribute("opacity", seg(t, 0.6, 0.65));
        rope.setAttribute("opacity", oc(seg(t, 0.8, 1.2)));
        const k = oc(seg(t, 1.1, 2)); tf(c, 690 + 90 * k, 128 + (50 + 90 * k) * 48 / 257, 1.15); c.setAttribute("opacity", seg(t, 1.1, 1.3));
        sub.setAttribute("opacity", oc(seg(t, 1.6, 2.2)));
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
    const api = { calm, now: clock, seek: (s) => { if (calm) return frame(); off = s - clock(); held = false; tick(); }, poke: () => { if (calm) return frame(); held = false; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, isNaN(fixed) ? sc.still : fixed); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
