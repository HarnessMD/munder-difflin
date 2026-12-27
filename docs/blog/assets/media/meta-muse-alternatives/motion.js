/* Bright coded scenes for "Meta Muse alternatives". Vanilla JS, no library.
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
  const strip = (svg, y, w = 680) => {
    el("rect", { x: (800 - w) / 2, y, width: w, height: 48, rx: 24, fill: SOFT }, svg);
    return txt(svg, 400, y + 31, "", { "text-anchor": "middle", "font-size": 20, "font-weight": 500 });
  };

  /* ---- a compass face drawn around 0,0; returns the needle group ---- */
  const compass = (g, r) => {
    el("circle", { r: r + 14, fill: SKY, stroke: INK, "stroke-width": 3 }, g);
    el("circle", { r, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
    for (let i = 0; i < 24; i++) {
      const a = (i * 15 * Math.PI) / 180, l = i % 6 === 0 ? 16 : 8;
      el("path", { d: `M${Math.sin(a) * (r - 6)} ${-Math.cos(a) * (r - 6)} L${Math.sin(a) * (r - 6 - l)} ${-Math.cos(a) * (r - 6 - l)}`, stroke: INK, "stroke-width": i % 6 === 0 ? 3 : 2, "stroke-linecap": "round" }, g);
    }
    const n = el("g", {}, g), L = r - 26, w = r * 0.16;
    el("path", { d: `M0 ${-L} L${w} 0 L${-w} 0 Z`, fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, n);
    el("path", { d: `M0 ${L * 0.72} L${w} 0 L${-w} 0 Z`, fill: "#fff", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, n);
    el("circle", { r: w * 0.75, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
    return n;
  };

  const SC = {};

  /* ---- 1. a globe turns, opens into a flat map, then five launch pins drop ---- */
  SC.globe = {
    dur: 10.8, still: 10.2,
    build(svg, api) {
      /* land as rough [longitude, latitude] outlines */
      const LAND = [
        [[-166, 62], [-157, 71], [-128, 70], [-108, 73], [-84, 73], [-80, 64], [-94, 60], [-88, 55], [-79, 51], [-77, 62], [-64, 60], [-54, 50], [-66, 44], [-75, 36], [-81, 31], [-80, 24], [-85, 30], [-96, 29], [-97, 21], [-91, 18], [-87, 21], [-87, 15], [-82, 8], [-78, 8], [-88, 12], [-105, 19], [-112, 27], [-118, 33], [-125, 42], [-125, 50], [-136, 58], [-150, 60], [-162, 55]],
        [[-72, 77], [-55, 82], [-28, 83], [-18, 75], [-26, 68], [-43, 59], [-53, 66], [-58, 75]],
        [[-79, 8], [-72, 12], [-60, 9], [-50, 1], [-34, -6], [-39, -17], [-48, -27], [-58, -37], [-65, -43], [-68, -55], [-75, -50], [-72, -34], [-70, -18], [-82, -5]],
        [[-18, 15], [-11, 30], [-5, 36], [10, 38], [20, 32], [33, 31], [37, 20], [43, 11], [52, 12], [42, -2], [41, -14], [34, -25], [27, -35], [17, -35], [12, -17], [9, -1], [8, 5], [-9, 4]],
        [[43, -17], [50, -11], [48, -26], [43, -25]],
        [[-10, 36], [-10, 44], [-1, 44], [-5, 48], [3, 51], [8, 55], [4, 60], [13, 67], [25, 72], [42, 67], [56, 69], [70, 74], [102, 78], [130, 72], [160, 70], [180, 68], [178, 63], [164, 60], [157, 50], [152, 59], [136, 54], [141, 47], [130, 42], [129, 34], [124, 39], [118, 39], [122, 31], [116, 22], [107, 20], [110, 11], [104, 9], [100, 14], [104, 1], [98, 8], [95, 17], [90, 22], [85, 20], [80, 14], [78, 6], [73, 17], [67, 24], [57, 26], [50, 30], [52, 24], [60, 22], [52, 15], [43, 12], [38, 22], [35, 30], [36, 36], [27, 36], [23, 36], [19, 41], [14, 45], [17, 39], [10, 44], [3, 43], [-1, 37]],
        [[-6, 49], [2, 51], [0, 54], [-2, 59], [-7, 58], [-4, 54]], [[-11, 51], [-6, 52], [-6, 56], [-10, 54]], [[-25, 64], [-18, 67], [-12, 65], [-19, 62]],
        [[129, 31], [137, 33], [142, 36], [143, 41], [147, 44], [141, 46], [139, 38], [132, 36]],
        [[95, 6], [100, 3], [107, -6], [101, -3]], [[108, 1], [117, 8], [119, 1], [115, -5], [110, -4]], [[105, -6], [115, -7], [116, -9], [106, -9]], [[130, 0], [141, -2], [152, -10], [142, -10], [133, -5]], [[120, 19], [124, 14], [127, 7], [121, 8], [119, 14]],
        [[112, -22], [122, -16], [130, -11], [136, -11], [140, -18], [142, -10], [147, -19], [154, -26], [150, -38], [140, -39], [131, -32], [115, -36]],
        [[172, -33], [180, -38], [172, -45], [165, -47], [171, -41]],
      ].map((q) => { const xs = q.map((p) => p[0]); return { q, c: (Math.min(...xs) + Math.max(...xs)) / 2 }; });
      const D = Math.PI / 180, C = [400, 300], wrap = (x) => ((((x + 180) % 360) + 360) % 360) - 180;
      /* a = 1 is a round globe, smaller a opens it out; lon is counted from the middle of the picture */
      let a = 1, S = 185, mid = 0, L = 90;
      const xy = (lon, lat) => { const l = cl(lon, -L, L) * a * D, f = lat * a * D; return [C[0] + (S * Math.sin(l) * Math.cos(f)) / a, C[1] - (S * Math.sin(f)) / a]; };
      const n1 = (v) => v.toFixed(1), pt = (p) => `${n1(p[0])} ${n1(p[1])}`;
      /* a soft closed line: corners become curves, as on the other scenes */
      const soft = (P) => { const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; let d = `M${pt(m(P[P.length - 1], P[0]))}`; P.forEach((p, i) => { d += ` Q${pt(p)} ${pt(m(p, P[(i + 1) % P.length]))}`; }); return d + "Z"; };
      const edge = () => { const A = [], B = []; for (let f = -90; f <= 90; f += 6) { A.push(pt(xy(L, f))); B.unshift(pt(xy(-L, f))); } return `M${A.join(" L")} L${B.join(" L")} Z`; };
      const clip = el("path", {}, el("clipPath", { id: "mg-globe-clip" }, el("defs", {}, svg)));
      const sea = el("path", { fill: SKY }, svg), sph = el("g", { "clip-path": "url(#mg-globe-clip)" }, svg);
      const grid = el("path", { fill: "none", stroke: "#fff", "stroke-width": 2.5, "stroke-opacity": 0.8 }, sph);
      const land = el("path", { fill: MINT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, sph);
      const rim = el("path", { fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, svg);
      const MID = 10, set = (t) => {
        const k = io(seg(t, 2, 3.1)); a = 1 - 0.6 * k; S = 185 - 46 * k; L = Math.min(180, 90 / a); mid = MID + 140 * (1 - io(seg(t, 0, 2.9)));
        const e = edge(); [clip, sea, rim].forEach((n) => n.setAttribute("d", e));
        let g = `M${pt(xy(-L, 0))} L${pt(xy(L, 0))}`; for (let m = -180; m < 180; m += 60) { const l = wrap(m + 20 - mid); if (Math.abs(l) < L) { g += " M"; for (let f = -90; f <= 90; f += 10) g += (f > -90 ? " L" : "") + pt(xy(l, f)); } } grid.setAttribute("d", g);
        land.setAttribute("d", LAND.map(({ q, c }) => [-360, 0, 360].map((o) => { const w = wrap(c - mid) + o, X = q.map((p) => p[0] - c + w); return Math.max(...X) <= -L || Math.min(...X) >= L ? "" : soft(q.map((p, i) => xy(X[i], p[1]))); }).join("")).join(""));
      };
      set(9); const at = (lon, lat) => xy(lon - MID, lat);
      const dash = (p, d) => el("path", { d, stroke: INK, "stroke-width": 2, "stroke-dasharray": "3 6", "stroke-linecap": "round", fill: "none" }, p);
      /* places on Meta's market list that have no pin of their own */
      const dots = [[-71, 53], [-102, 24], [-50, -11], [-18, 65], [46, 23], [104, 2], [121, 24], [127, 37], [139, 37], [174, -41]].map(([o, f]) => { const [x, y] = at(o, f), g = el("g", {}, svg); el("circle", { r: 6.5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g); return { g, x, y }; });
      const P = [
        { name: "US", date: "8 Sep", col: YEL, at: [-98, 39], card: [44, 14, 118] },
        { name: "Australia", date: "17 Nov", col: LIL, at: [134, -26], card: [606, 516, 154], low: 1 },
        { name: "UK", date: "23 Nov", col: BLUE, at: [-2, 53], card: [228, 14, 118] },
        { name: "EU", date: "7 Dec", col: YEL, at: [21, 46], card: [400, 14, 118] },
        { name: "India", date: "15 Dec", col: LIL, at: [79, 21], card: [590, 14, 118] },
      ].map((p, i) => {
        const [x, y] = at(...p.at), [cx, cy, cw] = p.card, ch = 72, g = el("g", {}, svg);
        const shadow = el("ellipse", { cx: x, cy: y, rx: 12, ry: 4, fill: INK, "fill-opacity": 0.25 }, g);
        const lead = dash(g, p.low ? `M${x} ${y + 8} L${cx + cw / 2} ${cy}` : `M${x} ${y - 50} L${cx + cw / 2} ${cy + ch}`), card = el("g", {}, g);
        el("rect", { x: cx, y: cy, width: cw, height: ch, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 3 }, card);
        txt(card, cx + 18, cy + 32, p.name, { "font-size": 26, "font-weight": 700 }); txt(card, cx + 18, cy + 58, p.date, { "font-family": MONO, "font-size": 20, "font-weight": 500 });
        const pin = el("g", {}, g);
        el("path", { d: "M0 0 C-6 -10 -16 -20 -16 -32 A16 16 0 1 1 16 -32 C16 -20 6 -10 0 0 Z", fill: p.col, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, pin);
        el("circle", { cx: 0, cy: -32, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, pin);
        return { pin, shadow, lead, card, x, y, d: 3.2 + i * 0.8 };
      });
      const tag = (s, x, y, w, fill, from) => { const g = el("g", {}, svg); dash(g, `M${from[0]} ${from[1]} L${x} ${y}`); el("rect", { x: x - w / 2, y, width: w, height: 48, rx: 24, fill, stroke: INK, "stroke-width": 3 }, g); txt(g, x, y + 32, s, { "text-anchor": "middle", "font-size": 24, "font-weight": 700 }); return g; };
      const br = at(-50, -11), af = at(24, -8), more = tag("and more", 122, 528, 156, "#fff", [br[0] - 6, br[1] + 9]), rest = tag("not everywhere yet", 400, 528, 270, SOFT, af);
      const hit = el("g", {}, svg); el("rect", { width: 800, height: 600, fill: "#fff", "fill-opacity": 0 }, hit); el("rect", { x: 5, y: 5, width: 790, height: 590, rx: 14, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", class: "mg-ring" }, hit);
      button(hit, "Play the animation again", () => api.seek(0));
      return (t) => {
        set(t);
        P.forEach((p) => { const k = seg(t, p.d, p.d + 0.5), c = oc(seg(t, p.d + 0.3, p.d + 0.7)); tf(p.pin, p.x, p.y - 140 * (1 - ob(k))); p.pin.setAttribute("opacity", k > 0 ? 1 : 0); p.shadow.setAttribute("opacity", k); p.lead.setAttribute("opacity", c); p.card.setAttribute("opacity", c); p.card.setAttribute("transform", `translate(0 ${12 * (1 - c)})`); });
        dots.forEach((d, i) => { const k = seg(t, 7.3 + i * 0.07, 7.6 + i * 0.07); tf(d.g, d.x, d.y, Math.max(0.01, ob(k))); d.g.setAttribute("opacity", k > 0 ? 1 : 0); });
        more.setAttribute("opacity", oc(seg(t, 7.9, 8.3))); rest.setAttribute("opacity", oc(seg(t, 8.7, 9.1)));
      };
    },
  };

  /* ---- 2. one training switch, On then Off ---- */
  SC.sliders = {
    dur: 9, still: 8.6,
    build(svg, api) {
      const panel = el("g", {}, svg);
      el("rect", { x: 60, y: 60, width: 680, height: 400, rx: 28, fill: "#fff", stroke: INK, "stroke-width": 3 }, panel);
      txt(panel, 104, 140, "Muse", { "font-size": 46, "font-weight": 700 });
      const crumb = txt(panel, 104, 192, "", { "font-size": 24, "font-weight": 500, fill: MUTE });
      el("path", { d: "M104 230 H696", stroke: SOFT, "stroke-width": 4, "stroke-linecap": "round" }, panel);
      el("rect", { x: 92, y: 262, width: 616, height: 160, rx: 22, fill: SOFT }, panel);
      txt(panel, 128, 330, "Use my interactions", { "font-size": 30, "font-weight": 600 });
      txt(panel, 128, 370, "to improve models", { "font-size": 30, "font-weight": 600 });
      const sw = el("g", {}, panel);
      el("rect", { x: 546, y: 288, width: 136, height: 88, rx: 44, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", class: "mg-ring" }, sw);
      const track = el("rect", { x: 556, y: 298, width: 116, height: 68, rx: 34, stroke: INK, "stroke-width": 3 }, sw);
      const pulse = el("circle", { r: 28, fill: "none", stroke: SKY, "stroke-width": 4 }, sw);
      const knob = el("circle", { r: 25, cy: 332, fill: "#fff", stroke: INK, "stroke-width": 3 }, sw);
      const word = txt(sw, 614, 405, "", { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
      sw.setAttribute("role", "switch");
      const LINE = "Settings, Data controls";
      let user = null, last = 0;
      button(sw, "Use my interactions to improve models", () => { user = !(cur > 0.5); api.seek(5.4); });
      sw.setAttribute("role", "switch");
      el("rect", { x: 100, y: 500, width: 600, height: 48, rx: 24, fill: SOFT }, svg);
      txt(svg, 400, 531, "Tapping the switch turns it back on or off", { "text-anchor": "middle", "font-size": 20, "font-weight": 500 });
      let cur = 1;
      return (t) => {
        if (t < last) user = null; last = t;
        const p = ob(seg(t, 0, 0.7));
        panel.setAttribute("transform", `translate(400 260) scale(${0.85 + 0.15 * p}) translate(-400 -260)`); panel.setAttribute("opacity", seg(t, 0, 0.3));
        crumb.textContent = LINE.slice(0, Math.round(LINE.length * seg(t, 2.4, 3.6)));
        const slide = io(seg(t, 4.3, 5.0));
        cur = user == null ? 1 - slide : user ? 1 : 0;
        const kx = 590 + 48 * cur;
        knob.setAttribute("cx", kx);
        track.setAttribute("fill", cur > 0.5 ? BLUE : "#fff");
        word.textContent = cur > 0.5 ? "On" : "Off";
        sw.setAttribute("aria-checked", cur > 0.5 ? "true" : "false");
        const q = user == null ? seg(t, 5.0, 5.8) : 0;
        pulse.setAttribute("cx", kx); pulse.setAttribute("cy", 332);
        pulse.setAttribute("r", 26 + 30 * oc(q)); pulse.setAttribute("stroke-opacity", q > 0 && q < 1 ? 1 - q : 0);
      };
    },
  };

  /* ---- 3. a compass needle points at three reasons to leave ---- */
  SC.compass = {
    dur: 10, still: 9.6,
    build(svg, api) {
      const C = [400, 268];
      el("rect", { x: 24, y: 22, width: 752, height: 380, rx: 28, fill: "#fff", stroke: INK, "stroke-width": 3 }, svg);
      const D = [
        { label: "Not in my country", at: [152, 112], w: 232, col: YEL, pick: ["OpenClaw and", "Hermes Agent"] },
        { label: "Keep my data", at: [400, 72], w: 184, col: MINT, pick: ["Open source picks"] },
        { label: "Agents for work", at: [648, 112], w: 212, col: LIL, pick: ["Claude Cowork", "and Munder Difflin"] },
      ];
      D.forEach((d) => { d.ang = (Math.atan2(d.at[0] - C[0], C[1] - d.at[1]) * 180) / Math.PI; });
      const g = el("g", {}, svg); tf(g, C[0], C[1]);
      const needle = compass(g, 104);
      const chips = D.map((d, i) => {
        const b = el("g", {}, svg), [x, y] = d.at;
        el("rect", { x: x - d.w / 2 - 6, y: y - 30, width: d.w + 12, height: 60, rx: 30, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", class: "mg-ring" }, b);
        const face = el("rect", { x: x - d.w / 2, y: y - 24, width: d.w, height: 48, rx: 24, fill: "#fff", stroke: INK, "stroke-width": 3 }, b);
        txt(b, x, y + 8, d.label, { "text-anchor": "middle", "font-size": 22, "font-weight": 700 });
        button(b, `${d.label}: ${d.pick.join(" ")}`, () => { pick = i; from = angle; pickAt = api.now(); api.seek(6.6); });
        const card = el("g", {}, svg), cx = x;
        el("rect", { x: cx - 115, y: 424, width: 230, height: 96, rx: 18, fill: "#fff", stroke: INK, "stroke-width": 3 }, card);
        el("circle", { cx: cx - 96, cy: 444, r: 7, fill: d.col, stroke: INK, "stroke-width": 2 }, card);
        d.pick.forEach((s, j) => txt(card, cx, (d.pick.length === 1 ? 480 : 466) + j * 30, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 18, "font-weight": 700 }));
        return { face, card };
      });
      el("rect", { x: 140, y: 540, width: 520, height: 44, rx: 22, fill: SOFT }, svg);
      txt(svg, 400, 569, "Tapping a direction points the needle there", { "text-anchor": "middle", "font-size": 19, "font-weight": 500 });
      let pick = -1, from = 0, pickAt = 0, angle = 0, last = 0;
      const swings = [[0, 1.6, -330, D[0].ang], [3.0, 3.9, D[0].ang, D[1].ang], [5.2, 6.1, D[1].ang, D[2].ang]];
      return (t, now) => {
        if (t < last) pick = -1; last = t;
        if (pick >= 0) angle = from + (D[pick].ang - from) * ob(seg(now - pickAt, 0, 0.7));
        else { angle = swings[0][2]; swings.forEach(([a, b, f, to]) => { if (t >= a) angle = f + (to - f) * ob(seg(t, a, b)); }); }
        needle.setAttribute("transform", `rotate(${angle})`);
        const at = pick >= 0 ? pick : t >= swings[2][0] + 0.5 ? 2 : t >= swings[1][0] + 0.5 ? 1 : t >= 1.2 ? 0 : -1;
        chips.forEach((c, i) => {
          c.face.setAttribute("fill", i === at ? D[i].col : "#fff");
          const k = oc(seg(t, [1.4, 3.8, 6.0][i], [1.9, 4.3, 6.5][i]));
          c.card.setAttribute("opacity", pick >= 0 ? 1 : k); c.card.setAttribute("transform", `translate(0 ${pick >= 0 ? 0 : 16 * (1 - k)})`);
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 1, still: 0,
    build(svg) {
      el("rect", { x: 64, y: 62, width: 176, height: 44, rx: 22, fill: LIL, stroke: INK, "stroke-width": 2.5 }, svg);
      txt(svg, 152, 91, "Comparisons", { "text-anchor": "middle", "font-size": 20, "font-weight": 700 });
      txt(svg, 64, 210, "Meta Muse", { "font-size": 84, "font-weight": 700 });
      txt(svg, 64, 300, "alternatives", { "font-size": 84, "font-weight": 700 });
      el("path", { d: "M66 328 H520", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      txt(svg, 64, 388, "7 picks, open source and hosted", { "font-size": 30, "font-weight": 500, fill: MUTE });
      txt(svg, 64, 478, "Checked 30 Oct 2026", { "font-family": MONO, "font-size": 18, "font-weight": 500, fill: MUTE });
      const g = el("g", {}, svg); tf(g, 770, 290);
      compass(g, 112).setAttribute("transform", "rotate(38)");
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
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); } };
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
