/* Bright coded scenes for "How to Install Claude Code Without a Terminal". Vanilla JS, no library.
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

  /* ---- three doors, one per engine, each with the account it needs ---- */
  SC.engines = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      head(svg, "Pick the engine your account fits");
      const doors = [["Claude Code", YEL, ["paid Claude plan"]], ["Codex", BLUE, ["ChatGPT plan or", "OpenAI API key"]], ["Antigravity", MINT, ["free with a", "Google sign in"]]].map(([name, c, lines], i) => {
        const x = 70 + i * 240, g = el("g", {}, svg);
        box(g, x, 120, 180, 280, PALE, 10);
        const leafd = el("rect", Object.assign({ x, y: 120, width: 180, height: 280, rx: 10, fill: c }, S), g);
        const knob = el("circle", { cx: x + 150, cy: 264, r: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        txt(g, x + 90, 440, name, { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
        const note = el("g", { opacity: 0 }, g);
        lines.forEach((s, j) => txt(note, x + 90, 474 + j * 24, s, { "text-anchor": "middle", "font-size": 18, "font-weight": 500, fill: MUTE }));
        return { x, leafd, knob, note };
      });
      svg.addEventListener("click", () => api.seek(0));
      return (t) => doors.forEach((d, i) => {
        const k = io(seg(t, 1 + i * 2.2, 2 + i * 2.2));
        d.leafd.setAttribute("width", 180 - 118 * k); d.knob.setAttribute("cx", d.x + 150 - 118 * k);
        d.note.setAttribute("opacity", seg(t, 1.6 + i * 2.2, 2.2 + i * 2.2));
      });
    },
  };

  /* ---- download, install, check; the terminal and the padlock stay unused ---- */
  SC.stages = {
    w: 800, h: 600, dur: 9, still: 8,
    build(svg, api) {
      head(svg, "The app does the three steps");
      const run = conveyor(svg, 330, ["Download", "Install", "Check"]);
      const shelf = el("g", { opacity: 0.25 }, svg);
      box(shelf, 250, 420, 130, 92, "#fff", 10);
      el("path", { d: "M250 444 H380", stroke: INK, "stroke-width": 2.5 }, shelf);
      txt(shelf, 268, 484, ">_", { "font-family": MONO, "font-size": 26, "font-weight": 700 });
      box(shelf, 440, 452, 76, 60, SOFT, 10);
      el("path", { d: "M456 452 V436 A22 22 0 0 1 500 436 V452", stroke: INK, "stroke-width": 2.5, fill: "none" }, shelf);
      el("path", { d: "M230 524 H540", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, shelf);
      const lab = txt(svg, 385, 560, "not needed", { "text-anchor": "middle", "font-size": 20, "font-weight": 600, fill: MUTE, opacity: 0 });
      svg.addEventListener("click", () => api.seek(0));
      return (t) => { run(t, 0.6, 6); shelf.setAttribute("opacity", 0.25 + 0.75 * seg(t, 6.2, 6.8)); lab.setAttribute("opacity", seg(t, 6.4, 7)); };
    },
  };

  /* ---- a blocked download takes the side road: one command, then the guide carries on ---- */
  SC.fallback = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      head(svg, "If the download is blocked, one command usually gets through");
      el("path", { d: "M60 250 H640", stroke: SOFT, "stroke-width": 34, "stroke-linecap": "round" }, svg);
      el("path", { d: "M300 250 C300 400 380 420 500 420 C600 420 640 360 640 280", stroke: PALE, "stroke-width": 34, fill: "none", "stroke-linecap": "round" }, svg);
      const side = el("path", { d: "M300 250 C300 400 380 420 500 420 C600 420 640 360 640 280", stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-dasharray": "8 10" }, svg);
      const bar = el("g", {}, svg);
      box(bar, 420, 196, 22, 108, LIL, 6);
      txt(bar, 431, 180, "network", { "text-anchor": "middle", "font-size": 18, "font-weight": 700 });
      const house = el("g", {}, svg);
      el("path", Object.assign({ d: "M596 196 L660 140 L724 196 Z", fill: MINT, "stroke-linejoin": "round" }, S), house);
      box(house, 608, 196, 104, 84, "#fff", 6);
      const sign = el("g", { opacity: 0 }, svg);
      box(sign, 96, 396, 240, 50, YEL, 12);
      txt(sign, 216, 428, "Do it in one step", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      const parcel = el("g", {}, svg);
      box(parcel, -26, -26, 52, 52, YEL, 8);
      el("path", { d: "M0 -26 V26 M-26 0 H26", stroke: INK, "stroke-width": 2.5 }, parcel);
      const p = pill(svg, 400, 506, 460, "Copy, paste, and the app carries on", MINT, { opacity: 0 });
      const L = side.getTotalLength ? side.getTotalLength() : 520;
      svg.addEventListener("click", () => api.seek(0));
      return (t) => {
        let x, y;
        if (t < 2.2) { x = lerp(70, 386, seg(t, 0.4, 2.0)); y = 250; }
        else if (t < 3.6) { x = lerp(386, 300, io(seg(t, 2.6, 3.6))); y = 250; }
        else { const pt = side.getPointAtLength ? side.getPointAtLength(L * io(seg(t, 3.8, 6.8))) : { x: 640, y: 280 }; x = pt.x; y = pt.y; }
        parcel.setAttribute("transform", `translate(${x} ${y})`);
        sign.setAttribute("opacity", seg(t, 2.4, 3.0));
        p.setAttribute("opacity", seg(t, 7.0, 7.6));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Guide", "Install Claude Code", "without a terminal", "Munder Difflin 0.6.4 does it for you");
      const g = el("g", { transform: "translate(770 300)" }, svg);
      box(g, -80, -80, 160, 150, YEL, 14);
      el("path", { d: "M0 -80 V70 M-80 -20 H80", stroke: INK, "stroke-width": 2.5 }, g);
      const k = tick(svg, 850, 210, 34); k.set(1);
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
