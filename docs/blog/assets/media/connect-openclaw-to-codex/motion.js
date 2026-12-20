/* Bright coded scenes for "How to Connect OpenClaw (Clawdbot) to Codex". Vanilla JS, no library.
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
    const nodes = ["Save the server", "Sign in", "Probe the tools"].map((s, i) => {
      const x = 150 + 250 * i;
      label(svg, x, y + 118, s, 26);
      const g = el("g", {}, svg);
      disc(g, 0, 0, 72, [SKY, YEL, MINT][i]);
      [
        g => { line(g, "M-34 -35 H18 L34 -19 V35 H-34 Z", "#fff"); line(g, "M-16 -34 V-10 H12 V-34 M-20 34 V6 H20 V34 M-9 18 H9"); },
        g => { disc(g, -20, 0, 21, "#fff"); disc(g, -24, 0, 6, LIL); line(g, "M1 0 H39 V14 M26 0 V10"); },
        g => { line(g, "M6 6 L36 36"); disc(g, -9, -9, 28, "#fff"); line(g, "M-22 -9 l9 9 l17 -18"); },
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
  SC.setup = scene("Connect the office in OpenClaw", "OpenClaw checks which tools the office offers.", svg => stops(svg, 250));
  SC.hero = {
    w: 960, h: 540, dur: 1, still: 0,
    build(svg) {
      label(svg, 480, 103, "How to connect OpenClaw", 61);
      label(svg, 480, 179, "to Codex", 68);
      const group = el("g", {}, svg);
      tf(group, 80, 0);
      stops(group, 335)(5);
      return () => {};
    },
  };

  SC.job = scene("One day after leap day", "Ask Codex why the test fails at the end of February.", svg => {
    const dates = ["February", "March"].map((month, i) => {
      const g = el("g", {}, svg);
      box(g, -119, -120, 238, 243, i ? MINT : SKY);
      [-70, 70].forEach(x => box(g, x - 8, -136, 16, 35, "#fff"));
      label(g, 0, -53, month, 32);
      label(g, 0, 45, i ? "1" : "29", 95);
      label(g, 0, 95, "2028");
      return g;
    });
    label(svg, 400, 260, "+1 day", 30);
    line(svg, "M356 293 H444 M426 275 L444 293 L426 311");
    return t => dates.forEach((g, i) => tf(g, 205 + 390 * i, 291, 1, (i ? 1 : -1) * 5 * Math.sin(Math.PI * seg(t, i * 2, i * 2 + 1.4))));
  });

  SC.check = scene("Two separate approval settings", "A prompt in OpenClaw does not change your office setting.", svg => {
    const keys = ["OpenClaw", "Munder Difflin"].map((name, i) => {
      const y = 200 + 174 * i;
      disc(svg, 170, y, 60, i ? LIL : YEL);
      const key = el("g", {}, svg);
      disc(key, -16, 0, 18, "#fff");
      line(key, "M2 0 H34 V14 M22 0 V10");
      txt(svg, 267, y - 8, name, { "font-size": 32 });
      txt(svg, 267, y + 34, i ? "Ask me before each hand off" : "--approval prompt");
      return key;
    });
    return t => keys.forEach((g, i) => tf(g, 170, 200 + 174 * i, 1, -80 * (1 - ob(seg(t, i * 2, i * 2 + 1)))));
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
