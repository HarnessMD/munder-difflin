/* Bright coded scenes for "How to Vibe Code Like xQc". Vanilla JS, no library.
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
  const strip = (svg, y, w = 680) => {
    el("rect", { x: (800 - w) / 2, y, width: w, height: 48, rx: 24, fill: SOFT }, svg);
    return txt(svg, 400, y + 31, "", { "text-anchor": "middle", "font-size": 20, "font-weight": 500 });
  };

  const SC = {};
  const label = (p, x, y, s, size = 26, a = {}) => txt(p, x, y, s, Object.assign({ "text-anchor": "middle", "font-size": size, "font-weight": 700 }, a));
  const box = (p, x, y, width, height, fill, rx = 14, sw = 3) => el("rect", { x, y, width, height, fill, rx, stroke: INK, "stroke-width": sw }, p);
  const line = (p, d, fill = "none", sw = 4) => el("path", { d, fill, stroke: INK, "stroke-width": sw, "stroke-linecap": "round", "stroke-linejoin": "round" }, p);
  const disc = (p, cx, cy, r, fill) => el("circle", { cx, cy, r, fill, stroke: INK, "stroke-width": 3 }, p);
  const show = (n, o) => n.setAttribute("opacity", cl(o));
  const scene = (heading, note, art, dur = 8, still = 6) => ({
    dur, still,
    build(svg, api) { label(svg, 400, 70, heading, 34); strip(svg, 520, 720).textContent = note; return art(svg, api); },
  });
  /* An agent desk drawn around 0,0: a desk top and a small screen. No character. */
  const desk = (p, fill) => {
    const g = el("g", {}, p);
    line(g, "M-36 28 V44 M36 28 V44");
    box(g, -46, 6, 92, 22, "#fff", 6);
    line(g, "M0 0 V6", "none", 3);
    box(g, -24, -34, 48, 34, fill, 6);
    return g;
  };
  const tick = (p, x, y) => { const g = el("g", {}, p); disc(g, 0, 0, 15, MINT); line(g, "M-7 0 l5 6 l9 -11", "none", 3.5); tf(g, x, y, 0); return g; };
  /* A point k of the way along a list of corner points. */
  const along = (pts, k) => {
    const d = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
    let left = cl(k) * d.reduce((a, b) => a + b, 0);
    for (let i = 0; i < d.length; i++) { if (left <= d[i] || i === d.length - 1) { const f = d[i] ? left / d[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; } left -= d[i]; }
  };

  SC.steps = scene("Eight steps, one path", "From a target the agents can test to dropping what fails.", (svg) => {
    const path = line(svg, "M130 190 H670 C748 190 748 376 670 376 H130");
    const L = path.getTotalLength(), curve = L - 1080;
    const names = ["target", "talk", "fun first", "show", "name moves", "one lead", "split", "kill"], fills = [SKY, YEL, MINT, LIL, BLUE, YEL, MINT, SKY];
    const lens = names.map((_, i) => (i < 4 ? 180 * i : 540 + curve + 180 * (i - 4)));
    const stops = names.map((s, i) => {
      const x = i < 4 ? 130 + 180 * i : 670 - 180 * (i - 4), y = i < 4 ? 190 : 376;
      label(svg, x, y + 64, s, 21);
      const g = el("g", {}, svg), c = disc(g, 0, 0, 32, "#fff"); label(g, 0, 11, String(i + 1), 30);
      return { g, c, x, y };
    });
    const bead = disc(svg, 0, 0, 13, LIL);
    return (t) => {
      let p = 0; for (let i = 0; i < 7; i++) p += io(seg(t, 0.4 + i * 1.1, 1.2 + i * 1.1));
      const i0 = Math.min(6, Math.floor(p)), f = p - i0, pt = path.getPointAtLength(lens[i0] + (lens[i0 + 1] - lens[i0]) * f);
      bead.setAttribute("cx", pt.x); bead.setAttribute("cy", pt.y); show(bead, Math.abs(Math.round(p) - p) > 0.2 ? 1 : 0);
      stops.forEach((s, i) => {
        const on = seg(p, i - 0.25, i - 0.05), a = i ? 1.2 + (i - 1) * 1.1 : 0.2;
        s.c.setAttribute("fill", on > 0.5 || i === 0 ? fills[i] : "#fff");
        tf(s.g, s.x, s.y, 1 + 0.2 * Math.sin(Math.PI * seg(t, a - 0.2, a + 0.5)));
      });
    };
  }, 10, 9);

  /* Left: a loose swarm. Right: the same work on a board under one lead. */
  const versusArt = (svg) => {
    label(svg, 205, 128, "Loose swarm", 24); label(svg, 595, 128, "Team with a board", 24);
    el("path", { d: "M400 112 V486", stroke: SOFT, "stroke-width": 4, "stroke-linecap": "round" }, svg);
    const dots = Array.from({ length: 14 }, (_, i) => ({ n: disc(svg, 0, 0, 11, "#DAD3E3"), bx: 72 + ((i * 83) % 262), by: 178 + ((i * 131) % 268), i }));
    const stray = box(svg, -15, -11, 30, 22, YEL, 5);
    disc(svg, 448, 166, 13, YEL); txt(svg, 470, 173, "lead", { "font-size": 18 });
    box(svg, 430, 190, 330, 282, "#fff", 14);
    ["to do", "doing", "blocked", "done"].forEach((s, c) => {
      label(svg, 471 + 82.5 * c, 216, s, 15, { fill: MUTE });
      if (c) el("path", { d: `M${430 + 82.5 * c} 196 V466`, stroke: SOFT, "stroke-width": 3 }, svg);
    });
    el("path", { d: "M436 228 H754", stroke: SOFT, "stroke-width": 3 }, svg);
    const cards = [SKY, MINT, LIL, BLUE, SKY].map((f) => box(svg, 0, 0, 62, 30, f, 7, 2.5));
    return (t, now = 0) => {
      const w = (2 * Math.PI * t) / 8;
      dots.forEach((d) => { d.n.setAttribute("cx", d.bx + 26 * Math.sin(w * (1 + (d.i % 3)) + d.i)); d.n.setAttribute("cy", d.by + 20 * Math.cos(w * (1 + (d.i % 2)) + d.i * 1.7)); });
      stray.setAttribute("transform", `translate(${205 + 120 * Math.sin(w * 2)} ${318 + 110 * Math.cos(w * 3)}) rotate(${40 * Math.sin(w * 4)})`);
      cards.forEach((c, j) => {
        const a = 0.4 + j * 0.5;
        const col = j === 2 ? io(seg(t, a, a + 0.8)) + io(seg(t, a + 1.6, a + 2.4)) + io(seg(t, a + 3.4, a + 4.2)) : io(seg(t, a, a + 0.8)) + 2 * io(seg(t, a + 2.2, a + 3.2));
        c.setAttribute("x", 440 + 82.5 * col); c.setAttribute("y", 240 + j * 45);
      });
    };
  };
  SC.versus = scene("Same work, two shapes", "A lead and a board turn a swarm into a team.", versusArt, 8, 3.9);

  SC.agents = scene("More agents: faster, not cheaper", "The finding Philipp Schmid cites, 1 Dec 2026.", (svg, api) => {
    const pills = [["1 agent", 300, 0], ["4 agents", 500, 4.3]].map(([s, x, to]) => {
      const g = el("g", {}, svg), r = box(g, x - 78, 98, 156, 44, "#fff", 22);
      el("rect", { x: x - 84, y: 92, width: 168, height: 56, rx: 28, fill: "none", stroke: BLUE, "stroke-width": 3, class: "mg-ring" }, g);
      label(g, x, 128, s, 21);
      button(g, "Show " + s, () => api.seek(to));
      return r;
    });
    const desks = [SKY, MINT, LIL, BLUE].map((f) => desk(svg, f));
    const bars = [["time", 300, BLUE], ["tokens", 394, YEL]].map(([s, y, f]) => {
      txt(svg, 158, y + 29, s, { "text-anchor": "end", "font-size": 22 });
      box(svg, 172, y, 520, 42, "#fff", 12);
      return { r: el("rect", { x: 175, y: y + 3, height: 36, rx: 9, fill: f }, svg), v: txt(svg, 190, y + 28, "", { "font-size": 19 }) };
    });
    return (t) => {
      const k = io(seg(t, 3.3, 4.3)) - io(seg(t, 7.3, 8));
      pills[0].setAttribute("fill", k < 0.5 ? YEL : "#fff"); pills[1].setAttribute("fill", k < 0.5 ? "#fff" : YEL);
      desks.forEach((d, i) => { tf(d, 400 + (i - 1.5) * 140 * k + (i ? 0 : 210 * (1 - k)), 222, 1); show(d, i ? k : 1); });
      bars[0].r.setAttribute("width", 514 * (1 - 0.5 * k)); bars[1].r.setAttribute("width", 514 * (0.5 + 0.5 * k));
      bars[0].v.textContent = k < 0.5 ? "1 agent: the baseline" : "about half the time";
      bars[1].v.textContent = k < 0.5 ? "1 agent: the baseline" : "about twice the tokens";
    };
  }, 8, 6);

  SC.hero = {
    w: 960, h: 540, dur: 1, still: 0,
    build(svg) {
      label(svg, 480, 94, "How to vibe code like xQc", 60);
      label(svg, 480, 142, "Swarms, rage prompts and what actually works", 27, { "font-weight": 500 });
      const g = el("g", {}, svg); tf(g, 140, 108, 0.85);
      versusArt(g)(3.9);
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
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
