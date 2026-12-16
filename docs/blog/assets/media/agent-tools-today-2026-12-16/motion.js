/* Bright coded scenes for "Agent Tools Today, 16 Dec 2026". Vanilla JS, no library.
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
  const RAD = Math.PI / 180;

  /* ---- windmill parts, drawn around a hub at 0,0 with sails pointing up ---- */
  const sail = (g, fill) => {
    el("rect", { x: -32, y: -202, width: 64, height: 162, rx: 8, fill, stroke: INK, "stroke-width": 3 }, g);
    const glow = el("rect", { x: -32, y: -202, width: 64, height: 162, rx: 8, fill: YEL, opacity: 0 }, g);
    [-161, -121, -81].forEach((y) => el("path", { d: `M-32 ${y} H32`, stroke: INK, "stroke-width": 2, "stroke-linecap": "round" }, g));
    el("path", { d: "M0 -24 V-212", stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round" }, g);
    el("rect", { x: -32, y: -202, width: 64, height: 162, rx: 8, fill: "none", stroke: INK, "stroke-width": 3 }, g);
    return glow;
  };
  const tower = (g, top, base, wTop, wBase) => {
    el("path", { d: `M${-wTop} ${top} H${wTop} L${wBase} ${base} H${-wBase} Z`, fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
  };
  const pill = (p, s, fill, size) => {
    const g = el("g", {}, p), w = s.length * size * 0.6 + 32, h = size + 22;
    const r = el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill, stroke: INK, "stroke-width": 2.5 }, g);
    const t = txt(g, 0, size * 0.36, s, { "text-anchor": "middle", "font-family": MONO, "font-size": size, "font-weight": 700 });
    const set = (v) => { t.textContent = v; const ww = v.length * size * 0.6 + 32; r.setAttribute("x", -ww / 2); r.setAttribute("width", ww); return ww; };
    return { g, r, set, w };
  };

  const SC = {};

  /* ---- 1. a windmill turns the three lead items ---- */
  SC.windmill = {
    dur: 9.5, still: 9.5,
    build(svg, api) {
      const HX = 400, HY = 250, LR = 128;
      const SAILS = [["Gemini Decision 2", "79"], ["Chat and Work", "one conversation"], ["Economic Index", "6 percentage points"]];
      const wind = [[78, 110, 1.0], [128, 70, 1.3], [186, 90, 0.85], [292, 120, 1.15], [356, 80, 0.95], [404, 100, 1.25], [452, 70, 1.05]].map(([y, len, sp], i) => ({
        n: el("path", { d: `M0 ${y} H${len}`, stroke: SKY, "stroke-width": 3, "stroke-linecap": "round" }, svg), len, sp, o: i * 137,
      }));
      const tw = el("g", {}, svg); tower(tw, 0, 255, 28, 54);
      el("path", { d: "M-15 255 V230 A15 15 0 0 1 15 230 V255 Z", fill: SOFT, stroke: INK, "stroke-width": 2.5 }, tw);
      el("circle", { cx: 0, cy: 92, r: 11, fill: SKY, stroke: INK, "stroke-width": 2.5 }, tw);
      const hill = el("path", { d: "M-10 612 Q400 380 810 612 Z", fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, svg);
      let pin = -1, pinA = 0, pinT = 0, pinAt = 0, adj = 0, lastA = 0, lastT = 0;
      const tap = (i) => {
        if (pin === i) { adj = pinA; pin = -1; api.seek(2.0); return; }
        if (pin < 0) { pinA = lastA; pinT = lastT; }
        pin = i; pinAt = api.now(); api.poke();
      };
      const sails = SAILS.map(([name, tag], i) => {
        const g = el("g", {}, svg);
        el("rect", { x: -44, y: -222, width: 88, height: 192, rx: 14, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7" }, g);
        const glow = sail(g, SOFT);
        button(g, `${name}: ${tag}`, () => tap(i));
        return { g, glow, base: i * 120 };
      });
      const hub = el("g", {}, svg);
      el("circle", { r: 21, fill: YEL, stroke: INK, "stroke-width": 3 }, hub);
      el("circle", { r: 5, fill: INK }, hub);
      const labels = SAILS.map(([name], i) => { const p = pill(svg, name, "#fff", 20); p.g.style.cursor = "pointer"; p.g.addEventListener("click", () => tap(i)); return p; });
      const tag = pill(svg, "", LIL, 20);
      const spin = (t) => 728 * io(seg(t, 2.0, 6.6)) - 8 * io(seg(t, 6.6, 7.2));
      return (t, now) => {
        if (t < 1.9 && pin < 0) adj = 0;
        const T = pin >= 0 ? pinT : t, A = pin >= 0 ? pinA : spin(t) + adj;
        lastA = A; lastT = T;
        wind.forEach((w) => { const x = ((now * 70 * w.sp + w.o) % 960) - 120; w.n.setAttribute("transform", `translate(${x} 0)`); w.n.setAttribute("opacity", 0.9 * oc(seg(T, 0.3, 0.9)) * cl((x + 120) / 80) * cl((800 - x) / 80)); });
        const hk = oc(seg(T, 0, 0.6)); hill.setAttribute("transform", `translate(0 ${70 * (1 - hk)})`); hill.setAttribute("opacity", seg(T, 0, 0.15));
        tw.setAttribute("transform", `translate(${HX} ${HY + 255}) scale(1 ${cl(ob(seg(T, 0.3, 0.9)), 0, 1.2)}) translate(0 -255)`); tw.setAttribute("opacity", seg(T, 0.3, 0.4));
        tf(hub, HX, HY, ob(seg(T, 0.8, 1.15))); hub.setAttribute("opacity", seg(T, 0.8, 0.86));
        let top = 0, best = 999;
        sails.forEach((s, i) => {
          const a = A + s.base, d = Math.abs(((a % 360) + 540) % 360 - 180);
          if (d < best) { best = d; top = i; }
          const k = ob(seg(T, 0.95 + i * 0.1, 1.45 + i * 0.1));
          tf(s.g, HX, HY, Math.max(0, k), a); s.g.setAttribute("opacity", seg(T, 0.95 + i * 0.1, 1.0 + i * 0.1));
          s.glow.setAttribute("opacity", 0.95 * (1 - io(cl(d / 50))));
          const lk = oc(seg(T, 1.45 + i * 0.1, 1.85 + i * 0.1)), lx = HX + Math.sin(a * RAD) * LR, ly = HY - Math.cos(a * RAD) * LR;
          labels[i].g.setAttribute("transform", `translate(${lx} ${ly - 16 * (1 - lk)})`); labels[i].g.setAttribute("opacity", lk);
          s.lx = lx; s.ly = ly; s.up = Math.cos(a * RAD) > 0;
        });
        const show = pin >= 0 ? pin : T >= 7.2 ? top : -1;
        const k = show < 0 ? 0 : pin >= 0 ? (api.calm ? 1 : ob(seg(now - pinAt, 0, 0.45))) : ob(seg(T, 7.2, 7.65));
        if (show >= 0) {
          const s = sails[show], tw2 = tag.set(SAILS[show][1]), side = Math.abs(s.lx - HX) < 60;
          const x = side ? s.lx + labels[show].w / 2 + 14 + tw2 / 2 : s.lx, y = side ? s.ly : s.ly + (s.up ? -48 : 48);
          tag.g.setAttribute("transform", `translate(${x} ${y}) scale(${Math.max(0, k)})`);
        }
        tag.g.setAttribute("opacity", show < 0 ? 0 : cl(k * 3));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const card = el("g", {}, svg);
      el("rect", { x: 62, y: 62, width: 850, height: 430, rx: 30, fill: LIL }, card);
      el("rect", { x: 48, y: 48, width: 850, height: 430, rx: 30, fill: SOFT, stroke: INK, "stroke-width": 3 }, card);
      const t1 = txt(svg, 98, 182, "Agent Tools Today,", { "font-size": 58, "font-weight": 700 });
      const t2 = txt(svg, 98, 256, "16 Dec 2026", { "font-size": 58, "font-weight": 700 });
      const bar = el("path", { d: "M100 288 H420", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      const sub = txt(svg, 98, 352, "Gemini Decision 2, ChatGPT Work, Economic Index", { "font-family": MONO, "font-size": 20, "font-weight": 500, fill: MUTE });
      const HX = 788, HY = 222;
      const tw = el("g", {}, svg); tower(tw, 0, 200, 15, 30);
      el("path", { d: "M-9 200 V186 A9 9 0 0 1 9 186 V200 Z", fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tw);
      const hill = el("path", { d: "M694 462 Q788 366 882 462 Z", fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, svg);
      const sails = [0, 1, 2].map(() => { const g = el("g", {}, svg); sail(g, YEL); return g; });
      const hub = el("g", {}, svg);
      el("circle", { r: 13, fill: YEL, stroke: INK, "stroke-width": 3 }, hub);
      el("circle", { r: 3.5, fill: INK }, hub);
      return (t) => {
        card.setAttribute("opacity", oc(seg(t, 0, 0.4))); card.setAttribute("transform", `translate(0 ${20 * (1 - oc(seg(t, 0, 0.5)))})`);
        [t1, t2].forEach((n, i) => { const k = oc(seg(t, 0.3 + i * 0.1, 0.8 + i * 0.1)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(${-24 * (1 - k)} 0)`); });
        bar.setAttribute("d", `M100 288 H${100 + 320 * io(seg(t, 0.6, 1.2))}`); bar.setAttribute("opacity", seg(t, 0.6, 0.65));
        const hk = oc(seg(t, 0.7, 1.1)); hill.setAttribute("transform", `translate(0 ${30 * (1 - hk)})`); hill.setAttribute("opacity", seg(t, 0.7, 0.8));
        tw.setAttribute("transform", `translate(${HX} ${HY + 200}) scale(1 ${cl(ob(seg(t, 0.8, 1.3)), 0, 1.2)}) translate(0 -200)`); tw.setAttribute("opacity", seg(t, 0.8, 0.9));
        const turn = -90 * (1 - ob(seg(t, 1.1, 2.1)));
        sails.forEach((g, i) => { const k = ob(seg(t, 1.0 + i * 0.08, 1.45 + i * 0.08)); tf(g, HX, HY, 0.46 * Math.max(0, k), i * 120 + turn); g.setAttribute("opacity", seg(t, 1.0 + i * 0.08, 1.05 + i * 0.08)); });
        tf(hub, HX, HY, ob(seg(t, 1.0, 1.35))); hub.setAttribute("opacity", seg(t, 1.0, 1.05));
        const k = oc(seg(t, 1.6, 2.2)); sub.setAttribute("opacity", k); sub.setAttribute("transform", `translate(0 ${14 * (1 - k)})`);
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
