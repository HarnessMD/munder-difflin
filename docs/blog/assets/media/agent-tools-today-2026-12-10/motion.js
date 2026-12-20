/* Bright coded scenes for "Agent Tools Today, 10 Dec 2026". Vanilla JS, no library.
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
  const calmPref = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* a compass drawn around 0,0: face, ticks, needle and hub; returns the parts */
  const compass = (p, R, ticks = 24) => {
    const g = el("g", {}, p);
    const shadow = el("circle", { cx: 7, cy: 7, r: R, fill: LIL, "fill-opacity": 0.55 }, g);
    const face = el("g", {}, g);
    el("circle", { r: R, fill: SOFT, stroke: INK, "stroke-width": 3 }, face);
    el("circle", { r: R * 0.72, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, face);
    const tk = Array.from({ length: ticks }, (_, i) => {
      const a = (i / ticks) * 360, long = i % (ticks / 4) === 0;
      const n = el("path", { d: `M0 ${-R * 0.95} V${-R * (long ? 0.78 : 0.84)}`, stroke: INK, "stroke-width": long ? 3 : 2.5, "stroke-linecap": "round", transform: `rotate(${a})` }, face);
      return n;
    });
    const needle = el("g", {}, g);
    el("path", { d: `M0 ${-R * 0.66} L${R * 0.085} 0 L0 ${R * 0.18} L${-R * 0.085} 0 Z`, fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, needle);
    el("path", { d: `M0 ${-R * 0.66} L${R * 0.085} 0 L${-R * 0.085} 0 Z`, fill: BLUE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, needle);
    const hub = el("circle", { r: R * 0.095, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    return { g, shadow, face, tk, needle, hub };
  };

  const SC = {};

  /* ---- 1. a compass needle points at the three lead items ---- */
  SC.compass = {
    dur: 9, still: 8.5,
    build(svg, api) {
      const C = [400, 318], R = 165;
      const LAB = [["Nano Banana 3", "8K", 0], ["Anneal", "Lean 4", 120], ["State of AI", "79%", 240]];
      const root = el("g", {}, svg);
      const ringSky = el("circle", { cx: C[0], cy: C[1], r: R + 20, fill: "none", stroke: SKY, "stroke-width": 7 }, root);
      const pulse = el("circle", { cx: C[0], cy: C[1], r: R + 20, fill: "none", stroke: SKY, "stroke-width": 7, opacity: 0 }, root);
      const cp = compass(root, R);
      const pos = [[400, 122], [612, 452], [166, 465]], tagPos = [[578, 122], [612, 524], [166, 537]];
      const labels = LAB.map(([name, tag], i) => {
        const [x, y] = pos[i], w = name.length * 13.2 + 40;
        const g = el("g", {}, root), inner = el("g", {}, g);
        el("rect", { x: -w / 2 - 6, y: -29, width: w + 12, height: 58, rx: 29, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", class: "mg-ring" }, inner);
        el("rect", { x: -w / 2, y: -23, width: w, height: 46, rx: 23, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, inner);
        const mint = el("rect", { x: -w / 2, y: -23, width: w, height: 46, rx: 23, fill: MINT, stroke: INK, "stroke-width": 2.5, opacity: 0 }, inner);
        txt(inner, 0, 8, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
        const tg = el("g", { opacity: 0 }, root), tw = tag.length * 15 + 40;
        el("rect", { x: -tw / 2, y: -23, width: tw, height: 46, rx: 12, fill: LIL, stroke: INK, "stroke-width": 2.5 }, tg);
        txt(tg, 0, 9, tag, { "text-anchor": "middle", "font-size": 26, "font-weight": 700 });
        button(g, `${name}: ${tag}`, () => tap(i));
        return { g, inner, mint, tg, x, y, tx: tagPos[i][0], ty: tagPos[i][1] };
      });
      /* swings: rotation in degrees, label index, start and end time */
      const SW = [[0, 0, 1.7, 2.5], [120, 1, 3.3, 4.1], [240, 2, 4.9, 5.7], [360, 0, 6.5, 7.4]];
      const rotAt = (t) => { let r = -60; for (const [to, , s, e] of SW) { if (t >= s) r = r + (to - r) * ob(seg(t, s, e)); } return r; };
      let pin = null, rel = null, lastT = 0, cur = -60, render;
      const calm = calmPref();
      const tap = (i) => {
        const now = api.now();
        if (pin && pin.i === i) { release(now); return; }
        pin = { i, at: now - (calm ? 9 : 0), from: cur }; rel = null;
        if (calm) render(lastT, now); else api.poke();
      };
      const release = (now) => {
        const i = pin.i; pin = null; rel = { i, at: now - (calm ? 9 : 0) };
        const sw = SW.find((s) => s[1] === i);
        if (calm) render(lastT, now); else api.seek(sw[3] + 0.3);
      };
      render = (t, now) => {
        lastT = t;
        const E = pin ? 2 : t;
        const fade = pin ? 1 : 1 - io(seg(t, 8.6, 9));
        root.setAttribute("opacity", fade);
        const k0 = ob(seg(E, 0, 0.6));
        tf(cp.g, C[0], C[1], 0.85 + 0.15 * k0); cp.g.setAttribute("opacity", oc(seg(E, 0, 0.35)));
        cp.tk.forEach((n, j) => n.setAttribute("opacity", oc(seg(E, 0.35 + j * 0.03, 0.55 + j * 0.03))));
        ringSky.setAttribute("opacity", oc(seg(E, 0.7, 1.1)));
        const kn = oc(seg(E, 0.9, 1.4));
        cp.hub.setAttribute("transform", `scale(${ob(seg(E, 0.9, 1.3))})`);
        let rot, act = -1, arrive = -1, hit = 0;
        if (pin) {
          const tgt = LAB[pin.i][2], to = tgt + 360 * Math.round((pin.from - tgt) / 360), k = seg(now - pin.at, 0, 0.7);
          rot = pin.from + (to - pin.from) * ob(k); act = pin.i; arrive = 1; hit = now - pin.at - 0.55;
        } else {
          rot = rotAt(t);
          SW.forEach(([, li, s, e], j) => { const nx = SW[j + 1] ? SW[j + 1][2] : 99; if (t >= e - 0.25 && t < nx + 0.1) { act = li; arrive = oc(seg(t, e - 0.25, e + 0.05)) * (1 - seg(t, nx, nx + 0.1)); hit = t - e + 0.1; } });
        }
        cur = rot;
        cp.needle.setAttribute("transform", `rotate(${rot}) scale(${pin ? 1 : kn})`);
        const pp = seg(hit, 0, 0.9);
        pulse.setAttribute("r", R + 20 + 34 * oc(pp)); pulse.setAttribute("opacity", hit > 0 && pp < 1 ? 0.9 * (1 - pp) : 0);
        labels.forEach((L, j) => {
          const k = ob(seg(E, 1.2 + j * 0.1, 1.65 + j * 0.1)), on = j === act;
          L.mint.setAttribute("opacity", on ? arrive : 0);
          const pop = on && hit > 0 ? Math.sin(seg(hit, 0, 0.45) * Math.PI) * 0.07 : 0;
          tf(L.g, L.x, L.y + 18 * (1 - k)); L.g.setAttribute("opacity", cl(seg(E, 1.2 + j * 0.1, 1.45 + j * 0.1)));
          L.inner.setAttribute("transform", `scale(${1 + pop})`);
          let tk = 0;
          if (pin && pin.i === j) tk = ob(seg(now - pin.at, 0.45, 0.85));
          else if (rel && rel.i === j) tk = 1 - io(seg(now - rel.at, 0, 0.4));
          tf(L.tg, L.tx, L.ty + 10 * (1 - cl(tk)), 0.7 + 0.3 * tk); L.tg.setAttribute("opacity", cl(tk * 1.5));
        });
        if (pin && now - pin.at > 6) release(now);
      };
      return render;
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const card = el("g", {}, svg);
      el("rect", { x: 72, y: 82, width: 830, height: 392, rx: 30, fill: LIL, "fill-opacity": 0.55 }, card);
      el("rect", { x: 60, y: 70, width: 830, height: 392, rx: 30, fill: SOFT, stroke: INK, "stroke-width": 3 }, card);
      const t1 = txt(svg, 112, 188, "Agent Tools Today,", { "font-size": 64, "font-weight": 700 });
      const t2 = txt(svg, 112, 266, "10 Dec 2026", { "font-size": 64, "font-weight": 700 });
      const bar = el("path", { d: "M114 296 H470", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      const line = txt(svg, 112, 380, "Nano Banana 3, Anneal, State of AI", { "font-family": MONO, "font-size": 24, "font-weight": 500, fill: MUTE });
      const hold = el("g", {}, svg), cp = compass(hold, 62, 16);
      cp.face.firstChild.setAttribute("fill", YEL);
      return (t) => {
        const k = ob(seg(t, 0, 0.6)); card.setAttribute("opacity", oc(seg(t, 0, 0.3))); card.setAttribute("transform", `translate(0 ${16 * (1 - k)})`);
        [t1, t2].forEach((n, i) => { const q = oc(seg(t, 0.3 + i * 0.1, 0.8 + i * 0.1)); n.setAttribute("opacity", q); n.setAttribute("transform", `translate(${-24 * (1 - q)} 0)`); });
        const b = io(seg(t, 0.7, 1.3)); bar.setAttribute("d", `M114 296 H${114 + 356 * b}`); bar.setAttribute("opacity", b > 0 ? 1 : 0);
        const c = ob(seg(t, 0.9, 1.5)); tf(hold, 780, 360, 0.6 + 0.4 * c); hold.setAttribute("opacity", oc(seg(t, 0.9, 1.2)));
        cp.needle.setAttribute("transform", `rotate(${-80 + 120 * ob(seg(t, 1.2, 2.2))})`);
        const l = oc(seg(t, 1.5, 2)); line.setAttribute("opacity", l); line.setAttribute("transform", `translate(0 ${12 * (1 - l)})`);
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
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); } };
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
