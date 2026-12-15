/* Bright coded scenes for "Gemini Transcribe 1: Google's New Speech to Text Model". Vanilla JS, no library.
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
  let uid = 0; const nid = (p) => `mg-gt1-${p}-${++uid}`;
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* a two state switch that eases between 0 and 1; instant under reduced motion */
  const toggler = (api, d = 0.7, ease = io) => {
    let to = 0, from = 0, t0 = -99;
    const get = (now) => from + (to - from) * ease(api.calm ? 1 : seg(now - t0, 0, d));
    return { get, flip() { const now = api.now(); from = get(now); to = 1 - to; t0 = now; api.poke(); }, on: () => to === 1 };
  };
  const ring = (p, a) => el("rect", Object.assign({ fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7" }, a), p);

  const SC = {};
  /* a filled shape with a soft lilac offset shadow */
  const box = (p, x, y, w, h, fill, rx = 14, sw = 2.5) => {
    el("rect", { x: x + 7, y: y + 7, width: w, height: h, rx, fill: LIL, opacity: 0.45 }, p);
    return el("rect", { x, y, width: w, height: h, rx, fill, stroke: INK, "stroke-width": sw, "stroke-linejoin": "round" }, p);
  };
  const mono = (p, x, y, s, size = 22, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": size, "font-weight": 700, "text-anchor": "middle" }, a));
  /* a rounded card with a centred mono label */
  const card = (p, w, h, fill, s, size = 22) => {
    const g = el("g", {}, p);
    box(g, -w / 2, -h / 2, w, h, fill, 16);
    mono(g, 0, size * 0.36, s, size);
    return g;
  };
  /* tap to replay: the whole scene is the button */
  const replay = (svg, api, label, W = 800, H = 600) => {
    const hit = el("g", {}, svg);
    ring(hit, { x: 10, y: 10, width: W - 20, height: H - 20, rx: 18 });
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#fff", "fill-opacity": 0 }, hit);
    button(hit, label, () => api.seek(0));
    return hit;
  };
  /* title card, 16 by 9 */
  const heroCard = (svg, l1, l2, sub, chips, icon) => {
    const cardG = el("g", {}, svg);
    el("rect", { x: 52, y: 52, width: 712, height: 356, rx: 24, fill: LIL, opacity: 0.55 }, cardG);
    el("rect", { x: 40, y: 40, width: 712, height: 356, rx: 24, fill: SOFT, stroke: INK, "stroke-width": 3 }, cardG);
    const items = [];
    items.push(txt(svg, 80, 128, l1, { "font-size": 38, "font-weight": 700 }));
    items.push(txt(svg, 80, 176, l2, { "font-size": 38, "font-weight": 700 }));
    items.push(txt(svg, 80, 226, sub, { "font-size": 22, "font-weight": 500, fill: MUTE }));
    let x = 80;
    chips.forEach(([s, col, w]) => { const g = el("g", {}, svg); el("rect", { x, y: 276, width: w, height: 44, rx: 22, fill: col, stroke: INK, "stroke-width": 2.5 }, g); txt(g, x + w / 2, 304, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 17, "font-weight": 700 }); items.push(g); x += w + 16; });
    const ic = el("g", {}, svg); icon(ic);
    return (t) => {
      cardG.setAttribute("opacity", oc(seg(t, 0, 0.4)));
      items.forEach((n, i) => { const k = (i < 3 ? oc : ob)(seg(t, 0.2 + i * 0.1, 0.7 + i * 0.1)); n.setAttribute("opacity", seg(t, 0.2 + i * 0.1, 0.4 + i * 0.1)); n.setAttribute("transform", `translate(0 ${16 * (1 - k)})`); });
      const p = ob(seg(t, 0.8, 1.4)); tf(ic, 668, 330, 0.4 + 0.6 * p, -6 * (1 - p)); ic.setAttribute("opacity", seg(t, 0.8, 0.95));
    };
  };

  /* ---- 1. a cassette spins and feeds out a paper strip ---- */
  const cassette = (g, s = 1) => {
    el("rect", { x: -120 * s, y: -76 * s, width: 240 * s, height: 152 * s, rx: 14 * s, fill: SKY, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: -84 * s, y: -46 * s, width: 168 * s, height: 64 * s, rx: 10 * s, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
    el("path", { d: `M${-70 * s} ${76 * s} L${-54 * s} ${40 * s} H${54 * s} L${70 * s} ${76 * s}`, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
    return [-46, 46].map((x) => {
      const r = el("g", {}, g); tf(r, x * s, -14 * s);
      el("circle", { cx: 0, cy: 0, r: 24 * s, fill: YEL, stroke: INK, "stroke-width": 2.5 }, r);
      [0, 120, 240].forEach((a) => el("rect", { x: -3 * s, y: -20 * s, width: 6 * s, height: 12 * s, fill: INK, transform: `rotate(${a})` }, r));
      el("circle", { cx: 0, cy: 0, r: 6 * s, fill: "#fff", stroke: INK, "stroke-width": 2 }, r);
      return r;
    });
  };
  SC.tape = {
    dur: 8, still: 8,
    build(svg, api) {
      const strip = el("g", {}, svg), id = nid("strip"), cp = el("clipPath", { id }, svg);
      const clipR = el("rect", { x: 280, y: 200, width: 0, height: 200 }, cp);
      strip.setAttribute("clip-path", `url(#${id})`);
      el("rect", { x: 287, y: 257, width: 480, height: 130, rx: 8, fill: LIL, opacity: 0.45 }, strip);
      el("rect", { x: 280, y: 250, width: 480, height: 130, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, strip);
      [[300, 280, 300], [300, 310, 380], [300, 340, 250]].forEach(([x, y, w]) => { for (let k = 0; k < 3; k++) el("rect", { x: x + k * 150, y, width: Math.max(40, w / 3 - 18 - k * 12), height: 10, rx: 5, fill: MUTE, opacity: 0.55 }, strip); });
      const cas = el("g", {}, svg); const reels = cassette(cas, 1);
      const tabs = [["8 hours", 330, 120], ["8 speakers", 490, 160], ["93 languages", 680, 180]].map(([s, x, w]) => ({ g: card(svg, w, 52, LIL, s, 20), x }));
      replay(svg, api, "Replay: spin the cassette");
      return (t) => {
        const p = ob(seg(t, 0, 0.7)); tf(cas, 170, 316, 0.6 + 0.4 * p); cas.setAttribute("opacity", seg(t, 0, 0.2));
        const spin = 360 * 2.2 * io(seg(t, 0.6, 5.4));
        reels.forEach((r, i) => r.setAttribute("transform", `translate(${i ? 46 : -46} -14) rotate(${spin})`));
        clipR.setAttribute("width", 500 * io(seg(t, 0.8, 4.6)));
        tabs.forEach(({ g, x }, i) => { const a = 2.0 + i * 1.0, k = ob(seg(t, a, a + 0.6)); g.setAttribute("opacity", seg(t, a, a + 0.15)); tf(g, x, 205 - 30 * k + 30, 0.5 + 0.5 * k); });
      };
    },
  };

  /* ---- 2. a sieve keeps the names and drops the fillers ---- */
  SC.sieve = {
    dur: 8, still: 8,
    build(svg, api) {
      el("line", { x1: 60, y1: 540, x2: 740, y2: 540, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, svg);
      const sv = el("g", {}, svg);
      el("rect", { x: 160, y: -10, width: 160, height: 20, rx: 10, fill: MINT, stroke: INK, "stroke-width": 2.5 }, sv);
      el("path", { d: "M-170 0 Q-160 140 0 150 Q160 140 170 0 Z", fill: "#fff", stroke: INK, "stroke-width": 3 }, sv);
      for (let i = -3; i <= 3; i++) el("line", { x1: i * 40, y1: 8, x2: i * 40, y2: 140 - Math.abs(i) * 14, stroke: MINT, "stroke-width": 3 }, sv);
      for (let j = 1; j <= 3; j++) el("path", { d: `M${-170 + j * 12} ${j * 36} Q0 ${j * 36 + 14} ${170 - j * 12} ${j * 36}`, fill: "none", stroke: MINT, "stroke-width": 3 }, sv);
      el("path", { d: "M-170 0 Q-160 140 0 150 Q160 140 170 0", fill: "none", stroke: INK, "stroke-width": 3 }, sv);
      el("rect", { x: -178, y: -8, width: 356, height: 16, rx: 8, fill: MINT, stroke: INK, "stroke-width": 2.5 }, sv);
      const tiles = [["um", YEL, 300, 515, true, 0], ["Bob", BLUE, 300, 300, false, 1], ["uh", YEL, 430, 515, true, 2], ["Carol", BLUE, 420, 300, false, 3]]
        .map(([s, c, x, y, fall, i]) => ({ g: card(svg, s.length > 3 ? 110 : 84, 48, c, s, 22), x, y, fall, i }));
      const lab = el("g", {}, svg);
      box(lab, 560, 90, 190, 60, SOFT, 14);
      const v = mono(lab, 655, 129, "VERBATIM", 24), sm = mono(lab, 655, 129, "SMART", 24);
      replay(svg, api, "Replay: shake the sieve");
      return (t) => {
        const sh = t > 2.6 && t < 4.2 ? 7 * Math.sin((t - 2.6) * 28) * (1 - seg(t, 2.6, 4.2)) : 0;
        tf(sv, 360 + sh, 230);
        tiles.forEach(({ g, x, y, fall, i }) => {
          const a = 0.5 + i * 0.4, k = oc(seg(t, a, a + 0.5));
          let yy = 40 + (fall ? 236 - 40 : y - 40) * k, op = seg(t, a, a + 0.1);
          if (fall) yy += (y - 236) * io(seg(t, 3.0 + i * 0.15, 3.9 + i * 0.15));
          g.setAttribute("opacity", op); tf(g, x + (fall ? 0 : sh), yy);
        });
        const sw = seg(t, 4.6, 5.0); v.setAttribute("opacity", 1 - sw); sm.setAttribute("opacity", sw);
        lab.setAttribute("opacity", seg(t, 0.2, 0.5));
      };
    },
  };

  /* ---- 3. a mailbox sends out three envelopes ---- */
  SC.mailbox = {
    dur: 7, still: 7,
    build(svg, api) {
      const mb = el("g", {}, svg);
      el("rect", { x: -14, y: 60, width: 28, height: 190, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, mb);
      el("path", { d: "M-110 60 V-40 Q-110 -110 -40 -110 H40 Q110 -110 110 -40 V60 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, mb);
      const flap = el("g", {}, mb);
      el("path", { d: "M0 0 V-80 Q0 -130 50 -130", fill: "none" }, flap);
      el("rect", { x: 0, y: -100, width: 22, height: 100, rx: 6, fill: YEL, stroke: INK, "stroke-width": 2.5 }, flap);
      const flag = el("g", {}, mb);
      el("rect", { x: 0, y: -6, width: 12, height: 100, rx: 5, fill: SKY, stroke: INK, "stroke-width": 2.5 }, flag);
      el("rect", { x: 0, y: -6, width: 56, height: 36, rx: 6, fill: SKY, stroke: INK, "stroke-width": 2.5 }, flag);
      const env = (s, c) => {
        const g = el("g", {}, svg);
        box(g, -125, -42, 250, 84, c, 10);
        el("path", { d: "M-125 -42 L0 8 L125 -42", fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
        el("rect", { x: -98, y: 10, width: 196, height: 30, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 2 }, g);
        mono(g, 0, 33, s, 20);
        return g;
      };
      const envs = [["Gemini API", BLUE, 150], ["AI Studio", LIL, 300], ["Gemini app", MINT, 450]].map(([s, c, y]) => ({ g: env(s, c), y }));
      replay(svg, api, "Replay: send the envelopes again");
      return (t) => {
        const p = ob(seg(t, 0, 0.6)); tf(mb, 220, 330, 0.7 + 0.3 * p); mb.setAttribute("opacity", seg(t, 0, 0.2));
        flap.setAttribute("transform", `translate(106 60) rotate(${80 * io(seg(t, 0.7, 1.3))})`);
        envs.forEach(({ g, y }, i) => { const a = 1.4 + i * 0.9, k = ob(seg(t, a, a + 0.8)); g.setAttribute("opacity", seg(t, a, a + 0.15)); tf(g, 330 + (590 - 330) * k, 300 + (y - 300) * k, 0.3 + 0.7 * k); });
        flag.setAttribute("transform", `translate(-120 -10) rotate(${90 - 90 * ob(seg(t, 4.4, 5.0))} 6 90)`);
      };
    },
  };

  SC.hero = { w: 800, h: 450, dur: 3, still: 3, build(svg) { return heroCard(svg, "Gemini Transcribe 1: Google's New", "Speech to Text Model (Dec 2026)", "Google's new speech to text model for recordings", [["Up to 8 hours", YEL, 190], ["1,000 custom terms", SKY, 240]], (g) => { cassette(g, 0.45); }); } };

  /* ---- player: plays once when in view, holds the final frame ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let off = 0, raf = 0, seen = false, started = false;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); draw(calm || !started ? (calm ? sc.still : 0) : cl(now + off, 0, sc.dur), now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !calm) raf = requestAnimationFrame(tick); };
    const api = { calm, now: clock, seek: (s) => { off = s - clock(); tick(); }, poke: () => { if (!seen || calm) frame(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (!started) { started = true; off = -clock(); } tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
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
