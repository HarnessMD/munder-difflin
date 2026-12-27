/* Bright coded scenes for "Karpathy CLAUDE.md". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1320", YEL = "#FFCA54", BLUE = "#6C8EF5", LIL = "#B69CFF", MINT = "#7FD8AE", SKY = "#9AD8FF", SOFT = "#F1ECF9", MUTE = "#7A6A88";
  const SANS = '"Space Grotesk", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';
  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 24, "font-weight": 700, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-size": 22 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const bump = (x) => Math.sin(Math.PI * cl(x));
  const tf = (n, x, y, s = 1, r = 0) => n.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const op = (n, v) => n.setAttribute("opacity", cl(v));
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, a) => el("rect", Object.assign({ fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7", "stroke-linecap": "round", class: "mg-ring" }, a), g);
  const card = (g, x, y, w, h, fill, shade = LIL, r = 14, sw = 3) => {
    el("rect", { x: x + 10, y: y + 10, width: w, height: h, rx: r, fill: shade }, g);
    return el("rect", { x, y, width: w, height: h, rx: r, fill, stroke: INK, "stroke-width": sw }, g);
  };
  const FAR = 1e6;

  /* a yellow sticky note reading Karpathy's notes, drawn around 0,0 */
  const sticky = (g, s = 1) => {
    const w = 220 * s, h = 220 * s;
    card(g, -w / 2, -h / 2, w, h, YEL, LIL, 8 * s);
    el("rect", { x: -38 * s, y: -h / 2 - 14 * s, width: 76 * s, height: 26 * s, rx: 4, fill: SKY, stroke: INK, "stroke-width": 2.5, transform: "rotate(-3)" }, g);
    txt(g, -w / 2 + 24 * s, -h / 2 + 76 * s, "Karpathy's", { "font-size": 32 * s });
    txt(g, -w / 2 + 24 * s, -h / 2 + 116 * s, "notes", { "font-size": 32 * s });
    [[150, 0], [104, 34]].forEach(([len, dy]) => {
      let d = `M${-w / 2 + 26 * s} ${(40 + dy) * s}`;
      for (let x = 0; x < len; x += 26) d += ` q${6.5 * s} ${-7 * s} ${13 * s} 0 t${13 * s} 0`;
      el("path", { d, stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    });
  };

  const SC = {};

  /* ---- 1. notes go in, the four rules come out ---- */
  SC.notes = {
    dur: 8, still: 8, rep: 2,
    build(svg, api) {
      const note = el("g", {}, svg); sticky(note);
      const A0 = 312, A1 = 420, AY = 272;
      const shaft = el("path", { d: `M${A0} ${AY} H${A1 - 6}`, stroke: BLUE, "stroke-width": 9, fill: "none", "stroke-linecap": "round" }, svg);
      const head = el("path", { d: "M-18 -19 L0 0 L-18 19", stroke: BLUE, "stroke-width": 9, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, svg);
      const SL = A1 - 6 - A0; shaft.setAttribute("stroke-dasharray", `${SL} ${SL}`);
      const sheet = el("g", {}, svg), inner = el("g", {}, sheet);
      const X = 448, Y = 94, W = 300, H = 350;
      card(inner, X, Y, W, H, SOFT, LIL, 16);
      ring(inner, { x: X - 12, y: Y - 12, width: W + 34, height: H + 34, rx: 24 });
      const headG = el("g", {}, inner); txt(headG, X + 28, Y + 56, "four rules", { "font-size": 32 });
      const rules = ["Think", "Simplicity", "Surgical", "Goals"].map((s, i) => {
        const g = el("g", {}, inner), y = Y + 86 + i * 62;
        const bar = el("rect", { x: X + 28, y, width: 244, height: 46, rx: 12, fill: LIL, stroke: INK, "stroke-width": 2.5 }, g);
        const lab = mono(g, X + 48, y + 31, s, { "font-size": 23 });
        return { bar, lab };
      });
      const tag = el("g", {}, svg);
      el("rect", { x: -182, y: -26, width: 364, height: 52, rx: 26, fill: SKY, stroke: INK, "stroke-width": 2.5 }, tag);
      mono(tag, 0, 7, "written by the repo author", { "text-anchor": "middle", "font-size": 20 });
      let tap = -FAR;
      button(sheet, "Replay the arrow from the notes to the four rules", () => { tap = api.tap(); });
      return (t, T) => {
        const k = ob(seg(t, 0.2, 1.0)); tf(note, 190 - 320 * (1 - k), 272, 1, -4 * k); op(note, seg(t, 0.2, 0.45));
        const age = T - tap;
        let a = oc(seg(t, 1.3, 2.1)), pulse = 0;
        if (age < 2) { a = age < 0.35 ? 1 - io(age / 0.35) : oc(seg(age, 0.45, 1.15)); pulse = bump(seg(age, 1.1, 1.5)); }
        shaft.setAttribute("stroke-dashoffset", SL * (1 - a)); op(shaft, a > 0.01 ? 1 : 0);
        const hk = ob(seg(a, 0.85, 1)); tf(head, A0 + SL * a + 4, AY, cl(hk, 0, 1.3)); op(head, a > 0.85 ? 1 : 0);
        const s = ob(seg(t, 1.9, 2.6)); op(sheet, seg(t, 1.9, 2.1));
        sheet.setAttribute("transform", `translate(${X + W / 2} ${Y + H / 2}) scale(${0.86 + 0.14 * s + 0.03 * pulse}) translate(${-X - W / 2} ${-Y - H / 2})`);
        const h = oc(seg(t, 2.5, 2.9)); op(headG, h); headG.setAttribute("transform", `translate(0 ${10 * (1 - h)})`);
        rules.forEach((r, i) => { const st = 2.9 + i * 0.12; r.bar.setAttribute("width", 244 * oc(seg(t, st, st + 0.45)) + 0.01); op(r.bar, seg(t, st, st + 0.05)); op(r.lab, seg(t, st + 0.25, st + 0.5)); });
        const g = ob(seg(t, 4.0, 4.6)); tf(tag, 598, 510 + 24 * (1 - oc(seg(t, 4.0, 4.6))), 0.7 + 0.3 * g); op(tag, seg(t, 4.0, 4.2));
      };
    },
  };

  /* ---- 2. two code sheets, same request ---- */
  SC.diff = {
    dur: 9, still: 9, rep: 4,
    build(svg, api) {
      const WID = [0.82, 0.6, 0.7, 0.45, 0.9, 0.55, 0.5, 0.38, 0.56, 0.6, 0.5, 0.72, 0.6, 0.85, 0.42];
      const IND = [0, 1, 1, 2, 2, 1, 1, 2, 1, 0, 1, 1, 2, 1, 0];
      const mk = (x0, n, col, label, count, cfill, st, step, replay) => {
        const box = el("g", {}, svg), Y = 136, W = 300, H = 320;
        card(box, x0, Y, W, H, "#fff", LIL, 16);
        el("rect", { x: x0 + 1.5, y: Y + 1.5, width: 38, height: H - 3, fill: SOFT }, box);
        el("path", { d: `M${x0 + 40} ${Y + 1.5} V${Y + H - 1.5}`, stroke: INK, "stroke-width": 2 }, box);
        ring(box, { x: x0 - 12, y: Y - 12, width: W + 34, height: H + 34, rx: 24 });
        const lab = txt(svg, x0 + W / 2, 112, label, { "text-anchor": "middle", "font-size": 28 });
        const rows = Array.from({ length: n }, (_, i) => {
          const y = Y + 22 + i * 18.6, g = el("g", {}, box);
          el("path", { d: `M${x0 + 14} ${y + 5.5} h11 M${x0 + 19.5} ${y} v11`, stroke: INK, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
          const bar = el("rect", { x: x0 + 56 + IND[i] * 18, y, width: 0, height: 11, rx: 5.5, fill: col }, g);
          return { g, bar, w: WID[i] * 190 };
        });
        const cnt = el("g", {}, svg);
        el("rect", { x: -82, y: -27, width: 164, height: 54, rx: 27, fill: cfill, stroke: INK, "stroke-width": 3 }, cnt);
        mono(cnt, 0, 9, count, { "text-anchor": "middle", "font-size": 26 });
        let tap = -FAR;
        button(box, `Replay the sheet ${label}`, () => { tap = api.tap(); });
        return { box, lab, rows, cnt, x0, st, step, replay, age: (T) => T - tap };
      };
      const L = mk(40, 15, YEL, "without the file", "15 lines", YEL, 1.1, 0.08, 1.1);
      const R = mk(460, 10, MINT, "with the file", "10 lines", MINT, 3.0, 0.1, 1.1);
      const tag = el("g", {}, svg);
      el("rect", { x: -82, y: -22, width: 164, height: 44, rx: 12, fill: LIL, stroke: INK, "stroke-width": 2.5 }, tag);
      mono(tag, 0, 8, "new helper", { "text-anchor": "middle", "font-size": 22 });
      const local = (S, t, T) => { const a = S.age(T); if (a >= 4) return [t, 1]; if (a < 0.3) return [99, 1 - seg(a, 0, 0.25)]; return [S.st + a - 0.3, 1]; };
      return (t, T) => {
        [L, R].forEach((S, j) => {
          const e = ob(seg(t, 0.2 + j * 0.12, 0.8 + j * 0.12)); S.box.setAttribute("transform", `translate(0 ${40 * (1 - e)})`); op(S.box, seg(t, 0.2 + j * 0.12, 0.4 + j * 0.12));
          const lk = oc(seg(t, 0.6 + j * 0.1, 1.0 + j * 0.1)); op(S.lab, lk); S.lab.setAttribute("transform", `translate(0 ${12 * (1 - lk)})`);
          const [lt, f] = local(S, t, T);
          S.rows.forEach((r, i) => { const b = S.st + i * S.step, k = oc(seg(lt, b, b + 0.35)); r.bar.setAttribute("width", r.w * k); op(r.g, (lt > b ? 1 : 0) * f); });
          const cs = j ? 4.4 : 3.4, c = ob(seg(lt, cs, cs + 0.5)); tf(S.cnt, S.x0 + 150, 528 + 20 * (1 - oc(seg(lt, cs, cs + 0.5))), 0.7 + 0.3 * c); op(S.cnt, seg(lt, cs, cs + 0.15) * f);
          if (!j) { const g = ob(seg(lt, 2.7, 3.2)); tf(tag, 338, 304, 0.4 + 0.6 * g, -6 - 14 * (1 - g)); op(tag, seg(lt, 2.7, 2.85) * f); }
        });
      };
    },
  };

  /* ---- 3. a slider from speed to caution ---- */
  SC.dial = {
    dur: 8, still: 8, rep: 4,
    build(svg, api) {
      const X0 = 130, X1 = 670, Y = 350, END = 0.78;
      const track = el("rect", { x: X0 - 22, y: Y - 16, width: 0, height: 32, rx: 16, fill: SKY, stroke: INK, "stroke-width": 3 }, svg);
      const dots = [0.25, 0.5, 0.75].map((f) => el("circle", { cx: X0 + (X1 - X0) * f, cy: Y, r: 4, fill: INK }, svg));
      const ends = [["speed", X0], ["caution", X1]].map(([s, x]) => mono(svg, x, Y + 74, s, { "text-anchor": "middle", "font-size": 26 }));
      const tip = el("g", {}, svg), cardG = el("g", {}, tip);
      el("path", { d: "M-5 0 L10 22 L25 0 Z", fill: LIL }, cardG);
      const body = el("g", {}, cardG);
      card(body, -212, -82, 424, 72, SOFT, LIL, 16);
      mono(body, 0, -38, "trivial edit, use judgment", { "text-anchor": "middle", "font-size": 23 });
      el("path", { d: "M-15 -12 L0 12 L15 -12 Z", fill: SOFT }, cardG);
      el("path", { d: "M-15 -10 L0 12 L15 -10", fill: "none", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round", "stroke-linecap": "round" }, cardG);
      const knob = el("g", {}, svg), kin = el("g", {}, knob);
      el("circle", { r: 48, fill: "#fff", "fill-opacity": 0 }, kin);
      el("circle", { cx: 5, cy: 6, r: 34, fill: LIL }, kin);
      el("circle", { r: 34, fill: YEL, stroke: INK, "stroke-width": 3 }, kin);
      el("path", { d: "M-7 -12 V12 M7 -12 V12", stroke: INK, "stroke-width": 3, "stroke-linecap": "round" }, kin);
      el("circle", { r: 45, fill: "none", stroke: INK, "stroke-width": 2.5, "stroke-dasharray": "4 7", class: "mg-ring" }, kin);
      let tap = -FAR;
      button(knob, "Slide the knob back to speed, then to caution again", () => { tap = api.tap(); });
      return (t, T) => {
        const tr = oc(seg(t, 0.2, 1.0)); track.setAttribute("width", (X1 - X0 + 44) * tr);
        dots.forEach((d, i) => op(d, seg(t, 0.7 + i * 0.08, 0.9 + i * 0.08)));
        ends.forEach((n, i) => { const k = oc(seg(t, 0.8 + i * 0.1, 1.2 + i * 0.1)); op(n, k); n.setAttribute("transform", `translate(0 ${12 * (1 - k)})`); });
        const age = T - tap;
        let p = END * io(seg(t, 1.8, 3.6)) + 0.035 * bump(seg(t, 3.3, 4.0)), cardK = ob(seg(t, 4.2, 4.8)), cardO = seg(t, 4.2, 4.35);
        if (age < 4) {
          p = END * (1 - io(seg(age, 0, 0.9))) + END * io(seg(age, 1.2, 2.8)) + 0.035 * bump(seg(age, 2.5, 3.2));
          const back = seg(age, 3.2, 3.8); cardK = age < 0.25 ? 1 : ob(back); cardO = age < 0.25 ? 1 - seg(age, 0, 0.2) : seg(age, 3.2, 3.35);
        }
        const x = X0 + (X1 - X0) * p, pop = ob(seg(t, 1.0, 1.5));
        tf(knob, x, Y); tf(kin, 0, 0, cl(pop, 0, 1.3)); op(knob, seg(t, 1.0, 1.1));
        const cx = cl(x, 230, 570); tf(tip, x, Y - 46); tf(cardG, 0, 0, 0.6 + 0.4 * cardK); op(cardG, cardO); tf(body, cx - x, 0);
      };
    },
  };

  /* ---- title card, 16 by 9 ---- */
  SC.hero = {
    w: 960, h: 540, dur: 3, still: 3, rep: 0,
    build(svg) {
      const title = txt(svg, 60, 258, "Karpathy CLAUDE.md", { "font-size": 54 });
      const sub = txt(svg, 62, 314, "The 4 rules, and who wrote them", { "font-size": 27, "font-weight": 500, fill: MUTE });
      const sheet = el("g", {}, svg);
      card(sheet, 716, 120, 184, 260, SOFT, LIL, 14);
      const lines = [0, 1, 2, 3].map((i) => el("rect", { x: 740, y: 160 + i * 52, width: 136, height: 30, rx: 9, fill: LIL, stroke: INK, "stroke-width": 2.5 }, sheet));
      const note = el("g", {}, svg); sticky(note, 0.74);
      return (t) => {
        const a = oc(seg(t, 0.1, 0.6)); op(title, a); title.setAttribute("transform", `translate(0 ${14 * (1 - a)})`);
        const b = oc(seg(t, 0.3, 0.8)); op(sub, b); sub.setAttribute("transform", `translate(0 ${10 * (1 - b)})`);
        const s = ob(seg(t, 0.3, 0.9)); op(sheet, seg(t, 0.3, 0.45)); sheet.setAttribute("transform", `translate(808 250) scale(${0.85 + 0.15 * s}) translate(-808 -250)`);
        lines.forEach((n, i) => { const k = oc(seg(t, 0.8 + i * 0.1, 1.2 + i * 0.1)); n.setAttribute("width", 136 * k + 0.01); op(n, seg(t, 0.8 + i * 0.1, 0.85 + i * 0.1)); });
        const k = ob(seg(t, 1.2, 1.9)); tf(note, 640 - 60 * (1 - k), 400, 0.85 + 0.15 * k, -6 * k); op(note, seg(t, 1.2, 1.4));
      };
    },
  };

  /* ---- player: plays once in view, holds the calm final frame, taps replay a part ---- */
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const W = sc.w || 800, H = sc.h || 600;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "mg-svg", role: "group", "aria-label": img.alt || "" });
    svg.style.aspectRatio = `${W} / ${H}`;
    el("rect", { width: W, height: H, fill: "#fff" }, svg);
    img.replaceWith(svg);
    let T = 0, raf = 0, prev = 0, seen = false, lastTap = -FAR;
    const api = { now: () => T, tap: () => { if (calm || frozen) return -FAR; lastTap = T; run(); return T; } };
    const draw = sc.build(svg, api);
    const live = () => T < sc.dur || T - lastTap < (sc.rep || 0);
    const frame = () => (calm ? draw(sc.still, FAR) : draw(Math.min(T, sc.dur), T));
    const step = (ms) => {
      raf = 0; if (!seen) return;
      T += prev ? Math.min((ms - prev) / 1000, 0.1) : 0; prev = ms; frame();
      if (live()) raf = requestAnimationFrame(step);
    };
    const run = () => { if (!raf && seen && !calm && live()) { prev = 0; raf = requestAnimationFrame(step); } frame(); };
    if (frozen) { const v = isNaN(fixed) ? sc.still : fixed; draw(v, isNaN(fixed) ? FAR : v); return; }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { run(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } }
      else { cancelAnimationFrame(raf); raf = 0; }
    }, { threshold: 0.25 }).observe(fig);
    svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: location.pathname.split("/").filter(Boolean).pop(), scene: fig.dataset.scene }); } });
    frame();
  };
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 32px "Space Grotesk"'), document.fonts.load('500 20px "Space Grotesk"'), document.fonts.load('700 20px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
