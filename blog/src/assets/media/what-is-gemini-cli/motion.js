/* Bright coded scenes for "What Is Gemini CLI?". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  let uid = 0;
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, x, y, w, h, r) => el("rect", { x, y, width: w, height: h, rx: r, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 3, "stroke-dasharray": "4 10", "stroke-linecap": "round", class: "mg-ring" }, g);
  const clip = (svg, w, h) => { const id = `mgclip${++uid}`; el("rect", { x: 0, y: 0, width: w, height: h }, el("clipPath", { id }, el("defs", {}, svg))); return `url(#${id})`; };

  /* ---- a yellow typewriter drawn in the 1600 by 1200 frame; the sheet sits behind its roller ---- */
  const BODY = "M300 770 H1300 Q1330 770 1338 798 L1420 1050 Q1430 1090 1390 1090 H210 Q170 1090 180 1050 L262 798 Q270 770 300 770 Z";
  const machine = (g, word) => {
    el("path", { d: BODY, fill: LIL, transform: "translate(16 16)" }, g);
    el("path", { d: BODY, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("rect", { x: 236, y: 700, width: 1128, height: 64, rx: 32, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
    el("rect", { x: 540, y: 717, width: 520, height: 30, rx: 15, fill: SKY, stroke: INK, "stroke-width": 2.5 }, g);
    [212, 1388].forEach((cx) => el("circle", { cx, cy: 732, r: 30, fill: BLUE, stroke: INK, "stroke-width": 3 }, g));
    const keys = [];
    for (let r = 0; r < 2; r++) for (let i = 0; i < 10 - r; i++) {
      const k = el("g", {}, g);
      el("circle", { r: 30, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, k);
      el("circle", { r: 15, fill: SOFT }, k);
      keys.push({ n: k, x: 800 + (i - (9 - r) / 2) * 96, y: 852 + r * 80, r });
    }
    const gem = el("g", {}, g);
    el("rect", { x: -180, y: -34, width: 360, height: 68, rx: 22, fill: LIL, stroke: INK, "stroke-width": 3 }, gem);
    if (word) txt(gem, 0, 12, word, { "text-anchor": "middle", "font-family": MONO, "font-size": 36, "font-weight": 700 });
    keys.forEach((k) => tf(k.n, k.x, k.y)); tf(gem, 800, 1016);
    return { keys, gem };
  };

  const SC = {};

  /* ---- 1. the typewriter types the README prompt, then three blue reply lines ---- */
  SC.typewriter = {
    w: 1600, h: 1200, dur: 9,
    build(svg, api) {
      const P = "Explain the architecture of this codebase", R = ["reads your code", "edits files", "runs commands"];
      const X0 = 306, T0 = 1.6, PER = 0.075, RS = [4.9, 5.85, 6.65], RPER = 0.05, END = 7.35;
      const sheet = el("g", {}, el("g", { "clip-path": clip(svg, 1600, 730) }, svg));
      el("rect", { x: 264, y: 190, width: 1072, height: 620, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 3 }, sheet);
      const pr = txt(sheet, X0, 330, "", { "font-family": MONO, "font-size": 40, "font-weight": 700 });
      const reps = R.map((s, i) => { const y = 436 + i * 70; return { s, y, dot: el("circle", { r: 9, fill: BLUE }, sheet), t: txt(sheet, 356, y, "", { "font-family": MONO, "font-size": 36, "font-weight": 700, fill: BLUE }) }; });
      const caret = el("rect", { x: 0, y: 0, width: 22, height: 40, rx: 3, fill: BLUE }, sheet);
      const tw = el("g", {}, svg);
      ring(tw, 140, 664, 1320, 462, 44);
      const m = machine(tw, "gemini");
      button(tw, "Clear the sheet and type the prompt again", () => api.replay(1.1));
      const keyAt = (c) => (c * 7 + 3) % m.keys.length;
      const typed = (t, a, per, len) => (t < a ? 0 : cl(Math.floor((t - a) / per) + 1, 0, len));
      return (t) => {
        const kb = ob(seg(t, 0, 0.7));
        tw.setAttribute("opacity", seg(t, 0, 0.2)); tf(tw, 0, 80 * (1 - kb));
        let hit = -1, depth = 0;
        const press = (a, per, len, off) => { const u = t - a; if (u >= 0 && u < len * per) { const c = Math.floor(u / per); hit = keyAt(c + off); depth = Math.sin(Math.PI * cl((u - c * per) / (per * 0.8))); } };
        press(T0, PER, P.length, 0); RS.forEach((s, i) => press(s, RPER, R[i].length, 11 * (i + 1)));
        m.keys.forEach((k, j) => tf(k.n, k.x, k.y + (j === hit ? 9 * depth : 0), ob(seg(t, 0.12 + k.r * 0.1 + j * 0.01, 0.5 + k.r * 0.1 + j * 0.01))));
        tf(m.gem, 800, 1016 + 10 * Math.sin(Math.PI * seg(t, 1.25, 1.55)), ob(seg(t, 0.32, 0.75)));
        tf(sheet, 0, 400 * (1 - oc(seg(t, 0.45, 1.25))) - 10 * Math.sin(Math.PI * seg(t, END, END + 0.4)));
        const n = typed(t, T0, PER, P.length); pr.textContent = P.slice(0, n);
        let cx = X0 + n * 24 + 4, cy = 296, typing = n > 0 && n < P.length;
        reps.forEach((r, i) => {
          const k = typed(t, RS[i], RPER, r.s.length); r.t.textContent = r.s.slice(0, k);
          const pulse = 0.35 * Math.sin(Math.PI * seg(t, END + i * 0.08, END + i * 0.08 + 0.35));
          tf(r.dot, 330, r.y - 12, ob(seg(t, RS[i] - 0.2, RS[i] + 0.1)) + pulse);
          if (t >= RS[i] - 0.2) { cx = 356 + k * 21.6 + 4; cy = r.y - 32; typing = k > 0 && k < r.s.length; }
        });
        caret.setAttribute("x", cx); caret.setAttribute("y", cy);
        caret.setAttribute("opacity", t > 1.1 && t < END ? (typing || Math.floor(t * 3) % 2 === 0 ? 1 : 0.25) : 0);
      };
    },
  };

  /* ---- 2. an abacus counts the daily requests on Standard and Enterprise ---- */
  SC.abacus = {
    w: 1600, h: 1200, dur: 8.5,
    build(svg, api) {
      const hit = el("g", {}, svg);
      ring(hit, 124, 70, 1352, 940, 40);
      const box = el("g", {}, hit);
      el("rect", { x: 168, y: 268, width: 1300, height: 700, rx: 32, fill: LIL }, box);
      [250, 1250].forEach((x) => el("rect", { x, y: 930, width: 100, height: 56, rx: 14, fill: SKY, stroke: INK, "stroke-width": 3 }, box));
      el("rect", { x: 150, y: 250, width: 1300, height: 700, rx: 32, fill: SKY, stroke: INK, "stroke-width": 3 }, box);
      el("rect", { x: 196, y: 296, width: 1208, height: 608, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 3 }, box);
      const tag = el("g", {}, hit);
      el("path", { d: "M560 176 V252 M1040 176 V252", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, tag);
      el("rect", { x: 470, y: 96, width: 660, height: 80, rx: 20, fill: LIL, stroke: INK, "stroke-width": 3 }, tag);
      txt(tag, 800, 149, "requests per user per day", { "text-anchor": "middle", "font-family": MONO, "font-size": 36, "font-weight": 700 });
      const rows = [["Code Assist Standard", YEL, 15, 420, 525, 1.5, 0.15], ["Code Assist Enterprise", MINT, 20, 700, 805, 4.05, 0.12]].map(([name, col, n, ly, ry, a, st], ri) => {
        const lab = txt(box, 250, ly, name, { "font-size": 40, "font-weight": 600 });
        el("path", { d: `M198 ${ry} H1402`, stroke: INK, "stroke-width": 4 }, box);
        const beads = Array.from({ length: n }, (_, j) => ({ n: el("rect", { x: -21, y: -40, width: 42, height: 80, rx: 21, fill: col, stroke: INK, "stroke-width": 2.5 }, box), x0: 221 + j * 44, x1: 1379 - (n - 1 - j) * 44, s: a + (n - 1 - j) * st }));
        const pill = el("g", {}, box);
        el("rect", { x: -102, y: -28, width: 220, height: 72, rx: 36, fill: LIL }, pill);
        const face = el("rect", { x: -110, y: -36, width: 220, height: 72, rx: 36, fill: "#fff", stroke: INK, "stroke-width": 3 }, pill);
        const num = txt(pill, 0, 16, "0", { "text-anchor": "middle", "font-family": MONO, "font-size": 44, "font-weight": 700 });
        return { col, n, ly, ry, beads, lab, pill, face, num, ri, last: a + (n - 1) * st + 0.42 };
      });
      button(hit, "Slide the beads back and count again", () => api.replay(1.35));
      const fmt = (v) => (v >= 1000 ? `${Math.floor(v / 1000)},${String(v % 1000).padStart(3, "0")}` : String(v));
      return (t) => {
        box.setAttribute("opacity", seg(t, 0, 0.2));
        box.setAttribute("transform", `translate(800 600) scale(${0.94 + 0.06 * ob(seg(t, 0, 0.6))}) translate(-800 -600)`);
        tag.setAttribute("opacity", seg(t, 0.2, 0.35)); tf(tag, 0, -180 * (1 - ob(seg(t, 0.2, 0.85))));
        rows.forEach((r) => {
          const k = oc(seg(t, 0.5 + r.ri * 0.1, 0.95 + r.ri * 0.1));
          r.lab.setAttribute("opacity", k); r.lab.setAttribute("transform", `translate(${-30 * (1 - k)} 0)`);
          let c = 0;
          r.beads.forEach((b, j) => {
            const a = seg(t, 0.6 + r.ri * 0.1 + j * 0.015, 0.9 + r.ri * 0.1 + j * 0.015);
            if (t >= b.s + 0.38) c++;
            tf(b.n, lerp(b.x0, b.x1, io(seg(t, b.s, b.s + 0.42))), r.ry + 24 * (1 - oc(a)));
            b.n.setAttribute("opacity", a);
          });
          r.num.textContent = fmt(c * 100);
          r.face.setAttribute("fill", c === r.n ? r.col : "#fff");
          tf(r.pill, 1260, r.ly - 16, ob(seg(t, 0.75 + r.ri * 0.1, 1.15 + r.ri * 0.1)) * (1 + 0.14 * Math.sin(Math.PI * seg(t, r.last, r.last + 0.45))));
        });
      };
    },
  };

  /* ---- 3. a toolbox opens three drawers; a plug, a page and a box with a lid slide out ---- */
  SC.toolbox = {
    w: 1600, h: 1200, dur: 8,
    build(svg, api) {
      const LMAX = 2, OX = 1270;
      const all = el("g", {}, svg), chest = el("g", {}, all);
      el("rect", { x: 214, y: 248, width: 768, height: 710, rx: 30, fill: LIL }, chest);
      [250, 820].forEach((x) => el("rect", { x, y: 920, width: 90, height: 56, rx: 14, fill: SKY, stroke: INK, "stroke-width": 3 }, chest));
      el("rect", { x: 450, y: 140, width: 260, height: 116, rx: 46, fill: SKY, stroke: INK, "stroke-width": 3 }, chest);
      el("rect", { x: 492, y: 178, width: 176, height: 90, rx: 26, fill: "#fff", stroke: INK, "stroke-width": 3 }, chest);
      el("rect", { x: 196, y: 230, width: 768, height: 710, rx: 30, fill: BLUE, stroke: INK, "stroke-width": 3 }, chest);
      el("path", { d: "M196 306 H964", stroke: INK, "stroke-width": 3 }, chest);
      el("rect", { x: 520, y: 292, width: 120, height: 30, rx: 10, fill: SKY, stroke: INK, "stroke-width": 2.5 }, chest);
      const OBJ = [
        (g) => {
          el("path", { d: "M-90 6 C-170 6 -190 64 -300 64", stroke: INK, "stroke-width": 6, fill: "none", "stroke-linecap": "round" }, g);
          [-30, 12].forEach((y) => el("rect", { x: 16, y, width: 60, height: 18, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g));
          el("rect", { x: -96, y: -58, width: 122, height: 116, rx: 28, fill: MINT, stroke: INK, "stroke-width": 3 }, g);
          el("path", { d: "M-60 -22 V22 M-32 -22 V22", stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round" }, g);
        },
        (g) => {
          el("path", { d: "M-70 -80 H36 L70 -46 V80 H-70 Z", fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
          el("path", { d: "M36 -80 V-46 H70", fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
          [[-42, -24, 66], [-42, 8, 90], [-42, 40, 76]].forEach(([x, y, w]) => el("rect", { x, y, width: w, height: 14, rx: 7, fill: BLUE }, g));
        },
        (g) => {
          el("rect", { x: -84, y: -34, width: 168, height: 102, rx: 12, fill: LIL, stroke: INK, "stroke-width": 3 }, g);
          const lid = el("g", {}, g);
          el("rect", { x: -26, y: -88, width: 52, height: 22, rx: 10, fill: SKY, stroke: INK, "stroke-width": 2.5 }, lid);
          el("rect", { x: -98, y: -72, width: 196, height: 40, rx: 12, fill: LIL, stroke: INK, "stroke-width": 3 }, lid);
          return lid;
        },
      ];
      const rep = [null, null, null], done = [false, false, false], cur = [0, 0, 0];
      const tap = (i) => { if (api.calm) return; const from = cur[i]; rep[i] = { s: api.now(), from, c: from > 0.05 ? 0.4 : 0 }; api.run(); };
      const DR = ["MCP servers", "Context file", "Sandbox"].map((name, i) => {
        const ys = 336 + i * 200;
        const rev = el("path", { d: "", fill: SOFT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, all);
        const fg = el("g", {}, all);
        ring(fg, 236, ys - 14, 688, 198, 26);
        el("rect", { x: 250, y: ys, width: 660, height: 170, rx: 16, fill: BLUE, stroke: INK, "stroke-width": 3 }, fg);
        const plate = el("rect", { x: 330, y: ys + 26, width: 500, height: 80, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, fg);
        txt(fg, 580, ys + 80, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 40, "font-weight": 700 });
        el("rect", { x: 510, y: ys + 124, width: 140, height: 26, rx: 13, fill: SKY, stroke: INK, "stroke-width": 2.5 }, fg);
        button(fg, `Open the ${name} drawer again`, () => tap(i));
        return { ys, rev, fg, plate, a: 1.2 + i * 1.7 };
      });
      DR.forEach((D, i) => { D.obj = el("g", {}, svg); D.lid = OBJ[i](D.obj); });
      const local = (i, t, now) => {
        let L = done[i] ? LMAX : t - DR[i].a;
        const r = rep[i];
        if (r) { const s = now - r.s; L = s < r.c ? r.from * (1 - io(s / r.c)) : s - r.c; if (s >= r.c && L >= LMAX) { rep[i] = null; done[i] = true; L = LMAX; } }
        return cl(L, 0, LMAX);
      };
      return (t, now) => {
        all.setAttribute("opacity", seg(t, 0, 0.2)); tf(all, 0, 70 * (1 - ob(seg(t, 0, 0.6))));
        DR.forEach((D, i) => {
          const L = local(i, t, now); cur[i] = L;
          const k = ob(seg(L, 0, 0.5)), d = 24 * k, s = 1 + 0.04 * k + 0.03 * Math.sin(Math.PI * seg(L, 1.25, 1.6)), cy = D.ys + 85;
          D.fg.setAttribute("opacity", oc(seg(t, 0.25 + i * 0.1, 0.65 + i * 0.1)));
          D.fg.setAttribute("transform", `translate(580 ${cy + d}) scale(${s}) translate(-580 ${-cy})`);
          const top = cy + d - 85 * s, hw = 330 * s;
          D.rev.setAttribute("d", `M250 ${D.ys} H910 L${580 + hw} ${top} H${580 - hw} Z`);
          D.rev.setAttribute("opacity", k > 0.01 ? 1 : 0);
          D.plate.setAttribute("fill", L >= 1.25 ? YEL : "#fff");
          const p = seg(L, 0.35, 1.25);
          D.obj.setAttribute("opacity", cl(p * 8));
          tf(D.obj, lerp(580, OX, oc(p)), lerp(D.ys + 40, cy + 24, oc(p)) - 40 * Math.sin(Math.PI * p), 0.3 + 0.7 * ob(p));
          if (D.lid) { const q = ob(seg(L, 1.3, 1.75)); D.lid.setAttribute("transform", `translate(0 ${-44 * (1 - q)}) rotate(${-14 * (1 - q)})`); }
        });
        return rep.some(Boolean);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 1600, h: 900, dur: 6,
    build(svg) {
      const art = el("g", {}, svg);
      const sh = el("g", { "clip-path": clip(svg, 1600, 730) }, art);
      el("rect", { x: 264, y: 250, width: 1072, height: 560, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 3 }, sh);
      const bars = [[330, 640, YEL], [420, 440, BLUE], [490, 340, BLUE], [560, 400, BLUE]].map(([y, w, c]) => ({ w, n: el("rect", { x: 330, y: y - 18, width: w, height: 36, rx: 18, fill: c }, sh) }));
      machine(art);
      const t1 = txt(svg, 96, 290, "What Is", { "font-size": 124, "font-weight": 700 });
      const t2 = txt(svg, 96, 420, "Gemini CLI?", { "font-size": 124, "font-weight": 700 });
      const ul = el("path", { d: "M100 462 H560", stroke: YEL, "stroke-width": 18, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1" }, svg);
      const sub = txt(svg, 96, 548, "Google's open source AI agent for your terminal", { "font-size": 40, "font-weight": 500, fill: MUTE });
      let x = 96;
      const chips = [["Stable v0.71.1, 24 Nov 2026", MINT], ["No free tier since 18 Jun 2026", SKY]].map(([s, c]) => {
        const w = s.length * 19.2 + 64, g = el("g", {}, svg);
        el("rect", { x: 8, y: 8, width: w, height: 76, rx: 38, fill: LIL }, g);
        el("rect", { x: 0, y: 0, width: w, height: 76, rx: 38, fill: c, stroke: INK, "stroke-width": 3 }, g);
        txt(g, w / 2, 50, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 32, "font-weight": 700 });
        const r = { g, x, w }; x += w + 32; return r;
      });
      return (t) => {
        [t1, t2].forEach((n, i) => { const k = oc(seg(t, 0.1 + i * 0.1, 0.7 + i * 0.1)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${40 * (1 - k)})`); });
        const u = io(seg(t, 0.7, 1.3)); ul.setAttribute("stroke-dashoffset", 1 - u); ul.setAttribute("opacity", u > 0 ? 1 : 0);
        const s = oc(seg(t, 0.9, 1.4)); sub.setAttribute("opacity", s); sub.setAttribute("transform", `translate(0 ${20 * (1 - s)})`);
        chips.forEach((c, i) => { const a = 1.3 + i * 0.12; c.g.setAttribute("opacity", seg(t, a, a + 0.15)); c.g.setAttribute("transform", `translate(${c.x + c.w / 2} ${654}) scale(${0.8 + 0.2 * ob(seg(t, a, a + 0.5))}) translate(${-c.w / 2} -38)`); });
        art.setAttribute("opacity", seg(t, 0.3, 0.5)); tf(art, 993, 65 + 60 * (1 - ob(seg(t, 0.3, 1))), 0.38);
        bars.forEach((b, i) => b.n.setAttribute("width", b.w * oc(seg(t, 1.1 + i * 0.12, 1.6 + i * 0.12))));
      };
    },
  };

  /* ---- player: plays once in view, rests on the final frame, a tap rewinds and replays ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 1600, H = sc.h || 1200;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    const clock = () => performance.now() / 1000;
    let t = calm ? sc.dur : 0, raf = 0, last = 0, seen = false, playing = false, started = false, busy = false, rew = null, draw = () => {};
    const render = () => { busy = !!draw(t, clock()); };
    const step = () => {
      raf = 0;
      const now = clock(), dt = Math.min(0.05, Math.max(0, now - last)); last = now;
      if (rew) { const k = io(cl((now - rew.s) / 0.6)); t = lerp(rew.a, rew.b, k); if (k >= 1) { rew = null; playing = true; } }
      else if (playing) { t = Math.min(sc.dur, t + dt); if (t >= sc.dur) playing = false; }
      render();
      if (seen && (playing || rew || busy)) raf = requestAnimationFrame(step);
    };
    const run = () => { if (!raf && seen) { last = clock(); raf = requestAnimationFrame(step); } };
    const api = { calm: calm || frozen, now: clock, run, replay: (from) => { if (api.calm) return; rew = { a: t, b: Math.min(from, t), s: clock() }; playing = false; run(); } };
    draw = sc.build(svg, api);
    if (frozen) { t = isNaN(fixed) ? sc.dur : cl(fixed, 0, sc.dur); draw(t, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (!started && !calm) { started = true; playing = true; } run(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { cancelAnimationFrame(raf); raf = 0; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    render();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 40px "Space Grotesk"'), document.fonts.load('500 40px "Space Grotesk"'), document.fonts.load('700 40px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
