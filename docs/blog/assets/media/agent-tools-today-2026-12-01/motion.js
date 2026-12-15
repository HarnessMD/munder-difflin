/* Bright coded scenes for "Agent Tools Today, 1 Dec 2026". Vanilla JS, no library.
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
  const rad = (d) => (d * Math.PI) / 180;

  /* a metronome drawn around its pivot at 0,0; returns the arm group to rotate */
  const metronome = (g, s) => {
    const body = `M${-32 * s} ${-112 * s} H${32 * s} L${84 * s} ${26 * s} Q${86 * s} ${34 * s} ${78 * s} ${34 * s} H${-78 * s} Q${-86 * s} ${34 * s} ${-84 * s} ${26 * s} Z`;
    el("path", { d: body, fill: LIL, transform: `translate(${7 * s} ${7 * s})` }, g);
    el("path", { d: body, fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("path", { d: `M${-20 * s} ${-98 * s} H${20 * s} L${58 * s} ${14 * s} H${-58 * s} Z`, fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
    [-30, -15, 0, 15, 30].forEach((a) => { const r0 = 44 * s, r1 = 54 * s; el("path", { d: `M${Math.sin(rad(a)) * r0} ${-Math.cos(rad(a)) * r0} L${Math.sin(rad(a)) * r1} ${-Math.cos(rad(a)) * r1}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g); });
    const arm = el("g", {}, g);
    el("rect", { x: -7 * s, y: -200 * s, width: 14 * s, height: 206 * s, rx: 7 * s, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, arm);
    el("path", { d: `M${-17 * s} ${-150 * s} H${17 * s} L${24 * s} ${-118 * s} H${-24 * s} Z`, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, arm);
    el("circle", { r: 10 * s, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
    return arm;
  };

  const SC = {};

  /* ---- the metronome swings over the three lead items ---- */
  const ITEMS = [["Lattice", "galactic"], ["Pace", "six weeks"], ["Claude Code", "30 seconds"]];
  SC.metronome = {
    dur: 9, still: 9,
    build(svg, api) {
      const P = [400, 516], S = 1.4, RA = 272, MAX = 42, TW = 224, TH = 90, TY = 64, XS = [152, 400, 648];
      const PHI = XS.map((x) => (Math.atan2(x - P[0], P[1] - (TY + TH / 2)) * 180) / Math.PI);
      const pt = (a, r) => [P[0] + Math.sin(rad(a)) * r, P[1] - Math.cos(rad(a)) * r];
      const arcD = (a0, a1, r) => { const [x0, y0] = pt(a0, r), [x1, y1] = pt(a1, r); return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; };
      const E = (dt) => (calm ? 99 : dt);
      const S1 = 1.7, SW = 1.4, REPLAY = 1.2;
      const angAt = (t) => {
        if (t < S1) return -MAX * io(seg(t, 0.5, 1.4));
        if (t < S1 + SW) return -MAX + 2 * MAX * io(seg(t, S1, S1 + SW));
        if (t < S1 + 2 * SW) return MAX - 2 * MAX * io(seg(t, S1 + SW, S1 + 2 * SW));
        if (t < S1 + 3 * SW) return -MAX + 2 * MAX * io(seg(t, S1 + 2 * SW, S1 + 3 * SW));
        return MAX * (1 - ob(seg(t, S1 + 3 * SW, S1 + 3 * SW + 1.1)));
      };
      const when = PHI.map((f) => { for (let t = S1; t < S1 + SW; t += 0.005) if (angAt(t) >= f) return t; return S1 + SW; });

      const guide = el("path", { d: arcD(-MAX - 5, MAX + 5, RA), stroke: SOFT, "stroke-width": 24, fill: "none", "stroke-linecap": "round" }, svg);
      const trace = el("path", { d: "", stroke: SKY, "stroke-width": 14, fill: "none", "stroke-linecap": "round" }, svg);

      const TAG = "M-80 0 H-12 L0 -13 L12 0 H80 Q92 0 92 12 V38 Q92 50 80 50 H-80 Q-92 50 -92 38 V12 Q-92 0 -80 0 Z";
      let pin = -1, pinAt = 0, pinFrom = 0, tHold = 0, lastT = 0, lastA = 0, lastM = [0, 0, 0], lastHi = -MAX;
      let rel = -99, relA = 0, relM = [0, 0, 0], relHi = -MAX, outI = -1, outAt = -99;
      const tap = (i) => {
        const now = api.now();
        if (pin === i) {
          outI = i; outAt = now; pin = -1;
          if (calm) { api.redraw(); return; }
          rel = now; relA = lastA; relM = lastM.slice(); relHi = lastHi;
          api.seek(REPLAY); return;
        }
        if (pin >= 0) { outI = pin; outAt = now; } else tHold = lastT;
        pinFrom = lastA; pin = i; pinAt = now;
        if (calm) api.redraw(); else api.poke();
      };

      const tiles = XS.map((x, i) => {
        const g = el("g", {}, svg), inner = el("g", {}, g);
        el("rect", { x: -TW / 2 + 7, y: -TH / 2 + 7, width: TW, height: TH, rx: 18, fill: LIL }, inner);
        el("rect", { x: -TW / 2, y: -TH / 2, width: TW, height: TH, rx: 18, fill: LIL }, inner);
        const mint = el("rect", { x: -TW / 2, y: -TH / 2, width: TW, height: TH, rx: 18, fill: MINT }, inner);
        el("rect", { x: -TW / 2, y: -TH / 2, width: TW, height: TH, rx: 18, fill: "none", stroke: INK, "stroke-width": 3 }, inner);
        el("rect", { x: -TW / 2 - 9, y: -TH / 2 - 9, width: TW + 18, height: TH + 18, rx: 26, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 7", class: "mg-ring" }, g);
        const word = txt(inner, 0, 10, ITEMS[i][0], { "text-anchor": "middle", "font-family": MONO, "font-size": 28, "font-weight": 700 });
        const tag = el("g", { opacity: 0 }, svg);
        el("path", { d: TAG, fill: LIL, transform: "translate(5 5)" }, tag);
        el("path", { d: TAG, fill: SOFT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, tag);
        txt(tag, 0, 34, ITEMS[i][1], { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 500 });
        button(g, `${ITEMS[i][0]}: ${ITEMS[i][1]}`, () => tap(i));
        return { g, inner, mint, word, tag, x };
      });

      const met = el("g", {}, svg);
      const arm = metronome(met, S);

      return (t, now) => {
        const T = pin >= 0 ? tHold : t;
        let a = angAt(T), hi = T < S1 ? -MAX : T < S1 + SW ? angAt(T) : MAX;
        let M = when.map((w) => oc(seg(T, w, w + 0.3)));
        if (pin >= 0) {
          a = pinFrom + (PHI[pin] - pinFrom) * io(cl(E(now - pinAt) / 0.5));
          M[pin] = Math.max(M[pin], oc(cl(E(now - pinAt) / 0.35)));
        } else if (rel > 0) {
          const k = io(cl((now - rel) / 0.6));
          if (k >= 1) rel = -99;
          a = relA + (a - relA) * k; hi = relHi + (hi - relHi) * k;
          M = M.map((m, i) => relM[i] + (m - relM[i]) * k);
        }
        if (pin < 0) { lastT = t; }
        lastA = a; lastM = M; lastHi = hi;

        guide.setAttribute("opacity", oc(seg(t, 0.1, 0.6)));
        if (hi + MAX < 0.5) trace.setAttribute("opacity", 0);
        else { trace.setAttribute("opacity", 1); trace.setAttribute("d", arcD(-MAX, hi, RA)); }

        const b = oc(seg(t, 0, 0.6));
        met.setAttribute("opacity", seg(t, 0, 0.3));
        tf(met, P[0], P[1] + 40 * (1 - b));
        const grow = ob(seg(t, 0.15, 0.7));
        arm.setAttribute("transform", `rotate(${a}) scale(${0.6 + 0.4 * grow})`);

        tiles.forEach((n, i) => {
          const k = ob(seg(t, 0.2 + 0.08 * i, 0.7 + 0.08 * i)), m = M[i];
          tf(n.g, n.x, TY + TH / 2 - 26 * (1 - k));
          n.g.setAttribute("opacity", seg(t, 0.2 + 0.08 * i, 0.4 + 0.08 * i));
          n.mint.setAttribute("opacity", m > 0.01 ? 1 : 0);
          n.mint.setAttribute("transform", `scale(${m} ${0.3 + 0.7 * m})`);
          const pop = Math.sin(Math.PI * seg(T, when[i], when[i] + 0.4));
          n.inner.setAttribute("transform", `scale(${1 + 0.07 * (pin === i ? Math.sin(Math.PI * cl(E(now - pinAt) / 0.4)) : pop)})`);
          const w = oc(seg(t, 0.6 + 0.08 * i, 1.0 + 0.08 * i));
          n.word.setAttribute("opacity", w);
          n.word.setAttribute("fill", m > 0.5 ? INK : MUTE);
          n.word.setAttribute("transform", `translate(0 ${10 * (1 - w)})`);
          n.g.setAttribute("aria-pressed", pin === i ? "true" : "false");
          let s = 0;
          if (pin === i) s = cl(E(now - pinAt - 0.15) / 0.4);
          else if (outI === i) s = 1 - oc(cl(E(now - outAt) / 0.25));
          const sk = pin === i ? ob(s) : s;
          n.tag.setAttribute("opacity", cl(s * 3));
          n.tag.setAttribute("transform", `translate(${n.x} ${TY + TH + 14}) scale(${0.6 + 0.4 * sk})`);
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 6, still: 6,
    build(svg) {
      const pill = el("g", {}, svg);
      el("rect", { x: -96 + 4, y: -23 + 4, width: 192, height: 46, rx: 23, fill: LIL }, pill);
      el("rect", { x: -96, y: -23, width: 192, height: 46, rx: 23, fill: YEL, stroke: INK, "stroke-width": 2.5 }, pill);
      txt(pill, 0, 8, "Daily brief", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      const l1 = txt(svg, 64, 230, "Agent Tools Today,", { "font-size": 62, "font-weight": 700 });
      const l2 = txt(svg, 64, 306, "1 Dec 2026", { "font-size": 62, "font-weight": 700 });
      const under = el("path", { d: "M66 334 H392", stroke: YEL, "stroke-width": 12, fill: "none", "stroke-linecap": "round" }, svg);
      const names = txt(svg, 64, 394, "Lattice, Pace, Claude Code", { "font-family": MONO, "font-size": 26, "font-weight": 500 });
      const checked = txt(svg, 64, 444, "Checked 1 Dec", { "font-family": MONO, "font-size": 22, "font-weight": 500, fill: MUTE });
      const MX = 836, MY = 400;
      const met = el("g", {}, svg);
      const arm = metronome(met, 1);
      const dots = [-44, 0, 44].map((dx, i) => {
        const g = el("g", {}, svg);
        el("circle", { r: 11, fill: LIL, stroke: INK, "stroke-width": 2.5 }, g);
        const m = el("circle", { r: 11, fill: MINT, stroke: INK, "stroke-width": 2.5, opacity: 0 }, g);
        return { g, m, x: MX + dx };
      });
      const ang = (t) => {
        if (t < 1.4) return -28 * io(seg(t, 0.9, 1.4));
        if (t < 2.1) return -28 + 56 * io(seg(t, 1.4, 2.1));
        if (t < 2.8) return 28 - 56 * io(seg(t, 2.1, 2.8));
        return -28 + 16 * ob(seg(t, 2.8, 3.7));
      };
      return (t) => {
        const p = ob(seg(t, 0.1, 0.5));
        tf(pill, 160, 127, 0.6 + 0.4 * p); pill.setAttribute("opacity", seg(t, 0.1, 0.25));
        [[l1, 0.25], [l2, 0.35]].forEach(([n, s]) => { const k = oc(seg(t, s, s + 0.5)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${30 * (1 - k)})`); });
        under.setAttribute("d", `M66 334 H${66 + 326 * io(seg(t, 0.8, 1.3))}`); under.setAttribute("opacity", t < 0.8 ? 0 : 1);
        [[names, 1.2], [checked, 1.5]].forEach(([n, s]) => { const k = oc(seg(t, s, s + 0.4)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(${-16 * (1 - k)} 0)`); });
        const b = oc(seg(t, 0.2, 0.7));
        met.setAttribute("opacity", seg(t, 0.2, 0.45)); tf(met, MX, MY + 30 * (1 - b));
        arm.setAttribute("transform", `rotate(${ang(t)})`);
        dots.forEach((d, i) => {
          const k = ob(seg(t, 1.0 + 0.09 * i, 1.4 + 0.09 * i)), hit = i === 0 ? seg(t, 1.4, 1.7) : 0;
          tf(d.g, d.x, 486, k * (1 + 0.18 * Math.sin(Math.PI * hit))); d.g.setAttribute("opacity", seg(t, 1.0 + 0.09 * i, 1.1 + 0.09 * i));
          d.m.setAttribute("opacity", i === 0 ? oc(seg(t, 1.4, 1.6)) : 0);
        });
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
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); }, redraw: () => frame() };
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
