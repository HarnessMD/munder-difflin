/* Bright coded scenes for "OpenAI Skydive Alternatives". Vanilla JS, no library.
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
  const RAD = Math.PI / 180;
  const mix = (a, b, k) => a + (b - a) * k;
  const bump = (x) => (x <= 0 || x >= 1 ? 0 : Math.sin(x * Math.PI));
  const show = (n, k) => n.setAttribute("opacity", k);

  /* ---- shared parts ---- */
  const sign = (p, w, h, fill, s, size) => {
    const g = el("g", {}, p);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill, stroke: INK, "stroke-width": 3 }, g);
    const t = txt(g, 0, size * 0.34, s, { "text-anchor": "middle", "font-family": MONO, "font-size": size, "font-weight": 700 });
    return { g, t };
  };
  const cloud = (p, fill, s) => {
    const g = el("g", {}, p);
    el("path", { d: "M-60 20 a26 26 0 0 1 4 -50 a36 36 0 0 1 66 -14 a30 30 0 0 1 48 22 a22 22 0 0 1 2 42 Z", fill, stroke: INK, "stroke-width": 3 / s, "stroke-linejoin": "round" }, g);
    return g;
  };
  // canopy half width W, height H, rim at 0,0; lines run down to a crate top L below, half width c
  const chute = (p, W, H, L, c, fill) => {
    const g = el("g", {}, p), u = W / 2;
    [-2, -1, 1, 2].forEach((i) => el("path", { d: `M${i * u} 0 L${(i / 2) * c} ${L}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g));
    let d = `M${-W} 0 C${-W} ${-H * 1.33} ${W} ${-H * 1.33} ${W} 0`;
    for (let i = 2; i > -2; i--) d += ` Q${(i - 0.5) * u} ${-u * 0.4} ${(i - 1) * u} 0`;
    el("path", { d: d + " Z", fill, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    [-1, 0, 1].forEach((i) => el("path", { d: `M${i * u} 0 Q${i * u * 1.05} ${-H * 0.72} 0 ${-H}`, stroke: INK, "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" }, g));
    return g;
  };
  // crate with its base centred on 0,0
  const crate = (p, w, h, body, plank) => {
    el("rect", { x: -w / 2, y: -h, width: w, height: h, rx: 8, fill: body, stroke: INK, "stroke-width": 3 }, p);
    el("path", { d: `M${-w / 2 + 12} ${-h * 0.36} H${w / 2 - 12} M${-w / 2 + 12} ${-h * 0.64} H${w / 2 - 12}`, stroke: plank, "stroke-width": h * 0.1, "stroke-linecap": "round" }, p);
  };

  const SC = {};

  /* ---- 1. four parachutes land; tap a crate for its licence ---- */
  SC.parachutes = {
    dur: 8.5, still: 8.5,
    build(svg, api) {
      const DUR = 8.5, GY = 538, CW = 144, CH = 118;
      const JOBS = [
        ["Opensky", YEL, ["MIT"], 104, 0.1, 3.5], ["Freefall", BLUE, ["MIT"], 301, 0.75, 3.5],
        ["DeskDive", LIL, ["MIT or", "Apache 2.0"], 499, 0.4, 3.7], ["localdive", MINT, ["Apache 2.0"], 696, 1.1, 3.6],
      ];
      const sky = [[120, 108, 0.95], [392, 78, 1.1], [652, 118, 0.85]].map(([x, y, s], i) => ({ n: cloud(svg, SKY, s), x, y, s, i }));
      const field = el("g", {}, svg);
      el("path", { d: "M-10 506 Q400 474 810 506 V612 H-10 Z", fill: MINT, stroke: INK, "stroke-width": 3 }, field);
      [[202, 572], [398, 562], [598, 574], [40, 568], [764, 566]].forEach(([x, y]) => el("path", { d: `M${x - 8} ${y - 8} L${x - 3} ${y} M${x} ${y - 13} V${y} M${x + 8} ${y - 8} L${x + 3} ${y}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, field));
      let lastT = 0, pinT = 0, pinAt = 0, held = false;
      const drops = JOBS.map(([name, col, lic, x, a, len], i) => {
        const g = el("g", {}, svg), air = el("g", {}, g);
        tf(chute(air, 88, 100, 116, CW / 2 - 12, col), 0, -116);
        const b = el("g", {}, g), box = el("g", {}, b);
        crate(box, CW, CH, SOFT, "#fff");
        const face = el("g", {}, box);
        el("rect", { x: -CW / 2, y: -CH, width: CW, height: CH, rx: 8, fill: col, stroke: INK, "stroke-width": 3 }, face);
        const words = el("g", {}, box);
        lic.forEach((s, j) => txt(words, 0, lic.length > 1 ? -50 + j * 27 : -36, s, { "text-anchor": "middle", "font-family": MONO, "font-size": s.length > 6 ? 20 : lic.length > 1 ? 20 : 28, "font-weight": 700 }));
        const tag = sign(b, 130, 38, "#fff", name, 20);
        el("rect", { x: -CW / 2 - 9, y: -CH - 18, width: CW + 18, height: CH + 27, rx: 14, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 3, "stroke-dasharray": "5 7" }, b);
        const d = { g, air, b, box, face, words, tag: tag.g, x, a, len, i, on: false, at: -9 };
        b.setAttribute("aria-pressed", "false");
        button(b, `${name} licence: ${lic.join(" ")}`, () => {
          d.on = !d.on; d.at = api.now(); b.setAttribute("aria-pressed", String(d.on));
          const any = drops.some((o) => o.on);
          if (any && !held) { pinT = lastT; pinAt = d.at; }
          if (!any && held) { held = false; api.seek(Math.min(lastT, DUR - 2.6)); return; }
          held = any; api.poke();
        });
        return d;
      });
      return (t, now) => {
        // while a licence is open the drop finishes and then waits; it never loops away from the reader
        const T = held ? Math.min(DUR, pinT + now - pinAt) : t; lastT = T;
        const fk = oc(seg(T, 0, 0.5)); field.setAttribute("transform", `translate(0 ${130 * (1 - fk)})`);
        sky.forEach((c) => { const k = oc(seg(T, 0.1 + c.i * 0.1, 0.6 + c.i * 0.1)); tf(c.n, c.x + Math.sin(now * 0.5 + c.i * 2) * 7, c.y + 70 * (1 - oc(seg(T, 0, 4.6))), c.s * mix(0.7, 1, k)); show(c.n, k); });
        drops.forEach((d) => {
          const x = seg(T, d.a, d.a + d.len), land = d.a + d.len, f = 1 - Math.pow(1 - x, 1.35), sw = (1 - x) * Math.sin(T * 2.1 + d.i * 1.7);
          d.g.setAttribute("transform", `translate(${d.x + sw * 16} ${mix(-30, GY, f)}) rotate(${sw * 7} 0 -230)`);
          const hit = bump(seg(T, land, land + 0.34)), sag = bump(seg(T, land + 0.05, land + 0.7));
          d.air.setAttribute("transform", `translate(0 ${-CH + 9 * hit}) scale(${1 + 0.04 * sag} ${1 - 0.1 * sag})`);
          const age = now - d.at, k = api.calm ? +d.on : d.on ? ob(seg(age, 0, 0.45)) : 1 - oc(seg(age, 0, 0.25)), hop = api.calm ? 0 : bump(seg(age, 0, 0.3));
          d.box.setAttribute("transform", `translate(0 ${-6 * hop}) scale(${1 + 0.06 * hit} ${1 - 0.08 * hit})`);
          d.face.setAttribute("transform", `scale(1 ${cl(k)})`); show(d.face, k > 0.02 ? 1 : 0);
          show(d.words, cl(k * 2 - 1)); d.words.setAttribute("transform", `translate(0 ${10 * (1 - k)})`);
          const a = 5.0 + d.i * 0.1, q = ob(seg(T, a, a + 0.5));
          tf(d.tag, 0, mix(-CH - 90, -CH + 12, q) - 6 * hop, 1, 8 * (1 - q) * (d.i % 2 ? 1 : -1)); show(d.tag, seg(T, a, a + 0.12));
        });
      };
    },
  };

  /* ---- 2. a greenhouse keeps three cards in until its vent opens ---- */
  SC.greenhouse = {
    dur: 10, still: 10,
    build(svg, api) {
      const L = 80, R = 500, M = 290, TOP = 192, EAVE = 312, BASE = 524, ANG = Math.atan2(EAVE - TOP, R - M) / RAD;
      const at = (f) => [mix(M, R, f), mix(TOP, EAVE, f)], [hx, hy] = at(0.2), [ex, ey] = at(0.66), LEN = Math.hypot(ex - hx, ey - hy);
      const lawn = el("path", { d: "M-10 520 Q400 500 810 520 V612 H-10 Z", fill: MINT, stroke: INK, "stroke-width": 3 }, svg);
      const cl1 = cloud(svg, LIL, 1.62);
      const house = el("g", {}, svg);
      el("path", { d: `M${L} ${BASE} V${EAVE} L${M} ${TOP} L${R} ${EAVE} V${BASE} Z`, fill: SKY }, house);
      el("path", { d: `M${L} ${EAVE} H${R} M${M} ${TOP} V${BASE} M185 252 V${BASE} M395 252 V${BASE}`, stroke: INK, "stroke-width": 2.5 }, house);
      el("path", { d: "M104 372 L134 334 M104 396 L152 336 M420 500 L468 440 M444 500 L474 462", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round" }, house);
      const ICON = [
        (g) => { el("rect", { x: -17, y: -26, width: 34, height: 22, rx: 4, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, g); el("path", { d: "M0 -4 V2 M-9 2 H9", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g); },
        (g) => [8, 18, 26, 14, 8].forEach((h, i) => el("rect", { x: -23 + i * 10, y: -12 - h / 2, width: 6, height: h, rx: 3, fill: MINT, stroke: INK, "stroke-width": 2.5 }, g)),
        (g) => el("path", { d: "M-20 -26 H20 V-6 H-4 L-12 2 V-6 H-20 Z", fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g),
      ];
      // home spot, spot on the cloud, order out
      const cards = [["screen", 148, 408, 609, 192, 2], ["voice", 290, 372, 660, 110, 1], ["prompt", 432, 408, 717, 192, 0]].map(([s, x, y, cx, cy, o], i) => {
        const g = el("g", { "pointer-events": "none" }, svg);
        el("rect", { x: -58, y: -40, width: 116, height: 80, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 3 }, g); ICON[i](g);
        txt(g, 0, 27, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
        return { g, x, y, cx, cy, o, i };
      });
      const frame = el("g", { "pointer-events": "none" }, svg);
      el("path", { d: `M${hx} ${hy} L${M} ${TOP} L${L} ${EAVE} V${BASE} H${R} V${EAVE} L${ex} ${ey}`, stroke: INK, "stroke-width": 3, fill: "none", "stroke-linejoin": "round", "stroke-linecap": "round" }, frame);
      const hang = el("g", {}, svg);
      el("path", { d: `M${M} ${TOP} V62 H500 M330 62 V80 M470 62 V80`, stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, hang);
      const board = sign(hang, 186, 46, YEL, "local model", 22);
      const vent = el("g", {}, svg); vent.setAttribute("transform", `translate(${hx} ${hy}) rotate(${ANG})`);
      el("rect", { x: -16, y: -34, width: LEN + 32, height: 68, fill: "#fff", "fill-opacity": 0 }, vent);
      el("rect", { x: -13, y: -20, width: LEN + 26, height: 40, rx: 12, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 3, "stroke-dasharray": "5 7" }, vent);
      const flap = el("g", {}, vent);
      el("rect", { x: 0, y: -8, width: LEN, height: 16, rx: 5, fill: BLUE, stroke: INK, "stroke-width": 3 }, flap);
      el("circle", { r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, flap);
      const END = 2.3; // seconds from shut to every card on the cloud; shutting runs the same steps backwards
      const auto = (t) => cl(t - 2.6, 0, END) - cl(t - 6.0, 0, END);
      let S = 0, lastT = 0, user = null;
      const opening = (t) => t >= 2.6 && t < 6.0;
      button(vent, "Roof vent: open or shut it", () => {
        if (!user && !api.calm && lastT < 1.9) return; // the greenhouse is still being put up
        const open = !(user ? user.open : opening(lastT));
        user = { open, from: S, at: api.now(), T: lastT }; api.poke();
      });
      const V = [404, 250], D = [0.8, -0.6];
      const quad = (a, b, c, k) => (1 - k) * (1 - k) * a + 2 * (1 - k) * k * b + k * k * c;
      return (t, now) => {
        if (user && !api.calm && !user.open && now - user.at > user.from + 2) { user = null; api.seek(8.4); return; }
        const age = user ? now - user.at : 0, T = user ? user.T + age : t;
        if (user) S = api.calm ? (user.open ? END : 0) : user.open ? Math.min(END, user.from + age) : Math.max(0, user.from - age);
        else { S = auto(t); lastT = t; }
        vent.setAttribute("aria-pressed", String(user ? user.open : opening(t)));
        lawn.setAttribute("transform", `translate(0 ${110 * (1 - oc(seg(T, 0, 0.5)))})`);
        const hk = cl(ob(seg(T, 0.2, 0.8)), 0, 1.2), up = `translate(0 ${BASE}) scale(1 ${hk}) translate(0 ${-BASE})`;
        [house, frame].forEach((n) => { n.setAttribute("transform", up); show(n, seg(T, 0.2, 0.3)); });
        const vk = seg(T, 0.8, 0.95); show(vent, vk);
        const ck = ob(seg(T, 0.5, 1.0)); tf(cl1, 662 + Math.sin(now * 0.7) * 4, 196, 1.62 * Math.max(0, ck)); show(cl1, seg(T, 0.5, 0.6));
        flap.setAttribute("transform", `rotate(${-56 * ob(seg(S, 0, 0.5))})`);
        const fl = io(seg(S, 0.3, 0.75)), sk = ob(seg(T, 1.35, 1.85));
        board.t.textContent = fl < 0.5 ? "local model" : "hosted model";
        board.g.setAttribute("transform", `translate(400 103) scale(${Math.max(0.03, Math.abs(Math.cos(fl * Math.PI)))} 1)`);
        hang.setAttribute("transform", `translate(0 ${-150 * (1 - sk)})`); show(hang, seg(T, 1.35, 1.45));
        cards.forEach((c) => {
          const k = io(seg(S, 0.6 + c.o * 0.25, 1.8 + c.o * 0.25)), pop = ob(seg(T, 0.9 + c.i * 0.1, 1.35 + c.i * 0.1)), bob = Math.sin(now * 1.5 + c.i * 1.9) * 5;
          let x, y, s;
          if (k < 0.5) { const q = k * 2; x = quad(c.x, V[0] - D[0] * 80, V[0], q); y = quad(c.y, V[1] - D[1] * 80, V[1], q); s = mix(1, 0.5, q); }
          else { const q = k * 2 - 1; x = quad(V[0], V[0] + D[0] * 90, c.cx, q); y = quad(V[1], V[1] + D[1] * 90, c.cy, q); s = mix(0.5, 0.84, q); }
          tf(c.g, x, y + bob * Math.abs(1 - 2 * k), s * Math.max(0, pop)); show(c.g, seg(T, 0.9 + c.i * 0.1, 1.0 + c.i * 0.1));
        });
      };
    },
  };

  /* ---- 3. a car asks at a barrier, then a handbrake stops it ---- */
  SC.handbrake = {
    dur: 9, still: 9,
    build(svg, api) {
      const DUR = 9, REST = -5, UP = -35, PX = 236, PY = 540, CY = 308;
      const road = el("g", {}, svg);
      el("rect", { x: -10, y: 290, width: 820, height: 48, fill: SOFT, stroke: INK, "stroke-width": 3 }, road);
      el("path", { d: "M14 320 H800", stroke: "#fff", "stroke-width": 6, "stroke-dasharray": "34 26", "stroke-linecap": "round" }, road);
      const gate = el("g", {}, svg);
      const ask = sign(gate, 168, 46, "#fff", "asks first", 22);
      const arm = el("g", {}, gate);
      el("rect", { x: -134, y: -9, width: 134, height: 18, rx: 9, fill: LIL, stroke: INK, "stroke-width": 3 }, arm);
      el("path", { d: "M-108 -6 L-118 6 M-76 -6 L-86 6 M-44 -6 L-54 6", stroke: "#fff", "stroke-width": 8 }, arm);
      const post = el("g", {}, gate);
      el("rect", { x: 452, y: 66, width: 18, height: 226, rx: 6, fill: LIL, stroke: INK, "stroke-width": 3 }, post);
      el("circle", { cx: 461, cy: 246, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, post);
      const car = el("g", {}, svg), body = el("g", {}, car);
      el("path", { d: "M-18 -176 V-128 L-6 -138 L3 -117 L14 -122 L5 -142 L20 -143 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, body);
      el("path", { d: "M-60 -70 L-46 -108 Q-43 -116 -34 -116 H22 Q31 -116 36 -108 L56 -70 Z", fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, body);
      el("path", { d: "M-44 -74 L-35 -102 H-8 V-74 Z M4 -74 V-102 H22 L38 -74 Z", fill: SKY, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, body);
      el("rect", { x: -94, y: -74, width: 188, height: 52, rx: 18, fill: BLUE, stroke: INK, "stroke-width": 3 }, body);
      el("circle", { cx: 80, cy: -52, r: 7, fill: YEL, stroke: INK, "stroke-width": 2.5 }, body);
      const wheels = [-52, 52].map((x) => { const g = el("g", {}, car); el("circle", { r: 23, fill: "#fff", stroke: INK, "stroke-width": 3 }, g); el("path", { d: "M-13 0 H13 M0 -13 V13", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g); return { g, x }; });
      const floor = el("path", { d: "M-10 560 Q400 534 810 560 V612 H-10 Z", fill: MINT, stroke: INK, "stroke-width": 3 }, svg);
      const brake = el("g", {}, svg);
      const lever = el("g", {}, brake);
      el("rect", { x: -16, y: -26, width: 286, height: 52, rx: 26, fill: "none", class: "mg-ring", stroke: INK, "stroke-width": 3, "stroke-dasharray": "5 7" }, lever);
      el("rect", { x: 0, y: -12, width: 160, height: 24, fill: YEL, stroke: INK, "stroke-width": 3 }, lever);
      el("rect", { x: 244, y: -9, width: 20, height: 18, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 3 }, lever);
      el("rect", { x: 132, y: -20, width: 118, height: 40, rx: 18, fill: YEL, stroke: INK, "stroke-width": 3 }, lever);
      el("path", { d: "M160 -8 V8 M178 -8 V8 M196 -8 V8 M214 -8 V8", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, lever);
      const hub = el("g", {}, brake); tf(hub, PX, PY);
      el("path", { d: "M-58 22 V-4 A58 46 0 0 1 58 -4 V22 Z", fill: SOFT, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, hub);
      el("circle", { cy: -4, r: 11, fill: "#fff", stroke: INK, "stroke-width": 3 }, hub);
      const label = sign(svg, 226, 56, "#fff", "Escape twice", 26); label.g.setAttribute("pointer-events", "none");

      const speed = 270; // the second run: pull away from 4.1, brake from 5.75, stopped at 6.15
      const second = (t) => { const a = cl(t - 4.1, 0, 0.5), b = cl(t - 4.6, 0, 1.15), c = cl(t - 5.75, 0, 0.4); return speed * (a * a + b + c - (c * c) / 0.8); };
      const place = (t) => -130 + 338 * (1 - Math.pow(1 - seg(t, 0.4, 2.3), 2)) + second(t);
      const pulled = (t) => ob(seg(t, 5.55, 6.05));
      const named = (t) => ob(seg(t, 6.3, 6.75));
      let lastT = 0, pull = null, flat = false;
      button(brake, "Pull the handbrake again", () => {
        if (api.calm) { if (flat) return; flat = true; api.poke(); setTimeout(() => { flat = false; api.poke(); }, 450); return; }
        if (lastT < 1) return; // the lever is still rising into place
        pull = { T: lastT, at: api.now(), k: pull ? pull.now : pulled(lastT), n: pull ? pull.tag : named(lastT) }; api.poke();
      });
      return (t, now) => {
        let T = t, k = pulled(t), n = named(t), nose = 5 * bump(seg(t, 5.85, 6.45)) + 3 * bump(seg(t, 2.1, 2.6)) - 3 * bump(seg(t, 4.1, 4.7)), slip = 0;
        if (pull) {
          // drop the lever, let the car roll for a moment, pull, halt; then hand back to the timeline
          const s = now - pull.at, q = cl((s - 0.35) / 0.3);
          T = Math.min(DUR, pull.T + Math.min(s, 0.35) + 0.15 * (1 - (1 - q) * (1 - q)));
          const done = T >= 6.15, back = done ? 0 : io(seg(s, 2.3, 2.7));
          k = s < 0.28 ? pull.k * (1 - io(s / 0.28)) : ob(seg(s, 0.28, 0.72)); n = s < 0.8 ? pull.n * (1 - oc(seg(s, 0, 0.18))) : ob(seg(s, 0.8, 1.2));
          k = mix(k, pulled(T), back); n = mix(n, named(T), back);
          nose = 5 * bump(seg(s, 0.5, 1.05)); slip = done ? -24 * (io(seg(s, 0.05, 0.3)) - io(seg(s, 0.3, 0.62))) : 0;
          pull.now = k; pull.tag = n;
          if (s > 2.7) { pull = null; api.seek(Math.min(T, DUR - 1.2)); return; }
        }
        if (flat) { k = 0; n = 0; }
        lastT = T;
        const rk = io(seg(T, 0, 0.5)); road.setAttribute("transform", `translate(${-830 * (1 - rk)} 0)`);
        floor.setAttribute("transform", `translate(0 ${80 * (1 - oc(seg(T, 0.1, 0.6)))})`);
        const gk = cl(ob(seg(T, 0.3, 0.8)), 0, 1.2); post.setAttribute("transform", `translate(0 292) scale(1 ${gk}) translate(0 -292)`); show(post, seg(T, 0.3, 0.36));
        const ak = ob(seg(T, 0.65, 1.1)), lift = ob(seg(T, 3.6, 4.15)); arm.setAttribute("transform", `translate(461 246) rotate(${70 * lift}) scale(${Math.max(0.001, ak)} 1)`); show(arm, seg(T, 0.65, 0.7));
        const sk = ob(seg(T, 0.9, 1.35)), nod = 1 + 0.09 * bump(seg(T, 2.35, 2.8)); tf(ask.g, 472 + 84, 96, Math.max(0, sk) * nod); show(ask.g, seg(T, 0.9, 0.96));
        const x = place(T) + slip; tf(car, x, CY);
        body.setAttribute("transform", `rotate(${nose} 0 -22)`);
        wheels.forEach((w) => tf(w.g, w.x, -23, 1, (x / 23) / RAD));
        const bk = ob(seg(T, 0.5, 1.0)); brake.setAttribute("transform", `translate(0 ${130 * (1 - bk)})`); show(brake, seg(T, 0.5, 0.6));
        lever.setAttribute("transform", `translate(${PX} ${PY - 4}) rotate(${mix(REST, UP, k)})`);
        tf(label.g, 624, 456 - 24 * (1 - n), Math.max(0, 0.6 + 0.4 * n)); show(label.g, cl(n * 1.5));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 1, still: 1,
    build(svg) {
      el("rect", { x: 48, y: 48, width: 864, height: 444, rx: 30, fill: SOFT, stroke: INK, "stroke-width": 3 }, svg);
      txt(svg, 98, 196, "OpenAI Skydive", { "font-size": 88, "font-weight": 700 });
      txt(svg, 98, 292, "Alternatives", { "font-size": 88, "font-weight": 700 });
      txt(svg, 100, 410, "7 picks for Mac, Windows and Linux", { "font-family": MONO, "font-size": 25, "font-weight": 500, fill: MUTE });
      const g = el("g", {}, svg); tf(g, 784, 448, 1, -4);
      tf(chute(g, 66, 74, 74, 26, YEL), 0, -134);
      crate(g, 70, 60, "#fff", SOFT);
      return () => {};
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
    const api = { calm, now: clock, seek: (s) => { if (calm) return frame(); off = s - clock(); held = false; tick(); }, poke: () => { if (calm) return frame(); held = false; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, isNaN(fixed) ? sc.still : fixed); return; }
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
