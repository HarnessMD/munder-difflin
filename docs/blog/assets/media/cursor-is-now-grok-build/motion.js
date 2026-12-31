/* Bright coded scenes for "Cursor is now Grok Build". Vanilla JS, no library.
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
  let uid = 0; // counter for SVG ids
  const W3 = { stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" };
  const ring = (g, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 8", class: "mg-ring" }, g);
  const hit = (g, x, y, w, h) => el("rect", { x, y, width: w, height: h, fill: "#fff", "fill-opacity": 0 }, g);
  // the hint lands last and then stays, also while a replay runs
  const hint = (svg, s, y = 540) => { const g = el("g", { opacity: 0 }, svg); el("rect", { x: 80, y, width: 640, height: 48, rx: 24, fill: SOFT }, g); txt(g, 400, y + 32, s, { "text-anchor": "middle", "font-size": 22, "font-weight": 600, fill: MUTE }); return g; };
  const land = (g, t, a, b, st) => { if (t >= b) st.on = true; const k = st.on ? 1 : oc(seg(t, a, b)); g.setAttribute("opacity", k); g.setAttribute("transform", `translate(0 ${14 * (1 - k)})`); };
  // a label drawn around 0,0
  const tag = (p, w, h, s, fill, size = 30) => {
    const g = el("g", {}, p);
    el("rect", Object.assign({ x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill }, W3), g);
    txt(g, 0, size * 0.36, s, { "text-anchor": "middle", "font-family": MONO, "font-size": size, "font-weight": 700 });
    return g;
  };
  // a lilac label maker, body 190 by 290 at x,y; the tape slot is on its left side, centred at y + 231
  const maker = (p, x, y) => {
    const g = el("g", {}, p);
    el("rect", { x: x + 12, y: y + 12, width: 190, height: 290, rx: 30, fill: SOFT }, g);
    el("rect", Object.assign({ x, y, width: 190, height: 290, rx: 30, fill: LIL }, W3), g);
    el("rect", { x: x + 20, y: y + 24, width: 150, height: 58, rx: 12, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
    const scr = txt(g, x + 95, y + 61, "", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
    const keys = [];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) keys.push(el("rect", { x: x + 25 + c * 37, y: y + 102 + r * 32, width: 30, height: 22, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 2 }, g));
    const btn = el("circle", Object.assign({ cx: x + 95, cy: y + 236, r: 26, fill: YEL }, W3), g);
    el("rect", { x: x - 5, y: y + 192, width: 10, height: 78, rx: 5, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
    return { g, scr, keys, btn };
  };

  const SC = {};

  /* ---- 1. a label maker prints Grok Build and sticks it over Cursor ---- */
  SC.labelmaker = {
    dur: 9, still: 9, again: 1.4, rw: 0.8,
    build(svg, api) {
      const MX = 545, MY = 222, SY = MY + 231, NEW = "Grok Build";
      const lap = el("g", {}, svg);
      el("rect", { x: 84, y: 94, width: 360, height: 240, rx: 22, fill: SOFT }, lap);
      el("rect", Object.assign({ x: 70, y: 80, width: 360, height: 240, rx: 22, fill: BLUE }, W3), lap);
      el("rect", Object.assign({ x: 40, y: 318, width: 420, height: 26, rx: 11, fill: SOFT }, W3), lap);
      const old = tag(svg, 210, 66, "Cursor", YEL);
      const defs = el("defs", {}, svg), id = `mgclip${++uid}`;
      const cr = el("rect", { x: 0, y: 0, width: MX, height: 600 }, el("clipPath", { id }, defs));
      const hold = el("g", { "clip-path": `url(#${id})` }, svg);
      const nl = tag(hold, 230, 62, NEW, SOFT);
      const ticks = el("g", { opacity: 0 }, svg);
      [[-128, 0, -152, 0], [128, 0, 152, 0], [-96, -40, -110, -60], [96, -40, 110, -60], [-96, 40, -110, 60], [96, 40, 110, 60]].forEach(([a, b, c, d]) => el("path", { d: `M${a} ${b} L${c} ${d}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, ticks));
      const mk = maker(svg, MX, MY);
      ring(mk.g, MX - 16, MY - 16, 234, 334, 40);
      button(mk.g, "Print the new label again", api.replay);
      const hn = hint(svg, "Tap the label maker to print the new label again"), hs = {};
      return (t) => {
        const lk = ob(seg(t, 0, 0.7));
        lap.setAttribute("opacity", seg(t, 0, 0.25)); tf(lap, 0, -26 * (1 - lk));
        tf(old, 250, 200, 0.6 + 0.4 * ob(seg(t, 0.35, 0.85))); old.setAttribute("opacity", seg(t, 0.35, 0.5));
        const feed = seg(t, 2.8, 4.6), jit = feed > 0 && feed < 1 ? Math.sin(t * 70) * 1.5 : 0;
        tf(mk.g, 70 * (1 - ob(seg(t, 0.6, 1.3))) + jit, 0); mk.g.setAttribute("opacity", seg(t, 0.6, 0.8));
        const ty = seg(t, 1.5, 2.5) * 10, n = Math.min(10, Math.floor(ty + 0.001));
        mk.scr.textContent = NEW.slice(0, n);
        const press = ty > 0 && ty < 10 && ty % 1 < 0.55 ? (n * 7) % 12 : -1;
        mk.keys.forEach((k, i) => { k.setAttribute("transform", i === press ? "translate(0 3)" : ""); k.setAttribute("fill", i === press ? SKY : "#fff"); });
        mk.btn.setAttribute("r", 26 - 5 * Math.sin(Math.PI * seg(t, 2.55, 2.85)));
        const cut = t >= 4.7;
        cr.setAttribute("width", cut ? 800 : MX);
        let x, y, r = 0, s = 1;
        if (!cut) { x = lerp(MX + 122, MX - 115, io(feed)); y = SY; }
        else {
          const d = oc(seg(t, 4.7, 4.9)), f = io(seg(t, 4.95, 6.4)), x0 = MX - 115, y0 = SY + 6 * d, cx = 470, cy = 250, x2 = 250, y2 = 194;
          x = (1 - f) * (1 - f) * x0 + 2 * (1 - f) * f * cx + f * f * x2;
          y = (1 - f) * (1 - f) * y0 + 2 * (1 - f) * f * cy + f * f * y2;
          r = -3 * f + 5 * Math.sin(Math.PI * f);
          const k = seg(t, 6.4, 6.9);
          s = 1 + 0.1 * Math.sin(Math.PI * f) - 0.07 * Math.sin(Math.PI * k) * (1 - k);
        }
        tf(nl, x, y, s, r);
        const kk = seg(t, 6.45, 7.05); ticks.setAttribute("opacity", Math.sin(Math.PI * kk)); tf(ticks, 250, 194, 0.85 + 0.35 * oc(kk));
        land(hn, t, 7.1, 7.7, hs);
      };
    },
  };

  /* ---- 2. three keys on a keyring each open the same door ---- */
  SC.keyring = {
    dur: 10, still: 10, again: 1.0, rw: 0.9, jump: true,
    build(svg, api) {
      const HX = 80, DW = 240, DT = 70, DB = 510, KY = 281;
      const map = (u, v, s) => { const W = DW * (1 - 0.72 * s), top = DT - 16 * s * u, bot = DB + 16 * s * u; return [HX + u * W, top + v * (bot - top)]; };
      const quad = (u0, v0, u1, v1, s) => "M" + [map(u0, v0, s), map(u1, v0, s), map(u1, v1, s), map(u0, v1, s)].map((q) => q.map((n) => n.toFixed(1)).join(" ")).join(" L") + " Z";
      const fr = el("g", {}, svg);
      el("rect", Object.assign({ x: HX - 18, y: DT - 18, width: DW + 36, height: DB - DT + 18, rx: 10, fill: SOFT }, W3), fr);
      el("rect", Object.assign({ x: HX, y: DT, width: DW, height: DB - DT, fill: SKY }, W3), fr);
      el("path", { d: `M${HX - 52} ${DB} H${HX + DW + 52}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, fr);
      const door = el("g", {}, svg);
      const dp = el("path", Object.assign({ fill: YEL }, W3), door);
      const p1 = el("path", { fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, door), p2 = el("path", { fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, door);
      const knob = el("ellipse", { ry: 13, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, door);
      const plate = el("ellipse", { ry: 17, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, door);
      const hole = el("path", { fill: INK }, door);
      const arcs = el("g", { opacity: 0 }, svg);
      el("path", { d: "M364 239 A46 46 0 0 1 420 239 M420 239 l1 -11 M420 239 l-11 0", fill: "none", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, arcs);
      el("path", { d: "M420 323 A46 46 0 0 1 364 323 M364 323 l-1 11 M364 323 l11 0", fill: "none", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, arcs);
      const kg = el("g", {}, svg);
      hit(kg, 410, 30, 380, 440); ring(kg, 412, 34, 376, 436, 26);
      button(kg, "Try the three keys again", api.replay);
      const RC = [575, 150], RR = 100;
      const rg = el("g", {}, kg);
      el("circle", { r: RR, fill: "none", stroke: INK, "stroke-width": 16 }, rg);
      el("circle", { r: RR, fill: "none", stroke: SKY, "stroke-width": 10 }, rg);
      const KEYS = [[150, BLUE, "IDE", 150, 110], [90, LIL, "sessions", 178, 156], [30, MINT, "models", 150, 140]];
      const keys = KEYS.map(([a, col, name, off, tw]) => {
        const hx = RC[0] + RR * Math.cos((a * Math.PI) / 180), hy = RC[1] + RR * Math.sin((a * Math.PI) / 180);
        const g = el("g", {}, kg);
        el("path", { d: `M0 22 V${off - 25}`, stroke: INK, "stroke-width": 2.5 }, g);
        const tg = el("g", {}, g);
        el("rect", { x: -tw / 2, y: off - 25, width: tw, height: 50, rx: 12, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, tg);
        txt(tg, 0, off + 9, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 26, "font-weight": 700 });
        const shape = el("g", {}, g);
        el("path", Object.assign({ d: "M14 -7 H100 Q106 -7 106 0 Q106 7 100 7 H98 V22 H88 V14 H80 V20 H70 V7 H14 Z", fill: col }, W3), shape);
        el("circle", Object.assign({ r: 22, fill: col }, W3), shape);
        el("circle", { cx: -7, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, shape);
        return { g, tg, shape, hx, hy };
      });
      const C = [1.5, 3.8, 6.1];
      const hn = hint(svg, "Tap the keyring to try the three keys again"), hs = {};
      return (t) => {
        const fk = oc(seg(t, 0, 0.5));
        [fr, door].forEach((n) => { n.setAttribute("opacity", fk); n.setAttribute("transform", `translate(0 ${18 * (1 - fk)})`); });
        let s = t < 1 ? 1 : 1 - io(seg(t, 1, 1.4)), turn = 0;
        C.forEach((c, i) => { const u = t - c; if (u >= 1.1) { s = ob(seg(u, 1.1, 1.6)); if (i < 2 && u >= 1.9) s = 1 - io(seg(u, 1.9, 2.3)); } turn = Math.max(turn, Math.sin(Math.PI * seg(u, 0.8, 1.25))); });
        const fx = 1 - 0.72 * s, [kx, ky] = map(0.86, 0.48, s), [nx, ny] = map(0.86, 0.4, s);
        dp.setAttribute("d", quad(0, 0, 1, 1, s)); p1.setAttribute("d", quad(0.14, 0.07, 0.7, 0.4, s)); p2.setAttribute("d", quad(0.14, 0.55, 0.7, 0.93, s));
        knob.setAttribute("cx", nx); knob.setAttribute("cy", ny); knob.setAttribute("rx", 13 * fx);
        plate.setAttribute("cx", kx); plate.setAttribute("cy", ky); plate.setAttribute("rx", 17 * fx);
        hole.setAttribute("d", `M${kx - 4.5 * fx} ${ky - 3} a${4.5 * fx} 4.5 0 1 0 ${9 * fx} 0 a${4.5 * fx} 4.5 0 1 0 ${-9 * fx} 0 Z M${kx - 3.2 * fx} ${ky} L${kx + 3.2 * fx} ${ky} L${kx + 2 * fx} ${ky + 10} L${kx - 2 * fx} ${ky + 10} Z`);
        arcs.setAttribute("opacity", turn);
        const rk = ob(seg(t, 0.15, 0.6)); tf(rg, RC[0], RC[1], 0.5 + 0.5 * rk); rg.setAttribute("opacity", seg(t, 0.15, 0.3));
        keys.forEach((k, i) => {
          const a0 = 0.3 + i * 0.08, d = ob(seg(t, a0, a0 + 0.5)), u = t - C[i];
          let x = k.hx, y = k.hy - 40 * (1 - d), rot = 90, sy = 1;
          if (u > 0 && u < 2.6) {
            const f = io(seg(u, 0, 0.6)), b = io(seg(u, 1.9, 2.5)), ins = oc(seg(u, 0.6, 0.8)) - oc(seg(u, 1.7, 1.85)), m = f - b;
            x = lerp(k.hx, 418 - 26 * ins, m); y = lerp(k.hy, KY, m) - 50 * Math.sin(Math.PI * (u < 1 ? f : b));
            rot = 90 + 90 * m;
            sy = 1 - 0.78 * (io(seg(u, 0.8, 1.15)) - io(seg(u, 1.55, 1.75)));
            if (kg.lastChild !== k.g) kg.appendChild(k.g);
          }
          tf(k.g, x, y); k.shape.setAttribute("transform", `rotate(${rot}) scale(1 ${sy})`);
          k.g.setAttribute("opacity", seg(t, a0, a0 + 0.1)); k.tg.setAttribute("opacity", seg(t, a0 + 0.1, a0 + 0.25));
        });
        land(hn, t, 8.7, 9.3, hs);
      };
    },
  };

  /* ---- 3. a signpost swings out five arms, an arrow picks Grok Build ---- */
  SC.signpost = {
    dur: 8, still: 8, again: 0.45, rw: 0.7,
    build(svg, api) {
      const PX = 470, NAMES = ["Grok", "Grok Build", "Grok Bot", "Grok API", "Grok Origin"];
      const sp = el("g", {}, svg);
      hit(sp, 196, 30, 594, 492); ring(sp, 194, 28, 598, 496, 26);
      button(sp, "Swing the arms out again", api.replay);
      const ground = el("ellipse", { cx: PX, cy: 506, rx: 150, ry: 16, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, sp);
      const arms = NAMES.map((name, i) => {
        const side = i % 2 ? -1 : 1, y = 100 + i * 80, g = el("g", {}, sp);
        const d = side > 0 ? "M0 -30 H266 L296 0 L266 30 H0 Z" : "M0 -30 H-266 L-296 0 L-266 30 H0 Z";
        el("path", { d, fill: SOFT, transform: "translate(7 8)" }, g);
        el("path", Object.assign({ d, fill: SKY }, W3), g);
        txt(g, 140 * side + (side > 0 ? 6 : -6), 10, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 28, "font-weight": 700 });
        return { g, side, y, a: 0.5 + i * 0.42 };
      });
      const pole = el("g", {}, sp);
      el("rect", { x: PX - 6, y: 72, width: 28, height: 432, rx: 10, fill: SOFT }, pole);
      el("rect", Object.assign({ x: PX - 14, y: 64, width: 28, height: 440, rx: 10, fill: BLUE }, W3), pole);
      el("circle", Object.assign({ cx: PX, cy: 60, r: 17, fill: BLUE }, W3), pole);
      const bolts = arms.map((a) => el("circle", { cx: PX, cy: a.y, r: 7, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, sp));
      const arrow = el("g", {}, svg);
      const ad = "M0 0 L-48 -42 V-18 H-132 V18 H-48 V42 Z";
      el("path", { d: ad, fill: SOFT, transform: "translate(7 8)" }, arrow);
      el("path", Object.assign({ d: ad, fill: YEL }, W3), arrow);
      const hn = hint(svg, "Tap the signpost to swing the arms out again"), hs = {};
      return (t) => {
        const pk = ob(seg(t, 0, 0.4));
        pole.setAttribute("transform", `translate(0 ${504 * (1 - pk)}) scale(1 ${pk})`); ground.setAttribute("opacity", seg(t, 0, 0.2));
        const pop = Math.sin(Math.PI * seg(t, 3.55, 4.0));
        arms.forEach((a, i) => {
          const k = ob(seg(t, a.a, a.a + 0.7)), o = seg(t, a.a, a.a + 0.1);
          tf(a.g, PX, a.y, i === 1 ? 1 + 0.07 * pop : 1, a.side * 78 * (1 - k)); a.g.setAttribute("opacity", o); bolts[i].setAttribute("opacity", o);
        });
        const ak = seg(t, 3.0, 3.7);
        tf(arrow, 160 - 190 * (1 - ob(ak)) + 8 * Math.sin(Math.PI * seg(t, 4.1, 4.45)), 180); arrow.setAttribute("opacity", seg(t, 3.0, 3.15));
        land(hn, t, 4.6, 5.2, hs);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 1, still: 1,
    build(svg) {
      txt(svg, 64, 150, "Cursor Is Now", { "font-size": 72, "font-weight": 700 });
      txt(svg, 64, 232, "Grok Build", { "font-size": 72, "font-weight": 700 });
      txt(svg, 64, 294, "What changes and what stays the same", { "font-size": 27, "font-weight": 500, fill: MUTE });
      [["Announced 30 Nov 2026", 334], ["Agents Window in open beta", 392]].forEach(([s, y]) => {
        const g = el("g", {}, svg), r = el("rect", { x: 64, y, height: 44, rx: 22, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        const n = txt(g, 84, y + 29, s, { "font-family": MONO, "font-size": 19, "font-weight": 500 });
        r.setAttribute("width", Math.ceil((n.getComputedTextLength ? n.getComputedTextLength() : s.length * 11.4) + 40));
      });
      tf(tag(svg, 230, 62, "Grok Build", SOFT), 615, 391, 1, -2);
      const mk = maker(svg, 720, 160); mk.scr.textContent = "Grok Build";
      return () => {};
    },
  };

  /* ---- player: plays once in view, holds the calm final frame, a tap rewinds and replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let t = 0, mode = "idle", raf = 0, seen = false, last = 0, from = 0, rp = 0;
    let draw = () => {};
    const show = () => draw(t);
    const step = (ts) => {
      const dt = cl((ts - last) / 1000, 0, 0.05); last = ts;
      if (mode === "rew") { rp += dt / (sc.rw || 0.7); t = lerp(from, sc.again || 0, io(cl(rp))); if (rp >= 1) { mode = "play"; t = sc.again || 0; } }
      else if (mode === "play") { t += dt; if (t >= sc.dur) { t = sc.dur; mode = "done"; } }
      show();
      raf = seen && (mode === "play" || mode === "rew") ? requestAnimationFrame(step) : 0;
    };
    const run = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(step); };
    const api = {
      replay: () => {
        if (frozen) return;
        const a = sc.again || 0;
        if (sc.jump && mode === "done") { t = a; mode = "play"; }
        else if (t > a + 0.05) { from = t; rp = 0; mode = "rew"; }
        else { t = a; mode = "play"; }
        run();
      },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed); return; }
    if (calm) { t = sc.still; mode = "done"; }
    show();
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) {
        if (mode === "idle") { mode = "play"; t = 0; }
        if (mode === "play" || mode === "rew") run();
        if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); }
      } else { cancelAnimationFrame(raf); raf = 0; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"'), document.fonts.load('600 20px "Space Grotesk"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
