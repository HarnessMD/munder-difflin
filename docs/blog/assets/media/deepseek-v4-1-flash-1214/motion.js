/* Bright coded scenes for "DeepSeek V4.1 Flash 1214". Vanilla JS, no library.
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

  const uid = () => "mgf" + (SC._n = (SC._n || 0) + 1);
  const lerp = (a, b, k) => a + (b - a) * k;
  const shade = (p, d, dx = 9, dy = 9) => el("path", { d, fill: LIL, "fill-opacity": 0.45, transform: `translate(${dx} ${dy})` }, p);
  const rise = (n, t, at, dy = 16) => { const k = oc(seg(t, at, at + 0.45)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${dy * (1 - k)})`); };

  /* an envelope drawn around 0,0, 120 by 76 */
  const envelope = (p, label) => {
    const g = el("g", {}, p);
    el("rect", { x: -60, y: -38, width: 120, height: 76, rx: 9, fill: BLUE, stroke: INK, "stroke-width": 3 }, g);
    el("path", { d: "M-57 -35 L0 6 L57 -35", fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    if (label) txt(g, 0, 28, label, { "text-anchor": "middle", "font-family": MONO, "font-size": 15, "font-weight": 700 });
    return g;
  };
  /* a lilac outbox: back wall then front tray, so things can sit between */
  const outbox = (p, cx, base) => {
    const back = el("path", { d: `M${cx - 72} ${base - 98} H${cx + 72} V${base - 58} H${cx - 72} Z`, fill: SOFT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, p);
    const mid = el("g", {}, p);
    const front = el("g", {}, p);
    el("path", { d: `M${cx - 86} ${base - 60} H${cx + 86} L${cx + 72} ${base} H${cx - 72} Z`, fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, front);
    el("path", { d: `M${cx - 50} ${base - 30} H${cx + 50}`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round", opacity: 0.5 }, front);
    return { back, mid, front };
  };

  const SC = {};

  /* ---- 1. tool calls: one at a time for 1017, all together for 1214 ---- */
  SC.relay = {
    dur: 10.5, still: 10.2,
    build(svg, api) {
      const LANE = [178, 278, 378], EX = 470, RX = 650, TX = 170;
      const intro = [];
      const desk = el("g", {}, svg); intro.push(desk);
      el("rect", { x: 92, y: 490, width: 18, height: 86, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, desk);
      el("rect", { x: 690, y: 490, width: 18, height: 86, rx: 4, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, desk);
      shade(desk, "M44 468 H756 V494 H44 Z", 0, 8);
      el("rect", { x: 44, y: 468, width: 712, height: 26, rx: 8, fill: "#fff", stroke: INK, "stroke-width": 3 }, desk);
      const rows = LANE.map((y) => { const r = el("rect", { x: 392, y: y - 46, width: 360, height: 92, rx: 22, fill: SOFT }, svg); intro.push(r); return r; });
      const box = outbox(svg, TX, 468); intro.push(box.back, box.front);
      const envs = LANE.map((y, i) => ({ g: envelope(box.mid, "tool call"), y, i }));
      const reps = LANE.map((y) => {
        const g = el("g", {}, svg);
        el("rect", { x: -50, y: -34, width: 100, height: 68, rx: 10, fill: MINT, stroke: INK, "stroke-width": 3 }, g);
        el("path", { d: "M-16 -8 L-5 3 L16 -18", fill: "none", stroke: INK, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        txt(g, 0, 24, "reply", { "text-anchor": "middle", "font-family": MONO, "font-size": 15, "font-weight": 700 });
        return g;
      });
      const dots = LANE.map((y) => [0, 1, 2].map((j) => el("circle", { cx: 548 + j * 18, cy: y, r: 5, fill: INK }, svg)));
      /* the switch */
      const sw = el("g", {}, svg); intro.push(sw);
      el("rect", { x: 536, y: 30, width: 228, height: 70, rx: 35, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", class: "mg-ring" }, sw);
      el("rect", { x: 544, y: 38, width: 212, height: 54, rx: 27, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, sw);
      const knob = el("rect", { x: 550, y: 43, width: 100, height: 44, rx: 22, fill: YEL, stroke: INK, "stroke-width": 2.5 }, sw);
      const l17 = txt(sw, 600, 72, "1017", { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700 });
      const l14 = txt(sw, 700, 72, "1214", { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 700 });
      const tA = txt(svg, 44, 76, "one at a time", { "font-size": 34, "font-weight": 700 });
      const tB = txt(svg, 44, 76, "all three together", { "font-size": 34, "font-weight": 700 });
      const sub = txt(svg, 46, 112, "replies return at once", { "font-family": MONO, "font-size": 18, "font-weight": 500, fill: MUTE });
      let lastT = 0, back = -99;
      button(sw, "Switch between 1017 and 1214", () => { if (lastT < 6.05) api.seek(6.0); else { back = api.now(); api.seek(0.8); } });
      const FLIP = 6.05;
      return (t, now) => {
        lastT = t;
        intro.forEach((n, i) => rise(n, t, i * 0.08));
        /* switch knob, with a small overshoot on the flip and a smooth slide back on replay */
        let s = ob(seg(t, FLIP, FLIP + 0.45));
        const bk = now - back; if (bk >= 0 && bk < 0.4) s = 1 - io(bk / 0.4);
        knob.setAttribute("x", 550 + 100 * s);
        l17.setAttribute("opacity", s > 0.5 ? 0.45 : 1); l14.setAttribute("opacity", s > 0.5 ? 1 : 0.45);
        /* titles */
        const a = 1 - seg(t, 5.8, 6.1), b = oc(seg(t, 6.2, 6.6));
        tA.setAttribute("opacity", Math.min(oc(seg(t, 0.3, 0.75)), a)); tA.setAttribute("transform", `translate(0 ${-14 * (1 - a)})`);
        tB.setAttribute("opacity", b); tB.setAttribute("transform", `translate(0 ${16 * (1 - b)})`);
        const sk = oc(seg(t, 8.25, 8.65)); sub.setAttribute("opacity", sk); sub.setAttribute("transform", `translate(${-14 * (1 - sk)} 0)`);
        /* envelopes and replies */
        const B = t >= FLIP;
        envs.forEach((e, i) => {
          const s0 = B ? 6.6 : 0.95 + i * 1.45;
          const fly = io(seg(t, s0, s0 + 0.6));
          const hx = TX + (i - 1) * 8, hy = 400 - i * 10;
          const x = lerp(hx, EX, fly), y = lerp(hy, e.y, fly) - 90 * Math.sin(Math.PI * fly);
          tf(e.g, x, y, lerp(0.72, 1, fly), -10 * Math.sin(Math.PI * fly));
          let op = 1;
          if (!B) op = 1 - seg(t, 5.7, 6.0);
          else op = seg(t, FLIP, FLIP + 0.3);
          if (t < 0.5) op = oc(seg(t, 0.1 + i * 0.08, 0.5 + i * 0.08));
          e.g.setAttribute("opacity", op);
          if (fly > 0 && e.g.parentNode !== svg) svg.insertBefore(e.g, reps[0]);
          if (fly <= 0 && e.g.parentNode !== box.mid) box.mid.appendChild(e.g);
          const w0 = s0 + 0.6, r0 = s0 + 1.15;
          const wait = t >= w0 && t < r0;
          dots[i].forEach((d, j) => d.setAttribute("opacity", wait ? 0.25 + 0.75 * Math.max(0, Math.sin((t - w0) * 9 - j * 0.9)) : 0));
          const rk = seg(t, r0, r0 + 0.4);
          tf(reps[i], lerp(840, RX, ob(rk)), e.y, 1);
          reps[i].setAttribute("opacity", rk <= 0 ? 0 : B ? 1 : 1 - seg(t, 5.7, 6.0));
        });
      };
    },
  };

  /* ---- 2. two jars, three benchmark rows ---- */
  SC.jars = {
    dur: 8, still: 7.6,
    build(svg, api) {
      const D = [["Terminal-Bench 4.1", 39.2, 61.1], ["Terminal-Bench Science 0.1", 11.3, 46.5], ["THU-ResearchMath", 42.7, 65.7]];
      let idx = 0, swapAt = -99, from = [0, 0], shown = [0, 0];
      const title = txt(svg, 400, 72, "", { "text-anchor": "middle", "font-size": 34, "font-weight": 700 });
      const TOP = 150, BOT = 462, SH = TOP + 74, MAX = BOT - SH;
      const shape = (cx) => `M${cx - 66} ${TOP} V${TOP + 24} Q${cx - 92} ${TOP + 40} ${cx - 92} ${SH} V${BOT - 24} Q${cx - 92} ${BOT} ${cx - 68} ${BOT} H${cx + 68} Q${cx + 92} ${BOT} ${cx + 92} ${BOT - 24} V${SH} Q${cx + 92} ${TOP + 40} ${cx + 66} ${TOP + 24} V${TOP} Z`;
      const jars = [[270, "1017"], [530, "1214"]].map(([cx, name], j) => {
        const g = el("g", {}, svg);
        shade(g, shape(cx));
        el("path", { d: shape(cx), fill: "#fff" }, g);
        const id = uid(), cp = el("clipPath", { id }, g); el("path", { d: shape(cx) }, cp);
        const liq = el("path", { fill: SKY, "clip-path": `url(#${id})` }, g);
        const bub = [0, 1, 2, 3].map((b) => el("circle", { r: 4 + (b % 2) * 2, fill: "#fff", stroke: INK, "stroke-width": 1.5, "clip-path": `url(#${id})` }, g));
        el("rect", { x: cx - 74, y: SH + 6, width: 12, height: 150, rx: 6, fill: SOFT }, g);
        el("path", { d: shape(cx), fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
        el("rect", { x: cx - 76, y: TOP - 14, width: 152, height: 18, rx: 7, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
        const num = txt(g, cx, 0, "", { "text-anchor": "middle", "font-family": MONO, "font-size": 30, "font-weight": 700 });
        txt(g, cx, 506, name, { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
        let lid = null;
        if (j === 1) {
          lid = el("g", {}, svg);
          el("rect", { x: cx - 86, y: TOP - 38, width: 172, height: 30, rx: 9, fill: YEL, stroke: INK, "stroke-width": 3 }, lid);
          el("rect", { x: cx - 18, y: TOP - 52, width: 36, height: 16, rx: 6, fill: YEL, stroke: INK, "stroke-width": 3 }, lid);
        }
        return { g, cx, liq, bub, num, lid };
      });
      const btn = el("g", {}, svg);
      el("rect", { x: 326, y: 528, width: 148, height: 60, rx: 30, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", class: "mg-ring" }, btn);
      el("rect", { x: 334, y: 536, width: 132, height: 44, rx: 22, fill: YEL, stroke: INK, "stroke-width": 2.5 }, btn);
      const pips = [0, 1, 2].map((i) => el("circle", { cx: 362 + i * 22, cy: 558, r: 7, stroke: INK, "stroke-width": 2.5 }, btn));
      el("path", { d: "M432 548 L444 558 L432 568", fill: "none", stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, btn);
      button(btn, "Next benchmark: Terminal-Bench 4.1, Terminal-Bench Science 0.1, THU-ResearchMath", () => { from = shown.slice(); idx = (idx + 1) % 3; swapAt = api.now(); api.seek(0.7); });
      return (t, now) => {
        const row = D[idx], sw = now - swapAt, swapping = sw >= 0 && sw < 0.5;
        title.textContent = row[0];
        const tk = swapping ? oc(sw / 0.4) : oc(seg(t, 0, 0.45));
        title.setAttribute("opacity", tk); title.setAttribute("transform", `translate(0 ${14 * (1 - tk)})`);
        jars.forEach((J, j) => {
          rise(J.g, t, 0.12 + j * 0.1, 24);
          const end = j ? 3.3 : 2.4, k = oc(seg(t, 1.0, end));
          let v = row[j + 1] * k;
          if (swapping) v = Math.max(v, from[j] * (1 - io(sw / 0.3)));
          shown[j] = v;
          const y = BOT - MAX * v / 100, w = Math.sin(t * 5 + j) * 4 * (1 - seg(t, end, end + 1.4));
          J.liq.setAttribute("d", `M${J.cx - 100} ${y} Q${J.cx - 50} ${y - w} ${J.cx} ${y} T${J.cx + 100} ${y} V${BOT + 4} H${J.cx - 100} Z`);
          J.bub.forEach((b, i) => { const p = ((t * 0.45 + i * 0.27) % 1); const by = BOT - 10 - p * (BOT - y); b.setAttribute("cx", J.cx - 45 + i * 30); b.setAttribute("cy", by); b.setAttribute("opacity", t > 1 && t < end + 0.3 && by > y + 8 ? 0.9 : 0); });
          J.num.textContent = v.toFixed(1);
          J.num.setAttribute("y", Math.min(y - 16, BOT - 40));
          J.num.setAttribute("opacity", swapping && sw < 0.3 ? 0 : seg(t, 1.0, 1.2));
          if (j === 1) { const ny = +J.num.getAttribute("y"); J.num.setAttribute("transform", `translate(${J.cx} ${ny}) scale(${1 + 0.18 * Math.sin(Math.PI * seg(t, end, end + 0.4))}) translate(${-J.cx} ${-ny})`); }
          if (J.lid) { const l = seg(t, 3.5, 4.05); J.lid.setAttribute("transform", `translate(0 ${-90 * (1 - ob(l))})`); J.lid.setAttribute("opacity", l > 0 ? 1 : 0); }
        });
        rise(btn, t, 0.4, 12);
        pips.forEach((p, i) => p.setAttribute("fill", i === idx ? INK : "#fff"));
      };
    },
  };

  /* ---- 3. a price tag on a string ---- */
  SC.tag = {
    dur: 7.5, still: 7.2,
    build(svg, api) {
      const NX = 400, NY = 34;
      let peak = false, flipAt = -99;
      const swing = el("g", {}, svg);
      el("path", { d: `M${NX} ${NY} L${NX} 150`, stroke: INK, "stroke-width": 2.5 }, swing);
      const flip = el("g", {}, swing);
      const T = "M400 124 L566 194 Q578 200 578 214 V502 Q578 526 554 526 H246 Q222 526 222 502 V214 Q222 200 234 194 Z";
      shade(flip, T, 10, 10);
      el("path", { d: T, fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, flip);
      el("circle", { cx: 400, cy: 158, r: 11, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, flip);
      el("circle", { cx: NX, cy: NY, r: 7, fill: INK }, svg);
      const parts = [];
      const name = txt(flip, 400, 252, "deepseek-flash", { "text-anchor": "middle", "font-size": 36, "font-weight": 700 }); parts.push(name);
      const rule = el("path", { d: "M262 290 H538", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, flip);
      const chip = el("g", {}, flip);
      el("rect", { x: 352, y: 272, width: 96, height: 36, rx: 18, fill: LIL, stroke: INK, "stroke-width": 2.5 }, chip);
      txt(chip, 400, 297, "peak", { "text-anchor": "middle", "font-family": MONO, "font-size": 19, "font-weight": 700 });
      const pIn = el("g", {}, flip), pOut = el("g", {}, flip);
      const vIn = txt(pIn, 316, 362, "", { "text-anchor": "middle", "font-family": MONO, "font-size": 44, "font-weight": 700 });
      txt(pIn, 316, 394, "input", { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 500 });
      const vOut = txt(pOut, 484, 362, "", { "text-anchor": "middle", "font-family": MONO, "font-size": 44, "font-weight": 700 });
      txt(pOut, 484, 394, "output", { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 500 });
      parts.push(pIn, pOut);
      const per = txt(flip, 400, 434, "per million tokens", { "text-anchor": "middle", "font-family": MONO, "font-size": 20, "font-weight": 500 }); parts.push(per);
      const rail = el("g", {}, flip); parts.push(rail);
      el("rect", { x: 262, y: 452, width: 276, height: 50, rx: 25, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, rail);
      const pill = el("rect", { x: -58, y: 458, width: 116, height: 38, rx: 19, fill: SKY, stroke: INK, "stroke-width": 2.5 }, rail);
      const r17 = txt(rail, 334, 485, "1017", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      const r14 = txt(rail, 466, 485, "1214", { "text-anchor": "middle", "font-family": MONO, "font-size": 22, "font-weight": 700 });
      const btn = el("g", {}, svg);
      el("rect", { x: 598, y: 520, width: 176, height: 60, rx: 30, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", class: "mg-ring" }, btn);
      const bf = el("rect", { x: 606, y: 528, width: 160, height: 44, rx: 22, fill: MINT, stroke: INK, "stroke-width": 2.5 }, btn);
      txt(btn, 686, 557, "peak rates", { "text-anchor": "middle", "font-family": MONO, "font-size": 19, "font-weight": 700 });
      button(btn, "Flip the tag to peak rates", () => { peak = !peak; flipAt = api.now(); btn.setAttribute("aria-pressed", String(peak)); api.poke(); });
      btn.setAttribute("aria-pressed", "false");
      return (t, now) => {
        const drop = ob(seg(t, 0, 0.7)), u = Math.max(0, t - 0.35);
        const r = -16 * Math.exp(-2.1 * u) * Math.cos(5.4 * u) * seg(t, 0.2, 0.4);
        swing.setAttribute("transform", `translate(0 ${-460 * (1 - drop)}) rotate(${r} ${NX} ${NY})`);
        parts.forEach((p, i) => rise(p, t, 0.55 + i * 0.1, 12));
        /* the flip: a squash on x, sides swap at the middle */
        const f = seg(now - flipAt, 0, 0.6), side = f < 0.5 ? !peak : peak;
        const sx = Math.max(0.02, Math.abs(Math.cos(Math.PI * io(f))));
        flip.setAttribute("transform", `translate(400 0) scale(${sx} 1) translate(-400 0)`);
        vIn.textContent = side ? "$0.30" : "$0.15"; vOut.textContent = side ? "$1.20" : "$0.60";
        chip.setAttribute("opacity", side ? 1 : 0); rule.setAttribute("opacity", side ? 0 : oc(seg(t, 0.6, 1)));
        bf.setAttribute("fill", peak ? LIL : MINT);
        rise(btn, t, 1.4, 12);
        /* the sky label slides from 1017 to 1214, prices stay put */
        const sl = ob(seg(t, 2.6, 3.3));
        pill.setAttribute("transform", `translate(${334 + 132 * sl} 0)`);
        pill.setAttribute("opacity", oc(seg(t, 1.5, 1.8)));
        r17.setAttribute("opacity", sl > 0.5 ? 0.45 : 1);
        const land = seg(t, 3.25, 3.6);
        r14.setAttribute("opacity", sl > 0.5 ? 1 : 0.45);
        r14.setAttribute("transform", `translate(466 477) scale(${1 + 0.16 * Math.sin(Math.PI * land)}) translate(-466 -477)`);
      };
    },
  };

  /* ---- 4. computer use: click a field, type, press a button ---- */
  SC.desk = {
    dur: 9.5, still: 9.2,
    build(svg, api) {
      const top = el("g", {}, svg);
      el("rect", { x: 40, y: 28, width: 720, height: 426, rx: 22, fill: SKY, stroke: INK, "stroke-width": 2.5 }, top);
      const win = el("g", {}, svg);
      shade(win, "M150 86 H650 V400 H150 Z", 10, 10);
      el("rect", { x: 150, y: 86, width: 500, height: 314, rx: 16, fill: "#fff" }, win);
      el("rect", { x: 150, y: 86, width: 500, height: 48, rx: 16, fill: SOFT }, win);
      el("rect", { x: 150, y: 114, width: 500, height: 20, fill: SOFT }, win);
      el("path", { d: "M150 134 H650", stroke: INK, "stroke-width": 2.5 }, win);
      el("rect", { x: 150, y: 86, width: 500, height: 314, rx: 16, fill: "none", stroke: INK, "stroke-width": 3 }, win);
      [176, 198, 220].forEach((x) => el("circle", { cx: x, cy: 110, r: 6, fill: "#fff", stroke: INK, "stroke-width": 2 }, win));
      const tagL = el("g", {}, win);
      el("rect", { x: 406, y: 94, width: 232, height: 32, rx: 16, fill: LIL, stroke: INK, "stroke-width": 2.5 }, tagL);
      txt(tagL, 522, 116, "dsh_cua MCP server", { "text-anchor": "middle", "font-family": MONO, "font-size": 16, "font-weight": 700 });
      const field = el("rect", { x: 200, y: 168, width: 400, height: 54, rx: 12, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, win);
      const glow = el("rect", { x: 193, y: 161, width: 414, height: 68, rx: 17, fill: "none", stroke: BLUE, "stroke-width": 3 }, win);
      const W = [30, 18, 40, 24, 34, 16, 28, 38, 22];
      let gx = 222; const keys = W.map((w) => { const r = el("rect", { x: gx, y: 186, width: w, height: 18, rx: 6, fill: BLUE }, win); gx += w + 8; return r; });
      const caret = el("rect", { x: 0, y: 180, width: 3, height: 30, rx: 1.5, fill: INK }, win);
      el("rect", { x: 200, y: 268, width: 170, height: 14, rx: 7, fill: SOFT }, win);
      el("rect", { x: 200, y: 296, width: 120, height: 14, rx: 7, fill: SOFT }, win);
      el("rect", { x: 200, y: 352, width: 400, height: 14, rx: 7, fill: SOFT }, win);
      el("rect", { x: 442, y: 272, width: 164, height: 54, rx: 16, fill: LIL, "fill-opacity": 0.6 }, win);
      const bt = el("g", {}, win);
      el("rect", { x: 436, y: 266, width: 164, height: 54, rx: 16, fill: MINT, stroke: INK, "stroke-width": 3 }, bt);
      const arrow = el("path", { d: "M500 293 H532 M520 281 L532 293 L520 305", fill: "none", stroke: INK, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, bt);
      const check = el("path", { d: "M502 293 L512 304 L534 280", fill: "none", stroke: INK, "stroke-width": 4.5, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": 50 }, bt);
      const ripple = el("circle", { r: 10, fill: "none", stroke: BLUE, "stroke-width": 3 }, svg);
      const ptr = el("g", {}, svg);
      el("path", { d: "M0 0 V36 L9 28 L16 43 L23 40 L16 25 H28 Z", fill: YEL, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, ptr);
      const STEP = [["clicks a field", 2.55], ["types", 2.9], ["presses a mint button", 5.4]];
      let cx = 40;
      const chips = STEP.map(([s, at]) => {
        const g = el("g", {}, svg), w = s.length * 10.8 + 36;
        const bg = el("rect", { x: cx, y: 482, width: w, height: 48, rx: 24, stroke: INK, "stroke-width": 2.5 }, g);
        const tx = txt(g, cx + w / 2, 512, s, { "text-anchor": "middle", "font-family": MONO, "font-size": 18, "font-weight": 700 });
        const mid = cx + w / 2; cx += w + 14;
        return { g, bg, tx, at, mid };
      });
      const rep = el("g", {}, svg);
      el("circle", { cx: 728, cy: 506, r: 34, fill: "none", stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", class: "mg-ring" }, rep);
      el("circle", { cx: 728, cy: 506, r: 27, fill: "#fff", stroke: INK, "stroke-width": 3 }, rep);
      el("path", { d: "M740 500 A13 13 0 1 0 741 512", fill: "none", stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round" }, rep);
      el("path", { d: "M734 497 L741 499 L743 491", fill: "none", stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, rep);
      button(rep, "Replay the three steps one by one", () => api.seek(1.45));
      const P0 = [700, 430], P1 = [330, 198], P2 = [522, 296], P3 = [590, 336];
      return (t) => {
        const d = oc(seg(t, 0, 0.5)); top.setAttribute("opacity", d); top.setAttribute("transform", `translate(400 240) scale(${0.96 + 0.04 * d}) translate(-400 -240)`);
        const w = ob(seg(t, 0.45, 1.15)); win.setAttribute("opacity", seg(t, 0.45, 0.65)); win.setAttribute("transform", `translate(400 243) scale(${0.7 + 0.3 * w}) translate(-400 -243)`);
        const lk = ob(seg(t, 1.15, 1.5)); tagL.setAttribute("opacity", seg(t, 1.15, 1.25)); tagL.setAttribute("transform", `translate(522 110) scale(${lk}) translate(-522 -110)`);
        /* pointer path */
        const m1 = io(seg(t, 1.6, 2.5)), m2 = io(seg(t, 4.5, 5.3)), m3 = io(seg(t, 6.1, 6.7));
        let x = lerp(P0[0], P1[0], m1), y = lerp(P0[1], P1[1], m1);
        if (m2 > 0) { x = lerp(P1[0], P2[0], m2); y = lerp(P1[1], P2[1], m2); }
        if (m3 > 0) { x = lerp(P2[0], P3[0], m3); y = lerp(P2[1], P3[1], m3); }
        const press = Math.sin(Math.PI * seg(t, 2.55, 2.8)) + Math.sin(Math.PI * seg(t, 5.4, 5.65));
        tf(ptr, x, y, 1.25 - 0.2 * press); ptr.setAttribute("opacity", seg(t, 1.5, 1.7));
        const c1 = seg(t, 2.55, 3.05), c2 = seg(t, 5.4, 5.9), c = c2 > 0 ? c2 : c1, at = c2 > 0 ? P2 : P1;
        ripple.setAttribute("cx", at[0]); ripple.setAttribute("cy", at[1]); ripple.setAttribute("r", 8 + 30 * oc(c)); ripple.setAttribute("opacity", c > 0 && c < 1 ? 1 - c : 0);
        /* field focus and typing */
        const foc = t >= 2.55; glow.setAttribute("opacity", foc ? oc(seg(t, 2.55, 2.8)) : 0); field.setAttribute("stroke-width", foc ? 3 : 2.5);
        let n = 0; keys.forEach((k, i) => { const a = 2.9 + i * 0.16, on = t >= a; if (on) n = i + 1; k.setAttribute("opacity", on ? 1 : 0); k.setAttribute("transform", `translate(0 ${on ? -4 * (1 - oc(seg(t, a, a + 0.15))) : 0})`); });
        const cx2 = n ? +keys[n - 1].getAttribute("x") + W[n - 1] + 6 : 218;
        caret.setAttribute("x", cx2); caret.setAttribute("opacity", foc && t < 5.4 ? (Math.floor(t * 2.5) % 2 ? 0.2 : 1) : 0);
        /* the mint button press, then a check */
        const pr = Math.sin(Math.PI * seg(t, 5.4, 5.65)), done = t >= 5.55;
        bt.setAttribute("transform", `translate(${5 * pr} ${5 * pr})`);
        arrow.setAttribute("opacity", done ? 0 : 1);
        check.setAttribute("opacity", done ? 1 : 0); check.setAttribute("stroke-dashoffset", 50 * (1 - oc(seg(t, 5.6, 6.0))));
        /* step chips light in turn, the last one lands last */
        chips.forEach((ch, i) => {
          rise(ch.g, t, 0.25 + i * 0.1, 12);
          const on = t >= ch.at, p = Math.sin(Math.PI * seg(t, ch.at, ch.at + 0.35));
          ch.bg.setAttribute("fill", on ? YEL : SOFT); ch.tx.setAttribute("fill", on ? INK : MUTE);
          if (t > 0.8) ch.g.setAttribute("transform", `translate(${ch.mid} 506) scale(${1 + 0.1 * p}) translate(${-ch.mid} -506)`);
        });
        rise(rep, t, 0.6, 12);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 2.9,
    build(svg) {
      const t1 = txt(svg, 56, 236, "DeepSeek V4.1 Flash 1214", { "font-size": 46, "font-weight": 700 });
      const bar = el("path", { d: "M58 262 H300", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round" }, svg);
      const t2 = txt(svg, 56, 310, "What changed, the price and agent setup", { "font-size": 24, "font-weight": 500, fill: MUTE });
      const BX = 784, box = outbox(svg, BX, 440);
      const SPOT = [[700, 232, -14], [790, 168, 3], [876, 236, 14]];
      const trails = SPOT.map(([x, y]) => el("path", { d: `M${BX} 362 Q${(BX + x) / 2} ${y + 40} ${x} ${y + 30}`, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "2 10", "stroke-linecap": "round" }, svg));
      const envs = SPOT.map(() => envelope(box.mid));
      return (t) => {
        [t1, bar, t2].forEach((n, i) => rise(n, t, 0.1 + i * 0.1, 14));
        const k = io(seg(t, 0.7, 1.7)), o = ob(seg(t, 0.7, 1.7));
        envs.forEach((e, i) => { const [x, y, r] = SPOT[i]; tf(e, lerp(BX, x, o), lerp(390, y, k) - 30 * Math.sin(Math.PI * k), lerp(0.5, 0.78, k), r * k); e.setAttribute("opacity", seg(t, 0.6, 0.8)); });
        trails.forEach((p) => p.setAttribute("opacity", 0.5 * seg(t, 1.4, 1.9)));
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
