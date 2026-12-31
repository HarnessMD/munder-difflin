/* Bright coded scenes for "How to Run llama.cpp on AMD GPUs: ROCm or Vulkan". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const lbl = (p, x, y, s, size = 28, a = {}) => txt(p, x, y, s, Object.assign({ "text-anchor": "middle", "font-family": MONO, "font-size": size, "font-weight": 700 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const iob = (x) => { const c = 1.1; return x < 0.5 ? (Math.pow(2 * x, 2) * ((c + 1) * 2 * x - c)) / 2 : (Math.pow(2 * x - 2, 2) * ((c + 1) * (x * 2 - 2) + c) + 2) / 2; };
  const ei = (x) => x * x * x;
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const about = (x, y, s) => `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`;
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  /* a transparent hit area and a dashed focus ring around the tappable object */
  const hitbox = (g, x, y, w, h) => { el("rect", { x, y, width: w, height: h, rx: 28, fill: "#fff", "fill-opacity": 0 }, g); return () => el("rect", { x, y, width: w, height: h, rx: 28, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "6 8", class: "mg-ring" }, g); };
  let uid = 0;
  const gearD = (ro, ri, n) => {
    const s = (Math.PI * 2) / n, P = (r, b) => `${(Math.cos(b) * r).toFixed(2)} ${(Math.sin(b) * r).toFixed(2)}`;
    let d = "";
    for (let i = 0; i < n; i++) { const a = i * s; d += `${i ? "L" : "M"}${P(ri, a - s * 0.5)} L${P(ri, a - s * 0.24)} L${P(ro, a - s * 0.13)} L${P(ro, a + s * 0.13)} L${P(ri, a + s * 0.24)} `; }
    return d + "Z";
  };
  const gear = (p, ro, ri, n, col) => {
    const g = el("g", {}, p);
    el("path", { d: gearD(ro, ri, n), fill: col, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    const hr = ri * 0.58, hs = ri * 0.17;
    [0, 1, 2, 3].forEach((k) => { const a = (k * Math.PI) / 2 + Math.PI / 4; el("circle", { cx: Math.cos(a) * hr, cy: Math.sin(a) * hr, r: hs, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g); });
    el("circle", { r: ri * 0.26, fill: SOFT, stroke: INK, "stroke-width": 3 }, g);
    return g;
  };
  /* integrates a rate (units per second) over scene time; the same time always gives the same value */
  const spin = (rate) => { let last = 0, v = 0; return (T) => { if (T < last) { last = 0; v = 0; } if (T - last > 3) last = T - 3; while (T - last > 1e-6) { const d = Math.min(1 / 60, T - last); last += d; v += rate(last) * d; } return v; }; };

  const SC = {};

  /* ---- 1. a blue gearbox shifts from the Vulkan gear to the HIP gear ---- */
  SC.gearbox = {
    dur: 9, still: 9,
    build(root, api) {
      const svg = el("g", { transform: "translate(0 -24)" }, root);
      const Y = 290, AUTO = 3.2;
      let ev = [AUTO], lastT = 0;
      const G = [[175, YEL, "Vulkan", -1], [625, LIL, "HIP", 1]].map(([cx, col, name, dir]) => {
        const o = el("g", {}, svg);
        el("circle", { cx: 10, cy: 10, r: 92, fill: SOFT }, o);
        el("rect", { x: dir < 0 ? 0 : -170, y: -10, width: 170, height: 20, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, o);
        const rot = gear(o, 98, 80, 12, col);
        const chip = el("g", {}, svg);
        const box = el("rect", { y: 419, height: 50, rx: 25, fill: "#fff", stroke: INK, "stroke-width": 3 }, chip);
        const t = lbl(chip, cx, 454, name, 28);
        const w = (t.getComputedTextLength() || name.length * 17) + 48;
        box.setAttribute("x", cx - w / 2); box.setAttribute("width", w);
        return { o, rot, cx, col, chip, box, dir };
      });
      const gb = el("g", {}, svg);
      const ring = hitbox(gb, 282, 126, 236, 250);
      const cid = `mgclip${++uid}`;
      el("rect", { x: 386, y: 330, width: 28, height: 182, rx: 10 }, el("clipPath", { id: cid }, el("defs", {}, svg)));
      const shaft = el("g", {}, gb);
      el("rect", { x: 386, y: 330, width: 28, height: 182, rx: 10, fill: MINT }, shaft);
      const stripes = el("g", {}, el("g", { "clip-path": `url(#${cid})` }, shaft));
      for (let y = 278; y < 540; y += 26) el("path", { d: `M380 ${y + 16} L420 ${y}`, stroke: INK, "stroke-width": 2.5 }, stripes);
      el("rect", { x: 386, y: 330, width: 28, height: 182, rx: 10, fill: "none", stroke: INK, "stroke-width": 3 }, shaft);
      el("rect", { x: 310, y: 235, width: 200, height: 130, rx: 24, fill: LIL }, gb);
      el("rect", { x: 300, y: 225, width: 200, height: 130, rx: 24, fill: BLUE, stroke: INK, "stroke-width": 3 }, gb);
      [[320, 245], [480, 245], [320, 335], [480, 335]].forEach(([x, y]) => el("circle", { cx: x, cy: y, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, gb));
      el("path", { d: "M346 302 H454 M346 322 H454", stroke: SOFT, "stroke-width": 6, "stroke-linecap": "round" }, gb);
      el("rect", { x: 338, y: 250, width: 124, height: 22, rx: 11, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, gb);
      const lever = el("g", {}, gb);
      el("rect", { x: -7, y: -84, width: 14, height: 92, rx: 7, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, lever);
      el("circle", { cy: -96, r: 27, fill: SOFT, stroke: INK, "stroke-width": 3 }, lever);
      ring();
      const side = (T) => { let s = 0; ev.forEach((e, k) => { if (T >= e) s = (k % 2) + (1 - 2 * (k % 2)) * iob(seg(T, e, e + 0.9)); }); return s; };
      const lvl = (i, T) => { let v = i === 0 ? io(seg(T, 1.3, 2.0)) : 0; ev.forEach((e, k) => { if (T < e) return; if (i === (k + 1) % 2) v += (1 - v) * io(seg(T, e + 0.45, e + 1.2)); else v *= 1 - io(seg(T, e, e + 0.6)); }); return v; };
      const a0 = spin((t) => 120 * lvl(0, t)), a1 = spin((t) => -120 * lvl(1, t)), sh = spin((t) => 90 * (lvl(0, t) + lvl(1, t)));
      button(gb, "Gearbox: tap to shift to the other gear", () => {
        const at = api.T(), done = ev.filter((e) => e <= at);
        if (done.length && at - done[done.length - 1] < 1.2) return;
        ev = done.concat([at]); api.hit();
      });
      return (T) => {
        if (T < lastT) ev = [AUTO];
        lastT = T;
        const s = side(T), A = [a0(T), a1(T)], S = sh(T);
        gb.setAttribute("opacity", seg(T, 0, 0.15));
        gb.setAttribute("transform", `translate(${(s - 0.5) * 16} 0) ${about(400, Y, 0.75 + 0.25 * ob(seg(T, 0, 0.55)))}`);
        tf(lever, 360 + 80 * s, 261 - 50 * (1 - ob(seg(T, 0.32, 0.8)))); lever.setAttribute("opacity", seg(T, 0.32, 0.45));
        shaft.setAttribute("transform", `translate(0 ${-60 * (1 - oc(seg(T, 0.44, 0.95)))})`); shaft.setAttribute("opacity", seg(T, 0.44, 0.6));
        stripes.setAttribute("transform", `translate(0 ${S % 26})`);
        const on = [T >= 1.6, false], pop = [1.6, -9];
        ev.forEach((e, k) => { if (T < e) return; const to = (k + 1) % 2; if (T >= e + 0.3) on[1 - to] = false; if (T >= e + 0.75) { on[to] = true; pop[to] = e + 0.75; } });
        G.forEach((g, i) => {
          const k = oc(seg(T, 0.1 + 0.12 * i, 0.7 + 0.12 * i));
          g.o.setAttribute("transform", `translate(${g.cx + g.dir * 90 * (1 - k)} ${Y})`); g.o.setAttribute("opacity", seg(T, 0.1 + 0.12 * i, 0.3 + 0.12 * i));
          g.rot.setAttribute("transform", `rotate(${A[i]})`);
          const kc = oc(seg(T, 0.9 + 0.1 * i, 1.3 + 0.1 * i)), sc = on[i] ? 0.86 + 0.14 * ob(seg(T, pop[i], pop[i] + 0.4)) : 1;
          g.box.setAttribute("fill", on[i] ? g.col : "#fff"); g.chip.setAttribute("opacity", kc);
          g.chip.setAttribute("transform", `translate(0 ${16 * (1 - kc)}) ${about(g.cx, 444, sc)}`);
        });
      };
    },
  };

  /* ---- 2. a yellow hammer stamps gfx1100 on a bar under the ROCm sign ---- */
  SC.anvil = {
    dur: 8, still: 8,
    build(svg, api) {
      const AUTO = 2.0, IMP = 0.62;
      let ev = [AUTO], lastT = 0;
      const sign = el("g", {}, svg);
      el("path", { d: "M340 -10 V34 M460 -10 V34", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, sign);
      el("rect", { x: 308, y: 42, width: 200, height: 76, rx: 16, fill: SOFT }, sign);
      el("rect", { x: 300, y: 32, width: 200, height: 76, rx: 16, fill: SKY, stroke: INK, "stroke-width": 3 }, sign);
      [340, 460].forEach((x) => el("circle", { cx: x, cy: 44, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, sign));
      const rocm = lbl(sign, 400, 85, "ROCm", 40);
      const av = el("g", {}, svg);
      const ring = hitbox(av, 84, 312, 504, 226);
      const body = el("g", {}, av);
      const D = "M230 372 H556 Q570 372 570 386 V398 Q570 410 556 410 H492 Q462 414 460 440 V466 Q462 488 492 490 H536 Q550 490 550 504 V522 H250 V504 Q250 490 264 490 H308 Q338 488 340 466 V440 Q338 414 308 410 H230 Q160 408 100 380 Q150 372 230 372 Z";
      el("path", { d: D, fill: SOFT, transform: "translate(12 12)" }, body);
      el("path", { d: D, fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, body);
      const bar = el("g", {}, body);
      el("rect", { x: 290, y: 318, width: 220, height: 54, rx: 8, fill: SOFT, stroke: INK, "stroke-width": 3 }, bar);
      const stamp = lbl(bar, 400, 356, "gfx1100", 36, { fill: LIL, stroke: INK, "stroke-width": 2.2, "paint-order": "stroke", "letter-spacing": 1 });
      ring();
      const sparks = [-165, -140, -116, -64, -40, -15].map((a) => {
        const g = el("g", {}, svg);
        el("path", { d: "M0 0 H26", stroke: INK, "stroke-width": 9, "stroke-linecap": "round" }, g);
        el("path", { d: "M0 0 H26", stroke: MINT, "stroke-width": 4.5, "stroke-linecap": "round" }, g);
        return { g, a: (a * Math.PI) / 180, d: a };
      });
      const STAR = "M0 -17 Q3 -3 17 0 Q3 3 0 17 Q-3 3 -17 0 Q-3 -3 0 -17 Z";
      const stars = [[258, 298], [544, 292]].map(([x, y]) => ({ n: el("path", { d: STAR, fill: MINT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, svg), x, y }));
      const hm = el("g", {}, svg);
      el("rect", { x: 436, y: 188, width: 262, height: 26, rx: 13, fill: YEL, stroke: INK, "stroke-width": 3 }, hm);
      el("rect", { x: 358, y: 147, width: 84, height: 108, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, hm);
      el("path", { d: "M358 168 H442 M358 234 H442", stroke: INK, "stroke-width": 2.5 }, hm);
      button(av, "Anvil: tap to strike the bar again", () => {
        const at = api.T(), done = ev.filter((e) => e <= at);
        if (done.length && at - done[done.length - 1] < 1.4) return;
        ev = done.concat([at]); api.hit();
      });
      return (T) => {
        if (T < lastT) ev = [AUTO];
        lastT = T;
        let dy = 0, rot = 0, im = -9;
        ev.forEach((e) => {
          if (T < e) return;
          const r = T - e;
          if (r < 0.4) { const k = io(r / 0.4); dy = -14 * k; rot = 5 * k; }
          else if (r < IMP) { const p = ei(seg(r, 0.4, IMP)); dy = -14 + 77 * p; rot = 5 * (1 - p); }
          else { dy = 63 * (1 - ob(seg(r, IMP, 1.4))); rot = 0; im = e + IMP; }
        });
        const bump = im > 0 ? Math.sin(Math.PI * seg(T, im, im + 0.25)) : 0;
        const ka = oc(seg(T, 0, 0.55));
        av.setAttribute("opacity", seg(T, 0, 0.2)); av.setAttribute("transform", `translate(0 ${50 * (1 - ka)})`);
        body.setAttribute("transform", `translate(400 522) scale(1 ${1 - 0.025 * bump}) translate(-400 -522)`);
        bar.setAttribute("opacity", seg(T, 0.12, 0.25)); bar.setAttribute("transform", `translate(0 ${-60 * (1 - ob(seg(T, 0.12, 0.62)))})`);
        const ks = ob(seg(T, 0.24, 0.9)), sw = seg(T, 0.24, 1.7);
        sign.setAttribute("opacity", seg(T, 0.24, 0.4));
        sign.setAttribute("transform", `translate(0 ${-140 * (1 - ks)}) rotate(${7 * Math.sin(sw * Math.PI * 3) * (1 - sw)} 400 0)`);
        const kr = ob(seg(T, 0.8, 1.2)); rocm.setAttribute("opacity", seg(T, 0.8, 0.9)); rocm.setAttribute("transform", about(400, 70, 0.6 + 0.4 * kr));
        const kh = oc(seg(T, 0.36, 0.96));
        hm.setAttribute("opacity", seg(T, 0.36, 0.5));
        hm.setAttribute("transform", `translate(${240 * (1 - kh)} ${dy + 5.1 * bump}) rotate(${rot} 698 201)`);
        if (im < 0) { stamp.setAttribute("opacity", 0); }
        else { stamp.setAttribute("opacity", seg(T, im, im + 0.08)); stamp.setAttribute("transform", about(400, 343, 1.35 - 0.35 * ob(seg(T, im, im + 0.45)))); }
        const q = im > 0 ? seg(T, im, im + 0.7) : 1;
        sparks.forEach((s) => { const r = 50 + 74 * oc(q); s.g.setAttribute("transform", `translate(${400 + Math.cos(s.a) * r} ${322 + Math.sin(s.a) * r}) rotate(${s.d}) scale(${1 - 0.6 * q} 1)`); s.g.setAttribute("opacity", q > 0 && q < 1 ? 1 - q * q : 0); });
        stars.forEach((s) => {
          if (im < 0) { s.n.setAttribute("opacity", 0); return; }
          const k = oc(seg(T, im, im + 0.55)), p = ob(seg(T, im, im + 0.6));
          s.n.setAttribute("opacity", seg(T, im, im + 0.1));
          tf(s.n, 400 + (s.x - 400) * k, 318 + (s.y - 318) * k, 0.4 + 0.6 * p, 90 * k);
        });
      };
    },
  };

  /* ---- 3. a lilac model card goes into the ggml_vulkan slot and the fan spins up ---- */
  SC.fan = {
    dur: 9, still: 9,
    build(svg, api) {
      const FX = 230, FY = 250, MAX = 540;
      let ev = [], lastT = 0;
      const cable = el("path", { d: "M452 414 C400 414 404 502 344 502", fill: "none", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, svg);
      const CL = cable.getTotalLength() || 160;
      cable.setAttribute("stroke-dasharray", `${CL} ${CL}`);
      const pulse = el("circle", { r: 8, fill: MINT, stroke: INK, "stroke-width": 2.5 }, svg);
      const card = el("g", {}, svg);
      el("rect", { x: 8, y: 8, width: 170, height: 120, rx: 14, fill: SOFT }, card);
      el("rect", { width: 170, height: 120, rx: 14, fill: LIL, stroke: INK, "stroke-width": 3 }, card);
      const model = lbl(card, 85, 42, "model", 32);
      const box = el("g", {}, svg);
      el("rect", { x: 460, y: 306, width: 280, height: 144, rx: 20, fill: LIL }, box);
      el("rect", { x: 450, y: 296, width: 280, height: 144, rx: 20, fill: SOFT, stroke: INK, "stroke-width": 3 }, box);
      el("rect", { x: 500, y: 289, width: 180, height: 16, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 3 }, box);
      const lab = lbl(box, 590, 380, "ggml_vulkan", 28);
      const fan = el("g", {}, svg);
      const ring = hitbox(fan, 64, 84, 332, 462);
      const stand = el("g", {}, fan);
      el("rect", { x: 216, y: 372, width: 28, height: 110, rx: 8, fill: SKY, stroke: INK, "stroke-width": 3 }, stand);
      el("rect", { x: 120, y: 484, width: 240, height: 56, rx: 24, fill: SOFT }, stand);
      el("rect", { x: 110, y: 474, width: 240, height: 56, rx: 24, fill: SKY, stroke: INK, "stroke-width": 3 }, stand);
      const halo = el("circle", { cx: 300, cy: 502, r: 19, fill: "none", stroke: MINT, "stroke-width": 5 }, stand);
      const lamp = el("circle", { cx: 300, cy: 502, r: 11, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, stand);
      const head = el("g", {}, fan);
      el("circle", { cx: FX + 10, cy: FY + 10, r: 152, fill: SOFT }, head);
      el("circle", { cx: FX, cy: FY, r: 152, fill: SKY, stroke: INK, "stroke-width": 3 }, head);
      el("circle", { cx: FX, cy: FY, r: 138, fill: "#fff", stroke: INK, "stroke-width": 3 }, head);
      [100, 60].forEach((r) => el("circle", { cx: FX, cy: FY, r, fill: "none", stroke: SOFT, "stroke-width": 5 }, head));
      const arcs = el("g", {}, head);
      [[-70, -20], [110, 160]].forEach(([a, b]) => {
        const P = (d) => `${(FX + Math.cos((d * Math.PI) / 180) * 120).toFixed(1)} ${(FY + Math.sin((d * Math.PI) / 180) * 120).toFixed(1)}`;
        el("path", { d: `M${P(a)} A120 120 0 0 1 ${P(b)}`, fill: "none", stroke: LIL, "stroke-width": 7, "stroke-linecap": "round" }, arcs);
      });
      const blades = el("g", {}, head);
      [0, 120, 240].forEach((a) => el("path", { d: "M-16 -22 C-58 -62 -46 -128 0 -130 C46 -128 58 -62 16 -22 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round", transform: `rotate(${a})` }, blades));
      el("circle", { cx: FX, cy: FY, r: 28, fill: SKY, stroke: INK, "stroke-width": 3 }, head);
      el("circle", { cx: FX, cy: FY, r: 9, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, head);
      ring();
      const fct = (t) => { let m = 1; ev.forEach((e) => { if (t < e) return; const r = t - e; m *= r < 1.3 ? 1 - io(seg(r, 0, 0.8)) : io(seg(r, 1.3, 2.6)); }); return m; };
      const rate = (t) => MAX * io(seg(t, 3.6, 5.2)) * fct(t);
      const ang = spin(rate);
      button(fan, "Fan: tap to stop the blades and spin them up again", () => {
        const at = api.T();
        if (ev.length && at - ev[ev.length - 1] < 2.6) return;
        ev = ev.concat([at]); api.hit();
      });
      return (T) => {
        if (T < lastT) ev = [];
        lastT = T;
        fan.setAttribute("opacity", seg(T, 0, 0.2)); fan.setAttribute("transform", `translate(0 ${40 * (1 - oc(seg(T, 0, 0.6)))})`);
        head.setAttribute("transform", about(FX, FY, 0.7 + 0.3 * ob(seg(T, 0.08, 0.7))));
        box.setAttribute("opacity", seg(T, 0.2, 0.35)); box.setAttribute("transform", about(590, 368, 0.8 + 0.2 * ob(seg(T, 0.2, 0.75))));
        cable.setAttribute("stroke-dashoffset", CL * (1 - oc(seg(T, 0.35, 0.9))));
        const kc = ob(seg(T, 0.45, 1.0)), km = io(seg(T, 1.6, 2.6)), kd = ob(seg(T, 2.7, 3.2));
        card.setAttribute("opacity", seg(T, 0.45, 0.6));
        card.setAttribute("transform", `translate(${548 - 43 * km} ${70 + 70 * km + 89 * kd - 150 * (1 - kc)}) rotate(${8 * (1 - km)} 85 60)`);
        model.setAttribute("opacity", seg(T, 1.05, 1.15)); model.setAttribute("transform", about(85, 32, 0.6 + 0.4 * ob(seg(T, 1.05, 1.45))));
        lab.setAttribute("opacity", seg(T, 0.9, 1.0)); lab.setAttribute("transform", about(590, 370, 0.6 + 0.4 * ob(seg(T, 0.9, 1.3))));
        const q = seg(T, 3.2, 3.75), pt = cable.getPointAtLength(CL * io(q));
        pulse.setAttribute("cx", pt.x); pulse.setAttribute("cy", pt.y); pulse.setAttribute("opacity", q > 0 && q < 1 ? 1 : 0);
        blades.setAttribute("transform", `translate(${FX} ${FY}) rotate(${ang(T)})`);
        arcs.setAttribute("opacity", cl(rate(T) / MAX));
        const g = ob(seg(T, 5.0, 5.5));
        lamp.setAttribute("fill", T >= 5.0 ? MINT : "#fff");
        halo.setAttribute("opacity", T >= 5.0 ? 1 : 0); halo.setAttribute("transform", about(300, 502, 0.5 + 0.5 * g));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 800, h: 450, dur: 6, still: 6,
    build(svg) {
      const title = txt(svg, 56, 122, "run llama.cpp on an AMD GPU", { "font-size": 46, "font-weight": 700 });
      let tw = title.getComputedTextLength() || 660;
      if (tw > 680) { title.setAttribute("font-size", (46 * 680) / tw); tw = 680; }
      let ux = 56 + tw * 0.15, uw = tw * 0.33;
      try { ux = 56 + title.getSubStringLength(0, 4); uw = title.getSubStringLength(4, 9); } catch (e) { /* keep the estimate */ }
      const UL = Math.max(10, uw - 8);
      const under = el("path", { d: `M${ux + 4} 148 H${ux + 4 + UL}`, stroke: YEL, "stroke-width": 12, "stroke-linecap": "round", "stroke-dasharray": `${UL} ${UL + 40}` }, svg);
      const sub = txt(svg, 56, 198, "two routes: a prebuilt binary or a build from source", { "font-size": 23, "font-weight": 500, fill: MUTE });
      const facts = [["Build b12774, published 26 Nov 2026", YEL], ["gfx1100 corresponds to Radeon RX 7900XTX/XT/GRE", SKY]].map(([s, dot], i) => {
        const y = 240 + i * 66, g = el("g", {}, svg);
        const sh = el("rect", { x: 62, y: y + 6, height: 48, rx: 24, fill: LIL }, g);
        const bx = el("rect", { x: 56, y, height: 48, rx: 24, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, g);
        el("circle", { cx: 82, cy: y + 24, r: 8, fill: dot, stroke: INK, "stroke-width": 2.5 }, g);
        const t = txt(g, 102, y + 30, s, { "font-family": MONO, "font-size": 18, "font-weight": 500 });
        const w = (t.getComputedTextLength() || s.length * 10.8) + 70;
        sh.setAttribute("width", w); bx.setAttribute("width", w);
        return { g, y };
      });
      const GA = [712, 252], GB = [GA[0] + 86 * Math.cos((100 * Math.PI) / 180), GA[1] + 86 * Math.sin((100 * Math.PI) / 180)];
      const ga = el("g", {}, svg), gbx = el("g", {}, svg);
      el("circle", { cx: GA[0] + 6, cy: GA[1] + 6, r: 50, fill: SOFT }, ga);
      el("circle", { cx: GB[0] + 6, cy: GB[1] + 6, r: 36, fill: SOFT }, gbx);
      const ra = gear(ga, 54, 44, 12, YEL), rb = gear(gbx, 40, 30, 9, LIL);
      return (T) => {
        const k1 = oc(seg(T, 0, 0.6));
        title.setAttribute("opacity", seg(T, 0, 0.3)); title.setAttribute("transform", `translate(0 ${24 * (1 - k1)})`);
        const k2 = oc(seg(T, 0.25, 0.85));
        sub.setAttribute("opacity", seg(T, 0.25, 0.55)); sub.setAttribute("transform", `translate(0 ${20 * (1 - k2)})`);
        under.setAttribute("opacity", seg(T, 0.45, 0.5)); under.setAttribute("stroke-dashoffset", UL * (1 - oc(seg(T, 0.45, 1.05))));
        [ga, gbx].forEach((g, i) => { const c = i ? GB : GA; g.setAttribute("opacity", seg(T, 0.2 + 0.12 * i, 0.35 + 0.12 * i)); g.setAttribute("transform", about(c[0], c[1], 0.6 + 0.4 * ob(seg(T, 0.2 + 0.12 * i, 0.75 + 0.12 * i)))); });
        const al = 150 * oc(seg(T, 0.3, 3.2));
        ra.setAttribute("transform", `translate(${GA[0]} ${GA[1]}) rotate(${25 + al})`);
        rb.setAttribute("transform", `translate(${GB[0]} ${GB[1]}) rotate(${(-al * 12) / 9})`);
        facts.forEach((f, i) => { const k = ob(seg(T, 0.6 + 0.12 * i, 1.1 + 0.12 * i)); f.g.setAttribute("opacity", seg(T, 0.6 + 0.12 * i, 0.75 + 0.12 * i)); f.g.setAttribute("transform", `translate(0 ${18 * (1 - k)})`); });
      };
    },
  };

  /* ---- player ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RESET = 0.6; // seconds to fade the final frame before the timeline replays
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    const stage = el("g", {}, svg);
    img.replaceWith(svg);
    let raf = 0, seen = false, user = false, extra = 0;
    const clock = () => performance.now() / 1000, loop = sc.dur + RESET;
    let t0 = clock();
    const local = () => { const u = clock() - t0; if (user || u < loop) return u; t0 += Math.floor(u / loop) * loop; return clock() - t0; };
    const T = () => (calm ? sc.still + extra : local());
    let draw = () => {};
    const frame = () => { const t = T(); stage.setAttribute("opacity", calm || user ? 1 : 1 - io(seg(t, sc.dur, loop))); draw(t); };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !calm) raf = requestAnimationFrame(tick); };
    const api = { T, hit: () => { user = true; if (calm) extra += 5; tick(); } };
    draw = sc.build(stage, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (!user) t0 = clock(); tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"'), document.fonts.load('500 18px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
