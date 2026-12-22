/* Bright coded scenes for "Who Is xQc?". Vanilla JS, no library.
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

  /* A stream window whose chat lines lift out and settle as agent desks. */
  const streamArt = (svg) => {
    box(svg, 60, 100, 680, 394, "#fff", 18);
    line(svg, "M60 144 H740", "none", 3);
    [YEL, MINT, SKY].forEach((f, i) => disc(svg, 90 + 26 * i, 122, 7, f));
    box(svg, 644, 109, 78, 26, YEL, 13, 2.5); label(svg, 683, 128, "LIVE", 15);
    box(svg, 80, 160, 400, 316, SKY, 12);
    const play = line(svg, "M258 286 V350 L314 318 Z", "#fff");
    box(svg, 500, 160, 220, 316, SOFT, 12);
    label(svg, 610, 185, "chat", 15, { fill: MUTE });
    const fills = [YEL, MINT, LIL, BLUE, "#fff", YEL, MINT, LIL, BLUE];
    const items = fills.map((f, i) => {
      const pill = el("g", {}, svg);
      el("rect", { x: -92, y: -12, width: 184, height: 24, rx: 12, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, pill);
      el("rect", { x: -80, y: -4, width: 56 + ((i * 37) % 84), height: 8, rx: 4, fill: f === "#fff" ? MUTE : f }, pill);
      return { pill, d: desk(svg, f), sx: 610, sy: 210 + i * 29.5, ex: 150 + (i % 3) * 130, ey: 222 + Math.floor(i / 3) * 98 };
    });
    return (t) => {
      let landed = 0;
      items.forEach((o, i) => {
        const k = io(seg(t, 0.8 + i * 0.55, 1.7 + i * 0.55));
        landed += k;
        const x = o.sx + (o.ex - o.sx) * k, y = o.sy + (o.ey - o.sy) * k - 44 * Math.sin(Math.PI * k);
        tf(o.pill, x, y, 1 - 0.3 * k); show(o.pill, 1 - seg(k, 0.55, 0.9));
        tf(o.d, x, y, 0.6 + 0.4 * ob(seg(k, 0.5, 1))); show(o.d, seg(k, 0.5, 0.85));
      });
      show(play, 1 - landed / 2);
    };
  };
  SC.stream = scene("He talks, the agents build", "Chat lines turn into a floor of agent desks.", streamArt, 9, 8);

  SC.timeline = scene("His December in four dates", "Dates from the reports cited on this page.", (svg) => {
    const Y = 262, xs = [112, 304, 496, 688], at = [0.3, 1.7, 3.5, 5.3];
    line(svg, `M112 ${Y} H688`);
    const prog = el("path", { fill: "none", stroke: BLUE, "stroke-width": 9, "stroke-linecap": "round" }, svg);
    const stops = [["8", "Roblox game", "starts", SKY], ["12", "Zero lines of", "code post", YEL], ["13", "Nine ideas,", "one stream", MINT], ["14", "128 agent", "setting", LIL]].map((s, i) => {
      label(svg, xs[i], Y - 62, "DEC", 16, { fill: MUTE });
      label(svg, xs[i], Y + 88, s[1], 21); label(svg, xs[i], Y + 116, s[2], 21);
      const g = el("g", {}, svg); disc(g, 0, 0, 42, s[3]); label(g, 0, 12, s[0], 34); return g;
    });
    return (t) => {
      const p = (io(seg(t, 0.5, 1.7)) + io(seg(t, 2.3, 3.5)) + io(seg(t, 4.1, 5.3))) / 3;
      prog.setAttribute("d", `M112 ${Y} H${112 + 576 * p}`); show(prog, p > 0.002 ? 1 : 0);
      stops.forEach((g, i) => { tf(g, xs[i], Y, 1 + 0.18 * Math.sin(Math.PI * seg(t, at[i], at[i] + 0.7))); show(g, 0.4 + 0.6 * seg(t, at[i] - 0.2, at[i] + 0.2)); });
    };
  }, 8, 7);

  SC.roles = scene("One lead, four areas", "The lead hands out work. Each worker owns one area.", (svg) => {
    const xs = [130, 310, 490, 670], names = ["cars", "island", "graphics", "gameplay"], fills = [SKY, MINT, LIL, BLUE];
    line(svg, "M400 232 V280 M130 280 H670 M130 280 V318 M310 280 V318 M490 280 V318 M670 280 V318");
    tf(desk(svg, YEL), 400, 176, 1.25);
    txt(svg, 478, 172, "lead agent", { "font-size": 22, "font-weight": 700 });
    const ticks = xs.map((x, i) => { tf(desk(svg, fills[i]), x, 366, 1.1); label(svg, x, 452, names[i], 22); return tick(svg, x + 46, 330); });
    const cards = xs.map(() => box(svg, -18, -13, 36, 26, YEL, 6));
    return (t) => xs.forEach((x, i) => {
      const a = 0.6 + i * 1.2, k = io(seg(t, a, a + 1.2));
      const [cx, cy] = along([[400, 232], [400, 280], [x, 280], [x, 318]], k);
      cards[i].setAttribute("transform", `translate(${cx} ${cy})`); show(cards[i], k > 0.01 && k < 0.99 ? 1 : 0);
      tf(ticks[i], x + 46, 330, ob(seg(t, a + 1.2, a + 1.6)));
    });
  }, 8, 7);

  SC.hero = {
    w: 960, h: 540, dur: 1, still: 0,
    build(svg) {
      label(svg, 480, 96, "Who is xQc?", 66);
      label(svg, 480, 146, "The streamer building games with AI agents", 27, { "font-weight": 500 });
      const g = el("g", {}, svg); tf(g, 192, 122, 0.72);
      streamArt(g)(3.75);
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
