/* Bright coded scenes for "AI Agent Folder Permissions". Vanilla JS, no library.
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

  const barrier = (p, x, y, w) => { const g = el("g", {}, p); el("path", { d: `M${x} ${y} H${x + w}`, stroke: INK, "stroke-width": 9, "stroke-linecap": "round" }, g); el("path", { d: `M${x} ${y} H${x + w}`, stroke: "#fff", "stroke-width": 4, "stroke-dasharray": "14 14", "stroke-linecap": "butt" }, g); el("path", { d: `M${x + 10} ${y} V${y + 22} M${x + w - 10} ${y} V${y + 22}`, stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, g); return g; };

  /* ---- where a temp may start: three open folders, three refused every time ---- */
  SC.map = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      head(svg, "Where a temp may start");
      txt(svg, 210, 112, "A temp may start in", { "text-anchor": "middle", "font-size": 19, "font-weight": 700 });
      txt(svg, 590, 112, "Always refused", { "text-anchor": "middle", "font-size": 19, "font-weight": 700 });
      el("path", { d: "M400 96 V560", stroke: INK, "stroke-width": 3, "stroke-dasharray": "3 11", "stroke-linecap": "round" }, svg);
      const ok = ["Project folders", "The agent's own folder", "Shared folders"].map((s, i) => { const y = 136 + i * 142; folder(svg, 60, y, 300, 112, MINT, s); const k = tick(svg, 336, y + 26, 15); return k; });
      const no = ["The office's own folders", "Your whole home folder", "System folders"].map((s, i) => { const y = 136 + i * 142; folder(svg, 440, y, 300, 112, LIL, s); const b = barrier(svg, 452, y + 126, 276); b.setAttribute("opacity", 0); return b; });
      const tok = tag(svg, 0, 0, "temp", YEL);
      svg.addEventListener("click", () => api.seek(0));
      return (t) => {
        ok.forEach((k, i) => k.set(seg(t, 1 + i * 0.7, 1.6 + i * 0.7)));
        no.forEach((b, i) => b.setAttribute("opacity", seg(t, 3.4 + i * 0.7, 3.9 + i * 0.7)));
        const k = io(seg(t, 5.8, 7.4));
        tok.setAttribute("transform", `translate(${lerp(400, 122, k)} ${lerp(46, 142, k)})`);
        tok.setAttribute("opacity", seg(t, 5.4, 5.8));
      };
    },
  };

  /* ---- a request for another folder waits in the Inbox; Approve and Reject can be tapped ---- */
  SC.wait = {
    w: 800, h: 600, dur: 12, still: 10.5,
    build(svg, api) {
      head(svg, "Another folder waits for your yes");
      el("path", Object.assign({ d: "M230 330 H470 L500 400 H200 Z", fill: SOFT, "stroke-linejoin": "round" }, S), svg);
      txt(svg, 350, 440, "Inbox", { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
      const fol = folder(svg, 560, 150, 190, 130, "#fff", "");
      txt(svg, 655, 232, "another folder", { "text-anchor": "middle", "font-size": 18, "font-weight": 600 });
      const pf = tag(svg, 655, 296, "project folder", MINT, { opacity: 0 });
      const slip = el("g", {}, svg);
      box(slip, -70, -44, 140, 88, "#fff", 10);
      txt(slip, 0, -8, "temp", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      txt(slip, 0, 20, "request", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      const btn = (x, s, c) => { const g = el("g", {}, svg); box(g, x, 480, 170, 56, c, 28); txt(g, x + 85, 516, s, { "text-anchor": "middle", "font-size": 21, "font-weight": 700 }); return g; };
      const ya = btn(200, "Approve", MINT), na = btn(400, "Reject", "#fff");
      let manual = null, t0 = 0;
      hit(ya, "Approve the folder", () => { manual = "yes"; t0 = api.now(); api.poke(); }, [194, 474, 182, 68]);
      hit(na, "Reject the folder", () => { manual = "no"; t0 = api.now(); api.poke(); }, [394, 474, 182, 68]);
      return (t, now = 0) => {
        let x = 350, y = 300, done = 0, back = 0;
        const arrive = io(seg(t, 0.6, 2.2));
        if (manual === null) { done = io(seg(t, 6.0, 7.6)); x = lerp(60, 350, arrive); }
        else if (manual === "yes") done = io(cl((now - t0) / 1.4));
        else back = io(cl((now - t0) / 1.4));
        if (done) { x = lerp(350, 655, done); y = lerp(300, 200, done); }
        if (back) { x = lerp(350, 60, back); }
        slip.setAttribute("transform", `translate(${x} ${y})`);
        slip.setAttribute("opacity", back ? 1 - back * 0.7 : 1);
        fol.fill(done > 0.6 ? MINT : "#fff"); pf.setAttribute("opacity", done > 0.6 ? 1 : 0);
        ya.setAttribute("opacity", manual === null && t > 5.2 && t < 6.2 ? 0.55 : 1);
      };
    },
  };

  /* ---- what a request may choose: engine, model, effort; the rest comes from your settings ---- */
  SC.slip = {
    w: 800, h: 600, dur: 10, still: 9,
    build(svg, api) {
      head(svg, "What a request may choose");
      box(svg, 150, 100, 500, 460, "#fff", 16);
      const rows = ["Engine", "Model", "Effort", "Permissions", "Sandbox"].map((s, i) => {
        const y = 124 + i * 84, g = el("g", {}, svg);
        const r = box(g, 174, y, 452, 68, "#fff", 12);
        txt(g, 200, y + 43, s, { "font-size": 22, "font-weight": 700 });
        if (i < 3) return { r, k: tick(g, 590, y + 34, 17) };
        const tg = tag(g, 520, y + 19, "from your settings", "#fff", { opacity: 0 });
        return { r, tg };
      });
      svg.addEventListener("click", () => api.seek(0));
      return (t) => rows.forEach((r, i) => {
        const k = seg(t, 1 + i * 1.1, 1.6 + i * 1.1);
        if (r.k) r.k.set(k);
        else { r.r.setAttribute("fill", k > 0 ? LIL : "#fff"); r.tg.setAttribute("opacity", k); }
      });
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Guide", "Keep temps to", "your own folders", "Munder Difflin 0.6.4");
      folder(svg, 620, 130, 250, 130, MINT, "Yours");
      tick(svg, 846, 150, 20).set(1);
      folder(svg, 620, 300, 250, 130, LIL, "Refused");
      barrier(svg, 632, 446, 226);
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
