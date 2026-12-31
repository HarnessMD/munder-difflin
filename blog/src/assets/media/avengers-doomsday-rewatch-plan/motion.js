/* Bright coded scenes for "What to Watch Before Avengers: Doomsday". Vanilla JS, no library.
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
  const ring = (p, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 8", class: "mg-ring" }, p);
  /* a tag: mono label in a rounded pill with a soft offset shadow, sized to its text */
  const tag = (p, cx, cy, s, fill, size = 24, minW = 0) => {
    const g = el("g", {}, p), sh = el("rect", { fill: SOFT }, g), body = el("rect", { fill, stroke: INK, "stroke-width": 2.5 }, g);
    const t = txt(g, 0, size * 0.36, s, { "text-anchor": "middle", "font-family": MONO, "font-size": size, "font-weight": 700 });
    const h = size * 2.1, fit = () => { const w = Math.max(minW, (t.getComputedTextLength() || s.length * size * 0.6) + size * 1.6); [[sh, 6, 7], [body, 0, 0]].forEach(([r, dx, dy]) => { r.setAttribute("x", -w / 2 + dx); r.setAttribute("y", -h / 2 + dy); r.setAttribute("width", w); r.setAttribute("height", h); r.setAttribute("rx", h / 2); }); };
    fit(); tf(g, cx, cy);
    return { g, t, fit, cx, cy };
  };
  /* a mint tick with a crisp ink outline, drawn around 0,0 */
  const check = (p) => {
    const g = el("g", {}, p), d = "M-15 1 L-5 11 L15 -11";
    el("path", { d, stroke: INK, "stroke-width": 12, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    el("path", { d, stroke: MINT, "stroke-width": 6, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return g;
  };
  const starD = (r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = (-90 + i * 36) * Math.PI / 180, q = i % 2 ? r * 0.47 : r; d += `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(2)} ${(Math.sin(a) * q).toFixed(2)} `; } return d + "Z"; };
  /* lilac calendar body: a card with two binder rings, drawn at x,y */
  const card = (p, x, y, w, h, rx) => {
    el("rect", { x: x + 12, y: y + 14, width: w, height: h, rx, fill: SOFT }, p);
    el("rect", { x, y, width: w, height: h, rx, fill: LIL, stroke: INK, "stroke-width": 3 }, p);
    [0.28, 0.72].forEach((f) => el("rect", { x: x + w * f - 9, y: y - 16, width: 18, height: 38, rx: 9, fill: "#fff", stroke: INK, "stroke-width": 3 }, p));
  };

  const SC = {};

  /* ---- 1. a sky film reel lights up 14 frames on its strip ---- */
  SC.filmreel = {
    dur: 9, still: 9, rs: 1.3,
    build(svg, api) {
      const cx = 180, cy = 222, RR = 120, top = cy - RR + 39, R2 = 120, X2 = 590, END = 240;
      const A = X2 - cx, B = Math.PI * R2, L = A + B + (X2 - END);
      const at = (s) => { if (s <= A) return [cx + s, top, 0]; if (s <= A + B) { const th = (s - A) / R2; return [X2 + R2 * Math.sin(th), top + R2 - R2 * Math.cos(th), (th * 180) / Math.PI]; } return [X2 - (s - A - B), top + 2 * R2, 180]; };
      const sp = (o, e) => `M${cx} ${top - o} H${X2} A${R2 + o} ${R2 + o} 0 0 1 ${X2} ${top + 2 * R2 + o} H${e}`;
      const strip = [el("path", { d: sp(0, END - 3), stroke: INK, "stroke-width": 78, fill: "none", pathLength: 1000, "stroke-dasharray": "1000 1000" }, svg), el("path", { d: sp(0, END), stroke: "#fff", "stroke-width": 72, fill: "none", pathLength: 1000, "stroke-dasharray": "1000 1000" }, svg)];
      const holes = [29, -29].map((o) => el("path", { d: sp(o, END + 8), stroke: MUTE, "stroke-width": 6, fill: "none", "stroke-linecap": "round", "stroke-dasharray": "0.1 15" }, svg));
      const s0 = 148, pitch = (L - 40 - s0) / 13;
      const frames = Array.from({ length: 14 }, (_, i) => {
        const [x, y, a] = at(s0 + i * pitch), g = el("g", {}, svg);
        el("rect", { x: -28, y: -22, width: 56, height: 44, rx: 7, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        const lit = el("rect", { x: -28, y: -22, width: 56, height: 44, rx: 7, fill: YEL, stroke: INK, "stroke-width": 2.5, opacity: 0 }, g);
        return { g, lit, x, y, a };
      });
      const reel = el("g", {}, svg);
      el("circle", { r: RR + 16, fill: "#fff", "fill-opacity": 0 }, reel);
      el("circle", { r: RR + 14, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "5 8", class: "mg-ring" }, reel);
      el("circle", { cx: 9, cy: 11, r: RR, fill: SOFT }, reel);
      el("circle", { r: RR, fill: SKY, stroke: INK, "stroke-width": 3 }, reel);
      const spin = el("g", {}, reel);
      el("circle", { r: RR - 16, fill: "none", stroke: INK, "stroke-width": 2 }, spin);
      for (let i = 0; i < 5; i++) { const a = (i * 72 * Math.PI) / 180; el("circle", { cx: Math.cos(a) * 62, cy: Math.sin(a) * 62, r: 25, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, spin); }
      for (let i = 0; i < 5; i++) { const a = ((36 + i * 72) * Math.PI) / 180; el("path", { d: `M${Math.cos(a) * 82} ${Math.sin(a) * 82} L${Math.cos(a) * 96} ${Math.sin(a) * 96}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, spin); }
      el("circle", { r: 18, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, spin);
      el("circle", { r: 6, fill: LIL, stroke: INK, "stroke-width": 2 }, spin);
      button(reel, "Film reel: tap to spin it back and dim every frame", () => api.rewind(SC.filmreel.rs));
      const count = tag(svg, 190, 486, "14 films", BLUE, 26, 210), date = tag(svg, 420, 486, "Fri 18 Dec", MINT, 26, 210);
      const T = (i) => 1.5 + i * 0.38;
      return (t) => {
        const pin = ob(seg(t, 0, 0.55));
        tf(reel, cx, cy, 0.6 + 0.4 * pin); reel.setAttribute("opacity", cl(seg(t, 0, 0.2)));
        const d = oc(seg(t, 0.25, 1.0));
        strip.forEach((p) => p.setAttribute("stroke-dashoffset", 1000 * (1 - d)));
        holes.forEach((p) => p.setAttribute("opacity", oc(seg(t, 0.85, 1.15))));
        spin.setAttribute("transform", `rotate(${io(seg(t, 1.25, 7.0)) * 900})`);
        let n = 0;
        frames.forEach((f, i) => {
          const show = oc(seg(t, 0.45 + i * 0.06, 0.75 + i * 0.06)), k = seg(t, T(i), T(i) + 0.32);
          if (t >= T(i) + 0.08) n = i + 1;
          tf(f.g, f.x, f.y, (0.7 + 0.3 * show) * (1 + 0.16 * Math.sin(Math.PI * k)), f.a);
          f.g.setAttribute("opacity", show); f.lit.setAttribute("opacity", oc(cl(k * 1.6)));
        });
        const cp = ob(seg(t, 1.45, 1.95)), bump = n ? 0.07 * Math.sin(Math.PI * seg(t, T(n - 1) + 0.08, T(n - 1) + 0.38)) : 0;
        count.t.textContent = n === 1 ? "1 film" : `${Math.max(1, n)} films`; count.fit();
        tf(count.g, count.cx, count.cy + 24 * (1 - cp), (0.85 + 0.15 * cp) * (1 + bump)); count.g.setAttribute("opacity", cl(seg(t, 1.45, 1.7)));
        const dp = ob(seg(t, 6.95, 7.55));
        tf(date.g, date.cx, date.cy + 30 * (1 - dp), 0.85 + 0.15 * dp); date.g.setAttribute("opacity", cl(seg(t, 6.95, 7.2)));
      };
    },
  };

  /* ---- 2. a lilac calendar ticks off 14 evenings, then a star on Fri 18 Dec ---- */
  SC.calendar = {
    dur: 9.5, still: 9.5, rs: 1.6,
    build(svg, api) {
      const X = 60, Y = 110, W = 680, H = 372, C = 84, G = 10, gx = 76, gy = Y + 80;
      const cal = el("g", {}, svg);
      el("rect", { x: X - 6, y: Y - 6, width: W + 26, height: H + 28, rx: 30, fill: "#fff", "fill-opacity": 0 }, cal);
      ring(cal, X - 14, Y - 30, W + 28, H + 58, 34);
      card(cal, X, Y, W, H, 28);
      const head = txt(cal, 400, Y + 50, "Fri 4 Dec to Thu 17 Dec", { "text-anchor": "middle", "font-size": 34, "font-weight": 700 });
      const cells = Array.from({ length: 15 }, (_, i) => {
        const x = gx + (i % 7) * (C + G), y = gy + Math.floor(i / 7) * (C + G), g = el("g", {}, cal);
        el("rect", { x: 0, y: 0, width: C, height: C, rx: 14, fill: i < 14 ? "#fff" : SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        let mark;
        if (i < 14) { txt(g, 14, 34, String(4 + i), { "font-size": 26, "font-weight": 600 }); mark = check(g); }
        else { mark = el("path", { d: starD(34), fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g); }
        return { g, mark, x, y };
      });
      const count = tag(cal, 622, gy + 2 * (C + G) + C / 2, "14 evenings", SKY, 24, 204);
      const lab = txt(cal, gx + C + 22, gy + 2 * (C + G) + C / 2 + 9, "Fri 18 Dec", { "font-family": MONO, "font-size": 25, "font-weight": 700 });
      button(cal, "Calendar: tap to clear the ticks and start again from Fri 4 Dec", () => api.rewind(SC.calendar.rs));
      const T = (i) => 1.8 + i * 0.36;
      return (t) => {
        const p = ob(seg(t, 0, 0.6));
        cal.setAttribute("transform", `translate(0 ${40 * (1 - p)})`); cal.setAttribute("opacity", cl(seg(t, 0, 0.25)));
        const hp = oc(seg(t, 0.3, 0.7)); head.setAttribute("opacity", hp); head.setAttribute("transform", `translate(0 ${12 * (1 - hp)})`);
        let n = 0;
        cells.forEach((c, i) => {
          const s = ob(seg(t, 0.45 + i * 0.06, 0.75 + i * 0.06));
          c.g.setAttribute("transform", `translate(${c.x + C / 2} ${c.y + C / 2}) scale(${0.6 + 0.4 * s}) translate(${-C / 2} ${-C / 2})`);
          c.g.setAttribute("opacity", cl(seg(t, 0.45 + i * 0.06, 0.6 + i * 0.06)));
          if (i < 14) {
            const k = seg(t, T(i), T(i) + 0.34); if (t >= T(i) + 0.1) n = i + 1;
            c.mark.setAttribute("transform", `translate(57 ${58 - 18 * (1 - oc(k))}) scale(${ob(k)})`); c.mark.setAttribute("opacity", cl(k * 4));
          } else {
            const k = seg(t, 6.95, 7.6);
            c.mark.setAttribute("transform", `translate(${C / 2} ${C / 2 + 2}) rotate(${-40 * (1 - oc(k))}) scale(${ob(k)})`); c.mark.setAttribute("opacity", cl(k * 4));
          }
        });
        const cp = ob(seg(t, 1.75, 2.25)), bump = n ? 0.07 * Math.sin(Math.PI * seg(t, T(n - 1) + 0.1, T(n - 1) + 0.4)) : 0;
        count.t.textContent = n === 1 ? "1 evening" : `${Math.max(1, n)} evenings`; count.fit();
        tf(count.g, count.cx, count.cy + 20 * (1 - cp), (0.85 + 0.15 * cp) * (1 + bump)); count.g.setAttribute("opacity", cl(seg(t, 1.75, 2)));
        const lp = ob(seg(t, 7.45, 7.95)); lab.setAttribute("opacity", cl(seg(t, 7.45, 7.65))); lab.setAttribute("transform", `translate(${-24 * (1 - lp)} 0)`);
      };
    },
  };

  /* ---- 3. a yellow ticket tears, flips and becomes the opening week checklist ---- */
  SC.ticket = {
    dur: 8.5, still: 8.5, rs: 1.0,
    build(svg, api) {
      const X = 70, Y = 196, H = 280, P = 420, X2 = 700, n = 18, r = 24, fcx = (P + X2) / 2;
      const mainD = `M${X + r} ${Y} H${P - n} A${n} ${n} 0 0 0 ${P} ${Y + n} V${Y + H - n} A${n} ${n} 0 0 0 ${P - n} ${Y + H} H${X + r} Q${X} ${Y + H} ${X} ${Y + H - r} V${Y + r} Q${X} ${Y} ${X + r} ${Y} Z`;
      const stubD = `M${P} ${Y + n} A${n} ${n} 0 0 0 ${P + n} ${Y} H${X2 - r} Q${X2} ${Y} ${X2} ${Y + r} V${Y + H - r} Q${X2} ${Y + H} ${X2 - r} ${Y + H} H${P + n} A${n} ${n} 0 0 0 ${P} ${Y + H - n} Z`;
      const tk = el("g", {}, svg);
      el("rect", { x: 40, y: Y - 20, width: 720, height: H + 40, rx: 30, fill: "#fff", "fill-opacity": 0 }, tk);
      ring(tk, 34, Y - 22, 732, H + 46, 32);
      const main = el("g", {}, tk);
      el("path", { d: mainD, fill: SOFT, transform: "translate(9 11)" }, main);
      el("path", { d: mainD, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, main);
      const day = txt(main, (X + P) / 2, Y + H / 2 + 14, "Fri 18 Dec", { "text-anchor": "middle", "font-size": 56, "font-weight": 700 });
      el("rect", { x: X + 70, y: Y + H / 2 + 44, width: P - X - 140, height: 10, rx: 5, fill: "#fff", stroke: INK, "stroke-width": 2 }, main);
      const stub = el("g", {}, tk), flip = el("g", {}, stub);
      el("path", { d: stubD, fill: SOFT, transform: "translate(9 11)" }, flip);
      el("path", { d: stubD, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, flip);
      const front = el("g", {}, flip);
      el("rect", { x: fcx - 66, y: Y + H / 2 - 50, width: 132, height: 100, rx: 14, fill: LIL, stroke: INK, "stroke-width": 3 }, front);
      for (let i = 0; i < 5; i++) [Y + H / 2 - 42, Y + H / 2 + 30].forEach((y) => el("rect", { x: fcx - 52 + i * 22, y, width: 12, height: 12, rx: 3, fill: "#fff", stroke: INK, "stroke-width": 2 }, front));
      el("rect", { x: fcx - 40, y: Y + H / 2 - 20, width: 80, height: 40, rx: 8, fill: SKY, stroke: INK, "stroke-width": 2.5 }, front);
      const back = el("g", {}, flip);
      const rows = ["Tickets", "Watch party", "Spoiler rule", "Recap notes"].map((s, i) => {
        const y = Y + 22 + i * 62;
        el("rect", { x: P + 18, y, width: X2 - P - 36, height: 48, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, back);
        txt(back, P + 36, y + 31, s, { "font-family": MONO, "font-size": 21, "font-weight": 700 });
        el("circle", { cx: X2 - 46, cy: y + 24, r: 18, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, back);
        const m = check(back);
        return { m, x: X2 - 46, y: y + 24 };
      });
      const seam = el("g", {}, tk), cover = el("rect", { x: P - 3, y: Y + n + 1, width: 6, height: H - 2 * n - 2, fill: YEL }, seam);
      const perf = el("path", { d: `M${P} ${Y + n + 10} V${Y + H - n - 10}`, stroke: INK, "stroke-width": 4, "stroke-linecap": "round", "stroke-dasharray": "0.1 13" }, seam);
      const when = tag(svg, fcx + 30, Y - 60, "Mon 14 Dec", BLUE, 25, 210);
      button(tk, "Ticket: tap to join the halves and clear the ticks", () => api.rewind(SC.ticket.rs));
      const T = (i) => 3.7 + i * 0.55;
      return (t) => {
        const p = ob(seg(t, 0, 0.7));
        tk.setAttribute("transform", `translate(0 ${44 * (1 - p)})`); tk.setAttribute("opacity", cl(seg(t, 0, 0.25)));
        const dp = ob(seg(t, 0.4, 0.85)); day.setAttribute("opacity", cl(seg(t, 0.4, 0.6))); day.setAttribute("transform", `translate(0 ${16 * (1 - dp)})`);
        perf.setAttribute("stroke-dashoffset", -26 * io(seg(t, 1.0, 1.6)));
        const tension = Math.sin(Math.PI * seg(t, 1.0, 1.6)) * Math.sin(seg(t, 1.0, 1.6) * 30);
        const tear = oc(seg(t, 1.6, 2.3)), fk = io(seg(t, 2.4, 3.3)), sx = Math.abs(Math.cos(Math.PI * fk));
        main.setAttribute("transform", `translate(${-20 * tear} 0)`); seam.setAttribute("transform", `translate(${-20 * tear} 0)`); cover.setAttribute("opacity", 1 - cl(tear * 6));
        const dx = 22 * tear + 8 * fk, dy = 16 * tear * (1 - fk), rot = 7 * tear * (1 - fk) + 1.2 * tension;
        stub.setAttribute("transform", `translate(${dx} ${dy}) rotate(${rot} ${fcx} ${Y + H / 2})`);
        flip.setAttribute("transform", `translate(${fcx} 0) scale(${Math.max(0.02, sx)} 1) translate(${-fcx} 0)`);
        front.setAttribute("opacity", fk < 0.5 ? 1 : 0); back.setAttribute("opacity", fk < 0.5 ? 0 : 1);
        rows.forEach((w, i) => { const k = seg(t, T(i), T(i) + 0.34); w.m.setAttribute("transform", `translate(${w.x} ${w.y - 16 * (1 - oc(k))}) scale(${0.6 * ob(k)})`); w.m.setAttribute("opacity", cl(k * 4)); });
        const wp = ob(seg(t, 6.0, 6.6));
        tf(when.g, when.cx, when.cy - 30 * (1 - wp), 0.85 + 0.15 * wp); when.g.setAttribute("opacity", cl(seg(t, 6.0, 6.25)));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const lines = ["What to Watch", "Before Avengers:", "Doomsday"].map((s, i) => txt(svg, 56, 122 + i * 60, s, { "font-size": 52, "font-weight": 700 }));
      const bar = el("path", { d: "M58 268 H230", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round" }, svg);
      const sub = ["A rewatch calendar, an opening week", "checklist and a recap plan"].map((s, i) => txt(svg, 56, 312 + i * 32, s, { "font-size": 23, "font-weight": 500, fill: MUTE }));
      const chip = (y, s, fill) => { const g = el("g", {}, svg), t = txt(g, 76, y + 27, s, { "font-family": MONO, "font-size": 17, "font-weight": 700 }), w = (t.getComputedTextLength() || s.length * 10.2) + 40; g.insertBefore(el("rect", { x: 56, y, width: w, height: 40, rx: 20, fill, stroke: INK, "stroke-width": 2.5 }), t); g.insertBefore(el("rect", { x: 61, y: y + 6, width: w, height: 40, rx: 20, fill: SOFT }), g.firstChild); return g; };
      const chips = [chip(372, "In US cinemas Fri 18 Dec", YEL), chip(424, "14 films in Marvel's guide", SKY)];
      const cal = el("g", {}, svg), X = 584, Y = 168, C = 40, G = 6, gx = X + 10, gy = Y + 40;
      card(cal, X, Y, 336, 40 + 3 * C + 2 * G + 14, 22);
      const ticks = Array.from({ length: 14 }, (_, i) => { const x = gx + (i % 7) * (C + G), y = gy + Math.floor(i / 7) * (C + G); el("rect", { x, y, width: C, height: C, rx: 9, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, cal); const m = check(cal); return { m, x: x + C / 2, y: y + C / 2 + 1 }; });
      const sy = gy + 2 * (C + G);
      el("rect", { x: gx, y: sy, width: C, height: C, rx: 9, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, cal);
      const star = el("path", { d: starD(17), fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, cal);
      const lab = txt(cal, gx + C + 14, sy + 27, "Fri 18 Dec", { "font-family": MONO, "font-size": 18, "font-weight": 700 });
      return (t) => {
        lines.forEach((n, i) => { const k = oc(seg(t, 0.05 + i * 0.09, 0.5 + i * 0.09)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${18 * (1 - k)})`); });
        bar.setAttribute("opacity", oc(seg(t, 0.35, 0.6)));
        sub.forEach((n, i) => n.setAttribute("opacity", oc(seg(t, 0.4 + i * 0.08, 0.8 + i * 0.08))));
        chips.forEach((g, i) => { const k = ob(seg(t, 0.6 + i * 0.1, 1.0 + i * 0.1)); g.setAttribute("opacity", cl(seg(t, 0.6 + i * 0.1, 0.75 + i * 0.1))); g.setAttribute("transform", `translate(${-20 * (1 - k)} 0)`); });
        const cp = ob(seg(t, 0.2, 0.8)); cal.setAttribute("opacity", cl(seg(t, 0.2, 0.4))); cal.setAttribute("transform", `translate(0 ${30 * (1 - cp)})`);
        ticks.forEach((w, i) => { const k = seg(t, 0.85 + i * 0.07, 1.15 + i * 0.07); w.m.setAttribute("transform", `translate(${w.x} ${w.y}) scale(${0.62 * ob(k)})`); w.m.setAttribute("opacity", cl(k * 4)); });
        const sk = seg(t, 1.95, 2.45); star.setAttribute("transform", `translate(${gx + C / 2} ${sy + C / 2 + 1}) rotate(${-40 * (1 - oc(sk))}) scale(${ob(sk)})`); star.setAttribute("opacity", cl(sk * 4));
        lab.setAttribute("opacity", oc(seg(t, 2.35, 2.65)));
      };
    },
  };

  /* ---- player: plays once in view and holds the calm final frame; a tap rewinds smoothly, then replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let off = 0, raf = 0, seen = false, held = calm, started = false, rw = null, cleared = false;
    const RW = 1.1, base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const at = () => {
      const now = clock();
      if (calm) return cleared ? sc.rs || 0 : sc.still;
      if (rw) { const s = (now - rw.at) / RW; if (s < 1) return rw.from + (rw.to - rw.from) * io(s); off = rw.to - now; rw = null; }
      return held ? sc.still : cl(now + off, 0, sc.dur);
    };
    const frame = () => draw(at(), clock());
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held && (rw || clock() + off < sc.dur)) raf = requestAnimationFrame(tick); };
    const api = {
      now: clock,
      seek: (s) => { rw = null; off = s - clock(); held = false; tick(); },
      poke: () => { held = false; tick(); },
      rewind: (to) => { if (calm) { cleared = !cleared; frame(); return; } rw = { from: at(), to, at: clock() }; held = false; tick(); },
    };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (!started) { started = true; off = -clock(); } tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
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
