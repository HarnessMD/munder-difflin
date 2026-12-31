/* Bright coded scenes for "Gemini 4 Live: Price, API and Where to Use It". Vanilla JS, no library.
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
  /* shared bits: a damped wobble, a text fitter, a quiet hint, a focus ring and an invisible tap pad */
  const damp = (s, f, k) => (s > 0 ? Math.exp(-k * s) * Math.sin(f * s) : 0);
  const fit = (n, max, min = 14) => { let s = parseFloat(n.getAttribute("font-size")); while (s > min && n.getComputedTextLength() > max) { s -= 0.5; n.setAttribute("font-size", s); } return n; };
  const hint = (p, x, y, s) => txt(p, x, y, s, { "text-anchor": "end", "font-size": 16, "font-weight": 500, fill: MUTE });
  const ring = (p, a) => el("rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "3 7", class: "mg-ring" }, a), p);
  const pad = (p, a) => el("rect", Object.assign({ fill: "#fff", "fill-opacity": 0 }, a), p);
  const mono = (a = {}) => Object.assign({ "font-family": MONO, "font-size": 20, "font-weight": 500 }, a);

  const SC = {};

  /* ---- 1. two walkie talkies: the pause before each answer, drawn to scale ---- */
  SC.walkietalkie = {
    dur: 9, still: 8,
    build(svg, api) {
      const stage = el("g", {}, svg);
      hint(stage, 760, 44, "tap a walkie talkie");
      const SY = 404, T0 = 1.8, PX = 200, SLOW = 2, R = [24, 42, 60];
      const V = [
        { cx: 210, x0: 90, col: LIL, name: "Gemini 3.8 Live", sec: 1.2, mark: "over a second" },
        { cx: 590, x0: 470, col: MINT, name: "Gemini 4 Live", sec: 0.39, mark: "0.39 seconds" },
      ];
      const arc = (x, y, r) => `M${x - 0.7071 * r} ${y - 0.7071 * r} A${r} ${r} 0 0 1 ${x + 0.7071 * r} ${y - 0.7071 * r}`;
      V.forEach((v) => {
        const g = el("g", {}, stage), cx = v.cx;
        v.ax = cx - 36;
        pad(g, { x: cx - 84, y: 90, width: 168, height: 324, rx: 26 });
        ring(g, { x: cx - 84, y: 90, width: 168, height: 324, rx: 26 });
        el("rect", { x: cx - 50, y: 230, width: 116, height: 182, rx: 22, fill: LIL }, g);
        el("rect", { x: v.ax - 9, y: 112, width: 18, height: 124, rx: 9, fill: SOFT, stroke: INK, "stroke-width": 3 }, g);
        el("rect", { x: cx - 67, y: 292, width: 14, height: 46, rx: 5, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
        el("rect", { x: cx - 58, y: 222, width: 116, height: 190, rx: 22, fill: SOFT, stroke: INK, "stroke-width": 3 }, g);
        el("rect", { x: cx - 42, y: 256, width: 84, height: 60, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        [272, 286, 300].forEach((y) => el("path", { d: `M${cx - 26} ${y} H${cx + 26}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g));
        v.led = el("circle", { cx: cx + 34, cy: 239, r: 8, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        v.btn = el("g", {}, g);
        el("circle", { r: 24, fill: v.col, stroke: INK, "stroke-width": 3 }, v.btn);
        v.g = g;
      });
      const shelf = el("g", {}, stage);
      el("rect", { x: 70, y: SY + 8, width: 676, height: 26, rx: 9, fill: LIL }, shelf);
      el("rect", { x: 62, y: SY, width: 676, height: 26, rx: 9, fill: SKY, stroke: INK, "stroke-width": 3 }, shelf);
      V.forEach((v) => {
        v.waves = R.map(() => { const a = el("g", {}, stage); return { a, o: el("path", { fill: "none", stroke: INK, "stroke-width": 11, "stroke-linecap": "round" }, a), c: el("path", { fill: "none", stroke: v.col, "stroke-width": 6, "stroke-linecap": "round" }, a) }; });
        v.lab = txt(stage, v.x0, 476, v.name, mono({ "font-size": 22, "font-weight": 700 }));
        v.L = v.sec * PX;
        v.trk = el("g", {}, stage);
        el("rect", { x: v.x0, y: 500, width: v.L, height: 22, rx: 11, fill: SOFT }, v.trk);
        v.fill = el("rect", { x: v.x0, y: 500, width: 0, height: 22, rx: 11, fill: v.col }, v.trk);
        el("rect", { x: v.x0, y: 500, width: v.L, height: 22, rx: 11, fill: "none", stroke: INK, "stroke-width": 2.5 }, v.trk);
        v.mk = txt(stage, v.x0, 558, v.mark, mono());
      });
      const tag = el("g", {}, stage), tagIn = el("g", { transform: "translate(0 -54)" }, tag);
      const tp = "M-72 -54 H90 Q100 -54 100 -44 V44 Q100 54 90 54 H-72 L-100 24 V-24 Z";
      el("path", { d: tp, fill: LIL, transform: "translate(7 7)" }, tagIn);
      el("path", { d: tp, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tagIn);
      el("circle", { cx: -76, cy: 0, r: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tagIn);
      el("path", { d: "M-76 -8 C-98 -44 -66 -86 -38 -70", fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, tagIn);
      fit(txt(tagIn, 16, -8, "more than", { "text-anchor": "middle", "font-size": 21, "font-weight": 600 }), 150);
      fit(txt(tagIn, 16, 28, "3x faster", { "text-anchor": "middle", "font-size": 31, "font-weight": 700 }), 150);
      const rep = [-99, -99];
      V.forEach((v, j) => button(v.g, `${v.name}: replay its wave`, () => { rep[j] = api.now(); api.poke(v.sec * SLOW + 1.8); }));
      return (t, now) => {
        stage.setAttribute("opacity", 1 - io(seg(t, 8.2, 8.9)));
        const sh = oc(seg(t, 0, 0.5)); shelf.setAttribute("opacity", sh); tf(shelf, 0, 20 * (1 - sh));
        V.forEach((v, j) => {
          const d = ob(seg(t, 0.25 + j * 0.12, 0.85 + j * 0.12));
          v.g.setAttribute("opacity", seg(t, 0.25 + j * 0.12, 0.4 + j * 0.12)); tf(v.g, 0, -70 * (1 - d));
          const lk = oc(seg(t, 0.95 + j * 0.12, 1.45 + j * 0.12)); v.lab.setAttribute("opacity", lk); tf(v.lab, -16 * (1 - lk), 0);
          v.trk.setAttribute("opacity", oc(seg(t, 1.1 + j * 0.12, 1.5 + j * 0.12)));
          const P = v.sec * SLOW, s = now - rep[j];
          let fill, since, press, fade = 1, mk;
          if (s >= 0 && s < P + 1.8) {
            if (s < 0.3) { fill = 1 - io(s / 0.3); since = 9; fade = 1 - s / 0.3; press = -1; }
            else { fill = seg(s, 0.35, 0.35 + P); since = s - 0.35 - P; press = s - 0.35; }
            mk = 1;
          } else { fill = seg(t, T0, T0 + P); since = t - T0 - P; press = t - T0; mk = oc(seg(since, 0.05, 0.45)); }
          v.fill.setAttribute("width", v.L * fill);
          v.mk.setAttribute("opacity", mk); tf(v.mk, 0, 10 * (1 - mk));
          tf(v.btn, v.cx, 358, 1 - 0.14 * Math.sin(Math.PI * seg(press, 0, 0.25)));
          v.led.setAttribute("fill", since >= 0 && fade > 0.5 ? v.col : SOFT);
          v.waves.forEach((w, i) => {
            const k = seg(since, i * 0.1, i * 0.1 + 0.55), r = R[i] * (0.35 + 0.65 * ob(k)), d2 = arc(v.ax, 112, r);
            w.o.setAttribute("d", d2); w.c.setAttribute("d", d2);
            w.a.setAttribute("opacity", seg(since, i * 0.1, i * 0.1 + 0.12) * fade);
          });
        });
        const tk = seg(t, 4.6, 5.0);
        tag.setAttribute("opacity", seg(t, 4.6, 4.66));
        tf(tag, 400, SY - 470 * (1 - tk * tk), 1, -6 * damp(t - 5.0, 12, 5));
      };
    },
  };

  /* ---- 2. headphones on a stand: the dial turns down, then the cups glow ---- */
  SC.headphones = {
    dur: 9, still: 8,
    build(svg, api) {
      const stage = el("g", {}, svg);
      hint(stage, 760, 48, "tap the headphones");
      const FY = 576, CX = 340, DY = 506, DR = 80, A0 = -12, A1 = -168;
      const floor = el("rect", { x: -10, y: FY, width: 820, height: 40, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, stage);
      const pole = el("g", {}, stage);
      el("rect", { x: 331, y: 168, width: 18, height: 240, fill: SOFT, stroke: INK, "stroke-width": 3 }, pole);
      el("rect", { x: 304, y: 158, width: 72, height: 18, rx: 9, fill: SOFT, stroke: INK, "stroke-width": 3 }, pole);
      const plinth = el("g", {}, stage);
      el("rect", { x: 120, y: 414, width: 460, height: FY - 414, rx: 22, fill: LIL }, plinth);
      el("rect", { x: 110, y: 404, width: 460, height: FY - 404, rx: 22, fill: SOFT, stroke: INK, "stroke-width": 3 }, plinth);
      const dial = el("g", {}, stage), face = `M${CX - DR} ${DY} A${DR} ${DR} 0 0 1 ${CX + DR} ${DY} Z`;
      el("path", { d: face, fill: LIL, transform: "translate(6 6)" }, dial);
      el("path", { d: face, fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, dial);
      for (let a = 1; a < 8; a++) { const q = Math.PI + (a * Math.PI) / 8, c = Math.cos(q), s = Math.sin(q); el("path", { d: `M${CX + c * 56} ${DY + s * 56} L${CX + c * 68} ${DY + s * 68}`, stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, dial); }
      const needle = el("g", {}, dial);
      el("path", { d: "M0 0 H64", stroke: INK, "stroke-width": 7, "stroke-linecap": "round" }, needle);
      el("circle", { cx: CX, cy: DY, r: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, dial);
      const lab = (x, a, b) => { const g = el("g", {}, stage); return { g, l: [txt(g, x, 540, a, mono({ "text-anchor": "middle" })), txt(g, x, 564, b, mono({ "text-anchor": "middle" }))] }; };
      const lo = lab(CX - DR, "under two", "seconds"), hi = lab(CX + DR, "over three", "seconds");
      const hp = el("g", {}, stage), hpIn = el("g", {}, hp);
      pad(hp, { x: 186, y: 104, width: 308, height: 230, rx: 28 });
      ring(hp, { x: 186, y: 104, width: 308, height: 230, rx: 28 });
      const band = "M262 236 C262 117 418 117 418 236";
      el("path", { d: band, fill: "none", stroke: INK, "stroke-width": 22 }, hpIn);
      el("path", { d: band, fill: "none", stroke: SKY, "stroke-width": 15 }, hpIn);
      const cups = [[262, 284, 1], [418, 378, -1]].map(([x, cx2, side]) => {
        el("rect", { x: cx2, y: 238, width: 18, height: 70, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, hpIn);
        el("rect", { x: x - 26, y: 226, width: 52, height: 94, rx: 22, fill: SKY, stroke: INK, "stroke-width": 3 }, hpIn);
        const glow = el("rect", { x: x - 26, y: 226, width: 52, height: 94, rx: 22, fill: MINT, stroke: INK, "stroke-width": 3 }, hpIn);
        const marks = [-25, 0, 25].map((d) => { const q = ((side > 0 ? 180 : 0) + d) * Math.PI / 180, g = el("g", {}, hpIn); return { g, q, x, o: el("path", { stroke: INK, "stroke-width": 10, "stroke-linecap": "round" }, g), c: el("path", { stroke: MINT, "stroke-width": 5, "stroke-linecap": "round" }, g) }; });
        return { glow, marks };
      });
      const card = el("g", {}, stage);
      el("rect", { x: -77, y: -152, width: 170, height: 152, rx: 16, fill: LIL }, card);
      el("rect", { x: -85, y: -160, width: 170, height: 160, rx: 16, fill: YEL, stroke: INK, "stroke-width": 3 }, card);
      txt(card, 0, -114, "more than", mono({ "text-anchor": "middle" }));
      txt(card, 0, -48, "70", { "text-anchor": "middle", "font-size": 62, "font-weight": 700 });
      txt(card, 0, -16, "languages", mono({ "text-anchor": "middle" }));
      let rep = -99, a0 = A0, g0 = 0, lastA = A0, lastG = 0;
      button(hp, "Headphones: turn the dial again", () => { rep = api.now(); a0 = lastA; g0 = lastG; api.poke(3.8); });
      return (t, now) => {
        stage.setAttribute("opacity", 1 - io(seg(t, 8.2, 8.9)));
        floor.setAttribute("opacity", oc(seg(t, 0, 0.4)));
        const pk = oc(seg(t, 0.1, 0.6)); plinth.setAttribute("opacity", pk); tf(plinth, 0, 24 * (1 - pk));
        const ok = oc(seg(t, 0.22, 0.72)); pole.setAttribute("opacity", ok); tf(pole, 0, 30 * (1 - ok));
        const dk = ob(seg(t, 0.34, 0.9)), dsc = 0.6 + 0.4 * dk;
        dial.setAttribute("opacity", seg(t, 0.34, 0.46)); dial.setAttribute("transform", `translate(${CX} ${DY}) scale(${dsc}) translate(${-CX} ${-DY})`);
        [lo, hi].forEach((L, i) => { const k = oc(seg(t, 0.46 + i * 0.1, 0.9 + i * 0.1)); L.g.setAttribute("opacity", k); tf(L.g, 0, 10 * (1 - k)); });
        const hk = oc(seg(t, 0.6, 1.2));
        hp.setAttribute("opacity", seg(t, 0.6, 0.72)); tf(hp, 0, -260 * (1 - hk));
        let rock = 6 * damp(t - 1.2, 10, 4), a, g, mk;
        const s = now - rep;
        if (s >= 0 && s < 3.8) {
          a = s < 0.5 ? a0 + (A0 - a0) * io(s / 0.5) : A0 + (A1 - A0) * io(seg(s, 0.6, 2.6)) - 8 * damp(s - 2.6, 12, 5);
          g = s < 2.7 ? g0 * (1 - io(seg(s, 0, 0.4))) : oc(seg(s, 2.7, 3.3));
          mk = s < 2.7 ? g : ob(seg(s, 2.75, 3.3));
          rock += 5 * damp(s, 10, 4);
        } else {
          a = A0 + (A1 - A0) * io(seg(t, 1.9, 4.3)) - 8 * damp(t - 4.3, 12, 5);
          g = oc(seg(t, 5.0, 5.6)); mk = ob(seg(t, 5.05, 5.6));
        }
        lastA = a; lastG = g;
        tf(needle, CX, DY, 1, a);
        const low = (a - A0) / (A1 - A0) > 0.5;
        lo.l.forEach((n) => { n.setAttribute("fill", low ? INK : MUTE); n.setAttribute("font-weight", low ? 700 : 500); });
        hi.l.forEach((n) => { n.setAttribute("fill", low ? MUTE : INK); n.setAttribute("font-weight", low ? 500 : 700); });
        hpIn.setAttribute("transform", `rotate(${rock} ${CX} 158)`);
        cups.forEach((c) => {
          c.glow.setAttribute("opacity", g);
          c.marks.forEach((m) => { const r2 = 44 + 16 * mk, d = `M${m.x + Math.cos(m.q) * 42} ${273 + Math.sin(m.q) * 42} L${m.x + Math.cos(m.q) * r2} ${273 + Math.sin(m.q) * r2}`; m.o.setAttribute("d", d); m.c.setAttribute("d", d); m.g.setAttribute("opacity", cl(mk * 3)); });
        });
        const ck = seg(t, 4.6, 5.0);
        card.setAttribute("opacity", seg(t, 4.6, 4.65));
        tf(card, 685, FY - 600 * (1 - ck * ck), 1, 5 * damp(t - 5.0, 12, 5));
      };
    },
  };

  /* ---- 3. a string of bunting: one flag for each place to use it ---- */
  SC.bunting = {
    dur: 8, still: 7,
    build(svg, api) {
      const stage = el("g", {}, svg);
      hint(stage, 760, 70, "tap the string");
      const skirt = el("rect", { x: -10, y: 548, width: 820, height: 70, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, stage);
      const Y0 = 214, S = 20, XA = -10, XB = 810, SPAN = XB - XA, H = 150;
      const yAt = (x, s) => { const u = (x - XA) / SPAN; return Y0 + 4 * s * u * (1 - u); };
      const tilt = (x, s) => (Math.atan((4 * s * (1 - (2 * (x - XA)) / SPAN)) / SPAN) * 180) / Math.PI;
      const bunt = el("g", {}, stage);
      pad(bunt, { x: 0, y: 150, width: 800, height: 300 });
      ring(bunt, { x: 8, y: 158, width: 784, height: 284, rx: 26 });
      const FL = [["Gemini", "app"], ["Google", "Translate"], ["Google", "Meet"], ["Google", "AI Studio"], ["Antigravity"], ["eyewear,", "10 Dec"]];
      const COL = [YEL, SKY, MINT, LIL, BLUE, SOFT];
      const probe = txt(stage, 0, -50, "", mono({ "font-weight": 700 }));
      const m = (s) => { probe.textContent = s; return probe.getComputedTextLength(); };
      let F = 19, ws = [], sum = 0;
      for (;;) {
        probe.setAttribute("font-size", F);
        ws = FL.map((ls, i) => Math.max(i < 5 ? 96 : 0, Math.max(...ls.map(m)) + 24)); sum = ws.reduce((p, q) => p + q, 0);
        if (sum + 40 <= 744 || F <= 16) break; F -= 0.5;
      }
      probe.remove();
      const gap = Math.min(20, (744 - sum) / 5);
      let x = 400 - (sum + 5 * gap) / 2;
      const flags = FL.map((ls, i) => {
        const w = ws[i], cx = x + w / 2, fh = i < 5 ? H : H - 4; x += w + gap;
        const g = el("g", {}, bunt), lab = el("g", {}, g);
        if (i < 5) el("path", { d: `M${-w / 2} 0 H${w / 2} V${H} L0 ${H + 30} L${-w / 2} ${H} Z`, fill: COL[i], stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
        else {
          el("path", { d: `M${-w / 2} 0 H${w / 2} V${fh - 34} L${w / 2 - 34} ${fh} H${-w / 2} Z`, fill: COL[i], stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
          el("path", { d: `M${w / 2} ${fh - 34} L${w / 2 - 34} ${fh - 34} L${w / 2 - 34} ${fh} Z`, fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
        }
        g.appendChild(lab);
        ls.forEach((s, k) => txt(lab, 0, ls.length > 1 ? (k ? 75 + 1.2 * F : 75 - 0.2 * F) : 75 + 0.35 * F, s, mono({ "text-anchor": "middle", "font-size": F, "font-weight": 700 })));
        return { g, lab, cx };
      });
      const str = el("path", { fill: "none", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, bunt);
      let rep = -99;
      button(bunt, "Bunting: wave the flags", () => { rep = api.now(); api.poke(3); });
      return (t, now) => {
        stage.setAttribute("opacity", 1 - io(seg(t, 7.2, 7.9)));
        skirt.setAttribute("opacity", oc(seg(t, 0, 0.4)));
        const w1 = t - 3.4, w2 = now - rep, s = S + 5 * damp(w1, 9, 2.6) + 12 * damp(w2, 9, 2.6);
        const sk = io(seg(t, 0.15, 0.95));
        str.setAttribute("d", `M${XA} ${Y0} Q400 ${Y0 + 2 * s} ${XB} ${Y0}`);
        str.setAttribute("stroke-dasharray", `${840 * sk} 2000`); str.setAttribute("opacity", sk > 0 ? 1 : 0);
        flags.forEach((f, i) => {
          const P = i < 5 ? 1.25 + i * 0.12 : 2.15, k = ob(seg(t, P, P + 0.5)), u = Math.max(0, t - P);
          let r = tilt(f.cx, s) + 5 * damp(w1 - i * 0.08, 9, 2.6) + 13 * damp(w2 - i * 0.08, 9, 2.6);
          if (i === 5) r += 22 * Math.exp(-4 * u) * Math.cos(9 * u);
          f.g.setAttribute("opacity", seg(t, P, P + 0.08));
          tf(f.g, f.cx, yAt(f.cx, s) - 1, 0.2 + 0.8 * k, r);
          const lk = oc(seg(t, P + (i < 5 ? 0.2 : 0.55), P + (i < 5 ? 0.5 : 0.95)));
          f.lab.setAttribute("opacity", lk); tf(f.lab, 0, 8 * (1 - lk));
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 4, still: 4,
    build(svg) {
      const stage = el("g", {}, svg);
      const t1 = txt(stage, 64, 150, "What is", { "font-size": 68, "font-weight": 700 });
      const t2 = fit(txt(stage, 64, 232, "Gemini 4 Live?", { "font-size": 68, "font-weight": 700 }), 520, 40);
      const ul = el("path", { d: `M66 262 H${Math.min(64 + t2.getComputedTextLength(), 520)}`, stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, stage);
      const line = fit(txt(stage, 64, 316, "Google's real time voice model", { "font-size": 26, "font-weight": 500, fill: MUTE }), 520, 18);
      const chip = (y, s) => { const g = el("g", {}, stage), n = txt(g, 84, y + 31, s, mono()), w = n.getComputedTextLength() + 40; g.insertBefore(el("rect", { x: 64, y, width: w, height: 48, rx: 24, fill: SOFT, stroke: INK, "stroke-width": 2.5 }), n); return g; };
      const chips = [chip(356, "0.39 seconds to first audio"), chip(420, "Announced 2 Dec 2026")];
      const radio = el("g", {}, stage);
      const hd = "M652 252 V212 Q652 196 668 196 H802 Q818 196 818 212 V252";
      el("path", { d: hd, fill: "none", stroke: INK, "stroke-width": 18, "stroke-linejoin": "round" }, radio);
      el("path", { d: hd, fill: "none", stroke: SOFT, "stroke-width": 11, "stroke-linejoin": "round" }, radio);
      el("rect", { x: 620, y: 260, width: 250, height: 190, rx: 28, fill: LIL }, radio);
      [640, 796].forEach((x) => el("rect", { x, y: 434, width: 34, height: 18, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 3 }, radio));
      el("rect", { x: 610, y: 250, width: 250, height: 190, rx: 28, fill: SOFT, stroke: INK, "stroke-width": 3 }, radio);
      el("circle", { cx: 690, cy: 350, r: 54, fill: "#fff", stroke: INK, "stroke-width": 3 }, radio);
      for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (i * i + j * j <= 10) el("circle", { cx: 690 + i * 13, cy: 350 + j * 13, r: 3.5, fill: INK }, radio);
      [-150, -120, -90, -60, -30].forEach((d) => { const q = (d * Math.PI) / 180; el("circle", { cx: 800 + Math.cos(q) * 46, cy: 318 + Math.sin(q) * 46, r: 3.5, fill: INK }, radio); });
      el("circle", { cx: 800, cy: 318, r: 34, fill: SKY, stroke: INK, "stroke-width": 3 }, radio);
      const knob = el("path", { d: "M0 0 H24", stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, radio);
      el("circle", { cx: 800, cy: 318, r: 7, fill: "#fff", stroke: INK, "stroke-width": 3 }, radio);
      el("rect", { x: 760, y: 382, width: 80, height: 18, rx: 9, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, radio);
      el("rect", { x: 792, y: 377, width: 8, height: 28, rx: 4, fill: YEL, stroke: INK, "stroke-width": 2.5 }, radio);
      el("path", { d: "M814 202 C850 192 888 206 900 232", fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, radio);
      const tag = el("g", {}, stage);
      el("path", { d: "M-24 8 L0 -8 L24 8 V70 Q24 80 14 80 H-14 Q-24 80 -24 70 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, tag);
      el("circle", { cx: 0, cy: 6, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
      return (t) => {
        [t1, t2].forEach((n, i) => { const k = oc(seg(t, 0.1 + i * 0.12, 0.6 + i * 0.12)); n.setAttribute("opacity", k); tf(n, 0, 24 * (1 - k)); });
        const u = io(seg(t, 0.6, 1.2)); ul.setAttribute("opacity", u > 0 ? 1 : 0); ul.setAttribute("stroke-dasharray", `${500 * u} 1000`);
        const lk = oc(seg(t, 0.8, 1.3)); line.setAttribute("opacity", lk); tf(line, 0, 12 * (1 - lk));
        chips.forEach((c, i) => { const k = oc(seg(t, 1.0 + i * 0.12, 1.5 + i * 0.12)); c.setAttribute("opacity", k); tf(c, -20 * (1 - k), 0); });
        const rk = ob(seg(t, 0.3, 1.0)); radio.setAttribute("opacity", seg(t, 0.3, 0.42));
        radio.setAttribute("transform", `translate(735 452) scale(${0.6 + 0.4 * rk}) translate(-735 -452)`);
        tf(knob, 800, 318, 1, -150 + 100 * io(seg(t, 1.3, 2.3)) - 10 * damp(t - 2.3, 12, 5));
        const q = Math.max(0, t - 1.6);
        tag.setAttribute("opacity", seg(t, 1.6, 1.68));
        tf(tag, 900, 232, 1, 6 + 24 * Math.exp(-3.5 * q) * Math.cos(8 * q));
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
    let off = 0, raf = 0, seen = false, held = calm, until = 0, started = false;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => { const now = clock(); draw(held ? sc.still : (((now + off) % sc.dur) + sc.dur) % sc.dur, now); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && (!held || clock() < until)) raf = requestAnimationFrame(tick); };
    /* poke(s): a tap plays its own beat for s seconds, even when reduced motion holds the still frame */
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: (s = 0) => { if (frozen) return; until = clock() + s; tick(); } };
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
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('600 20px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
