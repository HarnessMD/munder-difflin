/* Bright coded scenes for "Rethinking Claude Code best practices, explained". Vanilla JS, no library.
   <figure class="mg" data-scene="NAME"> holds a still image; this script swaps in a live SVG.
   Plays only in view, honours reduced motion, "?mgstill" freezes each scene on its still frame.
   Corkboard palette: white stage, ink outlines, flat fills. No cast inside the scenes.
   The helpers and the player are the ones from agent-swarm-vs-agent-team/motion.js.

   TO ADD A SCENE: write SC.NAME = { dur, still, wide: [w, h], tall: [w, h], build(svg, api, L) { ...; return (t, now) => {} } }.
   - L is the layout: { W, H, tall }. Under 600px of figure width the tall layout is used, with larger type.
   - build draws everything once and returns the frame function. Every attribute is set from t, so stills work.
   - api.seek(s) jumps the loop to second s. api.now() is the clock. api.poke() redraws after a tap. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1A1916", INK2 = "#44423C", INK3 = "#6B685F", LINE = "#D9D5CB", PAGE = "#F5F4EF";
  const YEL = "#FFC94F", SOFT = "#FFF3D2", BLUE = "#4F9FD9", PURP = "#9482D3", TEAL = "#3FB8C4", GREEN = "#4ADE80", PINK = "#E060A8", ORANGE = "#E0803A";
  const TB = "#E7F1FA", TP = "#FCE8F3", TG = "#E6F7EC", TL = "#ECE7F8", TO = "#FBE9DA";
  const SANS = '"Inter", system-ui, sans-serif', MONO = '"JetBrains Mono", ui-monospace, monospace';

  const el = (t, a = {}, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const txt = (p, x, y, s, a = {}) => { const n = el("text", Object.assign({ x, y, "font-family": SANS, "font-size": 22, "font-weight": 600, fill: INK }, a), p); n.textContent = s; return n; };
  const mono = (p, x, y, s, a = {}) => txt(p, x, y, s, Object.assign({ "font-family": MONO, "font-weight": 700, "font-size": 15, "letter-spacing": 0.6 }, a));
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const oc = (x) => 1 - Math.pow(1 - x, 3);
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const ob = (x) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const pop = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : ob(x));
  /* a thing shrunk to almost nothing is hidden too, so no browser draws it as a speck */
  const tf = (n, x, y, s = 1, r = 0) => {
    n.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${Math.max(0.0001, s).toFixed(4)})`);
    if (s < 0.02) n.setAttribute("visibility", "hidden"); else n.removeAttribute("visibility");
  };
  const op = (n, v) => { n.setAttribute("opacity", cl(v).toFixed(3)); n.setAttribute("display", v <= 0.001 ? "none" : "inline"); };
  /* text width without measuring, so a still renders the same in a browser and in Node */
  const tw = (s, size, bold = true, isMono = false) => String(s).length * size * (isMono ? 0.62 : bold ? 0.6 : 0.55);
  const fitSize = (s, size, room, bold = true, isMono = false) => Math.min(size, size * room / Math.max(1, tw(s, size, bold, isMono)));
  const rect = (g, x, y, w, h, fill, rx = 12, sw = 2.5) => el("rect", { x, y, width: w, height: h, rx, fill, stroke: INK, "stroke-width": sw }, g);
  const path = (g, d, stroke = INK, sw = 2.5, fill = "none") => el("path", { d, stroke, "stroke-width": sw, fill, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  const dot = (g, cx, cy, r, fill, sw = 2.5) => el("circle", { cx, cy, r, fill, stroke: INK, "stroke-width": sw }, g);
  const button = (g, label, fn) => {
    g.setAttribute("role", "button"); g.setAttribute("tabindex", "0"); g.setAttribute("aria-label", label); g.classList.add("mg-hit");
    g.addEventListener("click", fn);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };
  const ring = (g, x, y, w, h, rx = 14) => el("rect", { x, y, width: w, height: h, rx, fill: "#fff", "fill-opacity": 0, stroke: INK, "stroke-width": 2, "stroke-dasharray": "4 6", "stroke-opacity": 0, class: "mg-ring" }, g);
  /* a pill shaped label; returns { g, bg, t, set(s, fill) } */
  const pill = (p, x, y, s, size, fill = "#fff", anchor = "middle", isMono = true) => {
    const g = el("g", {}, p);
    const bg = el("rect", { y: -size * 0.95, height: size * 1.7, rx: size * 0.85, fill, stroke: INK, "stroke-width": 2 }, g);
    const t = (isMono ? mono : txt)(g, 0, size * 0.36, "", { "font-size": size, "text-anchor": "middle" });
    const api = { g, bg, t, set(v, f) {
      t.textContent = v; const w = tw(v, size, true, isMono) + size * 1.4;
      bg.setAttribute("width", w); bg.setAttribute("x", anchor === "middle" ? -w / 2 : anchor === "start" ? 0 : -w);
      t.setAttribute("x", anchor === "middle" ? 0 : anchor === "start" ? w / 2 : -w / 2);
      if (f) bg.setAttribute("fill", f);
    } };
    api.set(s); tf(g, x, y); return api;
  };
  /* heading plus a muted hint; returns the y where the drawing can start */
  const head = (svg, L, s, hint) => {
    if (L.tall) {
      txt(svg, 30, 58, s, { "font-size": fitSize(s, 34, L.W - 60), "font-weight": 800 });
      if (hint) mono(svg, 30, 96, hint.toUpperCase(), { "font-size": 21, fill: INK3 });
      return hint ? 124 : 86;
    }
    txt(svg, 36, 56, s, { "font-size": fitSize(s, 28, hint ? L.W - 120 - tw(hint, 13, true, true) : L.W - 72), "font-weight": 800 });
    if (hint) mono(svg, L.W - 36, 54, hint.toUpperCase(), { "font-size": 13, fill: INK3, "text-anchor": "end" });
    return 84;
  };
  /* an in-picture toggle or choice button: rounded box, label, focus ring */
  const chip = (p, x, y, w, h, label, size, fn, aria) => {
    const g = el("g", {}, p); tf(g, x, y);
    const pad = Math.max(0, (60 - h) / 2);
    el("rect", { x: -6, y: -pad, width: w + 12, height: h + 2 * pad, fill: "#fff", "fill-opacity": 0 }, g);
    ring(g, -5, -5, w + 10, h + 10, h / 2 + 5);
    const bg = rect(g, 0, 0, w, h, "#fff", h / 2, 2.5);
    const t = txt(g, w / 2, h / 2 + size * 0.36, label, { "font-size": fitSize(label, size, w - 20), "text-anchor": "middle", "font-weight": 700 });
    button(g, aria || label, fn);
    return { g, bg, t, set(on) { bg.setAttribute("fill", on ? YEL : "#fff"); g.setAttribute("aria-pressed", on ? "true" : "false"); } };
  };
  /* tiny deterministic noise */
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  /* role colours used across scenes */
  const ROLE = { lead: YEL, research: BLUE, write: PINK, review: PURP, ops: TEAL };

  const SC = {};

  /* ---------------------------------------------------------------- 0. title card */
  SC.hero = {
    w: 960, h: 540, dur: 1, still: 0,
    build(svg) {
      txt(svg, 58, 196, "From the prompt", { "font-size": 72, "font-weight": 800 });
      txt(svg, 58, 280, "to the setup", { "font-size": 72, "font-weight": 800 });
      el("rect", { x: 62, y: 306, width: 230, height: 16, rx: 8, fill: YEL }, svg);
      txt(svg, 62, 392, "Claude Code best practices,", { "font-size": 32, "font-weight": 600, fill: INK2 });
      txt(svg, 62, 436, "set up in Munder Difflin", { "font-size": 32, "font-weight": 600, fill: INK2 });
      /* an old all caps note, crossed out */
      const note = el("g", {}, svg); tf(note, 820, 96, 0.9, -5);
      rect(note, -112, -50, 224, 100, SOFT, 6);
      mono(note, 0, -8, "IMPORTANT:", { "font-size": 24, "text-anchor": "middle" });
      mono(note, 0, 26, "ALWAYS...", { "font-size": 24, "text-anchor": "middle" });
      path(note, "M-96 -38 L96 38", INK, 5);
      /* the stack that does the work now */
      const L = [["Model", "#fff"], ["Auto mode", TB], ["Deny rules", TL], ["Sandbox", TG], ["Checks", TO]];
      L.forEach(([s, f], i) => {
        const y = 236 + i * 58, x = 700 + i * 6;
        rect(svg, x, y, 230, 50, f, 12, 3);
        txt(svg, x + 20, y + 34, s, { "font-size": 26, "font-weight": 800 });
        dot(svg, x + 202, y + 25, 11, i === 4 ? GREEN : YEL, 2.5);
      });
      return () => {};
    },
  };

  /* ---------------------------------------------------------------- 1. who does each job */
  SC.loop = {
    dur: 10, still: 8, wide: [800, 580], tall: [600, 870],
    build(svg, api, L) {
      const T = L.tall;
      const top = head(svg, L, "Who does each job now?", T ? "" : "tap before or after");
      const JOBS = ["Steer", "Approve", "Say no", "Check", "Start sessions"];
      const OWN = [["The model"], ["Auto mode"], ["Deny rules and", "the sandbox"], ["Tests, hooks, CI", "and a reviewer"], ["A main session"]];
      const fs = T ? 22 : 17, ch = T ? 84 : 36, cfs = T ? 30 : 17;
      /* chips */
      let mode = null, from = 0, target = 0, at = -10, kNow = 0;
      const set = (to) => { from = kNow; target = to; at = api.now(); mode = to; chips.forEach((c, i) => c.set(i === to)); api.poke(); };
      const chips = [["Before", 0], ["After", 1]].map(([s, v], i) => chip(svg, (T ? 30 : 36) + i * (T ? 200 : 118), top, T ? 186 : 106, ch, s, cfs, () => set(v), s === "Before" ? "Show earlier this year" : "Show today"));
      const r0 = top + ch + (T ? 32 : 30), step = T ? 104 : 62, rh = T ? 82 : 46;
      const jx = T ? 30 : 36, jw = T ? 214 : 170, ox = T ? 270 : 430, ow = L.W - ox - (T ? 30 : 36);
      const rows = JOBS.map((s, i) => {
        const y = r0 + i * step;
        const g = el("g", {}, svg);
        const ln = path(g, "", INK, 2.5);
        const own = el("g", {}, svg);
        rect(own, ox, y, ow, rh, [ "#fff", TB, TL, TG, TO ][i], 12);
        const lines = T ? OWN[i] : [OWN[i].join(" ")];
        lines.forEach((s2, j) => txt(own, ox + 18, y + rh / 2 + (j - (lines.length - 1) / 2) * (fs + 6) + fs * 0.36, s2, { "font-size": fitSize(s2, fs, ow - 36), "font-weight": 700 }));
        rect(svg, jx, y, jw, rh, "#fff", rh / 2);
        mono(svg, jx + jw / 2, y + rh / 2 + fs * 0.34, s.toUpperCase(), { "font-size": fitSize(s.toUpperCase(), T ? 21 : 14, jw - 24, true, true), "text-anchor": "middle" });
        return { y: y + rh / 2, ln, own };
      });
      /* you: one big box before, a small pill after */
      const yb = r0 + 4 * step + rh;
      const you = el("g", {}, svg);
      const youR = rect(you, 0, 0, 10, 10, YEL, 14);
      const youT = txt(you, 0, 0, "You", { "font-size": T ? 30 : 26, "font-weight": 800, "text-anchor": "middle" });
      const cap = txt(svg, jx, yb + (T ? 132 : 100), "", { "font-size": T ? 22 : 17, "font-weight": 600, fill: INK2 });
      const B = { x: T ? 380 : 560, y: r0, w: T ? 190 : 204, h: yb - r0 };
      const A = { x: T ? jx : ox, y: yb + (T ? 22 : 18), w: T ? L.W - 2 * jx : ow, h: T ? 60 : 42 };
      return (t, now) => {
        let k = io(seg(t, 4, 5.2)) * (1 - io(seg(t, 9, 9.9)));
        if (mode !== null) k = api.calm ? target : lerp(from, target, io(seg(now, at, at + 0.9)));
        kNow = k;
        if (mode === null) chips.forEach((c, i) => c.set(i === (k > 0.5 ? 1 : 0)));
        const kb = cl(1 - k * 1.6), ka = seg(k, 0.4, 1);
        rows.forEach((r, i) => {
          const x0 = jx + jw, ty = lerp(B.y + B.h / 2, r.y, ka), tx = lerp(B.x, ox, ka);
          r.ln.setAttribute("d", `M${x0} ${r.y} C ${x0 + 60} ${r.y}, ${tx - 60} ${ty}, ${tx} ${ty}`);
          op(r.own, ka);
        });
        const R = { x: lerp(B.x, A.x, k), y: lerp(B.y, A.y, k), w: lerp(B.w, A.w, k), h: lerp(B.h, A.h, k) };
        ["x", "y"].forEach((a) => youR.setAttribute(a, R[a].toFixed(1)));
        youR.setAttribute("width", R.w.toFixed(1)); youR.setAttribute("height", R.h.toFixed(1));
        youT.setAttribute("x", (R.x + R.w / 2).toFixed(1)); youT.setAttribute("y", (R.y + R.h / 2 + (T ? 10 : 9)).toFixed(1));
        youT.textContent = k > 0.5 ? "You: start it, review what comes out" : "You";
        youT.setAttribute("font-size", k > 0.5 ? fitSize(youT.textContent, T ? 22 : 17, R.w - 24) : T ? 30 : 26);
        cap.textContent = k > 0.5 ? "The setup does the jobs you used to do by hand." : "You steered, approved and checked every step.";
        cap.setAttribute("font-size", fitSize(cap.textContent, T ? 22 : 17, L.W - 2 * jx, false));
        op(cap, Math.abs(k - 0.5) * 2);
        op(youT, Math.abs(k - 0.5) * 2);
        void kb;
      };
    },
  };

  /* ---------------------------------------------------------------- 2. three layers */
  SC.layers = {
    dur: 13.5, still: 11.8, wide: [800, 450], tall: [600, 1000],
    build(svg, api, L) {
      const T = L.tall;
      const top = head(svg, L, "Three commands, three layers", T ? "" : "pick a mode");
      const fs = T ? 30 : 16, ms = T ? 21 : 13, ch = T ? 84 : 36;
      let auto = true;
      const chips = [["Autonomous", false], ["Auto mode", true]].map(([s, v], i) => chip(svg, (T ? 30 : 36) + i * (T ? 282 : 162), top, T ? 258 : 150, ch, s, fs, () => { auto = v; chips.forEach((c, j) => c.set(j === i)); api.seek(0); }, s === "Autonomous" ? "Show the Autonomous switch, bypassPermissions" : "Show Claude Code's auto mode"));
      chips.forEach((c, j) => c.set(j === 1));
      const lx0 = T ? 30 : 36, lx1 = T ? L.W - 30 : 540;
      const y0 = top + ch + (T ? 28 : 28);
      const bandH = T ? 112 : 66, gap = T ? 18 : 22;
      const bands = [["DENY RULES", "checked first, in every mode"], ["CLASSIFIER", "a second model"], ["SANDBOX", "the OS limits what it runs"]];
      const by = bands.map((_, i) => y0 + (T ? 8 : 14) + i * (bandH + gap));
      const rowY = (i) => (T ? by[i] + bandH - 22 : by[i] + bandH / 2);
      const bandG = bands.map(([a, b], i) => {
        const g = el("g", {}, svg);
        const r = rect(g, lx0, by[i], lx1 - lx0, bandH, [TL, TB, TG][i], 14);
        mono(g, lx0 + 16, by[i] + (T ? 34 : 26), a, { "font-size": ms });
        const sub = txt(g, lx0 + 16, by[i] + (T ? 60 : 50), b, { "font-size": T ? 21 : 14, "font-weight": 500, fill: INK2 });
        return { g, r, sub };
      });
      /* a secret file at the right end of the sandbox */
      const env = el("g", {}, svg); tf(env, lx1 - (T ? 58 : 50), rowY(2));
      const envR = rect(env, T ? -40 : -30, T ? -20 : -22, T ? 80 : 60, T ? 40 : 44, "#fff", 6, 2);
      mono(env, 0, T ? 7 : 6, ".env", { "font-size": T ? 21 : 13, "text-anchor": "middle" });
      /* the moving command: left aligned on phones, centred right of the labels on wide screens */
      const ps = T ? 21 : 14;
      const cmdP = pill(svg, 0, 0, "", ps, "#fff", T ? "start" : "middle");
      const kid = el("g", {}, svg); dot(kid, 0, 0, T ? 11 : 8, PINK, 2);
      /* the log */
      const gx = T ? 30 : 556, gy = T ? by[2] + bandH + 54 : by[0];
      const lw = T ? L.W - 60 : 208, lh = T ? 84 : 76, ls = T ? 94 : 88;
      mono(svg, gx, gy - 14, "WHAT HAPPENED", { "font-size": ms, fill: INK3 });
      const logs = [0, 1, 2].map((i) => {
        const g = el("g", {}, svg);
        const r = rect(g, gx, gy + i * ls, lw, lh, "#fff", 12);
        const a = mono(g, gx + 14, gy + i * ls + (T ? 32 : 27), "", { "font-size": ms });
        const b = txt(g, gx + 14, gy + i * ls + (T ? 66 : 55), "", { "font-size": T ? 21 : 14, "font-weight": 600, fill: INK2 });
        return { g, r, a, b };
      });
      const CMDS = [
        { c: "git reset --hard", stop: () => 0, out: () => ["Blocked by a deny rule", ORANGE] },
        { c: "git push --force", stop: () => (auto ? 1 : 2), out: () => (auto ? ["Blocked by the classifier", ORANGE] : ["Runs. Nothing checked it", YEL]) },
        { c: "npm test", stop: () => 2, out: () => ["Runs. .env stays shut", GREEN] },
      ];
      const pw = (s) => tw(s, ps, true, true) + ps * 1.4;
      return (t) => {
        bandG[1].r.setAttribute("stroke-dasharray", auto ? "" : "8 8");
        bandG[1].r.setAttribute("fill", auto ? TB : "#fff");
        bandG[1].sub.textContent = auto ? "a second model" : "skipped in bypassPermissions";
        const i = Math.min(2, Math.floor(t / 4.4)), lt = t - i * 4.4, C = CMDS[i], stop = C.stop();
        const cx = T ? lx0 + 16 : i === 2 ? 340 : 390;
        const yStart = y0 - (T ? 4 : 8), yStop = rowY(stop);
        const k = io(seg(lt, 0.2, 1.4));
        const [msg, col] = C.out(); void msg;
        const done = lt > 1.5;
        cmdP.set(C.c, done && i < 2 ? (col === YEL ? YEL : ORANGE) : "#fff");
        tf(cmdP.g, cx, lerp(yStart, yStop, k));
        op(cmdP.g, seg(lt, 0, 0.2) * (1 - seg(lt, 3.9, 4.3)));
        /* the band that stopped it lights up */
        bandG.forEach((b, j) => b.r.setAttribute("stroke-width", i < 2 && col !== YEL && j === stop && done && lt < 4.2 ? 4.5 : 2.5));
        /* the dependency inside npm test runs for .env and bounces off */
        const kd = seg(lt, 1.6, 2.6);
        const k0 = (T ? cx + pw(C.c) : cx + pw(C.c) / 2) + 18, ex = lx1 - (T ? 112 : 92);
        const kxb = kd < 0.7 ? lerp(k0, ex, oc(kd / 0.7)) : lerp(ex, ex - 14, (kd - 0.7) / 0.3);
        tf(kid, kxb, rowY(2));
        op(kid, i === 2 && lt > 1.5 && lt < 3.9 ? 1 : 0);
        envR.setAttribute("fill", i === 2 && lt > 2.3 && lt < 4.2 ? TO : "#fff");
        bandG[2].sub.textContent = i === 2 && lt > 1.5 && lt < 4.2 ? "a dependency tries .env" : "the OS limits what it runs";
        /* log lines fill in and stay */
        logs.forEach((l, j) => {
          const shown = j < i || (j === i && lt > 1.8);
          const [m, c] = CMDS[j].out();
          l.a.textContent = CMDS[j].c; l.b.textContent = m;
          l.b.setAttribute("font-size", fitSize(m, T ? 21 : 14, lw - 28, false));
          l.r.setAttribute("fill", shown ? (c === GREEN ? TG : c === YEL ? SOFT : TO) : "#fff");
          op(l.a, shown ? 1 : 0.25); op(l.b, shown ? 1 : 0);
        });
      };
    },
  };

  /* ---------------------------------------------------------------- 3. the stop hook */
  SC.stop = {
    dur: 11, still: 10, wide: [800, 440], tall: [600, 600],
    build(svg, api, L) {
      const T = L.tall;
      const top = head(svg, L, "What the exit code does", T ? "" : "pick one");
      const fs = T ? 30 : 16, ms = T ? 21 : 13, ch = T ? 84 : 36;
      let two = true;
      const chips = [["exit 1", false], ["exit 2", true]].map(([s, v], i) => chip(svg, (T ? 30 : 36) + i * (T ? 200 : 118), top, T ? 186 : 106, ch, s, fs, () => { two = v; chips.forEach((c, j) => c.set(j === i)); api.seek(0); }, s === "exit 1" ? "Show a hook that exits 1" : "Show a hook that exits 2"));
      chips.forEach((c, j) => c.set(j === 1));
      const ly = top + ch + (T ? 214 : 160), x0 = T ? 50 : 70, x1 = L.W - (T ? 50 : 80), gx = T ? 350 : 540;
      path(svg, `M${x0} ${ly} H${x1}`, LINE, 6);
      const run = path(svg, "", INK, 6);
      mono(svg, x0, ly + (T ? 44 : 34), "START", { "font-size": ms, fill: INK3 });
      /* the hook gate */
      const gate = el("g", {}, svg);
      rect(gate, gx - (T ? 140 : 100), ly - (T ? 150 : 118), T ? 280 : 200, T ? 96 : 78, "#fff", 12);
      mono(gate, gx, ly - (T ? 112 : 90), "STOP HOOK", { "font-size": ms, "text-anchor": "middle" });
      const res = pill(gate, gx, ly - (T ? 76 : 60), "", T ? 21 : 13, "#fff");
      path(gate, `M${gx} ${ly - (T ? 54 : 40)} V${ly - 12}`, INK, 2.5);
      /* the loop back */
      const back = path(svg, `M${gx - 20} ${ly + 14} C ${gx - 40} ${ly + (T ? 120 : 90)}, ${x0 + 160} ${ly + (T ? 120 : 90)}, ${x0 + 140} ${ly + 14}`, PURP, 4);
      back.setAttribute("stroke-dasharray", "6 8");
      const backT = mono(svg, T ? L.W / 2 : (gx + x0 + 140) / 2, ly + (T ? 140 : 102), "OUTPUT GOES BACK TO CLAUDE", { "font-size": fitSize("OUTPUT GOES BACK TO CLAUDE", ms, T ? L.W - 60 : gx - x0 - 60, true, true), "text-anchor": "middle", fill: INK2 });
      /* done flag */
      const flag = el("g", {}, svg); tf(flag, x1, ly);
      path(flag, "M0 0 V-62", INK, 3);
      const flagR = el("path", { d: "M0 -62 H40 L30 -50 L40 -38 H0 Z", fill: "#fff", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round" }, flag);
      const doneT = pill(svg, x1, ly + (T ? 50 : 40), "DONE", T ? 21 : 13, "#fff", "end");
      const agent = el("g", {}, svg); dot(agent, 0, 0, T ? 16 : 13, YEL, 3);
      const tries = mono(svg, x0, top + ch + (T ? 46 : 40), "", { "font-size": ms, fill: INK2 });
      return (t) => {
        /* exit 2: run, fail, loop back, run again, pass. exit 1: run, fail, finish anyway */
        let x, y = ly, phase;
        if (!two) {
          const k1 = io(seg(t, 0.3, 2.6)), k2 = io(seg(t, 3.6, 5));
          x = k1 < 1 ? lerp(x0, gx, k1) : lerp(gx, x1, k2); phase = t < 2.6 ? 0 : 1;
          res.set(t > 2.6 ? "2 FAILED, EXIT 1" : "check.sh", t > 2.6 ? ORANGE : "#fff");
          doneT.set(t > 5 ? "DONE, TESTS STILL FAILING" : "DONE", t > 5 ? ORANGE : "#fff");
          flagR.setAttribute("fill", t > 5 ? ORANGE : "#fff");
          op(back, 0); op(backT, 0);
          tries.textContent = "";
          run.setAttribute("d", `M${x0} ${ly} H${x.toFixed(1)}`);
        } else {
          const k1 = io(seg(t, 0.3, 2.2)), kb = io(seg(t, 3, 4.6)), k3 = io(seg(t, 4.8, 6.3)), k4 = io(seg(t, 7, 8.3));
          if (t < 3) { x = lerp(x0, gx, k1); }
          else if (t < 4.6) { /* along the curve back */
            const u = kb, p0 = [gx - 20, ly + 14], c1 = [gx - 40, ly + (T ? 120 : 90)], c2 = [x0 + 160, ly + (T ? 120 : 90)], p3 = [x0 + 140, ly + 14];
            const b = (a, b2, c, d) => (1 - u) ** 3 * a + 3 * (1 - u) ** 2 * u * b2 + 3 * (1 - u) * u * u * c + u ** 3 * d;
            x = b(p0[0], c1[0], c2[0], p3[0]); y = b(p0[1], c1[1], c2[1], p3[1]);
          } else if (t < 7) { x = lerp(x0 + 140, gx, k3); }
          else x = lerp(gx, x1, k4);
          const pass = t > 6.4;
          res.set(pass ? "ALL PASSED, EXIT 0" : t > 2.2 ? "2 FAILED, EXIT 2" : "check.sh", pass ? GREEN : t > 2.2 ? ORANGE : "#fff");
          doneT.set("DONE", t > 8.3 ? GREEN : "#fff");
          flagR.setAttribute("fill", t > 8.3 ? GREEN : "#fff");
          op(back, seg(t, 2.4, 3)); op(backT, seg(t, 2.4, 3));
          tries.textContent = t < 4.8 ? "TRY 1 OF 3" : "TRY 2 OF 3";
          run.setAttribute("d", `M${x0} ${ly} H${(t < 3 ? x : gx).toFixed(1)}`);
          phase = 0;
        }
        void phase;
        tf(agent, x, y);
      };
    },
  };

  /* ---------------------------------------------------------------- 4. three jobs on every pull request */
  SC.review = {
    dur: 12, still: 11.2, wide: [800, 410], tall: [600, 900],
    build(svg, api, L) {
      const T = L.tall;
      const top = head(svg, L, "Three jobs on every pull request", T ? "" : "tap to replay");
      const ms = T ? 21 : 13;
      const ST = [
        ["1  FIND", "A fresh reviewer", "It didn't write the code", TB],
        ["2  FIX", "The author agent", "It has the context", TP],
        ["3  DECIDE", "Your branch rules", "Written before the PR", SOFT],
      ];
      const pos = ST.map((s, i) => {
        if (T) { const y = top + 20 + i * 220; return { x: 30, y, w: L.W - 60, h: i === 2 ? 300 : 196 }; }
        const w = 232, gp = (L.W - 72 - 3 * w) / 2; return { x: 36 + i * (w + gp), y: top + 16, w, h: 284 };
      });
      ST.forEach(([a, b, c, f], i) => {
        const p = pos[i];
        rect(svg, p.x, p.y, p.w, p.h, f, 16);
        mono(svg, p.x + 16, p.y + (T ? 38 : 30), a, { "font-size": ms });
        txt(svg, p.x + 16, p.y + (T ? 74 : 60), b, { "font-size": fitSize(b, T ? 24 : 18, p.w - 32), "font-weight": 800 });
        txt(svg, p.x + 16, p.y + (T ? 106 : 86), c, { "font-size": fitSize(c, T ? 21 : 14, p.w - 32, false), "font-weight": 500, fill: INK2 });
      });
      /* the pull request card */
      const card = el("g", {}, svg);
      const cardR = rect(card, T ? -70 : -60, -26, T ? 140 : 120, 52, "#fff", 10);
      const cardT = mono(card, 0, 7, "PR #41", { "font-size": T ? 21 : 14, "text-anchor": "middle" });
      const find = pill(svg, 0, 0, "auth.ts:42 stale token", T ? 21 : 12, TO, "start");
      const checks = ["CI job passed", "Code owner approved", "Threads resolved"].map((s, i) => {
        const g = el("g", {}, svg);
        const p = pos[2], x = p.x + 16, y = p.y + (T ? 150 : 128) + i * (T ? 44 : 36);
        dot(g, x + 10, y - 5, T ? 11 : 10, "#fff", 2);
        const tick = path(g, `M${x + 4} ${y - 5} l4 4 8 -9`, INK, 2.5);
        txt(g, x + 30, y + 1, s, { "font-size": T ? 21 : 14, "font-weight": 600 });
        return { g, tick };
      });
      const second = txt(svg, pos[0].x + 16, pos[0].y + (T ? 150 : 134), "Second look: nothing new", { "font-size": T ? 21 : 14, "font-weight": 600, fill: INK2 });
      const hit = el("g", {}, svg);
      ring(hit, 8, 8, L.W - 16, L.H - 16, 20);
      el("rect", { width: L.W, height: L.H, fill: "#fff", "fill-opacity": 0 }, hit);
      button(hit, "Replay the review", () => api.seek(0));
      const at = (i) => { const p = pos[i]; return T ? [p.x + p.w - 90, p.y + p.h - 46] : [p.x + p.w / 2, p.y + p.h - 36]; };
      return (t) => {
        /* stops: find (0-2.6), fix (3.2-5), back to find (5.6-6.6), decide (7.2-) */
        const legs = [[0, 0, 0, 0.1], [0, 1, 2.6, 3.2], [1, 0, 5, 5.6], [0, 2, 6.6, 7.2]];
        let p = at(0);
        legs.forEach(([a, b, s, e]) => { if (t >= s) { const k = io(seg(t, s, e)); const A = at(a), B = at(b); p = [lerp(A[0], B[0], k), lerp(A[1], B[1], k)]; } });
        tf(card, p[0], p[1]);
        /* the finding pops at find, rides along, gets fixed */
        const fp = T ? [pos[0].x + 16, pos[0].y + 146] : [pos[0].x + 16, pos[0].y + 130];
        const fx = t < 2.6 ? fp : [lerp(fp[0], pos[1].x + 16, io(seg(t, 2.6, 3.2))), lerp(fp[1], (T ? pos[1].y + 146 : pos[1].y + 130), io(seg(t, 2.6, 3.2)))];
        tf(find.g, fx[0], fx[1], pop(seg(t, 1, 1.4)));
        find.set(t > 4.4 ? "auth.ts:42 fixed" : "auth.ts:42 stale token", t > 4.4 ? TG : TO);
        const again = T ? null : null; void again;
        checks.forEach((c, i) => { op(c.tick, seg(t, 7.8 + i * 0.6, 8.1 + i * 0.6)); });
        const mp = at(2);
        const mk = seg(t, 9.8, 10.1), m = mk > 0.5;
        cardR.setAttribute("fill", m ? GREEN : "#fff"); cardT.textContent = m ? "MERGED" : "PR #41";
        tf(card, p[0], p[1], 1 + 0.12 * Math.sin(Math.PI * mk)); void mp;
        op(second, seg(t, 5.8, 6.2));
      };
    },
  };

  /* ---- player ---- */
  /* Scroll progress for a scroll scene, one step per paragraph under the pinned picture. Step i runs while
     the middle of paragraph i travels from the bottom of the window to the middle of the free space under
     the picture, so each step is drawn in full just as its paragraph reaches the reading zone.
     figBottom: the picture's bottom edge (caption included), mids: each paragraph's middle, vh: window height. */
  const stepProgress = (figBottom, mids, vh) => {
    const n = mids.length; if (!n) return 1;
    const zone = Math.min((Math.max(figBottom, 0) + vh) / 2, vh - 76); /* never down where the minimised Download button sits */
    for (let i = 0; i < n; i++) {
      const k = cl((vh - mids[i]) / Math.max(1, vh - zone));
      if (k < 1) return (i + k) / n;
    }
    return 1;
  };
  /* Whether the scroll scene pins, and how wide. It pins only when the picture is at least 600px wide and at
     least 260px (about two paragraphs) of reading room stays under it. Otherwise the finished chart sits above
     its paragraphs, as with reduced motion. colW: the column, vh: window height, navh: menu bar height. */
  const pinPlan = (colW, vh, navh) => {
    const figW = Math.min(colW, (vh - navh - 300) * 16 / 9), figH = figW * 9 / 16 + 20; /* picture, border and the white strips */
    return figW >= 600 && vh - navh - figH >= 260 ? { figW, room: vh - navh - figH } : null;
  };
  const q = new URLSearchParams(location.search), frozen = q.has("mgstill"), fixed = parseFloat(q.get("mgstill"));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slug = () => location.pathname.split("/").filter(Boolean).pop();
  const layoutFor = (sc, fig) => {
    const tall = q.has("mgtall") ? q.get("mgtall") !== "0" : (fig.clientWidth || 800) < 600;
    const [W, H] = sc.w ? [sc.w, sc.h] : (tall ? sc.tall : sc.wide) || [800, 600];
    return { W, H, tall: !!(tall && sc.tall) };
  };
  /* scenes on screen now: the site's download pop up waits while any of them is in view (data-ad-hold) */
  const showing = new Set();
  const mount = (fig) => {
    const sc = SC[fig.dataset.scene], img = fig.querySelector("img"); if (!sc || !img) return;
    const alt = img.alt || "";
    let svg = img, L = null, draw = () => {}, off = 0, raf = 0, seen = false, held = calm || frozen;
    const base = performance.now(), clock = () => (performance.now() - base) / 1000;
    const box = sc.scroll ? fig.closest(".mg-scrolly") : null;
    let pinned = false, pinBox = null;
    const vh = () => window.innerHeight || document.documentElement.clientHeight;
    const paras = () => (box ? Array.from(box.querySelectorAll(":scope > p, :scope > .mg-pin > p")) : []);
    const progress = () => {
      if (!box) return 1;
      const mids = paras().map((n) => { const r = n.getBoundingClientRect(); return (r.top + r.bottom) / 2; });
      return stepProgress(fig.getBoundingClientRect().bottom, mids, vh());
    };
    /* the site holds its download pop up while a pinned scene is on screen (data-ad-hold, read by popup.js) */
    const hold = (on) => { const h = document.documentElement; if (on) h.setAttribute("data-ad-hold", ""); else h.removeAttribute("data-ad-hold"); };
    const holdCheck = () => { if (!pinBox) return; const r = pinBox.getBoundingClientRect(); hold(pinned && seen && r.top < vh() && r.bottom > 0); };
    const frame = () => {
      const now = clock();
      if (sc.scroll) { draw(frozen ? (isNaN(fixed) ? sc.still : fixed) : held || !pinned ? sc.still : progress(), now); holdCheck(); }
      else draw(held ? (frozen && !isNaN(fixed) ? fixed : sc.still) : (((now + off) % sc.dur) + sc.dur) % sc.dur, now);
    };
    const tick = () => { cancelAnimationFrame(raf); frame(); if (seen && !held && !sc.scroll) raf = requestAnimationFrame(tick); };
    const still = calm || frozen;
    const api = { now: clock, calm: still, seek: (s) => { off = s - clock(); if (!still) held = false; tick(); }, poke: () => { if (!sc.scroll && !still) held = false; tick(); } };
    const build = () => {
      L = layoutFor(sc, fig);
      const next = el("svg", { viewBox: `0 0 ${L.W} ${L.H}`, class: "mg-svg" + (L.tall ? " mg-tall" : ""), role: "group", "aria-label": alt });
      next.style.aspectRatio = `${L.W} / ${L.H}`;
      el("rect", { width: L.W, height: L.H, fill: "#fff" }, next);
      svg.replaceWith(next); svg = next;
      draw = sc.build(svg, api, L);
      svg.addEventListener("click", () => { if (!fig.dataset.hit && window.posthog) { fig.dataset.hit = 1; window.posthog.capture("blog_scene_interact", { slug: slug(), scene: fig.dataset.scene }); } });
      frame();
    };
    if (box && !calm && !frozen) {
      /* The picture pins inside .mg-pin, which holds every paragraph but the last. So the picture lets go just as
         the last paragraph reaches it, and the two scroll on together: nothing ends hidden under the picture and
         no empty band opens before the next paragraph. The caption moves out of the pinned part: a visible copy
         scrolls with the text, and the figcaption stays for screen readers. */
      const ps = paras(), last = ps[ps.length - 1];
      pinBox = document.createElement("div"); pinBox.className = "mg-pin";
      box.insertBefore(pinBox, fig);
      for (let n = fig; n && n !== last; ) { const nx = n.nextSibling; pinBox.appendChild(n); n = nx; }
      const fc = fig.querySelector("figcaption");
      if (fc) { const c = document.createElement("div"); c.className = "mg-cap"; c.setAttribute("aria-hidden", "true"); c.textContent = fc.textContent; fig.after(c); }
    }
    const navh = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--navh")) || 64;
    const decide = () => {
      if (!pinBox) return;
      fig.style.maxWidth = ""; /* measure the full column */
      const plan = pinPlan(box.clientWidth, vh(), navh());
      pinned = !!plan;
      box.classList.toggle("is-live", pinned);
      fig.style.maxWidth = plan ? plan.figW.toFixed(1) + "px" : "";
    };
    decide();
    build();
    if (frozen) return;
    if (window.ResizeObserver) new ResizeObserver(() => { if (L && layoutFor(sc, fig).tall !== L.tall) build(); }).observe(fig);
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (!sc.scroll) { if (seen) showing.add(fig); else showing.delete(fig); hold(showing.size > 0); }
      else if (!seen) hold(false);
      if (seen) { tick(); if (!fig.dataset.sent && window.posthog) { fig.dataset.sent = 1; window.posthog.capture("blog_scene_view", { slug: slug(), scene: fig.dataset.scene }); } }
      else cancelAnimationFrame(raf);
    }, { threshold: sc.scroll ? 0 : 0.25 }).observe(box || fig);
    if (sc.scroll && !calm) {
      let pending = false;
      const onScroll = () => { if (!seen || pending) return; pending = true; requestAnimationFrame(() => { pending = false; frame(); }); };
      addEventListener("scroll", onScroll, { passive: true });
      addEventListener("resize", () => { const was = pinned; decide(); if (was !== pinned) frame(); onScroll(); }, { passive: true });
    }
  };
  if (window.__mgHarness) { window.__mgHarness({ SC, layoutFor, stepProgress, pinPlan, mount }); return; }
  const go = () => document.querySelectorAll("figure.mg[data-scene]").forEach(mount);
  const fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('800 32px "Inter"'), document.fonts.load('600 20px "Inter"'), document.fonts.load('700 16px "JetBrains Mono"')]).catch(() => {}) : Promise.resolve();
  const start = () => fonts.then(go, go);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
