/* Bright coded scenes for "How to Connect OpenClaw (Clawdbot) to Antigravity". Vanilla JS, no library.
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
  const label = (p, x, y, s, size = 26) => txt(p, x, y, s, { "text-anchor": "middle", "font-size": size, "font-weight": 700 });
  const box = (p, x, y, width, height, fill, rx = 16) =>
    el("rect", { x, y, width, height, fill, rx, stroke: INK, "stroke-width": 3 }, p);
  const line = (p, d, fill = "none") =>
    el("path", { d, fill, stroke: INK, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, p);
  const disc = (p, cx, cy, r, fill) => el("circle", { cx, cy, r, fill, stroke: INK, "stroke-width": 3 }, p);
  const scene = (heading, note, draw) => ({
    dur: 8, still: 5,
    build(svg) {
      label(svg, 400, 82, heading, 36);
      strip(svg, 501, 730).textContent = note;
      return draw(svg);
    },
  });

  const stops = (svg, y) => {
    line(svg, "M150 " + y + " h500");
    const nodes = ["Google account", "Antigravity", "Office agent"].map((s, i) => {
      const x = 150 + 250 * i;
      label(svg, x, y + 118, s, 26);
      const g = el("g", {}, svg);
      disc(g, 0, 0, 72, [SKY, YEL, MINT][i]);
      [
        g => { disc(g, -20, 0, 21, "#fff"); disc(g, -24, 0, 6, LIL); line(g, "M1 0 H39 V14 M26 0 V10"); },
        g => { line(g, "M0 -44 Q4 -4 42 0 Q4 4 0 44 Q-4 4 -42 0 Q-4 -4 0 -44 Z", "#fff"); disc(g, 29, -30, 6, LIL); },
        g => { box(g, -30, -39, 60, 78, "#fff", 5); line(g, "M-13 -20 h4 M9 -20 h4 M-13 -4 h4 M9 -4 h4 M-8 38 V17 H8 V38"); },
      ][i](g);
      return g;
    });
    const bead = disc(svg, 0, y, 13, LIL);
    return t => {
      const step = io(seg(t, 0.6, 2)) + io(seg(t, 2.6, 4));
      const pos = 150 + 250 * step;
      bead.setAttribute("cx", pos);
      bead.setAttribute("opacity", Math.abs(Math.round(step) - step) > .3 ? 1 : 0);
      nodes.forEach((g, i) => tf(g, 150 + 250 * i, y, 1 + .1 * Math.sin(Math.PI * seg(t, i * 2, i * 2 + .9))));
    };
  };
  SC.setup = scene("Set up the agent in your office", "Choose Antigravity as the engine for your agent.", svg => stops(svg, 250));
  SC.hero = {
    w: 960, h: 540, dur: 1, still: 0,
    build(svg) {
      label(svg, 480, 103, "How to connect OpenClaw", 61);
      label(svg, 480, 179, "to Antigravity", 68);
      const group = el("g", {}, svg);
      tf(group, 80, 0);
      stops(group, 335)(5);
      return () => {};
    },
  };

  SC.job = scene("Find repeat registrations", "Match the email and workshop before flagging a pair.", svg => {
    box(svg, 67, 138, 666, 295, "#fff");
    box(svg, 88, 119, 230, 42, SKY);
    label(svg, 203, 147, "registrations.csv", 22);
    const rows = [["ticket_id", "email", "workshop"], ["108", "a@example.org", "Writing"], ["109", "a@example.org", "Design"], ["110", "a@example.org", "Writing"]];
    const bars = [];
    rows.forEach((row, i) => {
      const y = 205 + i * 62;
      if (i % 2) bars.push(el("rect", { x: 80, y: y - 35, height: 50, fill: YEL, rx: 8 }, svg));
      row.forEach((value, j) => label(svg, [160, 383, 612][j], y, value, 23));
    });
    return t => bars.forEach((bar, i) => bar.setAttribute("width", 640 * oc(seg(t, .5 + 2 * i, 1.6 + 2 * i))));
  });

  SC.check = scene("Two limits for a model group", "Check the weekly quota as well as the five hour window.", svg => {
    disc(svg, 212, 260, 102, SKY);
    const hand = line(svg, "M0 -75 V0 L40 28");
    label(svg, 212, 426, "Five hours", 32);
    box(svg, 452, 177, 270, 164, SOFT);
    const days = Array.from({ length: 7 }, (_, i) => box(svg, 468 + i * 35, 207, 28, 104, "#fff", 7));
    label(svg, 587, 426, "One week", 32);
    return t => {
      tf(hand, 212, 260, 1, 150 * io(seg(t, 0, 2)));
      days.forEach((day, i) => day.setAttribute("fill", t > 2 + i * .36 ? MINT : "#fff"));
    };
  });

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
