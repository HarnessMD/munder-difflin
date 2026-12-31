/* Bright coded scenes for "What Is Google Antigravity?". Vanilla JS, no library.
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
  /* ease in out with a small pull back before and a small overshoot after */
  const bio = (x, c = 2) => (x < 0.5 ? (Math.pow(2 * x, 2) * ((c + 1) * 2 * x - c)) / 2 : (Math.pow(2 * x - 2, 2) * ((c + 1) * (x * 2 - 2) + c) + 2) / 2);
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  let ids = 0; /* a counter for SVG ids, never random */
  const uid = (p) => `mg-${p}-${++ids}`;
  const rad = (a) => (a * Math.PI) / 180;
  const mono = (size) => ({ "font-family": MONO, "font-size": size, "font-weight": 700, "text-anchor": "middle" });
  const once = (n, k, v) => { if (n.getAttribute(k) !== String(v)) n.setAttribute(k, v); };

  const SC = {};

  /* ---- 1. a compass needle swings IDE, App, CLI; tap the compass for the next tile ---- */
  SC.compass = {
    dur: 8.5,
    build(svg, api) {
      const cx = 400, cy = 376, R = 138, D = 262;
      const T = [["IDE", BLUE, -60], ["App", SKY, 0], ["CLI", LIL, 60]];
      const at = (a, r) => [cx + r * Math.sin(rad(a)), cy - r * Math.cos(rad(a))];
      const [ax, ay] = at(-60, D), [bx, by] = at(60, D);
      const arc = `M${ax} ${ay} A${D} ${D} 0 0 1 ${bx} ${by}`;
      const trackA = el("path", { d: arc, stroke: SOFT, "stroke-width": 22, fill: "none", "stroke-linecap": "round" }, svg);
      const trackB = el("path", { d: arc, stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-dasharray": "2 12", "stroke-linecap": "round" }, svg);
      const tiles = T.map(([label, col, a]) => {
        const [x, y] = at(a, D), g = el("g", {}, svg);
        const sh = el("rect", { x: -80, y: -38, width: 160, height: 76, rx: 20, fill: LIL }, g);
        el("rect", { x: -80, y: -38, width: 160, height: 76, rx: 20, fill: col, stroke: INK, "stroke-width": 3 }, g);
        const lab = txt(g, 0, 12, label, mono(32));
        return { g, sh, lab, x, y, a };
      });
      const ripple = el("circle", { cx, cy, r: R, fill: "none", stroke: LIL, "stroke-width": 4, opacity: 0 }, svg);
      const comp = el("g", {}, svg);
      el("circle", { r: R + 40, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 3, "stroke-dasharray": "7 8", class: "mg-ring" }, comp);
      el("circle", { cx: 0, cy: -R - 16, r: 15, fill: "none", stroke: INK, "stroke-width": 3 }, comp);
      el("rect", { x: -13, y: -R - 8, width: 26, height: 16, rx: 5, fill: SOFT, stroke: INK, "stroke-width": 3 }, comp);
      el("circle", { cx: 10, cy: 10, r: R, fill: LIL }, comp);
      el("circle", { r: R, fill: SOFT, stroke: INK, "stroke-width": 3 }, comp);
      el("circle", { r: R - 26, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, comp);
      for (let i = 0; i < 16; i++) {
        const a = rad(i * 22.5), r1 = i % 4 ? 96 : 90, r2 = 104;
        el("path", { d: `M${Math.sin(a) * r1} ${-Math.cos(a) * r1} L${Math.sin(a) * r2} ${-Math.cos(a) * r2}`, stroke: INK, "stroke-width": i % 4 ? 2.5 : 3, "stroke-linecap": "round" }, comp);
      }
      const needle = el("g", {}, comp);
      el("path", { d: "M0 -86 L19 0 L0 52 L-19 0 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, needle);
      el("circle", { r: 12, fill: "#fff", stroke: INK, "stroke-width": 3 }, comp);
      el("circle", { r: 4.5, fill: LIL }, comp);
      const auto = (t) => -60 + 60 * bio(seg(t, 2.3, 3.3)) + 60 * bio(seg(t, 4.2, 5.3), 3.2);
      const near = (a) => { let b = 0; T.forEach((x, i) => { if (Math.abs(x[2] - a) < Math.abs(T[b][2] - a)) b = i; }); return b; };
      let user = null, last = -60;
      button(comp, "Compass: swing the needle to the next tile", () => { user = { from: last, to: T[(near(last) + 1) % 3][2], at: api.now() }; api.touch(); });
      const draw = (t, now) => {
        tf(comp, cx, cy, 0.7 + 0.3 * ob(seg(t, 0, 0.6))); comp.setAttribute("opacity", seg(t, 0, 0.25));
        const k = oc(seg(t, 0.2, 0.8)); trackA.setAttribute("opacity", k); trackB.setAttribute("opacity", k);
        let ang = auto(t);
        if (user) ang = user.from + (user.to - user.from) * bio(api.calm ? 1 : seg(now, user.at, user.at + 1), 2.6);
        last = ang;
        needle.setAttribute("transform", `rotate(${ang}) scale(${ob(seg(t, 0.7, 1.1))})`);
        tiles.forEach((p, i) => {
          const e = ob(seg(t, 0.35 + i * 0.1, 0.85 + i * 0.1)), pr = oc(cl(1 - Math.abs(ang - p.a) / 34));
          tf(p.g, p.x, p.y - 8 * pr + 24 * (1 - e), (0.6 + 0.4 * e) * (1 + 0.1 * pr));
          p.g.setAttribute("opacity", seg(t, 0.35 + i * 0.1, 0.55 + i * 0.1));
          p.sh.setAttribute("transform", `translate(${4 + 6 * pr} ${4 + 6 * pr})`);
          const l = oc(seg(t, 1.0 + i * 0.1, 1.4 + i * 0.1)); p.lab.setAttribute("opacity", l); p.lab.setAttribute("transform", `translate(0 ${-14 * (1 - l)})`);
        });
        const r = seg(t, 6.3, 7.5); ripple.setAttribute("r", R + 40 * oc(r)); ripple.setAttribute("opacity", r > 0 && r < 1 ? 0.9 * (1 - r) : 0);
        once(comp, "aria-label", `Compass, needle on ${T[near(ang)][0]}: swing the needle to the next tile`);
      };
      draw.reset = () => { user = null; };
      return draw;
    },
  };

  /* ---- 2. a quota gauge falls with work and refills; tap the gauge to switch bands ---- */
  SC.gauge = {
    dur: 9,
    build(svg, api) {
      const px = 400, py = 314, R = 232, defs = el("defs", {}, svg);
      const body = el("g", {}, svg);
      el("rect", { x: px - R - 18, y: py - R - 18, width: 2 * R + 36, height: R + 78 + 36, rx: 40, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 3, "stroke-dasharray": "7 8", class: "mg-ring" }, body);
      const shape = `M${px - R} ${py} A${R} ${R} 0 0 1 ${px + R} ${py} V${py + 58} Q${px + R} ${py + 78} ${px + R - 20} ${py + 78} H${px - R + 20} Q${px - R} ${py + 78} ${px - R} ${py + 58} Z`;
      el("path", { d: shape, fill: LIL, transform: "translate(10 10)" }, body);
      el("path", { d: shape, fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, body);
      el("path", { d: `M${px - 200} ${py} A200 200 0 0 1 ${px + 200} ${py} Z`, fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, body);
      const ticks = [];
      for (let i = 0; i <= 10; i++) {
        const a = rad(-75 + i * 15), r1 = i % 5 ? 166 : 154, r2 = 184;
        ticks.push(el("path", { d: `M${px + Math.sin(a) * r1} ${py - Math.cos(a) * r1} L${px + Math.sin(a) * r2} ${py - Math.cos(a) * r2}`, stroke: INK, "stroke-width": i % 5 ? 2.5 : 3.5, "stroke-linecap": "round" }, body));
      }
      const needle = el("g", {}, body);
      el("path", { d: "M-14 4 L-4 -150 Q0 -159 4 -150 L14 4 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, needle);
      el("circle", { cx: px, cy: py, r: 18, fill: "#fff", stroke: INK, "stroke-width": 3 }, body);
      el("circle", { cx: px, cy: py, r: 6, fill: LIL }, body);
      const lab = txt(body, px, py + 58, "quota", mono(30));
      const B = [["weekly", MINT, 110, 250], ["every 5 hours", SKY, 390, 300]], by = 452, bh = 66;
      const bands = B.map(([label, col, x, w]) => {
        const g = el("g", {}, svg), id = uid("band");
        el("rect", { x, y: by, width: w, height: bh, rx: 33 }, el("clipPath", { id }, defs));
        const sh = el("rect", { x, y: by, width: w, height: bh, rx: 33, fill: LIL }, g);
        const lift = el("g", {}, g);
        el("rect", { x, y: by, width: w, height: bh, rx: 33, fill: "#fff" }, lift);
        const wipe = el("rect", { x, y: by, width: 0, height: bh, fill: col, "clip-path": `url(#${id})` }, lift);
        el("rect", { x, y: by, width: w, height: bh, rx: 33, fill: "none", stroke: INK, "stroke-width": 3 }, lift);
        const t = txt(lift, x + w / 2, by + 42, label, mono(28));
        return { g, sh, lift, wipe, t, w };
      });
      const lvlAuto = (t) => 1 - 0.3 * io(seg(t, 1.8, 2.4)) - 0.3 * io(seg(t, 2.7, 3.3)) - 0.32 * io(seg(t, 3.6, 4.2)) + 0.92 * bio(seg(t, 4.6, 6.6), 1.6);
      let user = null, shown = { lvl: 1, act: [0, 0] };
      const label = (i) => `Quota gauge, ${B[i][0]} band: switch to the ${B[1 - i][0]} band`;
      button(body, label(1), () => {
        const cur = shown.act[0] > shown.act[1] ? 0 : 1, to = user ? 1 - user.to : 1 - cur;
        user = { to, at: api.now(), lvl: shown.lvl, act: shown.act.slice() };
        api.touch();
      });
      const draw = (t, now) => {
        body.setAttribute("transform", `translate(${px} ${py + 40}) scale(${0.85 + 0.15 * ob(seg(t, 0, 0.6))}) translate(${-px} ${-(py + 40)})`);
        body.setAttribute("opacity", seg(t, 0, 0.25));
        ticks.forEach((n, i) => n.setAttribute("opacity", seg(t, 0.3 + i * 0.03, 0.5 + i * 0.03)));
        const l = oc(seg(t, 1.2, 1.6)); lab.setAttribute("opacity", l); lab.setAttribute("transform", `translate(0 ${-14 * (1 - l)})`);
        let lvl = lvlAuto(t), wipes = [io(seg(t, 4.8, 5.6)), io(seg(t, 5.6, 6.4))], act = [0, ob(seg(t, 6.5, 7))];
        if (user) {
          const s = api.calm ? 9 : now - user.at, d = io(seg(s, 0, 0.45)), u = bio(seg(s, 0.45, 1.35), 1.6), a = ob(seg(s, 0, 0.4));
          lvl = user.lvl + (0.5 - user.lvl) * d + 0.5 * u;
          wipes = [1, 1]; wipes[user.to] = io(seg(s, 0.5, 1.25));
          act = user.act.map((v, i) => (i === user.to ? v + (1 - v) * a : v * (1 - io(seg(s, 0, 0.4)))));
          once(body, "aria-label", label(user.to));
        }
        shown = { lvl, act };
        needle.setAttribute("transform", `translate(${px} ${py}) rotate(${-75 + 150 * lvl}) scale(${ob(seg(t, 0.5, 1))})`);
        bands.forEach((b, i) => {
          const e = ob(seg(t, 0.6 + i * 0.1, 1.1 + i * 0.1)), a = cl(act[i], 0, 1.2);
          b.g.setAttribute("transform", `translate(0 ${30 * (1 - e)})`); b.g.setAttribute("opacity", seg(t, 0.6 + i * 0.1, 0.8 + i * 0.1));
          b.lift.setAttribute("transform", `translate(${-3 * a} ${-5 * a})`);
          b.sh.setAttribute("transform", `translate(${6 * a} ${6 * a})`);
          b.wipe.setAttribute("width", b.w * wipes[i] + 0.01);
          const k = oc(seg(t, 0.95 + i * 0.1, 1.35 + i * 0.1)); b.t.setAttribute("opacity", k);
        });
      };
      draw.reset = () => { user = null; once(body, "aria-label", label(1)); };
      return draw;
    },
  };

  /* ---- 3. an hourglass between two tags; the lit tag sets how fast the sand runs ---- */
  SC.hourglass = {
    dur: 9,
    build(svg, api) {
      const defs = el("defs", {}, svg), id = uid("glass");
      const glass = "M322 140 C322 236 391 262 391 300 C391 338 322 364 322 460 H478 C478 364 409 338 409 300 C409 262 478 236 478 140 Z";
      el("path", { d: glass }, el("clipPath", { id }, defs));
      const tw = 252, th = 80, ty = 260;
      const TG = [["default agent", BLUE, 30, -1, "M256 300 C280 300 292 272 305 254"], ["custom agent", LIL, 518, 1, "M544 300 C520 300 508 272 495 254"]];
      const strings = TG.map((g) => el("path", { d: g[4], fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, svg));
      const hg = el("g", {}, svg);
      [116, 458].forEach((y) => el("rect", { x: 296, y: y + 8, width: 224, height: 26, rx: 10, fill: LIL }, hg));
      [300, 490].forEach((x) => el("rect", { x, y: 136, width: 10, height: 328, rx: 4, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, hg));
      el("path", { d: glass, fill: "#fff" }, hg);
      const sand = el("g", { "clip-path": `url(#${id})` }, hg);
      const topS = el("path", { fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, sand);
      const stream = el("rect", { x: 398, y: 296, width: 4, height: 10, fill: YEL }, sand);
      const botS = el("path", { fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, sand);
      const grains = [[3, 0.7, 0], [4, 2.2, 1]].map(([n, v, fast]) => Array.from({ length: n }, (_, i) => ({ c: el("circle", { r: fast ? 4 : 3.5, fill: YEL, stroke: INK, "stroke-width": 1.5 }, sand), i, n, v, fast })));
      el("path", { d: glass, fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, hg);
      el("path", { d: "M338 162 C338 214 362 242 378 262", fill: "none", stroke: SKY, "stroke-width": 5, "stroke-linecap": "round" }, hg);
      [116, 458].forEach((y) => el("rect", { x: 288, y, width: 224, height: 26, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 3 }, hg));
      const tags = TG.map(([label, col, x, dir], i) => {
        const g = el("g", {}, svg), inner = el("g", { transform: `translate(${-tw / 2} ${-th / 2})` }, g);
        el("rect", { x: -12, y: -12, width: tw + 24, height: th + 24, rx: 24, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 3, "stroke-dasharray": "7 8", class: "mg-ring" }, inner);
        const d = `M0 ${th / 2} L26 0 H${tw - 16} Q${tw} 0 ${tw} 16 V${th - 16} Q${tw} ${th} ${tw - 16} ${th} H26 Z`;
        const flip = dir < 0 ? { transform: `translate(${tw} 0) scale(-1 1)` } : {};
        const sh = el("path", { d, fill: LIL }, el("g", flip, inner));
        el("path", { d, fill: col, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, el("g", flip, inner));
        const hole = el("circle", { cx: dir < 0 ? tw - 26 : 26, cy: th / 2, r: 9, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, inner);
        const lab = txt(inner, dir < 0 ? (tw - 42) / 2 + 2 : 42 + (tw - 42) / 2 - 2, th / 2 + 8, label, mono(22));
        button(g, `${label} tag: light it`, () => pick(i));
        return { g, sh, hole, lab, x, dir };
      });
      const kAuto = (t) => [ob(seg(t, 1.3, 1.75)) * (1 - io(seg(t, 4.6, 5))), ob(seg(t, 4.6, 5.1))];
      const ftop = (t) => 1 - 0.045 * (cl(t, 1.4, 4.6) - 1.4) - 0.14 * (cl(t, 4.7, 8) - 4.7);
      let user = null, bump = -99, shown = [0, 0];
      const pick = (i) => {
        const lit = shown[1] > shown[0] ? 1 : shown[0] > 0.5 ? 0 : -1;
        if (lit === i) bump = api.now(); else user = { to: i, at: api.now(), k: shown.slice() };
        api.touch();
      };
      const draw = (t, now, extra = 0) => {
        hg.setAttribute("transform", `translate(400 300) scale(${0.85 + 0.15 * ob(seg(t, 0, 0.6))}) translate(-400 -300)`); hg.setAttribute("opacity", seg(t, 0, 0.25));
        let k = kAuto(t);
        if (user) { const s = api.calm ? 9 : now - user.at; k = user.k.map((v, i) => (i === user.to ? v + (1 - v) * ob(seg(s, 0, 0.45)) : v * (1 - io(seg(s, 0, 0.35))))); }
        shown = k;
        const b = api.calm ? 0 : Math.sin(Math.PI * seg(now - bump, 0, 0.35)) * 8;
        tags.forEach((g, i) => {
          const e = oc(seg(t, 0.3 + i * 0.1, 0.8 + i * 0.1)), kk = cl(k[i], 0, 1.15), lit = k[i] > 0.5;
          const hop = lit ? b : 0;
          tf(g.g, g.x + tw / 2 + g.dir * 50 * (1 - e), ty + th / 2 - 8 * kk - hop, 1 + 0.06 * kk);
          g.g.setAttribute("opacity", seg(t, 0.3 + i * 0.1, 0.5 + i * 0.1));
          g.sh.setAttribute("transform", `translate(${8 * cl(kk)} ${8 * cl(kk)})`);
          g.hole.setAttribute("fill", lit ? YEL : "#fff");
          const l = oc(seg(t, 0.8 + i * 0.1, 1.2 + i * 0.1)); g.lab.setAttribute("opacity", l); g.lab.setAttribute("transform", `translate(0 ${-12 * (1 - l)})`);
          strings[i].setAttribute("opacity", seg(t, 0.6, 0.9));
          strings[i].setAttribute("stroke", lit ? INK : MUTE); strings[i].setAttribute("stroke-dasharray", lit ? "none" : "5 7");
          once(g.g, "aria-pressed", lit);
        });
        const f = ftop(t), yT = 300 - 152 * Math.pow(f, 0.6), fast = cl(k[1]), flow = t >= 1.4 ? 1 : 0, dip = flow * (8 + 6 * fast);
        topS.setAttribute("d", `M300 ${yT} Q400 ${yT + 2 * dip} 500 ${yT} V306 H300 Z`);
        const hb = 150 * Math.pow(1 - f, 0.9), peak = 462 - 0.925 * hb;
        botS.setAttribute("d", hb < 1 ? "M0 0" : `M300 462 V${462 - 0.55 * hb} Q400 ${462 - 1.3 * hb} 500 ${462 - 0.55 * hb} V462 Z`);
        const sw = 4 + 6 * fast;
        stream.setAttribute("x", 400 - sw / 2); stream.setAttribute("width", sw); stream.setAttribute("height", Math.max(0, peak - 296 + 4)); stream.setAttribute("opacity", flow);
        const ph = t + extra;
        grains.forEach((set) => set.forEach((g) => {
          const u = (ph * g.v + g.i / g.n) % 1, y = 306 + u * (peak - 312), side = g.i % 2 ? 1 : -1;
          g.c.setAttribute("cx", 400 + side * (sw / 2 + 3) * Math.sin(u * Math.PI)); g.c.setAttribute("cy", y);
          g.c.setAttribute("opacity", flow * (g.fast ? fast : 1 - fast) * (peak > 330 ? 1 : 0));
        }));
      };
      draw.reset = () => { user = null; bump = -99; };
      return draw;
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 6,
    build(svg) {
      const l1 = txt(svg, 56, 136, "What Is Google", { "font-size": 60, "font-weight": 700 });
      const l2 = txt(svg, 56, 208, "Antigravity?", { "font-size": 60, "font-weight": 700 });
      const ul = el("path", { d: `M62 230 H${52 + l2.getComputedTextLength()}`, stroke: LIL, "stroke-width": 12, "stroke-linecap": "round", fill: "none" }, null);
      svg.insertBefore(ul, l2);
      const UL = ul.getTotalLength ? ul.getTotalLength() : 400;
      ul.setAttribute("stroke-dasharray", `${UL} ${UL}`);
      const sub = txt(svg, 58, 282, "Google's agent app, IDE and CLI", { "font-size": 26, "font-weight": 500, fill: MUTE });
      let x = 56;
      const chips = [["Individual plan: $0/month", YEL], ["CLI 1.5.20, 29 Nov 2026", SKY]].map(([s, col]) => {
        const g = el("g", {}, svg), sh = el("rect", { y: 322, height: 48, rx: 14, fill: LIL, transform: "translate(6 6)" }, g);
        const r = el("rect", { y: 322, height: 48, rx: 14, fill: col, stroke: INK, "stroke-width": 3 }, g);
        const t = txt(g, 0, 353, s, { "font-family": MONO, "font-size": 18, "font-weight": 700 });
        const w = t.getComputedTextLength() + 40;
        [sh, r].forEach((n) => { n.setAttribute("x", x); n.setAttribute("width", w); }); t.setAttribute("x", x + 20);
        x += w + 22;
        return g;
      });
      const cx = 668, cy = 222, R = 78;
      const comp = el("g", {}, svg);
      el("circle", { cx: 8, cy: 8, r: R, fill: LIL }, comp);
      el("circle", { r: R, fill: SOFT, stroke: INK, "stroke-width": 3 }, comp);
      el("circle", { r: R - 16, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, comp);
      for (let i = 0; i < 16; i++) {
        const a = rad(i * 22.5), r1 = i % 4 ? 52 : 47, r2 = 58;
        el("path", { d: `M${Math.sin(a) * r1} ${-Math.cos(a) * r1} L${Math.sin(a) * r2} ${-Math.cos(a) * r2}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, comp);
      }
      const needle = el("path", { d: "M0 -44 L10 0 L0 28 L-10 0 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, comp);
      el("circle", { r: 7, fill: "#fff", stroke: INK, "stroke-width": 3 }, comp);
      const dots = [[-60, BLUE], [0, SKY], [60, LIL]].map(([a, col]) => el("circle", { cx: cx + 106 * Math.sin(rad(a)), cy: cy - 106 * Math.cos(rad(a)), r: 12, fill: col, stroke: INK, "stroke-width": 3 }, svg));
      const rise = (n, a, d = 20) => { const k = oc(seg(t0, a, a + 0.45)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${d * (1 - k)})`); };
      let t0 = 0;
      return (t) => {
        t0 = t;
        rise(l1, 0.15); rise(l2, 0.27); rise(sub, 0.85, 14);
        const u = io(seg(t, 0.7, 1.3)); ul.setAttribute("stroke-dashoffset", UL * (1 - u)); ul.setAttribute("opacity", u > 0 ? 1 : 0);
        tf(comp, cx, cy, 0.7 + 0.3 * ob(seg(t, 0.4, 1))); comp.setAttribute("opacity", seg(t, 0.4, 0.6));
        dots.forEach((d, i) => { const k = ob(seg(t, 0.8 + i * 0.1, 1.2 + i * 0.1)); d.setAttribute("transform", `translate(${d.getAttribute("cx")} ${d.getAttribute("cy")}) scale(${k}) translate(${-d.getAttribute("cx")} ${-d.getAttribute("cy")})`); });
        needle.setAttribute("transform", `rotate(${-60 + 60 * bio(seg(t, 1.6, 2.3)) + 60 * bio(seg(t, 2.5, 3.3), 3.2)}) scale(${ob(seg(t, 1, 1.4))})`);
        chips.forEach((g, i) => { const k = ob(seg(t, 3.1 + i * 0.12, 3.6 + i * 0.12)); g.setAttribute("opacity", seg(t, 3.1 + i * 0.12, 3.3 + i * 0.12)); g.setAttribute("transform", `translate(0 ${16 * (1 - k)})`); });
      };
    },
  };

  /* ---- player: each scene plays its timeline once, rests on its final frame, then fades and replays ---- */
  const HOLD = 3.5, FADE = 0.5, IDLE = 6;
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
    let raf = 0, seen = false, start = 0, tap = -1e9;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const frame = () => {
      const now = clock(), e = now - start;
      if (calm) { draw(sc.dur, now, 0); return; }
      if (e < sc.dur) { root.setAttribute("opacity", 1); draw(e, now, 0); return; }
      const end = Math.max(start + sc.dur + HOLD, tap + IDLE), f = (now - end) / FADE;
      if (f < 1) { root.setAttribute("opacity", f > 0 ? 1 - io(f) : 1); draw(sc.dur, now, e - sc.dur); return; }
      start = now; tap = -1e9; if (draw.reset) draw.reset(); root.setAttribute("opacity", 1); draw(0, now, 0);
    };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !calm) raf = requestAnimationFrame(tick); };
    const api = { calm, now: clock, touch: () => { tap = clock(); tick(); } };
    draw = sc.build(root, api);
    if (frozen) { draw(isNaN(fixed) ? sc.dur : fixed, 0, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) {
        if (clock() - tap > IDLE) { start = clock(); if (draw.reset) draw.reset(); }
        tick();
        if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); }
      } else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
