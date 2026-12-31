/* Bright coded scenes for "How to ask a private question with Lumo, Proton's free AI chat". Vanilla JS, no library.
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
  let uid = 0; // a counter for SVG ids, no random ids
  const nid = (p) => `mg-lumo-${p}-${++uid}`;
  /* shrink a set of text nodes together so the widest one fits */
  const fit = (nodes, max) => { let w = 0; nodes.forEach((n) => { w = Math.max(w, n.getComputedTextLength()); }); if (w > max) nodes.forEach((n) => n.setAttribute("font-size", (parseFloat(n.getAttribute("font-size")) * max) / w)); };
  /* the dashed focus ring; its clear fill is also the tap area */
  const ring = (g, a) => el("rect", Object.assign({ fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7", "stroke-linecap": "round", class: "mg-ring" }, a), g);
  /* a label card drawn around 0,0 */
  const card = (p, w, h, fill, label, o = {}) => {
    const g = el("g", {}, p), rx = o.rx || 14, sz = o.size || 22;
    if (o.shadow) el("rect", { x: -w / 2 + 8, y: -h / 2 + 8, width: w, height: h, rx, fill: o.shadow }, g);
    el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx, fill, stroke: INK, "stroke-width": o.sw || 2.5 }, g);
    txt(g, 0, sz * 0.36, label, { "text-anchor": "middle", "font-family": MONO, "font-size": sz, "font-weight": 700 });
    return g;
  };
  /* thick coloured bars with a crisp ink outline: all ink first, then all colour */
  const bars = (p, ds, w, col) => { ds.forEach((d) => el("path", { d, stroke: INK, "stroke-width": w + 5, "stroke-linecap": "round", fill: "none" }, p)); ds.forEach((d) => el("path", { d, stroke: col, "stroke-width": w, "stroke-linecap": "round", fill: "none" }, p)); };
  const rr = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;
  const sx = (n, cx, k) => n.setAttribute("transform", `translate(${cx} 0) scale(${k} 1) translate(${-cx} 0)`);
  const zoom = (n, cx, cy, k) => n.setAttribute("transform", `translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`);

  const SC = {};

  /* ---- 1. a guest question on a chalkboard, wiped at the end of the session ---- */
  SC.chalkboard = {
    dur: 9, still: 9,
    build(svg, api) {
      const A = 1.6, READY = 7.8;
      let replays = 0;
      const defs = el("defs", {}, svg);
      const legs = el("g", {}, svg);
      bars(legs, ["M400 382 L400 556"], 12, BLUE);
      bars(legs, ["M400 26 L182 582", "M400 26 L618 582"], 12, BLUE);
      el("circle", { cx: 400, cy: 28, r: 11, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, legs);
      const board = el("g", {}, svg);
      ring(board, { x: 134, y: 54, width: 534, height: 344, rx: 26 });
      el("rect", { x: 160, y: 80, width: 500, height: 310, rx: 16, fill: LIL }, board);
      el("rect", { x: 150, y: 70, width: 500, height: 310, rx: 16, fill: SOFT, stroke: INK, "stroke-width": 3 }, board);
      const guest = card(board, 132, 50, SKY, "Guest");
      const cid = nid("wipe"), clip = el("clipPath", { id: cid }, defs);
      const cr = el("rect", { x: 150, y: 70, width: 500, height: 310 }, clip);
      const qg = el("g", { "clip-path": `url(#${cid})` }, board);
      const pen = () => el("path", { fill: "none", stroke: MINT, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1", opacity: 0 }, qg);
      let rows = [], qm = null, dot = null;
      const AMP = [[9, 5, 11, 4, 8, 12, 6, 10], [6, 11, 7, 12, 5, 9, 8, 4], [11, 6, 9, 5, 12, 7, 10, 8]];
      const ENDS = [[598, 556, 420], [566, 604, 392], [588, 532, 446]];
      const GAPS = [[5, 11, 18, 26], [4, 12, 19, 27], [7, 13, 21, 28]];
      /* one path per chalk word (a dash restarts on every subpath), each with its share of the line */
      const scrib = (x0, x1, y, amp, gaps) => {
        const words = []; let d = `M${x0} ${y}`, x = x0, i = 0, n = 0;
        const cut = () => { if (n) words.push({ d, n }); n = 0; };
        while (x < x1) {
          if (gaps.includes(i)) { cut(); x += 18; d = `M${x} ${y}`; }
          else if (i % 6 === 2) { d += ` C${x + 22} ${y - 34} ${x - 10} ${y - 34} ${x + 12} ${y}`; x += 12; n += 2; }
          else { const a = amp[i % amp.length] * (i % 2 ? -1 : 1); d += ` Q${x + 6} ${y + a} ${x + 12} ${y}`; x += 12; n += 1; }
          i++;
        }
        cut();
        return [words, x];
      };
      /* each tap writes a different question, picked by a counter */
      const write = (v) => {
        qg.replaceChildren(); rows = []; let end = 0;
        [198, 244, 290].forEach((y, i) => {
          const [words, x] = scrib(190, ENDS[v][i], y, AMP[(v + i) % 3], GAPS[(v + i) % 3]); end = x;
          const tot = words.reduce((s, w) => s + w.n, 0); let acc = 0;
          rows.push(words.map((w) => { const p = pen(); p.setAttribute("d", w.d); const r = { p, a: acc / tot, b: (acc + w.n) / tot }; acc += w.n; return r; }));
        });
        const x = end + 24, y = 290;
        qm = pen(); qm.setAttribute("d", `M${x} ${y - 24} Q${x} ${y - 40} ${x + 14} ${y - 40} Q${x + 28} ${y - 40} ${x + 28} ${y - 26} Q${x + 28} ${y - 16} ${x + 14} ${y - 12} L${x + 14} ${y - 2}`);
        dot = el("circle", { cx: x + 14, cy: y + 10, r: 3.6, fill: MINT, opacity: 0 }, qg);
      };
      write(0);
      const ledge = el("rect", { x: 134, y: 374, width: 532, height: 18, rx: 7, fill: BLUE, stroke: INK, "stroke-width": 2.5 }, svg);
      const sign = el("g", {}, svg);
      el("path", { d: "M310 392 V424 M490 392 V424", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, sign);
      tf(card(sign, 500, 60, LIL, "erased at the end of each session", { shadow: SOFT }), 400, 454);
      const dust = Array.from({ length: 10 }, (_, i) => el("circle", { r: 3 + (i % 3), fill: MINT, opacity: 0 }, svg));
      const er = el("g", {}, svg);
      el("rect", { x: -62, y: -20, width: 124, height: 30, rx: 10, fill: YEL, stroke: INK, "stroke-width": 3 }, er);
      el("rect", { x: -62, y: 6, width: 124, height: 14, rx: 6, fill: LIL, stroke: INK, "stroke-width": 2.5 }, er);
      el("path", { d: "M-34 -6 H34", stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, er);
      button(board, "Write a new question on the board", () => { if (api.at() < READY) return; replays++; write(replays % 3); api.seek(A); });
      const exAt = (s) => 612 - 424 * io(seg(s, 5.25, 6.65));
      return (t) => {
        const R = replays > 0, k = (a, b, f = ob) => (R ? 1 : f(seg(t, a, b)));
        const kl = k(0, 0.6, oc); legs.setAttribute("opacity", kl); legs.setAttribute("transform", `translate(0 ${-30 * (1 - kl)})`);
        const kb = k(0.1, 0.75); board.setAttribute("opacity", cl(kb * 2)); zoom(board, 400, 225, 0.9 + 0.1 * kb);
        sx(ledge, 400, k(0.3, 0.9, oc));
        const kq = k(0.9, 1.4); tf(guest, 252, 124, 0.6 + 0.4 * kq); guest.setAttribute("opacity", cl(kq * 2));
        rows.forEach((row, i) => { const w = io(seg(t, A + i * 0.62, A + i * 0.62 + 0.58)); row.forEach((r) => { const kw = seg(w, r.a, r.b); r.p.setAttribute("stroke-dashoffset", 1 - kw); r.p.setAttribute("opacity", kw > 0 ? 1 : 0); }); });
        const wq = io(seg(t, A + 1.9, A + 2.2)); qm.setAttribute("stroke-dashoffset", 1 - wq); qm.setAttribute("opacity", wq > 0 ? 1 : 0);
        dot.setAttribute("opacity", t >= A + 2.25 ? 1 : 0);
        const ks = k(3.9, 4.5); sign.setAttribute("opacity", cl(ks * 2)); sign.setAttribute("transform", `translate(0 ${-30 * (1 - ks)})`);
        const ke = k(0.6, 1.1), lift = io(seg(t, 4.6, 5.2)), back = io(seg(t, 6.7, 7.35));
        let ex, ey, rot;
        if (t < 6.7) { ex = 585 + 27 * lift - (612 - exAt(t)); ey = 356 - 116 * lift - 20 * (1 - ke); rot = 90 * lift; }
        else { ex = 188 + 397 * back; ey = 240 + 96 * back + 20 * ob(seg(t, 7.35, 7.8)); rot = 90 * (1 - back); }
        tf(er, ex, ey, 1, rot); er.setAttribute("opacity", cl(ke * 2));
        const wx = t < 5.25 ? 650 : t < 6.7 ? exAt(t) : 150;
        cr.setAttribute("width", cl(wx - 150, 0, 500));
        dust.forEach((n, i) => { const s0 = 5.45 + i * 0.12, d = seg(t, s0, s0 + 0.8); n.setAttribute("transform", `translate(${exAt(s0) + 20 + 12 * d} ${196 + ((i * 37) % 96) + 46 * d * d})`); n.setAttribute("opacity", d > 0 && d < 1 ? 0.9 * (1 - d) : 0); });
      };
    },
  };

  /* ---- 2. web search is a desk lamp, off by default; the model's own knowledge is a book ---- */
  SC.lamp = {
    dur: 7, still: 7,
    build(svg, api) {
      let on = false, tog = -99, from = 0, lvNow = 0;
      const defs = el("defs", {}, svg), gid = nid("glow"), rg = el("radialGradient", { id: gid }, defs);
      el("stop", { offset: "0%", "stop-color": LIL, "stop-opacity": 0.6 }, rg);
      el("stop", { offset: "55%", "stop-color": LIL, "stop-opacity": 0.24 }, rg);
      el("stop", { offset: "100%", "stop-color": LIL, "stop-opacity": 0 }, rg);
      const glow = el("circle", { cx: 562, cy: 468, r: 128, fill: `url(#${gid})`, opacity: 0 }, svg);
      const beam = el("path", { d: "M375 240 L466 210 L568 332 L322 332 Z", fill: YEL, opacity: 0 }, svg);
      const desk = el("rect", { x: 100, y: 332, width: 610, height: 18, rx: 9, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, svg);
      const pool = el("ellipse", { cx: 446, cy: 332, rx: 122, ry: 8, fill: YEL, opacity: 0 }, svg);
      const cord = el("path", { d: "M300 326 C 360 331, 420 331, 480 329 S 568 331, 590 320", fill: "none", stroke: INK, "stroke-width": 3, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1", opacity: 0 }, svg);
      const lamp = [0, 1, 2, 3].map(() => el("g", {}, svg));
      el("rect", { x: 168, y: 308, width: 134, height: 24, rx: 12, fill: YEL, stroke: INK, "stroke-width": 3 }, lamp[0]);
      bars(lamp[1], ["M236 312 L292 208"], 12, YEL);
      el("circle", { cx: 236, cy: 312, r: 10, fill: YEL, stroke: INK, "stroke-width": 3 }, lamp[1]);
      bars(lamp[2], ["M292 208 L396 164"], 12, YEL);
      el("circle", { cx: 292, cy: 208, r: 10, fill: YEL, stroke: INK, "stroke-width": 3 }, lamp[2]);
      const hd = el("g", { transform: "translate(402 168) rotate(-18)" }, lamp[3]);
      el("circle", { cx: 0, cy: 66, r: 15, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, hd);
      const lit = el("circle", { cx: 0, cy: 66, r: 13.5, fill: YEL, opacity: 0 }, hd);
      el("path", { d: "M-20 2 Q0 -26 20 2 L48 60 Q0 70 -48 60 Z", fill: YEL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, hd);
      el("circle", { cx: 396, cy: 164, r: 10, fill: YEL, stroke: INK, "stroke-width": 3 }, lamp[3]);
      const sw = el("g", {}, svg);
      ring(sw, { x: 578, y: 250, width: 128, height: 94, rx: 24 });
      el("rect", { x: 590, y: 262, width: 104, height: 70, rx: 16, fill: MINT, stroke: INK, "stroke-width": 3 }, sw);
      el("rect", { x: 610, y: 282, width: 64, height: 30, rx: 15, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, sw);
      const trk = el("rect", { x: 611.5, y: 283.5, width: 61, height: 27, rx: 13.5, fill: YEL, opacity: 0 }, sw);
      const knob = el("circle", { cx: 626, cy: 297, r: 11, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, sw);
      const lab = card(svg, 220, 54, SKY, "web search", { shadow: SOFT });
      const book = el("g", {}, svg);
      el("rect", { x: 514, y: 392, width: 108, height: 144, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, book);
      el("rect", { x: 502, y: 400, width: 108, height: 144, rx: 8, fill: LIL, stroke: INK, "stroke-width": 3 }, book);
      el("path", { d: "M522 402 V542", stroke: INK, "stroke-width": 2.5 }, book);
      el("rect", { x: 536, y: 430, width: 58, height: 26, rx: 6, fill: "#fff", stroke: INK, "stroke-width": 2 }, book);
      const spark = [[468, 404, 1], [658, 420, 0.8], [652, 530, 0.7]].map(([x, y, s]) => { const g = el("g", { opacity: 0 }, svg); el("path", { d: "M0 -12 Q2 -2 12 0 Q2 2 0 12 Q-2 2 -12 0 Q-2 -2 0 -12 Z", fill: "#fff", stroke: INK, "stroke-width": 2, "stroke-linejoin": "round" }, g); return { g, x, y, s }; });
      const def = card(svg, 250, 72, BLUE, "By default", { shadow: LIL, size: 26 });
      button(sw, "Web search switch", () => { from = lvNow; on = !on; tog = api.now(); sw.setAttribute("aria-checked", String(on)); api.hold(0.6); });
      sw.setAttribute("role", "switch"); sw.setAttribute("aria-checked", "false");
      return (t, now) => {
        sx(desk, 405, oc(seg(t, 0, 0.5)));
        lamp.forEach((g, i) => { const k = ob(seg(t, 0.15 + i * 0.1, 0.7 + i * 0.1)); g.setAttribute("opacity", cl(k * 2.5)); g.setAttribute("transform", `translate(0 ${24 * (1 - k)})`); });
        const ks = ob(seg(t, 0.7, 1.25)); sw.setAttribute("opacity", cl(ks * 2.5)); zoom(sw, 642, 332, 0.6 + 0.4 * ks);
        const kc = io(seg(t, 0.95, 1.6)); cord.setAttribute("stroke-dashoffset", 1 - kc); cord.setAttribute("opacity", kc > 0 ? 1 : 0);
        const kw = ob(seg(t, 1.45, 2.05)); tf(lab, 400, 92 - 26 * (1 - kw)); lab.setAttribute("opacity", cl(kw * 2.5));
        const kbk = ob(seg(t, 2.1, 2.7)), bump = Math.sin(Math.PI * seg(t, 4.0, 4.6)) * 0.04;
        book.setAttribute("opacity", cl(kbk * 2.5)); zoom(book, 562, 544, 0.7 + 0.3 * kbk + bump);
        const kg = oc(seg(t, 2.6, 4.2)), pulse = Math.sin(Math.PI * seg(t, 4.0, 4.9));
        glow.setAttribute("opacity", kg); glow.setAttribute("r", 128 * (0.8 + 0.2 * kg + 0.06 * pulse));
        spark.forEach((s, i) => { const k = ob(seg(t, 3.2 + i * 0.1, 3.7 + i * 0.1)); tf(s.g, s.x, s.y, s.s * k); s.g.setAttribute("opacity", k > 0 ? 1 : 0); });
        const kd = ob(seg(t, 3.5, 4.1)); tf(def, 275, 468 + 30 * (1 - kd)); def.setAttribute("opacity", cl(kd * 2.5));
        const lv = from + ((on ? 1 : 0) - from) * oc(seg(now - tog, 0, 0.35)); lvNow = lv;
        lit.setAttribute("opacity", lv); beam.setAttribute("opacity", 0.32 * lv); pool.setAttribute("opacity", 0.55 * lv);
        trk.setAttribute("opacity", lv); knob.setAttribute("cx", 626 + 32 * lv);
      };
    },
  };

  /* ---- 3. the question goes into a lockbox, is opened for a moment, and an answer comes out ---- */
  SC.lockbox = {
    dur: 9, still: 9,
    build(svg, api) {
      const A = 1.2, READY = 6.9;
      let replays = 0;
      const shelf = el("g", {}, svg);
      el("rect", { x: 78, y: 400, width: 660, height: 22, rx: 8, fill: SOFT }, shelf);
      el("path", { d: "M170 414 h46 l-46 52 z M630 414 h-46 l46 52 z", fill: BLUE, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, shelf);
      el("rect", { x: 70, y: 392, width: 660, height: 22, rx: 8, fill: BLUE, stroke: INK, "stroke-width": 3 }, shelf);
      const lid = el("g", {}, svg);
      const lidR = el("rect", { x: 292, y: 236, width: 216, height: 26, rx: 10, fill: LIL, stroke: INK, "stroke-width": 3 }, lid);
      const lidU = el("rect", { x: 306, y: 246, width: 188, height: 8, rx: 6, fill: SOFT, stroke: INK, "stroke-width": 2, opacity: 0 }, lid);
      const qc = card(svg, 212, 56, SKY, "Your question");
      const ac = card(svg, 160, 56, MINT, "Answer");
      const body = el("g", {}, svg);
      el("rect", { x: 300, y: 262, width: 200, height: 130, rx: 14, fill: LIL, stroke: INK, "stroke-width": 3 }, body);
      el("rect", { x: 372, y: 292, width: 56, height: 66, rx: 10, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, body);
      const flash = el("rect", { x: 373.5, y: 293.5, width: 53, height: 63, rx: 9, fill: YEL, opacity: 0 }, body);
      el("circle", { cx: 400, cy: 318, r: 8, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, body);
      el("path", { d: "M400 327 V341", stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, body);
      const lab = card(svg, 480, 56, YEL, "decrypts the message temporarily", { shadow: LIL });
      const hit = el("g", {}, svg);
      ring(hit, { x: 282, y: 222, width: 236, height: 184, rx: 26 });
      button(hit, "Send another question through the lockbox", () => { if (api.at() < READY) return; replays++; api.seek(A); });
      return (t) => {
        const R = replays > 0, k = (a, b, f = ob) => (R ? 1 : f(seg(t, a, b)));
        sx(shelf, 400, k(0, 0.6, oc));
        const kB = k(0.35, 1.0), by = -60 * (1 - kB);
        body.setAttribute("transform", `translate(0 ${by})`); body.setAttribute("opacity", cl(kB * 3)); lid.setAttribute("opacity", cl(kB * 3));
        const o = t < 3.75 ? ob(seg(t, 2.45, 2.9)) : 1 - io(seg(t, 3.75, 4.1)), h = 26 + 84 * Math.max(0, o);
        lidR.setAttribute("y", 262 - h); lidR.setAttribute("height", h);
        lidU.setAttribute("y", 262 - h + 10); lidU.setAttribute("height", Math.max(8, h - 22)); lidU.setAttribute("opacity", cl(o * 3));
        lid.setAttribute("transform", `translate(0 ${by - Math.sin(Math.PI * seg(t, 4.1, 4.35)) * 5})`);
        let qx, qy, qs = 1, qr = 0, qo = 1;
        if (t < 2.85) { qx = -40 + 226 * oc(seg(t, A, 2.4)); qy = 364; qo = cl(seg(t, A, A + 0.35)); }
        else { const s = seg(t, 2.85, 3.75); qx = 186 + 214 * io(s); qy = s < 0.55 ? 364 - 174 * oc(s / 0.55) : 190 + 140 * io((s - 0.55) / 0.45); qs = 1 - 0.28 * oc(s); qr = -10 * Math.sin(Math.PI * s); qo = s >= 1 ? 0 : 1; }
        tf(qc, qx, qy, qs, qr); qc.setAttribute("opacity", qo);
        let ax = 620, ao = 0;
        if (R && t < A + 0.7) { const e = oc(seg(t, A, A + 0.7)); ax = 620 + 150 * e; ao = 1 - e; }
        else if (t >= 4.9) { ax = 400 + 220 * ob(seg(t, 4.9, 5.9)); ao = 1; }
        tf(ac, ax, 364); ac.setAttribute("opacity", ao);
        flash.setAttribute("opacity", Math.sin(Math.PI * seg(t, 4.2, 5.0)) * 0.9);
        const kL = k(6.2, 6.8); tf(lab, 400, 98 - 24 * (1 - kL)); lab.setAttribute("opacity", cl(kL * 2.5));
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 6, still: 6,
    build(svg) {
      const T = ["How to ask a private", "question with Lumo,", "Proton's free AI chat"].map((s) => txt(svg, 64, 0, s, { "font-size": 52, "font-weight": 700 }));
      fit(T, 530);
      const ul = el("path", { d: "M66 288 H430", stroke: YEL, "stroke-width": 12, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": "1 1", opacity: 0 }, svg);
      const sub = txt(svg, 64, 0, "Open Lumo in a browser, stay signed out and type.", { "font-size": 23, "font-weight": 500, fill: MUTE });
      fit([sub], 540);
      const chips = [[MINT, 'Guest chats are "erased at the end of each session"'], [SKY, '"The server decrypts the message temporarily"']].map(([fill, s], i) => {
        const g = el("g", {}, svg), sh = el("rect", { x: 6, y: 6, height: 44, rx: 12, fill: SOFT }, g), bx = el("rect", { x: 0, y: 0, height: 44, rx: 12, fill, stroke: INK, "stroke-width": 2.5 }, g);
        const tt = txt(g, 20, 28.5, s, { "font-family": MONO, "font-size": 18, "font-weight": 700 });
        return { g, sh, bx, tt, y: 362 + i * 58 };
      });
      fit(chips.map((c) => c.tt), 520);
      chips.forEach((c) => { const w = c.tt.getComputedTextLength() + 40; c.sh.setAttribute("width", w); c.bx.setAttribute("width", w); });
      const cardG = el("g", {}, svg);
      el("rect", { x: 654, y: 104, width: 262, height: 226, rx: 22, fill: LIL }, cardG);
      el("rect", { x: 640, y: 90, width: 262, height: 226, rx: 22, fill: "#fff", stroke: INK, "stroke-width": 3 }, cardG);
      const bub = [[662, 116, SKY, [110, 72]], [724, 186, MINT, [110, 84]]].map(([x, y, f, ws]) => {
        const g = el("g", {}, svg);
        el("rect", { x, y, width: 156, height: 56, rx: 18, fill: f, stroke: INK, "stroke-width": 2.5 }, g);
        ws.forEach((w, i) => el("rect", { x: x + 18, y: y + 16 + i * 16, width: w, height: 8, rx: 4, fill: "#fff" }, g));
        return { g, cx: x + 78, cy: y + 28 };
      });
      const inp = el("g", {}, svg);
      el("rect", { x: 662, y: 262, width: 218, height: 36, rx: 18, fill: SOFT, stroke: INK, "stroke-width": 2 }, inp);
      el("circle", { cx: 860, cy: 280, r: 11, fill: BLUE, stroke: INK, "stroke-width": 2 }, inp);
      bub.push({ g: inp, cx: 771, cy: 280 });
      const lock = [rr(668, 352, 212, 26, 10), rr(678, 378, 192, 112, 14), "M764 424 A10 10 0 1 1 784 424 A10 10 0 1 1 764 424", "M774 434 V452"].map((d) => el("path", { d, fill: "none", stroke: LIL, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1", opacity: 0 }, svg));
      return (t) => {
        T.forEach((n, i) => { const k = ob(seg(t, 0.1 + i * 0.1, 0.7 + i * 0.1)); n.setAttribute("y", 136 + i * 60 + 22 * (1 - k)); n.setAttribute("opacity", cl(k * 2.5)); });
        const ku = io(seg(t, 0.8, 1.4)); ul.setAttribute("stroke-dashoffset", 1 - ku); ul.setAttribute("opacity", ku > 0 ? 1 : 0);
        const ks = oc(seg(t, 1.1, 1.7)); sub.setAttribute("y", 334 + 14 * (1 - ks)); sub.setAttribute("opacity", ks);
        const kc = ob(seg(t, 1.4, 2.1)); cardG.setAttribute("opacity", cl(kc * 2.5)); zoom(cardG, 771, 203, 0.85 + 0.15 * kc);
        bub.forEach((b, i) => { const k = ob(seg(t, 1.9 + i * 0.1, 2.4 + i * 0.1)); b.g.setAttribute("opacity", cl(k * 2.5)); zoom(b.g, b.cx, b.cy, 0.6 + 0.4 * k); });
        lock.forEach((n, i) => { const k = io(seg(t, 2.3 + i * 0.08, 3.3 + i * 0.08)); n.setAttribute("stroke-dashoffset", 1 - k); n.setAttribute("opacity", k > 0 ? 1 : 0); });
        chips.forEach((c, i) => { const k = ob(seg(t, 3.0 + i * 0.12, 3.6 + i * 0.12)); c.g.setAttribute("transform", `translate(${64 - 30 * (1 - k)} ${c.y})`); c.g.setAttribute("opacity", cl(k * 2.5)); });
      };
    },
  };

  /* ---- player: plays once when in view, holds the final frame; a tap replays a part ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let pos = calm ? sc.dur : 0, last = 0, raf = 0, seen = false, until = 0;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    let draw = () => {};
    const tick = () => {
      const now = clock();
      if (last) pos = Math.min(sc.dur, pos + now - last);
      last = now; draw(pos, now);
      if (seen && (pos < sc.dur || now < until)) raf = requestAnimationFrame(tick); else { raf = 0; last = 0; }
    };
    const run = () => { if (!seen) { draw(pos, clock()); return; } if (!raf) { last = clock(); raf = requestAnimationFrame(tick); } };
    const api = { now: clock, at: () => pos, seek: (s) => { pos = s; run(); }, hold: (s) => { until = Math.max(until, clock() + s); run(); } };
    draw = sc.build(svg, api);
    if (frozen) { draw(isNaN(fixed) ? sc.still : fixed, 0); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { run(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { cancelAnimationFrame(raf); raf = 0; last = 0; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    draw(pos, clock());
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
