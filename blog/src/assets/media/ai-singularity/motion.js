/* Dark, interactive evidence panels for "Is the AI singularity already here?". Vanilla JS, no library.
   <figure class="mg sx" data-scene="NAME"> holds a still image with the same numbers; this script swaps in the live panel.
   Draws once when the panel scrolls into view. Reduced motion and "?mgstill" show the finished panel at once. */
(() => {
  const CALM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, STILL = /[?&]mgstill/.test(location.search);
  const YEL = "#FFCA54", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", INK = "#0F0B17", MUT = "#BFB5CE", LINE = "rgba(255,255,255,.16)";
  const NS = "http://www.w3.org/2000/svg";
  let uid = 0; // numbers the ids inside the drawings
  const h = (t, a = {}, ...c) => { const n = document.createElement(t); for (const k in a) k === "on" ? Object.entries(a.on).forEach(([e, f]) => n.addEventListener(e, f)) : a[k] === false || a[k] == null ? 0 : n.setAttribute(k, a[k]); n.append(...c.flat().filter((x) => x != null)); return n; };
  const s = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const tx = (p, x, y, str, a = {}) => { const n = s("text", Object.assign({ x, y, "font-size": 16, "font-weight": 600, fill: "#F7F3EA" }, a), p); n.textContent = str; return n; };
  const svg = (w, hh, label) => s("svg", label ? { viewBox: `0 0 ${w} ${hh}`, role: "img", "aria-label": label } : { viewBox: `0 0 ${w} ${hh}`, "aria-hidden": "true" });
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), seg = (k, a, b) => cl((k - a) / (b - a)), out = (x) => 1 - Math.pow(1 - x, 3);
  const num = (n) => Math.round(n).toLocaleString("en-US");
  /* narrow panels get narrower drawings, so the words in them stay readable */
  let FW = 760; const small = () => FW < 600;
  const slug = () => location.pathname.split("/").filter(Boolean).pop();
  const send = (e, scene) => { try { if (window.posthog && window.posthog.capture) window.posthog.capture(e, { slug: slug(), scene }); } catch (x) { /* analytics never breaks a page */ } };
  const head = (k, t) => [h("div", { class: "sx-top" }, h("span", { class: "sx-k" }, k)), h("p", { class: "sx-t" }, t)];
  const src = (t) => h("div", { class: "sx-src" }, t);

  /* a black hole: a dark disc, a thin ring of light and a tilted disc of glowing matter; spin(a) turns the matter */
  const hole = (p, cx, cy, r) => {
    const g = s("g", { transform: `translate(${cx} ${cy}) rotate(-14)` }, p), id = "sxg" + (uid += 1);
    const df = s("defs", {}, g), rg = s("radialGradient", { id }, df);
    [["42%", YEL, 0], ["52%", YEL, .5], ["70%", LIL, .2], ["100%", LIL, 0]].forEach(([o, c, a]) => s("stop", { offset: o, "stop-color": c, "stop-opacity": a }, rg));
    s("circle", { r: r * 2.3, fill: `url(#${id})` }, g);
    const dust = [];
    const band = (front) => { for (let i = 0; i < 5; i++) { const rx = r * (1.55 + i * .22), ry = rx * .24; dust.push([s("path", { d: `M${-rx} 0 A${rx} ${ry} 0 0 ${front ? 0 : 1} ${rx} 0`, fill: "none", stroke: [YEL, "#FFE3A0", LIL, YEL, LIL][i], "stroke-width": r * (.09 - i * .012), "stroke-linecap": "round", "stroke-dasharray": `${r * (.5 + i * .18)} ${r * (.16 + i * .1)}`, "stroke-opacity": .95 - i * .15 }, g), (front ? 1 : -1) * r * (1.5 - i * .2)]); } };
    band(false);
    s("circle", { r, fill: "#05030A" }, g); s("circle", { r: r * 1.03, fill: "none", stroke: "#FFE3A0", "stroke-width": r * .045 }, g);
    band(true);
    return (a) => dust.forEach(([n, v]) => n.setAttribute("stroke-dashoffset", a * v));
  };

  const S = {};

  /* 1. the cold open: the question and two people who run AI companies */
  S.eve = { dur: 2600, live: true, build(st, D) {
    const v = svg(760, 250), rnd = (i) => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };
    for (let i = 0; i < 70; i++) s("circle", { cx: rnd(i) * 760, cy: rnd(i + 99) * 250, r: .6 + rnd(i + 7) * 1.1, fill: "#F7F3EA", "fill-opacity": .25 + rnd(i + 3) * .5 }, v);
    const spin = hole(v, 380, 128, 62);
    const words = D.question.split(" ").map((w) => h("span", { style: "display:inline-block;margin-right:.26em" }, w));
    const cards = D.quotes.map((q) => h("div", { class: "sx-card" }, h("p", { class: "sx-q" }, "\u201C" + q.q + "\u201D"), h("div", {}, h("b", {}, q.who)), h("div", { class: "sx-n" }, q.when)));
    st.append(h("div", { class: "sx-top", style: "position:absolute;right:16px;top:14px;z-index:1" }), v, h("p", { class: "sx-big", style: "text-align:center;margin:4px 0 20px" }, words), h("div", { class: "sx-two" }, cards), src(D.src));
    return { draw(k) {
      words.forEach((w, i) => { const x = out(seg(k, i * .08, i * .08 + .25)); w.style.opacity = x; w.style.transform = `translateY(${(1 - x) * 16}px)`; });
      cards.forEach((c, i) => { const x = out(seg(k, .45 + i * .18, .8 + i * .18)); c.style.opacity = x; c.style.transform = `translateY(${(1 - x) * 22}px)`; });
    }, tick: (t) => spin(t / 1000 * .9) };
  } };

  /* 2. what the word means: two lines the reader can scrub, and the point past which nobody can see */
  S.horizon = { dur: 2800, live: true, build(st, D) {
    const sm = small(), W = sm ? 400 : 760, H = 400, x0 = sm ? 14 : 46, x1 = sm ? 374 : 700, y0 = 350, N = 10, MAX = 1024, X = (i) => x0 + (x1 - x0) * i / N, ai = (i) => Math.pow(2, i), hu = (i) => 1 + i;
    const Y = (v) => y0 - (y0 - 40) * v / MAX, v = svg(W, H, "Drawing of the idea. One line adds one at every step and stays almost flat. The other doubles at every step and shoots up near the end, where a black hole marks the point nobody can see past.");
    s("line", { x1: x0, x2: W - 10, y1: y0, y2: y0, stroke: LINE }, v);
    s("rect", { x: X(8.6), y: 12, width: W - X(8.6), height: y0 - 12, fill: "#05030A" }, v);
    s("line", { x1: X(8.6), x2: X(8.6), y1: 12, y2: y0, stroke: LIL, "stroke-dasharray": "5 7", "stroke-width": 1.5 }, v);
    const spin = hole(v, X(8.6) + (sm ? 38 : 64), 78, sm ? 14 : 26);
    tx(v, X(8.6) - 12, 30, "past here, nobody can see", { "text-anchor": "end", "font-size": 17, fill: LIL });
    const d = (f) => { let p = ""; for (let i = 0; i <= N; i += .1) p += (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(f(i)).toFixed(1); return p; };
    const cid = "sxc" + (uid += 1), cr = s("rect", { x: 0, y: 0, width: 0, height: H }, s("clipPath", { id: cid }, s("defs", {}, v)));
    const g = s("g", { "clip-path": `url(#${cid})` }, v);
    s("path", { d: d(hu), fill: "none", stroke: SKY, "stroke-width": 4 }, g); s("path", { d: d(ai), fill: "none", stroke: YEL, "stroke-width": 4 }, g);
    const da = s("circle", { r: 7, fill: YEL, stroke: INK, "stroke-width": 2 }, v), dh = s("circle", { r: 7, fill: SKY, stroke: INK, "stroke-width": 2 }, v);
    tx(v, x0, 380, "step 0", { class: "mut", "font-size": 15 }); tx(v, x1, 380, "step 10", { class: "mut", "font-size": 15, "text-anchor": "end" });
    const say = h("div", { class: "sx-say", "aria-live": "polite" });
    const r = h("input", { type: "range", class: "sx-r", min: 0, max: 10, step: 1, value: 10, "aria-label": "Step from 0 to 10", on: { input: () => { api.hold(); show(+r.value); } } });
    const show = (i) => { cr.setAttribute("width", X(i) + 2); da.setAttribute("cx", X(i)); da.setAttribute("cy", Y(ai(i))); dh.setAttribute("cx", X(i)); dh.setAttribute("cy", Y(hu(i))); const n = Math.floor(i + 1e-6); r.value = n; say.replaceChildren(`Step ${n}. Adding one each time: `, h("b", { style: `color:${SKY}` }, num(hu(n))), ". Doubling each time: ", h("b", {}, num(ai(n))), n < 4 ? ". They still look alike." : n < 9 ? ". The gap opens." : ". Doubling has crossed the dashed line."); };
    st.append(...head(D.k, D.t), v, h("div", { class: "sx-row" }, h("span", { class: "sx-n" }, "Drag to move through time"), r), say, src(D.src));
    const api = { draw: (k) => show(N * out(k) > 9.98 ? N : N * k), tick: (t) => spin(t / 1000 * .5) };
    return api;
  } };

  /* 3. the loop, one generation at a time, with and without people */
  S.loop = { dur: 1500, build(st, D) {
    const sm = small(), W = sm ? 400 : 760, H = 360, bw = sm ? 184 : 260, L = sm ? 93 : 190, R = sm ? 307 : 570, v = svg(W, H, "A loop of four boxes: AI model, code and tests, people or AI choose what to keep, train the next model. After model 9 the counter returns to 1."), P = [[L, 92], [R, 92], [R, 268], [L, 268]];
    let gen = 1, full = false, busy = 0;
    s("rect", { x: L, y: 92, width: R - L, height: 176, rx: 44, fill: "none", stroke: "rgba(255,255,255,.3)", "stroke-width": 2, "stroke-dasharray": "2 8", "stroke-linecap": "round" }, v);
    const box = (i, a, b) => { const g = s("g", { transform: `translate(${P[i][0] - bw / 2} ${P[i][1] - 44})` }, v), rc = s("rect", { width: bw, height: 88, rx: 16, fill: "#1A1426", stroke: "rgba(255,255,255,.3)" }, g); const l1 = tx(g, bw / 2, 39, a, { "text-anchor": "middle", "font-size": sm ? 18.5 : 22, "font-weight": 750 }), l2 = tx(g, bw / 2, 65, b, { "text-anchor": "middle", "font-size": sm ? 15.5 : 17, class: "mut" }); return { rc, l1, l2 }; };
    const n0 = box(0, "AI model 1", "it can write code"), n1 = box(1, "Code and tests", "many ideas are tried"), n2 = box(2, "People choose", "what is worth keeping"), n3 = box(3, "Train the next one", "a slightly better model");
    const dot = s("circle", { r: 10, fill: YEL, stroke: INK, "stroke-width": 2 }, v), all = [n0, n1, n2, n3];
    const at = (k) => { const q = cl(k) * 4, i = Math.min(3, Math.floor(q)), f = q - i, a = P[i], b = P[(i + 1) % 4]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.round(q) % 4]; };
    const put = (k) => { const [x, y, i] = at(k); dot.setAttribute("cx", x); dot.setAttribute("cy", y); dot.setAttribute("fill-opacity", k > 0 && k < 1 ? 1 : 0); dot.setAttribute("stroke-opacity", k > 0 && k < 1 ? 1 : 0); all.forEach((n, j) => n.rc.setAttribute("stroke", j === i ? (j === 2 && !full ? MINT : YEL) : "rgba(255,255,255,.3)")); };
    const say = h("div", { class: "sx-say", "aria-live": "polite" });
    const label = () => { n0.l1.textContent = `AI model ${gen}`; n2.l1.textContent = full ? "AI chooses" : "People choose"; n2.l1.setAttribute("style", `fill:${full ? YEL : MINT}`); say.replaceChildren(h("b", { style: `color:${full ? YEL : MINT}` }, full ? "The full loop. " : "Today. "), full ? D.full : D.today); a.setAttribute("aria-pressed", !full); b.setAttribute("aria-pressed", full); };
    const lap = () => { const id = ++busy; if (gen >= 9) gen = 0; if (CALM || STILL) { gen++; label(); put(1); return; } const ms = Math.max(700, 2200 - gen * 220), t0 = performance.now(); const f = (t) => { if (id !== busy) return; const k = (t - t0) / ms; if (k >= 1) { gen++; label(); put(1); } else { put(Math.max(.001, k)); requestAnimationFrame(f); } }; requestAnimationFrame(f); };
    const a = h("button", { class: "sx-b", type: "button", on: { click: () => { full = false; label(); put(0); } } }, "With people"), b = h("button", { class: "sx-b", type: "button", on: { click: () => { full = true; label(); put(0); } } }, "Without people");
    st.append(...head(D.k, D.t), v, h("div", { class: "sx-row" }, h("button", { class: "sx-b y", type: "button", on: { click: lap } }, "Build the next model"), a, b), say, h("div", { class: "sx-meters" }, h("p", { class: "sx-n", style: "margin:0" }, D.barT), D.bars.map((x) => h("div", { class: "sx-meter" }, h("span", {}, x[0]), h("span", { class: "sx-track" }, h("span", { class: "sx-fill", style: `--w:${x[1]}%;background:${x[2]}` })), h("b", {}, x[3])))), src(D.src));
    label(); put(0);
    return { draw(k) { st.style.setProperty("--m", out(k)); all.forEach((n, i) => n.rc.parentNode.setAttribute("opacity", out(seg(k, i * .18, i * .18 + .4)))); }, noAgain: true };
  } };

  /* 4. proteins: every dot stands for as many structures as people found in 50 years */
  S.proteins = { dur: 3200, build(st, D) {
    const cols = 48, rows = Math.ceil(D.dots / cols), c = 15, W = cols * c, H = rows * c, v = svg(W, H, D.alt), cid = "sxp" + (uid += 1);
    let p = ""; for (let i = 0; i < D.dots; i++) p += `M${(i % cols) * c + 2} ${Math.floor(i / cols) * c + 2}h10v10h-10z`;
    s("path", { d: p, fill: "rgba(255,255,255,.07)" }, v);
    const df = s("clipPath", { id: cid }, s("defs", {}, v)), r1 = s("rect", { x: 0, y: 0, width: W, height: 0 }, df), r2 = s("rect", { x: 0, y: 0, width: 0, height: c }, df);
    s("path", { d: p, fill: LIL, "clip-path": `url(#${cid})` }, v); s("path", { d: "M2 2h10v10h-10z", fill: YEL }, v);
    const n1 = h("div", { class: "sx-big", style: `color:${YEL}` }), n2 = h("div", { class: "sx-big", style: `color:${LIL}` });
    st.append(...head(D.k, D.t), h("div", { class: "sx-two", style: "margin-bottom:16px" }, h("div", {}, n1, h("div", { class: "sx-n" }, D.l1)), h("div", {}, n2, h("div", { class: "sx-n" }, D.l2))), v, h("p", { class: "sx-n", style: "margin:12px 0 0" }, D.note), src(D.src));
    return { draw(k) { const q = out(seg(k, .22, 1)), i = Math.round(D.dots * q), full = Math.floor(i / cols); n1.textContent = num(D.n1 * out(seg(k, 0, .22))); n2.textContent = num(D.n2 * q) + (k >= 1 ? "+" : ""); r1.setAttribute("height", full * c); r2.setAttribute("y", full * c); r2.setAttribute("width", (i % cols) * c); } };
  } };

  /* horizontal bars with a note for each row: the tally of maths problems */
  S.erdos = { dur: 1800, build(st, D) {
    const max = Math.max(...D.rows.map((r) => r.n)), say = h("div", { class: "sx-say", "aria-live": "polite" });
    const rows = D.rows.map((r, i) => { const bar = h("span", { style: `display:block;height:26px;width:0;border-radius:4px;background:${[YEL, LIL, SKY, MINT][i]}` }), n = h("b", { style: "font-variant-numeric:tabular-nums;min-width:2.2em" }); const b = h("button", { class: "sx-b", type: "button", style: "display:block;width:100%;text-align:left;padding:11px 13px", on: { click: () => pick(i) } }, h("span", { style: "display:block;margin-bottom:8px" }, r.l), h("span", { style: "display:flex;align-items:center;gap:10px" }, h("span", { style: "flex:1" }, bar), n)); return { r, bar, n, b }; });
    const pick = (i) => { rows.forEach((x, j) => { x.b.setAttribute("aria-pressed", "false"); x.b.style.borderColor = j === i ? YEL : ""; }); say.replaceChildren(h("b", {}, rows[i].r.l + ": "), rows[i].r.note); };
    st.append(...head(D.k, D.t), h("div", { class: "sx-list" }, rows.map((x) => x.b)), h("p", { class: "sx-n", style: "margin:12px 0 0" }, D.sum), say, src(D.src)); pick(D.start || 0);
    return { draw(k) { rows.forEach((x, i) => { const q = out(seg(k, i * .15, i * .15 + .55)); x.bar.style.width = 100 * x.r.n / max * q + "%"; x.n.textContent = num(x.r.n * q); }); } };
  } };

  /* column chart by year, tap or hover a year to read it */
  S.cve = { dur: 2000, build(st, D) {
    const W = small() ? 420 : 760, H = small() ? 320 : 380, x0 = small() ? 2 : 8, y0 = H - 50, n = D.rows.length, w = (W - x0 * 2) / n, max = Math.max(...D.rows.map((r) => r[1])), v = svg(W, H), say = h("div", { class: "sx-say", "aria-live": "polite" });
    v.removeAttribute("aria-hidden"); v.setAttribute("role", "group"); v.setAttribute("aria-label", D.alt);
    s("line", { x1: 0, x2: W, y1: y0, y2: y0, stroke: LINE }, v);
    const bars = D.rows.map(([y, c], i) => { const g = s("g", { tabindex: 0, role: "button", "aria-label": `${y}: ${num(c)}`, style: "cursor:pointer" }, v); s("rect", { x: x0 + i * w, y: 20, width: w, height: H - 20, fill: "transparent" }, g); const r = s("rect", { x: x0 + i * w + w * .14, width: w * .72, y: y0, height: 0, rx: 3, fill: i === n - 1 ? YEL : LIL }, g), l = tx(g, x0 + (i + .5) * w, y0, "", { "text-anchor": "middle", "font-size": 16, "font-weight": 700 }); tx(g, x0 + (i + .5) * w, y0 + 28, i === n - 1 || i % 2 === (n - 1) % 2 ? y : "", { "text-anchor": "middle", "font-size": 16, class: "mut" }); const f = () => pick(i); g.addEventListener("pointerenter", f); g.addEventListener("focus", f); g.addEventListener("click", f); return { r, l, c, y }; });
    const pick = (i) => { bars.forEach((b, j) => { b.r.setAttribute("fill-opacity", j === i ? 1 : .62); b.l.textContent = j === i || j === n - 1 || j === 0 ? (b.c >= 1000 ? Math.round(b.c / 1000) + "k" : b.c) : ""; }); const b = bars[i], p = bars[i - 1]; say.replaceChildren(h("b", {}, `${b.y}: ${num(b.c)}`), i === n - 1 ? ` ${D.last}` : p ? `, ${b.c >= p.c ? "up" : "down"} ${Math.abs(Math.round((b.c / p.c - 1) * 100))}% on ${p.y}` : ""); };
    st.append(...head(D.k, D.t), v, say, src(D.src)); pick(n - 1);
    return { draw(k) { bars.forEach((b, i) => { const q = out(seg(k, i * .05, i * .05 + .45)), hh = (y0 - 46) * b.c / max * q; b.r.setAttribute("y", y0 - hh); b.r.setAttribute("height", hh); b.l.setAttribute("y", y0 - hh - 9); }); } };
  } };

  /* two small charts over one shared row of models: ability above, price below */
  S.price = { dur: 2400, build(st, D) {
    const sm = small(), W = sm ? 420 : 760, H = 470, n = D.rows.length, pad = sm ? 36 : 70, X = (i) => pad + (W - pad * 2) * i / (n - 1), v = svg(W, H, D.alt), say = h("div", { class: "sx-say", "aria-live": "polite" });
    const A = [70, 215], B = [306, 400], ma = Math.max(...D.rows.map((r) => r.a || 0)), mp = Math.max(...D.rows.map((r) => r.p));
    (sm ? D.laSmall : [D.la]).forEach((q, j) => tx(v, 0, (sm ? 14 : 24) + j * 21, q, { "font-size": 17, fill: YEL, "font-weight": 700 })); tx(v, 0, 262, D.lp, { "font-size": 17, fill: SKY, "font-weight": 700 });
    [A, B].forEach((z) => s("line", { x1: 0, x2: W, y1: z[1], y2: z[1], stroke: LINE }, v));
    const ya = (a) => A[1] - (A[1] - A[0]) * a / ma, yp = (p) => B[1] - (B[1] - B[0] - 10) * p / mp;
    const mk = (f, key, c) => { const d = D.rows.map((r, i) => r[key] == null ? "" : (i ? "L" : "M") + X(i) + " " + f(r[key])).join(""), p = s("path", { d, fill: "none", stroke: c, "stroke-width": 3 }, v); p.setAttribute("pathLength", 1); p.setAttribute("stroke-dasharray", 1); return p; };
    const pa = mk(ya, "a", YEL), pp = mk(yp, "p", SKY);
    const pts = D.rows.map((r, i) => { const g = s("g", {}, v); if (r.a != null) { s("circle", { cx: X(i), cy: ya(r.a), r: 7, fill: YEL, stroke: INK, "stroke-width": 2 }, g); tx(g, X(i), ya(r.a) - 15, r.al, { "text-anchor": "middle", "font-size": 17, "font-weight": 750 }); } else String(r.al).split("|").forEach((q, j) => tx(g, X(i), 130 + j * 21, q, { "text-anchor": "middle", "font-size": 15.5, class: "mut" })); s("circle", { cx: X(i), cy: yp(r.p), r: 7, fill: SKY, stroke: INK, "stroke-width": 2 }, g); tx(g, X(i), yp(r.p) - 14, "$" + r.p, { "text-anchor": "middle", "font-size": 17, "font-weight": 750 }); tx(g, X(i), 428, r.m, { "text-anchor": "middle", "font-size": 16, "font-weight": 700 }); tx(g, X(i), 450, r.d, { "text-anchor": "middle", "font-size": 14.5, class: "mut" }); return g; });
    st.append(...head(D.k, D.t), v, h("p", { class: "sx-n", style: "margin:8px 0 0" }, D.note), src(D.src));
    return { draw(k) { const q = seg(k, 0, .9); pa.setAttribute("stroke-dashoffset", 1 - q); pp.setAttribute("stroke-dashoffset", 1 - q); pts.forEach((g, i) => g.setAttribute("opacity", out(seg(q, i / n * .9, i / n * .9 + .15)))); } };
  } };

  /* 6. a mail filter with rules you can read, and one that learned from examples */
  S.rules = { dur: 900, build(st, D) {
    let mode = 0; const on = D.rules.map(() => true), say = h("div", { class: "sx-say", "aria-live": "polite" }), left = h("div", { class: "sx-list", style: "align-content:start" }), right = h("div", { class: "sx-list", style: "align-content:start" });
    const chip = (spam) => h("span", { class: "sx-chip " + (spam ? "l" : "") }, spam ? "spam" : "inbox");
    const grid = () => { const v = svg(330, 190, "A field of small numbers. None of them says why a message was sorted."); for (let i = 0; i < 70; i++) { const w = Math.sin(i * 12.9 + 4) * Math.cos(i * 3.3); tx(v, (i % 7) * 48 + 2, Math.floor(i / 7) * 19 + 14, (w < 0 ? "\u2212" : "") + Math.abs(w).toFixed(2), { "font-size": 14, "font-weight": 500, "fill-opacity": .35 + Math.abs(w) * .65, style: `font-family:var(--mono,monospace);fill:${w > .4 ? YEL : MUT}` }); } return v; };
    const paint = () => {
      a.setAttribute("aria-pressed", !mode); b.setAttribute("aria-pressed", !!mode);
      left.replaceChildren(...(mode ? [h("div", { class: "sx-card" }, grid(), h("p", { class: "sx-n", style: "margin:10px 0 0" }, D.gridNote))] : D.rules.map((r, i) => h("button", { type: "button", class: "sx-b", style: "text-align:left", "aria-pressed": on[i], on: { click: () => { on[i] = !on[i]; paint(); st.querySelectorAll(".sx-list button")[i].focus(); } } }, `${on[i] ? "On" : "Off"}: ${r.l}`))));
      right.replaceChildren(...D.mail.map((m) => { const hit = D.rules.findIndex((r, i) => on[i] && r.w.some((w) => m.t.toLowerCase().includes(w))); return h("div", { class: "sx-msg" }, h("span", {}, m.t), chip(mode ? m.spam : hit >= 0)); }));
      say.replaceChildren(h("b", {}, mode ? "Learned from examples. " : "Written by hand. "), mode ? D.sayB : D.sayA);
    };
    const a = h("button", { class: "sx-b", type: "button", on: { click: () => { mode = 0; paint(); } } }, "Written by hand"), b = h("button", { class: "sx-b", type: "button", on: { click: () => { mode = 1; paint(); } } }, "Learned from examples");
    const body = h("div", { class: "sx-two", style: "margin-top:14px" }, left, right);
    st.append(...head(D.k, D.t), h("div", { class: "sx-row", style: "margin-top:0" }, a, b), body, say, src(D.src)); paint();
    return { draw: (k) => { body.style.opacity = out(k); }, noAgain: true };
  } };

  /* 7. what people did about it, with how far each step got */
  S.reaction = { dur: 2200, build(st, D) {
    const rows = D.rows.map((r) => h("div", { class: "sx-card" }, h("div", { class: "sx-top" }, h("span", { class: "sx-n" }, r.d), h("span", { class: "sx-chip " + (r.c || "") }, r.s)), h("b", {}, r.t), h("div", { class: "sx-n" }, r.n)));
    const tl = h("div", { class: "sx-tl" }, rows);
    st.append(...head(D.k, D.t), tl, src(D.src));
    return { draw(k) { tl.style.setProperty("--k", out(k)); rows.forEach((r, i) => { const x = out(seg(k, i * .16, i * .16 + .3)); r.style.opacity = x; r.style.transform = `translateX(${(1 - x) * 18}px)`; }); } };
  } };

  const DATA = {"eve": {"question": "Is the AI singularity already here?", "quotes": [{"q": "I think the SF crowd is right that we are on the eve of the singularity.", "who": "Sam Altman, OpenAI", "when": "The a16z Show, 6 Dec 2026"}, {"q": "…we are considerably closer to real danger in 2026 than we were in 2023.", "who": "Dario Amodei, Anthropic", "when": "Essay, January 2026"}], "src": "Both run companies that sell AI."}, "horizon": {"k": "The idea", "t": "One line adds one. The other doubles and crosses the dashed line.", "src": "A drawing of the idea, not measured data."}, "loop": {"k": "The loop", "t": "Each AI helps build the next one", "today": "At Anthropic, people still decide whether most agent work goes into use. It wrote on 21 Dec 2026: “No area of our research is being done fully autonomously.”", "full": "In this example AI chooses which results to use without human review. OpenAI, 14 Dec 2026: “We are not pursuing full recursive self-improvement.”", "src": "Sources: Anthropic, 21 Dec 2026; OpenAI, 14 Dec 2026.", "barT": "Estimated share of AI research and development tasks where AI did most or all of the work at Anthropic in October 2026:", "bars": [["Building and analysis", 75, "#FFCA54", "about 75%"], ["Decision tasks", 14, "#7FD8AE", "14%"]]}, "proteins": {"k": "Exhibit A", "t": "One square represents the Protein Data Bank in 2020", "alt": "A field of 1,177 small squares. One yellow square represents about 170,000 experimental structures in the Protein Data Bank in 2020. The rest represent over 200 million protein shapes predicted by AlphaFold by July 2022.", "dots": 1177, "n1": 170000, "l1": "structures from experiments, by 2020", "n2": 200000000, "l2": "predicted by AlphaFold, by July 2022", "note": "Each square represents roughly 170,000 structures.", "src": "Sources: Protein Data Bank, 31 Dec 2020 and Google DeepMind, 30 Nov 2020 and 28 Jul 2022."}, "erdos": {"k": "Exhibit B", "t": "AI helped solve 81 Erdős problems by 30 June 2026", "sum": "Some problems are in two groups, so the four add up to more than 81.", "start": 0, "rows": [{"l": "No comparable work known", "n": 18, "note": "the first three groups had little or no human help. Earlier work may have been missed."}, {"l": "Comparable work found later", "n": 14, "note": "people found related work after the AI result. Some of it was unpublished."}, {"l": "AI building on known work", "n": 18, "note": "the related work was known before the AI result."}, {"l": "Significant human help", "n": 36, "note": "the largest group. Some problems stand in two groups, so the bars add up to more than 81."}], "src": "Source: the public list on Terence Tao's GitHub page, counted by us. It ends on 30 Jun 2026. The database of Erdős problems held 1,221 on 29 Dec 2026."}, "cve": {"k": "Exhibit C", "t": "Published vulnerability records more than doubled in a year", "alt": "Column chart of new CVE records a year, from 6,449 in 2016 to 48,149 in 2025 and 127,030 in 2026 up to 29 December.", "last": "up to 29 Dec, against 48,149 in all of 2025.", "rows": [[2016, 6449], [2017, 14642], [2018, 16510], [2019, 17305], [2020, 18322], [2021, 20149], [2022, 25073], [2023, 28816], [2024, 39952], [2025, 48149], [2026, 127030]], "src": "Source: cve.icu, published CVE records on 29 Dec 2026."}, "price": {"k": "Ability and price", "t": "Longer tasks, lower price", "alt": "Two line charts over Claude Opus models. At an estimated 50 percent chance of success, tasks rise from 4 minutes of human expert work in March 2024 to about 12 hours in February 2026. The price for a million output tokens falls from 75 dollars to 20 dollars in December 2026.", "la": "Task length it finishes half the time, in expert hours", "lp": "Standard price per million output tokens", "rows": [{"m": "Opus 3", "d": "Mar 2024", "a": 0.066, "al": "4 min", "p": 75}, {"m": "Opus 4", "d": "May 2025", "a": 1.67, "al": "1 h 40", "p": 75}, {"m": "Opus 4.5", "d": "Nov 2025", "a": 4.88, "al": "4 h 53", "p": 25}, {"m": "Opus 4.6", "d": "Feb 2026", "a": 11.98, "al": "12 h", "p": 25}, {"m": "Opus 5.6", "d": "Dec 2026", "al": "not on|this list", "p": 20}], "note": "The 12 hours are a rough estimate: METR gives a range of 5 to 61 hours.", "src": "Sources: METR, Time Horizon 1.1; Anthropic's price pages.", "laSmall": ["Task length it finishes half the time,", "in expert hours"]}, "rules": {"k": "Try it", "t": "Can you see why a message went to spam?", "rules": [{"l": "says “prize”", "w": ["prize"]}, {"l": "says “urgent”", "w": ["urgent"]}, {"l": "has a “$”", "w": ["$"]}], "mail": [{"t": "You won a prize, click here", "spam": true}, {"t": "Urgent: school closes at noon", "spam": false}, {"t": "Your invoice: $40, due Friday", "spam": false}, {"t": "Hi, it's your bank. Confirm your PIN", "spam": true}], "gridNote": "These numbers illustrate what a model learns. The answers in this example are set in advance.", "sayA": "Switch a rule off and you see what changes, and why. When the urgent rule is on, it sends the school note to spam.", "sayB": "The answers are better here. But no line says “because”. That is the control problem in small.", "src": "A toy example with made up messages."}, "reaction": {"k": "The reaction", "t": "What people did about it in 2026", "rows": [{"d": "28 Feb 2026", "s": "march", "c": "p", "t": "London", "n": "Over 300 people walk past the offices of AI companies, the organizers say."}, {"d": "24 Sep 2026", "s": "bill filed, not law", "c": "s", "t": "H.R. 10538", "n": "A bill by Representative Greg Casar would ban building superintelligence. It went to a House committee."}, {"d": "21 Nov 2026", "s": "march", "c": "p", "t": "London again", "n": "Over 1,000 people walk to Downing Street, the organizers say."}, {"d": "3 Dec 2026", "s": "company pilot", "c": "y", "t": "A 14 day wait", "n": "Anthropic counts the wait from 3 December. The rule takes effect on 4 December. It allows safety work but restricts research on making models stronger."}], "src": "Checked 29 Dec 2026."}};

  const mount = (fig) => {
    const name = fig.dataset.scene, sc = S[name], D = DATA[name], img = fig.querySelector("img"); if (!sc || !D || !img) return; FW = fig.clientWidth || 760;
    const st = h("div", { class: "sx-stage", role: "group", "aria-label": D.name || D.t || D.question }); let api;
    try { api = sc.build(st, D); } catch (e) { return; }
    let raf = 0, t0 = 0, done = false, seen = false, held = false;
    api.hold = () => { held = true; done = true; };
    if (!api.noAgain) (st.querySelector(".sx-top") || st).append(h("button", { class: "sx-b sx-again", type: "button", on: { click: () => { held = false; play(); } } }, "Play again"));
    img.replaceWith(st);
    const loop = (t) => { cancelAnimationFrame(raf); if (!done) { const k = cl((t - t0) / sc.dur); api.draw(k); if (k >= 1) done = true; } if (api.tick && !CALM && !STILL) api.tick(t); if (seen && (!done || api.tick)) raf = requestAnimationFrame(loop); };
    const play = () => { if (CALM || STILL) { api.draw(1); done = true; return; } done = false; t0 = performance.now(); raf = requestAnimationFrame(loop); };
    if (CALM || STILL) { api.draw(1); if (api.tick) api.tick(0); done = true; } else api.draw(0);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen) { cancelAnimationFrame(raf); return; } if (!fig.dataset.sent) { fig.dataset.sent = 1; send("blog_scene_view", name); if (!CALM && !STILL) { play(); return; } } if (!CALM && !STILL) raf = requestAnimationFrame(loop); }, { threshold: 0, rootMargin: "-18% 0px -18% 0px" }).observe(st);
    const hit = () => { if (!fig.dataset.hit) { fig.dataset.hit = 1; send("blog_scene_interact", name); } };
    st.addEventListener("click", hit); st.addEventListener("input", hit);
  };
  /* the exhibits become a stack of sticky cards only where each one fits on the screen */
  const stack = () => document.querySelectorAll(".sx-stack").forEach((w) => { w.classList.remove("on"); const ok = innerWidth >= 1024 && !CALM && !STILL && [...w.children].every((c) => c.offsetHeight < innerHeight - 90); w.classList.toggle("on", ok); });
  const go = () => { document.querySelectorAll("figure.mg.sx[data-scene]").forEach(mount); stack(); addEventListener("resize", stack); addEventListener("load", stack); if (document.fonts) document.fonts.ready.then(stack); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
