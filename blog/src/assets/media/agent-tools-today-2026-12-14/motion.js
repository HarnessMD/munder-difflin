/* Bright coded scenes for "Agent Tools Today, 14 Dec 2026". Vanilla JS, no library.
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
  const calmNow = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- a blue lighthouse on a yellow rock, drawn with its base at 0,0; the lantern sits at 0,-237 ---- */
  const lighthouse = (p) => {
    const rock = el("g", {}, p), tower = el("g", {}, p), top = el("g", {}, p);
    el("path", { d: "M-104 18 Q-96 -16 -50 -12 Q0 -24 52 -10 Q100 -14 112 12 Q120 44 82 60 H-80 Q-118 50 -104 18 Z", fill: LIL, transform: "translate(8 8)" }, rock);
    el("path", { d: "M-104 18 Q-96 -16 -50 -12 Q0 -24 52 -10 Q100 -14 112 12 Q120 44 82 60 H-80 Q-118 50 -104 18 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, rock);
    el("path", { d: "M-60 22 Q-40 14 -20 20 M30 30 Q52 22 70 30", stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, rock);
    el("path", { d: "M-40 0 L-28 -200 H28 L40 0 Z", fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tower);
    el("path", { d: "M-35.8 -70 L-34 -100 H34 L35.8 -70 Z M-32.2 -130 L-30.4 -160 H30.4 L32.2 -130 Z", fill: SOFT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, tower);
    el("path", { d: "M-12 0 V-30 Q-12 -42 0 -42 Q12 -42 12 -30 V0 Z", fill: SOFT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, tower);
    el("rect", { x: -42, y: -212, width: 84, height: 12, rx: 4, fill: BLUE, stroke: INK, "stroke-width": 3 }, top);
    const glass = el("rect", { x: -24, y: -262, width: 48, height: 50, rx: 8, fill: SKY, stroke: INK, "stroke-width": 3 }, top);
    el("path", { d: "M0 -262 V-212", stroke: INK, "stroke-width": 2.5 }, top);
    el("path", { d: "M-34 -262 L0 -294 L34 -262 Z", fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, top);
    el("circle", { cx: 0, cy: -299, r: 5, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, top);
    return { rock, tower, top, glass };
  };

  const SC = {};

  /* ---- 1. a lighthouse beam sweeps across three boats; tap a boat to stop the beam there ---- */
  SC.lighthouse = {
    dur: 9, still: 9,
    build(svg, api) {
      const LX = 150, LY = 450, LC = [LX, LY - 237];
      const BOATS = [["AI Hulud", "385 repositories", 345, 482], ["Qwen Code", "worktree", 512, 388], ["Resolve MCP", "v7.1.0", 680, 272]];
      const root = el("g", { transform: "translate(0 -36)" }, svg);
      const waves = el("g", { opacity: 0 }, root);
      [[200, 572], [440, 566], [610, 546], [566, 482], [640, 420], [700, 384], [456, 296], [300, 360]].forEach(([x, y]) => el("path", { d: `M${x} ${y} q12 -8 24 0 t24 0 t24 0`, stroke: SKY, "stroke-width": 3, fill: "none", "stroke-linecap": "round" }, waves));
      const beam = el("g", { opacity: 0 }, root);
      const outer = el("path", { fill: SKY, "fill-opacity": 0.28 }, beam), inner = el("path", { fill: SKY, "fill-opacity": 0.55 }, beam);
      const ang = BOATS.map(([, , x, y]) => (Math.atan2(y - 22 - LC[1], x - LC[0]) * 180) / Math.PI);
      const A0 = 66, sweep = (t) => A0 + (ang[2] - A0) * io(seg(t, 1.9, 6.7));
      const reach = ang.map((a) => { for (let t = 0; t < 9; t += 0.01) if (sweep(t) <= a + 0.01) return t; return 9; });
      const L = lighthouse(root); tf(L.rock, LX, LY); tf(L.tower, LX, LY); tf(L.top, LX, LY);
      let pin = null, from = A0, last = A0, reset = -99;
      const boats = BOATS.map(([name, tagText, x, y], i) => {
        const g = el("g", {}, root), body = el("g", {}, g);
        el("ellipse", { cx: 0, cy: 10, rx: 98, ry: 78, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 8" }, g);
        const halo = el("g", {}, body);
        el("ellipse", { cx: 0, cy: -10, rx: 78, ry: 50, fill: "#fff" }, halo);
        el("ellipse", { cx: 0, cy: -10, rx: 78, ry: 50, fill: MINT, "fill-opacity": 0.35 }, halo);
        const steady = el("ellipse", { cx: 0, cy: -12, rx: 86, ry: 56, fill: "none", stroke: LIL, "stroke-width": 3.5 }, body);
        const pulse = el("ellipse", { cx: 0, cy: -12, rx: 86, ry: 56, fill: "none", stroke: LIL, "stroke-width": 3.5 }, body);
        el("path", { d: "M0 0 V-64", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, body);
        const sail = el("path", { d: "M5 -60 L44 -8 H5 Z", fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, body);
        const hull = el("path", { d: "M-62 -2 H62 L44 26 H-44 Z", fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, body);
        const label = txt(g, 0, 62, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 19, "font-weight": 700 });
        const tag = el("g", {}, g), tw = tagText.length * 11.4 + 36, dx = i === 0 ? -40 : 0;
        const l = dx - tw / 2, r = dx + tw / 2;
        el("rect", { x: l + 5, y: -124 + 5, width: tw, height: 40, rx: 12, fill: SOFT }, tag);
        el("path", { d: `M${l} -112 Q${l} -124 ${l + 12} -124 H${r - 12} Q${r} -124 ${r} -112 V-96 Q${r} -84 ${r - 12} -84 H10 L0 -72 L-10 -84 H${l + 12} Q${l} -84 ${l} -96 Z`, fill: LIL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, tag);
        txt(tag, dx, -97, tagText, { "text-anchor": "middle", "font-family": MONO, "font-size": 19, "font-weight": 700 });
        el("rect", { x: -90, y: -70, width: 180, height: 145, fill: "#fff", "fill-opacity": 0 }, g);
        tf(g, x, y);
        button(g, `${name}: ${tagText}`, () => {
          const now = api.now();
          if (pin && pin.i === i) { pin = null; if (calmNow()) api.poke(); else { reset = now; api.poke(); } return; }
          from = last; pin = { i, at: now }; root.appendChild(g); api.poke();
        });
        return { g, body, halo, steady, pulse, sail, hull, label, tag, x, y };
      });
      return (t0, now) => {
        if (reset > 0) { const r = now - reset; if (r >= 0.4) { reset = -99; root.setAttribute("opacity", 1); api.seek(0); return; } root.setAttribute("opacity", 1 - io(r / 0.4)); }
        else root.setAttribute("opacity", 1);
        const calm = calmNow(), t = pin || reset > 0 ? 9 : t0, pt = pin ? (calm ? 9 : now - pin.at) : -1;
        tf(L.rock, LX, LY + 40 * (1 - ob(seg(t, 0.1, 0.6))), 1); L.rock.setAttribute("opacity", seg(t, 0.1, 0.3));
        const tw = ob(seg(t, 0.22, 0.75)); L.tower.setAttribute("transform", `translate(${LX} ${LY}) scale(1 ${cl(tw, 0, 1.2)})`); L.tower.setAttribute("opacity", seg(t, 0.22, 0.35));
        const tp = ob(seg(t, 0.4, 0.95)); L.top.setAttribute("transform", `translate(${LX} ${LY - 237}) scale(${tp}) translate(0 237)`); L.top.setAttribute("opacity", seg(t, 0.4, 0.5));
        L.glass.setAttribute("fill", t >= 1.6 ? YEL : SKY);
        waves.setAttribute("opacity", oc(seg(t, 0.1, 0.9))); waves.setAttribute("transform", `translate(${Math.sin(t * 1.1) * 4} 0)`);
        let a = sweep(t);
        if (pin) a = from + (ang[pin.i] - from) * io(cl(pt / 0.7));
        last = a;
        const ray = (w, len) => { const r1 = ((a - w) * Math.PI) / 180, r2 = ((a + w) * Math.PI) / 180; return `M${LC[0]} ${LC[1]} L${LC[0] + Math.cos(r1) * len} ${LC[1] + Math.sin(r1) * len} L${LC[0] + Math.cos(r2) * len} ${LC[1] + Math.sin(r2) * len} Z`; };
        outer.setAttribute("d", ray(10, 760)); inner.setAttribute("d", ray(5, 760));
        beam.setAttribute("opacity", oc(seg(t, 1.6, 2.2)));
        boats.forEach((b, i) => {
          const e = ob(seg(t, 0.6 + i * 0.1, 1.2 + i * 0.1)), bob = Math.sin(t * 1.6 + i * 1.7) * 2 * (1 - seg(t, 7, 8.6));
          tf(b.g, b.x, b.y + 46 * (1 - e) + bob); b.g.setAttribute("opacity", seg(t, 0.6 + i * 0.1, 0.8 + i * 0.1));
          const r = reach[i], lit = t >= r, k = seg(t, r, r + 0.5);
          b.hull.setAttribute("fill", lit ? MINT : SOFT); b.sail.setAttribute("fill", lit ? MINT : SOFT);
          b.halo.setAttribute("opacity", lit ? oc(k) : 0); b.halo.setAttribute("transform", `scale(${0.6 + 0.4 * ob(k)})`);
          const pop = Math.sin(seg(t, r, r + 0.4) * Math.PI) * 0.08; b.body.setAttribute("transform", `scale(${1 + pop})`);
          const pinned = pin && pin.i === i, p = pinned ? (calm ? 1 : seg(pt, 0.45, 1.45)) : seg(t, r, r + 1.1);
          b.pulse.setAttribute("opacity", (lit || pinned) && p < 1 ? 1 - p : 0); b.pulse.setAttribute("transform", `translate(0 -12) scale(${1 + 0.4 * oc(p)}) translate(0 12)`);
          b.steady.setAttribute("opacity", lit ? oc(seg(t, r + 0.7, r + 1.3)) : 0);
          const lk = oc(seg(t, r + 0.25, r + 0.85)); b.label.setAttribute("opacity", lk); b.label.setAttribute("transform", `translate(0 ${12 * (1 - lk)})`);
          const g = pinned ? (calm ? 1 : ob(seg(pt, 0.45, 0.9))) : 0; b.tag.setAttribute("opacity", cl(g * 3)); b.tag.setAttribute("transform", `translate(0 -72) scale(${g}) translate(0 72)`);
        });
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
      const t2 = txt(svg, 98, 256, "14 Dec 2026", { "font-size": 58, "font-weight": 700 });
      const bar = el("path", { d: "M100 288 H420", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      const sub = txt(svg, 98, 352, "AI Hulud, Qwen Code, Resolve MCP", { "font-family": MONO, "font-size": 24, "font-weight": 500, fill: MUTE });
      const L = lighthouse(svg), LX = 770, LY = 392, S = 0.85;
      return (t) => {
        card.setAttribute("opacity", oc(seg(t, 0, 0.4))); card.setAttribute("transform", `translate(0 ${20 * (1 - oc(seg(t, 0, 0.5)))})`);
        [t1, t2].forEach((n, i) => { const k = oc(seg(t, 0.3 + i * 0.1, 0.8 + i * 0.1)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(${-24 * (1 - k)} 0)`); });
        bar.setAttribute("d", `M100 288 H${100 + 320 * io(seg(t, 0.6, 1.2))}`); bar.setAttribute("opacity", seg(t, 0.6, 0.65));
        tf(L.rock, LX, LY + 30 * (1 - ob(seg(t, 0.7, 1.2))), S); L.rock.setAttribute("opacity", seg(t, 0.7, 0.85));
        L.tower.setAttribute("transform", `translate(${LX} ${LY}) scale(${S} ${S * cl(ob(seg(t, 0.82, 1.35)), 0, 1.2)})`); L.tower.setAttribute("opacity", seg(t, 0.82, 0.95));
        L.top.setAttribute("transform", `translate(${LX} ${LY - 237 * S}) scale(${S * ob(seg(t, 0.94, 1.5))}) translate(0 237)`); L.top.setAttribute("opacity", seg(t, 0.94, 1.04));
        L.glass.setAttribute("fill", t >= 1.5 ? YEL : SKY);
        const k = oc(seg(t, 1.5, 2.1)); sub.setAttribute("opacity", k); sub.setAttribute("transform", `translate(0 ${14 * (1 - k)})`);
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
    const api = { now: clock, seek: (s) => { if (calm) return frame(); off = s - clock(); held = false; tick(); }, poke: () => { if (calm) return frame(); held = false; tick(); } };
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
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
