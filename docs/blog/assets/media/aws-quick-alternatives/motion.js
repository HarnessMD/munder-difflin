/* Bright coded scenes for "AWS Quick Alternatives". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": 22, "font-weight": 700 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const bk = (x, c) => 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const mix = (a, b, k) => a + (b - a) * k;
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const tw = (n) => n.getComputedTextLength() || n.textContent.length * parseFloat(n.getAttribute("font-size")) * 0.6;
  const fit = (n, max) => { const w = tw(n); if (w <= max) return w; n.setAttribute("font-size", (parseFloat(n.getAttribute("font-size")) * max) / w); return max; };
  const pts = (a) => a.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* focus ring and touch target in one: clear fill, dashed ink outline shown on keyboard focus and hover */
  const ring = (g, x, y, width, height, rx) => el("rect", { x, y, width, height, rx, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 6" }, g);
  const hint = (svg, y, s) => txt(svg, 400, y, s, { "text-anchor": "middle", "font-size": 17, "font-weight": 500, fill: MUTE });
  /* a blue zip: a band with white teeth on top */
  const zip = (p) => [el("path", { fill: "none", stroke: BLUE, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }, p), el("path", { fill: "none", stroke: "#fff", "stroke-width": 3, "stroke-dasharray": "2 5" }, p)];
  const setd = (ns, d) => ns.forEach((n) => n.setAttribute("d", d));

  /* ---- the three Quick cards, each drawn around 0,0 ---- */
  const PAGE = (g) => {
    el("path", { d: "M-70 -88 H44 L70 -62 V88 H-70 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("path", { d: "M44 -88 V-62 H70", fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
    [[-50, 70], [-22, 100], [6, 86], [34, 100], [62, 58]].forEach(([y, w]) => el("rect", { x: -50, y, width: w, height: 10, rx: 5, fill: "#fff" }, g));
  };
  const GRID = (g) => {
    el("rect", { x: -85, y: -75, width: 170, height: 150, rx: 12, fill: MINT, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: -73, y: -63, width: 146, height: 30, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 2 }, g);
    el("path", { d: "M-73 -33 V63 H73 V-33 M-24 -33 V63 M24 -33 V63 M-73 -1 H73 M-73 31 H73", fill: "none", stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, g);
  };
  const SLIDE = (g) => {
    el("rect", { x: -100, y: -64, width: 200, height: 128, rx: 12, fill: SKY, stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: -78, y: -44, width: 112, height: 14, rx: 7, fill: "#fff" }, g);
    el("circle", { cx: -48, cy: 16, r: 24, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
    [[10, 30], [34, 48], [58, 22]].forEach(([x, h]) => el("rect", { x, y: 44 - h, width: 16, height: h, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g));
  };

  const SC = {};

  /* ---- 1. a pencil case unzips and three Quick cards slide out ---- */
  SC.pencilcase = {
    dur: 9.5, still: 8,
    build(svg, api) {
      const X0 = 150, X1 = 650, Y0 = 374, Y1 = 510, R = 46, SEAM = Y0 + R, ZL = 200, ZR = 600, SX = 400, SY = 468, CY = 196;
      const CARDS = [[PAGE, 170, -5, "Quick Docs"], [GRID, 400, 0, "Quick Sheets"], [SLIDE, 630, 5, "Quick Slides"]];
      const g = el("g", {}, svg);
      ring(g, X0 - 12, Y0 - 12, X1 - X0 + 24, Y1 - Y0 + 24, R + 12);
      el("rect", { x: X0 + 10, y: Y0 + 12, width: X1 - X0, height: Y1 - Y0, rx: R, fill: LIL }, g);
      el("rect", { x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0, rx: R, fill: SOFT, stroke: INK, "stroke-width": 3 }, g);
      const mouth = el("path", { fill: LIL }, g);
      const zipA = zip(g);
      const cards = CARDS.map(([f]) => { const c = el("g", { opacity: 0 }, g); f(c); return c; });
      const front = el("path", { fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
      const zipB = zip(g);
      const tag = el("g", {}, g);
      el("path", { d: "M-80 0 L-62 -21 H80 V21 H-62 Z", fill: LIL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, tag);
      el("circle", { cx: -60, cy: 0, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2 }, tag);
      mono(tag, 10, 7, "AWS Quick", { "text-anchor": "middle", "font-size": 20 });
      const slider = el("g", {}, g);
      el("rect", { x: -6, y: 4, width: 12, height: 32, rx: 6, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, slider);
      el("circle", { cx: 0, cy: 28, r: 3, fill: "#fff", stroke: INK, "stroke-width": 1.5 }, slider);
      el("rect", { x: -17, y: -12, width: 34, height: 24, rx: 8, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, slider);
      const labs = CARDS.map(([, x, , s]) => mono(svg, x, 334, s, { "text-anchor": "middle", "font-size": 24 }));
      hint(svg, 576, "Tap the case to zip it shut and open it again");
      button(g, "Zip the case shut and open it again", () => api.seek(8.4));
      const N = 40;
      return (t) => {
        const xs = ZL + (ZR - ZL) * (io(seg(t, 0.5, 2.0)) - io(seg(t, 9.0, 9.5))), amp = cl((xs - ZL) / 140);
        const u = [], d = [];
        for (let j = 0; j <= N; j++) { const x = ZL + ((xs - ZL) * j) / N, a = Math.sin((Math.PI * j) / N) * amp; u.push([x, SEAM - 26 * a]); d.push([x, SEAM + 16 * a]); }
        mouth.setAttribute("d", pts(u.concat(d.slice().reverse())) + " Z");
        u.push([ZR, SEAM]); d.push([ZR, SEAM]);
        setd(zipA, pts(u)); setd(zipB, pts(d));
        front.setAttribute("d", `M${X0} ${SEAM} H${ZL} ` + pts(d).replace(/^M/, "L") + ` H${X1} V${Y1 - R} Q${X1} ${Y1} ${X1 - R} ${Y1} H${X0 + R} Q${X0} ${Y1} ${X0} ${Y1 - R} Z`);
        tf(slider, xs, SEAM);
        CARDS.forEach(([, cx, rot], i) => {
          const s = 2.1 + i * 0.5, p = seg(t, s, s + 0.85), b = io(seg(t, 8.55 + (2 - i) * 0.08, 9.0 + (2 - i) * 0.08));
          let x = mix(SX, cx, oc(p)), y = mix(SY, CY, ob(p)), sc = 0.4 + 0.6 * oc(p), r = rot * oc(p);
          if (b > 0) { x = mix(cx, SX, b); y = mix(CY, SY, b); sc = mix(1, 0.4, b); r = mix(rot, 0, b); }
          tf(cards[i], x, y, sc, r); cards[i].setAttribute("opacity", t >= s && b < 1 ? 1 : 0);
          const a = 4.05 + i * 0.1, l = seg(t, a, a + 0.45);
          labs[i].setAttribute("opacity", oc(l) * (1 - seg(t, 8.4, 8.6)));
          labs[i].setAttribute("transform", `translate(0 ${14 * (1 - ob(l))})`);
        });
        const sw = t < 2.6 ? 5 * Math.sin((t - 0.5) * 10) * (1 - seg(t, 0.5, 2.6)) * (t > 0.5 ? 1 : 0) : 4 * Math.sin((t - 9) * 12) * Math.sin(Math.PI * seg(t, 9, 9.5));
        tag.setAttribute("transform", `translate(400 470) rotate(${sw} -60 0)`);
      };
    },
  };

  /* ---- 2. a spinning postcard rack, five cards land in its slots ---- */
  SC.postcardrack = {
    dur: 9, still: 7.6,
    build(svg, api) {
      const CX = 400, W = 380, FY0 = 84, FY1 = 470, LIPS = [150, 224, 298, 372, 446], rr = (W / 2) * Math.SQRT2;
      const CARDS = [[BLUE, "Microsoft 365 Copilot"], [YEL, "Munder Difflin"], [SKY, "Gemini"], [MINT, "ChatGPT"], [LIL, "Notion"]];
      el("ellipse", { cx: CX + 8, cy: 532, rx: 112, ry: 16, fill: LIL }, svg);
      el("ellipse", { cx: CX, cy: 524, rx: 112, ry: 16, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
      el("rect", { x: CX - 8, y: FY1 - 4, width: 16, height: 52, rx: 4, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, svg);
      el("rect", { x: CX - 8, y: 56, width: 16, height: 36, rx: 4, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, svg);
      el("circle", { cx: CX, cy: 50, r: 12, fill: YEL, stroke: INK, "stroke-width": 2.5 }, svg);
      const shadow = el("rect", { y: FY0 + 12, height: FY1 - FY0, rx: 12, fill: LIL }, svg);
      const facesLayer = el("g", {}, svg), slotsLayer = el("g", {}, svg);
      const faces = [0, 1, 2, 3].map(() => {
        const f = el("g", {}, facesLayer);
        const bg = el("rect", { y: FY0, height: FY1 - FY0, rx: 12, fill: SOFT, stroke: INK, "stroke-width": 3 }, f);
        const pk = el("g", {}, f);
        const ps = LIPS.map((y) => el("rect", { y, height: 22, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, pk));
        return { f, bg, pk, ps };
      });
      const lift = CARDS.map(() => ({ to: 0, from: 0, at: -9 }));
      const amt = (L, now) => { const k = seg(now - L.at, 0, 0.45); return mix(L.from, L.to, L.to ? ob(k) : oc(k)); };
      const slots = CARDS.map(([col, name], i) => {
        const y = LIPS[i], g = el("g", {}, slotsLayer);
        ring(g, CX - 170, y - 61, 340, 66, 12);
        const outer = el("g", {}, g), inner = el("g", {}, outer);
        const sh = el("rect", { x: CX - 152, y: y - 44, width: 320, height: 74, rx: 8, fill: LIL, opacity: 0 }, inner);
        el("rect", { x: CX - 160, y: y - 54, width: 320, height: 74, rx: 8, fill: col, stroke: INK, "stroke-width": 3 }, inner);
        const label = mono(inner, CX, y - 18, name, { "text-anchor": "middle" }); fit(label, 292);
        const pocket = el("rect", { x: CX - W / 2 + 14, y, width: W - 28, height: 22, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        button(g, `${name}: lift it forward`, () => {
          const now = api.now();
          lift.forEach((L, j) => { const to = j === i ? (L.to ? 0 : 1) : 0; if (to !== L.to) { L.from = amt(L, now); L.to = to; L.at = now; } });
          api.burst(0.6);
        });
        return { outer, inner, sh, label, pocket, y };
      });
      const tip = hint(svg, 578, "Tap a card to lift it forward");
      return (t, now) => {
        const th = -2 * Math.PI * (1 - bk(seg(t, 0.2, 2.1), 0.9));
        let lo = 1e9, hi = -1e9;
        faces.map((F, k) => { const a = th + (k * Math.PI) / 2; return { F, k, c: Math.cos(a), xa: rr * Math.sin(a - Math.PI / 4), xb: rr * Math.sin(a + Math.PI / 4) }; })
          .filter((v) => { const on = v.c > 0.004; v.F.f.setAttribute("display", on ? "inline" : "none"); return on; })
          .sort((a, b) => a.c - b.c)
          .forEach(({ F, k, c, xa, xb }) => {
            facesLayer.appendChild(F.f);
            const s = (xb - xa) / W; lo = Math.min(lo, xa); hi = Math.max(hi, xb);
            F.bg.setAttribute("x", CX + xa); F.bg.setAttribute("width", xb - xa); F.bg.setAttribute("fill", c > 0.55 ? SOFT : "#fff");
            F.ps.forEach((p) => { p.setAttribute("x", CX + xa + 14 * s); p.setAttribute("width", (W - 28) * s); });
            F.pk.setAttribute("display", k === 0 && t >= 2.1 ? "none" : "inline");
          });
        shadow.setAttribute("x", CX + lo + 12); shadow.setAttribute("width", hi - lo);
        if (t >= 8.2) lift.forEach((L) => { if (L.to) { L.from = amt(L, now); L.to = 0; L.at = now; } });
        slots.forEach((S, i) => {
          const s = 2.25 + i * 0.36, p = seg(t, s, s + 0.55), q = io(seg(t, 8.2 + (4 - i) * 0.07, 8.6 + (4 - i) * 0.07));
          S.outer.setAttribute("transform", `translate(${300 * (1 - oc(p)) + 300 * q} ${-70 * (1 - ob(p)) - 40 * q}) rotate(${10 * (1 - oc(p))} ${CX} ${S.y})`);
          S.outer.setAttribute("opacity", seg(t, s, s + 0.08) * (1 - q));
          S.label.setAttribute("opacity", oc(seg(t, s + 0.3, s + 0.55)));
          S.pocket.setAttribute("display", t >= 2.1 ? "inline" : "none");
          const L = amt(lift[i], now), cy = S.y - 14;
          S.inner.setAttribute("transform", `translate(0 ${-40 * L}) translate(${CX} ${cy}) scale(${1 + 0.07 * L}) translate(${-CX} ${-cy})`);
          S.sh.setAttribute("opacity", cl(L));
        });
        tip.setAttribute("opacity", oc(seg(t, 4.4, 4.8)) * (1 - seg(t, 8.2, 8.5)));
      };
    },
  };

  /* ---- 3. a hole punch marks three rows on a ticket ---- */
  SC.ticketpunch = {
    dur: 9, still: 7.8,
    build(svg, api) {
      const HX = 362, ROWS = [230, 300, 370], NAMES = ["your apps", "your models", "your budget"], PARK = [190, 300], A = [2.0, 2.9, 3.8];
      const TP = "M318 150 H682 Q700 150 700 168 V284 A16 16 0 0 0 700 316 V432 Q700 450 682 450 H318 Q300 450 300 432 V316 A16 16 0 0 0 300 284 V168 Q300 150 318 150 Z";
      const tk = el("g", {}, svg);
      el("path", { d: TP, fill: LIL, transform: "translate(10 12)" }, tk);
      el("path", { d: TP, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tk);
      el("path", { d: "M620 172 V428", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, tk);
      el("circle", { cx: 660, cy: 300, r: 20, fill: SKY, stroke: INK, "stroke-width": 2.5 }, tk);
      const rows = ROWS.map((y, i) => {
        el("circle", { cx: HX, cy: y, r: 17, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "3 5" }, tk);
        const hole = el("circle", { cx: HX, cy: y, r: 17, fill: "#fff", stroke: INK, "stroke-width": 2.5, opacity: 0 }, tk);
        const fill = el("circle", { cx: HX, cy: y, r: 0, fill: MINT, stroke: INK, "stroke-width": 2.5 }, tk);
        const pop = [0, 1, 2, 3, 4, 5].map((j) => el("circle", { r: 4, fill: j % 2 ? SKY : MINT, stroke: INK, "stroke-width": 1.5, opacity: 0 }, tk));
        const lab = mono(tk, 410, y + 9, NAMES[i], { "font-size": 26 });
        return { y, hole, fill, pop, lab };
      });
      const pg = el("g", {}, svg);
      ring(pg, -170, -46, 222, 92, 46);
      const psh = el("rect", { x: -150, y: -29, width: 180, height: 58, rx: 29, fill: LIL }, pg);
      el("rect", { x: -150, y: -29, width: 180, height: 58, rx: 29, fill: BLUE, stroke: INK, "stroke-width": 3 }, pg);
      el("rect", { x: -132, y: -14, width: 74, height: 28, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, pg);
      el("circle", { r: 21, fill: "#fff", stroke: INK, "stroke-width": 3 }, pg);
      el("circle", { r: 8, fill: SKY, stroke: INK, "stroke-width": 2 }, pg);
      button(pg, "Reset the ticket and punch it again", () => api.seek(8.2));
      const tip = hint(svg, 540, "Tap the punch to reset the ticket and punch it again");
      const P = [PARK, [HX, ROWS[0]], [HX, ROWS[1]], [HX, ROWS[2]], PARK], M = [[1.4, 1.9], [2.4, 2.85], [3.3, 3.75], [4.2, 4.9]];
      return (t) => {
        const tin = 520 * (1 - bk(seg(t, 0.2, 1.3), 1.2)), tout = 560 * io(seg(t, 8.2, 8.85));
        tk.setAttribute("transform", `translate(${tin - tout} 0)`); tk.setAttribute("opacity", 1 - seg(t, 8.5, 8.85));
        let pos = P[0];
        M.forEach(([a, b], i) => { if (t >= a) { const k = io(seg(t, a, b)); pos = [mix(P[i][0], P[i + 1][0], k), mix(P[i][1], P[i + 1][1], k)]; } });
        let pr = 0, bump = 0;
        A.forEach((a) => { pr = Math.max(pr, oc(seg(t, a, a + 0.12)) * (1 - seg(t, a + 0.18, a + 0.4))); bump = Math.max(bump, Math.sin(Math.PI * seg(t, a + 0.18, a + 0.48))); });
        tf(pg, pos[0], pos[1], 1 - 0.1 * pr + 0.05 * bump);
        psh.setAttribute("transform", `translate(${mix(12, 3, pr)} ${mix(14, 4, pr)})`);
        rows.forEach((R, i) => {
          const a = A[i], k = seg(t, a + 0.5, a + 0.9), pk = seg(t, a + 0.12, a + 0.5);
          R.hole.setAttribute("opacity", t >= a + 0.12 ? 1 : 0);
          R.fill.setAttribute("r", 17 * ob(k));
          R.pop.forEach((n, j) => { const ang = ((j * 60 + 30) * Math.PI) / 180, d = 24 + 30 * oc(pk); n.setAttribute("cx", HX + Math.cos(ang) * d); n.setAttribute("cy", R.y + Math.sin(ang) * d); n.setAttribute("r", 4.5 * (1 - pk)); n.setAttribute("opacity", pk > 0 && pk < 1 ? 1 : 0); });
          R.lab.setAttribute("transform", `translate(${10 * Math.sin(Math.PI * seg(t, a + 0.5, a + 0.85))} 0)`);
        });
        tip.setAttribute("opacity", oc(seg(t, 5.0, 5.4)) * (1 - seg(t, 8.2, 8.5)));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const line = el("path", { stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      const t1 = txt(svg, 64, 150, "AWS Quick", { "font-size": 78, "font-weight": 700 });
      const t2 = txt(svg, 64, 236, "Alternatives", { "font-size": 78, "font-weight": 700 });
      const lw = fit(t2, 560); t1.setAttribute("font-size", t2.getAttribute("font-size"));
      const sub = txt(svg, 64, 320, "Five other places to work with AI agents", { "font-size": 26, "font-weight": 500, fill: MUTE }); fit(sub, 560);
      const chips = [["Quick Docs, Sheets and Slides", MINT], ["Announced 30 Nov 2026", SKY]].map(([s, c], i) => {
        const g = el("g", {}, svg), y = 366 + i * 64;
        const sh = el("rect", { x: 70, y: y + 6, height: 46, rx: 23, fill: LIL }, g);
        const bx = el("rect", { x: 64, y, height: 46, rx: 23, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        el("circle", { cx: 90, cy: y + 23, r: 9, fill: c, stroke: INK, "stroke-width": 2 }, g);
        const wd = tw(mono(g, 110, y + 30, s, { "font-size": 20 })) + 70; sh.setAttribute("width", wd); bx.setAttribute("width", wd);
        return g;
      });
      const DX = 772, DY = 432;
      const fan = [BLUE, YEL, SKY, MINT, LIL].map((c) => {
        const g = el("g", {}, svg);
        el("rect", { x: -38, y: -120, width: 76, height: 130, rx: 10, fill: c, stroke: INK, "stroke-width": 3 }, g);
        el("rect", { x: -24, y: -104, width: 48, height: 10, rx: 5, fill: "#fff" }, g);
        el("rect", { x: -24, y: -86, width: 34, height: 10, rx: 5, fill: "#fff" }, g);
        return g;
      });
      const ANG = [-30, -15, 0, 15, 30];
      const bag = el("g", {}, svg);
      el("rect", { x: DX - 130, y: DY - 12, width: 280, height: 92, rx: 40, fill: LIL }, bag);
      el("rect", { x: DX - 140, y: DY - 22, width: 280, height: 92, rx: 40, fill: SOFT, stroke: INK, "stroke-width": 3 }, bag);
      setd(zip(bag), `M${DX - 104} ${DY - 4} H${DX + 104}`);
      el("rect", { x: DX + 98, y: DY - 2, width: 12, height: 28, rx: 6, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, bag);
      el("rect", { x: DX + 87, y: DY - 15, width: 34, height: 22, rx: 8, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, bag);
      el("path", { d: `M${DX - 54} ${DY + 34} L${DX - 40} ${DY + 18} H${DX + 44} V${DY + 50} H${DX - 40} Z`, fill: LIL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, bag);
      el("circle", { cx: DX - 38, cy: DY + 34, r: 4.5, fill: "#fff", stroke: INK, "stroke-width": 2 }, bag);
      const spark = el("g", {}, svg);
      el("circle", { cx: 664, cy: 262, r: 8, fill: YEL, stroke: INK, "stroke-width": 2.5 }, spark);
      el("circle", { cx: 900, cy: 300, r: 7, fill: MINT, stroke: INK, "stroke-width": 2.5 }, spark);
      el("path", { d: "M872 232 H896 M884 220 V244", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, spark);
      return (t) => {
        [t1, t2].forEach((n, i) => { const k = oc(seg(t, 0.1 + i * 0.1, 0.6 + i * 0.1)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${24 * (1 - k)})`); });
        const u = oc(seg(t, 0.5, 1.0));
        line.setAttribute("d", `M66 264 H${66 + (lw - 4) * u}`); line.setAttribute("opacity", u > 0 ? 1 : 0);
        const ks = oc(seg(t, 0.6, 1.0)); sub.setAttribute("opacity", ks); sub.setAttribute("transform", `translate(0 ${16 * (1 - ks)})`);
        chips.forEach((g, i) => { const a = 0.8 + i * 0.1; g.setAttribute("opacity", seg(t, a, a + 0.2)); g.setAttribute("transform", `translate(${-30 * (1 - ob(seg(t, a, a + 0.5)))} 0)`); });
        const kb = ob(seg(t, 0.3, 0.8)); bag.setAttribute("opacity", seg(t, 0.3, 0.4)); bag.setAttribute("transform", `translate(${DX} ${DY + 24}) scale(${0.8 + 0.2 * kb}) translate(${-DX} ${-DY - 24})`);
        fan.forEach((g, i) => { const a = 1.0 + i * 0.09, k = ob(seg(t, a, a + 0.6)); g.setAttribute("opacity", t >= a ? 1 : 0); g.setAttribute("transform", `translate(${DX} ${DY + 40 * (1 - oc(seg(t, a, a + 0.5)))}) rotate(${ANG[i] * k})`); });
        const kp = ob(seg(t, 1.7, 2.2)); spark.setAttribute("opacity", seg(t, 1.7, 1.8)); spark.setAttribute("transform", `translate(780 270) scale(${kp}) translate(-780 -270)`);
      };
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
    /* reduced motion: hold the still; a tap plays its short reply (burst) or one pass back to the still (seek), then holds again */
    let off = 0, raf = 0, seen = false, held = calm, until = 0, busy = 0;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); if (calm && !held && now >= until) held = true; draw(held ? sc.still : (((now + off) % sc.dur) + sc.dur) % sc.dur, now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && (!held || clock() < busy)) raf = requestAnimationFrame(tick); };
    const api = {
      now: clock,
      seek: (s) => { off = s - clock(); held = false; until = clock() + (sc.still > s ? sc.still - s : sc.dur - s + sc.still); tick(); },
      poke: () => { held = false; until = clock() + sc.dur; tick(); },
      burst: (d) => { busy = clock() + d; tick(); },
    };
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
