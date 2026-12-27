/* Bright coded scenes for "Munder Difflin Talk: Ask Your Office Memory by Voice". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88", PALE = "#FFF3D2";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;
  const S = { stroke: INK, "stroke-width": 2.5 };
  const head = (p, s) => txt(p, 48, 66, s, { "font-size": 22, "font-weight": 500, fill: MUTE });
  const box = (p, x, y, w, h, fill = "#fff", rx = 14, a = {}) => el("rect", Object.assign({ x, y, width: w, height: h, rx, fill }, S, a), p);
  const pill = (p, cx, y, w, s, fill = MINT, a = {}) => {
    const g = el("g", a, p);
    el("rect", Object.assign({ x: cx - w / 2, y, width: w, height: 48, rx: 24, fill }, S), g);
    txt(g, cx, y + 31, s, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    return g;
  };
  const tag = (p, cx, y, s, fill = YEL, a = {}) => {
    const w = 22 + s.length * 9.6, g = el("g", a, p);
    el("rect", { x: cx - w / 2, y, width: w, height: 30, rx: 15, fill, stroke: INK, "stroke-width": 2 }, g);
    txt(g, cx, y + 21, s, { "text-anchor": "middle", "font-size": 16, "font-weight": 700 });
    return g;
  };
  const tick = (p, cx, cy, r = 18) => {
    const g = el("g", {}, p);
    const c = el("circle", Object.assign({ cx, cy, r, fill: SOFT }, S), g);
    const k = r / 18, d = `M${cx - 9 * k} ${cy + 1 * k} L${cx - 2 * k} ${cy + 8 * k} L${cx + 10 * k} ${cy - 7 * k}`;
    const t = el("path", { d, stroke: INK, "stroke-width": 3.5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": 40, "stroke-dashoffset": 40 }, g);
    return { g, set(v) { c.setAttribute("fill", v > 0 ? MINT : SOFT); t.setAttribute("stroke-dashoffset", 40 * (1 - oc(cl(v)))); } };
  };
  /* a small office building; lit(k) fades its windows between pale (0) and yellow (1) */
  const building = (p, x, base, w, h, label, roof = BLUE) => {
    const g = el("g", {}, p), y = base - h, wins = [];
    el("path", Object.assign({ d: `M${x - 10} ${y} L${x + w / 2} ${y - 46} L${x + w + 10} ${y} Z`, fill: roof, "stroke-linejoin": "round" }, S), g);
    box(g, x, y, w, h, "#fff", 6);
    const cols = 3, rows = Math.max(2, Math.round((h - 80) / 56)), gw = (w - 40 - (cols - 1) * 14) / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) wins.push(el("rect", { x: x + 20 + c * (gw + 14), y: y + 20 + r * 52, width: gw, height: 36, rx: 5, fill: YEL, stroke: INK, "stroke-width": 2 }, g));
    el("rect", Object.assign({ x: x + w / 2 - 17, y: base - 46, width: 34, height: 46, rx: 4, fill: SOFT }, S), g);
    if (label) txt(g, x + w / 2, base + 34, label, { "text-anchor": "middle", "font-size": 20, "font-weight": 600 });
    el("path", Object.assign({ d: `M${x - 26} ${base} H${x + w + 26}`, "stroke-linecap": "round" }, S), g);
    return { g, x, y, w, h, base, lit(k) { wins.forEach((n) => n.setAttribute("fill", k > 0.5 ? YEL : SOFT)); g.setAttribute("opacity", 0.55 + 0.45 * cl(k)); } };
  };
  /* a folder with a tab */
  const folder = (p, x, y, w, h, fill, label, a = {}) => {
    const g = el("g", a, p);
    const body = el("path", Object.assign({ d: `M${x} ${y + 14} Q${x} ${y} ${x + 14} ${y} H${x + w * 0.38} L${x + w * 0.46} ${y + 20} H${x + w - 14} Q${x + w} ${y + 20} ${x + w} ${y + 34} V${y + h - 14} Q${x + w} ${y + h} ${x + w - 14} ${y + h} H${x + 14} Q${x} ${y + h} ${x} ${y + h - 14} Z`, fill, "stroke-linejoin": "round" }, S), g);
    const t = label ? txt(g, x + w / 2, y + h / 2 + 18, label, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 }) : null;
    return { g, body, t, fill(c) { body.setAttribute("fill", c); } };
  };
  /* a paper card with two lines */
  const card = (p, w = 92, h = 60) => {
    const g = el("g", {}, p);
    box(g, 0, 0, w, h, "#fff", 8);
    el("path", { d: `M12 20 H${w - 14}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g);
    el("path", { d: `M12 36 H${w - 34}`, stroke: MUTE, "stroke-width": 3, "stroke-linecap": "round" }, g);
    return { g, at(x, y, r = 0) { g.setAttribute("transform", `translate(${x} ${y}) rotate(${r} ${w / 2} ${h / 2})`); } };
  };
  /* a calendar leaf */
  const leaf = (p, x, y, s, w = 64, fill = "#fff") => {
    const g = el("g", {}, p);
    const r = box(g, x, y, w, w, fill, 10);
    el("path", { d: `M${x} ${y + 18} H${x + w}`, stroke: INK, "stroke-width": 2.5 }, g);
    el("rect", { x, y, width: w, height: 18, rx: 9, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
    const t = txt(g, x + w / 2, y + w - 14, s, { "text-anchor": "middle", "font-family": MONO, "font-size": w > 70 ? 22 : 20, "font-weight": 700 });
    return { g, r, t };
  };
  /* make a group a real control: mouse, touch, Enter and Space */
  const hit = (g, label, fn, ring) => {
    if (ring) el("rect", { class: "mg-ring", x: ring[0], y: ring[1], width: ring[2], height: ring[3], rx: 14, fill: "none", stroke: BLUE, "stroke-width": 4 }, g);
    g.classList.add("mg-hit"); g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); g.setAttribute("aria-label", label);
    g.addEventListener("click", (e) => { e.stopPropagation(); fn(); });
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* the whole scene as one control, laid over everything drawn so far */
  const cover = (svg, label, fn) => { const g = el("g", {}, svg); el("rect", { width: 800, height: 600, fill: "#fff", "fill-opacity": 0 }, g); hit(g, label, fn, [5, 5, 790, 590]); return g; };
  const titleCard = (svg, kicker, l1, l2, sub) => {
    el("rect", Object.assign({ x: 64, y: 52, width: 40 + kicker.length * 12, height: 42, rx: 21, fill: YEL }, S), svg);
    txt(svg, 84 + kicker.length * 6, 80, kicker, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    txt(svg, 64, 208, l1, { "font-family": MONO, "font-size": 46, "font-weight": 700 });
    if (l2) txt(svg, 64, 268, l2, { "font-family": MONO, "font-size": 46, "font-weight": 700 });
    el("path", { d: `M68 ${l2 ? 300 : 240} H250`, stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
    txt(svg, 64, l2 ? 362 : 302, sub, { "font-size": 26, "font-weight": 500, fill: MUTE });
  };
  const SC = {};

  /* ---- a conveyor with three stations and a parcel ---- */
  const conveyor = (svg, y, names) => {
    el("path", { d: `M70 ${y} H730`, stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, svg);
    for (let x = 90; x <= 710; x += 62) el("circle", { cx: x, cy: y + 16, r: 8, fill: SOFT, stroke: INK, "stroke-width": 2 }, svg);
    const st = names.map((s, i) => {
      const x = 200 + i * 200, g = el("g", {}, svg);
      const r = box(g, x - 82, y - 190, 164, 70, "#fff", 16);
      txt(g, x, y - 146, s, { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
      el("path", { d: `M${x} ${y - 120} V${y - 74}`, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 6" }, g);
      return { x, r };
    });
    const parcel = el("g", {}, svg);
    box(parcel, -32, -56, 64, 54, YEL, 8);
    el("path", { d: "M0 -56 V-2 M-32 -34 H32", stroke: INK, "stroke-width": 2.5 }, parcel);
    return (t, t0, t1) => {
      const x = lerp(60, 740, seg(t, t0, t1));
      parcel.setAttribute("transform", `translate(${x} ${y - 4})`);
      st.forEach((s) => s.r.setAttribute("fill", x > s.x ? MINT : "#fff"));
    };
  };

  const bubble = (p, x, y, w, h, s, fill = "#fff", a = {}) => {
    const g = el("g", a, p);
    box(g, x, y, w, h, fill, 18);
    el("path", Object.assign({ d: `M${x + 30} ${y + h - 2} L${x + 22} ${y + h + 20} L${x + 56} ${y + h - 2}`, fill, "stroke-linejoin": "round" }, S), g);
    el("path", { d: `M${x + 32} ${y + h - 1.5} H${x + 54}`, stroke: fill, "stroke-width": 4 }, g);
    txt(g, x + w / 2, y + h / 2 + 8, s, { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
    return g;
  };
  const cloud = (p, cx, cy, k = 1, fill = SKY) => el("path", Object.assign({ d: `M${cx - 70 * k} ${cy + 30 * k} a${32 * k} ${32 * k} 0 0 1 ${8 * k} ${-62 * k} a${44 * k} ${44 * k} 0 0 1 ${84 * k} ${-10 * k} a${34 * k} ${34 * k} 0 0 1 ${40 * k} ${72 * k} Z`, fill, "stroke-linejoin": "round" }, S), p);
  const laptop = (p, cx, cy) => { const g = el("g", {}, p); box(g, cx - 60, cy - 46, 120, 78, PALE, 8); el("path", Object.assign({ d: `M${cx - 84} ${cy + 40} H${cx + 84} L${cx + 70} ${cy + 56} H${cx - 70} Z`, fill: "#fff", "stroke-linejoin": "round" }, S), g); return g; };

  /* ---- one question, two places to look: the cloud first, this computer behind it ---- */
  SC.route = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      head(svg, "Cloud first, this computer behind it");
      const mic = el("g", {}, svg);
      el("circle", Object.assign({ cx: 120, cy: 330, r: 52, fill: YEL }, S), mic);
      el("rect", Object.assign({ x: 106, y: 296, width: 28, height: 46, rx: 14, fill: "#fff" }, S), mic);
      el("path", { d: "M96 326 a24 24 0 0 0 48 0 M120 350 V364", stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, mic);
      const q = bubble(svg, 60, 190, 250, 62, "What did we decide?", "#fff", { opacity: 0 });
      const l1 = el("path", { d: "M180 310 C320 250 420 200 560 190", stroke: INK, "stroke-width": 3, fill: "none", "stroke-dasharray": 420, "stroke-dashoffset": 420, "stroke-linecap": "round" }, svg);
      const l2 = el("path", { d: "M180 350 C320 420 440 450 560 452", stroke: MUTE, "stroke-width": 3, fill: "none", "stroke-dasharray": "4 10", "stroke-linecap": "round", opacity: 0 }, svg);
      cloud(svg, 650, 190, 1.1); txt(svg, 650, 268, "cloud memory", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      laptop(svg, 650, 440); txt(svg, 650, 530, "this computer", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      const one = tag(svg, 520, 132, "asked first", YEL, { opacity: 0 });
      const ans = el("g", { opacity: 0 }, svg);
      box(ans, 250, 300, 250, 70, MINT, 16);
      txt(ans, 375, 344, "whose notes, how old", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      svg.addEventListener("click", () => api.seek(0));
      return (t) => {
        q.setAttribute("opacity", seg(t, 0.6, 1.1));
        l1.setAttribute("stroke-dashoffset", 420 * (1 - oc(seg(t, 1.6, 3.0))));
        one.setAttribute("opacity", seg(t, 3.0, 3.5));
        l2.setAttribute("opacity", seg(t, 3.6, 4.4));
        ans.setAttribute("opacity", seg(t, 5.6, 6.3));
      };
    },
  };

  /* ---- both searches start together; the cloud gets 2.5 s, the answer comes within 3 ---- */
  SC.clock = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      head(svg, "Three seconds, at most");
      const X = (s) => 110 + s * 190;
      [0, 1, 2, 3].forEach((s) => { el("path", { d: `M${X(s)} 190 V430`, stroke: SOFT, "stroke-width": 3 }, svg); txt(svg, X(s), 466, s + " s", { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700 }); });
      const lane = (y, s, c) => { box(svg, X(0), y, X(3) - X(0), 44, "#fff", 22); const f = el("rect", { x: X(0) + 3, y: y + 3, width: 0, height: 38, rx: 19, fill: c }, svg); txt(svg, X(0) + 18, y - 12, s, { "font-size": 19, "font-weight": 700 }); return f; };
      const a = lane(236, "cloud", SKY), b = lane(346, "this computer", YEL);
      const f1 = el("g", { opacity: 0 }, svg);
      el("path", { d: `M${X(2.5)} 150 V430`, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 7" }, f1);
      tag(f1, X(2.5) - 6, 116, "cloud time is up", LIL);
      const f2 = el("g", { opacity: 0 }, svg);
      el("path", { d: `M${X(3)} 190 V430`, stroke: INK, "stroke-width": 2.5 }, f2);
      const p = pill(svg, 400, 508, 400, "Answer within three seconds", MINT, { opacity: 0 });
      svg.addEventListener("click", () => api.seek(0));
      return (t) => {
        const s = 3 * seg(t, 1, 6.4), W = X(3) - X(0) - 6;
        a.setAttribute("width", W * Math.min(s, 2.5) / 3); b.setAttribute("width", W * Math.min(s, 3) / 3);
        f1.setAttribute("opacity", s >= 2.5 ? 1 : 0); f2.setAttribute("opacity", s >= 3 ? 1 : 0);
        p.setAttribute("opacity", seg(t, 6.6, 7.2));
      };
    },
  };

  /* ---- it reads and names its source; the pencil stays unused ---- */
  SC.source = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      head(svg, "The memory search only reads");
      box(svg, 120, 220, 380, 260, "#fff", 14);
      el("path", { d: "M310 220 V480", stroke: INK, "stroke-width": 2.5 }, svg);
      [0, 1, 2, 3].forEach((i) => { el("path", { d: `M148 ${270 + i * 46} H282`, stroke: i % 2 ? MUTE : INK, "stroke-width": 3.5, "stroke-linecap": "round" }, svg); el("path", { d: `M338 ${270 + i * 46} H${i === 3 ? 420 : 472}`, stroke: i % 2 ? INK : MUTE, "stroke-width": 3.5, "stroke-linecap": "round" }, svg); });
      const glass = el("g", {}, svg);
      el("circle", { cx: 0, cy: 0, r: 40, fill: SKY, "fill-opacity": 0.45, stroke: INK, "stroke-width": 4 }, glass);
      el("path", { d: "M28 28 L62 62", stroke: INK, "stroke-width": 8, "stroke-linecap": "round" }, glass);
      const pen = el("g", { opacity: 0.9 }, svg);
      box(pen, 610, 380, 70, 100, SOFT, 10);
      el("path", Object.assign({ d: "M636 390 L636 280 L645 258 L654 280 L654 390 Z", fill: YEL, "stroke-linejoin": "round" }, S), pen);
      const lab = txt(svg, 645, 514, "not used", { "text-anchor": "middle", "font-size": 19, "font-weight": 600, fill: MUTE, opacity: 0 });
      const ans = el("g", {}, svg);
      box(ans, 0, 0, 330, 76, MINT, 16);
      tag(ans, 92, 23, "whose notes", "#fff"); tag(ans, 242, 23, "how old", "#fff");
      svg.addEventListener("click", () => api.seek(0));
      return (t) => {
        const k = seg(t, 0.8, 4.6);
        glass.setAttribute("transform", `translate(${lerp(170, 440, io(k))} ${300 + Math.sin(k * Math.PI * 2) * 60})`);
        lab.setAttribute("opacity", seg(t, 3.6, 4.2));
        const r = oc(seg(t, 5.0, 6.2));
        ans.setAttribute("transform", `translate(145 ${lerp(230, 104, r)})`); ans.setAttribute("opacity", r);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Guide", "Talk answers", "from your memory", "Munder Difflin 0.6.4");
      cloud(svg, 780, 190, 1.2);
      bubble(svg, 610, 280, 280, 70, "What did we decide?", YEL);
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
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, hold: () => { held = true; tick(); }, poke: () => { held = false; tick(); }, redraw: () => frame() };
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
