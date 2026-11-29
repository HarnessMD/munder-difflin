/* Bright coded scenes for "Agent Tools Today, 29 Nov 2026". Vanilla JS, no library.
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
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  let uid = 0; const nid = () => `mg-at-${++uid}`; // ids come from a counter
  const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hx(a), B = hx(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`; };
  const around = (x, y, sx, sy = sx) => `translate(${x} ${y}) scale(${sx} ${sy}) translate(${-x} ${-y})`;

  /* ---- a bell drawn around its hanging point 0,0: set() swings it, swings its clapper and fills it with mint ---- */
  const BODY = "M0 16 C26 16 40 30 42 58 C44 88 48 112 70 126 L70 132 L-70 132 L-70 126 C-48 112 -44 88 -42 58 C-40 30 -26 16 0 16 Z";
  const EDGE = "M70 126 C48 112 44 88 42 58 C40 30 26 16 0 16 C-26 16 -40 30 -42 58 C-44 88 -48 112 -70 126"; // the outline stops where the lip begins
  const LIP = { x: -76, y: 126, width: 152, height: 16, rx: 8 };
  const bell = (p) => {
    const g = el("g", {}, p), rot = el("g", {}, g);
    el("path", { d: BODY, fill: SOFT, transform: "translate(6 7)" }, rot);
    el("rect", Object.assign({}, LIP, { x: LIP.x + 6, y: LIP.y + 7, fill: SOFT }), rot);
    const clap = el("g", {}, rot);
    el("path", { d: "M0 36 V140", stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, clap);
    el("circle", { cx: 0, cy: 152, r: 13, fill: YEL, stroke: INK, "stroke-width": 3 }, clap);
    const id = nid(), cp = el("clipPath", { id }, rot);
    el("path", { d: BODY }, cp); el("rect", LIP, cp);
    el("path", { d: BODY, fill: LIL }, rot);
    el("rect", Object.assign({ fill: LIL }, LIP), rot);
    const mint = el("rect", { x: -80, y: 142, width: 160, height: 0, fill: MINT, "clip-path": `url(#${id})` }, rot);
    el("path", { d: "M-25 38 C-30 52 -32 70 -33 92", stroke: "#fff", "stroke-width": 6, fill: "none", "stroke-linecap": "round", opacity: 0.8 }, rot);
    el("path", { d: EDGE, fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, rot);
    el("rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 3 }, LIP), rot);
    el("circle", { cx: 0, cy: 8, r: 7, fill: "none", stroke: INK, "stroke-width": 3 }, rot);
    return {
      g,
      set(x, y, a, c, m, s = 1) {
        g.setAttribute("transform", `translate(${x} ${y}) scale(${s})`);
        rot.setAttribute("transform", `rotate(${a})`);
        clap.setAttribute("transform", `rotate(${c} 0 36)`);
        const h = 130 * cl(m); mint.setAttribute("y", 142 - h); mint.setAttribute("height", h);
      },
    };
  };
  const ringOf = (r) => { // one ring of a bell, r seconds in: swing, clapper and mint
    if (r < 0 || r > 1.8) return [0, 0, 0];
    const env = oc(seg(r, 0, 0.2)) * (1 - io(seg(r, 0.8, 1.7))), ph = (r / 0.56) * 2 * Math.PI;
    return [8 * env * Math.sin(ph), -18 * env * Math.sin(ph - 0.9), oc(seg(r, 0.08, 0.42)) * (1 - io(seg(r, 1.3, 1.8)))];
  };

  const SC = {};

  /* ---- 1. three bells ring in turn; tap one to stop it and read its points ---- */
  const BELLS = [["Claude Code", "944"], ["GGUF", "287"], ["Knuth", "471"]];
  SC.bell = {
    dur: 9, still: 9,
    build(svg, api) {
      const X = [170, 400, 630], PY = 172, RING = 1.8, S = [1.9, 3.7, 5.5];
      const waves = el("g", {}, svg);
      const beam = el("g", {}, svg);
      el("rect", { x: 66, y: 154, width: 680, height: 24, rx: 12, fill: SOFT }, beam);
      el("rect", { x: 60, y: 148, width: 680, height: 24, rx: 12, fill: BLUE, stroke: INK, "stroke-width": 3 }, beam);
      [84, 716].forEach((x) => el("circle", { cx: x, cy: 160, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, beam));
      const st = BELLS.map(() => ({ stop: null, a: 0, c: 0, m: 0, r: -1, hide: -99, ring: -99 }));
      let tap = () => {};
      const cols = BELLS.map(([name, pts], i) => {
        const x = X[i], pw = Math.max(150, name.length * 14.4 + 48);
        const rings = [0, 1, 2].map(() => el("circle", { cx: x, cy: PY + 86, r: 84, fill: "none", stroke: SKY, "stroke-width": 5, opacity: 0 }, waves));
        const g = el("g", {}, svg);
        el("rect", { x: x - 112, y: 176, width: 224, height: 372, fill: "#fff", "fill-opacity": 0 }, g);
        el("rect", { x: x - 108, y: 180, width: 216, height: 256, rx: 24, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7", class: "mg-ring" }, g);
        const tag = el("g", { opacity: 0 }, g);
        el("path", { d: `M${x} 418 V452`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, tag);
        el("rect", { x: x - 94, y: 446, width: 200, height: 100, rx: 16, fill: LIL }, tag);
        el("rect", { x: x - 100, y: 440, width: 200, height: 100, rx: 16, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, tag);
        el("circle", { cx: x, cy: 456, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
        txt(tag, x, 496, `${pts} points`, { "text-anchor": "middle", "font-size": 30, "font-weight": 700 });
        txt(tag, x, 526, "Hacker News", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 500, fill: MUTE });
        const b = bell(g);
        const pill = el("g", {}, g), px = x - pw / 2, pid = nid(), pc = el("clipPath", { id: pid }, pill);
        el("rect", { x: px + 5, y: 379, width: pw, height: 48, rx: 24, fill: LIL }, pill);
        el("rect", { x: px, y: 374, width: pw, height: 48, rx: 24 }, pc);
        el("rect", { x: px, y: 374, width: pw, height: 48, rx: 24, fill: SOFT }, pill);
        const hi = el("rect", { x: px, y: 374, width: 0, height: 48, fill: YEL, "clip-path": `url(#${pid})` }, pill);
        el("rect", { x: px, y: 374, width: pw, height: 48, rx: 24, fill: "none", stroke: INK, "stroke-width": 2.5 }, pill);
        const word = txt(pill, x, 406.5, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700, fill: MUTE });
        button(g, `${name}: ${pts} points on Hacker News`, () => tap(i));
        g.setAttribute("aria-pressed", "false");
        return { g, b, rings, tag, pill, hi, word, pw };
      });
      tap = (i) => { // stop the bell and show its tag; tap again to drop the tag and ring it once more
        const s = st[i], now = api.now();
        if (s.stop) { s.stop = null; s.hide = now; s.ring = now + 0.25; }
        else { s.stop = { at: now, a: s.a, c: s.c, m: s.m, r: s.r }; s.hide = -99; }
        cols[i].g.setAttribute("aria-pressed", s.stop ? "true" : "false");
        api.poke();
      };
      let prev = 0, looped = false;
      return (t, now) => {
        if (t < prev - 1) { looped = true; st.forEach((s) => { if (now - s.ring > RING) s.ring = -99; }); }
        prev = t;
        const E = looped ? 99 : t, bk = oc(seg(E, 0, 0.55));
        beam.setAttribute("transform", around(400, 160, 0.3 + 0.7 * bk, 1)); beam.setAttribute("opacity", cl(bk * 2.5));
        cols.forEach((col, i) => {
          const s = st[i], x = X[i], ek = seg(E, 0.35 + i * 0.1, 0.95 + i * 0.1);
          const man = now - s.ring, r = man >= 0 && man <= RING ? man : t - S[i];
          let a = 0, c = 0, m = 0, rr = -1, fade = 1;
          if (s.stop) {
            const d = api.calm ? 99 : now - s.stop.at, e = 1 - io(seg(d, 0, 0.5));
            a = s.stop.a * e; c = s.stop.c * e; m = s.stop.m * e;
            if (s.stop.r >= 0) { rr = s.stop.r + d; fade = 1 - seg(d, 0, 0.3); }
          } else if (r >= 0 && r <= RING) { [a, c, m] = ringOf(r); rr = r; }
          s.a = a; s.c = c; s.m = m; s.r = rr;
          col.b.set(x, PY - 80 * (1 - ob(ek)), a, c, m, 1.08);
          col.b.g.setAttribute("opacity", cl(ek * 3));
          col.rings.forEach((n, k) => {
            const q = rr < 0 ? 0 : seg(rr, 0.12 + k * 0.28, 1.07 + k * 0.28), on = q > 0 && q < 1;
            n.setAttribute("r", 84 + 48 * oc(q)); n.setAttribute("stroke-width", 5 - 2 * q);
            n.setAttribute("opacity", on ? 0.9 * Math.pow(1 - q, 1.4) * fade : 0);
          });
          let w = looped && t < S[i] ? 1 - io(seg(t, 0.3, 1.2)) : t >= S[i] ? oc(seg(t - S[i], 0.2, 0.62)) : 0;
          if (s.ring > -50) w = 1;
          if (s.stop) w = Math.max(w, api.calm ? 1 : oc(seg(now - s.stop.at, 0, 0.3)));
          const pk = seg(E, 0.95 + i * 0.1, 1.4 + i * 0.1), pop = s.stop ? 0 : 0.08 * Math.sin(Math.PI * seg(r, 0.22, 0.7));
          col.pill.setAttribute("transform", around(x, 398, (0.7 + 0.3 * ob(pk)) * (1 + pop)));
          col.pill.setAttribute("opacity", cl(pk * 3));
          col.hi.setAttribute("width", col.pw * cl(w));
          const lk = oc(seg(E, 1.25 + i * 0.08, 1.65 + i * 0.08));
          col.word.setAttribute("fill", mix(MUTE, INK, cl(w)));
          col.word.setAttribute("opacity", lk); col.word.setAttribute("transform", `translate(0 ${10 * (1 - lk)})`);
          if (s.stop) {
            const d = api.calm ? 99 : now - s.stop.at, sw = 7 * Math.exp(-3.2 * d) * Math.sin(d * 10);
            col.tag.setAttribute("transform", `translate(0 ${-26 * (1 - ob(seg(d, 0, 0.5)))}) rotate(${sw} ${x} 422)`);
            col.tag.setAttribute("opacity", cl(d / 0.18));
          } else {
            const k = s.hide > 0 ? 1 - oc(seg(api.calm ? 99 : now - s.hide, 0, 0.3)) : 0;
            col.tag.setAttribute("transform", `translate(0 ${-18 * (1 - k)})`);
            col.tag.setAttribute("opacity", k);
          }
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 6, still: 6,
    build(svg) {
      const pill = el("g", {}, svg);
      el("rect", { x: 61, y: 79, width: 164, height: 40, rx: 20, fill: LIL }, pill);
      el("rect", { x: 56, y: 74, width: 164, height: 40, rx: 20, fill: YEL, stroke: INK, "stroke-width": 2.5 }, pill);
      txt(pill, 138, 101.5, "Daily brief", { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700 });
      const t1 = txt(svg, 54, 184, "Agent Tools Today,", { "font-size": 56, "font-weight": 700 });
      const t2 = txt(svg, 54, 248, "29 Nov 2026", { "font-size": 56, "font-weight": 700 });
      const L = t1.getComputedTextLength ? t1.getComputedTextLength() : 0;
      if (L > 690) [t1, t2].forEach((n) => n.setAttribute("font-size", (56 * 690) / L));
      const l3 = txt(svg, 56, 312, "Claude Code, GGUF, Knuth", { "font-family": MONO, "font-size": 24, "font-weight": 700 });
      const l4 = el("g", {}, svg);
      el("circle", { cx: 70, cy: 361, r: 13, fill: MINT, stroke: INK, "stroke-width": 2.5 }, l4);
      el("path", { d: "M64 361 l4 4 l8 -9", stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, l4);
      txt(l4, 94, 368.5, "Checked 29 Nov", { "font-family": MONO, "font-size": 22, "font-weight": 500, fill: MUTE });
      const beam = el("g", {}, svg);
      el("rect", { x: 473, y: 233, width: 308, height: 18, rx: 9, fill: SOFT }, beam);
      el("rect", { x: 468, y: 228, width: 308, height: 18, rx: 9, fill: BLUE, stroke: INK, "stroke-width": 3 }, beam);
      const bx = [524, 622, 720], bs = bx.map(() => bell(svg));
      return (t) => {
        const pk = seg(t, 0.15, 0.6);
        pill.setAttribute("opacity", cl(pk * 3)); pill.setAttribute("transform", around(138, 94, 0.7 + 0.3 * ob(pk)));
        [t1, t2].forEach((n, i) => { const k = oc(seg(t, 0.3 + i * 0.1, 0.8 + i * 0.1)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${18 * (1 - k)})`); });
        const bk = oc(seg(t, 0.7, 1.2));
        beam.setAttribute("opacity", cl(bk * 2.5)); beam.setAttribute("transform", around(622, 237, 0.3 + 0.7 * bk, 1));
        bs.forEach((b, i) => {
          const k = seg(t, 0.9 + i * 0.1, 1.45 + i * 0.1), [a, c] = i ? [0, 0] : ringOf(t - 1.8);
          b.set(bx[i], 246 - 50 * (1 - ob(k)), a * 0.75, c * 0.85, i ? 0 : oc(seg(t, 1.9, 2.35)), 0.56);
          b.g.setAttribute("opacity", cl(k * 3));
        });
        [l3, l4].forEach((n, i) => { const k = oc(seg(t, 2.2 + i * 0.25, 2.6 + i * 0.25)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${12 * (1 - k)})`); });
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
    let off = 0, raf = 0, seen = false, held = calm, begun = false;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); draw(held ? sc.still : (((now + off) % sc.dur) + sc.dur) % sc.dur, now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held) raf = requestAnimationFrame(tick); };
    const api = { calm, now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { if (calm) { frame(); return; } held = false; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) {
        if (!begun) { begun = true; off = -clock(); } // the timeline starts the first time the scene is seen
        tick();
        if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); }
      } else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
