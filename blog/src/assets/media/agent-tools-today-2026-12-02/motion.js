/* Bright coded scenes for "Agent Tools Today, 2 Dec 2026". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const iq = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const rad = (d) => (d * Math.PI) / 180;
  const arc = (cx, cy, r, a0, a1) => `M${cx + r * Math.cos(rad(a0))} ${cy + r * Math.sin(rad(a0))} A${r} ${r} 0 0 1 ${cx + r * Math.cos(rad(a1))} ${cy + r * Math.sin(rad(a1))}`;
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join(""); };

  /* ---- the pinwheel: three blades on a stick, blade axes at 210, 90 and 330 degrees when at rest ---- */
  const BLADE = "M0 -12 L50 -150 Q60 -188 22 -191 C-50 -192 -126 -130 -116 -64 Q-108 -22 0 -12 Z", FLAP = "M50 -150 Q60 -188 22 -191 L18 -132 Z", SPOT = [-44, -96];
  const BASE = [210, 90, 330];
  const NAMES = [["Ergo", "open weights"], ["Bedrock", "preview"], ["Grok Build", "30 Nov"]];
  const wheel = (svg, cx, cy, s, gy, labels) => {
    const ground = el("ellipse", { cx, cy: gy + 6, rx: 130 * s, ry: 15 * s, fill: SOFT }, svg);
    const stickSh = el("rect", { x: cx - 11 * s + 7, width: 22 * s, rx: 11 * s, fill: SOFT }, svg);
    const stick = el("rect", { x: cx - 11 * s, width: 22 * s, rx: 11 * s, fill: BLUE, stroke: INK, "stroke-width": 3 }, svg);
    const trails = el("g", { fill: "none", stroke: SKY, "stroke-linecap": "round" }, svg);
    const shade = el("g", {}, svg), wings = el("g", {}, svg);
    const blades = BASE.map((b, i) => {
      const tr = [el("path", { "stroke-width": 13 }, trails), el("path", { "stroke-width": 7 }, trails)];
      const sh = el("path", { d: BLADE, fill: SOFT }, shade);
      const g = el("g", {}, wings);
      el("path", { d: BLADE, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "3 7", "stroke-linecap": "round", class: "mg-ring", transform: "translate(-40 -100) scale(1.12) translate(40 100)" }, g);
      const body = el("path", { d: BLADE, fill: LIL, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round" }, g);
      el("path", { d: FLAP, fill: SOFT, stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
      return { tr, sh, g, body };
    });
    const pin = el("g", {}, svg);
    el("circle", { r: 17, fill: YEL, stroke: INK, "stroke-width": 3 }, pin);
    el("circle", { r: 4.5, fill: INK }, pin);
    const tags = labels ? NAMES.map(([n]) => txt(svg, 0, 0, n, { "text-anchor": "middle", "font-family": MONO, "font-size": 19, "font-weight": 700 })) : [];
    const R = 192 * s;
    const spot = (i, ang) => { const r = rad(BASE[i] + ang + 90), [x, y] = SPOT; return [cx + s * (x * Math.cos(r) - y * Math.sin(r)), cy + s * (x * Math.sin(r) + y * Math.cos(r))]; };
    // f: { ang, stick, pin, ground, blade: [{ k, twirl, fill, pop }], label: [k], speed }
    const set = (f) => {
      const h = (gy - cy) * f.stick;
      [stick, stickSh].forEach((n) => { n.setAttribute("y", gy - h); n.setAttribute("height", Math.max(0, h)); n.setAttribute("opacity", f.stick > 0.01 ? 1 : 0); });
      ground.setAttribute("opacity", f.ground);
      pin.setAttribute("transform", `translate(${cx} ${cy}) scale(${Math.max(0.001, f.pin)})`);
      const sf = cl(f.speed / 140);
      blades.forEach((b, i) => {
        const B = f.blade[i], a = BASE[i] + f.ang, r = a + 90 + B.twirl, sc = Math.max(0.001, s * B.k * B.pop);
        b.g.setAttribute("transform", `translate(${cx} ${cy}) rotate(${r}) scale(${sc})`);
        b.sh.setAttribute("transform", `translate(${cx + 7} ${cy + 9}) rotate(${r}) scale(${sc})`);
        b.g.setAttribute("opacity", B.k > 0.01 ? 1 : 0); b.sh.setAttribute("opacity", B.k > 0.01 ? 1 : 0);
        b.body.setAttribute("fill", B.fill);
        let d = (((a - 270) % 360) + 360) % 360; if (d > 180) d -= 360;
        const vis = d > -12 && d < 80 ? Math.sin(Math.PI * cl((d + 12) / 92)) : 0, op = vis * sf;
        b.tr[0].setAttribute("d", arc(cx, cy, R + 18, a - 8 - 70 * sf, a - 8)); b.tr[0].setAttribute("opacity", op);
        b.tr[1].setAttribute("d", arc(cx, cy, R + 38, a - 16 - 44 * sf, a - 16)); b.tr[1].setAttribute("opacity", op * 0.8);
        if (tags[i]) {
          const k = f.label[i];
          const [lx, ly] = spot(i, f.ang);
          tags[i].setAttribute("x", lx); tags[i].setAttribute("y", ly + 7 - 14 * (1 - k));
          tags[i].setAttribute("opacity", k);
        }
      });
    };
    return { set, spot, blades };
  };

  const SC = {};

  /* ---- 1. the pinwheel turns; each blade turns mint as it passes the top; tap a blade for its tag ---- */
  SC.pinwheel = {
    dur: 10, still: 8.6,
    build(svg, api) {
      const cx = 400, cy = 250, s = 0.95, gy = 566;
      const W = wheel(svg, cx, cy, s, gy, true);
      const rho = (t) => 727 * iq(seg(t, 1.5, 7.0)) - 7 * oc(seg(t, 7.0, 7.6));
      const cross = BASE.map((b) => { const need = (((270 - b) % 360) + 360) % 360; for (let t = 0; t < 10; t += 0.01) if (rho(t) >= need) return t; return 99; });
      const tagG = el("g", { opacity: 0 }, svg);
      const str = el("path", { fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "2 8", "stroke-linecap": "round" }, tagG);
      const card = el("g", {}, tagG);
      const tsh = el("rect", { rx: 14, height: 52, fill: LIL }, card);
      const tbx = el("rect", { rx: 14, height: 52, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, card);
      const hole = el("circle", { r: 7, fill: "#fff", stroke: INK, "stroke-width": 2.5 }, card);
      const ttx = txt(card, 0, 0, "", { "font-family": MONO, "font-size": 19, "font-weight": 700 });
      const place = (i, ang, k) => {
        const [lx, ly] = W.spot(i, ang), word = NAMES[i][1], tw = word.length * 11.4, w = tw + 68, side = lx >= cx ? 1 : -1;
        const x0 = side > 0 ? 788 - w : 12, yc = cl(ly, 64, 530), hx = side > 0 ? x0 + 22 : x0 + w - 22;
        [tsh, tbx].forEach((n) => { n.setAttribute("width", w); n.setAttribute("y", yc - 26); });
        tsh.setAttribute("x", x0 + 6); tsh.setAttribute("y", yc - 20); tbx.setAttribute("x", x0);
        hole.setAttribute("cx", hx); hole.setAttribute("cy", yc);
        ttx.textContent = word; ttx.setAttribute("x", side > 0 ? x0 + 44 : x0 + 22); ttx.setAttribute("y", yc + 7);
        const half = NAMES[i][0].length * 5.7 + 10;
        str.setAttribute("d", `M${lx + side * half} ${ly} L${hx} ${yc}`);
        card.setAttribute("transform", `translate(${hx} ${yc}) scale(${Math.max(0.001, k)}) translate(${-hx} ${-yc})`);
        tagG.setAttribute("opacity", cl(k * 1.6));
      };
      let pick = null, back = null, cur = 0;
      const press = () => W.blades.forEach((b, j) => b.g.setAttribute("aria-pressed", pick && pick.i === j ? "true" : "false"));
      W.blades.forEach((b, i) => button(b.g, `${NAMES[i][0]}: ${NAMES[i][1]}`, () => {
        const now = api.now();
        if (pick && pick.i === i) { back = { t0: pick.t0, n0: now, i }; pick = null; }
        else if (pick) pick = { i, t0: pick.t0, n0: now, keep: true };
        else { const t0 = cur < 1.3 ? 1.3 : cur > 9.2 ? 8.6 : cur; pick = { i, t0, n0: now }; back = null; }
        press();
        if (api.calm) api.paint(); else api.poke();
      }));
      press();
      return (t, now) => {
        let tt = t, wob = 0, tagK = 0, tagI = -1;
        if (pick) {
          tt = pick.t0; const u = now - pick.n0, w = rho(tt + 0.02) - rho(tt);
          if (!pick.keep && !api.calm) wob = cl(w * 1.5, 0, 8) * Math.sin(seg(u, 0, 0.6) * Math.PI * 2) * (1 - seg(u, 0, 0.6));
          tagK = api.calm ? 1 : ob(seg(u, 0.06, 0.46)); tagI = pick.i;
        } else if (back) {
          const u = now - back.n0, RAMP = 0.8;
          tagI = back.i;
          if (api.calm) { tt = back.t0; back = null; tagI = -1; }
          else {
            tt = back.t0 + (u < RAMP ? (u * u) / (2 * RAMP) : u - RAMP / 2);
            tagK = 1 - io(seg(u, 0, 0.25));
            if (u >= RAMP + 0.05) { back = null; api.seek(((tt % 10) + 10) % 10); return; }
          }
        }
        tt = ((tt % 10) + 10) % 10; cur = tt;
        const speed = Math.abs(rho(tt + 0.02) - rho(tt)) / 0.02;
        W.set({
          ang: rho(tt) + wob,
          stick: oc(seg(tt, 0, 0.5)) * (1 - io(seg(tt, 9.62, 9.98))),
          ground: oc(seg(tt, 0, 0.3)) * (1 - seg(tt, 9.7, 9.98)),
          pin: ob(seg(tt, 0.72, 1.12)) * (1 - io(seg(tt, 9.5, 9.8))),
          speed: pick ? 0 : speed,
          blade: BASE.map((b, i) => {
            const e = seg(tt, 0.3 + 0.1 * i, 0.8 + 0.1 * i), x = 9.38 + 0.07 * (2 - i), m = oc(seg(tt, cross[i], cross[i] + 0.35));
            return { k: ob(e) * (1 - io(seg(tt, x, x + 0.3))), twirl: -40 * (1 - oc(e)), fill: mix(LIL, MINT, m), pop: 1 + 0.08 * Math.sin(Math.PI * seg(tt, cross[i], cross[i] + 0.4)) + (i === tagI ? 0.05 * cl(tagK) : 0) };
          }),
          label: BASE.map((b, i) => oc(seg(tt, 0.95 + 0.1 * i, 1.35 + 0.1 * i)) * (1 - seg(tt, 9.3, 9.45))),
        });
        if (tagI >= 0 && tagK > 0.001) place(tagI, rho(tt) + wob, tagK); else tagG.setAttribute("opacity", 0);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 6, still: 5.6,
    build(svg) {
      const l1 = txt(svg, 64, 196, "Agent Tools Today,", { "font-size": 66, "font-weight": 700 });
      const l2 = txt(svg, 64, 274, "2 Dec 2026", { "font-size": 66, "font-weight": 700 });
      let fs = 66; try { const m = l1.getComputedTextLength(); if (m > 540) fs = Math.floor((66 * 540) / m); } catch (e) { fs = 58; }
      [l1, l2].forEach((n) => n.setAttribute("font-size", fs));
      let x = 64;
      const chips = NAMES.map(([n], i) => {
        const g = el("g", {}, svg), w = n.length * 14.4 + 40;
        el("rect", { x: x + 5, y: 343, width: w, height: 52, rx: 26, fill: LIL }, g);
        el("rect", { x, y: 336, width: w, height: 52, rx: 26, fill: SOFT, stroke: INK, "stroke-width": 2.5 }, g);
        txt(g, x + w / 2, 370, n, { "text-anchor": "middle", "font-family": MONO, "font-size": 24, "font-weight": 700 });
        const cxp = x + w / 2; x += w + 18;
        return { g, cxp };
      });
      const W = wheel(svg, 772, 212, 0.72, 478, false);
      return (t) => {
        [l1, l2].forEach((n, i) => { const k = oc(seg(t, 0.1 + 0.12 * i, 0.7 + 0.12 * i)); n.setAttribute("opacity", k); n.setAttribute("transform", `translate(0 ${22 * (1 - k)})`); });
        chips.forEach((c, i) => { const k = ob(seg(t, 1.25 + 0.1 * i, 1.7 + 0.1 * i)); c.g.setAttribute("opacity", cl(k * 3)); c.g.setAttribute("transform", `translate(${c.cxp} 362) scale(${Math.max(0.001, k)}) translate(${-c.cxp} -362)`); });
        W.set({
          ang: 0, speed: 0,
          stick: oc(seg(t, 0.3, 0.8)), ground: oc(seg(t, 0.3, 0.6)), pin: ob(seg(t, 1.0, 1.4)),
          blade: BASE.map((b, i) => { const e = seg(t, 0.55 + 0.1 * i, 1.05 + 0.1 * i); return { k: ob(e), twirl: -40 * (1 - oc(e)), fill: LIL, pop: 1 }; }),
          label: [0, 0, 0],
        });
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
    const api = { now: clock, calm, paint: () => frame(), seek: (s) => { off = s - clock(); held = false; tick(); }, poke: () => { held = false; tick(); } };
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
