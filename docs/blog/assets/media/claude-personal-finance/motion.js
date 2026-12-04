/* Bright coded scenes for "Personal Finance in Claude". Vanilla JS, no library.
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
  let uid = 0; const nid = (p) => `mg-${p}-${++uid}`; // a counter, never random
  const ring = (g, x, y, w, h, r) => el("rect", { x, y, width: w, height: h, rx: r, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 8", "stroke-linecap": "round", class: "mg-ring" }, g);
  const pad = (g, x, y, w, h) => el("rect", { x, y, width: w, height: h, fill: "#fff", "fill-opacity": 0 }, g);
  const stroke2 = (g, d, w, top) => { el("path", { d, stroke: INK, "stroke-width": w, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g); el("path", { d, stroke: top, "stroke-width": w / 2, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g); };

  /* ---- an open mint ledger in the 800 by 600 frame; words label its four rows, or plain bars when null ---- */
  const TICK = "M-11 -1 L-3 8 L14 -13";
  const book = (g, words) => {
    const pg = (dy, s) => { const m = (x) => (s ? 660 - x : x); return `M330 ${136 + dy} C${m(280)} ${116 + dy} ${m(140)} ${112 + dy} ${m(62)} ${124 + dy} V${474 + dy} C${m(140)} ${462 + dy} ${m(280)} ${466 + dy} 330 ${488 + dy} Z`; };
    el("rect", { x: 60, y: 152, width: 564, height: 360, rx: 18, fill: LIL }, g);
    el("rect", { x: 48, y: 140, width: 564, height: 360, rx: 18, fill: MINT, stroke: INK, "stroke-width": 3 }, g);
    [0, 1].forEach((s) => {
      el("path", { d: pg(9, s), fill: MINT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
      el("path", { d: pg(0, s), fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    });
    el("path", { d: "M330 138 V486", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g);
    const B = [206, 274, 342, 410], X = [380, 436, 492, 548], labels = [], boxes = [], marks = [];
    B.forEach((y, i) => {
      el("path", { d: `M88 ${y + 26} H306 M354 ${y + 26} H574`, stroke: INK, "stroke-width": 1.5, "stroke-dasharray": "2 7", "stroke-linecap": "round" }, g);
      labels.push(words ? txt(g, 88, y, words[i], { "font-family": MONO, "font-size": 23, "font-weight": 700 })
        : el("rect", { x: 88, y: y - 21, width: [150, 128, 196, 176][i], height: 20, rx: 10, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g));
      boxes.push(X.map((x) => { const b = el("g", {}, g); el("rect", { x: -19, y: -19, width: 38, height: 38, rx: 9, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, b); tf(b, x, y - 8); return b; }));
      marks.push(X.map(() => { const k = el("g", { opacity: 0 }, g); stroke2(k, TICK, 11, SKY); return k; }));
    });
    return { labels, boxes, marks, B, X };
  };

  const SC = {};

  /* ---- 1. the ledger: four rows fill with sky ticks, then a short insights note ---- */
  SC.ledger = {
    dur: 8.5, still: 8.5,
    build(svg, api) {
      const ROW = [1.6, 2.45, 3.3, 4.15];
      const hit = el("g", {}, svg);
      ring(hit, 30, 98, 602, 424, 28);
      pad(hit, 36, 104, 590, 412);
      const lb = el("g", {}, hit), L = book(lb, ["spending", "cash flow", "subscriptions", "upcoming bills"]);
      button(hit, "The ledger. Tap to clear the ticks and fill the rows again", () => api.replay(1.45, 0.65));
      const note = el("g", {}, svg);
      el("rect", { x: -63, y: -63, width: 144, height: 144, rx: 8, fill: LIL }, note);
      el("rect", { x: -72, y: -72, width: 144, height: 144, rx: 8, fill: YEL, stroke: INK, "stroke-width": 3 }, note);
      el("rect", { x: -30, y: -86, width: 60, height: 24, rx: 4, fill: SOFT, stroke: INK, "stroke-width": 2.5, transform: "rotate(-5)" }, note);
      const words = el("g", {}, note);
      txt(words, 0, -4, "short", { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
      txt(words, 0, 30, "insights", { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
      return (t, now, x) => {
        const s = x * 0.65, e = ob(seg(t, 0, 0.8));
        lb.setAttribute("transform", `translate(330 ${300 + 44 * (1 - e)}) scale(${0.94 + 0.06 * e}) translate(-330 -300)`);
        lb.setAttribute("opacity", seg(t, 0, 0.25));
        L.labels.forEach((n, i) => {
          const k = oc(seg(t, 0.5 + i * 0.09, 0.95 + i * 0.09)), bump = 6 * Math.sin(Math.PI * seg(t, ROW[i] + 0.7, ROW[i] + 1));
          n.setAttribute("opacity", k); n.setAttribute("transform", `translate(${-18 * (1 - k) + bump} 0)`);
        });
        L.boxes.forEach((r, i) => r.forEach((b, j) => { const a = 0.6 + i * 0.08 + j * 0.06, k = ob(seg(t, a, a + 0.35)); tf(b, L.X[j], L.B[i] - 8, k); b.setAttribute("opacity", k > 0 ? 1 : 0); }));
        L.marks.forEach((r, i) => r.forEach((m, j) => {
          const a = ROW[i] + j * 0.1, k = seg(t, a, a + 0.4), d = (15 - i * 4 - j) * 0.022, sc = ob(k) * (1 - io(seg(s, d, d + 0.28)));
          tf(m, L.X[j], L.B[i] - 8, sc, -16 * (1 - k)); m.setAttribute("opacity", sc > 0.01 ? 1 : 0);
        }));
        const nk = seg(t, 5, 5.8), p = ob(nk), away = io(seg(s, 0, 0.4)), wk = oc(seg(t, 5.55, 6));
        tf(note, 694 + 200 * (1 - p) + 220 * away, 300, 1, 4 + 12 * (1 - p));
        note.setAttribute("opacity", cl(nk * 4) * (1 - away));
        words.setAttribute("opacity", wk); words.setAttribute("transform", `translate(0 ${10 * (1 - wk)})`);
      };
    },
  };

  /* ---- 2. the receipt unrolls from the slot, three lines, then a blue stamp ---- */
  SC.receipt = {
    dur: 8, still: 8,
    build(root, api) {
      const svg = el("g", { transform: "translate(0 44)" }, root);
      const id = nid("roll"), win = el("rect", { x: 230, y: 116, width: 340, height: 0 }, el("clipPath", { id }, el("defs", {}, svg)));
      const slot = el("g", {}, svg);
      el("rect", { x: 200, y: 76, width: 420, height: 66, rx: 26, fill: LIL }, slot);
      el("rect", { x: 190, y: 66, width: 420, height: 66, rx: 26, fill: SOFT, stroke: INK, "stroke-width": 3 }, slot);
      el("circle", { cx: 230, cy: 90, r: 7, fill: MINT, stroke: INK, "stroke-width": 2.5 }, slot);
      el("circle", { cx: 254, cy: 90, r: 7, fill: SKY, stroke: INK, "stroke-width": 2.5 }, slot);
      const slit = el("path", { d: "M236 116 H564", stroke: INK, "stroke-width": 7, "stroke-linecap": "round" }, svg);
      const hit = el("g", {}, svg);
      ring(hit, 232, 104, 336, 404, 22);
      pad(hit, 240, 110, 320, 392);
      const shade = el("rect", { x: 262, y: 126, width: 296, height: 0, fill: SOFT }, hit);
      const paper = el("rect", { x: 252, y: 116, width: 296, height: 0, fill: LIL, stroke: INK, "stroke-width": 3 }, hit);
      const ink = el("g", { "clip-path": `url(#${id})` }, hit);
      for (let x = 284; x <= 516; x += 16.5) el("circle", { cx: x, cy: 150, r: 2.5, fill: INK }, ink);
      [["Pro, Max, Ultra", 202], ["US only", 280], ["beta", 358]].forEach(([s, y]) => txt(ink, 282, y, s, { "font-family": MONO, "font-size": 26, "font-weight": 700 }));
      el("path", { d: "M282 236 H518 M282 314 H518", stroke: INK, "stroke-width": 2, "stroke-dasharray": "3 8", "stroke-linecap": "round" }, ink);
      const roll = el("g", {}, hit), rb = el("rect", { x: 242, width: 316, fill: LIL, stroke: INK, "stroke-width": 3 }, roll), rl = el("path", { stroke: "#fff", "stroke-width": 3, "stroke-linecap": "round" }, roll);
      const stamp = el("g", {}, hit);
      el("circle", { cx: 5, cy: 6, r: 40, fill: SOFT }, stamp);
      el("circle", { r: 40, fill: BLUE, stroke: INK, "stroke-width": 3 }, stamp);
      el("circle", { r: 31, fill: "none", stroke: "#fff", "stroke-width": 2.5, "stroke-dasharray": "5 6" }, stamp);
      stroke2(stamp, "M-15 1 L-4 12 L16 -11", 10, "#fff");
      const rays = Array.from({ length: 8 }, () => el("path", { stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, hit));
      button(hit, "The receipt. Tap to roll it back up and print it again", () => api.replay(0.75, 0.9));
      const ST = [[0.75, 1.05, 16], [1.15, 2, 104], [2.4, 3.2, 182], [3.6, 4.4, 262], [4.75, 5.3, 318]];
      return (t, now, x) => {
        const s = x * 0.9, e = ob(seg(t, 0, 0.7));
        [slot, slit].forEach((g) => { g.setAttribute("transform", `translate(0 ${-96 * (1 - e)})`); g.setAttribute("opacity", seg(t, 0, 0.2)); });
        let L = 0, v0 = 0; ST.forEach(([a, b, v]) => { L += (v - v0) * io(seg(t, a, b)); v0 = v; });
        L *= 1 - io(seg(s, 0.22, 0.88));
        paper.setAttribute("height", L); shade.setAttribute("height", L); win.setAttribute("height", L);
        const r = 17 - 5 * (L / 318), cy = 116 + L;
        rb.setAttribute("y", cy - r); rb.setAttribute("height", 2 * r); rb.setAttribute("rx", r);
        rl.setAttribute("d", `M266 ${cy - r * 0.42} H534`);
        roll.setAttribute("opacity", seg(t, 0.5, 0.7));
        const k = seg(t, 5.5, 5.8), imp = seg(t, 5.8, 6.25), lift = io(seg(s, 0, 0.3));
        tf(stamp, 470, 362, (1.9 - 0.9 * k * k) * (1 - 0.08 * Math.sin(Math.PI * imp)) * (1 + 0.5 * lift), -12 - 16 * (1 - k));
        stamp.setAttribute("opacity", cl(k * 5) * (1 - lift));
        rays.forEach((n, i) => {
          const a = (i / 8) * 6.283 + 0.2, r0 = 48 + 8 * oc(imp), r1 = r0 + 12 * (1 - imp);
          n.setAttribute("d", `M${470 + Math.cos(a) * r0} ${362 + Math.sin(a) * r0} L${470 + Math.cos(a) * r1} ${362 + Math.sin(a) * r1}`);
          n.setAttribute("opacity", imp > 0 && imp < 1 && !lift ? 1 - imp : 0);
        });
      };
    },
  };

  /* ---- 3. the coin jar: yellow coins glow, the read only label swings in, the lid stays shut ---- */
  SC.coinjar = {
    dur: 8.5, still: 8.5,
    build(svg, api) {
      const BODY = "M306 178 V196 Q306 210 290 220 Q272 232 272 252 V424 Q272 452 300 452 H500 Q528 452 528 424 V252 Q528 232 510 220 Q494 210 494 196 V178 Z";
      const sh1 = el("g", {}, svg); el("rect", { x: 160, y: 462, width: 500, height: 26, rx: 9, fill: LIL }, sh1);
      const js = el("g", {}, svg); el("path", { d: BODY, fill: LIL, transform: "translate(12 10)" }, js);
      const sh2 = el("g", {}, svg);
      el("path", { d: "M226 476 V532 L284 476 Z", fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, sh2);
      el("path", { d: "M574 476 V532 L516 476 Z", fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, sh2);
      el("rect", { x: 150, y: 452, width: 500, height: 26, rx: 9, fill: SKY, stroke: INK, "stroke-width": 3 }, sh2);
      const hit = el("g", {}, svg);
      ring(hit, 250, 118, 300, 350, 30);
      pad(hit, 256, 124, 288, 334);
      const jar = el("g", {}, hit);
      el("path", { d: BODY, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, jar);
      el("path", { d: "M293 270 V396 M293 418 V420", stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round" }, jar);
      const jid = nid("jar"); el("path", { d: BODY }, el("clipPath", { id: jid }, el("defs", {}, svg)));
      const glowL = el("g", { "clip-path": `url(#${jid})` }, jar), coinL = el("g", {}, jar), rayL = el("g", {}, jar);
      const coins = [[328, 424], [376, 424], [424, 424], [472, 424], [352, 383], [400, 383], [448, 383], [376, 342], [424, 342]].map(([x, y]) => {
        const halo = el("circle", { cx: x, cy: y, r: 0, fill: "#fff" }, glowL), g = el("g", {}, coinL);
        el("circle", { r: 21, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
        const inner = el("circle", { r: 13, fill: "none", stroke: INK, "stroke-width": 1.5, "stroke-dasharray": "3 4" }, g);
        const rays = el("path", { d: "M0 -33 V-41 M23 -23 L29 -29 M-23 -23 L-29 -29", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, rayL);
        return { x, y, halo, g, inner, rays };
      });
      el("path", { d: BODY, fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, jar);
      const lid = el("g", {}, jar);
      el("rect", { x: 294, y: 138, width: 212, height: 44, rx: 11, fill: SOFT, stroke: INK, "stroke-width": 3 }, lid);
      for (let x = 318; x <= 483; x += 20.5) el("path", { d: `M${x} 148 V172`, stroke: INK, "stroke-width": 2, "stroke-linecap": "round" }, lid);
      const tag = el("g", {}, jar);
      el("rect", { x: -85, y: 5, width: 180, height: 56, rx: 12, fill: LIL }, tag);
      el("rect", { x: -90, y: 0, width: 180, height: 56, rx: 12, fill: BLUE, stroke: INK, "stroke-width": 3 }, tag);
      txt(tag, 0, 38, "read only", { "text-anchor": "middle", "font-family": MONO, "font-size": 26, "font-weight": 700 });
      el("circle", { r: 6, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, tag);
      let tap = -99;
      button(hit, "The coin jar. Tap to give it a small wobble; the lid stays closed", () => { tap = api.now(); api.live(1.6); });
      return (t, now) => {
        const sk = oc(seg(t, 0, 0.5));
        [sh1, sh2].forEach((g) => { g.setAttribute("transform", `translate(${-70 * (1 - sk)} 0)`); g.setAttribute("opacity", sk); });
        const d = seg(t, 0.25, 0.8), sq = Math.sin(Math.PI * seg(t, 0.8, 1.15)), w = now - tap, on = w >= 0 && w < 1.6 ? 1 : 0;
        const ang = on * 4.5 * Math.exp(-3.2 * w) * Math.sin(2 * Math.PI * 2.2 * w);
        const T = `translate(400 ${452 - 250 * (1 - d * d)}) rotate(${ang}) scale(${1 + 0.04 * sq} ${1 - 0.06 * sq}) translate(-400 -452)`;
        [jar, js].forEach((g) => { g.setAttribute("transform", T); g.setAttribute("opacity", seg(t, 0.25, 0.4)); });
        coins.forEach((c, i) => {
          const a = 0.95 + i * 0.07, k = ob(seg(t, a, a + 0.3)), g0 = 1.8 + i * 0.3, gk = seg(t, g0, g0 + 0.35), rk = seg(t, g0 + 0.1, g0 + 0.8);
          tf(c.g, c.x, c.y, k * (1 + 0.14 * Math.sin(Math.PI * gk))); c.g.setAttribute("opacity", k > 0 ? 1 : 0);
          c.inner.setAttribute("stroke-dasharray", gk > 0.3 ? "none" : "3 4");
          c.halo.setAttribute("r", 30 * ob(gk));
          c.rays.setAttribute("opacity", rk > 0 && rk < 1 ? 1 - rk : 0); c.rays.setAttribute("transform", `translate(${c.x} ${c.y - 6 * oc(rk)})`);
        });
        const u = t - 2.3, lk = ob(seg(u, 0, 0.35));
        const swing = u > 0 ? -40 * Math.exp(-1.7 * u) * Math.cos(2 * Math.PI * 0.85 * u) * (1 - seg(u, 2.4, 3.2)) : -40;
        const sway = on * -8 * Math.exp(-2.6 * w) * Math.sin(2 * Math.PI * 1.4 * w);
        tf(tag, 400, 236 - 26 * (1 - oc(seg(u, 0, 0.35))), 0.7 + 0.3 * lk, swing + sway);
        tag.setAttribute("opacity", seg(u, 0, 0.12));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const lines = [txt(svg, 60, 180, "Personal Finance", { "font-size": 58, "font-weight": 700 }), txt(svg, 60, 250, "in Claude", { "font-size": 58, "font-weight": 700 })];
      const uw = lines[1].getComputedTextLength() || 280;
      const ul = el("path", { stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      const sub = txt(svg, 60, 330, "Ask Claude about your money", { "font-size": 27, "font-weight": 500, fill: MUTE });
      let cx = 60;
      const chips = [["Read only access", SKY], ["Pro, Max and Ultra, US only", LIL]].map(([s, c]) => {
        const g = el("g", {}, svg), r = el("rect", { y: -23, height: 46, rx: 23, fill: c, stroke: INK, "stroke-width": 2.5 }, g), n = txt(g, 16, 6, s, { "font-family": MONO, "font-size": 17, "font-weight": 700 });
        const w = (n.getComputedTextLength() || s.length * 10.2) + 32; r.setAttribute("width", w); const x = cx; cx += w + 12; return { g, x };
      });
      const bk = el("g", {}, svg), L = book(bk, null);
      return (t) => {
        lines.forEach((n, i) => { const k = oc(seg(t, 0.1 + i * 0.1, 0.6 + i * 0.1)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${18 * (1 - k)})`); });
        const u = io(seg(t, 0.55, 1.05)); ul.setAttribute("d", `M66 276 H${66 + (uw - 10) * u}`); ul.setAttribute("opacity", u > 0 ? 1 : 0);
        const sk = oc(seg(t, 0.45, 0.9)); sub.setAttribute("opacity", sk); sub.setAttribute("transform", `translate(0 ${14 * (1 - sk)})`);
        chips.forEach((c, i) => { const k = ob(seg(t, 0.7 + i * 0.1, 1.1 + i * 0.1)); c.g.setAttribute("transform", `translate(${c.x} ${390 + 16 * (1 - k)})`); c.g.setAttribute("opacity", cl(k * 3)); });
        const e = ob(seg(t, 0.2, 0.9)); bk.setAttribute("transform", `translate(575 ${108 + 30 * (1 - e)}) scale(0.52)`); bk.setAttribute("opacity", seg(t, 0.2, 0.4));
        L.marks.forEach((r, i) => r.forEach((m, j) => { const a = 1 + (i * 4 + j) * 0.07, k = seg(t, a, a + 0.35); tf(m, L.X[j], L.B[i] - 8, ob(k), -16 * (1 - k)); m.setAttribute("opacity", k > 0 ? 1 : 0); }));
      };
    },
  };

  /* ---- player: plays once when first in view, holds the calm final frame, a tap replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let t0 = -1, raf = 0, seen = false, held = calm, live = 0, out = null;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    const at = () => (t0 < 0 ? 0 : cl(clock() - t0, 0, sc.dur));
    let draw = () => {};
    const frame = () => {
      const now = clock();
      if (out) { const k = cl((now - out.at) / out.d); if (k < 1) return draw(out.t, now, k); t0 = now - out.to; out = null; }
      draw(held ? sc.still : at(), now, 0);
    };
    const busy = () => out || clock() < live || (!held && at() < sc.dur);
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && busy()) raf = requestAnimationFrame(tick); };
    const api = {
      now: clock,
      live: (s) => { live = clock() + s; tick(); },
      replay: (to = 0, d = 0.6) => { if (out) return; out = { at: clock(), d, t: held ? sc.still : at(), to }; held = false; tick(); },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (t0 < 0) t0 = clock(); tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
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
