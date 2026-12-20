/* Bright coded scenes for "Agent Tools Today, 30 Nov 2026". Vanilla JS, no library.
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
  const hex = (h, i) => parseInt(h.slice(1 + 2 * i, 3 + 2 * i), 16);
  const mix = (a, b, k) => "#" + [0, 1, 2].map((i) => Math.round(hex(a, i) + (hex(b, i) - hex(a, i)) * cl(k)).toString(16).padStart(2, "0")).join("");
  let uid = 0; // a counter names each clip path, so two scenes on one page never share an id
  const starPath = (r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = ((-90 + i * 36) * Math.PI) / 180, q = i % 2 ? r * 0.5 : r; d += (i ? " L" : "M") + (Math.cos(a) * q).toFixed(2) + " " + (Math.sin(a) * q).toFixed(2); } return d + " Z"; };

  /* ---- a blue star chart: card, faint rings, sparkles, a sky line and lilac stars ---- */
  const chart = (svg, box, pts, R, sparks, T) => {
    const { x, y, w, h } = box, cx = x + w / 2, cy = y + h / 2, id = `mgclip${++uid}`;
    const card = el("g", {}, svg);
    el("rect", { x: x + 12, y: y + 12, width: w, height: h, rx: 30, fill: LIL }, card);
    el("rect", { x, y, width: w, height: h, rx: 30, fill: BLUE, stroke: INK, "stroke-width": 3 }, card);
    el("rect", { x, y, width: w, height: h, rx: 30 }, el("clipPath", { id }, el("defs", {}, svg)));
    const grid = el("g", { "clip-path": `url(#${id})` }, card);
    const gx = x + w * 0.5, gy = y + h * 0.6, gr = Math.max(w, h);
    [0.26, 0.48, 0.7].forEach((f) => el("circle", { cx: gx, cy: gy, r: gr * f, fill: "none", stroke: SKY, "stroke-width": 2, "stroke-opacity": 0.45, "stroke-dasharray": "2 10", "stroke-linecap": "round" }, grid));
    [0, 60, 120].forEach((d) => { const a = (d * Math.PI) / 180, dx = Math.cos(a) * gr, dy = Math.sin(a) * gr; el("path", { d: `M${gx - dx} ${gy - dy} L${gx + dx} ${gy + dy}`, stroke: SKY, "stroke-width": 2, "stroke-opacity": 0.28 }, grid); });
    const sp = sparks.map(([sx, sy], i) => {
      const g = el("g", { opacity: 0 }, svg);
      if (i % 2) el("circle", { r: 4, fill: SKY }, g);
      else el("path", { d: "M0 -10 Q1.6 -1.6 10 0 Q1.6 1.6 0 10 Q-1.6 1.6 -10 0 Q-1.6 -1.6 0 -10 Z", fill: "#fff" }, g);
      return { g, sx, sy };
    });
    let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    const line = el("path", { d: "M" + pts.map((p) => p.join(" ")).join(" L"), stroke: SKY, "stroke-width": 6, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": `${L} ${L}` }, svg);
    const stars = pts.map(([px, py]) => {
      const g = el("g", {}, svg); tf(g, px, py);
      const pulse = el("circle", { r: R, fill: "none", stroke: MINT, "stroke-width": 4, opacity: 0 }, g);
      const s = el("g", { opacity: 0 }, g);
      const body = el("path", { d: starPath(R), fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, s);
      return { g, s, body, pulse, R, enter: 0, spin: 0 };
    });
    const run = (t) => {
      const k = seg(t, T.card, T.card + 0.7), s = 0.94 + 0.06 * ob(k);
      card.setAttribute("transform", `translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`);
      card.setAttribute("opacity", oc(seg(t, T.card, T.card + 0.35)));
      grid.setAttribute("opacity", oc(seg(t, T.card + 0.3, T.card + 1)));
      sp.forEach((p, i) => { const e = seg(t, T.spark + i * 0.06, T.spark + i * 0.06 + 0.4); tf(p.g, p.sx, p.sy, ob(e), 45 * (1 - e)); p.g.setAttribute("opacity", e > 0 ? 0.9 : 0); });
      line.setAttribute("stroke-dashoffset", L * (1 - io(seg(t, T.line, T.line + 0.8))));
      stars.forEach((st, i) => { const e = seg(t, T.star + i * 0.1, T.star + i * 0.1 + 0.5); st.enter = ob(e); st.spin = -40 * (1 - oc(e)); st.s.setAttribute("opacity", e > 0 ? 1 : 0); });
    };
    return { stars, run };
  };
  // the star pops when it turns mint: a bump in size and a small wiggle that settle back to rest
  const popStar = (st, t, at, amp) => {
    const u = seg(t, at, at + 0.6), bump = u > 0 && u < 1 ? Math.sin(Math.PI * oc(u)) : 0;
    st.body.setAttribute("fill", mix(LIL, MINT, seg(t, at, at + 0.25)));
    tf(st.s, 0, 0, st.enter * (1 + amp * bump), st.spin + 14 * Math.sin(2 * Math.PI * u) * (1 - u));
    const p = seg(t, at, at + 0.7);
    st.pulse.setAttribute("r", st.R + 26 * oc(p)); st.pulse.setAttribute("opacity", p > 0 && p < 1 ? 0.9 * (1 - p) : 0);
  };

  const SC = {};

  /* ---- 1. a yellow dot travels the star chart; tap a star for the date on its own page ---- */
  const ITEMS = [["Antigravity", "26 Nov"], ["Vibe Kanban", "29 Nov"], ["Dwarf planet", "11 Nov"]];
  SC.starchart = {
    dur: 9, still: 9,
    build(svg, api) {
      const P = [[170, 390], [370, 190], [540, 380]], LY = [70, -54, 70];
      const SP = [[92, 92], [238, 76], [446, 78], [604, 98], [702, 140], [632, 230], [714, 300], [96, 300], [700, 490], [560, 520], [342, 492], [182, 522], [482, 262], [278, 236]];
      const c = chart(svg, { x: 40, y: 40, w: 720, h: 520 }, P, 38, SP, { card: 0.05, spark: 0.45, star: 0.85, line: 1.35 });
      const REACH = [2.3, 4.6, 6.9], T0 = 2.25, RW = 0.8;
      let pin = -1, pinT = 0, pinAt = -9, last = -1, offAt = -9, rew = null;
      const tap = (i) => {
        if (rew) return;
        const now = api.now();
        if (pin === i) { // the same star again: fold the tag and replay the dot from the first star
          last = pin; pin = -1; offAt = now;
          if (api.calm) api.poke(); else { rew = { from: pinT, at: now }; api.seek(T0 - RW); }
          return;
        }
        if (pin < 0) pinT = api.t();
        pin = i; pinAt = now; api.poke();
      };
      const labels = c.stars.map((st, i) => {
        el("circle", { r: 56, fill: "#fff", "fill-opacity": 0 }, st.g);
        el("rect", { x: -104, y: LY[i] - 30, width: 208, height: 42, rx: 12, fill: "#fff", "fill-opacity": 0 }, st.g);
        el("circle", { r: 50, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 7", class: "mg-ring" }, st.g);
        const lb = txt(st.g, 0, LY[i], ITEMS[i][0], { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700, fill: "#fff", opacity: 0 });
        button(st.g, `${ITEMS[i][0]}, dated ${ITEMS[i][1]} on its own page`, () => tap(i));
        return lb;
      });
      const dot = el("g", { "pointer-events": "none", opacity: 0 }, svg);
      el("circle", { r: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, dot);
      const tag = el("g", { "pointer-events": "none", opacity: 0 }, svg), tb = el("g", {}, tag);
      const TP = "M46 0 L68 -31 H184 Q196 -31 196 -19 V19 Q196 31 184 31 H68 Z";
      el("path", { d: TP, fill: LIL, transform: "translate(6 6)" }, tb);
      el("path", { d: TP, fill: SOFT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, tb);
      el("path", { d: "M24 0 H64", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, tb);
      el("circle", { cx: 64, cy: 0, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tb);
      const date = txt(tb, 132, 9.5, "", { "text-anchor": "middle", "font-family": MONO, "font-size": 26, "font-weight": 700 });
      return (t, now) => {
        let tt = pin >= 0 ? pinT : t;
        if (rew) { const k = (now - rew.at) / RW; if (k < 1) tt = rew.from + (T0 - rew.from) * io(k); else rew = null; }
        c.run(tt);
        c.stars.forEach((st, i) => {
          popStar(st, tt, REACH[i], i === 2 ? 0.32 : 0.2);
          const a = oc(seg(tt, 1.25 + i * 0.1, 1.65 + i * 0.1)), b = oc(seg(tt, REACH[i] + 0.1, REACH[i] + 0.5));
          labels[i].setAttribute("opacity", a * (0.55 + 0.45 * b));
          labels[i].setAttribute("transform", `translate(0 ${12 * (1 - a) - 6 * Math.sin(Math.PI * b)})`);
          st.g.setAttribute("aria-pressed", pin === i ? "true" : "false");
        });
        const p1 = io(seg(tt, REACH[1] + 0.35, REACH[2])), p = p1 > 0 ? p1 : io(seg(tt, REACH[0] + 0.35, REACH[1]));
        const [ax, ay] = P[p1 > 0 ? 1 : 0], [bx, by] = P[p1 > 0 ? 2 : 1], d = seg(tt, 2.0, 2.3);
        tf(dot, ax + (bx - ax) * p, ay + (by - ay) * p - 40 * (1 - oc(d)), ob(seg(tt, 2.0, 2.4)));
        dot.setAttribute("opacity", d > 0 ? 1 : 0);
        const show = pin >= 0 ? pin : last;
        if (show >= 0) {
          tf(tag, P[show][0], P[show][1]); date.textContent = ITEMS[show][1];
          const k = api.calm ? 1 : seg(now - pinAt, 0, 0.45), o = api.calm ? 1 : seg(now - offAt, 0, 0.25);
          const s = pin >= 0 ? 0.4 + 0.6 * ob(k) : 1 - 0.2 * o;
          tb.setAttribute("transform", `translate(46 0) scale(${s}) translate(-46 0)`);
          tag.setAttribute("opacity", pin >= 0 ? oc(cl(k * 2.2)) : 1 - o);
        } else tag.setAttribute("opacity", 0);
        return !!rew || (pin >= 0 && now - pinAt < 0.5) || (pin < 0 && now - offAt < 0.3);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 1600, h: 900, dur: 6, still: 6,
    build(svg) {
      const P = [[1180, 562], [1286, 374], [1398, 522]];
      const c = chart(svg, { x: 1090, y: 252, w: 390, h: 420 }, P, 34, [[1140, 302], [1236, 298], [1420, 300], [1446, 410], [1132, 424], [1338, 628], [1196, 640], [1444, 630]], { card: 0.5, spark: 0.85, star: 1.0, line: 1.35 });
      const pill = el("g", {}, svg);
      el("rect", { x: 118, y: 208, width: 262, height: 66, rx: 33, fill: LIL }, pill);
      el("rect", { x: 110, y: 200, width: 262, height: 66, rx: 33, fill: YEL, stroke: INK, "stroke-width": 3 }, pill);
      txt(pill, 241, 244, "Daily brief", { "text-anchor": "middle", "font-family": MONO, "font-size": 30, "font-weight": 700 });
      const t1 = txt(svg, 104, 402, "Agent Tools Today,", { "font-size": 92, "font-weight": 700 });
      const t2 = txt(svg, 104, 506, "30 Nov 2026", { "font-size": 92, "font-weight": 700 });
      const names = txt(svg, 110, 598, "Antigravity, Vibe Kanban, Dwarf planet", { "font-family": MONO, "font-size": 32, "font-weight": 700 });
      const chk = txt(svg, 110, 654, "Checked 30 Nov", { "font-family": MONO, "font-size": 26, "font-weight": 500, fill: MUTE });
      const rise = (n, t, a, d = 0.55) => { const k = seg(t, a, a + d); n.setAttribute("opacity", oc(cl(k * 2))); n.setAttribute("transform", `translate(0 ${34 * (1 - ob(k))})`); };
      return (t) => {
        rise(pill, t, 0.15); rise(t1, t, 0.3); rise(t2, t, 0.4); rise(names, t, 1.1); rise(chk, t, 2.6);
        c.run(t);
        c.stars.forEach((st, i) => popStar(st, t, i ? 99 : 2.3, 0.3));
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
    let off = 0, raf = 0, seen = false, begun = false, hid = 0;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    // plays once from the moment it is first seen, then rests on its calm final frame; reduced motion shows that frame only
    const at = () => (calm ? sc.still : cl(clock() + off, 0, sc.dur));
    let draw = () => {};
    const frame = () => draw(at(), clock());
    const tick = () => { cancelAnimationFrame(raf); const busy = frame(); if (seen && !calm && (busy || clock() + off < sc.dur)) raf = requestAnimationFrame(tick); };
    const api = { calm, now: clock, t: at, seek: (s) => { off = s - clock(); tick(); }, poke: () => tick() };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (!begun) { begun = true; off = -clock(); } else off -= clock() - hid; tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { hid = clock(); cancelAnimationFrame(raf); }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
