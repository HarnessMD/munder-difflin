/* Bright coded scenes for "How to identify a plant with Seek by iNaturalist, free". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88", WHITE = "#fff";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const O = (n, v) => n.setAttribute("opacity", v);
  const about = (n, x, y, sx, sy = sx) => n.setAttribute("transform", `translate(${x} ${y}) scale(${sx} ${sy}) translate(${-x} ${-y})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (p, a) => el(a.r ? "circle" : "rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "3 8", "stroke-linecap": "round", class: "mg-ring" }, a), p);
  let uid = 0; const nid = () => `mgseek${++uid}`;
  const line = (p, d, w = 7) => [el("path", { d, stroke: INK, "stroke-width": w + 6, fill: "none", "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, p), el("path", { d, stroke: MINT, "stroke-width": w, fill: "none", "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, p)];
  const grow = (ps, k) => ps.forEach((n) => { n.setAttribute("stroke-dashoffset", 1 - k); O(n, k > 0 ? 1 : 0); });

  /* a mint leaf drawn along +x from its base at 0,0; an optional offset shadow sits behind it */
  const leafPath = (L, w) => `M0 0 Q${L * 0.45} ${-w} ${L} 0 Q${L * 0.45} ${w} 0 0 Z`;
  const leaf = (p, x, y, a, L, w, sh, veins = true) => {
    const s = sh ? el("g", {}, p) : null;
    if (s) el("path", { d: leafPath(L, w), fill: sh }, s);
    const g = el("g", {}, p);
    el("path", { d: leafPath(L, w), fill: MINT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    let v = `M${L * 0.04} 0 L${L * 0.84} 0`;
    if (veins && L > 90) [0.3, 0.5, 0.68].forEach((f) => { const dx = L * 0.12, dy = w * 0.36 * (1.05 - f); v += ` M${f * L} 0 L${f * L + dx} ${-dy} M${f * L} 0 L${f * L + dx} ${dy}`; });
    el("path", { d: v, stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, g);
    const put = (k) => { tf(g, x, y, k, a); if (s) tf(s, x + 9, y + 9, k, a); };
    const op = (v2) => { O(g, v2); if (s) O(s, v2); };
    put(1);
    return { g, put, op };
  };

  const SC = {};

  /* ---- 1. two tags slide up out of a seed packet, a sprout pushes up between them ---- */
  SC.seedpacket = {
    dur: 9, end: 6.0,
    build(svg0, api) {
      const svg = el("g", { transform: "translate(0 -30)" }, svg0);
      const shelf = el("g", {}, svg);
      el("rect", { x: 128, y: 538, width: 564, height: 28, rx: 10, fill: LIL }, shelf);
      el("rect", { x: 118, y: 528, width: 564, height: 28, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, shelf);
      const pk = el("g", {}, svg);
      ring(pk, { x: 186, y: 250, width: 428, height: 294, rx: 24 });
      el("path", { d: "M205 518 V276 Q205 266 215 266 H585 Q595 266 595 276 V518 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, pk);
      const TAG = "M-88 0 V-140 L-50 -170 H50 L88 -140 V0 Z";
      const tags = [[302, -7, ["completely", "free to use"]], [498, 7, ["No account", "required"]]].map(([x, r, lines]) => {
        const g = el("g", {}, pk);
        el("path", { d: TAG, fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        el("circle", { cx: 0, cy: -142, r: 9, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, g);
        const lab = el("g", {}, g);
        lines.forEach((s, i) => txt(lab, 0, -95 + i * 32, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 }));
        return { g, lab, x, r };
      });
      const sp = el("g", {}, pk);
      const stem = line(sp, "M400 340 C400 270 404 200 400 134");
      const lv = [leaf(sp, 400, 136, -150, 66, 40), leaf(sp, 400, 136, -30, 66, 40)];
      let zig = ""; for (let i = 0; i < 13; i++) zig += ` L${220 + i * 30} 280 L${235 + i * 30} 290`;
      el("path", { d: `M205 518 V290${zig} V518 Q595 528 585 528 H215 Q205 528 205 518 Z`, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, pk);
      const panel = el("g", {}, pk);
      el("rect", { x: 246, y: 330, width: 324, height: 136, rx: 18, fill: LIL }, panel);
      el("rect", { x: 238, y: 322, width: 324, height: 136, rx: 18, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, panel);
      const tt = [txt(pk, 400, 381, "Seek by", { "text-anchor": "middle", "font-size": 42, "font-weight": 700 }), txt(pk, 400, 433, "iNaturalist", { "text-anchor": "middle", "font-size": 42, "font-weight": 700 })];
      const seeds = [360, 400, 440].map((x) => el("ellipse", { cx: x, cy: 494, rx: 10, ry: 7, fill: MINT, stroke: INK, "stroke-width": 2.5 }, pk));
      button(pk, "Seed packet: tuck the tags back in and slide them out again", () => api.replay(1.7));
      return (t, h) => {
        const s = oc(seg(t, 0, 0.6)); O(shelf, s); shelf.setAttribute("transform", `translate(0 ${16 * (1 - s)})`);
        const dy = -60 * (1 - oc(seg(t, 0.2, 1.1))), b = Math.sin(seg(t, 1.0, 1.35) * Math.PI);
        O(pk, seg(t, 0.2, 0.45));
        pk.setAttribute("transform", `translate(0 ${dy}) translate(400 528) scale(${1 + 0.03 * b} ${1 - 0.05 * b}) translate(-400 -528)`);
        O(panel, seg(t, 0.8, 0.95)); about(panel, 400, 390, 0.85 + 0.15 * ob(seg(t, 0.8, 1.3)));
        tt.forEach((n, i) => { const k = oc(seg(t, 1.0 + i * 0.1, 1.45 + i * 0.1)); O(n, k); n.setAttribute("transform", `translate(0 ${10 * (1 - k)})`); });
        seeds.forEach((n, i) => about(n, 360 + i * 40, 494, ob(seg(t, 1.3 + i * 0.08, 1.65 + i * 0.08))));
        /* tags and their labels replay on a tap; the sprout keeps the furthest point reached */
        const L = h > t + 1e-3 && h >= 5.95 ? 4.0 : 5.4;
        tags.forEach((g, i) => {
          const a = 1.8 + i * 0.8;
          tf(g.g, g.x, 488 - 170 * ob(seg(t, a, a + 1.0)), 1, g.r * io(seg(t, a + 0.6, a + 1.3)));
          const k = seg(t, L + i * 0.1, L + 0.45 + i * 0.1);
          O(g.lab, cl(k * 2.5)); about(g.lab, 0, -80, 1.3 - 0.3 * ob(k));
        });
        grow(stem, io(seg(h, 3.8, 4.8)));
        lv.forEach((l, i) => { const k = ob(seg(h, 4.5 + i * 0.1, 5.3 + i * 0.1)); l.put(k); l.op(k > 0 ? 1 : 0); });
      };
    },
  };

  /* ---- 2. a magnifier over a leaf, seven dots light from kingdom to species ---- */
  SC.magnifier = {
    dur: 9, end: 6.5,
    build(svg0, api) {
      const svg = el("g", { transform: "translate(0 -20)" }, svg0);
      const LX = 120, LY = 330, LA = -30, LL = 330, LW = 180, MX = 309, MY = 221;
      const lf = leaf(svg, LX, LY, LA, LL, LW, LIL);
      const bar = el("g", {}, svg);
      el("rect", { x: 118, y: 452, width: 580, height: 54, rx: 27, fill: LIL }, bar);
      el("rect", { x: 110, y: 444, width: 580, height: 54, rx: 27, fill: SKY, stroke: INK, "stroke-width": 3 }, bar);
      el("path", { d: "M160 471 H640", stroke: WHITE, "stroke-width": 8, "stroke-linecap": "round" }, bar);
      const prog = el("path", { d: "M160 471 H160", stroke: LIL, "stroke-width": 8, "stroke-linecap": "round" }, bar);
      const dots = Array.from({ length: 7 }, (_, i) => { const x = 160 + i * 80; el("circle", { cx: x, cy: 471, r: 15, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, bar); return el("circle", { cx: x, cy: 471, r: 15, fill: LIL, stroke: INK, "stroke-width": 2.5 }, bar); });
      const labs = [[160, "kingdom"], [640, "species"]].map(([x, s]) => txt(svg, x, 548, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 500 }));
      const tag = el("g", {}, svg);
      const TG = "M-70 -44 H86 Q96 -44 96 -34 V34 Q96 44 86 44 H-70 L-102 0 Z";
      el("path", { d: TG, fill: LIL, transform: "translate(8 8)" }, tag);
      el("path", { d: TG, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tag);
      el("circle", { cx: -70, cy: 0, r: 8, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, tag);
      el("rect", { x: -44, y: -20, width: 116, height: 13, rx: 6.5, fill: WHITE }, tag);
      el("rect", { x: -44, y: 8, width: 78, height: 13, rx: 6.5, fill: WHITE }, tag);
      const btn = el("g", {}, svg);
      el("rect", { x: -102, y: -21, width: 220, height: 58, rx: 29, fill: LIL }, btn);
      el("rect", { x: -110, y: -29, width: 220, height: 58, rx: 29, fill: BLUE, stroke: INK, "stroke-width": 3 }, btn);
      const bl = txt(btn, 0, 8, "View Species", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      /* the magnifier: a clipped, enlarged copy of the leaf shows through the lens */
      const cid = nid(), cp = el("clipPath", { id: cid }, el("defs", {}, svg0)), cc = el("circle", { r: 70 }, cp);
      const mag = el("g", {}, svg);
      const zoom = el("g", { "clip-path": `url(#${cid})` }, mag);
      const back = el("circle", { r: 70, fill: WHITE }, zoom);
      const zl = el("g", {}, zoom), lf2 = leaf(zl, LX, LY, LA, LL, LW, null);
      const lens = el("g", {}, mag);
      el("rect", { x: 80, y: -17, width: 112, height: 34, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 3, transform: "rotate(45)" }, lens);
      el("circle", { r: 77, fill: "none", stroke: SOFT, "stroke-width": 14 }, lens);
      el("circle", { r: 70, fill: "none", stroke: INK, "stroke-width": 3 }, lens);
      el("circle", { r: 84, fill: "none", stroke: INK, "stroke-width": 3 }, lens);
      el("path", { d: "M-44 -20 A48 48 0 0 1 -20 -44", stroke: WHITE, "stroke-width": 8, fill: "none", "stroke-linecap": "round" }, lens);
      ring(lens, { r: 100 });
      button(mag, "Magnifier: clear the dots and fill them again", () => api.replay(1.95));
      return (t) => {
        const lk = 0.6 + 0.4 * ob(seg(t, 0, 0.8)), lo = seg(t, 0, 0.25);
        lf.put(lk); lf2.put(lk); lf.op(lo);
        const m = io(seg(t, 0.8, 1.8)), A = seg(t, 1.8, 2.3) * (1 - io(seg(t, 5.6, 6.6))), u = t - 1.8;
        const cx = MX + 170 * (1 - m) + 9 * Math.sin(u * 2.4) * A, cy = MY - 140 * (1 - m) + 6 * Math.sin(u * 3.3) * A;
        O(mag, seg(t, 0.8, 1.1));
        cc.setAttribute("cx", cx); cc.setAttribute("cy", cy); back.setAttribute("cx", cx); back.setAttribute("cy", cy);
        about(zl, cx, cy, 1.35); tf(lens, cx, cy);
        const bk = oc(seg(t, 0.5, 1.1)); O(bar, bk); bar.setAttribute("transform", `translate(0 ${24 * (1 - bk)})`);
        labs.forEach((n, i) => { const k = oc(seg(t, 0.9 + i * 0.1, 1.3 + i * 0.1)); O(n, k); n.setAttribute("transform", `translate(0 ${-8 * (1 - k)})`); });
        dots.forEach((n, i) => { const a = 2.0 + i * 0.42; about(n, 160 + i * 80, 471, ob(seg(t, a, a + 0.35))); O(n, t >= a ? 1 : 0); });
        const f = cl((t - 2.0) / 0.42, 0, 6), fi = Math.floor(f);
        prog.setAttribute("d", `M160 471 H${160 + 80 * (fi + oc(f - fi))}`); O(prog, t >= 2.0 ? 1 : 0);
        const tk = seg(t, 4.9, 5.7); tf(tag, 612 + 230 * (1 - ob(tk)), 196); O(tag, seg(t, 4.9, 5.1));
        tf(btn, 612, 304, 0.6 + 0.4 * ob(seg(t, 5.5, 6.1))); O(btn, seg(t, 5.5, 5.65));
        const k2 = oc(seg(t, 5.95, 6.45)); O(bl, k2); bl.setAttribute("transform", `translate(0 ${-10 * (1 - k2)})`);
      };
    },
  };

  /* ---- 3. a flowerpot: the cloud fades, the name tag still lands ---- */
  SC.flowerpot = {
    dur: 9, end: 6.5,
    build(svg0, api) {
      const svg = el("g", { transform: "translate(-30 -25)" }, svg0);
      const cloud = el("g", {}, svg);
      const CD = "M-90 40 H90 Q118 40 118 14 Q118 -14 88 -14 Q84 -50 46 -50 Q22 -50 10 -30 Q-4 -60 -40 -56 Q-76 -52 -76 -16 Q-110 -16 -110 14 Q-110 40 -90 40 Z";
      el("path", { d: CD, fill: SOFT, transform: "translate(10 10)" }, cloud);
      el("path", { d: CD, fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, cloud);
      const plant = el("g", {}, svg);
      const stem = line(plant, "M400 322 C400 298 398 274 404 248");
      const lf = leaf(plant, 398, 252, -34, 200, 110, LIL, false);
      const ntag = el("g", {}, lf.g);
      el("path", { d: "M-46 -24 H50 Q58 -24 58 -16 V16 Q58 24 50 24 H-46 L-64 0 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, ntag);
      el("circle", { cx: -44, cy: 0, r: 6, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, ntag);
      el("rect", { x: -28, y: -11, width: 70, height: 9, rx: 4.5, fill: WHITE }, ntag);
      el("rect", { x: -28, y: 3, width: 46, height: 9, rx: 4.5, fill: WHITE }, ntag);
      const pot = el("g", {}, svg);
      const BODY = "M235 350 H565 L527 540 Q525 550 515 550 H285 Q275 550 273 540 Z";
      el("path", { d: BODY, fill: SOFT, transform: "translate(12 10)" }, pot);
      el("rect", { x: 227, y: 310, width: 370, height: 52, rx: 12, fill: SOFT }, pot);
      el("path", { d: BODY, fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, pot);
      el("rect", { x: 215, y: 300, width: 370, height: 52, rx: 12, fill: LIL, stroke: INK, "stroke-width": 3 }, pot);
      el("rect", { x: 248, y: 552, width: 320, height: 18, rx: 9, fill: LIL }, pot);
      el("rect", { x: 240, y: 544, width: 320, height: 18, rx: 9, fill: SOFT, stroke: INK, "stroke-width": 3 }, pot);
      const label = el("g", {}, pot);
      el("rect", { x: 268, y: 362, width: 264, height: 108, rx: 12, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, label);
      const ll = ["does not require an", "internet connection", "to work"].map((s, i) => txt(label, 400, 396 + i * 28, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 500 }));
      const rib = el("g", {}, pot), tails = el("g", {}, rib);
      el("path", { d: "M214 494 H166 L180 515 L166 536 H214 Z", fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tails);
      el("path", { d: "M586 494 H634 L620 515 L634 536 H586 Z", fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tails);
      const band = el("rect", { x: 198, y: 482, width: 404, height: 46, rx: 6, fill: BLUE, stroke: INK, "stroke-width": 3 }, rib);
      const rt = txt(rib, 400, 512, "does not leave your device", { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700 });
      ring(pot, { x: 150, y: 286, width: 500, height: 296, rx: 24 });
      button(pot, "Flowerpot: bring the cloud back and fade it again", () => api.replay(2.6));
      return (t, h) => {
        O(pot, seg(t, 0, 0.2)); pot.setAttribute("transform", `translate(0 ${40 * (1 - ob(seg(t, 0, 0.8)))})`);
        grow(stem, io(seg(t, 0.6, 1.3)));
        const lk = ob(seg(t, 1.0, 1.7)); lf.put(lk); lf.op(lk > 0 ? 1 : 0);
        const c = oc(seg(t, 1.2, 2.2)), fd = io(seg(t, 3.0, 4.0)), bob = 5 * Math.sin(t * 2.1) * (1 - fd);
        O(cloud, c * (1 - fd));
        cloud.setAttribute("transform", `translate(${282 + 120 * (1 - c)} ${108 + bob - 16 * fd}) scale(${1 + 0.08 * fd})`);
        O(label, seg(t, 1.6, 1.75)); about(label, 400, 416, 0.85 + 0.15 * ob(seg(t, 1.6, 2.1)));
        ll.forEach((n, i) => { const k = oc(seg(t, 1.85 + i * 0.1, 2.25 + i * 0.1)); O(n, k); n.setAttribute("transform", `translate(0 ${8 * (1 - k)})`); });
        /* the tag replays on a tap; the ribbon keeps the furthest point reached */
        ntag.setAttribute("transform", `translate(${84 + 170 * (1 - ob(seg(t, 4.3, 5.2)))} 0)`); O(ntag, seg(t, 4.3, 4.5));
        const rk = oc(seg(h, 5.4, 6.0)); about(band, 400, 505, Math.max(rk, 0.001), 1); O(band, rk > 0 ? 1 : 0);
        O(tails, oc(seg(h, 5.75, 6.1)));
        const k3 = oc(seg(h, 5.9, 6.4)); O(rt, k3); rt.setAttribute("transform", `translate(0 ${-8 * (1 - k3)})`);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 6,
    build(svg) {
      const T = [txt(svg, 56, 108, "Seek by", { "font-size": 66, "font-weight": 700 }), txt(svg, 56, 178, "iNaturalist", { "font-size": 66, "font-weight": 700 })];
      const ul = el("path", { d: "M60 200 H300", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, svg);
      const S = [txt(svg, 56, 244, "Names a plant while you", { "font-size": 24, "font-weight": 500, fill: MUTE }), txt(svg, 56, 274, "point your phone at it", { "font-size": 24, "font-weight": 500, fill: MUTE })];
      const chip = (y, w, col, s) => { const g = el("g", {}, svg); el("rect", { x: 62, y: y + 6, width: w, height: 44, rx: 22, fill: LIL }, g); el("rect", { x: 56, y, width: w, height: 44, rx: 22, fill: col, stroke: INK, "stroke-width": 2.5 }, g); txt(g, 56 + w / 2, y + 29, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700 }); return g; };
      const C = [chip(302, 304, MINT, "completely free to use"), chip(356, 268, SKY, "No account required")];
      const ph = el("g", {}, el("g", { transform: "translate(-20 0)" }, svg));
      el("rect", { x: 562, y: 62, width: 168, height: 336, rx: 30, fill: LIL }, ph);
      el("rect", { x: 550, y: 50, width: 168, height: 336, rx: 30, fill: SOFT, stroke: INK, "stroke-width": 3 }, ph);
      el("rect", { x: 564, y: 82, width: 140, height: 282, rx: 16, fill: SKY, stroke: INK, "stroke-width": 2.5 }, ph);
      el("rect", { x: 616, y: 62, width: 36, height: 9, rx: 4.5, fill: WHITE, stroke: INK, "stroke-width": 2 }, ph);
      const sl = leaf(ph, 592, 292, -42, 112, 72, null);
      const tg = el("g", {}, ph);
      el("path", { d: "M-34 -20 H40 Q46 -20 46 -14 V14 Q46 20 40 20 H-34 L-50 0 Z", fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, tg);
      el("circle", { cx: -34, cy: 0, r: 5, fill: WHITE, stroke: INK, "stroke-width": 2 }, tg);
      el("rect", { x: -20, y: -9, width: 52, height: 7, rx: 3.5, fill: WHITE }, tg);
      el("rect", { x: -20, y: 3, width: 34, height: 7, rx: 3.5, fill: WHITE }, tg);
      el("rect", { x: 574, y: 322, width: 120, height: 26, rx: 13, fill: WHITE, stroke: INK, "stroke-width": 2.5 }, ph);
      const hd = Array.from({ length: 7 }, (_, i) => { const x = 588 + i * 15.33; el("circle", { cx: x, cy: 335, r: 5.5, fill: WHITE, stroke: INK, "stroke-width": 2 }, ph); return el("circle", { cx: x, cy: 335, r: 5.5, fill: LIL, stroke: INK, "stroke-width": 2 }, ph); });
      return (t) => {
        T.forEach((n, i) => { const k = oc(seg(t, 0.1 + i * 0.1, 0.6 + i * 0.1)); O(n, k); n.setAttribute("transform", `translate(0 ${16 * (1 - k)})`); });
        const u = io(seg(t, 0.6, 1.1)); ul.setAttribute("stroke-dashoffset", 1 - u); O(ul, u > 0 ? 1 : 0);
        S.forEach((n, i) => { const k = oc(seg(t, 0.8 + i * 0.1, 1.25 + i * 0.1)); O(n, k); n.setAttribute("transform", `translate(0 ${10 * (1 - k)})`); });
        O(ph, seg(t, 0.4, 0.6)); ph.setAttribute("transform", `translate(${140 * (1 - ob(seg(t, 0.4, 1.3)))} 0)`);
        const lk = ob(seg(t, 1.3, 1.9)); sl.put(lk); sl.op(lk > 0 ? 1 : 0);
        hd.forEach((n, i) => { const a = 2.0 + i * 0.18; about(n, 588 + i * 15.33, 335, ob(seg(t, a, a + 0.3))); });
        tg.setAttribute("transform", `translate(650 128) scale(${ob(seg(t, 3.4, 4.0))})`);
        C.forEach((g, i) => { const k = oc(seg(t, 4.1 + i * 0.1, 4.6 + i * 0.1)); O(g, k); g.setAttribute("transform", `translate(0 ${12 * (1 - k)})`); });
      };
    },
  };

  /* ---- player: plays once in view and holds the calm final frame; a tap rewinds smoothly and replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, RW = 0.9;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let raf = 0, seen = false, last = 0, t = calm ? sc.dur : 0, hi = t, rw = null;
    let draw = () => {};
    const paint = () => draw(t, Math.max(hi, t));
    const step = (ms) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (ms - last) / 1000) : 0; last = ms;
      if (rw) { rw.k = Math.min(1, rw.k + dt / RW); t = rw.t0 + (rw.to - rw.t0) * io(rw.k); if (rw.k >= 1) rw = null; }
      else { t = Math.min(sc.dur, t + dt); hi = Math.max(hi, t); }
      paint();
      if (seen && (rw || t < sc.dur)) raf = requestAnimationFrame(step); else last = 0;
    };
    const run = () => { if (seen && !raf) { last = 0; raf = requestAnimationFrame(step); } };
    const api = {
      replay: (to) => {
        hi = Math.max(hi, t);
        if (calm) { rw = null; t = t > to + 0.01 ? to : sc.dur; paint(); return; }
        rw = { t0: Math.min(t, sc.end || sc.dur), to, k: 0 }; run();
      },
    };
    draw = sc.build(svg, api);
    if (frozen) { const s = isNaN(fixed) ? sc.dur : cl(fixed, 0, sc.dur); draw(s, s); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { run(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { cancelAnimationFrame(raf); raf = 0; last = 0; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    paint();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('600 24px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
