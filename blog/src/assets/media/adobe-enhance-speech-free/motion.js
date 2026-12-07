/* Bright coded scenes for "How to clean up a noisy recording free with Adobe Enhance Speech". Vanilla JS, no library.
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
  const obs = (x) => { const c = 0.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const lerp = (a, b, k) => a + (b - a) * k;
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const hint = (svg, s) => txt(svg, 756, 50, s, { "text-anchor": "end", "font-size": 18, fill: MUTE, "font-weight": 500 });
  /* a counter for SVG ids, never a random number */
  let NID = 0;
  const uid = (p) => `${p}-${++NID}`;
  /* steady pseudo noise from a sine hash, the same on every load */
  const nz = (i, p = 0) => Math.sin(i * 12.9898 + p) * 0.6 + Math.sin(i * 7.233 + p * 1.9) * 0.4;
  /* a state is a flat object of numbers and number arrays; a tap mid play blends from where it was, so the replay never jumps */
  const mixS = (a, b, k) => { const o = {}; for (const key in b) { const y = b[key], x = a[key]; o[key] = Array.isArray(y) ? y.map((v, i) => lerp(x[i], v, k)) : lerp(x, y, k); } return o; };
  const blend = (S, W) => {
    let snap = null, from = 0, cur = null;
    const f = (t) => { let s = S(t); if (snap) { if (t < from - 0.05 || t > from + W) snap = null; else s = mixS(snap, s, io(seg(t, from, from + W))); } cur = s; return s; };
    f.grab = (t0) => { snap = cur; from = t0; };
    return f;
  };

  /* ---- a scallop seashell drawn around 0,0, hinge at the bottom ---- */
  const SHELL = (() => {
    const H = [0, 55], R = 95, N = 7, A0 = 205, A1 = 335;
    const P = (a, r) => [H[0] + r * Math.cos((a * Math.PI) / 180), H[1] + r * Math.sin((a * Math.PI) / 180)].map((v) => v.toFixed(1)).join(" ");
    let d = `M${H[0]} ${H[1]} L${P(A0, R)}`;
    for (let i = 0; i < N; i++) { const a = A0 + ((A1 - A0) * i) / N, b = A0 + ((A1 - A0) * (i + 1)) / N; d += ` Q${P((a + b) / 2, R + 17)} ${P(b, R)}`; }
    d += " Z";
    let ribs = "";
    for (let i = 1; i < N; i++) { const a = A0 + ((A1 - A0) * i) / N; ribs += `M${P(a, 24)} L${P(a, R - 6)} `; }
    return { d, ribs, ears: "M-30 46 L-10 40 L10 40 L30 46 L26 66 L-26 66 Z" };
  })();
  const shell = (p) => {
    const g = el("g", {}, p);
    el("path", { d: SHELL.ears, fill: LIL, transform: "translate(8 8)" }, g);
    el("path", { d: SHELL.d, fill: LIL, transform: "translate(8 8)" }, g);
    el("path", { d: SHELL.ears, fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("path", { d: SHELL.d, fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("path", { d: SHELL.ribs, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
    return g;
  };

  const SC = {};

  /* ---- 1. a seashell on a page: noise ripples out, shrinks one by one, one blue line is left; time 0 equals the final frame ---- */
  SC.seashell = {
    dur: 9, still: 9,
    build(svg, api) {
      hint(svg, "Tap the shell");
      const PG = { x: 70, y: 84, w: 660, h: 466 };
      el("rect", { x: PG.x + 10, y: PG.y + 10, width: PG.w, height: PG.h, rx: 24, fill: LIL }, svg);
      el("rect", { x: PG.x, y: PG.y, width: PG.w, height: PG.h, rx: 24, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
      const cid = uid("mg-shell-clip"), cp = el("clipPath", { id: cid }, el("defs", {}, svg));
      el("rect", { x: PG.x + 2, y: PG.y + 2, width: PG.w - 4, height: PG.h - 4, rx: 22 }, cp);
      const S0 = [210, 350], O = [S0[0] + 6, S0[1] - 4];
      const RS = [122, 196, 270, 344, 418];
      const wl = el("g", { "clip-path": `url(#${cid})` }, svg);
      const waves = RS.map(() => el("path", { fill: "none", stroke: LIL, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, wl));
      const arcD = (r, amp, ph) => {
        const M = Math.max(14, Math.round((r * 1.4) / 9));
        let d = "";
        for (let j = 0; j <= M; j++) {
          const a = ((-40 + (80 * j) / M) * Math.PI) / 180, e = Math.sin((Math.PI * j) / M);
          const rr = r + (j % 2 ? 1 : -1) * amp * (0.45 + 0.55 * Math.abs(nz(j + r, ph))) * (0.3 + 0.7 * e);
          d += (j ? " L" : "M") + (O[0] + rr * Math.cos(a)).toFixed(1) + " " + (O[1] + rr * Math.sin(a)).toFixed(1);
        }
        return d;
      };
      /* the one clear blue line */
      const LX0 = 316, LX1 = 690, LY = 342;
      let ld = "";
      for (let i = 0; i <= 90; i++) { const u = i / 90; ld += (i ? " L" : "M") + (LX0 + (LX1 - LX0) * u).toFixed(1) + " " + (LY + Math.sin(u * Math.PI * 3) * 13 * Math.sin(u * Math.PI)).toFixed(1); }
      const line = el("path", { d: ld, fill: "none", stroke: BLUE, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 100 }, svg);
      /* the yellow tag on a short string */
      const tag = el("g", {}, svg);
      el("path", { d: `M${S0[0]} ${S0[1] - 116} C${S0[0] - 10} ${S0[1] - 96} ${S0[0] + 10} ${S0[1] - 78} ${S0[0]} ${S0[1] - 58}`, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, tag);
      el("rect", { x: S0[0] - 118 + 6, y: S0[1] - 170 + 6, width: 236, height: 54, rx: 14, fill: LIL }, tag);
      el("rect", { x: S0[0] - 118, y: S0[1] - 170, width: 236, height: 54, rx: 14, fill: YEL, stroke: INK, "stroke-width": 3 }, tag);
      txt(tag, S0[0], S0[1] - 135, "Enhance Speech", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      /* the shell is the button */
      const hit = el("g", {}, svg);
      el("circle", { cx: 0, cy: 4, r: 122, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2, "stroke-dasharray": "3 7" }, hit);
      const sh = shell(hit);
      tf(hit, S0[0], S0[1]);
      const S = (t) => {
        const s = { tag: 0, line: 0, wr: [], wo: [], wa: [], sk: 1, sr: 0 };
        s.tag = t < 4.5 ? 1 - io(seg(t, 0.4, 0.8)) : ob(seg(t, 7.3, 7.9));
        s.line = t < 4 ? 1 - io(seg(t, 0.5, 0.95)) : oc(seg(t, 5.95, 6.9));
        RS.forEach((r, k) => {
          const g = ob(seg(t, 1.0 + k * 0.1, 1.8 + k * 0.1)), q = io(seg(t, 3.6 + (4 - k) * 0.42, 4.2 + (4 - k) * 0.42));
          s.wr.push(r * lerp(0.25, 1, g) * lerp(1, 0.22, q));
          s.wo.push(seg(t, 1.0 + k * 0.1, 1.25 + k * 0.1) * (1 - seg(q, 0.4, 1)));
          s.wa.push(9 * (1 - 0.6 * q));
        });
        s.sk = 1 + 0.06 * Math.sin(Math.PI * seg(t, 0.85, 1.25)) + 0.09 * Math.sin(Math.PI * seg(t, 6.6, 7.15));
        s.sr = 3 * Math.sin(t * 9) * seg(t, 1.0, 1.4) * (1 - seg(t, 5.3, 5.9));
        return s;
      };
      const state = blend(S, 0.45);
      button(hit, "Enhance Speech: tap the shell to send the noisy waves out again", () => { state.grab(0.35); api.seek(0.35); });
      return (t) => {
        const s = state(t);
        waves.forEach((w, k) => { w.setAttribute("d", arcD(s.wr[k], s.wa[k], t * 6 + k)); w.setAttribute("opacity", cl(s.wo[k])); });
        const L = cl(s.line);
        line.setAttribute("stroke-dasharray", `${(L * 100).toFixed(2)} 101`); line.setAttribute("opacity", L > 0.004 ? 1 : 0);
        tag.setAttribute("opacity", cl(s.tag)); tag.setAttribute("transform", `translate(0 ${-30 * (1 - s.tag)})`);
        tf(sh, 0, 0, s.sk, s.sr);
      };
    },
  };

  /* ---- 2. a washing line: a fuzzy wave hangs, slides off, a clean blue line is left; time 0 equals the final frame ---- */
  SC.washingline = {
    dur: 9, still: 9,
    build(svg, api) {
      hint(svg, "Tap the line");
      const XL = 106, XR = 694, Y0 = 222, D0 = 46;
      const ly = (x, D) => { const u = (x - XL) / (XR - XL); return Y0 + 4 * D * u * (1 - u); };
      [90, 678].forEach((x) => {
        el("rect", { x: x + 8, y: 200 + 8, width: 32, height: 304, rx: 12, fill: LIL }, svg);
        el("rect", { x: x - 22 + 8, y: 492 + 8, width: 76, height: 24, rx: 12, fill: LIL }, svg);
      });
      [90, 678].forEach((x) => {
        el("rect", { x, y: 200, width: 32, height: 304, rx: 12, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
        el("rect", { x: x - 22, y: 492, width: 76, height: 24, rx: 12, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
        el("circle", { cx: x + 16, cy: Y0, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, svg);
      });
      const hit = el("g", {}, svg);
      el("rect", { x: 128, y: 176, width: 544, height: 290, rx: 28, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2, "stroke-dasharray": "3 7" }, hit);
      /* the fuzzy lilac wave, behind the line so it hangs from it */
      const wave = el("g", {}, hit);
      const fuzz = el("path", { fill: LIL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, wave);
      const X0 = 150, X1 = 404;
      const fuzzD = (D, ph) => {
        const N = 56, top = [], bot = [];
        for (let i = 0; i <= N; i++) {
          const u = i / N, x = X0 + (X1 - X0) * u, y0 = ly(x, D), c = y0 + 54, env = Math.pow(Math.sin(Math.PI * u), 0.6);
          const a = 3 + 58 * env * (i % 2 ? 1 : 0.6) * (0.6 + 0.4 * Math.abs(nz(i * 1.3, ph)));
          top.push(`${x.toFixed(1)} ${Math.max(c - a, y0 + 6).toFixed(1)}`); bot.unshift(`${x.toFixed(1)} ${(c + a).toFixed(1)}`);
        }
        return `M${top.join(" L")} L${bot.join(" L")} Z`;
      };
      const cleanD = (D, A) => { let d = ""; for (let i = 0; i <= 64; i++) { const u = i / 64, x = X0 + (X1 - X0) * u; d += (i ? " L" : "M") + x.toFixed(1) + " " + (ly(x, D) + 30 - A * Math.cos(2 * Math.PI * 2 * u)).toFixed(1); } return d; };
      const clean = el("path", { fill: "none", stroke: BLUE, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 100 }, hit);
      const rope = [el("path", { fill: "none", stroke: INK, "stroke-width": 12, "stroke-linecap": "round" }, hit), el("path", { fill: "none", stroke: SKY, "stroke-width": 6.5, "stroke-linecap": "round" }, hit)];
      /* three yellow pegs hold mint tags */
      const PX = [470, 552, 634], NAMES = ["wav", "mp3", "m4a"];
      const tags = PX.map((x, i) => {
        const g = el("g", {}, svg), tg = el("g", {}, g);
        el("rect", { x: -34 + 5, y: 12 + 5, width: 68, height: 50, rx: 12, fill: LIL }, tg);
        el("rect", { x: -34, y: 12, width: 68, height: 50, rx: 12, fill: MINT, stroke: INK, "stroke-width": 2.5 }, tg);
        txt(tg, 0, 47, NAMES[i], { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
        const peg = el("g", {}, g);
        el("rect", { x: -8, y: -20, width: 16, height: 46, rx: 5, fill: YEL, stroke: INK, "stroke-width": 2.5 }, peg);
        el("circle", { cx: 0, cy: 2, r: 3.5, fill: "#fff", stroke: INK, "stroke-width": 2 }, peg);
        return { g, tg, x };
      });
      const S = (t) => {
        const s = { tg: [], line: 0, wy: 0, wx: 0, wr: 0, wo: 0, b: 0, A: 22 };
        PX.forEach((_, i) => s.tg.push(t < 4 ? 1 - io(seg(t, 0.4 + i * 0.08, 0.75 + i * 0.08)) : ob(seg(t, 6.9 + i * 0.1, 7.45 + i * 0.1))));
        s.line = t < 4 ? 1 - io(seg(t, 0.5, 0.95)) : oc(seg(t, 5.3, 6.2));
        const drop = ob(seg(t, 1.0, 1.8)), off = Math.pow(seg(t, 3.9, 5.0), 3);
        s.wy = -300 * (1 - drop) + 230 * off; s.wx = 34 * off; s.wr = 9 * off;
        s.wo = seg(t, 1.0, 1.15) * (1 - seg(t, 4.5, 5.0));
        const u1 = seg(t, 1.6, 2.7), u2 = seg(t, 6.0, 6.9), u3 = seg(t, 3.9, 4.7);
        s.b = 0.34 * Math.sin(2 * Math.PI * u1) * (1 - u1) + 0.12 * seg(t, 1.6, 1.9) * (1 - seg(t, 3.9, 4.4)) - 0.1 * Math.sin(Math.PI * u3) + 0.18 * Math.sin(2 * Math.PI * u2) * (1 - u2);
        s.A = 22 * (1 + 0.3 * Math.sin(Math.PI * seg(t, 5.9, 6.5)));
        return s;
      };
      const state = blend(S, 0.45);
      button(hit, "Washing line: tap the line to hang the fuzzy lilac wave back up and clean it again", () => { state.grab(0.35); api.seek(0.35); });
      return (t) => {
        const s = state(t), D = D0 * (1 + s.b);
        const rd = `M${XL} ${Y0} Q400 ${Y0 + 2 * D} ${XR} ${Y0}`;
        rope.forEach((r) => r.setAttribute("d", rd));
        fuzz.setAttribute("d", fuzzD(D, t * 7));
        wave.setAttribute("opacity", cl(s.wo)); wave.setAttribute("transform", `translate(${s.wx} ${s.wy}) rotate(${s.wr} 277 ${Y0 + 100})`);
        const L = cl(s.line);
        clean.setAttribute("d", cleanD(D, s.A)); clean.setAttribute("stroke-dasharray", `${(L * 100).toFixed(2)} 101`); clean.setAttribute("opacity", L > 0.004 ? 1 : 0);
        tags.forEach((n, i) => {
          const k = s.tg[i];
          tf(n.g, n.x, ly(n.x, D));
          n.tg.setAttribute("opacity", cl(k));
          n.tg.setAttribute("transform", `translate(0 ${-34 * (1 - k)}) rotate(${(1 - k) * (i % 2 ? -14 : 14) + s.b * (i % 2 ? 22 : -22)})`);
        });
      };
    },
  };

  /* ---- 3. a soap bubble with a gauge inside: the needle rises past three tags; tap pops it and blows a fresh one ---- */
  SC.soapbubble = {
    dur: 9, still: 9,
    build(svg, api) {
      hint(svg, "Tap the bubble");
      const C = [400, 262], R = 205;
      /* the blue stand */
      el("rect", { x: 306 + 7, y: 544 + 7, width: 188, height: 26, rx: 13, fill: LIL }, svg);
      el("rect", { x: 389, y: 506, width: 22, height: 44, fill: BLUE, stroke: INK, "stroke-width": 3 }, svg);
      el("rect", { x: 306, y: 544, width: 188, height: 26, rx: 13, fill: BLUE, stroke: INK, "stroke-width": 3 }, svg);
      el("ellipse", { cx: 400, cy: 504, rx: 48, ry: 13, fill: BLUE, stroke: INK, "stroke-width": 3 }, svg);
      el("ellipse", { cx: 400, cy: 501, rx: 30, ry: 6, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, svg);
      const drops = Array.from({ length: 12 }, (_, i) => el("circle", { r: 8, fill: [SKY, LIL, MINT][i % 3], stroke: INK, "stroke-width": 2 }, svg));
      const hit = el("g", {}, svg);
      el("circle", { cx: C[0], cy: C[1], r: R + 18, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2, "stroke-dasharray": "3 7" }, hit);
      const bub = el("g", {}, hit);
      el("circle", { cx: 10, cy: 10, r: R, fill: LIL }, bub);
      el("circle", { r: R, fill: SOFT, stroke: INK, "stroke-width": 3 }, bub);
      el("path", { d: "M31 -177 A180 180 0 0 1 116 -138", fill: "none", stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round" }, bub);
      el("circle", { cx: 150, cy: -112, r: 7, fill: "#fff" }, bub);
      /* the gauge */
      const parts = [];
      const track = el("g", {}, bub); parts.push(track);
      for (let k = 0; k <= 6; k++) el("path", { d: `M-170 ${-88 + k * 30} h12`, stroke: MUTE, "stroke-width": 2.5, "stroke-linecap": "round" }, track);
      el("rect", { x: -150, y: -116, width: 26, height: 236, rx: 13, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, track);
      const lvl = el("rect", { x: -145, width: 16, rx: 8, fill: YEL }, track);
      const TOPY = -96, BOTY = 112;
      const TAGS = [["30 minutes", 80], ["500 MB", 5], ["1 hour max per day", -70]];
      const tags = TAGS.map(([s, y]) => {
        const g = el("g", {}, bub), w = s.length * 12 + 32;
        const r = el("rect", { x: 0, y: -20, width: w, height: 40, rx: 12, fill: LIL, stroke: INK, "stroke-width": 2.5 }, g);
        txt(g, 16, 7, s, { "font-family": MONO, "font-size": 20, "font-weight": 700 });
        parts.push(g);
        return { g, r, y, p: (BOTY - y) / (BOTY - TOPY) };
      });
      const needleW = el("g", {}, bub), needle = el("g", {}, needleW); parts.splice(1, 0, needle);
      el("path", { d: "M-154 -7 H-102 L-86 0 L-102 7 H-154 Q-158 0 -154 -7 Z", fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, needle);
      const NP = (t) => io(seg(t, 2.8, 6.2));
      const cross = tags.map((n) => { for (let t = 2.8; t < 6.3; t += 0.01) if (NP(t) >= n.p) return t; return 6.2; });
      const S = (t) => {
        const s = { sc: 1, cy: C[1], np: 1, ci: [], m: [], pk: [], pop: 0 };
        const bw = seg(t, 1.4, 2.5);
        s.sc = t < 0.75 ? 1 + 0.06 * oc(seg(t, 0.45, 0.75)) : t < 1.4 ? 0 : obs(bw);
        s.cy = (t < 1.4 ? C[1] : lerp(500, C[1], oc(bw))) + 4 * Math.sin((2 * Math.PI * t) / 9);
        s.pop = seg(t, 0.75, 1.35);
        s.np = t < 1 ? 1 : NP(t);
        parts.forEach((_, j) => s.ci.push(t < 1 ? 1 : oc(seg(t, 2.1 + j * 0.09, 2.5 + j * 0.09))));
        tags.forEach((n, i) => { s.m.push(t < 1 || s.np >= n.p ? 1 : 0); s.pk.push(t < 1 ? 0 : Math.sin(Math.PI * seg(t, cross[i], cross[i] + 0.36))); });
        return s;
      };
      const state = blend(S, 0.3);
      button(hit, "Soap bubble: tap the bubble to pop it and blow a fresh one that fills again", () => { state.grab(0.4); api.seek(0.4); });
      return (t) => {
        const s = state(t);
        tf(bub, C[0], s.cy, Math.max(0.001, s.sc));
        bub.setAttribute("opacity", s.sc > 0.01 ? 1 : 0);
        const ny = lerp(BOTY, TOPY, s.np);
        needle.setAttribute("transform", `translate(0 ${ny.toFixed(1)})`);
        lvl.setAttribute("y", ny.toFixed(1)); lvl.setAttribute("height", Math.max(0, 115 - ny).toFixed(1));
        parts.forEach((p, j) => { if (p !== needle) { p.setAttribute("opacity", cl(s.ci[j] * 6)); if (j === 0) p.setAttribute("transform", `translate(0 ${(26 * (1 - s.ci[j])).toFixed(1)})`); } });
        needleW.setAttribute("opacity", cl(s.ci[1] * 6)); needleW.setAttribute("transform", `translate(${(30 * (1 - s.ci[1])).toFixed(1)} 0)`);
        tags.forEach((n, i) => {
          n.r.setAttribute("fill", s.m[i] > 0.5 ? MINT : LIL);
          const k = 1 + 0.1 * s.pk[i], a = s.ci[i + 2];
          n.g.setAttribute("transform", `translate(${-80 + 24 * (1 - a)} ${n.y}) scale(${k})`);
        });
        const q = s.pop;
        drops.forEach((d, i) => {
          const a = (i / 12) * 2 * Math.PI + 0.2, rr = R * (1 + 0.28 * oc(q));
          d.setAttribute("cx", (C[0] + Math.cos(a) * rr).toFixed(1)); d.setAttribute("cy", (C[1] + Math.sin(a) * rr).toFixed(1));
          d.setAttribute("r", (8 * (1 - 0.5 * q)).toFixed(2)); d.setAttribute("opacity", q > 0 && q < 1 ? 1 - q : 0);
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 1, still: 0,
    build(svg) {
      txt(svg, 64, 132, "Adobe Enhance", { "font-size": 70, "font-weight": 700 });
      txt(svg, 64, 212, "Speech, free", { "font-size": 70, "font-weight": 700 });
      const sub = txt(svg, 64, 270, "Clean up a noisy voice recording in your browser", { "font-size": 24, "font-weight": 500, fill: MUTE });
      const len = sub.getComputedTextLength ? sub.getComputedTextLength() : 600;
      if (len > 600) sub.setAttribute("font-size", (24 * 600) / len);
      const chip = (x, s, col) => {
        const w = s.length * 12 + 34;
        el("rect", { x: x + 6, y: 308 + 6, width: w, height: 48, rx: 14, fill: LIL }, svg);
        el("rect", { x, y: 308, width: w, height: 48, rx: 14, fill: col, stroke: INK, "stroke-width": 2.5 }, svg);
        txt(svg, x + 17, 339, s, { "font-family": MONO, "font-size": 20, "font-weight": 700 });
        return x + w;
      };
      const e = chip(64, "30 minutes, 500 MB a file", YEL);
      chip(e + 18, "1 hour max per day", MINT);
      el("path", { d: "M64 446 H640 C740 446 812 432 812 336", fill: "none", stroke: BLUE, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      const g = shell(svg); tf(g, 812, 232, 1.3);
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
