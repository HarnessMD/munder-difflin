/* Bright coded scenes for "Codex Hooks: How to Block a Tool Call Before It Runs". Vanilla JS, no library.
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

  /* a chip or card: mono text on a rounded rect, centred on 0,0, sized to its text */
  const chip = (p, s, fill, size, h, pad, sh) => {
    const g = el("g", {}, p);
    const shadow = sh ? el("rect", { fill: sh }, g) : null;
    const body = el("rect", { fill, stroke: INK, "stroke-width": 2.5 }, g);
    const t = txt(g, 0, size * 0.35, s, { "text-anchor": "middle", "font-family": MONO, "font-size": size, "font-weight": 700 });
    const w = Math.ceil(t.getComputedTextLength() || s.length * size * 0.6) + 2 * pad;
    const set = (r, d) => { r.setAttribute("x", -w / 2 + d); r.setAttribute("y", -h / 2 + d); r.setAttribute("width", w); r.setAttribute("height", h); r.setAttribute("rx", Math.min(14, h / 2 - 4)); };
    set(body, 0); if (shadow) set(shadow, 6);
    return { g, w };
  };
  const ring = (u) => (u <= 0 || u >= 1 ? 0 : Math.sin(u * Math.PI * 6.4) * Math.pow(1 - u, 2));

  const SC = {};

  /* ---- 1. five doorbells ring one after another ---- */
  SC.doorbell = {
    dur: 9, still: 8.3,
    build(svg, api) {
      const root = el("g", {}, svg);
      const NAMES = ["SessionStart", "UserPromptSubmit", "PreToolUse", "PostToolUse", "Stop"];
      const XS = [130, 265, 400, 535, 670], PY = 196, LY = 140;
      const board = el("g", {}, root);
      el("rect", { x: 52, y: 92, width: 720, height: 428, rx: 30, fill: LIL }, board);
      el("rect", { x: 40, y: 80, width: 720, height: 428, rx: 30, fill: SOFT, stroke: INK, "stroke-width": 3 }, board);
      const taps = NAMES.map(() => -99);
      const items = NAMES.map((name, i) => {
        const x = XS[i], cy = i % 2 ? 446 : 374;
        const stem = el("path", { d: `M${x} ${PY + 114} V${cy - 22}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round", "stroke-dasharray": "2 8" }, root);
        const lg = el("g", {}, root), lab = chip(lg, name, SKY, 18, 42, 14);
        const light = el("g", {}, root); tf(light, x, LY);
        const halo = el("circle", { r: 24, fill: SKY }, light);
        const bulb = el("circle", { r: 12, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, light);
        const bell = el("g", {}, root);
        el("circle", { cx: 0, cy: 46, r: 66, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2, "stroke-dasharray": "3 7" }, bell);
        const waves = el("g", {}, bell);
        [1, -1].forEach((m) => {
          el("path", { d: `M${52 * m} 34 Q${62 * m} 54 ${52 * m} 74`, stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round" }, waves);
          el("path", { d: `M${66 * m} 24 Q${80 * m} 54 ${66 * m} 84`, stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round" }, waves);
        });
        el("rect", { x: -15, y: -16, width: 30, height: 13, rx: 6.5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, bell);
        const sw = el("g", {}, bell);
        const cl2 = el("g", {}, sw);
        el("path", { d: "M0 70 V96", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, cl2);
        el("circle", { cx: 0, cy: 102, r: 9, fill: YEL, stroke: INK, "stroke-width": 2.5 }, cl2);
        el("circle", { cx: 0, cy: 4, r: 7, fill: YEL, stroke: INK, "stroke-width": 2.5 }, sw);
        el("path", { d: "M-34 86 C-36 40 -26 12 0 10 C26 12 36 40 34 86 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, sw);
        el("path", { d: "M-17 32 Q-22 52 -21 70", stroke: "#fff", "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, sw);
        el("rect", { x: -46, y: 80, width: 92, height: 14, rx: 7, fill: YEL, stroke: INK, "stroke-width": 3 }, sw);
        button(bell, `${name}: ring this bell`, () => { taps[i] = api.now(); api.poke(); });
        return { x, cy, stem, lg, lab, light, halo, bulb, bell, waves, sw, cl2 };
      });
      return (t, now) => {
        root.setAttribute("opacity", 1 - io(seg(t, 8.4, 9)));
        const kb = oc(seg(t, 0, 0.6)); board.setAttribute("opacity", kb); tf(board, 0, 24 * (1 - kb));
        const pulse = Math.sin(Math.PI * seg(t, 6.9, 7.5)) * 0.3;
        items.forEach((it, i) => {
          const b0 = 0.3 + i * 0.09, k = ob(seg(t, b0, b0 + 0.6));
          it.bell.setAttribute("opacity", seg(t, b0, b0 + 0.15)); tf(it.bell, it.x, PY - 40 * (1 - k), 0.7 + 0.3 * k);
          it.light.setAttribute("opacity", oc(seg(t, 0.7 + i * 0.08, 1.1 + i * 0.08)));
          const c0 = 1.1 + i * 0.1, kc = ob(seg(t, c0, c0 + 0.5));
          it.lg.setAttribute("opacity", seg(t, c0, c0 + 0.15)); tf(it.lg, it.x, it.cy + 26 * (1 - kc));
          it.stem.setAttribute("opacity", seg(t, c0, c0 + 0.3));
          const R = 2 + i * 0.85, u2 = (now - taps[i]) / 1.2, tapOn = u2 > 0 && u2 < 1;
          const u = tapOn ? u2 : (t - R) / 1.2, ringing = u > 0 && u < 1, ang = 18 * ring(u);
          it.sw.setAttribute("transform", `rotate(${ang})`);
          it.cl2.setAttribute("transform", `rotate(${-ang * 0.7} 0 70)`);
          const env = ringing ? Math.pow(1 - u, 1.5) : 0; it.waves.setAttribute("opacity", env > 0.18 ? 1 : 0); it.waves.setAttribute("transform", `translate(0 50) scale(${0.8 + 0.2 * env}) translate(0 -50)`);
          const lit = t >= R || tapOn, on = ringing ? u < 0.2 || (u > 0.34 && u < 0.56) || u > 0.7 : lit;
          it.bulb.setAttribute("fill", on ? BLUE : "#fff");
          it.halo.setAttribute("opacity", on ? 1 : 0);
          it.halo.setAttribute("transform", `scale(${(ringing ? 1 + 0.25 * Math.sin(u * Math.PI) : 1) + pulse})`);
        });
      };
    },
  };

  /* ---- 2. a sieve: passed cards fall through, the failed card stays caught ---- */
  SC.sieve = {
    dur: 9, still: 8.3,
    build(svg, api) {
      const root = el("g", {}, svg);
      const HX = 400, HY = 44, CX = 400, RY0 = 196, RX = 176, RRY = 24, DEP = 140;
      const BX = 400, BY = 452, BRX = 200, BRY = 28, BD = 104;
      const hook = el("g", {}, root);
      el("rect", { x: 350, y: 12, width: 100, height: 16, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, hook);
      el("path", { d: `M${HX} 28 V${HY - 8}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, hook);
      el("circle", { cx: HX, cy: HY, r: 8, fill: "#fff", stroke: INK, "stroke-width": 3 }, hook);
      const bowlBack = el("g", {}, root);
      el("ellipse", { cx: BX + 12, cy: BY + BD + 12, rx: 120, ry: 12, fill: LIL }, bowlBack);
      el("ellipse", { cx: BX, cy: BY, rx: BRX, ry: BRY, fill: "#fff", stroke: INK, "stroke-width": 3 }, bowlBack);
      const sv1 = el("g", {}, root);
      [CX - RX + 8, CX + RX - 8].forEach((x) => el("path", { d: `M${HX} ${HY + 6} L${x} ${RY0 - 6}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, sv1));
      el("path", { d: `M${CX + RX - 6} ${RY0 - 2} L${CX + RX + 104} ${RY0 - 26}`, stroke: INK, "stroke-width": 19, "stroke-linecap": "round" }, sv1);
      el("path", { d: `M${CX + RX - 6} ${RY0 - 2} L${CX + RX + 104} ${RY0 - 26}`, stroke: SKY, "stroke-width": 13, "stroke-linecap": "round" }, sv1);
      el("circle", { cx: CX + RX + 98, cy: RY0 - 25, r: 3.5, fill: "#fff", stroke: INK, "stroke-width": 2 }, sv1);
      el("ellipse", { cx: CX, cy: RY0, rx: RX, ry: RRY, fill: "#fff", stroke: INK, "stroke-width": 3 }, sv1);
      const blueL = el("g", {}, root);
      const REST = [[278, 458, -6], [400, 462, 2], [522, 457, 6]], FROM = [362, 400, 438];
      const blues = REST.map(() => chip(el("g", {}, blueL), "passed", BLUE, 20, 50, 22, LIL));
      const bowlFront = el("g", {}, root);
      el("rect", { x: BX - 64, y: BY + BD - 12, width: 128, height: 22, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 3 }, bowlFront);
      el("path", { d: `M${BX - BRX} ${BY} A${BRX} ${BRY} 0 0 0 ${BX + BRX} ${BY} A${BRX} ${BD} 0 0 1 ${BX - BRX} ${BY} Z`, fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, bowlFront);
      el("path", { d: `M${BX - BRX + 44} ${BY + 28} Q${BX - BRX + 56} ${BY + 50} ${BX - BRX + 84} ${BY + 66}`, stroke: "#fff", "stroke-width": 6, fill: "none", "stroke-linecap": "round" }, bowlFront);
      const yellowG = el("g", {}, root), yc = el("g", {}, yellowG);
      chip(yc, "failed", YEL, 24, 62, 30, LIL);
      const sv2 = el("g", {}, root);
      el("ellipse", { cx: CX, cy: RY0 + 62, rx: RX + 34, ry: 112, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2, "stroke-dasharray": "3 7" }, sv2);
      el("path", { d: `M${CX - RX} ${RY0} A${RX} ${RRY} 0 0 0 ${CX + RX} ${RY0} A${RX} ${DEP} 0 0 1 ${CX - RX} ${RY0} Z`, fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, sv2);
      let mesh = "";
      for (let dx = -150; dx <= 150; dx += 25) { const q = Math.sqrt(1 - (dx / RX) ** 2); mesh += `M${CX + dx} ${(RY0 + RRY * q + 3).toFixed(1)} V${(RY0 + DEP * q - 3).toFixed(1)} `; }
      for (let y = RY0 + 40; y < RY0 + DEP - 8; y += 22) { const hw = RX * Math.sqrt(1 - ((y - RY0) / DEP) ** 2) - 3; mesh += `M${(CX - hw).toFixed(1)} ${y} H${(CX + hw).toFixed(1)} `; }
      el("path", { d: mesh, stroke: INK, "stroke-width": 1.5, fill: "none" }, sv2);
      el("path", { d: `M${CX - RX} ${RY0} A${RX} ${DEP} 0 0 0 ${CX + RX} ${RY0}`, stroke: INK, "stroke-width": 3, fill: "none" }, sv2);
      const tag = el("g", {}, sv2);
      el("path", { d: "M0 0 L-14 84", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, tag);
      const tg = el("g", {}, tag), tc = chip(tg, "onFailure block", LIL, 18, 46, 30, SOFT);
      tf(tg, -tc.w / 2 + 14, 92);
      el("circle", { cx: tc.w / 2 - 16, cy: 0, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tg);
      let fadeAt = -1, again = false;
      button(sv2, "Shake the sieve", () => { again = true; fadeAt = api.now(); api.poke(); });
      return (t, now) => {
        let fade = 1;
        if (fadeAt >= 0) { const s = now - fadeAt; if (s >= 0.3) { fadeAt = -1; api.seek(1.95); return; } fade = 1 - s / 0.3; }
        if (t < 1) again = false;
        root.setAttribute("opacity", 1 - io(seg(t, 8.4, 9)));
        const kb = ob(seg(t, 0, 0.6)), ob0 = seg(t, 0, 0.2);
        [bowlBack, bowlFront].forEach((g) => { g.setAttribute("opacity", ob0); tf(g, 0, 30 * (1 - kb)); });
        hook.setAttribute("opacity", seg(t, 0.1, 0.3));
        const ks = ob(seg(t, 0.15, 0.75)), S = 2, sh = seg(t, S, S + 1.6);
        const a = sh > 0 && sh < 1 ? 3 * Math.sin(2 * Math.PI * 4 * (t - S)) * Math.pow(1 - sh, 2) : 0;
        const st = `translate(0 ${-70 * (1 - ks)}) rotate(${a} ${HX} ${HY})`;
        [sv1, yellowG, sv2].forEach((g) => { g.setAttribute("transform", st); g.setAttribute("opacity", seg(t, 0.15, 0.3)); });
        const yu = seg(t, 1, 1.5), yb = seg(t, 1.5, 1.9);
        tf(yc, CX, -80 + (RY0 + 4 + 80) * yu * yu - 16 * Math.sin(Math.PI * yb) * (1 - yb), 1, -5 * oc(yu) + 4 * Math.sin(Math.PI * yb) * (1 - yb));
        yc.setAttribute("opacity", t >= 1 ? 1 : 0);
        blues.forEach((b, i) => {
          const T0 = 2.1 + i * 0.18, u = seg(t, T0, T0 + 1), bb = seg(t, T0 + 1, T0 + 1.4), [rx, ry, rr] = REST[i];
          const d = io(seg(u, 0.8, 1));
          tf(b.g, FROM[i] + (rx - FROM[i]) * d, -50 + (ry + 50) * u * u - 12 * Math.sin(Math.PI * bb) * (1 - bb), 1, rr * d);
          b.g.setAttribute("opacity", t >= T0 ? fade : 0);
        });
        const v = seg(t, 4.4, 6);
        if (again) { tf(tag, CX - RX + 4, RY0 + 6); tag.setAttribute("opacity", 1); }
        else { tf(tag, CX - RX + 4, RY0 + 6, 0.6 + 0.4 * ob(seg(t, 4.4, 4.8)), 30 * Math.cos(v * Math.PI * 3) * Math.pow(1 - v, 2.2)); tag.setAttribute("opacity", seg(t, 4.4, 4.6)); }
      };
    },
  };

  /* ---- 3. a turnstile: one card passes, one is blocked ---- */
  SC.turnstile = {
    dur: 9.4, still: 8.7,
    build(svg, api) {
      const root = el("g", { transform: "translate(0 -36)" }, svg);
      const FY = 452, HX = 452, HY = 300, AR = 128, CY = 300;
      const floor = el("g", {}, root);
      el("path", { d: `M50 ${FY} H750`, stroke: SOFT, "stroke-width": 16, "stroke-linecap": "round" }, floor);
      el("path", { d: `M50 ${FY} H750`, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "2 12", "stroke-linecap": "round" }, floor);
      const cards = el("g", {}, root);
      const c1g = el("g", {}, cards), c1 = chip(c1g, "git status", SKY, 22, 62, 26, LIL);
      const c2g = el("g", {}, cards), c2 = chip(c2g, "cat .env", LIL, 22, 62, 26, SOFT);
      const tagg = el("g", {}, root); chip(tagg, "Blocked", YEL, 22, 48, 20, LIL);
      const ts = el("g", {}, root);
      el("rect", { x: 318, y: 156, width: 262, height: 316, rx: 26, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 2, "stroke-dasharray": "3 7" }, ts);
      const rot = el("g", {}, ts);
      [180, 300, 60].forEach((d) => { const g = el("g", { transform: `rotate(${d})` }, rot); el("rect", { x: 0, y: -10, width: AR, height: 20, rx: 10, fill: MINT, stroke: INK, "stroke-width": 3 }, g); });
      const cab = el("g", {}, ts);
      el("rect", { x: 460, y: 282, width: 90, height: FY - 282, rx: 16, fill: LIL }, cab);
      el("rect", { x: 450, y: 272, width: 90, height: FY - 272, rx: 16, fill: BLUE, stroke: INK, "stroke-width": 3 }, cab);
      el("rect", { x: 438, y: 258, width: 114, height: 24, rx: 12, fill: BLUE, stroke: INK, "stroke-width": 3 }, cab);
      el("rect", { x: 502, y: 330, width: 24, height: 62, rx: 8, fill: SKY, stroke: INK, "stroke-width": 2.5 }, cab);
      const hub = el("g", {}, ts);
      el("circle", { r: 22, fill: "#fff", stroke: INK, "stroke-width": 3 }, hub);
      el("circle", { r: 7, fill: MINT, stroke: INK, "stroke-width": 2.5 }, hub);
      let fadeAt = -1;
      button(ts, "Replay both cards", () => { fadeAt = api.now(); api.poke(); });
      const S1 = HX - AR - 6 - c1.w / 2, S2 = HX - AR - 6 - c2.w / 2, END1 = 650;
      return (t, now) => {
        let fade = 1;
        if (fadeAt >= 0) { const s = now - fadeAt; if (s >= 0.3) { fadeAt = -1; api.seek(1.05); return; } fade = 1 - s / 0.3; }
        root.setAttribute("opacity", 1 - io(seg(t, 8.8, 9.4)));
        const kf = oc(seg(t, 0, 0.7)); floor.setAttribute("opacity", kf); tf(floor, -40 * (1 - kf), 0);
        const kc = ob(seg(t, 0.15, 0.75));
        cab.setAttribute("transform", `translate(0 ${FY}) scale(1 ${kc}) translate(0 ${-FY})`); cab.setAttribute("opacity", seg(t, 0.15, 0.25));
        const kr = ob(seg(t, 0.45, 1)), j = seg(t, 4.75, 5.35);
        const r = -120 * ob(seg(t, 2.35, 3.25)) + (j > 0 && j < 1 ? 5 * Math.sin(2 * Math.PI * 3 * j) * Math.pow(1 - j, 2) : 0);
        tf(rot, HX, HY, kr, r + 60 * (1 - kr)); rot.setAttribute("opacity", seg(t, 0.45, 0.55));
        tf(hub, HX, HY, kr, r); hub.setAttribute("opacity", seg(t, 0.45, 0.55));
        const in1 = oc(seg(t, 1.1, 2.1)), p1 = io(seg(t, 2.4, 3.5)), s1 = seg(t, 3.5, 3.85);
        tf(c1g, -110 + (S1 + 110) * in1 + (END1 - S1) * p1 + 8 * Math.sin(Math.PI * s1) * (1 - s1), CY);
        c1g.setAttribute("opacity", (t >= 1.1 ? 1 : 0) * fade);
        const in2 = oc(seg(t, 3.9, 4.75)), bump = Math.sin(Math.PI * j) * (1 - j);
        const x2 = -110 + (S2 + 110) * in2 - 10 * bump;
        tf(c2g, x2, CY); c2g.setAttribute("opacity", (t >= 3.9 ? 1 : 0) * fade);
        const du = seg(t, 5.4, 5.85), db = seg(t, 5.85, 6.25), ty = CY - 44;
        tf(tagg, x2 + c2.w / 2 - 44, -60 + (ty + 60) * du * du - 10 * Math.sin(Math.PI * db) * (1 - db), 1, -7 * oc(du) + 3 * Math.sin(Math.PI * db) * (1 - db));
        tagg.setAttribute("opacity", (t >= 5.4 ? 1 : 0) * fade);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 6, still: 5.4,
    build(svg) {
      const root = el("g", {}, svg);
      const title = txt(root, 64, 196, "Codex Hooks", { "font-size": 92, "font-weight": 700 });
      const under = el("path", { d: "M68 230 H430", stroke: YEL, "stroke-width": 14, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, root);
      const line = txt(root, 64, 296, "Block a tool call before it runs", { "font-size": 32, "font-weight": 500, fill: MUTE });
      const w1 = el("g", {}, root), a1 = chip(w1, "14 events", SKY, 26, 58, 22, LIL);
      const w2 = el("g", {}, root), a2 = chip(w2, "onFailure: block", LIL, 26, 58, 22, SOFT);
      const X1 = 64 + a1.w / 2, X2 = 64 + a1.w + 22 + a2.w / 2, CY = 388;
      const hk = el("g", {}, root);
      el("rect", { x: 712, y: 92, width: 150, height: 60, rx: 16, fill: LIL }, hk);
      el("rect", { x: 702, y: 82, width: 150, height: 60, rx: 16, fill: BLUE, stroke: INK, "stroke-width": 3 }, hk);
      [737, 817].forEach((x) => { el("circle", { cx: x, cy: 112, r: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, hk); el("path", { d: `M${x - 4} 112 H${x + 4}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, hk); });
      const J = "M777 136 V300 A40 40 0 0 0 857 300 V268";
      el("path", { d: J, stroke: INK, "stroke-width": 29, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, hk);
      el("path", { d: J, stroke: YEL, "stroke-width": 23, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, hk);
      el("path", { d: "M771 160 V284", stroke: "#fff", "stroke-width": 5, fill: "none", "stroke-linecap": "round" }, hk);
      const tag = el("g", {}, root);
      el("path", { d: "M0 0 Q-12 26 0 50", stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, tag);
      el("rect", { x: -50, y: 44, width: 112, height: 132, rx: 14, fill: SOFT }, tag);
      el("rect", { x: -56, y: 38, width: 112, height: 132, rx: 14, fill: LIL, stroke: INK, "stroke-width": 3 }, tag);
      el("circle", { cx: 0, cy: 58, r: 9, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, tag);
      [[90, 72], [112, 54], [134, 64]].forEach(([y, w]) => el("rect", { x: -w / 2, y, width: w, height: 10, rx: 5, fill: SOFT }, tag));
      return (t) => {
        root.setAttribute("opacity", 1 - io(seg(t, 5.5, 6)));
        const k1 = oc(seg(t, 0.15, 0.85)); title.setAttribute("opacity", k1); tf(title, 0, 30 * (1 - k1));
        under.setAttribute("stroke-dashoffset", 1 - io(seg(t, 0.7, 1.3)));
        const k2 = oc(seg(t, 0.9, 1.5)); line.setAttribute("opacity", k2); tf(line, 0, 18 * (1 - k2));
        const kh = ob(seg(t, 0.4, 1)); hk.setAttribute("opacity", seg(t, 0.4, 0.5)); hk.setAttribute("transform", `translate(777 112) scale(${kh}) translate(-777 -112)`);
        const v = seg(t, 1.1, 3.2); tf(tag, 817, 345, 1, 30 * Math.cos(3 * Math.PI * v) * Math.pow(1 - v, 2)); tag.setAttribute("opacity", seg(t, 1.1, 1.3));
        [[w1, X1], [w2, X2]].forEach(([g, x], i) => { const c0 = 1.6 + i * 0.12, k = ob(seg(t, c0, c0 + 0.5)); g.setAttribute("opacity", seg(t, c0, c0 + 0.15)); tf(g, x, CY + 26 * (1 - k)); });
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
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
