/* Bright coded scenes for "Agent Tools Today, 13 Dec 2026". Vanilla JS, no library.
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

  /* a telescope drawn around its pivot at 0,0, pointing up at rotation 0; returns the parts */
  const scope = (p, s = 1) => {
    const g = el("g", { transform: `scale(${s})` }, p);
    const stand = el("g", {}, g);
    [[-62, 96], [62, 96], [0, 100]].forEach(([x, y]) => {
      el("path", { d: `M0 0 L${x} ${y}`, stroke: INK, "stroke-width": 17, "stroke-linecap": "round" }, stand);
      el("path", { d: `M0 0 L${x} ${y}`, stroke: YEL, "stroke-width": 11, "stroke-linecap": "round" }, stand);
    });
    const tube = el("g", {}, g);
    el("rect", { x: -17, y: -40, width: 34, height: 60, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 3 }, tube);
    el("rect", { x: -25, y: -190, width: 50, height: 158, rx: 12, fill: BLUE, stroke: INK, "stroke-width": 3 }, tube);
    el("path", { d: "M-13 -176 V-50", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round", "stroke-opacity": 0.6 }, tube);
    el("rect", { x: -33, y: -212, width: 66, height: 30, rx: 9, fill: SKY, stroke: INK, "stroke-width": 3 }, tube);
    el("rect", { x: -30, y: -96, width: 60, height: 14, rx: 7, fill: YEL, stroke: INK, "stroke-width": 2.5 }, tube);
    const hub = el("circle", { r: 15, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    return { g, stand, tube, hub };
  };
  const starPath = (R, r) => Array.from({ length: 10 }, (_, i) => { const a = (i * 36 - 90) * Math.PI / 180, q = i % 2 ? r : R; return `${i ? "L" : "M"}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; }).join(" ") + " Z";

  const SC = {};

  /* ---- 1. a telescope sweeps across the three lead items ---- */
  SC.telescope = {
    dur: 9, still: 8.5,
    build(svg, api) {
      const P = [400, 470];
      const LAB = [["Astra", "Persistent mode", 170, 236], ["Transcribe", "8 hours", 400, 150], ["Crush", "v1.0.0", 630, 236]];
      const ANG = LAB.map(([, , x, y]) => Math.atan2(x - P[0], P[1] - y) * 180 / Math.PI);
      const root = el("g", {}, svg);
      const stars = LAB.map(([name, tag, x, y], i) => {
        const g = el("g", {}, root), inner = el("g", {}, g);
        const ring = el("circle", { r: 58, fill: "none", stroke: SKY, "stroke-width": 6, opacity: 0 }, inner);
        el("path", { d: starPath(50, 22), transform: "translate(5 5)", fill: LIL, "fill-opacity": 0.55 }, inner);
        el("path", { d: starPath(50, 22), fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, inner);
        const mint = el("path", { d: starPath(50, 22), fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round", opacity: 0 }, inner);
        const w = name.length * 13.2 + 40, lab = el("g", { transform: "translate(0 82)" }, inner);
        el("rect", { x: -w / 2 - 6, y: -29, width: w + 12, height: 58, rx: 29, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", class: "mg-ring" }, lab);
        el("rect", { x: -w / 2, y: -23, width: w, height: 46, rx: 23, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, lab);
        txt(lab, 0, 8, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
        const tg = el("g", { opacity: 0 }, root), tw = tag.length * 14.5 + 36;
        el("rect", { x: -tw / 2, y: -23, width: tw, height: 46, rx: 12, fill: LIL, stroke: INK, "stroke-width": 2.5 }, tg);
        txt(tg, 0, 9, tag, { "text-anchor": "middle", "font-size": 24, "font-weight": 700 });
        button(g, `${name}: ${tag}`, () => tap(i));
        return { g, inner, mint, ring, tg, x, y, tx: x, ty: y - 84 };
      });
      const sc = scope(root, 0.92);
      /* sweeps: angle, star index, start and end time */
      const SW = [[ANG[0], 0, 1.7, 2.5], [ANG[1], 1, 3.3, 4.1], [ANG[2], 2, 4.9, 5.7], [ANG[0], 0, 6.5, 7.4]];
      const rotAt = (t) => { let r = 70; for (const [to, , s, e] of SW) { if (t >= s) r = r + (to - r) * ob(seg(t, s, e)); } return r; };
      let pin = null, rel = null, lastT = 0, cur = 70, render;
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
        root.setAttribute("opacity", pin ? 1 : 1 - io(seg(t, 8.6, 9)));
        const k0 = ob(seg(E, 0, 0.6));
        tf(sc.g, P[0], P[1] + 30 * (1 - k0), 0.92); sc.g.setAttribute("opacity", oc(seg(E, 0, 0.35)));
        sc.hub.setAttribute("transform", `scale(${ob(seg(E, 0.5, 0.9))})`);
        let rot, act = -1, arrive = -1, hit = 0;
        if (pin) {
          const k = seg(now - pin.at, 0, 0.7);
          rot = pin.from + (ANG[pin.i] - pin.from) * ob(k); act = pin.i; arrive = 1; hit = now - pin.at - 0.55;
        } else {
          rot = rotAt(t);
          SW.forEach(([, li, s, e], j) => { const nx = SW[j + 1] ? SW[j + 1][2] : 99; if (t >= e - 0.25 && t < nx + 0.1) { act = li; arrive = oc(seg(t, e - 0.25, e + 0.05)) * (1 - seg(t, nx, nx + 0.1)); hit = t - e + 0.1; } });
        }
        cur = rot;
        sc.tube.setAttribute("transform", `rotate(${rot})`);
        const pp = seg(hit, 0, 0.9);
        stars.forEach((S, j) => {
          const k = ob(seg(E, 0.8 + j * 0.1, 1.3 + j * 0.1)), on = j === act;
          tf(S.g, S.x, S.y + 18 * (1 - k)); S.g.setAttribute("opacity", cl(seg(E, 0.8 + j * 0.1, 1.05 + j * 0.1)));
          S.mint.setAttribute("opacity", on ? arrive : 0);
          S.ring.setAttribute("r", 58 + 30 * oc(pp)); S.ring.setAttribute("opacity", on && hit > 0 && pp < 1 ? 0.9 * (1 - pp) : 0);
          const pop = on && hit > 0 ? Math.sin(seg(hit, 0, 0.45) * Math.PI) * 0.07 : 0;
          S.inner.setAttribute("transform", `scale(${1 + pop})`);
          let tk = 0;
          if (pin && pin.i === j) tk = ob(seg(now - pin.at, 0.45, 0.85));
          else if (rel && rel.i === j) tk = 1 - io(seg(now - rel.at, 0, 0.4));
          tf(S.tg, S.tx, S.ty + 10 * (1 - cl(tk)), 0.7 + 0.3 * tk); S.tg.setAttribute("opacity", cl(tk * 1.5));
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
      const t2 = txt(svg, 112, 266, "13 Dec 2026", { "font-size": 64, "font-weight": 700 });
      const bar = el("path", { d: "M114 296 H470", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      const line = txt(svg, 112, 380, "Astra, Transcribe, Crush", { "font-family": MONO, "font-size": 24, "font-weight": 500, fill: MUTE });
      const hold = el("g", {}, svg), sp = scope(hold, 1);
      sp.tube.querySelectorAll("rect")[1].setAttribute("fill", YEL);
      return (t) => {
        const k = ob(seg(t, 0, 0.6)); card.setAttribute("opacity", oc(seg(t, 0, 0.3))); card.setAttribute("transform", `translate(0 ${16 * (1 - k)})`);
        [t1, t2].forEach((n, i) => { const q = oc(seg(t, 0.3 + i * 0.1, 0.8 + i * 0.1)); n.setAttribute("opacity", q); n.setAttribute("transform", `translate(${-24 * (1 - q)} 0)`); });
        const b = io(seg(t, 0.7, 1.3)); bar.setAttribute("d", `M114 296 H${114 + 356 * b}`); bar.setAttribute("opacity", b > 0 ? 1 : 0);
        const c = ob(seg(t, 0.9, 1.5)); tf(hold, 760, 330, (0.6 + 0.4 * c) * 0.55); hold.setAttribute("opacity", oc(seg(t, 0.9, 1.2)));
        sp.tube.setAttribute("transform", `rotate(${-50 + 80 * ob(seg(t, 1.2, 2.2))})`);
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
