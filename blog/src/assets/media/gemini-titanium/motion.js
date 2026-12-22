/* Bright coded scenes for "Gemini Titanium". Vanilla JS, no library.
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
  /* After a tap the scene runs on to its end at triple speed, then stays there instead of looping. */
  const holder = (api, end) => {
    let on = false, t0 = 0, at = 0, last = 0;
    return {
      go() { if (!on) { on = true; t0 = last; at = api.now(); } api.poke(); },
      replay() { on = false; api.seek(0); },
      T(t, now) { last = on ? (api.calm ? end : Math.min(end, t0 + 3 * (now - at))) : t; return last; },
    };
  };
  const ring = (g, x, y, w, h, rx) => el("rect", { x, y, width: w, height: h, rx, fill: "#fff", "fill-opacity": 0, class: "mg-ring", stroke: INK, "stroke-width": 3, "stroke-dasharray": "4 7" }, g);
  /* Circles that read as one leafy shape: ink outlines below, fills on top. Returns a setter for the growth of each. */
  const leaves = (g, list, sw = 3) => {
    const low = list.map(([cx, cy]) => el("circle", { cx, cy, r: 0, fill: INK }, g)), top = list.map(([cx, cy]) => el("circle", { cx, cy, r: 0, fill: MINT }, g));
    return (f) => list.forEach(([, , r], i) => { const k = f(i), on = k > 0.02; low[i].setAttribute("r", on ? r * k + sw / 2 : 0); top[i].setAttribute("r", on ? Math.max(0, r * k - sw / 2) : 0); });
  };

  const SC = {};

  /* ---- 1. three levels of access in a tree ---- */
  SC.treehouse = {
    dur: 9.5, still: 9.5,
    build(svg, api) {
      const H = holder(api, 9.5), PW = 460, PH = 52;
      const LEVELS = [["Public models", "secure coding", 432], ["Fairwind", "penetration testing", 289], ["Fairwind Beacon", "reverse engineering", 146]];
      const ground = el("g", {}, svg);
      el("ellipse", { cx: 400, cy: 564, rx: 330, ry: 18, fill: SOFT }, ground);
      el("path", { d: "M70 562 H730", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, ground);
      const grow = leaves(el("g", {}, svg), [[400, 250, 140], [300, 290, 108], [500, 290, 108], [185, 238, 92], [615, 238, 92], [292, 150, 104], [508, 150, 104], [400, 122, 106]]);
      const trunk = el("path", { d: "M336 562 Q368 540 368 470 V170 H432 V470 Q432 540 464 562 Z", fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, svg);

      const ladders = [[220, 484, 562], [580, 341, 432], [220, 198, 289]].map(([x, y0, y1]) => {
        const g = el("g", {}, svg), h = y1 - y0, n = Math.floor(h / 22);
        let d = `M-20 0 V${-h} M20 0 V${-h}`;
        for (let i = 0; i < n; i++) d += ` M-20 ${-((i + 0.5) * h) / n} H20`;
        el("path", { d, stroke: INK, "stroke-width": 10, fill: "none" }, g);
        el("path", { d, stroke: YEL, "stroke-width": 5, fill: "none" }, g);
        return { g, x, y1 };
      });

      let pin = -1, pinAt = 0;
      const tap = (i) => {
        if (pin === i) { pin = -1; H.replay(); return; }
        pin = i; pinAt = api.now(); H.go();
      };
      const signs = LEVELS.map(([, use, y]) => {
        const g = el("g", { opacity: 0 }, svg), w = use.length * 12 + 22;
        el("path", { d: `M${-w / 2 + 24} 0 V24 M${w / 2 - 24} 0 V24`, stroke: INK, "stroke-width": 3 }, g);
        el("rect", { x: -w / 2, y: 20, width: w, height: 42, rx: 10, fill: YEL, stroke: INK, "stroke-width": 3 }, g);
        txt(g, 0, 48, use, { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700 });
        return { g, y: y + PH };
      });
      const decks = LEVELS.map(([name, use, y], i) => {
        const g = el("g", {}, svg);
        el("rect", { x: -PW / 2, y: 0, width: PW, height: PH, rx: 14, fill: SOFT, stroke: INK, "stroke-width": 3 }, g);
        const t = txt(g, 0, 35, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 26, "font-weight": 700 });
        ring(g, -PW / 2 - 8, -8, PW + 16, PH + 16, 20);
        button(g, `${name}: ${use}`, () => tap(i));
        return { g, t, y };
      });

      /* gates sit on the two upper ladders; s is the side the card comes from */
      const gates = [[542, 386, 1], [258, 243, -1]].map(([x, y, s]) => {
        const g = el("g", {}, svg);
        const door = el("path", { fill: BLUE, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        const bar = el("path", { stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round" }, g);
        const lock = el("circle", { cy: 0, r: 6, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
        el("path", { d: "M0 -32 V32", stroke: INK, "stroke-width": 7, "stroke-linecap": "round" }, g);
        const card = el("g", {}, svg);
        el("rect", { x: -54, y: -22, width: 108, height: 44, rx: 10, fill: SKY, stroke: INK, "stroke-width": 3 }, card);
        txt(card, 0, 8, "vetted", { "text-anchor": "middle", "font-family": MONO, "font-size": 23, "font-weight": 700 });
        const swing = (k) => {
          const a = k * 78 * Math.PI / 180, w = s * 76 * Math.cos(a), o = 9 * Math.sin(a);
          door.setAttribute("d", `M0 -23 L${w} ${-23 - o} V${23 + o} L0 23 Z`);
          bar.setAttribute("d", `M${w / 3} ${-23 - o / 3} V${23 + o / 3} M${(2 * w) / 3} ${-23 - (2 * o) / 3} V${23 + (2 * o) / 3}`);
          bar.setAttribute("opacity", cl(1 - k * 1.6)); lock.setAttribute("cx", w * 0.84); lock.setAttribute("opacity", cl(1 - k * 1.6));
        };
        return { g, x, y, s, card, swing };
      });

      const flag = el("g", {}, svg);
      el("path", { d: "M0 0 V-108", stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, flag);
      const cloth = el("g", {}, flag);
      el("path", { d: "M2 -106 H164 L146 -79 L164 -52 H2 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, cloth);
      const word = txt(flag, 74, -70, "Titanium", { "text-anchor": "middle", "font-size": 27, "font-weight": 700 });

      return (t, now) => {
        const T = H.T(t, now);
        ground.setAttribute("opacity", oc(seg(T, 0, 0.4)));
        trunk.setAttribute("transform", `translate(0 562) scale(1 ${Math.max(0, ob(seg(T, 0.1, 0.7)))}) translate(0 -562)`); trunk.setAttribute("opacity", seg(T, 0.1, 0.16));
        grow((i) => ob(seg(T, 0.35 + i * 0.07, 0.95 + i * 0.07)));
        decks.forEach((n, i) => {
          const a = 1.1 + i * 0.12, k = seg(T, a, a + 0.5), l = oc(seg(T, a + 0.3, a + 0.7));
          tf(n.g, 400, n.y - 36 * (1 - ob(k))); n.g.setAttribute("opacity", seg(T, a, a + 0.15));
          n.t.setAttribute("opacity", l);
        });
        ladders.forEach((n, i) => { const a = 1.6 + i * 0.12; n.g.setAttribute("transform", `translate(${n.x} ${n.y1}) scale(1 ${oc(seg(T, a, a + 0.45))})`); n.g.setAttribute("opacity", seg(T, a, a + 0.05)); });
        gates.forEach((n, i) => {
          const a = 2.1 + i * 0.12, b = 2.8 + i * 1.5;
          tf(n.g, n.x, n.y, Math.max(0, ob(seg(T, a, a + 0.4)))); n.g.setAttribute("opacity", seg(T, a, a + 0.05));
          const k = ob(seg(T, b, b + 0.7)); tf(n.card, n.x + n.s * (144 + 220 * (1 - k)), n.y); n.card.setAttribute("opacity", seg(T, b, b + 0.1));
          n.swing(ob(seg(T, b + 0.65, b + 1.25)));
        });
        const f = ob(seg(T, 5.7, 6.3)); tf(flag, 400, 146, Math.max(0, f), -14 * (1 - f)); flag.setAttribute("opacity", seg(T, 5.7, 5.76));
        cloth.setAttribute("transform", `skewY(${5 * Math.sin((T - 5.7) * 7) * (1 - oc(seg(T, 5.7, 7.6)))})`);
        const w = oc(seg(T, 6.2, 6.6)); word.setAttribute("opacity", w); word.setAttribute("transform", `translate(${-10 * (1 - w)} 0)`);
        signs.forEach((n, i) => {
          const on = pin === i && T >= 2.4, k = !on ? 0 : api.calm ? 1 : ob(seg(now - pinAt, 0, 0.45));
          n.g.setAttribute("transform", `translate(400 ${n.y}) scale(${on ? 0.7 + 0.3 * k : 1} ${Math.max(0, k)})`); n.g.setAttribute("opacity", cl(k * 3));
        });
      };
    },
  };

  /* ---- 2. flags climb to their list price; output and input share one scale ---- */
  SC.flagpoles = {
    dur: 8.5, still: 8.5,
    build(svg, api) {
      const H = holder(api, 8.5), Y0 = 500, S = 3, FW = 172, FH = 92;
      const heads = ["output per million tokens", "input per million tokens"].map((s) => txt(svg, 400, 54, s, { "text-anchor": "middle", "font-size": 36, "font-weight": 700 }));
      let mode = 0, at = -99;
      const poles = [["Google", YEL, [30, 6]], ["Anthropic", LIL, [40, 8]], ["OpenAI", BLUE, [100, 20]]].map(([name, col, price], i) => {
        const x = 78 + i * 240, g = el("g", {}, svg);
        el("rect", { x: -6, y: -404, width: 12, height: 430, rx: 5, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
        const fill = el("rect", { x: -4.5, width: 9, fill: col }, g);
        const top = el("circle", { cy: -410, r: 9, fill: SKY, stroke: INK, "stroke-width": 3 }, g);
        const f = el("g", {}, svg), cloth = el("path", { fill: col, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, f);
        const t = el("g", {}, f);
        txt(t, FW / 2 + 2, -58, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 23, "font-weight": 700 });
        const cost = txt(t, 0, 0, "", { "text-anchor": "middle", "font-size": 38, "font-weight": 700 });
        return { x, g, fill, top, f, cloth, t, cost, price, from: 0, m: 0 };
      });
      const lawn = el("g", {}, svg);
      el("path", { d: "M-10 514 Q400 482 810 514 V612 H-10 Z", fill: MINT, stroke: INK, "stroke-width": 3 }, lawn);
      [[40, 534], [196, 566], [262, 528], [560, 530], [640, 570], [756, 540]].forEach(([x, y]) => el("path", { d: `M${x - 8} ${y} L${x - 4} ${y - 11} M${x} ${y} V${y - 15} M${x + 8} ${y} L${x + 4} ${y - 11}`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, lawn));
      el("rect", { x: 356, y: 528, width: 88, height: 44, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 3 }, lawn);
      const knob = el("circle", { cy: 550, r: 14, fill: YEL, stroke: INK, "stroke-width": 3 }, lawn);
      ring(lawn, 14, 516, 772, 72, 24);
      const name = () => lawn.setAttribute("aria-label", mode ? "Input per million tokens: Google $6, Anthropic $8, OpenAI $20. Switch to output." : "Output per million tokens: Google $30, Anthropic $40, OpenAI $100. Switch to input.");
      button(lawn, "", () => { poles.forEach((p) => { p.from = p.m; }); mode = 1 - mode; at = api.now(); name(); H.go(); });
      name();

      return (t, now) => {
        const T = H.T(t, now), since = api.calm || at < 0 ? 99 : now - at;
        lawn.setAttribute("transform", `translate(0 ${110 * (1 - oc(seg(T, 0, 0.55)))})`);
        const hk = oc(seg(T, 0.2, 0.7)), sw = oc(seg(since, 0, 0.35));
        heads.forEach((n, i) => { const k = i === mode ? hk * sw : hk * (1 - sw) * (at < 0 ? 0 : 1); n.setAttribute("opacity", i === mode ? seg(k, 0.5, 1) : seg(k, 0.5, 1)); n.setAttribute("transform", `translate(0 ${(i === mode ? -14 : 14) * (1 - k)})`); });
        const kx = io(seg(since, 0, 0.4)); knob.setAttribute("cx", 378 + 44 * (mode ? kx : 1 - kx));
        poles.forEach((p, i) => {
          const a = 0.5 + i * 0.1, b = 1.3 + i * 0.3, e = b + 1.5, up = ob(seg(T, a, a + 0.6));
          p.g.setAttribute("transform", `translate(${p.x} ${Y0 + 440 * (1 - up)})`);
          p.m = p.from + (mode - p.from) * io(seg(since, 0.1 + i * 0.09, 0.95 + i * 0.09));
          const v = (p.price[0] + (p.price[1] - p.price[0]) * p.m) * ob(seg(T, b, e) ** 1.4);
          const y = v * S; p.fill.setAttribute("y", -y); p.fill.setAttribute("height", Math.max(0, y + 26));
          tf(p.f, p.x + 6, Y0 - y); p.f.setAttribute("opacity", seg(T, b - 0.15, b));
          const moving = Math.max(T > b && T < e ? 1 : 1 - seg(T, e, e + 0.8), since < 1.1 ? 1 : 1 - seg(since, 1.1, 1.9)), amp = 2.5 + 4.5 * moving;
          const W = FW * oc(seg(T, b - 0.15, b + 0.35)), w = (x) => amp * (x / FW) * Math.sin(x / 30 - T * 7 - (since < 9 ? since * 7 : 0));
          let up1 = "M0 " + -FH, lo = "";
          for (let j = 1; j <= 14; j++) { const x = (W * j) / 14; up1 += ` L${x.toFixed(1)} ${(-FH + w(x)).toFixed(1)}`; lo = ` L${x.toFixed(1)} ${w(x).toFixed(1)}` + lo; }
          p.cloth.setAttribute("d", `${up1}${lo} L0 0 Z`);
          p.t.setAttribute("opacity", oc(seg(T, b + 0.2, b + 0.55)));
          const land = seg(T, e, e + 0.45), flip = seg(since, 0.95 + i * 0.09, 1.35 + i * 0.09), gone = since < 0.95 + i * 0.09;
          const k = Math.max(0, ob(gone ? 0 : Math.min(land, flip)));
          p.cost.textContent = "$" + p.price[mode]; tf(p.cost, FW / 2 + 2, -18, k); p.cost.setAttribute("opacity", k > 0 ? 1 : 0);
        });
      };
    },
  };

  /* ---- 3. rings stack to a score: one full ring is ten points, the last one is the remainder ---- */
  SC.ringtoss = {
    dur: 9, still: 9,
    build(svg, api) {
      const H = holder(api, 9), B = 474, U = 2.7, R = 64, RY = 13, HR = 14, HY = 4;
      const board = el("g", {}, svg);
      el("path", { d: "M64 442 H736 L786 506 H14 Z", fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, board);
      el("path", { d: "M14 506 H786 V564 Q786 576 774 576 H26 Q14 576 14 564 Z", fill: SKY, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, board);
      const sign = el("g", {}, svg);
      el("path", { d: "M-120 -60 V28 M120 -60 V28", stroke: INK, "stroke-width": 3 }, sign);
      el("rect", { x: -176, y: 26, width: 352, height: 62, rx: 14, fill: LIL, stroke: INK, "stroke-width": 3 }, sign);
      txt(sign, 0, 67, "published by Google", { "text-anchor": "middle", "font-size": 30, "font-weight": 700 });
      const again = [-99, -99, -99]; let pick = -1;
      const pegs = [["finding flaws", 92.2, YEL], ["patching", 77.1, BLUE], ["reverse engineering", 99.2, MINT]].map(([name, score, col], p) => {
        const x = 150 + p * 250, g = el("g", {}, svg), top = B - 100 * U;
        ring(g, x - 112, 112, 224, 456, 22);
        const label = txt(g, x, 549, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700 });
        const back = el("g", {}, g), stick = el("g", {}, g), front = el("g", {}, g);
        el("ellipse", { cx: 0, cy: B, rx: 22, ry: 6, fill: INK }, stick);
        el("rect", { x: -6, y: top - 12, width: 12, height: B - top + 12, rx: 6, fill: INK }, stick);
        const rings = []; let y = B;
        for (let left = score; left > 0.01; left -= 10) {
          const h = Math.min(10, left) * U; y -= h;
          const b = el("g", {}, back), f = el("g", {}, front);
          el("path", { d: `M${-R} 1 V0 A${R} ${RY} 0 0 1 ${R} 0 V1 Z`, fill: col }, b);
          el("path", { d: `M${-R} 0 A${R} ${RY} 0 0 1 ${R} 0`, fill: "none", stroke: INK, "stroke-width": 2.5 }, b);
          el("ellipse", { rx: HR, ry: HY, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, b);
          el("path", { d: `M${-R} 0 V${h} A${R} ${RY} 0 0 0 ${R} ${h} V0 H${HR} A${HR} ${HY} 0 0 1 ${-HR} 0 Z`, fill: col }, f);
          el("path", { d: `M${-R} 0 V${h} A${R} ${RY} 0 0 0 ${R} ${h} V0 M${-R} 0 A${R} ${RY} 0 0 0 ${R} 0 M${-HR} 0 A${HR} ${HY} 0 0 0 ${HR} 0`, fill: "none", stroke: INK, "stroke-width": 2.5 }, f);
          rings.push({ b, f, y });
        }
        const num = el("g", {}, g);
        const chip = el("rect", { x: -68, y: -38, width: 136, height: 50, rx: 25, fill: col, stroke: INK, "stroke-width": 3, opacity: 0 }, num);
        txt(num, 0, 0, score + "%", { "text-anchor": "middle", "font-size": 38, "font-weight": 700 });
        button(g, `${name}: ${score}%. Toss the rings again.`, () => { again[p] = api.now(); pick = p; H.go(); });
        return { x, g, label, stick, rings, num, chip, top };
      });

      const GAP = 0.27, FLY = 0.75;
      return (t, now) => {
        const T = H.T(t, now);
        const bk = oc(seg(T, 0, 0.55)); board.setAttribute("transform", `translate(0 ${170 * (1 - bk)})`);
        pegs.forEach((p, i) => {
          const s = now - again[i], re = !api.calm && again[i] >= 0 && s < 5;
          const a = 0.4 + i * 0.1, up = ob(seg(T, a, a + 0.5)), n = p.rings.length;
          p.stick.setAttribute("transform", `translate(${p.x} ${B}) scale(1 ${Math.max(0, up)}) translate(0 ${-B})`); p.stick.setAttribute("opacity", seg(T, a, a + 0.06));
          const lk = oc(seg(T, a + 0.3, a + 0.7)); p.label.setAttribute("opacity", lk); p.label.setAttribute("transform", `translate(0 ${10 * (1 - lk)})`);
          const t0 = re ? 0.65 : 1.2 + i * 0.22, tt = re ? s : T;
          p.rings.forEach((r, j) => {
            const k = seg(tt, t0 + j * GAP, t0 + j * GAP + FLY), side = (j + i) % 2 ? 1 : -1, lift = p.top - 34;
            const sx = side * (re ? 70 : 150 + (j * 37) % 50), sy = re ? 190 : -70;
            let x = 0, y, rot = 0, op = 1;
            if (re && k <= 0) {
              const o = seg(s, (n - 1 - j) * 0.025, (n - 1 - j) * 0.025 + 0.35); y = r.y - 90 * io(o); op = 1 - o;
            } else if (k < 0.55) {
              const q = oc(k / 0.55); x = sx * (1 - q); y = sy + (lift - sy) * q - (re ? 24 * Math.sin(q * Math.PI) : 0); rot = side * 24 * (1 - q); op = cl(k * 12);
            } else {
              const q = cl((k - 0.55) / 0.33), d = Math.sin(seg(k, 0.88, 1) * Math.PI) * -6; y = lift + (r.y - lift) * q * q + d;
            }
            [r.b, r.f].forEach((m) => { tf(m, p.x + x, y, 1, rot); m.setAttribute("opacity", op); });
          });
          const e = t0 + (n - 1) * GAP + FLY, nk = ob(seg(tt, e + 0.05, e + 0.5));
          tf(p.num, p.x, 164, Math.max(0, nk)); p.num.setAttribute("opacity", nk > 0 ? 1 : 0); p.chip.setAttribute("opacity", pick === i ? 1 : 0);
        });
        const k = seg(T, 5.4, 6.0); sign.setAttribute("transform", `translate(400 ${-110 * (1 - ob(k))}) rotate(${4 * Math.sin((T - 5.4) * 6) * (1 - oc(seg(T, 5.4, 7.6)))} 0 -60)`);
        sign.setAttribute("opacity", seg(T, 5.4, 5.45));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3,
    build(svg) {
      const card = el("g", {}, svg);
      el("rect", { x: 48, y: 48, width: 864, height: 444, rx: 30, fill: SOFT, stroke: INK, "stroke-width": 3 }, card);
      const title = txt(svg, 92, 206, "Gemini Titanium", { "font-size": 72, "font-weight": 700 });
      const bar = el("path", { stroke: YEL, "stroke-width": 14, "stroke-linecap": "round" }, svg);
      const sub = txt(svg, 94, 306, "Who gets access, what it costs, what it is not", { "font-family": MONO, "font-size": 20, "font-weight": 500, fill: MUTE });
      const chip = el("g", {}, svg);
      el("rect", { x: 0, y: -26, width: 424, height: 52, rx: 26, fill: SKY, stroke: INK, "stroke-width": 3 }, chip);
      txt(chip, 212, 8, "$6 and $30 per million tokens", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      const flag = el("g", {}, svg);
      el("path", { d: "M0 20 V-76", stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, flag);
      el("path", { d: "M2 -74 H62 L52 -56 L62 -38 H2 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, flag);
      const trunk = el("path", { d: "M756 430 Q770 418 770 390 V300 H798 V390 Q798 418 812 430 Z", fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, svg);
      const grow = leaves(el("g", {}, svg), [[784, 290, 50], [742, 306, 38], [826, 306, 38], [758, 258, 38], [810, 258, 38]]);
      const land = el("path", { d: "M712 430 H856", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, svg);
      return (t) => {
        const c = oc(seg(t, 0, 0.5)); card.setAttribute("opacity", c); card.setAttribute("transform", `translate(0 ${20 * (1 - c)})`);
        const a = oc(seg(t, 0.3, 0.8)); title.setAttribute("opacity", a); title.setAttribute("transform", `translate(${-24 * (1 - a)} 0)`);
        bar.setAttribute("d", `M98 242 H${98 + 320 * io(seg(t, 0.6, 1.2))}`); bar.setAttribute("opacity", seg(t, 0.6, 0.65));
        const b = oc(seg(t, 0.8, 1.3)); sub.setAttribute("opacity", b); sub.setAttribute("transform", `translate(0 ${14 * (1 - b)})`);
        land.setAttribute("opacity", seg(t, 0.7, 0.9));
        trunk.setAttribute("transform", `translate(0 430) scale(1 ${Math.max(0, ob(seg(t, 0.8, 1.2)))}) translate(0 -430)`); trunk.setAttribute("opacity", seg(t, 0.8, 0.85));
        grow((i) => ob(seg(t, 1.0 + i * 0.07, 1.45 + i * 0.07)));
        const f = ob(seg(t, 1.6, 2.0)); tf(flag, 784, 238, Math.max(0, f)); flag.setAttribute("opacity", seg(t, 1.6, 1.65));
        const k = ob(seg(t, 1.9, 2.4)); tf(chip, 92, 386, 0.8 + 0.2 * k); chip.setAttribute("opacity", seg(t, 1.9, 2.05));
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
