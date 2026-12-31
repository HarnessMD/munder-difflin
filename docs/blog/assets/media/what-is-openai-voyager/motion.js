/* Bright coded scenes for "What is OpenAI Voyager". Vanilla JS, no library.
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

  /* ---- approved use case passes the gate; the three places approved customers use GPT-Ada light up ---- */
  SC.gate = {
    w: 800, h: 600, dur: 10, still: 8.6,
    build(svg, api) {
      head(svg, "Where approved customers use GPT-Ada");
      el("path", { d: "M40 470 H760", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, svg);
      const door = el("rect", Object.assign({ x: 321, y: 320, width: 18, height: 150, rx: 5, fill: LIL }, S), svg);
      box(svg, 312, 150, 36, 170, SOFT, 8);
      pill(svg, 330, 92, 190, "Invite only", YEL);
      tag(svg, 150, 352, "Approved use case", PALE);
      const c = card(svg);
      const rows = [["Codex", 150], ["OpenAI API", 238], ["Partner platforms", 326]].map(([s, y]) => {
        const r = box(svg, 470, y, 280, 68, "#fff", 16);
        txt(svg, 494, y + 42, s, { "font-size": 22, "font-weight": 700 });
        return { r, k: tick(svg, 716, y + 34, 16) };
      });
      const no = pill(svg, 190, 500, 250, "Not in ChatGPT", SOFT, { opacity: 0 });
      svg.addEventListener("click", () => api.seek(0));
      return (t) => {
        const x = lerp(lerp(60, 212, io(seg(t, 0.6, 1.8))), 360, io(seg(t, 2.6, 3.6)));
        c.at(x, 404);
        door.setAttribute("y", lerp(320, 170, io(seg(t, 1.8, 2.6))));
        rows.forEach((r, i) => {
          const k = seg(t, 4.0 + i * 0.8, 4.6 + i * 0.8);
          r.r.setAttribute("fill", k > 0 ? MINT : "#fff"); r.k.set(k);
        });
        no.setAttribute("opacity", seg(t, 6.8, 7.4));
      };
    },
  };

  /* ---- a ship named Voyager sails in and raises five partner flags, one by one ---- */
  SC.ship = {
    w: 800, h: 600, dur: 10, still: 8.6,
    build(svg, api) {
      head(svg, "Five named Voyager partners");
      const ship = el("g", {}, svg);
      el("path", { d: "M190 432 V120 M610 432 V120", stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, ship);
      el("path", Object.assign({ d: "M190 118 L232 132 L190 146 Z", fill: YEL, "stroke-linejoin": "round" }, S), ship);
      el("path", { d: "M190 150 Q400 182 610 150 M190 236 Q400 268 610 236", stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, ship);
      el("path", Object.assign({ d: "M96 432 H704 L640 520 H160 Z", fill: BLUE, "stroke-linejoin": "round" }, S), ship);
      box(ship, 300, 446, 200, 48, "#fff", 12);
      txt(ship, 400, 479, "Voyager", { "text-anchor": "middle", "font-family": MONO, "font-size": 26, "font-weight": 700 });
      const flags = [[266, 160, "AMD", YEL], [367, 166, "Shopify", MINT], [500, 162, "Higgsfield", LIL], [302, 249, "Epic Games", SKY], [474, 250, "Diode Computers", PALE]].map(([x, y, s, c]) => tag(ship, x, y, s, c, { opacity: 0 }));
      const sea = el("path", Object.assign({ fill: SKY, "stroke-linejoin": "round" }, S), svg);
      const wave = (ph) => {
        let d = "M-10 610 V508";
        for (let x = -10; x <= 810; x += 20) d += ` L${x} ${(508 + Math.sin(x / 46 + ph) * 7).toFixed(1)}`;
        return d + " V610 Z";
      };
      const p = pill(svg, 400, 538, 300, "First model: GPT-Ada", "#fff", { opacity: 0 });
      svg.addEventListener("click", () => api.seek(0));
      return (t, now = 0) => {
        ship.setAttribute("transform", `translate(${lerp(-90, 0, oc(seg(t, 0, 1.4))).toFixed(1)} ${(Math.sin(now * 1.7) * 4).toFixed(1)})`);
        flags.forEach((f, i) => {
          const k = seg(t, 1.8 + i * 0.9, 2.3 + i * 0.9);
          f.setAttribute("opacity", k); f.setAttribute("transform", `translate(0 ${lerp(-16, 0, oc(k)).toFixed(1)})`);
        });
        sea.setAttribute("d", wave(now * 1.4));
        p.setAttribute("opacity", seg(t, 6.6, 7.2));
      };
    },
  };

  /* ---- a marker climbs a ladder; each rung shows one of OpenAI's own figures ---- */
  SC.ladder = {
    w: 800, h: 600, dur: 11, still: 9.6,
    build(svg, api) {
      head(svg, "OpenAI's own figures, read 21 Dec 2026");
      el("path", { d: "M96 540 V110 M196 540 V110", stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, svg);
      const ys = [470, 370, 270, 170];
      ys.forEach((y) => el("path", { d: `M96 ${y} H196`, stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, svg));
      const rows = [["RISC-V core: 5.0x throughput", YEL], ["GDPx chip design: 37.1", MINT], ["$100M hardware bill to $28M", SKY], ["JavaScript engine: over 98%", LIL]].map(([s, c], i) => {
        const y = ys[i], g = el("g", { opacity: 0.2 }, svg);
        el("path", { d: `M214 ${y} H262`, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 6" }, g);
        const r = box(g, 270, y - 34, 470, 68, "#fff", 16);
        txt(g, 294, y + 8, s, { "font-size": 22, "font-weight": 700 });
        return { g, r, c };
      });
      const dot = el("circle", Object.assign({ cx: 146, cy: 521, r: 17, fill: YEL }, S), svg);
      svg.addEventListener("click", () => api.seek(0));
      return (t) => {
        let cy = 521;
        rows.forEach((r, i) => {
          const a = 0.6 + i * 1.8, k = seg(t, a + 0.8, a + 1.3);
          cy = lerp(cy, ys[i] - 19, io(seg(t, a, a + 0.8)));
          r.g.setAttribute("opacity", 0.2 + 0.8 * k); r.r.setAttribute("fill", k > 0.5 ? r.c : "#fff");
        });
        dot.setAttribute("cy", cy.toFixed(1));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      titleCard(svg, "Explainer", "What is OpenAI", "Voyager?", "Invite only. First model: GPT-Ada");
      el("path", { d: "M760 384 V150", stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, svg);
      el("path", Object.assign({ d: "M760 152 L836 176 L760 200 Z", fill: YEL, "stroke-linejoin": "round" }, S), svg);
      el("path", Object.assign({ d: "M744 226 L650 360 H744 Z", fill: "#fff", "stroke-linejoin": "round" }, S), svg);
      el("path", Object.assign({ d: "M776 226 L862 360 H776 Z", fill: LIL, "stroke-linejoin": "round" }, S), svg);
      el("path", Object.assign({ d: "M620 384 H900 L858 452 H662 Z", fill: BLUE, "stroke-linejoin": "round" }, S), svg);
      el("path", Object.assign({ d: "M590 470 Q610 456 630 470 T670 470 T710 470 T750 470 T790 470 T830 470 T870 470 T910 470", fill: "none", "stroke-linecap": "round" }, S), svg);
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
