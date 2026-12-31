/* Bright coded scenes for "ChatGPT Custom Instructions". Vanilla JS, no library.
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
  const lerp = (a, b, k) => a + (b - a) * k;
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, x, y, w, h, rx) => el("rect", { x: x - 9, y: y - 9, width: w + 18, height: h + 18, rx: rx + 9, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 6", class: "mg-ring" }, g);
  const bar = (p, x, y, w, h = 10, fill = LIL, op = 0.55) => el("rect", { x, y, width: w, height: h, rx: h / 2, fill, "fill-opacity": op }, p);

  const SC = {};

  /* ---- 1. three cards slide into one text box, a character meter fills ---- */
  const CARDS = [["About me", YEL], ["How to answer", SKY], ["Never", MINT]];
  SC.blocks = {
    dur: 9, still: 9,
    build(svg, api) {
      const B = { x: 150, y: 160, w: 500, h: 196 };
      const box = el("g", {}, svg);
      el("rect", { x: B.x + 10, y: B.y + 10, width: B.w, height: B.h, rx: 20, fill: LIL, "fill-opacity": 0.45 }, box);
      el("rect", { x: B.x, y: B.y, width: B.w, height: B.h, rx: 20, fill: "#fff", stroke: INK, "stroke-width": 3 }, box);
      ring(box, B.x, B.y, B.w, B.h, 20);
      const caret = el("rect", { x: B.x + 22, y: B.y + 24, width: 3, height: 30, rx: 1.5, fill: INK }, box);
      button(box, "One text box. Replay the three cards sliding in", () => api.replay());
      const cards = CARDS.map(([label, col], i) => {
        const g = el("g", {}, svg);
        const sh = el("rect", { rx: 14, fill: LIL, "fill-opacity": 0.45 }, g);
        const r = el("rect", { rx: 14, fill: col, stroke: INK, "stroke-width": 3 }, g);
        const t = txt(g, 0, 0, label, { "font-size": 24, "font-weight": 700 });
        return { g, sh, r, t, from: { x: 60 + i * 230, y: 52, w: 220, h: 66 }, to: { x: B.x + 20, y: B.y + 18 + i * 58, w: B.w - 40, h: 48 }, d: 0.3 + i * 0.1, s: 2.0 + i * 0.85 };
      });
      // meter
      const M = { x0: 110, x1: 690, y: 432, h: 26, max: 5500 };
      const sx = (c) => M.x0 + ((M.x1 - M.x0) * c) / M.max;
      const meter = el("g", {}, svg);
      el("rect", { x: M.x0, y: M.y, width: M.x1 - M.x0, height: M.h, rx: 13, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, meter);
      const fill = el("rect", { x: M.x0 + 2, y: M.y + 2, width: 0, height: M.h - 4, rx: 11, fill: BLUE }, meter);
      const marks = [[1500, "1,500", "Free and Go"], [5000, "5,000", "Plus and above"]].map(([c, n, plan], i) => {
        const x = sx(c), g = el("g", {}, meter);
        el("path", { d: `M${x} ${M.y - 10} V${M.y + M.h + 10}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g);
        const top = txt(g, x, M.y - 20, n, { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
        const bot = txt(g, x, M.y + M.h + 38, plan, { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 500, fill: MUTE });
        return { top, bot, x, d: 6.0 + i * 0.12 };
      });
      const stop = el("circle", { r: 9, fill: YEL, stroke: INK, "stroke-width": 2.5 }, meter);
      const FILL = [90, 270, 380];
      return (t) => {
        const appear = oc(seg(t, 0.1, 0.6));
        box.setAttribute("opacity", appear); meter.setAttribute("opacity", appear);
        let chars = 0;
        const act = cards.filter((c) => t >= c.s).pop() || cards[2];
        if (act.g.nextSibling !== meter) svg.insertBefore(act.g, meter);
        cards.forEach((c, i) => {
          const e = seg(t, c.d, c.d + 0.55), k = io(seg(t, c.s, c.s + 0.8)), land = seg(t, c.s + 0.8, c.s + 1.1);
          const x = lerp(c.from.x, c.to.x, k), w = lerp(c.from.w, c.to.w, k), h = lerp(c.from.h, c.to.h, k);
          const y = lerp(c.from.y, c.to.y, k) + Math.sin(land * Math.PI) * 5;
          [["x", x], ["y", y], ["width", w], ["height", h]].forEach(([a, v]) => c.r.setAttribute(a, v));
          [["x", x + 7], ["y", y + 7], ["width", w], ["height", h]].forEach(([a, v]) => c.sh.setAttribute(a, v));
          c.t.setAttribute("x", x + 20); c.t.setAttribute("y", y + h / 2 + 8.5); c.t.setAttribute("font-size", lerp(24, 22, k));
          c.g.setAttribute("opacity", cl(e * 3)); c.g.setAttribute("transform", `translate(0 ${-24 * (1 - ob(e))})`);
          if (t >= c.s + 0.8) chars = FILL[i] * oc(seg(t, c.s + 0.8, c.s + 1.4)) + (i ? FILL[i - 1] * (1 - oc(seg(t, c.s + 0.8, c.s + 1.4))) : 0);
        });
        caret.setAttribute("opacity", t < cards[0].s + 0.8 && Math.floor(t * 2.5) % 2 === 0 ? 1 : 0);
        const w = Math.max(0, sx(chars) - M.x0 - 2);
        fill.setAttribute("width", w); fill.setAttribute("opacity", w > 1 ? 1 : 0);
        const p = seg(t, 5.0, 5.5);
        stop.setAttribute("cx", M.x0 + 2 + w); stop.setAttribute("cy", M.y + M.h / 2);
        stop.setAttribute("opacity", p > 0 ? 1 : 0); stop.setAttribute("r", 9 * ob(p));
        marks.forEach((m) => { const k = seg(t, m.d, m.d + 0.5), kb = seg(t, m.d + 0.3, m.d + 0.8); m.top.setAttribute("fill", k > 0.3 ? INK : MUTE); m.top.setAttribute("transform", `translate(${m.x} ${M.y - 20}) scale(${1 + 0.08 * Math.sin(k * Math.PI)}) translate(${-m.x} ${-(M.y - 20)})`); m.bot.setAttribute("opacity", oc(kb)); m.bot.setAttribute("transform", `translate(0 ${12 * (1 - oc(kb))})`); });
      };
    },
  };

  /* ---- 2. struck lines on the first reply, a counter drops as the second appears ---- */
  SC.trim = {
    dur: 8, still: 8,
    build(svg, api) {
      const card = (x, y, w, h, g) => { el("rect", { x: x + 8, y: y + 8, width: w, height: h, rx: 18, fill: LIL, "fill-opacity": 0.45 }, g); el("rect", { x, y, width: w, height: h, rx: 18, fill: "#fff", stroke: INK, "stroke-width": 3 }, g); };
      const A = el("g", {}, svg), Bg = el("g", {}, svg);
      card(50, 96, 330, 340, A);
      card(420, 96, 330, 340, Bg);
      const lines = [];
      const word = (s, y) => { const n = txt(A, 76, y, s, { "font-size": 24, "font-weight": 500 }); lines.push({ n, kind: "word" }); return n; };
      const hi = word("Hi team", 146);
      [[180, 270], [202, 250], [224, 180], [262, 262], [284, 200]].forEach(([y, w]) => lines.push({ n: bar(A, 76, y, w), kind: "bar" }));
      const keep = word("We'll keep you posted", 336);
      const thanks = word("Thanks", 396);
      const strikes = [[hi, 1.6], [thanks, 2.3], [keep, 3.0]].map(([n, d]) => {
        const L = n.getComputedTextLength ? n.getComputedTextLength() || 120 : 120, y = +n.getAttribute("y") - 8;
        const s = el("path", { d: `M70 ${y} H${82 + L}`, stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round", fill: "none" }, A);
        return { n, s, L: L + 12, d };
      });
      const right = [];
      right.push(bar(Bg, 446, 128, 210, 20, BLUE, 1));
      [[180, 272], [202, 262], [224, 150], [262, 268], [284, 170]].forEach(([y, w]) => right.push(bar(Bg, 446, y, w)));
      // counter
      const C = el("g", {}, svg);
      el("rect", { x: 298, y: 476, width: 204, height: 62, rx: 31, fill: LIL, "fill-opacity": 0.45 }, C);
      el("rect", { x: 292, y: 470, width: 204, height: 62, rx: 31, fill: YEL, stroke: INK, "stroke-width": 3 }, C);
      ring(C, 292, 470, 204, 62, 31);
      const num = txt(C, 394, 511, "51 words", { "text-anchor": "middle", "font-family": MONO, "font-size": 28, "font-weight": 700 });
      button(C, "Word counter. Replay the trim", () => api.replay());
      return (t) => {
        const a = seg(t, 0.2, 0.8);
        A.setAttribute("opacity", cl(a * 3)); A.setAttribute("transform", `translate(0 ${24 * (1 - ob(a))})`);
        lines.forEach((l, i) => { const k = seg(t, 0.5 + i * 0.08, 0.9 + i * 0.08); l.n.setAttribute("opacity", oc(k)); l.n.setAttribute("transform", `translate(${-14 * (1 - oc(k))} 0)`); });
        strikes.forEach((s) => { const k = io(seg(t, s.d, s.d + 0.45)); s.s.setAttribute("stroke-dasharray", `${s.L} ${s.L}`); s.s.setAttribute("stroke-dashoffset", s.L * (1 - k)); s.s.setAttribute("opacity", k > 0 ? 1 : 0); s.n.setAttribute("fill", k > 0.6 ? MUTE : INK); });
        const b = seg(t, 3.8, 4.5);
        Bg.setAttribute("opacity", cl(b * 3));
        Bg.setAttribute("transform", `translate(${40 * (1 - ob(b))} 0)`);
        right.forEach((r, i) => { const k = seg(t, 4.2 + i * 0.09, 4.6 + i * 0.09); r.setAttribute("opacity", oc(k)); r.setAttribute("transform", `translate(${-14 * (1 - oc(k))} 0)`); });
        const ca = seg(t, 0.8, 1.3);
        const n = Math.round(lerp(51, 29, io(seg(t, 3.9, 5.3))));
        num.textContent = `${n} words`;
        const pulse = Math.sin(seg(t, 5.3, 5.8) * Math.PI) * 0.08;
        C.setAttribute("opacity", cl(ca * 3));
        C.setAttribute("transform", `translate(394 501) scale(${ob(ca) * (1 + pulse)}) translate(-394 -501)`);
      };
    },
  };

  /* ---- 3. one saved instruction reaches every chat at once ---- */
  SC.leak = {
    dur: 8, still: 8,
    build(svg, api) {
      const top = el("g", {}, svg), K = { x: 290, y: 100, w: 220, h: 112 };
      el("rect", { x: K.x + 8, y: K.y + 8, width: K.w, height: K.h, rx: 16, fill: LIL, "fill-opacity": 0.45 }, top);
      el("rect", { x: K.x, y: K.y, width: K.w, height: K.h, rx: 16, fill: YEL, stroke: INK, "stroke-width": 3 }, top);
      ring(top, K.x, K.y, K.w, K.h, 16);
      [[30, 150], [54, 120], [78, 140]].forEach(([dy, w]) => el("path", { d: `M${K.x + 26} ${K.y + dy} H${K.x + 26 + w}`, stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, top));
      button(top, "Instruction card. Send the line again", () => api.replay());
      const xs = [112, 256, 400, 544, 688], BY = 352, BW = 116, BH = 84;
      const wires = xs.map((x) => el("path", { d: `M400 ${K.y + K.h + 4} V292 H${x} V${BY - 6}`, stroke: BLUE, "stroke-width": 5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, svg));
      const lens = wires.map((w) => (w.getTotalLength ? w.getTotalLength() || 400 : 400));
      const bubbles = xs.map((x, i) => {
        const g = el("g", {}, svg), l = x - BW / 2, r = x + BW / 2, b = BY + BH;
        const pulse = el("rect", { x: l, y: BY, width: BW, height: BH, rx: 16, fill: "none", stroke: LIL, "stroke-width": 4 }, g);
        const body = el("path", { d: `M${l + 16} ${BY} H${r - 16} Q${r} ${BY} ${r} ${BY + 16} V${b - 16} Q${r} ${b} ${r - 16} ${b} H${l + 40} L${l + 18} ${b + 18} V${b} H${l + 16} Q${l} ${b} ${l} ${b - 16} V${BY + 16} Q${l} ${BY} ${l + 16} ${BY} Z`, fill: "#fff", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        el("path", { d: `M${l + 20} ${BY + 32} H${r - 22} M${l + 20} ${BY + 56} H${r - 46}`, stroke: INK, "stroke-width": 4.5, "stroke-linecap": "round" }, g);
        return { g, body, pulse, x, col: i % 2 ? MINT : SKY, d: 0.7 + i * 0.1 };
      });
      return (t) => {
        const a = seg(t, 0.1, 0.7);
        top.setAttribute("opacity", cl(a * 3)); top.setAttribute("transform", `translate(0 ${-30 * (1 - ob(a))})`);
        bubbles.forEach((b) => { const k = seg(t, b.d, b.d + 0.5); b.g.setAttribute("opacity", cl(k * 3)); b.g.setAttribute("transform", `translate(${b.x} ${BY + BH / 2}) scale(${0.7 + 0.3 * ob(k)}) translate(${-b.x} ${-(BY + BH / 2)})`); });
        const w = io(seg(t, 2.4, 3.8));
        wires.forEach((n, i) => { n.setAttribute("stroke-dasharray", `${lens[i]} ${lens[i]}`); n.setAttribute("stroke-dashoffset", lens[i] * (1 - w)); n.setAttribute("opacity", w > 0 ? 1 : 0); });
        const lit = seg(t, 3.8, 4.3), pr = seg(t, 3.8, 4.8);
        bubbles.forEach((b) => {
          b.body.setAttribute("fill", lit > 0.2 ? b.col : "#fff");
          if (lit > 0) b.g.setAttribute("transform", `translate(${b.x} ${BY + BH / 2}) scale(${1 + 0.1 * Math.sin(lit * Math.PI)}) translate(${-b.x} ${-(BY + BH / 2)})`);
          const s = 1 + 0.35 * oc(pr);
          b.pulse.setAttribute("opacity", pr > 0 && pr < 1 ? 1 - pr : 0);
          b.pulse.setAttribute("transform", `translate(${b.x} ${BY + BH / 2}) scale(${s}) translate(${-b.x} ${-(BY + BH / 2)})`);
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const stack = [[YEL, -7], [SKY, 0], [MINT, 6]].map(([col, r], i) => {
        const g = el("g", {}, svg);
        el("rect", { x: -90 + 7, y: -52 + 7, width: 180, height: 104, rx: 14, fill: LIL, "fill-opacity": 0.45 }, g);
        el("rect", { x: -90, y: -52, width: 180, height: 104, rx: 14, fill: col, stroke: INK, "stroke-width": 3 }, g);
        el("path", { d: "M-64 -18 H40 M-64 8 H20", stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, g);
        return { g, r, y: 200 + i * 66, d: 0.1 + i * 0.1 };
      });
      const t1 = txt(svg, 330, 262, "ChatGPT Custom Instructions", { "font-size": 50, "font-weight": 700 });
      const maxW = 960 - 330 - 44, L = t1.getComputedTextLength ? t1.getComputedTextLength() : 0;
      if (L > maxW) t1.setAttribute("font-size", (50 * maxW) / L);
      const ul = el("path", { d: "M332 290 H640", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round" }, svg);
      const t2 = txt(svg, 330, 346, "What to write, with examples", { "font-size": 30, "font-weight": 500, fill: MUTE });
      return (t) => {
        stack.forEach((s) => { const k = seg(t, s.d, s.d + 0.6); s.g.setAttribute("opacity", cl(k * 3)); tf(s.g, 160, s.y - 30 * (1 - ob(k)), 1, s.r); });
        const a = seg(t, 0.4, 1.0), b = seg(t, 0.7, 1.3), c = seg(t, 1.0, 1.6);
        t1.setAttribute("opacity", oc(a)); t1.setAttribute("transform", `translate(${-16 * (1 - oc(a))} 0)`);
        ul.setAttribute("stroke-dasharray", "320 320"); ul.setAttribute("stroke-dashoffset", 320 * (1 - io(b)));
        t2.setAttribute("opacity", oc(c)); t2.setAttribute("transform", `translate(0 ${10 * (1 - oc(c))})`);
      };
    },
  };

  /* ---- player: plays once when in view, holds the calm final frame, replays on the scene's button ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    const stage = el("g", {}, svg);
    img.replaceWith(svg);
    let start = 0, raf = 0, seen = false, began = false, held = calm, rewind = -1;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => {
      const now = clock();
      if (rewind >= 0) {
        const r = now - rewind;
        if (r < 0.35) { stage.setAttribute("opacity", 1 - oc(r / 0.35)); draw(sc.dur, now); return true; }
        rewind = -1; start = now; stage.setAttribute("opacity", 1);
      }
      if (held) { draw(sc.still, now); return false; }
      const t = Math.min(now - start, sc.dur); draw(t, now); return t < sc.dur;
    };
    const tick = () => { cancelAnimationFrame(raf); const more = frame(); if (seen && more) raf = requestAnimationFrame(tick); };
    const api = {
      now: clock,
      seek: (s) => { start = clock() - s; held = false; rewind = -1; tick(); },
      replay: () => { held = false; rewind = clock(); began = true; tick(); },
      poke: () => { held = false; tick(); },
    };
    draw = sc.build(stage, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) {
        if (!began) { began = true; start = clock(); }
        tick();
        if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); }
      } else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    draw(held ? sc.still : 0, 0);
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
