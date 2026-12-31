/* Bright coded scenes for "What is Sculta? The text to 3D tool AI agents use". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame.
   The plate is drawn in real 3D projection: no Sculta output is shown anywhere. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8CFF", LIL = "#C9B8F0", SKY = "#BFE3FF", MINT = "#BDEFD6", SOFT = "#F6F2FC";
  const MUTE = "#6E6280", CAP = "#5E5470", CODEB = "#3F5FD6", CODEP = "#7A4FC4";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 40, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, size = 38, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": size, "font-weight": 600 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const bounce = (x) => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; };
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`; };
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* dashed focus ring: hidden until hover or keyboard focus (see motion.css) */
  const ring = (p, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "none", stroke: INK, "stroke-width": 4, "stroke-dasharray": "12 12", class: "mg-ring" }, p);
  /* a pill label drawn around 0,0, sized to its text, even border all round */
  const pill = (p, s, fill, size, a = {}) => {
    const g = el("g", {}, p);
    const bg = el("rect", { fill, stroke: INK, "stroke-width": 4 }, g);
    const t = txt(g, 0, size * 0.35, s, Object.assign({ "font-size": size, "text-anchor": "middle" }, a));
    const len = t.getComputedTextLength() || s.length * size * 0.6, w = Math.ceil(len + size * 1.5), h = Math.round(size * 2);
    bg.setAttribute("x", -w / 2); bg.setAttribute("y", -h / 2); bg.setAttribute("width", w); bg.setAttribute("height", h); bg.setAttribute("rx", h / 2);
    g.w = w; g.h = h;
    return g;
  };
  const caption = (svg, x, y) => { const c = pill(svg, "Illustration, not Sculta output", "#fff", 34, { "font-weight": 500, fill: CAP }); tf(c, x + c.w / 2, y); return c; };

  /* ---- the plate: box(4, 2, 0.4), one centre hole, four corner holes, in real 3D projection ---- */
  let uid = 0;
  const HOLES = [[0, 0, 0.5], [-1.5, -0.6, 0.25], [1.5, -0.6, 0.25], [-1.5, 0.6, 0.25], [1.5, 0.6, 0.25]];
  const PW = 2, PD = 1, PT = 0.2, SIDE_LO = "#9C85D8", SIDE_HI = "#B7A4EC", WALL = "#8A72CB";
  const projector = (o) => {
    const c = Math.cos(o.yaw), s = Math.sin(o.yaw), cp = Math.cos(o.pitch), sp = Math.sin(o.pitch);
    return (x, y, z) => { const xr = x * c + z * s, zr = -x * s + z * c; return [o.cx + o.S * xr, o.cy - o.S * (y * cp - zr * sp), zr * cp + y * sp]; };
  };
  const pts = (a) => a.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
  const plate = (p, through) => {
    const g = el("g", {}, p);
    const sides = [0, 1, 2, 3].map(() => el("polygon", { stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, g));
    const top = el("polygon", { fill: LIL, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, g);
    const holes = HOLES.map(() => {
      const id = `mg-sculta-clip-${++uid}`, cp = el("clipPath", { id }, g);
      const cpoly = el("polygon", {}, cp);
      const wall = el("polygon", { fill: WALL, stroke: INK, "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
      const thru = el("polygon", { fill: through, stroke: INK, "stroke-width": 3, "clip-path": `url(#${id})` }, g);
      return { cpoly, wall, thru };
    });
    g.draw = (o) => {
      const P = projector(o), s = Math.sin(o.yaw), c = Math.cos(o.yaw);
      top.setAttribute("points", pts([P(-PW, PT, -PD), P(PW, PT, -PD), P(PW, PT, PD), P(-PW, PT, PD)]));
      const faces = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([nx, nz]) => {
        const q = nx ? [[nx * PW, -PD], [nx * PW, PD]] : [[-PW, nz * PD], [PW, nz * PD]];
        const poly = [P(q[0][0], PT, q[0][1]), P(q[1][0], PT, q[1][1]), P(q[1][0], -PT, q[1][1]), P(q[0][0], -PT, q[0][1])];
        return { vis: -nx * s + nz * c, lit: nx * c + nz * s, poly, depth: poly.reduce((a, v) => a + v[2], 0) / 4 };
      }).sort((a, b) => a.depth - b.depth);
      faces.forEach((f, i) => {
        const n = sides[i];
        if (f.vis <= 0.002) { n.setAttribute("opacity", 0); return; }
        n.setAttribute("opacity", 1); n.setAttribute("points", pts(f.poly)); n.setAttribute("fill", mix(SIDE_LO, SIDE_HI, 0.5 - 0.5 * f.lit));
      });
      return holes.map((h, i) => {
        const [hx, hz, r0] = HOLES[i], r = r0 * (o.k ? o.k[i] : 1), ctr = P(hx, PT, hz);
        if (r < 0.01) { h.wall.setAttribute("opacity", 0); h.thru.setAttribute("opacity", 0); return ctr; }
        const rim = (y) => { const a = []; for (let j = 0; j < 40; j++) { const t = (j / 40) * Math.PI * 2; a.push(P(hx + r * Math.cos(t), y, hz + r * Math.sin(t))); } return pts(a); };
        const tp = rim(PT);
        h.wall.setAttribute("points", tp); h.cpoly.setAttribute("points", tp); h.thru.setAttribute("points", rim(-PT));
        h.wall.setAttribute("opacity", 1); h.thru.setAttribute("opacity", 1);
        return ctr;
      });
    };
    return g;
  };
  /* a sky studio disc in the same projection, centred under the plate */
  const disc = (p, cx, cy, S, pitch, R, band) => {
    const g = el("g", {}, p), rx = S * R, ry = S * R * Math.sin(pitch);
    el("path", { d: `M${cx - rx} ${cy} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy} V${cy + band} A${rx} ${ry} 0 0 1 ${cx - rx} ${cy + band} Z`, fill: "#A9D6F7", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, g);
    el("ellipse", { cx, cy, rx, ry, fill: SKY, stroke: INK, "stroke-width": 4 }, g);
    return g;
  };
  const SHADOW = "#9FCDF0";

  const SC = {};

  /* ---- 1. a short text script builds the plate line by line ---- */
  SC.script = {
    dur: 8.4,
    build(svg, api) {
      const X = 60, Y = 200, W = 800, H = 560, CODE = 38;
      const card = el("g", {}, svg);
      ring(card, X - 18, Y - 18, W + 36, H + 36, 44);
      el("rect", { x: X, y: Y, width: W, height: H, rx: 30, fill: "#fff", stroke: INK, "stroke-width": 4 }, card);
      el("path", { d: `M${X} ${Y + 100} V${Y + 30} Q${X} ${Y} ${X + 30} ${Y} H${X + W - 30} Q${X + W} ${Y} ${X + W} ${Y + 30} V${Y + 100} Z`, fill: SKY, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, card);
      mono(card, X + 40, Y + 64, "flange.sculta", 38);
      const LINES = [
        [["flange", INK], [" = ", MUTE], ["box", CODEB], ["(4, 2, 0.4)", INK]],
        [["  | ", MUTE], ["cut", CODEB], ["(", INK], ["cyl", CODEB], ["(0.5, 1))", INK]],
        [["  | ", MUTE], ["cut", CODEB], ["(", INK], ["cyl", CODEB], ["(0.25, 1), ", INK], ["at", CODEP], ["=[...])", INK]],
      ];
      const TYPE = [[0.8, 2.0], [2.8, 3.9], [4.6, 6.0]];
      const code = el("g", {}, card);
      const lines = LINES.map((toks, i) => {
        const t = mono(code, X + 40, Y + 200 + i * 110, "", CODE);
        t.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve"); t.style.whiteSpace = "pre";
        const spans = toks.map(([s, fill]) => { const sp = el("tspan", { fill }, t); sp.full = s; sp.textContent = s; return sp; });
        const full = toks.map((x) => x[0]).join("");
        const cw = (t.getComputedTextLength() || full.length * CODE * 0.6) / full.length;
        return { t, spans, len: full.length, cw, y: Y + 200 + i * 110 };
      });
      const caret = el("rect", { width: 4, height: 46, rx: 2, fill: CODEB }, code);
      el("path", { d: "M878 482 H912", stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, svg);
      el("path", { d: "M906 468 L926 482 L906 496 Z", fill: YEL, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, svg);
      const stage = el("g", {}, svg), pl = plate(stage, "#fff");
      const puffs = HOLES.map(() => el("circle", { fill: "none", stroke: YEL, "stroke-width": 8 }, stage));
      const FMT = ["GLB", "STL", "STEP", "3MF", "OBJ", "PNG", "SVG"], FILL = [SKY, MINT, LIL, YEL];
      const chips = FMT.map((s, i) => {
        const g = el("g", {}, svg);
        el("rect", { x: -70, y: -40, width: 140, height: 80, rx: 40, fill: FILL[i % 4], stroke: INK, "stroke-width": 4 }, g);
        mono(g, 0, 13, s, 36, { "text-anchor": "middle" });
        const row = i < 4 ? 0 : 1, col = row ? i - 4 : i, n = row ? 3 : 4;
        return { g, x: 1236 + (col - (n - 1) / 2) * 158, y: 790 + row * 112 };
      });
      caption(svg, 60, 1110);
      button(card, "Replay the build", () => api.replay(0.7, 0.6));
      const view = { yaw: -0.55, pitch: 0.82, cx: 1236, cy: 470, S: 132, k: [0, 0, 0, 0, 0] };
      return (t, now, k) => {
        const fade = k > 0 ? 1 - oc(k) : 1, e = oc(seg(t, 0, 0.6));
        tf(card, 0, 30 * (1 - e)); card.setAttribute("opacity", e);
        code.setAttribute("opacity", fade);
        let cur = -1;
        lines.forEach((L, i) => {
          const a = seg(t, TYPE[i][0], TYPE[i][1]);
          let n = Math.floor(L.len * a + 0.0001);
          if (a > 0 && a < 1) cur = i;
          L.spans.forEach((sp) => { const m = Math.min(n, sp.full.length); sp.textContent = sp.full.slice(0, m); n -= m; });
          if (i === cur) caret.setAttribute("x", L.t.getAttribute("x") * 1 + L.cw * Math.floor(L.len * a) + 2), caret.setAttribute("y", L.y - 36);
        });
        caret.setAttribute("opacity", cur >= 0 && Math.sin(now * 12) > -0.6 ? 1 : 0);
        const d = seg(t, 2.05, 2.65);
        view.k[0] = ob(seg(t, 3.95, 4.45));
        for (let j = 1; j < 5; j++) view.k[j] = ob(seg(t, 6.05 + (j - 1) * 0.1, 6.45 + (j - 1) * 0.1));
        const ctr = pl.draw(view);
        tf(stage, 0, -140 * (1 - bounce(d))); stage.setAttribute("opacity", cl(d * 4) * fade);
        puffs.forEach((c, j) => {
          const s0 = j ? 6.05 + (j - 1) * 0.1 : 3.95, p = seg(t, s0, s0 + 0.55);
          c.setAttribute("cx", ctr[j][0]); c.setAttribute("cy", ctr[j][1]); c.setAttribute("r", (j ? 30 : 60) + (j ? 40 : 70) * oc(p));
          c.setAttribute("opacity", p > 0 && p < 1 ? 1 - p : 0);
        });
        chips.forEach((c, i) => { const a = ob(seg(t, 6.9 + i * 0.12, 7.3 + i * 0.12)); tf(c.g, c.x, c.y + 30 * (1 - a), 0.4 + 0.6 * a); c.g.setAttribute("opacity", seg(t, 6.9 + i * 0.12, 7 + i * 0.12) * fade); });
      };
    },
  };

  /* ---- 2. the PNG preview: the plate turns on a studio disc, drag or arrow keys to rotate ---- */
  SC.turntable = {
    dur: 1.6, live: true,
    build(svg, api) {
      const CX = 800, CY = 596, S = 196, PITCH = 0.82, STILL = -0.62, LIFT = 0.22, SPEED = 0.33;
      const hit = el("g", { role: "slider", tabindex: 0, "aria-label": "Rotate the preview", "aria-valuemin": 0, "aria-valuemax": 359, "aria-valuenow": 0, "aria-orientation": "horizontal", class: "mg-hit" }, svg);
      ring(hit, 236, 190, 1128, 860, 60);
      el("rect", { x: 236, y: 190, width: 1128, height: 860, fill: "#fff", "fill-opacity": 0 }, hit);
      const base = disc(hit, CX, CY, S, PITCH, 2.6, 44);
      const shadow = el("polygon", { fill: SHADOW }, hit);
      const pl = plate(hit, SHADOW);
      const tag = pill(svg, "PNG preview", YEL, 40);
      caption(svg, 60, 1110);
      let yaw = STILL, last = null, drag = null, user = -99;
      const touch = () => { user = api.now(); api.kick(3.5); };
      hit.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, yaw }; hit.setPointerCapture(e.pointerId); touch(); });
      hit.addEventListener("pointermove", (e) => { if (!drag) return; const r = 1600 / (svg.getBoundingClientRect().width || 1600); yaw = drag.yaw + (e.clientX - drag.x) * r * 0.005; touch(); });
      const up = () => { if (drag) { drag = null; touch(); } };
      hit.addEventListener("pointerup", up); hit.addEventListener("pointercancel", up);
      hit.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault(); yaw += (e.key === "ArrowRight" ? 1 : -1) * (Math.PI / 12); touch();
      });
      return (t, now) => {
        if (!api.still && t >= SC.turntable.dur && last !== null) {
          const dt = cl(now - last, 0, 0.1);
          if (!drag && now - user > 3) yaw += dt * SPEED;
        }
        last = now;
        const d = seg(t, 0.25, 1.05), e = oc(seg(t, 0, 0.5));
        base.setAttribute("opacity", e); tf(base, CX * (1 - (0.9 + 0.1 * e)), CY * (1 - (0.9 + 0.1 * e)), 0.9 + 0.1 * e);
        const bob = api.still ? 0 : Math.sin(now * 1.6) * 5, lift = S * LIFT * Math.cos(PITCH);
        const o = { yaw, pitch: PITCH, cx: CX, cy: CY - S * PT * Math.cos(PITCH) - lift + bob - 260 * (1 - bounce(d)), S };
        pl.draw(o); pl.setAttribute("opacity", cl(d * 4));
        const P = projector({ yaw, pitch: PITCH, cx: CX, cy: CY, S });
        shadow.setAttribute("points", pts([P(-PW - 0.08, 0, -PD - 0.08), P(PW + 0.08, 0, -PD - 0.08), P(PW + 0.08, 0, PD + 0.08), P(-PW - 0.08, 0, PD + 0.08)]));
        shadow.setAttribute("opacity", 0.9 * cl(d * 2));
        const g = ob(seg(t, 0.9, 1.4));
        tf(tag, 60 + tag.w / 2, 110, 0.6 + 0.4 * g); tag.setAttribute("opacity", seg(t, 0.9, 1.05));
        const deg = Math.round((((yaw * 180) / Math.PI) % 360 + 360) % 360) % 360;
        if (hit.getAttribute("aria-valuenow") != deg) hit.setAttribute("aria-valuenow", deg);
      };
    },
  };

  /* ---- 3. what it can and cannot do: chips drop into two open trays ---- */
  const ICON = {
    parts(g) { // a bolt
      el("rect", { x: -4, y: -9, width: 34, height: 18, rx: 3, fill: "#fff", stroke: INK, "stroke-width": 3.5 }, g);
      [6, 14, 22].forEach((x) => el("path", { d: `M${x} -9 L${x + 4} 9`, stroke: INK, "stroke-width": 2.5 }, g));
      el("polygon", { points: "-30,0 -22,-15 -8,-15 0,0 -8,15 -22,15", fill: YEL, stroke: INK, "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
    },
    props(g) { // a mug
      el("path", { d: "M10 -10 C30 -10 30 14 10 14", fill: "none", stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, g);
      el("rect", { x: -22, y: -20, width: 34, height: 42, rx: 7, fill: SKY, stroke: INK, "stroke-width": 3.5 }, g);
    },
    "3D text"(g) { // the letters 3D, extruded
      txt(g, 3, 15, "3D", { "font-size": 38, "font-weight": 700, "text-anchor": "middle", fill: LIL, stroke: INK, "stroke-width": 2 });
      txt(g, -1, 11, "3D", { "font-size": 38, "font-weight": 700, "text-anchor": "middle", fill: YEL, stroke: INK, "stroke-width": 2 });
    },
    enclosures(g) { // a box
      el("polygon", { points: "-22,-11 0,0 0,24 -22,13", fill: LIL, stroke: INK, "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
      el("polygon", { points: "0,0 22,-11 22,13 0,24", fill: SKY, stroke: INK, "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
      el("polygon", { points: "0,-22 22,-11 0,0 -22,-11", fill: YEL, stroke: INK, "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
    },
    gears(g) { // a gear
      const a = [];
      for (let i = 0; i < 32; i++) { const t = (i / 32) * Math.PI * 2, r = i % 4 < 2 ? 25 : 18; a.push([r * Math.cos(t), r * Math.sin(t)]); }
      el("polygon", { points: pts(a), fill: LIL, stroke: INK, "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
      el("circle", { r: 7, fill: "#fff", stroke: INK, "stroke-width": 3.5 }, g);
    },
    video(g) { // a small film strip
      el("rect", { x: -26, y: -18, width: 52, height: 36, rx: 5, fill: BLUE, stroke: INK, "stroke-width": 3.5 }, g);
      [-17, -6, 5, 16].forEach((x) => { el("rect", { x: x - 3, y: -14, width: 6, height: 6, rx: 1.5, fill: "#fff" }, g); el("rect", { x: x - 3, y: 8, width: 6, height: 6, rx: 1.5, fill: "#fff" }, g); });
    },
  };
  SC.objects = {
    dur: 5.2,
    build(svg, api) {
      const badge = pill(svg, "CPU only", YEL, 44, { "font-weight": 700 });
      const TRAYS = [
        { x: 70, fill: MINT, back: "#E8F9F0", label: "Objects", items: ["parts", "props", "3D text", "enclosures", "gears"] },
        { x: 840, fill: LIL, back: "#F0EAFB", label: "Not this tool", items: ["animation", "characters", "video", "voice"] },
      ];
      const TW = 690, TOP = 300, FLOOR = 952, JX = [-40, 34, -14, 42, -30], JR = [-3, 2.5, -1.5, 3, -2];
      const order = [];
      const trays = TRAYS.map((T, ti) => {
        const g = el("g", {}, svg), cx = T.x + TW / 2;
        ring(g, T.x - 30, TOP - 20, TW + 60, 1100 - TOP + 40, 44);
        el("rect", { x: T.x, y: TOP, width: TW, height: 1000 - TOP, rx: 34, fill: T.back, stroke: INK, "stroke-width": 4 }, g);
        el("path", { d: `M${T.x + 40} ${TOP + 40} L${T.x + 4} 960 M${T.x + TW - 40} ${TOP + 40} L${T.x + TW - 4} 960`, stroke: INK, "stroke-width": 3, "stroke-opacity": 0.25 }, g);
        const chipLayer = el("g", {}, g);
        const chips = T.items.map((s, j) => {
          const c = el("g", {}, chipLayer), bg = el("rect", { fill: "#fff", stroke: INK, "stroke-width": 4 }, c);
          const icon = ICON[s] || null, lbl = txt(c, 0, 14, s, { "font-size": 42, "text-anchor": "middle" });
          const lw = lbl.getComputedTextLength() || s.length * 22, iw = icon ? 74 : 0, w = Math.ceil(lw + iw + 80), h = 90;
          bg.setAttribute("x", -w / 2); bg.setAttribute("y", -h / 2); bg.setAttribute("width", w); bg.setAttribute("height", h); bg.setAttribute("rx", h / 2);
          lbl.setAttribute("x", iw / 2);
          if (icon) { const ig = el("g", { transform: `translate(${-w / 2 + 62} 0)` }, c); icon(ig); }
          const ch = { g: c, x: cx + JX[j], y: FLOOR - 50 - j * 104, r: JR[j] * (ti ? -1 : 1), ti, j };
          order.push(ch);
          return ch;
        });
        el("rect", { x: T.x - 14, y: 960, width: TW + 28, height: 120, rx: 30, fill: T.fill, stroke: INK, "stroke-width": 4 }, g);
        txt(g, cx, 1036, T.label, { "font-size": 48, "font-weight": 700, "text-anchor": "middle" });
        return { g, cx, chips, rep: null };
      });
      order.sort((a, b) => a.j - b.j || a.ti - b.ti);
      order.forEach((c, i) => { c.d = 0.7 + i * 0.42; });
      trays.forEach((tr, ti) => button(tr.g, `Shake the ${TRAYS[ti].label} tray`, () => { tr.rep = api.now(); api.kick(0.4 + tr.chips.length * 0.3 + 0.8); }));
      return (t, now) => {
        const g = ob(seg(t, 0.15, 0.6));
        tf(badge, 800, 132 - 24 * (1 - g), 0.6 + 0.4 * g); badge.setAttribute("opacity", seg(t, 0.15, 0.3));
        trays.forEach((tr, ti) => {
          const e = oc(seg(t, ti * 0.12, 0.5 + ti * 0.12));
          let rot = 0;
          const lt = tr.rep === null ? null : now - tr.rep;
          if (lt !== null && lt < 0.6) rot = Math.sin(lt * 42) * 2.4 * (1 - lt / 0.6);
          tr.g.setAttribute("transform", `translate(0 ${40 * (1 - e)}) rotate(${rot} ${tr.cx} 1000)`); tr.g.setAttribute("opacity", e);
          tr.chips.forEach((c) => {
            let a, o;
            if (lt !== null && lt < 0.5 + tr.chips.length * 0.3 + 0.7) { const d = 0.4 + c.j * 0.3; a = seg(lt, d, d + 0.6); o = seg(lt, d, d + 0.08); }
            else { a = seg(t, c.d, c.d + 0.6); o = seg(t, c.d, c.d + 0.08); }
            tf(c.g, c.x, c.y - 640 * (1 - bounce(a)), 1, c.r * bounce(a)); c.g.setAttribute("opacity", o);
          });
        });
      };
    },
  };

  /* ---- 4. how an agent in Munder Difflin uses it: three steps, a dot runs the dashed path ---- */
  SC.flow = {
    dur: 6.8,
    build(svg, api) {
      txt(svg, 1550, 128, "Illustration of the flow, not the app", { "font-size": 36, "font-weight": 600, "text-anchor": "end" });
      const world = el("g", { transform: "translate(0 56)" }, svg);
      const path = el("path", { d: "M265 850 C265 1010 800 1010 800 850 C800 1010 1335 1010 1335 850", fill: "none", stroke: INK, "stroke-width": 5, "stroke-dasharray": "16 16", "stroke-linecap": "round" }, world);
      const PL = path.getTotalLength ? path.getTotalLength() : 1;
      const all = el("g", {}, world);
      ring(all, 30, 196, 1540, 680, 50);
      el("rect", { x: 30, y: 196, width: 1540, height: 680, fill: "#fff", "fill-opacity": 0 }, all);
      const CARDS = [[50, 430], [540, 520], [1120, 430]], CY = 250, CH = 600;
      const cards = CARDS.map(([x, w], i) => {
        const g = el("g", {}, all);
        const bg = el("rect", { x, y: CY, width: w, height: CH, rx: 34, fill: "#fff", stroke: INK, "stroke-width": 4 }, g);
        const body = el("g", {}, g);
        const num = el("g", {}, g);
        el("circle", { r: 36, fill: YEL, stroke: INK, "stroke-width": 4 }, num);
        txt(num, 0, 14, String(i + 1), { "font-size": 40, "font-weight": 700, "text-anchor": "middle" });
        return { g, bg, body, num, x, w, cx: x + w / 2 };
      });
      { // step 1: the skills folder with SKILL.md inside
        const b = cards[0].body, cx = cards[0].cx;
        el("path", { d: `M${cx - 160} 640 V408 Q${cx - 160} 392 ${cx - 144} 392 H${cx - 60} L${cx - 36} 418 H${cx + 144} Q${cx + 160} 418 ${cx + 160} 434 V640 Z`, fill: "#9FCDF2", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, b);
        el("path", { d: `M${cx - 124} 560 V364 H${cx + 96} L${cx + 124} 392 V560 Z`, fill: "#fff", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, b);
        el("path", { d: `M${cx + 96} 364 V392 H${cx + 124}`, fill: "none", stroke: INK, "stroke-width": 3.5, "stroke-linejoin": "round" }, b);
        mono(b, cx, 436, "SKILL.md", 36, { "text-anchor": "middle" });
        [cx - 90, cx - 90].forEach((x, j) => el("rect", { x, y: 456 + j * 22, width: j ? 120 : 180, height: 9, rx: 4.5, fill: j ? LIL : SKY }, b));
        el("path", { d: `M${cx - 172} 496 H${cx + 172} L${cx + 156} 680 Q${cx + 155} 692 ${cx + 142} 692 H${cx - 142} Q${cx - 155} 692 ${cx - 156} 680 Z`, fill: SKY, stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, b);
        txt(b, cx, 778, "skills folder", { "font-size": 42, "font-weight": 700, "text-anchor": "middle" });
      }
      let inst;
      { // step 2: the Capabilities panel, Installed holds sculta
        const b = cards[1].body, x = 580, w = 440;
        txt(b, x, 336, "Capabilities", { "font-size": 44, "font-weight": 700 });
        el("path", { d: `M${x} 370 H${x + w}`, stroke: INK, "stroke-width": 3, "stroke-opacity": 0.3 }, b);
        const tab = (y, s) => { el("rect", { x, y, width: w, height: 72, rx: 36, fill: "#fff", stroke: INK, "stroke-width": 3.5 }, b); txt(b, x + 34, y + 49, s, { "font-size": 38, "font-weight": 500 }); };
        tab(396, "Marketplace");
        inst = el("g", {}, b);
        el("rect", { x, y: 492, width: w, height: 208, rx: 36, fill: YEL, stroke: INK, "stroke-width": 4 }, inst);
        txt(inst, x + 34, 544, "Installed", { "font-size": 38, "font-weight": 700 });
        el("rect", { x: x + 22, y: 572, width: w - 44, height: 104, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 3.5 }, inst);
        mono(inst, x + 50, 637, "sculta", 40);
        const chip = pill(inst, "skill", MINT, 34, { "font-family": MONO });
        tf(chip, x + w - 40 - chip.w / 2, 624);
        tab(720, "Who has what");
      }
      const files = [];
      { // step 3: an agent card, two files come out
        const b = cards[2].body, cx = cards[2].cx;
        el("rect", { x: cx - 175, y: 330, width: 350, height: 150, rx: 36, fill: "#fff", stroke: INK, "stroke-width": 4 }, b);
        el("rect", { x: cx - 145, y: 375, width: 60, height: 60, rx: 14, fill: BLUE, stroke: INK, "stroke-width": 3.5 }, b);
        txt(b, cx - 60, 420, "an agent", { "font-size": 44, "font-weight": 700 });
        ["lamp.glb", "lamp.png"].forEach((s, j) => {
          const g = el("g", {}, b);
          const lbl = mono(g, 26, 13, s, 38, { "text-anchor": "middle" });
          const w = Math.ceil((lbl.getComputedTextLength() || 182) + 130);
          const bg = el("rect", { x: -w / 2, y: -46, width: w, height: 92, rx: 46, fill: j ? MINT : SKY, stroke: INK, "stroke-width": 4 }, g);
          g.insertBefore(bg, lbl);
          const fx = -w / 2 + 40;
          el("path", { d: `M${fx} -22 H${fx + 24} L${fx + 34} -12 V22 H${fx} Z`, fill: "#fff", stroke: INK, "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
          files.push({ g, x: cx, y: 590 + j * 124 });
        });
      }
      const dot = el("circle", { r: 22, fill: YEL, stroke: INK, "stroke-width": 4 }, world);
      let man = null, Ls = [0, 0, 0], F = 0, dl = 0, last = null;
      button(all, "Step through the flow", () => { man = man === null ? 0 : (man + 1) % 4; api.kick(1.6); });
      const auto = (t) => ({ L: [seg(t, 0.9, 1.2), seg(t, 3.2, 3.5), seg(t, 5.6, 5.9)], F: seg(t, 5.8, 6.5), d: PL * (0.5 * io(seg(t, 1.2, 3.2)) + 0.5 * io(seg(t, 3.6, 5.6))) });
      return (t, now) => {
        const dt = last === null ? 0 : cl(now - last, 0, 0.1); last = now;
        const A = auto(t);
        if (man === null) { Ls = A.L; F = A.F; dl = A.d; }
        else {
          const k = Math.min(1, dt * 9);
          Ls = Ls.map((v, i) => v + ((man === 3 || man === i ? 1 : 0) - v) * k);
          F += ((man >= 2 ? 1 : 0) - F) * k;
          dl += ([0, 0.5, 1, 1][man] * PL - dl) * Math.min(1, dt * 6);
        }
        path.setAttribute("opacity", oc(seg(t, 0.5, 1)));
        cards.forEach((c, i) => {
          const e = oc(seg(t, i * 0.12, 0.6 + i * 0.12)), L = Ls[i];
          tf(c.g, 0, 36 * (1 - e)); c.g.setAttribute("opacity", e);
          c.bg.setAttribute("fill", mix("#FFFFFF", "#FFF4D4", L));
          c.body.setAttribute("opacity", 0.32 + 0.68 * L);
          tf(c.num, c.x + 46, CY, 0.8 + 0.2 * ob(L));
        });
        const ip = ob(Ls[1]);
        inst.setAttribute("transform", `translate(800 596) scale(${0.94 + 0.06 * ip}) translate(-800 -596)`);
        files.forEach((f, j) => { const a = ob(seg(F, j * 0.3, 0.7 + j * 0.3)); tf(f.g, f.x, lerp(405, f.y, a), 0.4 + 0.6 * a); f.g.setAttribute("opacity", cl(a * 3)); });
        if (path.getPointAtLength) { const p = path.getPointAtLength(cl(dl, 0, PL)); dot.setAttribute("cx", p.x); dot.setAttribute("cy", p.y); }
        dot.setAttribute("opacity", seg(t, 0.8, 1));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 1600, h: 900, dur: 2.4,
    build(svg, api) {
      const tag = pill(svg, "Explainer", YEL, 38, { "font-weight": 700 });
      const fit = (n, max, size) => { const w = n.getComputedTextLength(); if (w > max) n.setAttribute("font-size", Math.floor((size * max) / w)); };
      const title = txt(svg, 100, 350, "What is Sculta?", { "font-size": 112, "font-weight": 700 }); fit(title, 840, 112);
      const sub = txt(svg, 104, 440, "The text to 3D tool AI agents use", { "font-size": 48, "font-weight": 500, fill: MUTE }); fit(sub, 840, 48);
      const chk = mono(svg, 104, 516, "Now MIT. Checked 29 Dec 2026", 34, { "font-weight": 400, fill: CAP });
      const CX = 1250, CY = 520, S = 112, PITCH = 0.82, YAW = -0.62;
      const stage = el("g", {}, svg);
      disc(stage, CX, CY, S, PITCH, 2.6, 26);
      const P = projector({ yaw: YAW, pitch: PITCH, cx: CX, cy: CY, S });
      el("polygon", { points: pts([P(-PW - 0.08, 0, -PD - 0.08), P(PW + 0.08, 0, -PD - 0.08), P(PW + 0.08, 0, PD + 0.08), P(-PW - 0.08, 0, PD + 0.08)]), fill: SHADOW }, stage);
      const pl = plate(stage, SHADOW);
      const chips = [["GLB", SKY], ["PNG", MINT]].map(([s, f], i) => { const c = pill(svg, s, f, 36, { "font-family": MONO }); c.x = CX + (i ? 100 : -100); return c; });
      const rise = (n, a, dy = 24) => { n.setAttribute("transform", `translate(0 ${dy * (1 - oc(a))})`); n.setAttribute("opacity", cl(a * 2)); };
      return (t) => {
        const p = ob(seg(t, 0.1, 0.6));
        tf(tag, 100 + tag.w / 2, 190, 0.6 + 0.4 * p); tag.setAttribute("opacity", seg(t, 0.1, 0.25));
        rise(title, seg(t, 0.2, 0.75)); rise(sub, seg(t, 0.3, 0.85)); rise(chk, seg(t, 0.4, 0.95));
        const d = seg(t, 0.5, 1.3);
        stage.setAttribute("opacity", cl(d * 3));
        pl.draw({ yaw: YAW, pitch: PITCH, cx: CX, cy: CY - S * PT * Math.cos(PITCH) - S * 0.22 * Math.cos(PITCH) - 160 * (1 - bounce(d)), S });
        chips.forEach((c, i) => { const a = ob(seg(t, 1.4 + i * 0.15, 1.8 + i * 0.15)); tf(c, c.x, 826 + 20 * (1 - a), 0.5 + 0.5 * a); c.setAttribute("opacity", seg(t, 1.4 + i * 0.15, 1.5 + i * 0.15)); });
      };
    },
  };

  /* ---- player: plays once in view and rests on the final frame; a tap clears and replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wall = () => performance.now() / 1000;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 1600, H = sc.h || 1200, END = sc.dur;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let head = calm ? END : 0, t0 = 0, run = false, want = !calm, seen = false, raf = 0, until = 0, clr = null;
    const pos = () => (run ? Math.min(END, head + wall() - t0) : head);
    const go = (s) => { head = s; t0 = wall(); run = true; want = true; };
    let draw = () => {};
    const frame = () => {
      const now = wall();
      if (clr) { const k = (now - clr.at) / clr.len; if (k < 1) { draw(clr.t, now, Math.max(k, 0.0001)); return true; } go(clr.from); clr = null; }
      const t = pos();
      if (run && t >= END) { head = END; run = false; want = false; }
      draw(t, now, 0);
      return run || now < until || (!!sc.live && !calm);
    };
    const tick = () => { cancelAnimationFrame(raf); if (frame() && seen) raf = requestAnimationFrame(tick); };
    const api = {
      now: wall,
      still: frozen || calm,
      clearing: () => !!clr,
      replay: (from, len) => { if (clr) return; const t = pos(); run = false; head = t; clr = { at: wall(), len, t, from }; tick(); },
      kick: (s) => { until = Math.max(until, wall() + s); tick(); },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? END : fixed, 0, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (want && !run && !clr) go(head); tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { if (run) { head = pos(); run = false; } cancelAnimationFrame(raf); }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("pointerdown", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 40px "Space Grotesk"'), document.fonts.load('500 40px "Space Grotesk"'), document.fonts.load('600 38px "JetBrains Mono"'), document.fonts.load('400 34px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
