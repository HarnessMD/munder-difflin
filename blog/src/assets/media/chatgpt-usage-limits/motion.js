/* Bright coded scenes for "ChatGPT usage limits". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const BLUE2 = "#D6E0FD", LIL2 = "#E8DFFF", SKY2 = "#DCF1FF", MINT2 = "#D8F3E6", YEL2 = "#FFE7A6";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": MONO, "font-size": 32, "font-weight": 700, fill: INK }, a), p); n.textContent = s; return n; };
  const fit = (n, max) => { try { const w = n.getComputedTextLength(); if (w > max) n.setAttribute("font-size", (parseFloat(n.getAttribute("font-size")) * max) / w); } catch (e) { /* not rendered yet */ } return n; };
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
  /* a tap target on top of the scene, with a dashed focus ring */
  const hit = (svg, x, y, w, h, label, fn) => {
    const g = el("g", {}, svg);
    el("rect", { x, y, width: w, height: h, rx: 36, fill: "#fff", "fill-opacity": 0 }, g);
    el("rect", { x, y, width: w, height: h, rx: 36, fill: "none", stroke: BLUE, "stroke-width": 3, "stroke-dasharray": "10 10", class: "mg-ring" }, g);
    button(g, label, fn);
    return g;
  };
  /* a rounded box with a soft lilac offset shadow */
  const box = (p, x, y, w, h, fill, rx = 24, off = 14, sw = 3) => {
    const s = el("rect", { x: x + off, y: y + off, width: w, height: h, rx, fill: LIL, "fill-opacity": 0.45 }, p);
    const r = el("rect", { x, y, width: w, height: h, rx, fill, stroke: INK, "stroke-width": sw }, p);
    return [s, r];
  };
  const shine = (p, x, y, w) => el("rect", { x, y, width: w, height: 14, rx: 7, fill: "#fff", "fill-opacity": 0.55 }, p);
  /* a pill centred on 0,0 with its text sized to fit */
  const pill = (p, label, fill, size = 30, font = MONO, max = 0) => {
    const g = el("g", {}, p);
    const t = txt(g, 0, size * 0.35, label, { "text-anchor": "middle", "font-size": size, "font-family": font });
    if (max) fit(t, max);
    const w = t.getComputedTextLength() + size * 1.8, h = size * 2.1;
    g.insertBefore(el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill, stroke: INK, "stroke-width": 2.5 }), t);
    return { g, w, h, t };
  };
  const pop = (n, x, y, k, r = 0) => { n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${Math.max(0, k)})`); n.setAttribute("opacity", k <= 0 ? 0 : 1); };
  const uid = () => "mgf" + (SC._n = (SC._n || 0) + 1);
  /* a thick pipe: ink outline, colour core, white flow dashes on top */
  const tube = (p, d, col, w = 34) => {
    el("path", { d, stroke: INK, "stroke-width": w + 8, fill: "none", "stroke-linecap": "round" }, p);
    el("path", { d, stroke: col, "stroke-width": w, fill: "none", "stroke-linecap": "round" }, p);
    return el("path", { d, stroke: "#fff", "stroke-opacity": 0.75, "stroke-width": 8, fill: "none", "stroke-linecap": "round", "stroke-dasharray": "14 46" }, p);
  };
  const DROP = "M0 -24 C10 -9 17 0 17 9 A17 17 0 0 1 -17 9 C-17 0 -10 -9 0 -24 Z";
  const drop = (p, col) => el("path", { d: DROP, fill: col, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, p);
  /* the shared jar: glass with a wavy liquid that can sink; set(level 0..1, t) */
  const jar = (p, cx, top, w, h, off = 14) => {
    const g = el("g", {}, p), x0 = cx - w / 2, x1 = cx + w / 2, b = top + h, r = Math.min(70, w * 0.2);
    const body = `M${x0} ${top} V${b - r} Q${x0} ${b} ${x0 + r} ${b} H${x1 - r} Q${x1} ${b} ${x1} ${b - r} V${top}`;
    const id = uid();
    const cp = el("clipPath", { id }, g); el("path", { d: body + " Z" }, cp);
    el("path", { d: body + " Z", fill: LIL, "fill-opacity": 0.45, transform: `translate(${off} ${off})` }, g);
    el("path", { d: body + " Z", fill: "#fff" }, g);
    const liq = el("g", { "clip-path": `url(#${id})` }, g);
    const water = el("path", { fill: YEL2 }, liq);
    const crest = el("path", { fill: "none", stroke: INK, "stroke-width": 3 }, liq);
    const fx = el("g", {}, liq);
    el("path", { d: body, fill: "none", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round" }, g);
    el("rect", { x: x0 + w * 0.06, y: top + h * 0.12, width: Math.max(8, w * 0.03), height: h * 0.42, rx: 7, fill: "#fff", "fill-opacity": 0.75 }, g);
    el("rect", { x: x0 - w * 0.045, y: top - 16, width: w * 1.09, height: 32, rx: 16, fill: "#fff", stroke: INK, "stroke-width": 4 }, g);
    const surf = (lv) => b - 10 - lv * (h - 46);
    const set = (lv, t, amp = 1) => {
      const y = surf(lv); let d = "";
      for (let x = x0 - 12; x <= x1 + 28; x += 16) d += (d ? " L" : "M") + `${x} ${(y + Math.sin(x * 0.035 + t * 3.2) * 5 * amp).toFixed(1)}`;
      crest.setAttribute("d", d); water.setAttribute("d", d + ` L${x1 + 30} ${b + 10} L${x0 - 12} ${b + 10} Z`);
    };
    return { g, set, surf, fx, x0, x1, b };
  };

  const SC = {};

  /* ---- 1. Chat, Work and Codex pour into one jar; Instant text chats bypass it ---- */
  SC.pool = {
    w: 1600, h: 1200, dur: 9, still: 6.1, once: true,
    build(svg, api) {
      const SP = [["Chat", SKY, 300, 540], ["Work", LIL, 620, 660], ["Codex", BLUE, 940, 780]];
      const NY = 342, pipes = el("g", {}, svg);
      const flows = SP.map(([, col, lx, nx]) => tube(pipes, `M${lx} 120 C${lx} 250 ${nx} 200 ${nx} ${NY - 10}`, col));
      const mflow = tube(pipes, "M1300 120 V722", MINT);
      const nozzles = SP.map(([, col, , nx]) => { const g = el("g", {}, svg); el("rect", { x: -34, y: -22, width: 68, height: 44, rx: 10, fill: col, stroke: INK, "stroke-width": 3 }, g); tf(g, nx, NY); return g; });
      const mnoz = el("g", {}, svg); el("rect", { x: -34, y: -22, width: 68, height: 44, rx: 10, fill: MINT, stroke: INK, "stroke-width": 3 }, mnoz); tf(mnoz, 1300, 735);
      const labels = SP.map(([s, col]) => pill(svg, s, col, 36).g);
      const mlab = pill(svg, "Instant text chats", MINT, 32).g;
      /* the jar */
      const J = jar(svg, 660, 450, 500, 550);
      /* the cup */
      const cup = el("g", {}, svg);
      const cupD = "M1150 820 L1178 988 Q1181 1004 1197 1004 H1403 Q1419 1004 1422 988 L1450 820";
      const cid = uid(); el("path", { d: cupD + " Z" }, el("clipPath", { id: cid }, cup));
      el("path", { d: cupD + " Z", fill: LIL, "fill-opacity": 0.45, transform: "translate(14 14)" }, cup);
      el("path", { d: cupD + " Z", fill: "#fff" }, cup);
      const cliq = el("g", { "clip-path": `url(#${cid})` }, cup);
      const cwater = el("path", { fill: MINT2 }, cliq), ccrest = el("path", { fill: "none", stroke: INK, "stroke-width": 3 }, cliq);
      el("path", { d: cupD, fill: "none", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round", "stroke-linecap": "round" }, cup);
      txt(cup, 1300, 966, "unlimited", { "text-anchor": "middle", "font-size": 38 });
      const mdrops = [0, 1, 2].map(() => drop(svg, MINT));
      /* drops into the jar */
      const SEQ = [0, 1, 2, 0, 2, 1, 2, 0, 1];
      const drops = SEQ.map((k, i) => ({ k, s: 1.0 + i * 0.6, n: drop(svg, SP[k][1]), r: el("ellipse", { fill: "none", stroke: SP[k][1], "stroke-width": 6 }, J.fx) }));
      drops.forEach((d) => { d.l = d.s + 0.45; d.big = 1; });
      const S = 7.2;
      const burst = [0, 1, 2].map((j) => ({ k: 2, s: S + j * 0.35, n: drop(svg, BLUE), r: el("ellipse", { fill: "none", stroke: BLUE, "stroke-width": 7 }, J.fx), big: 1.3 }));
      burst.forEach((d) => { d.l = d.s + 0.45; });
      /* tags */
      const jl = pill(svg, "one shared allowance", SOFT, 32).g;
      const tag = pill(svg, "since 14 Dec 2026", YEL, 28).g;
      let n = 0;
      hit(svg, 40, 40, 1520, 1120, "Run a Codex task and watch the shared allowance drop", () => { n += 1; if (n > 2) { n = 0; api.seek(0); } else api.seek(S); });
      const level = (t) => {
        let v = 0.92;
        drops.forEach((d) => { v -= 0.05 * oc(seg(t, d.l, d.l + 0.35)); });
        if (n > 0) { v -= 0.18 * (n - 1); if (t >= S) burst.forEach((d) => { v -= 0.06 * oc(seg(t, d.l, d.l + 0.35)); }); }
        return v;
      };
      return (t) => {
        flows.forEach((f) => f.setAttribute("stroke-dashoffset", -t * 120));
        mflow.setAttribute("stroke-dashoffset", -t * 160);
        SP.forEach(([, , lx], i) => pop(labels[i], lx, 120, ob(seg(t, 0.1 + i * 0.12, 0.5 + i * 0.12)) * (i === 2 && n > 0 ? 1 + 0.12 * Math.sin(seg(t, S - 0.2, S + 0.3) * Math.PI) : 1)));
        pop(mlab, 1300, 120, ob(seg(t, 0.45, 0.85)));
        const jk = ob(seg(t, 0.5, 0.9)); pop(jl, 660, 1100, jk);
        const tk = ob(seg(t, 0.8, 1.2)); pop(tag, 230, 1100, tk, -5);
        const lv = level(t);
        J.set(lv, t);
        const all = drops.concat(n > 0 ? burst : []);
        burst.forEach((d) => { d.n.setAttribute("opacity", 0); d.r.setAttribute("opacity", 0); });
        const squish = [0, 0, 0];
        all.forEach((d) => {
          const nx = SP[d.k][3];
          squish[d.k] = Math.max(squish[d.k], Math.sin(seg(t, d.s - 0.15, d.s + 0.1) * Math.PI));
          if (t >= d.s && t < d.l) {
            const p = seg(t, d.s, d.l), y = NY + 30 + (J.surf(level(d.l - 0.001)) - NY - 30) * p * p;
            d.n.setAttribute("transform", `translate(${nx} ${y}) scale(${d.big * (1 - 0.08 * p)} ${d.big * (1 + 0.18 * p)})`); d.n.setAttribute("opacity", 1);
          } else d.n.setAttribute("opacity", 0);
          const k = seg(t, d.l, d.l + 0.75);
          d.r.setAttribute("cx", nx); d.r.setAttribute("cy", J.surf(lv));
          d.r.setAttribute("rx", 18 + 120 * oc(k) * d.big); d.r.setAttribute("ry", 6 + 14 * oc(k));
          d.r.setAttribute("opacity", k > 0 && k < 1 ? 1 - k : 0);
        });
        nozzles.forEach((g, i) => g.setAttribute("transform", `translate(${SP[i][3]} ${NY}) scale(${1 + 0.14 * squish[i]} ${1 - 0.1 * squish[i]})`));
        /* the mint line never touches the jar */
        let cd = "";
        for (let x = 1140; x <= 1460; x += 16) cd += (cd ? " L" : "M") + `${x} ${(872 + Math.sin(x * 0.04 + t * 3) * 4).toFixed(1)}`;
        ccrest.setAttribute("d", cd); cwater.setAttribute("d", cd + " L1460 1010 L1140 1010 Z");
        mdrops.forEach((m, i) => { const ph = ((t * 1.1 + i / 3) % 1 + 1) % 1, y = 760 + 110 * ph * ph; tf(m, 1300, y, 0.8); m.setAttribute("opacity", t < 0.6 ? 0 : 1 - seg(ph, 0.85, 1)); });
      };
    },
  };

  /* ---- 2. a five hour dial, a weekly strip and a gate that needs room in both ---- */
  SC.windows = {
    w: 1600, h: 1200, dur: 9, still: 9, once: true,
    build(svg, api) {
      let plan = 0, from = 0;
      /* the plan chip */
      const chip = el("g", {}, svg);
      box(chip, 560, 64, 480, 104, "#fff", 52, 10);
      const knob = el("rect", { x: 0, y: 72, width: 232, height: 88, rx: 44, fill: YEL, stroke: INK, "stroke-width": 2.5 }, chip);
      txt(chip, 682, 131, "Plus", { "text-anchor": "middle", "font-size": 42 });
      txt(chip, 918, 131, "Pro", { "text-anchor": "middle", "font-size": 42 });
      el("rect", { x: 548, y: 52, width: 520, height: 140, rx: 70, fill: "none", stroke: BLUE, "stroke-width": 3, "stroke-dasharray": "10 10", class: "mg-ring" }, chip);
      button(chip, "Switch between Plus and Pro", () => { from = plan; plan = 1 - plan; chip.setAttribute("aria-label", plan ? "Showing Pro. Switch to Plus" : "Showing Plus. Switch to Pro"); api.seek(0); });
      chip.setAttribute("aria-label", "Showing Plus. Switch to Pro");
      const seat = [txt(svg, 800, 250, "Plus or Business Standard seat", { "text-anchor": "middle", "font-family": SANS, "font-size": 36, "font-weight": 500, fill: MUTE }), txt(svg, 800, 250, "Pro or Business Premium seat", { "text-anchor": "middle", "font-family": SANS, "font-size": 36, "font-weight": 500, fill: MUTE })];
      /* wires to the lamps */
      const wireL = el("path", { d: "M500 540 H725 V584", stroke: INK, "stroke-width": 4, fill: "none", "stroke-dasharray": "3 13", "stroke-linecap": "round" }, svg);
      el("path", { d: "M1010 540 H905 V584", stroke: INK, "stroke-width": 4, fill: "none", "stroke-dasharray": "3 13", "stroke-linecap": "round" }, svg);
      /* the dial */
      const dial = el("g", {}, svg); tf(dial, 330, 540);
      const R = 170;
      el("circle", { cx: 12, cy: 12, r: R, fill: LIL, "fill-opacity": 0.45 }, dial);
      el("circle", { r: R, fill: "#fff", stroke: INK, "stroke-width": 4 }, dial);
      const wedge = el("path", { fill: LIL }, dial), full = el("circle", { r: R - 18, fill: LIL }, dial);
      for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) * Math.PI / 180; el("path", { d: `M${Math.cos(a) * (R - 30)} ${Math.sin(a) * (R - 30)} L${Math.cos(a) * (R - 10)} ${Math.sin(a) * (R - 10)}`, stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, dial); }
      const hand = el("path", { d: `M0 0 V${-(R - 40)}`, stroke: INK, "stroke-width": 8, "stroke-linecap": "round" }, dial);
      el("circle", { r: 16, fill: YEL, stroke: INK, "stroke-width": 3 }, dial);
      const dlab = txt(svg, 330, 790, "five hour limit", { "text-anchor": "middle", "font-family": SANS, "font-size": 40 });
      /* the weekly strip */
      const cal = el("g", {}, svg);
      box(cal, 1010, 420, 520, 250, "#fff", 26, 12);
      el("path", { d: "M1036 420 H1504 Q1530 420 1530 446 V476 H1010 V446 Q1010 420 1036 420 Z", fill: SKY2, stroke: INK, "stroke-width": 3 }, cal);
      [1090, 1450].forEach((x) => el("rect", { x: x - 8, y: 398, width: 16, height: 44, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 3 }, cal));
      const cells = Array.from({ length: 7 }, (_, i) => {
        const x = 1032 + i * 70;
        el("rect", { x, y: 500, width: 56, height: 144, rx: 12, fill: SOFT }, cal);
        const f = el("rect", { x, y: 644, width: 56, height: 0, rx: 12, fill: LIL }, cal);
        el("rect", { x, y: 500, width: 56, height: 144, rx: 12, fill: "none", stroke: INK, "stroke-width": 2.5 }, cal);
        return f;
      });
      txt(svg, 1270, 790, "weekly limit", { "text-anchor": "middle", "font-family": SANS, "font-size": 40 });
      /* track and tokens */
      el("path", { d: "M70 950 H1530", stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, svg);
      const X0 = 60, V = 280, STOP = 664, GX = 830, C0 = 4.2, C1 = 6.55;
      const toks = Array.from({ length: 17 }, (_, i) => { const g = el("g", {}, svg); el("circle", { r: 28, fill: YEL, stroke: INK, "stroke-width": 3 }, g); el("rect", { x: -14, y: -18, width: 12, height: 8, rx: 4, fill: "#fff", "fill-opacity": 0.8 }, g); return { g, s: -3.3 + i * 0.9 }; });
      /* the gate */
      const gate = el("g", {}, svg);
      const doorL = el("g", {}, gate), doorR = el("g", {}, gate);
      [[doorL, 740, 75], [doorR, 815, 75]].forEach(([g, x, w]) => { el("rect", { x, y: 720, width: w, height: 200, rx: 8, fill: BLUE2, stroke: INK, "stroke-width": 3 }, g); el("path", { d: `M${x + 10} 740 L${x + w - 10} 900 M${x + 10} 820 H${x + w - 10}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, g); });
      box(gate, 710, 630, 30, 320, BLUE, 12, 8);
      box(gate, 890, 630, 30, 320, BLUE, 12, 8);
      box(gate, 700, 626, 230, 30, BLUE, 12, 8);
      const lampL = el("circle", { cx: 725, cy: 610, r: 26, stroke: INK, "stroke-width": 3 }, gate);
      const lampR = el("circle", { cx: 905, cy: 610, r: 26, stroke: INK, "stroke-width": 3 }, gate);
      const caps = [pill(svg, "you need room in both", SOFT, 34).g, pill(svg, "weekly only", MINT, 34).g];
      return (t) => {
        const kk = ob(seg(t, 0, 0.4)), kp = from + (plan - from) * kk;
        knob.setAttribute("x", 564 + 240 * kp);
        const pro = from === plan ? plan : from + (plan - from) * oc(seg(t, 0, 0.6));
        seat[0].setAttribute("opacity", 1 - pro); seat[1].setAttribute("opacity", pro);
        /* usage */
        const u5 = t < 4.2 ? 0.3 + 0.7 * seg(t, 0.3, 4.2) : t < 5.6 ? 1 : t < 6.2 ? 1 - oc(seg(t, 5.6, 6.1)) : 0.16 * seg(t, 6.3, 9);
        const uw = 0.3 + 0.12 * seg(t, 0.3, 4.2) + 0.06 * seg(t, 6.3, 9);
        const room5 = u5 < 0.995;
        const a = u5 * 2 * Math.PI, rr = R - 18;
        wedge.setAttribute("d", u5 <= 0.002 ? "" : `M0 0 L0 ${-rr} A${rr} ${rr} 0 ${a > Math.PI ? 1 : 0} 1 ${(Math.sin(a) * rr).toFixed(2)} ${(-Math.cos(a) * rr).toFixed(2)} Z`);
        full.setAttribute("opacity", room5 ? 0 : 1);
        hand.setAttribute("transform", `rotate(${u5 * 360})`);
        const shake = !room5 && plan === 0 ? Math.sin(t * 40) * 3 * seg(t, 4.2, 4.4) * (1 - seg(t, 5.2, 5.6)) : 0;
        dial.setAttribute("transform", `translate(${330 + shake} 540)`);
        [dial, dlab, wireL, lampL].forEach((n) => n.setAttribute("opacity", 1 - 0.82 * pro));
        cells.forEach((f, i) => { const v = cl(uw * 7 - i); f.setAttribute("y", 644 - 144 * v); f.setAttribute("height", 144 * v); });
        /* gate: Plus needs both, Pro only the weekly one */
        const shut = plan === 1 ? 0 : cl(ob(seg(t, 4.2, 4.55)) - oc(seg(t, 6.3, 6.7)), 0, 1.1);
        const open = 1 - shut;
        doorL.setAttribute("transform", `translate(740 0) scale(${0.12 + 0.88 * (1 - open)} 1) translate(-740 0)`);
        doorR.setAttribute("transform", `translate(890 0) scale(${0.12 + 0.88 * (1 - open)} 1) translate(-890 0)`);
        lampL.setAttribute("fill", room5 || plan === 1 ? MINT : "#fff");
        lampR.setAttribute("fill", MINT);
        let q = 0;
        toks.forEach((o) => {
          let x = X0 + V * (t - o.s), b = 0;
          if (plan === 0) {
            const stop = STOP - q * 60, tReach = o.s + (stop - X0) / V, tGate = o.s + (GX - X0) / V;
            const rel = C1 + q * 0.25;
            if (tGate > C0 && tReach < rel) { q++; if (t > tReach) { x = t < rel ? stop : stop + V * (t - rel); b = Math.sin(seg(t, tReach, tReach + 0.3) * Math.PI); } }
          }
          o.g.setAttribute("transform", `translate(${x} ${922 + 6 * b}) scale(${1 + 0.1 * b} ${1 - 0.12 * b})`);
          o.g.setAttribute("opacity", Math.min(seg(x, X0, X0 + 50), 1 - seg(x, 1450, 1500)));
        });
        pop(caps[0], 800, 1090, 1 - pro); pop(caps[1], 800, 1090, pro < 0.01 ? 0 : ob(pro));
      };
    },
  };

  /* ---- 3. a long task as a train: each car eats allowance, the bigger the more ---- */
  SC.longtask = {
    w: 1600, h: 1200, dur: 8.8, still: 8.8, once: true,
    build(svg, api) {
      const BX = 200, BW = 1200, BY = 200, BH = 76;
      txt(svg, BX, BY - 32, "allowance", { "font-family": SANS, "font-size": 44 });
      box(svg, BX, BY, BW, BH, "#fff", 38, 12);
      const bid = uid(); el("rect", { x: BX, y: BY, width: BW, height: BH, rx: 38 }, el("clipPath", { id: bid }, svg));
      const bg = el("g", { "clip-path": `url(#${bid})` }, svg);
      const fuel = el("rect", { x: BX, y: BY, width: BW, height: BH, fill: BLUE }, bg);
      shine(bg, BX + 30, BY + 12, 260);
      el("rect", { x: BX, y: BY, width: BW, height: BH, rx: 38, fill: "none", stroke: INK, "stroke-width": 3 }, svg);
      const CARS = [["plan", 150, 110, SKY, 0.15, 3], ["edit", 210, 140, LIL, 0.25, 5], ["test", 210, 140, MINT, 0.25, 5], ["slides", 300, 180, BLUE, 0.35, 7]];
      const WIN = [[1.3, 2.2], [2.4, 3.8], [4.0, 5.4], [5.6, 7.6]];
      let cum = 0;
      CARS.forEach((c, i) => { cum += c[4]; if (i < 3) el("path", { d: `M${BX + BW * (1 - cum)} ${BY + 10} V${BY + BH - 10}`, stroke: INK, "stroke-width": 3, "stroke-dasharray": "4 8", "stroke-linecap": "round", "stroke-opacity": 0.6 }, svg); });
      /* the track */
      el("path", { d: "M40 905 H1560", stroke: INK, "stroke-width": 6, "stroke-linecap": "round" }, svg);
      for (let x = 60; x < 1560; x += 60) el("rect", { x, y: 912, width: 34, height: 12, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 2 }, svg);
      /* the signal */
      const sig = el("g", {}, svg);
      box(sig, 1500, 600, 20, 305, SOFT, 8, 6);
      box(sig, 1466, 470, 88, 150, "#fff", 24, 8);
      const stopL = el("circle", { cx: 1510, cy: 508, r: 24, stroke: INK, "stroke-width": 3 }, sig);
      const goL = el("circle", { cx: 1510, cy: 582, r: 24, stroke: INK, "stroke-width": 3 }, sig);
      const glow = el("circle", { cx: 1510, cy: 508, r: 40, fill: "none", stroke: YEL, "stroke-width": 8 }, sig);
      /* the train */
      const train = el("g", {}, svg), wheels = [];
      const wheel = (x) => { const w = el("g", {}, train); el("circle", { r: 22, fill: "#fff", stroke: INK, "stroke-width": 3 }, w); el("path", { d: "M-14 0 H14 M0 -14 V14", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, w); wheels.push([w, x]); };
      const GAP = 22;
      let x = 1280 - GAP;
      const cars = CARS.map(([s, w, h, col]) => {
        const x1 = x, x0 = x1 - w; x = x0 - GAP;
        el("path", { d: `M${x1} 850 H${x1 + GAP}`, stroke: INK, "stroke-width": 6 }, train);
        const g = el("g", {}, train);
        box(g, x0, 870 - h, w, h, col, 18, 10);
        shine(g, x0 + 16, 870 - h + 12, w * 0.35);
        fit(txt(g, x0 + w / 2, 870 - h / 2 + 14, s, { "text-anchor": "middle", "font-size": 38 }), w - 30);
        wheel(x0 + 40); wheel(x1 - 40);
        return { g, cx: x0 + w / 2, top: 870 - h, x0, x1 };
      });
      /* engine, front at 1440 */
      const eng = el("g", {}, train);
      box(eng, 1396, 744, 28, 56, INK, 6, 0);
      box(eng, 1340, 784, 100, 86, YEL, 20, 10);
      box(eng, 1280, 716, 76, 154, YEL, 14, 10);
      el("rect", { x: 1296, y: 736, width: 44, height: 40, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 3 }, eng);
      wheel(1318); wheel(1405);
      wheels.forEach(([w, wx]) => tf(w, wx, 880));
      const puffs = [0, 1, 2].map(() => el("circle", { r: 18, fill: "#fff", stroke: INK, "stroke-width": 3 }, svg));
      /* tokens flying from the bar into each car */
      const chips = [];
      CARS.forEach((c, i) => { for (let j = 0; j < c[5]; j++) chips.push({ i, s: WIN[i][0] + ((WIN[i][1] - WIN[i][0]) * j) / c[5], n: el("circle", { r: 13, fill: BLUE, stroke: INK, "stroke-width": 3 }, svg) }); });
      const cap = pill(svg, "bigger tasks use more", SOFT, 36).g;
      hit(svg, 40, 40, 1520, 1120, "Replay the long task", () => api.seek(0));
      const off = (t) => { const p = seg(t, 0, 7.9); return -1560 * (1 - p) * (1 - p); };
      const lvl = (t) => { let v = 1; CARS.forEach((c, i) => { v -= c[4] * seg(t, WIN[i][0], WIN[i][1]); }); return Math.max(0, v); };
      return (t) => {
        const L = lvl(t), O = off(t), moving = 1 - seg(t, 7.5, 7.9);
        fuel.setAttribute("width", BW * L);
        train.setAttribute("transform", `translate(${O} 0)`);
        wheels.forEach(([w, wx]) => w.setAttribute("transform", `translate(${wx} 880) rotate(${(O / 22) * 57.3})`));
        cars.forEach((c, i) => {
          let b = 0; chips.forEach((ch) => { if (ch.i === i) b = Math.max(b, Math.sin(seg(t, ch.s + 0.5, ch.s + 0.75) * Math.PI)); });
          c.g.setAttribute("transform", `translate(${c.cx} 870) scale(${1 + 0.05 * b} ${1 - 0.06 * b}) translate(${-c.cx} -870)`);
        });
        chips.forEach((ch) => {
          const k = seg(t, ch.s, ch.s + 0.55);
          if (k <= 0 || k >= 1) { ch.n.setAttribute("opacity", 0); return; }
          const sx = BX + BW * lvl(ch.s) - 16, sy = BY + BH / 2, c = cars[ch.i], ex = c.cx + off(ch.s + 0.55), ey = c.top - 14;
          const e = io(k), x = sx + (ex - sx) * e, y = sy + (ey - sy) * e - 140 * Math.sin(k * Math.PI);
          ch.n.setAttribute("opacity", 1); tf(ch.n, x, y, 1 - 0.3 * k);
        });
        const empty = t >= 7.6;
        stopL.setAttribute("fill", empty ? YEL : "#fff"); goL.setAttribute("fill", empty ? "#fff" : MINT);
        const gk = seg(t, 7.6, 8.1); glow.setAttribute("opacity", empty ? 1 - 0.6 * gk : 0); glow.setAttribute("r", 30 + 14 * oc(gk));
        puffs.forEach((p, i) => { const ph = ((t * 1.3 + i / 3) % 1 + 1) % 1; tf(p, 1410 + O - 60 * ph, 730 - 130 * ph, 0.6 + 0.9 * ph); p.setAttribute("opacity", (1 - ph) * moving); });
        pop(cap, 800, 1085, ob(seg(t, 0.4, 0.8)));
      };
    },
  };

  /* ---- 4. a signpost at the fork when the allowance is empty ---- */
  SC.keepgoing = {
    w: 1600, h: 1200, dur: 4.6, still: 4.6, once: true,
    build(svg, api) {
      const road = (d) => {
        el("path", { d, stroke: INK, "stroke-width": 86, fill: "none", "stroke-linecap": "round" }, svg);
        el("path", { d, stroke: SOFT, "stroke-width": 78, fill: "none", "stroke-linecap": "round" }, svg);
      };
      const forks = ["M232 1240 V1080 C232 1030 160 1012 40 1004", "M232 1240 V1080 C232 1030 460 1010 900 1000"];
      forks.forEach(road);
      el("path", { d: "M232 1240 V1080", stroke: SOFT, "stroke-width": 78, fill: "none" }, svg);
      forks.forEach((d) => el("path", { d, stroke: INK, "stroke-width": 4, fill: "none", "stroke-dasharray": "18 22", "stroke-linecap": "round", "stroke-opacity": 0.5 }, svg));
      box(svg, 212, 100, 40, 980, BLUE, 14, 10);
      el("circle", { cx: 232, cy: 100, r: 30, fill: YEL, stroke: INK, "stroke-width": 3 }, svg);
      const ARR = [["Wait for the reset", SKY2, SKY], ["Munder Difflin: another agent picks it up", YEL, YEL], ["Buy credits", LIL2, LIL], ["Upgrade your plan", BLUE2, BLUE], ["Keep chatting on Instant", MINT2, MINT]];
      const arrows = ARR.map(([s, pale, full], i) => {
        const g = el("g", {}, svg), inner = el("g", {}, g);
        const t = fit(txt(inner, 34, 15, s, { "font-family": SANS, "font-size": 52, "font-weight": 600 }), 1180);
        const w = t.getComputedTextLength() + 130, hh = 54;
        const d = `M-24 ${-hh} H${w - 56} L${w} 0 L${w - 56} ${hh} H-24 Z`;
        const sh = el("path", { d, fill: LIL, "fill-opacity": 0.45, transform: "translate(12 12)", "stroke-linejoin": "round" }, inner);
        const body = el("path", { d, fill: pale, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, inner);
        inner.insertBefore(sh, t); inner.insertBefore(body, t);
        el("circle", { cx: 0, cy: 0, r: 7, fill: INK }, inner);
        return { g, inner, body, pale, full, y: 200 + i * 152 };
      });
      /* the empty meter */
      const panel = el("g", {}, svg);
      box(panel, 1010, 900, 520, 210, "#fff", 26, 12);
      txt(panel, 1050, 966, "Settings, Usage", { "font-family": SANS, "font-size": 38 });
      const mid = uid(); el("rect", { x: 1050, y: 1004, width: 440, height: 60, rx: 30 }, el("clipPath", { id: mid }, panel));
      el("rect", { x: 1050, y: 1004, width: 440, height: 60, rx: 30, fill: SOFT }, panel);
      const mfill = el("rect", { x: 1050, y: 1004, width: 0, height: 60, fill: BLUE, "clip-path": `url(#${mid})` }, panel);
      el("rect", { x: 1050, y: 1004, width: 440, height: 60, rx: 30, fill: "none", stroke: INK, "stroke-width": 3 }, panel);
      let cur = 1;
      const LIT = 2.9;
      hit(svg, 40, 40, 1520, 1120, "Light the next way to keep going", () => { cur = (cur + 1) % 5; api.seek(LIT); });
      return (t) => {
        mfill.setAttribute("width", 440 * 0.3 * (1 - oc(seg(t, 0.2, 1.0))));
        arrows.forEach((a, i) => {
          const d = 0.8 + i * 0.32, k = ob(seg(t, d, d + 0.55));
          a.g.setAttribute("transform", `translate(232 ${a.y}) rotate(${-70 * (1 - k)})`); a.g.setAttribute("opacity", seg(t, d, d + 0.08));
          const on = i === cur && t >= LIT, lk = on ? ob(seg(t, LIT, LIT + 0.45)) : 0;
          a.body.setAttribute("fill", on ? a.full : a.pale); a.body.setAttribute("stroke-width", on ? 5 : 3);
          a.inner.setAttribute("transform", `translate(${28 * lk} 0) scale(${1 + 0.04 * lk})`);
        });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 1600, h: 900, dur: 2.4, still: 2.4, once: true,
    build(svg) {
      const card = el("g", {}, svg);
      box(card, 90, 80, 1420, 720, "#fff", 44, 18);
      const parts = [];
      const lp = pill(svg, "Launch", SKY, 30); parts.push(lp.g);
      const t1 = el("g", {}, svg); fit(txt(t1, 166, 340, "ChatGPT usage", { "font-family": SANS, "font-size": 112 }), 860); parts.push(t1);
      const t2 = el("g", {}, svg); fit(txt(t2, 166, 462, "limits", { "font-family": SANS, "font-size": 112 }), 860); parts.push(t2);
      const l1 = el("g", {}, svg); fit(txt(l1, 170, 570, "Chat, Work and Codex share one allowance,", { "font-family": SANS, "font-size": 38, "font-weight": 500, fill: MUTE }), 850); parts.push(l1);
      const l2 = el("g", {}, svg); txt(l2, 170, 626, "14 Dec 2026", { "font-family": SANS, "font-size": 38, "font-weight": 600, fill: INK }); parts.push(l2);
      /* motif: the shared jar with three spouts */
      const pipes = el("g", {}, svg);
      const SP = [[SKY, 1110, 1180], [LIL, 1250, 1250], [BLUE, 1390, 1320]];
      SP.forEach(([col, lx, nx]) => tube(pipes, `M${lx} 150 C${lx} 230 ${nx} 210 ${nx} 300`, col, 28));
      const noz = SP.map(([col, , nx]) => { const g = el("g", {}, svg); el("rect", { x: -28, y: -18, width: 56, height: 36, rx: 9, fill: col, stroke: INK, "stroke-width": 3 }, g); tf(g, nx, 312); return g; });
      const J = jar(svg, 1250, 420, 320, 310, 12);
      const drops = SP.map(([col]) => drop(svg, col));
      return (t) => {
        card.setAttribute("opacity", seg(t, 0, 0.2)); card.setAttribute("transform", `translate(0 ${30 * (1 - oc(seg(t, 0, 0.45)))})`);
        parts.forEach((p, i) => {
          const k = oc(seg(t, 0.3 + i * 0.09, 0.8 + i * 0.09));
          if (i === 0) { p.setAttribute("transform", `translate(${-30 * (1 - k) + 170 + lp.w / 2} 186)`); p.setAttribute("opacity", k); return; }
          p.setAttribute("opacity", k); p.setAttribute("transform", `translate(${-30 * (1 - k)} 0)`);
        });
        J.set(0.6 - 0.08 * oc(seg(t, 1.2, 2.2)), t, 0.8);
        drops.forEach((d, i) => {
          const s = 0.9 + i * 0.25, p = seg(t, s, s + 0.9), y = 380 + 120 * oc(p) + i * 16;
          tf(d, SP[i][2], y, 0.8); d.setAttribute("opacity", seg(t, s, s + 0.1));
        });
        noz.forEach((g, i) => pop(g, SP[i][2], 312, ob(seg(t, 0.6 + i * 0.1, 1.0 + i * 0.1))));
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
    let off = 0, raf = 0, seen = false, held = calm, began = false;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    /* once: play the timeline a single time from when it first comes into view, then rest on the final frame */
    const at = () => { const now = clock(); return held ? sc.still : sc.once ? cl(now + off, 0, sc.dur) : (((now + off) % sc.dur) + sc.dur) % sc.dur; };
    const frame = () => draw(at(), clock());
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held && !(sc.once && at() >= sc.dur)) raf = requestAnimationFrame(tick); };
    const api = { now: clock, seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { if (!began) { began = true; off = -clock(); } tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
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
