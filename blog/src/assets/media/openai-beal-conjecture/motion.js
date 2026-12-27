/* Bright coded scenes for "OpenAI's Beal conjecture preprint". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const BLUE2 = "#D6E0FD", LIL2 = "#E8DFFF", SKY2 = "#DCF1FF";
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
  /* text with superscripts: "A^x + B^y" or "2^{57}" */
  const rich = (p, x, y, s, size, a = {}, max = 0) => {
    const n = el("text", Object.assign({ x, y, "font-family": MONO, "font-size": size, "font-weight": 700, fill: INK }, a), p);
    const fill = (S) => {
      while (n.firstChild) n.removeChild(n.firstChild);
      n.setAttribute("font-size", S);
      const rise = S * 0.42; let up = false;
      s.replace(/\^\{([^}]*)\}|\^(.)|([^^]+)/g, (m, b1, b2, plain) => {
        const t = el("tspan", {}, n);
        if (plain === undefined) { t.textContent = b1 !== undefined ? b1 : b2; t.setAttribute("font-size", S * 0.6); if (!up) t.setAttribute("dy", -rise); up = true; }
        else { t.textContent = plain; if (up) t.setAttribute("dy", rise); up = false; }
        return m;
      });
    };
    fill(size);
    if (max) { try { const w = n.getComputedTextLength(); if (w > max) fill((size * max) / w); } catch (e) { /* not rendered yet */ } }
    return n;
  };
  /* a pill centred on 0,0 with its text sized to fit */
  const pill = (p, label, fill, size = 30, font = MONO, max = 0) => {
    const g = el("g", {}, p);
    const t = txt(g, 0, size * 0.35, label, { "text-anchor": "middle", "font-size": size, "font-family": font });
    if (max) fit(t, max);
    const w = t.getComputedTextLength() + size * 1.8, h = size * 2.1;
    g.insertBefore(el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill, stroke: INK, "stroke-width": 2.5 }), t);
    return { g, w, h };
  };
  /* a tick drawn around 0,0, revealed by dash offset */
  const tickPath = (p, s = 1, w = 8) => el("path", { d: `M${-22 * s} ${2 * s} L${-6 * s} ${18 * s} L${24 * s} ${-16 * s}`, pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1, stroke: INK, "stroke-width": w, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, p);
  const pop = (n, x, y, k, r = 0) => { n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${Math.max(0, k)})`); n.setAttribute("opacity", k <= 0 ? 0 : 1); };

  const SC = {};

  /* ---- 1. three power cards join into A^x + B^y = C^z, then 3^3 + 6^3 = 3^5 ties to one prime ---- */
  SC.powers = {
    w: 1600, h: 1200, dur: 8.4, still: 8.4, once: true,
    build(svg, api) {
      const XS = [360, 800, 1240], CW = 300, Y1 = 220, Y2 = 640, KX = 800, KY = 1000;
      /* top row: the general shape */
      const gen = ["A^x", "B^y", "C^z"].map((s) => {
        const g = el("g", {}, svg);
        box(g, -CW / 2, -100, CW, 200, SOFT, 28, 14);
        shine(g, -CW / 2 + 26, -82, CW * 0.3);
        rich(g, 0, 36, s, 108, { "text-anchor": "middle" });
        return g;
      });
      const op = (s, size = 84) => { const g = el("g", {}, svg); txt(g, 0, size * 0.33, s, { "text-anchor": "middle", "font-size": size }); return g; };
      const ops1 = [op("+"), op("=")];
      const rule = el("g", {}, svg);
      pill(rule, "x, y, z all 3 or more", YEL, 30);
      /* bottom row: the worked example */
      const EX = [["3^3", "= 27", BLUE2], ["6^3", "= 216", LIL2], ["3^5", "= 243", SKY2]];
      const ghosts = XS.map((x) => el("rect", { x: x - CW / 2, y: Y2 - 115, width: CW, height: 230, rx: 28, fill: "none", stroke: MUTE, "stroke-width": 3, "stroke-dasharray": "4 14", "stroke-linecap": "round" }, svg));
      const backs = EX.map(([, , f]) => { const g = el("g", {}, svg); box(g, -CW / 2, -115, CW, 230, f, 28, 14); shine(g, -CW / 2 + 26, -97, CW * 0.3); return g; });
      const threads = el("g", {}, svg);
      const fronts = EX.map(([pw, val]) => {
        const g = el("g", {}, svg);
        const disc = el("rect", { width: 80, height: 108, rx: 20, fill: YEL, stroke: INK, "stroke-width": 2.5 }, g);
        const t = rich(g, 0, 22, pw, 112, { "text-anchor": "middle" });
        /* base digit: centre of its advance, cap height about 0.73 em above the baseline at y 22 */
        let bx = -20; const by = 22 - 41;
        try { const e = t.getExtentOfChar(0); bx = e.x + e.width / 2; } catch (e) { /* fallback */ }
        disc.setAttribute("x", bx - 40); disc.setAttribute("y", by - 54);
        const v = txt(g, 128, 92, val, { "text-anchor": "end", "font-size": 36, fill: MUTE });
        return { g, disc, v, bx, by };
      });
      const ops2 = [op("+"), op("=")];
      /* yellow threads from each base down to one tag */
      const lines = fronts.map((f, i) => {
        const sx = XS[i] + f.bx, sy = Y2 + f.by + 54;
        const d = `M${sx} ${sy} C${sx} ${sy + 150} ${KX + (sx - KX) * 0.15} ${KY - 130} ${KX} ${KY}`;
        const under = el("path", { d, pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1, stroke: INK, "stroke-width": 13, fill: "none", "stroke-linecap": "round" }, threads);
        const over = el("path", { d, pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1, stroke: YEL, "stroke-width": 7, fill: "none", "stroke-linecap": "round" }, threads);
        return [under, over];
      });
      const tag = el("g", {}, svg);
      box(tag, -230, -26, 460, 112, YEL, 26, 12);
      el("circle", { cx: 0, cy: 0, r: 11, fill: "#fff", stroke: INK, "stroke-width": 3 }, tag);
      const tagT = fit(txt(tag, 0, 62, "common prime 3", { "text-anchor": "middle", "font-size": 40 }), 400);
      hit(svg, 120, 70, 1360, 1080, "Play the example again", () => api.seek(0));
      return (t) => {
        /* the three cards fall in scattered, then slide together */
        const join = io(seg(t, 1.5, 2.5));
        gen.forEach((g, i) => {
          const d = 0.15 + i * 0.25, p = seg(t, d, d + 0.45), land = Math.sin(seg(t, d + 0.45, d + 0.7) * Math.PI);
          const x0 = [190, 800, 1410][i], y0 = [300, 190, 300][i], r0 = [-9, 5, 8][i];
          const x = x0 + (XS[i] - x0) * join, y = y0 + (Y1 - y0) * join - 340 * (1 - p * p);
          g.setAttribute("transform", `translate(${x} ${y}) rotate(${r0 * (1 - join)}) scale(${1 + 0.05 * land} ${1 - 0.07 * land})`);
          g.setAttribute("opacity", seg(t, d, d + 0.1));
        });
        ops1.forEach((o, i) => pop(o, [580, 1020][i], Y1, ob(seg(t, 2.35 + i * 0.12, 2.75 + i * 0.12))));
        const rk = ob(seg(t, 2.8, 3.3));
        rule.setAttribute("transform", `translate(800 ${400 - 30 * (1 - rk)}) rotate(${-6 * (1 - rk)})`); rule.setAttribute("opacity", seg(t, 2.8, 2.9));
        /* the example fills in, card by card */
        ghosts.forEach((g) => g.setAttribute("opacity", seg(t, 3.4, 3.6) * (1 - seg(t, 5.0, 5.2))));
        backs.forEach((b, i) => {
          const d = 3.7 + i * 0.38, k = ob(seg(t, d, d + 0.45));
          pop(b, XS[i], Y2, 0.6 + 0.4 * k); b.setAttribute("opacity", seg(t, d, d + 0.08));
          const f = fronts[i];
          pop(f.g, XS[i], Y2, 0.6 + 0.4 * k); f.g.setAttribute("opacity", seg(t, d, d + 0.08));
          const vk = oc(seg(t, d + 0.5, d + 0.8)); f.v.setAttribute("opacity", vk); f.v.setAttribute("transform", `translate(0 ${10 * (1 - vk)})`);
          const dk = ob(seg(t, 5.6 + i * 0.12, 5.95 + i * 0.12));
          f.disc.setAttribute("transform", `translate(${f.bx} ${f.by}) scale(${Math.max(0, dk)}) translate(${-f.bx} ${-f.by})`);
        });
        ops2.forEach((o, i) => pop(o, [580, 1020][i], Y2 + 6, ob(seg(t, 4.2 + i * 0.38, 4.6 + i * 0.38))));
        /* the threads draw down and meet at the tag */
        lines.forEach((pair, i) => { const k = oc(seg(t, 6.0 + i * 0.12, 6.9 + i * 0.12)); pair.forEach((n) => { n.setAttribute("stroke-dashoffset", 1 - k); n.setAttribute("opacity", k > 0 ? 1 : 0); }); });
        const tk = ob(seg(t, 6.9, 7.45));
        tag.setAttribute("transform", `translate(${KX} ${KY}) rotate(${-10 * (1 - tk)} 0 0) scale(${Math.max(0, 0.5 + 0.5 * tk)})`); tag.setAttribute("opacity", seg(t, 6.9, 7.0));
        const tl = oc(seg(t, 7.4, 7.8)); tagT.setAttribute("opacity", tl); tagT.setAttribute("transform", `translate(0 ${10 * (1 - tl)})`);
      };
    },
  };

  /* ---- 2. a ball rolls to a fork; each lane ends ruled out ---- */
  SC.split = {
    w: 1600, h: 1200, dur: 8.2, still: 8.2, once: true,
    build(svg, api) {
      const Y0 = 575, FX = 380, Y1 = 305, Y2 = 835, SX = 160, EC = 1255;
      const laneD = [`M${FX} ${Y0} C490 ${Y0} 470 ${Y1} 580 ${Y1} H1012`, `M${FX} ${Y0} C490 ${Y0} 470 ${Y2} 580 ${Y2} H1110`];
      const roads = el("g", {}, svg);
      const road = (d, fill) => {
        const a = el("path", { d, pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1, stroke: INK, "stroke-width": 70, fill: "none", "stroke-linecap": "round" }, roads);
        const b = el("path", { d, pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1, stroke: fill, "stroke-width": 64, fill: "none", "stroke-linecap": "round" }, roads);
        return [a, b];
      };
      const l1 = road(laneD[0], BLUE), l2 = road(laneD[1], LIL);
      const stem = road(`M90 ${Y0} H${FX + 10}`, SOFT);
      /* hidden full routes the ball follows */
      const routes = laneD.map((d) => el("path", { d: `M${SX} ${Y0} H${FX} ${d.slice(d.indexOf("C"))}`, fill: "none", stroke: "none" }, svg));
      const lens = routes.map((r) => { try { return r.getTotalLength(); } catch (e) { return 900; } });
      /* lane labels */
      const lab1 = fit(txt(svg, 790, Y1 - 64, "at most one exponent is 3", { "text-anchor": "middle", "font-family": SANS, "font-size": 36, "font-weight": 600 }), 400);
      const lab2 = txt(svg, 790, Y2 - 64, "two cubes", { "text-anchor": "middle", "font-family": SANS, "font-size": 36, "font-weight": 600 });
      /* lane one end: a box */
      const end1 = el("g", {}, svg);
      box(end1, -245, -95, 490, 190, BLUE2, 26, 14);
      fit(rich(end1, 0, -10, "bound M < 2^{57},", 40, { "text-anchor": "middle" }), 430);
      fit(txt(end1, 0, 50, "then a finite search", { "text-anchor": "middle", "font-size": 34, "font-family": SANS, "font-weight": 600 }), 430);
      /* lane two end: a hexagon */
      const end2 = el("g", {}, svg);
      const R = 150, hx = (o) => [0, 1, 2, 3, 4, 5].map((i) => { const a = (i * Math.PI) / 3; return `${o + R * Math.cos(a)} ${o + R * Math.sin(a)}`; }).join(" L");
      el("path", { d: `M${hx(14)} Z`, fill: LIL, "fill-opacity": 0.45 }, end2);
      el("path", { d: `M${hx(0)} Z`, fill: LIL2, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, end2);
      fit(txt(end2, 0, -8, "Eisenstein", { "text-anchor": "middle", "font-size": 40 }), 250);
      fit(txt(end2, 0, 44, "integers", { "text-anchor": "middle", "font-size": 40 }), 250);
      /* the verdict under each end */
      const verdict = () => {
        const g = el("g", {}, svg);
        const t = fit(txt(g, 30, 11, "ruled out, the paper says", { "text-anchor": "middle", "font-size": 30, "font-family": SANS, "font-weight": 600 }), 380);
        const w = t.getComputedTextLength() + 120;
        g.insertBefore(el("rect", { x: -w / 2, y: -36, width: w, height: 72, rx: 36, fill: MINT, stroke: INK, "stroke-width": 2.5 }), t);
        const c = el("g", {}, g); tf(c, -w / 2 + 40, 0);
        el("circle", { r: 24, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, c);
        const tk = tickPath(c, 0.6, 6);
        return { g, tk };
      };
      const v1 = verdict(), v2 = verdict();
      /* the ball and its sign */
      const sign = el("g", {}, svg);
      pill(sign, "a counterexample", "#fff", 30);
      const ghost = el("circle", { cx: SX, cy: Y0, r: 40, fill: "none", stroke: INK, "stroke-width": 3, "stroke-dasharray": "4 10", "stroke-linecap": "round" }, svg);
      const ball = el("g", {}, svg), spin = el("g", {}, ball);
      el("circle", { r: 40, fill: YEL, stroke: INK, "stroke-width": 3 }, spin);
      el("path", { d: "M-40 0 Q0 -18 40 0", stroke: INK, "stroke-width": 3, fill: "none" }, spin);
      el("path", { d: "M-26 -14 Q-16 -28 0 -30", stroke: "#fff", "stroke-width": 6, fill: "none", "stroke-linecap": "round", "stroke-opacity": 0.8 }, ball);
      let solo = 0, last = 2;
      const S = 5.2;
      const h = hit(svg, 40, 60, 1520, 1090, "Send the ball down the other lane", () => { solo = last === 1 ? 2 : 1; last = solo; h.setAttribute("aria-label", `Send the ball down lane ${solo === 1 ? "two" : "one"}`); api.seek(S); });
      h.setAttribute("aria-label", "Send the ball down lane one");
      const place = (lane, p, sq = 0) => {
        const L = lens[lane - 1] - 52, d = L * p;
        let x = SX, y = Y0;
        try { const pt = routes[lane - 1].getPointAtLength(d); x = pt.x; y = pt.y; } catch (e) { /* not rendered */ }
        ball.setAttribute("transform", `translate(${x} ${y}) scale(${1 - 0.2 * sq} ${1 + 0.12 * sq})`);
        spin.setAttribute("transform", `rotate(${(d / 40) * 57.3})`);
      };
      const run = (lane, t, a) => {
        /* a: start of the roll; returns ball visibility */
        const p = io(seg(t, a, a + 1.8)), sq = Math.sin(seg(t, a + 1.8, a + 2.0) * Math.PI), gone = seg(t, a + 1.95, a + 2.15);
        place(lane, p, sq);
        if (gone > 0) ball.setAttribute("transform", ball.getAttribute("transform") + ` scale(${1 - gone})`);
        return t >= a && gone < 1;
      };
      const showV = (v, k, tk) => { v.g.setAttribute("transform", `translate(${EC} ${v.y}) scale(${Math.max(0, k)})`); v.g.setAttribute("opacity", k <= 0 ? 0 : 1); v.tk.setAttribute("stroke-dashoffset", 1 - tk); };
      v1.y = Y1 + 160; v2.y = Y2 + 195;
      return (t) => {
        const set = (pair, k) => pair.forEach((n) => n.setAttribute("stroke-dashoffset", 1 - k));
        const intro = solo ? 99 : t;
        set(stem, oc(seg(intro, 0.1, 0.5))); set(l1, oc(seg(intro, 0.4, 1.0))); set(l2, oc(seg(intro, 0.5, 1.1)));
        pop(end1, EC, Y1, ob(seg(intro, 0.8, 1.25))); pop(end2, EC, Y2, ob(seg(intro, 0.95, 1.4)));
        [lab1, lab2].forEach((n, i) => { const k = oc(seg(intro, 1.1 + i * 0.1, 1.5 + i * 0.1)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${12 * (1 - k)})`); });
        const sk = ob(seg(intro, 1.0, 1.4));
        sign.setAttribute("transform", `translate(${SX + 80} ${Y0 - 100}) rotate(${-8 * (1 - sk)}) scale(${Math.max(0, sk)})`); sign.setAttribute("opacity", seg(intro, 1.0, 1.1));
        ghost.setAttribute("opacity", seg(intro, 1.0, 1.2));
        let vis = false, respawn = 1;
        if (!solo) {
          if (t < 1.6) { place(1, 0); vis = t >= 1.1; respawn = ob(seg(t, 1.1, 1.45)); }
          else if (t < 4.0) vis = run(1, t, 1.6);
          else if (t < 4.6) { place(2, 0); vis = t >= 4.1; respawn = ob(seg(t, 4.1, 4.45)); }
          else if (t < 7.0) vis = run(2, t, 4.6);
          else { place(2, 0); vis = t >= 7.1; respawn = ob(seg(t, 7.1, 7.45)); }
          const k1 = ob(seg(t, 3.5, 3.95)), k2 = ob(seg(t, 6.5, 6.95));
          showV(v1, k1, oc(seg(t, 3.8, 4.15))); showV(v2, k2, oc(seg(t, 6.8, 7.15)));
        } else {
          const other = solo === 1 ? v2 : v1, mine = solo === 1 ? v1 : v2;
          showV(other, 1, 1);
          if (t < S + 0.1) { place(solo, 0); vis = true; }
          else if (t < S + 2.2) vis = run(solo, t, S + 0.1);
          else { place(solo, 0); vis = t >= S + 2.4; respawn = ob(seg(t, S + 2.4, S + 2.75)); }
          const b = Math.sin(seg(t, S + 1.95, S + 2.35) * Math.PI);
          showV(mine, 1 + 0.12 * b, t < S + 1.95 || t > S + 2.4 ? 1 : oc(seg(t, S + 2.0, S + 2.35)));
        }
        if (respawn !== 1) ball.setAttribute("transform", ball.getAttribute("transform") + ` scale(${Math.max(0, respawn)})`);
        ball.setAttribute("opacity", vis ? 1 : 0);
      };
    },
  };

  /* ---- 3. statement and proof slide into the Comparator; three axiom beads light ---- */
  SC.comparator = {
    w: 1600, h: 1200, dur: 7.2, still: 7.2, once: true,
    build(svg, api) {
      const AX = 640, IN = 400;
      /* badge, beside the arch: it stays */
      const badge = el("g", {}, svg);
      box(badge, -215, -100, 430, 200, SKY, 30, 14);
      fit(txt(badge, 0, 4, "catalogue review:", { "text-anchor": "middle", "font-family": SANS, "font-size": 36, "font-weight": 600 }), 370);
      fit(txt(badge, 0, 66, "unchecked", { "text-anchor": "middle", "font-size": 52 }), 370);
      const clock = el("g", {}, badge); tf(clock, 0, -100);
      el("circle", { r: 34, fill: "#fff", stroke: INK, "stroke-width": 3 }, clock);
      el("path", { d: "M0 -18 V0 L12 10", stroke: INK, "stroke-width": 4, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, clock);
      /* the arch */
      const arch = el("g", {}, svg);
      box(arch, AX - 340, 800, 680, 34, SOFT, 14, 10);
      box(arch, AX - 310, 260, 44, 548, SOFT, 14, 10);
      const cardLayer = el("g", {}, svg);
      const front = el("g", {}, svg);
      box(front, AX + 266, 260, 44, 548, SOFT, 14, 10);
      box(front, AX - 330, 166, 660, 108, YEL, 22, 12);
      txt(front, AX, 238, "Comparator", { "text-anchor": "middle", "font-size": 50 });
      /* the two files */
      const card = (name, role, fill) => {
        const g = el("g", {}, cardLayer);
        box(g, 0, 0, 480, 150, fill, 22, 12);
        const doc = el("g", {}, g); tf(doc, 62, 75);
        el("path", { d: "M-24 -32 H10 L24 -18 V32 H-24 Z", fill: "#fff", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, doc);
        el("path", { d: "M10 -32 V-18 H24 M-12 -6 H12 M-12 6 H12 M-12 18 H4", stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, doc);
        fit(txt(g, 116, 66, name, { "font-size": 42 }), 340);
        fit(txt(g, 116, 112, role, { "font-family": SANS, "font-size": 32, "font-weight": 500, fill: MUTE }), 340);
        return g;
      };
      const cards = [card("Beal.lean", "the statement", SKY2), card("GCD.lean", "the proof", LIL2)];
      const scan = el("g", {}, svg);
      el("rect", { x: AX - 262, y: -30, width: 524, height: 60, fill: YEL, "fill-opacity": 0.28 }, scan);
      el("rect", { x: AX - 262, y: -6, width: 524, height: 12, rx: 6, fill: YEL, stroke: INK, "stroke-width": 2 }, scan);
      /* the allowed axioms, as beads on a string */
      const BX = [300, 640, 980], BY = 940;
      const str = el("path", { d: `M180 ${BY} H1100`, stroke: INK, "stroke-width": 3, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1 }, svg);
      const beads = ["propext", "Quot.sound", "Classical.choice"].map((s, i) => {
        const g = el("g", {}, svg);
        const c = el("circle", { r: 42, fill: "#fff", stroke: INK, "stroke-width": 3 }, g);
        const tk = tickPath(g, 0.8, 7);
        const lt = fit(txt(svg, BX[i], BY + 92, s, { "text-anchor": "middle", "font-size": 32 }), 310);
        return { g, c, tk, lt };
      });
      const cap = txt(svg, 640, BY + 160, "allowed axioms", { "text-anchor": "middle", "font-family": SANS, "font-size": 36, "font-weight": 500, fill: MUTE });
      let badgeSeen = false;
      hit(svg, 40, 60, 1520, 1110, "Run the check again", () => api.seek(0));
      return (t) => {
        if (t >= 0.8) badgeSeen = true;
        const bk = badgeSeen ? 1 : ob(seg(t, 0.3, 0.8));
        badge.setAttribute("transform", `translate(1300 500) rotate(${-6 * (1 - bk)}) scale(${Math.max(0, 0.6 + 0.4 * bk)})`); badge.setAttribute("opacity", badgeSeen ? 1 : seg(t, 0.3, 0.4));
        const ak = oc(seg(t, 0.1, 0.7));
        [arch, front].forEach((n) => { n.setAttribute("transform", `translate(0 834) scale(1 ${Math.max(0.01, ak)}) translate(0 -834)`); n.setAttribute("opacity", seg(t, 0.1, 0.25)); });
        str.setAttribute("stroke-dashoffset", 1 - oc(seg(t, 0.6, 1.1)));
        beads.forEach((b, i) => {
          const d = 0.75 + i * 0.12, k = ob(seg(t, d, d + 0.35));
          pop(b.g, BX[i], BY, k);
          const lk = oc(seg(t, d + 0.2, d + 0.5)); b.lt.setAttribute("opacity", lk);
          const on = t >= 4.3 + i * 0.4, p = seg(t, 4.3 + i * 0.4, 4.75 + i * 0.4);
          b.c.setAttribute("fill", on ? MINT : "#fff");
          if (on) pop(b.g, BX[i], BY, 0.75 + 0.25 * ob(p));
          b.tk.setAttribute("stroke-dashoffset", 1 - oc(seg(t, 4.45 + i * 0.4, 4.8 + i * 0.4)));
        });
        cap.setAttribute("opacity", oc(seg(t, 1.2, 1.6)));
        cards.forEach((c, i) => {
          const d = 1.2 + i * 0.45, k = io(seg(t, d, d + 1.0)), bump = Math.sin(seg(t, d + 0.95, d + 1.2) * Math.PI);
          c.setAttribute("transform", `translate(${IN - 900 * (1 - k)} ${[330, 540][i]}) scale(${1 - 0.03 * bump} ${1 + 0.03 * bump})`);
          c.setAttribute("opacity", seg(t, d, d + 0.15));
        });
        const sk = seg(t, 2.9, 4.1);
        scan.setAttribute("transform", `translate(0 ${300 + 480 * io(sk)})`);
        scan.setAttribute("opacity", sk <= 0 || sk >= 1 ? 0 : Math.min(1, sk * 6, (1 - sk) * 6));
      };
    },
  };

  /* ---- 4. four pins drop onto a line, Beal last and largest ---- */
  SC.timeline = {
    w: 1600, h: 1200, dur: 6.4, still: 6.4, once: true,
    build(svg, api) {
      const LY = 670, XS = [260, 620, 980, 1340];
      const PINS = [
        ["24 Nov", ["tensors and", "matrix", "multiplication"], BLUE, BLUE2],
        ["4 Dec", ["exotic four", "spheres"], LIL, LIL2],
        ["12 Dec", ["abc, Riemann for", "number fields"], SKY, SKY2],
        ["14 Dec", ["Beal", "conjecture"], YEL, YEL],
      ];
      const head = txt(svg, 800, 240, "openai/math preprints", { "text-anchor": "middle", "font-family": SANS, "font-size": 52 });
      const line = el("path", { d: `M90 ${LY} H1490`, stroke: INK, "stroke-width": 5, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1 }, svg);
      const arrow = el("path", { d: "M-22 -16 L0 0 L-22 16", stroke: INK, "stroke-width": 5, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      const pins = PINS.map(([date, topic, col, tint], i) => {
        const big = i === 3, r = big ? 42 : 30;
        const card = el("g", {}, svg);
        box(card, -150, 0, 300, 230, tint, 24, 12);
        const n = topic.length, fs = big ? 46 : 34, gap = big ? 58 : 46, y0 = 115 - ((n - 1) * gap) / 2 + fs * 0.35;
        topic.forEach((s, j) => fit(txt(card, 0, y0 + j * gap, s, { "text-anchor": "middle", "font-family": SANS, "font-size": fs, "font-weight": big ? 700 : 600 }), 260));
        const pin = el("g", {}, svg);
        const hy = big ? -200 : -170;
        el("path", { d: `M0 0 V${hy}`, stroke: INK, "stroke-width": 5, "stroke-linecap": "round" }, pin);
        el("circle", { cx: 0, cy: 0, r: 9, fill: INK }, pin);
        const hd = el("g", {}, pin); tf(hd, 0, hy);
        el("circle", { cx: 6, cy: 6, r, fill: LIL, "fill-opacity": 0.45 }, hd);
        el("circle", { r, fill: col, stroke: INK, "stroke-width": 3 }, hd);
        el("circle", { cx: -r * 0.32, cy: -r * 0.32, r: r * 0.22, fill: "#fff", "fill-opacity": 0.7 }, hd);
        const dt = txt(pin, 0, hy - r - 28, date, { "text-anchor": "middle", "font-size": big ? 46 : 38 });
        const ul = el("path", { d: `M-70 ${hy - r - 12} H70`, stroke: YEL, "stroke-width": 10, "stroke-linecap": "round" }, pin);
        pin.insertBefore(ul, dt);
        return { card, pin, hd, hy, ul };
      });
      const sparks = Array.from({ length: 7 }, (_, i) => el("path", { d: "M0 -14 V14", stroke: [BLUE, LIL, SKY, MINT][i % 4], "stroke-width": 7, "stroke-linecap": "round" }, svg));
      let act = 3;
      const S = 5.6;
      hit(svg, 40, 100, 1520, 1000, "Step to the next preprint", () => { act = (act + 1) % 4; api.seek(S); });
      return (t) => {
        const hk = oc(seg(t, 0.1, 0.6)); head.setAttribute("opacity", hk); head.setAttribute("transform", `translate(0 ${16 * (1 - hk)})`);
        const lk = oc(seg(t, 0.2, 1.0));
        line.setAttribute("stroke-dashoffset", 1 - lk);
        tf(arrow, 90 + 1400 * lk, LY); arrow.setAttribute("opacity", lk > 0.02 ? 1 : 0);
        const step = Math.sin(seg(t, S, S + 0.6) * Math.PI);
        pins.forEach((o, i) => {
          const d = 1.0 + i * 0.65, p = seg(t, d, d + 0.4), land = Math.sin(seg(t, d + 0.4, d + 0.65) * Math.PI);
          const lift = i === act ? 26 * step : 0;
          o.pin.setAttribute("transform", `translate(${XS[i]} ${LY - 520 * (1 - p * p) - lift}) scale(${1 + 0.05 * land} ${1 - 0.08 * land})`);
          o.pin.setAttribute("opacity", seg(t, d, d + 0.08));
          const ck = oc(seg(t, d + 0.45, d + 0.85));
          o.card.setAttribute("transform", `translate(${XS[i]} ${LY + 50 + 30 * (1 - ck)})`); o.card.setAttribute("opacity", ck);
          const uk = i === act ? (t >= S ? oc(seg(t, S, S + 0.35)) : oc(seg(t, 4.4, 4.8))) : 0;
          o.ul.setAttribute("opacity", uk > 0 ? 1 : 0);
          o.ul.setAttribute("transform", `scale(${uk} 1)`);
        });
        const sp = seg(t, 3.4, 4.3);
        sparks.forEach((n, i) => { const ang = -2.9 + i * 0.4, r = 70 + 70 * oc(sp); n.setAttribute("transform", `translate(${XS[3] + Math.cos(ang) * r} ${LY + pins[3].hy + Math.sin(ang) * r}) rotate(${(ang * 180) / Math.PI + 90}) scale(${1 - 0.5 * sp})`); n.setAttribute("opacity", sp <= 0 ? 0 : 1 - sp); });
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 1600, h: 900, dur: 3, still: 3, once: true,
    build(svg) {
      const card = el("g", {}, svg);
      box(card, 90, 80, 1420, 720, SOFT, 44, 18);
      const parts = [];
      const pillG = el("g", {}, svg);
      const pt = txt(pillG, 0, 0, "Concepts", { "font-size": 30 });
      const pw = pt.getComputedTextLength() + 60;
      el("rect", { x: 170, y: 156, width: pw, height: 62, rx: 31, fill: LIL, stroke: INK, "stroke-width": 2.5 }, pillG).after(pt);
      pt.setAttribute("x", 170 + pw / 2); pt.setAttribute("y", 198); pt.setAttribute("text-anchor", "middle");
      parts.push(pillG);
      const t1 = el("g", {}, svg); fit(txt(t1, 166, 352, "OpenAI’s Beal", { "font-family": SANS, "font-size": 108 }), 880); parts.push(t1);
      const t2 = el("g", {}, svg); fit(txt(t2, 166, 470, "conjecture preprint", { "font-family": SANS, "font-size": 108 }), 880); parts.push(t2);
      const ln = el("g", {}, svg); fit(txt(ln, 170, 560, "A claimed proof, posted 14 Dec 2026", { "font-family": SANS, "font-size": 36, "font-weight": 500, fill: MUTE }), 860); parts.push(ln);
      let cx = 170;
      [["Lean proof posted", MINT], ["Awaiting expert review", SKY]].forEach(([s, f]) => {
        const g = el("g", {}, svg);
        const ct = fit(txt(g, 0, 0, s, { "font-size": 28 }), 400), w = ct.getComputedTextLength() + 56;
        el("rect", { x: cx, y: 624, width: w, height: 66, rx: 33, fill: f, stroke: INK, "stroke-width": 2.5 }, g).after(ct);
        ct.setAttribute("x", cx + w / 2); ct.setAttribute("y", 667); ct.setAttribute("text-anchor", "middle");
        cx += w + 24; parts.push(g);
      });
      /* motif: A^x + B^y = C^z as a stack of three small cards */
      const MX = 1290;
      const motif = [["A^x", BLUE2, 230], ["B^y", LIL2, 420], ["C^z", YEL, 610]].map(([s, f, y]) => {
        const g = el("g", {}, svg);
        box(g, -120, -62, 240, 124, f, 24, 12);
        shine(g, -98, -48, 70);
        rich(g, 0, 26, s, 72, { "text-anchor": "middle" });
        return { g, y };
      });
      const ops = [["+", 325], ["=", 515]].map(([s, y]) => { const g = el("g", {}, svg); txt(g, 0, 20, s, { "text-anchor": "middle", "font-size": 58 }); return { g, y }; });
      return (t) => {
        const ck = oc(seg(t, 0, 0.45));
        card.setAttribute("opacity", seg(t, 0, 0.2)); card.setAttribute("transform", `translate(0 ${30 * (1 - ck)})`);
        parts.forEach((p, i) => { const k = oc(seg(t, 0.3 + i * 0.09, 0.8 + i * 0.09)); p.setAttribute("opacity", k); p.setAttribute("transform", `translate(${-30 * (1 - k)} 0)`); });
        motif.forEach((m, i) => {
          const d = 0.9 + i * 0.25, p = seg(t, d, d + 0.35), land = Math.sin(seg(t, d + 0.35, d + 0.55) * Math.PI);
          m.g.setAttribute("transform", `translate(${MX} ${m.y - 200 * (1 - p * p)}) scale(${1 + 0.05 * land} ${1 - 0.08 * land})`); m.g.setAttribute("opacity", seg(t, d, d + 0.06));
        });
        ops.forEach((o, i) => pop(o.g, MX, o.y, ob(seg(t, 1.5 + i * 0.25, 1.85 + i * 0.25))));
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
