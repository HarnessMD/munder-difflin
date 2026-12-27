/* Bright coded scenes for "YC Spring 2027 Application". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const LW = 1.5; // ink outline: 3 px in the 1600 wide frame
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": 14, "font-weight": 700 }, a));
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
  const ring = (p, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", class: "mg-ring" }, p);
  const draws = (n, k) => { n.setAttribute("stroke-dashoffset", 1 - k); n.setAttribute("opacity", k > 0.001 ? 1 : 0); };
  const road = (p, d, w) => {
    const a = { d, fill: "none", "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" };
    return [el("path", Object.assign({ stroke: INK, "stroke-width": w + 2 * LW }, a), p), el("path", Object.assign({ stroke: BLUE, "stroke-width": w }, a), p)];
  };

  const SC = {};

  /* ---- 1. a blue road with four flags and a card at the end ---- */
  SC.countdown = {
    dur: 9, still: 9,
    build(svg, api) {
      const RY = 460, RX0 = 34, RX1 = 630, FW = 172, FH = 64;
      const lp = el("g", {}, svg), lr = el("g", {}, svg), lf = el("g", {}, svg);
      ring(lr, RX0 - 28, RY - 32, RX1 - RX0 + 56, 64, 32);
      const rd = road(lr, `M${RX0} ${RY} H${RX1}`, 28);
      const dash = el("path", { d: `M${RX0 + 22} ${RY} H${RX1 - 14}`, stroke: "#fff", "stroke-width": 3, "stroke-dasharray": "14 14", "stroke-linecap": "round" }, lr);
      button(lr, "Replay the flags", () => api.seek(1.5));
      const F = [[50, 140, SKY, "16 Dec", "applications open"], [165, 270, YEL, "15 Feb, 8pm PT", "deadline"], [350, 140, LIL, "Feb and Mar", "interviews"], [465, 270, MINT, "5 Mar", "decisions"]];
      const flags = F.map(([x, y, c, a, b], i) => {
        const pole = el("path", { d: `M${x} ${RY} V${y - 8}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, lp);
        const g = el("g", {}, lf), inner = el("g", {}, g);
        el("rect", { x: 5, y: 5, width: FW, height: FH, rx: 8, fill: LIL, opacity: 0.45 }, inner);
        el("rect", { x: 0, y: 0, width: FW, height: FH, rx: 8, fill: c, stroke: INK, "stroke-width": LW }, inner);
        const words = el("g", {}, inner);
        mono(words, 12, 27, a, { "font-size": 16 });
        mono(words, 12, 50, b, { "font-weight": 500 });
        const knob = el("circle", { cx: x, cy: y - 8, r: 5, fill: "#fff", stroke: INK, "stroke-width": LW }, lf);
        return { pole, g, inner, words, knob, x, y, s: 1.6 + i * 0.9, key: i === 1 };
      });
      const card = el("g", {}, lf);
      el("rect", { x: 657, y: RY - 37, width: 134, height: 84, rx: 12, fill: LIL, opacity: 0.45 }, card);
      el("rect", { x: 652, y: RY - 42, width: 134, height: 84, rx: 12, fill: SOFT, stroke: INK, "stroke-width": LW }, card);
      const cw = [mono(card, 719, RY - 8, "Mar to Jun", { "font-size": 16, "text-anchor": "middle" }), mono(card, 719, RY + 18, "San Francisco", { "font-weight": 500, "text-anchor": "middle" })];
      return (t) => {
        const r = oc(seg(t, 0.3, 1.4));
        rd.forEach((n) => draws(n, r)); dash.setAttribute("opacity", oc(seg(t, 1.1, 1.5)));
        flags.forEach((f) => {
          draws(f.pole, oc(seg(t, f.s, f.s + 0.35)));
          const u = ob(seg(t, f.s + 0.25, f.s + 0.75)), on = seg(t, f.s + 0.25, f.s + 0.75) > 0;
          const w = f.key ? Math.sin(seg(t, f.s + 0.7, f.s + 1.4) * Math.PI * 2) * 4 * (1 - seg(t, f.s + 0.7, f.s + 1.4)) : 0;
          f.g.setAttribute("transform", `translate(${f.x} ${f.y}) rotate(${w}) scale(${Math.max(0.001, u)} ${f.key ? 1 + 0.08 * Math.sin(seg(t, f.s + 0.6, f.s + 1.0) * Math.PI) : 1})`);
          f.g.setAttribute("opacity", on ? 1 : 0);
          f.knob.setAttribute("opacity", seg(t, f.s + 0.3, f.s + 0.35));
          f.words.setAttribute("opacity", oc(seg(t, f.s + 0.5, f.s + 0.85)));
        });
        const k = ob(seg(t, 5.3, 5.9));
        card.setAttribute("opacity", seg(t, 5.3, 5.45)); card.setAttribute("transform", `translate(${40 * (1 - k)} 0)`);
        cw.forEach((n, i) => { const q = oc(seg(t, 5.75 + i * 0.1, 6.2 + i * 0.1)); n.setAttribute("opacity", q); n.setAttribute("transform", `translate(0 ${8 * (1 - q)})`); });
      };
    },
  };

  /* ---- 2. a pencil crosses out four of six bars on a draft card ---- */
  SC.trim = {
    dur: 8, still: 8,
    build(svg, api) {
      const C = { x: 180, y: 96, w: 440, h: 410 };
      const stage = el("g", {}, svg);
      ring(stage, C.x - 14, C.y - 14, C.w + 38, C.h + 38, 32);
      const card = el("g", {}, stage);
      el("rect", { x: C.x + 10, y: C.y + 10, width: C.w, height: C.h, rx: 22, fill: LIL, opacity: 0.45 }, card);
      el("rect", { x: C.x, y: C.y, width: C.w, height: C.h, rx: 22, fill: SOFT, stroke: INK, "stroke-width": LW }, card);
      const chip = el("g", {}, card);
      el("rect", { x: 0, y: 0, width: 124, height: 42, rx: 21, fill: "#fff", stroke: INK, "stroke-width": LW }, chip);
      const chipOn = el("rect", { x: 0, y: 0, width: 124, height: 42, rx: 21, fill: MINT, stroke: INK, "stroke-width": LW }, chip);
      const wDraft = el("g", {}, chip), wClear = el("g", {}, chip);
      mono(wDraft, 0, 0, "draft", { "font-size": 22, "text-anchor": "middle" }).setAttribute("y", 8);
      mono(wClear, 0, 0, "clear", { "font-size": 22, "text-anchor": "middle" }).setAttribute("y", 8);
      tf(chip, C.x + 30, C.y + 30);
      const X0 = C.x + 34, ROW = (i) => C.y + 110 + i * 46, BH = 24;
      const W = [360, 150, 330, 290, 130, 345], CUT = [0, 2, 3, 5], KEEP = { 1: 278, 4: 324 };
      const bars = W.map((w, i) => {
        const g = el("g", {}, card);
        el("rect", { x: 0, y: -BH / 2, width: w, height: BH, rx: BH / 2, fill: LIL, stroke: INK, "stroke-width": LW }, g);
        const yel = el("rect", { x: 0, y: -BH / 2, width: w, height: BH, rx: BH / 2, fill: YEL, stroke: INK, "stroke-width": LW, opacity: 0 }, g);
        const strike = el("path", { d: `M-8 0 H${w + 8}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, g);
        return { g, yel, strike, w, y: ROW(i) };
      });
      const pencil = el("g", {}, stage);
      el("path", { d: "M28 -11 H128 V11 H28 Z", fill: BLUE, stroke: INK, "stroke-width": LW, "stroke-linejoin": "round" }, pencil);
      el("path", { d: "M28 -3.5 H128", stroke: "#fff", "stroke-width": 2, opacity: 0.6 }, pencil);
      el("rect", { x: 128, y: -11, width: 16, height: 22, fill: SOFT, stroke: INK, "stroke-width": LW }, pencil);
      el("path", { d: "M144 -11 H156 Q164 -11 164 -3 V3 Q164 11 156 11 H144 Z", fill: LIL, stroke: INK, "stroke-width": LW }, pencil);
      el("path", { d: "M28 -11 L0 0 L28 11 Z", fill: YEL, stroke: INK, "stroke-width": LW, "stroke-linejoin": "round" }, pencil);
      el("path", { d: "M9 -3.6 L0 0 L9 3.6 Z", fill: INK }, pencil);
      const ST = CUT.map((r, j) => ({ r, s: 2.2 + j * 0.75, e: 2.65 + j * 0.75 }));
      const start = (j) => [X0 - 8, ROW(CUT[j])], end = (j) => [X0 + W[CUT[j]] + 8, ROW(CUT[j])];
      const PARK = [565, 470], OFF = [760, 620];
      const pen = (t) => {
        if (t < 2.2) { const k = io(seg(t, 1.6, 2.2)); return [lerp(OFF[0], start(0)[0], k), lerp(OFF[1], start(0)[1], k)]; }
        for (let j = 0; j < ST.length; j++) {
          const a = start(j), b = end(j);
          if (t < ST[j].e) { const k = io(seg(t, ST[j].s, ST[j].e)); return [lerp(a[0], b[0], k), a[1]]; }
          if (j < ST.length - 1 && t < ST[j + 1].s) { const n = start(j + 1), k = io(seg(t, ST[j].e, ST[j + 1].s)); return [lerp(b[0], n[0], k), lerp(b[1], n[1], k)]; }
        }
        const b = end(ST.length - 1), k = io(seg(t, 4.95, 5.6));
        return [lerp(b[0], PARK[0], k), lerp(b[1], PARK[1], k)];
      };
      button(stage, "Bring the cut bars back and sweep again", () => api.seek(0.7));
      return (t) => {
        const ck = ob(seg(t, 0.1, 0.7));
        card.setAttribute("opacity", seg(t, 0.1, 0.3));
        card.setAttribute("transform", `translate(${C.x + C.w / 2} ${C.y + C.h / 2}) scale(${0.92 + 0.08 * ck}) translate(${-C.x - C.w / 2} ${-C.y - C.h / 2})`);
        bars.forEach((b, i) => {
          const k = oc(seg(t, 0.7 + i * 0.09, 1.15 + i * 0.09));
          const j = CUT.indexOf(i);
          let x = X0 - 30 * (1 - k), y = b.y, op = k;
          if (j >= 0) {
            draws(b.strike, seg(t, ST[j].s, ST[j].e) > 0 ? io(seg(t, ST[j].s, ST[j].e)) : 0);
            const q = oc(seg(t, ST[j].e + 0.05, ST[j].e + 0.6));
            x += 260 * q; op *= 1 - q;
          } else {
            draws(b.strike, 0);
            y = lerp(b.y, KEEP[i], io(seg(t, 5.0, 5.8)));
            b.yel.setAttribute("opacity", oc(seg(t, 5.2, 5.7)));
          }
          b.g.setAttribute("transform", `translate(${x} ${y})`); b.g.setAttribute("opacity", op);
        });
        const [px, py] = pen(t);
        tf(pencil, px, py, 1, -35); pencil.setAttribute("opacity", seg(t, 1.6, 1.8));
        const out = oc(seg(t, 5.8, 6.05)), inn = ob(seg(t, 6.0, 6.5));
        tf(wDraft, 62, 21, 1 - 0.4 * out); wDraft.setAttribute("opacity", 1 - out);
        tf(wClear, 62, 21, Math.max(0.001, 0.6 + 0.4 * inn)); wClear.setAttribute("opacity", seg(t, 6.0, 6.15));
        chipOn.setAttribute("opacity", oc(seg(t, 5.95, 6.3)));
      };
    },
  };

  /* ---- 3. five agent cards pass one folder to a tray ---- */
  SC.relay = {
    dur: 10, still: 10,
    build(svg, api) {
      const names = [["Rules", "Reader"], ["Market", "Researcher"], ["Clarity", "Editor"], ["Mock", "Partner"], ["Deadline", "Keeper"]];
      const CY = 205, CW = 100, CH = 170, X0 = 14, GAP = 12, TX = 660, TY = 329;
      const stage = el("g", {}, svg);
      ring(stage, 4, 140, 792, 300, 26);
      const L = names.map((_, i) => 1.5 + i * 1.05);
      const cards = names.map(([a, b], i) => {
        const x = X0 + i * (CW + GAP), g = el("g", {}, stage);
        el("rect", { x: x + 6, y: CY + 6, width: CW, height: CH, rx: 14, fill: LIL, opacity: 0.45 }, g);
        el("rect", { x, y: CY, width: CW, height: CH, rx: 14, fill: SOFT, stroke: INK, "stroke-width": LW }, g);
        const lit = el("rect", { x, y: CY, width: CW, height: CH, rx: 14, fill: BLUE, stroke: INK, "stroke-width": LW, opacity: 0 }, g);
        mono(g, x + CW / 2, CY + 82, a, { "text-anchor": "middle" });
        mono(g, x + CW / 2, CY + 106, b, { "text-anchor": "middle" });
        return { g, lit, cx: x + CW / 2 };
      });
      const tray = el("g", {}, stage);
      el("path", { d: `M${TX - 80 + 6} ${TY + 6} H${TX + 80 + 6} L${TX + 66 + 6} ${TY + 46} H${TX - 66 + 6} Z`, fill: LIL, opacity: 0.45 }, tray);
      const folder = el("g", {}, stage);
      el("path", { d: "M-24 -17 V-22 Q-24 -24 -22 -24 H-8 L-4 -19 H22 Q24 -19 24 -17 Z", fill: LIL, stroke: INK, "stroke-width": LW, "stroke-linejoin": "round" }, folder);
      el("rect", { x: -24, y: -17, width: 48, height: 34, rx: 4, fill: LIL, stroke: INK, "stroke-width": LW }, folder);
      el("path", { d: "M-16 -6 H10 M-16 3 H4", stroke: "#fff", "stroke-width": 2.5, "stroke-linecap": "round" }, folder);
      const front = el("g", {}, stage);
      el("path", { d: `M${TX - 80} ${TY} H${TX + 80} L${TX + 66} ${TY + 46} H${TX - 66} Z`, fill: YEL, stroke: INK, "stroke-width": LW, "stroke-linejoin": "round" }, front);
      el("path", { d: `M${TX - 62} ${TY + 14} H${TX + 62}`, stroke: INK, "stroke-width": LW, "stroke-linecap": "round", opacity: 0.35 }, front);
      const label = mono(stage, TX, TY + 80, "for you to write", { "text-anchor": "middle" });
      const tick = el("g", {}, stage);
      el("circle", { r: 18, fill: MINT, stroke: INK, "stroke-width": LW }, tick);
      el("path", { d: "M-8 0 L-2 6 L9 -6", stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, tick);
      const P = cards.map((c) => [c.cx, CY - 10]).concat([[TX, TY - 8]]);
      button(stage, "Replay the relay", () => api.seek(1.2));
      return (t) => {
        cards.forEach((c, i) => {
          const k = ob(seg(t, 0.2 + i * 0.1, 0.7 + i * 0.1)), pop = Math.sin(seg(t, L[i], L[i] + 0.35) * Math.PI) * 0.05;
          c.g.setAttribute("opacity", seg(t, 0.2 + i * 0.1, 0.35 + i * 0.1));
          c.g.setAttribute("transform", `translate(${c.cx} ${CY + CH / 2 + 30 * (1 - k)}) scale(${1 + pop}) translate(${-c.cx} ${-CY - CH / 2})`);
          c.lit.setAttribute("opacity", oc(seg(t, L[i], L[i] + 0.3)));
        });
        const tk = ob(seg(t, 0.7, 1.2)), land = Math.sin(seg(t, 6.75, 7.05) * Math.PI) * 4;
        [tray, front].forEach((n) => { n.setAttribute("opacity", seg(t, 0.7, 0.85)); n.setAttribute("transform", `translate(0 ${30 * (1 - tk) + land})`); });
        let x = P[0][0], y = P[0][1], r = 0;
        for (let i = 0; i < 5; i++) {
          const a = L[i] + 0.45, b = L[i] + 1.05;
          if (t >= a) { const u = io(seg(t, a, b)); x = lerp(P[i][0], P[i + 1][0], u); y = lerp(P[i][1], P[i + 1][1], u) - 60 * Math.sin(u * Math.PI); r = Math.sin(u * Math.PI) * 10; }
        }
        if (t >= 6.75) y += land;
        tf(folder, x, y, Math.max(0.001, 1.25 * ob(seg(t, 1.25, 1.6))), r);
        folder.setAttribute("opacity", seg(t, 1.25, 1.35));
        const q = ob(seg(t, 7.0, 7.45));
        tf(tick, 766, TY - 30, Math.max(0.001, q)); tick.setAttribute("opacity", seg(t, 7.0, 7.1));
        const lk = oc(seg(t, 7.35, 7.85));
        label.setAttribute("opacity", lk); label.setAttribute("transform", `translate(0 ${10 * (1 - lk)})`);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const title = txt(svg, 60, 262, "YC Spring 2027 Application", { "font-size": 52, "font-weight": 700 });
      const len = title.getComputedTextLength(); if (len > 610) title.setAttribute("font-size", (52 * 610) / len);
      const sub = txt(svg, 62, 318, "Deadline 15 Feb, 8pm PT", { "font-size": 28, "font-weight": 500, fill: MUTE });
      const lp = el("g", {}, svg);
      const rd = road(svg, "M712 380 H904", 24);
      const dash = el("path", { d: "M730 380 H890", stroke: "#fff", "stroke-width": 3, "stroke-dasharray": "12 12", "stroke-linecap": "round" }, svg);
      const pole = el("path", { d: "M792 380 V190", stroke: INK, "stroke-width": 3, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, lp);
      const flag = el("g", {}, svg);
      el("rect", { x: 5, y: 5, width: 124, height: 58, rx: 8, fill: LIL, opacity: 0.45 }, flag);
      el("rect", { x: 0, y: 0, width: 124, height: 58, rx: 8, fill: YEL, stroke: INK, "stroke-width": LW }, flag);
      const fw = mono(flag, 62, 37, "15 Feb", { "font-size": 24, "text-anchor": "middle" });
      const knob = el("circle", { cx: 792, cy: 190, r: 5, fill: "#fff", stroke: INK, "stroke-width": LW }, svg);
      return (t) => {
        const a = oc(seg(t, 0, 0.6)), b = oc(seg(t, 0.15, 0.75));
        title.setAttribute("opacity", a); title.setAttribute("transform", `translate(0 ${16 * (1 - a)})`);
        sub.setAttribute("opacity", b); sub.setAttribute("transform", `translate(0 ${16 * (1 - b)})`);
        rd.forEach((n) => draws(n, oc(seg(t, 0.4, 1.1)))); dash.setAttribute("opacity", seg(t, 0.95, 1.2));
        draws(pole, oc(seg(t, 1.0, 1.3))); knob.setAttribute("opacity", seg(t, 1.25, 1.3));
        const u = ob(seg(t, 1.2, 1.7));
        flag.setAttribute("transform", `translate(792 196) scale(${Math.max(0.001, u)} 1)`); flag.setAttribute("opacity", seg(t, 1.2, 1.25));
        fw.setAttribute("opacity", oc(seg(t, 1.5, 1.9)));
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
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
