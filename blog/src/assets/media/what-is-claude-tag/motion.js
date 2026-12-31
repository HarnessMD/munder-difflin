/* Bright coded scenes for "What is Claude Tag?". Vanilla JS, no library.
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
  const ring = (p, a) => el("rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7", class: "mg-ring" }, a), p);
  const tick = (p, r = 20) => {
    const g = el("g", {}, p);
    el("circle", { r, fill: MINT, stroke: INK, "stroke-width": 3 }, g);
    const m = el("path", { d: `M${-r * 0.45} ${r * 0.05} L${-r * 0.12} ${r * 0.38} L${r * 0.48} ${-r * 0.3}`, fill: "none", stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": r * 1.5, "stroke-dashoffset": 0 }, g);
    return { g, draw: (k) => m.setAttribute("stroke-dashoffset", r * 1.5 * (1 - k)) };
  };
  const notepad = (p, x, y, w, h) => {
    el("rect", { x: x + 10, y: y + 10, width: w, height: h, rx: 24, fill: LIL }, p);
    el("rect", { x, y, width: w, height: h, rx: 24, fill: SOFT, stroke: INK, "stroke-width": 3 }, p);
    const cw = Math.min(150, w * 0.36), cx = x + w / 2;
    el("rect", { x: cx - cw / 2, y: y - 26, width: cw, height: 54, rx: 14, fill: YEL, stroke: INK, "stroke-width": 3 }, p);
    el("rect", { x: cx - cw / 4, y: y - 14, width: cw / 2, height: 14, rx: 7, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, p);
  };

  const SC = {};

  /* ---- 1. the notepad: tag, checklist in the thread, result in the thread, done ---- */
  SC.checklist = {
    dur: 9, still: 9,
    build(svg, api) {
      const LINES = ["tag @Claude", "checklist in the thread", "result in the thread"];
      const pad = el("g", {}, svg), padIn = el("g", {}, pad);
      ring(pad, { x: 128, y: 58, width: 544, height: 494, rx: 32 });
      notepad(padIn, 150, 112, 500, 420);
      const rules = [262, 362, 462].map((y) => el("path", { d: `M196 ${y} H604`, stroke: LIL, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-opacity": 0.6 }, padIn));
      const rows = LINES.map((s, i) => {
        const y = 262 + i * 100;
        const t = tick(padIn, 20);
        const line = txt(padIn, 252, y - 18, "", { "font-family": MONO, "font-size": 24, "font-weight": 500 });
        const caret = el("rect", { y: y - 42, width: 3, height: 30, rx: 1.5, fill: BLUE }, padIn);
        return { s, y, t, line, caret, at: 1.5 + i * 1.8 };
      });
      pad.setAttribute("transform", "translate(-30 0)");
      button(pad, "Notepad: tag @Claude, checklist in the thread, result in the thread, done. Replay", () => api.replay());
      const bub = el("g", {}, svg), bubIn = el("g", {}, bub);
      const bp = "M-74 -40 H74 Q90 -40 90 -24 V22 Q90 38 74 38 H-28 L-58 66 L-50 38 H-74 Q-90 38 -90 22 V-24 Q-90 -40 -74 -40 Z";
      el("path", { d: bp, fill: LIL, transform: "translate(8 8)" }, bubIn);
      el("path", { d: bp, fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, bubIn);
      const done = txt(bubIn, 0, 13, "done", { "text-anchor": "middle", "font-size": 40, "font-weight": 700 });
      return (t) => {
        const k0 = ob(seg(t, 0, 0.6));
        padIn.setAttribute("opacity", seg(t, 0, 0.25));
        padIn.setAttribute("transform", `translate(0 ${40 * (1 - k0)})`);
        rules.forEach((r, i) => { const k = oc(seg(t, 0.5 + i * 0.09, 0.95 + i * 0.09)); r.setAttribute("d", `M196 ${r.getAttribute("d").split(" ")[1]} H${196 + 408 * k}`); r.setAttribute("opacity", k > 0 ? 1 : 0); });
        rows.forEach((r) => {
          const ty = seg(t, r.at, r.at + 0.85), n = Math.round(r.s.length * ty);
          r.line.textContent = r.s.slice(0, n);
          const w = r.line.textContent ? r.line.getComputedTextLength() : 0;
          r.caret.setAttribute("x", 254 + w); r.caret.setAttribute("opacity", t >= r.at && ty < 1 ? 1 : 0);
          const kt = seg(t, r.at + 0.95, r.at + 1.4), pop = ob(kt);
          tf(r.t.g, 214, r.y - 26, kt <= 0 ? 0.001 : pop, -20 * (1 - kt));
          r.t.g.setAttribute("opacity", kt > 0 ? 1 : 0);
          r.t.draw(seg(t, r.at + 1.15, r.at + 1.5));
        });
        const kb = seg(t, 6.6, 7.2), pb = ob(kb);
        tf(bub, 676, 96, kb <= 0 ? 0.001 : 0.4 + 0.6 * pb, 6 * (1 - kb));
        bub.setAttribute("opacity", kb > 0 ? 1 : 0);
        const kd = oc(seg(t, 7.0, 7.5));
        done.setAttribute("opacity", kd); done.setAttribute("transform", `translate(0 ${12 * (1 - kd)})`);
      };
    },
  };

  /* ---- 2. six doors: Team and Enterprise open, the rest stay shut ---- */
  SC.doors = {
    dur: 8, still: 8,
    build(svg, api) {
      const D = [["Free", SOFT, 0], ["Pro", SOFT, 0], ["Max", SOFT, 0], ["Ultra", SOFT, 0], ["Team", BLUE, 1], ["Enterprise", LIL, 1]];
      const TOP = 214, BOT = 384, FW = 96, PW = 84;
      const floor = el("rect", { x: 40, y: BOT, width: 720, height: 16, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, svg);
      const doors = D.map(([name, col, open], i) => {
        const cx = 90 + i * 124, g = el("g", {}, svg), body = el("g", {}, g);
        ring(g, { x: cx - 58, y: TOP - 22, width: 116, height: BOT - TOP + 90, rx: 16 });
        const glow = el("g", { opacity: 0 }, body);
        if (open) {
          el("ellipse", { cx, cy: BOT + 8, rx: 56, ry: 9, fill: YEL, "fill-opacity": 0.7 }, glow);
          [-110, -90, -70].forEach((a) => { const r = (a * Math.PI) / 180; el("path", { d: `M${cx + Math.cos(r) * 104} ${300 + Math.sin(r) * 104} L${cx + Math.cos(r) * 128} ${300 + Math.sin(r) * 128}`, stroke: YEL, "stroke-width": 7, "stroke-linecap": "round", class: "ray" }, glow); });
        }
        el("rect", { x: cx - FW / 2 + 7, y: TOP + 7, width: FW, height: BOT - TOP, rx: 8, fill: LIL }, body);
        el("rect", { x: cx - FW / 2, y: TOP, width: FW, height: BOT - TOP, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 3 }, body);
        const hole = el("rect", { x: cx - PW / 2, y: TOP + 6, width: PW, height: BOT - TOP - 6, fill: open ? YEL : "#fff", stroke: INK, "stroke-width": 2.5 }, body);
        const panel = el("path", { fill: col, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, body);
        const knob = el("circle", { r: 6, fill: YEL, stroke: INK, "stroke-width": 2.5 }, body);
        const label = txt(g, cx, BOT + 58, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700 });
        button(g, `${name}: ${open ? "open" : "shut"}. Replay`, () => api.replay());
        return { cx, g, body, glow, panel, knob, label, open, i, hx: cx - PW / 2, top: TOP + 6 };
      });
      const shape = (d, a, dx) => {
        const c = Math.cos(a), s = Math.sin(a), fx = d.hx + PW * c;
        d.panel.setAttribute("d", `M${d.hx} ${d.top} L${fx} ${d.top - 14 * s} L${fx} ${BOT + 6 * s} L${d.hx} ${BOT} Z`);
        d.panel.setAttribute("transform", `translate(${dx} 0)`);
        d.knob.setAttribute("cx", d.hx + PW * c * 0.86 + dx); d.knob.setAttribute("cy", 304);
        d.knob.setAttribute("r", 6 + 2 * s);
      };
      return (t) => {
        const kf = oc(seg(t, 0, 0.4));
        floor.setAttribute("transform", `translate(400 0) scale(${kf} 1) translate(-400 0)`);
        doors.forEach((d) => {
          const ke = seg(t, 0.15 + d.i * 0.09, 0.7 + d.i * 0.09);
          d.body.setAttribute("opacity", ke > 0 ? 1 : 0);
          d.body.setAttribute("transform", `translate(0 ${50 * (1 - ob(ke))})`);
          const kl = oc(seg(t, 1.0 + d.i * 0.08, 1.4 + d.i * 0.08));
          d.label.setAttribute("opacity", kl); d.label.setAttribute("transform", `translate(0 ${14 * (1 - kl)})`);
          let a = 0, dx = 0;
          if (d.open) {
            const ko = seg(t, d.i === 4 ? 2.0 : 2.55, d.i === 4 ? 3.0 : 3.55);
            a = (74 * Math.PI / 180) * ob(ko);
            const kg = oc(seg(t, d.i === 4 ? 2.3 : 2.85, d.i === 4 ? 3.2 : 3.75));
            d.glow.setAttribute("opacity", kg);
          } else {
            const ks = seg(t, 4.1 + d.i * 0.08, 4.6 + d.i * 0.08);
            dx = Math.sin(ks * Math.PI * 4) * 3 * (1 - ks);
          }
          shape(d, a, dx);
        });
      };
    },
  };

  /* ---- 3. a marble rolls down the four setup ledges ---- */
  SC.marblerun = {
    dur: 10, still: 10,
    build(svg, api) {
      const LED = [
        [80, 140, 470, 170, SKY, "pair workspace"],
        [570, 260, 180, 290, LIL, "connect GitHub"],
        [90, 380, 550, 410, MINT, "buy usage credits"],
        [670, 490, 250, 518, BLUE, "launch"],
      ];
      const R = 18, LIFT = R + 13;
      const ly = (L, x) => L[1] + ((L[3] - L[1]) * (x - L[0])) / (L[2] - L[0]);
      const ledges = LED.map((L, i) => {
        const g = el("g", {}, svg), inner = el("g", {}, g), d = `M${L[0]} ${L[1]} L${L[2]} ${L[3]}`;
        el("path", { d, stroke: LIL, "stroke-width": 26, "stroke-linecap": "round", transform: "translate(6 7)" }, inner);
        el("path", { d, stroke: INK, "stroke-width": 26, "stroke-linecap": "round" }, inner);
        el("path", { d, stroke: L[4], "stroke-width": 20, "stroke-linecap": "round" }, inner);
        const mx = (L[0] + L[2]) / 2, my = (L[1] + L[3]) / 2;
        const label = txt(g, mx, my + 52, L[5], { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
        return { g, inner, label };
      });
      const tm = el("g", {}, svg), tmIn = el("g", {}, tm), TX = 660, TY = 112;
      el("circle", { cx: TX + 7, cy: TY + 7, r: 46, fill: LIL }, tmIn);
      el("rect", { x: TX - 12, y: TY - 62, width: 24, height: 18, rx: 5, fill: YEL, stroke: INK, "stroke-width": 2.5 }, tmIn);
      el("circle", { cx: TX, cy: TY, r: 46, fill: SOFT, stroke: INK, "stroke-width": 3 }, tmIn);
      for (let j = 0; j < 12; j++) { const a = (j * 30 * Math.PI) / 180; el("path", { d: `M${TX + Math.sin(a) * 34} ${TY - Math.cos(a) * 34} L${TX + Math.sin(a) * 40} ${TY - Math.cos(a) * 40}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, tmIn); }
      const wedge = el("path", { fill: YEL, stroke: INK, "stroke-width": 2 }, tmIn);
      const hand = el("path", { d: `M${TX} ${TY} V${TY - 30}`, stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round" }, tmIn);
      el("circle", { cx: TX, cy: TY, r: 5, fill: INK }, tmIn);
      const tlabel = txt(tm, TX, TY + 84, "15 minutes", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      const arc = (deg) => { const a = (deg * Math.PI) / 180, x = TX + Math.sin(a) * 30, y = TY - Math.cos(a) * 30; return deg <= 0.5 ? "" : `M${TX} ${TY} L${TX} ${TY - 30} A30 30 0 ${deg > 180 ? 1 : 0} 1 ${x} ${y} Z`; };
      const burst = Array.from({ length: 8 }, (_, j) => el("circle", { r: 5, fill: [YEL, MINT, SKY, LIL][j % 4], stroke: INK, "stroke-width": 1.5 }, svg));
      const mb = el("g", {}, svg), mbSpin = el("g", {}, mb);
      el("circle", { r: R + 12, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7", class: "mg-ring" }, mb);
      el("circle", { r: R, fill: YEL, stroke: INK, "stroke-width": 3 }, mbSpin);
      el("path", { d: `M${-R + 6} 0 A${R - 6} ${R - 6} 0 0 1 ${R - 6} 0`, fill: "none", stroke: "#fff", "stroke-width": 3.5, "stroke-linecap": "round" }, mbSpin);
      button(mb, "Marble: pair workspace, connect GitHub, buy usage credits, launch. Roll again", () => api.replay());
      const on = (i, x) => [x, ly(LED[i], x) - LIFT];
      const S = [
        { a: 1.8, b: 2.25, f: (k) => { const [x, y] = on(0, 112); return [x, -40 + (y + 40) * k * k]; } },
        { a: 2.25, b: 3.35, f: (k) => on(0, 112 + (470 - 112) * (k * k * 0.6 + k * 0.4)) },
        { a: 3.35, b: 3.75, f: (k) => { const [x0, y0] = on(0, 470), [x1, y1] = on(1, 536); return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k * k - 30 * Math.sin(k * Math.PI) * (1 - k)]; } },
        { a: 3.75, b: 4.85, f: (k) => on(1, 536 + (170 - 536) * (k * k * 0.6 + k * 0.4)) },
        { a: 4.85, b: 5.25, f: (k) => { const [x0, y0] = on(1, 170), [x1, y1] = on(2, 112); return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k * k - 24 * Math.sin(k * Math.PI) * (1 - k)]; } },
        { a: 5.25, b: 6.35, f: (k) => on(2, 112 + (550 - 112) * (k * k * 0.6 + k * 0.4)) },
        { a: 6.35, b: 6.75, f: (k) => { const [x0, y0] = on(2, 550), [x1, y1] = on(3, 620); return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k * k]; } },
        { a: 6.75, b: 8.0, f: (k) => on(3, 620 + (300 - 620) * ob(k)) },
      ];
      const lands = [2.25, 3.75, 5.25, 6.75];
      return (t) => {
        ledges.forEach((L, i) => {
          const ke = ob(seg(t, 0.1 + i * 0.1, 0.65 + i * 0.1));
          L.inner.setAttribute("opacity", seg(t, 0.1 + i * 0.1, 0.3 + i * 0.1));
          const dip = Math.sin(seg(t, lands[i], lands[i] + 0.35) * Math.PI) * 6;
          L.inner.setAttribute("transform", `translate(${-60 * (1 - ke) * (i % 2 ? -1 : 1)} ${dip})`);
          const kl = oc(seg(t, 1.0 + i * 0.1, 1.45 + i * 0.1));
          L.label.setAttribute("opacity", kl); L.label.setAttribute("transform", `translate(0 ${14 * (1 - kl)})`);
        });
        const kt = ob(seg(t, 0.6, 1.1));
        tmIn.setAttribute("opacity", seg(t, 0.6, 0.75));
        tmIn.setAttribute("transform", `translate(${TX} ${TY}) scale(${kt <= 0 ? 0.001 : kt}) translate(${-TX} ${-TY})`);
        const kq = oc(seg(t, 1.5, 1.95));
        tlabel.setAttribute("opacity", kq); tlabel.setAttribute("transform", `translate(0 ${12 * (1 - kq)})`);
        const deg = 90 * (1 - io(seg(t, 1.8, 8.0)) * 0.6);
        wedge.setAttribute("d", arc(deg));
        const ha = deg;
        hand.setAttribute("transform", `rotate(${ha} ${TX} ${TY})`);
        let p = null;
        if (t < S[0].a) p = [112, -60];
        else for (const s of S) if (t <= s.b) { p = s.f(seg(t, s.a, s.b)); break; }
        if (!p) p = S[S.length - 1].f(1);
        tf(mb, p[0], p[1]);
        mbSpin.setAttribute("transform", `rotate(${(p[0] * 180) / (Math.PI * R)})`);
        const kb = seg(t, 7.7, 8.7);
        burst.forEach((n, j) => { const a = (j / 8) * 6.283, r = 26 + 46 * oc(kb); n.setAttribute("cx", p[0] + Math.cos(a) * r); n.setAttribute("cy", p[1] + Math.sin(a) * r * 0.8); n.setAttribute("opacity", kb <= 0 ? 0 : 1 - kb * kb); });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const tt = txt(svg, 64, 236, "What is Claude Tag?", { "font-size": 58, "font-weight": 700 });
      const bar = el("path", { d: "M66 268 H330", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      const sub = txt(svg, 64, 326, "Claude in Slack, explained", { "font-size": 30, "font-weight": 500, fill: MUTE });
      const pad = el("g", {}, svg);
      notepad(pad, 710, 140, 196, 260);
      const ticks = [216, 286, 356].map((y) => {
        el("path", { d: `M778 ${y} H870`, stroke: LIL, "stroke-width": 12, "stroke-linecap": "round" }, pad);
        const t = tick(pad, 17); tf(t.g, 748, y); return t;
      });
      return (t) => {
        const k = oc(seg(t, 0, 0.7));
        tt.setAttribute("opacity", k); tt.setAttribute("transform", `translate(0 ${20 * (1 - k)})`);
        bar.setAttribute("d", `M66 268 H${66 + 264 * oc(seg(t, 0.3, 0.9))}`);
        const ks = oc(seg(t, 0.5, 1.1));
        sub.setAttribute("opacity", ks); sub.setAttribute("transform", `translate(0 ${16 * (1 - ks)})`);
        const kp = ob(seg(t, 0.2, 0.8));
        pad.setAttribute("opacity", seg(t, 0.2, 0.4)); pad.setAttribute("transform", `translate(0 ${40 * (1 - kp)})`);
        ticks.forEach((m, i) => { const kk = seg(t, 1.0 + i * 0.12, 1.4 + i * 0.12); tf(m.g, 748, 216 + i * 70, kk <= 0 ? 0.001 : ob(kk)); m.draw(seg(t, 1.2 + i * 0.12, 1.6 + i * 0.12)); });
      };
    },
  };

  /* ---- player: plays once in view, holds the calm final frame, a tap replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    const root = el("g", {}, svg);
    img.replaceWith(svg);
    let raf = 0, seen = false, pos = 0, last = 0, fade = -1;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => {
      const now = clock();
      if (calm) { pos = sc.still; root.setAttribute("opacity", 1); }
      else if (fade >= 0) {
        const k = (now - fade) / 0.3;
        root.setAttribute("opacity", cl(1 - k));
        if (k >= 1) { fade = -1; pos = 0; root.setAttribute("opacity", 1); }
      } else pos = Math.min(sc.dur, pos + (now - last));
      last = now;
      draw(pos, now);
    };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !calm && (pos < sc.dur || fade >= 0)) raf = requestAnimationFrame(tick); };
    const api = { now: clock, replay: () => { if (!calm) { fade = pos > 0 ? clock() : -1; pos = fade >= 0 ? pos : 0; } last = clock(); tick(); } };
    draw = sc.build(root, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { last = clock(); tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    last = clock(); frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
